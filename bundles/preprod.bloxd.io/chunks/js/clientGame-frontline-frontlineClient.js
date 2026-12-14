export const id = 21;
export const ids = [21];
export const modules = {
  40474: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT,
      g: () => AT,
      k: () => WT,
      m: () => MT,
      o: () => mT,
      r: () => DT,
      t: () => ST
    });
    var dT = NT(37346),
      yT = NT(4103),
      rT = NT(4105),
      xT = NT(11384),
      YT = NT(1826),
      GT = NT(40089),
      oT = NT(78),
      VT = NT(93),
      hT = NT(1513);

    function mT() {
      var TT;
      return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
        children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
      })
    }

    function WT(TT) {
      var wT;
      let {
        show: NT
      } = TT;
      (0, YT.j)(yT.h, (0, yT.D)());
      const GT = null === (wT = (0, yT.D)()) || void 0 === wT ? void 0 : wT.menu;
      return (0, oT.useEffect)((() => {
        var TT;
        NT || (null === GT || void 0 === GT || null === (TT = GT.onClose) || void 0 === TT || TT.call(GT), (0, rT.o)())
      }), [NT, GT]), (0, oT.useEffect)((() => NT ? (0, xT.f)(rT.u, rT.f) : void 0), [NT]), (0, hT.jsx)(dT.e, {
        showing: NT,
        globallyUniqueKey: "clientGameMenu",
        children: null === GT || void 0 === GT ? void 0 : GT.content
      })
    }
    const BT = new Map;

    function FT(TT) {
      let wT = BT.get(TT);
      return wT || (wT = new GT.e, BT.set(TT, wT)), wT
    }

    function RT(TT) {
      let {
        placement: wT = "bottom"
      } = TT;
      const NT = (0, oT.useRef)(null);
      return (0, oT.useLayoutEffect)((() => FT(wT).claim(NT.current)), [wT]), (0, hT.jsx)("div", {
        ref: NT,
        id: `clientGameHud-${wT}`,
        style: {
          display: "contents"
        }
      })
    }

    function ST(TT) {
      return (0, GT.h)(FT(TT))
    }

    function AT(TT) {
      let {
        children: wT,
        placement: NT = "bottom"
      } = TT;
      const dT = ST(NT);
      return dT ? (0, VT.createPortal)(wT, dT) : null
    }
    const DT = new GT.e;

    function MT() {
      const TT = (0, GT.h)(DT);
      return (0, hT.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === TT ? void 0 : {
          "--top-hud-floor": `${TT}px`
        },
        children: (0, hT.jsx)(RT, {
          placement: "topCentre"
        })
      })
    }
  },
  40498: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      e: () => yT,
      i: () => rT
    });
    var dT = NT(78);

    function yT(TT) {
      return YT(TT, GT)
    }

    function rT(TT) {
      return YT(TT, oT)
    }

    function xT(TT) {
      return `${Math.floor(TT/60)}:${String(TT%60).padStart(2,"0")}`
    }

    function YT(TT, wT) {
      const [, NT] = (0, dT.useState)(null);
      return (0, dT.useEffect)((() => {
        if (0 === TT) return;
        const dT = window.setInterval((() => {
          const dT = wT(TT);
          NT((wT => (null === wT || void 0 === wT ? void 0 : wT.endsAt) === TT && wT.value === dT ? wT : {
            endsAt: TT,
            value: dT
          }))
        }), 250);
        return () => {
          window.clearInterval(dT)
        }
      }), [TT, wT]), wT(TT)
    }

    function GT(TT) {
      return (TT - performance.now()) / 1e3
    }

    function oT(TT) {
      return Math.max(0, Math.ceil(GT(TT)))
    }
  },
  40530: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    const dT = [{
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

    function yT(TT, wT, NT) {
      const yT = Math.abs(TT - wT),
        rT = Date.now() - NT;
      for (const xT of dT)
        if (TT < xT.maxDist) return yT >= xT.hardUpdateDist || rT > xT.timeBetweenSoftChecks && yT >= xT.softUpdateDist;
      return !1
    }
  },
  11384: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    let dT = null;
    const yT = function(TT) {
        const wT = {
          cycle: TT,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dT = wT, () => {
          dT === wT && (dT = null)
        }
      },
      rT = () => {
        var TT;
        return null !== (TT = dT) && void 0 !== TT && TT.canCycle() ? dT.cycle : null
      }
  },
  64488: (TT, wT, NT) => {
    function dT(TT, wT, NT) {
      var dT;
      const {
        width: yT,
        height: rT
      } = NT, xT = null !== (dT = TT.text) && void 0 !== dT ? dT : TT, YT = (xT.x / 100 - .5) * yT, GT = (xT.y / 100 - .5) * rT, oT = yT / 2 - wT.x;
      if (null !== TT.text && Math.abs(YT) <= oT && GT >= wT.top - rT / 2 && GT <= rT / 2 - wT.bottom) return {
        x: xT.x,
        y: xT.y
      };
      const VT = Math.min(0 === YT ? 1 / 0 : oT / Math.abs(YT), GT > 0 ? (rT / 2 - wT.bottom) / GT : GT < 0 ? (wT.top - rT / 2) / GT : 1 / 0);
      return !Number.isFinite(VT) || VT < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + YT * VT / yT * 100,
        y: 50 + GT * VT / rT * 100
      }
    }
    NT.d(wT, {
      c: () => dT
    })
  },
  64163: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    const dT = 1e3;

    function yT(TT, wT) {
      const NT = performance.now() + TT;
      return 0 !== wT && Math.abs(NT - wT) < dT ? wT : NT
    }
  },
  64486: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT
    });
    var dT = NT(40530),
      yT = NT(1414),
      rT = NT(1475),
      xT = NT(64257),
      YT = NT(64488);
    class GT {
      constructor(TT, wT) {
        var NT;
        this.classes = TT, this.distanceKey = wT, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.kW = !1, this.lD = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.lD), null === (NT = window.visualViewport) || void 0 === NT || NT.addEventListener("resize", this.lD)
      }
      bindMarker(TT) {
        const wT = this.refs.get(TT);
        if (wT) return wT;
        const NT = wT => {
          var dT;
          null === (dT = this.markers.get(TT)) || void 0 === dT || dT.stopObserving(), this.markers.delete(TT), wT && !this.kW ? (this.markers.set(TT, this.mount(wT)), this.refs.set(TT, NT)) : this.refs.delete(TT)
        };
        return this.refs.set(TT, NT), NT
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(TT) {
        this.render = TT
      }
      update(TT, wT, NT, dT, yT) {
        const rT = this.markers.get(TT);
        rT && (rT.target ??= [0, 0, 0], rT.target[0] = wT, rT.target[1] = NT, rT.target[2] = dT, this.place(rT), this.Md(rT, yT && Math.hypot(wT - yT[0], NT - yT[1], dT - yT[2])))
      }
      toggleClass(TT, wT, NT) {
        var dT;
        null === (dT = this.markers.get(TT)) || void 0 === dT || dT.root.classList.toggle(wT, NT)
      }
      dispose() {
        var TT;
        this.kW = !0, window.removeEventListener("resize", this.lD), null === (TT = window.visualViewport) || void 0 === TT || TT.removeEventListener("resize", this.lD);
        for (const wT of this.markers.values()) wT.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(TT) {
        const {
          render: wT,
          viewport: NT
        } = this;
        if (!wT || !TT.target) return;
        const dT = (50 - wT.screenBandPct.y) / 100 * NT.height,
          yT = {
            x: TT.halfSize.width + 8,
            top: TT.halfSize.height + 8,
            bottom: TT.halfSize.height + TT.labelsBelow + dT
          },
          rT = wT.projectWorldPosToViewport(TT.target),
          GT = null !== rT && void 0 !== rT ? rT : wT.projectWorldPosToScreenPos(TT.target),
          oT = (0, YT.c)({
            x: GT.x,
            y: GT.y,
            text: rT
          }, yT, NT);
        (0, xT.d)(TT.root, Math.round(100 * oT.x) / 100, Math.round(100 * oT.y) / 100)
      }
      Md(TT, wT) {
        if (null === wT) return void(null !== TT.metres && (TT.metres = null, TT.distance.textContent = ""));
        const NT = Date.now();
        (null === TT.metres || (0, dT.c)(wT, TT.metres, TT.metresShownAt)) && (TT.metres = Math.round(wT), TT.metresShownAt = NT, TT.distance.textContent = (0, yT.A)(rT.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(TT.metres)
        }))
      }
      mount(TT) {
        const wT = {
            root: TT,
            distance: TT.querySelector(`.${this.classes.distance}`),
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
          NT = TT.querySelector(`.${this.classes.labels}`),
          dT = new ResizeObserver((() => {
            wT.halfSize = {
              width: Math.max(TT.offsetWidth, NT.offsetWidth) / 2,
              height: TT.offsetHeight / 2
            }, wT.labelsBelow = NT.offsetTop + NT.offsetHeight - TT.offsetHeight, this.place(wT)
          }));
        return dT.observe(TT, {
          box: "border-box"
        }), dT.observe(NT, {
          box: "border-box"
        }), wT.stopObserving = () => {
          dT.disconnect()
        }, wT
      }
    }
  },
  64472: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => ow
    });
    const dT = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var yT = NT(78),
      rT = NT(4103),
      xT = NT(64475),
      YT = NT(41050),
      GT = NT(40507),
      oT = NT(2230),
      VT = NT(32);
    const hT = {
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
    const mT = 32;

    function WT(TT, wT, NT, dT) {
      return {
        tag: "line",
        attrs: {
          x1: TT,
          y1: wT,
          x2: NT,
          y2: dT,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function BT(TT) {
      return {
        tag: "circle",
        attrs: {
          cx: mT,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mT,
          r: TT,
          class: "Fill"
        }
      }
    }

    function FT(TT, wT) {
      return {
        tag: "path",
        attrs: {
          d: TT,
          "stroke-width": wT
        }
      }
    }

    function RT(TT, wT, NT) {
      return {
        tag: "circle",
        attrs: {
          cx: mT,
          cy: mT,
          r: TT,
          "stroke-width": wT,
          class: NT
        }
      }
    }

    function ST(TT, wT, NT) {
      return {
        tag: "text",
        attrs: {
          x: TT,
          y: wT,
          class: "Fill Label"
        },
        text: NT
      }
    }
    const AT = {
      pistol: TT => [WT(mT, mT - TT - 5, mT, mT - TT), WT(mT - TT - 5, mT, mT - TT, mT), WT(mT + TT, mT, mT + TT + 5, mT), BT(1.4)],
      rifle: TT => [WT(mT, mT - TT - 8, mT, mT - TT), WT(mT, mT + TT, mT, mT + TT + 8), WT(mT - TT - 8, mT, mT - TT, mT), WT(mT + TT, mT, mT + TT + 8, mT), BT(1)],
      smg: TT => {
        const wT = Math.PI / 2,
          NT = [];
        for (let xT = 0; xT < 4; xT++) NT.push((yT = xT * wT + .35, rT = (xT + 1) * wT - .35, FT(`M${mT+(dT=6+TT)*Math.cos(yT)} ${mT+dT*Math.sin(yT)} A${dT} ${dT} 0 0 1 ${mT+dT*Math.cos(rT)} ${mT+dT*Math.sin(rT)}`, 2)));
        var dT, yT, rT;
        return [...NT, BT(1.4)]
      },
      shotgun: TT => [RT(TT, 3, "Ring Outline"), RT(TT, 1.5, "Ring")],
      marksman: TT => [FT(`M${26-TT/2} ${39+TT/2} L32 33 L${38+TT/2} ${39+TT/2}`, 2), WT(14 - TT, mT, 24 - TT, mT, 1.5), WT(40 + TT, mT, 50 + TT, mT, 1.5), WT(14 - TT, 30, 14 - TT, 34, 1.5), WT(50 + TT, 30, 50 + TT, 34, 1.5)],
      machineGun: TT => {
        const wT = 10 + TT,
          NT = [];
        for (const [dT, yT] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) NT.push(FT(`M${mT+dT*wT} ${mT+yT*(wT-5)} L${mT+dT*wT} ${mT+yT*wT} L${mT+dT*(wT-5)} ${mT+yT*wT}`, 2));
        return [...NT, WT(mT, 28, mT, 36, 1.5), WT(28, mT, 36, mT, 1.5)]
      },
      launcher: () => [WT(14, 30, 50, 30, 1.5), WT(mT, 24, mT, 52, 1.5), WT(28, 38, 36, 38, 1.5), WT(29, 44, 35, 44, 1.5), WT(30, 50, 34, 50, 1.5), ST(38, 40, "100"), ST(37, 46, "200"), BT(1.4, 30)],
      melee: () => [FT("M32 26 L38 32 L32 38 L26 32 Z", 1.5), BT(1.2)],
      throwable: () => [BT(1.6)]
    };

    function DT(TT) {
      let {
        tag: wT,
        attrs: NT,
        text: dT
      } = TT, yT = `<${wT}`;
      for (const [rT, xT] of Object.entries(NT)) yT += ` ${rT}="${xT}"`;
      return void 0 === dT ? `${yT}/>` : `${yT}>${dT}</${wT}>`
    }
    class MT {
      constructor(TT, wT) {
        this.api = TT, this.localPlayerId = wT, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = TT => {
          this.element = TT, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, TT && !this.enabled && (TT.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, oT.getRemInPx)()))
        }, this.tokens = [VT.h.subscribe("aimingOverlay", (TT => {
          this.sniperOverlay = "sniper" === TT
        })), VT.h.subscribe("mouseState", (TT => {
          let {
            isDown: wT
          } = TT;
          this.mouseDown = wT
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      PU(TT) {
        TT !== this.enabled && (this.enabled = TT, this.drawnVisible = null, TT || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(TT, wT) {
        var NT, dT;
        if (!this.enabled) return;
        const {
          api: yT
        } = this, rT = yT.isAlive(this.localPlayerId) && null !== (NT = null === (dT = yT.nH(this.localPlayerId)) || void 0 === dT ? void 0 : dT.name) && void 0 !== NT ? NT : null, xT = (YT = rT) && hT[YT] || null;
        var YT;
        if (this.setOwnsCrosshair(null !== xT), !this.element) return;
        const GT = yT.getHeldGunInaccuracy(),
          oT = null !== GT,
          VT = null !== xT && !this.sniperOverlay && yT.isCrosshairShown();
        if (VT !== this.drawnVisible && (this.drawnVisible = VT, this.element.style.display = VT ? "block" : "none"), !VT) return;
        const mT = oT ? function(TT) {
            return "launcher" === TT || "melee" === TT || "throwable" === TT ? "none" : "shotgun" === TT ? "cone" : "offset"
          }(xT) : "none",
          WT = null !== GT && void 0 !== GT ? GT : 0;
        "cone" === mT ? this.drawCone(xT, this.coneRadiusVh(WT, wT) * this.gapPerVh, TT) : (this.coneDrawn = !1, this.draw(xT, "none" === mT ? 2 : this.offsetGap(WT)));
        const BT = !oT && this.mouseDown;
        BT !== this.drawnPressed && (this.drawnPressed = BT, this.element.classList.toggle("Pressed", BT))
      }
      dispose() {
        for (const TT of this.tokens) VT.h.unsubscribe(TT);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(TT, wT) {
        var NT, dT;
        TT !== this.drawnFamily ? (this.drawnFamily = TT, this.drawnGap = wT, this.element.innerHTML = function(TT, wT) {
          return `<svg viewBox="0 0 64 64">${AT[TT](wT).map(DT).join("")}</svg>`
        }(TT, wT), this.shapes = Array.from(null !== (NT = null === (dT = this.element.firstElementChild) || void 0 === dT ? void 0 : dT.children) && void 0 !== NT ? NT : [])) : wT !== this.drawnGap && (this.drawnGap = wT, function(TT, wT, NT) {
          const dT = AT[wT](NT);
          for (let yT = 0; yT < dT.length; yT++)
            for (const [wT, NT] of Object.entries(dT[yT].attrs)) {
              const dT = String(NT);
              TT[yT].getAttribute(wT) !== dT && TT[yT].setAttribute(wT, dT)
            }
        }(this.shapes, TT, wT))
      }
      drawCone(TT, wT, NT) {
        TT === this.drawnFamily && this.coneDrawn ? this.shownRadius += (wT - this.shownRadius) * (1 - Math.exp(-NT / 80)) : this.shownRadius = wT, this.coneDrawn = !0, this.draw(TT, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(TT, wT) {
        if (!(wT > 0)) return 1;
        const NT = TT * YT.h / 2;
        return Math.max(50 * Math.tan(NT) / wT, 1)
      }
      offsetGap(TT) {
        const wT = 2 + ((0, GT.g)(TT) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * wT) / 2)
      }
      setOwnsCrosshair(TT) {
        TT !== this.ownsCrosshair && (this.ownsCrosshair = TT, document.body.classList.toggle("FrontlineCustomCrosshair", TT))
      }
    }
    var uT = NT(1318),
      fT = NT.n(uT),
      kT = NT(40474),
      XT = NT(37589),
      UT = NT(1414),
      lT = NT(1826),
      bT = NT(40498),
      gT = NT(64483),
      eT = NT(64163);
    const LT = "frontlineHudChanged",
      ET = "frontlineScoreboardChanged";
    class iT {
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
      Qh(TT) {
        this.wire = TT, VT.h.Xh(LT, TT, !0)
      }
      receiveScoreboard(TT) {
        const wT = "scoreboard" === TT[0] ? (0, eT.c)(TT[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: TT,
          endsAt: wT
        }, VT.h.Xh(ET, this.scoreboard, !0)
      }
    }
    var cT = NT(1513);
    const KT = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function jT(TT) {
      let {
        className: wT,
        point: NT
      } = TT;
      const [dT, yT, rT, xT, YT, GT] = NT;
      return (0, cT.jsxs)("div", {
        className: fT()(wT, `Owner-${yT||"None"}`, `Leader-${xT||"None"}`, {
          Contested: YT,
          Here: GT
        }),
        children: [(0, cT.jsx)("span", {
          className: "FrontlinePointLetter",
          children: dT
        }), (0, cT.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${rT}%`
          }
        })]
      })
    }
    const PT = (0, yT.memo)((function(TT) {
        let {
          points: wT,
          markers: NT
        } = TT;
        const {
          t: dT
        } = (0, UT.G)();
        return wT ? (0, cT.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: wT.map((TT => {
            const [wT, , , , , , , yT] = TT;
            return (0, cT.jsxs)("div", {
              ref: NT.points.bindMarker(wT),
              className: "FrontlinePointMarker",
              children: [(0, cT.jsx)(jT, {
                className: "FrontlinePointMarkerTile",
                point: TT
              }), (0, cT.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [yT && (0, cT.jsx)("span", {
                  className: fT()("FrontlinePointMarkerHomeTurf", `Team-${yT}`),
                  children: dT("frontlineHud:homeTurf", {
                    team: dT(KT[yT])
                  })
                }), (0, cT.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, wT)
          }))
        }) : null
      })),
      qT = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      zT = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function sT(TT) {
      let {
        hud: wT,
        crosshair: NT,
        damage: dT,
        markers: yT
      } = TT;
      const rT = (0, lT.j)(LT, wT.getWire()),
        xT = (0, lT.j)(ET, wT.getScoreboard());
      return (0, cT.jsxs)(cT.Fragment, {
        children: [(0, cT.jsx)(gT.d, {
          controller: dT
        }), (0, cT.jsx)(PT, {
          points: "scoreboard" === xT.wire[0] ? xT.wire[6] : null,
          markers: yT
        }), (0, cT.jsx)(pT, {
          view: xT
        }), (0, cT.jsx)("div", {
          className: "FrontlineReticle",
          ref: NT.bindElement
        }), (0, cT.jsx)(kT.g, {
          children: (0, cT.jsx)(aT, {
            wire: rT
          })
        })]
      })
    }
    const aT = (0, yT.memo)((function(TT) {
        let {
          wire: wT
        } = TT;
        const {
          t: NT
        } = (0, UT.G)();
        if ("capture" === wT[0]) {
          const [, TT, dT, yT, rT, xT, YT] = wT, GT = Math.round(yT / 100 * 24);
          return (0, cT.jsxs)("div", {
            className: fT()("FrontlinePlate", `Status-${dT}`, `Leader-${rT||"None"}`),
            children: [(0, cT.jsx)(OT, {}), (0, cT.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, cT.jsx)("span", {
                className: "FrontlineObjective",
                children: TT
              }), (0, cT.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, cT.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: NT("frontlineHud:objective", {
                    point: TT,
                    friendly: xT,
                    enemy: YT
                  })
                }), (0, cT.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: NT(qT[dT])
                })]
              }), (0, cT.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(yT).padStart(3, "0"), (0, cT.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, cT.jsx)(vT, {
              segments: 24,
              lit: GT
            })]
          })
        }
        if ("alert" === wT[0]) {
          const [, TT, dT, yT] = wT;
          return (0, cT.jsxs)("div", {
            className: fT()("FrontlinePlate", "FrontlineAlert", `Tone-${yT}`),
            children: [(0, cT.jsx)(OT, {}), (0, cT.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: NT(zT[TT])
            }), (0, cT.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: dT
            })]
          })
        }
        return null
      })),
      pT = (0, yT.memo)((function(TT) {
        let {
          view: wT
        } = TT;
        const {
          t: NT
        } = (0, UT.G)(), dT = (0, yT.useRef)(null), rT = function(TT, wT) {
          const [NT, dT] = (0, yT.useState)(!1);
          return (0, yT.useLayoutEffect)((() => {
            const wT = TT.current;
            if (!wT) return;
            const NT = document.querySelector(`.${XT.n}`),
              yT = document.querySelector(`.${XT.r}`),
              rT = () => {
                var TT;
                const rT = wT.querySelector(".FrontlineTeamTrack"),
                  xT = (0, oT.getRemInPx)(),
                  YT = wT.getBoundingClientRect().width - 2 * (null !== (TT = null === rT || void 0 === rT ? void 0 : rT.getBoundingClientRect().width) && void 0 !== TT ? TT : 0),
                  GT = window.innerWidth / 2,
                  VT = NT ? NT.getBoundingClientRect().right : 0,
                  hT = yT ? yT.getBoundingClientRect().left : window.innerWidth,
                  mT = Math.min(GT - VT, hT - GT) - XT.m - YT / 2,
                  WT = mT < 6 * xT,
                  BT = WT ? (window.innerWidth - YT) / 2 - XT.m : mT;
                wT.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(BT,14*xT)))}px`), dT(WT)
              };
            rT();
            const xT = new ResizeObserver(rT);
            for (const TT of [wT, NT, yT]) TT && xT.observe(TT);
            return window.addEventListener("resize", rT), () => {
              xT.disconnect(), window.removeEventListener("resize", rT)
            }
          }), [TT, wT]), NT
        }(dT, "scoreboard" === wT.wire[0]);
        if ("scoreboard" !== wT.wire[0]) return null;
        const [, xT, YT, GT, VT, , hT] = wT.wire, mT = "Red" === xT ? "Blue" : "Red";
        return (0, cT.jsxs)("div", {
          className: fT()("FrontlineScoreboardContainer", {
            Below: rT
          }),
          children: [(0, cT.jsxs)("div", {
            ref: dT,
            className: "FrontlineScoreboard",
            children: [(0, cT.jsx)(OT, {}), (0, cT.jsx)(nT, {
              team: xT,
              tickets: YT,
              goal: VT,
              side: "Friendly"
            }), (0, cT.jsx)("div", {
              className: "FrontlinePoints",
              children: hT.map((TT => (0, cT.jsx)(jT, {
                className: "FrontlinePoint",
                point: TT
              }, TT[0])))
            }), (0, cT.jsx)(nT, {
              team: mT,
              tickets: GT,
              goal: VT,
              side: "Enemy"
            })]
          }), (0, cT.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, cT.jsx)(JT, {
              endsAt: wT.endsAt
            }), (0, cT.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: NT("frontlineHud:ticketGoal", {
                goal: VT
              })
            })]
          })]
        })
      }));

    function nT(TT) {
      let {
        team: wT,
        tickets: NT,
        goal: dT,
        side: yT
      } = TT;
      const {
        t: rT
      } = (0, UT.G)(), xT = String(NT).padStart(3, "0"), YT = xT.search(/[1-9]/), GT = -1 === YT ? xT : xT.slice(0, YT), oT = Math.min(20, Math.floor(NT / dT * 20));
      return (0, cT.jsxs)("div", {
        className: fT()("FrontlineTeamScore", yT, `Team-${wT}`),
        children: [(0, cT.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, cT.jsx)("span", {
            className: "Lead",
            children: GT
          }), -1 !== YT && xT.slice(YT)]
        }), (0, cT.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, cT.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: rT(KT[wT])
          }), (0, cT.jsx)(vT, {
            segments: 20,
            lit: oT
          })]
        })]
      })
    }

    function vT(TT) {
      let {
        segments: wT,
        lit: NT
      } = TT;
      return (0, cT.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: wT
        }, ((TT, wT) => (0, cT.jsx)("i", {
          className: fT()({
            Lit: wT < NT
          })
        }, wT)))
      })
    }

    function JT(TT) {
      let {
        endsAt: wT
      } = TT;
      const NT = (0, bT.i)(wT);
      return (0, cT.jsx)("div", {
        className: fT()("FrontlineClock", {
          Urgent: NT <= 60
        }),
        children: (0, bT.b)(NT)
      })
    }

    function OT() {
      return (0, cT.jsxs)(cT.Fragment, {
        children: [(0, cT.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, cT.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var CT = NT(64486);
    class ZT {
      constructor(TT) {
        this.hud = TT, this.points = new CT.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(TT, wT) {
        this.points.setRender(TT);
        const NT = this.hud.getScoreboard().wire;
        if ("scoreboard" === NT[0] && this.points.hasMarkers())
          for (const [dT, , , , , , yT] of NT[6]) yT && this.points.update(dT, yT[0], yT[1] + 2.5, yT[2], wT)
      }
    }
    var IT = NT(8791),
      tT = NT(4635);
    const QT = "frontlineRoundEndChanged";
    class HT {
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
      Qh(TT) {
        const wT = "roundEnd" === TT[0] ? performance.now() + TT[5] : 0;
        this.view = {
          wire: TT,
          key: this.view.key + 1,
          endsAt: wT
        }, VT.h.Xh(QT, this.view, !0)
      }
    }
    var Tw = NT(3837);
    const ww = (0, yT.lazy)((() => (0, tT.c)(Promise.all([NT.e(301), NT.e(268)]).then((() => NT(66670))), (TT => TT.FrontlineMvpLineup)))),
      Nw = [4800, 4e3, 3200],
      dw = [1, 0, 2],
      yw = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      rw = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function xw(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, lT.j)(QT, wT.getView()),
        dT = (0, bT.e)(NT.endsAt);
      return "roundEnd" !== NT.wire[0] || 1e3 * dT < -2e3 ? null : (0, cT.jsx)(Yw, {
        wire: NT.wire,
        secondsLeft: Math.max(0, Math.ceil(dT))
      }, NT.key)
    }
    const Yw = (0, yT.memo)((function(TT) {
      let {
        wire: wT,
        secondsLeft: NT
      } = TT;
      const {
        t: rT
      } = (0, UT.G)();
      (0, yT.useEffect)((() => (0, Tw.f)()), []);
      const [, xT, YT, GT, oT, , VT, hT] = wT, mT = (0, yT.useMemo)((() => dw.filter((TT => TT < hT.length))), [hT]), WT = (0, yT.useMemo)((() => mT.map((TT => {
        const [, , , , , wT, NT] = hT[TT];
        return {
          cosmetics: dT.map(((TT, NT) => [TT, wT[NT]])),
          size: 0 === TT ? 1.15 : .85,
          heldGun: {
            name: NT,
            aimed: 0 === TT
          },
          showAfterMs: Nw[TT]
        }
      }))), [hT, mT]);
      return (0, cT.jsxs)("div", {
        className: fT()("FrontlineRoundEnd", `Result-${xT}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, cT.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, cT.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, cT.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, cT.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, cT.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (BT = rT(yw[xT]), /\p{Script=Arabic}/u.test(BT) ? [BT] : (0, IT.d)(BT)).map(((TT, wT) => (0, cT.jsx)("span", {
              style: {
                "--letter": wT
              },
              children: TT
            }, wT)))]
          }), (0, cT.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [YT && "victory" === xT && (0, cT.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: rT("frontlineRoundEnd:comeback")
            }), (0, cT.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, cT.jsx)("b", {
                className: "Friendly",
                children: GT
              }), " \u2013 ", (0, cT.jsx)("b", {
                className: "Enemy",
                children: oT
              })]
            })]
          })]
        }), mT.length > 0 && (0, cT.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": mT.length
          },
          children: [(0, cT.jsx)(yT.Suspense, {
            fallback: null,
            children: (0, cT.jsx)(ww, {
              className: "FrontlineRoundEndLineup",
              players: WT
            })
          }), mT.map((TT => (0, cT.jsx)(Gw, {
            mvp: hT[TT],
            place: TT
          }, TT)))]
        }), (0, cT.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: rT("frontlineRoundEnd:nextFront", {
            map: VT,
            seconds: String(NT)
          })
        })]
      });
      var BT
    }));

    function Gw(TT) {
      let {
        mvp: wT,
        place: NT
      } = TT;
      const {
        t: dT
      } = (0, UT.G)(), [yT, rT, xT, YT, GT] = wT, [oT, VT] = dT(function(TT, wT) {
        return 1 === wT && "damage" !== TT ? `frontlineRoundEnd:${TT}One` : `frontlineRoundEnd:${TT}`
      }(xT, YT), {
        name: "\0",
        count: YT.toLocaleString()
      }).split("\0");
      return (0, cT.jsxs)("div", {
        className: fT()("FrontlineMvpCard", `Place-${NT+1}`, `Team-${rT}`),
        style: {
          "--revealMs": `${Nw[NT]}ms`
        },
        children: [(0, cT.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, cT.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, cT.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: dT(rw[NT])
        }), (0, cT.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [oT, (0, cT.jsx)("span", {
            className: "FrontlineMvpName",
            children: yT
          }), VT]
        }), (0, cT.jsx)("div", {
          className: "FrontlineMvpKit",
          children: GT
        })]
      })
    }
    const ow = function(TT, wT, NT, dT) {
      let {
        localPlayerId: YT
      } = dT;
      const GT = new iT,
        oT = new HT;
      let VT = null,
        hT = null,
        mT = null,
        WT = null,
        BT = null,
        FT = [!1, !1];
      const RT = () => {
        var TT, wT;
        const [NT, dT] = FT;
        null === (TT = hT) || void 0 === TT || TT.PU(!NT), null === (wT = mT) || void 0 === wT || wT.PU(!dT)
      };
      return {
        onCreate: TT => {
          VT = TT, hT = new MT(TT, YT), mT = new xT.b(TT, YT), WT = new ZT(GT), RT(), BT = (0, rT.W)((0, yT.createElement)(yT.Fragment, null, (0, yT.createElement)(sT, {
            hud: GT,
            crosshair: hT,
            damage: mT,
            markers: WT
          }), (0, yT.createElement)(xw, {
            controller: oT
          })))
        },
        onClose: () => {
          var TT, wT, NT, dT;
          null === (TT = BT) || void 0 === TT || TT(), null === (wT = hT) || void 0 === wT || wT.dispose(), hT = null, null === (NT = mT) || void 0 === NT || NT.dispose(), mT = null, null === (dT = WT) || void 0 === dT || dT.points.dispose(), WT = null, VT = null
        },
        onAfterRender: (TT, wT) => {
          var NT, dT, yT, rT, xT;
          null === (NT = hT) || void 0 === NT || NT.frame(TT, wT.tanHalfFovY), null === (dT = mT) || void 0 === dT || dT.frame(wT.cameraHeading), null === (yT = WT) || void 0 === yT || yT.frame(wT, null !== (rT = null === (xT = VT) || void 0 === xT ? void 0 : xT.getPositionView(YT)) && void 0 !== rT ? rT : null)
        },
        onReceivedMessageFromServer: (TT, wT) => {
          "frontlineHud" === TT ? GT.Qh(wT) : "frontlineScoreboard" === TT ? GT.receiveScoreboard(wT) : "frontlineRoundEnd" === TT ? oT.Qh(wT) : "frontlinePrefs" === TT && (FT = wT, RT())
        }
      }
    }
  },
  40089: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      h: () => rT
    });
    var dT = NT(78);
    class yT {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(TT) {
        if (TT !== this.value) {
          this.value = TT;
          for (const TT of this.listeners) TT()
        }
      }
      claim(TT) {
        return this.set(TT), () => {
          this.value === TT && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    }

    function rT(TT) {
      const [wT, NT] = (0, dT.useState)((() => TT.get()));
      return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
        NT(TT.get())
      })))), [TT]), wT
    }
  },
  8791: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    const dT = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function yT(TT) {
      return null === dT ? Array.from(TT) : Array.from(dT.segment(TT), (TT => {
        let {
          segment: wT
        } = TT;
        return wT
      }))
    }
  },
  64257: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      e: () => rT
    });
    const dT = new WeakMap;

    function yT(TT) {
      let wT = dT.get(TT);
      return wT || (wT = {
        hidden: TT.hidden,
        x: NaN,
        y: NaN
      }, dT.set(TT, wT)), wT
    }

    function rT(TT, wT) {
      const NT = yT(TT);
      NT.hidden !== wT && (NT.hidden = wT, TT.hidden = wT)
    }

    function xT(TT, wT, NT) {
      const dT = yT(TT);
      dT.x === wT && dT.y === NT || (dT.x = wT, dT.y = NT, TT.style.translate = `${wT}vw ${NT}vh`)
    }
  },
  41081: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT
    });
    const dT = {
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
for (const TT in modules) Object.freeze(modules[TT]);