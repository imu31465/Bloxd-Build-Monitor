export const id = 20;
export const ids = [20, 34];
export const modules = {
  40193: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ix,
      g: () => vx,
      i: () => wx,
      l: () => Yx,
      p: () => ax,
      r: () => dx,
      s: () => cx
    });
    var Zx = gx(36926),
      Px = gx(3903),
      Ux = gx(3911),
      bx = gx(11056),
      Fx = gx(1764),
      fx = gx(39751),
      zx = gx(74),
      kx = gx(92),
      sx = gx(1526);

    function ax() {
      var xx;
      return (0, Fx.h)(Px.i, (0, Px.E)()), (0, sx.jsx)(sx.Fragment, {
        children: null === (xx = (0, Px.E)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function wx(xx) {
      var px;
      let {
        show: gx
      } = xx;
      (0, Fx.h)(Px.i, (0, Px.E)());
      const fx = null === (px = (0, Px.E)()) || void 0 === px ? void 0 : px.menu;
      return (0, zx.useEffect)((() => {
        var xx;
        gx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, Ux.o)())
      }), [gx, fx]), (0, zx.useEffect)((() => gx ? (0, bx.f)(Ux.r, Ux.c) : void 0), [gx]), (0, sx.jsx)(Zx.b, {
        showing: gx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Nx = new Map;

    function lx(xx) {
      let px = Nx.get(xx);
      return px || (px = new fx.d, Nx.set(xx, px)), px
    }

    function Ix(xx) {
      let {
        placement: px = "bottom"
      } = xx;
      const gx = (0, zx.useRef)(null);
      return (0, zx.useLayoutEffect)((() => lx(px).claim(gx.current)), [px]), (0, sx.jsx)("div", {
        ref: gx,
        id: `clientGameHud-${px}`,
        style: {
          display: "contents"
        }
      })
    }

    function cx(xx) {
      return (0, fx.g)(lx(xx))
    }

    function vx(xx) {
      let {
        children: px,
        placement: gx = "bottom"
      } = xx;
      const Zx = cx(gx);
      return Zx ? (0, kx.createPortal)(px, Zx) : null
    }
    const dx = new fx.d;

    function Yx() {
      const xx = (0, fx.g)(dx);
      return (0, sx.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, sx.jsx)(Ix, {
          placement: "topCentre"
        })
      })
    }
  },
  36926: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(6098),
      Px = gx(6105);

    function Ux(xx) {
      let {
        children: px,
        showing: gx,
        globallyUniqueKey: Ux,
        alwaysMountChildren: bx = !1,
        doGameplayStartStopOnShow: Fx = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, Px.b)(!0, gx, Ux, fx), (0, Zx.c)(Fx, gx), gx || bx ? px : null
    }
  },
  37116: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      f: () => zx,
      i: () => kx,
      m: () => sx,
      p: () => ax,
      q: () => dx
    });
    var Zx = gx(74),
      Px = gx(4462),
      Ux = gx(3995),
      bx = gx(32),
      Fx = gx(5741);
    const fx = 8,
      zx = "InGameHeaderContainer",
      kx = "TopRightElements",
      sx = "TopRightAlerts";

    function ax(xx) {
      const [px] = (0, Px.c)(), [gx, Ux] = (0, Zx.useState)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const px = document.querySelector(`.${zx}`),
          gx = document.querySelector(`.${kx}`),
          Zx = () => {
            const Zx = xx.getBoundingClientRect(),
              Px = px ? px.getBoundingClientRect().right : 0,
              bx = gx ? gx.getBoundingClientRect().left : window.innerWidth,
              Fx = Zx.left < Px + fx,
              zx = Zx.right > bx - fx;
            Ux(Fx || zx)
          };
        Zx();
        const Px = new ResizeObserver(Zx);
        return Px.observe(xx), px && Px.observe(px), gx && Px.observe(gx), () => {
          Px.disconnect()
        }
      }), [xx, px]), gx
    }
    const wx = `.InGameUi .${zx}`,
      Nx = [wx, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lx = `.InGameUi .${kx}`,
      Ix = `${lx} .${Fx.d}`,
      cx = 1e3,
      vx = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function dx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Fx, zx] = (0, Zx.useState)(vx), kx = (0, Zx.useRef)(null);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const Zx = new ResizeObserver((() => {
          Yx()
        }));
        Zx.observe(xx), px && px !== xx && Zx.observe(px);
        let Fx = [],
          ax = null;

        function vx(xx, px, gx) {
          zx((Zx => Zx.top === xx && Zx.bottom === px && Zx.belowToasts === gx ? Zx : {
            top: xx,
            bottom: px,
            belowToasts: gx
          }))
        }

        function dx(xx) {
          var gx, Zx;
          const Px = null !== (gx = null === px || void 0 === px || null === (Zx = px.offsetParent) || void 0 === Zx ? void 0 : Zx.getBoundingClientRect().top) && void 0 !== gx ? gx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(Px)
        }

        function Yx() {
          var px;
          const Ux = xx.getBoundingClientRect(),
            bx = Math.ceil(Ux.bottom),
            zx = function() {
              var xx, px;
              const gx = Nx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              ax = Px ? document.querySelector(Ix) : null;
              const Ux = null === (xx = ax) || void 0 === xx ? void 0 : xx.closest(lx),
                bx = null === (px = ax) || void 0 === px ? void 0 : px.closest(`.${sx}`),
                fx = ax && Ux && bx ? [...gx, ax, Ux, bx] : gx;
              for (const Px of fx) Fx.includes(Px) || Zx.observe(Px);
              for (const Px of Fx) fx.includes(Px) || Zx.unobserve(Px);
              return Fx = fx, gx
            }(),
            kx = function(xx) {
              if (!ax) return null;
              const px = ax.getBoundingClientRect();
              return px.height <= 0 ? null : Array.from(ax.querySelectorAll(".NotificationToast")).some((px => {
                const gx = px.getBoundingClientRect();
                return gx.width > 0 && xx.left < gx.right + fx && xx.right > gx.left - fx
              })) ? dx(px.bottom) : null
            }(Ux),
            cx = zx.filter((xx => {
              const px = xx.getBoundingClientRect();
              return px.width > 0 && px.height > 0 && Ux.left < px.right + fx && Ux.right > px.left - fx
            }));
          if (0 === cx.length && !gx) return void vx(null, bx, kx);
          const Yx = zx.find((xx => xx.matches(wx)));
          vx(dx(Math.max(null !== (px = null === Yx || void 0 === Yx ? void 0 : Yx.getBoundingClientRect().bottom) && void 0 !== px ? px : 0, ...cx.map((xx => xx.getBoundingClientRect().bottom)))), bx, kx)
        }
        kx.current = Yx;
        const qx = setInterval(Yx, cx);
        Yx(), window.addEventListener("resize", Yx);
        const hx = (0, bx.n)(Ux.h, Yx);
        return () => {
          kx.current = null, Zx.disconnect(), clearInterval(qx), window.removeEventListener("resize", Yx), hx()
        }
      }), [xx, px, gx, Px]), (0, Zx.useLayoutEffect)((() => {
        var xx;
        null === (xx = kx.current) || void 0 === xx || xx.call(kx)
      }), [Fx.top, Fx.belowToasts]), Fx
    }
  },
  40219: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      d: () => Px,
      e: () => Ux
    });
    var Zx = gx(74);

    function Px(xx) {
      return Fx(xx, fx)
    }

    function Ux(xx) {
      return Fx(xx, zx)
    }

    function bx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function Fx(xx, px) {
      const [, gx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        if (0 === xx) return;
        const Zx = window.setInterval((() => {
          const Zx = px(xx);
          gx((px => (null === px || void 0 === px ? void 0 : px.endsAt) === xx && px.value === Zx ? px : {
            endsAt: xx,
            value: Zx
          }))
        }), 250);
        return () => {
          window.clearInterval(Zx)
        }
      }), [xx, px]), px(xx)
    }

    function fx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function zx(xx) {
      return Math.max(0, Math.ceil(fx(xx)))
    }
  },
  40249: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    const Zx = [{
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

    function Px(xx, px, gx) {
      const Px = Math.abs(xx - px),
        Ux = Date.now() - gx;
      for (const bx of Zx)
        if (xx < bx.maxDist) return Px >= bx.hardUpdateDist || Ux > bx.timeBetweenSoftChecks && Px >= bx.softUpdateDist;
      return !1
    }
  },
  11056: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Px
    });
    let Zx = null;
    const Px = function(xx) {
        const px = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zx = px, () => {
          Zx === px && (Zx = null)
        }
      },
      Ux = () => {
        var xx;
        return null !== (xx = Zx) && void 0 !== xx && xx.canCycle() ? Zx.cycle : null
      }
  },
  42211: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      var Zx;
      const {
        width: Px,
        height: Ux
      } = gx, bx = null !== (Zx = xx.text) && void 0 !== Zx ? Zx : xx, Fx = (bx.x / 100 - .5) * Px, fx = (bx.y / 100 - .5) * Ux, zx = Px / 2 - px.x;
      if (null !== xx.text && Math.abs(Fx) <= zx && fx >= px.top - Ux / 2 && fx <= Ux / 2 - px.bottom) return {
        x: bx.x,
        y: bx.y
      };
      const kx = Math.min(0 === Fx ? 1 / 0 : zx / Math.abs(Fx), fx > 0 ? (Ux / 2 - px.bottom) / fx : fx < 0 ? (px.top - Ux / 2) / fx : 1 / 0);
      return !Number.isFinite(kx) || kx < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Fx * kx / Px * 100,
        y: 50 + fx * kx / Ux * 100
      }
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  43037: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    const Zx = 1e3;

    function Px(xx, px) {
      const gx = performance.now() + xx;
      return 0 !== px && Math.abs(gx - px) < Zx ? px : gx
    }
  },
  43290: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(40249),
      Px = gx(1429),
      Ux = gx(1480),
      bx = gx(42150),
      Fx = gx(42211);
    class fx {
      constructor(xx, px) {
        var gx;
        this.classes = xx, this.distanceKey = px, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.DN = !1, this.wq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.wq), null === (gx = window.visualViewport) || void 0 === gx || gx.addEventListener("resize", this.wq)
      }
      bindMarker(xx) {
        const px = this.refs.get(xx);
        if (px) return px;
        const gx = px => {
          var Zx;
          null === (Zx = this.markers.get(xx)) || void 0 === Zx || Zx.stopObserving(), this.markers.delete(xx), px && !this.DN ? (this.markers.set(xx, this.mount(px)), this.refs.set(xx, gx)) : this.refs.delete(xx)
        };
        return this.refs.set(xx, gx), gx
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(xx) {
        this.render = xx
      }
      update(xx, px, gx, Zx, Px) {
        const Ux = this.markers.get(xx);
        Ux && (Ux.target ??= [0, 0, 0], Ux.target[0] = px, Ux.target[1] = gx, Ux.target[2] = Zx, this.place(Ux), this.Pp(Ux, Px && Math.hypot(px - Px[0], gx - Px[1], Zx - Px[2])))
      }
      toggleClass(xx, px, gx) {
        var Zx;
        null === (Zx = this.markers.get(xx)) || void 0 === Zx || Zx.root.classList.toggle(px, gx)
      }
      dispose() {
        var xx;
        this.DN = !0, window.removeEventListener("resize", this.wq), null === (xx = window.visualViewport) || void 0 === xx || xx.removeEventListener("resize", this.wq);
        for (const px of this.markers.values()) px.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(xx) {
        const {
          render: px,
          viewport: gx
        } = this;
        if (!px || !xx.target) return;
        const Zx = (50 - px.screenBandPct.y) / 100 * gx.height,
          Px = {
            x: xx.halfSize.width + 8,
            top: xx.halfSize.height + 8,
            bottom: xx.halfSize.height + xx.labelsBelow + Zx
          },
          Ux = px.projectWorldPosToViewport(xx.target),
          fx = null !== Ux && void 0 !== Ux ? Ux : px.projectWorldPosToScreenPos(xx.target),
          zx = (0, Fx.c)({
            x: fx.x,
            y: fx.y,
            text: Ux
          }, Px, gx);
        (0, bx.c)(xx.root, Math.round(100 * zx.x) / 100, Math.round(100 * zx.y) / 100)
      }
      Pp(xx, px) {
        if (null === px) return void(null !== xx.metres && (xx.metres = null, xx.distance.textContent = ""));
        const gx = Date.now();
        (null === xx.metres || (0, Zx.d)(px, xx.metres, xx.metresShownAt)) && (xx.metres = Math.round(px), xx.metresShownAt = gx, xx.distance.textContent = (0, Px.z)(Ux.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(xx.metres)
        }))
      }
      mount(xx) {
        const px = {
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
          gx = xx.querySelector(`.${this.classes.labels}`),
          Zx = new ResizeObserver((() => {
            px.halfSize = {
              width: Math.max(xx.offsetWidth, gx.offsetWidth) / 2,
              height: xx.offsetHeight / 2
            }, px.labelsBelow = gx.offsetTop + gx.offsetHeight - xx.offsetHeight, this.place(px)
          }));
        return Zx.observe(xx, {
          box: "border-box"
        }), Zx.observe(gx, {
          box: "border-box"
        }), px.stopObserving = () => {
          Zx.disconnect()
        }, px
      }
    }
  },
  43277: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => zp
    });
    const Zx = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Px = gx(74),
      Ux = gx(3903),
      bx = gx(43283),
      Fx = gx(40602),
      fx = gx(40229),
      zx = gx(2157),
      kx = gx(32);
    const sx = {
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
    const ax = 32;

    function wx(xx, px, gx, Zx) {
      return {
        tag: "line",
        attrs: {
          x1: xx,
          y1: px,
          x2: gx,
          y2: Zx,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Nx(xx) {
      return {
        tag: "circle",
        attrs: {
          cx: ax,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ax,
          r: xx,
          class: "Fill"
        }
      }
    }

    function lx(xx, px) {
      return {
        tag: "path",
        attrs: {
          d: xx,
          "stroke-width": px
        }
      }
    }

    function Ix(xx, px, gx) {
      return {
        tag: "circle",
        attrs: {
          cx: ax,
          cy: ax,
          r: xx,
          "stroke-width": px,
          class: gx
        }
      }
    }

    function cx(xx, px, gx) {
      return {
        tag: "text",
        attrs: {
          x: xx,
          y: px,
          class: "Fill Label"
        },
        text: gx
      }
    }
    const vx = {
      pistol: xx => [wx(ax, ax - xx - 5, ax, ax - xx), wx(ax - xx - 5, ax, ax - xx, ax), wx(ax + xx, ax, ax + xx + 5, ax), Nx(1.4)],
      rifle: xx => [wx(ax, ax - xx - 8, ax, ax - xx), wx(ax, ax + xx, ax, ax + xx + 8), wx(ax - xx - 8, ax, ax - xx, ax), wx(ax + xx, ax, ax + xx + 8, ax), Nx(1)],
      smg: xx => {
        const px = Math.PI / 2,
          gx = [];
        for (let bx = 0; bx < 4; bx++) gx.push((Px = bx * px + .35, Ux = (bx + 1) * px - .35, lx(`M${ax+(Zx=6+xx)*Math.cos(Px)} ${ax+Zx*Math.sin(Px)} A${Zx} ${Zx} 0 0 1 ${ax+Zx*Math.cos(Ux)} ${ax+Zx*Math.sin(Ux)}`, 2)));
        var Zx, Px, Ux;
        return [...gx, Nx(1.4)]
      },
      shotgun: xx => [Ix(xx, 3, "Ring Outline"), Ix(xx, 1.5, "Ring")],
      marksman: xx => [lx(`M${26-xx/2} ${39+xx/2} L32 33 L${38+xx/2} ${39+xx/2}`, 2), wx(14 - xx, ax, 24 - xx, ax, 1.5), wx(40 + xx, ax, 50 + xx, ax, 1.5), wx(14 - xx, 30, 14 - xx, 34, 1.5), wx(50 + xx, 30, 50 + xx, 34, 1.5)],
      machineGun: xx => {
        const px = 10 + xx,
          gx = [];
        for (const [Zx, Px] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) gx.push(lx(`M${ax+Zx*px} ${ax+Px*(px-5)} L${ax+Zx*px} ${ax+Px*px} L${ax+Zx*(px-5)} ${ax+Px*px}`, 2));
        return [...gx, wx(ax, 28, ax, 36, 1.5), wx(28, ax, 36, ax, 1.5)]
      },
      launcher: () => [wx(14, 30, 50, 30, 1.5), wx(ax, 24, ax, 52, 1.5), wx(28, 38, 36, 38, 1.5), wx(29, 44, 35, 44, 1.5), wx(30, 50, 34, 50, 1.5), cx(38, 40, "100"), cx(37, 46, "200"), Nx(1.4, 30)],
      melee: () => [lx("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Nx(1.2)],
      throwable: () => [Nx(1.6)]
    };

    function dx(xx) {
      let {
        tag: px,
        attrs: gx,
        text: Zx
      } = xx, Px = `<${px}`;
      for (const [Ux, bx] of Object.entries(gx)) Px += ` ${Ux}="${bx}"`;
      return void 0 === Zx ? `${Px}/>` : `${Px}>${Zx}</${px}>`
    }
    class Yx {
      constructor(xx, px) {
        this.api = xx, this.localPlayerId = px, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = xx => {
          this.element = xx, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, xx && !this.enabled && (xx.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, zx.getRemInPx)()))
        }, this.tokens = [kx.m.subscribe("aimingOverlay", (xx => {
          this.sniperOverlay = "sniper" === xx
        })), kx.m.subscribe("mouseState", (xx => {
          let {
            isDown: px
          } = xx;
          this.mouseDown = px
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      pT(xx) {
        xx !== this.enabled && (this.enabled = xx, this.drawnVisible = null, xx || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(xx, px) {
        var gx, Zx;
        if (!this.enabled) return;
        const {
          api: Px
        } = this, Ux = Px.isAlive(this.localPlayerId) && null !== (gx = null === (Zx = Px.GPx(this.localPlayerId)) || void 0 === Zx ? void 0 : Zx.name) && void 0 !== gx ? gx : null, bx = (Fx = Ux) && sx[Fx] || null;
        var Fx;
        if (this.setOwnsCrosshair(null !== bx), !this.element) return;
        const fx = Px.getHeldGunInaccuracy(),
          zx = null !== fx,
          kx = null !== bx && !this.sniperOverlay && Px.isCrosshairShown();
        if (kx !== this.drawnVisible && (this.drawnVisible = kx, this.element.style.display = kx ? "block" : "none"), !kx) return;
        const ax = zx ? function(xx) {
            return "launcher" === xx || "melee" === xx || "throwable" === xx ? "none" : "shotgun" === xx ? "cone" : "offset"
          }(bx) : "none",
          wx = null !== fx && void 0 !== fx ? fx : 0;
        "cone" === ax ? this.drawCone(bx, this.coneRadiusVh(wx, px) * this.gapPerVh, xx) : (this.coneDrawn = !1, this.draw(bx, "none" === ax ? 2 : this.offsetGap(wx)));
        const Nx = !zx && this.mouseDown;
        Nx !== this.drawnPressed && (this.drawnPressed = Nx, this.element.classList.toggle("Pressed", Nx))
      }
      dispose() {
        for (const xx of this.tokens) kx.m.unsubscribe(xx);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(xx, px) {
        var gx, Zx;
        xx !== this.drawnFamily ? (this.drawnFamily = xx, this.drawnGap = px, this.element.innerHTML = function(xx, px) {
          return `<svg viewBox="0 0 64 64">${vx[xx](px).map(dx).join("")}</svg>`
        }(xx, px), this.shapes = Array.from(null !== (gx = null === (Zx = this.element.firstElementChild) || void 0 === Zx ? void 0 : Zx.children) && void 0 !== gx ? gx : [])) : px !== this.drawnGap && (this.drawnGap = px, function(xx, px, gx) {
          const Zx = vx[px](gx);
          for (let Px = 0; Px < Zx.length; Px++)
            for (const [px, gx] of Object.entries(Zx[Px].attrs)) {
              const Zx = String(gx);
              xx[Px].getAttribute(px) !== Zx && xx[Px].setAttribute(px, Zx)
            }
        }(this.shapes, xx, px))
      }
      drawCone(xx, px, gx) {
        xx === this.drawnFamily && this.coneDrawn ? this.shownRadius += (px - this.shownRadius) * (1 - Math.exp(-gx / 80)) : this.shownRadius = px, this.coneDrawn = !0, this.draw(xx, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(xx, px) {
        if (!(px > 0)) return 1;
        const gx = xx * Fx.f / 2;
        return Math.max(50 * Math.tan(gx) / px, 1)
      }
      offsetGap(xx) {
        const px = 2 + ((0, fx.e)(xx) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * px) / 2)
      }
      setOwnsCrosshair(xx) {
        xx !== this.ownsCrosshair && (this.ownsCrosshair = xx, document.body.classList.toggle("FrontlineCustomCrosshair", xx))
      }
    }
    var qx = gx(1352),
      hx = gx.n(qx),
      nx = gx(40193),
      ox = gx(37116),
      Lx = gx(1429),
      Tx = gx(1764),
      Cx = gx(40219),
      Hx = gx(43285),
      Bx = gx(43037);
    const ex = "frontlineHudChanged",
      Xx = "frontlineScoreboardChanged";
    class yx {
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
      Ls(xx) {
        this.wire = xx, kx.m.Ak(ex, xx, !0)
      }
      receiveScoreboard(xx) {
        const px = "scoreboard" === xx[0] ? (0, Bx.b)(xx[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: xx,
          endsAt: px
        }, kx.m.Ak(Xx, this.scoreboard, !0)
      }
    }
    var Dx = gx(1526);
    const Jx = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Qx(xx) {
      let {
        className: px,
        point: gx
      } = xx;
      const [Zx, Px, Ux, bx, Fx, fx] = gx;
      return (0, Dx.jsxs)("div", {
        className: hx()(px, `Owner-${Px||"None"}`, `Leader-${bx||"None"}`, {
          Contested: Fx,
          Here: fx
        }),
        children: [(0, Dx.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Zx
        }), (0, Dx.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Ux}%`
          }
        })]
      })
    }
    const Kx = (0, Px.memo)((function(xx) {
        let {
          points: px,
          markers: gx
        } = xx;
        const {
          t: Zx
        } = (0, Lx.D)();
        return px ? (0, Dx.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: px.map((xx => {
            const [px, , , , , , , Px] = xx;
            return (0, Dx.jsxs)("div", {
              ref: gx.points.bindMarker(px),
              className: "FrontlinePointMarker",
              children: [(0, Dx.jsx)(Qx, {
                className: "FrontlinePointMarkerTile",
                point: xx
              }), (0, Dx.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Px && (0, Dx.jsx)("span", {
                  className: hx()("FrontlinePointMarkerHomeTurf", `Team-${Px}`),
                  children: Zx("frontlineHud:homeTurf", {
                    team: Zx(Jx[Px])
                  })
                }), (0, Dx.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, px)
          }))
        }) : null
      })),
      Wx = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      tx = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Ox(xx) {
      let {
        hud: px,
        crosshair: gx,
        damage: Zx,
        markers: Px
      } = xx;
      const Ux = (0, Tx.h)(ex, px.getWire()),
        bx = (0, Tx.h)(Xx, px.getScoreboard());
      return (0, Dx.jsxs)(Dx.Fragment, {
        children: [(0, Dx.jsx)(Hx.d, {
          controller: Zx
        }), (0, Dx.jsx)(Kx, {
          points: "scoreboard" === bx.wire[0] ? bx.wire[6] : null,
          markers: Px
        }), (0, Dx.jsx)(Mx, {
          view: bx
        }), (0, Dx.jsx)("div", {
          className: "FrontlineReticle",
          ref: gx.bindElement
        }), (0, Dx.jsx)(nx.g, {
          children: (0, Dx.jsx)(Vx, {
            wire: Ux
          })
        })]
      })
    }
    const Vx = (0, Px.memo)((function(xx) {
        let {
          wire: px
        } = xx;
        const {
          t: gx
        } = (0, Lx.D)();
        if ("capture" === px[0]) {
          const [, xx, Zx, Px, Ux, bx, Fx] = px, fx = Math.round(Px / 100 * 24);
          return (0, Dx.jsxs)("div", {
            className: hx()("FrontlinePlate", `Status-${Zx}`, `Leader-${Ux||"None"}`),
            children: [(0, Dx.jsx)(ix, {}), (0, Dx.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Dx.jsx)("span", {
                className: "FrontlineObjective",
                children: xx
              }), (0, Dx.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Dx.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: gx("frontlineHud:objective", {
                    point: xx,
                    friendly: bx,
                    enemy: Fx
                  })
                }), (0, Dx.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: gx(Wx[Zx])
                })]
              }), (0, Dx.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Px).padStart(3, "0"), (0, Dx.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Dx.jsx)(Sx, {
              segments: 24,
              lit: fx
            })]
          })
        }
        if ("alert" === px[0]) {
          const [, xx, Zx, Px] = px;
          return (0, Dx.jsxs)("div", {
            className: hx()("FrontlinePlate", "FrontlineAlert", `Tone-${Px}`),
            children: [(0, Dx.jsx)(ix, {}), (0, Dx.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: gx(tx[xx])
            }), (0, Dx.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Zx
            })]
          })
        }
        return null
      })),
      Mx = (0, Px.memo)((function(xx) {
        let {
          view: px
        } = xx;
        const {
          t: gx
        } = (0, Lx.D)(), Zx = (0, Px.useRef)(null), Ux = function(xx, px) {
          const [gx, Zx] = (0, Px.useState)(!1);
          return (0, Px.useLayoutEffect)((() => {
            const px = xx.current;
            if (!px) return;
            const gx = document.querySelector(`.${ox.f}`),
              Px = document.querySelector(`.${ox.i}`),
              Ux = () => {
                var xx;
                const Ux = px.querySelector(".FrontlineTeamTrack"),
                  bx = (0, zx.getRemInPx)(),
                  Fx = px.getBoundingClientRect().width - 2 * (null !== (xx = null === Ux || void 0 === Ux ? void 0 : Ux.getBoundingClientRect().width) && void 0 !== xx ? xx : 0),
                  fx = window.innerWidth / 2,
                  kx = gx ? gx.getBoundingClientRect().right : 0,
                  sx = Px ? Px.getBoundingClientRect().left : window.innerWidth,
                  ax = Math.min(fx - kx, sx - fx) - ox.c - Fx / 2,
                  wx = ax < 6 * bx,
                  Nx = wx ? (window.innerWidth - Fx) / 2 - ox.c : ax;
                px.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Nx,14*bx)))}px`), Zx(wx)
              };
            Ux();
            const bx = new ResizeObserver(Ux);
            for (const xx of [px, gx, Px]) xx && bx.observe(xx);
            return window.addEventListener("resize", Ux), () => {
              bx.disconnect(), window.removeEventListener("resize", Ux)
            }
          }), [xx, px]), gx
        }(Zx, "scoreboard" === px.wire[0]);
        if ("scoreboard" !== px.wire[0]) return null;
        const [, bx, Fx, fx, kx, , sx] = px.wire, ax = "Red" === bx ? "Blue" : "Red";
        return (0, Dx.jsxs)("div", {
          className: hx()("FrontlineScoreboardContainer", {
            Below: Ux
          }),
          children: [(0, Dx.jsxs)("div", {
            ref: Zx,
            className: "FrontlineScoreboard",
            children: [(0, Dx.jsx)(ix, {}), (0, Dx.jsx)(Gx, {
              team: bx,
              tickets: Fx,
              goal: kx,
              side: "Friendly"
            }), (0, Dx.jsx)("div", {
              className: "FrontlinePoints",
              children: sx.map((xx => (0, Dx.jsx)(Qx, {
                className: "FrontlinePoint",
                point: xx
              }, xx[0])))
            }), (0, Dx.jsx)(Gx, {
              team: ax,
              tickets: fx,
              goal: kx,
              side: "Enemy"
            })]
          }), (0, Dx.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Dx.jsx)(ux, {
              endsAt: px.endsAt
            }), (0, Dx.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: gx("frontlineHud:ticketGoal", {
                goal: kx
              })
            })]
          })]
        })
      }));

    function Gx(xx) {
      let {
        team: px,
        tickets: gx,
        goal: Zx,
        side: Px
      } = xx;
      const {
        t: Ux
      } = (0, Lx.D)(), bx = String(gx).padStart(3, "0"), Fx = bx.search(/[1-9]/), fx = -1 === Fx ? bx : bx.slice(0, Fx), zx = Math.min(20, Math.floor(gx / Zx * 20));
      return (0, Dx.jsxs)("div", {
        className: hx()("FrontlineTeamScore", Px, `Team-${px}`),
        children: [(0, Dx.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Dx.jsx)("span", {
            className: "Lead",
            children: fx
          }), -1 !== Fx && bx.slice(Fx)]
        }), (0, Dx.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Dx.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Ux(Jx[px])
          }), (0, Dx.jsx)(Sx, {
            segments: 20,
            lit: zx
          })]
        })]
      })
    }

    function Sx(xx) {
      let {
        segments: px,
        lit: gx
      } = xx;
      return (0, Dx.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: px
        }, ((xx, px) => (0, Dx.jsx)("i", {
          className: hx()({
            Lit: px < gx
          })
        }, px)))
      })
    }

    function ux(xx) {
      let {
        endsAt: px
      } = xx;
      const gx = (0, Cx.e)(px);
      return (0, Dx.jsx)("div", {
        className: hx()("FrontlineClock", {
          Urgent: gx <= 60
        }),
        children: (0, Cx.c)(gx)
      })
    }

    function ix() {
      return (0, Dx.jsxs)(Dx.Fragment, {
        children: [(0, Dx.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Dx.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var rx = gx(43290);
    class mx {
      constructor(xx) {
        this.hud = xx, this.points = new rx.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(xx, px) {
        this.points.setRender(xx);
        const gx = this.hud.getScoreboard().wire;
        if ("scoreboard" === gx[0] && this.points.hasMarkers())
          for (const [Zx, , , , , , Px] of gx[6]) Px && this.points.update(Zx, Px[0], Px[1] + 2.5, Px[2], px)
      }
    }
    var Ex = gx(8513),
      jx = gx(4371);
    const Rx = "frontlineRoundEndChanged";
    class Ax {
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
      Ls(xx) {
        const px = "roundEnd" === xx[0] ? performance.now() + xx[5] : 0;
        this.view = {
          wire: xx,
          key: this.view.key + 1,
          endsAt: px
        }, kx.m.Ak(Rx, this.view, !0)
      }
    }
    var xp = gx(3657);
    const pp = (0, Px.lazy)((() => (0, jx.d)(Promise.all([gx.e(300), gx.e(249)]).then((() => gx(57179))), (xx => xx.FrontlineMvpLineup)))),
      gp = [4800, 4e3, 3200],
      Zp = [1, 0, 2],
      Pp = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Up = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function bp(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, Tx.h)(Rx, px.getView()),
        Zx = (0, Cx.d)(gx.endsAt);
      return "roundEnd" !== gx.wire[0] || 1e3 * Zx < -2e3 ? null : (0, Dx.jsx)(Fp, {
        wire: gx.wire,
        secondsLeft: Math.max(0, Math.ceil(Zx))
      }, gx.key)
    }
    const Fp = (0, Px.memo)((function(xx) {
      let {
        wire: px,
        secondsLeft: gx
      } = xx;
      const {
        t: Ux
      } = (0, Lx.D)();
      (0, Px.useEffect)((() => (0, xp.d)()), []);
      const [, bx, Fx, fx, zx, , kx, sx] = px, ax = (0, Px.useMemo)((() => Zp.filter((xx => xx < sx.length))), [sx]), wx = (0, Px.useMemo)((() => ax.map((xx => {
        const [, , , , , px, gx] = sx[xx];
        return {
          cosmetics: Zx.map(((xx, gx) => [xx, px[gx]])),
          size: 0 === xx ? 1.15 : .85,
          heldGun: {
            name: gx,
            aimed: 0 === xx
          },
          showAfterMs: gp[xx]
        }
      }))), [sx, ax]);
      return (0, Dx.jsxs)("div", {
        className: hx()("FrontlineRoundEnd", `Result-${bx}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Dx.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Dx.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Dx.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Dx.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Dx.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Nx = Ux(Pp[bx]), /\p{Script=Arabic}/u.test(Nx) ? [Nx] : (0, Ex.b)(Nx)).map(((xx, px) => (0, Dx.jsx)("span", {
              style: {
                "--letter": px
              },
              children: xx
            }, px)))]
          }), (0, Dx.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Fx && "victory" === bx && (0, Dx.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Ux("frontlineRoundEnd:comeback")
            }), (0, Dx.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Dx.jsx)("b", {
                className: "Friendly",
                children: fx
              }), " \u2013 ", (0, Dx.jsx)("b", {
                className: "Enemy",
                children: zx
              })]
            })]
          })]
        }), ax.length > 0 && (0, Dx.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": ax.length
          },
          children: [(0, Dx.jsx)(Px.Suspense, {
            fallback: null,
            children: (0, Dx.jsx)(pp, {
              className: "FrontlineRoundEndLineup",
              players: wx
            })
          }), ax.map((xx => (0, Dx.jsx)(fp, {
            mvp: sx[xx],
            place: xx
          }, xx)))]
        }), (0, Dx.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Ux("frontlineRoundEnd:nextFront", {
            map: kx,
            seconds: String(gx)
          })
        })]
      });
      var Nx
    }));

    function fp(xx) {
      let {
        mvp: px,
        place: gx
      } = xx;
      const {
        t: Zx
      } = (0, Lx.D)(), [Px, Ux, bx, Fx, fx] = px, [zx, kx] = Zx(function(xx, px) {
        return 1 === px && "damage" !== xx ? `frontlineRoundEnd:${xx}One` : `frontlineRoundEnd:${xx}`
      }(bx, Fx), {
        name: "\0",
        count: Fx.toLocaleString()
      }).split("\0");
      return (0, Dx.jsxs)("div", {
        className: hx()("FrontlineMvpCard", `Place-${gx+1}`, `Team-${Ux}`),
        style: {
          "--revealMs": `${gp[gx]}ms`
        },
        children: [(0, Dx.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Dx.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Dx.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Zx(Up[gx])
        }), (0, Dx.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [zx, (0, Dx.jsx)("span", {
            className: "FrontlineMvpName",
            children: Px
          }), kx]
        }), (0, Dx.jsx)("div", {
          className: "FrontlineMvpKit",
          children: fx
        })]
      })
    }
    const zp = function(xx, px, gx, Zx) {
      let {
        localPlayerId: Fx
      } = Zx;
      const fx = new yx,
        zx = new Ax;
      let kx = null,
        sx = null,
        ax = null,
        wx = null,
        Nx = null,
        lx = [!1, !1];
      const Ix = () => {
        var xx, px;
        const [gx, Zx] = lx;
        null === (xx = sx) || void 0 === xx || xx.pT(!gx), null === (px = ax) || void 0 === px || px.pT(!Zx)
      };
      return {
        onCreate: xx => {
          kx = xx, sx = new Yx(xx, Fx), ax = new bx.c(xx, Fx), wx = new mx(fx), Ix(), Nx = (0, Ux.W)((0, Px.createElement)(Px.Fragment, null, (0, Px.createElement)(Ox, {
            hud: fx,
            crosshair: sx,
            damage: ax,
            markers: wx
          }), (0, Px.createElement)(bp, {
            controller: zx
          })))
        },
        onClose: () => {
          var xx, px, gx, Zx;
          null === (xx = Nx) || void 0 === xx || xx(), null === (px = sx) || void 0 === px || px.dispose(), sx = null, null === (gx = ax) || void 0 === gx || gx.dispose(), ax = null, null === (Zx = wx) || void 0 === Zx || Zx.points.dispose(), wx = null, kx = null
        },
        onAfterRender: (xx, px) => {
          var gx, Zx, Px, Ux, bx;
          null === (gx = sx) || void 0 === gx || gx.frame(xx, px.tanHalfFovY), null === (Zx = ax) || void 0 === Zx || Zx.frame(px.cameraHeading), null === (Px = wx) || void 0 === Px || Px.frame(px, null !== (Ux = null === (bx = kx) || void 0 === bx ? void 0 : bx.getPositionView(Fx)) && void 0 !== Ux ? Ux : null)
        },
        onReceivedMessageFromServer: (xx, px) => {
          "frontlineHud" === xx ? fx.Ls(px) : "frontlineScoreboard" === xx ? fx.receiveScoreboard(px) : "frontlineRoundEnd" === xx ? zx.Ls(px) : "frontlinePrefs" === xx && (lx = px, Ix())
        }
      }
    }
  },
  43285: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(74),
      Px = gx(1526);
    const Ux = (0, Zx.memo)((function(xx) {
      let {
        controller: px
      } = xx;
      return (0, Px.jsxs)("div", {
        className: "DamageFeedback",
        ref: px.bindElement,
        children: [(0, Px.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Px.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Px.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43283: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(3886),
      Px = gx(32);
    const Ux = "DamageFeedbackArcsShown",
      bx = .45,
      Fx = .2;
    class fx {
      constructor(xx, px) {
        let {
          arcs: gx = !0,
          edgeGlow: Zx = !0,
          lowHealthShade: Ux = !0,
          enabled: bx = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = xx, this.localPlayerId = px, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.mx = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = xx => {
          var px, gx;
          this.clearHits(), this.root = xx, this.lowLayer = null !== (px = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackLow")) && void 0 !== px ? px : null, this.arcLayer = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackArcs")) && void 0 !== gx ? gx : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: gx,
          edgeGlow: Zx,
          lowHealthShade: Ux
        }, this.enabled = bx, this.token = Px.m.subscribe("damagedByOtherPlayer", (xx => {
          let {
            direction: px,
            ux: gx
          } = xx;
          this.onHurt(px, gx)
        })), this.syncHealth(), this.showCustomDamage()
      }
      pT(xx) {
        xx !== this.enabled && (this.enabled = xx, this.showCustomDamage(), xx || this.clearHits(), this.showRoot())
      }
      frame(xx) {
        this.syncHealth(), this.cameraHeading = xx;
        for (const px of this.arcs) this.drawArcAngle(px)
      }
      dispose() {
        Px.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Ux)
      }
      showCustomDamage() {
        document.body.classList.toggle(Ux, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var xx;
        const px = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          gx = null !== (xx = null === px || void 0 === px ? void 0 : px.watchingId) && void 0 !== xx ? xx : null;
        gx !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = gx);
        const Px = (0, Zx.h)(px, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Ux = (0, Zx.h)(px, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          bx = (0, Zx.h)(px, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Px, this.readHealth) && Object.is(Ux, this.readShield) && Object.is(bx, this.readMaxHealth)) return;
        if (this.readHealth = Px, this.readShield = Ux, this.readMaxHealth = bx, null === Px || void 0 === Px || !bx) return this.lastHealthPool = null, this.maxHealth = null, this.mx = 1, this.dead = !1, void this.drawLow();
        const Fx = Px + (null !== Ux && void 0 !== Ux ? Ux : 0);
        if (null !== this.lastHealthPool && Fx < this.lastHealthPool) {
          const xx = performance.now(),
            px = (this.lastHealthPool - Fx) / bx;
          this.lastDrop = xx - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + px,
            at: this.lastDrop.at
          } : {
            frac: px,
            at: xx
          }
        }
        this.dead = Px <= 0, this.dead && this.clearHits(), this.lastHealthPool = Fx, this.maxHealth = bx, this.mx = Px > 0 ? Px / bx : 1, this.drawLow()
      }
      onHurt(xx, px) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const gx = Math.min(1, this.takeDamageFrac(px) / .3);
        null !== xx && this.parts.arcs && this.showArc(xx, gx), this.parts.edgeGlow && this.flashEdge(null === xx ? null : xx - this.cameraHeading, .4 + .6 * gx)
      }
      takeDamageFrac(xx) {
        if (void 0 !== xx && this.maxHealth) return xx / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: px
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, px
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const xx = kx((bx - this.mx) / .25),
          px = kx((Fx - this.mx) / .15000000000000002),
          gx = this.mx < bx;
        this.lowLayer.classList.toggle("Active", gx), this.lowLayer.classList.toggle("Critical", this.mx < Fx), this.lowLayer.style.opacity = String(gx ? .55 + .3 * xx + .15 * px : 0)
      }
      showArc(xx, px) {
        var gx, Zx;
        if (!this.arcLayer) return;
        let Px = this.arcs.find((px => zx(px.direction, xx) < .6));
        if (!Px) {
          const px = document.createElement("div");
          px.className = "DamageFeedbackArc", px.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(px), Px = {
            element: px,
            direction: xx,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Px)
        }
        Px.direction = xx, this.drawArcAngle(Px);
        const Ux = Px.fade ? Number(getComputedStyle(Px.element).opacity) : 0;
        null === (gx = Px.fade) || void 0 === gx || gx.cancel(), null === (Zx = Px.pop) || void 0 === Zx || Zx.cancel(), Px.element.style.opacity = "1";
        const bx = Px.element.animate([{
          opacity: Ux
        }, {
          opacity: 1
        }], 144);
        Px.fade = bx, Px.pop = Px.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * px
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Fx = Px;
        bx.onfinish = () => {
          if (Fx.fade !== bx) return;
          const xx = Fx.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          xx.startTime = bx.startTime, Fx.fade = xx, xx.onfinish = () => {
            Fx.fade === xx && (Fx.element.remove(), sx(this.arcs, Fx))
          }
        }
      }
      drawArcAngle(xx) {
        const px = xx.direction - this.cameraHeading;
        (null === xx.drawnAngle || Math.abs(px - xx.drawnAngle) > .005) && (xx.drawnAngle = px, xx.element.style.rotate = `${px}rad`)
      }
      flashEdge(xx, px) {
        var gx, Zx, Px;
        if (!this.root) return;
        let Ux = this.flashes.find((px => null === px.angle || null === xx ? px.angle === xx : zx(px.angle, xx) < .5));
        if (!Ux) {
          const px = document.createElement("div");
          px.className = "DamageFeedbackFlash";
          const gx = px.appendChild(document.createElement("div"));
          gx.className = "DamageFeedbackFlashGlow", this.root.insertBefore(px, this.arcLayer), Ux = {
            element: px,
            glow: gx,
            angle: xx,
            level: 0,
            animation: null
          }, this.flashes.push(Ux)
        }
        const bx = null === (gx = Ux.animation) || void 0 === gx || null === (Zx = gx.effect) || void 0 === Zx ? void 0 : Zx.getComputedTiming().progress,
          Fx = null === bx || void 0 === bx ? 0 : Ux.level * (1 - bx);
        Ux.level = Math.min(1, Math.max(px, Fx + .6 * px)), Ux.angle = xx;
        const {
          x: fx,
          y: kx,
          rx: ax,
          ry: wx
        } = function(xx, px) {
          const gx = window.innerWidth,
            Zx = window.innerHeight;
          if (null === xx) return {
            x: gx / 2,
            y: Zx / 2,
            rx: 0,
            ry: 0
          };
          const Px = Math.sin(xx),
            Ux = -Math.cos(xx),
            bx = gx / 2 / Math.max(1e-6, Math.abs(Px)),
            Fx = Zx / 2 / Math.max(1e-6, Math.abs(Ux)),
            fx = Math.min(bx, Fx),
            zx = Math.round(gx / 2 + Px * fx),
            kx = Math.round(Zx / 2 + Ux * fx),
            sx = Zx / 100 * (.85 + .25 * px),
            ax = bx <= Fx,
            wx = Math.round((ax ? 30 : 74) * sx),
            Nx = Math.round((ax ? 58 : 26) * sx);
          return {
            x: zx,
            y: kx,
            rx: wx,
            ry: Nx
          }
        }(xx, Ux.level), {
          style: Nx
        } = Ux.glow;
        Ux.glow.classList.toggle("Everywhere", null === xx), Nx.setProperty("--glowX", `${fx}px`), Nx.setProperty("--glowY", `${kx}px`), Nx.setProperty("--glowRx", `${ax}px`), Nx.setProperty("--glowRy", `${wx}px`), Ux.element.style.transformOrigin = `${fx}px ${kx}px`, null === (Px = Ux.animation) || void 0 === Px || Px.cancel();
        const lx = Ux.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Ux.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Ux.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Ux.level
        });
        Ux.animation = lx;
        const Ix = Ux;
        lx.onfinish = () => {
          Ix.animation === lx && (Ix.element.remove(), sx(this.flashes, Ix))
        }
      }
      clearHits() {
        for (const Zx of this.arcs) {
          var xx, px;
          null === (xx = Zx.fade) || void 0 === xx || xx.cancel(), Zx.fade = null, null === (px = Zx.pop) || void 0 === px || px.cancel(), Zx.element.remove()
        }
        this.arcs.length = 0;
        for (const Zx of this.flashes) {
          var gx;
          null === (gx = Zx.animation) || void 0 === gx || gx.cancel(), Zx.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function zx(xx, px) {
      return Math.abs(Math.atan2(Math.sin(xx - px), Math.cos(xx - px)))
    }

    function kx(xx) {
      return Math.max(0, Math.min(1, xx))
    }

    function sx(xx, px) {
      const gx = xx.indexOf(px); - 1 !== gx && xx.splice(gx, 1)
    }
  },
  39751: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    var Zx = gx(74);
    class Px {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function Ux(xx) {
      const [px, gx] = (0, Zx.useState)((() => xx.get()));
      return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
        gx(xx.get())
      })))), [xx]), px
    }
  },
  8513: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    const Zx = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Px(xx) {
      return null === Zx ? Array.from(xx) : Array.from(Zx.segment(xx), (xx => {
        let {
          segment: px
        } = xx;
        return px
      }))
    }
  },
  42150: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      g: () => Ux
    });
    const Zx = new WeakMap;

    function Px(xx) {
      let px = Zx.get(xx);
      return px || (px = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, Zx.set(xx, px)), px
    }

    function Ux(xx, px) {
      const gx = Px(xx);
      gx.hidden !== px && (gx.hidden = px, xx.hidden = px)
    }

    function bx(xx, px, gx) {
      const Zx = Px(xx);
      Zx.x === px && Zx.y === gx || (Zx.x = px, Zx.y = gx, xx.style.translate = `${px}vw ${gx}vh`)
    }
  },
  40633: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = {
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