export const id = 21;
export const ids = [21];
export const modules = {
  41491: (pp, op, gp) => {
    gp.d(op, {
      c: () => ip,
      f: () => rp,
      h: () => jp,
      k: () => Vp,
      m: () => bp,
      n: () => dp,
      q: () => Up
    });
    var Zp = gp(38201),
      Tp = gp(4273),
      zp = gp(4281),
      Op = gp(11654),
      Dp = gp(1946),
      ap = gp(41109),
      Bp = gp(64),
      Ip = gp(79),
      lp = gp(1620);

    function bp() {
      var pp;
      return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
        children: null === (pp = (0, Tp.C)()) || void 0 === pp ? void 0 : pp.content
      })
    }

    function jp(pp) {
      var op;
      let {
        show: gp
      } = pp;
      (0, Dp.h)(Tp.c, (0, Tp.C)());
      const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
      return (0, Bp.useEffect)((() => {
        var pp;
        gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
      }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
        showing: gp,
        globallyUniqueKey: "clientGameMenu",
        children: null === ap || void 0 === ap ? void 0 : ap.content
      })
    }
    const qp = new Map;

    function Cp(pp) {
      let op = qp.get(pp);
      return op || (op = new ap.d, qp.set(pp, op)), op
    }

    function ip(pp) {
      let {
        placement: op = "bottom"
      } = pp;
      const gp = (0, Bp.useRef)(null);
      return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
        ref: gp,
        id: `clientGameHud-${op}`,
        style: {
          display: "contents"
        }
      })
    }

    function Up(pp) {
      return (0, ap.e)(Cp(pp))
    }

    function rp(pp) {
      let {
        children: op,
        placement: gp = "bottom"
      } = pp;
      const Zp = Up(gp);
      return Zp ? (0, Ip.createPortal)(op, Zp) : null
    }
    const dp = new ap.d;

    function Vp() {
      const pp = (0, ap.e)(dp);
      return (0, lp.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === pp ? void 0 : {
          "--top-hud-floor": `${pp}px`
        },
        children: (0, lp.jsx)(ip, {
          placement: "topCentre"
        })
      })
    }
  },
  41516: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      e: () => Tp,
      i: () => zp
    });
    var Zp = gp(64);

    function Tp(pp) {
      return Dp(pp, ap)
    }

    function zp(pp) {
      return Dp(pp, Bp)
    }

    function Op(pp) {
      return `${Math.floor(pp/60)}:${String(pp%60).padStart(2,"0")}`
    }

    function Dp(pp, op) {
      const [, gp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        if (0 === pp) return;
        const Zp = window.setInterval((() => {
          const Zp = op(pp);
          gp((op => (null === op || void 0 === op ? void 0 : op.endsAt) === pp && op.value === Zp ? op : {
            endsAt: pp,
            value: Zp
          }))
        }), 250);
        return () => {
          window.clearInterval(Zp)
        }
      }), [pp, op]), op(pp)
    }

    function ap(pp) {
      return (pp - performance.now()) / 1e3
    }

    function Bp(pp) {
      return Math.max(0, Math.ceil(ap(pp)))
    }
  },
  41550: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    const Zp = [{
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

    function Tp(pp, op, gp) {
      const Tp = Math.abs(pp - op),
        zp = Date.now() - gp;
      for (const Op of Zp)
        if (pp < Op.maxDist) return Tp >= Op.hardUpdateDist || zp > Op.timeBetweenSoftChecks && Tp >= Op.softUpdateDist;
      return !1
    }
  },
  11654: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      d: () => Tp
    });
    let Zp = null;
    const Tp = function(pp) {
        const op = {
          cycle: pp,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zp = op, () => {
          Zp === op && (Zp = null)
        }
      },
      zp = () => {
        var pp;
        return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
      }
  },
  65671: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      var Zp;
      const {
        width: Tp,
        height: zp
      } = gp, Op = null !== (Zp = pp.text) && void 0 !== Zp ? Zp : pp, Dp = (Op.x / 100 - .5) * Tp, ap = (Op.y / 100 - .5) * zp, Bp = Tp / 2 - op.x;
      if (null !== pp.text && Math.abs(Dp) <= Bp && ap >= op.top - zp / 2 && ap <= zp / 2 - op.bottom) return {
        x: Op.x,
        y: Op.y
      };
      const Ip = Math.min(0 === Dp ? 1 / 0 : Bp / Math.abs(Dp), ap > 0 ? (zp / 2 - op.bottom) / ap : ap < 0 ? (op.top - zp / 2) / ap : 1 / 0);
      return !Number.isFinite(Ip) || Ip < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Dp * Ip / Tp * 100,
        y: 50 + ap * Ip / zp * 100
      }
    }
    gp.d(op, {
      b: () => Zp
    })
  },
  65367: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp
    });
    const Zp = 1e3;

    function Tp(pp, op) {
      const gp = performance.now() + pp;
      return 0 !== op && Math.abs(gp - op) < Zp ? op : gp
    }
  },
  65666: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap
    });
    var Zp = gp(41550),
      Tp = gp(1521),
      zp = gp(1574),
      Op = gp(65455),
      Dp = gp(65671);
    class ap {
      constructor(pp, op) {
        var gp;
        this.classes = pp, this.distanceKey = op, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Eb = !1, this.rV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.rV), null === (gp = window.visualViewport) || void 0 === gp || gp.addEventListener("resize", this.rV)
      }
      bindMarker(pp) {
        const op = this.refs.get(pp);
        if (op) return op;
        const gp = op => {
          var Zp;
          null === (Zp = this.markers.get(pp)) || void 0 === Zp || Zp.stopObserving(), this.markers.delete(pp), op && !this.Eb ? (this.markers.set(pp, this.mount(op)), this.refs.set(pp, gp)) : this.refs.delete(pp)
        };
        return this.refs.set(pp, gp), gp
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(pp) {
        this.render = pp
      }
      update(pp, op, gp, Zp, Tp) {
        const zp = this.markers.get(pp);
        zp && (zp.target ??= [0, 0, 0], zp.target[0] = op, zp.target[1] = gp, zp.target[2] = Zp, this.place(zp), this.qp(zp, Tp && Math.hypot(op - Tp[0], gp - Tp[1], Zp - Tp[2])))
      }
      toggleClass(pp, op, gp) {
        var Zp;
        null === (Zp = this.markers.get(pp)) || void 0 === Zp || Zp.root.classList.toggle(op, gp)
      }
      dispose() {
        var pp;
        this.Eb = !0, window.removeEventListener("resize", this.rV), null === (pp = window.visualViewport) || void 0 === pp || pp.removeEventListener("resize", this.rV);
        for (const op of this.markers.values()) op.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(pp) {
        const {
          render: op,
          viewport: gp
        } = this;
        if (!op || !pp.target) return;
        const Zp = (50 - op.screenBandPct.y) / 100 * gp.height,
          Tp = {
            x: pp.halfSize.width + 8,
            top: pp.halfSize.height + 8,
            bottom: pp.halfSize.height + pp.labelsBelow + Zp
          },
          zp = op.projectWorldPosToViewport(pp.target),
          ap = null !== zp && void 0 !== zp ? zp : op.projectWorldPosToScreenPos(pp.target),
          Bp = (0, Dp.b)({
            x: ap.x,
            y: ap.y,
            text: zp
          }, Tp, gp);
        (0, Op.c)(pp.root, Math.round(100 * Bp.x) / 100, Math.round(100 * Bp.y) / 100)
      }
      qp(pp, op) {
        if (null === op) return void(null !== pp.metres && (pp.metres = null, pp.distance.textContent = ""));
        const gp = Date.now();
        (null === pp.metres || (0, Zp.b)(op, pp.metres, pp.metresShownAt)) && (pp.metres = Math.round(op), pp.metresShownAt = gp, pp.distance.textContent = (0, Tp.y)(zp.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(pp.metres)
        }))
      }
      mount(pp) {
        const op = {
            root: pp,
            distance: pp.querySelector(`.${this.classes.distance}`),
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
          gp = pp.querySelector(`.${this.classes.labels}`),
          Zp = new ResizeObserver((() => {
            op.halfSize = {
              width: Math.max(pp.offsetWidth, gp.offsetWidth) / 2,
              height: pp.offsetHeight / 2
            }, op.labelsBelow = gp.offsetTop + gp.offsetHeight - pp.offsetHeight, this.place(op)
          }));
        return Zp.observe(pp, {
          box: "border-box"
        }), Zp.observe(gp, {
          box: "border-box"
        }), op.stopObserving = () => {
          Zp.disconnect()
        }, op
      }
    }
  },
  65651: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Io
    });
    const Zp = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Tp = gp(64),
      zp = gp(4273),
      Op = gp(65659),
      Dp = gp(42061),
      ap = gp(41531),
      Bp = gp(2348),
      Ip = gp(20);
    const lp = {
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
    const bp = 32;

    function jp(pp, op, gp, Zp) {
      return {
        tag: "line",
        attrs: {
          x1: pp,
          y1: op,
          x2: gp,
          y2: Zp,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function qp(pp) {
      return {
        tag: "circle",
        attrs: {
          cx: bp,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bp,
          r: pp,
          class: "Fill"
        }
      }
    }

    function Cp(pp, op) {
      return {
        tag: "path",
        attrs: {
          d: pp,
          "stroke-width": op
        }
      }
    }

    function ip(pp, op, gp) {
      return {
        tag: "circle",
        attrs: {
          cx: bp,
          cy: bp,
          r: pp,
          "stroke-width": op,
          class: gp
        }
      }
    }

    function Up(pp, op, gp) {
      return {
        tag: "text",
        attrs: {
          x: pp,
          y: op,
          class: "Fill Label"
        },
        text: gp
      }
    }
    const rp = {
      pistol: pp => [jp(bp, bp - pp - 5, bp, bp - pp), jp(bp - pp - 5, bp, bp - pp, bp), jp(bp + pp, bp, bp + pp + 5, bp), qp(1.4)],
      rifle: pp => [jp(bp, bp - pp - 8, bp, bp - pp), jp(bp, bp + pp, bp, bp + pp + 8), jp(bp - pp - 8, bp, bp - pp, bp), jp(bp + pp, bp, bp + pp + 8, bp), qp(1)],
      smg: pp => {
        const op = Math.PI / 2,
          gp = [];
        for (let Op = 0; Op < 4; Op++) gp.push((Tp = Op * op + .35, zp = (Op + 1) * op - .35, Cp(`M${bp+(Zp=6+pp)*Math.cos(Tp)} ${bp+Zp*Math.sin(Tp)} A${Zp} ${Zp} 0 0 1 ${bp+Zp*Math.cos(zp)} ${bp+Zp*Math.sin(zp)}`, 2)));
        var Zp, Tp, zp;
        return [...gp, qp(1.4)]
      },
      shotgun: pp => [ip(pp, 3, "Ring Outline"), ip(pp, 1.5, "Ring")],
      marksman: pp => [Cp(`M${26-pp/2} ${39+pp/2} L32 33 L${38+pp/2} ${39+pp/2}`, 2), jp(14 - pp, bp, 24 - pp, bp, 1.5), jp(40 + pp, bp, 50 + pp, bp, 1.5), jp(14 - pp, 30, 14 - pp, 34, 1.5), jp(50 + pp, 30, 50 + pp, 34, 1.5)],
      machineGun: pp => {
        const op = 10 + pp,
          gp = [];
        for (const [Zp, Tp] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) gp.push(Cp(`M${bp+Zp*op} ${bp+Tp*(op-5)} L${bp+Zp*op} ${bp+Tp*op} L${bp+Zp*(op-5)} ${bp+Tp*op}`, 2));
        return [...gp, jp(bp, 28, bp, 36, 1.5), jp(28, bp, 36, bp, 1.5)]
      },
      launcher: () => [jp(14, 30, 50, 30, 1.5), jp(bp, 24, bp, 52, 1.5), jp(28, 38, 36, 38, 1.5), jp(29, 44, 35, 44, 1.5), jp(30, 50, 34, 50, 1.5), Up(38, 40, "100"), Up(37, 46, "200"), qp(1.4, 30)],
      melee: () => [Cp("M32 26 L38 32 L32 38 L26 32 Z", 1.5), qp(1.2)],
      throwable: () => [qp(1.6)]
    };

    function dp(pp) {
      let {
        tag: op,
        attrs: gp,
        text: Zp
      } = pp, Tp = `<${op}`;
      for (const [zp, Op] of Object.entries(gp)) Tp += ` ${zp}="${Op}"`;
      return void 0 === Zp ? `${Tp}/>` : `${Tp}>${Zp}</${op}>`
    }
    class Vp {
      constructor(pp, op) {
        this.api = pp, this.localPlayerId = op, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = pp => {
          this.element = pp, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, pp && !this.enabled && (pp.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Bp.getRemInPx)()))
        }, this.tokens = [Ip.e.subscribe("aimingOverlay", (pp => {
          this.sniperOverlay = "sniper" === pp
        })), Ip.e.subscribe("mouseState", (pp => {
          let {
            isDown: op
          } = pp;
          this.mouseDown = op
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      dF(pp) {
        pp !== this.enabled && (this.enabled = pp, this.drawnVisible = null, pp || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(pp, op) {
        var gp, Zp;
        if (!this.enabled) return;
        const {
          api: Tp
        } = this, zp = Tp.isAlive(this.localPlayerId) && null !== (gp = null === (Zp = Tp.xG(this.localPlayerId)) || void 0 === Zp ? void 0 : Zp.name) && void 0 !== gp ? gp : null, Op = (Dp = zp) && lp[Dp] || null;
        var Dp;
        if (this.setOwnsCrosshair(null !== Op), !this.element) return;
        const ap = Tp.getHeldGunInaccuracy(),
          Bp = null !== ap,
          Ip = null !== Op && !this.sniperOverlay && Tp.isCrosshairShown();
        if (Ip !== this.drawnVisible && (this.drawnVisible = Ip, this.element.style.display = Ip ? "block" : "none"), !Ip) return;
        const bp = Bp ? function(pp) {
            return "launcher" === pp || "melee" === pp || "throwable" === pp ? "none" : "shotgun" === pp ? "cone" : "offset"
          }(Op) : "none",
          jp = null !== ap && void 0 !== ap ? ap : 0;
        "cone" === bp ? this.drawCone(Op, this.coneRadiusVh(jp, op) * this.gapPerVh, pp) : (this.coneDrawn = !1, this.draw(Op, "none" === bp ? 2 : this.offsetGap(jp)));
        const qp = !Bp && this.mouseDown;
        qp !== this.drawnPressed && (this.drawnPressed = qp, this.element.classList.toggle("Pressed", qp))
      }
      dispose() {
        for (const pp of this.tokens) Ip.e.unsubscribe(pp);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(pp, op) {
        var gp, Zp;
        pp !== this.drawnFamily ? (this.drawnFamily = pp, this.drawnGap = op, this.element.innerHTML = function(pp, op) {
          return `<svg viewBox="0 0 64 64">${rp[pp](op).map(dp).join("")}</svg>`
        }(pp, op), this.shapes = Array.from(null !== (gp = null === (Zp = this.element.firstElementChild) || void 0 === Zp ? void 0 : Zp.children) && void 0 !== gp ? gp : [])) : op !== this.drawnGap && (this.drawnGap = op, function(pp, op, gp) {
          const Zp = rp[op](gp);
          for (let Tp = 0; Tp < Zp.length; Tp++)
            for (const [op, gp] of Object.entries(Zp[Tp].attrs)) {
              const Zp = String(gp);
              pp[Tp].getAttribute(op) !== Zp && pp[Tp].setAttribute(op, Zp)
            }
        }(this.shapes, pp, op))
      }
      drawCone(pp, op, gp) {
        pp === this.drawnFamily && this.coneDrawn ? this.shownRadius += (op - this.shownRadius) * (1 - Math.exp(-gp / 80)) : this.shownRadius = op, this.coneDrawn = !0, this.draw(pp, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(pp, op) {
        if (!(op > 0)) return 1;
        const gp = pp * Dp.e / 2;
        return Math.max(50 * Math.tan(gp) / op, 1)
      }
      offsetGap(pp) {
        const op = 2 + ((0, ap.h)(pp) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * op) / 2)
      }
      setOwnsCrosshair(pp) {
        pp !== this.ownsCrosshair && (this.ownsCrosshair = pp, document.body.classList.toggle("FrontlineCustomCrosshair", pp))
      }
    }
    var vp = gp(1396),
      Sp = gp.n(vp),
      Rp = gp(41491),
      Fp = gp(38592),
      Ap = gp(1521),
      yp = gp(1946),
      sp = gp(41516),
      Jp = gp(65661),
      Lp = gp(65367);
    const kp = "frontlineHudChanged",
      Mp = "frontlineScoreboardChanged";
    class np {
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
      yl(pp) {
        this.wire = pp, Ip.e.Zl(kp, pp, !0)
      }
      receiveScoreboard(pp) {
        const op = "scoreboard" === pp[0] ? (0, Lp.c)(pp[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: pp,
          endsAt: op
        }, Ip.e.Zl(Mp, this.scoreboard, !0)
      }
    }
    var Xp = gp(1620);
    const mp = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Wp(pp) {
      let {
        className: op,
        point: gp
      } = pp;
      const [Zp, Tp, zp, Op, Dp, ap] = gp;
      return (0, Xp.jsxs)("div", {
        className: Sp()(op, `Owner-${Tp||"None"}`, `Leader-${Op||"None"}`, {
          Contested: Dp,
          Here: ap
        }),
        children: [(0, Xp.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Zp
        }), (0, Xp.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${zp}%`
          }
        })]
      })
    }
    const cp = (0, Tp.memo)((function(pp) {
        let {
          points: op,
          markers: gp
        } = pp;
        const {
          t: Zp
        } = (0, Ap.D)();
        return op ? (0, Xp.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: op.map((pp => {
            const [op, , , , , , , Tp] = pp;
            return (0, Xp.jsxs)("div", {
              ref: gp.points.bindMarker(op),
              className: "FrontlinePointMarker",
              children: [(0, Xp.jsx)(Wp, {
                className: "FrontlinePointMarkerTile",
                point: pp
              }), (0, Xp.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Tp && (0, Xp.jsx)("span", {
                  className: Sp()("FrontlinePointMarkerHomeTurf", `Team-${Tp}`),
                  children: Zp("frontlineHud:homeTurf", {
                    team: Zp(mp[Tp])
                  })
                }), (0, Xp.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, op)
          }))
        }) : null
      })),
      Gp = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      wp = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Pp(pp) {
      let {
        hud: op,
        crosshair: gp,
        damage: Zp,
        markers: Tp
      } = pp;
      const zp = (0, yp.h)(kp, op.getWire()),
        Op = (0, yp.h)(Mp, op.getScoreboard());
      return (0, Xp.jsxs)(Xp.Fragment, {
        children: [(0, Xp.jsx)(Jp.c, {
          controller: Zp
        }), (0, Xp.jsx)(cp, {
          points: "scoreboard" === Op.wire[0] ? Op.wire[6] : null,
          markers: Tp
        }), (0, Xp.jsx)(Yp, {
          view: Op
        }), (0, Xp.jsx)("div", {
          className: "FrontlineReticle",
          ref: gp.bindElement
        }), (0, Xp.jsx)(Rp.f, {
          children: (0, Xp.jsx)(Hp, {
            wire: zp
          })
        })]
      })
    }
    const Hp = (0, Tp.memo)((function(pp) {
        let {
          wire: op
        } = pp;
        const {
          t: gp
        } = (0, Ap.D)();
        if ("capture" === op[0]) {
          const [, pp, Zp, Tp, zp, Op, Dp] = op, ap = Math.round(Tp / 100 * 24);
          return (0, Xp.jsxs)("div", {
            className: Sp()("FrontlinePlate", `Status-${Zp}`, `Leader-${zp||"None"}`),
            children: [(0, Xp.jsx)(hp, {}), (0, Xp.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Xp.jsx)("span", {
                className: "FrontlineObjective",
                children: pp
              }), (0, Xp.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Xp.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: gp("frontlineHud:objective", {
                    point: pp,
                    friendly: Op,
                    enemy: Dp
                  })
                }), (0, Xp.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: gp(Gp[Zp])
                })]
              }), (0, Xp.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Tp).padStart(3, "0"), (0, Xp.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Xp.jsx)(Qp, {
              segments: 24,
              lit: ap
            })]
          })
        }
        if ("alert" === op[0]) {
          const [, pp, Zp, Tp] = op;
          return (0, Xp.jsxs)("div", {
            className: Sp()("FrontlinePlate", "FrontlineAlert", `Tone-${Tp}`),
            children: [(0, Xp.jsx)(hp, {}), (0, Xp.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: gp(wp[pp])
            }), (0, Xp.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Zp
            })]
          })
        }
        return null
      })),
      Yp = (0, Tp.memo)((function(pp) {
        let {
          view: op
        } = pp;
        const {
          t: gp
        } = (0, Ap.D)(), Zp = (0, Tp.useRef)(null), zp = function(pp, op) {
          const [gp, Zp] = (0, Tp.useState)(!1);
          return (0, Tp.useLayoutEffect)((() => {
            const op = pp.current;
            if (!op) return;
            const gp = document.querySelector(`.${Fp.o}`),
              Tp = document.querySelector(`.${Fp.q}`),
              zp = () => {
                var pp;
                const zp = op.querySelector(".FrontlineTeamTrack"),
                  Op = (0, Bp.getRemInPx)(),
                  Dp = op.getBoundingClientRect().width - 2 * (null !== (pp = null === zp || void 0 === zp ? void 0 : zp.getBoundingClientRect().width) && void 0 !== pp ? pp : 0),
                  ap = window.innerWidth / 2,
                  Ip = gp ? gp.getBoundingClientRect().right : 0,
                  lp = Tp ? Tp.getBoundingClientRect().left : window.innerWidth,
                  bp = Math.min(ap - Ip, lp - ap) - Fp.n - Dp / 2,
                  jp = bp < 6 * Op,
                  qp = jp ? (window.innerWidth - Dp) / 2 - Fp.n : bp;
                op.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(qp,14*Op)))}px`), Zp(jp)
              };
            zp();
            const Op = new ResizeObserver(zp);
            for (const pp of [op, gp, Tp]) pp && Op.observe(pp);
            return window.addEventListener("resize", zp), () => {
              Op.disconnect(), window.removeEventListener("resize", zp)
            }
          }), [pp, op]), gp
        }(Zp, "scoreboard" === op.wire[0]);
        if ("scoreboard" !== op.wire[0]) return null;
        const [, Op, Dp, ap, Ip, , lp] = op.wire, bp = "Red" === Op ? "Blue" : "Red";
        return (0, Xp.jsxs)("div", {
          className: Sp()("FrontlineScoreboardContainer", {
            Below: zp
          }),
          children: [(0, Xp.jsxs)("div", {
            ref: Zp,
            className: "FrontlineScoreboard",
            children: [(0, Xp.jsx)(hp, {}), (0, Xp.jsx)(xp, {
              team: Op,
              tickets: Dp,
              goal: Ip,
              side: "Friendly"
            }), (0, Xp.jsx)("div", {
              className: "FrontlinePoints",
              children: lp.map((pp => (0, Xp.jsx)(Wp, {
                className: "FrontlinePoint",
                point: pp
              }, pp[0])))
            }), (0, Xp.jsx)(xp, {
              team: bp,
              tickets: ap,
              goal: Ip,
              side: "Enemy"
            })]
          }), (0, Xp.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Xp.jsx)(Ep, {
              endsAt: op.endsAt
            }), (0, Xp.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: gp("frontlineHud:ticketGoal", {
                goal: Ip
              })
            })]
          })]
        })
      }));

    function xp(pp) {
      let {
        team: op,
        tickets: gp,
        goal: Zp,
        side: Tp
      } = pp;
      const {
        t: zp
      } = (0, Ap.D)(), Op = String(gp).padStart(3, "0"), Dp = Op.search(/[1-9]/), ap = -1 === Dp ? Op : Op.slice(0, Dp), Bp = Math.min(20, Math.floor(gp / Zp * 20));
      return (0, Xp.jsxs)("div", {
        className: Sp()("FrontlineTeamScore", Tp, `Team-${op}`),
        children: [(0, Xp.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Xp.jsx)("span", {
            className: "Lead",
            children: ap
          }), -1 !== Dp && Op.slice(Dp)]
        }), (0, Xp.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Xp.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: zp(mp[op])
          }), (0, Xp.jsx)(Qp, {
            segments: 20,
            lit: Bp
          })]
        })]
      })
    }

    function Qp(pp) {
      let {
        segments: op,
        lit: gp
      } = pp;
      return (0, Xp.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: op
        }, ((pp, op) => (0, Xp.jsx)("i", {
          className: Sp()({
            Lit: op < gp
          })
        }, op)))
      })
    }

    function Ep(pp) {
      let {
        endsAt: op
      } = pp;
      const gp = (0, sp.i)(op);
      return (0, Xp.jsx)("div", {
        className: Sp()("FrontlineClock", {
          Urgent: gp <= 60
        }),
        children: (0, sp.d)(gp)
      })
    }

    function hp() {
      return (0, Xp.jsxs)(Xp.Fragment, {
        children: [(0, Xp.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Xp.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var tp = gp(65666);
    class ep {
      constructor(pp) {
        this.hud = pp, this.points = new tp.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(pp, op) {
        this.points.setRender(pp);
        const gp = this.hud.getScoreboard().wire;
        if ("scoreboard" === gp[0] && this.points.hasMarkers())
          for (const [Zp, , , , , , Tp] of gp[6]) Tp && this.points.update(Zp, Tp[0], Tp[1] + 2.5, Tp[2], op)
      }
    }
    var fp = gp(9044),
      Kp = gp(4773);
    const Np = "frontlineRoundEndChanged";
    class po {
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
      yl(pp) {
        const op = "roundEnd" === pp[0] ? performance.now() + pp[5] : 0;
        this.view = {
          wire: pp,
          key: this.view.key + 1,
          endsAt: op
        }, Ip.e.Zl(Np, this.view, !0)
      }
    }
    var oo = gp(4015);
    const go = (0, Tp.lazy)((() => (0, Kp.d)(Promise.all([gp.e(308), gp.e(275)]).then((() => gp(67830))), (pp => pp.FrontlineMvpLineup)))),
      Zo = [4800, 4e3, 3200],
      To = [1, 0, 2],
      zo = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Oo = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Do(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, yp.h)(Np, op.getView()),
        Zp = (0, sp.e)(gp.endsAt);
      return "roundEnd" !== gp.wire[0] || 1e3 * Zp < -2e3 ? null : (0, Xp.jsx)(ao, {
        wire: gp.wire,
        secondsLeft: Math.max(0, Math.ceil(Zp))
      }, gp.key)
    }
    const ao = (0, Tp.memo)((function(pp) {
      let {
        wire: op,
        secondsLeft: gp
      } = pp;
      const {
        t: zp
      } = (0, Ap.D)();
      (0, Tp.useEffect)((() => (0, oo.f)()), []);
      const [, Op, Dp, ap, Bp, , Ip, lp] = op, bp = (0, Tp.useMemo)((() => To.filter((pp => pp < lp.length))), [lp]), jp = (0, Tp.useMemo)((() => bp.map((pp => {
        const [, , , , , op, gp] = lp[pp];
        return {
          cosmetics: Zp.map(((pp, gp) => [pp, op[gp]])),
          size: 0 === pp ? 1.15 : .85,
          heldGun: {
            name: gp,
            aimed: 0 === pp
          },
          showAfterMs: Zo[pp]
        }
      }))), [lp, bp]);
      return (0, Xp.jsxs)("div", {
        className: Sp()("FrontlineRoundEnd", `Result-${Op}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Xp.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Xp.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Xp.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Xp.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Xp.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (qp = zp(zo[Op]), /\p{Script=Arabic}/u.test(qp) ? [qp] : (0, fp.d)(qp)).map(((pp, op) => (0, Xp.jsx)("span", {
              style: {
                "--letter": op
              },
              children: pp
            }, op)))]
          }), (0, Xp.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Dp && "victory" === Op && (0, Xp.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: zp("frontlineRoundEnd:comeback")
            }), (0, Xp.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Xp.jsx)("b", {
                className: "Friendly",
                children: ap
              }), " \u2013 ", (0, Xp.jsx)("b", {
                className: "Enemy",
                children: Bp
              })]
            })]
          })]
        }), bp.length > 0 && (0, Xp.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": bp.length
          },
          children: [(0, Xp.jsx)(Tp.Suspense, {
            fallback: null,
            children: (0, Xp.jsx)(go, {
              className: "FrontlineRoundEndLineup",
              players: jp
            })
          }), bp.map((pp => (0, Xp.jsx)(Bo, {
            mvp: lp[pp],
            place: pp
          }, pp)))]
        }), (0, Xp.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: zp("frontlineRoundEnd:nextFront", {
            map: Ip,
            seconds: String(gp)
          })
        })]
      });
      var qp
    }));

    function Bo(pp) {
      let {
        mvp: op,
        place: gp
      } = pp;
      const {
        t: Zp
      } = (0, Ap.D)(), [Tp, zp, Op, Dp, ap] = op, [Bp, Ip] = Zp(function(pp, op) {
        return 1 === op && "damage" !== pp ? `frontlineRoundEnd:${pp}One` : `frontlineRoundEnd:${pp}`
      }(Op, Dp), {
        name: "\0",
        count: Dp.toLocaleString()
      }).split("\0");
      return (0, Xp.jsxs)("div", {
        className: Sp()("FrontlineMvpCard", `Place-${gp+1}`, `Team-${zp}`),
        style: {
          "--revealMs": `${Zo[gp]}ms`
        },
        children: [(0, Xp.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Xp.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Xp.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Zp(Oo[gp])
        }), (0, Xp.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Bp, (0, Xp.jsx)("span", {
            className: "FrontlineMvpName",
            children: Tp
          }), Ip]
        }), (0, Xp.jsx)("div", {
          className: "FrontlineMvpKit",
          children: ap
        })]
      })
    }
    const Io = function(pp, op, gp, Zp) {
      let {
        localPlayerId: Dp
      } = Zp;
      const ap = new np,
        Bp = new po;
      let Ip = null,
        lp = null,
        bp = null,
        jp = null,
        qp = null,
        Cp = [!1, !1];
      const ip = () => {
        var pp, op;
        const [gp, Zp] = Cp;
        null === (pp = lp) || void 0 === pp || pp.dF(!gp), null === (op = bp) || void 0 === op || op.dF(!Zp)
      };
      return {
        onCreate: pp => {
          Ip = pp, lp = new Vp(pp, Dp), bp = new Op.c(pp, Dp), jp = new ep(ap), ip(), qp = (0, zp.Q)((0, Tp.createElement)(Tp.Fragment, null, (0, Tp.createElement)(Pp, {
            hud: ap,
            crosshair: lp,
            damage: bp,
            markers: jp
          }), (0, Tp.createElement)(Do, {
            controller: Bp
          })))
        },
        onClose: () => {
          var pp, op, gp, Zp;
          null === (pp = qp) || void 0 === pp || pp(), null === (op = lp) || void 0 === op || op.dispose(), lp = null, null === (gp = bp) || void 0 === gp || gp.dispose(), bp = null, null === (Zp = jp) || void 0 === Zp || Zp.points.dispose(), jp = null, Ip = null
        },
        onAfterRender: (pp, op) => {
          var gp, Zp, Tp, zp, Op;
          null === (gp = lp) || void 0 === gp || gp.frame(pp, op.tanHalfFovY), null === (Zp = bp) || void 0 === Zp || Zp.frame(op.cameraHeading), null === (Tp = jp) || void 0 === Tp || Tp.frame(op, null !== (zp = null === (Op = Ip) || void 0 === Op ? void 0 : Op.getPositionView(Dp)) && void 0 !== zp ? zp : null)
        },
        onReceivedMessageFromServer: (pp, op) => {
          "frontlineHud" === pp ? ap.yl(op) : "frontlineScoreboard" === pp ? ap.receiveScoreboard(op) : "frontlineRoundEnd" === pp ? Bp.yl(op) : "frontlinePrefs" === pp && (Cp = op, ip())
        }
      }
    }
  },
  41109: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => zp
    });
    var Zp = gp(64);
    class Tp {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(pp) {
        if (pp !== this.value) {
          this.value = pp;
          for (const pp of this.listeners) pp()
        }
      }
      claim(pp) {
        return this.set(pp), () => {
          this.value === pp && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function zp(pp) {
      const [op, gp] = (0, Zp.useState)((() => pp.get()));
      return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
        gp(pp.get())
      })))), [pp]), op
    }
  },
  9044: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    const Zp = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Tp(pp) {
      return null === Zp ? Array.from(pp) : Array.from(Zp.segment(pp), (pp => {
        let {
          segment: op
        } = pp;
        return op
      }))
    }
  },
  65455: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => zp
    });
    const Zp = new WeakMap;

    function Tp(pp) {
      let op = Zp.get(pp);
      return op || (op = {
        hidden: pp.hidden,
        x: NaN,
        y: NaN
      }, Zp.set(pp, op)), op
    }

    function zp(pp, op) {
      const gp = Tp(pp);
      gp.hidden !== op && (gp.hidden = op, pp.hidden = op)
    }

    function Op(pp, op, gp) {
      const Zp = Tp(pp);
      Zp.x === op && Zp.y === gp || (Zp.x = op, Zp.y = gp, pp.style.translate = `${op}vw ${gp}vh`)
    }
  },
  42087: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    const Zp = {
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
for (const pp in modules) Object.freeze(modules[pp]);