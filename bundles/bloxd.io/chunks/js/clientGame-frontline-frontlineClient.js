export const id = 20;
export const ids = [20, 34];
export const modules = {
  39810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => is,
      j: () => Ks,
      m: () => Ns
    });
    var fs = xs(36659),
      Bs = xs(3872),
      Gs = xs(3875),
      Ys = xs(10785),
      Xs = xs(1765),
      rs = xs(66),
      Es = xs(88),
      qs = xs(1518);

    function Ns() {
      var ss;
      return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
        children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function Ks(ss) {
      var ds;
      let {
        show: xs
      } = ss;
      (0, Xs.f)(Bs.i, (0, Bs.A)());
      const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
      return (0, rs.useEffect)((() => {
        var ss;
        xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
      }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
        showing: xs,
        globallyUniqueKey: "clientGameMenu",
        children: null === Es || void 0 === Es ? void 0 : Es.content
      })
    }
    const ws = new Map,
      Ls = new Set;

    function Vs(ss, ds) {
      ds ? ws.set(ss, ds) : ws.delete(ss);
      for (const xs of Ls) xs()
    }

    function Fs(ss) {
      let {
        placement: ds = "bottom"
      } = ss;
      const xs = (0, rs.useRef)(null);
      return (0, rs.useLayoutEffect)((() => {
        const ss = xs.current;
        return Vs(ds, ss), () => {
          ws.get(ds) === ss && Vs(ds, null)
        }
      }), [ds]), (0, qs.jsx)("div", {
        ref: xs,
        id: `clientGameHud-${ds}`,
        style: {
          display: "contents"
        }
      })
    }

    function is(ss) {
      let {
        children: ds,
        placement: xs = "bottom"
      } = ss;
      const [fs, Bs] = (0, rs.useState)((() => {
        var ss;
        return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
      }));
      return (0, rs.useEffect)((() => {
        const ss = () => {
          var ss;
          Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
        };
        return Ls.add(ss), ss(), () => {
          Ls.delete(ss)
        }
      }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  36875: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      g: () => rs,
      k: () => Es,
      o: () => qs,
      s: () => Ls
    });
    var fs = xs(66),
      Bs = xs(4986),
      Gs = xs(3953),
      Ys = xs(19);
    const Xs = 8,
      rs = "InGameHeaderContainer",
      Es = "TopRightElements";

    function qs(ss) {
      const [ds] = (0, Bs.b)(), [xs, Gs] = (0, fs.useState)(!1);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const ds = document.querySelector(`.${rs}`),
          xs = document.querySelector(`.${Es}`),
          fs = () => {
            const fs = ss.getBoundingClientRect(),
              Bs = ds ? ds.getBoundingClientRect().right : 0,
              Ys = xs ? xs.getBoundingClientRect().left : window.innerWidth,
              rs = fs.left < Bs + Xs,
              Es = fs.right > Ys - Xs;
            Gs(rs || Es)
          };
        fs();
        const Bs = new ResizeObserver(fs);
        return Bs.observe(ss), ds && Bs.observe(ds), xs && Bs.observe(xs), () => {
          Bs.disconnect()
        }
      }), [ss, ds]), xs
    }
    const Ns = `.InGameUi .${rs}`,
      Ks = [Ns, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ws = 1e3;

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Bs, rs] = (0, fs.useState)(null);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const fs = new ResizeObserver((() => {
          Es()
        }));
        fs.observe(ss), ds && ds !== ss && fs.observe(ds);
        let Bs = [];

        function Es() {
          var Gs, Ys, Es;
          const qs = ss.getBoundingClientRect(),
            ws = function() {
              const ss = Ks.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const ds of ss) Bs.includes(ds) || fs.observe(ds);
              for (const ds of Bs) ss.includes(ds) || fs.unobserve(ds);
              return Bs = ss, ss
            }(),
            Ls = ws.filter((ss => {
              const ds = ss.getBoundingClientRect();
              return ds.width > 0 && ds.height > 0 && qs.left < ds.right + Xs && qs.right > ds.left - Xs
            }));
          if (0 === Ls.length && !xs) return void rs(null);
          const Vs = ws.find((ss => ss.matches(Ns))),
            Fs = Math.max(null !== (Gs = null === Vs || void 0 === Vs ? void 0 : Vs.getBoundingClientRect().bottom) && void 0 !== Gs ? Gs : 0, ...Ls.map((ss => ss.getBoundingClientRect().bottom))),
            is = null !== (Ys = null === ds || void 0 === ds || null === (Es = ds.offsetParent) || void 0 === Es ? void 0 : Es.getBoundingClientRect().top) && void 0 !== Ys ? Ys : 0;
          rs(Math.ceil(Fs + Xs / 2) - Math.round(is))
        }
        const qs = setInterval(Es, ws);
        Es(), window.addEventListener("resize", Es);
        const Ls = (0, Ys.m)(Gs.e, Es);
        return () => {
          fs.disconnect(), clearInterval(qs), window.removeEventListener("resize", Es), Ls()
        }
      }), [ss, ds, xs]), Bs
    }
  },
  39838: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      d: () => Bs,
      f: () => Gs
    });
    var fs = xs(66);

    function Bs(ss) {
      return Xs(ss, rs)
    }

    function Gs(ss) {
      return Xs(ss, Es)
    }

    function Ys(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Xs(ss, ds) {
      const [, xs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        if (0 === ss) return;
        const fs = window.setInterval((() => {
          const fs = ds(ss);
          xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
            endsAt: ss,
            value: fs
          }))
        }), 250);
        return () => {
          window.clearInterval(fs)
        }
      }), [ss, ds]), ds(ss)
    }

    function rs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Es(ss) {
      return Math.max(0, Math.ceil(rs(ss)))
    }
  },
  39872: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    const fs = [{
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

    function Bs(ss, ds, xs) {
      const Bs = Math.abs(ss - ds),
        Gs = Date.now() - xs;
      for (const Ys of fs)
        if (ss < Ys.maxDist) return Bs >= Ys.hardUpdateDist || Gs > Ys.timeBetweenSoftChecks && Bs >= Ys.softUpdateDist;
      return !1
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  41827: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      var fs;
      const {
        width: Bs,
        height: Gs
      } = xs, Ys = null !== (fs = ss.text) && void 0 !== fs ? fs : ss, Xs = (Ys.x / 100 - .5) * Bs, rs = (Ys.y / 100 - .5) * Gs, Es = Bs / 2 - ds.x;
      if (null !== ss.text && Math.abs(Xs) <= Es && rs >= ds.top - Gs / 2 && rs <= Gs / 2 - ds.bottom) return {
        x: Ys.x,
        y: Ys.y
      };
      const qs = Math.min(0 === Xs ? 1 / 0 : Es / Math.abs(Xs), rs > 0 ? (Gs / 2 - ds.bottom) / rs : rs < 0 ? (ds.top - Gs / 2) / rs : 1 / 0);
      return !Number.isFinite(qs) || qs < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Xs * qs / Bs * 100,
        y: 50 + rs * qs / Gs * 100
      }
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  42627: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    const fs = 1e3;

    function Bs(ss, ds) {
      const xs = performance.now() + ss;
      return 0 !== ds && Math.abs(xs - ds) < fs ? ds : xs
    }
  },
  42873: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs
    });
    var fs = xs(39872),
      Bs = xs(1418),
      Gs = xs(1477),
      Ys = xs(41767),
      Xs = xs(41827);
    class rs {
      constructor(ss, ds) {
        var xs;
        this.classes = ss, this.distanceKey = ds, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.UK = !1, this.Qp = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Qp), null === (xs = window.visualViewport) || void 0 === xs || xs.addEventListener("resize", this.Qp)
      }
      bindMarker(ss) {
        const ds = this.refs.get(ss);
        if (ds) return ds;
        const xs = ds => {
          var fs;
          null === (fs = this.markers.get(ss)) || void 0 === fs || fs.stopObserving(), this.markers.delete(ss), ds && !this.UK ? (this.markers.set(ss, this.mount(ds)), this.refs.set(ss, xs)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, xs), xs
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, ds, xs, fs, Bs) {
        const Gs = this.markers.get(ss);
        Gs && (Gs.target ??= [0, 0, 0], Gs.target[0] = ds, Gs.target[1] = xs, Gs.target[2] = fs, this.place(Gs), this.EB(Gs, Bs && Math.hypot(ds - Bs[0], xs - Bs[1], fs - Bs[2])))
      }
      toggleClass(ss, ds, xs) {
        var fs;
        null === (fs = this.markers.get(ss)) || void 0 === fs || fs.root.classList.toggle(ds, xs)
      }
      dispose() {
        var ss;
        this.UK = !0, window.removeEventListener("resize", this.Qp), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.Qp);
        for (const ds of this.markers.values()) ds.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: ds,
          viewport: xs
        } = this;
        if (!ds || !ss.target) return;
        const fs = (50 - ds.screenBandPct.y) / 100 * xs.height,
          Bs = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + fs
          },
          Gs = ds.projectWorldPosToViewport(ss.target),
          rs = null !== Gs && void 0 !== Gs ? Gs : ds.projectWorldPosToScreenPos(ss.target),
          Es = (0, Xs.d)({
            x: rs.x,
            y: rs.y,
            text: Gs
          }, Bs, xs);
        (0, Ys.c)(ss.root, Math.round(100 * Es.x) / 100, Math.round(100 * Es.y) / 100)
      }
      EB(ss, ds) {
        if (null === ds) return void(null !== ss.metres && (ss.metres = null, ss.distance.textContent = ""));
        const xs = Date.now();
        (null === ss.metres || (0, fs.e)(ds, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(ds), ss.metresShownAt = xs, ss.distance.textContent = (0, Bs.B)(Gs.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ss.metres)
        }))
      }
      mount(ss) {
        const ds = {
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
          xs = ss.querySelector(`.${this.classes.labels}`),
          fs = new ResizeObserver((() => {
            ds.halfSize = {
              width: Math.max(ss.offsetWidth, xs.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, ds.labelsBelow = xs.offsetTop + xs.offsetHeight - ss.offsetHeight, this.place(ds)
          }));
        return fs.observe(ss, {
          box: "border-box"
        }), fs.observe(xs, {
          box: "border-box"
        }), ds.stopObserving = () => {
          fs.disconnect()
        }, ds
      }
    }
  },
  42860: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Ej
    });
    const fs = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Bs = xs(66),
      Gs = xs(3872),
      Ys = xs(42866),
      Xs = xs(40190),
      rs = xs(39850),
      Es = xs(2102),
      qs = xs(19);
    const Ns = {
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
    const Ks = 32;

    function ws(ss, ds, xs, fs) {
      return {
        tag: "line",
        attrs: {
          x1: ss,
          y1: ds,
          x2: xs,
          y2: fs,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Ls(ss) {
      return {
        tag: "circle",
        attrs: {
          cx: Ks,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks,
          r: ss,
          class: "Fill"
        }
      }
    }

    function Vs(ss, ds) {
      return {
        tag: "path",
        attrs: {
          d: ss,
          "stroke-width": ds
        }
      }
    }

    function Fs(ss, ds, xs) {
      return {
        tag: "circle",
        attrs: {
          cx: Ks,
          cy: Ks,
          r: ss,
          "stroke-width": ds,
          class: xs
        }
      }
    }

    function is(ss, ds, xs) {
      return {
        tag: "text",
        attrs: {
          x: ss,
          y: ds,
          class: "Fill Label"
        },
        text: xs
      }
    }
    const Os = {
      pistol: ss => [ws(Ks, Ks - ss - 5, Ks, Ks - ss), ws(Ks - ss - 5, Ks, Ks - ss, Ks), ws(Ks + ss, Ks, Ks + ss + 5, Ks), Ls(1.4)],
      rifle: ss => [ws(Ks, Ks - ss - 8, Ks, Ks - ss), ws(Ks, Ks + ss, Ks, Ks + ss + 8), ws(Ks - ss - 8, Ks, Ks - ss, Ks), ws(Ks + ss, Ks, Ks + ss + 8, Ks), Ls(1)],
      smg: ss => {
        const ds = Math.PI / 2,
          xs = [];
        for (let Ys = 0; Ys < 4; Ys++) xs.push((Bs = Ys * ds + .35, Gs = (Ys + 1) * ds - .35, Vs(`M${Ks+(fs=6+ss)*Math.cos(Bs)} ${Ks+fs*Math.sin(Bs)} A${fs} ${fs} 0 0 1 ${Ks+fs*Math.cos(Gs)} ${Ks+fs*Math.sin(Gs)}`, 2)));
        var fs, Bs, Gs;
        return [...xs, Ls(1.4)]
      },
      shotgun: ss => [Fs(ss, 3, "Ring Outline"), Fs(ss, 1.5, "Ring")],
      marksman: ss => [Vs(`M${26-ss/2} ${39+ss/2} L32 33 L${38+ss/2} ${39+ss/2}`, 2), ws(14 - ss, Ks, 24 - ss, Ks, 1.5), ws(40 + ss, Ks, 50 + ss, Ks, 1.5), ws(14 - ss, 30, 14 - ss, 34, 1.5), ws(50 + ss, 30, 50 + ss, 34, 1.5)],
      machineGun: ss => {
        const ds = 10 + ss,
          xs = [];
        for (const [fs, Bs] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) xs.push(Vs(`M${Ks+fs*ds} ${Ks+Bs*(ds-5)} L${Ks+fs*ds} ${Ks+Bs*ds} L${Ks+fs*(ds-5)} ${Ks+Bs*ds}`, 2));
        return [...xs, ws(Ks, 28, Ks, 36, 1.5), ws(28, Ks, 36, Ks, 1.5)]
      },
      launcher: () => [ws(14, 30, 50, 30, 1.5), ws(Ks, 24, Ks, 52, 1.5), ws(28, 38, 36, 38, 1.5), ws(29, 44, 35, 44, 1.5), ws(30, 50, 34, 50, 1.5), is(38, 40, "100"), is(37, 46, "200"), Ls(1.4, 30)],
      melee: () => [Vs("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Ls(1.2)],
      throwable: () => [Ls(1.6)]
    };

    function ps(ss) {
      let {
        tag: ds,
        attrs: xs,
        text: fs
      } = ss, Bs = `<${ds}`;
      for (const [Gs, Ys] of Object.entries(xs)) Bs += ` ${Gs}="${Ys}"`;
      return void 0 === fs ? `${Bs}/>` : `${Bs}>${fs}</${ds}>`
    }
    class us {
      constructor(ss, ds) {
        this.api = ss, this.localPlayerId = ds, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ss => {
          this.element = ss, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ss && !this.enabled && (ss.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Es.getRemInPx)()))
        }, this.tokens = [qs.k.subscribe("aimingOverlay", (ss => {
          this.sniperOverlay = "sniper" === ss
        })), qs.k.subscribe("mouseState", (ss => {
          let {
            isDown: ds
          } = ss;
          this.mouseDown = ds
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      dW(ss) {
        ss !== this.enabled && (this.enabled = ss, this.drawnVisible = null, ss || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ss, ds) {
        var xs, fs;
        if (!this.enabled) return;
        const {
          api: Bs
        } = this, Gs = Bs.isAlive(this.localPlayerId) && null !== (xs = null === (fs = Bs.dBs(this.localPlayerId)) || void 0 === fs ? void 0 : fs.name) && void 0 !== xs ? xs : null, Ys = (Xs = Gs) && Ns[Xs] || null;
        var Xs;
        if (this.setOwnsCrosshair(null !== Ys), !this.element) return;
        const rs = Bs.getHeldGunInaccuracy(),
          Es = null !== rs,
          qs = null !== Ys && !this.sniperOverlay && Bs.isCrosshairShown();
        if (qs !== this.drawnVisible && (this.drawnVisible = qs, this.element.style.display = qs ? "block" : "none"), !qs) return;
        const Ks = Es ? function(ss) {
            return "launcher" === ss || "melee" === ss || "throwable" === ss ? "none" : "shotgun" === ss ? "cone" : "offset"
          }(Ys) : "none",
          ws = null !== rs && void 0 !== rs ? rs : 0;
        "cone" === Ks ? this.drawCone(Ys, this.coneRadiusVh(ws, ds) * this.gapPerVh, ss) : (this.coneDrawn = !1, this.draw(Ys, "none" === Ks ? 2 : this.offsetGap(ws)));
        const Ls = !Es && this.mouseDown;
        Ls !== this.drawnPressed && (this.drawnPressed = Ls, this.element.classList.toggle("Pressed", Ls))
      }
      dispose() {
        for (const ss of this.tokens) qs.k.unsubscribe(ss);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ss, ds) {
        var xs, fs;
        ss !== this.drawnFamily ? (this.drawnFamily = ss, this.drawnGap = ds, this.element.innerHTML = function(ss, ds) {
          return `<svg viewBox="0 0 64 64">${Os[ss](ds).map(ps).join("")}</svg>`
        }(ss, ds), this.shapes = Array.from(null !== (xs = null === (fs = this.element.firstElementChild) || void 0 === fs ? void 0 : fs.children) && void 0 !== xs ? xs : [])) : ds !== this.drawnGap && (this.drawnGap = ds, function(ss, ds, xs) {
          const fs = Os[ds](xs);
          for (let Bs = 0; Bs < fs.length; Bs++)
            for (const [ds, xs] of Object.entries(fs[Bs].attrs)) {
              const fs = String(xs);
              ss[Bs].getAttribute(ds) !== fs && ss[Bs].setAttribute(ds, fs)
            }
        }(this.shapes, ss, ds))
      }
      drawCone(ss, ds, xs) {
        ss === this.drawnFamily && this.coneDrawn ? this.shownRadius += (ds - this.shownRadius) * (1 - Math.exp(-xs / 80)) : this.shownRadius = ds, this.coneDrawn = !0, this.draw(ss, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ss, ds) {
        if (!(ds > 0)) return 1;
        const xs = ss * Xs.l / 2;
        return Math.max(50 * Math.tan(xs) / ds, 1)
      }
      offsetGap(ss) {
        const ds = 2 + ((0, rs.f)(ss) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * ds) / 2)
      }
      setOwnsCrosshair(ss) {
        ss !== this.ownsCrosshair && (this.ownsCrosshair = ss, document.body.classList.toggle("FrontlineCustomCrosshair", ss))
      }
    }
    var gs = xs(1311),
      es = xs.n(gs),
      Rs = xs(39810),
      Ss = xs(36875),
      bs = xs(1418),
      Ws = xs(1765),
      cs = xs(39838),
      Hs = xs(42871),
      vs = xs(42627);
    const Us = "frontlineHudChanged",
      Ts = "frontlineScoreboardChanged";
    class ys {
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
      ZE(ss) {
        this.wire = ss, qs.k.EE(Us, ss, !0)
      }
      receiveScoreboard(ss) {
        const ds = "scoreboard" === ss[0] ? (0, vs.c)(ss[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ss,
          endsAt: ds
        }, qs.k.EE(Ts, this.scoreboard, !0)
      }
    }
    var Zs = xs(1518);
    const Cs = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function As(ss) {
      let {
        className: ds,
        point: xs
      } = ss;
      const [fs, Bs, Gs, Ys, Xs, rs] = xs;
      return (0, Zs.jsxs)("div", {
        className: es()(ds, `Owner-${Bs||"None"}`, `Leader-${Ys||"None"}`, {
          Contested: Xs,
          Here: rs
        }),
        children: [(0, Zs.jsx)("span", {
          className: "FrontlinePointLetter",
          children: fs
        }), (0, Zs.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Gs}%`
          }
        })]
      })
    }
    const zs = (0, Bs.memo)((function(ss) {
        let {
          points: ds,
          markers: xs
        } = ss;
        const {
          t: fs
        } = (0, bs.I)();
        return ds ? (0, Zs.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: ds.map((ss => {
            const [ds, , , , , , , Bs] = ss;
            return (0, Zs.jsxs)("div", {
              ref: xs.points.bindMarker(ds),
              className: "FrontlinePointMarker",
              children: [(0, Zs.jsx)(As, {
                className: "FrontlinePointMarkerTile",
                point: ss
              }), (0, Zs.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Bs && (0, Zs.jsx)("span", {
                  className: es()("FrontlinePointMarkerHomeTurf", `Team-${Bs}`),
                  children: fs("frontlineHud:homeTurf", {
                    team: fs(Cs[Bs])
                  })
                }), (0, Zs.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, ds)
          }))
        }) : null
      })),
      as = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      ls = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function os(ss) {
      let {
        hud: ds,
        crosshair: xs,
        damage: fs,
        markers: Bs
      } = ss;
      const Gs = (0, Ws.f)(Us, ds.getWire()),
        Ys = (0, Ws.f)(Ts, ds.getScoreboard());
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsx)(Hs.e, {
          controller: fs
        }), (0, Zs.jsx)(zs, {
          points: "scoreboard" === Ys.wire[0] ? Ys.wire[6] : null,
          markers: Bs
        }), (0, Zs.jsx)(Is, {
          view: Ys
        }), (0, Zs.jsx)("div", {
          className: "FrontlineReticle",
          ref: xs.bindElement
        }), (0, Zs.jsx)(Rs.h, {
          children: (0, Zs.jsx)(ms, {
            wire: Gs
          })
        })]
      })
    }
    const ms = (0, Bs.memo)((function(ss) {
        let {
          wire: ds
        } = ss;
        const {
          t: xs
        } = (0, bs.I)();
        if ("capture" === ds[0]) {
          const [, ss, fs, Bs, Gs, Ys, Xs] = ds, rs = Math.round(Bs / 100 * 24);
          return (0, Zs.jsxs)("div", {
            className: es()("FrontlinePlate", `Status-${fs}`, `Leader-${Gs||"None"}`),
            children: [(0, Zs.jsx)(ns, {}), (0, Zs.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Zs.jsx)("span", {
                className: "FrontlineObjective",
                children: ss
              }), (0, Zs.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Zs.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: xs("frontlineHud:objective", {
                    point: ss,
                    friendly: Ys,
                    enemy: Xs
                  })
                }), (0, Zs.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: xs(as[fs])
                })]
              }), (0, Zs.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Bs).padStart(3, "0"), (0, Zs.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Zs.jsx)(ks, {
              segments: 24,
              lit: rs
            })]
          })
        }
        if ("alert" === ds[0]) {
          const [, ss, fs, Bs] = ds;
          return (0, Zs.jsxs)("div", {
            className: es()("FrontlinePlate", "FrontlineAlert", `Tone-${Bs}`),
            children: [(0, Zs.jsx)(ns, {}), (0, Zs.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: xs(ls[ss])
            }), (0, Zs.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: fs
            })]
          })
        }
        return null
      })),
      Is = (0, Bs.memo)((function(ss) {
        let {
          view: ds
        } = ss;
        const {
          t: xs
        } = (0, bs.I)(), fs = (0, Bs.useRef)(null), Gs = function(ss, ds) {
          const [xs, fs] = (0, Bs.useState)(!1);
          return (0, Bs.useLayoutEffect)((() => {
            const ds = ss.current;
            if (!ds) return;
            const xs = document.querySelector(`.${Ss.g}`),
              Bs = document.querySelector(`.${Ss.k}`),
              Gs = () => {
                var ss;
                const Gs = ds.querySelector(".FrontlineTeamTrack"),
                  Ys = (0, Es.getRemInPx)(),
                  Xs = ds.getBoundingClientRect().width - 2 * (null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.getBoundingClientRect().width) && void 0 !== ss ? ss : 0),
                  rs = window.innerWidth / 2,
                  qs = xs ? xs.getBoundingClientRect().right : 0,
                  Ns = Bs ? Bs.getBoundingClientRect().left : window.innerWidth,
                  Ks = Math.min(rs - qs, Ns - rs) - Ss.c - Xs / 2,
                  ws = Ks < 6 * Ys,
                  Ls = ws ? (window.innerWidth - Xs) / 2 - Ss.c : Ks;
                ds.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Ls,14*Ys)))}px`), fs(ws)
              };
            Gs();
            const Ys = new ResizeObserver(Gs);
            for (const ss of [ds, xs, Bs]) ss && Ys.observe(ss);
            return window.addEventListener("resize", Gs), () => {
              Ys.disconnect(), window.removeEventListener("resize", Gs)
            }
          }), [ss, ds]), xs
        }(fs, "scoreboard" === ds.wire[0]);
        if ("scoreboard" !== ds.wire[0]) return null;
        const [, Ys, Xs, rs, qs, , Ns] = ds.wire, Ks = "Red" === Ys ? "Blue" : "Red";
        return (0, Zs.jsxs)("div", {
          className: es()("FrontlineScoreboardContainer", {
            Below: Gs
          }),
          children: [(0, Zs.jsxs)("div", {
            ref: fs,
            className: "FrontlineScoreboard",
            children: [(0, Zs.jsx)(ns, {}), (0, Zs.jsx)(Qs, {
              team: Ys,
              tickets: Xs,
              goal: qs,
              side: "Friendly"
            }), (0, Zs.jsx)("div", {
              className: "FrontlinePoints",
              children: Ns.map((ss => (0, Zs.jsx)(As, {
                className: "FrontlinePoint",
                point: ss
              }, ss[0])))
            }), (0, Zs.jsx)(Qs, {
              team: Ks,
              tickets: rs,
              goal: qs,
              side: "Enemy"
            })]
          }), (0, Zs.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Zs.jsx)(Ps, {
              endsAt: ds.endsAt
            }), (0, Zs.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: xs("frontlineHud:ticketGoal", {
                goal: qs
              })
            })]
          })]
        })
      }));

    function Qs(ss) {
      let {
        team: ds,
        tickets: xs,
        goal: fs,
        side: Bs
      } = ss;
      const {
        t: Gs
      } = (0, bs.I)(), Ys = String(xs).padStart(3, "0"), Xs = Ys.search(/[1-9]/), rs = -1 === Xs ? Ys : Ys.slice(0, Xs), Es = Math.min(20, Math.floor(xs / fs * 20));
      return (0, Zs.jsxs)("div", {
        className: es()("FrontlineTeamScore", Bs, `Team-${ds}`),
        children: [(0, Zs.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Zs.jsx)("span", {
            className: "Lead",
            children: rs
          }), -1 !== Xs && Ys.slice(Xs)]
        }), (0, Zs.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Zs.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Gs(Cs[ds])
          }), (0, Zs.jsx)(ks, {
            segments: 20,
            lit: Es
          })]
        })]
      })
    }

    function ks(ss) {
      let {
        segments: ds,
        lit: xs
      } = ss;
      return (0, Zs.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: ds
        }, ((ss, ds) => (0, Zs.jsx)("i", {
          className: es()({
            Lit: ds < xs
          })
        }, ds)))
      })
    }

    function Ps(ss) {
      let {
        endsAt: ds
      } = ss;
      const xs = (0, cs.f)(ds);
      return (0, Zs.jsx)("div", {
        className: es()("FrontlineClock", {
          Urgent: xs <= 60
        }),
        children: (0, cs.b)(xs)
      })
    }

    function ns() {
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Zs.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Ms = xs(42873);
    class ts {
      constructor(ss) {
        this.hud = ss, this.points = new Ms.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ss, ds) {
        this.points.setRender(ss);
        const xs = this.hud.getScoreboard().wire;
        if ("scoreboard" === xs[0] && this.points.hasMarkers())
          for (const [fs, , , , , , Bs] of xs[6]) Bs && this.points.update(fs, Bs[0], Bs[1] + 2.5, Bs[2], ds)
      }
    }
    var hs = xs(8192),
      Ds = xs(4154);
    const sj = "frontlineRoundEndChanged";
    class jj {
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
      ZE(ss) {
        const ds = "roundEnd" === ss[0] ? performance.now() + ss[5] : 0;
        this.view = {
          wire: ss,
          key: this.view.key + 1,
          endsAt: ds
        }, qs.k.EE(sj, this.view, !0)
      }
    }
    var dj = xs(3574);
    const xj = (0, Bs.lazy)((() => (0, Ds.c)(Promise.all([xs.e(294), xs.e(247)]).then((() => xs(56667))), (ss => ss.FrontlineMvpLineup)))),
      fj = [4800, 4e3, 3200],
      Jj = [1, 0, 2],
      Bj = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Gj = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Yj(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Ws.f)(sj, ds.getView()),
        fs = (0, cs.d)(xs.endsAt);
      return "roundEnd" !== xs.wire[0] || 1e3 * fs < -2e3 ? null : (0, Zs.jsx)(Xj, {
        wire: xs.wire,
        secondsLeft: Math.max(0, Math.ceil(fs))
      }, xs.key)
    }
    const Xj = (0, Bs.memo)((function(ss) {
      let {
        wire: ds,
        secondsLeft: xs
      } = ss;
      const {
        t: Gs
      } = (0, bs.I)();
      (0, Bs.useEffect)((() => (0, dj.c)()), []);
      const [, Ys, Xs, rs, Es, , qs, Ns] = ds, Ks = (0, Bs.useMemo)((() => Jj.filter((ss => ss < Ns.length))), [Ns]), ws = (0, Bs.useMemo)((() => Ks.map((ss => {
        const [, , , , , ds, xs] = Ns[ss];
        return {
          cosmetics: fs.map(((ss, xs) => [ss, ds[xs]])),
          size: 0 === ss ? 1.15 : .85,
          heldGun: {
            name: xs,
            aimed: 0 === ss
          },
          showAfterMs: fj[ss]
        }
      }))), [Ns, Ks]);
      return (0, Zs.jsxs)("div", {
        className: es()("FrontlineRoundEnd", `Result-${Ys}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Zs.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Zs.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Zs.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Zs.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Zs.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Ls = Gs(Bj[Ys]), /\p{Script=Arabic}/u.test(Ls) ? [Ls] : (0, hs.d)(Ls)).map(((ss, ds) => (0, Zs.jsx)("span", {
              style: {
                "--letter": ds
              },
              children: ss
            }, ds)))]
          }), (0, Zs.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Xs && "victory" === Ys && (0, Zs.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Gs("frontlineRoundEnd:comeback")
            }), (0, Zs.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Zs.jsx)("b", {
                className: "Friendly",
                children: rs
              }), " \u2013 ", (0, Zs.jsx)("b", {
                className: "Enemy",
                children: Es
              })]
            })]
          })]
        }), Ks.length > 0 && (0, Zs.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Ks.length
          },
          children: [(0, Zs.jsx)(Bs.Suspense, {
            fallback: null,
            children: (0, Zs.jsx)(xj, {
              className: "FrontlineRoundEndLineup",
              players: ws
            })
          }), Ks.map((ss => (0, Zs.jsx)(rj, {
            mvp: Ns[ss],
            place: ss
          }, ss)))]
        }), (0, Zs.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Gs("frontlineRoundEnd:nextFront", {
            map: qs,
            seconds: String(xs)
          })
        })]
      });
      var Ls
    }));

    function rj(ss) {
      let {
        mvp: ds,
        place: xs
      } = ss;
      const {
        t: fs
      } = (0, bs.I)(), [Bs, Gs, Ys, Xs, rs] = ds, [Es, qs] = fs(function(ss, ds) {
        return 1 === ds && "damage" !== ss ? `frontlineRoundEnd:${ss}One` : `frontlineRoundEnd:${ss}`
      }(Ys, Xs), {
        name: "\0",
        count: Xs.toLocaleString()
      }).split("\0");
      return (0, Zs.jsxs)("div", {
        className: es()("FrontlineMvpCard", `Place-${xs+1}`, `Team-${Gs}`),
        style: {
          "--revealMs": `${fj[xs]}ms`
        },
        children: [(0, Zs.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Zs.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Zs.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: fs(Gj[xs])
        }), (0, Zs.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Es, (0, Zs.jsx)("span", {
            className: "FrontlineMvpName",
            children: Bs
          }), qs]
        }), (0, Zs.jsx)("div", {
          className: "FrontlineMvpKit",
          children: rs
        })]
      })
    }
    const Ej = function(ss, ds, xs, fs) {
      let {
        localPlayerId: Xs
      } = fs;
      const rs = new ys,
        Es = new jj;
      let qs = null,
        Ns = null,
        Ks = null,
        ws = null,
        Ls = null,
        Vs = [!1, !1];
      const Fs = () => {
        var ss, ds;
        const [xs, fs] = Vs;
        null === (ss = Ns) || void 0 === ss || ss.dW(!xs), null === (ds = Ks) || void 0 === ds || ds.dW(!fs)
      };
      return {
        onCreate: ss => {
          qs = ss, Ns = new us(ss, Xs), Ks = new Ys.b(ss, Xs), ws = new ts(rs), Fs(), Ls = (0, Gs.P)((0, Bs.createElement)(Bs.Fragment, null, (0, Bs.createElement)(os, {
            hud: rs,
            crosshair: Ns,
            damage: Ks,
            markers: ws
          }), (0, Bs.createElement)(Yj, {
            controller: Es
          })))
        },
        onClose: () => {
          var ss, ds, xs, fs;
          null === (ss = Ls) || void 0 === ss || ss(), null === (ds = Ns) || void 0 === ds || ds.dispose(), Ns = null, null === (xs = Ks) || void 0 === xs || xs.dispose(), Ks = null, null === (fs = ws) || void 0 === fs || fs.points.dispose(), ws = null, qs = null
        },
        onAfterRender: (ss, ds) => {
          var xs, fs, Bs, Gs, Ys;
          null === (xs = Ns) || void 0 === xs || xs.frame(ss, ds.tanHalfFovY), null === (fs = Ks) || void 0 === fs || fs.frame(ds.cameraHeading), null === (Bs = ws) || void 0 === Bs || Bs.frame(ds, null !== (Gs = null === (Ys = qs) || void 0 === Ys ? void 0 : Ys.getPositionView(Xs)) && void 0 !== Gs ? Gs : null)
        },
        onReceivedMessageFromServer: (ss, ds) => {
          "frontlineHud" === ss ? rs.ZE(ds) : "frontlineScoreboard" === ss ? rs.receiveScoreboard(ds) : "frontlineRoundEnd" === ss ? Es.ZE(ds) : "frontlinePrefs" === ss && (Vs = ds, Fs())
        }
      }
    }
  },
  42871: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(66),
      Bs = xs(1518);
    const Gs = (0, fs.memo)((function(ss) {
      let {
        controller: ds
      } = ss;
      return (0, Bs.jsxs)("div", {
        className: "DamageFeedback",
        ref: ds.bindElement,
        children: [(0, Bs.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Bs.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Bs.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42866: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs
    });
    var fs = xs(19);
    const Bs = "DamageFeedbackArcsShown",
      Gs = .45,
      Ys = .2;
    class Xs {
      constructor(ss, ds) {
        let {
          arcs: xs = !0,
          edgeGlow: Bs = !0,
          lowHealthShade: Gs = !0,
          enabled: Ys = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = ds, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.lJ = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
          var ds, xs;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== ds ? ds : null, this.arcLayer = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== xs ? xs : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: xs,
          edgeGlow: Bs,
          lowHealthShade: Gs
        }, this.enabled = Ys, this.token = fs.k.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: ds,
            zJ: xs
          } = ss;
          this.onHurt(ds, xs)
        })), this.syncHealth(), this.showCustomDamage()
      }
      dW(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const ds of this.arcs) this.drawArcAngle(ds)
      }
      dispose() {
        fs.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Bs)
      }
      showCustomDamage() {
        document.body.classList.toggle(Bs, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ss = this.api.getClientOption(this.localPlayerId, "_health"),
          ds = this.api.getClientOption(this.localPlayerId, "_shield"),
          xs = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ss, this.readHealth) && Object.is(ds, this.readShield) && Object.is(xs, this.readMaxHealth)) return;
        if (this.readHealth = ss, this.readShield = ds, this.readMaxHealth = xs, null === ss || void 0 === ss || !xs) return this.lastHealthPool = null, this.maxHealth = null, this.lJ = 1, this.dead = !1, void this.drawLow();
        const fs = ss + (null !== ds && void 0 !== ds ? ds : 0);
        if (null !== this.lastHealthPool && fs < this.lastHealthPool) {
          const ss = performance.now(),
            ds = (this.lastHealthPool - fs) / xs;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ds,
            at: this.lastDrop.at
          } : {
            frac: ds,
            at: ss
          }
        }
        this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = fs, this.maxHealth = xs, this.lJ = ss > 0 ? ss / xs : 1, this.drawLow()
      }
      onHurt(ss, ds) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const xs = Math.min(1, this.takeDamageFrac(ds) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, xs), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * xs)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ds
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ds
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = Es((Gs - this.lJ) / .25),
          ds = Es((Ys - this.lJ) / .15000000000000002),
          xs = this.lJ < Gs;
        this.lowLayer.classList.toggle("Active", xs), this.lowLayer.classList.toggle("Critical", this.lJ < Ys), this.lowLayer.style.opacity = String(xs ? .55 + .3 * ss + .15 * ds : 0)
      }
      showArc(ss, ds) {
        var xs, fs;
        if (!this.arcLayer) return;
        let Bs = this.arcs.find((ds => rs(ds.direction, ss) < .6));
        if (!Bs) {
          const ds = document.createElement("div");
          ds.className = "DamageFeedbackArc", ds.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ds), Bs = {
            element: ds,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Bs)
        }
        Bs.direction = ss, this.drawArcAngle(Bs);
        const Gs = Bs.fade ? Number(getComputedStyle(Bs.element).opacity) : 0;
        null === (xs = Bs.fade) || void 0 === xs || xs.cancel(), null === (fs = Bs.pop) || void 0 === fs || fs.cancel(), Bs.element.style.opacity = "1";
        const Ys = Bs.element.animate([{
          opacity: Gs
        }, {
          opacity: 1
        }], 144);
        Bs.fade = Ys, Bs.pop = Bs.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ds
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Xs = Bs;
        Ys.onfinish = () => {
          if (Xs.fade !== Ys) return;
          const ss = Xs.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = Ys.startTime, Xs.fade = ss, ss.onfinish = () => {
            Xs.fade === ss && (Xs.element.remove(), qs(this.arcs, Xs))
          }
        }
      }
      drawArcAngle(ss) {
        const ds = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(ds - ss.drawnAngle) > .005) && (ss.drawnAngle = ds, ss.element.style.rotate = `${ds}rad`)
      }
      flashEdge(ss, ds) {
        var xs, fs, Bs;
        if (!this.root) return;
        let Gs = this.flashes.find((ds => null === ds.angle || null === ss ? ds.angle === ss : rs(ds.angle, ss) < .5));
        if (!Gs) {
          const ds = document.createElement("div");
          ds.className = "DamageFeedbackFlash";
          const xs = ds.appendChild(document.createElement("div"));
          xs.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ds, this.arcLayer), Gs = {
            element: ds,
            glow: xs,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(Gs)
        }
        const Ys = null === (xs = Gs.animation) || void 0 === xs || null === (fs = xs.effect) || void 0 === fs ? void 0 : fs.getComputedTiming().progress,
          Xs = null === Ys || void 0 === Ys ? 0 : Gs.level * (1 - Ys);
        Gs.level = Math.min(1, Math.max(ds, Xs + .6 * ds)), Gs.angle = ss;
        const {
          x: Es,
          y: Ns,
          rx: Ks,
          ry: ws
        } = function(ss, ds) {
          const xs = window.innerWidth,
            fs = window.innerHeight;
          if (null === ss) return {
            x: xs / 2,
            y: fs / 2,
            rx: 0,
            ry: 0
          };
          const Bs = Math.sin(ss),
            Gs = -Math.cos(ss),
            Ys = xs / 2 / Math.max(1e-6, Math.abs(Bs)),
            Xs = fs / 2 / Math.max(1e-6, Math.abs(Gs)),
            rs = Math.min(Ys, Xs),
            Es = Math.round(xs / 2 + Bs * rs),
            qs = Math.round(fs / 2 + Gs * rs),
            Ns = fs / 100 * (.85 + .25 * ds),
            Ks = Ys <= Xs,
            ws = Math.round((Ks ? 30 : 74) * Ns),
            Ls = Math.round((Ks ? 58 : 26) * Ns);
          return {
            x: Es,
            y: qs,
            rx: ws,
            ry: Ls
          }
        }(ss, Gs.level), {
          style: Ls
        } = Gs.glow;
        Gs.glow.classList.toggle("Everywhere", null === ss), Ls.setProperty("--glowX", `${Es}px`), Ls.setProperty("--glowY", `${Ns}px`), Ls.setProperty("--glowRx", `${Ks}px`), Ls.setProperty("--glowRy", `${ws}px`), Gs.element.style.transformOrigin = `${Es}px ${Ns}px`, null === (Bs = Gs.animation) || void 0 === Bs || Bs.cancel();
        const Vs = Gs.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Gs.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Gs.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Gs.level
        });
        Gs.animation = Vs;
        const Fs = Gs;
        Vs.onfinish = () => {
          Fs.animation === Vs && (Fs.element.remove(), qs(this.flashes, Fs))
        }
      }
      clearHits() {
        for (const fs of this.arcs) {
          var ss, ds;
          null === (ss = fs.fade) || void 0 === ss || ss.cancel(), fs.fade = null, null === (ds = fs.pop) || void 0 === ds || ds.cancel(), fs.element.remove()
        }
        this.arcs.length = 0;
        for (const fs of this.flashes) {
          var xs;
          null === (xs = fs.animation) || void 0 === xs || xs.cancel(), fs.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function rs(ss, ds) {
      return Math.abs(Math.atan2(Math.sin(ss - ds), Math.cos(ss - ds)))
    }

    function Es(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function qs(ss, ds) {
      const xs = ss.indexOf(ds); - 1 !== xs && ss.splice(xs, 1)
    }
  },
  8192: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    const fs = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Bs(ss) {
      return null === fs ? Array.from(ss) : Array.from(fs.segment(ss), (ss => {
        let {
          segment: ds
        } = ss;
        return ds
      }))
    }
  },
  41767: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss) {
      let ds = fs.get(ss);
      return ds || (ds = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, fs.set(ss, ds)), ds
    }

    function Gs(ss, ds) {
      const xs = Bs(ss);
      xs.hidden !== ds && (xs.hidden = ds, ss.hidden = ds)
    }

    function Ys(ss, ds, xs) {
      const fs = Bs(ss);
      fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
    }
  },
  40224: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = {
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