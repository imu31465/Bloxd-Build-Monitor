export const id = 292;
export const ids = [292];
export const modules = {
  40722: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ve,
      f: () => ce
    });
    var le = je(3639),
      Me = je(1765),
      ae = je(69),
      Re = je(8486),
      ne = je(3604),
      Ye = je(1521),
      re = je(2379),
      oe = je(2320),
      Ke = je(1768),
      ie = je(1412),
      Ae = je(40728),
      we = je(1315),
      fe = je.n(we),
      Ne = je(1616),
      Pe = je(1676),
      me = je(1504),
      pe = je(1515);
    const ce = "SleepingOverlay";

    function ve() {
      const {
        t: ee
      } = (0, ie.F)(), [Qe, je] = (0, ae.useState)(!1), [we, ve] = (0, ae.useState)(null), [he, Ge] = (0, ae.useState)(1), [Fe, ge] = (0, ae.useState)(!1), [te, Be] = (0, ae.useState)(!1), ze = (0, ae.useRef)(0), Le = (0, ae.useRef)(!1), Te = (0, ae.useRef)(!1), Ue = (0, ae.useRef)(), qe = (0, ae.useRef)(null);

      function Je() {
        const ee = null !== we && void 0 !== we ? we : "Rested Speed";
        re.gameBridge.send("wakeUp", te ? ee : null), qe.current = null, je(!1), ve(null), Ge(1), ge(!1), Be(!1)
      }

      function We() {
        return !Fe && (Je(), !0)
      }
      return (0, Me.e)("PlayerPhysicsTypeUpdate", (ee => {
        ee !== qe.current && (qe.current = ee, ee === Re.r.SLEEPING ? (Te.current || (ze.current = re.gameBridge.lookup("cameraZoom", null), Te.current = !0), Le.current = !0, re.gameBridge.send("setCameraZoom", 3), je(!0), Ge(function() {
          for (const ee of re.gameBridge.lookup("blocksStandingOn", null)) {
            if (Ae.c.leafBeds.includes(ee)) return console.log(`Found leaf bed: ${ee}`), 1;
            if (Ae.c.woolBeds.includes(ee)) return console.log(`Found woold bed: ${ee}`), 2;
            if (Ae.c.strongBeds.includes(ee)) return console.log(`Found strong bed ${ee}`), 3
          }
          return 1
        }())) : (Te.current = !1, je(!1), ve(null), Ge(1)))
      })), (0, ae.useEffect)((() => () => {
        (0, Ye.n)(ce)
      }), []), (0, ae.useEffect)((() => {
        Qe ? (0, Ye.p)(ce) : ((0, Ye.n)(ce), Le.current && (re.gameBridge.send("setCameraZoom", ze.current), Le.current = !1))
      }), [Qe]), (0, me.u)("overlay", Ue, We, Qe), (0, pe.jsx)(le.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Qe,
        timeout: 300,
        nodeRef: Ue,
        unmountOnExit: !0,
        children: (0, pe.jsx)("div", {
          ref: Ue,
          onClick: ee => {
            We() && ee.stopPropagation()
          },
          children: (0, pe.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, pe.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: ne.k.map((Qe => (0, pe.jsxs)(Se, {
                restedEffect: Qe,
                oo: we,
                setChosenRestedEffect: ve,
                children: [(0, pe.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, pe.jsx)(oe.e, {
                    text: [{
                      icon: Qe
                    }]
                  }), ne.h[Qe].shortName]
                }), (0, pe.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ee(ne.h[Qe].description, {
                    time: ne.h[Qe].effectLevelDurations[he] / 6e4
                  })
                })]
              }, Qe)))
            }), (0, pe.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, pe.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, pe.jsxs)(Ke.i, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ee => {
                  te ? Je() : (ge(!0), (0, Ne.T)((() => {
                    ge(!1), Be(!0)
                  }), !0)), ee.stopPropagation()
                },
                loading: Fe,
                children: [!te && (0, pe.jsxs)(pe.Fragment, {
                  children: [(0, pe.jsx)(Pe.e, {
                    name: "film"
                  }), " ", ee("classicGame:watchAdToGetRestedPerk")]
                }), te && ee("classicGame:wakeUp")]
              }), (0, pe.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, pe.jsx)("div", {
                  className: fe()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === he
                  }),
                  children: (0, pe.jsx)(oe.e, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, pe.jsx)("div", {
                  className: fe()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === he
                  }),
                  children: (0, pe.jsx)(oe.e, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, pe.jsx)("div", {
                  className: fe()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === he
                  }),
                  children: (0, pe.jsx)(oe.e, {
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
    const Se = (0, ae.memo)((function(ee) {
      let {
        children: Qe,
        restedEffect: je,
        oo: le,
        setChosenRestedEffect: Me
      } = ee;
      return je === le ? (0, pe.jsx)(Ke.t, {
        onClick: ee => {
          ee.stopPropagation()
        },
        children: Qe
      }) : (0, pe.jsx)(Ke.m, {
        onClick: ee => {
          Me(je), ee.stopPropagation()
        },
        children: Qe
      })
    }))
  },
  45009: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ze
    });
    var le = je(20),
      Me = je(28),
      ae = je(5762),
      Re = je(439),
      ne = je(1974),
      Ye = je(10479),
      re = je(5777),
      oe = je(11018),
      Ke = je(10508),
      ie = je(10487),
      Ae = je(10512),
      we = je(1704),
      fe = je(2057),
      Ne = je(10517),
      Pe = je(10968),
      me = je(11148),
      pe = je(11028),
      ce = je(11150),
      ve = je(2379),
      Se = je(10462),
      he = je(11059),
      Ge = je(11053),
      Fe = je(11021);
    class ge {
      constructor() {
        this.lostAtMs = null
      }
      update(ee, Qe) {
        return ee ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Qe, Qe - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class te {
      constructor(ee, Qe) {
        this.press = ee, this.release = Qe, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ee, Qe, je, le) {
        if (ee && null === this.downAtMs) return this.downAtMs = je, this.latched = le, void(this.token = this.press(le));
        null !== this.downAtMs && (this.latched ? ee && this.end() : !Qe && je - this.downAtMs >= 40 && this.end())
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
    const Be = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      ze = ee => {
        let Qe = null;
        const je = new Fe.b,
          le = () => {
            Qe && (((ee, Qe, je) => {
              switch (je.kind) {
                case "reload":
                  return void Qe.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Qe.specialActionUp(je.action);
                case "customButton":
                  return void ve.gameBridge.send("pressCustomButton", {
                    id: je.id,
                    down: !1
                  });
                case "touchButton":
                  ee.pressTouchButton(!1)
              }
            })(ee, Qe.bodies, Qe.action), Qe = null)
          },
          ae = (je, Me, ae, Re) => {
            le(), Qe = {
              action: Me,
              bodies: je,
              heldBy: ae,
              atMs: Re
            }, ((ee, Qe, je) => {
              switch (je.kind) {
                case "reload":
                  return Qe.reloadGun(), void Qe.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Qe.specialActionDown(je.action);
                case "customButton":
                  return void ve.gameBridge.send("pressCustomButton", {
                    id: je.id,
                    down: !0
                  });
                case "touchButton":
                  ee.pressTouchButton(!0)
              }
            })(ee, je, Me)
          };
        return {
          update: (Re, ne, re, oe) => {
            var ie;
            const Ae = (0, he.l)(ee.contextActionInputs()),
              we = null !== (ie = Ae[0]) && void 0 !== ie ? ie : Be;
            (0, Ge.b)((0, he.g)(we) ? we : null);
            const fe = (0, he.d)(Ae);
            (0, Ge.c)(fe);
            const Ne = (0, Ye.g)("actionButton");
            if (fe) {
              const ee = je.update(ne.wasPressed(Ne), ne.isHeld(Ne), re, oe);
              "tap" === ee ? ae(Re, we, [Ne], re) : "hold" === ee && (Ke.e.consumeButton(Ne), Me.i.iK(ce.j, Ae))
            } else je.release(), ne.wasPressed(Ne) && ae(Re, we, [Ne], re);
            Qe && re - Qe.atMs >= 40 && !Qe.heldBy.some((ee => (0, Se.K)(ne.frame.values, ee))) && le()
          },
          pressPicked: (ee, Qe) => {
            ae(ee, Qe, [(0, Ye.g)("menuConfirm"), (0, Ye.g)("actionButton")], performance.now())
          },
          release: () => {
            je.release(), le(), (0, Ge.b)(null), (0, Ge.c)(!1)
          }
        }
      };
    var Le = je(10455);
    var Te = je(45006),
      Ue = je(11072),
      qe = je(3916),
      Je = je(10501),
      We = je(11180);
    var Ce = je(45003),
      ye = je(11182),
      Ie = je(45018),
      He = je(11169),
      se = je(11078),
      be = je(11084),
      de = je(11093);
    class ke {
      constructor(ee) {
        this.bodies = ee, this.gesture = new Fe.b, this.zoomBodies = null
      }
      update(ee, Qe, je, le, Me) {
        if (!Me) return this.release(), ee.wasPressed(Qe);
        if (null !== this.zoomBodies) return ee.isHeld(Qe) || this.endZoom(), !1;
        const ae = this.gesture.update(ee.wasPressed(Qe), ee.isHeld(Qe), je, le);
        return "hold" === ae && ee.isHeld(Qe) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === ae
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ee;
        null === (ee = this.zoomBodies) || void 0 === ee || ee.zoom(!1), this.zoomBodies = null
      }
    }
    var Oe = je(10975),
      Xe = je(11037);
    const xe = () => Oe.b[(0, ie.g)().tapHoldTime].wheelMs,
      Ee = () => ((0, oe.b)(), (0, Xe.c)("controllerMenuKey")),
      Ve = (ee, Qe, je) => new te((je => {
        const le = ee.bodies();
        return {
          bodies: le,
          press: Qe(le, je)
        }
      }), (ee => {
        let {
          bodies: Qe,
          press: le
        } = ee;
        je(Qe, le)
      })),
      ue = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Ze = ee => {
        const Qe = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let je = ue;
        const oe = new Ie.b,
          ve = Me.i.subscribe("appManagerUpdated|activeInputDevice", (Qe => {
            ee.deviceChanged(Qe)
          }));
        let he = null,
          Ge = 0;
        const te = () => {
          he = null, (0, se.h)(null)
        };
        let Be = !1;
        const Xe = new ge,
          Ze = ee.look,
          De = new Fe.b,
          eQ = new Fe.b,
          QQ = ze(ee),
          jQ = Me.i.subscribe(ce.k, (Qe => {
            QQ.pressPicked(ee.bodies(), Qe)
          })),
          lQ = Ve(ee, ((ee, Qe) => ee.primaryFireDown(!Qe)), ((ee, Qe) => {
            ee.primaryFireUp(Qe)
          })),
          MQ = Ve(ee, (ee => ee.altFireDown()), ((ee, Qe) => {
            ee.altFireUp(Qe)
          }));
        let aQ = !1,
          RQ = -1 / 0,
          nQ = !1,
          YQ = !1;
        const rQ = (0, Pe.c)(Se.eb),
          oQ = (0, Pe.c)(Se.eb),
          KQ = new Fe.b;
        let iQ = !1;
        const AQ = new ke((() => ee.bodies())),
          wQ = () => {
            rQ.reset(), oQ.reset(), KQ.release(), AQ.release(), (0, de.h)(!1), Ze.release(), lQ.cancel(), (0, be.g)(!1), MQ.cancel(), QQ.release(), De.release(), eQ.release(), te()
          },
          fQ = function() {
            let le = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            wQ(), nQ = !1, le || (aQ = !1, je = ue, Object.assign(Qe, {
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
        let NQ = !1;
        const PQ = function(le, ae, Re) {
            let ne = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, we.i)()) return void(NQ || (NQ = !0, aQ = !1, ee.stopMoving()));
            NQ = !1;
            const re = (0, ie.g)(),
              Ke = (0, Ce.f)(ae, re.moveDeadzone),
              Ae = (0, Ye.g)("sprint");
            je = (0, Ce.q)(je, {
              sprintPressed: le.wasPressed(Ae),
              magnitude: Ke.magnitude,
              autoSprint: re.autoSprint,
              nowMs: Re
            }), Qe.running = je.running, Qe.sprintHeld = le.isHeld(Ae), Qe.x = Ke.x, Qe.y = Ke.y, Qe.magnitude = Ke.speed, Qe.headingOffset = Ke.headingOffset, Ke.magnitude > 0 && (!aQ || Re - RQ >= 1e3) && (RQ = Re, Me.i.iK("stickMoved")), aQ = Ke.magnitude > 0;
            const fe = (0, Ye.g)("jump");
            if (Qe.jumpHeld = le.isHeld(fe), Qe.jumpPressed = le.wasPressed(fe), Qe.jumpPressed && ee.bodies().jumpDown(), ne) return void ee.move(Qe, null);
            const Ne = (0, Ye.g)("sneak"),
              Pe = oe.filter({
                sneakHeld: le.isHeld(Ne),
                sneakPressed: le.wasPressed(Ne),
                sneakTogglePressed: AQ.update(le, (0, Ye.g)("sneakToggle"), Re, xe(), ee.zoomAllowed())
              }, Re);
            ee.move(Qe, {
              ...Pe,
              mode: re.sneakMode
            })
          },
          mQ = (ee, Qe) => {
            const je = (0, Ye.g)("chat");
            if ("off" === (0, ie.g)().quickChat) return void(ee.wasPressed(je) && (Ke.e.consumeButton(je), Me.i.iK(Ue.e)));
            const le = De.update(ee.wasPressed(je), ee.isHeld(je), Qe, xe());
            "tap" === le || "hold" === le && null === (0, fe.c)() ? Me.i.iK(Ue.e) : "hold" === le && (Ke.e.consumeButton(je), Me.i.iK(pe.l))
          },
          pQ = (Qe, je) => {
            ((ee, Qe) => {
              const je = (0, me.b)(),
                le = (0, Ye.g)("emoteWheel");
              if ("wheel" === (0, ie.g)().emoteButton) return ee.wasPressed(le) && (Ke.e.consumeButton(le), Me.i.iK("requestEmoteWheelPadOpen", !0)), (0, me.b)() !== je;
              const ae = eQ.update(ee.wasPressed(le), ee.isHeld(le), Qe, xe());
              return "tap" === ae ? Me.i.iK("requestEmoteRepeatLast") : "hold" === ae && (Ke.e.consumeButton(le), Me.i.iK("requestEmoteWheelPadOpen", !1)), (0, me.b)() !== je
            })(Qe, je) || mQ(Qe, je), Qe.wasPressed((0, Ye.g)("inventory")) && (Ke.e.consumeButton((0, Ye.g)("inventory")), (0, ne.W)(Ee(), "inventory", ee.hasFullInventory())), Qe.wasPressed((0, Ye.g)("pause")) && (Ke.e.consumeButton((0, Ye.g)("pause")), (0, re.d)() === Re.r.SOCIAL ? (0, ne.T)(Ee(), Re.r.SOCIAL) : (0, ne.i)(Ee())), Qe.wasPressed((0, Ye.g)("leaderboard")) && !(0, ae.f)() && (Ke.e.consumeButton((0, Ye.g)("leaderboard")), ((ee, Qe) => {
              if ("shop" === (0, Je.c)()) return Me.i.iK(We.i), void(0, ne.T)(ee, Re.r.SHOP, !0);
              (0, ne.Z)(ee, Qe, (0, qe.x)())
            })(Ee(), ee.hasLobbyTab()))
          },
          cQ = (Qe, je) => {
            const le = ee.bodies();
            ((Qe, je) => {
              const le = (0, Ye.g)("attack"),
                Me = Qe.wasPressed(le);
              Me && !lQ.isLatched() && (Be = ee.targetsBlock()), lQ.update(Me, Qe.isHeld(le), je, "toggle" === (0, ie.g)().attackMode), lQ.isLatched() && Be ? Xe.update(ee.targetsBlock(), je) && lQ.unlatch() : Xe.reset(), (0, be.g)(lQ.isLatched())
            })(Qe, je), MQ.update(Qe.wasPressed((0, Ye.g)("use")), Qe.isHeld((0, Ye.g)("use")), je, !1), rQ.update(Qe.isHeld((0, Ye.g)("hotbarPrevious")), je) && ee.scrollHotbar(-1), oQ.update(Qe.isHeld((0, Ye.g)("hotbarNext")), je) && ee.scrollHotbar(1), ((Qe, je, le) => {
              const Me = (0, Ye.g)("perspective"),
                ae = (0, Ye.g)("pickBlock"),
                Re = ee.pickBlockAllowed();
              (0, de.h)(Re && !iQ && ee.targetsBlock());
              const ne = () => {
                je.pickBlock() && (iQ = !0, (0, de.h)(!1))
              };
              if (!Re || ae !== Me) return KQ.release(), Qe.wasPressed(Me) && je.swapCameraZoom(), void(Re && Qe.wasPressed(ae) && ne());
              const re = KQ.update(Qe.wasPressed(ae), Qe.isHeld(ae), le, xe());
              "tap" === re ? ne() : "hold" === re && je.swapCameraZoom()
            })(Qe, le, je), ((Qe, je, le) => {
              const Me = (0, Ye.g)("drop");
              if (Qe.wasPressed(Me)) {
                je.dropItem(!1);
                const ee = (0, ie.g)();
                "off" !== ee.buttonRepeat && (he = le, Ge = Oe.b[ee.tapHoldTime].dropStackMs, (0, se.h)(Ge))
              }
              null !== he && (!Qe.isHeld(Me) || ee.selectedSlotEmpty() ? te() : le - he >= Ge && (te(), je.dropItem(!0)))
            })(Qe, le, je), QQ.update(le, Qe, je, xe()), pQ(Qe, je)
          },
          vQ = Ke.e.register({
            name: "gameplay",
            isActive: () => {
              const Qe = aQ && "keyboardMouse" === le.d.get("activeInputDevice") && !(0, Ae.D)(),
                je = (0, Ae.j)() ? [Te.e] : [];
              return ((0, Ae.j)() || Qe) && (0, Ne.d)(je) && ee.hasPlayer()
            },
            onFrame: ee => {
              const Qe = performance.now(),
                je = (0, ie.g)(),
                le = (0, Ce.s)(ee, (0, Ce.i)(je, (0, Ye.g)("pause"), (0, ye.b)().isSupported())),
                Me = (0, Ce.h)(le, je.swapSticks);
              return (0, Ae.j)() ? (nQ = !1, (0, Ne.d)() ? (YQ = !1, Ze.update(Me.look, je, le.isHeld((0, Ye.g)("use"))), PQ(le, Me.move, Qe), void cQ(le, Qe)) : (YQ || (YQ = !0, oe.lostToPadScreen(), fQ()), void mQ(le, Qe))) : (nQ || (wQ(), nQ = !0), void PQ(le, Me.move, Qe))
            },
            onDeactivate: ee => {
              (0, Ae.j)() && oe.lostToPadScreen(), fQ(ee)
            },
            onPeekFrame: Qe => {
              (0, Ae.j)() && (0, Ne.d)(Te.i) && ee.hasPlayer() ? PQ(Qe, (0, Ce.h)(Qe, (0, ie.g)().swapSticks).move, performance.now(), !0) : fQ()
            }
          }),
          SQ = (0, Te.g)(ee),
          hQ = (() => {
            const ee = Me.i.subscribe(Le.e, (ee => {
              !ee && (0, Ae.j)() && "inGame" === le.d.get("gameState") && Me.i.iK("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Me.i.unsubscribe(ee)
            }
          })();
        return () => {
          fQ(), ee.uninstall(), (0, He.f)(!1), (0, de.h)(!1), Me.i.unsubscribe(ve), Me.i.unsubscribe(jQ), vQ(), SQ(), hQ(), Ze.uninstall()
        }
      }
  },
  45006: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => we,
      g: () => Ne,
      i: () => Ae
    });
    var le = je(1521),
      Me = je(5762),
      ae = je(11123),
      Re = je(40722),
      ne = je(2095),
      Ye = je(1403),
      re = je(10517),
      oe = je(11028),
      Ke = je(11150);
    const ie = {
        emoteWheel: ae.e,
        quickChatWheel: oe.b,
        actionWheel: Ke.o
      },
      Ae = Object.keys(ie),
      we = "dead",
      fe = ee => (0, le.l)().includes(ee),
      Ne = ee => {
        const Qe = [(0, re.h)(we, (() => ee.hasPlayer() && ee.isPlayerDead())), (0, re.h)("sleeping", (() => fe(Re.f))), (0, re.h)("turnstile", (() => fe(Ye.i))), (0, re.h)("videoAd", ne.f), (0, re.h)("replay", (() => (0, Me.f)() || ee.isReplayMode())), (0, re.h)("freeCamera", (() => ee.isFreeCameraOn())), ...Object.entries(ie).map((ee => {
          let [Qe, je] = ee;
          return (0, re.h)(Qe, je)
        }))];
        return () => {
          for (const ee of Qe) ee()
        }
      }
  },
  45003: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      f: () => Ye,
      h: () => ne,
      i: () => oe,
      k: () => Re,
      o: () => ae,
      q: () => re,
      s: () => Ke
    });
    var le = je(10462);
    class Me {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ee, Qe, je) {
        const Me = (0, le.k)(ee, Qe.lookDeadzone);
        if (Math.hypot(Me.x, Me.y) < .9 || Math.abs(Me.x) < Math.abs(Me.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = je);
        const ae = (Re = Qe.lookSensitivityX, Math.min(1, 100 / Re));
        var Re;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (je - this.fullTiltSinceMs - 250 * ae) / (200 * ae)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const ae = (ee, Qe, je, Me, ae) => {
        let Re = 1;
        return "boost" === je.lookCurve ? Re = ee.update(Qe, je, ae) : ee.reset(),
          function(ee, Qe) {
            let {
              yawBoost: je = 1,
              aiming: Me = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const ae = (0, le.i)((0, le.k)(ee, Qe.lookDeadzone), Qe.lookCurve),
              Re = 220 * Math.PI / 180,
              ne = Me ? Qe.aimLookSensitivity / 100 : 1,
              Ye = Qe.lookSensitivityX / 100 * ne,
              re = Qe.lookSensitivityY / 100 * ne;
            return {
              yawRadPerSec: ae.x * Re * Ye * je * (Qe.invertLookX ? -1 : 1),
              pitchRadPerSec: ae.y * Re * .7 * re * (Qe.invertLookY ? -1 : 1)
            }
          }(Qe, je, {
            yawBoost: Re,
            aiming: Me
          })
      },
      Re = (ee, Qe) => {
        const je = Math.max(0, Math.min(250, Qe)) / 1e3;
        return {
          WH: ee.yawRadPerSec * je,
          IH: ee.pitchRadPerSec * je
        }
      },
      ne = (ee, Qe) => Qe ? {
        move: ee.rightStick,
        look: ee.leftStick
      } : {
        move: ee.leftStick,
        look: ee.rightStick
      },
      Ye = (ee, Qe) => {
        const je = (0, le.k)(ee, Qe),
          Me = Math.min(1, Math.hypot(je.x, je.y));
        return {
          magnitude: Me,
          speed: Math.min(1, Me / .8),
          headingOffset: 0 === Me ? 0 : Math.atan2(je.x, -je.y),
          x: je.x,
          y: je.y
        }
      },
      re = (ee, Qe) => {
        let {
          sprintPressed: je,
          magnitude: le,
          autoSprint: Me,
          nowMs: ae
        } = Qe;
        const Re = je ? ae : ee.latchedAtMs,
          ne = (ee => {
            let {
              running: Qe,
              magnitude: je,
              sprintPressed: le,
              autoSprint: Me
            } = ee;
            return !(je < .5) && (!!le || !!(Me && je >= .9) || Qe)
          })({
            running: ee.running,
            magnitude: le,
            sprintPressed: ae - Re <= 1e3,
            autoSprint: Me
          });
        return {
          running: ne,
          latchedAtMs: ne ? -1 / 0 : Re
        }
      },
      oe = (ee, Qe, je) => je && ee.gyroAiming && "button" === ee.gyroActivation && ee.gyroButton !== Qe ? ee.gyroButton : null,
      Ke = (ee, Qe) => Qe ? {
        ...ee,
        isHeld: je => je !== Qe && ee.isHeld(je),
        wasPressed: je => je !== Qe && ee.wasPressed(je),
        wasReleased: je => je !== Qe && ee.wasReleased(je),
        value: je => je === Qe ? 0 : ee.value(je)
      } : ee
  },
  45018: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      d: () => le
    });
    const le = ee => {
      let {
        mode: Qe,
        sneakHeld: je,
        sneakPressed: le,
        sneakTogglePressed: Me,
        descending: ae,
        canCrouch: Re,
        toggled: ne
      } = ee;
      return Re ? ae ? {
        crouchHeld: je,
        toggled: !1
      } : "hold" === Qe ? {
        crouchHeld: je,
        toggled: Me ? !ne : ne
      } : {
        crouchHeld: !1,
        toggled: le || Me ? !ne : ne
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class Me {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ee, Qe) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Qe, this.graceEndsMs = Qe + 500);
        const je = Qe < this.graceEndsMs;
        return je && (ee.sneakPressed || ee.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Qe + 300))), ee.sneakHeld ? je && ee.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ee.sneakHeld && !this.ignoringHeld,
          sneakPressed: ee.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ee.sneakTogglePressed && !je
        }
      }
    }
  },
  44986: (ee, Qe, je) => {
    je(11182)
  },
  44995: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => pe
    });
    var le = je(28),
      Me = je(11123),
      ae = je(11139),
      Re = je(10479),
      ne = je(10508),
      Ye = je(10487),
      re = je(45003),
      oe = je(45006),
      Ke = je(10517),
      ie = je(10462),
      Ae = je(11028),
      we = je(11150);
    const fe = [{
        isOpen: Me.g,
        openButton: () => (0, Re.g)("emoteWheel"),
        aim: ee => {
          le.i.iK("emoteWheelPadAim", ee)
        },
        commit: ee => {
          le.i.iK("requestEmoteWheelPadCommit", ee)
        },
        close: () => {
          le.i.iK("requestEmoteWheelClose")
        }
      }, {
        isOpen: Ae.b,
        openButton: () => (0, Re.g)("chat"),
        aim: ee => {
          le.i.iK(Ae.c, ee)
        },
        commit: ee => {
          le.i.iK(Ae.j, ee)
        },
        close: () => {
          le.i.iK(Ae.f)
        },
        keptOpenBy: [oe.e]
      }, {
        isOpen: we.o,
        openButton: () => (0, Re.g)("actionButton"),
        aim: ee => {
          le.i.iK(we.c, ee)
        },
        commit: ee => {
          le.i.iK(we.h, ee)
        },
        close: () => {
          le.i.iK(we.f)
        }
      }],
      Ne = () => {
        var ee;
        return null !== (ee = fe.find((ee => ee.isOpen()))) && void 0 !== ee ? ee : null
      },
      Pe = ee => (0, Re.K)(ee.openButton()),
      me = (ee, Qe) => !(0, ie.K)(ee.frame.values, Qe),
      pe = () => {
        let ee = null,
          Qe = !1,
          je = !1;
        return ne.e.register({
          name: "wheel",
          isActive: () => null !== Ne(),
          peek: () => {
            const ee = Ne();
            return ee && Pe(ee) ? null : {
              over: "gameplay",
              stick: (0, Ye.g)().swapSticks ? "right" : "left"
            }
          },
          onFrame: le => {
            var Me;
            const ie = Ne();
            if (!ie) return;
            if (null !== (0, Ke.b)([...oe.i, ...null !== (Me = ie.keptOpenBy) && void 0 !== Me ? Me : []])) return void ie.close();
            const Ae = ie.openButton(),
              we = (0, re.h)(le.frame, (0, Ye.g)().swapSticks),
              fe = Pe(ie) ? we.move : we.look;
            ee !== ie ? (ee = ie, Qe = !me(le, Ae) || Math.hypot(fe.x, fe.y) >= ae.E, je = !1) : je && (je = !1, me(le, Ae) && (Qe = !1)), ie.aim(fe);
            const pe = (0, Re.g)("menuConfirm"),
              ce = (0, Re.g)("menuBack");
            return le.wasPressed(ce) ? (ne.e.consumeButton(ce), void ie.close()) : le.wasPressed(pe) || le.wasPressed(Ae) ? (ne.e.consumeButton(pe), ne.e.consumeButton(Ae), void ie.commit(!1)) : void(Qe && me(le, Ae) && (Qe = !1, ie.commit(!0)))
          },
          onDeactivate: () => {
            je = null !== ee && Ne() === ee, je || (ee = null, Qe = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);