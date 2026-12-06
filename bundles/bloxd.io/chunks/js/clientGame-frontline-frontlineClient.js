export const id = 20;
export const ids = [20, 34];
export const modules = {
  39694: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ws,
      g: () => qs,
      k: () => As,
      o: () => Ds,
      s: () => Xs,
      u: () => Ms
    });
    var ks = ts(36505),
      os = ts(3865),
      Es = ts(3873),
      Ps = ts(10901),
      Os = ts(1762),
      zs = ts(39702),
      hs = ts(49),
      ps = ts(66),
      xs = ts(1516);

    function Ds() {
      var ss;
      return (0, Os.g)(os.i, (0, os.E)()), (0, xs.jsx)(xs.Fragment, {
        children: null === (ss = (0, os.E)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function qs(ss) {
      var Cs;
      let {
        show: ts
      } = ss;
      (0, Os.g)(os.i, (0, os.E)());
      const zs = null === (Cs = (0, os.E)()) || void 0 === Cs ? void 0 : Cs.menu;
      return (0, hs.useEffect)((() => {
        var ss;
        ts || (null === zs || void 0 === zs || null === (ss = zs.onClose) || void 0 === ss || ss.call(zs), (0, Es.p)())
      }), [ts, zs]), (0, hs.useEffect)((() => ts ? (0, Ps.g)(Es.B, Es.f) : void 0), [ts]), (0, xs.jsx)(ks.b, {
        showing: ts,
        globallyUniqueKey: "clientGameMenu",
        children: null === zs || void 0 === zs ? void 0 : zs.content
      })
    }
    const fs = new Map;

    function Hs(ss) {
      let Cs = fs.get(ss);
      return Cs || (Cs = new zs.c, fs.set(ss, Cs)), Cs
    }

    function Ts(ss) {
      let {
        placement: Cs = "bottom"
      } = ss;
      const ts = (0, hs.useRef)(null);
      return (0, hs.useLayoutEffect)((() => Hs(Cs).claim(ts.current)), [Cs]), (0, xs.jsx)("div", {
        ref: ts,
        id: `clientGameHud-${Cs}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, zs.d)(Hs(ss))
    }

    function ws(ss) {
      let {
        children: Cs,
        placement: ts = "bottom"
      } = ss;
      const ks = Ms(ts);
      return ks ? (0, ps.createPortal)(Cs, ks) : null
    }
    const Xs = new zs.c;

    function As() {
      const ss = (0, zs.d)(Xs);
      return (0, xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, xs.jsx)(Ts, {
          placement: "topCentre"
        })
      })
    }
  },
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  36715: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => zs,
      f: () => hs,
      j: () => ps,
      l: () => Hs
    });
    var ks = ts(49),
      os = ts(5037),
      Es = ts(3959),
      Ps = ts(14);
    const Os = 8,
      zs = "InGameHeaderContainer",
      hs = "TopRightElements";

    function ps(ss) {
      const [Cs] = (0, os.b)(), [ts, Es] = (0, ks.useState)(!1);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const Cs = document.querySelector(`.${zs}`),
          ts = document.querySelector(`.${hs}`),
          ks = () => {
            const ks = ss.getBoundingClientRect(),
              os = Cs ? Cs.getBoundingClientRect().right : 0,
              Ps = ts ? ts.getBoundingClientRect().left : window.innerWidth,
              zs = ks.left < os + Os,
              hs = ks.right > Ps - Os;
            Es(zs || hs)
          };
        ks();
        const os = new ResizeObserver(ks);
        return os.observe(ss), Cs && os.observe(Cs), ts && os.observe(ts), () => {
          os.disconnect()
        }
      }), [ss, Cs]), ts
    }
    const xs = `.InGameUi .${zs}`,
      Ds = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      qs = 1e3,
      fs = {
        top: null,
        bottom: null
      };

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [os, zs] = (0, ks.useState)(fs), hs = (0, ks.useRef)(null);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const ks = new ResizeObserver((() => {
          fs()
        }));
        ks.observe(ss), Cs && Cs !== ss && ks.observe(Cs);
        let os = [];

        function ps(ss, Cs) {
          zs((ts => ts.top === ss && ts.bottom === Cs ? ts : {
            top: ss,
            bottom: Cs
          }))
        }

        function fs() {
          var Es, Ps, zs;
          const hs = ss.getBoundingClientRect(),
            qs = Math.ceil(hs.bottom),
            fs = function() {
              const ss = Ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Cs of ss) os.includes(Cs) || ks.observe(Cs);
              for (const Cs of os) ss.includes(Cs) || ks.unobserve(Cs);
              return os = ss, ss
            }(),
            Hs = fs.filter((ss => {
              const Cs = ss.getBoundingClientRect();
              return Cs.width > 0 && Cs.height > 0 && hs.left < Cs.right + Os && hs.right > Cs.left - Os
            }));
          if (0 === Hs.length && !ts) return void ps(null, qs);
          const Ts = fs.find((ss => ss.matches(xs))),
            Ms = Math.max(null !== (Es = null === Ts || void 0 === Ts ? void 0 : Ts.getBoundingClientRect().bottom) && void 0 !== Es ? Es : 0, ...Hs.map((ss => ss.getBoundingClientRect().bottom))),
            ws = null !== (Ps = null === Cs || void 0 === Cs || null === (zs = Cs.offsetParent) || void 0 === zs ? void 0 : zs.getBoundingClientRect().top) && void 0 !== Ps ? Ps : 0;
          ps(Math.ceil(Ms + Os / 2) - Math.round(ws), qs)
        }
        hs.current = fs;
        const Hs = setInterval(fs, qs);
        fs(), window.addEventListener("resize", fs);
        const Ts = (0, Ps.l)(Es.g, fs);
        return () => {
          hs.current = null, ks.disconnect(), clearInterval(Hs), window.removeEventListener("resize", fs), Ts()
        }
      }), [ss, Cs, ts]), (0, ks.useLayoutEffect)((() => {
        var ss;
        null === (ss = hs.current) || void 0 === ss || ss.call(hs)
      }), [os.top]), os
    }
  },
  39738: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      i: () => os,
      l: () => Es
    });
    var ks = ts(49);

    function os(ss) {
      return Os(ss, zs)
    }

    function Es(ss) {
      return Os(ss, hs)
    }

    function Ps(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Os(ss, Cs) {
      const [, ts] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        if (0 === ss) return;
        const ks = window.setInterval((() => {
          const ks = Cs(ss);
          ts((Cs => (null === Cs || void 0 === Cs ? void 0 : Cs.endsAt) === ss && Cs.value === ks ? Cs : {
            endsAt: ss,
            value: ks
          }))
        }), 250);
        return () => {
          window.clearInterval(ks)
        }
      }), [ss, Cs]), Cs(ss)
    }

    function zs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function hs(ss) {
      return Math.max(0, Math.ceil(zs(ss)))
    }
  },
  39780: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    const ks = [{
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

    function os(ss, Cs, ts) {
      const os = Math.abs(ss - Cs),
        Es = Date.now() - ts;
      for (const Ps of ks)
        if (ss < Ps.maxDist) return os >= Ps.hardUpdateDist || Es > Ps.timeBetweenSoftChecks && os >= Ps.softUpdateDist;
      return !1
    }
  },
  10901: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    let ks = null;
    const os = function(ss) {
        const Cs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ks = Cs, () => {
          ks === Cs && (ks = null)
        }
      },
      Es = () => {
        var ss;
        return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
      }
  },
  41683: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      var ks;
      const {
        width: os,
        height: Es
      } = ts, Ps = null !== (ks = ss.text) && void 0 !== ks ? ks : ss, Os = (Ps.x / 100 - .5) * os, zs = (Ps.y / 100 - .5) * Es, hs = os / 2 - Cs.x;
      if (null !== ss.text && Math.abs(Os) <= hs && zs >= Cs.top - Es / 2 && zs <= Es / 2 - Cs.bottom) return {
        x: Ps.x,
        y: Ps.y
      };
      const ps = Math.min(0 === Os ? 1 / 0 : hs / Math.abs(Os), zs > 0 ? (Es / 2 - Cs.bottom) / zs : zs < 0 ? (Cs.top - Es / 2) / zs : 1 / 0);
      return !Number.isFinite(ps) || ps < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Os * ps / os * 100,
        y: 50 + zs * ps / Es * 100
      }
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  42483: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    const ks = 1e3;

    function os(ss, Cs) {
      const ts = performance.now() + ss;
      return 0 !== Cs && Math.abs(ts - Cs) < ks ? Cs : ts
    }
  },
  42736: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs
    });
    var ks = ts(39780),
      os = ts(1428),
      Es = ts(1464),
      Ps = ts(41629),
      Os = ts(41683);
    class zs {
      constructor(ss, Cs) {
        var ts;
        this.classes = ss, this.distanceKey = Cs, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Nf = !1, this.lV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.lV), null === (ts = window.visualViewport) || void 0 === ts || ts.addEventListener("resize", this.lV)
      }
      bindMarker(ss) {
        const Cs = this.refs.get(ss);
        if (Cs) return Cs;
        const ts = Cs => {
          var ks;
          null === (ks = this.markers.get(ss)) || void 0 === ks || ks.stopObserving(), this.markers.delete(ss), Cs && !this.Nf ? (this.markers.set(ss, this.mount(Cs)), this.refs.set(ss, ts)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, ts), ts
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, Cs, ts, ks, os) {
        const Es = this.markers.get(ss);
        Es && (Es.target ??= [0, 0, 0], Es.target[0] = Cs, Es.target[1] = ts, Es.target[2] = ks, this.place(Es), this.Ot(Es, os && Math.hypot(Cs - os[0], ts - os[1], ks - os[2])))
      }
      toggleClass(ss, Cs, ts) {
        var ks;
        null === (ks = this.markers.get(ss)) || void 0 === ks || ks.root.classList.toggle(Cs, ts)
      }
      dispose() {
        var ss;
        this.Nf = !0, window.removeEventListener("resize", this.lV), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.lV);
        for (const Cs of this.markers.values()) Cs.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: Cs,
          viewport: ts
        } = this;
        if (!Cs || !ss.target) return;
        const ks = (50 - Cs.screenBandPct.y) / 100 * ts.height,
          os = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + ks
          },
          Es = Cs.projectWorldPosToViewport(ss.target),
          zs = null !== Es && void 0 !== Es ? Es : Cs.projectWorldPosToScreenPos(ss.target),
          hs = (0, Os.b)({
            x: zs.x,
            y: zs.y,
            text: Es
          }, os, ts);
        (0, Ps.d)(ss.root, Math.round(100 * hs.x) / 100, Math.round(100 * hs.y) / 100)
      }
      Ot(ss, Cs) {
        if (null === Cs) return void(null !== ss.metres && (ss.metres = null, ss.distance.textContent = ""));
        const ts = Date.now();
        (null === ss.metres || (0, ks.b)(Cs, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(Cs), ss.metresShownAt = ts, ss.distance.textContent = (0, os.z)(Es.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ss.metres)
        }))
      }
      mount(ss) {
        const Cs = {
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
          ts = ss.querySelector(`.${this.classes.labels}`),
          ks = new ResizeObserver((() => {
            Cs.halfSize = {
              width: Math.max(ss.offsetWidth, ts.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, Cs.labelsBelow = ts.offsetTop + ts.offsetHeight - ss.offsetHeight, this.place(Cs)
          }));
        return ks.observe(ss, {
          box: "border-box"
        }), ks.observe(ts, {
          box: "border-box"
        }), Cs.stopObserving = () => {
          ks.disconnect()
        }, Cs
      }
    }
  },
  42719: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => xC
    });
    const ks = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var os = ts(49),
      Es = ts(3865),
      Ps = ts(42724),
      Os = ts(40113),
      zs = ts(39754),
      hs = ts(2083),
      ps = ts(14);
    const xs = {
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
    const Ds = 32;

    function qs(ss, Cs, ts, ks) {
      return {
        tag: "line",
        attrs: {
          x1: ss,
          y1: Cs,
          x2: ts,
          y2: ks,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function fs(ss) {
      return {
        tag: "circle",
        attrs: {
          cx: Ds,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ds,
          r: ss,
          class: "Fill"
        }
      }
    }

    function Hs(ss, Cs) {
      return {
        tag: "path",
        attrs: {
          d: ss,
          "stroke-width": Cs
        }
      }
    }

    function Ts(ss, Cs, ts) {
      return {
        tag: "circle",
        attrs: {
          cx: Ds,
          cy: Ds,
          r: ss,
          "stroke-width": Cs,
          class: ts
        }
      }
    }

    function Ms(ss, Cs, ts) {
      return {
        tag: "text",
        attrs: {
          x: ss,
          y: Cs,
          class: "Fill Label"
        },
        text: ts
      }
    }
    const ws = {
      pistol: ss => [qs(Ds, Ds - ss - 5, Ds, Ds - ss), qs(Ds - ss - 5, Ds, Ds - ss, Ds), qs(Ds + ss, Ds, Ds + ss + 5, Ds), fs(1.4)],
      rifle: ss => [qs(Ds, Ds - ss - 8, Ds, Ds - ss), qs(Ds, Ds + ss, Ds, Ds + ss + 8), qs(Ds - ss - 8, Ds, Ds - ss, Ds), qs(Ds + ss, Ds, Ds + ss + 8, Ds), fs(1)],
      smg: ss => {
        const Cs = Math.PI / 2,
          ts = [];
        for (let Ps = 0; Ps < 4; Ps++) ts.push((os = Ps * Cs + .35, Es = (Ps + 1) * Cs - .35, Hs(`M${Ds+(ks=6+ss)*Math.cos(os)} ${Ds+ks*Math.sin(os)} A${ks} ${ks} 0 0 1 ${Ds+ks*Math.cos(Es)} ${Ds+ks*Math.sin(Es)}`, 2)));
        var ks, os, Es;
        return [...ts, fs(1.4)]
      },
      shotgun: ss => [Ts(ss, 3, "Ring Outline"), Ts(ss, 1.5, "Ring")],
      marksman: ss => [Hs(`M${26-ss/2} ${39+ss/2} L32 33 L${38+ss/2} ${39+ss/2}`, 2), qs(14 - ss, Ds, 24 - ss, Ds, 1.5), qs(40 + ss, Ds, 50 + ss, Ds, 1.5), qs(14 - ss, 30, 14 - ss, 34, 1.5), qs(50 + ss, 30, 50 + ss, 34, 1.5)],
      machineGun: ss => {
        const Cs = 10 + ss,
          ts = [];
        for (const [ks, os] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) ts.push(Hs(`M${Ds+ks*Cs} ${Ds+os*(Cs-5)} L${Ds+ks*Cs} ${Ds+os*Cs} L${Ds+ks*(Cs-5)} ${Ds+os*Cs}`, 2));
        return [...ts, qs(Ds, 28, Ds, 36, 1.5), qs(28, Ds, 36, Ds, 1.5)]
      },
      launcher: () => [qs(14, 30, 50, 30, 1.5), qs(Ds, 24, Ds, 52, 1.5), qs(28, 38, 36, 38, 1.5), qs(29, 44, 35, 44, 1.5), qs(30, 50, 34, 50, 1.5), Ms(38, 40, "100"), Ms(37, 46, "200"), fs(1.4, 30)],
      melee: () => [Hs("M32 26 L38 32 L32 38 L26 32 Z", 1.5), fs(1.2)],
      throwable: () => [fs(1.6)]
    };

    function Xs(ss) {
      let {
        tag: Cs,
        attrs: ts,
        text: ks
      } = ss, os = `<${Cs}`;
      for (const [Es, Ps] of Object.entries(ts)) os += ` ${Es}="${Ps}"`;
      return void 0 === ks ? `${os}/>` : `${os}>${ks}</${Cs}>`
    }
    class As {
      constructor(ss, Cs) {
        this.api = ss, this.localPlayerId = Cs, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ss => {
          this.element = ss, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ss && !this.enabled && (ss.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, hs.getRemInPx)()))
        }, this.tokens = [ps.j.subscribe("aimingOverlay", (ss => {
          this.sniperOverlay = "sniper" === ss
        })), ps.j.subscribe("mouseState", (ss => {
          let {
            isDown: Cs
          } = ss;
          this.mouseDown = Cs
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      wG(ss) {
        ss !== this.enabled && (this.enabled = ss, this.drawnVisible = null, ss || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ss, Cs) {
        var ts, ks;
        if (!this.enabled) return;
        const {
          api: os
        } = this, Es = os.isAlive(this.localPlayerId) && null !== (ts = null === (ks = os.LEs(this.localPlayerId)) || void 0 === ks ? void 0 : ks.name) && void 0 !== ts ? ts : null, Ps = (Os = Es) && xs[Os] || null;
        var Os;
        if (this.setOwnsCrosshair(null !== Ps), !this.element) return;
        const zs = os.getHeldGunInaccuracy(),
          hs = null !== zs,
          ps = null !== Ps && !this.sniperOverlay && os.isCrosshairShown();
        if (ps !== this.drawnVisible && (this.drawnVisible = ps, this.element.style.display = ps ? "block" : "none"), !ps) return;
        const Ds = hs ? function(ss) {
            return "launcher" === ss || "melee" === ss || "throwable" === ss ? "none" : "shotgun" === ss ? "cone" : "offset"
          }(Ps) : "none",
          qs = null !== zs && void 0 !== zs ? zs : 0;
        "cone" === Ds ? this.drawCone(Ps, this.coneRadiusVh(qs, Cs) * this.gapPerVh, ss) : (this.coneDrawn = !1, this.draw(Ps, "none" === Ds ? 2 : this.offsetGap(qs)));
        const fs = !hs && this.mouseDown;
        fs !== this.drawnPressed && (this.drawnPressed = fs, this.element.classList.toggle("Pressed", fs))
      }
      dispose() {
        for (const ss of this.tokens) ps.j.unsubscribe(ss);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ss, Cs) {
        var ts, ks;
        ss !== this.drawnFamily ? (this.drawnFamily = ss, this.drawnGap = Cs, this.element.innerHTML = function(ss, Cs) {
          return `<svg viewBox="0 0 64 64">${ws[ss](Cs).map(Xs).join("")}</svg>`
        }(ss, Cs), this.shapes = Array.from(null !== (ts = null === (ks = this.element.firstElementChild) || void 0 === ks ? void 0 : ks.children) && void 0 !== ts ? ts : [])) : Cs !== this.drawnGap && (this.drawnGap = Cs, function(ss, Cs, ts) {
          const ks = ws[Cs](ts);
          for (let os = 0; os < ks.length; os++)
            for (const [Cs, ts] of Object.entries(ks[os].attrs)) {
              const ks = String(ts);
              ss[os].getAttribute(Cs) !== ks && ss[os].setAttribute(Cs, ks)
            }
        }(this.shapes, ss, Cs))
      }
      drawCone(ss, Cs, ts) {
        ss === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Cs - this.shownRadius) * (1 - Math.exp(-ts / 80)) : this.shownRadius = Cs, this.coneDrawn = !0, this.draw(ss, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ss, Cs) {
        if (!(Cs > 0)) return 1;
        const ts = ss * Os.i / 2;
        return Math.max(50 * Math.tan(ts) / Cs, 1)
      }
      offsetGap(ss) {
        const Cs = 2 + ((0, zs.g)(ss) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Cs) / 2)
      }
      setOwnsCrosshair(ss) {
        ss !== this.ownsCrosshair && (this.ownsCrosshair = ss, document.body.classList.toggle("FrontlineCustomCrosshair", ss))
      }
    }
    var Ss = ts(1325),
      us = ts.n(Ss),
      ns = ts(39694),
      vs = ts(36715),
      ls = ts(1428),
      Vs = ts(1762),
      Gs = ts(39738),
      as = ts(42732),
      Fs = ts(42483);
    const Bs = "frontlineHudChanged",
      bs = "frontlineScoreboardChanged";
    class cs {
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
      sD(ss) {
        this.wire = ss, ps.j.vx(Bs, ss, !0)
      }
      receiveScoreboard(ss) {
        const Cs = "scoreboard" === ss[0] ? (0, Fs.b)(ss[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ss,
          endsAt: Cs
        }, ps.j.vx(bs, this.scoreboard, !0)
      }
    }
    var Ks = ts(1516);
    const Rs = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Ls(ss) {
      let {
        className: Cs,
        point: ts
      } = ss;
      const [ks, os, Es, Ps, Os, zs] = ts;
      return (0, Ks.jsxs)("div", {
        className: us()(Cs, `Owner-${os||"None"}`, `Leader-${Ps||"None"}`, {
          Contested: Os,
          Here: zs
        }),
        children: [(0, Ks.jsx)("span", {
          className: "FrontlinePointLetter",
          children: ks
        }), (0, Ks.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Es}%`
          }
        })]
      })
    }
    const gs = (0, os.memo)((function(ss) {
        let {
          points: Cs,
          markers: ts
        } = ss;
        const {
          t: ks
        } = (0, ls.F)();
        return Cs ? (0, Ks.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Cs.map((ss => {
            const [Cs, , , , , , , os] = ss;
            return (0, Ks.jsxs)("div", {
              ref: ts.points.bindMarker(Cs),
              className: "FrontlinePointMarker",
              children: [(0, Ks.jsx)(Ls, {
                className: "FrontlinePointMarkerTile",
                point: ss
              }), (0, Ks.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [os && (0, Ks.jsx)("span", {
                  className: us()("FrontlinePointMarkerHomeTurf", `Team-${os}`),
                  children: ks("frontlineHud:homeTurf", {
                    team: ks(Rs[os])
                  })
                }), (0, Ks.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Cs)
          }))
        }) : null
      })),
      Us = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      ys = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Ws(ss) {
      let {
        hud: Cs,
        crosshair: ts,
        damage: ks,
        markers: os
      } = ss;
      const Es = (0, Vs.g)(Bs, Cs.getWire()),
        Ps = (0, Vs.g)(bs, Cs.getScoreboard());
      return (0, Ks.jsxs)(Ks.Fragment, {
        children: [(0, Ks.jsx)(as.b, {
          controller: ks
        }), (0, Ks.jsx)(gs, {
          points: "scoreboard" === Ps.wire[0] ? Ps.wire[6] : null,
          markers: os
        }), (0, Ks.jsx)(rs, {
          view: Ps
        }), (0, Ks.jsx)("div", {
          className: "FrontlineReticle",
          ref: ts.bindElement
        }), (0, Ks.jsx)(ns.d, {
          children: (0, Ks.jsx)(is, {
            wire: Es
          })
        })]
      })
    }
    const is = (0, os.memo)((function(ss) {
        let {
          wire: Cs
        } = ss;
        const {
          t: ts
        } = (0, ls.F)();
        if ("capture" === Cs[0]) {
          const [, ss, ks, os, Es, Ps, Os] = Cs, zs = Math.round(os / 100 * 24);
          return (0, Ks.jsxs)("div", {
            className: us()("FrontlinePlate", `Status-${ks}`, `Leader-${Es||"None"}`),
            children: [(0, Ks.jsx)(Ys, {}), (0, Ks.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Ks.jsx)("span", {
                className: "FrontlineObjective",
                children: ss
              }), (0, Ks.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Ks.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: ts("frontlineHud:objective", {
                    point: ss,
                    friendly: Ps,
                    enemy: Os
                  })
                }), (0, Ks.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: ts(Us[ks])
                })]
              }), (0, Ks.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(os).padStart(3, "0"), (0, Ks.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Ks.jsx)(Qs, {
              segments: 24,
              lit: zs
            })]
          })
        }
        if ("alert" === Cs[0]) {
          const [, ss, ks, os] = Cs;
          return (0, Ks.jsxs)("div", {
            className: us()("FrontlinePlate", "FrontlineAlert", `Tone-${os}`),
            children: [(0, Ks.jsx)(Ys, {}), (0, Ks.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: ts(ys[ss])
            }), (0, Ks.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: ks
            })]
          })
        }
        return null
      })),
      rs = (0, os.memo)((function(ss) {
        let {
          view: Cs
        } = ss;
        const {
          t: ts
        } = (0, ls.F)(), ks = (0, os.useRef)(null), Es = function(ss, Cs) {
          const [ts, ks] = (0, os.useState)(!1);
          return (0, os.useLayoutEffect)((() => {
            const Cs = ss.current;
            if (!Cs) return;
            const ts = document.querySelector(`.${vs.e}`),
              os = document.querySelector(`.${vs.f}`),
              Es = () => {
                var ss;
                const Es = Cs.querySelector(".FrontlineTeamTrack"),
                  Ps = (0, hs.getRemInPx)(),
                  Os = Cs.getBoundingClientRect().width - 2 * (null !== (ss = null === Es || void 0 === Es ? void 0 : Es.getBoundingClientRect().width) && void 0 !== ss ? ss : 0),
                  zs = window.innerWidth / 2,
                  ps = ts ? ts.getBoundingClientRect().right : 0,
                  xs = os ? os.getBoundingClientRect().left : window.innerWidth,
                  Ds = Math.min(zs - ps, xs - zs) - vs.d - Os / 2,
                  qs = Ds < 6 * Ps,
                  fs = qs ? (window.innerWidth - Os) / 2 - vs.d : Ds;
                Cs.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(fs,14*Ps)))}px`), ks(qs)
              };
            Es();
            const Ps = new ResizeObserver(Es);
            for (const ss of [Cs, ts, os]) ss && Ps.observe(ss);
            return window.addEventListener("resize", Es), () => {
              Ps.disconnect(), window.removeEventListener("resize", Es)
            }
          }), [ss, Cs]), ts
        }(ks, "scoreboard" === Cs.wire[0]);
        if ("scoreboard" !== Cs.wire[0]) return null;
        const [, Ps, Os, zs, ps, , xs] = Cs.wire, Ds = "Red" === Ps ? "Blue" : "Red";
        return (0, Ks.jsxs)("div", {
          className: us()("FrontlineScoreboardContainer", {
            Below: Es
          }),
          children: [(0, Ks.jsxs)("div", {
            ref: ks,
            className: "FrontlineScoreboard",
            children: [(0, Ks.jsx)(Ys, {}), (0, Ks.jsx)(Zs, {
              team: Ps,
              tickets: Os,
              goal: ps,
              side: "Friendly"
            }), (0, Ks.jsx)("div", {
              className: "FrontlinePoints",
              children: xs.map((ss => (0, Ks.jsx)(Ls, {
                className: "FrontlinePoint",
                point: ss
              }, ss[0])))
            }), (0, Ks.jsx)(Zs, {
              team: Ds,
              tickets: zs,
              goal: ps,
              side: "Enemy"
            })]
          }), (0, Ks.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Ks.jsx)(Is, {
              endsAt: Cs.endsAt
            }), (0, Ks.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: ts("frontlineHud:ticketGoal", {
                goal: ps
              })
            })]
          })]
        })
      }));

    function Zs(ss) {
      let {
        team: Cs,
        tickets: ts,
        goal: ks,
        side: os
      } = ss;
      const {
        t: Es
      } = (0, ls.F)(), Ps = String(ts).padStart(3, "0"), Os = Ps.search(/[1-9]/), zs = -1 === Os ? Ps : Ps.slice(0, Os), hs = Math.min(20, Math.floor(ts / ks * 20));
      return (0, Ks.jsxs)("div", {
        className: us()("FrontlineTeamScore", os, `Team-${Cs}`),
        children: [(0, Ks.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Ks.jsx)("span", {
            className: "Lead",
            children: zs
          }), -1 !== Os && Ps.slice(Os)]
        }), (0, Ks.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Ks.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Es(Rs[Cs])
          }), (0, Ks.jsx)(Qs, {
            segments: 20,
            lit: hs
          })]
        })]
      })
    }

    function Qs(ss) {
      let {
        segments: Cs,
        lit: ts
      } = ss;
      return (0, Ks.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Cs
        }, ((ss, Cs) => (0, Ks.jsx)("i", {
          className: us()({
            Lit: Cs < ts
          })
        }, Cs)))
      })
    }

    function Is(ss) {
      let {
        endsAt: Cs
      } = ss;
      const ts = (0, Gs.l)(Cs);
      return (0, Ks.jsx)("div", {
        className: us()("FrontlineClock", {
          Urgent: ts <= 60
        }),
        children: (0, Gs.e)(ts)
      })
    }

    function Ys() {
      return (0, Ks.jsxs)(Ks.Fragment, {
        children: [(0, Ks.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Ks.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var ds = ts(42736);
    class es {
      constructor(ss) {
        this.hud = ss, this.points = new ds.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ss, Cs) {
        this.points.setRender(ss);
        const ts = this.hud.getScoreboard().wire;
        if ("scoreboard" === ts[0] && this.points.hasMarkers())
          for (const [ks, , , , , , os] of ts[6]) os && this.points.update(ks, os[0], os[1] + 2.5, os[2], Cs)
      }
    }
    var Ns = ts(8350),
      ms = ts(4191);
    const sC = "frontlineRoundEndChanged";
    class CC {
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
      sD(ss) {
        const Cs = "roundEnd" === ss[0] ? performance.now() + ss[5] : 0;
        this.view = {
          wire: ss,
          key: this.view.key + 1,
          endsAt: Cs
        }, ps.j.vx(sC, this.view, !0)
      }
    }
    var tC = ts(3563);
    const kC = (0, os.lazy)((() => (0, ms.d)(Promise.all([ts.e(293), ts.e(247)]).then((() => ts(56647))), (ss => ss.FrontlineMvpLineup)))),
      oC = [4800, 4e3, 3200],
      EC = [1, 0, 2],
      PC = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      OC = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function zC(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, Vs.g)(sC, Cs.getView()),
        ks = (0, Gs.i)(ts.endsAt);
      return "roundEnd" !== ts.wire[0] || 1e3 * ks < -2e3 ? null : (0, Ks.jsx)(hC, {
        wire: ts.wire,
        secondsLeft: Math.max(0, Math.ceil(ks))
      }, ts.key)
    }
    const hC = (0, os.memo)((function(ss) {
      let {
        wire: Cs,
        secondsLeft: ts
      } = ss;
      const {
        t: Es
      } = (0, ls.F)();
      (0, os.useEffect)((() => (0, tC.g)()), []);
      const [, Ps, Os, zs, hs, , ps, xs] = Cs, Ds = (0, os.useMemo)((() => EC.filter((ss => ss < xs.length))), [xs]), qs = (0, os.useMemo)((() => Ds.map((ss => {
        const [, , , , , Cs, ts] = xs[ss];
        return {
          cosmetics: ks.map(((ss, ts) => [ss, Cs[ts]])),
          size: 0 === ss ? 1.15 : .85,
          heldGun: {
            name: ts,
            aimed: 0 === ss
          },
          showAfterMs: oC[ss]
        }
      }))), [xs, Ds]);
      return (0, Ks.jsxs)("div", {
        className: us()("FrontlineRoundEnd", `Result-${Ps}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Ks.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Ks.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Ks.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Ks.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Ks.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (fs = Es(PC[Ps]), /\p{Script=Arabic}/u.test(fs) ? [fs] : (0, Ns.b)(fs)).map(((ss, Cs) => (0, Ks.jsx)("span", {
              style: {
                "--letter": Cs
              },
              children: ss
            }, Cs)))]
          }), (0, Ks.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Os && "victory" === Ps && (0, Ks.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Es("frontlineRoundEnd:comeback")
            }), (0, Ks.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Ks.jsx)("b", {
                className: "Friendly",
                children: zs
              }), " \u2013 ", (0, Ks.jsx)("b", {
                className: "Enemy",
                children: hs
              })]
            })]
          })]
        }), Ds.length > 0 && (0, Ks.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Ds.length
          },
          children: [(0, Ks.jsx)(os.Suspense, {
            fallback: null,
            children: (0, Ks.jsx)(kC, {
              className: "FrontlineRoundEndLineup",
              players: qs
            })
          }), Ds.map((ss => (0, Ks.jsx)(pC, {
            mvp: xs[ss],
            place: ss
          }, ss)))]
        }), (0, Ks.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Es("frontlineRoundEnd:nextFront", {
            map: ps,
            seconds: String(ts)
          })
        })]
      });
      var fs
    }));

    function pC(ss) {
      let {
        mvp: Cs,
        place: ts
      } = ss;
      const {
        t: ks
      } = (0, ls.F)(), [os, Es, Ps, Os, zs] = Cs, [hs, ps] = ks(function(ss, Cs) {
        return 1 === Cs && "damage" !== ss ? `frontlineRoundEnd:${ss}One` : `frontlineRoundEnd:${ss}`
      }(Ps, Os), {
        name: "\0",
        count: Os.toLocaleString()
      }).split("\0");
      return (0, Ks.jsxs)("div", {
        className: us()("FrontlineMvpCard", `Place-${ts+1}`, `Team-${Es}`),
        style: {
          "--revealMs": `${oC[ts]}ms`
        },
        children: [(0, Ks.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Ks.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Ks.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: ks(OC[ts])
        }), (0, Ks.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [hs, (0, Ks.jsx)("span", {
            className: "FrontlineMvpName",
            children: os
          }), ps]
        }), (0, Ks.jsx)("div", {
          className: "FrontlineMvpKit",
          children: zs
        })]
      })
    }
    const xC = function(ss, Cs, ts, ks) {
      let {
        localPlayerId: Os
      } = ks;
      const zs = new cs,
        hs = new CC;
      let ps = null,
        xs = null,
        Ds = null,
        qs = null,
        fs = null,
        Hs = [!1, !1];
      const Ts = () => {
        var ss, Cs;
        const [ts, ks] = Hs;
        null === (ss = xs) || void 0 === ss || ss.wG(!ts), null === (Cs = Ds) || void 0 === Cs || Cs.wG(!ks)
      };
      return {
        onCreate: ss => {
          ps = ss, xs = new As(ss, Os), Ds = new Ps.b(ss, Os), qs = new es(zs), Ts(), fs = (0, Es.S)((0, os.createElement)(os.Fragment, null, (0, os.createElement)(Ws, {
            hud: zs,
            crosshair: xs,
            damage: Ds,
            markers: qs
          }), (0, os.createElement)(zC, {
            controller: hs
          })))
        },
        onClose: () => {
          var ss, Cs, ts, ks;
          null === (ss = fs) || void 0 === ss || ss(), null === (Cs = xs) || void 0 === Cs || Cs.dispose(), xs = null, null === (ts = Ds) || void 0 === ts || ts.dispose(), Ds = null, null === (ks = qs) || void 0 === ks || ks.points.dispose(), qs = null, ps = null
        },
        onAfterRender: (ss, Cs) => {
          var ts, ks, os, Es, Ps;
          null === (ts = xs) || void 0 === ts || ts.frame(ss, Cs.tanHalfFovY), null === (ks = Ds) || void 0 === ks || ks.frame(Cs.cameraHeading), null === (os = qs) || void 0 === os || os.frame(Cs, null !== (Es = null === (Ps = ps) || void 0 === Ps ? void 0 : Ps.getPositionView(Os)) && void 0 !== Es ? Es : null)
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          "frontlineHud" === ss ? zs.sD(Cs) : "frontlineScoreboard" === ss ? zs.receiveScoreboard(Cs) : "frontlineRoundEnd" === ss ? hs.sD(Cs) : "frontlinePrefs" === ss && (Hs = Cs, Ts())
        }
      }
    }
  },
  42732: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(49),
      os = ts(1516);
    const Es = (0, ks.memo)((function(ss) {
      let {
        controller: Cs
      } = ss;
      return (0, os.jsxs)("div", {
        className: "DamageFeedback",
        ref: Cs.bindElement,
        children: [(0, os.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, os.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, os.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42724: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os
    });
    var ks = ts(14);
    const os = "DamageFeedbackArcsShown",
      Es = .45,
      Ps = .2;
    class Os {
      constructor(ss, Cs) {
        let {
          arcs: ts = !0,
          edgeGlow: os = !0,
          lowHealthShade: Es = !0,
          enabled: Ps = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = Cs, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.nE = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
          var Cs, ts;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== Cs ? Cs : null, this.arcLayer = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== ts ? ts : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: ts,
          edgeGlow: os,
          lowHealthShade: Es
        }, this.enabled = Ps, this.token = ks.j.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: Cs,
            SE: ts
          } = ss;
          this.onHurt(Cs, ts)
        })), this.syncHealth(), this.showCustomDamage()
      }
      wG(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const Cs of this.arcs) this.drawArcAngle(Cs)
      }
      dispose() {
        ks.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(os)
      }
      showCustomDamage() {
        document.body.classList.toggle(os, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ss = this.api.getClientOption(this.localPlayerId, "_health"),
          Cs = this.api.getClientOption(this.localPlayerId, "_shield"),
          ts = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ss, this.readHealth) && Object.is(Cs, this.readShield) && Object.is(ts, this.readMaxHealth)) return;
        if (this.readHealth = ss, this.readShield = Cs, this.readMaxHealth = ts, null === ss || void 0 === ss || !ts) return this.lastHealthPool = null, this.maxHealth = null, this.nE = 1, this.dead = !1, void this.drawLow();
        const ks = ss + (null !== Cs && void 0 !== Cs ? Cs : 0);
        if (null !== this.lastHealthPool && ks < this.lastHealthPool) {
          const ss = performance.now(),
            Cs = (this.lastHealthPool - ks) / ts;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Cs,
            at: this.lastDrop.at
          } : {
            frac: Cs,
            at: ss
          }
        }
        this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = ks, this.maxHealth = ts, this.nE = ss > 0 ? ss / ts : 1, this.drawLow()
      }
      onHurt(ss, Cs) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const ts = Math.min(1, this.takeDamageFrac(Cs) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, ts), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * ts)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Cs
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Cs
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = hs((Es - this.nE) / .25),
          Cs = hs((Ps - this.nE) / .15000000000000002),
          ts = this.nE < Es;
        this.lowLayer.classList.toggle("Active", ts), this.lowLayer.classList.toggle("Critical", this.nE < Ps), this.lowLayer.style.opacity = String(ts ? .55 + .3 * ss + .15 * Cs : 0)
      }
      showArc(ss, Cs) {
        var ts, ks;
        if (!this.arcLayer) return;
        let os = this.arcs.find((Cs => zs(Cs.direction, ss) < .6));
        if (!os) {
          const Cs = document.createElement("div");
          Cs.className = "DamageFeedbackArc", Cs.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Cs), os = {
            element: Cs,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(os)
        }
        os.direction = ss, this.drawArcAngle(os);
        const Es = os.fade ? Number(getComputedStyle(os.element).opacity) : 0;
        null === (ts = os.fade) || void 0 === ts || ts.cancel(), null === (ks = os.pop) || void 0 === ks || ks.cancel(), os.element.style.opacity = "1";
        const Ps = os.element.animate([{
          opacity: Es
        }, {
          opacity: 1
        }], 144);
        os.fade = Ps, os.pop = os.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Cs
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Os = os;
        Ps.onfinish = () => {
          if (Os.fade !== Ps) return;
          const ss = Os.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = Ps.startTime, Os.fade = ss, ss.onfinish = () => {
            Os.fade === ss && (Os.element.remove(), ps(this.arcs, Os))
          }
        }
      }
      drawArcAngle(ss) {
        const Cs = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(Cs - ss.drawnAngle) > .005) && (ss.drawnAngle = Cs, ss.element.style.rotate = `${Cs}rad`)
      }
      flashEdge(ss, Cs) {
        var ts, ks, os;
        if (!this.root) return;
        let Es = this.flashes.find((Cs => null === Cs.angle || null === ss ? Cs.angle === ss : zs(Cs.angle, ss) < .5));
        if (!Es) {
          const Cs = document.createElement("div");
          Cs.className = "DamageFeedbackFlash";
          const ts = Cs.appendChild(document.createElement("div"));
          ts.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Cs, this.arcLayer), Es = {
            element: Cs,
            glow: ts,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(Es)
        }
        const Ps = null === (ts = Es.animation) || void 0 === ts || null === (ks = ts.effect) || void 0 === ks ? void 0 : ks.getComputedTiming().progress,
          Os = null === Ps || void 0 === Ps ? 0 : Es.level * (1 - Ps);
        Es.level = Math.min(1, Math.max(Cs, Os + .6 * Cs)), Es.angle = ss;
        const {
          x: hs,
          y: xs,
          rx: Ds,
          ry: qs
        } = function(ss, Cs) {
          const ts = window.innerWidth,
            ks = window.innerHeight;
          if (null === ss) return {
            x: ts / 2,
            y: ks / 2,
            rx: 0,
            ry: 0
          };
          const os = Math.sin(ss),
            Es = -Math.cos(ss),
            Ps = ts / 2 / Math.max(1e-6, Math.abs(os)),
            Os = ks / 2 / Math.max(1e-6, Math.abs(Es)),
            zs = Math.min(Ps, Os),
            hs = Math.round(ts / 2 + os * zs),
            ps = Math.round(ks / 2 + Es * zs),
            xs = ks / 100 * (.85 + .25 * Cs),
            Ds = Ps <= Os,
            qs = Math.round((Ds ? 30 : 74) * xs),
            fs = Math.round((Ds ? 58 : 26) * xs);
          return {
            x: hs,
            y: ps,
            rx: qs,
            ry: fs
          }
        }(ss, Es.level), {
          style: fs
        } = Es.glow;
        Es.glow.classList.toggle("Everywhere", null === ss), fs.setProperty("--glowX", `${hs}px`), fs.setProperty("--glowY", `${xs}px`), fs.setProperty("--glowRx", `${Ds}px`), fs.setProperty("--glowRy", `${qs}px`), Es.element.style.transformOrigin = `${hs}px ${xs}px`, null === (os = Es.animation) || void 0 === os || os.cancel();
        const Hs = Es.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Es.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Es.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Es.level
        });
        Es.animation = Hs;
        const Ts = Es;
        Hs.onfinish = () => {
          Ts.animation === Hs && (Ts.element.remove(), ps(this.flashes, Ts))
        }
      }
      clearHits() {
        for (const ks of this.arcs) {
          var ss, Cs;
          null === (ss = ks.fade) || void 0 === ss || ss.cancel(), ks.fade = null, null === (Cs = ks.pop) || void 0 === Cs || Cs.cancel(), ks.element.remove()
        }
        this.arcs.length = 0;
        for (const ks of this.flashes) {
          var ts;
          null === (ts = ks.animation) || void 0 === ts || ts.cancel(), ks.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function zs(ss, Cs) {
      return Math.abs(Math.atan2(Math.sin(ss - Cs), Math.cos(ss - Cs)))
    }

    function hs(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function ps(ss, Cs) {
      const ts = ss.indexOf(Cs); - 1 !== ts && ss.splice(ts, 1)
    }
  },
  39702: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      d: () => Es
    });
    var ks = ts(49);
    class os {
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

    function Es(ss) {
      const [Cs, ts] = (0, ks.useState)((() => ss.get()));
      return (0, ks.useEffect)((() => (ts(ss.get()), ss.subscribe((() => {
        ts(ss.get())
      })))), [ss]), Cs
    }
  },
  8350: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    const ks = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function os(ss) {
      return null === ks ? Array.from(ss) : Array.from(ks.segment(ss), (ss => {
        let {
          segment: Cs
        } = ss;
        return Cs
      }))
    }
  },
  41629: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      f: () => Es
    });
    const ks = new WeakMap;

    function os(ss) {
      let Cs = ks.get(ss);
      return Cs || (Cs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, ks.set(ss, Cs)), Cs
    }

    function Es(ss, Cs) {
      const ts = os(ss);
      ts.hidden !== Cs && (ts.hidden = Cs, ss.hidden = Cs)
    }

    function Ps(ss, Cs, ts) {
      const ks = os(ss);
      ks.x === Cs && ks.y === ts || (ks.x = Cs, ks.y = ts, ss.style.translate = `${Cs}vw ${ts}vh`)
    }
  },
  40139: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    const ks = {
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