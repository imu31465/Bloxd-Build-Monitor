export const id = 20;
export const ids = [20, 34];
export const modules = {
  39585: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => ts,
      i: () => os,
      k: () => Zs,
      m: () => ds,
      n: () => Gs,
      q: () => Ds
    });
    var Ps = qs(36418),
      as = qs(3841),
      Ys = qs(3844),
      bs = qs(10662),
      gs = qs(1777),
      vs = qs(39587),
      Fs = qs(60),
      zs = qs(74),
      Xs = qs(1552);

    function ds() {
      var ss;
      return (0, gs.i)(as.g, (0, as.z)()), (0, Xs.jsx)(Xs.Fragment, {
        children: null === (ss = (0, as.z)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function os(ss) {
      var Ms;
      let {
        show: qs
      } = ss;
      (0, gs.i)(as.g, (0, as.z)());
      const vs = null === (Ms = (0, as.z)()) || void 0 === Ms ? void 0 : Ms.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        qs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ys.o)())
      }), [qs, vs]), (0, Fs.useEffect)((() => qs ? (0, bs.e)(Ys.x, Ys.c) : void 0), [qs]), (0, Xs.jsx)(Ps.b, {
        showing: qs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map;

    function Os(ss) {
      let Ms = Bs.get(ss);
      return Ms || (Ms = new vs.c, Bs.set(ss, Ms)), Ms
    }

    function is(ss) {
      let {
        placement: Ms = "bottom"
      } = ss;
      const qs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => Os(Ms).claim(qs.current)), [Ms]), (0, Xs.jsx)("div", {
        ref: qs,
        id: `clientGameHud-${Ms}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ds(ss) {
      return (0, vs.e)(Os(ss))
    }

    function ts(ss) {
      let {
        children: Ms,
        placement: qs = "bottom"
      } = ss;
      const Ps = Ds(qs);
      return Ps ? (0, zs.createPortal)(Ms, Ps) : null
    }
    const Gs = new vs.c;

    function Zs() {
      const ss = (0, vs.e)(Gs);
      return (0, Xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Xs.jsx)(is, {
          placement: "topCentre"
        })
      })
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  36604: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs,
      g: () => Fs,
      k: () => zs,
      o: () => Os
    });
    var Ps = qs(60),
      as = qs(4921),
      Ys = qs(3933),
      bs = qs(28);
    const gs = 8,
      vs = "InGameHeaderContainer",
      Fs = "TopRightElements";

    function zs(ss) {
      const [Ms] = (0, as.d)(), [qs, Ys] = (0, Ps.useState)(!1);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ms = document.querySelector(`.${vs}`),
          qs = document.querySelector(`.${Fs}`),
          Ps = () => {
            const Ps = ss.getBoundingClientRect(),
              as = Ms ? Ms.getBoundingClientRect().right : 0,
              bs = qs ? qs.getBoundingClientRect().left : window.innerWidth,
              vs = Ps.left < as + gs,
              Fs = Ps.right > bs - gs;
            Ys(vs || Fs)
          };
        Ps();
        const as = new ResizeObserver(Ps);
        return as.observe(ss), Ms && as.observe(Ms), qs && as.observe(qs), () => {
          as.disconnect()
        }
      }), [ss, Ms]), qs
    }
    const Xs = `.InGameUi .${vs}`,
      ds = [Xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      os = 1e3,
      Bs = {
        top: null,
        bottom: null
      };

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [as, vs] = (0, Ps.useState)(Bs), Fs = (0, Ps.useRef)(null);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ps = new ResizeObserver((() => {
          Bs()
        }));
        Ps.observe(ss), Ms && Ms !== ss && Ps.observe(Ms);
        let as = [];

        function zs(ss, Ms) {
          vs((qs => qs.top === ss && qs.bottom === Ms ? qs : {
            top: ss,
            bottom: Ms
          }))
        }

        function Bs() {
          var Ys, bs, vs;
          const Fs = ss.getBoundingClientRect(),
            os = Math.ceil(Fs.bottom),
            Bs = function() {
              const ss = ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Ms of ss) as.includes(Ms) || Ps.observe(Ms);
              for (const Ms of as) ss.includes(Ms) || Ps.unobserve(Ms);
              return as = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Ms = ss.getBoundingClientRect();
              return Ms.width > 0 && Ms.height > 0 && Fs.left < Ms.right + gs && Fs.right > Ms.left - gs
            }));
          if (0 === Os.length && !qs) return void zs(null, os);
          const is = Bs.find((ss => ss.matches(Xs))),
            Ds = Math.max(null !== (Ys = null === is || void 0 === is ? void 0 : is.getBoundingClientRect().bottom) && void 0 !== Ys ? Ys : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ts = null !== (bs = null === Ms || void 0 === Ms || null === (vs = Ms.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== bs ? bs : 0;
          zs(Math.ceil(Ds + gs / 2) - Math.round(ts), os)
        }
        Fs.current = Bs;
        const Os = setInterval(Bs, os);
        Bs(), window.addEventListener("resize", Bs);
        const is = (0, bs.o)(Ys.c, Bs);
        return () => {
          Fs.current = null, Ps.disconnect(), clearInterval(Os), window.removeEventListener("resize", Bs), is()
        }
      }), [ss, Ms, qs]), (0, Ps.useLayoutEffect)((() => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.call(Fs)
      }), [as.top]), as
    }
  },
  39622: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      h: () => as,
      l: () => Ys
    });
    var Ps = qs(60);

    function as(ss) {
      return gs(ss, vs)
    }

    function Ys(ss) {
      return gs(ss, Fs)
    }

    function bs(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function gs(ss, Ms) {
      const [, qs] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        if (0 === ss) return;
        const Ps = window.setInterval((() => {
          const Ps = Ms(ss);
          qs((Ms => (null === Ms || void 0 === Ms ? void 0 : Ms.endsAt) === ss && Ms.value === Ps ? Ms : {
            endsAt: ss,
            value: Ps
          }))
        }), 250);
        return () => {
          window.clearInterval(Ps)
        }
      }), [ss, Ms]), Ms(ss)
    }

    function vs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Fs(ss) {
      return Math.max(0, Math.ceil(vs(ss)))
    }
  },
  39669: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    const Ps = [{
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

    function as(ss, Ms, qs) {
      const as = Math.abs(ss - Ms),
        Ys = Date.now() - qs;
      for (const bs of Ps)
        if (ss < bs.maxDist) return as >= bs.hardUpdateDist || Ys > bs.timeBetweenSoftChecks && as >= bs.softUpdateDist;
      return !1
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  41594: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      var Ps;
      const {
        width: as,
        height: Ys
      } = qs, bs = null !== (Ps = ss.text) && void 0 !== Ps ? Ps : ss, gs = (bs.x / 100 - .5) * as, vs = (bs.y / 100 - .5) * Ys, Fs = as / 2 - Ms.x;
      if (null !== ss.text && Math.abs(gs) <= Fs && vs >= Ms.top - Ys / 2 && vs <= Ys / 2 - Ms.bottom) return {
        x: bs.x,
        y: bs.y
      };
      const zs = Math.min(0 === gs ? 1 / 0 : Fs / Math.abs(gs), vs > 0 ? (Ys / 2 - Ms.bottom) / vs : vs < 0 ? (Ms.top - Ys / 2) / vs : 1 / 0);
      return !Number.isFinite(zs) || zs < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + gs * zs / as * 100,
        y: 50 + vs * zs / Ys * 100
      }
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  42412: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    const Ps = 1e3;

    function as(ss, Ms) {
      const qs = performance.now() + ss;
      return 0 !== Ms && Math.abs(qs - Ms) < Ps ? Ms : qs
    }
  },
  42648: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs
    });
    var Ps = qs(39669),
      as = qs(1467),
      Ys = qs(1511),
      bs = qs(41551),
      gs = qs(41594);
    class vs {
      constructor(ss, Ms) {
        var qs;
        this.classes = ss, this.distanceKey = Ms, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.kB = !1, this.pG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.pG), null === (qs = window.visualViewport) || void 0 === qs || qs.addEventListener("resize", this.pG)
      }
      bindMarker(ss) {
        const Ms = this.refs.get(ss);
        if (Ms) return Ms;
        const qs = Ms => {
          var Ps;
          null === (Ps = this.markers.get(ss)) || void 0 === Ps || Ps.stopObserving(), this.markers.delete(ss), Ms && !this.kB ? (this.markers.set(ss, this.mount(Ms)), this.refs.set(ss, qs)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, qs), qs
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, Ms, qs, Ps, as) {
        const Ys = this.markers.get(ss);
        Ys && (Ys.target ??= [0, 0, 0], Ys.target[0] = Ms, Ys.target[1] = qs, Ys.target[2] = Ps, this.place(Ys), this.Pq(Ys, as && Math.hypot(Ms - as[0], qs - as[1], Ps - as[2])))
      }
      toggleClass(ss, Ms, qs) {
        var Ps;
        null === (Ps = this.markers.get(ss)) || void 0 === Ps || Ps.root.classList.toggle(Ms, qs)
      }
      dispose() {
        var ss;
        this.kB = !0, window.removeEventListener("resize", this.pG), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.pG);
        for (const Ms of this.markers.values()) Ms.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: Ms,
          viewport: qs
        } = this;
        if (!Ms || !ss.target) return;
        const Ps = (50 - Ms.screenBandPct.y) / 100 * qs.height,
          as = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + Ps
          },
          Ys = Ms.projectWorldPosToViewport(ss.target),
          vs = null !== Ys && void 0 !== Ys ? Ys : Ms.projectWorldPosToScreenPos(ss.target),
          Fs = (0, gs.e)({
            x: vs.x,
            y: vs.y,
            text: Ys
          }, as, qs);
        (0, bs.e)(ss.root, Math.round(100 * Fs.x) / 100, Math.round(100 * Fs.y) / 100)
      }
      Pq(ss, Ms) {
        if (null === Ms) return void(null !== ss.metres && (ss.metres = null, ss.distance.textContent = ""));
        const qs = Date.now();
        (null === ss.metres || (0, Ps.d)(Ms, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(Ms), ss.metresShownAt = qs, ss.distance.textContent = (0, as.B)(Ys.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ss.metres)
        }))
      }
      mount(ss) {
        const Ms = {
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
          qs = ss.querySelector(`.${this.classes.labels}`),
          Ps = new ResizeObserver((() => {
            Ms.halfSize = {
              width: Math.max(ss.offsetWidth, qs.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, Ms.labelsBelow = qs.offsetTop + qs.offsetHeight - ss.offsetHeight, this.place(Ms)
          }));
        return Ps.observe(ss, {
          box: "border-box"
        }), Ps.observe(qs, {
          box: "border-box"
        }), Ms.stopObserving = () => {
          Ps.disconnect()
        }, Ms
      }
    }
  },
  42628: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => XM
    });
    const Ps = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var as = qs(60),
      Ys = qs(3841),
      bs = qs(42637),
      gs = qs(40005),
      vs = qs(39636),
      Fs = qs(2114),
      zs = qs(28);
    const Xs = {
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
    const ds = 32;

    function os(ss, Ms, qs, Ps) {
      return {
        tag: "line",
        attrs: {
          x1: ss,
          y1: Ms,
          x2: qs,
          y2: Ps,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Bs(ss) {
      return {
        tag: "circle",
        attrs: {
          cx: ds,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ds,
          r: ss,
          class: "Fill"
        }
      }
    }

    function Os(ss, Ms) {
      return {
        tag: "path",
        attrs: {
          d: ss,
          "stroke-width": Ms
        }
      }
    }

    function is(ss, Ms, qs) {
      return {
        tag: "circle",
        attrs: {
          cx: ds,
          cy: ds,
          r: ss,
          "stroke-width": Ms,
          class: qs
        }
      }
    }

    function Ds(ss, Ms, qs) {
      return {
        tag: "text",
        attrs: {
          x: ss,
          y: Ms,
          class: "Fill Label"
        },
        text: qs
      }
    }
    const ts = {
      pistol: ss => [os(ds, ds - ss - 5, ds, ds - ss), os(ds - ss - 5, ds, ds - ss, ds), os(ds + ss, ds, ds + ss + 5, ds), Bs(1.4)],
      rifle: ss => [os(ds, ds - ss - 8, ds, ds - ss), os(ds, ds + ss, ds, ds + ss + 8), os(ds - ss - 8, ds, ds - ss, ds), os(ds + ss, ds, ds + ss + 8, ds), Bs(1)],
      smg: ss => {
        const Ms = Math.PI / 2,
          qs = [];
        for (let bs = 0; bs < 4; bs++) qs.push((as = bs * Ms + .35, Ys = (bs + 1) * Ms - .35, Os(`M${ds+(Ps=6+ss)*Math.cos(as)} ${ds+Ps*Math.sin(as)} A${Ps} ${Ps} 0 0 1 ${ds+Ps*Math.cos(Ys)} ${ds+Ps*Math.sin(Ys)}`, 2)));
        var Ps, as, Ys;
        return [...qs, Bs(1.4)]
      },
      shotgun: ss => [is(ss, 3, "Ring Outline"), is(ss, 1.5, "Ring")],
      marksman: ss => [Os(`M${26-ss/2} ${39+ss/2} L32 33 L${38+ss/2} ${39+ss/2}`, 2), os(14 - ss, ds, 24 - ss, ds, 1.5), os(40 + ss, ds, 50 + ss, ds, 1.5), os(14 - ss, 30, 14 - ss, 34, 1.5), os(50 + ss, 30, 50 + ss, 34, 1.5)],
      machineGun: ss => {
        const Ms = 10 + ss,
          qs = [];
        for (const [Ps, as] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) qs.push(Os(`M${ds+Ps*Ms} ${ds+as*(Ms-5)} L${ds+Ps*Ms} ${ds+as*Ms} L${ds+Ps*(Ms-5)} ${ds+as*Ms}`, 2));
        return [...qs, os(ds, 28, ds, 36, 1.5), os(28, ds, 36, ds, 1.5)]
      },
      launcher: () => [os(14, 30, 50, 30, 1.5), os(ds, 24, ds, 52, 1.5), os(28, 38, 36, 38, 1.5), os(29, 44, 35, 44, 1.5), os(30, 50, 34, 50, 1.5), Ds(38, 40, "100"), Ds(37, 46, "200"), Bs(1.4, 30)],
      melee: () => [Os("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Bs(1.2)],
      throwable: () => [Bs(1.6)]
    };

    function Gs(ss) {
      let {
        tag: Ms,
        attrs: qs,
        text: Ps
      } = ss, as = `<${Ms}`;
      for (const [Ys, bs] of Object.entries(qs)) as += ` ${Ys}="${bs}"`;
      return void 0 === Ps ? `${as}/>` : `${as}>${Ps}</${Ms}>`
    }
    class Zs {
      constructor(ss, Ms) {
        this.api = ss, this.localPlayerId = Ms, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ss => {
          this.element = ss, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ss && !this.enabled && (ss.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Fs.getRemInPx)()))
        }, this.tokens = [zs.l.subscribe("aimingOverlay", (ss => {
          this.sniperOverlay = "sniper" === ss
        })), zs.l.subscribe("mouseState", (ss => {
          let {
            isDown: Ms
          } = ss;
          this.mouseDown = Ms
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      WU(ss) {
        ss !== this.enabled && (this.enabled = ss, this.drawnVisible = null, ss || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ss, Ms) {
        var qs, Ps;
        if (!this.enabled) return;
        const {
          api: as
        } = this, Ys = as.isAlive(this.localPlayerId) && null !== (qs = null === (Ps = as.DYs(this.localPlayerId)) || void 0 === Ps ? void 0 : Ps.name) && void 0 !== qs ? qs : null, bs = (gs = Ys) && Xs[gs] || null;
        var gs;
        if (this.setOwnsCrosshair(null !== bs), !this.element) return;
        const vs = as.getHeldGunInaccuracy(),
          Fs = null !== vs,
          zs = null !== bs && !this.sniperOverlay && as.isCrosshairShown();
        if (zs !== this.drawnVisible && (this.drawnVisible = zs, this.element.style.display = zs ? "block" : "none"), !zs) return;
        const ds = Fs ? function(ss) {
            return "launcher" === ss || "melee" === ss || "throwable" === ss ? "none" : "shotgun" === ss ? "cone" : "offset"
          }(bs) : "none",
          os = null !== vs && void 0 !== vs ? vs : 0;
        "cone" === ds ? this.drawCone(bs, this.coneRadiusVh(os, Ms) * this.gapPerVh, ss) : (this.coneDrawn = !1, this.draw(bs, "none" === ds ? 2 : this.offsetGap(os)));
        const Bs = !Fs && this.mouseDown;
        Bs !== this.drawnPressed && (this.drawnPressed = Bs, this.element.classList.toggle("Pressed", Bs))
      }
      dispose() {
        for (const ss of this.tokens) zs.l.unsubscribe(ss);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ss, Ms) {
        var qs, Ps;
        ss !== this.drawnFamily ? (this.drawnFamily = ss, this.drawnGap = Ms, this.element.innerHTML = function(ss, Ms) {
          return `<svg viewBox="0 0 64 64">${ts[ss](Ms).map(Gs).join("")}</svg>`
        }(ss, Ms), this.shapes = Array.from(null !== (qs = null === (Ps = this.element.firstElementChild) || void 0 === Ps ? void 0 : Ps.children) && void 0 !== qs ? qs : [])) : Ms !== this.drawnGap && (this.drawnGap = Ms, function(ss, Ms, qs) {
          const Ps = ts[Ms](qs);
          for (let as = 0; as < Ps.length; as++)
            for (const [Ms, qs] of Object.entries(Ps[as].attrs)) {
              const Ps = String(qs);
              ss[as].getAttribute(Ms) !== Ps && ss[as].setAttribute(Ms, Ps)
            }
        }(this.shapes, ss, Ms))
      }
      drawCone(ss, Ms, qs) {
        ss === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Ms - this.shownRadius) * (1 - Math.exp(-qs / 80)) : this.shownRadius = Ms, this.coneDrawn = !0, this.draw(ss, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ss, Ms) {
        if (!(Ms > 0)) return 1;
        const qs = ss * gs.j / 2;
        return Math.max(50 * Math.tan(qs) / Ms, 1)
      }
      offsetGap(ss) {
        const Ms = 2 + ((0, vs.f)(ss) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Ms) / 2)
      }
      setOwnsCrosshair(ss) {
        ss !== this.ownsCrosshair && (this.ownsCrosshair = ss, document.body.classList.toggle("FrontlineCustomCrosshair", ss))
      }
    }
    var Us = qs(1345),
      Qs = qs.n(Us),
      Ws = qs(39585),
      Es = qs(36604),
      cs = qs(1467),
      Ss = qs(1777),
      ps = qs(39622),
      Hs = qs(42644),
      Ks = qs(42412);
    const ns = "frontlineHudChanged",
      Is = "frontlineScoreboardChanged";
    class ks {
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
      BX(ss) {
        this.wire = ss, zs.l.ez(ns, ss, !0)
      }
      receiveScoreboard(ss) {
        const Ms = "scoreboard" === ss[0] ? (0, Ks.c)(ss[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ss,
          endsAt: Ms
        }, zs.l.ez(Is, this.scoreboard, !0)
      }
    }
    var xs = qs(1552);
    const Ls = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Ts(ss) {
      let {
        className: Ms,
        point: qs
      } = ss;
      const [Ps, as, Ys, bs, gs, vs] = qs;
      return (0, xs.jsxs)("div", {
        className: Qs()(Ms, `Owner-${as||"None"}`, `Leader-${bs||"None"}`, {
          Contested: gs,
          Here: vs
        }),
        children: [(0, xs.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Ps
        }), (0, xs.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Ys}%`
          }
        })]
      })
    }
    const ls = (0, as.memo)((function(ss) {
        let {
          points: Ms,
          markers: qs
        } = ss;
        const {
          t: Ps
        } = (0, cs.H)();
        return Ms ? (0, xs.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Ms.map((ss => {
            const [Ms, , , , , , , as] = ss;
            return (0, xs.jsxs)("div", {
              ref: qs.points.bindMarker(Ms),
              className: "FrontlinePointMarker",
              children: [(0, xs.jsx)(Ts, {
                className: "FrontlinePointMarkerTile",
                point: ss
              }), (0, xs.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [as && (0, xs.jsx)("span", {
                  className: Qs()("FrontlinePointMarkerHomeTurf", `Team-${as}`),
                  children: Ps("frontlineHud:homeTurf", {
                    team: Ps(Ls[as])
                  })
                }), (0, xs.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Ms)
          }))
        }) : null
      })),
      As = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      fs = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Rs(ss) {
      let {
        hud: Ms,
        crosshair: qs,
        damage: Ps,
        markers: as
      } = ss;
      const Ys = (0, Ss.i)(ns, Ms.getWire()),
        bs = (0, Ss.i)(Is, Ms.getScoreboard());
      return (0, xs.jsxs)(xs.Fragment, {
        children: [(0, xs.jsx)(Hs.b, {
          controller: Ps
        }), (0, xs.jsx)(ls, {
          points: "scoreboard" === bs.wire[0] ? bs.wire[6] : null,
          markers: as
        }), (0, xs.jsx)(Cs, {
          view: bs
        }), (0, xs.jsx)("div", {
          className: "FrontlineReticle",
          ref: qs.bindElement
        }), (0, xs.jsx)(Ws.g, {
          children: (0, xs.jsx)(ys, {
            wire: Ys
          })
        })]
      })
    }
    const ys = (0, as.memo)((function(ss) {
        let {
          wire: Ms
        } = ss;
        const {
          t: qs
        } = (0, cs.H)();
        if ("capture" === Ms[0]) {
          const [, ss, Ps, as, Ys, bs, gs] = Ms, vs = Math.round(as / 100 * 24);
          return (0, xs.jsxs)("div", {
            className: Qs()("FrontlinePlate", `Status-${Ps}`, `Leader-${Ys||"None"}`),
            children: [(0, xs.jsx)(us, {}), (0, xs.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, xs.jsx)("span", {
                className: "FrontlineObjective",
                children: ss
              }), (0, xs.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, xs.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: qs("frontlineHud:objective", {
                    point: ss,
                    friendly: bs,
                    enemy: gs
                  })
                }), (0, xs.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: qs(As[Ps])
                })]
              }), (0, xs.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(as).padStart(3, "0"), (0, xs.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, xs.jsx)(hs, {
              segments: 24,
              lit: vs
            })]
          })
        }
        if ("alert" === Ms[0]) {
          const [, ss, Ps, as] = Ms;
          return (0, xs.jsxs)("div", {
            className: Qs()("FrontlinePlate", "FrontlineAlert", `Tone-${as}`),
            children: [(0, xs.jsx)(us, {}), (0, xs.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: qs(fs[ss])
            }), (0, xs.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Ps
            })]
          })
        }
        return null
      })),
      Cs = (0, as.memo)((function(ss) {
        let {
          view: Ms
        } = ss;
        const {
          t: qs
        } = (0, cs.H)(), Ps = (0, as.useRef)(null), Ys = function(ss, Ms) {
          const [qs, Ps] = (0, as.useState)(!1);
          return (0, as.useLayoutEffect)((() => {
            const Ms = ss.current;
            if (!Ms) return;
            const qs = document.querySelector(`.${Es.e}`),
              as = document.querySelector(`.${Es.g}`),
              Ys = () => {
                var ss;
                const Ys = Ms.querySelector(".FrontlineTeamTrack"),
                  bs = (0, Fs.getRemInPx)(),
                  gs = Ms.getBoundingClientRect().width - 2 * (null !== (ss = null === Ys || void 0 === Ys ? void 0 : Ys.getBoundingClientRect().width) && void 0 !== ss ? ss : 0),
                  vs = window.innerWidth / 2,
                  zs = qs ? qs.getBoundingClientRect().right : 0,
                  Xs = as ? as.getBoundingClientRect().left : window.innerWidth,
                  ds = Math.min(vs - zs, Xs - vs) - Es.c - gs / 2,
                  os = ds < 6 * bs,
                  Bs = os ? (window.innerWidth - gs) / 2 - Es.c : ds;
                Ms.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Bs,14*bs)))}px`), Ps(os)
              };
            Ys();
            const bs = new ResizeObserver(Ys);
            for (const ss of [Ms, qs, as]) ss && bs.observe(ss);
            return window.addEventListener("resize", Ys), () => {
              bs.disconnect(), window.removeEventListener("resize", Ys)
            }
          }), [ss, Ms]), qs
        }(Ps, "scoreboard" === Ms.wire[0]);
        if ("scoreboard" !== Ms.wire[0]) return null;
        const [, bs, gs, vs, zs, , Xs] = Ms.wire, ds = "Red" === bs ? "Blue" : "Red";
        return (0, xs.jsxs)("div", {
          className: Qs()("FrontlineScoreboardContainer", {
            Below: Ys
          }),
          children: [(0, xs.jsxs)("div", {
            ref: Ps,
            className: "FrontlineScoreboard",
            children: [(0, xs.jsx)(us, {}), (0, xs.jsx)(es, {
              team: bs,
              tickets: gs,
              goal: zs,
              side: "Friendly"
            }), (0, xs.jsx)("div", {
              className: "FrontlinePoints",
              children: Xs.map((ss => (0, xs.jsx)(Ts, {
                className: "FrontlinePoint",
                point: ss
              }, ss[0])))
            }), (0, xs.jsx)(es, {
              team: ds,
              tickets: vs,
              goal: zs,
              side: "Enemy"
            })]
          }), (0, xs.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, xs.jsx)(Ns, {
              endsAt: Ms.endsAt
            }), (0, xs.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: qs("frontlineHud:ticketGoal", {
                goal: zs
              })
            })]
          })]
        })
      }));

    function es(ss) {
      let {
        team: Ms,
        tickets: qs,
        goal: Ps,
        side: as
      } = ss;
      const {
        t: Ys
      } = (0, cs.H)(), bs = String(qs).padStart(3, "0"), gs = bs.search(/[1-9]/), vs = -1 === gs ? bs : bs.slice(0, gs), Fs = Math.min(20, Math.floor(qs / Ps * 20));
      return (0, xs.jsxs)("div", {
        className: Qs()("FrontlineTeamScore", as, `Team-${Ms}`),
        children: [(0, xs.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, xs.jsx)("span", {
            className: "Lead",
            children: vs
          }), -1 !== gs && bs.slice(gs)]
        }), (0, xs.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, xs.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Ys(Ls[Ms])
          }), (0, xs.jsx)(hs, {
            segments: 20,
            lit: Fs
          })]
        })]
      })
    }

    function hs(ss) {
      let {
        segments: Ms,
        lit: qs
      } = ss;
      return (0, xs.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Ms
        }, ((ss, Ms) => (0, xs.jsx)("i", {
          className: Qs()({
            Lit: Ms < qs
          })
        }, Ms)))
      })
    }

    function Ns(ss) {
      let {
        endsAt: Ms
      } = ss;
      const qs = (0, ps.l)(Ms);
      return (0, xs.jsx)("div", {
        className: Qs()("FrontlineClock", {
          Urgent: qs <= 60
        }),
        children: (0, ps.d)(qs)
      })
    }

    function us() {
      return (0, xs.jsxs)(xs.Fragment, {
        children: [(0, xs.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, xs.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Vs = qs(42648);
    class ws {
      constructor(ss) {
        this.hud = ss, this.points = new Vs.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ss, Ms) {
        this.points.setRender(ss);
        const qs = this.hud.getScoreboard().wire;
        if ("scoreboard" === qs[0] && this.points.hasMarkers())
          for (const [Ps, , , , , , as] of qs[6]) as && this.points.update(Ps, as[0], as[1] + 2.5, as[2], Ms)
      }
    }
    var rs = qs(8138),
      ms = qs(4132);
    const sM = "frontlineRoundEndChanged";
    class MM {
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
      BX(ss) {
        const Ms = "roundEnd" === ss[0] ? performance.now() + ss[5] : 0;
        this.view = {
          wire: ss,
          key: this.view.key + 1,
          endsAt: Ms
        }, zs.l.ez(sM, this.view, !0)
      }
    }
    var qM = qs(3541);
    const PM = (0, as.lazy)((() => (0, ms.b)(Promise.all([qs.e(293), qs.e(247)]).then((() => qs(56669))), (ss => ss.FrontlineMvpLineup)))),
      aM = [4800, 4e3, 3200],
      YM = [1, 0, 2],
      bM = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      gM = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function vM(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, Ss.i)(sM, Ms.getView()),
        Ps = (0, ps.h)(qs.endsAt);
      return "roundEnd" !== qs.wire[0] || 1e3 * Ps < -2e3 ? null : (0, xs.jsx)(FM, {
        wire: qs.wire,
        secondsLeft: Math.max(0, Math.ceil(Ps))
      }, qs.key)
    }
    const FM = (0, as.memo)((function(ss) {
      let {
        wire: Ms,
        secondsLeft: qs
      } = ss;
      const {
        t: Ys
      } = (0, cs.H)();
      (0, as.useEffect)((() => (0, qM.c)()), []);
      const [, bs, gs, vs, Fs, , zs, Xs] = Ms, ds = (0, as.useMemo)((() => YM.filter((ss => ss < Xs.length))), [Xs]), os = (0, as.useMemo)((() => ds.map((ss => {
        const [, , , , , Ms, qs] = Xs[ss];
        return {
          cosmetics: Ps.map(((ss, qs) => [ss, Ms[qs]])),
          size: 0 === ss ? 1.15 : .85,
          heldGun: {
            name: qs,
            aimed: 0 === ss
          },
          showAfterMs: aM[ss]
        }
      }))), [Xs, ds]);
      return (0, xs.jsxs)("div", {
        className: Qs()("FrontlineRoundEnd", `Result-${bs}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, xs.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, xs.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, xs.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, xs.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, xs.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Bs = Ys(bM[bs]), /\p{Script=Arabic}/u.test(Bs) ? [Bs] : (0, rs.c)(Bs)).map(((ss, Ms) => (0, xs.jsx)("span", {
              style: {
                "--letter": Ms
              },
              children: ss
            }, Ms)))]
          }), (0, xs.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [gs && "victory" === bs && (0, xs.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Ys("frontlineRoundEnd:comeback")
            }), (0, xs.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, xs.jsx)("b", {
                className: "Friendly",
                children: vs
              }), " \u2013 ", (0, xs.jsx)("b", {
                className: "Enemy",
                children: Fs
              })]
            })]
          })]
        }), ds.length > 0 && (0, xs.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": ds.length
          },
          children: [(0, xs.jsx)(as.Suspense, {
            fallback: null,
            children: (0, xs.jsx)(PM, {
              className: "FrontlineRoundEndLineup",
              players: os
            })
          }), ds.map((ss => (0, xs.jsx)(zM, {
            mvp: Xs[ss],
            place: ss
          }, ss)))]
        }), (0, xs.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Ys("frontlineRoundEnd:nextFront", {
            map: zs,
            seconds: String(qs)
          })
        })]
      });
      var Bs
    }));

    function zM(ss) {
      let {
        mvp: Ms,
        place: qs
      } = ss;
      const {
        t: Ps
      } = (0, cs.H)(), [as, Ys, bs, gs, vs] = Ms, [Fs, zs] = Ps(function(ss, Ms) {
        return 1 === Ms && "damage" !== ss ? `frontlineRoundEnd:${ss}One` : `frontlineRoundEnd:${ss}`
      }(bs, gs), {
        name: "\0",
        count: gs.toLocaleString()
      }).split("\0");
      return (0, xs.jsxs)("div", {
        className: Qs()("FrontlineMvpCard", `Place-${qs+1}`, `Team-${Ys}`),
        style: {
          "--revealMs": `${aM[qs]}ms`
        },
        children: [(0, xs.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, xs.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, xs.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Ps(gM[qs])
        }), (0, xs.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Fs, (0, xs.jsx)("span", {
            className: "FrontlineMvpName",
            children: as
          }), zs]
        }), (0, xs.jsx)("div", {
          className: "FrontlineMvpKit",
          children: vs
        })]
      })
    }
    const XM = function(ss, Ms, qs, Ps) {
      let {
        localPlayerId: gs
      } = Ps;
      const vs = new ks,
        Fs = new MM;
      let zs = null,
        Xs = null,
        ds = null,
        os = null,
        Bs = null,
        Os = [!1, !1];
      const is = () => {
        var ss, Ms;
        const [qs, Ps] = Os;
        null === (ss = Xs) || void 0 === ss || ss.WU(!qs), null === (Ms = ds) || void 0 === Ms || Ms.WU(!Ps)
      };
      return {
        onCreate: ss => {
          zs = ss, Xs = new Zs(ss, gs), ds = new bs.e(ss, gs), os = new ws(vs), is(), Bs = (0, Ys.L)((0, as.createElement)(as.Fragment, null, (0, as.createElement)(Rs, {
            hud: vs,
            crosshair: Xs,
            damage: ds,
            markers: os
          }), (0, as.createElement)(vM, {
            controller: Fs
          })))
        },
        onClose: () => {
          var ss, Ms, qs, Ps;
          null === (ss = Bs) || void 0 === ss || ss(), null === (Ms = Xs) || void 0 === Ms || Ms.dispose(), Xs = null, null === (qs = ds) || void 0 === qs || qs.dispose(), ds = null, null === (Ps = os) || void 0 === Ps || Ps.points.dispose(), os = null, zs = null
        },
        onAfterRender: (ss, Ms) => {
          var qs, Ps, as, Ys, bs;
          null === (qs = Xs) || void 0 === qs || qs.frame(ss, Ms.tanHalfFovY), null === (Ps = ds) || void 0 === Ps || Ps.frame(Ms.cameraHeading), null === (as = os) || void 0 === as || as.frame(Ms, null !== (Ys = null === (bs = zs) || void 0 === bs ? void 0 : bs.getPositionView(gs)) && void 0 !== Ys ? Ys : null)
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          "frontlineHud" === ss ? vs.BX(Ms) : "frontlineScoreboard" === ss ? vs.receiveScoreboard(Ms) : "frontlineRoundEnd" === ss ? Fs.BX(Ms) : "frontlinePrefs" === ss && (Os = Ms, is())
        }
      }
    }
  },
  42644: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(60),
      as = qs(1552);
    const Ys = (0, Ps.memo)((function(ss) {
      let {
        controller: Ms
      } = ss;
      return (0, as.jsxs)("div", {
        className: "DamageFeedback",
        ref: Ms.bindElement,
        children: [(0, as.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, as.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, as.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42637: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs
    });
    var Ps = qs(28);
    const as = "DamageFeedbackArcsShown",
      Ys = .45,
      bs = .2;
    class gs {
      constructor(ss, Ms) {
        let {
          arcs: qs = !0,
          edgeGlow: as = !0,
          lowHealthShade: Ys = !0,
          enabled: bs = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = Ms, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.MY = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
          var Ms, qs;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== Ms ? Ms : null, this.arcLayer = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== qs ? qs : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: qs,
          edgeGlow: as,
          lowHealthShade: Ys
        }, this.enabled = bs, this.token = Ps.l.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: Ms,
            ma: qs
          } = ss;
          this.onHurt(Ms, qs)
        })), this.syncHealth(), this.showCustomDamage()
      }
      WU(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const Ms of this.arcs) this.drawArcAngle(Ms)
      }
      dispose() {
        Ps.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(as)
      }
      showCustomDamage() {
        document.body.classList.toggle(as, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ss = this.api.getClientOption(this.localPlayerId, "_health"),
          Ms = this.api.getClientOption(this.localPlayerId, "_shield"),
          qs = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ss, this.readHealth) && Object.is(Ms, this.readShield) && Object.is(qs, this.readMaxHealth)) return;
        if (this.readHealth = ss, this.readShield = Ms, this.readMaxHealth = qs, null === ss || void 0 === ss || !qs) return this.lastHealthPool = null, this.maxHealth = null, this.MY = 1, this.dead = !1, void this.drawLow();
        const Ps = ss + (null !== Ms && void 0 !== Ms ? Ms : 0);
        if (null !== this.lastHealthPool && Ps < this.lastHealthPool) {
          const ss = performance.now(),
            Ms = (this.lastHealthPool - Ps) / qs;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Ms,
            at: this.lastDrop.at
          } : {
            frac: Ms,
            at: ss
          }
        }
        this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ps, this.maxHealth = qs, this.MY = ss > 0 ? ss / qs : 1, this.drawLow()
      }
      onHurt(ss, Ms) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const qs = Math.min(1, this.takeDamageFrac(Ms) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, qs), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * qs)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Ms
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Ms
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = Fs((Ys - this.MY) / .25),
          Ms = Fs((bs - this.MY) / .15000000000000002),
          qs = this.MY < Ys;
        this.lowLayer.classList.toggle("Active", qs), this.lowLayer.classList.toggle("Critical", this.MY < bs), this.lowLayer.style.opacity = String(qs ? .55 + .3 * ss + .15 * Ms : 0)
      }
      showArc(ss, Ms) {
        var qs, Ps;
        if (!this.arcLayer) return;
        let as = this.arcs.find((Ms => vs(Ms.direction, ss) < .6));
        if (!as) {
          const Ms = document.createElement("div");
          Ms.className = "DamageFeedbackArc", Ms.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Ms), as = {
            element: Ms,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(as)
        }
        as.direction = ss, this.drawArcAngle(as);
        const Ys = as.fade ? Number(getComputedStyle(as.element).opacity) : 0;
        null === (qs = as.fade) || void 0 === qs || qs.cancel(), null === (Ps = as.pop) || void 0 === Ps || Ps.cancel(), as.element.style.opacity = "1";
        const bs = as.element.animate([{
          opacity: Ys
        }, {
          opacity: 1
        }], 144);
        as.fade = bs, as.pop = as.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Ms
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const gs = as;
        bs.onfinish = () => {
          if (gs.fade !== bs) return;
          const ss = gs.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = bs.startTime, gs.fade = ss, ss.onfinish = () => {
            gs.fade === ss && (gs.element.remove(), zs(this.arcs, gs))
          }
        }
      }
      drawArcAngle(ss) {
        const Ms = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(Ms - ss.drawnAngle) > .005) && (ss.drawnAngle = Ms, ss.element.style.rotate = `${Ms}rad`)
      }
      flashEdge(ss, Ms) {
        var qs, Ps, as;
        if (!this.root) return;
        let Ys = this.flashes.find((Ms => null === Ms.angle || null === ss ? Ms.angle === ss : vs(Ms.angle, ss) < .5));
        if (!Ys) {
          const Ms = document.createElement("div");
          Ms.className = "DamageFeedbackFlash";
          const qs = Ms.appendChild(document.createElement("div"));
          qs.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Ms, this.arcLayer), Ys = {
            element: Ms,
            glow: qs,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(Ys)
        }
        const bs = null === (qs = Ys.animation) || void 0 === qs || null === (Ps = qs.effect) || void 0 === Ps ? void 0 : Ps.getComputedTiming().progress,
          gs = null === bs || void 0 === bs ? 0 : Ys.level * (1 - bs);
        Ys.level = Math.min(1, Math.max(Ms, gs + .6 * Ms)), Ys.angle = ss;
        const {
          x: Fs,
          y: Xs,
          rx: ds,
          ry: os
        } = function(ss, Ms) {
          const qs = window.innerWidth,
            Ps = window.innerHeight;
          if (null === ss) return {
            x: qs / 2,
            y: Ps / 2,
            rx: 0,
            ry: 0
          };
          const as = Math.sin(ss),
            Ys = -Math.cos(ss),
            bs = qs / 2 / Math.max(1e-6, Math.abs(as)),
            gs = Ps / 2 / Math.max(1e-6, Math.abs(Ys)),
            vs = Math.min(bs, gs),
            Fs = Math.round(qs / 2 + as * vs),
            zs = Math.round(Ps / 2 + Ys * vs),
            Xs = Ps / 100 * (.85 + .25 * Ms),
            ds = bs <= gs,
            os = Math.round((ds ? 30 : 74) * Xs),
            Bs = Math.round((ds ? 58 : 26) * Xs);
          return {
            x: Fs,
            y: zs,
            rx: os,
            ry: Bs
          }
        }(ss, Ys.level), {
          style: Bs
        } = Ys.glow;
        Ys.glow.classList.toggle("Everywhere", null === ss), Bs.setProperty("--glowX", `${Fs}px`), Bs.setProperty("--glowY", `${Xs}px`), Bs.setProperty("--glowRx", `${ds}px`), Bs.setProperty("--glowRy", `${os}px`), Ys.element.style.transformOrigin = `${Fs}px ${Xs}px`, null === (as = Ys.animation) || void 0 === as || as.cancel();
        const Os = Ys.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Ys.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Ys.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Ys.level
        });
        Ys.animation = Os;
        const is = Ys;
        Os.onfinish = () => {
          is.animation === Os && (is.element.remove(), zs(this.flashes, is))
        }
      }
      clearHits() {
        for (const Ps of this.arcs) {
          var ss, Ms;
          null === (ss = Ps.fade) || void 0 === ss || ss.cancel(), Ps.fade = null, null === (Ms = Ps.pop) || void 0 === Ms || Ms.cancel(), Ps.element.remove()
        }
        this.arcs.length = 0;
        for (const Ps of this.flashes) {
          var qs;
          null === (qs = Ps.animation) || void 0 === qs || qs.cancel(), Ps.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function vs(ss, Ms) {
      return Math.abs(Math.atan2(Math.sin(ss - Ms), Math.cos(ss - Ms)))
    }

    function Fs(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function zs(ss, Ms) {
      const qs = ss.indexOf(Ms); - 1 !== qs && ss.splice(qs, 1)
    }
  },
  39587: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys
    });
    var Ps = qs(60);
    class as {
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

    function Ys(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }
  },
  8138: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    const Ps = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function as(ss) {
      return null === Ps ? Array.from(ss) : Array.from(Ps.segment(ss), (ss => {
        let {
          segment: Ms
        } = ss;
        return Ms
      }))
    }
  },
  41551: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss) {
      let Ms = Ps.get(ss);
      return Ms || (Ms = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ps.set(ss, Ms)), Ms
    }

    function Ys(ss, Ms) {
      const qs = as(ss);
      qs.hidden !== Ms && (qs.hidden = Ms, ss.hidden = Ms)
    }

    function bs(ss, Ms, qs) {
      const Ps = as(ss);
      Ps.x === Ms && Ps.y === qs || (Ps.x = Ms, Ps.y = qs, ss.style.translate = `${Ms}vw ${qs}vh`)
    }
  },
  40030: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    const Ps = {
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