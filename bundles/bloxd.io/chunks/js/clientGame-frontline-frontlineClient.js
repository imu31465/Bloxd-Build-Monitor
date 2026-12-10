export const id = 21;
export const ids = [21];
export const modules = {
  40486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      d: () => Dr,
      h: () => Er,
      j: () => Kr,
      k: () => Sr,
      n: () => pr,
      r: () => zr
    });
    var mr = or(37380),
      xr = or(3976),
      Vr = or(3978),
      Zr = or(11231),
      dr = or(1725),
      Rr = or(40055),
      gr = or(68),
      Xr = or(79),
      nr = or(1425);

    function Sr() {
      var rr;
      return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
        children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function Er(rr) {
      var Wr;
      let {
        show: or
      } = rr;
      (0, dr.i)(xr.h, (0, xr.y)());
      const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
      return (0, gr.useEffect)((() => {
        var rr;
        or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
      }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
        showing: or,
        globallyUniqueKey: "clientGameMenu",
        children: null === Rr || void 0 === Rr ? void 0 : Rr.content
      })
    }
    const Br = new Map;

    function Nr(rr) {
      let Wr = Br.get(rr);
      return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
    }

    function Ur(rr) {
      let {
        placement: Wr = "bottom"
      } = rr;
      const or = (0, gr.useRef)(null);
      return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
        ref: or,
        id: `clientGameHud-${Wr}`,
        style: {
          display: "contents"
        }
      })
    }

    function zr(rr) {
      return (0, Rr.h)(Nr(rr))
    }

    function Dr(rr) {
      let {
        children: Wr,
        placement: or = "bottom"
      } = rr;
      const mr = zr(or);
      return mr ? (0, Xr.createPortal)(Wr, mr) : null
    }
    const pr = new Rr.d;

    function Kr() {
      const rr = (0, Rr.h)(pr);
      return (0, nr.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === rr ? void 0 : {
          "--top-hud-floor": `${rr}px`
        },
        children: (0, nr.jsx)(Ur, {
          placement: "topCentre"
        })
      })
    }
  },
  40518: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      g: () => xr,
      i: () => Vr
    });
    var mr = or(68);

    function xr(rr) {
      return dr(rr, Rr)
    }

    function Vr(rr) {
      return dr(rr, gr)
    }

    function Zr(rr) {
      return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
    }

    function dr(rr, Wr) {
      const [, or] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        if (0 === rr) return;
        const mr = window.setInterval((() => {
          const mr = Wr(rr);
          or((Wr => (null === Wr || void 0 === Wr ? void 0 : Wr.endsAt) === rr && Wr.value === mr ? Wr : {
            endsAt: rr,
            value: mr
          }))
        }), 250);
        return () => {
          window.clearInterval(mr)
        }
      }), [rr, Wr]), Wr(rr)
    }

    function Rr(rr) {
      return (rr - performance.now()) / 1e3
    }

    function gr(rr) {
      return Math.max(0, Math.ceil(Rr(rr)))
    }
  },
  40535: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr
    });
    const mr = [{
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

    function xr(rr, Wr, or) {
      const xr = Math.abs(rr - Wr),
        Vr = Date.now() - or;
      for (const Zr of mr)
        if (rr < Zr.maxDist) return xr >= Zr.hardUpdateDist || Vr > Zr.timeBetweenSoftChecks && xr >= Zr.softUpdateDist;
      return !1
    }
  },
  11231: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      f: () => xr
    });
    let mr = null;
    const xr = function(rr) {
        const Wr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return mr = Wr, () => {
          mr === Wr && (mr = null)
        }
      },
      Vr = () => {
        var rr;
        return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
      }
  },
  64303: (rr, Wr, or) => {
    function mr(rr, Wr, or) {
      var mr;
      const {
        width: xr,
        height: Vr
      } = or, Zr = null !== (mr = rr.text) && void 0 !== mr ? mr : rr, dr = (Zr.x / 100 - .5) * xr, Rr = (Zr.y / 100 - .5) * Vr, gr = xr / 2 - Wr.x;
      if (null !== rr.text && Math.abs(dr) <= gr && Rr >= Wr.top - Vr / 2 && Rr <= Vr / 2 - Wr.bottom) return {
        x: Zr.x,
        y: Zr.y
      };
      const Xr = Math.min(0 === dr ? 1 / 0 : gr / Math.abs(dr), Rr > 0 ? (Vr / 2 - Wr.bottom) / Rr : Rr < 0 ? (Wr.top - Vr / 2) / Rr : 1 / 0);
      return !Number.isFinite(Xr) || Xr < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + dr * Xr / xr * 100,
        y: 50 + Rr * Xr / Vr * 100
      }
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  63976: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr
    });
    const mr = 1e3;

    function xr(rr, Wr) {
      const or = performance.now() + rr;
      return 0 !== Wr && Math.abs(or - Wr) < mr ? Wr : or
    }
  },
  64295: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr
    });
    var mr = or(40535),
      xr = or(1329),
      Vr = or(1383),
      Zr = or(64064),
      dr = or(64303);
    class Rr {
      constructor(rr, Wr) {
        var or;
        this.classes = rr, this.distanceKey = Wr, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.wE = !1, this.Dp = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Dp), null === (or = window.visualViewport) || void 0 === or || or.addEventListener("resize", this.Dp)
      }
      bindMarker(rr) {
        const Wr = this.refs.get(rr);
        if (Wr) return Wr;
        const or = Wr => {
          var mr;
          null === (mr = this.markers.get(rr)) || void 0 === mr || mr.stopObserving(), this.markers.delete(rr), Wr && !this.wE ? (this.markers.set(rr, this.mount(Wr)), this.refs.set(rr, or)) : this.refs.delete(rr)
        };
        return this.refs.set(rr, or), or
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(rr) {
        this.render = rr
      }
      update(rr, Wr, or, mr, xr) {
        const Vr = this.markers.get(rr);
        Vr && (Vr.target ??= [0, 0, 0], Vr.target[0] = Wr, Vr.target[1] = or, Vr.target[2] = mr, this.place(Vr), this.uo(Vr, xr && Math.hypot(Wr - xr[0], or - xr[1], mr - xr[2])))
      }
      toggleClass(rr, Wr, or) {
        var mr;
        null === (mr = this.markers.get(rr)) || void 0 === mr || mr.root.classList.toggle(Wr, or)
      }
      dispose() {
        var rr;
        this.wE = !0, window.removeEventListener("resize", this.Dp), null === (rr = window.visualViewport) || void 0 === rr || rr.removeEventListener("resize", this.Dp);
        for (const Wr of this.markers.values()) Wr.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(rr) {
        const {
          render: Wr,
          viewport: or
        } = this;
        if (!Wr || !rr.target) return;
        const mr = (50 - Wr.screenBandPct.y) / 100 * or.height,
          xr = {
            x: rr.halfSize.width + 8,
            top: rr.halfSize.height + 8,
            bottom: rr.halfSize.height + rr.labelsBelow + mr
          },
          Vr = Wr.projectWorldPosToViewport(rr.target),
          Rr = null !== Vr && void 0 !== Vr ? Vr : Wr.projectWorldPosToScreenPos(rr.target),
          gr = (0, dr.b)({
            x: Rr.x,
            y: Rr.y,
            text: Vr
          }, xr, or);
        (0, Zr.d)(rr.root, Math.round(100 * gr.x) / 100, Math.round(100 * gr.y) / 100)
      }
      uo(rr, Wr) {
        if (null === Wr) return void(null !== rr.metres && (rr.metres = null, rr.QS.textContent = ""));
        const or = Date.now();
        (null === rr.metres || (0, mr.d)(Wr, rr.metres, rr.metresShownAt)) && (rr.metres = Math.round(Wr), rr.metresShownAt = or, rr.QS.textContent = (0, xr.s)(Vr.h.get().getCurrentLanguageCode(), this.distanceKey, {
          QS: String(rr.metres)
        }))
      }
      mount(rr) {
        const Wr = {
            root: rr,
            QS: rr.querySelector(`.${this.classes.QS}`),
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
          or = rr.querySelector(`.${this.classes.labels}`),
          mr = new ResizeObserver((() => {
            Wr.halfSize = {
              width: Math.max(rr.offsetWidth, or.offsetWidth) / 2,
              height: rr.offsetHeight / 2
            }, Wr.labelsBelow = or.offsetTop + or.offsetHeight - rr.offsetHeight, this.place(Wr)
          }));
        return mr.observe(rr, {
          box: "border-box"
        }), mr.observe(or, {
          box: "border-box"
        }), Wr.stopObserving = () => {
          mr.disconnect()
        }, Wr
      }
    }
  },
  64283: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => gW
    });
    const mr = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var xr = or(68),
      Vr = or(3976),
      Zr = or(64287),
      dr = or(41100),
      Rr = or(40527),
      gr = or(2083),
      Xr = or(25);
    const nr = {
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
    const Sr = 32;

    function Er(rr, Wr, or, mr) {
      return {
        tag: "line",
        attrs: {
          x1: rr,
          y1: Wr,
          x2: or,
          y2: mr,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Br(rr) {
      return {
        tag: "circle",
        attrs: {
          cx: Sr,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sr,
          r: rr,
          class: "Fill"
        }
      }
    }

    function Nr(rr, Wr) {
      return {
        tag: "path",
        attrs: {
          d: rr,
          "stroke-width": Wr
        }
      }
    }

    function Ur(rr, Wr, or) {
      return {
        tag: "circle",
        attrs: {
          cx: Sr,
          cy: Sr,
          r: rr,
          "stroke-width": Wr,
          class: or
        }
      }
    }

    function zr(rr, Wr, or) {
      return {
        tag: "text",
        attrs: {
          x: rr,
          y: Wr,
          class: "Fill Label"
        },
        text: or
      }
    }
    const Dr = {
      pistol: rr => [Er(Sr, Sr - rr - 5, Sr, Sr - rr), Er(Sr - rr - 5, Sr, Sr - rr, Sr), Er(Sr + rr, Sr, Sr + rr + 5, Sr), Br(1.4)],
      rifle: rr => [Er(Sr, Sr - rr - 8, Sr, Sr - rr), Er(Sr, Sr + rr, Sr, Sr + rr + 8), Er(Sr - rr - 8, Sr, Sr - rr, Sr), Er(Sr + rr, Sr, Sr + rr + 8, Sr), Br(1)],
      smg: rr => {
        const Wr = Math.PI / 2,
          or = [];
        for (let Zr = 0; Zr < 4; Zr++) or.push((xr = Zr * Wr + .35, Vr = (Zr + 1) * Wr - .35, Nr(`M${Sr+(mr=6+rr)*Math.cos(xr)} ${Sr+mr*Math.sin(xr)} A${mr} ${mr} 0 0 1 ${Sr+mr*Math.cos(Vr)} ${Sr+mr*Math.sin(Vr)}`, 2)));
        var mr, xr, Vr;
        return [...or, Br(1.4)]
      },
      shotgun: rr => [Ur(rr, 3, "Ring Outline"), Ur(rr, 1.5, "Ring")],
      marksman: rr => [Nr(`M${26-rr/2} ${39+rr/2} L32 33 L${38+rr/2} ${39+rr/2}`, 2), Er(14 - rr, Sr, 24 - rr, Sr, 1.5), Er(40 + rr, Sr, 50 + rr, Sr, 1.5), Er(14 - rr, 30, 14 - rr, 34, 1.5), Er(50 + rr, 30, 50 + rr, 34, 1.5)],
      machineGun: rr => {
        const Wr = 10 + rr,
          or = [];
        for (const [mr, xr] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) or.push(Nr(`M${Sr+mr*Wr} ${Sr+xr*(Wr-5)} L${Sr+mr*Wr} ${Sr+xr*Wr} L${Sr+mr*(Wr-5)} ${Sr+xr*Wr}`, 2));
        return [...or, Er(Sr, 28, Sr, 36, 1.5), Er(28, Sr, 36, Sr, 1.5)]
      },
      launcher: () => [Er(14, 30, 50, 30, 1.5), Er(Sr, 24, Sr, 52, 1.5), Er(28, 38, 36, 38, 1.5), Er(29, 44, 35, 44, 1.5), Er(30, 50, 34, 50, 1.5), zr(38, 40, "100"), zr(37, 46, "200"), Br(1.4, 30)],
      melee: () => [Nr("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Br(1.2)],
      throwable: () => [Br(1.6)]
    };

    function pr(rr) {
      let {
        tag: Wr,
        attrs: or,
        text: mr
      } = rr, xr = `<${Wr}`;
      for (const [Vr, Zr] of Object.entries(or)) xr += ` ${Vr}="${Zr}"`;
      return void 0 === mr ? `${xr}/>` : `${xr}>${mr}</${Wr}>`
    }
    class Kr {
      constructor(rr, Wr) {
        this.api = rr, this.localPlayerId = Wr, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = rr => {
          this.element = rr, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, rr && !this.enabled && (rr.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, gr.getRemInPx)()))
        }, this.tokens = [Xr.l.subscribe("aimingOverlay", (rr => {
          this.sniperOverlay = "sniper" === rr
        })), Xr.l.subscribe("mouseState", (rr => {
          let {
            isDown: Wr
          } = rr;
          this.mouseDown = Wr
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      YF(rr) {
        rr !== this.enabled && (this.enabled = rr, this.drawnVisible = null, rr || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(rr, Wr) {
        var or, mr;
        if (!this.enabled) return;
        const {
          api: xr
        } = this, Vr = xr.isAlive(this.localPlayerId) && null !== (or = null === (mr = xr.iH(this.localPlayerId)) || void 0 === mr ? void 0 : mr.name) && void 0 !== or ? or : null, Zr = (dr = Vr) && nr[dr] || null;
        var dr;
        if (this.setOwnsCrosshair(null !== Zr), !this.element) return;
        const Rr = xr.getHeldGunInaccuracy(),
          gr = null !== Rr,
          Xr = null !== Zr && !this.sniperOverlay && xr.isCrosshairShown();
        if (Xr !== this.drawnVisible && (this.drawnVisible = Xr, this.element.style.display = Xr ? "block" : "none"), !Xr) return;
        const Sr = gr ? function(rr) {
            return "launcher" === rr || "melee" === rr || "throwable" === rr ? "none" : "shotgun" === rr ? "cone" : "offset"
          }(Zr) : "none",
          Er = null !== Rr && void 0 !== Rr ? Rr : 0;
        "cone" === Sr ? this.drawCone(Zr, this.coneRadiusVh(Er, Wr) * this.gapPerVh, rr) : (this.coneDrawn = !1, this.draw(Zr, "none" === Sr ? 2 : this.offsetGap(Er)));
        const Br = !gr && this.mouseDown;
        Br !== this.drawnPressed && (this.drawnPressed = Br, this.element.classList.toggle("Pressed", Br))
      }
      dispose() {
        for (const rr of this.tokens) Xr.l.unsubscribe(rr);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(rr, Wr) {
        var or, mr;
        rr !== this.drawnFamily ? (this.drawnFamily = rr, this.drawnGap = Wr, this.element.innerHTML = function(rr, Wr) {
          return `<svg viewBox="0 0 64 64">${Dr[rr](Wr).map(pr).join("")}</svg>`
        }(rr, Wr), this.shapes = Array.from(null !== (or = null === (mr = this.element.firstElementChild) || void 0 === mr ? void 0 : mr.children) && void 0 !== or ? or : [])) : Wr !== this.drawnGap && (this.drawnGap = Wr, function(rr, Wr, or) {
          const mr = Dr[Wr](or);
          for (let xr = 0; xr < mr.length; xr++)
            for (const [Wr, or] of Object.entries(mr[xr].attrs)) {
              const mr = String(or);
              rr[xr].getAttribute(Wr) !== mr && rr[xr].setAttribute(Wr, mr)
            }
        }(this.shapes, rr, Wr))
      }
      drawCone(rr, Wr, or) {
        rr === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Wr - this.shownRadius) * (1 - Math.exp(-or / 80)) : this.shownRadius = Wr, this.coneDrawn = !0, this.draw(rr, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(rr, Wr) {
        if (!(Wr > 0)) return 1;
        const or = rr * dr.h / 2;
        return Math.max(50 * Math.tan(or) / Wr, 1)
      }
      offsetGap(rr) {
        const Wr = 2 + ((0, Rr.d)(rr) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Wr) / 2)
      }
      setOwnsCrosshair(rr) {
        rr !== this.ownsCrosshair && (this.ownsCrosshair = rr, document.body.classList.toggle("FrontlineCustomCrosshair", rr))
      }
    }
    var Lr = or(1247),
      lr = or.n(Lr),
      Qr = or(40486),
      Fr = or(37595),
      ar = or(1329),
      Cr = or(1725),
      Ar = or(40518),
      fr = or(64293),
      wr = or(63976);
    const Or = "frontlineHudChanged",
      kr = "frontlineScoreboardChanged";
    class hr {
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
      Tn(rr) {
        this.wire = rr, Xr.l.Un(Or, rr, !0)
      }
      receiveScoreboard(rr) {
        const Wr = "scoreboard" === rr[0] ? (0, wr.d)(rr[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: rr,
          endsAt: Wr
        }, Xr.l.Un(kr, this.scoreboard, !0)
      }
    }
    var cr = or(1425);
    const br = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Gr(rr) {
      let {
        className: Wr,
        point: or
      } = rr;
      const [mr, xr, Vr, Zr, dr, Rr] = or;
      return (0, cr.jsxs)("div", {
        className: lr()(Wr, `Owner-${xr||"None"}`, `Leader-${Zr||"None"}`, {
          Contested: dr,
          Here: Rr
        }),
        children: [(0, cr.jsx)("span", {
          className: "FrontlinePointLetter",
          children: mr
        }), (0, cr.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Vr}%`
          }
        })]
      })
    }
    const tr = (0, xr.memo)((function(rr) {
        let {
          points: Wr,
          markers: or
        } = rr;
        const {
          t: mr
        } = (0, ar.v)();
        return Wr ? (0, cr.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Wr.map((rr => {
            const [Wr, , , , , , , xr] = rr;
            return (0, cr.jsxs)("div", {
              ref: or.points.bindMarker(Wr),
              className: "FrontlinePointMarker",
              children: [(0, cr.jsx)(Gr, {
                className: "FrontlinePointMarkerTile",
                point: rr
              }), (0, cr.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [xr && (0, cr.jsx)("span", {
                  className: lr()("FrontlinePointMarkerHomeTurf", `Team-${xr}`),
                  children: mr("frontlineHud:homeTurf", {
                    team: mr(br[xr])
                  })
                }), (0, cr.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Wr)
          }))
        }) : null
      })),
      er = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Ir = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function vr(rr) {
      let {
        hud: Wr,
        crosshair: or,
        damage: mr,
        markers: xr
      } = rr;
      const Vr = (0, Cr.i)(Or, Wr.getWire()),
        Zr = (0, Cr.i)(kr, Wr.getScoreboard());
      return (0, cr.jsxs)(cr.Fragment, {
        children: [(0, cr.jsx)(fr.e, {
          controller: mr
        }), (0, cr.jsx)(tr, {
          points: "scoreboard" === Zr.wire[0] ? Zr.wire[6] : null,
          markers: xr
        }), (0, cr.jsx)(Jr, {
          view: Zr
        }), (0, cr.jsx)("div", {
          className: "FrontlineReticle",
          ref: or.bindElement
        }), (0, cr.jsx)(Qr.d, {
          children: (0, cr.jsx)(Mr, {
            wire: Vr
          })
        })]
      })
    }
    const Mr = (0, xr.memo)((function(rr) {
        let {
          wire: Wr
        } = rr;
        const {
          t: or
        } = (0, ar.v)();
        if ("capture" === Wr[0]) {
          const [, rr, mr, xr, Vr, Zr, dr] = Wr, Rr = Math.round(xr / 100 * 24);
          return (0, cr.jsxs)("div", {
            className: lr()("FrontlinePlate", `Status-${mr}`, `Leader-${Vr||"None"}`),
            children: [(0, cr.jsx)(Tr, {}), (0, cr.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, cr.jsx)("span", {
                className: "FrontlineObjective",
                children: rr
              }), (0, cr.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, cr.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: or("frontlineHud:objective", {
                    point: rr,
                    friendly: Zr,
                    enemy: dr
                  })
                }), (0, cr.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: or(er[mr])
                })]
              }), (0, cr.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(xr).padStart(3, "0"), (0, cr.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, cr.jsx)(Hr, {
              segments: 24,
              lit: Rr
            })]
          })
        }
        if ("alert" === Wr[0]) {
          const [, rr, mr, xr] = Wr;
          return (0, cr.jsxs)("div", {
            className: lr()("FrontlinePlate", "FrontlineAlert", `Tone-${xr}`),
            children: [(0, cr.jsx)(Tr, {}), (0, cr.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: or(Ir[rr])
            }), (0, cr.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: mr
            })]
          })
        }
        return null
      })),
      Jr = (0, xr.memo)((function(rr) {
        let {
          view: Wr
        } = rr;
        const {
          t: or
        } = (0, ar.v)(), mr = (0, xr.useRef)(null), Vr = function(rr, Wr) {
          const [or, mr] = (0, xr.useState)(!1);
          return (0, xr.useLayoutEffect)((() => {
            const Wr = rr.current;
            if (!Wr) return;
            const or = document.querySelector(`.${Fr.q}`),
              xr = document.querySelector(`.${Fr.r}`),
              Vr = () => {
                var rr;
                const Vr = Wr.querySelector(".FrontlineTeamTrack"),
                  Zr = (0, gr.getRemInPx)(),
                  dr = Wr.getBoundingClientRect().width - 2 * (null !== (rr = null === Vr || void 0 === Vr ? void 0 : Vr.getBoundingClientRect().width) && void 0 !== rr ? rr : 0),
                  Rr = window.innerWidth / 2,
                  Xr = or ? or.getBoundingClientRect().right : 0,
                  nr = xr ? xr.getBoundingClientRect().left : window.innerWidth,
                  Sr = Math.min(Rr - Xr, nr - Rr) - Fr.p - dr / 2,
                  Er = Sr < 6 * Zr,
                  Br = Er ? (window.innerWidth - dr) / 2 - Fr.p : Sr;
                Wr.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Br,14*Zr)))}px`), mr(Er)
              };
            Vr();
            const Zr = new ResizeObserver(Vr);
            for (const rr of [Wr, or, xr]) rr && Zr.observe(rr);
            return window.addEventListener("resize", Vr), () => {
              Zr.disconnect(), window.removeEventListener("resize", Vr)
            }
          }), [rr, Wr]), or
        }(mr, "scoreboard" === Wr.wire[0]);
        if ("scoreboard" !== Wr.wire[0]) return null;
        const [, Zr, dr, Rr, Xr, , nr] = Wr.wire, Sr = "Red" === Zr ? "Blue" : "Red";
        return (0, cr.jsxs)("div", {
          className: lr()("FrontlineScoreboardContainer", {
            Below: Vr
          }),
          children: [(0, cr.jsxs)("div", {
            ref: mr,
            className: "FrontlineScoreboard",
            children: [(0, cr.jsx)(Tr, {}), (0, cr.jsx)(qr, {
              team: Zr,
              tickets: dr,
              goal: Xr,
              side: "Friendly"
            }), (0, cr.jsx)("div", {
              className: "FrontlinePoints",
              children: nr.map((rr => (0, cr.jsx)(Gr, {
                className: "FrontlinePoint",
                point: rr
              }, rr[0])))
            }), (0, cr.jsx)(qr, {
              team: Sr,
              tickets: Rr,
              goal: Xr,
              side: "Enemy"
            })]
          }), (0, cr.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, cr.jsx)(ur, {
              endsAt: Wr.endsAt
            }), (0, cr.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: or("frontlineHud:ticketGoal", {
                goal: Xr
              })
            })]
          })]
        })
      }));

    function qr(rr) {
      let {
        team: Wr,
        tickets: or,
        goal: mr,
        side: xr
      } = rr;
      const {
        t: Vr
      } = (0, ar.v)(), Zr = String(or).padStart(3, "0"), dr = Zr.search(/[1-9]/), Rr = -1 === dr ? Zr : Zr.slice(0, dr), gr = Math.min(20, Math.floor(or / mr * 20));
      return (0, cr.jsxs)("div", {
        className: lr()("FrontlineTeamScore", xr, `Team-${Wr}`),
        children: [(0, cr.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, cr.jsx)("span", {
            className: "Lead",
            children: Rr
          }), -1 !== dr && Zr.slice(dr)]
        }), (0, cr.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, cr.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Vr(br[Wr])
          }), (0, cr.jsx)(Hr, {
            segments: 20,
            lit: gr
          })]
        })]
      })
    }

    function Hr(rr) {
      let {
        segments: Wr,
        lit: or
      } = rr;
      return (0, cr.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Wr
        }, ((rr, Wr) => (0, cr.jsx)("i", {
          className: lr()({
            Lit: Wr < or
          })
        }, Wr)))
      })
    }

    function ur(rr) {
      let {
        endsAt: Wr
      } = rr;
      const or = (0, Ar.i)(Wr);
      return (0, cr.jsx)("div", {
        className: lr()("FrontlineClock", {
          Urgent: or <= 60
        }),
        children: (0, Ar.d)(or)
      })
    }

    function Tr() {
      return (0, cr.jsxs)(cr.Fragment, {
        children: [(0, cr.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, cr.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Yr = or(64295);
    class sr {
      constructor(rr) {
        this.hud = rr, this.points = new Yr.b({
          labels: "FrontlinePointMarkerLabels",
          QS: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(rr, Wr) {
        this.points.setRender(rr);
        const or = this.hud.getScoreboard().wire;
        if ("scoreboard" === or[0] && this.points.hasMarkers())
          for (const [mr, , , , , , xr] of or[6]) xr && this.points.update(mr, xr[0], xr[1] + 2.5, xr[2], Wr)
      }
    }
    var yr = or(8644),
      ir = or(4485);
    const Pr = "frontlineRoundEndChanged";
    class jr {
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
      Tn(rr) {
        const Wr = "roundEnd" === rr[0] ? performance.now() + rr[5] : 0;
        this.view = {
          wire: rr,
          key: this.view.key + 1,
          endsAt: Wr
        }, Xr.l.Un(Pr, this.view, !0)
      }
    }
    var rW = or(3732);
    const WW = (0, xr.lazy)((() => (0, ir.b)(Promise.all([or.e(287), or.e(255)]).then((() => or(66476))), (rr => rr.FrontlineMvpLineup)))),
      oW = [4800, 4e3, 3200],
      mW = [1, 0, 2],
      xW = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      VW = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function ZW(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Cr.i)(Pr, Wr.getView()),
        mr = (0, Ar.g)(or.endsAt);
      return "roundEnd" !== or.wire[0] || 1e3 * mr < -2e3 ? null : (0, cr.jsx)(dW, {
        wire: or.wire,
        secondsLeft: Math.max(0, Math.ceil(mr))
      }, or.key)
    }
    const dW = (0, xr.memo)((function(rr) {
      let {
        wire: Wr,
        secondsLeft: or
      } = rr;
      const {
        t: Vr
      } = (0, ar.v)();
      (0, xr.useEffect)((() => (0, rW.f)()), []);
      const [, Zr, dr, Rr, gr, , Xr, nr] = Wr, Sr = (0, xr.useMemo)((() => mW.filter((rr => rr < nr.length))), [nr]), Er = (0, xr.useMemo)((() => Sr.map((rr => {
        const [, , , , , Wr, or] = nr[rr];
        return {
          cosmetics: mr.map(((rr, or) => [rr, Wr[or]])),
          size: 0 === rr ? 1.15 : .85,
          heldGun: {
            name: or,
            aimed: 0 === rr
          },
          showAfterMs: oW[rr]
        }
      }))), [nr, Sr]);
      return (0, cr.jsxs)("div", {
        className: lr()("FrontlineRoundEnd", `Result-${Zr}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, cr.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, cr.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, cr.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, cr.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, cr.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Br = Vr(xW[Zr]), /\p{Script=Arabic}/u.test(Br) ? [Br] : (0, yr.e)(Br)).map(((rr, Wr) => (0, cr.jsx)("span", {
              style: {
                "--letter": Wr
              },
              children: rr
            }, Wr)))]
          }), (0, cr.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [dr && "victory" === Zr && (0, cr.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Vr("frontlineRoundEnd:comeback")
            }), (0, cr.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, cr.jsx)("b", {
                className: "Friendly",
                children: Rr
              }), " \u2013 ", (0, cr.jsx)("b", {
                className: "Enemy",
                children: gr
              })]
            })]
          })]
        }), Sr.length > 0 && (0, cr.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Sr.length
          },
          children: [(0, cr.jsx)(xr.Suspense, {
            fallback: null,
            children: (0, cr.jsx)(WW, {
              className: "FrontlineRoundEndLineup",
              players: Er
            })
          }), Sr.map((rr => (0, cr.jsx)(RW, {
            mvp: nr[rr],
            place: rr
          }, rr)))]
        }), (0, cr.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Vr("frontlineRoundEnd:nextFront", {
            map: Xr,
            seconds: String(or)
          })
        })]
      });
      var Br
    }));

    function RW(rr) {
      let {
        mvp: Wr,
        place: or
      } = rr;
      const {
        t: mr
      } = (0, ar.v)(), [xr, Vr, Zr, dr, Rr] = Wr, [gr, Xr] = mr(function(rr, Wr) {
        return 1 === Wr && "damage" !== rr ? `frontlineRoundEnd:${rr}One` : `frontlineRoundEnd:${rr}`
      }(Zr, dr), {
        name: "\0",
        count: dr.toLocaleString()
      }).split("\0");
      return (0, cr.jsxs)("div", {
        className: lr()("FrontlineMvpCard", `Place-${or+1}`, `Team-${Vr}`),
        style: {
          "--revealMs": `${oW[or]}ms`
        },
        children: [(0, cr.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, cr.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, cr.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: mr(VW[or])
        }), (0, cr.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [gr, (0, cr.jsx)("span", {
            className: "FrontlineMvpName",
            children: xr
          }), Xr]
        }), (0, cr.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Rr
        })]
      })
    }
    const gW = function(rr, Wr, or, mr) {
      let {
        localPlayerId: dr
      } = mr;
      const Rr = new hr,
        gr = new jr;
      let Xr = null,
        nr = null,
        Sr = null,
        Er = null,
        Br = null,
        Nr = [!1, !1];
      const Ur = () => {
        var rr, Wr;
        const [or, mr] = Nr;
        null === (rr = nr) || void 0 === rr || rr.YF(!or), null === (Wr = Sr) || void 0 === Wr || Wr.YF(!mr)
      };
      return {
        onCreate: rr => {
          Xr = rr, nr = new Kr(rr, dr), Sr = new Zr.d(rr, dr), Er = new sr(Rr), Ur(), Br = (0, Vr.P)((0, xr.createElement)(xr.Fragment, null, (0, xr.createElement)(vr, {
            hud: Rr,
            crosshair: nr,
            damage: Sr,
            markers: Er
          }), (0, xr.createElement)(ZW, {
            controller: gr
          })))
        },
        onClose: () => {
          var rr, Wr, or, mr;
          null === (rr = Br) || void 0 === rr || rr(), null === (Wr = nr) || void 0 === Wr || Wr.dispose(), nr = null, null === (or = Sr) || void 0 === or || or.dispose(), Sr = null, null === (mr = Er) || void 0 === mr || mr.points.dispose(), Er = null, Xr = null
        },
        onAfterRender: (rr, Wr) => {
          var or, mr, xr, Vr, Zr;
          null === (or = nr) || void 0 === or || or.frame(rr, Wr.tanHalfFovY), null === (mr = Sr) || void 0 === mr || mr.frame(Wr.cameraHeading), null === (xr = Er) || void 0 === xr || xr.frame(Wr, null !== (Vr = null === (Zr = Xr) || void 0 === Zr ? void 0 : Zr.getPositionView(dr)) && void 0 !== Vr ? Vr : null)
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          "frontlineHud" === rr ? Rr.Tn(Wr) : "frontlineScoreboard" === rr ? Rr.receiveScoreboard(Wr) : "frontlineRoundEnd" === rr ? gr.Tn(Wr) : "frontlinePrefs" === rr && (Nr = Wr, Ur())
        }
      }
    }
  },
  40055: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => Vr
    });
    var mr = or(68);
    class xr {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(rr) {
        if (rr !== this.value) {
          this.value = rr;
          for (const rr of this.listeners) rr()
        }
      }
      claim(rr) {
        return this.set(rr), () => {
          this.value === rr && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function Vr(rr) {
      const [Wr, or] = (0, mr.useState)((() => rr.get()));
      return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
        or(rr.get())
      })))), [rr]), Wr
    }
  },
  8644: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    const mr = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function xr(rr) {
      return null === mr ? Array.from(rr) : Array.from(mr.segment(rr), (rr => {
        let {
          segment: Wr
        } = rr;
        return Wr
      }))
    }
  },
  64064: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr) {
      let Wr = mr.get(rr);
      return Wr || (Wr = {
        hidden: rr.hidden,
        x: NaN,
        y: NaN
      }, mr.set(rr, Wr)), Wr
    }

    function Vr(rr, Wr) {
      const or = xr(rr);
      or.hidden !== Wr && (or.hidden = Wr, rr.hidden = Wr)
    }

    function Zr(rr, Wr, or) {
      const mr = xr(rr);
      mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
    }
  },
  41124: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    const mr = {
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
for (const rr in modules) Object.freeze(modules[rr]);