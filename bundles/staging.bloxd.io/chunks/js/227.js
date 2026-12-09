export const id = 227;
export const ids = [227];
export const modules = {
  40491: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ne,
      c: () => Pe
    });
    var le = je(69),
      Me = je(1765),
      ae = je(2434),
      Re = je(40486),
      ne = je(11042),
      Ye = je(735),
      re = je(1315),
      oe = je.n(re),
      Ke = je(1515);
    const ie = [Ae()];

    function Ae() {
      return {
        source: null,
        direction: null,
        j_: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function we(ee) {
      return ie.find((Qe => null !== Qe.source && Qe.source === ee))
    }

    function fe(ee) {
      clearTimeout(ee.timeout), ee.source = null, ee.direction = null, ee.writtenAngle = null, ee.j_ && (ee.j_.style.rotate = "")
    }
    const Ne = (0, le.memo)((function() {
      const [, ee] = (0, le.useReducer)((ee => ee + 1), 0);
      return (0, Me.e)("damagedByOtherPlayer", (Qe => {
        let {
          nQ: je,
          direction: le
        } = Qe;
        const Me = je || "nonDirectional",
          ae = function(ee) {
            var Qe;
            const je = null !== (Qe = we(ee)) && void 0 !== Qe ? Qe : ie.find((ee => null === ee.source));
            if (je) return je;
            const le = {
              source: null,
              direction: null,
              j_: null,
              timeout: void 0,
              writtenAngle: null
            };
            return ie.push(le), le
          }(Me);
        clearTimeout(ae.timeout), ae.source = Me, ae.direction = le, ae.timeout = setTimeout((() => {
          fe(ae), ee()
        }), 800), ee()
      })), (0, ae.d)("kill", (Qe => {
        let {
          killer: je,
          victim: le
        } = Qe;
        const Me = (0, ne.d)(je.id, (() => je.local)) && we(le.id);
        Me && (fe(Me), ee())
      })), (0, le.useEffect)((() => {
        const ee = (0, Re.f)("turnDamageIndicators", Pe);
        return () => {
          ee(), ie.forEach(fe)
        }
      }), []), (0, Ke.jsx)("div", {
        className: "DirectionalDamage",
        children: ie.map(((ee, Qe) => (0, Ke.jsx)("div", {
          ref: Qe => {
            ee.j_ = Qe
          },
          className: oe()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Ye.F)(ee.direction),
            DamageIndicatorIdle: null === ee.source
          })
        }, Qe)))
      })
    }));

    function Pe(ee) {
      for (const Qe of ie) {
        if (null === Qe.source || (0, Ye.F)(Qe.direction)) continue;
        const je = Qe.direction - ee;
        je !== Qe.writtenAngle && (Qe.writtenAngle = je, Qe.j_.style.rotate = `${je}rad`)
      }
    }
  },
  40494: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => te,
      e: () => Fe
    });
    var le = je(69),
      Me = je(20),
      ae = je(40486),
      Re = je(40503),
      ne = je(40037),
      Ye = je(40228),
      re = je(2379),
      oe = je(2434),
      Ke = je(1515);
    const ie = 20 * Math.PI / 180,
      Ae = new Map,
      we = 25 * Math.PI / 180,
      fe = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        j_: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Ne = null,
      Pe = null,
      me = [];
    const pe = 2;

    function ce(ee) {
      const Qe = "combat" === ee.kind || "explosion" === ee.kind,
        je = null !== Pe && null !== ee.writtenAngle && function(ee, Qe, je, le) {
          const Me = Qe.width / 3.8,
            ae = (le ? .7 : .35) * Me + 1,
            Re = (le ? .175 : .1) * Me + 1,
            ne = Qe.width / 2 - Re,
            Ye = Math.sin(ee),
            re = Math.cos(ee),
            oe = Qe.left + Qe.width / 2 + Ye * ne,
            Ke = Qe.top + Qe.height / 2 - re * ne,
            ie = Math.abs(re) * ae + Math.abs(Ye) * Re,
            Ae = Math.abs(Ye) * ae + Math.abs(re) * Re;
          return je.some((ee => oe + ie > ee.left - pe && oe - ie < ee.right + pe && Ke + Ae > ee.top - pe && Ke - Ae < ee.bottom + pe))
        }(ee.writtenAngle, Pe, me, Qe);
      je !== ee.away && ee.j_ && (ee.away = je, ee.j_.classList.toggle("SoundCueAway", je))
    }
    let ve = 0;

    function Se(ee) {
      var Qe;
      clearTimeout(ee.timeout), null === (Qe = ee.fade) || void 0 === Qe || Qe.cancel(), ee.fade = null, ee.kind = null, ee.writtenAngle = null, ee.away = !1, ee.j_ && (ee.j_.className = "SoundCue SoundCueIdle", ee.j_.style.rotate = "")
    }

    function he(ee, Qe) {
      var je, le, Me;
      const ae = performance.now();
      if (Math.abs((0, Re.G)(ve, Qe)) < ie || ae - (null !== (je = Ae.get(ee)) && void 0 !== je ? je : -1 / 0) < 250) return;
      Ae.set(ee, ae), null === (le = Ne) || void 0 === le || le();
      const ne = function(ee, Qe) {
          const je = fe.find((je => je.kind === ee && Math.abs((0, Re.G)(je.direction, Qe)) < we));
          if (je) return je;
          return fe.find((ee => null === ee.kind)) || fe.reduce(((ee, Qe) => Qe.shownAt < ee.shownAt ? Qe : ee))
        }(ee, Qe),
        Ye = ne.j_;
      Ye && (clearTimeout(ne.timeout), null === (Me = ne.fade) || void 0 === Me || Me.cancel(), ne.kind = ee, ne.direction = Qe, ne.shownAt = ae, Ye.className = `SoundCue SoundCue-${ee}`, ne.away = !1, Ge(ne, ve), ce(ne), ne.fade = Ye.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), ne.timeout = setTimeout((() => {
        Se(ne)
      }), 1200))
    }

    function Ge(ee, Qe) {
      const je = ee.direction - Qe;
      je !== ee.writtenAngle && ee.j_ && (ee.writtenAngle = je, ee.j_.style.rotate = `${je}rad`, ce(ee))
    }

    function Fe(ee) {
      ve = ee;
      for (const Qe of fe) null !== Qe.kind && Ge(Qe, ee)
    }
    const ge = (0, le.memo)((function() {
        const ee = (0, le.useRef)(null);
        return (0, le.useEffect)((() => {
          const Qe = ee.current,
            je = () => {
              const {
                anywhere: ee,
                boxes: je
              } = (0, Ye.c)();
              Qe.classList.toggle("SoundDirectionsHidden", ee), Pe = Qe.getBoundingClientRect(), me = je;
              for (const Qe of fe) ce(Qe)
            };
          let le = 0;
          const Me = () => {
            cancelAnimationFrame(le), le = requestAnimationFrame((() => {
              le = requestAnimationFrame(je)
            }))
          };
          je(), Ne = je, window.addEventListener("resize", Me);
          const ae = (0, Ye.g)(je),
            Re = new ResizeObserver(je);
          return Re.observe(Qe), () => {
            Re.disconnect(), ae(), window.removeEventListener("resize", Me), cancelAnimationFrame(le), Ne = null, Pe = null, me = []
          }
        }), []), (0, le.useEffect)((() => {
          const ee = (0, ae.f)("turnSoundCues", Fe),
            Qe = (0, ne.e)(he);
          return () => {
            Qe(), ee(), fe.forEach(Se), Ae.clear()
          }
        }), []), (0, Ke.jsx)("div", {
          ref: ee,
          className: "SoundDirections",
          children: fe.map(((ee, Qe) => (0, Ke.jsx)("div", {
            ref: Qe => {
              ee.j_ = Qe
            },
            className: "SoundCue SoundCueIdle"
          }, Qe)))
        })
      })),
      te = (0, le.memo)((function() {
        const {
          clientEscMenuOptions: ee
        } = (0, Me.n)(["clientEscMenuOptions"]);
        return ee.showSoundDirections ? (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)(ge, {}), (0, Ke.jsx)(Be, {})]
        }) : null
      })),
      Be = (0, le.memo)((function() {
        const [ee, Qe] = (0, le.useState)((() => {
          var ee;
          return null === (ee = re.gameBridge.latest("localPlayerAlive")) || void 0 === ee || ee
        }));
        return (0, oe.d)("localPlayerAliveSet", Qe), (0, Ye.f)(!ee), null
      }))
  },
  40228: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      f: () => ne,
      g: () => re
    });
    var le = je(69);
    const Me = new Set,
      ae = new Set;

    function Re() {
      for (const ee of ae) ee()
    }

    function ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, le.useEffect)((() => ee ? function() {
        const ee = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Me.add(ee), Re(), () => {
          Me.delete(ee) && Re()
        }
      }(Qe) : void 0), [ee, Qe]), (0, le.useEffect)((() => {
        ee && Re()
      }), [ee, je])
    }

    function Ye() {
      const ee = [];
      for (const {
          element: je
        }
        of Me) {
        var Qe;
        if (null === je) return {
          anywhere: !0,
          boxes: []
        };
        const le = null === (Qe = je.current) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect();
        le && le.width > 0 && ee.push(le)
      }
      return {
        anywhere: !1,
        boxes: ee
      }
    }

    function re(ee) {
      return ae.add(ee), () => {
        ae.delete(ee)
      }
    }
  },
  40200: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => Re,
      h: () => ne
    });
    let le = !1;
    const Me = [];

    function ae() {
      return le
    }

    function Re(ee) {
      if (le === ee) return !1;
      le = ee;
      for (const Qe of Me) Qe();
      return !0
    }

    function ne(ee) {
      Me.push(ee)
    }
  },
  45112: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      startPadGameplay: () => ve
    });
    je(44986);
    var le = je(44995),
      Me = je(3077),
      ae = je(20),
      Re = je(43082),
      ne = je(2960),
      Ye = je(43107),
      re = je(28),
      oe = je(2981),
      Ke = je(42324),
      ie = je(11182),
      Ae = je(45003);
    const we = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var fe = je(45018),
      Ne = je(11169),
      Pe = je(43116);
    const me = ee => ee.padSneakToggled || !!ae.d.get("clientEscMenuOptions").crouchIsToggle && ee.crouchToggled,
      pe = () => {
        const ee = (() => {
          const ee = (0, ie.b)();
          let Qe = we;
          const je = new Ae.d;
          let le = !1,
            Me = 0;
          const ae = () => {
            const je = performance.now(),
              ae = 0 === Me ? 0 : je - Me;
            if (Me = je, !le) return ee.discardPending(), null;
            const Re = (0, Ae.k)(Qe, ae),
              ne = ee.drainLookDelta(),
              Ye = (0, Ke.j)();
            return {
              WH: (Re.WH + ne.WH) * Ye,
              IH: (Re.IH + ne.IH) * Ye
            }
          };
          return {
            update: (ee, Me, Re, ne) => {
              ee.camera.YQe !== ae && (ee.camera.YQe = ae), le = !0, Qe = (0, Ae.o)(je, Me, Re, ne, performance.now())
            },
            release: () => {
              le = !1, Qe = we, je.reset()
            },
            uninstall: ee => {
              ee.camera.YQe === ae && (ee.camera.YQe = null)
            }
          }
        })();
        return {
          update: (Qe, je, le) => {
            ee.update((0, oe.i)(), Qe, je, le)
          },
          release: ee.release,
          uninstall: () => {
            const Qe = (0, oe.i)();
            Qe && ee.uninstall(Qe)
          }
        }
      };
    var ce = je(45009);
    je(41527), je(11053);
    je(11072).e;
    const ve = () => {
      const ee = (0, ce.b)((() => {
          const ee = {
            x: 0,
            y: 0,
            magnitude: 0,
            headingOffset: 0,
            jumpHeld: !1,
            jumpPressedSinceTick: !1,
            crouchHeld: !1,
            running: !1,
            sprintHeld: !1
          };
          return {
            bodies: () => (0, Re.e)(),
            look: pe(),
            move: (Qe, je) => {
              const le = (0, oe.i)(),
                Me = le.qL.cae();
              if (ee.x = Qe.x, ee.y = Qe.y, ee.magnitude = Qe.magnitude, ee.headingOffset = Qe.headingOffset, ee.jumpHeld = Qe.jumpHeld, Qe.jumpPressed && (ee.jumpPressedSinceTick = !0), ee.running = Qe.running, ee.sprintHeld = Qe.sprintHeld, je) {
                const Qe = (0, fe.d)({
                  ...je,
                  descending: le.qL.vMe(le.TE).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!le.pG.canCrouch,
                  toggled: me(Me)
                });
                ee.crouchHeld = Qe.crouchHeld, Me.padSneakToggled = Qe.toggled, Me.crouchToggled = !1, (0, Ne.f)(Qe.toggled)
              }
              Me.gamepad = ee
            },
            stopMoving: () => {
              var Qe;
              Object.assign(ee, {
                x: 0,
                y: 0,
                magnitude: 0,
                headingOffset: 0,
                jumpHeld: !1,
                jumpPressedSinceTick: !1,
                crouchHeld: !1,
                running: !1,
                sprintHeld: !1
              });
              const je = null === (Qe = (0, oe.i)()) || void 0 === Qe ? void 0 : Qe.qL.cae();
              (null === je || void 0 === je ? void 0 : je.gamepad) === ee && (je.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: ee => {
              const Qe = (0, oe.i)(),
                je = null === Qe || void 0 === Qe ? void 0 : Qe.qL.cae();
              "touch" === ee ? ((0, Ne.f)(!1), null !== je && void 0 !== je && je.padSneakToggled && (je.padSneakToggled = !1, je.isTouchscreen && !je.gamepad && Qe.qL.dMe(Qe.TE).setCrouching(!!Qe.pG.canCrouch && je.touchCrouch))) : "gamepad" === ee && je && (0, Ne.f)(me(je))
            },
            hasPlayer: () => {
              var ee;
              return !(null === (ee = (0, oe.i)()) || void 0 === ee || !ee.TE)
            },
            isPlayerDead: () => {
              var ee;
              const Qe = (0, oe.i)();
              return !1 === (null === (ee = Qe.qL.iae(Qe.TE)) || void 0 === ee ? void 0 : ee.isAlive)
            },
            isReplayMode: () => {
              var ee, Qe;
              return !(null === (ee = (0, oe.e)()) || void 0 === ee || null === (Qe = ee.client) || void 0 === Qe || !Qe.isReplayMode())
            },
            isFreeCameraOn: () => {
              var ee, Qe, je;
              return !(null === (ee = (0, oe.e)()) || void 0 === ee || null === (Qe = ee.client) || void 0 === Qe || null === (je = Qe.freeCameraController) || void 0 === je || !je.isEnabled())
            },
            targetsBlock: () => !!(0, oe.i)().Ole,
            selectedSlotEmpty: () => {
              var ee;
              const Qe = (0, oe.i)();
              return !(null !== (ee = Qe.qL.OMe(Qe.TE)) && void 0 !== ee && ee.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const ee = (0, oe.i)().pG;
              return !!ee.creative && !!ee.canPickBlocks
            },
            zoomAllowed: () => !!(0, oe.i)().pG.canUseZoomKey,
            scrollHotbar: ee => {
              re.i.iK("ScrollInventorySlot", ee)
            },
            hasFullInventory: () => (0, Ye.d)((0, oe.i)()),
            hasLobbyTab: () => (0, Pe.d)((0, oe.i)().pG),
            contextActionInputs: () => {
              var ee, Qe, je, le;
              const Me = (0, oe.i)();
              return {
                holdingGun: !(null === (ee = Me.qL.Aae(Me.TE)) || void 0 === ee || null === (Qe = ee.YL) || void 0 === Qe || !Qe.isGun()),
                customButtons: null !== (je = Me.pG.customButtons) && void 0 !== je ? je : null,
                touchscreenActionButton: null !== (le = Me.pG.touchscreenActionButton) && void 0 !== le ? le : null
              }
            },
            pressTouchButton: ee => {
              (0, ne.sendColyMessage)(Me.Wj, ee)
            }
          }
        })()),
        Qe = (0, le.b)(),
        je = null,
        ae = null;
      return () => {
        ee(), Qe(), null === je || void 0 === je || je(), null === ae || void 0 === ae || ae()
      }
    }
  },
  40503: (ee, Qe, je) => {
    je.d(Qe, {
      C: () => Pe,
      F: () => oe,
      G: () => Ye,
      I: () => Ke,
      e: () => le,
      h: () => Me,
      k: () => we,
      m: () => Ae,
      o: () => ne,
      s: () => Ne,
      v: () => ie,
      y: () => re
    });
    const le = Math.PI / 2 - .001,
      Me = .0066 * Math.PI / 180,
      ae = 2 * Math.PI,
      Re = 1e-9;

    function ne(ee, Qe) {
      Qe.heading = ee.heading, Qe.pitch = ee.pitch
    }

    function Ye(ee, Qe) {
      const je = Qe - ee;
      return je - ae * Math.floor((je + Math.PI) / ae)
    }

    function re(ee, Qe, je) {
      return ee + Ye(ee, Qe) * je
    }

    function oe(ee) {
      if (!Number.isFinite(ee)) return ee;
      const Qe = ee - ae * Math.floor(ee / ae);
      return Qe < ae ? Qe : 0
    }

    function Ke(ee, Qe) {
      return ee + Ye(ee, Qe)
    }

    function ie(ee) {
      return ee < .5 ? 4 * ee * ee * ee : 1 - (-2 * ee + 2) ** 3 / 2
    }

    function Ae(ee) {
      return Math.max(-le, Math.min(le, ee))
    }

    function we(ee, Qe, je) {
      const le = Math.cos(Qe);
      return je[0] = le * Math.sin(ee), je[1] = -Math.sin(Qe), je[2] = le * Math.cos(ee), je
    }

    function fe(ee, Qe, je, le) {
      const Me = Math.sqrt(ee * ee + je * je);
      return Me < Re && Math.abs(Qe) < Re || (Me >= Re && (le.heading = Math.atan2(ee, je)), le.pitch = Ae(Math.atan2(-Qe, Me) + 0)), le
    }

    function Ne(ee, Qe) {
      return fe(ee[0], ee[1], ee[2], Qe)
    }

    function Pe(ee, Qe, je) {
      return fe(Qe[0] - ee[0], Qe[1] - ee[1], Qe[2] - ee[2], je)
    }
  },
  40191: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye
    });
    var le = je(439),
      Me = je(20),
      ae = je(40200),
      Re = je(1974),
      ne = je(2342);

    function Ye(ee, Qe) {
      var je, Ye, re;
      if (!Me.d.get("isKeydownEnabled") || ee.repeat) return;
      const oe = ee.code;
      "Escape" === ee.key ? (0, Re.i)(ee) : null !== (je = ne.r.OpenSettings) && void 0 !== je && je.includes(oe) ? (0, Re.T)(ee, le.r.SETTINGS) : null !== (Ye = ne.r.OpenCharacterCustomization) && void 0 !== Ye && Ye.includes(oe) ? (0, ae.d)() || (0, Re.T)(ee, le.r.CUSTOMISATION, Qe()) : null !== (re = ne.r.ShowDebugOverlay) && void 0 !== re && re.includes(oe) && Me.d.set({
        showDebugOverlay: !Me.d.get("showDebugOverlay")
      })
    }
  },
  40615: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ae,
      d: () => ie,
      g: () => oe,
      i: () => Ke
    });
    const le = "Plugin|SeasonPass|RewardsCredited",
      Me = 40;
    var ae = je(11634),
      Re = je(40621),
      ne = je(4067),
      Ye = je(28);
    let re = null;

    function oe(ee) {
      re = ee
    }

    function Ke() {
      const ee = re;
      return re = null, ee
    }

    function ie(ee) {
      return "refetchCode" === ee || "devDownloadJson" === ee || ee.startsWith("Plugin")
    }

    function Ae(ee, Qe) {
      if ("refetchCode" !== ee)
        if ("Plugin|WorldBuilder|WorldLinked" !== ee)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== ee)
            if (ee !== Re.h)
              if (ee !== le)
                if (ee !== ae.l) Promise.all([je.e(135), je.e(136), je.e(131), je.e(132), je.e(280)]).then((() => je(57319))).then((je => {
                  let {
                    runClientGameMessage: le
                  } = je;
                  le(ee, Qe)
                })).catch((Qe => {
                  console.error(`Game message ${ee} failed`, Qe)
                }));
                else {
                  const le = (0, ae.e)(Qe);
                  if (null === le) return;
                  je.e(226).then((() => je(11625))).then((ee => {
                    let {
                      openRankBenefitPopup: Qe
                    } = ee;
                    Qe(le)
                  })).catch((Qe => {
                    console.error(`Game message ${ee} failed`, Qe)
                  }))
                }
      else {
        const le = function(ee) {
          if (!Array.isArray(ee)) return null;
          const Qe = ee.filter((ee => "string" === typeof(null === ee || void 0 === ee ? void 0 : ee.name) && "number" === typeof(null === ee || void 0 === ee ? void 0 : ee.amount))).slice(0, Me).map((ee => {
            let {
              name: Qe,
              amount: je
            } = ee;
            return {
              name: Qe,
              amount: je
            }
          }));
          return Qe.length > 0 ? Qe : null
        }(Qe);
        if (null === le) return;
        je.e(664).then((() => je(57312))).then((ee => {
          let {
            openSeasonPassRewardsCreditedPopup: Qe
          } = ee;
          Qe(le)
        })).catch((Qe => {
          console.error(`Game message ${ee} failed`, Qe)
        }))
      } else(0, ne.d)() && Promise.all([je.e(284), je.e(346), je.e(254)]).then((() => je(45334))).then((ee => {
        let {
          achievementClientState: je
        } = ee;
        je.applyServerMessage(Qe)
      })).catch((ee => {
        console.error("Achievements message failed", ee)
      }));
      else Ye.i.iK("showPetUi", Qe);
      else Ye.i.iK("WorldLinkedSchematic", Qe);
      else Ye.i.iK("refetchCode")
    }
  },
  40621: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => le,
      k: () => ne
    });
    const le = "Plugin|Achievements",
      Me = 8,
      ae = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Re(ee) {
      return "object" === typeof ee && null !== ee && !Array.isArray(ee)
    }

    function ne(ee) {
      return Re(ee) && ae.includes(ee.achKind) ? ee : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11634: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye,
      i: () => Re,
      l: () => le
    });
    const le = "Plugin|RankBenefits|Popup",
      Me = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      ae = 32,
      Re = 4e3,
      ne = 200;

    function Ye(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const {
        benefit: Qe,
        titleKey: je,
        textKey: le,
        params: Re,
        lapsed: Ye,
        textKeyNoPurchase: re,
        details: oe,
        noteKey: Ke,
        onlyWhereSold: ie,
        limitLine: Ae
      } = ee;
      if (we = Qe, !Me.includes(we) || "string" !== typeof je || "string" !== typeof le || "boolean" !== typeof Ye) return null;
      var we;
      const fe = {};
      if ("object" === typeof Re && null !== Re)
        for (const [Me, ae] of Object.entries(Re)) "string" !== typeof ae && "number" !== typeof ae || (fe[Me] = ae);
      const Ne = Array.isArray(oe) ? oe.filter((ee => "string" === typeof ee)).slice(0, ae) : [];
      return {
        benefit: Qe,
        titleKey: je,
        textKey: le,
        params: fe,
        lapsed: Ye,
        ..."string" === typeof re ? {
          textKeyNoPurchase: re
        } : {},
        ...Ne.length > 0 ? {
          details: Ne
        } : {},
        ..."string" === typeof Ke ? {
          noteKey: Ke
        } : {},
        ...!0 === ie ? {
          onlyWhereSold: ie
        } : {},
        ..."string" === typeof Ae && "" !== Ae ? {
          limitLine: Ae.slice(0, ne)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);