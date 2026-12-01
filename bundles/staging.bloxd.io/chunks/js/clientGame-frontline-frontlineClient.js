export const id = 18;
export const ids = [18];
export const modules = {
  39046: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Nx,
      d: () => Ax,
      f: () => ix,
      h: () => ox
    });
    var rx = Ox(35970),
      Kx = Ox(3663),
      hx = Ox(3667),
      cx = Ox(10186),
      Jx = Ox(1770),
      tx = Ox(64),
      Sx = Ox(83),
      Dx = Ox(1484);

    function ox() {
      var xx;
      return (0, Jx.i)(Kx.c, (0, Kx.x)()), (0, Dx.jsx)(Dx.Fragment, {
        children: null === (xx = (0, Kx.x)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function ix(xx) {
      var Hx;
      let {
        show: Ox
      } = xx;
      (0, Jx.i)(Kx.c, (0, Kx.x)());
      const Sx = null === (Hx = (0, Kx.x)()) || void 0 === Hx ? void 0 : Hx.menu;
      return (0, tx.useEffect)((() => {
        var xx;
        Ox || (null === Sx || void 0 === Sx || null === (xx = Sx.onClose) || void 0 === xx || xx.call(Sx), (0, hx.t)())
      }), [Ox, Sx]), (0, tx.useEffect)((() => Ox ? (0, cx.f)(hx.y, hx.h) : void 0), [Ox]), (0, Dx.jsx)(rx.d, {
        showing: Ox,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sx || void 0 === Sx ? void 0 : Sx.content
      })
    }
    const Xx = new Map,
      Ix = new Set;

    function jx(xx, Hx) {
      Hx ? Xx.set(xx, Hx) : Xx.delete(xx);
      for (const Ox of Ix) Ox()
    }

    function Nx(xx) {
      let {
        placement: Hx = "bottom"
      } = xx;
      const Ox = (0, tx.useRef)(null);
      return (0, tx.useLayoutEffect)((() => {
        const xx = Ox.current;
        return jx(Hx, xx), () => {
          Xx.get(Hx) === xx && jx(Hx, null)
        }
      }), [Hx]), (0, Dx.jsx)("div", {
        ref: Ox,
        id: `clientGameHud-${Hx}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ax(xx) {
      let {
        children: Hx,
        placement: Ox = "bottom"
      } = xx;
      const [rx, Kx] = (0, tx.useState)((() => {
        var xx;
        return null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null
      }));
      return (0, tx.useEffect)((() => {
        const xx = () => {
          var xx;
          Kx(null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null)
        };
        return Ix.add(xx), xx(), () => {
          Ix.delete(xx)
        }
      }), [Ox]), rx ? (0, Sx.createPortal)(Hx, rx) : null
    }
  },
  35970: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(5638),
      Kx = Ox(5646);

    function hx(xx) {
      let {
        children: Hx,
        showing: Ox,
        globallyUniqueKey: hx,
        alwaysMountChildren: cx = !1,
        doGameplayStartStopOnShow: Jx = !0,
        keepsMovement: tx = !1
      } = xx;
      return (0, Kx.b)(!0, Ox, hx, tx), (0, rx.c)(Jx, Ox), Ox || cx ? Hx : null
    }
  },
  36131: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      f: () => tx,
      j: () => Sx,
      n: () => Dx,
      o: () => Ix
    });
    var rx = Ox(64),
      Kx = Ox(4603),
      hx = Ox(3735),
      cx = Ox(21);
    const Jx = 8,
      tx = "InGameHeaderContainer",
      Sx = "TopRightElements";

    function Dx(xx) {
      const [Hx] = (0, Kx.e)(), [Ox, hx] = (0, rx.useState)(!1);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const Hx = document.querySelector(`.${tx}`),
          Ox = document.querySelector(`.${Sx}`),
          rx = () => {
            const rx = xx.getBoundingClientRect(),
              Kx = Hx ? Hx.getBoundingClientRect().right : 0,
              cx = Ox ? Ox.getBoundingClientRect().left : window.innerWidth,
              tx = rx.left < Kx + Jx,
              Sx = rx.right > cx - Jx;
            hx(tx || Sx)
          };
        rx();
        const Kx = new ResizeObserver(rx);
        return Kx.observe(xx), Hx && Kx.observe(Hx), Ox && Kx.observe(Ox), () => {
          Kx.disconnect()
        }
      }), [xx, Hx]), Ox
    }
    const ox = `.InGameUi .${tx}`,
      ix = [ox, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Xx = 1e3;

    function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Kx, tx] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const rx = new ResizeObserver((() => {
          Sx()
        }));
        rx.observe(xx), Hx && Hx !== xx && rx.observe(Hx);
        let Kx = [];

        function Sx() {
          var hx, cx, Sx;
          const Dx = xx.getBoundingClientRect(),
            Xx = function() {
              const xx = ix.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              for (const Hx of xx) Kx.includes(Hx) || rx.observe(Hx);
              for (const Hx of Kx) xx.includes(Hx) || rx.unobserve(Hx);
              return Kx = xx, xx
            }(),
            Ix = Xx.filter((xx => {
              const Hx = xx.getBoundingClientRect();
              return Hx.width > 0 && Hx.height > 0 && Dx.left < Hx.right + Jx && Dx.right > Hx.left - Jx
            }));
          if (0 === Ix.length && !Ox) return void tx(null);
          const jx = Xx.find((xx => xx.matches(ox))),
            Nx = Math.max(null !== (hx = null === jx || void 0 === jx ? void 0 : jx.getBoundingClientRect().bottom) && void 0 !== hx ? hx : 0, ...Ix.map((xx => xx.getBoundingClientRect().bottom))),
            Ax = null !== (cx = null === Hx || void 0 === Hx || null === (Sx = Hx.offsetParent) || void 0 === Sx ? void 0 : Sx.getBoundingClientRect().top) && void 0 !== cx ? cx : 0;
          tx(Math.ceil(Nx + Jx / 2) - Math.round(Ax))
        }
        const Dx = setInterval(Sx, Xx);
        Sx(), window.addEventListener("resize", Sx);
        const Ix = (0, cx.m)(hx.f, Sx);
        return () => {
          rx.disconnect(), clearInterval(Dx), window.removeEventListener("resize", Sx), Ix()
        }
      }), [xx, Hx, Ox]), Kx
    }
  },
  39061: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx,
      g: () => Kx,
      k: () => hx
    });
    var rx = Ox(64);

    function Kx(xx) {
      return Jx(xx, tx)
    }

    function hx(xx) {
      return Jx(xx, Sx)
    }

    function cx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function Jx(xx, Hx) {
      const [, Ox] = (0, rx.useState)(null);
      return (0, rx.useEffect)((() => {
        if (0 === xx) return;
        const rx = window.setInterval((() => {
          const rx = Hx(xx);
          Ox((Hx => (null === Hx || void 0 === Hx ? void 0 : Hx.endsAt) === xx && Hx.value === rx ? Hx : {
            endsAt: xx,
            value: rx
          }))
        }), 250);
        return () => {
          window.clearInterval(rx)
        }
      }), [xx, Hx]), Hx(xx)
    }

    function tx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function Sx(xx) {
      return Math.max(0, Math.ceil(tx(xx)))
    }
  },
  39096: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    const rx = [{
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

    function Kx(xx, Hx, Ox) {
      const Kx = Math.abs(xx - Hx),
        hx = Date.now() - Ox;
      for (const cx of rx)
        if (xx < cx.maxDist) return Kx >= cx.hardUpdateDist || hx > cx.timeBetweenSoftChecks && Kx >= cx.softUpdateDist;
      return !1
    }
  },
  10186: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      f: () => Kx
    });
    let rx = null;
    const Kx = function(xx) {
        const Hx = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rx = Hx, () => {
          rx === Hx && (rx = null)
        }
      },
      hx = () => {
        var xx;
        return null !== (xx = rx) && void 0 !== xx && xx.canCycle() ? rx.cycle : null
      }
  },
  40902: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      var rx;
      const {
        width: Kx,
        height: hx
      } = Ox, cx = null !== (rx = xx.text) && void 0 !== rx ? rx : xx, Jx = (cx.x / 100 - .5) * Kx, tx = (cx.y / 100 - .5) * hx, Sx = Kx / 2 - Hx.x;
      if (null !== xx.text && Math.abs(Jx) <= Sx && tx >= Hx.top - hx / 2 && tx <= hx / 2 - Hx.bottom) return {
        x: cx.x,
        y: cx.y
      };
      const Dx = Math.min(0 === Jx ? 1 / 0 : Sx / Math.abs(Jx), tx > 0 ? (hx / 2 - Hx.bottom) / tx : tx < 0 ? (Hx.top - hx / 2) / tx : 1 / 0);
      return !Number.isFinite(Dx) || Dx < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Jx * Dx / Kx * 100,
        y: 50 + tx * Dx / hx * 100
      }
    }
    Ox.d(Hx, {
      c: () => rx
    })
  },
  41832: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    const rx = 1e3;

    function Kx(xx, Hx) {
      const Ox = performance.now() + xx;
      return 0 !== Hx && Math.abs(Ox - Hx) < rx ? Hx : Ox
    }
  },
  41840: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => tx
    });
    var rx = Ox(39096),
      Kx = Ox(1360),
      hx = Ox(1430),
      cx = Ox(40841),
      Jx = Ox(40902);
    class tx {
      constructor(xx, Hx) {
        var Ox;
        this.classes = xx, this.distanceKey = Hx, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.wI = !1, this.cW = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.cW), null === (Ox = window.visualViewport) || void 0 === Ox || Ox.addEventListener("resize", this.cW)
      }
      bindMarker(xx) {
        const Hx = this.refs.get(xx);
        if (Hx) return Hx;
        const Ox = Hx => {
          var rx;
          null === (rx = this.markers.get(xx)) || void 0 === rx || rx.stopObserving(), this.markers.delete(xx), Hx && !this.wI ? (this.markers.set(xx, this.mount(Hx)), this.refs.set(xx, Ox)) : this.refs.delete(xx)
        };
        return this.refs.set(xx, Ox), Ox
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(xx) {
        this.render = xx
      }
      update(xx, Hx, Ox, rx, Kx) {
        const hx = this.markers.get(xx);
        hx && (hx.target ??= [0, 0, 0], hx.target[0] = Hx, hx.target[1] = Ox, hx.target[2] = rx, this.place(hx), this.pH(hx, Kx && Math.hypot(Hx - Kx[0], Ox - Kx[1], rx - Kx[2])))
      }
      dispose() {
        var xx;
        this.wI = !0, window.removeEventListener("resize", this.cW), null === (xx = window.visualViewport) || void 0 === xx || xx.removeEventListener("resize", this.cW);
        for (const Hx of this.markers.values()) Hx.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(xx) {
        const {
          render: Hx,
          viewport: Ox
        } = this;
        if (!Hx || !xx.target) return;
        const rx = (50 - Hx.screenBandPct.y) / 100 * Ox.height,
          Kx = {
            x: xx.halfSize.width + 8,
            top: xx.halfSize.height + 8,
            bottom: xx.halfSize.height + xx.labelsBelow + rx
          },
          hx = Hx.projectWorldPosToViewport(xx.target),
          tx = null !== hx && void 0 !== hx ? hx : Hx.projectWorldPosToScreenPos(xx.target),
          Sx = (0, Jx.c)({
            x: tx.x,
            y: tx.y,
            text: hx
          }, Kx, Ox);
        (0, cx.b)(xx.root, Math.round(100 * Sx.x) / 100, Math.round(100 * Sx.y) / 100)
      }
      pH(xx, Hx) {
        if (null === Hx) return void(null !== xx.metres && (xx.metres = null, xx.distance.textContent = ""));
        const Ox = Date.now();
        (null === xx.metres || (0, rx.e)(Hx, xx.metres, xx.metresShownAt)) && (xx.metres = Math.round(Hx), xx.metresShownAt = Ox, xx.distance.textContent = (0, Kx.z)(hx.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(xx.metres)
        }))
      }
      mount(xx) {
        const Hx = {
            root: xx,
            distance: xx.querySelector(`.${this.classes.distance}`),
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
          Ox = xx.querySelector(`.${this.classes.labels}`),
          rx = new ResizeObserver((() => {
            Hx.halfSize = {
              width: Math.max(xx.offsetWidth, Ox.offsetWidth) / 2,
              height: xx.offsetHeight / 2
            }, Hx.labelsBelow = Ox.offsetTop + Ox.offsetHeight - xx.offsetHeight, this.place(Hx)
          }));
        return rx.observe(xx, {
          box: "border-box"
        }), rx.observe(Ox, {
          box: "border-box"
        }), Hx.stopObserving = () => {
          rx.disconnect()
        }, Hx
      }
    }
  },
  41818: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => SH
    });
    const rx = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back"];
    var Kx = Ox(64),
      hx = Ox(3663),
      cx = Ox(41825),
      Jx = Ox(39388),
      tx = Ox(39067),
      Sx = Ox(2082),
      Dx = Ox(21);
    const ox = {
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
    const ix = 32;

    function Xx(xx, Hx, Ox, rx) {
      return {
        tag: "line",
        attrs: {
          x1: xx,
          y1: Hx,
          x2: Ox,
          y2: rx,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Ix(xx) {
      return {
        tag: "circle",
        attrs: {
          cx: ix,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ix,
          r: xx,
          class: "Fill"
        }
      }
    }

    function jx(xx, Hx) {
      return {
        tag: "path",
        attrs: {
          d: xx,
          "stroke-width": Hx
        }
      }
    }

    function Nx(xx, Hx, Ox) {
      return {
        tag: "circle",
        attrs: {
          cx: ix,
          cy: ix,
          r: xx,
          "stroke-width": Hx,
          class: Ox
        }
      }
    }

    function Ax(xx, Hx, Ox) {
      return {
        tag: "text",
        attrs: {
          x: xx,
          y: Hx,
          class: "Fill Label"
        },
        text: Ox
      }
    }
    const fx = {
      pistol: xx => [Xx(ix, ix - xx - 5, ix, ix - xx), Xx(ix - xx - 5, ix, ix - xx, ix), Xx(ix + xx, ix, ix + xx + 5, ix), Ix(1.4)],
      rifle: xx => [Xx(ix, ix - xx - 8, ix, ix - xx), Xx(ix, ix + xx, ix, ix + xx + 8), Xx(ix - xx - 8, ix, ix - xx, ix), Xx(ix + xx, ix, ix + xx + 8, ix), Ix(1)],
      smg: xx => {
        const Hx = Math.PI / 2,
          Ox = [];
        for (let cx = 0; cx < 4; cx++) Ox.push((Kx = cx * Hx + .35, hx = (cx + 1) * Hx - .35, jx(`M${ix+(rx=6+xx)*Math.cos(Kx)} ${ix+rx*Math.sin(Kx)} A${rx} ${rx} 0 0 1 ${ix+rx*Math.cos(hx)} ${ix+rx*Math.sin(hx)}`, 2)));
        var rx, Kx, hx;
        return [...Ox, Ix(1.4)]
      },
      shotgun: xx => [Nx(xx, 3, "Ring Outline"), Nx(xx, 1.5, "Ring")],
      marksman: xx => [jx(`M${26-xx/2} ${39+xx/2} L32 33 L${38+xx/2} ${39+xx/2}`, 2), Xx(14 - xx, ix, 24 - xx, ix, 1.5), Xx(40 + xx, ix, 50 + xx, ix, 1.5), Xx(14 - xx, 30, 14 - xx, 34, 1.5), Xx(50 + xx, 30, 50 + xx, 34, 1.5)],
      machineGun: xx => {
        const Hx = 10 + xx,
          Ox = [];
        for (const [rx, Kx] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Ox.push(jx(`M${ix+rx*Hx} ${ix+Kx*(Hx-5)} L${ix+rx*Hx} ${ix+Kx*Hx} L${ix+rx*(Hx-5)} ${ix+Kx*Hx}`, 2));
        return [...Ox, Xx(ix, 28, ix, 36, 1.5), Xx(28, ix, 36, ix, 1.5)]
      },
      launcher: () => [Xx(14, 30, 50, 30, 1.5), Xx(ix, 24, ix, 52, 1.5), Xx(28, 38, 36, 38, 1.5), Xx(29, 44, 35, 44, 1.5), Xx(30, 50, 34, 50, 1.5), Ax(38, 40, "100"), Ax(37, 46, "200"), Ix(1.4, 30)],
      melee: () => [jx("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Ix(1.2)],
      throwable: () => [Ix(1.6)]
    };

    function Tx(xx) {
      let {
        tag: Hx,
        attrs: Ox,
        text: rx
      } = xx, Kx = `<${Hx}`;
      for (const [hx, cx] of Object.entries(Ox)) Kx += ` ${hx}="${cx}"`;
      return void 0 === rx ? `${Kx}/>` : `${Kx}>${rx}</${Hx}>`
    }
    class ax {
      constructor(xx, Hx) {
        this.api = xx, this.localPlayerId = Hx, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = xx => {
          this.element = xx, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, xx && !this.enabled && (xx.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Sx.getRemInPx)()))
        }, this.tokens = [Dx.j.subscribe("aimingOverlay", (xx => {
          this.sniperOverlay = "sniper" === xx
        })), Dx.j.subscribe("mouseState", (xx => {
          let {
            isDown: Hx
          } = xx;
          this.mouseDown = Hx
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      aY(xx) {
        xx !== this.enabled && (this.enabled = xx, this.drawnVisible = null, xx || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(xx, Hx) {
        var Ox, rx;
        if (!this.enabled) return;
        const {
          api: Kx
        } = this, hx = Kx.isAlive(this.localPlayerId) && null !== (Ox = null === (rx = Kx.Vrx(this.localPlayerId)) || void 0 === rx ? void 0 : rx.name) && void 0 !== Ox ? Ox : null, cx = (Jx = hx) && ox[Jx] || null;
        var Jx;
        if (this.setOwnsCrosshair(null !== cx), !this.element) return;
        const tx = Kx.getHeldGunInaccuracy(),
          Sx = null !== tx,
          Dx = null !== cx && !this.sniperOverlay && Kx.isCrosshairShown();
        if (Dx !== this.drawnVisible && (this.drawnVisible = Dx, this.element.style.display = Dx ? "block" : "none"), !Dx) return;
        const ix = Sx ? function(xx) {
            return "launcher" === xx || "melee" === xx || "throwable" === xx ? "none" : "shotgun" === xx ? "cone" : "offset"
          }(cx) : "none",
          Xx = null !== tx && void 0 !== tx ? tx : 0;
        "cone" === ix ? this.drawCone(cx, this.coneRadiusVh(Xx, Hx) * this.gapPerVh, xx) : (this.coneDrawn = !1, this.draw(cx, "none" === ix ? 2 : this.offsetGap(Xx)));
        const Ix = !Sx && this.mouseDown;
        Ix !== this.drawnPressed && (this.drawnPressed = Ix, this.element.classList.toggle("Pressed", Ix))
      }
      dispose() {
        for (const xx of this.tokens) Dx.j.unsubscribe(xx);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(xx, Hx) {
        var Ox, rx;
        xx !== this.drawnFamily ? (this.drawnFamily = xx, this.drawnGap = Hx, this.element.innerHTML = function(xx, Hx) {
          return `<svg viewBox="0 0 64 64">${fx[xx](Hx).map(Tx).join("")}</svg>`
        }(xx, Hx), this.shapes = Array.from(null !== (Ox = null === (rx = this.element.firstElementChild) || void 0 === rx ? void 0 : rx.children) && void 0 !== Ox ? Ox : [])) : Hx !== this.drawnGap && (this.drawnGap = Hx, function(xx, Hx, Ox) {
          const rx = fx[Hx](Ox);
          for (let Kx = 0; Kx < rx.length; Kx++)
            for (const [Hx, Ox] of Object.entries(rx[Kx].attrs)) {
              const rx = String(Ox);
              xx[Kx].getAttribute(Hx) !== rx && xx[Kx].setAttribute(Hx, rx)
            }
        }(this.shapes, xx, Hx))
      }
      drawCone(xx, Hx, Ox) {
        xx === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Hx - this.shownRadius) * (1 - Math.exp(-Ox / 80)) : this.shownRadius = Hx, this.coneDrawn = !0, this.draw(xx, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(xx, Hx) {
        if (!(Hx > 0)) return 1;
        const Ox = xx * Jx.i / 2;
        return Math.max(50 * Math.tan(Ox) / Hx, 1)
      }
      offsetGap(xx) {
        const Hx = 2 + ((0, tx.g)(xx) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Hx) / 2)
      }
      setOwnsCrosshair(xx) {
        xx !== this.ownsCrosshair && (this.ownsCrosshair = xx, document.body.classList.toggle("FrontlineCustomCrosshair", xx))
      }
    }
    var Px = Ox(1271),
      zx = Ox.n(Px),
      Wx = Ox(39046),
      Yx = Ox(36131),
      Fx = Ox(1360),
      ux = Ox(1770),
      dx = Ox(39061),
      Gx = Ox(41830),
      bx = Ox(41832);
    const Mx = "frontlineHudChanged",
      Qx = "frontlineScoreboardChanged";
    class mx {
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
      ko(xx) {
        this.wire = xx, Dx.j.ao(Mx, xx, !0)
      }
      receiveScoreboard(xx) {
        const Hx = "scoreboard" === xx[0] ? (0, bx.e)(xx[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: xx,
          endsAt: Hx
        }, Dx.j.ao(Qx, this.scoreboard, !0)
      }
    }
    var sx = Ox(1484);
    const nx = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function lx(xx) {
      let {
        className: Hx,
        point: Ox
      } = xx;
      const [rx, Kx, hx, cx, Jx, tx] = Ox;
      return (0, sx.jsxs)("div", {
        className: zx()(Hx, `Owner-${Kx||"None"}`, `Leader-${cx||"None"}`, {
          Contested: Jx,
          Here: tx
        }),
        children: [(0, sx.jsx)("span", {
          className: "FrontlinePointLetter",
          children: rx
        }), (0, sx.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${hx}%`
          }
        })]
      })
    }
    const ex = (0, Kx.memo)((function(xx) {
        let {
          points: Hx,
          markers: Ox
        } = xx;
        const {
          t: rx
        } = (0, Fx.D)();
        return Hx ? (0, sx.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Hx.map((xx => {
            const [Hx, , , , , , , Kx] = xx;
            return (0, sx.jsxs)("div", {
              ref: Ox.points.bindMarker(Hx),
              className: "FrontlinePointMarker",
              children: [(0, sx.jsx)(lx, {
                className: "FrontlinePointMarkerTile",
                point: xx
              }), (0, sx.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Kx && (0, sx.jsx)("span", {
                  className: zx()("FrontlinePointMarkerHomeTurf", `Team-${Kx}`),
                  children: rx("frontlineHud:homeTurf", {
                    team: rx(nx[Kx])
                  })
                }), (0, sx.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Hx)
          }))
        }) : null
      })),
      px = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Ex = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Rx(xx) {
      let {
        hud: Hx,
        crosshair: Ox,
        damage: rx,
        markers: Kx
      } = xx;
      const hx = (0, ux.i)(Mx, Hx.getWire()),
        cx = (0, ux.i)(Qx, Hx.getScoreboard());
      return (0, sx.jsxs)(sx.Fragment, {
        children: [(0, sx.jsx)(Gx.b, {
          controller: rx
        }), (0, sx.jsx)(ex, {
          points: "scoreboard" === cx.wire[0] ? cx.wire[6] : null,
          markers: Kx
        }), (0, sx.jsx)(qx, {
          view: cx
        }), (0, sx.jsx)("div", {
          className: "FrontlineReticle",
          ref: Ox.bindElement
        }), (0, sx.jsx)(Wx.d, {
          children: (0, sx.jsx)(Ux, {
            wire: hx
          })
        })]
      })
    }
    const Ux = (0, Kx.memo)((function(xx) {
        let {
          wire: Hx
        } = xx;
        const {
          t: Ox
        } = (0, Fx.D)();
        if ("capture" === Hx[0]) {
          const [, xx, rx, Kx, hx, cx, Jx] = Hx, tx = Math.round(Kx / 100 * 24);
          return (0, sx.jsxs)("div", {
            className: zx()("FrontlinePlate", `Status-${rx}`, `Leader-${hx||"None"}`),
            children: [(0, sx.jsx)(Bx, {}), (0, sx.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, sx.jsx)("span", {
                className: "FrontlineObjective",
                children: xx
              }), (0, sx.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, sx.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Ox("frontlineHud:objective", {
                    point: xx,
                    friendly: cx,
                    enemy: Jx
                  })
                }), (0, sx.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Ox(px[rx])
                })]
              }), (0, sx.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Kx).padStart(3, "0"), (0, sx.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, sx.jsx)(Vx, {
              segments: 24,
              lit: tx
            })]
          })
        }
        if ("alert" === Hx[0]) {
          const [, xx, rx, Kx] = Hx;
          return (0, sx.jsxs)("div", {
            className: zx()("FrontlinePlate", "FrontlineAlert", `Tone-${Kx}`),
            children: [(0, sx.jsx)(Bx, {}), (0, sx.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Ox(Ex[xx])
            }), (0, sx.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: rx
            })]
          })
        }
        return null
      })),
      qx = (0, Kx.memo)((function(xx) {
        let {
          view: Hx
        } = xx;
        const {
          t: Ox
        } = (0, Fx.D)(), rx = (0, Kx.useRef)(null), hx = function(xx, Hx) {
          const [Ox, rx] = (0, Kx.useState)(!1);
          return (0, Kx.useLayoutEffect)((() => {
            const Hx = xx.current;
            if (!Hx) return;
            const Ox = document.querySelector(`.${Yx.f}`),
              Kx = document.querySelector(`.${Yx.j}`),
              hx = () => {
                var xx;
                const hx = Hx.querySelector(".FrontlineTeamTrack"),
                  cx = (0, Sx.getRemInPx)(),
                  Jx = Hx.getBoundingClientRect().width - 2 * (null !== (xx = null === hx || void 0 === hx ? void 0 : hx.getBoundingClientRect().width) && void 0 !== xx ? xx : 0),
                  tx = window.innerWidth / 2,
                  Dx = Ox ? Ox.getBoundingClientRect().right : 0,
                  ox = Kx ? Kx.getBoundingClientRect().left : window.innerWidth,
                  ix = Math.min(tx - Dx, ox - tx) - Yx.b - Jx / 2,
                  Xx = ix < 6 * cx,
                  Ix = Xx ? (window.innerWidth - Jx) / 2 - Yx.b : ix;
                Hx.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Ix,14*cx)))}px`), rx(Xx)
              };
            hx();
            const cx = new ResizeObserver(hx);
            for (const xx of [Hx, Ox, Kx]) xx && cx.observe(xx);
            return window.addEventListener("resize", hx), () => {
              cx.disconnect(), window.removeEventListener("resize", hx)
            }
          }), [xx, Hx]), Ox
        }(rx, "scoreboard" === Hx.wire[0]);
        if ("scoreboard" !== Hx.wire[0]) return null;
        const [, cx, Jx, tx, Dx, , ox] = Hx.wire, ix = "Red" === cx ? "Blue" : "Red";
        return (0, sx.jsxs)("div", {
          className: zx()("FrontlineScoreboardContainer", {
            Below: hx
          }),
          children: [(0, sx.jsxs)("div", {
            ref: rx,
            className: "FrontlineScoreboard",
            children: [(0, sx.jsx)(Bx, {}), (0, sx.jsx)(Lx, {
              team: cx,
              tickets: Jx,
              goal: Dx,
              side: "Friendly"
            }), (0, sx.jsx)("div", {
              className: "FrontlinePoints",
              children: ox.map((xx => (0, sx.jsx)(lx, {
                className: "FrontlinePoint",
                point: xx
              }, xx[0])))
            }), (0, sx.jsx)(Lx, {
              team: ix,
              tickets: tx,
              goal: Dx,
              side: "Enemy"
            })]
          }), (0, sx.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, sx.jsx)(wx, {
              endsAt: Hx.endsAt
            }), (0, sx.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Ox("frontlineHud:ticketGoal", {
                goal: Dx
              })
            })]
          })]
        })
      }));

    function Lx(xx) {
      let {
        team: Hx,
        tickets: Ox,
        goal: rx,
        side: Kx
      } = xx;
      const {
        t: hx
      } = (0, Fx.D)(), cx = String(Ox).padStart(3, "0"), Jx = cx.search(/[1-9]/), tx = -1 === Jx ? cx : cx.slice(0, Jx), Sx = Math.min(20, Math.floor(Ox / rx * 20));
      return (0, sx.jsxs)("div", {
        className: zx()("FrontlineTeamScore", Kx, `Team-${Hx}`),
        children: [(0, sx.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, sx.jsx)("span", {
            className: "Lead",
            children: tx
          }), -1 !== Jx && cx.slice(Jx)]
        }), (0, sx.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, sx.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: hx(nx[Hx])
          }), (0, sx.jsx)(Vx, {
            segments: 20,
            lit: Sx
          })]
        })]
      })
    }

    function Vx(xx) {
      let {
        segments: Hx,
        lit: Ox
      } = xx;
      return (0, sx.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Hx
        }, ((xx, Hx) => (0, sx.jsx)("i", {
          className: zx()({
            Lit: Hx < Ox
          })
        }, Hx)))
      })
    }

    function wx(xx) {
      let {
        endsAt: Hx
      } = xx;
      const Ox = (0, dx.k)(Hx);
      return (0, sx.jsx)("div", {
        className: zx()("FrontlineClock", {
          Urgent: Ox <= 60
        }),
        children: (0, dx.e)(Ox)
      })
    }

    function Bx() {
      return (0, sx.jsxs)(sx.Fragment, {
        children: [(0, sx.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, sx.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Zx = Ox(41840);
    class gx {
      constructor(xx) {
        this.hud = xx, this.points = new Zx.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(xx, Hx) {
        this.points.setRender(xx);
        const Ox = this.hud.getScoreboard().wire;
        if ("scoreboard" === Ox[0] && this.points.hasMarkers())
          for (const [rx, , , , , , Kx] of Ox[6]) Kx && this.points.update(rx, Kx[0], Kx[1] + 2.5, Kx[2], Hx)
      }
    }
    var Cx = Ox(7746),
      kx = Ox(3938);
    const yx = "frontlineRoundEndChanged";
    class vx {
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
      ko(xx) {
        const Hx = "roundEnd" === xx[0] ? performance.now() + xx[5] : 0;
        this.view = {
          wire: xx,
          key: this.view.key + 1,
          endsAt: Hx
        }, Dx.j.ao(yx, this.view, !0)
      }
    }
    var xH = Ox(3404);
    const HH = (0, Kx.lazy)((() => (0, kx.b)(Promise.all([Ox.e(274), Ox.e(232)]).then((() => Ox(55137))), (xx => xx.FrontlineMvpLineup)))),
      OH = [4800, 4e3, 3200],
      rH = [1, 0, 2],
      KH = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      hH = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function cH(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, ux.i)(yx, Hx.getView()),
        rx = (0, dx.g)(Ox.endsAt);
      return "roundEnd" !== Ox.wire[0] || 1e3 * rx < -2e3 ? null : (0, sx.jsx)(JH, {
        wire: Ox.wire,
        secondsLeft: Math.max(0, Math.ceil(rx))
      }, Ox.key)
    }
    const JH = (0, Kx.memo)((function(xx) {
      let {
        wire: Hx,
        secondsLeft: Ox
      } = xx;
      const {
        t: hx
      } = (0, Fx.D)();
      (0, Kx.useEffect)((() => (0, xH.c)()), []);
      const [, cx, Jx, tx, Sx, , Dx, ox] = Hx, ix = (0, Kx.useMemo)((() => rH.filter((xx => xx < ox.length))), [ox]), Xx = (0, Kx.useMemo)((() => ix.map((xx => {
        const [, , , , , Hx, Ox] = ox[xx];
        return {
          cosmetics: rx.map(((xx, Ox) => [xx, Hx[Ox]])),
          size: 0 === xx ? 1.15 : .85,
          heldGun: {
            name: Ox,
            aimed: 0 === xx
          },
          showAfterMs: OH[xx]
        }
      }))), [ox, ix]);
      return (0, sx.jsxs)("div", {
        className: zx()("FrontlineRoundEnd", `Result-${cx}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, sx.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, sx.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, sx.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, sx.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, sx.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Ix = hx(KH[cx]), /\p{Script=Arabic}/u.test(Ix) ? [Ix] : (0, Cx.b)(Ix)).map(((xx, Hx) => (0, sx.jsx)("span", {
              style: {
                "--letter": Hx
              },
              children: xx
            }, Hx)))]
          }), (0, sx.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Jx && "victory" === cx && (0, sx.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: hx("frontlineRoundEnd:comeback")
            }), (0, sx.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, sx.jsx)("b", {
                className: "Friendly",
                children: tx
              }), " \u2013 ", (0, sx.jsx)("b", {
                className: "Enemy",
                children: Sx
              })]
            })]
          })]
        }), ix.length > 0 && (0, sx.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": ix.length
          },
          children: [(0, sx.jsx)(Kx.Suspense, {
            fallback: null,
            children: (0, sx.jsx)(HH, {
              className: "FrontlineRoundEndLineup",
              players: Xx
            })
          }), ix.map((xx => (0, sx.jsx)(tH, {
            mvp: ox[xx],
            place: xx
          }, xx)))]
        }), (0, sx.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: hx("frontlineRoundEnd:nextFront", {
            map: Dx,
            seconds: String(Ox)
          })
        })]
      });
      var Ix
    }));

    function tH(xx) {
      let {
        mvp: Hx,
        place: Ox
      } = xx;
      const {
        t: rx
      } = (0, Fx.D)(), [Kx, hx, cx, Jx, tx] = Hx, [Sx, Dx] = rx(function(xx, Hx) {
        return 1 === Hx && "damage" !== xx ? `frontlineRoundEnd:${xx}One` : `frontlineRoundEnd:${xx}`
      }(cx, Jx), {
        name: "\0",
        count: Jx.toLocaleString()
      }).split("\0");
      return (0, sx.jsxs)("div", {
        className: zx()("FrontlineMvpCard", `Place-${Ox+1}`, `Team-${hx}`),
        style: {
          "--revealMs": `${OH[Ox]}ms`
        },
        children: [(0, sx.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, sx.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, sx.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: rx(hH[Ox])
        }), (0, sx.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Sx, (0, sx.jsx)("span", {
            className: "FrontlineMvpName",
            children: Kx
          }), Dx]
        }), (0, sx.jsx)("div", {
          className: "FrontlineMvpKit",
          children: tx
        })]
      })
    }
    const SH = function(xx, Hx, Ox, rx) {
      let {
        localPlayerId: Jx
      } = rx;
      const tx = new mx,
        Sx = new vx;
      let Dx = null,
        ox = null,
        ix = null,
        Xx = null,
        Ix = null,
        jx = [!1, !1];
      const Nx = () => {
        var xx, Hx;
        const [Ox, rx] = jx;
        null === (xx = ox) || void 0 === xx || xx.aY(!Ox), null === (Hx = ix) || void 0 === Hx || Hx.aY(!rx)
      };
      return {
        onCreate: xx => {
          Dx = xx, ox = new ax(xx, Jx), ix = new cx.c(xx, Jx), Xx = new gx(tx), Nx(), Ix = (0, hx.L)((0, Kx.createElement)(Kx.Fragment, null, (0, Kx.createElement)(Rx, {
            hud: tx,
            crosshair: ox,
            damage: ix,
            markers: Xx
          }), (0, Kx.createElement)(cH, {
            controller: Sx
          })))
        },
        onClose: () => {
          var xx, Hx, Ox, rx;
          null === (xx = Ix) || void 0 === xx || xx(), null === (Hx = ox) || void 0 === Hx || Hx.dispose(), ox = null, null === (Ox = ix) || void 0 === Ox || Ox.dispose(), ix = null, null === (rx = Xx) || void 0 === rx || rx.points.dispose(), Xx = null, Dx = null
        },
        onAfterRender: (xx, Hx) => {
          var Ox, rx, Kx, hx, cx;
          null === (Ox = ox) || void 0 === Ox || Ox.frame(xx, Hx.tanHalfFovY), null === (rx = ix) || void 0 === rx || rx.frame(Hx.cameraHeading), null === (Kx = Xx) || void 0 === Kx || Kx.frame(Hx, null !== (hx = null === (cx = Dx) || void 0 === cx ? void 0 : cx.getPositionView(Jx)) && void 0 !== hx ? hx : null)
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          "frontlineHud" === xx ? tx.ko(Hx) : "frontlineScoreboard" === xx ? tx.receiveScoreboard(Hx) : "frontlineRoundEnd" === xx ? Sx.ko(Hx) : "frontlinePrefs" === xx && (jx = Hx, Nx())
        }
      }
    }
  },
  41830: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(64),
      Kx = Ox(1484);
    const hx = (0, rx.memo)((function(xx) {
      let {
        controller: Hx
      } = xx;
      return (0, Kx.jsxs)("div", {
        className: "DamageFeedback",
        ref: Hx.bindElement,
        children: [(0, Kx.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Kx.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Kx.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41825: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx
    });
    var rx = Ox(21);
    const Kx = "DamageFeedbackArcsShown",
      hx = .45,
      cx = .2;
    class Jx {
      constructor(xx, Hx) {
        let {
          arcs: Ox = !0,
          edgeGlow: Kx = !0,
          lowHealthShade: hx = !0,
          enabled: cx = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = xx, this.localPlayerId = Hx, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.oK = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = xx => {
          var Hx, Ox;
          this.clearHits(), this.root = xx, this.lowLayer = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackLow")) && void 0 !== Hx ? Hx : null, this.arcLayer = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackArcs")) && void 0 !== Ox ? Ox : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Ox,
          edgeGlow: Kx,
          lowHealthShade: hx
        }, this.enabled = cx, this.token = rx.j.subscribe("damagedByOtherPlayer", (xx => {
          let {
            direction: Hx,
            SK: Ox
          } = xx;
          this.onHurt(Hx, Ox)
        })), this.syncHealth(), this.showCustomDamage()
      }
      aY(xx) {
        xx !== this.enabled && (this.enabled = xx, this.showCustomDamage(), xx || this.clearHits(), this.showRoot())
      }
      frame(xx) {
        this.syncHealth(), this.cameraHeading = xx;
        for (const Hx of this.arcs) this.drawArcAngle(Hx)
      }
      dispose() {
        rx.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Kx)
      }
      showCustomDamage() {
        document.body.classList.toggle(Kx, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const xx = this.api.getClientOption(this.localPlayerId, "_health"),
          Hx = this.api.getClientOption(this.localPlayerId, "_shield"),
          Ox = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(xx, this.readHealth) && Object.is(Hx, this.readShield) && Object.is(Ox, this.readMaxHealth)) return;
        if (this.readHealth = xx, this.readShield = Hx, this.readMaxHealth = Ox, null === xx || void 0 === xx || !Ox) return this.lastHealthPool = null, this.maxHealth = null, this.oK = 1, this.dead = !1, void this.drawLow();
        const rx = xx + (null !== Hx && void 0 !== Hx ? Hx : 0);
        if (null !== this.lastHealthPool && rx < this.lastHealthPool) {
          const xx = performance.now(),
            Hx = (this.lastHealthPool - rx) / Ox;
          this.lastDrop = xx - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Hx,
            at: this.lastDrop.at
          } : {
            frac: Hx,
            at: xx
          }
        }
        this.dead = xx <= 0, this.dead && this.clearHits(), this.lastHealthPool = rx, this.maxHealth = Ox, this.oK = xx > 0 ? xx / Ox : 1, this.drawLow()
      }
      onHurt(xx, Hx) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Ox = Math.min(1, this.takeDamageFrac(Hx) / .3);
        null !== xx && this.parts.arcs && this.showArc(xx, Ox), this.parts.edgeGlow && this.flashEdge(null === xx ? null : xx - this.cameraHeading, .4 + .6 * Ox)
      }
      takeDamageFrac(xx) {
        if (void 0 !== xx && this.maxHealth) return xx / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Hx
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Hx
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const xx = Sx((hx - this.oK) / .25),
          Hx = Sx((cx - this.oK) / .15000000000000002),
          Ox = this.oK < hx;
        this.lowLayer.classList.toggle("Active", Ox), this.lowLayer.classList.toggle("Critical", this.oK < cx), this.lowLayer.style.opacity = String(Ox ? .55 + .3 * xx + .15 * Hx : 0)
      }
      showArc(xx, Hx) {
        var Ox, rx;
        if (!this.arcLayer) return;
        let Kx = this.arcs.find((Hx => tx(Hx.direction, xx) < .6));
        if (!Kx) {
          const Hx = document.createElement("div");
          Hx.className = "DamageFeedbackArc", Hx.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Hx), Kx = {
            element: Hx,
            direction: xx,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Kx)
        }
        Kx.direction = xx, this.drawArcAngle(Kx);
        const hx = Kx.fade ? Number(getComputedStyle(Kx.element).opacity) : 0;
        null === (Ox = Kx.fade) || void 0 === Ox || Ox.cancel(), null === (rx = Kx.pop) || void 0 === rx || rx.cancel(), Kx.element.style.opacity = "1";
        const cx = Kx.element.animate([{
          opacity: hx
        }, {
          opacity: 1
        }], 144);
        Kx.fade = cx, Kx.pop = Kx.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Hx
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Jx = Kx;
        cx.onfinish = () => {
          if (Jx.fade !== cx) return;
          const xx = Jx.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          xx.startTime = cx.startTime, Jx.fade = xx, xx.onfinish = () => {
            Jx.fade === xx && (Jx.element.remove(), Dx(this.arcs, Jx))
          }
        }
      }
      drawArcAngle(xx) {
        const Hx = xx.direction - this.cameraHeading;
        (null === xx.drawnAngle || Math.abs(Hx - xx.drawnAngle) > .005) && (xx.drawnAngle = Hx, xx.element.style.rotate = `${Hx}rad`)
      }
      flashEdge(xx, Hx) {
        var Ox, rx, Kx;
        if (!this.root) return;
        let hx = this.flashes.find((Hx => null === Hx.angle || null === xx ? Hx.angle === xx : tx(Hx.angle, xx) < .5));
        if (!hx) {
          const Hx = document.createElement("div");
          Hx.className = "DamageFeedbackFlash";
          const Ox = Hx.appendChild(document.createElement("div"));
          Ox.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Hx, this.arcLayer), hx = {
            element: Hx,
            glow: Ox,
            angle: xx,
            level: 0,
            animation: null
          }, this.flashes.push(hx)
        }
        const cx = null === (Ox = hx.animation) || void 0 === Ox || null === (rx = Ox.effect) || void 0 === rx ? void 0 : rx.getComputedTiming().progress,
          Jx = null === cx || void 0 === cx ? 0 : hx.level * (1 - cx);
        hx.level = Math.min(1, Math.max(Hx, Jx + .6 * Hx)), hx.angle = xx;
        const {
          x: Sx,
          y: ox,
          rx: ix,
          ry: Xx
        } = function(xx, Hx) {
          const Ox = window.innerWidth,
            rx = window.innerHeight;
          if (null === xx) return {
            x: Ox / 2,
            y: rx / 2,
            rx: 0,
            ry: 0
          };
          const Kx = Math.sin(xx),
            hx = -Math.cos(xx),
            cx = Ox / 2 / Math.max(1e-6, Math.abs(Kx)),
            Jx = rx / 2 / Math.max(1e-6, Math.abs(hx)),
            tx = Math.min(cx, Jx),
            Sx = Math.round(Ox / 2 + Kx * tx),
            Dx = Math.round(rx / 2 + hx * tx),
            ox = rx / 100 * (.85 + .25 * Hx),
            ix = cx <= Jx,
            Xx = Math.round((ix ? 30 : 74) * ox),
            Ix = Math.round((ix ? 58 : 26) * ox);
          return {
            x: Sx,
            y: Dx,
            rx: Xx,
            ry: Ix
          }
        }(xx, hx.level), {
          style: Ix
        } = hx.glow;
        hx.glow.classList.toggle("Everywhere", null === xx), Ix.setProperty("--glowX", `${Sx}px`), Ix.setProperty("--glowY", `${ox}px`), Ix.setProperty("--glowRx", `${ix}px`), Ix.setProperty("--glowRy", `${Xx}px`), hx.element.style.transformOrigin = `${Sx}px ${ox}px`, null === (Kx = hx.animation) || void 0 === Kx || Kx.cancel();
        const jx = hx.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: hx.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * hx.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * hx.level
        });
        hx.animation = jx;
        const Nx = hx;
        jx.onfinish = () => {
          Nx.animation === jx && (Nx.element.remove(), Dx(this.flashes, Nx))
        }
      }
      clearHits() {
        for (const rx of this.arcs) {
          var xx, Hx;
          null === (xx = rx.fade) || void 0 === xx || xx.cancel(), rx.fade = null, null === (Hx = rx.pop) || void 0 === Hx || Hx.cancel(), rx.element.remove()
        }
        this.arcs.length = 0;
        for (const rx of this.flashes) {
          var Ox;
          null === (Ox = rx.animation) || void 0 === Ox || Ox.cancel(), rx.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function tx(xx, Hx) {
      return Math.abs(Math.atan2(Math.sin(xx - Hx), Math.cos(xx - Hx)))
    }

    function Sx(xx) {
      return Math.max(0, Math.min(1, xx))
    }

    function Dx(xx, Hx) {
      const Ox = xx.indexOf(Hx); - 1 !== Ox && xx.splice(Ox, 1)
    }
  },
  7746: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    const rx = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Kx(xx) {
      return null === rx ? Array.from(xx) : Array.from(rx.segment(xx), (xx => {
        let {
          segment: Hx
        } = xx;
        return Hx
      }))
    }
  },
  40841: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      f: () => hx
    });
    const rx = new WeakMap;

    function Kx(xx) {
      let Hx = rx.get(xx);
      return Hx || (Hx = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, rx.set(xx, Hx)), Hx
    }

    function hx(xx, Hx) {
      const Ox = Kx(xx);
      Ox.hidden !== Hx && (Ox.hidden = Hx, xx.hidden = Hx)
    }

    function cx(xx, Hx, Ox) {
      const rx = Kx(xx);
      rx.x === Hx && rx.y === Ox || (rx.x = Hx, rx.y = Ox, xx.style.translate = `${Hx}vw ${Ox}vh`)
    }
  },
  39406: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    const rx = {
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
for (const xx in modules) Object.freeze(modules[xx]);