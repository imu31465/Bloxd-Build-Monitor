export const id = 18;
export const ids = [18];
export const modules = {
  38680: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms,
      f: () => ys,
      h: () => as,
      k: () => Hs
    });
    var Ts = fs(35709),
      ws = fs(3551),
      Ds = fs(3557),
      Ks = fs(10086),
      ls = fs(1600),
      Fs = fs(53),
      vs = fs(73),
      Us = fs(1357);

    function Hs() {
      var ss;
      return (0, ls.i)(ws.f, (0, ws.v)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ws.v)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function as(ss) {
      var Qs;
      let {
        show: fs
      } = ss;
      (0, ls.i)(ws.f, (0, ws.v)());
      const vs = null === (Qs = (0, ws.v)()) || void 0 === Qs ? void 0 : Qs.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        fs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ds.o)())
      }), [fs, vs]), (0, Fs.useEffect)((() => fs ? (0, Ks.g)(Ds.y, Ds.c) : void 0), [fs]), (0, Us.jsx)(Ts.d, {
        showing: fs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map,
      Os = new Set;

    function As(ss, Qs) {
      Qs ? Bs.set(ss, Qs) : Bs.delete(ss);
      for (const fs of Os) fs()
    }

    function Ms(ss) {
      let {
        placement: Qs = "bottom"
      } = ss;
      const fs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => {
        const ss = fs.current;
        return As(Qs, ss), () => {
          Bs.get(Qs) === ss && As(Qs, null)
        }
      }), [Qs]), (0, Us.jsx)("div", {
        ref: fs,
        id: `clientGameHud-${Qs}`,
        style: {
          display: "contents"
        }
      })
    }

    function ys(ss) {
      let {
        children: Qs,
        placement: fs = "bottom"
      } = ss;
      const [Ts, ws] = (0, Fs.useState)((() => {
        var ss;
        return null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null
      }));
      return (0, Fs.useEffect)((() => {
        const ss = () => {
          var ss;
          ws(null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null)
        };
        return Os.add(ss), ss(), () => {
          Os.delete(ss)
        }
      }), [fs]), Ts ? (0, vs.createPortal)(Qs, Ts) : null
    }
  },
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  35856: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Fs,
      i: () => vs,
      m: () => Us,
      n: () => Os
    });
    var Ts = fs(53),
      ws = fs(4531),
      Ds = fs(3648),
      Ks = fs(28);
    const ls = 8,
      Fs = "InGameHeaderContainer",
      vs = "TopRightElements";

    function Us(ss) {
      const [Qs] = (0, ws.c)(), [fs, Ds] = (0, Ts.useState)(!1);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Qs = document.querySelector(`.${Fs}`),
          fs = document.querySelector(`.${vs}`),
          Ts = () => {
            const Ts = ss.getBoundingClientRect(),
              ws = Qs ? Qs.getBoundingClientRect().right : 0,
              Ks = fs ? fs.getBoundingClientRect().left : window.innerWidth,
              Fs = Ts.left < ws + ls,
              vs = Ts.right > Ks - ls;
            Ds(Fs || vs)
          };
        Ts();
        const ws = new ResizeObserver(Ts);
        return ws.observe(ss), Qs && ws.observe(Qs), fs && ws.observe(fs), () => {
          ws.disconnect()
        }
      }), [ss, Qs]), fs
    }
    const Hs = `.InGameUi .${Fs}`,
      as = [Hs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Bs = 1e3;

    function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [ws, Fs] = (0, Ts.useState)(null);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Ts = new ResizeObserver((() => {
          vs()
        }));
        Ts.observe(ss), Qs && Qs !== ss && Ts.observe(Qs);
        let ws = [];

        function vs() {
          var Ds, Ks, vs;
          const Us = ss.getBoundingClientRect(),
            Bs = function() {
              const ss = as.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Qs of ss) ws.includes(Qs) || Ts.observe(Qs);
              for (const Qs of ws) ss.includes(Qs) || Ts.unobserve(Qs);
              return ws = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Qs = ss.getBoundingClientRect();
              return Qs.width > 0 && Qs.height > 0 && Us.left < Qs.right + ls && Us.right > Qs.left - ls
            }));
          if (0 === Os.length && !fs) return void Fs(null);
          const As = Bs.find((ss => ss.matches(Hs))),
            Ms = Math.max(null !== (Ds = null === As || void 0 === As ? void 0 : As.getBoundingClientRect().bottom) && void 0 !== Ds ? Ds : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ys = null !== (Ks = null === Qs || void 0 === Qs || null === (vs = Qs.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== Ks ? Ks : 0;
          Fs(Math.ceil(Ms + ls / 2) - Math.round(ys))
        }
        const Us = setInterval(vs, Bs);
        vs(), window.addEventListener("resize", vs);
        const Os = (0, Ks.m)(Ds.f, vs);
        return () => {
          Ts.disconnect(), clearInterval(Us), window.removeEventListener("resize", vs), Os()
        }
      }), [ss, Qs, fs]), ws
    }
  },
  38694: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      f: () => ws,
      i: () => Ds
    });
    var Ts = fs(53);

    function ws(ss) {
      return ls(ss, Fs)
    }

    function Ds(ss) {
      return ls(ss, vs)
    }

    function Ks(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function ls(ss, Qs) {
      const [, fs] = (0, Ts.useState)(null);
      return (0, Ts.useEffect)((() => {
        if (0 === ss) return;
        const Ts = window.setInterval((() => {
          const Ts = Qs(ss);
          fs((Qs => (null === Qs || void 0 === Qs ? void 0 : Qs.endsAt) === ss && Qs.value === Ts ? Qs : {
            endsAt: ss,
            value: Ts
          }))
        }), 250);
        return () => {
          window.clearInterval(Ts)
        }
      }), [ss, Qs]), Qs(ss)
    }

    function Fs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function vs(ss) {
      return Math.max(0, Math.ceil(Fs(ss)))
    }
  },
  38734: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    const Ts = [{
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

    function ws(ss, Qs, fs) {
      const ws = Math.abs(ss - Qs),
        Ds = Date.now() - fs;
      for (const Ks of Ts)
        if (ss < Ks.maxDist) return ws >= Ks.hardUpdateDist || Ds > Ks.timeBetweenSoftChecks && ws >= Ks.softUpdateDist;
      return !1
    }
  },
  10086: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;
    const ws = function(ss) {
        const Qs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ts = Qs, () => {
          Ts === Qs && (Ts = null)
        }
      },
      Ds = () => {
        var ss;
        return null !== (ss = Ts) && void 0 !== ss && ss.canCycle() ? Ts.cycle : null
      }
  },
  40562: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      var Ts;
      const {
        width: ws,
        height: Ds
      } = fs, Ks = null !== (Ts = ss.text) && void 0 !== Ts ? Ts : ss, ls = (Ks.x / 100 - .5) * ws, Fs = (Ks.y / 100 - .5) * Ds, vs = ws / 2 - Qs.x;
      if (null !== ss.text && Math.abs(ls) <= vs && Fs >= Qs.top - Ds / 2 && Fs <= Ds / 2 - Qs.bottom) return {
        x: Ks.x,
        y: Ks.y
      };
      const Us = Math.min(0 === ls ? 1 / 0 : vs / Math.abs(ls), Fs > 0 ? (Ds / 2 - Qs.bottom) / Fs : Fs < 0 ? (Qs.top - Ds / 2) / Fs : 1 / 0);
      return !Number.isFinite(Us) || Us < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + ls * Us / ws * 100,
        y: 50 + Fs * Us / Ds * 100
      }
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  41504: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    const Ts = 1e3;

    function ws(ss, Qs) {
      const fs = performance.now() + ss;
      return 0 !== Qs && Math.abs(fs - Qs) < Ts ? Qs : fs
    }
  },
  41506: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Fs
    });
    var Ts = fs(38734),
      ws = fs(1260),
      Ds = fs(1326),
      Ks = fs(40512),
      ls = fs(40562);
    class Fs {
      constructor(ss, Qs) {
        var fs;
        this.classes = ss, this.distanceKey = Qs, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.nO = !1, this.hN = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.hN), null === (fs = window.visualViewport) || void 0 === fs || fs.addEventListener("resize", this.hN)
      }
      bindMarker(ss) {
        const Qs = this.refs.get(ss);
        if (Qs) return Qs;
        const fs = Qs => {
          var Ts;
          null === (Ts = this.markers.get(ss)) || void 0 === Ts || Ts.stopObserving(), this.markers.delete(ss), Qs && !this.nO ? (this.markers.set(ss, this.mount(Qs)), this.refs.set(ss, fs)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, fs), fs
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, Qs, fs, Ts, ws) {
        const Ds = this.markers.get(ss);
        Ds && (Ds.target ??= [0, 0, 0], Ds.target[0] = Qs, Ds.target[1] = fs, Ds.target[2] = Ts, this.place(Ds), this.mQ(Ds, ws && Math.hypot(Qs - ws[0], fs - ws[1], Ts - ws[2])))
      }
      dispose() {
        var ss;
        this.nO = !0, window.removeEventListener("resize", this.hN), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.hN);
        for (const Qs of this.markers.values()) Qs.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: Qs,
          viewport: fs
        } = this;
        if (!Qs || !ss.target) return;
        const Ts = (50 - Qs.screenBandPct.y) / 100 * fs.height,
          ws = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + Ts
          },
          Ds = Qs.projectWorldPosToViewport(ss.target),
          Fs = null !== Ds && void 0 !== Ds ? Ds : Qs.projectWorldPosToScreenPos(ss.target),
          vs = (0, ls.c)({
            x: Fs.x,
            y: Fs.y,
            text: Ds
          }, ws, fs);
        (0, Ks.b)(ss.root, Math.round(100 * vs.x) / 100, Math.round(100 * vs.y) / 100)
      }
      mQ(ss, Qs) {
        if (null === Qs) return void(null !== ss.metres && (ss.metres = null, ss.distance.textContent = ""));
        const fs = Date.now();
        (null === ss.metres || (0, Ts.c)(Qs, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(Qs), ss.metresShownAt = fs, ss.distance.textContent = (0, ws.A)(Ds.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ss.metres)
        }))
      }
      mount(ss) {
        const Qs = {
            root: ss,
            distance: ss.querySelector(`.${this.classes.distance}`),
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
          fs = ss.querySelector(`.${this.classes.labels}`),
          Ts = new ResizeObserver((() => {
            Qs.halfSize = {
              width: Math.max(ss.offsetWidth, fs.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, Qs.labelsBelow = fs.offsetTop + fs.offsetHeight - ss.offsetHeight, this.place(Qs)
          }));
        return Ts.observe(ss, {
          box: "border-box"
        }), Ts.observe(fs, {
          box: "border-box"
        }), Qs.stopObserving = () => {
          Ts.disconnect()
        }, Qs
      }
    }
  },
  41491: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => HQ
    });
    const Ts = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back"];
    var ws = fs(53),
      Ds = fs(3551),
      Ks = fs(41493),
      ls = fs(39001),
      Fs = fs(38704),
      vs = fs(1921),
      Us = fs(28);
    const Hs = {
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
    const as = 32;

    function Bs(ss, Qs, fs, Ts) {
      return {
        tag: "line",
        attrs: {
          x1: ss,
          y1: Qs,
          x2: fs,
          y2: Ts,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Os(ss) {
      return {
        tag: "circle",
        attrs: {
          cx: as,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as,
          r: ss,
          class: "Fill"
        }
      }
    }

    function As(ss, Qs) {
      return {
        tag: "path",
        attrs: {
          d: ss,
          "stroke-width": Qs
        }
      }
    }

    function Ms(ss, Qs, fs) {
      return {
        tag: "circle",
        attrs: {
          cx: as,
          cy: as,
          r: ss,
          "stroke-width": Qs,
          class: fs
        }
      }
    }

    function ys(ss, Qs, fs) {
      return {
        tag: "text",
        attrs: {
          x: ss,
          y: Qs,
          class: "Fill Label"
        },
        text: fs
      }
    }
    const es = {
      pistol: ss => [Bs(as, as - ss - 5, as, as - ss), Bs(as - ss - 5, as, as - ss, as), Bs(as + ss, as, as + ss + 5, as), Os(1.4)],
      rifle: ss => [Bs(as, as - ss - 8, as, as - ss), Bs(as, as + ss, as, as + ss + 8), Bs(as - ss - 8, as, as - ss, as), Bs(as + ss, as, as + ss + 8, as), Os(1)],
      smg: ss => {
        const Qs = Math.PI / 2,
          fs = [];
        for (let Ks = 0; Ks < 4; Ks++) fs.push((ws = Ks * Qs + .35, Ds = (Ks + 1) * Qs - .35, As(`M${as+(Ts=6+ss)*Math.cos(ws)} ${as+Ts*Math.sin(ws)} A${Ts} ${Ts} 0 0 1 ${as+Ts*Math.cos(Ds)} ${as+Ts*Math.sin(Ds)}`, 2)));
        var Ts, ws, Ds;
        return [...fs, Os(1.4)]
      },
      shotgun: ss => [Ms(ss, 3, "Ring Outline"), Ms(ss, 1.5, "Ring")],
      marksman: ss => [As(`M${26-ss/2} ${39+ss/2} L32 33 L${38+ss/2} ${39+ss/2}`, 2), Bs(14 - ss, as, 24 - ss, as, 1.5), Bs(40 + ss, as, 50 + ss, as, 1.5), Bs(14 - ss, 30, 14 - ss, 34, 1.5), Bs(50 + ss, 30, 50 + ss, 34, 1.5)],
      machineGun: ss => {
        const Qs = 10 + ss,
          fs = [];
        for (const [Ts, ws] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) fs.push(As(`M${as+Ts*Qs} ${as+ws*(Qs-5)} L${as+Ts*Qs} ${as+ws*Qs} L${as+Ts*(Qs-5)} ${as+ws*Qs}`, 2));
        return [...fs, Bs(as, 28, as, 36, 1.5), Bs(28, as, 36, as, 1.5)]
      },
      launcher: () => [Bs(14, 30, 50, 30, 1.5), Bs(as, 24, as, 52, 1.5), Bs(28, 38, 36, 38, 1.5), Bs(29, 44, 35, 44, 1.5), Bs(30, 50, 34, 50, 1.5), ys(38, 40, "100"), ys(37, 46, "200"), Os(1.4, 30)],
      melee: () => [As("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Os(1.2)],
      throwable: () => [Os(1.6)]
    };

    function ns(ss) {
      let {
        tag: Qs,
        attrs: fs,
        text: Ts
      } = ss, ws = `<${Qs}`;
      for (const [Ds, Ks] of Object.entries(fs)) ws += ` ${Ds}="${Ks}"`;
      return void 0 === Ts ? `${ws}/>` : `${ws}>${Ts}</${Qs}>`
    }
    class Ns {
      constructor(ss, Qs) {
        this.api = ss, this.localPlayerId = Qs, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ss => {
          this.element = ss, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ss && !this.enabled && (ss.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, vs.getRemInPx)()))
        }, this.tokens = [Us.k.subscribe("aimingOverlay", (ss => {
          this.sniperOverlay = "sniper" === ss
        })), Us.k.subscribe("mouseState", (ss => {
          let {
            isDown: Qs
          } = ss;
          this.mouseDown = Qs
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      JG(ss) {
        ss !== this.enabled && (this.enabled = ss, this.drawnVisible = null, ss || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ss, Qs) {
        var fs, Ts;
        if (!this.enabled) return;
        const {
          api: ws
        } = this, Ds = ws.isAlive(this.localPlayerId) && null !== (fs = null === (Ts = ws.WTs(this.localPlayerId)) || void 0 === Ts ? void 0 : Ts.name) && void 0 !== fs ? fs : null, Ks = (ls = Ds) && Hs[ls] || null;
        var ls;
        if (this.setOwnsCrosshair(null !== Ks), !this.element) return;
        const Fs = ws.getHeldGunInaccuracy(),
          vs = null !== Fs,
          Us = null !== Ks && !this.sniperOverlay && ws.isCrosshairShown();
        if (Us !== this.drawnVisible && (this.drawnVisible = Us, this.element.style.display = Us ? "block" : "none"), !Us) return;
        const as = vs ? function(ss) {
            return "launcher" === ss || "melee" === ss || "throwable" === ss ? "none" : "shotgun" === ss ? "cone" : "offset"
          }(Ks) : "none",
          Bs = null !== Fs && void 0 !== Fs ? Fs : 0;
        "cone" === as ? this.drawCone(Ks, this.coneRadiusVh(Bs, Qs) * this.gapPerVh, ss) : (this.coneDrawn = !1, this.draw(Ks, "none" === as ? 2 : this.offsetGap(Bs)));
        const Os = !vs && this.mouseDown;
        Os !== this.drawnPressed && (this.drawnPressed = Os, this.element.classList.toggle("Pressed", Os))
      }
      dispose() {
        for (const ss of this.tokens) Us.k.unsubscribe(ss);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ss, Qs) {
        var fs, Ts;
        ss !== this.drawnFamily ? (this.drawnFamily = ss, this.drawnGap = Qs, this.element.innerHTML = function(ss, Qs) {
          return `<svg viewBox="0 0 64 64">${es[ss](Qs).map(ns).join("")}</svg>`
        }(ss, Qs), this.shapes = Array.from(null !== (fs = null === (Ts = this.element.firstElementChild) || void 0 === Ts ? void 0 : Ts.children) && void 0 !== fs ? fs : [])) : Qs !== this.drawnGap && (this.drawnGap = Qs, function(ss, Qs, fs) {
          const Ts = es[Qs](fs);
          for (let ws = 0; ws < Ts.length; ws++)
            for (const [Qs, fs] of Object.entries(Ts[ws].attrs)) {
              const Ts = String(fs);
              ss[ws].getAttribute(Qs) !== Ts && ss[ws].setAttribute(Qs, Ts)
            }
        }(this.shapes, ss, Qs))
      }
      drawCone(ss, Qs, fs) {
        ss === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Qs - this.shownRadius) * (1 - Math.exp(-fs / 80)) : this.shownRadius = Qs, this.coneDrawn = !0, this.draw(ss, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ss, Qs) {
        if (!(Qs > 0)) return 1;
        const fs = ss * ls.h / 2;
        return Math.max(50 * Math.tan(fs) / Qs, 1)
      }
      offsetGap(ss) {
        const Qs = 2 + ((0, Fs.e)(ss) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Qs) / 2)
      }
      setOwnsCrosshair(ss) {
        ss !== this.ownsCrosshair && (this.ownsCrosshair = ss, document.body.classList.toggle("FrontlineCustomCrosshair", ss))
      }
    }
    var cs = fs(1165),
      Gs = fs.n(cs),
      Cs = fs(38680),
      ks = fs(35856),
      hs = fs(1260),
      Zs = fs(1600),
      Ls = fs(38694),
      ds = fs(41496),
      ts = fs(41504);
    const rs = "frontlineHudChanged",
      us = "frontlineScoreboardChanged";
    class Is {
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
      GH(ss) {
        this.wire = ss, Us.k.oU(rs, ss, !0)
      }
      receiveScoreboard(ss) {
        const Qs = "scoreboard" === ss[0] ? (0, ts.d)(ss[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ss,
          endsAt: Qs
        }, Us.k.oU(us, this.scoreboard, !0)
      }
    }
    var ps = fs(1357);
    const xs = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function qs(ss) {
      let {
        className: Qs,
        point: fs
      } = ss;
      const [Ts, ws, Ds, Ks, ls, Fs] = fs;
      return (0, ps.jsxs)("div", {
        className: Gs()(Qs, `Owner-${ws||"None"}`, `Leader-${Ks||"None"}`, {
          Contested: ls,
          Here: Fs
        }),
        children: [(0, ps.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Ts
        }), (0, ps.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Ds}%`
          }
        })]
      })
    }
    const ms = (0, ws.memo)((function(ss) {
        let {
          points: Qs,
          markers: fs
        } = ss;
        const {
          t: Ts
        } = (0, hs.D)();
        return Qs ? (0, ps.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Qs.map((ss => {
            const [Qs, , , , , , , ws] = ss;
            return (0, ps.jsxs)("div", {
              ref: fs.points.bindMarker(Qs),
              className: "FrontlinePointMarker",
              children: [(0, ps.jsx)(qs, {
                className: "FrontlinePointMarkerTile",
                point: ss
              }), (0, ps.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [ws && (0, ps.jsx)("span", {
                  className: Gs()("FrontlinePointMarkerHomeTurf", `Team-${ws}`),
                  children: Ts("frontlineHud:homeTurf", {
                    team: Ts(xs[ws])
                  })
                }), (0, ps.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Qs)
          }))
        }) : null
      })),
      is = {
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

    function Es(ss) {
      let {
        hud: Qs,
        crosshair: fs,
        damage: Ts,
        markers: ws
      } = ss;
      const Ds = (0, Zs.i)(rs, Qs.getWire()),
        Ks = (0, Zs.i)(us, Qs.getScoreboard());
      return (0, ps.jsxs)(ps.Fragment, {
        children: [(0, ps.jsx)(ds.d, {
          controller: Ts
        }), (0, ps.jsx)(ms, {
          points: "scoreboard" === Ks.wire[0] ? Ks.wire[6] : null,
          markers: ws
        }), (0, ps.jsx)(Ys, {
          view: Ks
        }), (0, ps.jsx)("div", {
          className: "FrontlineReticle",
          ref: fs.bindElement
        }), (0, ps.jsx)(Cs.f, {
          children: (0, ps.jsx)(zs, {
            wire: Ds
          })
        })]
      })
    }
    const zs = (0, ws.memo)((function(ss) {
        let {
          wire: Qs
        } = ss;
        const {
          t: fs
        } = (0, hs.D)();
        if ("capture" === Qs[0]) {
          const [, ss, Ts, ws, Ds, Ks, ls] = Qs, Fs = Math.round(ws / 100 * 24);
          return (0, ps.jsxs)("div", {
            className: Gs()("FrontlinePlate", `Status-${Ts}`, `Leader-${Ds||"None"}`),
            children: [(0, ps.jsx)(Xs, {}), (0, ps.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, ps.jsx)("span", {
                className: "FrontlineObjective",
                children: ss
              }), (0, ps.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, ps.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: fs("frontlineHud:objective", {
                    point: ss,
                    friendly: Ks,
                    enemy: ls
                  })
                }), (0, ps.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: fs(is[Ts])
                })]
              }), (0, ps.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(ws).padStart(3, "0"), (0, ps.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, ps.jsx)(bs, {
              segments: 24,
              lit: Fs
            })]
          })
        }
        if ("alert" === Qs[0]) {
          const [, ss, Ts, ws] = Qs;
          return (0, ps.jsxs)("div", {
            className: Gs()("FrontlinePlate", "FrontlineAlert", `Tone-${ws}`),
            children: [(0, ps.jsx)(Xs, {}), (0, ps.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: fs(Vs[ss])
            }), (0, ps.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Ts
            })]
          })
        }
        return null
      })),
      Ys = (0, ws.memo)((function(ss) {
        let {
          view: Qs
        } = ss;
        const {
          t: fs
        } = (0, hs.D)(), Ts = (0, ws.useRef)(null), Ds = function(ss, Qs) {
          const [fs, Ts] = (0, ws.useState)(!1);
          return (0, ws.useLayoutEffect)((() => {
            const Qs = ss.current;
            if (!Qs) return;
            const fs = document.querySelector(`.${ks.e}`),
              ws = document.querySelector(`.${ks.i}`),
              Ds = () => {
                var ss;
                const Ds = Qs.querySelector(".FrontlineTeamTrack"),
                  Ks = (0, vs.getRemInPx)(),
                  ls = Qs.getBoundingClientRect().width - 2 * (null !== (ss = null === Ds || void 0 === Ds ? void 0 : Ds.getBoundingClientRect().width) && void 0 !== ss ? ss : 0),
                  Fs = window.innerWidth / 2,
                  Us = fs ? fs.getBoundingClientRect().right : 0,
                  Hs = ws ? ws.getBoundingClientRect().left : window.innerWidth,
                  as = Math.min(Fs - Us, Hs - Fs) - ks.d - ls / 2,
                  Bs = as < 6 * Ks,
                  Os = Bs ? (window.innerWidth - ls) / 2 - ks.d : as;
                Qs.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Os,14*Ks)))}px`), Ts(Bs)
              };
            Ds();
            const Ks = new ResizeObserver(Ds);
            for (const ss of [Qs, fs, ws]) ss && Ks.observe(ss);
            return window.addEventListener("resize", Ds), () => {
              Ks.disconnect(), window.removeEventListener("resize", Ds)
            }
          }), [ss, Qs]), fs
        }(Ts, "scoreboard" === Qs.wire[0]);
        if ("scoreboard" !== Qs.wire[0]) return null;
        const [, Ks, ls, Fs, Us, , Hs] = Qs.wire, as = "Red" === Ks ? "Blue" : "Red";
        return (0, ps.jsxs)("div", {
          className: Gs()("FrontlineScoreboardContainer", {
            Below: Ds
          }),
          children: [(0, ps.jsxs)("div", {
            ref: Ts,
            className: "FrontlineScoreboard",
            children: [(0, ps.jsx)(Xs, {}), (0, ps.jsx)(gs, {
              team: Ks,
              tickets: ls,
              goal: Us,
              side: "Friendly"
            }), (0, ps.jsx)("div", {
              className: "FrontlinePoints",
              children: Hs.map((ss => (0, ps.jsx)(qs, {
                className: "FrontlinePoint",
                point: ss
              }, ss[0])))
            }), (0, ps.jsx)(gs, {
              team: as,
              tickets: Fs,
              goal: Us,
              side: "Enemy"
            })]
          }), (0, ps.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, ps.jsx)(Ws, {
              endsAt: Qs.endsAt
            }), (0, ps.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: fs("frontlineHud:ticketGoal", {
                goal: Us
              })
            })]
          })]
        })
      }));

    function gs(ss) {
      let {
        team: Qs,
        tickets: fs,
        goal: Ts,
        side: ws
      } = ss;
      const {
        t: Ds
      } = (0, hs.D)(), Ks = String(fs).padStart(3, "0"), ls = Ks.search(/[1-9]/), Fs = -1 === ls ? Ks : Ks.slice(0, ls), vs = Math.min(20, Math.floor(fs / Ts * 20));
      return (0, ps.jsxs)("div", {
        className: Gs()("FrontlineTeamScore", ws, `Team-${Qs}`),
        children: [(0, ps.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, ps.jsx)("span", {
            className: "Lead",
            children: Fs
          }), -1 !== ls && Ks.slice(ls)]
        }), (0, ps.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, ps.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Ds(xs[Qs])
          }), (0, ps.jsx)(bs, {
            segments: 20,
            lit: vs
          })]
        })]
      })
    }

    function bs(ss) {
      let {
        segments: Qs,
        lit: fs
      } = ss;
      return (0, ps.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Qs
        }, ((ss, Qs) => (0, ps.jsx)("i", {
          className: Gs()({
            Lit: Qs < fs
          })
        }, Qs)))
      })
    }

    function Ws(ss) {
      let {
        endsAt: Qs
      } = ss;
      const fs = (0, Ls.i)(Qs);
      return (0, ps.jsx)("div", {
        className: Gs()("FrontlineClock", {
          Urgent: fs <= 60
        }),
        children: (0, Ls.c)(fs)
      })
    }

    function Xs() {
      return (0, ps.jsxs)(ps.Fragment, {
        children: [(0, ps.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, ps.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Rs = fs(41506);
    class Ps {
      constructor(ss) {
        this.hud = ss, this.points = new Rs.e({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ss, Qs) {
        this.points.setRender(ss);
        const fs = this.hud.getScoreboard().wire;
        if ("scoreboard" === fs[0] && this.points.hasMarkers())
          for (const [Ts, , , , , , ws] of fs[6]) ws && this.points.update(Ts, ws[0], ws[1] + 2.5, ws[2], Qs)
      }
    }
    var os = fs(7585),
      Ss = fs(3847);
    const sQ = "frontlineRoundEndChanged";
    class QQ {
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
      GH(ss) {
        const Qs = "roundEnd" === ss[0] ? performance.now() + ss[5] : 0;
        this.view = {
          wire: ss,
          key: this.view.key + 1,
          endsAt: Qs
        }, Us.k.oU(sQ, this.view, !0)
      }
    }
    var fQ = fs(3273);
    const TQ = (0, ws.lazy)((() => (0, Ss.e)(Promise.all([fs.e(274), fs.e(232)]).then((() => fs(54610))), (ss => ss.FrontlineMvpLineup)))),
      wQ = [4800, 4e3, 3200],
      DQ = [1, 0, 2],
      KQ = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      lQ = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function FQ(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Zs.i)(sQ, Qs.getView()),
        Ts = (0, Ls.f)(fs.endsAt);
      return "roundEnd" !== fs.wire[0] || 1e3 * Ts < -2e3 ? null : (0, ps.jsx)(vQ, {
        wire: fs.wire,
        secondsLeft: Math.max(0, Math.ceil(Ts))
      }, fs.key)
    }
    const vQ = (0, ws.memo)((function(ss) {
      let {
        wire: Qs,
        secondsLeft: fs
      } = ss;
      const {
        t: Ds
      } = (0, hs.D)();
      (0, ws.useEffect)((() => (0, fQ.e)()), []);
      const [, Ks, ls, Fs, vs, , Us, Hs] = Qs, as = (0, ws.useMemo)((() => DQ.filter((ss => ss < Hs.length))), [Hs]), Bs = (0, ws.useMemo)((() => as.map((ss => {
        const [, , , , , Qs, fs] = Hs[ss];
        return {
          cosmetics: Ts.map(((ss, fs) => [ss, Qs[fs]])),
          size: 0 === ss ? 1.15 : .85,
          heldGun: {
            name: fs,
            aimed: 0 === ss
          },
          showAfterMs: wQ[ss]
        }
      }))), [Hs, as]);
      return (0, ps.jsxs)("div", {
        className: Gs()("FrontlineRoundEnd", `Result-${Ks}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, ps.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, ps.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, ps.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, ps.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, ps.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Os = Ds(KQ[Ks]), /\p{Script=Arabic}/u.test(Os) ? [Os] : (0, os.d)(Os)).map(((ss, Qs) => (0, ps.jsx)("span", {
              style: {
                "--letter": Qs
              },
              children: ss
            }, Qs)))]
          }), (0, ps.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [ls && "victory" === Ks && (0, ps.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Ds("frontlineRoundEnd:comeback")
            }), (0, ps.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, ps.jsx)("b", {
                className: "Friendly",
                children: Fs
              }), " \u2013 ", (0, ps.jsx)("b", {
                className: "Enemy",
                children: vs
              })]
            })]
          })]
        }), as.length > 0 && (0, ps.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": as.length
          },
          children: [(0, ps.jsx)(ws.Suspense, {
            fallback: null,
            children: (0, ps.jsx)(TQ, {
              className: "FrontlineRoundEndLineup",
              players: Bs
            })
          }), as.map((ss => (0, ps.jsx)(UQ, {
            mvp: Hs[ss],
            place: ss
          }, ss)))]
        }), (0, ps.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Ds("frontlineRoundEnd:nextFront", {
            map: Us,
            seconds: String(fs)
          })
        })]
      });
      var Os
    }));

    function UQ(ss) {
      let {
        mvp: Qs,
        place: fs
      } = ss;
      const {
        t: Ts
      } = (0, hs.D)(), [ws, Ds, Ks, ls, Fs] = Qs, [vs, Us] = Ts(function(ss, Qs) {
        return 1 === Qs && "damage" !== ss ? `frontlineRoundEnd:${ss}One` : `frontlineRoundEnd:${ss}`
      }(Ks, ls), {
        name: "\0",
        count: ls.toLocaleString()
      }).split("\0");
      return (0, ps.jsxs)("div", {
        className: Gs()("FrontlineMvpCard", `Place-${fs+1}`, `Team-${Ds}`),
        style: {
          "--revealMs": `${wQ[fs]}ms`
        },
        children: [(0, ps.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, ps.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, ps.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Ts(lQ[fs])
        }), (0, ps.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [vs, (0, ps.jsx)("span", {
            className: "FrontlineMvpName",
            children: ws
          }), Us]
        }), (0, ps.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Fs
        })]
      })
    }
    const HQ = function(ss, Qs, fs, Ts) {
      let {
        localPlayerId: ls
      } = Ts;
      const Fs = new Is,
        vs = new QQ;
      let Us = null,
        Hs = null,
        as = null,
        Bs = null,
        Os = null,
        As = [!1, !1];
      const Ms = () => {
        var ss, Qs;
        const [fs, Ts] = As;
        null === (ss = Hs) || void 0 === ss || ss.JG(!fs), null === (Qs = as) || void 0 === Qs || Qs.JG(!Ts)
      };
      return {
        onCreate: ss => {
          Us = ss, Hs = new Ns(ss, ls), as = new Ks.c(ss, ls), Bs = new Ps(Fs), Ms(), Os = (0, Ds.L)((0, ws.createElement)(ws.Fragment, null, (0, ws.createElement)(Es, {
            hud: Fs,
            crosshair: Hs,
            damage: as,
            markers: Bs
          }), (0, ws.createElement)(FQ, {
            controller: vs
          })))
        },
        onClose: () => {
          var ss, Qs, fs, Ts;
          null === (ss = Os) || void 0 === ss || ss(), null === (Qs = Hs) || void 0 === Qs || Qs.dispose(), Hs = null, null === (fs = as) || void 0 === fs || fs.dispose(), as = null, null === (Ts = Bs) || void 0 === Ts || Ts.points.dispose(), Bs = null, Us = null
        },
        onAfterRender: (ss, Qs) => {
          var fs, Ts, ws, Ds, Ks;
          null === (fs = Hs) || void 0 === fs || fs.frame(ss, Qs.tanHalfFovY), null === (Ts = as) || void 0 === Ts || Ts.frame(Qs.cameraHeading), null === (ws = Bs) || void 0 === ws || ws.frame(Qs, null !== (Ds = null === (Ks = Us) || void 0 === Ks ? void 0 : Ks.getPositionView(ls)) && void 0 !== Ds ? Ds : null)
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          "frontlineHud" === ss ? Fs.GH(Qs) : "frontlineScoreboard" === ss ? Fs.receiveScoreboard(Qs) : "frontlineRoundEnd" === ss ? vs.GH(Qs) : "frontlinePrefs" === ss && (As = Qs, Ms())
        }
      }
    }
  },
  41496: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(53),
      ws = fs(1357);
    const Ds = (0, Ts.memo)((function(ss) {
      let {
        controller: Qs
      } = ss;
      return (0, ws.jsxs)("div", {
        className: "DamageFeedback",
        ref: Qs.bindElement,
        children: [(0, ws.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, ws.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, ws.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41493: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(28);
    const ws = "DamageFeedbackArcsShown",
      Ds = .45,
      Ks = .2;
    class ls {
      constructor(ss, Qs) {
        let {
          arcs: fs = !0,
          edgeGlow: ws = !0,
          lowHealthShade: Ds = !0,
          enabled: Ks = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = Qs, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Aw = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
          var Qs, fs;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== Qs ? Qs : null, this.arcLayer = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== fs ? fs : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: fs,
          edgeGlow: ws,
          lowHealthShade: Ds
        }, this.enabled = Ks, this.token = Ts.k.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: Qs,
            Bw: fs
          } = ss;
          this.onHurt(Qs, fs)
        })), this.syncHealth(), this.showCustomDamage()
      }
      JG(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const Qs of this.arcs) this.drawArcAngle(Qs)
      }
      dispose() {
        Ts.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ws)
      }
      showCustomDamage() {
        document.body.classList.toggle(ws, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ss = this.api.getClientOption(this.localPlayerId, "_health"),
          Qs = this.api.getClientOption(this.localPlayerId, "_shield"),
          fs = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ss, this.readHealth) && Object.is(Qs, this.readShield) && Object.is(fs, this.readMaxHealth)) return;
        if (this.readHealth = ss, this.readShield = Qs, this.readMaxHealth = fs, null === ss || void 0 === ss || !fs) return this.lastHealthPool = null, this.maxHealth = null, this.Aw = 1, this.dead = !1, void this.drawLow();
        const Ts = ss + (null !== Qs && void 0 !== Qs ? Qs : 0);
        if (null !== this.lastHealthPool && Ts < this.lastHealthPool) {
          const ss = performance.now(),
            Qs = (this.lastHealthPool - Ts) / fs;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Qs,
            at: this.lastDrop.at
          } : {
            frac: Qs,
            at: ss
          }
        }
        this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ts, this.maxHealth = fs, this.Aw = ss > 0 ? ss / fs : 1, this.drawLow()
      }
      onHurt(ss, Qs) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const fs = Math.min(1, this.takeDamageFrac(Qs) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, fs), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * fs)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Qs
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Qs
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = vs((Ds - this.Aw) / .25),
          Qs = vs((Ks - this.Aw) / .15000000000000002),
          fs = this.Aw < Ds;
        this.lowLayer.classList.toggle("Active", fs), this.lowLayer.classList.toggle("Critical", this.Aw < Ks), this.lowLayer.style.opacity = String(fs ? .55 + .3 * ss + .15 * Qs : 0)
      }
      showArc(ss, Qs) {
        var fs, Ts;
        if (!this.arcLayer) return;
        let ws = this.arcs.find((Qs => Fs(Qs.direction, ss) < .6));
        if (!ws) {
          const Qs = document.createElement("div");
          Qs.className = "DamageFeedbackArc", Qs.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Qs), ws = {
            element: Qs,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(ws)
        }
        ws.direction = ss, this.drawArcAngle(ws);
        const Ds = ws.fade ? Number(getComputedStyle(ws.element).opacity) : 0;
        null === (fs = ws.fade) || void 0 === fs || fs.cancel(), null === (Ts = ws.pop) || void 0 === Ts || Ts.cancel(), ws.element.style.opacity = "1";
        const Ks = ws.element.animate([{
          opacity: Ds
        }, {
          opacity: 1
        }], 144);
        ws.fade = Ks, ws.pop = ws.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Qs
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const ls = ws;
        Ks.onfinish = () => {
          if (ls.fade !== Ks) return;
          const ss = ls.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = Ks.startTime, ls.fade = ss, ss.onfinish = () => {
            ls.fade === ss && (ls.element.remove(), Us(this.arcs, ls))
          }
        }
      }
      drawArcAngle(ss) {
        const Qs = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(Qs - ss.drawnAngle) > .005) && (ss.drawnAngle = Qs, ss.element.style.rotate = `${Qs}rad`)
      }
      flashEdge(ss, Qs) {
        var fs, Ts, ws;
        if (!this.root) return;
        let Ds = this.flashes.find((Qs => null === Qs.angle || null === ss ? Qs.angle === ss : Fs(Qs.angle, ss) < .5));
        if (!Ds) {
          const Qs = document.createElement("div");
          Qs.className = "DamageFeedbackFlash";
          const fs = Qs.appendChild(document.createElement("div"));
          fs.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Qs, this.arcLayer), Ds = {
            element: Qs,
            glow: fs,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(Ds)
        }
        const Ks = null === (fs = Ds.animation) || void 0 === fs || null === (Ts = fs.effect) || void 0 === Ts ? void 0 : Ts.getComputedTiming().progress,
          ls = null === Ks || void 0 === Ks ? 0 : Ds.level * (1 - Ks);
        Ds.level = Math.min(1, Math.max(Qs, ls + .6 * Qs)), Ds.angle = ss;
        const {
          x: vs,
          y: Hs,
          rx: as,
          ry: Bs
        } = function(ss, Qs) {
          const fs = window.innerWidth,
            Ts = window.innerHeight;
          if (null === ss) return {
            x: fs / 2,
            y: Ts / 2,
            rx: 0,
            ry: 0
          };
          const ws = Math.sin(ss),
            Ds = -Math.cos(ss),
            Ks = fs / 2 / Math.max(1e-6, Math.abs(ws)),
            ls = Ts / 2 / Math.max(1e-6, Math.abs(Ds)),
            Fs = Math.min(Ks, ls),
            vs = Math.round(fs / 2 + ws * Fs),
            Us = Math.round(Ts / 2 + Ds * Fs),
            Hs = Ts / 100 * (.85 + .25 * Qs),
            as = Ks <= ls,
            Bs = Math.round((as ? 30 : 74) * Hs),
            Os = Math.round((as ? 58 : 26) * Hs);
          return {
            x: vs,
            y: Us,
            rx: Bs,
            ry: Os
          }
        }(ss, Ds.level), {
          style: Os
        } = Ds.glow;
        Ds.glow.classList.toggle("Everywhere", null === ss), Os.setProperty("--glowX", `${vs}px`), Os.setProperty("--glowY", `${Hs}px`), Os.setProperty("--glowRx", `${as}px`), Os.setProperty("--glowRy", `${Bs}px`), Ds.element.style.transformOrigin = `${vs}px ${Hs}px`, null === (ws = Ds.animation) || void 0 === ws || ws.cancel();
        const As = Ds.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Ds.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Ds.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Ds.level
        });
        Ds.animation = As;
        const Ms = Ds;
        As.onfinish = () => {
          Ms.animation === As && (Ms.element.remove(), Us(this.flashes, Ms))
        }
      }
      clearHits() {
        for (const Ts of this.arcs) {
          var ss, Qs;
          null === (ss = Ts.fade) || void 0 === ss || ss.cancel(), Ts.fade = null, null === (Qs = Ts.pop) || void 0 === Qs || Qs.cancel(), Ts.element.remove()
        }
        this.arcs.length = 0;
        for (const Ts of this.flashes) {
          var fs;
          null === (fs = Ts.animation) || void 0 === fs || fs.cancel(), Ts.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Fs(ss, Qs) {
      return Math.abs(Math.atan2(Math.sin(ss - Qs), Math.cos(ss - Qs)))
    }

    function vs(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function Us(ss, Qs) {
      const fs = ss.indexOf(Qs); - 1 !== fs && ss.splice(fs, 1)
    }
  },
  7585: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    const Ts = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function ws(ss) {
      return null === Ts ? Array.from(ss) : Array.from(Ts.segment(ss), (ss => {
        let {
          segment: Qs
        } = ss;
        return Qs
      }))
    }
  },
  40512: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      f: () => Ds
    });
    const Ts = new WeakMap;

    function ws(ss) {
      let Qs = Ts.get(ss);
      return Qs || (Qs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ts.set(ss, Qs)), Qs
    }

    function Ds(ss, Qs) {
      const fs = ws(ss);
      fs.hidden !== Qs && (fs.hidden = Qs, ss.hidden = Qs)
    }

    function Ks(ss, Qs, fs) {
      const Ts = ws(ss);
      Ts.x === Qs && Ts.y === fs || (Ts.x = Qs, Ts.y = fs, ss.style.translate = `${Qs}vw ${fs}vh`)
    }
  },
  39026: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    const Ts = {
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