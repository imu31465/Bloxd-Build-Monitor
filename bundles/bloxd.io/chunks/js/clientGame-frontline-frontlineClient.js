export const id = 21;
export const ids = [21];
export const modules = {
  40687: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      g: () => dx,
      h: () => Px,
      i: () => ux,
      l: () => hx,
      n: () => Gx,
      p: () => Sx
    });
    var Kx = Hx(37471),
      rx = Hx(4058),
      vx = Hx(4066),
      Bx = Hx(11376),
      ox = Hx(1766),
      fx = Hx(40256),
      cx = Hx(76),
      Tx = Hx(89),
      px = Hx(1482);

    function hx() {
      var xx;
      return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
        children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function Px(xx) {
      var Ex;
      let {
        show: Hx
      } = xx;
      (0, ox.j)(rx.i, (0, rx.C)());
      const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
      return (0, cx.useEffect)((() => {
        var xx;
        Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
      }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
        showing: Hx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Zx = new Map;

    function jx(xx) {
      let Ex = Zx.get(xx);
      return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
    }

    function Yx(xx) {
      let {
        placement: Ex = "bottom"
      } = xx;
      const Hx = (0, cx.useRef)(null);
      return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
        ref: Hx,
        id: `clientGameHud-${Ex}`,
        style: {
          display: "contents"
        }
      })
    }

    function Sx(xx) {
      return (0, fx.i)(jx(xx))
    }

    function dx(xx) {
      let {
        children: Ex,
        placement: Hx = "bottom"
      } = xx;
      const Kx = Sx(Hx);
      return Kx ? (0, Tx.createPortal)(Ex, Kx) : null
    }
    const Gx = new fx.e;

    function ux() {
      const xx = (0, fx.i)(Gx);
      return (0, px.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, px.jsx)(Yx, {
          placement: "topCentre"
        })
      })
    }
  },
  40722: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      f: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);

    function rx(xx) {
      return ox(xx, fx)
    }

    function vx(xx) {
      return ox(xx, cx)
    }

    function Bx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function ox(xx, Ex) {
      const [, Hx] = (0, Kx.useState)(null);
      return (0, Kx.useEffect)((() => {
        if (0 === xx) return;
        const Kx = window.setInterval((() => {
          const Kx = Ex(xx);
          Hx((Ex => (null === Ex || void 0 === Ex ? void 0 : Ex.endsAt) === xx && Ex.value === Kx ? Ex : {
            endsAt: xx,
            value: Kx
          }))
        }), 250);
        return () => {
          window.clearInterval(Kx)
        }
      }), [xx, Ex]), Ex(xx)
    }

    function fx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function cx(xx) {
      return Math.max(0, Math.ceil(fx(xx)))
    }
  },
  40751: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx
    });
    const Kx = [{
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

    function rx(xx, Ex, Hx) {
      const rx = Math.abs(xx - Ex),
        vx = Date.now() - Hx;
      for (const Bx of Kx)
        if (xx < Bx.maxDist) return rx >= Bx.hardUpdateDist || vx > Bx.timeBetweenSoftChecks && rx >= Bx.softUpdateDist;
      return !1
    }
  },
  11376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      f: () => rx
    });
    let Kx = null;
    const rx = function(xx) {
        const Ex = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Kx = Ex, () => {
          Kx === Ex && (Kx = null)
        }
      },
      vx = () => {
        var xx;
        return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
      }
  },
  64514: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx) {
      var Kx;
      const {
        width: rx,
        height: vx
      } = Hx, Bx = null !== (Kx = xx.text) && void 0 !== Kx ? Kx : xx, ox = (Bx.x / 100 - .5) * rx, fx = (Bx.y / 100 - .5) * vx, cx = rx / 2 - Ex.x;
      if (null !== xx.text && Math.abs(ox) <= cx && fx >= Ex.top - vx / 2 && fx <= vx / 2 - Ex.bottom) return {
        x: Bx.x,
        y: Bx.y
      };
      const Tx = Math.min(0 === ox ? 1 / 0 : cx / Math.abs(ox), fx > 0 ? (vx / 2 - Ex.bottom) / fx : fx < 0 ? (Ex.top - vx / 2) / fx : 1 / 0);
      return !Number.isFinite(Tx) || Tx < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + ox * Tx / rx * 100,
        y: 50 + fx * Tx / vx * 100
      }
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  64211: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx
    });
    const Kx = 1e3;

    function rx(xx, Ex) {
      const Hx = performance.now() + xx;
      return 0 !== Ex && Math.abs(Hx - Ex) < Kx ? Ex : Hx
    }
  },
  64506: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx
    });
    var Kx = Hx(40751),
      rx = Hx(1391),
      vx = Hx(1435),
      Bx = Hx(64284),
      ox = Hx(64514);
    class fx {
      constructor(xx, Ex) {
        var Hx;
        this.classes = xx, this.distanceKey = Ex, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.hP = !1, this.pG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.pG), null === (Hx = window.visualViewport) || void 0 === Hx || Hx.addEventListener("resize", this.pG)
      }
      bindMarker(xx) {
        const Ex = this.refs.get(xx);
        if (Ex) return Ex;
        const Hx = Ex => {
          var Kx;
          null === (Kx = this.markers.get(xx)) || void 0 === Kx || Kx.stopObserving(), this.markers.delete(xx), Ex && !this.hP ? (this.markers.set(xx, this.mount(Ex)), this.refs.set(xx, Hx)) : this.refs.delete(xx)
        };
        return this.refs.set(xx, Hx), Hx
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(xx) {
        this.render = xx
      }
      update(xx, Ex, Hx, Kx, rx) {
        const vx = this.markers.get(xx);
        vx && (vx.target ??= [0, 0, 0], vx.target[0] = Ex, vx.target[1] = Hx, vx.target[2] = Kx, this.place(vx), this.QK(vx, rx && Math.hypot(Ex - rx[0], Hx - rx[1], Kx - rx[2])))
      }
      toggleClass(xx, Ex, Hx) {
        var Kx;
        null === (Kx = this.markers.get(xx)) || void 0 === Kx || Kx.root.classList.toggle(Ex, Hx)
      }
      dispose() {
        var xx;
        this.hP = !0, window.removeEventListener("resize", this.pG), null === (xx = window.visualViewport) || void 0 === xx || xx.removeEventListener("resize", this.pG);
        for (const Ex of this.markers.values()) Ex.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(xx) {
        const {
          render: Ex,
          viewport: Hx
        } = this;
        if (!Ex || !xx.target) return;
        const Kx = (50 - Ex.screenBandPct.y) / 100 * Hx.height,
          rx = {
            x: xx.halfSize.width + 8,
            top: xx.halfSize.height + 8,
            bottom: xx.halfSize.height + xx.labelsBelow + Kx
          },
          vx = Ex.projectWorldPosToViewport(xx.target),
          fx = null !== vx && void 0 !== vx ? vx : Ex.projectWorldPosToScreenPos(xx.target),
          cx = (0, ox.d)({
            x: fx.x,
            y: fx.y,
            text: vx
          }, rx, Hx);
        (0, Bx.b)(xx.root, Math.round(100 * cx.x) / 100, Math.round(100 * cx.y) / 100)
      }
      QK(xx, Ex) {
        if (null === Ex) return void(null !== xx.metres && (xx.metres = null, xx.distance.textContent = ""));
        const Hx = Date.now();
        (null === xx.metres || (0, Kx.d)(Ex, xx.metres, xx.metresShownAt)) && (xx.metres = Math.round(Ex), xx.metresShownAt = Hx, xx.distance.textContent = (0, rx.E)(vx.c.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(xx.metres)
        }))
      }
      mount(xx) {
        const Ex = {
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
          Hx = xx.querySelector(`.${this.classes.labels}`),
          Kx = new ResizeObserver((() => {
            Ex.halfSize = {
              width: Math.max(xx.offsetWidth, Hx.offsetWidth) / 2,
              height: xx.offsetHeight / 2
            }, Ex.labelsBelow = Hx.offsetTop + Hx.offsetHeight - xx.offsetHeight, this.place(Ex)
          }));
        return Kx.observe(xx, {
          box: "border-box"
        }), Kx.observe(Hx, {
          box: "border-box"
        }), Ex.stopObserving = () => {
          Kx.disconnect()
        }, Ex
      }
    }
  },
  64492: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => cE
    });
    const Kx = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var rx = Hx(76),
      vx = Hx(4058),
      Bx = Hx(64495),
      ox = Hx(41257),
      fx = Hx(40732),
      cx = Hx(2185),
      Tx = Hx(30);
    const px = {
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
    const hx = 32;

    function Px(xx, Ex, Hx, Kx) {
      return {
        tag: "line",
        attrs: {
          x1: xx,
          y1: Ex,
          x2: Hx,
          y2: Kx,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Zx(xx) {
      return {
        tag: "circle",
        attrs: {
          cx: hx,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hx,
          r: xx,
          class: "Fill"
        }
      }
    }

    function jx(xx, Ex) {
      return {
        tag: "path",
        attrs: {
          d: xx,
          "stroke-width": Ex
        }
      }
    }

    function Yx(xx, Ex, Hx) {
      return {
        tag: "circle",
        attrs: {
          cx: hx,
          cy: hx,
          r: xx,
          "stroke-width": Ex,
          class: Hx
        }
      }
    }

    function Sx(xx, Ex, Hx) {
      return {
        tag: "text",
        attrs: {
          x: xx,
          y: Ex,
          class: "Fill Label"
        },
        text: Hx
      }
    }
    const dx = {
      pistol: xx => [Px(hx, hx - xx - 5, hx, hx - xx), Px(hx - xx - 5, hx, hx - xx, hx), Px(hx + xx, hx, hx + xx + 5, hx), Zx(1.4)],
      rifle: xx => [Px(hx, hx - xx - 8, hx, hx - xx), Px(hx, hx + xx, hx, hx + xx + 8), Px(hx - xx - 8, hx, hx - xx, hx), Px(hx + xx, hx, hx + xx + 8, hx), Zx(1)],
      smg: xx => {
        const Ex = Math.PI / 2,
          Hx = [];
        for (let Bx = 0; Bx < 4; Bx++) Hx.push((rx = Bx * Ex + .35, vx = (Bx + 1) * Ex - .35, jx(`M${hx+(Kx=6+xx)*Math.cos(rx)} ${hx+Kx*Math.sin(rx)} A${Kx} ${Kx} 0 0 1 ${hx+Kx*Math.cos(vx)} ${hx+Kx*Math.sin(vx)}`, 2)));
        var Kx, rx, vx;
        return [...Hx, Zx(1.4)]
      },
      shotgun: xx => [Yx(xx, 3, "Ring Outline"), Yx(xx, 1.5, "Ring")],
      marksman: xx => [jx(`M${26-xx/2} ${39+xx/2} L32 33 L${38+xx/2} ${39+xx/2}`, 2), Px(14 - xx, hx, 24 - xx, hx, 1.5), Px(40 + xx, hx, 50 + xx, hx, 1.5), Px(14 - xx, 30, 14 - xx, 34, 1.5), Px(50 + xx, 30, 50 + xx, 34, 1.5)],
      machineGun: xx => {
        const Ex = 10 + xx,
          Hx = [];
        for (const [Kx, rx] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Hx.push(jx(`M${hx+Kx*Ex} ${hx+rx*(Ex-5)} L${hx+Kx*Ex} ${hx+rx*Ex} L${hx+Kx*(Ex-5)} ${hx+rx*Ex}`, 2));
        return [...Hx, Px(hx, 28, hx, 36, 1.5), Px(28, hx, 36, hx, 1.5)]
      },
      launcher: () => [Px(14, 30, 50, 30, 1.5), Px(hx, 24, hx, 52, 1.5), Px(28, 38, 36, 38, 1.5), Px(29, 44, 35, 44, 1.5), Px(30, 50, 34, 50, 1.5), Sx(38, 40, "100"), Sx(37, 46, "200"), Zx(1.4, 30)],
      melee: () => [jx("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Zx(1.2)],
      throwable: () => [Zx(1.6)]
    };

    function Gx(xx) {
      let {
        tag: Ex,
        attrs: Hx,
        text: Kx
      } = xx, rx = `<${Ex}`;
      for (const [vx, Bx] of Object.entries(Hx)) rx += ` ${vx}="${Bx}"`;
      return void 0 === Kx ? `${rx}/>` : `${rx}>${Kx}</${Ex}>`
    }
    class ux {
      constructor(xx, Ex) {
        this.api = xx, this.localPlayerId = Ex, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = xx => {
          this.element = xx, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, xx && !this.enabled && (xx.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, cx.getRemInPx)()))
        }, this.tokens = [Tx.l.subscribe("aimingOverlay", (xx => {
          this.sniperOverlay = "sniper" === xx
        })), Tx.l.subscribe("mouseState", (xx => {
          let {
            isDown: Ex
          } = xx;
          this.mouseDown = Ex
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      JQ(xx) {
        xx !== this.enabled && (this.enabled = xx, this.drawnVisible = null, xx || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(xx, Ex) {
        var Hx, Kx;
        if (!this.enabled) return;
        const {
          api: rx
        } = this, vx = rx.isAlive(this.localPlayerId) && null !== (Hx = null === (Kx = rx.Tm(this.localPlayerId)) || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Hx ? Hx : null, Bx = (ox = vx) && px[ox] || null;
        var ox;
        if (this.setOwnsCrosshair(null !== Bx), !this.element) return;
        const fx = rx.getHeldGunInaccuracy(),
          cx = null !== fx,
          Tx = null !== Bx && !this.sniperOverlay && rx.isCrosshairShown();
        if (Tx !== this.drawnVisible && (this.drawnVisible = Tx, this.element.style.display = Tx ? "block" : "none"), !Tx) return;
        const hx = cx ? function(xx) {
            return "launcher" === xx || "melee" === xx || "throwable" === xx ? "none" : "shotgun" === xx ? "cone" : "offset"
          }(Bx) : "none",
          Px = null !== fx && void 0 !== fx ? fx : 0;
        "cone" === hx ? this.drawCone(Bx, this.coneRadiusVh(Px, Ex) * this.gapPerVh, xx) : (this.coneDrawn = !1, this.draw(Bx, "none" === hx ? 2 : this.offsetGap(Px)));
        const Zx = !cx && this.mouseDown;
        Zx !== this.drawnPressed && (this.drawnPressed = Zx, this.element.classList.toggle("Pressed", Zx))
      }
      dispose() {
        for (const xx of this.tokens) Tx.l.unsubscribe(xx);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(xx, Ex) {
        var Hx, Kx;
        xx !== this.drawnFamily ? (this.drawnFamily = xx, this.drawnGap = Ex, this.element.innerHTML = function(xx, Ex) {
          return `<svg viewBox="0 0 64 64">${dx[xx](Ex).map(Gx).join("")}</svg>`
        }(xx, Ex), this.shapes = Array.from(null !== (Hx = null === (Kx = this.element.firstElementChild) || void 0 === Kx ? void 0 : Kx.children) && void 0 !== Hx ? Hx : [])) : Ex !== this.drawnGap && (this.drawnGap = Ex, function(xx, Ex, Hx) {
          const Kx = dx[Ex](Hx);
          for (let rx = 0; rx < Kx.length; rx++)
            for (const [Ex, Hx] of Object.entries(Kx[rx].attrs)) {
              const Kx = String(Hx);
              xx[rx].getAttribute(Ex) !== Kx && xx[rx].setAttribute(Ex, Kx)
            }
        }(this.shapes, xx, Ex))
      }
      drawCone(xx, Ex, Hx) {
        xx === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Ex - this.shownRadius) * (1 - Math.exp(-Hx / 80)) : this.shownRadius = Ex, this.coneDrawn = !0, this.draw(xx, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(xx, Ex) {
        if (!(Ex > 0)) return 1;
        const Hx = xx * ox.i / 2;
        return Math.max(50 * Math.tan(Hx) / Ex, 1)
      }
      offsetGap(xx) {
        const Ex = 2 + ((0, fx.f)(xx) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Ex) / 2)
      }
      setOwnsCrosshair(xx) {
        xx !== this.ownsCrosshair && (this.ownsCrosshair = xx, document.body.classList.toggle("FrontlineCustomCrosshair", xx))
      }
    }
    var ax = Hx(1311),
      Rx = Hx.n(ax),
      tx = Hx(40687),
      Ax = Hx(37679),
      bx = Hx(1391),
      Qx = Hx(1766),
      nx = Hx(40722),
      wx = Hx(64497),
      Dx = Hx(64211);
    const Fx = "frontlineHudChanged",
      Xx = "frontlineScoreboardChanged";
    class qx {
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
      Lp(xx) {
        this.wire = xx, Tx.l.ap(Fx, xx, !0)
      }
      receiveScoreboard(xx) {
        const Ex = "scoreboard" === xx[0] ? (0, Dx.b)(xx[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: xx,
          endsAt: Ex
        }, Tx.l.ap(Xx, this.scoreboard, !0)
      }
    }
    var gx = Hx(1482);
    const Vx = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Ix(xx) {
      let {
        className: Ex,
        point: Hx
      } = xx;
      const [Kx, rx, vx, Bx, ox, fx] = Hx;
      return (0, gx.jsxs)("div", {
        className: Rx()(Ex, `Owner-${rx||"None"}`, `Leader-${Bx||"None"}`, {
          Contested: ox,
          Here: fx
        }),
        children: [(0, gx.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Kx
        }), (0, gx.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${vx}%`
          }
        })]
      })
    }
    const lx = (0, rx.memo)((function(xx) {
        let {
          points: Ex,
          markers: Hx
        } = xx;
        const {
          t: Kx
        } = (0, bx.J)();
        return Ex ? (0, gx.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Ex.map((xx => {
            const [Ex, , , , , , , rx] = xx;
            return (0, gx.jsxs)("div", {
              ref: Hx.points.bindMarker(Ex),
              className: "FrontlinePointMarker",
              children: [(0, gx.jsx)(Ix, {
                className: "FrontlinePointMarkerTile",
                point: xx
              }), (0, gx.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [rx && (0, gx.jsx)("span", {
                  className: Rx()("FrontlinePointMarkerHomeTurf", `Team-${rx}`),
                  children: Kx("frontlineHud:homeTurf", {
                    team: Kx(Vx[rx])
                  })
                }), (0, gx.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Ex)
          }))
        }) : null
      })),
      yx = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Ux = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function kx(xx) {
      let {
        hud: Ex,
        crosshair: Hx,
        damage: Kx,
        markers: rx
      } = xx;
      const vx = (0, Qx.j)(Fx, Ex.getWire()),
        Bx = (0, Qx.j)(Xx, Ex.getScoreboard());
      return (0, gx.jsxs)(gx.Fragment, {
        children: [(0, gx.jsx)(wx.b, {
          controller: Kx
        }), (0, gx.jsx)(lx, {
          points: "scoreboard" === Bx.wire[0] ? Bx.wire[6] : null,
          markers: rx
        }), (0, gx.jsx)(Jx, {
          view: Bx
        }), (0, gx.jsx)("div", {
          className: "FrontlineReticle",
          ref: Hx.bindElement
        }), (0, gx.jsx)(tx.g, {
          children: (0, gx.jsx)(Mx, {
            wire: vx
          })
        })]
      })
    }
    const Mx = (0, rx.memo)((function(xx) {
        let {
          wire: Ex
        } = xx;
        const {
          t: Hx
        } = (0, bx.J)();
        if ("capture" === Ex[0]) {
          const [, xx, Kx, rx, vx, Bx, ox] = Ex, fx = Math.round(rx / 100 * 24);
          return (0, gx.jsxs)("div", {
            className: Rx()("FrontlinePlate", `Status-${Kx}`, `Leader-${vx||"None"}`),
            children: [(0, gx.jsx)(Ox, {}), (0, gx.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, gx.jsx)("span", {
                className: "FrontlineObjective",
                children: xx
              }), (0, gx.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, gx.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Hx("frontlineHud:objective", {
                    point: xx,
                    friendly: Bx,
                    enemy: ox
                  })
                }), (0, gx.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Hx(yx[Kx])
                })]
              }), (0, gx.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(rx).padStart(3, "0"), (0, gx.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, gx.jsx)(mx, {
              segments: 24,
              lit: fx
            })]
          })
        }
        if ("alert" === Ex[0]) {
          const [, xx, Kx, rx] = Ex;
          return (0, gx.jsxs)("div", {
            className: Rx()("FrontlinePlate", "FrontlineAlert", `Tone-${rx}`),
            children: [(0, gx.jsx)(Ox, {}), (0, gx.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Hx(Ux[xx])
            }), (0, gx.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Kx
            })]
          })
        }
        return null
      })),
      Jx = (0, rx.memo)((function(xx) {
        let {
          view: Ex
        } = xx;
        const {
          t: Hx
        } = (0, bx.J)(), Kx = (0, rx.useRef)(null), vx = function(xx, Ex) {
          const [Hx, Kx] = (0, rx.useState)(!1);
          return (0, rx.useLayoutEffect)((() => {
            const Ex = xx.current;
            if (!Ex) return;
            const Hx = document.querySelector(`.${Ax.m}`),
              rx = document.querySelector(`.${Ax.o}`),
              vx = () => {
                var xx;
                const vx = Ex.querySelector(".FrontlineTeamTrack"),
                  Bx = (0, cx.getRemInPx)(),
                  ox = Ex.getBoundingClientRect().width - 2 * (null !== (xx = null === vx || void 0 === vx ? void 0 : vx.getBoundingClientRect().width) && void 0 !== xx ? xx : 0),
                  fx = window.innerWidth / 2,
                  Tx = Hx ? Hx.getBoundingClientRect().right : 0,
                  px = rx ? rx.getBoundingClientRect().left : window.innerWidth,
                  hx = Math.min(fx - Tx, px - fx) - Ax.j - ox / 2,
                  Px = hx < 6 * Bx,
                  Zx = Px ? (window.innerWidth - ox) / 2 - Ax.j : hx;
                Ex.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Zx,14*Bx)))}px`), Kx(Px)
              };
            vx();
            const Bx = new ResizeObserver(vx);
            for (const xx of [Ex, Hx, rx]) xx && Bx.observe(xx);
            return window.addEventListener("resize", vx), () => {
              Bx.disconnect(), window.removeEventListener("resize", vx)
            }
          }), [xx, Ex]), Hx
        }(Kx, "scoreboard" === Ex.wire[0]);
        if ("scoreboard" !== Ex.wire[0]) return null;
        const [, Bx, ox, fx, Tx, , px] = Ex.wire, hx = "Red" === Bx ? "Blue" : "Red";
        return (0, gx.jsxs)("div", {
          className: Rx()("FrontlineScoreboardContainer", {
            Below: vx
          }),
          children: [(0, gx.jsxs)("div", {
            ref: Kx,
            className: "FrontlineScoreboard",
            children: [(0, gx.jsx)(Ox, {}), (0, gx.jsx)(ex, {
              team: Bx,
              tickets: ox,
              goal: Tx,
              side: "Friendly"
            }), (0, gx.jsx)("div", {
              className: "FrontlinePoints",
              children: px.map((xx => (0, gx.jsx)(Ix, {
                className: "FrontlinePoint",
                point: xx
              }, xx[0])))
            }), (0, gx.jsx)(ex, {
              team: hx,
              tickets: fx,
              goal: Tx,
              side: "Enemy"
            })]
          }), (0, gx.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, gx.jsx)(Lx, {
              endsAt: Ex.endsAt
            }), (0, gx.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Hx("frontlineHud:ticketGoal", {
                goal: Tx
              })
            })]
          })]
        })
      }));

    function ex(xx) {
      let {
        team: Ex,
        tickets: Hx,
        goal: Kx,
        side: rx
      } = xx;
      const {
        t: vx
      } = (0, bx.J)(), Bx = String(Hx).padStart(3, "0"), ox = Bx.search(/[1-9]/), fx = -1 === ox ? Bx : Bx.slice(0, ox), cx = Math.min(20, Math.floor(Hx / Kx * 20));
      return (0, gx.jsxs)("div", {
        className: Rx()("FrontlineTeamScore", rx, `Team-${Ex}`),
        children: [(0, gx.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, gx.jsx)("span", {
            className: "Lead",
            children: fx
          }), -1 !== ox && Bx.slice(ox)]
        }), (0, gx.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, gx.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: vx(Vx[Ex])
          }), (0, gx.jsx)(mx, {
            segments: 20,
            lit: cx
          })]
        })]
      })
    }

    function mx(xx) {
      let {
        segments: Ex,
        lit: Hx
      } = xx;
      return (0, gx.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Ex
        }, ((xx, Ex) => (0, gx.jsx)("i", {
          className: Rx()({
            Lit: Ex < Hx
          })
        }, Ex)))
      })
    }

    function Lx(xx) {
      let {
        endsAt: Ex
      } = xx;
      const Hx = (0, nx.i)(Ex);
      return (0, gx.jsx)("div", {
        className: Rx()("FrontlineClock", {
          Urgent: Hx <= 60
        }),
        children: (0, nx.d)(Hx)
      })
    }

    function Ox() {
      return (0, gx.jsxs)(gx.Fragment, {
        children: [(0, gx.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, gx.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Wx = Hx(64506);
    class ix {
      constructor(xx) {
        this.hud = xx, this.points = new Wx.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(xx, Ex) {
        this.points.setRender(xx);
        const Hx = this.hud.getScoreboard().wire;
        if ("scoreboard" === Hx[0] && this.points.hasMarkers())
          for (const [Kx, , , , , , rx] of Hx[6]) rx && this.points.update(Kx, rx[0], rx[1] + 2.5, rx[2], Ex)
      }
    }
    var zx = Hx(8811),
      Nx = Hx(4548);
    const Cx = "frontlineRoundEndChanged";
    class sx {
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
      Lp(xx) {
        const Ex = "roundEnd" === xx[0] ? performance.now() + xx[5] : 0;
        this.view = {
          wire: xx,
          key: this.view.key + 1,
          endsAt: Ex
        }, Tx.l.ap(Cx, this.view, !0)
      }
    }
    var xE = Hx(3779);
    const EE = (0, rx.lazy)((() => (0, Nx.d)(Promise.all([Hx.e(293), Hx.e(262)]).then((() => Hx(66736))), (xx => xx.FrontlineMvpLineup)))),
      HE = [4800, 4e3, 3200],
      KE = [1, 0, 2],
      rE = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      vE = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function BE(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, Qx.j)(Cx, Ex.getView()),
        Kx = (0, nx.f)(Hx.endsAt);
      return "roundEnd" !== Hx.wire[0] || 1e3 * Kx < -2e3 ? null : (0, gx.jsx)(oE, {
        wire: Hx.wire,
        secondsLeft: Math.max(0, Math.ceil(Kx))
      }, Hx.key)
    }
    const oE = (0, rx.memo)((function(xx) {
      let {
        wire: Ex,
        secondsLeft: Hx
      } = xx;
      const {
        t: vx
      } = (0, bx.J)();
      (0, rx.useEffect)((() => (0, xE.c)()), []);
      const [, Bx, ox, fx, cx, , Tx, px] = Ex, hx = (0, rx.useMemo)((() => KE.filter((xx => xx < px.length))), [px]), Px = (0, rx.useMemo)((() => hx.map((xx => {
        const [, , , , , Ex, Hx] = px[xx];
        return {
          cosmetics: Kx.map(((xx, Hx) => [xx, Ex[Hx]])),
          size: 0 === xx ? 1.15 : .85,
          heldGun: {
            name: Hx,
            aimed: 0 === xx
          },
          showAfterMs: HE[xx]
        }
      }))), [px, hx]);
      return (0, gx.jsxs)("div", {
        className: Rx()("FrontlineRoundEnd", `Result-${Bx}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, gx.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, gx.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, gx.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, gx.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, gx.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Zx = vx(rE[Bx]), /\p{Script=Arabic}/u.test(Zx) ? [Zx] : (0, zx.b)(Zx)).map(((xx, Ex) => (0, gx.jsx)("span", {
              style: {
                "--letter": Ex
              },
              children: xx
            }, Ex)))]
          }), (0, gx.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [ox && "victory" === Bx && (0, gx.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: vx("frontlineRoundEnd:comeback")
            }), (0, gx.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, gx.jsx)("b", {
                className: "Friendly",
                children: fx
              }), " \u2013 ", (0, gx.jsx)("b", {
                className: "Enemy",
                children: cx
              })]
            })]
          })]
        }), hx.length > 0 && (0, gx.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": hx.length
          },
          children: [(0, gx.jsx)(rx.Suspense, {
            fallback: null,
            children: (0, gx.jsx)(EE, {
              className: "FrontlineRoundEndLineup",
              players: Px
            })
          }), hx.map((xx => (0, gx.jsx)(fE, {
            mvp: px[xx],
            place: xx
          }, xx)))]
        }), (0, gx.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: vx("frontlineRoundEnd:nextFront", {
            map: Tx,
            seconds: String(Hx)
          })
        })]
      });
      var Zx
    }));

    function fE(xx) {
      let {
        mvp: Ex,
        place: Hx
      } = xx;
      const {
        t: Kx
      } = (0, bx.J)(), [rx, vx, Bx, ox, fx] = Ex, [cx, Tx] = Kx(function(xx, Ex) {
        return 1 === Ex && "damage" !== xx ? `frontlineRoundEnd:${xx}One` : `frontlineRoundEnd:${xx}`
      }(Bx, ox), {
        name: "\0",
        count: ox.toLocaleString()
      }).split("\0");
      return (0, gx.jsxs)("div", {
        className: Rx()("FrontlineMvpCard", `Place-${Hx+1}`, `Team-${vx}`),
        style: {
          "--revealMs": `${HE[Hx]}ms`
        },
        children: [(0, gx.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, gx.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, gx.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Kx(vE[Hx])
        }), (0, gx.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [cx, (0, gx.jsx)("span", {
            className: "FrontlineMvpName",
            children: rx
          }), Tx]
        }), (0, gx.jsx)("div", {
          className: "FrontlineMvpKit",
          children: fx
        })]
      })
    }
    const cE = function(xx, Ex, Hx, Kx) {
      let {
        localPlayerId: ox
      } = Kx;
      const fx = new qx,
        cx = new sx;
      let Tx = null,
        px = null,
        hx = null,
        Px = null,
        Zx = null,
        jx = [!1, !1];
      const Yx = () => {
        var xx, Ex;
        const [Hx, Kx] = jx;
        null === (xx = px) || void 0 === xx || xx.JQ(!Hx), null === (Ex = hx) || void 0 === Ex || Ex.JQ(!Kx)
      };
      return {
        onCreate: xx => {
          Tx = xx, px = new ux(xx, ox), hx = new Bx.e(xx, ox), Px = new ix(fx), Yx(), Zx = (0, vx.O)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(kx, {
            hud: fx,
            crosshair: px,
            damage: hx,
            markers: Px
          }), (0, rx.createElement)(BE, {
            controller: cx
          })))
        },
        onClose: () => {
          var xx, Ex, Hx, Kx;
          null === (xx = Zx) || void 0 === xx || xx(), null === (Ex = px) || void 0 === Ex || Ex.dispose(), px = null, null === (Hx = hx) || void 0 === Hx || Hx.dispose(), hx = null, null === (Kx = Px) || void 0 === Kx || Kx.points.dispose(), Px = null, Tx = null
        },
        onAfterRender: (xx, Ex) => {
          var Hx, Kx, rx, vx, Bx;
          null === (Hx = px) || void 0 === Hx || Hx.frame(xx, Ex.tanHalfFovY), null === (Kx = hx) || void 0 === Kx || Kx.frame(Ex.cameraHeading), null === (rx = Px) || void 0 === rx || rx.frame(Ex, null !== (vx = null === (Bx = Tx) || void 0 === Bx ? void 0 : Bx.getPositionView(ox)) && void 0 !== vx ? vx : null)
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          "frontlineHud" === xx ? fx.Lp(Ex) : "frontlineScoreboard" === xx ? fx.receiveScoreboard(Ex) : "frontlineRoundEnd" === xx ? cx.Lp(Ex) : "frontlinePrefs" === xx && (jx = Ex, Yx())
        }
      }
    }
  },
  40256: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);
    class rx {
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

    function vx(xx) {
      const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
      return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
        Hx(xx.get())
      })))), [xx]), Ex
    }
  },
  8811: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx
    });
    const Kx = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function rx(xx) {
      return null === Kx ? Array.from(xx) : Array.from(Kx.segment(xx), (xx => {
        let {
          segment: Ex
        } = xx;
        return Ex
      }))
    }
  },
  64284: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      d: () => vx
    });
    const Kx = new WeakMap;

    function rx(xx) {
      let Ex = Kx.get(xx);
      return Ex || (Ex = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, Kx.set(xx, Ex)), Ex
    }

    function vx(xx, Ex) {
      const Hx = rx(xx);
      Hx.hidden !== Ex && (Hx.hidden = Ex, xx.hidden = Ex)
    }

    function Bx(xx, Ex, Hx) {
      const Kx = rx(xx);
      Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
    }
  },
  41290: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    const Kx = {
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