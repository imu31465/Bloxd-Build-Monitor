export const id = 20;
export const ids = [20];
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
  40696: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    const us = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function ns(ss, ws, Gs) {
      const ns = Math.abs(ss - ws),
        cs = Date.now() - Gs;
      for (const Es of us)
        if (ss < Es.maxDist) return ns >= Es.hardUpdateDist || cs > Es.timeBetweenSoftChecks && ns >= Es.softUpdateDist;
      return !1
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
  43612: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs
    });
    var us = Gs(40696),
      ns = Gs(1389),
      cs = Gs(1436),
      Es = Gs(42474),
      Ks = Gs(42540);
    class bs {
      constructor(ss, ws) {
        var Gs;
        this.classes = ss, this.distanceKey = ws, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.SP = !1, this.ZC = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.ZC), null === (Gs = window.visualViewport) || void 0 === Gs || Gs.addEventListener("resize", this.ZC)
      }
      bindMarker(ss) {
        const ws = this.refs.get(ss);
        if (ws) return ws;
        const Gs = ws => {
          var us;
          null === (us = this.markers.get(ss)) || void 0 === us || us.stopObserving(), this.markers.delete(ss), ws && !this.SP ? (this.markers.set(ss, this.mount(ws)), this.refs.set(ss, Gs)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, Gs), Gs
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, ws, Gs, us, ns) {
        const cs = this.markers.get(ss);
        cs && (cs.target ??= [0, 0, 0], cs.target[0] = ws, cs.target[1] = Gs, cs.target[2] = us, this.place(cs), this.Ew(cs, ns && Math.hypot(ws - ns[0], Gs - ns[1], us - ns[2])))
      }
      toggleClass(ss, ws, Gs) {
        var us;
        null === (us = this.markers.get(ss)) || void 0 === us || us.root.classList.toggle(ws, Gs)
      }
      dispose() {
        var ss;
        this.SP = !0, window.removeEventListener("resize", this.ZC), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.ZC);
        for (const ws of this.markers.values()) ws.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: ws,
          viewport: Gs
        } = this;
        if (!ws || !ss.target) return;
        const us = (50 - ws.screenBandPct.y) / 100 * Gs.height,
          ns = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + us
          },
          cs = ws.projectWorldPosToViewport(ss.target),
          bs = null !== cs && void 0 !== cs ? cs : ws.projectWorldPosToScreenPos(ss.target),
          os = (0, Ks.d)({
            x: bs.x,
            y: bs.y,
            text: cs
          }, ns, Gs);
        (0, Es.c)(ss.root, Math.round(100 * os.x) / 100, Math.round(100 * os.y) / 100)
      }
      Ew(ss, ws) {
        if (null === ws) return void(null !== ss.metres && (ss.metres = null, ss.oU.textContent = ""));
        const Gs = Date.now();
        (null === ss.metres || (0, us.c)(ws, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(ws), ss.metresShownAt = Gs, ss.oU.textContent = (0, ns.z)(cs.f.get().getCurrentLanguageCode(), this.distanceKey, {
          oU: String(ss.metres)
        }))
      }
      mount(ss) {
        const ws = {
            root: ss,
            oU: ss.querySelector(`.${this.classes.oU}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          Gs = ss.querySelector(`.${this.classes.labels}`),
          us = new ResizeObserver((() => {
            ws.halfSize = {
              width: Math.max(ss.offsetWidth, Gs.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, ws.labelsBelow = Gs.offsetTop + Gs.offsetHeight - ss.offsetHeight, this.place(ws)
          }));
        return us.observe(ss, {
          box: "border-box"
        }), us.observe(Gs, {
          box: "border-box"
        }), ws.stopObserving = () => {
          us.disconnect()
        }, ws
      }
    }
  },
  43597: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Zw
    });
    const us = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var ns = Gs(67),
      cs = Gs(3925),
      Es = Gs(43602),
      Ks = Gs(41027),
      bs = Gs(40666),
      os = Gs(2090),
      Zs = Gs(25);
    const Us = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const Ps = 32;

    function xs(ss, ws, Gs, us) {
      return {
        tag: "line",
        attrs: {
          x1: ss,
          y1: ws,
          x2: Gs,
          y2: us,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function qs(ss) {
      return {
        tag: "circle",
        attrs: {
          cx: Ps,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps,
          r: ss,
          class: "Fill"
        }
      }
    }

    function ks(ss, ws) {
      return {
        tag: "path",
        attrs: {
          d: ss,
          "stroke-width": ws
        }
      }
    }

    function Qs(ss, ws, Gs) {
      return {
        tag: "circle",
        attrs: {
          cx: Ps,
          cy: Ps,
          r: ss,
          "stroke-width": ws,
          class: Gs
        }
      }
    }

    function Ms(ss, ws, Gs) {
      return {
        tag: "text",
        attrs: {
          x: ss,
          y: ws,
          class: "Fill Label"
        },
        text: Gs
      }
    }
    const ls = {
      pistol: ss => [xs(Ps, Ps - ss - 5, Ps, Ps - ss), xs(Ps - ss - 5, Ps, Ps - ss, Ps), xs(Ps + ss, Ps, Ps + ss + 5, Ps), qs(1.4)],
      rifle: ss => [xs(Ps, Ps - ss - 8, Ps, Ps - ss), xs(Ps, Ps + ss, Ps, Ps + ss + 8), xs(Ps - ss - 8, Ps, Ps - ss, Ps), xs(Ps + ss, Ps, Ps + ss + 8, Ps), qs(1)],
      smg: ss => {
        const ws = Math.PI / 2,
          Gs = [];
        for (let Es = 0; Es < 4; Es++) Gs.push((ns = Es * ws + .35, cs = (Es + 1) * ws - .35, ks(`M${Ps+(us=6+ss)*Math.cos(ns)} ${Ps+us*Math.sin(ns)} A${us} ${us} 0 0 1 ${Ps+us*Math.cos(cs)} ${Ps+us*Math.sin(cs)}`, 2)));
        var us, ns, cs;
        return [...Gs, qs(1.4)]
      },
      shotgun: ss => [Qs(ss, 3, "Ring Outline"), Qs(ss, 1.5, "Ring")],
      marksman: ss => [ks(`M${26-ss/2} ${39+ss/2} L32 33 L${38+ss/2} ${39+ss/2}`, 2), xs(14 - ss, Ps, 24 - ss, Ps, 1.5), xs(40 + ss, Ps, 50 + ss, Ps, 1.5), xs(14 - ss, 30, 14 - ss, 34, 1.5), xs(50 + ss, 30, 50 + ss, 34, 1.5)],
      machineGun: ss => {
        const ws = 10 + ss,
          Gs = [];
        for (const [us, ns] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Gs.push(ks(`M${Ps+us*ws} ${Ps+ns*(ws-5)} L${Ps+us*ws} ${Ps+ns*ws} L${Ps+us*(ws-5)} ${Ps+ns*ws}`, 2));
        return [...Gs, xs(Ps, 28, Ps, 36, 1.5), xs(28, Ps, 36, Ps, 1.5)]
      },
      launcher: () => [xs(14, 30, 50, 30, 1.5), xs(Ps, 24, Ps, 52, 1.5), xs(28, 38, 36, 38, 1.5), xs(29, 44, 35, 44, 1.5), xs(30, 50, 34, 50, 1.5), Ms(38, 40, "100"), Ms(37, 46, "200"), qs(1.4, 30)],
      melee: () => [ks("M32 26 L38 32 L32 38 L26 32 Z", 1.5), qs(1.2)],
      throwable: () => [qs(1.6)]
    };

    function Cs(ss) {
      let {
        tag: ws,
        attrs: Gs,
        text: us
      } = ss, ns = `<${ws}`;
      for (const [cs, Es] of Object.entries(Gs)) ns += ` ${cs}="${Es}"`;
      return void 0 === us ? `${ns}/>` : `${ns}>${us}</${ws}>`
    }
    class ms {
      constructor(ss, ws) {
        this.api = ss, this.localPlayerId = ws, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ss => {
          this.element = ss, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ss && !this.enabled && (ss.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, os.getRemInPx)()))
        }, this.tokens = [Zs.j.subscribe("aimingOverlay", (ss => {
          this.sniperOverlay = "sniper" === ss
        })), Zs.j.subscribe("mouseState", (ss => {
          let {
            isDown: ws
          } = ss;
          this.mouseDown = ws
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      Rm(ss) {
        ss !== this.enabled && (this.enabled = ss, this.drawnVisible = null, ss || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ss, ws) {
        var Gs, us;
        if (!this.enabled) return;
        const {
          api: ns
        } = this, cs = ns.isAlive(this.localPlayerId) && null !== (Gs = null === (us = ns.Lcs(this.localPlayerId)) || void 0 === us ? void 0 : us.name) && void 0 !== Gs ? Gs : null, Es = (Ks = cs) && Us[Ks] || null;
        var Ks;
        if (this.setOwnsCrosshair(null !== Es), !this.element) return;
        const bs = ns.getHeldGunInaccuracy(),
          os = null !== bs,
          Zs = null !== Es && !this.sniperOverlay && ns.isCrosshairShown();
        if (Zs !== this.drawnVisible && (this.drawnVisible = Zs, this.element.style.display = Zs ? "block" : "none"), !Zs) return;
        const Ps = os ? function(ss) {
            return "launcher" === ss || "melee" === ss || "throwable" === ss ? "none" : "shotgun" === ss ? "cone" : "offset"
          }(Es) : "none",
          xs = null !== bs && void 0 !== bs ? bs : 0;
        "cone" === Ps ? this.drawCone(Es, this.coneRadiusVh(xs, ws) * this.gapPerVh, ss) : (this.coneDrawn = !1, this.draw(Es, "none" === Ps ? 2 : this.offsetGap(xs)));
        const qs = !os && this.mouseDown;
        qs !== this.drawnPressed && (this.drawnPressed = qs, this.element.classList.toggle("Pressed", qs))
      }
      dispose() {
        for (const ss of this.tokens) Zs.j.unsubscribe(ss);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ss, ws) {
        var Gs, us;
        ss !== this.drawnFamily ? (this.drawnFamily = ss, this.drawnGap = ws, this.element.innerHTML = function(ss, ws) {
          return `<svg viewBox="0 0 64 64">${ls[ss](ws).map(Cs).join("")}</svg>`
        }(ss, ws), this.shapes = Array.from(null !== (Gs = null === (us = this.element.firstElementChild) || void 0 === us ? void 0 : us.children) && void 0 !== Gs ? Gs : [])) : ws !== this.drawnGap && (this.drawnGap = ws, function(ss, ws, Gs) {
          const us = ls[ws](Gs);
          for (let ns = 0; ns < us.length; ns++)
            for (const [ws, Gs] of Object.entries(us[ns].attrs)) {
              const us = String(Gs);
              ss[ns].getAttribute(ws) !== us && ss[ns].setAttribute(ws, us)
            }
        }(this.shapes, ss, ws))
      }
      drawCone(ss, ws, Gs) {
        ss === this.drawnFamily && this.coneDrawn ? this.shownRadius += (ws - this.shownRadius) * (1 - Math.exp(-Gs / 80)) : this.shownRadius = ws, this.coneDrawn = !0, this.draw(ss, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ss, ws) {
        if (!(ws > 0)) return 1;
        const Gs = ss * Ks.i / 2;
        return Math.max(50 * Math.tan(Gs) / ws, 1)
      }
      offsetGap(ss) {
        const ws = 2 + ((0, bs.f)(ss) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * ws) / 2)
      }
      setOwnsCrosshair(ss) {
        ss !== this.ownsCrosshair && (this.ownsCrosshair = ss, document.body.classList.toggle("FrontlineCustomCrosshair", ss))
      }
    }
    var gs = Gs(1294),
      rs = Gs.n(gs),
      Ds = Gs(40631),
      ys = Gs(37527),
      Fs = Gs(1389),
      zs = Gs(1730),
      Os = Gs(40655),
      Is = Gs(43605),
      es = Gs(43345);
    const Bs = "frontlineHudChanged",
      Hs = "frontlineScoreboardChanged";
    class Ts {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      Wo(ss) {
        this.wire = ss, Zs.j.bo(Bs, ss, !0)
      }
      receiveScoreboard(ss) {
        const ws = "scoreboard" === ss[0] ? (0, es.c)(ss[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ss,
          endsAt: ws
        }, Zs.j.bo(Hs, this.scoreboard, !0)
      }
    }
    var hs = Gs(1481);
    const Ss = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function ts(ss) {
      let {
        className: ws,
        point: Gs
      } = ss;
      const [us, ns, cs, Es, Ks, bs] = Gs;
      return (0, hs.jsxs)("div", {
        className: rs()(ws, `Owner-${ns||"None"}`, `Leader-${Es||"None"}`, {
          Contested: Ks,
          Here: bs
        }),
        children: [(0, hs.jsx)("span", {
          className: "FrontlinePointLetter",
          children: us
        }), (0, hs.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${cs}%`
          }
        })]
      })
    }
    const Rs = (0, ns.memo)((function(ss) {
        let {
          points: ws,
          markers: Gs
        } = ss;
        const {
          t: us
        } = (0, Fs.B)();
        return ws ? (0, hs.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: ws.map((ss => {
            const [ws, , , , , , , ns] = ss;
            return (0, hs.jsxs)("div", {
              ref: Gs.points.bindMarker(ws),
              className: "FrontlinePointMarker",
              children: [(0, hs.jsx)(ts, {
                className: "FrontlinePointMarkerTile",
                point: ss
              }), (0, hs.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [ns && (0, hs.jsx)("span", {
                  className: rs()("FrontlinePointMarkerHomeTurf", `Team-${ns}`),
                  children: us("frontlineHud:homeTurf", {
                    team: us(Ss[ns])
                  })
                }), (0, hs.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, ws)
          }))
        }) : null
      })),
      Ws = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Vs = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Ls(ss) {
      let {
        hud: ws,
        crosshair: Gs,
        damage: us,
        markers: ns
      } = ss;
      const cs = (0, zs.k)(Bs, ws.getWire()),
        Es = (0, zs.k)(Hs, ws.getScoreboard());
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)(Is.e, {
          controller: us
        }), (0, hs.jsx)(Rs, {
          points: "scoreboard" === Es.wire[0] ? Es.wire[6] : null,
          markers: ns
        }), (0, hs.jsx)(vs, {
          view: Es
        }), (0, hs.jsx)("div", {
          className: "FrontlineReticle",
          ref: Gs.bindElement
        }), (0, hs.jsx)(Ds.h, {
          children: (0, hs.jsx)(ps, {
            wire: cs
          })
        })]
      })
    }
    const ps = (0, ns.memo)((function(ss) {
        let {
          wire: ws
        } = ss;
        const {
          t: Gs
        } = (0, Fs.B)();
        if ("capture" === ws[0]) {
          const [, ss, us, ns, cs, Es, Ks] = ws, bs = Math.round(ns / 100 * 24);
          return (0, hs.jsxs)("div", {
            className: rs()("FrontlinePlate", `Status-${us}`, `Leader-${cs||"None"}`),
            children: [(0, hs.jsx)(Ns, {}), (0, hs.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, hs.jsx)("span", {
                className: "FrontlineObjective",
                children: ss
              }), (0, hs.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, hs.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Gs("frontlineHud:objective", {
                    point: ss,
                    friendly: Es,
                    enemy: Ks
                  })
                }), (0, hs.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Gs(Ws[us])
                })]
              }), (0, hs.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(ns).padStart(3, "0"), (0, hs.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, hs.jsx)(as, {
              segments: 24,
              lit: bs
            })]
          })
        }
        if ("alert" === ws[0]) {
          const [, ss, us, ns] = ws;
          return (0, hs.jsxs)("div", {
            className: rs()("FrontlinePlate", "FrontlineAlert", `Tone-${ns}`),
            children: [(0, hs.jsx)(Ns, {}), (0, hs.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Gs(Vs[ss])
            }), (0, hs.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: us
            })]
          })
        }
        return null
      })),
      vs = (0, ns.memo)((function(ss) {
        let {
          view: ws
        } = ss;
        const {
          t: Gs
        } = (0, Fs.B)(), us = (0, ns.useRef)(null), cs = function(ss, ws) {
          const [Gs, us] = (0, ns.useState)(!1);
          return (0, ns.useLayoutEffect)((() => {
            const ws = ss.current;
            if (!ws) return;
            const Gs = document.querySelector(`.${ys.g}`),
              ns = document.querySelector(`.${ys.i}`),
              cs = () => {
                var ss;
                const cs = ws.querySelector(".FrontlineTeamTrack"),
                  Es = (0, os.getRemInPx)(),
                  Ks = ws.getBoundingClientRect().width - 2 * (null !== (ss = null === cs || void 0 === cs ? void 0 : cs.getBoundingClientRect().width) && void 0 !== ss ? ss : 0),
                  bs = window.innerWidth / 2,
                  Zs = Gs ? Gs.getBoundingClientRect().right : 0,
                  Us = ns ? ns.getBoundingClientRect().left : window.innerWidth,
                  Ps = Math.min(bs - Zs, Us - bs) - ys.d - Ks / 2,
                  xs = Ps < 6 * Es,
                  qs = xs ? (window.innerWidth - Ks) / 2 - ys.d : Ps;
                ws.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(qs,14*Es)))}px`), us(xs)
              };
            cs();
            const Es = new ResizeObserver(cs);
            for (const ss of [ws, Gs, ns]) ss && Es.observe(ss);
            return window.addEventListener("resize", cs), () => {
              Es.disconnect(), window.removeEventListener("resize", cs)
            }
          }), [ss, ws]), Gs
        }(us, "scoreboard" === ws.wire[0]);
        if ("scoreboard" !== ws.wire[0]) return null;
        const [, Es, Ks, bs, Zs, , Us] = ws.wire, Ps = "Red" === Es ? "Blue" : "Red";
        return (0, hs.jsxs)("div", {
          className: rs()("FrontlineScoreboardContainer", {
            Below: cs
          }),
          children: [(0, hs.jsxs)("div", {
            ref: us,
            className: "FrontlineScoreboard",
            children: [(0, hs.jsx)(Ns, {}), (0, hs.jsx)(Ys, {
              team: Es,
              tickets: Ks,
              goal: Zs,
              side: "Friendly"
            }), (0, hs.jsx)("div", {
              className: "FrontlinePoints",
              children: Us.map((ss => (0, hs.jsx)(ts, {
                className: "FrontlinePoint",
                point: ss
              }, ss[0])))
            }), (0, hs.jsx)(Ys, {
              team: Ps,
              tickets: bs,
              goal: Zs,
              side: "Enemy"
            })]
          }), (0, hs.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, hs.jsx)(fs, {
              endsAt: ws.endsAt
            }), (0, hs.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Gs("frontlineHud:ticketGoal", {
                goal: Zs
              })
            })]
          })]
        })
      }));

    function Ys(ss) {
      let {
        team: ws,
        tickets: Gs,
        goal: us,
        side: ns
      } = ss;
      const {
        t: cs
      } = (0, Fs.B)(), Es = String(Gs).padStart(3, "0"), Ks = Es.search(/[1-9]/), bs = -1 === Ks ? Es : Es.slice(0, Ks), os = Math.min(20, Math.floor(Gs / us * 20));
      return (0, hs.jsxs)("div", {
        className: rs()("FrontlineTeamScore", ns, `Team-${ws}`),
        children: [(0, hs.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, hs.jsx)("span", {
            className: "Lead",
            children: bs
          }), -1 !== Ks && Es.slice(Ks)]
        }), (0, hs.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, hs.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: cs(Ss[ws])
          }), (0, hs.jsx)(as, {
            segments: 20,
            lit: os
          })]
        })]
      })
    }

    function as(ss) {
      let {
        segments: ws,
        lit: Gs
      } = ss;
      return (0, hs.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: ws
        }, ((ss, ws) => (0, hs.jsx)("i", {
          className: rs()({
            Lit: ws < Gs
          })
        }, ws)))
      })
    }

    function fs(ss) {
      let {
        endsAt: ws
      } = ss;
      const Gs = (0, Os.k)(ws);
      return (0, hs.jsx)("div", {
        className: rs()("FrontlineClock", {
          Urgent: Gs <= 60
        }),
        children: (0, Os.d)(Gs)
      })
    }

    function Ns() {
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, hs.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Xs = Gs(43612);
    class As {
      constructor(ss) {
        this.hud = ss, this.points = new Xs.b({
          labels: "FrontlinePointMarkerLabels",
          oU: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ss, ws) {
        this.points.setRender(ss);
        const Gs = this.hud.getScoreboard().wire;
        if ("scoreboard" === Gs[0] && this.points.hasMarkers())
          for (const [us, , , , , , ns] of Gs[6]) ns && this.points.update(us, ns[0], ns[1] + 2.5, ns[2], ws)
      }
    }
    var ds = Gs(8672),
      is = Gs(4428);
    const sw = "frontlineRoundEndChanged";
    class ww {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      Wo(ss) {
        const ws = "roundEnd" === ss[0] ? performance.now() + ss[5] : 0;
        this.view = {
          wire: ss,
          key: this.view.key + 1,
          endsAt: ws
        }, Zs.j.bo(sw, this.view, !0)
      }
    }
    var Gw = Gs(3667);
    const uw = (0, ns.lazy)((() => (0, is.c)(Promise.all([Gs.e(292), Gs.e(255)]).then((() => Gs(57641))), (ss => ss.FrontlineMvpLineup)))),
      nw = [4800, 4e3, 3200],
      Ew = [1, 0, 2],
      Jw = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Kw = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function jw(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, zs.k)(sw, ws.getView()),
        us = (0, Os.g)(Gs.endsAt);
      return "roundEnd" !== Gs.wire[0] || 1e3 * us < -2e3 ? null : (0, hs.jsx)(bw, {
        wire: Gs.wire,
        secondsLeft: Math.max(0, Math.ceil(us))
      }, Gs.key)
    }
    const bw = (0, ns.memo)((function(ss) {
      let {
        wire: ws,
        secondsLeft: Gs
      } = ss;
      const {
        t: cs
      } = (0, Fs.B)();
      (0, ns.useEffect)((() => (0, Gw.f)()), []);
      const [, Es, Ks, bs, os, , Zs, Us] = ws, Ps = (0, ns.useMemo)((() => Ew.filter((ss => ss < Us.length))), [Us]), xs = (0, ns.useMemo)((() => Ps.map((ss => {
        const [, , , , , ws, Gs] = Us[ss];
        return {
          cosmetics: us.map(((ss, Gs) => [ss, ws[Gs]])),
          size: 0 === ss ? 1.15 : .85,
          heldGun: {
            name: Gs,
            aimed: 0 === ss
          },
          showAfterMs: nw[ss]
        }
      }))), [Us, Ps]);
      return (0, hs.jsxs)("div", {
        className: rs()("FrontlineRoundEnd", `Result-${Es}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, hs.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, hs.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, hs.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, hs.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, hs.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (qs = cs(Jw[Es]), /\p{Script=Arabic}/u.test(qs) ? [qs] : (0, ds.e)(qs)).map(((ss, ws) => (0, hs.jsx)("span", {
              style: {
                "--letter": ws
              },
              children: ss
            }, ws)))]
          }), (0, hs.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Ks && "victory" === Es && (0, hs.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: cs("frontlineRoundEnd:comeback")
            }), (0, hs.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, hs.jsx)("b", {
                className: "Friendly",
                children: bs
              }), " \u2013 ", (0, hs.jsx)("b", {
                className: "Enemy",
                children: os
              })]
            })]
          })]
        }), Ps.length > 0 && (0, hs.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Ps.length
          },
          children: [(0, hs.jsx)(ns.Suspense, {
            fallback: null,
            children: (0, hs.jsx)(uw, {
              className: "FrontlineRoundEndLineup",
              players: xs
            })
          }), Ps.map((ss => (0, hs.jsx)(ow, {
            mvp: Us[ss],
            place: ss
          }, ss)))]
        }), (0, hs.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: cs("frontlineRoundEnd:nextFront", {
            map: Zs,
            seconds: String(Gs)
          })
        })]
      });
      var qs
    }));

    function ow(ss) {
      let {
        mvp: ws,
        place: Gs
      } = ss;
      const {
        t: us
      } = (0, Fs.B)(), [ns, cs, Es, Ks, bs] = ws, [os, Zs] = us(function(ss, ws) {
        return 1 === ws && "damage" !== ss ? `frontlineRoundEnd:${ss}One` : `frontlineRoundEnd:${ss}`
      }(Es, Ks), {
        name: "\0",
        count: Ks.toLocaleString()
      }).split("\0");
      return (0, hs.jsxs)("div", {
        className: rs()("FrontlineMvpCard", `Place-${Gs+1}`, `Team-${cs}`),
        style: {
          "--revealMs": `${nw[Gs]}ms`
        },
        children: [(0, hs.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, hs.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, hs.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: us(Kw[Gs])
        }), (0, hs.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [os, (0, hs.jsx)("span", {
            className: "FrontlineMvpName",
            children: ns
          }), Zs]
        }), (0, hs.jsx)("div", {
          className: "FrontlineMvpKit",
          children: bs
        })]
      })
    }
    const Zw = function(ss, ws, Gs, us) {
      let {
        localPlayerId: Ks
      } = us;
      const bs = new Ts,
        os = new ww;
      let Zs = null,
        Us = null,
        Ps = null,
        xs = null,
        qs = null,
        ks = [!1, !1];
      const Qs = () => {
        var ss, ws;
        const [Gs, us] = ks;
        null === (ss = Us) || void 0 === ss || ss.Rm(!Gs), null === (ws = Ps) || void 0 === ws || ws.Rm(!us)
      };
      return {
        onCreate: ss => {
          Zs = ss, Us = new ms(ss, Ks), Ps = new Es.d(ss, Ks), xs = new As(bs), Qs(), qs = (0, cs.Z)((0, ns.createElement)(ns.Fragment, null, (0, ns.createElement)(Ls, {
            hud: bs,
            crosshair: Us,
            damage: Ps,
            markers: xs
          }), (0, ns.createElement)(jw, {
            controller: os
          })))
        },
        onClose: () => {
          var ss, ws, Gs, us;
          null === (ss = qs) || void 0 === ss || ss(), null === (ws = Us) || void 0 === ws || ws.dispose(), Us = null, null === (Gs = Ps) || void 0 === Gs || Gs.dispose(), Ps = null, null === (us = xs) || void 0 === us || us.points.dispose(), xs = null, Zs = null
        },
        onAfterRender: (ss, ws) => {
          var Gs, us, ns, cs, Es;
          null === (Gs = Us) || void 0 === Gs || Gs.frame(ss, ws.tanHalfFovY), null === (us = Ps) || void 0 === us || us.frame(ws.cameraHeading), null === (ns = xs) || void 0 === ns || ns.frame(ws, null !== (cs = null === (Es = Zs) || void 0 === Es ? void 0 : Es.getPositionView(Ks)) && void 0 !== cs ? cs : null)
        },
        onReceivedMessageFromServer: (ss, ws) => {
          "frontlineHud" === ss ? bs.Wo(ws) : "frontlineScoreboard" === ss ? bs.receiveScoreboard(ws) : "frontlineRoundEnd" === ss ? os.Wo(ws) : "frontlinePrefs" === ss && (ks = ws, Qs())
        }
      }
    }
  },
  43605: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(67),
      ns = Gs(1481);
    const cs = (0, us.memo)((function(ss) {
      let {
        controller: ws
      } = ss;
      return (0, ns.jsxs)("div", {
        className: "DamageFeedback",
        ref: ws.bindElement,
        children: [(0, ns.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, ns.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, ns.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43602: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs
    });
    var us = Gs(3897),
      ns = Gs(25);
    const cs = "DamageFeedbackArcsShown",
      Es = .45,
      Ks = .2;
    class bs {
      constructor(ss, ws) {
        let {
          arcs: Gs = !0,
          edgeGlow: us = !0,
          lowHealthShade: cs = !0,
          enabled: Es = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = ws, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.mG = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ss => {
          var ws, Gs;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== ws ? ws : null, this.arcLayer = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== Gs ? Gs : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Gs,
          edgeGlow: us,
          lowHealthShade: cs
        }, this.enabled = Es, this.token = ns.j.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: ws,
            lG: Gs
          } = ss;
          this.onHurt(ws, Gs)
        })), this.syncHealth(), this.showCustomDamage()
      }
      Rm(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const ws of this.arcs) this.drawArcAngle(ws)
      }
      dispose() {
        ns.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(cs)
      }
      showCustomDamage() {
        document.body.classList.toggle(cs, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ss;
        const ws = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Gs = null !== (ss = null === ws || void 0 === ws ? void 0 : ws.watchingId) && void 0 !== ss ? ss : null;
        Gs !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Gs);
        const ns = (0, us.f)(ws, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          cs = (0, us.f)(ws, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Es = (0, us.f)(ws, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(ns, this.readHealth) && Object.is(cs, this.readShield) && Object.is(Es, this.readMaxHealth)) return;
        if (this.readHealth = ns, this.readShield = cs, this.readMaxHealth = Es, null === ns || void 0 === ns || !Es) return this.lastHealthPool = null, this.maxHealth = null, this.mG = 1, this.dead = !1, void this.drawLow();
        const Ks = ns + (null !== cs && void 0 !== cs ? cs : 0);
        if (null !== this.lastHealthPool && Ks < this.lastHealthPool) {
          const ss = performance.now(),
            ws = (this.lastHealthPool - Ks) / Es;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ws,
            at: this.lastDrop.at
          } : {
            frac: ws,
            at: ss
          }
        }
        this.dead = ns <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ks, this.maxHealth = Es, this.mG = ns > 0 ? ns / Es : 1, this.drawLow()
      }
      onHurt(ss, ws) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Gs = Math.min(1, this.takeDamageFrac(ws) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, Gs), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * Gs)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ws
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ws
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = Zs((Es - this.mG) / .25),
          ws = Zs((Ks - this.mG) / .15000000000000002),
          Gs = this.mG < Es;
        this.lowLayer.classList.toggle("Active", Gs), this.lowLayer.classList.toggle("Critical", this.mG < Ks), this.lowLayer.style.opacity = String(Gs ? .55 + .3 * ss + .15 * ws : 0)
      }
      showArc(ss, ws) {
        var Gs, us;
        if (!this.arcLayer) return;
        let ns = this.arcs.find((ws => os(ws.direction, ss) < .6));
        if (!ns) {
          const ws = document.createElement("div");
          ws.className = "DamageFeedbackArc", ws.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ws), ns = {
            element: ws,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(ns)
        }
        ns.direction = ss, this.drawArcAngle(ns);
        const cs = ns.fade ? Number(getComputedStyle(ns.element).opacity) : 0;
        null === (Gs = ns.fade) || void 0 === Gs || Gs.cancel(), null === (us = ns.pop) || void 0 === us || us.cancel(), ns.element.style.opacity = "1";
        const Es = ns.element.animate([{
          opacity: cs
        }, {
          opacity: 1
        }], 144);
        ns.fade = Es, ns.pop = ns.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ws
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Ks = ns;
        Es.onfinish = () => {
          if (Ks.fade !== Es) return;
          const ss = Ks.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = Es.startTime, Ks.fade = ss, ss.onfinish = () => {
            Ks.fade === ss && (Ks.element.remove(), Us(this.arcs, Ks))
          }
        }
      }
      drawArcAngle(ss) {
        const ws = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(ws - ss.drawnAngle) > .005) && (ss.drawnAngle = ws, ss.element.style.rotate = `${ws}rad`)
      }
      flashEdge(ss, ws) {
        var Gs, us, ns;
        if (!this.root) return;
        let cs = this.flashes.find((ws => null === ws.angle || null === ss ? ws.angle === ss : os(ws.angle, ss) < .5));
        if (!cs) {
          const ws = document.createElement("div");
          ws.className = "DamageFeedbackFlash";
          const Gs = ws.appendChild(document.createElement("div"));
          Gs.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ws, this.arcLayer), cs = {
            element: ws,
            glow: Gs,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(cs)
        }
        const Es = null === (Gs = cs.animation) || void 0 === Gs || null === (us = Gs.effect) || void 0 === us ? void 0 : us.getComputedTiming().progress,
          Ks = null === Es || void 0 === Es ? 0 : cs.level * (1 - Es);
        cs.level = Math.min(1, Math.max(ws, Ks + .6 * ws)), cs.angle = ss;
        const {
          x: bs,
          y: Zs,
          rx: Ps,
          ry: xs
        } = function(ss, ws) {
          const Gs = window.innerWidth,
            us = window.innerHeight;
          if (null === ss) return {
            x: Gs / 2,
            y: us / 2,
            rx: 0,
            ry: 0
          };
          const ns = Math.sin(ss),
            cs = -Math.cos(ss),
            Es = Gs / 2 / Math.max(1e-6, Math.abs(ns)),
            Ks = us / 2 / Math.max(1e-6, Math.abs(cs)),
            bs = Math.min(Es, Ks),
            os = Math.round(Gs / 2 + ns * bs),
            Zs = Math.round(us / 2 + cs * bs),
            Us = us / 100 * (.85 + .25 * ws),
            Ps = Es <= Ks,
            xs = Math.round((Ps ? 30 : 74) * Us),
            qs = Math.round((Ps ? 58 : 26) * Us);
          return {
            x: os,
            y: Zs,
            rx: xs,
            ry: qs
          }
        }(ss, cs.level), {
          style: qs
        } = cs.glow;
        cs.glow.classList.toggle("Everywhere", null === ss), qs.setProperty("--glowX", `${bs}px`), qs.setProperty("--glowY", `${Zs}px`), qs.setProperty("--glowRx", `${Ps}px`), qs.setProperty("--glowRy", `${xs}px`), cs.element.style.transformOrigin = `${bs}px ${Zs}px`, null === (ns = cs.animation) || void 0 === ns || ns.cancel();
        const ks = cs.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: cs.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * cs.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * cs.level
        });
        cs.animation = ks;
        const Qs = cs;
        ks.onfinish = () => {
          Qs.animation === ks && (Qs.element.remove(), Us(this.flashes, Qs))
        }
      }
      clearHits() {
        for (const us of this.arcs) {
          var ss, ws;
          null === (ss = us.fade) || void 0 === ss || ss.cancel(), us.fade = null, null === (ws = us.pop) || void 0 === ws || ws.cancel(), us.element.remove()
        }
        this.arcs.length = 0;
        for (const us of this.flashes) {
          var Gs;
          null === (Gs = us.animation) || void 0 === Gs || Gs.cancel(), us.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function os(ss, ws) {
      return Math.abs(Math.atan2(Math.sin(ss - ws), Math.cos(ss - ws)))
    }

    function Zs(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function Us(ss, ws) {
      const Gs = ss.indexOf(ws); - 1 !== Gs && ss.splice(Gs, 1)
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
  8672: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    const us = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function ns(ss) {
      return null === us ? Array.from(ss) : Array.from(us.segment(ss), (ss => {
        let {
          segment: ws
        } = ss;
        return ws
      }))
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
  },
  41055: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);