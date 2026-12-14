export const id = 272;
export const ids = [272];
export const modules = {
  38201: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp
    });
    var Zp = gp(6657),
      Tp = gp(6651);

    function zp(pp) {
      let {
        children: op,
        showing: gp,
        globallyUniqueKey: zp,
        alwaysMountChildren: Op = !1,
        doGameplayStartStopOnShow: Dp = !0,
        keepsMovement: ap = !1
      } = pp;
      return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
    }
  },
  38592: (pp, op, gp) => {
    gp.d(op, {
      D: () => vp,
      G: () => bp,
      I: () => Ap,
      d: () => rp,
      e: () => Up,
      i: () => Cp,
      j: () => ip,
      n: () => ap,
      o: () => Bp,
      q: () => Ip,
      u: () => lp,
      y: () => dp,
      z: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(4870),
      zp = gp(4344),
      Op = gp(20),
      Dp = gp(6386);
    const ap = 8,
      Bp = "InGameHeaderContainer",
      Ip = "TopRightElements",
      lp = "TopRightAlerts";

    function bp(pp) {
      const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
      return (0, Zp.useLayoutEffect)((() => {
        if (!pp) return;
        const op = document.querySelector(`.${Bp}`),
          gp = document.querySelector(`.${Ip}`),
          Zp = () => {
            const Zp = pp.getBoundingClientRect(),
              Tp = op ? op.getBoundingClientRect().right : 0,
              Op = gp ? gp.getBoundingClientRect().left : window.innerWidth,
              Dp = Zp.left < Tp + ap,
              Bp = Zp.right > Op - ap;
            zp(Dp || Bp)
          };
        Zp();
        const Tp = new ResizeObserver(Zp);
        return Tp.observe(pp), op && Tp.observe(op), gp && Tp.observe(gp), () => {
          Tp.disconnect()
        }
      }), [pp, op]), gp
    }
    const jp = `.InGameUi .${Bp}`,
      qp = [jp, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Cp = `.InGameUi .${Ip}`,
      ip = `${Cp} .${Dp.b}`,
      Up = "cornerPushed",
      rp = 1e3;

    function dp(pp, op, gp) {
      for (const Zp of gp) op.includes(Zp) || pp.observe(Zp);
      for (const Zp of op) gp.includes(Zp) || pp.unobserve(Zp);
      return gp
    }

    function Vp(pp, op) {
      return Sp(pp).some((pp => Rp(pp, op)))
    }

    function vp(pp, op) {
      return Sp(pp).some((pp => {
        var gp;
        return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
      }))
    }

    function Sp(pp) {
      return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
    }

    function Rp(pp, op) {
      const gp = pp.getBoundingClientRect(),
        Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
      return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
    }
    const Fp = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
        gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Dp, Bp] = (0, Zp.useState)(Fp), Ip = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => {
        if (!pp) return;
        const Zp = new ResizeObserver((() => {
          Sp()
        }));
        Zp.observe(pp), op && op !== pp && Zp.observe(op);
        let Dp = [],
          bp = null;

        function Up(pp, op, gp) {
          Bp((Zp => Zp.top === pp && Zp.bottom === op && Zp.belowToasts === gp ? Zp : {
            top: pp,
            bottom: op,
            belowToasts: gp
          }))
        }

        function vp(pp) {
          var gp, Zp;
          const Tp = null !== (gp = null === op || void 0 === op || null === (Zp = op.offsetParent) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect().top) && void 0 !== gp ? gp : 0;
          return Math.ceil(pp + ap / 2) - Math.round(Tp)
        }

        function Sp() {
          var op;
          const zp = pp.getBoundingClientRect(),
            Op = Math.ceil(zp.bottom),
            Bp = function() {
              var pp, op;
              const gp = qp.map((pp => document.querySelector(pp))).filter((pp => null !== pp));
              bp = Tp ? document.querySelector(ip) : null;
              const zp = null === (pp = bp) || void 0 === pp ? void 0 : pp.closest(Cp),
                Op = null === (op = bp) || void 0 === op ? void 0 : op.closest(`.${lp}`);
              return Dp = dp(Zp, Dp, bp && zp && Op ? [...gp, bp, zp, Op] : gp), gp
            }(),
            Ip = function(pp) {
              if (!bp) return null;
              const op = bp.getBoundingClientRect();
              return op.height <= 0 ? null : Vp(bp, pp) ? vp(op.bottom) : null
            }(zp),
            rp = Bp.filter((pp => {
              const op = pp.getBoundingClientRect();
              return op.width > 0 && op.height > 0 && zp.left < op.right + ap && zp.right > op.left - ap
            }));
          if (0 === rp.length && !gp) return void Up(null, Op, Ip);
          const Sp = Bp.find((pp => pp.matches(jp)));
          Up(vp(Math.max(null !== (op = null === Sp || void 0 === Sp ? void 0 : Sp.getBoundingClientRect().bottom) && void 0 !== op ? op : 0, ...rp.map((pp => pp.getBoundingClientRect().bottom)))), Op, Ip)
        }
        Ip.current = Sp;
        const Rp = setInterval(Sp, rp);
        Sp(), window.addEventListener("resize", Sp);
        const Fp = (0, Op.f)(zp.f, Sp);
        return () => {
          Ip.current = null, Zp.disconnect(), clearInterval(Rp), window.removeEventListener("resize", Sp), Fp()
        }
      }), [pp, op, gp, Tp]), (0, Zp.useLayoutEffect)((() => {
        var pp;
        null === (pp = Ip.current) || void 0 === pp || pp.call(Ip)
      }), [Dp.top, Dp.belowToasts]), Dp
    }
  },
  65661: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(64),
      Tp = gp(1620);
    const zp = (0, Zp.memo)((function(pp) {
      let {
        controller: op
      } = pp;
      return (0, Tp.jsxs)("div", {
        className: "DamageFeedback",
        ref: op.bindElement,
        children: [(0, Tp.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Tp.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Tp.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65659: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    var Zp = gp(4250),
      Tp = gp(20);
    const zp = "DamageFeedbackArcsShown",
      Op = .45,
      Dp = .2;
    class ap {
      constructor(pp, op) {
        let {
          arcs: gp = !0,
          edgeGlow: Zp = !0,
          lowHealthShade: zp = !0,
          enabled: Op = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = pp, this.localPlayerId = op, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Po = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = pp => {
          var op, gp;
          this.clearHits(), this.root = pp, this.lowLayer = null !== (op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".DamageFeedbackLow")) && void 0 !== op ? op : null, this.arcLayer = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.querySelector(".DamageFeedbackArcs")) && void 0 !== gp ? gp : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: gp,
          edgeGlow: Zp,
          lowHealthShade: zp
        }, this.enabled = Op, this.token = Tp.e.subscribe("damagedByOtherPlayer", (pp => {
          let {
            direction: op,
            Go: gp
          } = pp;
          this.onHurt(op, gp)
        })), this.syncHealth(), this.showCustomDamage()
      }
      dF(pp) {
        pp !== this.enabled && (this.enabled = pp, this.showCustomDamage(), pp || this.clearHits(), this.showRoot())
      }
      frame(pp) {
        this.syncHealth(), this.cameraHeading = pp;
        for (const op of this.arcs) this.drawArcAngle(op)
      }
      dispose() {
        Tp.e.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(zp)
      }
      showCustomDamage() {
        document.body.classList.toggle(zp, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var pp;
        const op = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          gp = null !== (pp = null === op || void 0 === op ? void 0 : op.watchingId) && void 0 !== pp ? pp : null;
        gp !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = gp);
        const Tp = (0, Zp.h)(op, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          zp = (0, Zp.h)(op, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Op = (0, Zp.h)(op, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Tp, this.readHealth) && Object.is(zp, this.readShield) && Object.is(Op, this.readMaxHealth)) return;
        if (this.readHealth = Tp, this.readShield = zp, this.readMaxHealth = Op, null === Tp || void 0 === Tp || !Op) return this.lastHealthPool = null, this.maxHealth = null, this.Po = 1, this.dead = !1, void this.drawLow();
        const Dp = Tp + (null !== zp && void 0 !== zp ? zp : 0);
        if (null !== this.lastHealthPool && Dp < this.lastHealthPool) {
          const pp = performance.now(),
            op = (this.lastHealthPool - Dp) / Op;
          this.lastDrop = pp - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + op,
            at: this.lastDrop.at
          } : {
            frac: op,
            at: pp
          }
        }
        this.dead = Tp <= 0, this.dead && this.clearHits(), this.lastHealthPool = Dp, this.maxHealth = Op, this.Po = Tp > 0 ? Tp / Op : 1, this.drawLow()
      }
      onHurt(pp, op) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const gp = Math.min(1, this.takeDamageFrac(op) / .3);
        null !== pp && this.parts.arcs && this.showArc(pp, gp), this.parts.edgeGlow && this.flashEdge(null === pp ? null : pp - this.cameraHeading, .4 + .6 * gp)
      }
      takeDamageFrac(pp) {
        if (void 0 !== pp && this.maxHealth) return pp / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: op
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, op
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const pp = Ip((Op - this.Po) / .25),
          op = Ip((Dp - this.Po) / .15000000000000002),
          gp = this.Po < Op;
        this.lowLayer.classList.toggle("Active", gp), this.lowLayer.classList.toggle("Critical", this.Po < Dp), this.lowLayer.style.opacity = String(gp ? .55 + .3 * pp + .15 * op : 0)
      }
      showArc(pp, op) {
        var gp, Zp;
        if (!this.arcLayer) return;
        let Tp = this.arcs.find((op => Bp(op.direction, pp) < .6));
        if (!Tp) {
          const op = document.createElement("div");
          op.className = "DamageFeedbackArc", op.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(op), Tp = {
            element: op,
            direction: pp,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Tp)
        }
        Tp.direction = pp, this.drawArcAngle(Tp);
        const zp = Tp.fade ? Number(getComputedStyle(Tp.element).opacity) : 0;
        null === (gp = Tp.fade) || void 0 === gp || gp.cancel(), null === (Zp = Tp.pop) || void 0 === Zp || Zp.cancel(), Tp.element.style.opacity = "1";
        const Op = Tp.element.animate([{
          opacity: zp
        }, {
          opacity: 1
        }], 144);
        Tp.fade = Op, Tp.pop = Tp.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * op
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Dp = Tp;
        Op.onfinish = () => {
          if (Dp.fade !== Op) return;
          const pp = Dp.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          pp.startTime = Op.startTime, Dp.fade = pp, pp.onfinish = () => {
            Dp.fade === pp && (Dp.element.remove(), lp(this.arcs, Dp))
          }
        }
      }
      drawArcAngle(pp) {
        const op = pp.direction - this.cameraHeading;
        (null === pp.drawnAngle || Math.abs(op - pp.drawnAngle) > .005) && (pp.drawnAngle = op, pp.element.style.rotate = `${op}rad`)
      }
      flashEdge(pp, op) {
        var gp, Zp, Tp;
        if (!this.root) return;
        let zp = this.flashes.find((op => null === op.angle || null === pp ? op.angle === pp : Bp(op.angle, pp) < .5));
        if (!zp) {
          const op = document.createElement("div");
          op.className = "DamageFeedbackFlash";
          const gp = op.appendChild(document.createElement("div"));
          gp.className = "DamageFeedbackFlashGlow", this.root.insertBefore(op, this.arcLayer), zp = {
            element: op,
            glow: gp,
            angle: pp,
            level: 0,
            animation: null
          }, this.flashes.push(zp)
        }
        const Op = null === (gp = zp.animation) || void 0 === gp || null === (Zp = gp.effect) || void 0 === Zp ? void 0 : Zp.getComputedTiming().progress,
          Dp = null === Op || void 0 === Op ? 0 : zp.level * (1 - Op);
        zp.level = Math.min(1, Math.max(op, Dp + .6 * op)), zp.angle = pp;
        const {
          x: ap,
          y: Ip,
          rx: bp,
          ry: jp
        } = function(pp, op) {
          const gp = window.innerWidth,
            Zp = window.innerHeight;
          if (null === pp) return {
            x: gp / 2,
            y: Zp / 2,
            rx: 0,
            ry: 0
          };
          const Tp = Math.sin(pp),
            zp = -Math.cos(pp),
            Op = gp / 2 / Math.max(1e-6, Math.abs(Tp)),
            Dp = Zp / 2 / Math.max(1e-6, Math.abs(zp)),
            ap = Math.min(Op, Dp),
            Bp = Math.round(gp / 2 + Tp * ap),
            Ip = Math.round(Zp / 2 + zp * ap),
            lp = Zp / 100 * (.85 + .25 * op),
            bp = Op <= Dp,
            jp = Math.round((bp ? 30 : 74) * lp),
            qp = Math.round((bp ? 58 : 26) * lp);
          return {
            x: Bp,
            y: Ip,
            rx: jp,
            ry: qp
          }
        }(pp, zp.level), {
          style: qp
        } = zp.glow;
        zp.glow.classList.toggle("Everywhere", null === pp), qp.setProperty("--glowX", `${ap}px`), qp.setProperty("--glowY", `${Ip}px`), qp.setProperty("--glowRx", `${bp}px`), qp.setProperty("--glowRy", `${jp}px`), zp.element.style.transformOrigin = `${ap}px ${Ip}px`, null === (Tp = zp.animation) || void 0 === Tp || Tp.cancel();
        const Cp = zp.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: zp.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * zp.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * zp.level
        });
        zp.animation = Cp;
        const ip = zp;
        Cp.onfinish = () => {
          ip.animation === Cp && (ip.element.remove(), lp(this.flashes, ip))
        }
      }
      clearHits() {
        for (const Zp of this.arcs) {
          var pp, op;
          null === (pp = Zp.fade) || void 0 === pp || pp.cancel(), Zp.fade = null, null === (op = Zp.pop) || void 0 === op || op.cancel(), Zp.element.remove()
        }
        this.arcs.length = 0;
        for (const Zp of this.flashes) {
          var gp;
          null === (gp = Zp.animation) || void 0 === gp || gp.cancel(), Zp.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Bp(pp, op) {
      return Math.abs(Math.atan2(Math.sin(pp - op), Math.cos(pp - op)))
    }

    function Ip(pp) {
      return Math.max(0, Math.min(1, pp))
    }

    function lp(pp, op) {
      const gp = pp.indexOf(op); - 1 !== gp && pp.splice(gp, 1)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);