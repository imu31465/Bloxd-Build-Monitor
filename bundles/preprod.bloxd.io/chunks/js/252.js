export const id = 252;
export const ids = [252];
export const modules = {
  37380: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr = or(6273),
      xr = or(6278);

    function Vr(rr) {
      let {
        children: Wr,
        showing: or,
        globallyUniqueKey: Vr,
        alwaysMountChildren: Zr = !1,
        doGameplayStartStopOnShow: dr = !0,
        keepsMovement: Rr = !1
      } = rr;
      return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
    }
  },
  37595: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Lr,
      E: () => Sr,
      G: () => ar,
      e: () => Dr,
      h: () => zr,
      k: () => Nr,
      o: () => Ur,
      p: () => Rr,
      q: () => gr,
      r: () => Xr,
      u: () => nr,
      x: () => pr,
      z: () => Kr
    });
    var mr = or(68),
      xr = or(4571),
      Vr = or(4074),
      Zr = or(25),
      dr = or(5974);
    const Rr = 8,
      gr = "InGameHeaderContainer",
      Xr = "TopRightElements",
      nr = "TopRightAlerts";

    function Sr(rr) {
      const [Wr] = (0, xr.e)(), [or, Vr] = (0, mr.useState)(!1);
      return (0, mr.useLayoutEffect)((() => {
        if (!rr) return;
        const Wr = document.querySelector(`.${gr}`),
          or = document.querySelector(`.${Xr}`),
          mr = () => {
            const mr = rr.getBoundingClientRect(),
              xr = Wr ? Wr.getBoundingClientRect().right : 0,
              Zr = or ? or.getBoundingClientRect().left : window.innerWidth,
              dr = mr.left < xr + Rr,
              gr = mr.right > Zr - Rr;
            Vr(dr || gr)
          };
        mr();
        const xr = new ResizeObserver(mr);
        return xr.observe(rr), Wr && xr.observe(Wr), or && xr.observe(or), () => {
          xr.disconnect()
        }
      }), [rr, Wr]), or
    }
    const Er = `.InGameUi .${gr}`,
      Br = [Er, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Nr = `.InGameUi .${Xr}`,
      Ur = `${Nr} .${dr.c}`,
      zr = "cornerPushed",
      Dr = 1e3;

    function pr(rr, Wr, or) {
      for (const mr of or) Wr.includes(mr) || rr.observe(mr);
      for (const mr of Wr) or.includes(mr) || rr.unobserve(mr);
      return or
    }

    function Kr(rr, Wr) {
      return lr(rr).some((rr => Qr(rr, Wr)))
    }

    function Lr(rr, Wr) {
      return lr(rr).some((rr => {
        var or;
        return rr.getBoundingClientRect().bottom > Wr.top && 0 !== (null === (or = rr.closest(`.${dr.h}-exit`)) || void 0 === or ? void 0 : or.getBoundingClientRect().height) && Qr(rr, Wr)
      }))
    }

    function lr(rr) {
      return Array.from(rr.querySelectorAll(`:scope > .${dr.h} .NotificationToast`))
    }

    function Qr(rr, Wr) {
      const or = rr.getBoundingClientRect(),
        mr = new DOMMatrixReadOnly(getComputedStyle(rr).transform).m41;
      return or.width > 0 && Wr.left < or.right - mr + Rr && Wr.right > or.left - mr - Rr
    }
    const Fr = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function ar(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
        or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dr, gr] = (0, mr.useState)(Fr), Xr = (0, mr.useRef)(null);
      return (0, mr.useLayoutEffect)((() => {
        if (!rr) return;
        const mr = new ResizeObserver((() => {
          lr()
        }));
        mr.observe(rr), Wr && Wr !== rr && mr.observe(Wr);
        let dr = [],
          Sr = null;

        function zr(rr, Wr, or) {
          gr((mr => mr.top === rr && mr.bottom === Wr && mr.belowToasts === or ? mr : {
            top: rr,
            bottom: Wr,
            belowToasts: or
          }))
        }

        function Lr(rr) {
          var or, mr;
          const xr = null !== (or = null === Wr || void 0 === Wr || null === (mr = Wr.offsetParent) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : 0;
          return Math.ceil(rr + Rr / 2) - Math.round(xr)
        }

        function lr() {
          var Wr;
          const Vr = rr.getBoundingClientRect(),
            Zr = Math.ceil(Vr.bottom),
            gr = function() {
              var rr, Wr;
              const or = Br.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
              Sr = xr ? document.querySelector(Ur) : null;
              const Vr = null === (rr = Sr) || void 0 === rr ? void 0 : rr.closest(Nr),
                Zr = null === (Wr = Sr) || void 0 === Wr ? void 0 : Wr.closest(`.${nr}`);
              return dr = pr(mr, dr, Sr && Vr && Zr ? [...or, Sr, Vr, Zr] : or), or
            }(),
            Xr = function(rr) {
              if (!Sr) return null;
              const Wr = Sr.getBoundingClientRect();
              return Wr.height <= 0 ? null : Kr(Sr, rr) ? Lr(Wr.bottom) : null
            }(Vr),
            Dr = gr.filter((rr => {
              const Wr = rr.getBoundingClientRect();
              return Wr.width > 0 && Wr.height > 0 && Vr.left < Wr.right + Rr && Vr.right > Wr.left - Rr
            }));
          if (0 === Dr.length && !or) return void zr(null, Zr, Xr);
          const lr = gr.find((rr => rr.matches(Er)));
          zr(Lr(Math.max(null !== (Wr = null === lr || void 0 === lr ? void 0 : lr.getBoundingClientRect().bottom) && void 0 !== Wr ? Wr : 0, ...Dr.map((rr => rr.getBoundingClientRect().bottom)))), Zr, Xr)
        }
        Xr.current = lr;
        const Qr = setInterval(lr, Dr);
        lr(), window.addEventListener("resize", lr);
        const Fr = (0, Zr.m)(Vr.c, lr);
        return () => {
          Xr.current = null, mr.disconnect(), clearInterval(Qr), window.removeEventListener("resize", lr), Fr()
        }
      }), [rr, Wr, or, xr]), (0, mr.useLayoutEffect)((() => {
        var rr;
        null === (rr = Xr.current) || void 0 === rr || rr.call(Xr)
      }), [dr.top, dr.belowToasts]), dr
    }
  },
  64293: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr
    });
    var mr = or(68),
      xr = or(1425);
    const Vr = (0, mr.memo)((function(rr) {
      let {
        controller: Wr
      } = rr;
      return (0, xr.jsxs)("div", {
        className: "DamageFeedback",
        ref: Wr.bindElement,
        children: [(0, xr.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, xr.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, xr.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  64287: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr
    });
    var mr = or(3958),
      xr = or(25);
    const Vr = "DamageFeedbackArcsShown",
      Zr = .45,
      dr = .2;
    class Rr {
      constructor(rr, Wr) {
        let {
          arcs: or = !0,
          edgeGlow: mr = !0,
          lowHealthShade: Vr = !0,
          enabled: Zr = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = rr, this.localPlayerId = Wr, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.nx = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = rr => {
          var Wr, or;
          this.clearHits(), this.root = rr, this.lowLayer = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".DamageFeedbackLow")) && void 0 !== Wr ? Wr : null, this.arcLayer = null !== (or = null === rr || void 0 === rr ? void 0 : rr.querySelector(".DamageFeedbackArcs")) && void 0 !== or ? or : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: or,
          edgeGlow: mr,
          lowHealthShade: Vr
        }, this.enabled = Zr, this.token = xr.l.subscribe("damagedByOtherPlayer", (rr => {
          let {
            direction: Wr,
            gx: or
          } = rr;
          this.onHurt(Wr, or)
        })), this.syncHealth(), this.showCustomDamage()
      }
      YF(rr) {
        rr !== this.enabled && (this.enabled = rr, this.showCustomDamage(), rr || this.clearHits(), this.showRoot())
      }
      frame(rr) {
        this.syncHealth(), this.cameraHeading = rr;
        for (const Wr of this.arcs) this.drawArcAngle(Wr)
      }
      dispose() {
        xr.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Vr)
      }
      showCustomDamage() {
        document.body.classList.toggle(Vr, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var rr;
        const Wr = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          or = null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.watchingId) && void 0 !== rr ? rr : null;
        or !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = or);
        const xr = (0, mr.e)(Wr, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Vr = (0, mr.e)(Wr, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Zr = (0, mr.e)(Wr, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(xr, this.readHealth) && Object.is(Vr, this.readShield) && Object.is(Zr, this.readMaxHealth)) return;
        if (this.readHealth = xr, this.readShield = Vr, this.readMaxHealth = Zr, null === xr || void 0 === xr || !Zr) return this.lastHealthPool = null, this.maxHealth = null, this.nx = 1, this.dead = !1, void this.drawLow();
        const dr = xr + (null !== Vr && void 0 !== Vr ? Vr : 0);
        if (null !== this.lastHealthPool && dr < this.lastHealthPool) {
          const rr = performance.now(),
            Wr = (this.lastHealthPool - dr) / Zr;
          this.lastDrop = rr - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Wr,
            at: this.lastDrop.at
          } : {
            frac: Wr,
            at: rr
          }
        }
        this.dead = xr <= 0, this.dead && this.clearHits(), this.lastHealthPool = dr, this.maxHealth = Zr, this.nx = xr > 0 ? xr / Zr : 1, this.drawLow()
      }
      onHurt(rr, Wr) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const or = Math.min(1, this.takeDamageFrac(Wr) / .3);
        null !== rr && this.parts.arcs && this.showArc(rr, or), this.parts.edgeGlow && this.flashEdge(null === rr ? null : rr - this.cameraHeading, .4 + .6 * or)
      }
      takeDamageFrac(rr) {
        if (void 0 !== rr && this.maxHealth) return rr / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Wr
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Wr
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const rr = Xr((Zr - this.nx) / .25),
          Wr = Xr((dr - this.nx) / .15000000000000002),
          or = this.nx < Zr;
        this.lowLayer.classList.toggle("Active", or), this.lowLayer.classList.toggle("Critical", this.nx < dr), this.lowLayer.style.opacity = String(or ? .55 + .3 * rr + .15 * Wr : 0)
      }
      showArc(rr, Wr) {
        var or, mr;
        if (!this.arcLayer) return;
        let xr = this.arcs.find((Wr => gr(Wr.direction, rr) < .6));
        if (!xr) {
          const Wr = document.createElement("div");
          Wr.className = "DamageFeedbackArc", Wr.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Wr), xr = {
            element: Wr,
            direction: rr,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(xr)
        }
        xr.direction = rr, this.drawArcAngle(xr);
        const Vr = xr.fade ? Number(getComputedStyle(xr.element).opacity) : 0;
        null === (or = xr.fade) || void 0 === or || or.cancel(), null === (mr = xr.pop) || void 0 === mr || mr.cancel(), xr.element.style.opacity = "1";
        const Zr = xr.element.animate([{
          opacity: Vr
        }, {
          opacity: 1
        }], 144);
        xr.fade = Zr, xr.pop = xr.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Wr
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const dr = xr;
        Zr.onfinish = () => {
          if (dr.fade !== Zr) return;
          const rr = dr.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          rr.startTime = Zr.startTime, dr.fade = rr, rr.onfinish = () => {
            dr.fade === rr && (dr.element.remove(), nr(this.arcs, dr))
          }
        }
      }
      drawArcAngle(rr) {
        const Wr = rr.direction - this.cameraHeading;
        (null === rr.drawnAngle || Math.abs(Wr - rr.drawnAngle) > .005) && (rr.drawnAngle = Wr, rr.element.style.rotate = `${Wr}rad`)
      }
      flashEdge(rr, Wr) {
        var or, mr, xr;
        if (!this.root) return;
        let Vr = this.flashes.find((Wr => null === Wr.angle || null === rr ? Wr.angle === rr : gr(Wr.angle, rr) < .5));
        if (!Vr) {
          const Wr = document.createElement("div");
          Wr.className = "DamageFeedbackFlash";
          const or = Wr.appendChild(document.createElement("div"));
          or.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Wr, this.arcLayer), Vr = {
            element: Wr,
            glow: or,
            angle: rr,
            level: 0,
            animation: null
          }, this.flashes.push(Vr)
        }
        const Zr = null === (or = Vr.animation) || void 0 === or || null === (mr = or.effect) || void 0 === mr ? void 0 : mr.getComputedTiming().progress,
          dr = null === Zr || void 0 === Zr ? 0 : Vr.level * (1 - Zr);
        Vr.level = Math.min(1, Math.max(Wr, dr + .6 * Wr)), Vr.angle = rr;
        const {
          x: Rr,
          y: Xr,
          rx: Sr,
          ry: Er
        } = function(rr, Wr) {
          const or = window.innerWidth,
            mr = window.innerHeight;
          if (null === rr) return {
            x: or / 2,
            y: mr / 2,
            rx: 0,
            ry: 0
          };
          const xr = Math.sin(rr),
            Vr = -Math.cos(rr),
            Zr = or / 2 / Math.max(1e-6, Math.abs(xr)),
            dr = mr / 2 / Math.max(1e-6, Math.abs(Vr)),
            Rr = Math.min(Zr, dr),
            gr = Math.round(or / 2 + xr * Rr),
            Xr = Math.round(mr / 2 + Vr * Rr),
            nr = mr / 100 * (.85 + .25 * Wr),
            Sr = Zr <= dr,
            Er = Math.round((Sr ? 30 : 74) * nr),
            Br = Math.round((Sr ? 58 : 26) * nr);
          return {
            x: gr,
            y: Xr,
            rx: Er,
            ry: Br
          }
        }(rr, Vr.level), {
          style: Br
        } = Vr.glow;
        Vr.glow.classList.toggle("Everywhere", null === rr), Br.setProperty("--glowX", `${Rr}px`), Br.setProperty("--glowY", `${Xr}px`), Br.setProperty("--glowRx", `${Sr}px`), Br.setProperty("--glowRy", `${Er}px`), Vr.element.style.transformOrigin = `${Rr}px ${Xr}px`, null === (xr = Vr.animation) || void 0 === xr || xr.cancel();
        const Nr = Vr.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Vr.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Vr.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Vr.level
        });
        Vr.animation = Nr;
        const Ur = Vr;
        Nr.onfinish = () => {
          Ur.animation === Nr && (Ur.element.remove(), nr(this.flashes, Ur))
        }
      }
      clearHits() {
        for (const mr of this.arcs) {
          var rr, Wr;
          null === (rr = mr.fade) || void 0 === rr || rr.cancel(), mr.fade = null, null === (Wr = mr.pop) || void 0 === Wr || Wr.cancel(), mr.element.remove()
        }
        this.arcs.length = 0;
        for (const mr of this.flashes) {
          var or;
          null === (or = mr.animation) || void 0 === or || or.cancel(), mr.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function gr(rr, Wr) {
      return Math.abs(Math.atan2(Math.sin(rr - Wr), Math.cos(rr - Wr)))
    }

    function Xr(rr) {
      return Math.max(0, Math.min(1, rr))
    }

    function nr(rr, Wr) {
      const or = rr.indexOf(Wr); - 1 !== or && rr.splice(or, 1)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);