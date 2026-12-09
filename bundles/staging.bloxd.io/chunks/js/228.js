export const id = 228;
export const ids = [228];
export const modules = {
  40826: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Kt,
      f: () => it
    });
    var Lt = ht(64),
      Rt = ht(1760),
      At = ht(2444),
      bt = ht(40822),
      Ut = ht(11334),
      Gt = ht(723),
      et = ht(1330),
      kt = ht.n(et),
      mt = ht(1504);
    const Tt = [Ot()];

    function Ot() {
      return {
        source: null,
        direction: null,
        o_: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function rt(tt) {
      return Tt.find((pt => null !== pt.source && pt.source === tt))
    }

    function ft(tt) {
      clearTimeout(tt.timeout), tt.source = null, tt.direction = null, tt.writtenAngle = null, tt.o_ && (tt.o_.style.rotate = "")
    }
    const Kt = (0, Lt.memo)((function() {
      const [, tt] = (0, Lt.useReducer)((tt => tt + 1), 0);
      return (0, Rt.e)("damagedByOtherPlayer", (pt => {
        let {
          TA: ht,
          direction: Lt
        } = pt;
        const Rt = ht || "nonDirectional",
          At = function(tt) {
            var pt;
            const ht = null !== (pt = rt(tt)) && void 0 !== pt ? pt : Tt.find((tt => null === tt.source));
            if (ht) return ht;
            const Lt = {
              source: null,
              direction: null,
              o_: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Tt.push(Lt), Lt
          }(Rt);
        clearTimeout(At.timeout), At.source = Rt, At.direction = Lt, At.timeout = setTimeout((() => {
          ft(At), tt()
        }), 800), tt()
      })), (0, At.b)("kill", (pt => {
        let {
          killer: ht,
          victim: Lt
        } = pt;
        const Rt = (0, Ut.e)(ht.id, (() => ht.local)) && rt(Lt.id);
        Rt && (ft(Rt), tt())
      })), (0, Lt.useEffect)((() => {
        const tt = (0, bt.h)("turnDamageIndicators", it);
        return () => {
          tt(), Tt.forEach(ft)
        }
      }), []), (0, mt.jsx)("div", {
        className: "DirectionalDamage",
        children: Tt.map(((tt, pt) => (0, mt.jsx)("div", {
          ref: pt => {
            tt.o_ = pt
          },
          className: kt()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Gt.I)(tt.direction),
            DamageIndicatorIdle: null === tt.source
          })
        }, pt)))
      })
    }));

    function it(tt) {
      for (const pt of Tt) {
        if (null === pt.source || (0, Gt.I)(pt.direction)) continue;
        const ht = pt.direction - tt;
        ht !== pt.writtenAngle && (pt.writtenAngle = ht, pt.o_.style.rotate = `${ht}rad`)
      }
    }
  },
  40831: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => jt,
      d: () => Mt
    });
    var Lt = ht(64),
      Rt = ht(22),
      At = ht(40822),
      bt = ht(40837),
      Ut = ht(40354),
      Gt = ht(40559),
      et = ht(2391),
      kt = ht(2444),
      mt = ht(1504);
    const Tt = 20 * Math.PI / 180,
      Ot = new Map,
      rt = 25 * Math.PI / 180,
      ft = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        o_: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Kt = null,
      it = null,
      qt = [];
    const ot = 2;

    function It(tt) {
      const pt = "combat" === tt.kind || "explosion" === tt.kind,
        ht = null !== it && null !== tt.writtenAngle && function(tt, pt, ht, Lt) {
          const Rt = pt.width / 3.8,
            At = (Lt ? .7 : .35) * Rt + 1,
            bt = (Lt ? .175 : .1) * Rt + 1,
            Ut = pt.width / 2 - bt,
            Gt = Math.sin(tt),
            et = Math.cos(tt),
            kt = pt.left + pt.width / 2 + Gt * Ut,
            mt = pt.top + pt.height / 2 - et * Ut,
            Tt = Math.abs(et) * At + Math.abs(Gt) * bt,
            Ot = Math.abs(Gt) * At + Math.abs(et) * bt;
          return ht.some((tt => kt + Tt > tt.left - ot && kt - Tt < tt.right + ot && mt + Ot > tt.top - ot && mt - Ot < tt.bottom + ot))
        }(tt.writtenAngle, it, qt, pt);
      ht !== tt.away && tt.o_ && (tt.away = ht, tt.o_.classList.toggle("SoundCueAway", ht))
    }
    let Qt = 0;

    function Yt(tt) {
      var pt;
      clearTimeout(tt.timeout), null === (pt = tt.fade) || void 0 === pt || pt.cancel(), tt.fade = null, tt.kind = null, tt.writtenAngle = null, tt.away = !1, tt.o_ && (tt.o_.className = "SoundCue SoundCueIdle", tt.o_.style.rotate = "")
    }

    function Bt(tt, pt) {
      var ht, Lt, Rt;
      const At = performance.now();
      if (Math.abs((0, bt.C)(Qt, pt)) < Tt || At - (null !== (ht = Ot.get(tt)) && void 0 !== ht ? ht : -1 / 0) < 250) return;
      Ot.set(tt, At), null === (Lt = Kt) || void 0 === Lt || Lt();
      const Ut = function(tt, pt) {
          const ht = ft.find((ht => ht.kind === tt && Math.abs((0, bt.C)(ht.direction, pt)) < rt));
          if (ht) return ht;
          return ft.find((tt => null === tt.kind)) || ft.reduce(((tt, pt) => pt.shownAt < tt.shownAt ? pt : tt))
        }(tt, pt),
        Gt = Ut.o_;
      Gt && (clearTimeout(Ut.timeout), null === (Rt = Ut.fade) || void 0 === Rt || Rt.cancel(), Ut.kind = tt, Ut.direction = pt, Ut.shownAt = At, Gt.className = `SoundCue SoundCue-${tt}`, Ut.away = !1, Dt(Ut, Qt), It(Ut), Ut.fade = Gt.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Ut.timeout = setTimeout((() => {
        Yt(Ut)
      }), 1200))
    }

    function Dt(tt, pt) {
      const ht = tt.direction - pt;
      ht !== tt.writtenAngle && tt.o_ && (tt.writtenAngle = ht, tt.o_.style.rotate = `${ht}rad`, It(tt))
    }

    function Mt(tt) {
      Qt = tt;
      for (const pt of ft) null !== pt.kind && Dt(pt, tt)
    }
    const Ct = (0, Lt.memo)((function() {
        const tt = (0, Lt.useRef)(null);
        return (0, Lt.useEffect)((() => {
          const pt = tt.current,
            ht = () => {
              const {
                anywhere: tt,
                boxes: ht
              } = (0, Gt.e)();
              pt.classList.toggle("SoundDirectionsHidden", tt), it = pt.getBoundingClientRect(), qt = ht;
              for (const pt of ft) It(pt)
            };
          let Lt = 0;
          const Rt = () => {
            cancelAnimationFrame(Lt), Lt = requestAnimationFrame((() => {
              Lt = requestAnimationFrame(ht)
            }))
          };
          ht(), Kt = ht, window.addEventListener("resize", Rt);
          const At = (0, Gt.h)(ht),
            bt = new ResizeObserver(ht);
          return bt.observe(pt), () => {
            bt.disconnect(), At(), window.removeEventListener("resize", Rt), cancelAnimationFrame(Lt), Kt = null, it = null, qt = []
          }
        }), []), (0, Lt.useEffect)((() => {
          const tt = (0, At.h)("turnSoundCues", Mt),
            pt = (0, Ut.b)(Bt);
          return () => {
            pt(), tt(), ft.forEach(Yt), Ot.clear()
          }
        }), []), (0, mt.jsx)("div", {
          ref: tt,
          className: "SoundDirections",
          children: ft.map(((tt, pt) => (0, mt.jsx)("div", {
            ref: pt => {
              tt.o_ = pt
            },
            className: "SoundCue SoundCueIdle"
          }, pt)))
        })
      })),
      jt = (0, Lt.memo)((function() {
        const {
          clientEscMenuOptions: tt
        } = (0, Rt.l)(["clientEscMenuOptions"]);
        return tt.showSoundDirections ? (0, mt.jsxs)(mt.Fragment, {
          children: [(0, mt.jsx)(Ct, {}), (0, mt.jsx)(lt, {})]
        }) : null
      })),
      lt = (0, Lt.memo)((function() {
        const [tt, pt] = (0, Lt.useState)((() => {
          var tt;
          return null === (tt = et.gameBridge.latest("localPlayerAlive")) || void 0 === tt || tt
        }));
        return (0, kt.b)("localPlayerAliveSet", pt), (0, Gt.f)(!tt), null
      }))
  },
  40559: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt,
      f: () => Ut,
      h: () => et
    });
    var Lt = ht(64);
    const Rt = new Set,
      At = new Set;

    function bt() {
      for (const tt of At) tt()
    }

    function Ut(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Lt.useEffect)((() => tt ? function() {
        const tt = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Rt.add(tt), bt(), () => {
          Rt.delete(tt) && bt()
        }
      }(pt) : void 0), [tt, pt]), (0, Lt.useEffect)((() => {
        tt && bt()
      }), [tt, ht])
    }

    function Gt() {
      const tt = [];
      for (const {
          element: ht
        }
        of Rt) {
        var pt;
        if (null === ht) return {
          anywhere: !0,
          boxes: []
        };
        const Lt = null === (pt = ht.current) || void 0 === pt ? void 0 : pt.getBoundingClientRect();
        Lt && Lt.width > 0 && tt.push(Lt)
      }
      return {
        anywhere: !1,
        boxes: tt
      }
    }

    function et(tt) {
      return At.add(tt), () => {
        At.delete(tt)
      }
    }
  },
  40530: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      e: () => bt,
      h: () => Ut
    });
    let Lt = !1;
    const Rt = [];

    function At() {
      return Lt
    }

    function bt(tt) {
      if (Lt === tt) return !1;
      Lt = tt;
      for (const pt of Rt) pt();
      return !0
    }

    function Ut(tt) {
      Rt.push(tt)
    }
  },
  45484: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      startPadGameplay: () => Qt
    });
    ht(45391);
    var Lt = ht(45398),
      Rt = ht(3132),
      At = ht(22),
      bt = ht(43394),
      Ut = ht(3006),
      Gt = ht(43433),
      et = ht(26),
      kt = ht(3028),
      mt = ht(42634),
      Tt = ht(11483),
      Ot = ht(45406);
    const rt = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var ft = ht(45423),
      Kt = ht(11461),
      it = ht(43441);
    const qt = tt => tt.padSneakToggled || !!At.b.get("clientEscMenuOptions").crouchIsToggle && tt.crouchToggled,
      ot = () => {
        const tt = (() => {
          const tt = (0, Tt.b)();
          let pt = rt;
          const ht = new Ot.b;
          let Lt = !1,
            Rt = 0;
          const At = () => {
            const ht = performance.now(),
              At = 0 === Rt ? 0 : ht - Rt;
            if (Rt = ht, !Lt) return tt.discardPending(), null;
            const bt = (0, Ot.k)(pt, At),
              Ut = tt.drainLookDelta(),
              Gt = (0, mt.l)();
            return {
              rV: (bt.rV + Ut.rV) * Gt,
              KV: (bt.KV + Ut.KV) * Gt
            }
          };
          return {
            update: (tt, Rt, bt, Ut) => {
              tt.camera.fpt !== At && (tt.camera.fpt = At), Lt = !0, pt = (0, Ot.o)(ht, Rt, bt, Ut, performance.now())
            },
            release: () => {
              Lt = !1, pt = rt, ht.reset()
            },
            uninstall: tt => {
              tt.camera.fpt === At && (tt.camera.fpt = null)
            }
          }
        })();
        return {
          update: (pt, ht, Lt) => {
            tt.update((0, kt.d)(), pt, ht, Lt)
          },
          release: tt.release,
          uninstall: () => {
            const pt = (0, kt.d)();
            pt && tt.uninstall(pt)
          }
        }
      };
    var It = ht(45420);
    ht(41883), ht(11345);
    ht(11360).e;
    const Qt = () => {
      const tt = (0, It.e)((() => {
          const tt = {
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
            bodies: () => (0, bt.b)(),
            look: ot(),
            move: (pt, ht) => {
              const Lt = (0, kt.d)(),
                Rt = Lt.fC.DAt();
              if (tt.x = pt.x, tt.y = pt.y, tt.magnitude = pt.magnitude, tt.headingOffset = pt.headingOffset, tt.jumpHeld = pt.jumpHeld, pt.jumpPressed && (tt.jumpPressedSinceTick = !0), tt.running = pt.running, tt.sprintHeld = pt.sprintHeld, ht) {
                const pt = (0, ft.h)({
                  ...ht,
                  descending: Lt.fC.lRt(Lt.LJ).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!Lt.uB.canCrouch,
                  toggled: qt(Rt)
                });
                tt.crouchHeld = pt.crouchHeld, Rt.padSneakToggled = pt.toggled, Rt.crouchToggled = !1, (0, Kt.d)(pt.toggled)
              }
              Rt.gamepad = tt
            },
            stopMoving: () => {
              var pt;
              Object.assign(tt, {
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
              const ht = null === (pt = (0, kt.d)()) || void 0 === pt ? void 0 : pt.fC.DAt();
              (null === ht || void 0 === ht ? void 0 : ht.gamepad) === tt && (ht.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: tt => {
              const pt = (0, kt.d)(),
                ht = null === pt || void 0 === pt ? void 0 : pt.fC.DAt();
              "touch" === tt ? ((0, Kt.d)(!1), null !== ht && void 0 !== ht && ht.padSneakToggled && (ht.padSneakToggled = !1, ht.isTouchscreen && !ht.gamepad && pt.fC.zRt(pt.LJ).setCrouching(!!pt.uB.canCrouch && ht.touchCrouch))) : "gamepad" === tt && ht && (0, Kt.d)(qt(ht))
            },
            hasPlayer: () => {
              var tt;
              return !(null === (tt = (0, kt.d)()) || void 0 === tt || !tt.LJ)
            },
            isPlayerDead: () => {
              var tt;
              const pt = (0, kt.d)();
              return !1 === (null === (tt = pt.fC.KAt(pt.LJ)) || void 0 === tt ? void 0 : tt.isAlive)
            },
            isReplayMode: () => {
              var tt, pt;
              return !(null === (tt = (0, kt.b)()) || void 0 === tt || null === (pt = tt.client) || void 0 === pt || !pt.isReplayMode())
            },
            isFreeCameraOn: () => {
              var tt, pt, ht;
              return !(null === (tt = (0, kt.b)()) || void 0 === tt || null === (pt = tt.client) || void 0 === pt || null === (ht = pt.freeCameraController) || void 0 === ht || !ht.isEnabled())
            },
            targetsBlock: () => !!(0, kt.d)().JLt,
            selectedSlotEmpty: () => {
              var tt;
              const pt = (0, kt.d)();
              return !(null !== (tt = pt.fC.ERt(pt.LJ)) && void 0 !== tt && tt.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const tt = (0, kt.d)().uB;
              return !!tt.creative && !!tt.canPickBlocks
            },
            zoomAllowed: () => !!(0, kt.d)().uB.canUseZoomKey,
            scrollHotbar: tt => {
              et.m.bm("ScrollInventorySlot", tt)
            },
            hasFullInventory: () => (0, Gt.d)((0, kt.d)()),
            hasLobbyTab: () => (0, it.c)((0, kt.d)().uB),
            contextActionInputs: () => {
              var tt, pt, ht, Lt;
              const Rt = (0, kt.d)();
              return {
                holdingGun: !(null === (tt = Rt.fC.qAt(Rt.LJ)) || void 0 === tt || null === (pt = tt.bC) || void 0 === pt || !pt.isGun()),
                customButtons: null !== (ht = Rt.uB.customButtons) && void 0 !== ht ? ht : null,
                touchscreenActionButton: null !== (Lt = Rt.uB.touchscreenActionButton) && void 0 !== Lt ? Lt : null
              }
            },
            pressTouchButton: tt => {
              (0, Ut.sendColyMessage)(Rt.wj, tt)
            }
          }
        })()),
        pt = (0, Lt.c)(),
        ht = null,
        At = null;
      return () => {
        tt(), pt(), null === ht || void 0 === ht || ht(), null === At || void 0 === At || At()
      }
    }
  },
  40837: (tt, pt, ht) => {
    ht.d(pt, {
      C: () => Gt,
      D: () => mt,
      c: () => Lt,
      d: () => Rt,
      h: () => rt,
      j: () => Ot,
      m: () => Ut,
      p: () => Kt,
      s: () => Tt,
      t: () => et,
      v: () => it,
      y: () => kt
    });
    const Lt = Math.PI / 2 - .001,
      Rt = .0066 * Math.PI / 180,
      At = 2 * Math.PI,
      bt = 1e-9;

    function Ut(tt, pt) {
      pt.heading = tt.heading, pt.pitch = tt.pitch
    }

    function Gt(tt, pt) {
      const ht = pt - tt;
      return ht - At * Math.floor((ht + Math.PI) / At)
    }

    function et(tt, pt, ht) {
      return tt + Gt(tt, pt) * ht
    }

    function kt(tt) {
      if (!Number.isFinite(tt)) return tt;
      const pt = tt - At * Math.floor(tt / At);
      return pt < At ? pt : 0
    }

    function mt(tt, pt) {
      return tt + Gt(tt, pt)
    }

    function Tt(tt) {
      return tt < .5 ? 4 * tt * tt * tt : 1 - (-2 * tt + 2) ** 3 / 2
    }

    function Ot(tt) {
      return Math.max(-Lt, Math.min(Lt, tt))
    }

    function rt(tt, pt, ht) {
      const Lt = Math.cos(pt);
      return ht[0] = Lt * Math.sin(tt), ht[1] = -Math.sin(pt), ht[2] = Lt * Math.cos(tt), ht
    }

    function ft(tt, pt, ht, Lt) {
      const Rt = Math.sqrt(tt * tt + ht * ht);
      return Rt < bt && Math.abs(pt) < bt || (Rt >= bt && (Lt.heading = Math.atan2(tt, ht)), Lt.pitch = Ot(Math.atan2(-pt, Rt) + 0)), Lt
    }

    function Kt(tt, pt) {
      return ft(tt[0], tt[1], tt[2], pt)
    }

    function it(tt, pt, ht) {
      return ft(pt[0] - tt[0], pt[1] - tt[1], pt[2] - tt[2], ht)
    }
  },
  40526: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt
    });
    var Lt = ht(424),
      Rt = ht(22),
      At = ht(40530),
      bt = ht(1982),
      Ut = ht(2363);

    function Gt(tt, pt) {
      var ht, Gt, et;
      if (!Rt.b.get("isKeydownEnabled") || tt.repeat) return;
      const kt = tt.code;
      "Escape" === tt.key ? (0, bt.g)(tt) : null !== (ht = Ut.v.OpenSettings) && void 0 !== ht && ht.includes(kt) ? (0, bt.I)(tt, Lt.q.SETTINGS) : null !== (Gt = Ut.v.OpenCharacterCustomization) && void 0 !== Gt && Gt.includes(kt) ? (0, At.b)() || (0, bt.I)(tt, Lt.q.CUSTOMISATION, pt()) : null !== (et = Ut.v.ShowDebugOverlay) && void 0 !== et && et.includes(kt) && Rt.b.set({
        showDebugOverlay: !Rt.b.get("showDebugOverlay")
      })
    }
  },
  40953: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ot,
      h: () => Tt,
      i: () => kt,
      m: () => mt
    });
    const Lt = "Plugin|SeasonPass|RewardsCredited",
      Rt = 40;
    var At = ht(11920),
      bt = ht(40956),
      Ut = ht(4142),
      Gt = ht(26);
    let et = null;

    function kt(tt) {
      et = tt
    }

    function mt() {
      const tt = et;
      return et = null, tt
    }

    function Tt(tt) {
      return "refetchCode" === tt || "devDownloadJson" === tt || tt.startsWith("Plugin")
    }

    function Ot(tt, pt) {
      if ("refetchCode" !== tt)
        if ("Plugin|WorldBuilder|WorldLinked" !== tt)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== tt)
            if (tt !== bt.e)
              if (tt !== Lt)
                if (tt !== At.l) Promise.all([ht.e(135), ht.e(136), ht.e(131), ht.e(132), ht.e(235)]).then((() => ht(57674))).then((ht => {
                  let {
                    runClientGameMessage: Lt
                  } = ht;
                  Lt(tt, pt)
                })).catch((pt => {
                  console.error(`Game message ${tt} failed`, pt)
                }));
                else {
                  const Lt = (0, At.d)(pt);
                  if (null === Lt) return;
                  ht.e(227).then((() => ht(11914))).then((tt => {
                    let {
                      openRankBenefitPopup: pt
                    } = tt;
                    pt(Lt)
                  })).catch((pt => {
                    console.error(`Game message ${tt} failed`, pt)
                  }))
                }
      else {
        const Lt = function(tt) {
          if (!Array.isArray(tt)) return null;
          const pt = tt.filter((tt => "string" === typeof(null === tt || void 0 === tt ? void 0 : tt.name) && "number" === typeof(null === tt || void 0 === tt ? void 0 : tt.amount))).slice(0, Rt).map((tt => {
            let {
              name: pt,
              amount: ht
            } = tt;
            return {
              name: pt,
              amount: ht
            }
          }));
          return pt.length > 0 ? pt : null
        }(pt);
        if (null === Lt) return;
        ht.e(668).then((() => ht(57667))).then((tt => {
          let {
            openSeasonPassRewardsCreditedPopup: pt
          } = tt;
          pt(Lt)
        })).catch((pt => {
          console.error(`Game message ${tt} failed`, pt)
        }))
      } else(0, Ut.e)() && Promise.all([ht.e(287), ht.e(350), ht.e(259)]).then((() => ht(45720))).then((tt => {
        let {
          achievementClientState: ht
        } = tt;
        ht.applyServerMessage(pt)
      })).catch((tt => {
        console.error("Achievements message failed", tt)
      }));
      else Gt.m.bm("showPetUi", pt);
      else Gt.m.bm("WorldLinkedSchematic", pt);
      else Gt.m.bm("refetchCode")
    }
  },
  40956: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      e: () => Lt,
      f: () => Ut
    });
    const Lt = "Plugin|Achievements",
      Rt = 8,
      At = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function bt(tt) {
      return "object" === typeof tt && null !== tt && !Array.isArray(tt)
    }

    function Ut(tt) {
      return bt(tt) && At.includes(tt.achKind) ? tt : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11920: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      h: () => bt,
      l: () => Lt
    });
    const Lt = "Plugin|RankBenefits|Popup",
      Rt = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      At = 32,
      bt = 4e3,
      Ut = 200;

    function Gt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const {
        benefit: pt,
        titleKey: ht,
        textKey: Lt,
        params: bt,
        lapsed: Gt,
        textKeyNoPurchase: et,
        details: kt,
        noteKey: mt,
        onlyWhereSold: Tt,
        limitLine: Ot
      } = tt;
      if (rt = pt, !Rt.includes(rt) || "string" !== typeof ht || "string" !== typeof Lt || "boolean" !== typeof Gt) return null;
      var rt;
      const ft = {};
      if ("object" === typeof bt && null !== bt)
        for (const [Rt, At] of Object.entries(bt)) "string" !== typeof At && "number" !== typeof At || (ft[Rt] = At);
      const Kt = Array.isArray(kt) ? kt.filter((tt => "string" === typeof tt)).slice(0, At) : [];
      return {
        benefit: pt,
        titleKey: ht,
        textKey: Lt,
        params: ft,
        lapsed: Gt,
        ..."string" === typeof et ? {
          textKeyNoPurchase: et
        } : {},
        ...Kt.length > 0 ? {
          details: Kt
        } : {},
        ..."string" === typeof mt ? {
          noteKey: mt
        } : {},
        ...!0 === Tt ? {
          onlyWhereSold: Tt
        } : {},
        ..."string" === typeof Ot && "" !== Ot ? {
          limitLine: Ot.slice(0, Ut)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);