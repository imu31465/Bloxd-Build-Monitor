export const id = 34;
export const ids = [34];
export const modules = {
  40631: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      h: () => ls,
      k: () => xs,
      m: () => ms,
      o: () => Ps,
      p: () => Cs,
      r: () => Ms
    });
    var us = Gs(37308),
      ns = Gs(3925),
      cs = Gs(3932),
      Es = Gs(11239),
      Ks = Gs(1730),
      bs = Gs(40146),
      os = Gs(67),
      Zs = Gs(81),
      Us = Gs(1481);

    function Ps() {
      var ss;
      return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function xs(ss) {
      var ws;
      let {
        show: Gs
      } = ss;
      (0, Ks.k)(ns.h, (0, ns.F)());
      const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
      return (0, os.useEffect)((() => {
        var ss;
        Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
      }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
        showing: Gs,
        globallyUniqueKey: "clientGameMenu",
        children: null === bs || void 0 === bs ? void 0 : bs.content
      })
    }
    const qs = new Map;

    function ks(ss) {
      let ws = qs.get(ss);
      return ws || (ws = new bs.e, qs.set(ss, ws)), ws
    }

    function Qs(ss) {
      let {
        placement: ws = "bottom"
      } = ss;
      const Gs = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => ks(ws).claim(Gs.current)), [ws]), (0, Us.jsx)("div", {
        ref: Gs,
        id: `clientGameHud-${ws}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, bs.i)(ks(ss))
    }

    function ls(ss) {
      let {
        children: ws,
        placement: Gs = "bottom"
      } = ss;
      const us = Ms(Gs);
      return us ? (0, Zs.createPortal)(ws, us) : null
    }
    const Cs = new bs.e;

    function ms() {
      const ss = (0, bs.i)(Cs);
      return (0, Us.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Us.jsx)(Qs, {
          placement: "topCentre"
        })
      })
    }
  },
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  37527: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      g: () => os,
      i: () => Zs,
      l: () => Us,
      p: () => Ps,
      q: () => Cs
    });
    var us = Gs(67),
      ns = Gs(4504),
      cs = Gs(4020),
      Es = Gs(25),
      Ks = Gs(5979);
    const bs = 8,
      os = "InGameHeaderContainer",
      Zs = "TopRightElements",
      Us = "TopRightAlerts";

    function Ps(ss) {
      const [ws] = (0, ns.e)(), [Gs, cs] = (0, us.useState)(!1);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const ws = document.querySelector(`.${os}`),
          Gs = document.querySelector(`.${Zs}`),
          us = () => {
            const us = ss.getBoundingClientRect(),
              ns = ws ? ws.getBoundingClientRect().right : 0,
              Es = Gs ? Gs.getBoundingClientRect().left : window.innerWidth,
              Ks = us.left < ns + bs,
              os = us.right > Es - bs;
            cs(Ks || os)
          };
        us();
        const ns = new ResizeObserver(us);
        return ns.observe(ss), ws && ns.observe(ws), Gs && ns.observe(Gs), () => {
          ns.disconnect()
        }
      }), [ss, ws]), Gs
    }
    const xs = `.InGameUi .${os}`,
      qs = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ks = `.InGameUi .${Zs}`,
      Qs = `${ks} .${Ks.b}`,
      Ms = 1e3,
      ls = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function Cs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ks, os] = (0, us.useState)(ls), Zs = (0, us.useRef)(null);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const us = new ResizeObserver((() => {
          ms()
        }));
        us.observe(ss), ws && ws !== ss && us.observe(ws);
        let Ks = [],
          Ps = null;

        function ls(ss, ws, Gs) {
          os((us => us.top === ss && us.bottom === ws && us.belowToasts === Gs ? us : {
            top: ss,
            bottom: ws,
            belowToasts: Gs
          }))
        }

        function Cs(ss) {
          var Gs, us;
          const ns = null !== (Gs = null === ws || void 0 === ws || null === (us = ws.offsetParent) || void 0 === us ? void 0 : us.getBoundingClientRect().top) && void 0 !== Gs ? Gs : 0;
          return Math.ceil(ss + bs / 2) - Math.round(ns)
        }

        function ms() {
          var ws;
          const cs = ss.getBoundingClientRect(),
            Es = Math.ceil(cs.bottom),
            os = function() {
              var ss, ws;
              const Gs = qs.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              Ps = ns ? document.querySelector(Qs) : null;
              const cs = null === (ss = Ps) || void 0 === ss ? void 0 : ss.closest(ks),
                Es = null === (ws = Ps) || void 0 === ws ? void 0 : ws.closest(`.${Us}`),
                bs = Ps && cs && Es ? [...Gs, Ps, cs, Es] : Gs;
              for (const ns of bs) Ks.includes(ns) || us.observe(ns);
              for (const ns of Ks) bs.includes(ns) || us.unobserve(ns);
              return Ks = bs, Gs
            }(),
            Zs = function(ss) {
              if (!Ps) return null;
              const ws = Ps.getBoundingClientRect();
              return ws.height <= 0 ? null : Array.from(Ps.querySelectorAll(".NotificationToast")).some((ws => {
                const Gs = ws.getBoundingClientRect();
                return Gs.width > 0 && ss.left < Gs.right + bs && ss.right > Gs.left - bs
              })) ? Cs(ws.bottom) : null
            }(cs),
            Ms = os.filter((ss => {
              const ws = ss.getBoundingClientRect();
              return ws.width > 0 && ws.height > 0 && cs.left < ws.right + bs && cs.right > ws.left - bs
            }));
          if (0 === Ms.length && !Gs) return void ls(null, Es, Zs);
          const ms = os.find((ss => ss.matches(xs)));
          ls(Cs(Math.max(null !== (ws = null === ms || void 0 === ms ? void 0 : ms.getBoundingClientRect().bottom) && void 0 !== ws ? ws : 0, ...Ms.map((ss => ss.getBoundingClientRect().bottom)))), Es, Zs)
        }
        Zs.current = ms;
        const gs = setInterval(ms, Ms);
        ms(), window.addEventListener("resize", ms);
        const rs = (0, Es.n)(cs.f, ms);
        return () => {
          Zs.current = null, us.disconnect(), clearInterval(gs), window.removeEventListener("resize", ms), rs()
        }
      }), [ss, ws, Gs, ns]), (0, us.useLayoutEffect)((() => {
        var ss;
        null === (ss = Zs.current) || void 0 === ss || ss.call(Zs)
      }), [Ks.top, Ks.belowToasts]), Ks
    }
  },
  40655: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      g: () => ns,
      k: () => cs
    });
    var us = Gs(67);

    function ns(ss) {
      return Ks(ss, bs)
    }

    function cs(ss) {
      return Ks(ss, os)
    }

    function Es(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Ks(ss, ws) {
      const [, Gs] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        if (0 === ss) return;
        const us = window.setInterval((() => {
          const us = ws(ss);
          Gs((ws => (null === ws || void 0 === ws ? void 0 : ws.endsAt) === ss && ws.value === us ? ws : {
            endsAt: ss,
            value: us
          }))
        }), 250);
        return () => {
          window.clearInterval(us)
        }
      }), [ss, ws]), ws(ss)
    }

    function bs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function os(ss) {
      return Math.max(0, Math.ceil(bs(ss)))
    }
  },
  11239: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    let us = null;
    const ns = function(ss) {
        const ws = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return us = ws, () => {
          us === ws && (us = null)
        }
      },
      cs = () => {
        var ss;
        return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
      }
  },
  42540: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      var us;
      const {
        width: ns,
        height: cs
      } = Gs, Es = null !== (us = ss.text) && void 0 !== us ? us : ss, Ks = (Es.x / 100 - .5) * ns, bs = (Es.y / 100 - .5) * cs, os = ns / 2 - ws.x;
      if (null !== ss.text && Math.abs(Ks) <= os && bs >= ws.top - cs / 2 && bs <= cs / 2 - ws.bottom) return {
        x: Es.x,
        y: Es.y
      };
      const Zs = Math.min(0 === Ks ? 1 / 0 : os / Math.abs(Ks), bs > 0 ? (cs / 2 - ws.bottom) / bs : bs < 0 ? (ws.top - cs / 2) / bs : 1 / 0);
      return !Number.isFinite(Zs) || Zs < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Ks * Zs / ns * 100,
        y: 50 + bs * Zs / cs * 100
      }
    }
    Gs.d(ws, {
      d: () => us
    })
  },
  43345: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    const us = 1e3;

    function ns(ss, ws) {
      const Gs = performance.now() + ss;
      return 0 !== ws && Math.abs(Gs - ws) < us ? ws : Gs
    }
  },
  42532: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      i: () => cs
    });
    const us = 1 / .6,
      ns = {
        kind: "smokePuff"
      };
    class cs {
      constructor(ss, ws, Gs) {
        this.style = ss, this.capacity = ws, this.half = Gs, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ss, ws, Gs) {
        var us;
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Gs === this.lastFrame) return !1;
        if (this.lastFrame = Gs, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const cs = null !== (us = this.particles) && void 0 !== us ? us : this.make(ss, ws, Gs);
        return cs && (cs.moveTo(ws, this.half), cs.emit(ns)), !0
      }
      make(ss, ws, Gs) {
        if (Gs - this.failedFrame < this.retryFrames && Gs >= this.failedFrame) return null;
        const cs = ss.createParticles(function(ss, ws) {
          var Gs;
          const [
            [cs, Es, Ks],
            [bs, os, Zs]
          ] = ss.colours, [Us, Ps] = "number" === typeof ss.alpha ? [ss.alpha, ss.alpha] : ss.alpha;
          return {
            texture: null !== (Gs = ss.texture) && void 0 !== Gs ? Gs : ss.soft ? ns : "square_particle",
            capacity: ws,
            minLifeTime: ss.life[0] / us,
            maxLifeTime: ss.life[1] / us,
            minEmitPower: ss.power[0] * us,
            maxEmitPower: ss.power[1] * us,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * us * us, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [cs, Es, Ks, Us],
              maxColor: [bs, os, Zs, Ps]
            }, {
              timeFraction: 1,
              minColor: [cs, Es, Ks, 0],
              maxColor: [bs, os, Zs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: ws,
          half: this.half
        });
        return cs.isLive() ? (this.retryFrames = 0, this.particles = cs, cs) : (cs.dispose(), this.failedFrame = Gs, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43660: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(100);
    class ns {
      constructor(ss, ws) {
        this.api = ss, this.style = ws, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, us.isMobile)() ? ws.touch : ws.desktop;
        const {
          half: Gs,
          low: ns,
          high: cs
        } = ws.box;
        this.boxHalfExtents = [Gs, (cs - ns) / 2, Gs]
      }
      onAfterRender(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gs = performance.now(),
          us = 0 === this.lastMs ? 0 : Math.min(Gs - this.lastMs, 250) / 1e3;
        this.lastMs = Gs;
        const {
          half: ns,
          low: cs,
          high: Es
        } = this.style.box, Ks = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > ns;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], Ks && this.dispose(), (Ks || Gs >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Gs + 250, this.roofed = this.hasRoof(ss)), !this.api.particlesEnabled()) return void this.dispose();
        const bs = this.tier.perS * ws;
        if (this.roofed || bs <= 0) return void(this.budget = 0);
        const os = this.at;
        let Zs;
        os[0] = ss[0], os[1] = ss[1] + (cs + Es) / 2, os[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + bs * us, bs / 4), Zs = Math.floor(this.budget), this.budget -= Zs) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: os,
          half: this.boxHalfExtents
        }), Zs = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Zs > 0 && (this.system.moveTo(os, this.boxHalfExtents), this.system.emit(Zs))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [ws, Gs, us] = ss;
        const ns = Math.floor(ws),
          cs = Math.floor(us);
        let Es = 0;
        for (let Ks = Math.floor(Gs) + 1; Ks <= Math.floor(Gs) + this.style.box.high; Ks++)
          if (Es = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ns, Ks, cs)) ? Es + 1 : 0, Es >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43354: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(2365),
      ns = Gs(43329),
      cs = Gs(1481);

    function Es(ss) {
      let {
        status: ws,
        cards: Gs
      } = ss;
      const Es = (0, us.f)("localPlayerAlive");
      return (0, ns.n)() ? null : (0, cs.jsxs)(cs.Fragment, {
        children: [ws, Es && Gs]
      })
    }
  },
  43357: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ks,
      g: () => Ms,
      j: () => xs,
      n: () => Qs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1656),
      Ks = Gs(37527),
      bs = Gs(40655),
      os = Gs(22),
      Zs = Gs(1389),
      Us = Gs(1481);
    const Ps = 10;

    function xs(ss) {
      let {
        waiting: ws,
        waitingFor: Gs,
        startsAt: ns,
        lead: cs,
        children: Es
      } = ss;
      const [bs, os] = (0, us.useState)(null), [Zs, Ps] = (0, us.useState)(null), {
        top: xs
      } = (0, Ks.q)(bs, Zs);
      return (0, Us.jsx)("div", {
        ref: Ps,
        className: "LobbyStatusContainer",
        style: null === xs ? void 0 : {
          top: xs
        },
        children: (0, Us.jsxs)("div", {
          ref: os,
          className: "LobbyStatus",
          children: [(0, Us.jsx)(qs, {
            waiting: ws,
            waitingFor: Gs,
            startsAt: ns,
            lead: cs
          }), void 0 !== Es && (0, Us.jsx)("div", {
            className: "LobbyStatusRow",
            children: Es
          })]
        })
      })
    }

    function qs(ss) {
      let {
        waiting: ws,
        waitingFor: Gs,
        startsAt: us,
        lead: ns
      } = ss;
      const {
        t: Es
      } = (0, Zs.B)(), Ks = (0, bs.k)(ws ? 0 : us);
      return (0, Us.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== ns && (0, Us.jsx)("span", {
          className: "LobbyCountdownLead",
          children: ns
        }), ws && (0, Us.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Gs ? Es("clientGameLobby:waiting") : Es(1 === Gs ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Gs
          })
        }), !ws && (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Es("clientGameLobby:startingIn")
          }), (0, Us.jsx)("span", {
            className: cs()("LobbyCountdownTime", {
              Soon: Ks < Ps
            }),
            children: (0, bs.d)(Ks)
          })]
        })]
      })
    }

    function ks(ss) {
      let {
        count: ws,
        cap: Gs,
        mine: us,
        style: ns,
        label: Es,
        className: Ks,
        title: bs
      } = ss;
      const {
        t: os
      } = (0, Zs.B)();
      return (0, Us.jsxs)("span", {
        className: cs()("LobbyPad", Ks, {
          Mine: us,
          Full: ws >= Gs
        }),
        style: ns,
        title: bs,
        children: [Es, (0, Us.jsx)("span", {
          className: "LobbyPadCount",
          children: os("clientGameLobby:teamCount", {
            count: ws,
            cap: Gs
          })
        })]
      })
    }

    function Qs(ss) {
      let {
        onPad: ws
      } = ss;
      const {
        t: Gs
      } = (0, Zs.B)(), {
        isTouchScreen: us
      } = (0, os.t)(["isTouchScreen"]);
      return (0, Us.jsx)("span", {
        className: "LobbyTeamHint",
        children: Gs(us ? "clientGameLobby:teamHintTouch" : ws ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Ms(ss) {
      let {
        count: ws,
        max: Gs
      } = ss;
      const {
        t: us
      } = (0, Zs.B)();
      return (0, Us.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Us.jsx)(Es.e, {
          name: "user-group"
        }), us("clientGameLobby:players", {
          count: ws,
          max: Gs
        })]
      })
    }
  },
  43329: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      g: () => ks,
      i: () => qs,
      j: () => Ps,
      n: () => xs,
      p: () => Zs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(2365),
      Ks = Gs(3841),
      bs = Gs(1449),
      os = Gs(1481);

    function Zs() {
      const ss = (0, Es.f)("hiddenPlayerNames");
      return (0, us.useCallback)((ws => "" === ws ? "" : (0, bs.g)(ws, ss)), [ss])
    }

    function Us(ss) {
      var ws;
      let {
        playerId: Gs
      } = ss;
      const us = null === (ws = (0, Es.f)("players").byId[Gs]) || void 0 === ws ? void 0 : ws.cosmetics;
      return (0, os.jsx)(Ks.e, {
        cosmetics: null !== us && void 0 !== us ? us : {}
      })
    }

    function Ps() {
      return (0, Es.e)("players", (ss => ss.localId))
    }

    function xs() {
      return (0, Es.e)("connectedGame", (ss => ss.replay))
    }

    function qs(ss) {
      let {
        icon: ws,
        value: Gs,
        label: us,
        gold: ns = !1
      } = ss;
      return (0, os.jsxs)("div", {
        className: "MatchStat",
        children: [(0, os.jsxs)("b", {
          className: cs()("FullyFancyText", {
            Gold: ns
          }),
          children: [ws, Gs]
        }), (0, os.jsx)("span", {
          className: "SmallTextBold",
          children: us
        })]
      })
    }

    function ks(ss) {
      let {
        children: ws
      } = ss;
      return (0, os.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: ws
      })
    }
  },
  43669: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      g: () => bs
    });
    var us = Gs(3603),
      ns = Gs(42532);

    function cs(ss, ws, Gs, us) {
      let [ns, cs, Es] = ss;
      return [{
        timeFraction: 0,
        minColor: [ns, cs, Es, 0]
      }, {
        timeFraction: Gs,
        minColor: [ns, cs, Es, ws]
      }, {
        timeFraction: us,
        minColor: [ns, cs, Es, ws]
      }, {
        timeFraction: 1,
        minColor: [ns, cs, Es, 0]
      }]
    }
    const Es = [8, 12],
      Ks = .3,
      bs = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: Es[0] / ns.e,
          maxLifeTime: Es[1] / ns.e,
          minEmitPower: 1.1 * ns.e * .8,
          maxEmitPower: 1.1 * ns.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Ks, -1, Ks],
          colorGradients: cs([245, 250, 255], .9, .12, .85),
          blendMode: us.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      os = [.9, 1.2],
      Zs = [.04, .1],
      Us = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: os[0] / ns.e,
          maxLifeTime: os[1] / ns.e,
          minEmitPower: 14 * ns.e * .9,
          maxEmitPower: 14 * ns.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Zs[0], -1, Zs[0]],
          dir2: [Zs[1], -1, Zs[1]],
          colorGradients: cs([190, 210, 235], .6, .08, .9),
          blendMode: us.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  40146: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(67);
    class ns {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function cs(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }
  },
  42474: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => cs
    });
    const us = new WeakMap;

    function ns(ss) {
      let ws = us.get(ss);
      return ws || (ws = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, us.set(ss, ws)), ws
    }

    function cs(ss, ws) {
      const Gs = ns(ss);
      Gs.hidden !== ws && (Gs.hidden = ws, ss.hidden = ws)
    }

    function Es(ss, ws, Gs) {
      const us = ns(ss);
      us.x === ws && us.y === Gs || (us.x = ws, us.y = Gs, ss.style.translate = `${ws}vw ${Gs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);