export const id = 170;
export const ids = [170];
export const modules = {
  42301: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Fe,
      g: () => Ve
    });
    var Me = Ne(3993),
      qe = Ne(1966),
      ye = Ne(64),
      Ye = Ne(9560),
      te = Ne(3963),
      le = Ne(1663),
      se = Ne(2640),
      Qe = Ne(2610),
      xe = Ne(1974),
      Re = Ne(1535),
      Le = Ne(42305),
      me = Ne(1373),
      he = Ne.n(me),
      ue = Ne(1802),
      He = Ne(1874),
      Xe = Ne(1639),
      de = Ne(1411);
    const Ve = "SleepingOverlay";

    function Fe() {
      const {
        t: ee
      } = (0, Re.D)(), [Pe, Ne] = (0, ye.useState)(!1), [me, Fe] = (0, ye.useState)(null), [Ze, je] = (0, ye.useState)(1), [Ke, ze] = (0, ye.useState)(!1), [We, ke] = (0, ye.useState)(!1), De = (0, ye.useRef)(0), Je = (0, ye.useRef)(!1), ve = (0, ye.useRef)(!1), pe = (0, ye.useRef)(), Ae = (0, ye.useRef)(null);

      function ne() {
        const ee = null !== me && void 0 !== me ? me : "Rested Speed";
        se.gameBridge.send("wakeUp", We ? ee : null), Ae.current = null, Ne(!1), Fe(null), je(1), ze(!1), ke(!1)
      }

      function Ue() {
        return !Ke && (ne(), !0)
      }
      return (0, qe.i)("PlayerPhysicsTypeUpdate", (ee => {
        ee !== Ae.current && (Ae.current = ee, ee === Ye.n.SLEEPING ? (ve.current || (De.current = se.gameBridge.lookup("cameraZoom", null), ve.current = !0), Je.current = !0, se.gameBridge.send("setCameraZoom", 3), Ne(!0), je(function() {
          for (const ee of se.gameBridge.lookup("blocksStandingOn", null)) {
            if (Le.c.leafBeds.includes(ee)) return console.log(`Found leaf bed: ${ee}`), 1;
            if (Le.c.woolBeds.includes(ee)) return console.log(`Found woold bed: ${ee}`), 2;
            if (Le.c.strongBeds.includes(ee)) return console.log(`Found strong bed ${ee}`), 3
          }
          return 1
        }())) : (ve.current = !1, Ne(!1), Fe(null), je(1)))
      })), (0, ye.useEffect)((() => () => {
        (0, le.w)(Ve)
      }), []), (0, ye.useEffect)((() => {
        Pe ? (0, le.A)(Ve) : ((0, le.w)(Ve), Je.current && (se.gameBridge.send("setCameraZoom", De.current), Je.current = !1))
      }), [Pe]), (0, Xe.m)("overlay", pe, Ue, Pe), (0, de.jsx)(Me.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Pe,
        timeout: 300,
        nodeRef: pe,
        unmountOnExit: !0,
        children: (0, de.jsx)("div", {
          ref: pe,
          onClick: ee => {
            Ue() && ee.stopPropagation()
          },
          children: (0, de.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, de.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: te.l.map((Pe => (0, de.jsxs)(Se, {
                restedEffect: Pe,
                TQ: me,
                setChosenRestedEffect: Fe,
                children: [(0, de.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, de.jsx)(Qe.b, {
                    text: [{
                      icon: Pe
                    }]
                  }), te.i[Pe].shortName]
                }), (0, de.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ee(te.i[Pe].description, {
                    time: te.i[Pe].effectLevelDurations[Ze] / 6e4
                  })
                })]
              }, Pe)))
            }), (0, de.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, de.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, de.jsxs)(xe.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ee => {
                  We ? ne() : (ze(!0), (0, ue.ob)((() => {
                    ze(!1), ke(!0)
                  }), !0)), ee.stopPropagation()
                },
                loading: Ke,
                children: [!We && (0, de.jsxs)(de.Fragment, {
                  children: [(0, de.jsx)(He.b, {
                    name: "film"
                  }), " ", ee("classicGame:watchAdToGetRestedPerk")]
                }), We && ee("classicGame:wakeUp")]
              }), (0, de.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, de.jsx)("div", {
                  className: he()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Ze
                  }),
                  children: (0, de.jsx)(Qe.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, de.jsx)("div", {
                  className: he()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Ze
                  }),
                  children: (0, de.jsx)(Qe.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, de.jsx)("div", {
                  className: he()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Ze
                  }),
                  children: (0, de.jsx)(Qe.b, {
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
    const Se = (0, ye.memo)((function(ee) {
      let {
        children: Pe,
        restedEffect: Ne,
        TQ: Me,
        setChosenRestedEffect: qe
      } = ee;
      return Ne === Me ? (0, de.jsx)(xe.m, {
        onClick: ee => {
          ee.stopPropagation()
        },
        children: Pe
      }) : (0, de.jsx)(xe.i, {
        onClick: ee => {
          qe(Ne), ee.stopPropagation()
        },
        children: Pe
      })
    }))
  },
  43661: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      startWasmPadGameplay: () => CP
    });
    var Me = Ne(12857);
    var qe = Ne(29),
      ye = Ne(12781),
      Ye = Ne(12792),
      te = Ne(12141),
      le = Ne(12174),
      se = Ne(12157),
      Qe = Ne(12110);
    class xe {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ee, Pe, Ne) {
        const Me = (0, Qe.h)(ee, Pe.lookDeadzone);
        if (Math.hypot(Me.x, Me.y) < .9 || Math.abs(Me.x) < Math.abs(Me.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Ne);
        const qe = (ye = Pe.lookSensitivityX, Math.min(1, 100 / ye));
        var ye;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Ne - this.fullTiltSinceMs - 250 * qe) / (200 * qe)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Re = (ee, Pe, Ne, Me, qe) => {
        let ye = 1;
        return "boost" === Ne.lookCurve ? ye = ee.update(Pe, Ne, qe) : ee.reset(),
          function(ee, Pe) {
            let {
              yawBoost: Ne = 1,
              aiming: Me = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const qe = (0, Qe.g)((0, Qe.h)(ee, Pe.lookDeadzone), Pe.lookCurve),
              ye = 220 * Math.PI / 180,
              Ye = Me ? Pe.aimLookSensitivity / 100 : 1,
              te = Pe.lookSensitivityX / 100 * Ye,
              le = Pe.lookSensitivityY / 100 * Ye;
            return {
              yawRadPerSec: qe.x * ye * te * Ne * (Pe.invertLookX ? -1 : 1),
              pitchRadPerSec: qe.y * ye * .7 * le * (Pe.invertLookY ? -1 : 1)
            }
          }(Pe, Ne, {
            yawBoost: ye,
            aiming: Me
          })
      },
      Le = (ee, Pe) => Pe ? {
        move: ee.rightStick,
        look: ee.leftStick
      } : {
        move: ee.leftStick,
        look: ee.rightStick
      };
    var me = Ne(1663),
      he = Ne(6654),
      ue = Ne(42301),
      He = Ne(2380),
      Xe = Ne(1530),
      de = Ne(12190),
      Ve = Ne(12685),
      Fe = Ne(12812);
    const Se = {
        emoteWheel: ye.d,
        quickChatWheel: Ve.b,
        actionWheel: Fe.n
      },
      Ze = Object.keys(Se),
      je = "dead",
      Ke = ee => (0, me.v)().includes(ee),
      ze = [{
        isOpen: ye.g,
        openButton: () => (0, te.i)("emoteWheel"),
        aim: ee => {
          qe.l.Dx("emoteWheelPadAim", ee)
        },
        commit: ee => {
          qe.l.Dx("requestEmoteWheelPadCommit", ee)
        },
        close: () => {
          qe.l.Dx("requestEmoteWheelClose")
        }
      }, {
        isOpen: Ve.b,
        openButton: () => (0, te.i)("chat"),
        aim: ee => {
          qe.l.Dx(Ve.e, ee)
        },
        commit: ee => {
          qe.l.Dx(Ve.k, ee)
        },
        close: () => {
          qe.l.Dx(Ve.g)
        },
        keptOpenBy: [je]
      }, {
        isOpen: Fe.n,
        openButton: () => (0, te.i)("actionButton"),
        aim: ee => {
          qe.l.Dx(Fe.d, ee)
        },
        commit: ee => {
          qe.l.Dx(Fe.i, ee)
        },
        close: () => {
          qe.l.Dx(Fe.e)
        }
      }],
      We = () => {
        var ee;
        return null !== (ee = ze.find((ee => ee.isOpen()))) && void 0 !== ee ? ee : null
      },
      ke = ee => (0, te.I)(ee.openButton()),
      De = (ee, Pe) => !(0, Qe.F)(ee.frame.values, Pe);
    var Je = Ne(23),
      ve = Ne(2197),
      pe = Ne(6681),
      Ae = Ne(12667),
      ne = Ne(12182),
      Ue = Ne(1889),
      we = Ne(2336),
      Ee = Ne(12619),
      Te = Ne(12808),
      oe = Ne(2640),
      ge = Ne(12733),
      Ge = Ne(12725),
      re = Ne(12677);
    class Be {
      constructor() {
        this.lostAtMs = null
      }
      update(ee, Pe) {
        return ee ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Pe, Pe - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Ce {
      constructor(ee, Pe) {
        this.press = ee, this.release = Pe, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ee, Pe, Ne, Me) {
        if (ee && null === this.downAtMs) return this.downAtMs = Ne, this.latched = Me, void(this.token = this.press(Me));
        null !== this.downAtMs && (this.latched ? ee && this.end() : !Pe && Ne - this.downAtMs >= 40 && this.end())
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
        const ee = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(ee)
      }
    }
    const fe = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      Ie = ee => {
        let Pe = null;
        const Ne = new re.e,
          Me = () => {
            Pe && (((ee, Pe, Ne) => {
              switch (Ne.kind) {
                case "reload":
                  return void Pe.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Pe.specialActionUp(Ne.action);
                case "customButton":
                  return void oe.gameBridge.send("pressCustomButton", {
                    id: Ne.id,
                    down: !1
                  });
                case "touchButton":
                  ee.pressTouchButton(!1)
              }
            })(ee, Pe.bodies, Pe.action), Pe = null)
          },
          ye = (Ne, qe, ye, Ye) => {
            Me(), Pe = {
              action: qe,
              bodies: Ne,
              heldBy: ye,
              atMs: Ye
            }, ((ee, Pe, Ne) => {
              switch (Ne.kind) {
                case "reload":
                  return Pe.reloadGun(), void Pe.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Pe.specialActionDown(Ne.action);
                case "customButton":
                  return void oe.gameBridge.send("pressCustomButton", {
                    id: Ne.id,
                    down: !0
                  });
                case "touchButton":
                  ee.pressTouchButton(!0)
              }
            })(ee, Ne, qe)
          };
        return {
          update: (Ye, se, xe, Re) => {
            var Le;
            const me = (0, ge.k)(ee.contextActionInputs()),
              he = null !== (Le = me[0]) && void 0 !== Le ? Le : fe;
            (0, Ge.e)((0, ge.g)(he) ? he : null);
            const ue = (0, ge.e)(me);
            (0, Ge.i)(ue);
            const He = (0, te.i)("actionButton");
            if (ue) {
              const ee = Ne.update(se.wasPressed(He), se.isHeld(He), xe, Re);
              "tap" === ee ? ye(Ye, he, [He], xe) : "hold" === ee && (le.e.consumeButton(He), qe.l.Dx(Fe.j, me))
            } else Ne.release(), se.wasPressed(He) && ye(Ye, he, [He], xe);
            Pe && xe - Pe.atMs >= 40 && !Pe.heldBy.some((ee => (0, Qe.F)(se.frame.values, ee))) && Me()
          },
          pressPicked: (ee, Pe) => {
            ye(ee, Pe, [(0, te.i)("menuConfirm"), (0, te.i)("actionButton")], performance.now())
          },
          release: () => {
            Ne.release(), Me(), (0, Ge.e)(null), (0, Ge.i)(!1)
          }
        }
      };
    var ie = Ne(12108);
    var Oe = Ne(12743),
      ce = Ne(449),
      ae = Ne(4286),
      be = Ne(12171),
      eP = Ne(12855);
    class PP {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ee, Pe) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Pe, this.graceEndsMs = Pe + 500);
        const Ne = Pe < this.graceEndsMs;
        return Ne && (ee.sneakPressed || ee.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Pe + 300))), ee.sneakHeld ? Ne && ee.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ee.sneakHeld && !this.ignoringHeld,
          sneakPressed: ee.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ee.sneakTogglePressed && !Ne
        }
      }
    }
    var NP = Ne(12845),
      MP = Ne(12747),
      qP = Ne(12749),
      yP = Ne(12758);
    class YP {
      constructor(ee) {
        this.bodies = ee, this.gesture = new re.e, this.zoomBodies = null
      }
      update(ee, Pe, Ne, Me, qe) {
        if (!qe) return this.release(), ee.wasPressed(Pe);
        if (null !== this.zoomBodies) return ee.isHeld(Pe) || this.endZoom(), !1;
        const ye = this.gesture.update(ee.wasPressed(Pe), ee.isHeld(Pe), Ne, Me);
        return "hold" === ye && ee.isHeld(Pe) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === ye
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ee;
        null === (ee = this.zoomBodies) || void 0 === ee || ee.zoom(!1), this.zoomBodies = null
      }
    }
    var tP = Ne(12627),
      lP = Ne(12697);
    const sP = () => tP.d[(0, se.g)().tapHoldTime].wheelMs,
      QP = () => ((0, Ae.d)(), (0, lP.c)("controllerMenuKey")),
      xP = (ee, Pe, Ne) => new Ce((Ne => {
        const Me = ee.bodies();
        return {
          bodies: Me,
          press: Pe(Me, Ne)
        }
      }), (ee => {
        let {
          bodies: Pe,
          press: Me
        } = ee;
        Ne(Pe, Me)
      })),
      RP = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      LP = ee => {
        const Pe = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Ne = RP;
        const ye = new PP,
          Ye = qe.l.subscribe("appManagerUpdated|activeInputDevice", (Pe => {
            ee.deviceChanged(Pe)
          }));
        let xe = null,
          Re = 0;
        const me = () => {
          xe = null, (0, MP.e)(null)
        };
        let ze = !1;
        const We = new Be,
          ke = ee.look,
          De = new re.e,
          Ae = new re.e,
          oe = Ie(ee),
          ge = qe.l.subscribe(Fe.k, (Pe => {
            oe.pressPicked(ee.bodies(), Pe)
          })),
          Ge = xP(ee, ((ee, Pe) => ee.primaryFireDown(!Pe)), ((ee, Pe) => {
            ee.primaryFireUp(Pe)
          })),
          Ce = xP(ee, (ee => ee.altFireDown()), ((ee, Pe) => {
            ee.altFireUp(Pe)
          }));
        let fe = !1,
          lP = -1 / 0,
          LP = !1,
          mP = !1;
        const hP = (0, Ee.e)(Qe._),
          uP = (0, Ee.e)(Qe._),
          HP = new re.e;
        let XP = !1;
        const dP = new YP((() => ee.bodies())),
          VP = () => {
            hP.reset(), uP.reset(), HP.release(), dP.release(), (0, yP.g)(!1), ke.release(), Ge.cancel(), (0, qP.f)(!1), Ce.cancel(), oe.release(), De.release(), Ae.release(), me()
          },
          FP = function() {
            let Me = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            VP(), LP = !1, Me || (fe = !1, Ne = RP, Object.assign(Pe, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), ee.stopMoving())
          };
        let SP = !1;
        const ZP = function(Me, Ye, le) {
            let xe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Ue.g)()) return void(SP || (SP = !0, fe = !1, ee.stopMoving()));
            SP = !1;
            const Re = (0, se.g)(),
              Le = ((ee, Pe) => {
                const Ne = (0, Qe.h)(ee, Pe),
                  Me = Math.min(1, Math.hypot(Ne.x, Ne.y));
                return {
                  magnitude: Me,
                  speed: Math.min(1, Me / .8),
                  headingOffset: 0 === Me ? 0 : Math.atan2(Ne.x, -Ne.y),
                  x: Ne.x,
                  y: Ne.y
                }
              })(Ye, Re.moveDeadzone),
              me = (0, te.i)("sprint");
            Ne = ((ee, Pe) => {
              let {
                sprintPressed: Ne,
                magnitude: Me,
                autoSprint: qe,
                nowMs: ye
              } = Pe;
              const Ye = Ne ? ye : ee.latchedAtMs,
                te = (ee => {
                  let {
                    running: Pe,
                    magnitude: Ne,
                    sprintPressed: Me,
                    autoSprint: qe
                  } = ee;
                  return !(Ne < .5) && (!!Me || !!(qe && Ne >= .9) || Pe)
                })({
                  running: ee.running,
                  magnitude: Me,
                  sprintPressed: ye - Ye <= 1e3,
                  autoSprint: qe
                });
              return {
                running: te,
                latchedAtMs: te ? -1 / 0 : Ye
              }
            })(Ne, {
              sprintPressed: Me.wasPressed(me),
              magnitude: Le.magnitude,
              autoSprint: Re.autoSprint,
              nowMs: le
            }), Pe.running = Ne.running, Pe.sprintHeld = Me.isHeld(me), Pe.x = Le.x, Pe.y = Le.y, Pe.magnitude = Le.speed, Pe.headingOffset = Le.headingOffset, Le.magnitude > 0 && (!fe || le - lP >= 1e3) && (lP = le, qe.l.Dx("stickMoved")), fe = Le.magnitude > 0;
            const he = (0, te.i)("jump");
            if (Pe.jumpHeld = Me.isHeld(he), Pe.jumpPressed = Me.wasPressed(he), Pe.jumpPressed && ee.bodies().jumpDown(), xe) return void ee.move(Pe, null);
            const ue = (0, te.i)("sneak"),
              He = ye.filter({
                sneakHeld: Me.isHeld(ue),
                sneakPressed: Me.wasPressed(ue),
                sneakTogglePressed: dP.update(Me, (0, te.i)("sneakToggle"), le, sP(), ee.zoomAllowed())
              }, le);
            ee.move(Pe, {
              ...He,
              mode: Re.sneakMode
            })
          },
          jP = (ee, Pe) => {
            const Ne = (0, te.i)("chat");
            if ("off" === (0, se.g)().quickChat) return void(ee.wasPressed(Ne) && (le.e.consumeButton(Ne), qe.l.Dx(Oe.c)));
            const Me = De.update(ee.wasPressed(Ne), ee.isHeld(Ne), Pe, sP());
            "tap" === Me || "hold" === Me && null === (0, we.d)() ? qe.l.Dx(Oe.c) : "hold" === Me && (le.e.consumeButton(Ne), qe.l.Dx(Ve.o))
          },
          KP = (Pe, Ne) => {
            ((ee, Pe) => {
              const Ne = (0, Te.e)(),
                Me = (0, te.i)("emoteWheel");
              if ("wheel" === (0, se.g)().emoteButton) return ee.wasPressed(Me) && (le.e.consumeButton(Me), qe.l.Dx("requestEmoteWheelPadOpen", !0)), (0, Te.e)() !== Ne;
              const ye = Ae.update(ee.wasPressed(Me), ee.isHeld(Me), Pe, sP());
              return "tap" === ye ? qe.l.Dx("requestEmoteRepeatLast") : "hold" === ye && (le.e.consumeButton(Me), qe.l.Dx("requestEmoteWheelPadOpen", !1)), (0, Te.e)() !== Ne
            })(Pe, Ne) || jP(Pe, Ne), Pe.wasPressed((0, te.i)("inventory")) && (le.e.consumeButton((0, te.i)("inventory")), (0, ve.M)(QP(), "inventory", ee.hasFullInventory())), Pe.wasPressed((0, te.i)("pause")) && (le.e.consumeButton((0, te.i)("pause")), (0, pe.i)(QP())), Pe.wasPressed((0, te.i)("leaderboard")) && !(0, he.e)() && (le.e.consumeButton((0, te.i)("leaderboard")), ((ee, Pe) => {
              if ("shop" === (0, be.c)()) return qe.l.Dx(eP.i), void(0, ve.Q)(ee, ce.k.SHOP, !0);
              (0, ve.U)(ee, Pe, (0, ae.u)())
            })(QP(), ee.hasLobbyTab()))
          },
          zP = (Pe, Ne) => {
            const Me = ee.bodies();
            ((Pe, Ne) => {
              const Me = (0, te.i)("attack"),
                qe = Pe.wasPressed(Me);
              qe && !Ge.isLatched() && (ze = ee.targetsBlock()), Ge.update(qe, Pe.isHeld(Me), Ne, "toggle" === (0, se.g)().attackMode), Ge.isLatched() && ze ? We.update(ee.targetsBlock(), Ne) && Ge.unlatch() : We.reset(), (0, qP.f)(Ge.isLatched())
            })(Pe, Ne), Ce.update(Pe.wasPressed((0, te.i)("use")), Pe.isHeld((0, te.i)("use")), Ne, !1), hP.update(Pe.isHeld((0, te.i)("hotbarPrevious")), Ne) && ee.scrollHotbar(-1), uP.update(Pe.isHeld((0, te.i)("hotbarNext")), Ne) && ee.scrollHotbar(1), ((Pe, Ne, Me) => {
              const qe = (0, te.i)("perspective"),
                ye = (0, te.i)("pickBlock"),
                Ye = ee.pickBlockAllowed();
              (0, yP.g)(Ye && !XP && ee.targetsBlock());
              const le = () => {
                Ne.pickBlock() && (XP = !0, (0, yP.g)(!1))
              };
              if (!Ye || ye !== qe) return HP.release(), Pe.wasPressed(qe) && Ne.swapCameraZoom(), void(Ye && Pe.wasPressed(ye) && le());
              const se = HP.update(Pe.wasPressed(ye), Pe.isHeld(ye), Me, sP());
              "tap" === se ? le() : "hold" === se && Ne.swapCameraZoom()
            })(Pe, Me, Ne), ((Pe, Ne, Me) => {
              const qe = (0, te.i)("drop");
              if (Pe.wasPressed(qe)) {
                Ne.dropItem(!1);
                const ee = (0, se.g)();
                "off" !== ee.buttonRepeat && (xe = Me, Re = tP.d[ee.tapHoldTime].dropStackMs, (0, MP.e)(Re))
              }
              null !== xe && (!Pe.isHeld(qe) || ee.selectedSlotEmpty() ? me() : Me - xe >= Re && (me(), Ne.dropItem(!0)))
            })(Pe, Me, Ne), oe.update(Me, Pe, Ne, sP()), KP(Pe, Ne)
          },
          WP = le.e.register({
            name: "gameplay",
            isActive: () => {
              const Pe = fe && "keyboardMouse" === Je.d.get("activeInputDevice") && !(0, ne.I)(),
                Ne = (0, ne.j)() ? [je] : [];
              return ((0, ne.j)() || Pe) && (0, de.e)(Ne) && ee.hasPlayer()
            },
            onFrame: ee => {
              const Pe = performance.now(),
                Ne = (0, se.g)(),
                qe = ((ee, Pe) => Pe ? {
                  ...ee,
                  isHeld: Ne => Ne !== Pe && ee.isHeld(Ne),
                  wasPressed: Ne => Ne !== Pe && ee.wasPressed(Ne),
                  wasReleased: Ne => Ne !== Pe && ee.wasReleased(Ne),
                  value: Ne => Ne === Pe ? 0 : ee.value(Ne)
                } : ee)(ee, ((ee, Pe, Ne) => Ne && ee.gyroAiming && "button" === ee.gyroActivation && ee.gyroButton !== Pe ? ee.gyroButton : null)(Ne, (0, te.i)("pause"), (0, Me.d)().isSupported())),
                Ye = Le(qe, Ne.swapSticks);
              return (0, ne.j)() ? (LP = !1, (0, de.e)() ? (mP = !1, ke.update(Ye.look, Ne, qe.isHeld((0, te.i)("use"))), ZP(qe, Ye.move, Pe), void zP(qe, Pe)) : (mP || (mP = !0, ye.lostToPadScreen(), FP()), void jP(qe, Pe))) : (LP || (VP(), LP = !0), void ZP(qe, Ye.move, Pe))
            },
            onDeactivate: ee => {
              (0, ne.j)() && ye.lostToPadScreen(), FP(ee)
            },
            onPeekFrame: Pe => {
              (0, ne.j)() && (0, de.e)(Ze) && ee.hasPlayer() ? ZP(Pe, Le(Pe, (0, se.g)().swapSticks).move, performance.now(), !0) : FP()
            }
          }),
          kP = (ee => {
            const Pe = [(0, de.l)(je, (() => ee.hasPlayer() && ee.isPlayerDead())), (0, de.l)("sleeping", (() => Ke(ue.g))), (0, de.l)("turnstile", (() => Ke(Xe.i))), (0, de.l)("videoAd", He.h), (0, de.l)("replay", (() => (0, he.e)() || ee.isReplayMode())), (0, de.l)("freeCamera", (() => ee.isFreeCameraOn())), ...Object.entries(Se).map((ee => {
              let [Pe, Ne] = ee;
              return (0, de.l)(Pe, Ne)
            }))];
            return () => {
              for (const ee of Pe) ee()
            }
          })(ee),
          DP = (() => {
            const ee = qe.l.subscribe(ie.e, (ee => {
              !ee && (0, ne.j)() && "inGame" === Je.d.get("gameState") && qe.l.Dx("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              qe.l.unsubscribe(ee)
            }
          })();
        return () => {
          FP(), ee.uninstall(), (0, NP.g)(!1), (0, yP.g)(!1), qe.l.unsubscribe(Ye), qe.l.unsubscribe(ge), WP(), kP(), DP(), ke.uninstall()
        }
      };
    var mP = Ne(2676),
      hP = Ne(43666),
      uP = Ne(7850),
      HP = Ne(7832),
      XP = Ne(43675),
      dP = Ne(41496),
      VP = Ne(7864),
      FP = Ne(43752),
      SP = Ne(4231),
      ZP = Ne(12669);
    const jP = ee => {
        const Pe = VP.d.indexOf(ee);
        if (Pe < 0) throw new Error(`No core action "${ee}"`);
        return Pe
      },
      KP = jP("primary-fire"),
      zP = jP("alt-fire"),
      WP = jP("mid-fire"),
      kP = jP("jump"),
      DP = jP("ReloadGun"),
      JP = jP("SwapCameraZoom"),
      vP = jP("Zoom"),
      pP = jP("TouchAction1"),
      AP = {
        SpecialAction1: jP("SpecialAction1"),
        SpecialAction2: jP("SpecialAction2")
      },
      nP = (ee, Pe) => {
        (0, SP.s)(uP.M.PadAction, ee, 0, 0, (0, SP.q)(Pe, performance.now()))
      },
      UP = ee => {
        nP(ee, hP.rd.Down)
      },
      wP = ee => {
        nP(ee, 0)
      },
      EP = ee => {
        UP(ee), wP(ee)
      },
      TP = () => {
        const ee = (0, dP.i)();
        return null !== ee && void 0 !== ee && ee.isCoreRunning ? ee : null
      },
      oP = ee => hP.u.playerFlags(ee.api.apiView, 0),
      gP = ee => null !== ee && hP.u.targetBlockId(ee.api.apiView, 0) !== hP.bd,
      GP = () => {
        const ee = (0, Me.d)(),
          Pe = new xe;
        let Ne = !1;
        const qe = (ee, Pe) => {
            (0, SP.s)(uP.M.PadLook, hP.Ad.Rate, ee, Pe, 0)
          },
          ye = () => {
            Ne = !1, Pe.reset(), qe(0, 0)
          };
        return {
          update: (Me, ye, Ye) => {
            Ne || (ee.discardPending(), Ne = !0);
            const te = Re(Pe, Me, ye, Ye, performance.now());
            qe(te.yawRadPerSec, te.pitchRadPerSec);
            const le = ee.drainLookDelta();
            0 === le.gJ && 0 === le.iJ || (0, SP.s)(uP.M.PadLook, hP.Ad.Gyro, le.gJ, le.iJ, 0)
          },
          release: ye,
          uninstall: ye
        }
      },
      rP = () => {
        const ee = TP();
        return null !== ee && 0 !== (oP(ee) & hP.Hd.PadSneakToggled)
      },
      BP = () => {
        const ee = (ee => {
          const Pe = ee => function() {
            return (0, FP.b)(), ee(...arguments)
          };
          return {
            primaryFireDown: Pe((ee => (nP(KP, hP.rd.Down | (ee ? hP.rd.Repeat : 0)), 0))),
            primaryFireUp: Pe((() => {
              wP(KP)
            })),
            altFireDown: Pe((() => (UP(zP), 0))),
            altFireUp: Pe((() => {
              wP(zP)
            })),
            jumpDown: Pe((() => {
              EP(kP)
            })),
            specialActionDown: Pe((ee => {
              UP(AP[ee])
            })),
            specialActionUp: Pe((ee => {
              wP(AP[ee])
            })),
            reloadGun: Pe((() => {
              EP(DP)
            })),
            dropItem: Pe((ee => {
              nP(hP.vd.Drop, hP.rd.Down | (ee ? hP.rd.Stack : 0))
            })),
            swapCameraZoom: Pe((() => {
              EP(JP)
            })),
            zoom: Pe((ee => {
              ee ? UP(vP) : wP(vP)
            })),
            pickBlock: Pe((() => (EP(WP), gP(ee()))))
          }
        })(TP);
        let Pe = !1,
          Ne = null;
        const Me = () => {
          var ee;
          null === (ee = Ne) || void 0 === ee || ee(), Ne = null
        };
        return {
          bodies: () => ee,
          look: GP(),
          move: (ee, Ne) => {
            var qe;
            Me();
            const {
              bits: ye,
              flips: Ye
            } = (ee => {
              if (null === ee) return {
                bits: hP.zd.Peek,
                flips: 0
              };
              const Pe = ee.sneakHeld ? hP.zd.SneakHeld : 0;
              return "hold" === ee.mode ? {
                bits: Pe | hP.zd.SneakHoldMode,
                flips: ee.sneakTogglePressed ? 1 : 0
              } : {
                bits: Pe,
                flips: ee.sneakPressed || ee.sneakTogglePressed ? 1 : 0
              }
            })(Ne);
            null !== (qe = TP()) && void 0 !== qe && qe.padMove(ee.x, ee.y, ee.magnitude, ee.headingOffset, (ee => hP.zd.Active | (ee.jumpHeld ? hP.zd.JumpHeld : 0) | (ee.jumpPressed ? hP.zd.JumpPressed : 0) | (ee.running ? hP.zd.Running : 0) | (ee.sprintHeld ? hP.zd.SprintHeld : 0))(ee) | ye, Ye) && (Pe = !0), (0, NP.g)(rP())
          },
          stopMoving: () => {
            var ee;
            Pe && (Pe = !(null !== (ee = TP()) && void 0 !== ee && ee.padMove(0, 0, 0, 0, 0, 0)), Me(), Ne = (0, HP.w)((() => {
              Me(), (0, NP.g)(rP())
            })))
          },
          uninstall: Me,
          deviceChanged: ee => {
            var Ne;
            "touch" === ee ? ((0, NP.g)(!1), null !== (Ne = TP()) && void 0 !== Ne && Ne.padMove(0, 0, 0, 0, hP.zd.EndToggle, 0) && (Pe = !1)) : "gamepad" === ee && (0, NP.g)(rP())
          },
          hasPlayer: () => null !== TP(),
          isPlayerDead: () => {
            var ee;
            return !1 === (null === (ee = TP()) || void 0 === ee ? void 0 : ee.localPlayerAlive())
          },
          isReplayMode: () => {
            const ee = TP();
            return null !== ee && 0 !== (oP(ee) & hP.Hd.Replay)
          },
          isFreeCameraOn: () => {
            const ee = TP();
            return null !== ee && 0 !== (oP(ee) & hP.Hd.FreeCam)
          },
          targetsBlock: () => gP(TP()),
          selectedSlotEmpty: () => {
            var ee;
            return !(null !== (ee = TP()) && void 0 !== ee && ee.items.held())
          },
          pickBlockAllowed: () => !!mP.b.get("creative") && !!mP.b.get("canPickBlocks"),
          zoomAllowed: () => !!mP.b.get("canUseZoomKey"),
          scrollHotbar: ee => {
            nP(hP.vd.Hotbar, hP.rd.Down | (ee > 0 ? hP.rd.Next : 0))
          },
          hasFullInventory: XP.k,
          hasLobbyTab: () => (0, ZP.e)({
            lobbyLeaderboardInfo: mP.b.get("lobbyLeaderboardInfo"),
            lobbyManage: mP.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ee, Pe, Ne, Me;
            const qe = TP();
            return {
              holdingGun: !1 !== (null === qe || void 0 === qe ? void 0 : qe.localPlayerAlive()) && "Gun" === (null === qe || void 0 === qe || null === (ee = qe.items.held()) || void 0 === ee || null === (Pe = ee.typeObj) || void 0 === Pe ? void 0 : Pe.type),
              customButtons: null !== (Ne = mP.b.get("customButtons")) && void 0 !== Ne ? Ne : null,
              touchscreenActionButton: null !== (Me = mP.b.get("touchscreenActionButton")) && void 0 !== Me ? Me : null
            }
          },
          pressTouchButton: ee => {
            ee ? UP(pP) : wP(pP)
          }
        }
      },
      CP = () => {
        const ee = LP(BP()),
          Pe = (() => {
            let ee = null,
              Pe = !1,
              Ne = !1;
            return le.e.register({
              name: "wheel",
              isActive: () => null !== We(),
              peek: () => {
                const ee = We();
                return ee && ke(ee) ? null : {
                  over: "gameplay",
                  stick: (0, se.g)().swapSticks ? "right" : "left"
                }
              },
              onFrame: Me => {
                var qe;
                const ye = We();
                if (!ye) return;
                if (null !== (0, de.c)([...Ze, ...null !== (qe = ye.keptOpenBy) && void 0 !== qe ? qe : []])) return void ye.close();
                const Qe = ye.openButton(),
                  xe = Le(Me.frame, (0, se.g)().swapSticks),
                  Re = ke(ye) ? xe.move : xe.look;
                ee !== ye ? (ee = ye, Pe = !De(Me, Qe) || Math.hypot(Re.x, Re.y) >= Ye.A, Ne = !1) : Ne && (Ne = !1, De(Me, Qe) && (Pe = !1)), ye.aim(Re);
                const me = (0, te.i)("menuConfirm"),
                  he = (0, te.i)("menuBack");
                return Me.wasPressed(he) ? (le.e.consumeButton(he), void ye.close()) : Me.wasPressed(me) || Me.wasPressed(Qe) ? (le.e.consumeButton(me), le.e.consumeButton(Qe), void ye.commit(!1)) : void(Pe && De(Me, Qe) && (Pe = !1, ye.commit(!0)))
              },
              onDeactivate: () => {
                Ne = null !== ee && We() === ee, Ne || (ee = null, Pe = !1)
              }
            })
          })(),
          Ne = null;
        return () => {
          ee(), Pe(), null === Ne || void 0 === Ne || Ne()
        }
      }
  },
  43752: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      f: () => ye,
      g: () => qe
    });
    let Me = null;

    function qe(ee) {
      Me = ee
    }

    function ye(ee) {
      Me === ee && (Me = null)
    }

    function Ye() {
      var ee;
      null === (ee = Me) || void 0 === ee || ee()
    }
  },
  43677: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      $: () => He,
      B: () => Ke,
      D: () => Ze,
      F: () => De,
      G: () => Ve,
      I: () => Fe,
      L: () => ue,
      O: () => ze,
      R: () => ve,
      U: () => me,
      V: () => we,
      Y: () => Xe,
      ab: () => de,
      db: () => Se,
      e: () => qe,
      h: () => Ae,
      i: () => pe,
      m: () => Je,
      o: () => Le,
      q: () => he,
      r: () => ke,
      s: () => Ue,
      t: () => je,
      w: () => ne,
      x: () => We
    });
    var Me = Ne(3928);
    const qe = {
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

    function ye(ee, Pe) {
      return !ArrayBuffer.isView(ee) || ee instanceof DataView ? Array.isArray(ee) ? ee.map((ee => Pe(ee))) : ee : Array.from(ee, (ee => Pe(ee)))
    }

    function Ye(ee) {
      if ("string" !== typeof ee) return ee;
      for (let Pe = 0; Pe < ee.length; Pe++) {
        const Ne = ee.charCodeAt(Pe);
        if (Ne >= 55296 && Ne <= 57343) return le.decode(te.encode(ee))
      }
      return ee
    }
    const te = new TextEncoder,
      le = new TextDecoder;

    function se(ee) {
      return ee
    }
    let Qe;

    function xe(ee) {
      return null === ee || "object" !== typeof ee ? ee : [Ye(ee.policy), Ye(ee.sY)]
    }

    function Re(ee) {
      return null === ee || "object" !== typeof ee ? ee : [ye(ee.jP, se), ye(ee.XY, se)]
    }

    function Le(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.Rt), Ye(Pe.Lt)];
      var Pe
    }

    function me(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.id, Pe.accepted];
      var Pe
    }

    function he(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Aq, Ye(Pe.nq), Pe.Uq, Ye(Pe.Tq), Pe.rq, Pe.Bq, Pe.jt, Ye(Pe.Kt), Ye(Pe.zt)];
      var Pe
    }

    function ue(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Qt, se), Pe.xt];
      var Pe
    }

    function He(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Xx, (ee => Ye(ee))), Ye(Pe.Vx), Pe.Fx];
      var Pe
    }

    function Xe(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Ct, se), Ye(Pe.ft), Ye(Pe.Ot), Pe.ct];
      var Pe
    }

    function de(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.KN), Ye(Pe.zN)];
      var Pe
    }

    function Ve(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.zx)];
      var Pe
    }

    function Fe(ee) {
      return Ye(ee)
    }

    function Se(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xY), Ye(Pe.RY), Ye(Pe.policy), Ye(Pe.sY), ye(Pe.LY, (ee => Ye(ee)))];
      var Pe
    }

    function Ze(ee) {
      return xe(ee)
    }

    function je(ee) {
      return xe(ee)
    }

    function Ke(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.vQ)];
      var Pe
    }

    function ze(ee) {
      return ee
    }

    function We(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.Wx), Ye(Pe.kx)];
      var Pe
    }

    function ke(ee) {
      return Ye(ee)
    }

    function De(ee) {
      return Re(ee)
    }

    function Je(ee) {
      return Re(ee)
    }

    function ve(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.TQ)];
      var Pe
    }

    function pe(ee) {
      return (Qe ??= (0, Me.g)().map((ee => ee.name)), Qe).map((Pe => {
        return "string" === typeof(Ne = ee[Pe]) ? Ye(Ne) : ye(Ne, se);
        var Ne
      }))
    }

    function Ae(ee) {
      return Ye(ee)
    }

    function ne(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xl), Ye(Pe.Rl)];
      var Pe
    }

    function Ue(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.pQ), Pe.accepted, Pe.AQ];
      var Pe
    }

    function we(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Qx, Pe.Rx, Pe.Lx];
      var Pe
    }
  },
  42311: (ee, Pe, Ne) => {
    function Me(ee) {
      return ee.includes("Leaf Bed")
    }

    function qe(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !Me(ee)
    }

    function ye(ee) {
      return ee.includes(" Strongbed")
    }

    function Ye(ee) {
      return Me(ee) || qe(ee) || ye(ee)
    }
    Ne.d(Pe, {
      c: () => Ye,
      f: () => Me,
      g: () => ye,
      h: () => qe
    })
  },
  42305: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te
    });
    var Me = Ne(42311),
      qe = Ne(9736);
    let ye = null;

    function Ye() {
      if (null !== ye) return ye;
      const ee = [],
        Pe = [],
        Ne = [],
        Ye = [];
      for (const ye of Object.keys(qe.j))(0, Me.f)(ye) ? ee.push(ye) : (0, Me.h)(ye) && Pe.push(ye), (0, Me.g)(ye) && Ne.push(ye), (ye.includes(" Bed Head") || ye.includes(" Strongbed Head")) && Ye.push(ye);
      return ye = {
        leafBeds: ee,
        woolBeds: Pe,
        strongBeds: Ne,
        beds: [...ee, ...Pe, ...Ne],
        bedHeads: Ye
      }, ye
    }
    const te = {
      get leafBeds() {
        return Ye().leafBeds
      },
      get woolBeds() {
        return Ye().woolBeds
      },
      get strongBeds() {
        return Ye().strongBeds
      },
      get beds() {
        return Ye().beds
      },
      get bedHeads() {
        return Ye().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9560: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      e: () => qe,
      f: () => le,
      i: () => ye,
      j: () => se,
      n: () => Me,
      p: () => te
    });
    let Me = function(ee) {
        return ee[ee.DEFAULT = 0] = "DEFAULT", ee[ee.BOAT = 1] = "BOAT", ee[ee.GLIDER = 2] = "GLIDER", ee[ee.BALLOON = 3] = "BALLOON", ee[ee.SLEEPING = 4] = "SLEEPING", ee[ee.RIDING_MOB = 5] = "RIDING_MOB", ee[ee.CAR = 6] = "CAR", ee[ee.HOVERCRAFT = 7] = "HOVERCRAFT", ee
      }({}),
      qe = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.OBSIDIAN = 1] = "OBSIDIAN", ee[ee.SPEED = 2] = "SPEED", ee
      }({}),
      ye = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.IRON = 1] = "IRON", ee[ee.GOLD = 2] = "GOLD", ee[ee.DIAMOND = 3] = "DIAMOND", ee
      }({}),
      Ye = function(ee) {
        return ee[ee.YELLOW = 0] = "YELLOW", ee[ee.WHITE = 1] = "WHITE", ee[ee.RED = 2] = "RED", ee[ee.PURPLE = 3] = "PURPLE", ee[ee.PINK = 4] = "PINK", ee[ee.ORANGE = 5] = "ORANGE", ee[ee.MAGENTA = 6] = "MAGENTA", ee[ee.LIME = 7] = "LIME", ee[ee.LIGHT_GRAY = 8] = "LIGHT_GRAY", ee[ee.LIGHT_BLUE = 9] = "LIGHT_BLUE", ee[ee.GREEN = 10] = "GREEN", ee[ee.GRAY = 11] = "GRAY", ee[ee.CYAN = 12] = "CYAN", ee[ee.BROWN = 13] = "BROWN", ee[ee.BLUE = 14] = "BLUE", ee[ee.BLACK = 15] = "BLACK", ee
      }({}),
      te = function(ee) {
        return ee[ee.ROTATION_1 = 0] = "ROTATION_1", ee[ee.ROTATION_2 = 1] = "ROTATION_2", ee[ee.ROTATION_3 = 2] = "ROTATION_3", ee[ee.ROTATION_4 = 3] = "ROTATION_4", ee
      }({}),
      le = function(ee) {
        return ee[ee.KART = 0] = "KART", ee[ee.OFF_ROADER = 1] = "OFF_ROADER", ee[ee.CAR = 2] = "CAR", ee[ee.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ee[ee.ARMORED_CAR = 4] = "ARMORED_CAR", ee[ee.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ee[ee.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ee[ee.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ee
      }({});
    Me.DEFAULT, Me.BOAT, qe.SPEED, Me.GLIDER, ye.DIAMOND, Me.BALLOON, Ye.BLACK, Me.SLEEPING, te.ROTATION_4, Me.RIDING_MOB, Me.CAR, le.MOONSTONE_MINING_DRILL, Me.HOVERCRAFT;
    let se = function(ee) {
      return ee[ee.NORMAL = 0] = "NORMAL", ee[ee.GLIDING = 1] = "GLIDING", ee[ee.FLOATING = 2] = "FLOATING", ee
    }({})
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);