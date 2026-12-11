export const id = 259;
export const ids = [259];
export const modules = {
  37471: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(6418),
      rx = Hx(6404);

    function vx(xx) {
      let {
        children: Ex,
        showing: Hx,
        globallyUniqueKey: vx,
        alwaysMountChildren: Bx = !1,
        doGameplayStartStopOnShow: ox = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
    }
  },
  37679: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => bx,
      c: () => dx,
      f: () => Sx,
      g: () => jx,
      h: () => Yx,
      j: () => fx,
      m: () => cx,
      o: () => Tx,
      q: () => px,
      t: () => Gx,
      u: () => ux,
      v: () => ax,
      z: () => hx
    });
    var Kx = Hx(76),
      rx = Hx(4629),
      vx = Hx(4149),
      Bx = Hx(30),
      ox = Hx(6116);
    const fx = 8,
      cx = "InGameHeaderContainer",
      Tx = "TopRightElements",
      px = "TopRightAlerts";

    function hx(xx) {
      const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
      return (0, Kx.useLayoutEffect)((() => {
        if (!xx) return;
        const Ex = document.querySelector(`.${cx}`),
          Hx = document.querySelector(`.${Tx}`),
          Kx = () => {
            const Kx = xx.getBoundingClientRect(),
              rx = Ex ? Ex.getBoundingClientRect().right : 0,
              Bx = Hx ? Hx.getBoundingClientRect().left : window.innerWidth,
              ox = Kx.left < rx + fx,
              cx = Kx.right > Bx - fx;
            vx(ox || cx)
          };
        Kx();
        const rx = new ResizeObserver(Kx);
        return rx.observe(xx), Ex && rx.observe(Ex), Hx && rx.observe(Hx), () => {
          rx.disconnect()
        }
      }), [xx, Ex]), Hx
    }
    const Px = `.InGameUi .${cx}`,
      Zx = [Px, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jx = `.InGameUi .${Tx}`,
      Yx = `${jx} .${ox.d}`,
      Sx = "cornerPushed",
      dx = 1e3;

    function Gx(xx, Ex, Hx) {
      for (const Kx of Hx) Ex.includes(Kx) || xx.observe(Kx);
      for (const Kx of Ex) Hx.includes(Kx) || xx.unobserve(Kx);
      return Hx
    }

    function ux(xx, Ex) {
      return Rx(xx).some((xx => tx(xx, Ex)))
    }

    function ax(xx, Ex) {
      return Rx(xx).some((xx => {
        var Hx;
        return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
      }))
    }

    function Rx(xx) {
      return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
    }

    function tx(xx, Ex) {
      const Hx = xx.getBoundingClientRect(),
        Kx = new DOMMatrixReadOnly(getComputedStyle(xx).transform).m41;
      return Hx.width > 0 && Ex.left < Hx.right - Kx + fx && Ex.right > Hx.left - Kx - fx
    }
    const Ax = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function bx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ox, cx] = (0, Kx.useState)(Ax), Tx = (0, Kx.useRef)(null);
      return (0, Kx.useLayoutEffect)((() => {
        if (!xx) return;
        const Kx = new ResizeObserver((() => {
          Rx()
        }));
        Kx.observe(xx), Ex && Ex !== xx && Kx.observe(Ex);
        let ox = [],
          hx = null;

        function Sx(xx, Ex, Hx) {
          cx((Kx => Kx.top === xx && Kx.bottom === Ex && Kx.belowToasts === Hx ? Kx : {
            top: xx,
            bottom: Ex,
            belowToasts: Hx
          }))
        }

        function ax(xx) {
          var Hx, Kx;
          const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(rx)
        }

        function Rx() {
          var Ex;
          const vx = xx.getBoundingClientRect(),
            Bx = Math.ceil(vx.bottom),
            cx = function() {
              var xx, Ex;
              const Hx = Zx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              hx = rx ? document.querySelector(Yx) : null;
              const vx = null === (xx = hx) || void 0 === xx ? void 0 : xx.closest(jx),
                Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
              return ox = Gx(Kx, ox, hx && vx && Bx ? [...Hx, hx, vx, Bx] : Hx), Hx
            }(),
            Tx = function(xx) {
              if (!hx) return null;
              const Ex = hx.getBoundingClientRect();
              return Ex.height <= 0 ? null : ux(hx, xx) ? ax(Ex.bottom) : null
            }(vx),
            dx = cx.filter((xx => {
              const Ex = xx.getBoundingClientRect();
              return Ex.width > 0 && Ex.height > 0 && vx.left < Ex.right + fx && vx.right > Ex.left - fx
            }));
          if (0 === dx.length && !Hx) return void Sx(null, Bx, Tx);
          const Rx = cx.find((xx => xx.matches(Px)));
          Sx(ax(Math.max(null !== (Ex = null === Rx || void 0 === Rx ? void 0 : Rx.getBoundingClientRect().bottom) && void 0 !== Ex ? Ex : 0, ...dx.map((xx => xx.getBoundingClientRect().bottom)))), Bx, Tx)
        }
        Tx.current = Rx;
        const tx = setInterval(Rx, dx);
        Rx(), window.addEventListener("resize", Rx);
        const Ax = (0, Bx.p)(vx.h, Rx);
        return () => {
          Tx.current = null, Kx.disconnect(), clearInterval(tx), window.removeEventListener("resize", Rx), Ax()
        }
      }), [xx, Ex, Hx, rx]), (0, Kx.useLayoutEffect)((() => {
        var xx;
        null === (xx = Tx.current) || void 0 === xx || xx.call(Tx)
      }), [ox.top, ox.belowToasts]), ox
    }
  },
  64497: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(1482);
    const vx = (0, Kx.memo)((function(xx) {
      let {
        controller: Ex
      } = xx;
      return (0, rx.jsxs)("div", {
        className: "DamageFeedback",
        ref: Ex.bindElement,
        children: [(0, rx.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, rx.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, rx.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  64495: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx
    });
    var Kx = Hx(4042),
      rx = Hx(30);
    const vx = "DamageFeedbackArcsShown",
      Bx = .45,
      ox = .2;
    class fx {
      constructor(xx, Ex) {
        let {
          arcs: Hx = !0,
          edgeGlow: Kx = !0,
          lowHealthShade: vx = !0,
          enabled: Bx = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = xx, this.localPlayerId = Ex, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.jx = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = xx => {
          var Ex, Hx;
          this.clearHits(), this.root = xx, this.lowLayer = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackLow")) && void 0 !== Ex ? Ex : null, this.arcLayer = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackArcs")) && void 0 !== Hx ? Hx : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Hx,
          edgeGlow: Kx,
          lowHealthShade: vx
        }, this.enabled = Bx, this.token = rx.l.subscribe("damagedByOtherPlayer", (xx => {
          let {
            direction: Ex,
            Px: Hx
          } = xx;
          this.onHurt(Ex, Hx)
        })), this.syncHealth(), this.showCustomDamage()
      }
      JQ(xx) {
        xx !== this.enabled && (this.enabled = xx, this.showCustomDamage(), xx || this.clearHits(), this.showRoot())
      }
      frame(xx) {
        this.syncHealth(), this.cameraHeading = xx;
        for (const Ex of this.arcs) this.drawArcAngle(Ex)
      }
      dispose() {
        rx.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(vx)
      }
      showCustomDamage() {
        document.body.classList.toggle(vx, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var xx;
        const Ex = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Hx = null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.watchingId) && void 0 !== xx ? xx : null;
        Hx !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Hx);
        const rx = (0, Kx.f)(Ex, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          vx = (0, Kx.f)(Ex, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Bx = (0, Kx.f)(Ex, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(rx, this.readHealth) && Object.is(vx, this.readShield) && Object.is(Bx, this.readMaxHealth)) return;
        if (this.readHealth = rx, this.readShield = vx, this.readMaxHealth = Bx, null === rx || void 0 === rx || !Bx) return this.lastHealthPool = null, this.maxHealth = null, this.jx = 1, this.dead = !1, void this.drawLow();
        const ox = rx + (null !== vx && void 0 !== vx ? vx : 0);
        if (null !== this.lastHealthPool && ox < this.lastHealthPool) {
          const xx = performance.now(),
            Ex = (this.lastHealthPool - ox) / Bx;
          this.lastDrop = xx - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Ex,
            at: this.lastDrop.at
          } : {
            frac: Ex,
            at: xx
          }
        }
        this.dead = rx <= 0, this.dead && this.clearHits(), this.lastHealthPool = ox, this.maxHealth = Bx, this.jx = rx > 0 ? rx / Bx : 1, this.drawLow()
      }
      onHurt(xx, Ex) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Hx = Math.min(1, this.takeDamageFrac(Ex) / .3);
        null !== xx && this.parts.arcs && this.showArc(xx, Hx), this.parts.edgeGlow && this.flashEdge(null === xx ? null : xx - this.cameraHeading, .4 + .6 * Hx)
      }
      takeDamageFrac(xx) {
        if (void 0 !== xx && this.maxHealth) return xx / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Ex
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Ex
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const xx = Tx((Bx - this.jx) / .25),
          Ex = Tx((ox - this.jx) / .15000000000000002),
          Hx = this.jx < Bx;
        this.lowLayer.classList.toggle("Active", Hx), this.lowLayer.classList.toggle("Critical", this.jx < ox), this.lowLayer.style.opacity = String(Hx ? .55 + .3 * xx + .15 * Ex : 0)
      }
      showArc(xx, Ex) {
        var Hx, Kx;
        if (!this.arcLayer) return;
        let rx = this.arcs.find((Ex => cx(Ex.direction, xx) < .6));
        if (!rx) {
          const Ex = document.createElement("div");
          Ex.className = "DamageFeedbackArc", Ex.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Ex), rx = {
            element: Ex,
            direction: xx,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(rx)
        }
        rx.direction = xx, this.drawArcAngle(rx);
        const vx = rx.fade ? Number(getComputedStyle(rx.element).opacity) : 0;
        null === (Hx = rx.fade) || void 0 === Hx || Hx.cancel(), null === (Kx = rx.pop) || void 0 === Kx || Kx.cancel(), rx.element.style.opacity = "1";
        const Bx = rx.element.animate([{
          opacity: vx
        }, {
          opacity: 1
        }], 144);
        rx.fade = Bx, rx.pop = rx.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Ex
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const ox = rx;
        Bx.onfinish = () => {
          if (ox.fade !== Bx) return;
          const xx = ox.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          xx.startTime = Bx.startTime, ox.fade = xx, xx.onfinish = () => {
            ox.fade === xx && (ox.element.remove(), px(this.arcs, ox))
          }
        }
      }
      drawArcAngle(xx) {
        const Ex = xx.direction - this.cameraHeading;
        (null === xx.drawnAngle || Math.abs(Ex - xx.drawnAngle) > .005) && (xx.drawnAngle = Ex, xx.element.style.rotate = `${Ex}rad`)
      }
      flashEdge(xx, Ex) {
        var Hx, Kx, rx;
        if (!this.root) return;
        let vx = this.flashes.find((Ex => null === Ex.angle || null === xx ? Ex.angle === xx : cx(Ex.angle, xx) < .5));
        if (!vx) {
          const Ex = document.createElement("div");
          Ex.className = "DamageFeedbackFlash";
          const Hx = Ex.appendChild(document.createElement("div"));
          Hx.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Ex, this.arcLayer), vx = {
            element: Ex,
            glow: Hx,
            angle: xx,
            level: 0,
            animation: null
          }, this.flashes.push(vx)
        }
        const Bx = null === (Hx = vx.animation) || void 0 === Hx || null === (Kx = Hx.effect) || void 0 === Kx ? void 0 : Kx.getComputedTiming().progress,
          ox = null === Bx || void 0 === Bx ? 0 : vx.level * (1 - Bx);
        vx.level = Math.min(1, Math.max(Ex, ox + .6 * Ex)), vx.angle = xx;
        const {
          x: fx,
          y: Tx,
          rx: hx,
          ry: Px
        } = function(xx, Ex) {
          const Hx = window.innerWidth,
            Kx = window.innerHeight;
          if (null === xx) return {
            x: Hx / 2,
            y: Kx / 2,
            rx: 0,
            ry: 0
          };
          const rx = Math.sin(xx),
            vx = -Math.cos(xx),
            Bx = Hx / 2 / Math.max(1e-6, Math.abs(rx)),
            ox = Kx / 2 / Math.max(1e-6, Math.abs(vx)),
            fx = Math.min(Bx, ox),
            cx = Math.round(Hx / 2 + rx * fx),
            Tx = Math.round(Kx / 2 + vx * fx),
            px = Kx / 100 * (.85 + .25 * Ex),
            hx = Bx <= ox,
            Px = Math.round((hx ? 30 : 74) * px),
            Zx = Math.round((hx ? 58 : 26) * px);
          return {
            x: cx,
            y: Tx,
            rx: Px,
            ry: Zx
          }
        }(xx, vx.level), {
          style: Zx
        } = vx.glow;
        vx.glow.classList.toggle("Everywhere", null === xx), Zx.setProperty("--glowX", `${fx}px`), Zx.setProperty("--glowY", `${Tx}px`), Zx.setProperty("--glowRx", `${hx}px`), Zx.setProperty("--glowRy", `${Px}px`), vx.element.style.transformOrigin = `${fx}px ${Tx}px`, null === (rx = vx.animation) || void 0 === rx || rx.cancel();
        const jx = vx.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: vx.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * vx.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * vx.level
        });
        vx.animation = jx;
        const Yx = vx;
        jx.onfinish = () => {
          Yx.animation === jx && (Yx.element.remove(), px(this.flashes, Yx))
        }
      }
      clearHits() {
        for (const Kx of this.arcs) {
          var xx, Ex;
          null === (xx = Kx.fade) || void 0 === xx || xx.cancel(), Kx.fade = null, null === (Ex = Kx.pop) || void 0 === Ex || Ex.cancel(), Kx.element.remove()
        }
        this.arcs.length = 0;
        for (const Kx of this.flashes) {
          var Hx;
          null === (Hx = Kx.animation) || void 0 === Hx || Hx.cancel(), Kx.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function cx(xx, Ex) {
      return Math.abs(Math.atan2(Math.sin(xx - Ex), Math.cos(xx - Ex)))
    }

    function Tx(xx) {
      return Math.max(0, Math.min(1, xx))
    }

    function px(xx, Ex) {
      const Hx = xx.indexOf(Ex); - 1 !== Hx && xx.splice(Hx, 1)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);