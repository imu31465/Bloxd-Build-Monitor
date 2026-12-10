export const id = 228;
export const ids = [228];
export const modules = {
  40680: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Qs,
      g: () => Ms
    });
    var us = Gs(67),
      ns = Gs(1730),
      cs = Gs(2365),
      Es = Gs(40673),
      Ks = Gs(11249),
      bs = Gs(701),
      os = Gs(1294),
      Zs = Gs.n(os),
      Us = Gs(1481);
    const Ps = [xs()];

    function xs() {
      return {
        source: null,
        direction: null,
        B5: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function qs(ss) {
      return Ps.find((ws => null !== ws.source && ws.source === ss))
    }

    function ks(ss) {
      clearTimeout(ss.timeout), ss.source = null, ss.direction = null, ss.writtenAngle = null, ss.B5 && (ss.B5.style.rotate = "")
    }
    const Qs = (0, us.memo)((function() {
      const [, ss] = (0, us.useReducer)((ss => ss + 1), 0);
      return (0, ns.i)("damagedByOtherPlayer", (ws => {
        let {
          Mc: Gs,
          direction: us
        } = ws;
        const ns = Gs || "nonDirectional",
          cs = function(ss) {
            var ws;
            const Gs = null !== (ws = qs(ss)) && void 0 !== ws ? ws : Ps.find((ss => null === ss.source));
            if (Gs) return Gs;
            const us = {
              source: null,
              direction: null,
              B5: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Ps.push(us), us
          }(ns);
        clearTimeout(cs.timeout), cs.source = ns, cs.direction = us, cs.timeout = setTimeout((() => {
          ks(cs), ss()
        }), 800), ss()
      })), (0, cs.b)("kill", (ws => {
        let {
          killer: Gs,
          victim: us
        } = ws;
        const ns = (0, Ks.c)(Gs.id, (() => Gs.local)) && qs(us.id);
        ns && (ks(ns), ss())
      })), (0, us.useEffect)((() => {
        const ss = (0, Es.h)("turnDamageIndicators", Ms);
        return () => {
          ss(), Ps.forEach(ks)
        }
      }), []), (0, Us.jsx)("div", {
        className: "DirectionalDamage",
        children: Ps.map(((ss, ws) => (0, Us.jsx)("div", {
          ref: ws => {
            ss.B5 = ws
          },
          className: Zs()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, bs.H)(ss.direction),
            DamageIndicatorIdle: null === ss.source
          })
        }, ws)))
      })
    }));

    function Ms(ss) {
      for (const ws of Ps) {
        if (null === ws.source || (0, bs.H)(ws.direction)) continue;
        const Gs = ws.direction - ss;
        Gs !== ws.writtenAngle && (ws.writtenAngle = Gs, ws.B5.style.rotate = `${Gs}rad`)
      }
    }
  },
  40682: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Os,
      f: () => Fs
    });
    var us = Gs(67),
      ns = Gs(22),
      cs = Gs(40673),
      Es = Gs(40691),
      Ks = Gs(40238),
      bs = Gs(40411),
      os = Gs(2309),
      Zs = Gs(2365),
      Us = Gs(1481);
    const Ps = 20 * Math.PI / 180,
      xs = new Map,
      qs = 25 * Math.PI / 180,
      ks = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        B5: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Qs = null,
      Ms = null,
      ls = [];
    const Cs = 2;

    function ms(ss) {
      const ws = "combat" === ss.kind || "explosion" === ss.kind,
        Gs = null !== Ms && null !== ss.writtenAngle && function(ss, ws, Gs, us) {
          const ns = ws.width / 3.8,
            cs = (us ? .7 : .35) * ns + 1,
            Es = (us ? .175 : .1) * ns + 1,
            Ks = ws.width / 2 - Es,
            bs = Math.sin(ss),
            os = Math.cos(ss),
            Zs = ws.left + ws.width / 2 + bs * Ks,
            Us = ws.top + ws.height / 2 - os * Ks,
            Ps = Math.abs(os) * cs + Math.abs(bs) * Es,
            xs = Math.abs(bs) * cs + Math.abs(os) * Es;
          return Gs.some((ss => Zs + Ps > ss.left - Cs && Zs - Ps < ss.right + Cs && Us + xs > ss.top - Cs && Us - xs < ss.bottom + Cs))
        }(ss.writtenAngle, Ms, ls, ws);
      Gs !== ss.away && ss.B5 && (ss.away = Gs, ss.B5.classList.toggle("SoundCueAway", Gs))
    }
    let gs = 0;

    function rs(ss) {
      var ws;
      clearTimeout(ss.timeout), null === (ws = ss.fade) || void 0 === ws || ws.cancel(), ss.fade = null, ss.kind = null, ss.writtenAngle = null, ss.away = !1, ss.B5 && (ss.B5.className = "SoundCue SoundCueIdle", ss.B5.style.rotate = "")
    }

    function Ds(ss, ws) {
      var Gs, us, ns;
      const cs = performance.now();
      if (Math.abs((0, Es.H)(gs, ws)) < Ps || cs - (null !== (Gs = xs.get(ss)) && void 0 !== Gs ? Gs : -1 / 0) < 250) return;
      xs.set(ss, cs), null === (us = Qs) || void 0 === us || us();
      const Ks = function(ss, ws) {
          const Gs = ks.find((Gs => Gs.kind === ss && Math.abs((0, Es.H)(Gs.direction, ws)) < qs));
          if (Gs) return Gs;
          return ks.find((ss => null === ss.kind)) || ks.reduce(((ss, ws) => ws.shownAt < ss.shownAt ? ws : ss))
        }(ss, ws),
        bs = Ks.B5;
      bs && (clearTimeout(Ks.timeout), null === (ns = Ks.fade) || void 0 === ns || ns.cancel(), Ks.kind = ss, Ks.direction = ws, Ks.shownAt = cs, bs.className = `SoundCue SoundCue-${ss}`, Ks.away = !1, ys(Ks, gs), ms(Ks), Ks.fade = bs.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Ks.timeout = setTimeout((() => {
        rs(Ks)
      }), 1200))
    }

    function ys(ss, ws) {
      const Gs = ss.direction - ws;
      Gs !== ss.writtenAngle && ss.B5 && (ss.writtenAngle = Gs, ss.B5.style.rotate = `${Gs}rad`, ms(ss))
    }

    function Fs(ss) {
      gs = ss;
      for (const ws of ks) null !== ws.kind && ys(ws, ss)
    }
    const zs = (0, us.memo)((function() {
        const ss = (0, us.useRef)(null);
        return (0, us.useEffect)((() => {
          const ws = ss.current,
            Gs = () => {
              const {
                anywhere: ss,
                boxes: Gs
              } = (0, bs.c)();
              ws.classList.toggle("SoundDirectionsHidden", ss), Ms = ws.getBoundingClientRect(), ls = Gs;
              for (const ws of ks) ms(ws)
            };
          let us = 0;
          const ns = () => {
            cancelAnimationFrame(us), us = requestAnimationFrame((() => {
              us = requestAnimationFrame(Gs)
            }))
          };
          Gs(), Qs = Gs, window.addEventListener("resize", ns);
          const cs = (0, bs.h)(Gs),
            Es = new ResizeObserver(Gs);
          return Es.observe(ws), () => {
            Es.disconnect(), cs(), window.removeEventListener("resize", ns), cancelAnimationFrame(us), Qs = null, Ms = null, ls = []
          }
        }), []), (0, us.useEffect)((() => {
          const ss = (0, cs.h)("turnSoundCues", Fs),
            ws = (0, Ks.b)(Ds);
          return () => {
            ws(), ss(), ks.forEach(rs), xs.clear()
          }
        }), []), (0, Us.jsx)("div", {
          ref: ss,
          className: "SoundDirections",
          children: ks.map(((ss, ws) => (0, Us.jsx)("div", {
            ref: ws => {
              ss.B5 = ws
            },
            className: "SoundCue SoundCueIdle"
          }, ws)))
        })
      })),
      Os = (0, us.memo)((function() {
        const {
          clientEscMenuOptions: ss
        } = (0, ns.t)(["clientEscMenuOptions"]);
        return ss.showSoundDirections ? (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)(zs, {}), (0, Us.jsx)(Is, {})]
        }) : null
      })),
      Is = (0, us.memo)((function() {
        const [ss, ws] = (0, us.useState)((() => {
          var ss;
          return null === (ss = os.gameBridge.latest("localPlayerAlive")) || void 0 === ss || ss
        }));
        return (0, Zs.b)("localPlayerAliveSet", ws), (0, bs.g)(!ss), null
      }))
  },
  40411: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      g: () => Ks,
      h: () => os
    });
    var us = Gs(67);
    const ns = new Set,
      cs = new Set;

    function Es() {
      for (const ss of cs) ss()
    }

    function Ks(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, us.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return ns.add(ss), Es(), () => {
          ns.delete(ss) && Es()
        }
      }(ws) : void 0), [ss, ws]), (0, us.useEffect)((() => {
        ss && Es()
      }), [ss, Gs])
    }

    function bs() {
      const ss = [];
      for (const {
          element: Gs
        }
        of ns) {
        var ws;
        if (null === Gs) return {
          anywhere: !0,
          boxes: []
        };
        const us = null === (ws = Gs.current) || void 0 === ws ? void 0 : ws.getBoundingClientRect();
        us && us.width > 0 && ss.push(us)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function os(ss) {
      return cs.add(ss), () => {
        cs.delete(ss)
      }
    }
  },
  40385: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => Es,
      g: () => Ks
    });
    let us = !1;
    const ns = [];

    function cs() {
      return us
    }

    function Es(ss) {
      if (us === ss) return !1;
      us = ss;
      for (const ws of ns) ws();
      return !0
    }

    function Ks(ss) {
      ns.push(ss)
    }
  },
  45150: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      startPadGameplay: () => gs
    });
    Gs(45053);
    var us = Gs(45056),
      ns = Gs(3099),
      cs = Gs(22),
      Es = Gs(43119),
      Ks = Gs(2979),
      bs = Gs(43150),
      os = Gs(25),
      Zs = Gs(2998),
      Us = Gs(42395),
      Ps = Gs(11403),
      xs = Gs(45059);
    const qs = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var ks = Gs(45078),
      Qs = Gs(11383),
      Ms = Gs(43153);
    const ls = ss => ss.padSneakToggled || !!cs.e.get("clientEscMenuOptions").crouchIsToggle && ss.crouchToggled,
      Cs = () => {
        const ss = (() => {
          const ss = (0, Ps.c)();
          let ws = qs;
          const Gs = new xs.c;
          let us = !1,
            ns = 0;
          const cs = () => {
            const Gs = performance.now(),
              cs = 0 === ns ? 0 : Gs - ns;
            if (ns = Gs, !us) return ss.discardPending(), null;
            const Es = (0, xs.k)(ws, cs),
              Ks = ss.drainLookDelta(),
              bs = (0, Us.h)();
            return {
              qL: (Es.qL + Ks.qL) * bs,
              lL: (Es.lL + Ks.lL) * bs
            }
          };
          return {
            update: (ss, ns, Es, Ks) => {
              ss.camera.Mws !== cs && (ss.camera.Mws = cs), us = !0, ws = (0, xs.m)(Gs, ns, Es, Ks, performance.now())
            },
            release: () => {
              us = !1, ws = qs, Gs.reset()
            },
            uninstall: ss => {
              ss.camera.Mws === cs && (ss.camera.Mws = null)
            }
          }
        })();
        return {
          update: (ws, Gs, us) => {
            ss.update((0, Zs.i)(), ws, Gs, us)
          },
          release: ss.release,
          uninstall: () => {
            const ws = (0, Zs.i)();
            ws && ss.uninstall(ws)
          }
        }
      };
    var ms = Gs(45071);
    Gs(41664), Gs(11259);
    Gs(11282).b;
    const gs = () => {
      const ss = (0, ms.d)((() => {
          const ss = {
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
            bodies: () => (0, Es.d)(),
            look: Cs(),
            move: (ws, Gs) => {
              const us = (0, Zs.i)(),
                ns = us.JF.fcs();
              if (ss.x = ws.x, ss.y = ws.y, ss.magnitude = ws.magnitude, ss.headingOffset = ws.headingOffset, ss.jumpHeld = ws.jumpHeld, ws.jumpPressed && (ss.jumpPressedSinceTick = !0), ss.running = ws.running, ss.sprintHeld = ws.sprintHeld, Gs) {
                const ws = (0, ks.f)({
                  ...Gs,
                  descending: us.JF.Vns(us.FY).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!us.Um.canCrouch,
                  toggled: ls(ns)
                });
                ss.crouchHeld = ws.crouchHeld, ns.padSneakToggled = ws.toggled, ns.crouchToggled = !1, (0, Qs.i)(ws.toggled)
              }
              ns.gamepad = ss
            },
            stopMoving: () => {
              var ws;
              Object.assign(ss, {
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
              const Gs = null === (ws = (0, Zs.i)()) || void 0 === ws ? void 0 : ws.JF.fcs();
              (null === Gs || void 0 === Gs ? void 0 : Gs.gamepad) === ss && (Gs.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: ss => {
              const ws = (0, Zs.i)(),
                Gs = null === ws || void 0 === ws ? void 0 : ws.JF.fcs();
              "touch" === ss ? ((0, Qs.i)(!1), null !== Gs && void 0 !== Gs && Gs.padSneakToggled && (Gs.padSneakToggled = !1, Gs.isTouchscreen && !Gs.gamepad && ws.JF.Ucs(ws.FY).setCrouching(!!ws.Um.canCrouch && Gs.touchCrouch))) : "gamepad" === ss && Gs && (0, Qs.i)(ls(Gs))
            },
            hasPlayer: () => {
              var ss;
              return !(null === (ss = (0, Zs.i)()) || void 0 === ss || !ss.FY)
            },
            isPlayerDead: () => {
              var ss;
              const ws = (0, Zs.i)();
              return !1 === (null === (ss = ws.JF.Wcs(ws.FY)) || void 0 === ss ? void 0 : ss.isAlive)
            },
            isReplayMode: () => {
              var ss, ws;
              return !(null === (ss = (0, Zs.e)()) || void 0 === ss || null === (ws = ss.client) || void 0 === ws || !ws.isReplayMode())
            },
            isFreeCameraOn: () => {
              var ss, ws, Gs;
              return !(null === (ss = (0, Zs.e)()) || void 0 === ss || null === (ws = ss.client) || void 0 === ws || null === (Gs = ws.freeCameraController) || void 0 === Gs || !Gs.isEnabled())
            },
            targetsBlock: () => !!(0, Zs.i)().Kns,
            selectedSlotEmpty: () => {
              var ss;
              const ws = (0, Zs.i)();
              return !(null !== (ss = ws.JF.qcs(ws.FY)) && void 0 !== ss && ss.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const ss = (0, Zs.i)().Um;
              return !!ss.creative && !!ss.canPickBlocks
            },
            zoomAllowed: () => !!(0, Zs.i)().Um.canUseZoomKey,
            scrollHotbar: ss => {
              os.j.bo("ScrollInventorySlot", ss)
            },
            hasFullInventory: () => (0, bs.e)((0, Zs.i)()),
            hasLobbyTab: () => (0, Ms.c)((0, Zs.i)().Um),
            contextActionInputs: () => {
              var ss, ws, Gs, us;
              const ns = (0, Zs.i)();
              return {
                holdingGun: !(null === (ss = ns.JF.Vcs(ns.FY)) || void 0 === ss || null === (ws = ss.Sy) || void 0 === ws || !ws.isGun()),
                customButtons: null !== (Gs = ns.Um.customButtons) && void 0 !== Gs ? Gs : null,
                touchscreenActionButton: null !== (us = ns.Um.touchscreenActionButton) && void 0 !== us ? us : null
              }
            },
            pressTouchButton: ss => {
              (0, Ks.sendColyMessage)(ns.Zj, ss)
            }
          }
        })()),
        ws = (0, us.d)(),
        Gs = null,
        cs = null;
      return () => {
        ss(), ws(), null === Gs || void 0 === Gs || Gs(), null === cs || void 0 === cs || cs()
      }
    }
  },
  40691: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => os,
      C: () => Ms,
      D: () => Zs,
      H: () => bs,
      L: () => Us,
      c: () => us,
      g: () => ns,
      j: () => qs,
      n: () => xs,
      r: () => Ks,
      v: () => Qs,
      w: () => Ps
    });
    const us = Math.PI / 2 - .001,
      ns = .0066 * Math.PI / 180,
      cs = 2 * Math.PI,
      Es = 1e-9;

    function Ks(ss, ws) {
      ws.heading = ss.heading, ws.pitch = ss.pitch
    }

    function bs(ss, ws) {
      const Gs = ws - ss;
      return Gs - cs * Math.floor((Gs + Math.PI) / cs)
    }

    function os(ss, ws, Gs) {
      return ss + bs(ss, ws) * Gs
    }

    function Zs(ss) {
      if (!Number.isFinite(ss)) return ss;
      const ws = ss - cs * Math.floor(ss / cs);
      return ws < cs ? ws : 0
    }

    function Us(ss, ws) {
      return ss + bs(ss, ws)
    }

    function Ps(ss) {
      return ss < .5 ? 4 * ss * ss * ss : 1 - (-2 * ss + 2) ** 3 / 2
    }

    function xs(ss) {
      return Math.max(-us, Math.min(us, ss))
    }

    function qs(ss, ws, Gs) {
      const us = Math.cos(ws);
      return Gs[0] = us * Math.sin(ss), Gs[1] = -Math.sin(ws), Gs[2] = us * Math.cos(ss), Gs
    }

    function ks(ss, ws, Gs, us) {
      const ns = Math.sqrt(ss * ss + Gs * Gs);
      return ns < Es && Math.abs(ws) < Es || (ns >= Es && (us.heading = Math.atan2(ss, Gs)), us.pitch = xs(Math.atan2(-ws, ns) + 0)), us
    }

    function Qs(ss, ws) {
      return ks(ss[0], ss[1], ss[2], ws)
    }

    function Ms(ss, ws, Gs) {
      return ks(ws[0] - ss[0], ws[1] - ss[1], ws[2] - ss[2], Gs)
    }
  },
  40378: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs
    });
    var us = Gs(405),
      ns = Gs(22),
      cs = Gs(40385),
      Es = Gs(1935),
      Ks = Gs(2287);

    function bs(ss, ws) {
      var Gs, bs, os;
      if (!ns.e.get("isKeydownEnabled") || ss.repeat) return;
      const Zs = ss.code;
      "Escape" === ss.key ? (0, Es.d)(ss) : null !== (Gs = Ks.q.OpenSettings) && void 0 !== Gs && Gs.includes(Zs) ? (0, Es.J)(ss, us.u.SETTINGS) : null !== (bs = Ks.q.OpenCharacterCustomization) && void 0 !== bs && bs.includes(Zs) ? (0, cs.c)() || (0, Es.J)(ss, us.u.CUSTOMISATION, ws()) : null !== (os = Ks.q.ShowDebugOverlay) && void 0 !== os && os.includes(Zs) && ns.e.set({
        showDebugOverlay: !ns.e.get("showDebugOverlay")
      })
    }
  },
  40814: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => xs,
      c: () => Ps,
      g: () => Zs,
      j: () => Us
    });
    const us = "Plugin|SeasonPass|RewardsCredited",
      ns = 40;
    var cs = Gs(11850),
      Es = Gs(40820),
      Ks = Gs(4096),
      bs = Gs(25);
    let os = null;

    function Zs(ss) {
      os = ss
    }

    function Us() {
      const ss = os;
      return os = null, ss
    }

    function Ps(ss) {
      return "refetchCode" === ss || "devDownloadJson" === ss || ss.startsWith("Plugin")
    }

    function xs(ss, ws) {
      if ("refetchCode" !== ss)
        if ("Plugin|WorldBuilder|WorldLinked" !== ss)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== ss)
            if (ss !== Es.h)
              if (ss !== us)
                if (ss !== cs.h) Promise.all([Gs.e(135), Gs.e(136), Gs.e(131), Gs.e(132), Gs.e(235)]).then((() => Gs(57374))).then((Gs => {
                  let {
                    runClientGameMessage: us
                  } = Gs;
                  us(ss, ws)
                })).catch((ws => {
                  console.error(`Game message ${ss} failed`, ws)
                }));
                else {
                  const us = (0, cs.d)(ws);
                  if (null === us) return;
                  Gs.e(227).then((() => Gs(11842))).then((ss => {
                    let {
                      openRankBenefitPopup: ws
                    } = ss;
                    ws(us)
                  })).catch((ws => {
                    console.error(`Game message ${ss} failed`, ws)
                  }))
                }
      else {
        const us = function(ss) {
          if (!Array.isArray(ss)) return null;
          const ws = ss.filter((ss => "string" === typeof(null === ss || void 0 === ss ? void 0 : ss.name) && "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.amount))).slice(0, ns).map((ss => {
            let {
              name: ws,
              amount: Gs
            } = ss;
            return {
              name: ws,
              amount: Gs
            }
          }));
          return ws.length > 0 ? ws : null
        }(ws);
        if (null === us) return;
        Gs.e(668).then((() => Gs(57371))).then((ss => {
          let {
            openSeasonPassRewardsCreditedPopup: ws
          } = ss;
          ws(us)
        })).catch((ws => {
          console.error(`Game message ${ss} failed`, ws)
        }))
      } else(0, Ks.d)() && Promise.all([Gs.e(287), Gs.e(350), Gs.e(259)]).then((() => Gs(45350))).then((ss => {
        let {
          achievementClientState: Gs
        } = ss;
        Gs.applyServerMessage(ws)
      })).catch((ss => {
        console.error("Achievements message failed", ss)
      }));
      else bs.j.bo("showPetUi", ws);
      else bs.j.bo("WorldLinkedSchematic", ws);
      else bs.j.bo("refetchCode")
    }
  },
  40820: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => us,
      j: () => Ks
    });
    const us = "Plugin|Achievements",
      ns = 8,
      cs = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Es(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function Ks(ss) {
      return Es(ss) && cs.includes(ss.achKind) ? ss : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11850: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      f: () => Es,
      h: () => us
    });
    const us = "Plugin|RankBenefits|Popup",
      ns = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      cs = 32,
      Es = 4e3,
      Ks = 200;

    function bs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: ws,
        titleKey: Gs,
        textKey: us,
        params: Es,
        lapsed: bs,
        textKeyNoPurchase: os,
        details: Zs,
        noteKey: Us,
        onlyWhereSold: Ps,
        limitLine: xs
      } = ss;
      if (qs = ws, !ns.includes(qs) || "string" !== typeof Gs || "string" !== typeof us || "boolean" !== typeof bs) return null;
      var qs;
      const ks = {};
      if ("object" === typeof Es && null !== Es)
        for (const [ns, cs] of Object.entries(Es)) "string" !== typeof cs && "number" !== typeof cs || (ks[ns] = cs);
      const Qs = Array.isArray(Zs) ? Zs.filter((ss => "string" === typeof ss)).slice(0, cs) : [];
      return {
        benefit: ws,
        titleKey: Gs,
        textKey: us,
        params: ks,
        lapsed: bs,
        ..."string" === typeof os ? {
          textKeyNoPurchase: os
        } : {},
        ...Qs.length > 0 ? {
          details: Qs
        } : {},
        ..."string" === typeof Us ? {
          noteKey: Us
        } : {},
        ...!0 === Ps ? {
          onlyWhereSold: Ps
        } : {},
        ..."string" === typeof xs && "" !== xs ? {
          limitLine: xs.slice(0, Ks)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);