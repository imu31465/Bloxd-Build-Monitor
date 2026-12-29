export const id = 331;
export const ids = [331];
export const modules = {
  44712: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      h: () => Sk
    });
    const Xk = "The world isn't loaded, so no blocks can be seen.",
      Sk = "The world isn't loaded, so nothing in it can be seen."
  },
  43340: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Rk,
      g: () => Uk
    });
    var Xk = Ck(4222),
      Sk = Ck(1994),
      Tk = Ck(62),
      wk = Ck(43343),
      ik = Ck(4167),
      Gk = Ck(1627),
      Vk = Ck(2756),
      Yk = Ck(2721),
      dk = Ck(2007),
      uk = Ck(1510),
      Kk = Ck(43349),
      Qk = Ck(1363),
      Jk = Ck.n(Qk),
      Pk = Ck(1797),
      xk = Ck(21),
      ck = Ck(1917),
      Ak = Ck(1596),
      yk = Ck(1402);
    const Uk = "SleepingOverlay";

    function Rk() {
      const {
        t: kk
      } = (0, uk.D)(), {
        hideAds: ek
      } = (0, xk.r)(["hideAds"]), [Ck, Qk] = (0, Tk.useState)(!1), [Rk, pk] = (0, Tk.useState)(null), [nk, fk] = (0, Tk.useState)(1), [Zk, ak] = (0, Tk.useState)(!1), [qk, bk] = (0, Tk.useState)(!1), rk = qk || ek, Mk = (0, Tk.useRef)(0), jk = (0, Tk.useRef)(!1), Lk = (0, Tk.useRef)(!1), zk = (0, Tk.useRef)(), hk = (0, Tk.useRef)(null);

      function Dk() {
        const kk = qk ? "Rested Speed" : null;
        Vk.gameBridge.send("wakeUp", rk ? null !== Rk && void 0 !== Rk ? Rk : kk : null), hk.current = null, Qk(!1), pk(null), fk(1), ak(!1), bk(!1)
      }

      function Ek() {
        return !Zk && (Dk(), !0)
      }
      return (0, Sk.h)("PlayerPhysicsTypeUpdate", (kk => {
        kk !== hk.current && (hk.current = kk, kk === wk.p.SLEEPING ? (Lk.current || (Mk.current = Vk.gameBridge.lookup("cameraZoom", null), Lk.current = !0), jk.current = !0, Vk.gameBridge.send("setCameraZoom", 3), Qk(!0), fk(function() {
          for (const kk of Vk.gameBridge.lookup("blocksStandingOn", null)) {
            if (Kk.c.leafBeds.includes(kk)) return console.log(`Found leaf bed: ${kk}`), 1;
            if (Kk.c.woolBeds.includes(kk)) return console.log(`Found woold bed: ${kk}`), 2;
            if (Kk.c.strongBeds.includes(kk)) return console.log(`Found strong bed ${kk}`), 3
          }
          return 1
        }())) : (Lk.current = !1, Qk(!1), pk(null), fk(1)))
      })), (0, Tk.useEffect)((() => () => {
        (0, Gk.n)(Uk)
      }), []), (0, Tk.useEffect)((() => {
        Ck ? (0, Gk.o)(Uk) : ((0, Gk.n)(Uk), jk.current && (Vk.gameBridge.send("setCameraZoom", Mk.current), jk.current = !1))
      }), [Ck]), (0, Ak.n)("overlay", zk, Ek, Ck), (0, yk.jsx)(Xk.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Ck,
        timeout: 300,
        nodeRef: zk,
        unmountOnExit: !0,
        children: (0, yk.jsx)("div", {
          ref: zk,
          "data-click-sound": "off",
          onClick: kk => {
            Ek() && kk.stopPropagation()
          },
          children: (0, yk.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [ek && (0, yk.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: kk("classicGame:chooseARestedPerk")
            }), (0, yk.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: ik.g.map((Ck => (0, yk.jsxs)(lk, {
                restedEffect: Ck,
                BY: Rk,
                setChosenRestedEffect: pk,
                canClear: ek,
                children: [(0, yk.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, yk.jsx)(Yk.c, {
                    text: [{
                      icon: Ck
                    }]
                  }), ik.e[Ck].shortName]
                }), (0, yk.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: kk(ik.e[Ck].description, {
                    time: ik.e[Ck].effectLevelDurations[nk] / 6e4
                  })
                })]
              }, Ck)))
            }), (0, yk.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, yk.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, yk.jsxs)(dk.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: kk => {
                  rk ? Dk() : (ak(!0), (0, Pk.nb)((() => {
                    ak(!1), bk(!0)
                  }), !0)), kk.stopPropagation()
                },
                loading: Zk,
                children: [!rk && (0, yk.jsxs)(yk.Fragment, {
                  children: [(0, yk.jsx)(ck.c, {
                    name: "film"
                  }), " ", kk("classicGame:watchAdToGetRestedPerk")]
                }), rk && kk("classicGame:wakeUp")]
              }), (0, yk.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, yk.jsx)("div", {
                  className: Jk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === nk
                  }),
                  children: (0, yk.jsx)(Yk.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, yk.jsx)("div", {
                  className: Jk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === nk
                  }),
                  children: (0, yk.jsx)(Yk.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, yk.jsx)("div", {
                  className: Jk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === nk
                  }),
                  children: (0, yk.jsx)(Yk.c, {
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
    const lk = (0, Tk.memo)((function(kk) {
      let {
        children: ek,
        restedEffect: Ck,
        BY: Xk,
        setChosenRestedEffect: Sk,
        canClear: Tk
      } = kk;
      return Ck === Xk ? (0, yk.jsx)(dk.i, {
        onClick: kk => {
          Tk && Sk(null), kk.stopPropagation()
        },
        children: ek
      }) : (0, yk.jsx)(dk.g, {
        onClick: kk => {
          Sk(Ck), kk.stopPropagation()
        },
        children: ek
      })
    }))
  },
  44623: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      startWasmPadGameplay: () => me
    });
    var Xk = Ck(13812);
    var Sk = Ck(26),
      Tk = Ck(13707),
      wk = Ck(13722),
      ik = Ck(13039),
      Gk = Ck(13071),
      Vk = Ck(13047),
      Yk = Ck(13020);
    class dk {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(kk, ek, Ck) {
        const Xk = (0, Yk.h)(kk, ek.lookDeadzone);
        if (Math.hypot(Xk.x, Xk.y) < .9 || Math.abs(Xk.x) < Math.abs(Xk.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Ck);
        const Sk = (Tk = ek.lookSensitivityX, Math.min(1, 100 / Tk));
        var Tk;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Ck - this.fullTiltSinceMs - 250 * Sk) / (200 * Sk)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const uk = (kk, ek, Ck, Xk, Sk) => {
        let Tk = 1;
        return "boost" === Ck.lookCurve ? Tk = kk.update(ek, Ck, Sk) : kk.reset(),
          function(kk, ek) {
            let {
              yawBoost: Ck = 1,
              aiming: Xk = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Sk = (0, Yk.d)((0, Yk.h)(kk, ek.lookDeadzone), ek.lookCurve),
              Tk = 220 * Math.PI / 180,
              wk = Xk ? ek.aimLookSensitivity / 100 : 1,
              ik = ek.lookSensitivityX / 100 * wk,
              Gk = ek.lookSensitivityY / 100 * wk;
            return {
              yawRadPerSec: Sk.x * Tk * ik * Ck * (ek.invertLookX ? -1 : 1),
              pitchRadPerSec: Sk.y * Tk * .7 * Gk * (ek.invertLookY ? -1 : 1)
            }
          }(ek, Ck, {
            yawBoost: Tk,
            aiming: Xk
          })
      },
      Kk = (kk, ek) => ek ? {
        move: kk.rightStick,
        look: kk.leftStick
      } : {
        move: kk.leftStick,
        look: kk.rightStick
      };
    var Qk = Ck(1627),
      Jk = Ck(7246),
      Pk = Ck(43340),
      xk = Ck(2458),
      ck = Ck(1502),
      Ak = Ck(13077),
      yk = Ck(13597),
      Uk = Ck(13739);
    const Rk = {
        emoteWheel: Tk.h,
        quickChatWheel: yk.b,
        actionWheel: Uk.q
      },
      lk = Object.keys(Rk),
      pk = "dead",
      nk = kk => (0, Qk.m)().includes(kk),
      fk = [{
        isOpen: Tk.l,
        openButton: () => (0, ik.g)("emoteWheel"),
        aim: kk => {
          Sk.k.Xd("emoteWheelPadAim", kk)
        },
        commit: kk => {
          Sk.k.Xd("requestEmoteWheelPadCommit", kk)
        },
        close: () => {
          Sk.k.Xd("requestEmoteWheelClose")
        }
      }, {
        isOpen: yk.b,
        openButton: () => (0, ik.g)("chat"),
        aim: kk => {
          Sk.k.Xd(yk.f, kk)
        },
        commit: kk => {
          Sk.k.Xd(yk.k, kk)
        },
        close: () => {
          Sk.k.Xd(yk.j)
        },
        keptOpenBy: [pk]
      }, {
        isOpen: Uk.q,
        openButton: () => (0, ik.g)("actionButton"),
        aim: kk => {
          Sk.k.Xd(Uk.b, kk)
        },
        commit: kk => {
          Sk.k.Xd(Uk.i, kk)
        },
        close: () => {
          Sk.k.Xd(Uk.f)
        }
      }],
      Zk = () => {
        var kk;
        return null !== (kk = fk.find((kk => kk.isOpen()))) && void 0 !== kk ? kk : null
      },
      ak = kk => (0, ik.L)(kk.openButton()),
      qk = (kk, ek) => !(0, Yk.H)(kk.frame.values, ek);
    var bk = Ck(21),
      rk = Ck(2251),
      Mk = Ck(7311),
      jk = Ck(13586),
      Lk = Ck(13075),
      zk = Ck(1935),
      hk = Ck(2398),
      Dk = Ck(13544),
      Ek = Ck(13733),
      sk = Ck(2756),
      Ik = Ck(13640),
      tk = Ck(13633),
      Wk = Ck(13588);
    class Hk {
      constructor() {
        this.lostAtMs = null
      }
      update(kk, ek) {
        return kk ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= ek, ek - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class vk {
      constructor(kk, ek) {
        this.press = kk, this.release = ek, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(kk, ek, Ck, Xk) {
        if (kk && null === this.downAtMs) return this.downAtMs = Ck, this.latched = Xk, void(this.token = this.press(Xk));
        null !== this.downAtMs && (this.latched ? kk && this.end() : !ek && Ck - this.downAtMs >= 40 && this.end())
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
    const mk = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      Ok = kk => {
        let ek = null;
        const Ck = new Wk.b,
          Xk = () => {
            ek && (((kk, ek, Ck) => {
              switch (Ck.kind) {
                case "reload":
                  return void ek.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void ek.specialActionUp(Ck.action);
                case "customButton":
                  return void sk.gameBridge.send("pressCustomButton", {
                    id: Ck.id,
                    down: !1
                  });
                case "touchButton":
                  kk.pressTouchButton(!1)
              }
            })(kk, ek.bodies, ek.action), ek = null)
          },
          Tk = (Ck, Sk, Tk, wk) => {
            Xk(), ek = {
              action: Sk,
              bodies: Ck,
              heldBy: Tk,
              atMs: wk
            }, ((kk, ek, Ck) => {
              switch (Ck.kind) {
                case "reload":
                  return ek.reloadGun(), void ek.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void ek.specialActionDown(Ck.action);
                case "customButton":
                  return void sk.gameBridge.send("pressCustomButton", {
                    id: Ck.id,
                    down: !0
                  });
                case "touchButton":
                  kk.pressTouchButton(!0)
              }
            })(kk, Ck, Sk)
          };
        return {
          update: (wk, Vk, dk, uk) => {
            var Kk;
            const Qk = (0, Ik.j)(kk.contextActionInputs()),
              Jk = null !== (Kk = Qk[0]) && void 0 !== Kk ? Kk : mk;
            (0, tk.d)((0, Ik.g)(Jk) ? Jk : null);
            const Pk = (0, Ik.c)(Qk);
            (0, tk.e)(Pk);
            const xk = (0, ik.g)("actionButton");
            if (Pk) {
              const kk = Ck.update(Vk.wasPressed(xk), Vk.isHeld(xk), dk, uk);
              "tap" === kk ? Tk(wk, Jk, [xk], dk) : "hold" === kk && (Gk.d.consumeButton(xk), Sk.k.Xd(Uk.k, Qk))
            } else Ck.release(), Vk.wasPressed(xk) && Tk(wk, Jk, [xk], dk);
            ek && dk - ek.atMs >= 40 && !ek.heldBy.some((kk => (0, Yk.H)(Vk.frame.values, kk))) && Xk()
          },
          pressPicked: (kk, ek) => {
            Tk(kk, ek, [(0, ik.g)("menuConfirm"), (0, ik.g)("actionButton")], performance.now())
          },
          release: () => {
            Ck.release(), Xk(), (0, tk.d)(null), (0, tk.e)(!1)
          }
        }
      };
    var gk = Ck(13011);
    var Nk = Ck(13651),
      Bk = Ck(447),
      Fk = Ck(4791),
      ke = Ck(13062),
      ee = Ck(13805);
    class Ce {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(kk, ek) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = ek, this.graceEndsMs = ek + 500);
        const Ck = ek < this.graceEndsMs;
        return Ck && (kk.sneakPressed || kk.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, ek + 300))), kk.sneakHeld ? Ck && kk.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: kk.sneakHeld && !this.ignoringHeld,
          sneakPressed: kk.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: kk.sneakTogglePressed && !Ck
        }
      }
    }
    var Xe = Ck(13786),
      Se = Ck(13656),
      oe = Ck(13662),
      Te = Ck(13670);
    class we {
      constructor(kk) {
        this.bodies = kk, this.gesture = new Wk.b, this.zoomBodies = null
      }
      update(kk, ek, Ck, Xk, Sk) {
        if (!Sk) return this.release(), kk.wasPressed(ek);
        if (null !== this.zoomBodies) return kk.isHeld(ek) || this.endZoom(), !1;
        const Tk = this.gesture.update(kk.wasPressed(ek), kk.isHeld(ek), Ck, Xk);
        return "hold" === Tk && kk.isHeld(ek) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Tk
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var kk;
        null === (kk = this.zoomBodies) || void 0 === kk || kk.zoom(!1), this.zoomBodies = null
      }
    }
    var ie = Ck(13549),
      Ge = Ck(13615);
    const Ve = () => ie.c[(0, Vk.j)().tapHoldTime].wheelMs,
      Ye = () => ((0, jk.c)(), (0, Ge.c)("controllerMenuKey")),
      de = (kk, ek, Ck) => new vk((Ck => {
        const Xk = kk.bodies();
        return {
          bodies: Xk,
          press: ek(Xk, Ck)
        }
      }), (kk => {
        let {
          bodies: ek,
          press: Xk
        } = kk;
        Ck(ek, Xk)
      })),
      ue = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Ke = kk => {
        const ek = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Ck = ue;
        const Tk = new Ce,
          wk = Sk.k.subscribe("appManagerUpdated|activeInputDevice", (ek => {
            kk.deviceChanged(ek)
          }));
        let dk = null,
          uk = 0;
        const Qk = () => {
          dk = null, (0, Se.e)(null)
        };
        let fk = !1;
        const Zk = new Hk,
          ak = kk.look,
          qk = new Wk.b,
          jk = new Wk.b,
          sk = Ok(kk),
          Ik = Sk.k.subscribe(Uk.m, (ek => {
            sk.pressPicked(kk.bodies(), ek)
          })),
          tk = de(kk, ((kk, ek) => kk.primaryFireDown(!ek)), ((kk, ek) => {
            kk.primaryFireUp(ek)
          })),
          vk = de(kk, (kk => kk.altFireDown()), ((kk, ek) => {
            kk.altFireUp(ek)
          }));
        let mk = !1,
          Ge = -1 / 0,
          Ke = !1,
          Qe = !1;
        const Je = (0, Dk.d)(Yk.Z),
          Pe = (0, Dk.d)(Yk.Z),
          xe = new Wk.b;
        let ce = !1;
        const Ae = new we((() => kk.bodies())),
          ye = () => {
            Je.reset(), Pe.reset(), xe.release(), Ae.release(), (0, Te.h)(!1), ak.release(), tk.cancel(), (0, oe.g)(!1), vk.cancel(), sk.release(), qk.release(), jk.release(), Qk()
          },
          Ue = function() {
            let Xk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            ye(), Ke = !1, Xk || (mk = !1, Ck = ue, Object.assign(ek, {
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
        let Re = !1;
        const le = function(Xk, wk, Gk) {
            let dk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, zk.i)()) return void(Re || (Re = !0, mk = !1, kk.stopMoving()));
            Re = !1;
            const uk = (0, Vk.j)(),
              Kk = ((kk, ek) => {
                const Ck = (0, Yk.h)(kk, ek),
                  Xk = Math.min(1, Math.hypot(Ck.x, Ck.y));
                return {
                  magnitude: Xk,
                  speed: Math.min(1, Xk / .8),
                  headingOffset: 0 === Xk ? 0 : Math.atan2(Ck.x, -Ck.y),
                  x: Ck.x,
                  y: Ck.y
                }
              })(wk, uk.moveDeadzone),
              Qk = (0, ik.g)("sprint");
            Ck = ((kk, ek) => {
              let {
                sprintPressed: Ck,
                magnitude: Xk,
                autoSprint: Sk,
                nowMs: Tk
              } = ek;
              const wk = Ck ? Tk : kk.latchedAtMs,
                ik = (kk => {
                  let {
                    running: ek,
                    magnitude: Ck,
                    sprintPressed: Xk,
                    autoSprint: Sk
                  } = kk;
                  return !(Ck < .5) && (!!Xk || !!(Sk && Ck >= .9) || ek)
                })({
                  running: kk.running,
                  magnitude: Xk,
                  sprintPressed: Tk - wk <= 1e3,
                  autoSprint: Sk
                });
              return {
                running: ik,
                latchedAtMs: ik ? -1 / 0 : wk
              }
            })(Ck, {
              sprintPressed: Xk.wasPressed(Qk),
              magnitude: Kk.magnitude,
              autoSprint: uk.autoSprint,
              nowMs: Gk
            }), ek.running = Ck.running, ek.sprintHeld = Xk.isHeld(Qk), ek.x = Kk.x, ek.y = Kk.y, ek.magnitude = Kk.speed, ek.headingOffset = Kk.headingOffset, Kk.magnitude > 0 && (!mk || Gk - Ge >= 1e3) && (Ge = Gk, Sk.k.Xd("stickMoved")), mk = Kk.magnitude > 0;
            const Jk = (0, ik.g)("jump");
            if (ek.jumpHeld = Xk.isHeld(Jk), ek.jumpPressed = Xk.wasPressed(Jk), ek.jumpPressed && kk.bodies().jumpDown(), dk) return void kk.move(ek, null);
            const Pk = (0, ik.g)("sneak"),
              xk = Tk.filter({
                sneakHeld: Xk.isHeld(Pk),
                sneakPressed: Xk.wasPressed(Pk),
                sneakTogglePressed: Ae.update(Xk, (0, ik.g)("sneakToggle"), Gk, Ve(), kk.zoomAllowed())
              }, Gk);
            kk.move(ek, {
              ...xk,
              mode: uk.sneakMode
            })
          },
          pe = (kk, ek) => {
            const Ck = (0, ik.g)("chat");
            if ("off" === (0, Vk.j)().quickChat) return void(kk.wasPressed(Ck) && (Gk.d.consumeButton(Ck), Sk.k.Xd(Nk.e)));
            const Xk = qk.update(kk.wasPressed(Ck), kk.isHeld(Ck), ek, Ve());
            "tap" === Xk || "hold" === Xk && null === (0, hk.e)() ? Sk.k.Xd(Nk.e) : "hold" === Xk && (Gk.d.consumeButton(Ck), Sk.k.Xd(yk.m))
          },
          ne = (ek, Ck) => {
            ((kk, ek) => {
              const Ck = (0, Ek.e)(),
                Xk = (0, ik.g)("emoteWheel");
              if ("wheel" === (0, Vk.j)().emoteButton) return kk.wasPressed(Xk) && (Gk.d.consumeButton(Xk), Sk.k.Xd("requestEmoteWheelPadOpen", !0)), (0, Ek.e)() !== Ck;
              const Tk = jk.update(kk.wasPressed(Xk), kk.isHeld(Xk), ek, Ve());
              return "tap" === Tk ? Sk.k.Xd("requestEmoteRepeatLast") : "hold" === Tk && (Gk.d.consumeButton(Xk), Sk.k.Xd("requestEmoteWheelPadOpen", !1)), (0, Ek.e)() !== Ck
            })(ek, Ck) || pe(ek, Ck), ek.wasPressed((0, ik.g)("inventory")) && (Gk.d.consumeButton((0, ik.g)("inventory")), (0, rk.J)(Ye(), "inventory", kk.hasFullInventory())), ek.wasPressed((0, ik.g)("pause")) && (Gk.d.consumeButton((0, ik.g)("pause")), (0, Mk.f)(Ye())), ek.wasPressed((0, ik.g)("leaderboard")) && !(0, Jk.i)() && (Gk.d.consumeButton((0, ik.g)("leaderboard")), ((kk, ek) => {
              if ("shop" === (0, ke.e)()) return Sk.k.Xd(ee.i), void(0, rk.P)(kk, Bk.q.SHOP, !0);
              (0, rk.R)(kk, ek, (0, Fk.s)())
            })(Ye(), kk.hasLobbyTab()))
          },
          fe = (ek, Ck) => {
            const Xk = kk.bodies();
            ((ek, Ck) => {
              const Xk = (0, ik.g)("attack"),
                Sk = ek.wasPressed(Xk);
              Sk && !tk.isLatched() && (fk = kk.targetsBlock()), tk.update(Sk, ek.isHeld(Xk), Ck, "toggle" === (0, Vk.j)().attackMode), tk.isLatched() && fk ? Zk.update(kk.targetsBlock(), Ck) && tk.unlatch() : Zk.reset(), (0, oe.g)(tk.isLatched())
            })(ek, Ck), vk.update(ek.wasPressed((0, ik.g)("use")), ek.isHeld((0, ik.g)("use")), Ck, !1), Je.update(ek.isHeld((0, ik.g)("hotbarPrevious")), Ck) && kk.scrollHotbar(-1), Pe.update(ek.isHeld((0, ik.g)("hotbarNext")), Ck) && kk.scrollHotbar(1), ((ek, Ck, Xk) => {
              const Sk = (0, ik.g)("perspective"),
                Tk = (0, ik.g)("pickBlock"),
                wk = kk.pickBlockAllowed();
              (0, Te.h)(wk && !ce && kk.targetsBlock());
              const Gk = () => {
                Ck.pickBlock() && (ce = !0, (0, Te.h)(!1))
              };
              if (!wk || Tk !== Sk) return xe.release(), ek.wasPressed(Sk) && Ck.swapCameraZoom(), void(wk && ek.wasPressed(Tk) && Gk());
              const Vk = xe.update(ek.wasPressed(Tk), ek.isHeld(Tk), Xk, Ve());
              "tap" === Vk ? Gk() : "hold" === Vk && Ck.swapCameraZoom()
            })(ek, Xk, Ck), ((ek, Ck, Xk) => {
              const Sk = (0, ik.g)("drop");
              if (ek.wasPressed(Sk)) {
                Ck.dropItem(!1);
                const kk = (0, Vk.j)();
                "off" !== kk.buttonRepeat && (dk = Xk, uk = ie.c[kk.tapHoldTime].dropStackMs, (0, Se.e)(uk))
              }
              null !== dk && (!ek.isHeld(Sk) || kk.selectedSlotEmpty() ? Qk() : Xk - dk >= uk && (Qk(), Ck.dropItem(!0)))
            })(ek, Xk, Ck), sk.update(Xk, ek, Ck, Ve()), ne(ek, Ck)
          },
          Ze = Gk.d.register({
            name: "gameplay",
            isActive: () => {
              const ek = mk && "keyboardMouse" === bk.b.get("activeInputDevice") && !(0, Lk.I)(),
                Ck = (0, Lk.k)() ? [pk] : [];
              return ((0, Lk.k)() || ek) && (0, Ak.f)(Ck) && kk.hasPlayer()
            },
            onFrame: kk => {
              const ek = performance.now(),
                Ck = (0, Vk.j)(),
                Sk = ((kk, ek) => ek ? {
                  ...kk,
                  isHeld: Ck => Ck !== ek && kk.isHeld(Ck),
                  wasPressed: Ck => Ck !== ek && kk.wasPressed(Ck),
                  wasReleased: Ck => Ck !== ek && kk.wasReleased(Ck),
                  value: Ck => Ck === ek ? 0 : kk.value(Ck)
                } : kk)(kk, ((kk, ek, Ck) => Ck && kk.gyroAiming && "button" === kk.gyroActivation && kk.gyroButton !== ek ? kk.gyroButton : null)(Ck, (0, ik.g)("pause"), (0, Xk.e)().isSupported())),
                wk = Kk(Sk, Ck.swapSticks);
              return (0, Lk.k)() ? (Ke = !1, (0, Ak.f)() ? (Qe = !1, ak.update(wk.look, Ck, Sk.isHeld((0, ik.g)("use"))), le(Sk, wk.move, ek), void fe(Sk, ek)) : (Qe || (Qe = !0, Tk.lostToPadScreen(), Ue()), void pe(Sk, ek))) : (Ke || (ye(), Ke = !0), void le(Sk, wk.move, ek))
            },
            onDeactivate: kk => {
              (0, Lk.k)() && Tk.lostToPadScreen(), Ue(kk)
            },
            onPeekFrame: ek => {
              (0, Lk.k)() && (0, Ak.f)(lk) && kk.hasPlayer() ? le(ek, Kk(ek, (0, Vk.j)().swapSticks).move, performance.now(), !0) : Ue()
            }
          }),
          ae = (kk => {
            const ek = [(0, Ak.h)(pk, (() => kk.hasPlayer() && kk.isPlayerDead())), (0, Ak.h)("sleeping", (() => nk(Pk.g))), (0, Ak.h)("turnstile", (() => nk(ck.h))), (0, Ak.h)("videoAd", xk.g), (0, Ak.h)("replay", (() => (0, Jk.i)() || kk.isReplayMode())), (0, Ak.h)("freeCamera", (() => kk.isFreeCameraOn())), ...Object.entries(Rk).map((kk => {
              let [ek, Ck] = kk;
              return (0, Ak.h)(ek, Ck)
            }))];
            return () => {
              for (const kk of ek) kk()
            }
          })(kk),
          qe = (() => {
            const kk = Sk.k.subscribe(gk.e, (kk => {
              !kk && (0, Lk.k)() && "inGame" === bk.b.get("gameState") && Sk.k.Xd("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Sk.k.unsubscribe(kk)
            }
          })();
        return () => {
          Ue(), kk.uninstall(), (0, Xe.i)(!1), (0, Te.h)(!1), Sk.k.unsubscribe(wk), Sk.k.unsubscribe(Ik), Ze(), ae(), qe(), ak.uninstall()
        }
      };
    var Qe = Ck(44726),
      Je = Ck(2792),
      Pe = Ck(44626),
      xe = Ck(8612),
      ce = Ck(8602),
      Ae = Ck(44631),
      ye = Ck(42602),
      Ue = Ck(8623),
      Re = Ck(44717),
      le = Ck(4737),
      pe = Ck(4814);
    const ne = kk => {
        const ek = Ue.e.indexOf(kk);
        if (ek < 0) throw new Error(`No core action "${kk}"`);
        return ek
      },
      fe = ne("primary-fire"),
      Ze = ne("alt-fire"),
      ae = ne("mid-fire"),
      qe = ne("jump"),
      be = ne("ReloadGun"),
      re = ne("SwapCameraZoom"),
      Me = ne("Zoom"),
      je = ne("TouchAction1"),
      Le = {
        SpecialAction1: ne("SpecialAction1"),
        SpecialAction2: ne("SpecialAction2")
      },
      ze = (kk, ek) => {
        (0, le.p)(xe.sb.PadAction, kk, 0, 0, (0, le.n)(ek, performance.now()))
      },
      he = kk => {
        ze(kk, Pe.td.Down)
      },
      De = kk => {
        ze(kk, 0)
      },
      Ee = kk => {
        he(kk), De(kk)
      },
      se = () => {
        const kk = (0, ye.f)();
        return null !== kk && void 0 !== kk && kk.isCoreRunning ? kk : null
      },
      Ie = kk => Pe.u.playerFlags(kk.api.apiView, 0),
      te = kk => null !== kk && Pe.u.targetBlockId(kk.api.apiView, 0) !== Pe.cd,
      We = () => {
        const kk = (0, Xk.e)(),
          ek = new dk;
        let Ck = !1;
        const Sk = (kk, ek) => {
            (0, le.p)(xe.sb.PadLook, Pe.Ed.Rate, kk, ek, 0)
          },
          Tk = () => {
            Ck = !1, ek.reset(), Sk(0, 0)
          };
        return {
          update: (Xk, Tk, wk) => {
            Ck || (kk.discardPending(), Ck = !0);
            const ik = uk(ek, Xk, Tk, wk, performance.now());
            Sk(ik.yawRadPerSec, ik.pitchRadPerSec);
            const Gk = kk.drainLookDelta();
            0 === Gk.rD && 0 === Gk.zD || (0, le.p)(xe.sb.PadLook, Pe.Ed.Gyro, Gk.rD, Gk.zD, 0)
          },
          release: Tk,
          uninstall: Tk
        }
      },
      He = () => {
        const kk = se();
        return null !== kk && 0 !== (Ie(kk) & Pe.Id.PadSneakToggled)
      },
      ve = () => {
        const kk = (kk => {
          const ek = kk => function() {
            return (0, Re.d)(), kk(...arguments)
          };
          return {
            primaryFireDown: ek((kk => (ze(fe, Pe.td.Down | (kk ? Pe.td.Repeat : 0)), 0))),
            primaryFireUp: ek((() => {
              De(fe)
            })),
            altFireDown: ek((() => (he(Ze), 0))),
            altFireUp: ek((() => {
              De(Ze)
            })),
            jumpDown: ek((() => {
              Ee(qe)
            })),
            specialActionDown: ek((kk => {
              he(Le[kk])
            })),
            specialActionUp: ek((kk => {
              De(Le[kk])
            })),
            reloadGun: ek((() => {
              Ee(be)
            })),
            dropItem: ek((kk => {
              ze(Pe.xd.Drop, Pe.td.Down | (kk ? Pe.td.Stack : 0))
            })),
            swapCameraZoom: ek((() => {
              Ee(re)
            })),
            zoom: ek((kk => {
              kk ? he(Me) : De(Me)
            })),
            pickBlock: ek((() => (Ee(ae), te(kk()))))
          }
        })(se);
        let ek = !1,
          Ck = null;
        const Xk = () => {
          var kk;
          null === (kk = Ck) || void 0 === kk || kk(), Ck = null
        };
        return {
          bodies: () => kk,
          look: We(),
          move: (kk, Ck) => {
            var Sk;
            Xk();
            const {
              bits: Tk,
              flips: wk
            } = (kk => {
              if (null === kk) return {
                bits: Pe.Bd.Peek,
                flips: 0
              };
              const ek = kk.sneakHeld ? Pe.Bd.SneakHeld : 0;
              return "hold" === kk.mode ? {
                bits: ek | Pe.Bd.SneakHoldMode,
                flips: kk.sneakTogglePressed ? 1 : 0
              } : {
                bits: ek,
                flips: kk.sneakPressed || kk.sneakTogglePressed ? 1 : 0
              }
            })(Ck);
            null !== (Sk = se()) && void 0 !== Sk && Sk.padMove(kk.x, kk.y, kk.magnitude, kk.headingOffset, (kk => Pe.Bd.Active | (kk.jumpHeld ? Pe.Bd.JumpHeld : 0) | (kk.jumpPressed ? Pe.Bd.JumpPressed : 0) | (kk.running ? Pe.Bd.Running : 0) | (kk.sprintHeld ? Pe.Bd.SprintHeld : 0))(kk) | Tk, wk) && (ek = !0), (0, Xe.i)(He())
          },
          stopMoving: () => {
            var kk;
            ek && (ek = !(null !== (kk = se()) && void 0 !== kk && kk.padMove(0, 0, 0, 0, 0, 0)), Xk(), Ck = (0, ce.w)((() => {
              Xk(), (0, Xe.i)(He())
            })))
          },
          uninstall: Xk,
          deviceChanged: kk => {
            var Ck;
            "touch" === kk ? ((0, Xe.i)(!1), null !== (Ck = se()) && void 0 !== Ck && Ck.padMove(0, 0, 0, 0, Pe.Bd.EndToggle, 0) && (ek = !1)) : "gamepad" === kk && (0, Xe.i)(He())
          },
          hasPlayer: () => null !== se(),
          isPlayerDead: () => {
            var kk;
            return !1 === (null === (kk = se()) || void 0 === kk ? void 0 : kk.localPlayerAlive())
          },
          isReplayMode: () => {
            const kk = se();
            return null !== kk && 0 !== (Ie(kk) & Pe.Id.Replay)
          },
          isFreeCameraOn: () => {
            const kk = se();
            return null !== kk && 0 !== (Ie(kk) & Pe.Id.FreeCam)
          },
          targetsBlock: () => te(se()),
          selectedSlotEmpty: () => {
            var kk;
            return !(null !== (kk = se()) && void 0 !== kk && kk.items.held())
          },
          pickBlockAllowed: () => (0, Qe.g)((kk => Je.c.get(kk))) && !!Je.c.get("canPickBlocks"),
          zoomAllowed: () => !!Je.c.get("canUseZoomKey"),
          scrollHotbar: kk => {
            ze(Pe.xd.Hotbar, Pe.td.Down | (kk > 0 ? Pe.td.Next : 0))
          },
          hasFullInventory: Ae.m,
          hasLobbyTab: () => (0, pe.b)({
            lobbyLeaderboardInfo: Je.c.get("lobbyLeaderboardInfo"),
            lobbyManage: Je.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var kk, ek, Ck, Xk;
            const Sk = se();
            return {
              holdingGun: !1 !== (null === Sk || void 0 === Sk ? void 0 : Sk.localPlayerAlive()) && "Gun" === (null === Sk || void 0 === Sk || null === (kk = Sk.items.held()) || void 0 === kk || null === (ek = kk.typeObj) || void 0 === ek ? void 0 : ek.type),
              customButtons: null !== (Ck = Je.c.get("customButtons")) && void 0 !== Ck ? Ck : null,
              touchscreenActionButton: null !== (Xk = Je.c.get("touchscreenActionButton")) && void 0 !== Xk ? Xk : null
            }
          },
          pressTouchButton: kk => {
            kk ? he(je) : De(je)
          }
        }
      },
      me = () => {
        const kk = Ke(ve()),
          ek = (() => {
            let kk = null,
              ek = !1,
              Ck = !1;
            return Gk.d.register({
              name: "wheel",
              isActive: () => null !== Zk(),
              peek: () => {
                const kk = Zk();
                return kk && ak(kk) ? null : {
                  over: "gameplay",
                  stick: (0, Vk.j)().swapSticks ? "right" : "left"
                }
              },
              onFrame: Xk => {
                var Sk;
                const Tk = Zk();
                if (!Tk) return;
                if (null !== (0, Ak.d)([...lk, ...null !== (Sk = Tk.keptOpenBy) && void 0 !== Sk ? Sk : []])) return void Tk.close();
                const Yk = Tk.openButton(),
                  dk = Kk(Xk.frame, (0, Vk.j)().swapSticks),
                  uk = ak(Tk) ? dk.move : dk.look;
                kk !== Tk ? (kk = Tk, ek = !qk(Xk, Yk) || Math.hypot(uk.x, uk.y) >= wk.J, Ck = !1) : Ck && (Ck = !1, qk(Xk, Yk) && (ek = !1)), Tk.aim(uk);
                const Qk = (0, ik.g)("menuConfirm"),
                  Jk = (0, ik.g)("menuBack");
                return Xk.wasPressed(Jk) ? (Gk.d.consumeButton(Jk), void Tk.close()) : Xk.wasPressed(Qk) || Xk.wasPressed(Yk) ? (Gk.d.consumeButton(Qk), Gk.d.consumeButton(Yk), void Tk.commit(!1)) : void(ek && qk(Xk, Yk) && (ek = !1, Tk.commit(!0)))
              },
              onDeactivate: () => {
                Ck = null !== kk && Zk() === kk, Ck || (kk = null, ek = !1)
              }
            })
          })(),
          Ck = null;
        return () => {
          kk(), ek(), null === Ck || void 0 === Ck || Ck()
        }
      }
  },
  44703: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk
    });
    var Xk = Ck(44712),
      Sk = Ck(43151);

    function Tk(kk) {
      return {
        current: () => kk,
        watch: () => () => {}
      }
    }

    function wk() {}
    const ik = Object.freeze([0, 0, 0]),
      Gk = {
        states: {
          health: Tk({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Tk({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Tk({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Tk({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Tk({}),
          creativeVisibility: Tk({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Tk(null),
          heldItemAim: Tk({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Tk(!1),
          gliderBoostFuel: Tk(0),
          flight: Tk({
            canFly: !1,
            flying: !1
          }),
          crafting: Tk({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Tk({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Tk({}),
          fullInventory: Tk(!1),
          crosshairTarget: Tk({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Tk(!0),
          freeCamera: Tk({
            allowed: !1,
            movesFly: !1
          }),
          replay: Tk(null),
          replayEdits: Tk(null),
          replayRecorder: Tk(Sk.e),
          replayVideoExporting: Tk(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: wk,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: wk,
          setInventoryOpen: wk,
          changeIronChestPasskey: wk,
          dragReplayCamera: wk,
          applyTemporaryThirdPerson: wk,
          holdEmoteWheel: wk,
          recordFlyingMiddleText: wk,
          focusCrafting: wk,
          craftRecipe: () => ({
            CG: 0,
            ti: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: wk,
          setShopOpen: wk,
          buyShopItem: wk,
          saveBedwarsQuickBuy: wk,
          setLobbyPromoShown: wk,
          lobbyManage: wk,
          sendChatMessage: () => !1,
          ignorePlayer: wk,
          reportPlayer: wk,
          reportWorldCodeChat: wk,
          requestDiscordReportKey: wk,
          reportLobbyOrGame: wk,
          playEmote: wk,
          updateMyCosmetic: wk,
          writeOnBoard: wk,
          writeBook: wk,
          writeNameTag: wk,
          setCustomLobbyBlock: wk,
          openIronChest: wk,
          sendCodeCollab: wk,
          clickCodeBlock: wk,
          bindCustomButtonKeys: wk,
          pressCustomButton: wk,
          moveReplayFreecam: wk,
          holdReplayFreecamVertical: wk,
          respawn: wk,
          wakeUp: wk,
          requestLeaderboard: wk,
          completeTask: wk,
          setServerCookie: wk,
          achievementRequest: wk,
          answerUiRequest: wk,
          chooseRewardedAd: wk,
          answerCreatorPurchase: wk,
          setCameraZoom: wk,
          setFreeCameraMovesFly: wk,
          setBlockHighlight: wk,
          setCrosshairInteractPrompt: wk,
          setLookSensitivity: wk,
          replayAction: wk,
          setReplayPlaying: wk,
          seekReplay: wk,
          setReplayCameraMode: wk,
          syncReplayCameraMode: wk,
          setReplayCameraKeyframe: wk,
          moveReplayCameraKeyframe: wk,
          deleteReplayCameraKeyframes: wk,
          setReplayPlaybackMark: wk,
          playReplayFromStart: wk,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: wk,
          exportReplayVideo: wk,
          toggleRecording: wk,
          saveClip: wk,
          setRecorderPrefs: wk,
          setReplayViewerOpen: wk
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Xk.d,
          worldCodeAiGameState: () => Xk.h
        },
        lookups: {
          localPos: () => ik,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  44717: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      e: () => Tk,
      g: () => Sk
    });
    let Xk = null;

    function Sk(kk) {
      Xk = kk
    }

    function Tk(kk) {
      Xk === kk && (Xk = null)
    }

    function wk() {
      var kk;
      null === (kk = Xk) || void 0 === kk || kk()
    }
  },
  44638: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => nk,
      C: () => lk,
      E: () => qk,
      G: () => yk,
      H: () => Uk,
      K: () => Pk,
      M: () => fk,
      P: () => rk,
      Q: () => Qk,
      S: () => hk,
      U: () => ck,
      X: () => xk,
      Y: () => Ak,
      Z: () => Rk,
      c: () => Sk,
      g: () => jk,
      h: () => Mk,
      j: () => bk,
      l: () => Kk,
      n: () => Jk,
      p: () => ak,
      r: () => zk,
      v: () => pk,
      y: () => Lk,
      z: () => Zk
    });
    var Xk = Ck(4130);
    const Sk = {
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

    function Tk(kk, ek) {
      return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => ek(kk))) : kk : Array.from(kk, (kk => ek(kk)))
    }

    function wk(kk) {
      if ("string" !== typeof kk) return kk;
      for (let ek = 0; ek < kk.length; ek++) {
        const Ck = kk.charCodeAt(ek);
        if (Ck >= 55296 && Ck <= 57343) return Gk.decode(ik.encode(kk))
      }
      return kk
    }
    const ik = new TextEncoder,
      Gk = new TextDecoder;

    function Vk(kk) {
      return kk
    }
    let Yk;

    function dk(kk) {
      return null === kk || "object" !== typeof kk ? kk : [wk(kk.policy), wk(kk.zi)]
    }

    function uk(kk) {
      return null === kk || "object" !== typeof kk ? kk : [Tk(kk.CT, Vk), Tk(kk.bi, Vk)]
    }

    function Kk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Qw), wk(ek.Jw)];
      var ek
    }

    function Qk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.id, ek.accepted];
      var ek
    }

    function Jk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.VX, wk(ek.YX), ek.dX, wk(ek.QX), ek.cX, ek.AX, ek.sG, wk(ek.IG), wk(ek.tG)];
      var ek
    }

    function Pk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.Di, Vk), ek.Ei];
      var ek
    }

    function xk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.xw, (kk => wk(kk))), wk(ek.Aw), ek.yw];
      var ek
    }

    function ck(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.TG, Vk), wk(ek.wG), wk(ek.iG), ek.GG];
      var ek
    }

    function Ak(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.CS), wk(ek.XS)];
      var ek
    }

    function yk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.QG)];
      var ek
    }

    function Uk(kk) {
      return wk(kk)
    }

    function Rk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Wi), wk(ek.Hi), wk(ek.policy), wk(ek.zi), Tk(ek.mi, (kk => wk(kk)))];
      var ek
    }

    function lk(kk) {
      return dk(kk)
    }

    function pk(kk) {
      return dk(kk)
    }

    function nk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Pw)];
      var ek
    }

    function fk(kk) {
      return kk
    }

    function Zk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Oi), wk(ek.gi)];
      var ek
    }

    function ak(kk) {
      return wk(kk)
    }

    function qk(kk) {
      return uk(kk)
    }

    function bk(kk) {
      return uk(kk)
    }

    function rk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.BY)];
      var ek
    }

    function Mk(kk) {
      return (Yk ??= (0, Xk.h)().map((kk => kk.name)), Yk).map((ek => {
        return "string" === typeof(Ck = kk[ek]) ? wk(Ck) : Tk(Ck, Vk);
        var Ck
      }))
    }

    function jk(kk) {
      return wk(kk)
    }

    function Lk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Uw), wk(ek.Rw)];
      var ek
    }

    function zk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Ww), ek.accepted, ek.Hw];
      var ek
    }

    function hk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.lw, ek.pw, ek.nw];
      var ek
    }
  },
  44726: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Sk
    });
    const Xk = ["creative", "useCreativeInventory"];

    function Sk(kk) {
      return Boolean(kk("creative")) || Boolean(kk("useCreativeInventory"))
    }
  },
  43355: (kk, ek, Ck) => {
    function Xk(kk) {
      return kk.includes("Leaf Bed")
    }

    function Sk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !Xk(kk)
    }

    function Tk(kk) {
      return kk.includes(" Strongbed")
    }

    function wk(kk) {
      return Xk(kk) || Sk(kk) || Tk(kk)
    }
    Ck.d(ek, {
      e: () => wk,
      g: () => Xk,
      i: () => Tk,
      j: () => Sk
    })
  },
  43349: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik
    });
    var Xk = Ck(43355),
      Sk = Ck(10567);
    let Tk = null;

    function wk() {
      if (null !== Tk) return Tk;
      const kk = [],
        ek = [],
        Ck = [],
        wk = [];
      for (const Tk of Object.keys(Sk.n))(0, Xk.g)(Tk) ? kk.push(Tk) : (0, Xk.j)(Tk) && ek.push(Tk), (0, Xk.i)(Tk) && Ck.push(Tk), (Tk.includes(" Bed Head") || Tk.includes(" Strongbed Head")) && wk.push(Tk);
      return Tk = {
        leafBeds: kk,
        woolBeds: ek,
        strongBeds: Ck,
        beds: [...kk, ...ek, ...Ck],
        bedHeads: wk
      }, Tk
    }
    const ik = {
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
  43343: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      f: () => Sk,
      i: () => Gk,
      l: () => Tk,
      m: () => Vk,
      p: () => Xk,
      t: () => ik
    });
    let Xk = function(kk) {
        return kk[kk.DEFAULT = 0] = "DEFAULT", kk[kk.BOAT = 1] = "BOAT", kk[kk.GLIDER = 2] = "GLIDER", kk[kk.BALLOON = 3] = "BALLOON", kk[kk.SLEEPING = 4] = "SLEEPING", kk[kk.RIDING_MOB = 5] = "RIDING_MOB", kk[kk.CAR = 6] = "CAR", kk[kk.HOVERCRAFT = 7] = "HOVERCRAFT", kk
      }({}),
      Sk = function(kk) {
        return kk[kk.WOOD = 0] = "WOOD", kk[kk.OBSIDIAN = 1] = "OBSIDIAN", kk[kk.SPEED = 2] = "SPEED", kk
      }({}),
      Tk = function(kk) {
        return kk[kk.WOOD = 0] = "WOOD", kk[kk.IRON = 1] = "IRON", kk[kk.GOLD = 2] = "GOLD", kk[kk.DIAMOND = 3] = "DIAMOND", kk
      }({}),
      wk = function(kk) {
        return kk[kk.YELLOW = 0] = "YELLOW", kk[kk.WHITE = 1] = "WHITE", kk[kk.RED = 2] = "RED", kk[kk.PURPLE = 3] = "PURPLE", kk[kk.PINK = 4] = "PINK", kk[kk.ORANGE = 5] = "ORANGE", kk[kk.MAGENTA = 6] = "MAGENTA", kk[kk.LIME = 7] = "LIME", kk[kk.LIGHT_GRAY = 8] = "LIGHT_GRAY", kk[kk.LIGHT_BLUE = 9] = "LIGHT_BLUE", kk[kk.GREEN = 10] = "GREEN", kk[kk.GRAY = 11] = "GRAY", kk[kk.CYAN = 12] = "CYAN", kk[kk.BROWN = 13] = "BROWN", kk[kk.BLUE = 14] = "BLUE", kk[kk.BLACK = 15] = "BLACK", kk
      }({}),
      ik = function(kk) {
        return kk[kk.ROTATION_1 = 0] = "ROTATION_1", kk[kk.ROTATION_2 = 1] = "ROTATION_2", kk[kk.ROTATION_3 = 2] = "ROTATION_3", kk[kk.ROTATION_4 = 3] = "ROTATION_4", kk
      }({}),
      Gk = function(kk) {
        return kk[kk.KART = 0] = "KART", kk[kk.OFF_ROADER = 1] = "OFF_ROADER", kk[kk.CAR = 2] = "CAR", kk[kk.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", kk[kk.ARMORED_CAR = 4] = "ARMORED_CAR", kk[kk.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", kk[kk.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", kk[kk.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", kk
      }({});
    Xk.DEFAULT, Xk.BOAT, Sk.SPEED, Xk.GLIDER, Tk.DIAMOND, Xk.BALLOON, wk.BLACK, Xk.SLEEPING, ik.ROTATION_4, Xk.RIDING_MOB, Xk.CAR, Gk.MOONSTONE_MINING_DRILL, Xk.HOVERCRAFT;
    let Vk = function(kk) {
      return kk[kk.NORMAL = 0] = "NORMAL", kk[kk.GLIDING = 1] = "GLIDING", kk[kk.FLOATING = 2] = "FLOATING", kk
    }({})
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);