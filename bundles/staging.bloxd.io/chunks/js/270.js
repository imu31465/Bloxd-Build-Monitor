export const id = 270;
export const ids = [270];
export const modules = {
  39398: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => re,
      i: () => Se
    });
    var Be = Pe(3285),
      fe = Pe(1697),
      Ee = Pe(59),
      Ne = Pe(7631),
      Qe = Pe(3138),
      Fe = Pe(1465),
      ge = Pe(2269),
      Ue = Pe(2242),
      Ke = Pe(1702),
      ke = Pe(1355),
      ie = Pe(39400),
      de = Pe(1251),
      me = Pe.n(de),
      Oe = Pe(1540),
      Re = Pe(1585),
      ue = Pe(1442),
      Ze = Pe(1456);
    const Se = "SleepingOverlay";

    function re() {
      const {
        t: ee
      } = (0, ke.A)(), [Me, Pe] = (0, Ee.useState)(!1), [de, re] = (0, Ee.useState)(null), [De, be] = (0, Ee.useState)(1), [ve, ne] = (0, Ee.useState)(!1), [Ae, ae] = (0, Ee.useState)(!1), oe = (0, Ee.useRef)(0), we = (0, Ee.useRef)(!1), Je = (0, Ee.useRef)(!1), Xe = (0, Ee.useRef)(), le = (0, Ee.useRef)(null);

      function Ge() {
        const ee = null !== de && void 0 !== de ? de : "Rested Speed";
        ge.gameBridge.send("wakeUp", Ae ? ee : null), le.current = null, Pe(!1), re(null), be(1), ne(!1), ae(!1)
      }

      function Ve() {
        return !ve && (Ge(), !0)
      }
      return (0, fe.h)("PlayerPhysicsTypeUpdate", (ee => {
        ee !== le.current && (le.current = ee, ee === Ne.o.SLEEPING ? (Je.current || (oe.current = ge.gameBridge.lookup("cameraZoom", null), Je.current = !0), we.current = !0, ge.gameBridge.send("setCameraZoom", 3), Pe(!0), be(function() {
          for (const ee of ge.gameBridge.lookup("blocksStandingOn", null)) {
            if (ie.b.leafBeds.includes(ee)) return console.log(`Found leaf bed: ${ee}`), 1;
            if (ie.b.woolBeds.includes(ee)) return console.log(`Found woold bed: ${ee}`), 2;
            if (ie.b.strongBeds.includes(ee)) return console.log(`Found strong bed ${ee}`), 3
          }
          return 1
        }())) : (Je.current = !1, Pe(!1), re(null), be(1)))
      })), (0, Ee.useEffect)((() => () => {
        (0, Fe.v)(Se)
      }), []), (0, Ee.useEffect)((() => {
        Me ? (0, Fe.y)(Se) : ((0, Fe.v)(Se), we.current && (ge.gameBridge.send("setCameraZoom", oe.current), we.current = !1))
      }), [Me]), (0, ue.y)("overlay", Xe, Ve, Me), (0, Ze.jsx)(Be.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Me,
        timeout: 300,
        nodeRef: Xe,
        unmountOnExit: !0,
        children: (0, Ze.jsx)("div", {
          ref: Xe,
          onClick: ee => {
            Ve() && ee.stopPropagation()
          },
          children: (0, Ze.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Ze.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Qe.f.map((Me => (0, Ze.jsxs)(Ie, {
                restedEffect: Me,
                KN: de,
                setChosenRestedEffect: re,
                children: [(0, Ze.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Ze.jsx)(Ue.e, {
                    text: [{
                      icon: Me
                    }]
                  }), Qe.d[Me].shortName]
                }), (0, Ze.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ee(Qe.d[Me].description, {
                    time: Qe.d[Me].effectLevelDurations[De] / 6e4
                  })
                })]
              }, Me)))
            }), (0, Ze.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Ze.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Ze.jsxs)(Ke.h, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ee => {
                  Ae ? Ge() : (ne(!0), (0, Oe.W)((() => {
                    ne(!1), ae(!0)
                  }), !0)), ee.stopPropagation()
                },
                loading: ve,
                children: [!Ae && (0, Ze.jsxs)(Ze.Fragment, {
                  children: [(0, Ze.jsx)(Re.c, {
                    name: "film"
                  }), " ", ee("classicGame:watchAdToGetRestedPerk")]
                }), Ae && ee("classicGame:wakeUp")]
              }), (0, Ze.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Ze.jsx)("div", {
                  className: me()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === De
                  }),
                  children: (0, Ze.jsx)(Ue.e, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Ze.jsx)("div", {
                  className: me()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === De
                  }),
                  children: (0, Ze.jsx)(Ue.e, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Ze.jsx)("div", {
                  className: me()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === De
                  }),
                  children: (0, Ze.jsx)(Ue.e, {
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
    const Ie = (0, Ee.memo)((function(ee) {
      let {
        children: Me,
        restedEffect: Pe,
        KN: Be,
        setChosenRestedEffect: fe
      } = ee;
      return Pe === Be ? (0, Ze.jsx)(Ke.o, {
        onClick: ee => {
          ee.stopPropagation()
        },
        children: Me
      }) : (0, Ze.jsx)(Ke.k, {
        onClick: ee => {
          fe(Pe), ee.stopPropagation()
        },
        children: Me
      })
    }))
  },
  43573: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => he
    });
    var Be = Pe(24),
      fe = Pe(26),
      Ee = Pe(5148),
      Ne = Pe(340),
      Qe = Pe(1901),
      Fe = Pe(9623),
      ge = Pe(5178),
      Ue = Pe(10139),
      Ke = Pe(9652),
      ke = Pe(9635),
      ie = Pe(9656),
      de = Pe(1646),
      me = Pe(1955),
      Oe = Pe(9665),
      Re = Pe(10098),
      ue = Pe(10256),
      Ze = Pe(10150),
      Se = Pe(10260),
      re = Pe(2269),
      Ie = Pe(9611),
      De = Pe(10177),
      be = Pe(10168),
      ve = Pe(10146);
    class ne {
      constructor() {
        this.lostAtMs = null
      }
      update(ee, Me) {
        return ee ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Me, Me - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Ae {
      constructor(ee, Me) {
        this.press = ee, this.release = Me, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ee, Me, Pe, Be) {
        if (ee && null === this.downAtMs) return this.downAtMs = Pe, this.latched = Be, void(this.token = this.press(Be));
        null !== this.downAtMs && (this.latched ? ee && this.end() : !Me && Pe - this.downAtMs >= 40 && this.end())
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
    const ae = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      oe = ee => {
        let Me = null;
        const Pe = new ve.c,
          Be = () => {
            Me && (((ee, Me, Pe) => {
              switch (Pe.kind) {
                case "reload":
                  return void Me.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Me.specialActionUp(Pe.action);
                case "customButton":
                  return void re.gameBridge.send("pressCustomButton", {
                    id: Pe.id,
                    down: !1
                  });
                case "touchButton":
                  ee.pressTouchButton(!1)
              }
            })(ee, Me.bodies, Me.action), Me = null)
          },
          Ee = (Pe, fe, Ee, Ne) => {
            Be(), Me = {
              action: fe,
              bodies: Pe,
              heldBy: Ee,
              atMs: Ne
            }, ((ee, Me, Pe) => {
              switch (Pe.kind) {
                case "reload":
                  return Me.reloadGun(), void Me.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Me.specialActionDown(Pe.action);
                case "customButton":
                  return void re.gameBridge.send("pressCustomButton", {
                    id: Pe.id,
                    down: !0
                  });
                case "touchButton":
                  ee.pressTouchButton(!0)
              }
            })(ee, Pe, fe)
          };
        return {
          update: (Ne, Qe, ge, Ue) => {
            var ke;
            const ie = (0, De.j)(ee.contextActionInputs()),
              de = null !== (ke = ie[0]) && void 0 !== ke ? ke : ae;
            (0, be.c)((0, De.d)(de) ? de : null);
            const me = (0, De.b)(ie);
            (0, be.e)(me);
            const Oe = (0, Fe.k)("actionButton");
            if (me) {
              const ee = Pe.update(Qe.wasPressed(Oe), Qe.isHeld(Oe), ge, Ue);
              "tap" === ee ? Ee(Ne, de, [Oe], ge) : "hold" === ee && (Ke.c.consumeButton(Oe), fe.i.cU(Se.l, ie))
            } else Pe.release(), Qe.wasPressed(Oe) && Ee(Ne, de, [Oe], ge);
            Me && ge - Me.atMs >= 40 && !Me.heldBy.some((ee => (0, Ie.C)(Qe.frame.values, ee))) && Be()
          },
          pressPicked: (ee, Me) => {
            Ee(ee, Me, [(0, Fe.k)("menuConfirm"), (0, Fe.k)("actionButton")], performance.now())
          },
          release: () => {
            Pe.release(), Be(), (0, be.c)(null), (0, be.e)(!1)
          }
        }
      };
    var we = Pe(9607);
    var Je = Pe(43571),
      Xe = Pe(10187),
      le = Pe(3547),
      Ge = Pe(9645),
      Ve = Pe(10294);
    var ye = Pe(43569),
      Le = Pe(10302),
      Ce = Pe(43582),
      We = Pe(10273),
      Ye = Pe(10194),
      Te = Pe(10201),
      xe = Pe(10203);
    class He {
      constructor(ee) {
        this.bodies = ee, this.gesture = new ve.c, this.zoomBodies = null
      }
      update(ee, Me, Pe, Be, fe) {
        if (!fe) return this.release(), ee.wasPressed(Me);
        if (null !== this.zoomBodies) return ee.isHeld(Me) || this.endZoom(), !1;
        const Ee = this.gesture.update(ee.wasPressed(Me), ee.isHeld(Me), Pe, Be);
        return "hold" === Ee && ee.isHeld(Me) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Ee
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ee;
        null === (ee = this.zoomBodies) || void 0 === ee || ee.zoom(!1), this.zoomBodies = null
      }
    }
    var qe = Pe(10103),
      ze = Pe(10157);
    const pe = () => qe.d[(0, ke.i)().tapHoldTime].wheelMs,
      ce = () => ((0, Ue.b)(), (0, ze.b)("controllerMenuKey")),
      je = (ee, Me, Pe) => new Ae((Pe => {
        const Be = ee.bodies();
        return {
          bodies: Be,
          press: Me(Be, Pe)
        }
      }), (ee => {
        let {
          bodies: Me,
          press: Be
        } = ee;
        Pe(Me, Be)
      })),
      se = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      he = ee => {
        const Me = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Pe = se;
        const Ue = new Ce.c,
          re = fe.i.subscribe("appManagerUpdated|activeInputDevice", (Me => {
            ee.deviceChanged(Me)
          }));
        let De = null,
          be = 0;
        const Ae = () => {
          De = null, (0, Ye.h)(null)
        };
        let ae = !1;
        const ze = new ne,
          he = ee.look,
          te = new ve.c,
          eM = new ve.c,
          MM = oe(ee),
          PM = fe.i.subscribe(Se.n, (Me => {
            MM.pressPicked(ee.bodies(), Me)
          })),
          BM = je(ee, ((ee, Me) => ee.primaryFireDown(!Me)), ((ee, Me) => {
            ee.primaryFireUp(Me)
          })),
          fM = je(ee, (ee => ee.altFireDown()), ((ee, Me) => {
            ee.altFireUp(Me)
          }));
        let EM = !1,
          NM = -1 / 0,
          QM = !1,
          FM = !1;
        const gM = (0, Re.b)(Ie.P),
          UM = (0, Re.b)(Ie.P),
          KM = new ve.c;
        let kM = !1;
        const iM = new He((() => ee.bodies())),
          dM = () => {
            gM.reset(), UM.reset(), KM.release(), iM.release(), (0, xe.c)(!1), he.release(), BM.cancel(), (0, Te.h)(!1), fM.cancel(), MM.release(), te.release(), eM.release(), Ae()
          },
          mM = function() {
            let Be = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            dM(), QM = !1, Be || (EM = !1, Pe = se, Object.assign(Me, {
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
        let OM = !1;
        const RM = function(Be, Ee, Ne) {
            let Qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, de.g)()) return void(OM || (OM = !0, EM = !1, ee.stopMoving()));
            OM = !1;
            const ge = (0, ke.i)(),
              Ke = (0, ye.g)(Ee, ge.moveDeadzone),
              ie = (0, Fe.k)("sprint");
            Pe = (0, ye.q)(Pe, {
              sprintPressed: Be.wasPressed(ie),
              magnitude: Ke.magnitude,
              autoSprint: ge.autoSprint,
              nowMs: Ne
            }), Me.running = Pe.running, Me.sprintHeld = Be.isHeld(ie), Me.x = Ke.x, Me.y = Ke.y, Me.magnitude = Ke.speed, Me.headingOffset = Ke.headingOffset, Ke.magnitude > 0 && (!EM || Ne - NM >= 1e3) && (NM = Ne, fe.i.cU("stickMoved")), EM = Ke.magnitude > 0;
            const me = (0, Fe.k)("jump");
            if (Me.jumpHeld = Be.isHeld(me), Me.jumpPressed = Be.wasPressed(me), Me.jumpPressed && ee.bodies().jumpDown(), Qe) return void ee.move(Me, null);
            const Oe = (0, Fe.k)("sneak"),
              Re = Ue.filter({
                sneakHeld: Be.isHeld(Oe),
                sneakPressed: Be.wasPressed(Oe),
                sneakTogglePressed: iM.update(Be, (0, Fe.k)("sneakToggle"), Ne, pe(), ee.zoomAllowed())
              }, Ne);
            ee.move(Me, {
              ...Re,
              mode: ge.sneakMode
            })
          },
          uM = (ee, Me) => {
            const Pe = (0, Fe.k)("chat");
            if ("off" === (0, ke.i)().quickChat) return void(ee.wasPressed(Pe) && (Ke.c.consumeButton(Pe), fe.i.cU(Xe.d)));
            const Be = te.update(ee.wasPressed(Pe), ee.isHeld(Pe), Me, pe());
            "tap" === Be || "hold" === Be && null === (0, me.d)() ? fe.i.cU(Xe.d) : "hold" === Be && (Ke.c.consumeButton(Pe), fe.i.cU(Ze.n))
          },
          ZM = (Me, Pe) => {
            ((ee, Me) => {
              const Pe = (0, ue.e)(),
                Be = (0, Fe.k)("emoteWheel");
              if ("wheel" === (0, ke.i)().emoteButton) return ee.wasPressed(Be) && (Ke.c.consumeButton(Be), fe.i.cU("requestEmoteWheelPadOpen", !0)), (0, ue.e)() !== Pe;
              const Ee = eM.update(ee.wasPressed(Be), ee.isHeld(Be), Me, pe());
              return "tap" === Ee ? fe.i.cU("requestEmoteRepeatLast") : "hold" === Ee && (Ke.c.consumeButton(Be), fe.i.cU("requestEmoteWheelPadOpen", !1)), (0, ue.e)() !== Pe
            })(Me, Pe) || uM(Me, Pe), Me.wasPressed((0, Fe.k)("inventory")) && (Ke.c.consumeButton((0, Fe.k)("inventory")), (0, Qe.M)(ce(), "inventory", ee.hasFullInventory())), Me.wasPressed((0, Fe.k)("pause")) && (Ke.c.consumeButton((0, Fe.k)("pause")), (0, ge.d)() === Ne.r.SOCIAL ? (0, Qe.I)(ce(), Ne.r.SOCIAL) : (0, Qe.j)(ce())), Me.wasPressed((0, Fe.k)("leaderboard")) && !(0, Ee.e)() && (Ke.c.consumeButton((0, Fe.k)("leaderboard")), ((ee, Me) => {
              if ("shop" === (0, Ge.b)()) return fe.i.cU(Ve.h), void(0, Qe.I)(ee, Ne.r.SHOP, !0);
              (0, Qe.Q)(ee, Me, (0, le.y)())
            })(ce(), ee.hasLobbyTab()))
          },
          SM = (Me, Pe) => {
            const Be = ee.bodies();
            ((Me, Pe) => {
              const Be = (0, Fe.k)("attack"),
                fe = Me.wasPressed(Be);
              fe && !BM.isLatched() && (ae = ee.targetsBlock()), BM.update(fe, Me.isHeld(Be), Pe, "toggle" === (0, ke.i)().attackMode), BM.isLatched() && ae ? ze.update(ee.targetsBlock(), Pe) && BM.unlatch() : ze.reset(), (0, Te.h)(BM.isLatched())
            })(Me, Pe), fM.update(Me.wasPressed((0, Fe.k)("use")), Me.isHeld((0, Fe.k)("use")), Pe, !1), gM.update(Me.isHeld((0, Fe.k)("hotbarPrevious")), Pe) && ee.scrollHotbar(-1), UM.update(Me.isHeld((0, Fe.k)("hotbarNext")), Pe) && ee.scrollHotbar(1), ((Me, Pe, Be) => {
              const fe = (0, Fe.k)("perspective"),
                Ee = (0, Fe.k)("pickBlock"),
                Ne = ee.pickBlockAllowed();
              (0, xe.c)(Ne && !kM && ee.targetsBlock());
              const Qe = () => {
                Pe.pickBlock() && (kM = !0, (0, xe.c)(!1))
              };
              if (!Ne || Ee !== fe) return KM.release(), Me.wasPressed(fe) && Pe.swapCameraZoom(), void(Ne && Me.wasPressed(Ee) && Qe());
              const ge = KM.update(Me.wasPressed(Ee), Me.isHeld(Ee), Be, pe());
              "tap" === ge ? Qe() : "hold" === ge && Pe.swapCameraZoom()
            })(Me, Be, Pe), ((Me, Pe, Be) => {
              const fe = (0, Fe.k)("drop");
              if (Me.wasPressed(fe)) {
                Pe.dropItem(!1);
                const ee = (0, ke.i)();
                "off" !== ee.buttonRepeat && (De = Be, be = qe.d[ee.tapHoldTime].dropStackMs, (0, Ye.h)(be))
              }
              null !== De && (!Me.isHeld(fe) || ee.selectedSlotEmpty() ? Ae() : Be - De >= be && (Ae(), Pe.dropItem(!0)))
            })(Me, Be, Pe), MM.update(Be, Me, Pe, pe()), ZM(Me, Pe)
          },
          rM = Ke.c.register({
            name: "gameplay",
            isActive: () => {
              const Me = EM && "keyboardMouse" === Be.d.get("activeInputDevice") && !(0, ie.I)(),
                Pe = (0, ie.l)() ? [Je.b] : [];
              return ((0, ie.l)() || Me) && (0, Oe.e)(Pe) && ee.hasPlayer()
            },
            onFrame: ee => {
              const Me = performance.now(),
                Pe = (0, ke.i)(),
                Be = (0, ye.t)(ee, (0, ye.j)(Pe, (0, Fe.k)("pause"), (0, Le.d)().isSupported())),
                fe = (0, ye.i)(Be, Pe.swapSticks);
              return (0, ie.l)() ? (QM = !1, (0, Oe.e)() ? (FM = !1, he.update(fe.look, Pe, Be.isHeld((0, Fe.k)("use"))), RM(Be, fe.move, Me), void SM(Be, Me)) : (FM || (FM = !0, Ue.lostToPadScreen(), mM()), void uM(Be, Me))) : (QM || (dM(), QM = !0), void RM(Be, fe.move, Me))
            },
            onDeactivate: ee => {
              (0, ie.l)() && Ue.lostToPadScreen(), mM(ee)
            },
            onPeekFrame: Me => {
              (0, ie.l)() && (0, Oe.e)(Je.d) && ee.hasPlayer() ? RM(Me, (0, ye.i)(Me, (0, ke.i)().swapSticks).move, performance.now(), !0) : mM()
            }
          }),
          IM = (0, Je.c)(ee),
          DM = (() => {
            const ee = fe.i.subscribe(we.d, (ee => {
              !ee && (0, ie.l)() && "inGame" === Be.d.get("gameState") && fe.i.cU("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              fe.i.unsubscribe(ee)
            }
          })();
        return () => {
          mM(), ee.uninstall(), (0, We.i)(!1), (0, xe.c)(!1), fe.i.unsubscribe(re), fe.i.unsubscribe(PM), rM(), IM(), DM(), he.uninstall()
        }
      }
  },
  43571: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => de,
      c: () => Oe,
      d: () => ie
    });
    var Be = Pe(1465),
      fe = Pe(5148),
      Ee = Pe(10234),
      Ne = Pe(39398),
      Qe = Pe(2003),
      Fe = Pe(1349),
      ge = Pe(9665),
      Ue = Pe(10150),
      Ke = Pe(10260);
    const ke = {
        emoteWheel: Ee.h,
        quickChatWheel: Ue.d,
        actionWheel: Ke.p
      },
      ie = Object.keys(ke),
      de = "dead",
      me = ee => (0, Be.s)().includes(ee),
      Oe = ee => {
        const Me = [(0, ge.j)(de, (() => ee.hasPlayer() && ee.isPlayerDead())), (0, ge.j)("sleeping", (() => me(Ne.i))), (0, ge.j)("turnstile", (() => me(Fe.j))), (0, ge.j)("videoAd", Qe.f), (0, ge.j)("replay", (() => (0, fe.e)() || ee.isReplayMode())), (0, ge.j)("freeCamera", (() => ee.isFreeCameraOn())), ...Object.entries(ke).map((ee => {
          let [Me, Pe] = ee;
          return (0, ge.j)(Me, Pe)
        }))];
        return () => {
          for (const ee of Me) ee()
        }
      }
  },
  43569: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      g: () => Fe,
      i: () => Qe,
      j: () => Ue,
      m: () => Ne,
      o: () => Ee,
      q: () => ge,
      t: () => Ke
    });
    var Be = Pe(9611);
    class fe {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ee, Me, Pe) {
        const fe = (0, Be.h)(ee, Me.lookDeadzone);
        if (Math.hypot(fe.x, fe.y) < .9 || Math.abs(fe.x) < Math.abs(fe.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Pe);
        const Ee = (Ne = Me.lookSensitivityX, Math.min(1, 100 / Ne));
        var Ne;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Pe - this.fullTiltSinceMs - 250 * Ee) / (200 * Ee)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Ee = (ee, Me, Pe, fe, Ee) => {
        let Ne = 1;
        return "boost" === Pe.lookCurve ? Ne = ee.update(Me, Pe, Ee) : ee.reset(),
          function(ee, Me) {
            let {
              yawBoost: Pe = 1,
              aiming: fe = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Ee = (0, Be.g)((0, Be.h)(ee, Me.lookDeadzone), Me.lookCurve),
              Ne = 220 * Math.PI / 180,
              Qe = fe ? Me.aimLookSensitivity / 100 : 1,
              Fe = Me.lookSensitivityX / 100 * Qe,
              ge = Me.lookSensitivityY / 100 * Qe;
            return {
              yawRadPerSec: Ee.x * Ne * Fe * Pe * (Me.invertLookX ? -1 : 1),
              pitchRadPerSec: Ee.y * Ne * .7 * ge * (Me.invertLookY ? -1 : 1)
            }
          }(Me, Pe, {
            yawBoost: Ne,
            aiming: fe
          })
      },
      Ne = (ee, Me) => {
        const Pe = Math.max(0, Math.min(250, Me)) / 1e3;
        return {
          fC: ee.yawRadPerSec * Pe,
          gC: ee.pitchRadPerSec * Pe
        }
      },
      Qe = (ee, Me) => Me ? {
        move: ee.rightStick,
        look: ee.leftStick
      } : {
        move: ee.leftStick,
        look: ee.rightStick
      },
      Fe = (ee, Me) => {
        const Pe = (0, Be.h)(ee, Me),
          fe = Math.min(1, Math.hypot(Pe.x, Pe.y));
        return {
          magnitude: fe,
          speed: Math.min(1, fe / .8),
          headingOffset: 0 === fe ? 0 : Math.atan2(Pe.x, -Pe.y),
          x: Pe.x,
          y: Pe.y
        }
      },
      ge = (ee, Me) => {
        let {
          sprintPressed: Pe,
          magnitude: Be,
          autoSprint: fe,
          nowMs: Ee
        } = Me;
        const Ne = Pe ? Ee : ee.latchedAtMs,
          Qe = (ee => {
            let {
              running: Me,
              magnitude: Pe,
              sprintPressed: Be,
              autoSprint: fe
            } = ee;
            return !(Pe < .5) && (!!Be || !!(fe && Pe >= .9) || Me)
          })({
            running: ee.running,
            magnitude: Be,
            sprintPressed: Ee - Ne <= 1e3,
            autoSprint: fe
          });
        return {
          running: Qe,
          latchedAtMs: Qe ? -1 / 0 : Ne
        }
      },
      Ue = (ee, Me, Pe) => Pe && ee.gyroAiming && "button" === ee.gyroActivation && ee.gyroButton !== Me ? ee.gyroButton : null,
      Ke = (ee, Me) => Me ? {
        ...ee,
        isHeld: Pe => Pe !== Me && ee.isHeld(Pe),
        wasPressed: Pe => Pe !== Me && ee.wasPressed(Pe),
        wasReleased: Pe => Pe !== Me && ee.wasReleased(Pe),
        value: Pe => Pe === Me ? 0 : ee.value(Pe)
      } : ee
  },
  43582: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      e: () => Be
    });
    const Be = ee => {
      let {
        mode: Me,
        sneakHeld: Pe,
        sneakPressed: Be,
        sneakTogglePressed: fe,
        descending: Ee,
        canCrouch: Ne,
        toggled: Qe
      } = ee;
      return Ne ? Ee ? {
        crouchHeld: Pe,
        toggled: !1
      } : "hold" === Me ? {
        crouchHeld: Pe,
        toggled: fe ? !Qe : Qe
      } : {
        crouchHeld: !1,
        toggled: Be || fe ? !Qe : Qe
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class fe {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ee, Me) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Me, this.graceEndsMs = Me + 500);
        const Pe = Me < this.graceEndsMs;
        return Pe && (ee.sneakPressed || ee.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Me + 300))), ee.sneakHeld ? Pe && ee.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ee.sneakHeld && !this.ignoringHeld,
          sneakPressed: ee.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ee.sneakTogglePressed && !Pe
        }
      }
    }
  },
  43551: (ee, Me, Pe) => {
    Pe(10302)
  },
  43560: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ze
    });
    var Be = Pe(26),
      fe = Pe(10234),
      Ee = Pe(10250),
      Ne = Pe(9623),
      Qe = Pe(9652),
      Fe = Pe(9635),
      ge = Pe(43569),
      Ue = Pe(43571),
      Ke = Pe(9665),
      ke = Pe(9611),
      ie = Pe(10150),
      de = Pe(10260);
    const me = [{
        isOpen: fe.j,
        openButton: () => (0, Ne.k)("emoteWheel"),
        aim: ee => {
          Be.i.cU("emoteWheelPadAim", ee)
        },
        commit: ee => {
          Be.i.cU("requestEmoteWheelPadCommit", ee)
        },
        close: () => {
          Be.i.cU("requestEmoteWheelClose")
        }
      }, {
        isOpen: ie.d,
        openButton: () => (0, Ne.k)("chat"),
        aim: ee => {
          Be.i.cU(ie.g, ee)
        },
        commit: ee => {
          Be.i.cU(ie.l, ee)
        },
        close: () => {
          Be.i.cU(ie.i)
        },
        keptOpenBy: [Ue.b]
      }, {
        isOpen: de.p,
        openButton: () => (0, Ne.k)("actionButton"),
        aim: ee => {
          Be.i.cU(de.b, ee)
        },
        commit: ee => {
          Be.i.cU(de.h, ee)
        },
        close: () => {
          Be.i.cU(de.e)
        }
      }],
      Oe = () => {
        var ee;
        return null !== (ee = me.find((ee => ee.isOpen()))) && void 0 !== ee ? ee : null
      },
      Re = ee => (0, Ne.T)(ee.openButton()),
      ue = (ee, Me) => !(0, ke.C)(ee.frame.values, Me),
      Ze = () => {
        let ee = null,
          Me = !1,
          Pe = !1;
        return Qe.c.register({
          name: "wheel",
          isActive: () => null !== Oe(),
          peek: () => {
            const ee = Oe();
            return ee && Re(ee) ? null : {
              over: "gameplay",
              stick: (0, Fe.i)().swapSticks ? "right" : "left"
            }
          },
          onFrame: Be => {
            var fe;
            const ke = Oe();
            if (!ke) return;
            if (null !== (0, Ke.d)([...Ue.d, ...null !== (fe = ke.keptOpenBy) && void 0 !== fe ? fe : []])) return void ke.close();
            const ie = ke.openButton(),
              de = (0, ge.i)(Be.frame, (0, Fe.i)().swapSticks),
              me = Re(ke) ? de.move : de.look;
            ee !== ke ? (ee = ke, Me = !ue(Be, ie) || Math.hypot(me.x, me.y) >= Ee.w, Pe = !1) : Pe && (Pe = !1, ue(Be, ie) && (Me = !1)), ke.aim(me);
            const Ze = (0, Ne.k)("menuConfirm"),
              Se = (0, Ne.k)("menuBack");
            return Be.wasPressed(Se) ? (Qe.c.consumeButton(Se), void ke.close()) : Be.wasPressed(Ze) || Be.wasPressed(ie) ? (Qe.c.consumeButton(Ze), Qe.c.consumeButton(ie), void ke.commit(!1)) : void(Me && ue(Be, ie) && (Me = !1, ke.commit(!0)))
          },
          onDeactivate: () => {
            Pe = null !== ee && Oe() === ee, Pe || (ee = null, Me = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);