export const id = 20;
export const ids = [20, 34];
export const modules = {
  40172: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => ab,
      g: () => Xb,
      k: () => Nb,
      n: () => wb,
      r: () => lb,
      u: () => ib
    });
    var Yb = Qb(36801),
      Vb = Qb(3852),
      Hb = Qb(3861),
      Sb = Qb(10909),
      rb = Qb(1804),
      fb = Qb(39712),
      mb = Qb(73),
      Ab = Qb(90),
      Fb = Qb(1569);

    function wb() {
      var bb;
      return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
        children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        show: Qb
      } = bb;
      (0, rb.h)(Vb.h, (0, Vb.x)());
      const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
      return (0, mb.useEffect)((() => {
        var bb;
        Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
      }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
        showing: Qb,
        globallyUniqueKey: "clientGameMenu",
        children: null === fb || void 0 === fb ? void 0 : fb.content
      })
    }
    const Gb = new Map;

    function Tb(bb) {
      let Lb = Gb.get(bb);
      return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
    }

    function kb(bb) {
      let {
        placement: Lb = "bottom"
      } = bb;
      const Qb = (0, mb.useRef)(null);
      return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
        ref: Qb,
        id: `clientGameHud-${Lb}`,
        style: {
          display: "contents"
        }
      })
    }

    function ib(bb) {
      return (0, fb.f)(Tb(bb))
    }

    function ab(bb) {
      let {
        children: Lb,
        placement: Qb = "bottom"
      } = bb;
      const Yb = ib(Qb);
      return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
    }
    const lb = new fb.d;

    function Nb() {
      const bb = (0, fb.f)(lb);
      return (0, Fb.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === bb ? void 0 : {
          "--top-hud-floor": `${bb}px`
        },
        children: (0, Fb.jsx)(kb, {
          placement: "topCentre"
        })
      })
    }
  },
  36801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(6108),
      Vb = Qb(6116);

    function Hb(bb) {
      let {
        children: Lb,
        showing: Qb,
        globallyUniqueKey: Hb,
        alwaysMountChildren: Sb = !1,
        doGameplayStartStopOnShow: rb = !0,
        keepsMovement: fb = !1
      } = bb;
      return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
    }
  },
  37009: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      h: () => mb,
      i: () => Ab,
      k: () => Fb,
      l: () => wb,
      m: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(4409),
      Hb = Qb(3961),
      Sb = Qb(30),
      rb = Qb(5724);
    const fb = 8,
      mb = "InGameHeaderContainer",
      Ab = "TopRightElements",
      Fb = "TopRightAlerts";

    function wb(bb) {
      const [Lb] = (0, Vb.e)(), [Qb, Hb] = (0, Yb.useState)(!1);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Lb = document.querySelector(`.${mb}`),
          Qb = document.querySelector(`.${Ab}`),
          Yb = () => {
            const Yb = bb.getBoundingClientRect(),
              Vb = Lb ? Lb.getBoundingClientRect().right : 0,
              Sb = Qb ? Qb.getBoundingClientRect().left : window.innerWidth,
              rb = Yb.left < Vb + fb,
              mb = Yb.right > Sb - fb;
            Hb(rb || mb)
          };
        Yb();
        const Vb = new ResizeObserver(Yb);
        return Vb.observe(bb), Lb && Vb.observe(Lb), Qb && Vb.observe(Qb), () => {
          Vb.disconnect()
        }
      }), [bb, Lb]), Qb
    }
    const Xb = `.InGameUi .${mb}`,
      Gb = [Xb, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Tb = `.InGameUi .${Ab}`,
      kb = `${Tb} .${rb.e}`,
      ib = 1e3,
      ab = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function lb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb,
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [rb, mb] = (0, Yb.useState)(ab), Ab = (0, Yb.useRef)(null);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Yb = new ResizeObserver((() => {
          Nb()
        }));
        Yb.observe(bb), Lb && Lb !== bb && Yb.observe(Lb);
        let rb = [],
          wb = null;

        function ab(bb, Lb, Qb) {
          mb((Yb => Yb.top === bb && Yb.bottom === Lb && Yb.belowToasts === Qb ? Yb : {
            top: bb,
            bottom: Lb,
            belowToasts: Qb
          }))
        }

        function lb(bb) {
          var Qb, Yb;
          const Vb = null !== (Qb = null === Lb || void 0 === Lb || null === (Yb = Lb.offsetParent) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect().top) && void 0 !== Qb ? Qb : 0;
          return Math.ceil(bb + fb / 2) - Math.round(Vb)
        }

        function Nb() {
          var Lb;
          const Hb = bb.getBoundingClientRect(),
            Sb = Math.ceil(Hb.bottom),
            mb = function() {
              var bb, Lb;
              const Qb = Gb.map((bb => document.querySelector(bb))).filter((bb => null !== bb));
              wb = Vb ? document.querySelector(kb) : null;
              const Hb = null === (bb = wb) || void 0 === bb ? void 0 : bb.closest(Tb),
                Sb = null === (Lb = wb) || void 0 === Lb ? void 0 : Lb.closest(`.${Fb}`),
                fb = wb && Hb && Sb ? [...Qb, wb, Hb, Sb] : Qb;
              for (const Vb of fb) rb.includes(Vb) || Yb.observe(Vb);
              for (const Vb of rb) fb.includes(Vb) || Yb.unobserve(Vb);
              return rb = fb, Qb
            }(),
            Ab = function(bb) {
              if (!wb) return null;
              const Lb = wb.getBoundingClientRect();
              return Lb.height <= 0 ? null : Array.from(wb.querySelectorAll(".NotificationToast")).some((Lb => {
                const Qb = Lb.getBoundingClientRect();
                return Qb.width > 0 && bb.left < Qb.right + fb && bb.right > Qb.left - fb
              })) ? lb(Lb.bottom) : null
            }(Hb),
            ib = mb.filter((bb => {
              const Lb = bb.getBoundingClientRect();
              return Lb.width > 0 && Lb.height > 0 && Hb.left < Lb.right + fb && Hb.right > Lb.left - fb
            }));
          if (0 === ib.length && !Qb) return void ab(null, Sb, Ab);
          const Nb = mb.find((bb => bb.matches(Xb)));
          ab(lb(Math.max(null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.getBoundingClientRect().bottom) && void 0 !== Lb ? Lb : 0, ...ib.map((bb => bb.getBoundingClientRect().bottom)))), Sb, Ab)
        }
        Ab.current = Nb;
        const sb = setInterval(Nb, ib);
        Nb(), window.addEventListener("resize", Nb);
        const xb = (0, Sb.j)(Hb.f, Nb);
        return () => {
          Ab.current = null, Yb.disconnect(), clearInterval(sb), window.removeEventListener("resize", Nb), xb()
        }
      }), [bb, Lb, Qb, Vb]), (0, Yb.useLayoutEffect)((() => {
        var bb;
        null === (bb = Ab.current) || void 0 === bb || bb.call(Ab)
      }), [rb.top, rb.belowToasts]), rb
    }
  },
  40198: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      g: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(73);

    function Vb(bb) {
      return rb(bb, fb)
    }

    function Hb(bb) {
      return rb(bb, mb)
    }

    function Sb(bb) {
      return `${Math.floor(bb/60)}:${String(bb%60).padStart(2,"0")}`
    }

    function rb(bb, Lb) {
      const [, Qb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        if (0 === bb) return;
        const Yb = window.setInterval((() => {
          const Yb = Lb(bb);
          Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.endsAt) === bb && Lb.value === Yb ? Lb : {
            endsAt: bb,
            value: Yb
          }))
        }), 250);
        return () => {
          window.clearInterval(Yb)
        }
      }), [bb, Lb]), Lb(bb)
    }

    function fb(bb) {
      return (bb - performance.now()) / 1e3
    }

    function mb(bb) {
      return Math.max(0, Math.ceil(fb(bb)))
    }
  },
  40237: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    const Yb = [{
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

    function Vb(bb, Lb, Qb) {
      const Vb = Math.abs(bb - Lb),
        Hb = Date.now() - Qb;
      for (const Sb of Yb)
        if (bb < Sb.maxDist) return Vb >= Sb.hardUpdateDist || Hb > Sb.timeBetweenSoftChecks && Vb >= Sb.softUpdateDist;
      return !1
    }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  42185: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      var Yb;
      const {
        width: Vb,
        height: Hb
      } = Qb, Sb = null !== (Yb = bb.text) && void 0 !== Yb ? Yb : bb, rb = (Sb.x / 100 - .5) * Vb, fb = (Sb.y / 100 - .5) * Hb, mb = Vb / 2 - Lb.x;
      if (null !== bb.text && Math.abs(rb) <= mb && fb >= Lb.top - Hb / 2 && fb <= Hb / 2 - Lb.bottom) return {
        x: Sb.x,
        y: Sb.y
      };
      const Ab = Math.min(0 === rb ? 1 / 0 : mb / Math.abs(rb), fb > 0 ? (Hb / 2 - Lb.bottom) / fb : fb < 0 ? (Lb.top - Hb / 2) / fb : 1 / 0);
      return !Number.isFinite(Ab) || Ab < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + rb * Ab / Vb * 100,
        y: 50 + fb * Ab / Hb * 100
      }
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  42986: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    const Yb = 1e3;

    function Vb(bb, Lb) {
      const Qb = performance.now() + bb;
      return 0 !== Lb && Math.abs(Qb - Lb) < Yb ? Lb : Qb
    }
  },
  43249: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb
    });
    var Yb = Qb(40237),
      Vb = Qb(1477),
      Hb = Qb(1518),
      Sb = Qb(42103),
      rb = Qb(42185);
    class fb {
      constructor(bb, Lb) {
        var Qb;
        this.classes = bb, this.distanceKey = Lb, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.lG = !1, this.xJ = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.xJ), null === (Qb = window.visualViewport) || void 0 === Qb || Qb.addEventListener("resize", this.xJ)
      }
      bindMarker(bb) {
        const Lb = this.refs.get(bb);
        if (Lb) return Lb;
        const Qb = Lb => {
          var Yb;
          null === (Yb = this.markers.get(bb)) || void 0 === Yb || Yb.stopObserving(), this.markers.delete(bb), Lb && !this.lG ? (this.markers.set(bb, this.mount(Lb)), this.refs.set(bb, Qb)) : this.refs.delete(bb)
        };
        return this.refs.set(bb, Qb), Qb
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(bb) {
        this.render = bb
      }
      update(bb, Lb, Qb, Yb, Vb) {
        const Hb = this.markers.get(bb);
        Hb && (Hb.target ??= [0, 0, 0], Hb.target[0] = Lb, Hb.target[1] = Qb, Hb.target[2] = Yb, this.place(Hb), this.Ub(Hb, Vb && Math.hypot(Lb - Vb[0], Qb - Vb[1], Yb - Vb[2])))
      }
      toggleClass(bb, Lb, Qb) {
        var Yb;
        null === (Yb = this.markers.get(bb)) || void 0 === Yb || Yb.root.classList.toggle(Lb, Qb)
      }
      dispose() {
        var bb;
        this.lG = !0, window.removeEventListener("resize", this.xJ), null === (bb = window.visualViewport) || void 0 === bb || bb.removeEventListener("resize", this.xJ);
        for (const Lb of this.markers.values()) Lb.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(bb) {
        const {
          render: Lb,
          viewport: Qb
        } = this;
        if (!Lb || !bb.target) return;
        const Yb = (50 - Lb.screenBandPct.y) / 100 * Qb.height,
          Vb = {
            x: bb.halfSize.width + 8,
            top: bb.halfSize.height + 8,
            bottom: bb.halfSize.height + bb.labelsBelow + Yb
          },
          Hb = Lb.projectWorldPosToViewport(bb.target),
          fb = null !== Hb && void 0 !== Hb ? Hb : Lb.projectWorldPosToScreenPos(bb.target),
          mb = (0, rb.b)({
            x: fb.x,
            y: fb.y,
            text: Hb
          }, Vb, Qb);
        (0, Sb.d)(bb.root, Math.round(100 * mb.x) / 100, Math.round(100 * mb.y) / 100)
      }
      Ub(bb, Lb) {
        if (null === Lb) return void(null !== bb.metres && (bb.metres = null, bb.distance.textContent = ""));
        const Qb = Date.now();
        (null === bb.metres || (0, Yb.b)(Lb, bb.metres, bb.metresShownAt)) && (bb.metres = Math.round(Lb), bb.metresShownAt = Qb, bb.distance.textContent = (0, Vb.A)(Hb.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(bb.metres)
        }))
      }
      mount(bb) {
        const Lb = {
            root: bb,
            distance: bb.querySelector(`.${this.classes.distance}`),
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
          Qb = bb.querySelector(`.${this.classes.labels}`),
          Yb = new ResizeObserver((() => {
            Lb.halfSize = {
              width: Math.max(bb.offsetWidth, Qb.offsetWidth) / 2,
              height: bb.offsetHeight / 2
            }, Lb.labelsBelow = Qb.offsetTop + Qb.offsetHeight - bb.offsetHeight, this.place(Lb)
          }));
        return Yb.observe(bb, {
          box: "border-box"
        }), Yb.observe(Qb, {
          box: "border-box"
        }), Lb.stopObserving = () => {
          Yb.disconnect()
        }, Lb
      }
    }
  },
  43236: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => mL
    });
    const Yb = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Vb = Qb(73),
      Hb = Qb(3852),
      Sb = Qb(43241),
      rb = Qb(40555),
      fb = Qb(40210),
      mb = Qb(2169),
      Ab = Qb(30);
    const Fb = {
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
    const wb = 32;

    function Xb(bb, Lb, Qb, Yb) {
      return {
        tag: "line",
        attrs: {
          x1: bb,
          y1: Lb,
          x2: Qb,
          y2: Yb,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Gb(bb) {
      return {
        tag: "circle",
        attrs: {
          cx: wb,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wb,
          r: bb,
          class: "Fill"
        }
      }
    }

    function Tb(bb, Lb) {
      return {
        tag: "path",
        attrs: {
          d: bb,
          "stroke-width": Lb
        }
      }
    }

    function kb(bb, Lb, Qb) {
      return {
        tag: "circle",
        attrs: {
          cx: wb,
          cy: wb,
          r: bb,
          "stroke-width": Lb,
          class: Qb
        }
      }
    }

    function ib(bb, Lb, Qb) {
      return {
        tag: "text",
        attrs: {
          x: bb,
          y: Lb,
          class: "Fill Label"
        },
        text: Qb
      }
    }
    const ab = {
      pistol: bb => [Xb(wb, wb - bb - 5, wb, wb - bb), Xb(wb - bb - 5, wb, wb - bb, wb), Xb(wb + bb, wb, wb + bb + 5, wb), Gb(1.4)],
      rifle: bb => [Xb(wb, wb - bb - 8, wb, wb - bb), Xb(wb, wb + bb, wb, wb + bb + 8), Xb(wb - bb - 8, wb, wb - bb, wb), Xb(wb + bb, wb, wb + bb + 8, wb), Gb(1)],
      smg: bb => {
        const Lb = Math.PI / 2,
          Qb = [];
        for (let Sb = 0; Sb < 4; Sb++) Qb.push((Vb = Sb * Lb + .35, Hb = (Sb + 1) * Lb - .35, Tb(`M${wb+(Yb=6+bb)*Math.cos(Vb)} ${wb+Yb*Math.sin(Vb)} A${Yb} ${Yb} 0 0 1 ${wb+Yb*Math.cos(Hb)} ${wb+Yb*Math.sin(Hb)}`, 2)));
        var Yb, Vb, Hb;
        return [...Qb, Gb(1.4)]
      },
      shotgun: bb => [kb(bb, 3, "Ring Outline"), kb(bb, 1.5, "Ring")],
      marksman: bb => [Tb(`M${26-bb/2} ${39+bb/2} L32 33 L${38+bb/2} ${39+bb/2}`, 2), Xb(14 - bb, wb, 24 - bb, wb, 1.5), Xb(40 + bb, wb, 50 + bb, wb, 1.5), Xb(14 - bb, 30, 14 - bb, 34, 1.5), Xb(50 + bb, 30, 50 + bb, 34, 1.5)],
      machineGun: bb => {
        const Lb = 10 + bb,
          Qb = [];
        for (const [Yb, Vb] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Qb.push(Tb(`M${wb+Yb*Lb} ${wb+Vb*(Lb-5)} L${wb+Yb*Lb} ${wb+Vb*Lb} L${wb+Yb*(Lb-5)} ${wb+Vb*Lb}`, 2));
        return [...Qb, Xb(wb, 28, wb, 36, 1.5), Xb(28, wb, 36, wb, 1.5)]
      },
      launcher: () => [Xb(14, 30, 50, 30, 1.5), Xb(wb, 24, wb, 52, 1.5), Xb(28, 38, 36, 38, 1.5), Xb(29, 44, 35, 44, 1.5), Xb(30, 50, 34, 50, 1.5), ib(38, 40, "100"), ib(37, 46, "200"), Gb(1.4, 30)],
      melee: () => [Tb("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Gb(1.2)],
      throwable: () => [Gb(1.6)]
    };

    function lb(bb) {
      let {
        tag: Lb,
        attrs: Qb,
        text: Yb
      } = bb, Vb = `<${Lb}`;
      for (const [Hb, Sb] of Object.entries(Qb)) Vb += ` ${Hb}="${Sb}"`;
      return void 0 === Yb ? `${Vb}/>` : `${Vb}>${Yb}</${Lb}>`
    }
    class Nb {
      constructor(bb, Lb) {
        this.api = bb, this.localPlayerId = Lb, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = bb => {
          this.element = bb, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, bb && !this.enabled && (bb.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, mb.getRemInPx)()))
        }, this.tokens = [Ab.i.subscribe("aimingOverlay", (bb => {
          this.sniperOverlay = "sniper" === bb
        })), Ab.i.subscribe("mouseState", (bb => {
          let {
            isDown: Lb
          } = bb;
          this.mouseDown = Lb
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      NK(bb) {
        bb !== this.enabled && (this.enabled = bb, this.drawnVisible = null, bb || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(bb, Lb) {
        var Qb, Yb;
        if (!this.enabled) return;
        const {
          api: Vb
        } = this, Hb = Vb.isAlive(this.localPlayerId) && null !== (Qb = null === (Yb = Vb.UHb(this.localPlayerId)) || void 0 === Yb ? void 0 : Yb.name) && void 0 !== Qb ? Qb : null, Sb = (rb = Hb) && Fb[rb] || null;
        var rb;
        if (this.setOwnsCrosshair(null !== Sb), !this.element) return;
        const fb = Vb.getHeldGunInaccuracy(),
          mb = null !== fb,
          Ab = null !== Sb && !this.sniperOverlay && Vb.isCrosshairShown();
        if (Ab !== this.drawnVisible && (this.drawnVisible = Ab, this.element.style.display = Ab ? "block" : "none"), !Ab) return;
        const wb = mb ? function(bb) {
            return "launcher" === bb || "melee" === bb || "throwable" === bb ? "none" : "shotgun" === bb ? "cone" : "offset"
          }(Sb) : "none",
          Xb = null !== fb && void 0 !== fb ? fb : 0;
        "cone" === wb ? this.drawCone(Sb, this.coneRadiusVh(Xb, Lb) * this.gapPerVh, bb) : (this.coneDrawn = !1, this.draw(Sb, "none" === wb ? 2 : this.offsetGap(Xb)));
        const Gb = !mb && this.mouseDown;
        Gb !== this.drawnPressed && (this.drawnPressed = Gb, this.element.classList.toggle("Pressed", Gb))
      }
      dispose() {
        for (const bb of this.tokens) Ab.i.unsubscribe(bb);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(bb, Lb) {
        var Qb, Yb;
        bb !== this.drawnFamily ? (this.drawnFamily = bb, this.drawnGap = Lb, this.element.innerHTML = function(bb, Lb) {
          return `<svg viewBox="0 0 64 64">${ab[bb](Lb).map(lb).join("")}</svg>`
        }(bb, Lb), this.shapes = Array.from(null !== (Qb = null === (Yb = this.element.firstElementChild) || void 0 === Yb ? void 0 : Yb.children) && void 0 !== Qb ? Qb : [])) : Lb !== this.drawnGap && (this.drawnGap = Lb, function(bb, Lb, Qb) {
          const Yb = ab[Lb](Qb);
          for (let Vb = 0; Vb < Yb.length; Vb++)
            for (const [Lb, Qb] of Object.entries(Yb[Vb].attrs)) {
              const Yb = String(Qb);
              bb[Vb].getAttribute(Lb) !== Yb && bb[Vb].setAttribute(Lb, Yb)
            }
        }(this.shapes, bb, Lb))
      }
      drawCone(bb, Lb, Qb) {
        bb === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Lb - this.shownRadius) * (1 - Math.exp(-Qb / 80)) : this.shownRadius = Lb, this.coneDrawn = !0, this.draw(bb, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(bb, Lb) {
        if (!(Lb > 0)) return 1;
        const Qb = bb * rb.f / 2;
        return Math.max(50 * Math.tan(Qb) / Lb, 1)
      }
      offsetGap(bb) {
        const Lb = 2 + ((0, fb.d)(bb) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Lb) / 2)
      }
      setOwnsCrosshair(bb) {
        bb !== this.ownsCrosshair && (this.ownsCrosshair = bb, document.body.classList.toggle("FrontlineCustomCrosshair", bb))
      }
    }
    var sb = Qb(1385),
      xb = Qb.n(sb),
      zb = Qb(40172),
      Pb = Qb(37009),
      gb = Qb(1477),
      Jb = Qb(1804),
      eb = Qb(40198),
      Kb = Qb(43247),
      pb = Qb(42986);
    const Mb = "frontlineHudChanged",
      ob = "frontlineScoreboardChanged";
    class jb {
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
      JF(bb) {
        this.wire = bb, Ab.i.YF(Mb, bb, !0)
      }
      receiveScoreboard(bb) {
        const Lb = "scoreboard" === bb[0] ? (0, pb.c)(bb[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: bb,
          endsAt: Lb
        }, Ab.i.YF(ob, this.scoreboard, !0)
      }
    }
    var Ib = Qb(1569);
    const Eb = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Ob(bb) {
      let {
        className: Lb,
        point: Qb
      } = bb;
      const [Yb, Vb, Hb, Sb, rb, fb] = Qb;
      return (0, Ib.jsxs)("div", {
        className: xb()(Lb, `Owner-${Vb||"None"}`, `Leader-${Sb||"None"}`, {
          Contested: rb,
          Here: fb
        }),
        children: [(0, Ib.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Yb
        }), (0, Ib.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Hb}%`
          }
        })]
      })
    }
    const Bb = (0, Vb.memo)((function(bb) {
        let {
          points: Lb,
          markers: Qb
        } = bb;
        const {
          t: Yb
        } = (0, gb.F)();
        return Lb ? (0, Ib.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Lb.map((bb => {
            const [Lb, , , , , , , Vb] = bb;
            return (0, Ib.jsxs)("div", {
              ref: Qb.points.bindMarker(Lb),
              className: "FrontlinePointMarker",
              children: [(0, Ib.jsx)(Ob, {
                className: "FrontlinePointMarkerTile",
                point: bb
              }), (0, Ib.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Vb && (0, Ib.jsx)("span", {
                  className: xb()("FrontlinePointMarkerHomeTurf", `Team-${Vb}`),
                  children: Yb("frontlineHud:homeTurf", {
                    team: Yb(Eb[Vb])
                  })
                }), (0, Ib.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Lb)
          }))
        }) : null
      })),
      hb = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      tb = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Cb(bb) {
      let {
        hud: Lb,
        crosshair: Qb,
        damage: Yb,
        markers: Vb
      } = bb;
      const Hb = (0, Jb.h)(Mb, Lb.getWire()),
        Sb = (0, Jb.h)(ob, Lb.getScoreboard());
      return (0, Ib.jsxs)(Ib.Fragment, {
        children: [(0, Ib.jsx)(Kb.d, {
          controller: Yb
        }), (0, Ib.jsx)(Bb, {
          points: "scoreboard" === Sb.wire[0] ? Sb.wire[6] : null,
          markers: Vb
        }), (0, Ib.jsx)(ub, {
          view: Sb
        }), (0, Ib.jsx)("div", {
          className: "FrontlineReticle",
          ref: Qb.bindElement
        }), (0, Ib.jsx)(zb.e, {
          children: (0, Ib.jsx)(qb, {
            wire: Hb
          })
        })]
      })
    }
    const qb = (0, Vb.memo)((function(bb) {
        let {
          wire: Lb
        } = bb;
        const {
          t: Qb
        } = (0, gb.F)();
        if ("capture" === Lb[0]) {
          const [, bb, Yb, Vb, Hb, Sb, rb] = Lb, fb = Math.round(Vb / 100 * 24);
          return (0, Ib.jsxs)("div", {
            className: xb()("FrontlinePlate", `Status-${Yb}`, `Leader-${Hb||"None"}`),
            children: [(0, Ib.jsx)(Db, {}), (0, Ib.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Ib.jsx)("span", {
                className: "FrontlineObjective",
                children: bb
              }), (0, Ib.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Ib.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Qb("frontlineHud:objective", {
                    point: bb,
                    friendly: Sb,
                    enemy: rb
                  })
                }), (0, Ib.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Qb(hb[Yb])
                })]
              }), (0, Ib.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Vb).padStart(3, "0"), (0, Ib.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Ib.jsx)(yb, {
              segments: 24,
              lit: fb
            })]
          })
        }
        if ("alert" === Lb[0]) {
          const [, bb, Yb, Vb] = Lb;
          return (0, Ib.jsxs)("div", {
            className: xb()("FrontlinePlate", "FrontlineAlert", `Tone-${Vb}`),
            children: [(0, Ib.jsx)(Db, {}), (0, Ib.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Qb(tb[bb])
            }), (0, Ib.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Yb
            })]
          })
        }
        return null
      })),
      ub = (0, Vb.memo)((function(bb) {
        let {
          view: Lb
        } = bb;
        const {
          t: Qb
        } = (0, gb.F)(), Yb = (0, Vb.useRef)(null), Hb = function(bb, Lb) {
          const [Qb, Yb] = (0, Vb.useState)(!1);
          return (0, Vb.useLayoutEffect)((() => {
            const Lb = bb.current;
            if (!Lb) return;
            const Qb = document.querySelector(`.${Pb.h}`),
              Vb = document.querySelector(`.${Pb.i}`),
              Hb = () => {
                var bb;
                const Hb = Lb.querySelector(".FrontlineTeamTrack"),
                  Sb = (0, mb.getRemInPx)(),
                  rb = Lb.getBoundingClientRect().width - 2 * (null !== (bb = null === Hb || void 0 === Hb ? void 0 : Hb.getBoundingClientRect().width) && void 0 !== bb ? bb : 0),
                  fb = window.innerWidth / 2,
                  Ab = Qb ? Qb.getBoundingClientRect().right : 0,
                  Fb = Vb ? Vb.getBoundingClientRect().left : window.innerWidth,
                  wb = Math.min(fb - Ab, Fb - fb) - Pb.d - rb / 2,
                  Xb = wb < 6 * Sb,
                  Gb = Xb ? (window.innerWidth - rb) / 2 - Pb.d : wb;
                Lb.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Gb,14*Sb)))}px`), Yb(Xb)
              };
            Hb();
            const Sb = new ResizeObserver(Hb);
            for (const bb of [Lb, Qb, Vb]) bb && Sb.observe(bb);
            return window.addEventListener("resize", Hb), () => {
              Sb.disconnect(), window.removeEventListener("resize", Hb)
            }
          }), [bb, Lb]), Qb
        }(Yb, "scoreboard" === Lb.wire[0]);
        if ("scoreboard" !== Lb.wire[0]) return null;
        const [, Sb, rb, fb, Ab, , Fb] = Lb.wire, wb = "Red" === Sb ? "Blue" : "Red";
        return (0, Ib.jsxs)("div", {
          className: xb()("FrontlineScoreboardContainer", {
            Below: Hb
          }),
          children: [(0, Ib.jsxs)("div", {
            ref: Yb,
            className: "FrontlineScoreboard",
            children: [(0, Ib.jsx)(Db, {}), (0, Ib.jsx)(cb, {
              team: Sb,
              tickets: rb,
              goal: Ab,
              side: "Friendly"
            }), (0, Ib.jsx)("div", {
              className: "FrontlinePoints",
              children: Fb.map((bb => (0, Ib.jsx)(Ob, {
                className: "FrontlinePoint",
                point: bb
              }, bb[0])))
            }), (0, Ib.jsx)(cb, {
              team: wb,
              tickets: fb,
              goal: Ab,
              side: "Enemy"
            })]
          }), (0, Ib.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Ib.jsx)(Wb, {
              endsAt: Lb.endsAt
            }), (0, Ib.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Qb("frontlineHud:ticketGoal", {
                goal: Ab
              })
            })]
          })]
        })
      }));

    function cb(bb) {
      let {
        team: Lb,
        tickets: Qb,
        goal: Yb,
        side: Vb
      } = bb;
      const {
        t: Hb
      } = (0, gb.F)(), Sb = String(Qb).padStart(3, "0"), rb = Sb.search(/[1-9]/), fb = -1 === rb ? Sb : Sb.slice(0, rb), mb = Math.min(20, Math.floor(Qb / Yb * 20));
      return (0, Ib.jsxs)("div", {
        className: xb()("FrontlineTeamScore", Vb, `Team-${Lb}`),
        children: [(0, Ib.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Ib.jsx)("span", {
            className: "Lead",
            children: fb
          }), -1 !== rb && Sb.slice(rb)]
        }), (0, Ib.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Ib.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Hb(Eb[Lb])
          }), (0, Ib.jsx)(yb, {
            segments: 20,
            lit: mb
          })]
        })]
      })
    }

    function yb(bb) {
      let {
        segments: Lb,
        lit: Qb
      } = bb;
      return (0, Ib.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Lb
        }, ((bb, Lb) => (0, Ib.jsx)("i", {
          className: xb()({
            Lit: Lb < Qb
          })
        }, Lb)))
      })
    }

    function Wb(bb) {
      let {
        endsAt: Lb
      } = bb;
      const Qb = (0, eb.h)(Lb);
      return (0, Ib.jsx)("div", {
        className: xb()("FrontlineClock", {
          Urgent: Qb <= 60
        }),
        children: (0, eb.c)(Qb)
      })
    }

    function Db() {
      return (0, Ib.jsxs)(Ib.Fragment, {
        children: [(0, Ib.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Ib.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Ub = Qb(43249);
    class Zb {
      constructor(bb) {
        this.hud = bb, this.points = new Ub.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(bb, Lb) {
        this.points.setRender(bb);
        const Qb = this.hud.getScoreboard().wire;
        if ("scoreboard" === Qb[0] && this.points.hasMarkers())
          for (const [Yb, , , , , , Vb] of Qb[6]) Vb && this.points.update(Yb, Vb[0], Vb[1] + 2.5, Vb[2], Lb)
      }
    }
    var nb = Qb(8440),
      vb = Qb(4332);
    const Rb = "frontlineRoundEndChanged";
    class db {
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
      JF(bb) {
        const Lb = "roundEnd" === bb[0] ? performance.now() + bb[5] : 0;
        this.view = {
          wire: bb,
          key: this.view.key + 1,
          endsAt: Lb
        }, Ab.i.YF(Rb, this.view, !0)
      }
    }
    var bL = Qb(3588);
    const LL = (0, Vb.lazy)((() => (0, vb.d)(Promise.all([Qb.e(300), Qb.e(249)]).then((() => Qb(57384))), (bb => bb.FrontlineMvpLineup)))),
      QL = [4800, 4e3, 3200],
      YL = [1, 0, 2],
      VL = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      HL = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function SL(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, Jb.h)(Rb, Lb.getView()),
        Yb = (0, eb.g)(Qb.endsAt);
      return "roundEnd" !== Qb.wire[0] || 1e3 * Yb < -2e3 ? null : (0, Ib.jsx)(rL, {
        wire: Qb.wire,
        secondsLeft: Math.max(0, Math.ceil(Yb))
      }, Qb.key)
    }
    const rL = (0, Vb.memo)((function(bb) {
      let {
        wire: Lb,
        secondsLeft: Qb
      } = bb;
      const {
        t: Hb
      } = (0, gb.F)();
      (0, Vb.useEffect)((() => (0, bL.g)()), []);
      const [, Sb, rb, fb, mb, , Ab, Fb] = Lb, wb = (0, Vb.useMemo)((() => YL.filter((bb => bb < Fb.length))), [Fb]), Xb = (0, Vb.useMemo)((() => wb.map((bb => {
        const [, , , , , Lb, Qb] = Fb[bb];
        return {
          cosmetics: Yb.map(((bb, Qb) => [bb, Lb[Qb]])),
          size: 0 === bb ? 1.15 : .85,
          heldGun: {
            name: Qb,
            aimed: 0 === bb
          },
          showAfterMs: QL[bb]
        }
      }))), [Fb, wb]);
      return (0, Ib.jsxs)("div", {
        className: xb()("FrontlineRoundEnd", `Result-${Sb}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Ib.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Ib.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Ib.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Ib.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Ib.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Gb = Hb(VL[Sb]), /\p{Script=Arabic}/u.test(Gb) ? [Gb] : (0, nb.e)(Gb)).map(((bb, Lb) => (0, Ib.jsx)("span", {
              style: {
                "--letter": Lb
              },
              children: bb
            }, Lb)))]
          }), (0, Ib.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [rb && "victory" === Sb && (0, Ib.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Hb("frontlineRoundEnd:comeback")
            }), (0, Ib.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Ib.jsx)("b", {
                className: "Friendly",
                children: fb
              }), " \u2013 ", (0, Ib.jsx)("b", {
                className: "Enemy",
                children: mb
              })]
            })]
          })]
        }), wb.length > 0 && (0, Ib.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": wb.length
          },
          children: [(0, Ib.jsx)(Vb.Suspense, {
            fallback: null,
            children: (0, Ib.jsx)(LL, {
              className: "FrontlineRoundEndLineup",
              players: Xb
            })
          }), wb.map((bb => (0, Ib.jsx)(fL, {
            mvp: Fb[bb],
            place: bb
          }, bb)))]
        }), (0, Ib.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Hb("frontlineRoundEnd:nextFront", {
            map: Ab,
            seconds: String(Qb)
          })
        })]
      });
      var Gb
    }));

    function fL(bb) {
      let {
        mvp: Lb,
        place: Qb
      } = bb;
      const {
        t: Yb
      } = (0, gb.F)(), [Vb, Hb, Sb, rb, fb] = Lb, [mb, Ab] = Yb(function(bb, Lb) {
        return 1 === Lb && "damage" !== bb ? `frontlineRoundEnd:${bb}One` : `frontlineRoundEnd:${bb}`
      }(Sb, rb), {
        name: "\0",
        count: rb.toLocaleString()
      }).split("\0");
      return (0, Ib.jsxs)("div", {
        className: xb()("FrontlineMvpCard", `Place-${Qb+1}`, `Team-${Hb}`),
        style: {
          "--revealMs": `${QL[Qb]}ms`
        },
        children: [(0, Ib.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Ib.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Ib.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Yb(HL[Qb])
        }), (0, Ib.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [mb, (0, Ib.jsx)("span", {
            className: "FrontlineMvpName",
            children: Vb
          }), Ab]
        }), (0, Ib.jsx)("div", {
          className: "FrontlineMvpKit",
          children: fb
        })]
      })
    }
    const mL = function(bb, Lb, Qb, Yb) {
      let {
        localPlayerId: rb
      } = Yb;
      const fb = new jb,
        mb = new db;
      let Ab = null,
        Fb = null,
        wb = null,
        Xb = null,
        Gb = null,
        Tb = [!1, !1];
      const kb = () => {
        var bb, Lb;
        const [Qb, Yb] = Tb;
        null === (bb = Fb) || void 0 === bb || bb.NK(!Qb), null === (Lb = wb) || void 0 === Lb || Lb.NK(!Yb)
      };
      return {
        onCreate: bb => {
          Ab = bb, Fb = new Nb(bb, rb), wb = new Sb.e(bb, rb), Xb = new Zb(fb), kb(), Gb = (0, Hb.J)((0, Vb.createElement)(Vb.Fragment, null, (0, Vb.createElement)(Cb, {
            hud: fb,
            crosshair: Fb,
            damage: wb,
            markers: Xb
          }), (0, Vb.createElement)(SL, {
            controller: mb
          })))
        },
        onClose: () => {
          var bb, Lb, Qb, Yb;
          null === (bb = Gb) || void 0 === bb || bb(), null === (Lb = Fb) || void 0 === Lb || Lb.dispose(), Fb = null, null === (Qb = wb) || void 0 === Qb || Qb.dispose(), wb = null, null === (Yb = Xb) || void 0 === Yb || Yb.points.dispose(), Xb = null, Ab = null
        },
        onAfterRender: (bb, Lb) => {
          var Qb, Yb, Vb, Hb, Sb;
          null === (Qb = Fb) || void 0 === Qb || Qb.frame(bb, Lb.tanHalfFovY), null === (Yb = wb) || void 0 === Yb || Yb.frame(Lb.cameraHeading), null === (Vb = Xb) || void 0 === Vb || Vb.frame(Lb, null !== (Hb = null === (Sb = Ab) || void 0 === Sb ? void 0 : Sb.getPositionView(rb)) && void 0 !== Hb ? Hb : null)
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          "frontlineHud" === bb ? fb.JF(Lb) : "frontlineScoreboard" === bb ? fb.receiveScoreboard(Lb) : "frontlineRoundEnd" === bb ? mb.JF(Lb) : "frontlinePrefs" === bb && (Tb = Lb, kb())
        }
      }
    }
  },
  43247: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(1569);
    const Hb = (0, Yb.memo)((function(bb) {
      let {
        controller: Lb
      } = bb;
      return (0, Vb.jsxs)("div", {
        className: "DamageFeedback",
        ref: Lb.bindElement,
        children: [(0, Vb.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Vb.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Vb.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43241: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb
    });
    var Yb = Qb(3830),
      Vb = Qb(30);
    const Hb = "DamageFeedbackArcsShown",
      Sb = .45,
      rb = .2;
    class fb {
      constructor(bb, Lb) {
        let {
          arcs: Qb = !0,
          edgeGlow: Yb = !0,
          lowHealthShade: Hb = !0,
          enabled: Sb = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = bb, this.localPlayerId = Lb, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.hb = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = bb => {
          var Lb, Qb;
          this.clearHits(), this.root = bb, this.lowLayer = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.querySelector(".DamageFeedbackLow")) && void 0 !== Lb ? Lb : null, this.arcLayer = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.querySelector(".DamageFeedbackArcs")) && void 0 !== Qb ? Qb : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Qb,
          edgeGlow: Yb,
          lowHealthShade: Hb
        }, this.enabled = Sb, this.token = Vb.i.subscribe("damagedByOtherPlayer", (bb => {
          let {
            direction: Lb,
            Ob: Qb
          } = bb;
          this.onHurt(Lb, Qb)
        })), this.syncHealth(), this.showCustomDamage()
      }
      NK(bb) {
        bb !== this.enabled && (this.enabled = bb, this.showCustomDamage(), bb || this.clearHits(), this.showRoot())
      }
      frame(bb) {
        this.syncHealth(), this.cameraHeading = bb;
        for (const Lb of this.arcs) this.drawArcAngle(Lb)
      }
      dispose() {
        Vb.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Hb)
      }
      showCustomDamage() {
        document.body.classList.toggle(Hb, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var bb;
        const Lb = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Qb = null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.watchingId) && void 0 !== bb ? bb : null;
        Qb !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Qb);
        const Vb = (0, Yb.f)(Lb, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Hb = (0, Yb.f)(Lb, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Sb = (0, Yb.f)(Lb, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Vb, this.readHealth) && Object.is(Hb, this.readShield) && Object.is(Sb, this.readMaxHealth)) return;
        if (this.readHealth = Vb, this.readShield = Hb, this.readMaxHealth = Sb, null === Vb || void 0 === Vb || !Sb) return this.lastHealthPool = null, this.maxHealth = null, this.hb = 1, this.dead = !1, void this.drawLow();
        const rb = Vb + (null !== Hb && void 0 !== Hb ? Hb : 0);
        if (null !== this.lastHealthPool && rb < this.lastHealthPool) {
          const bb = performance.now(),
            Lb = (this.lastHealthPool - rb) / Sb;
          this.lastDrop = bb - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Lb,
            at: this.lastDrop.at
          } : {
            frac: Lb,
            at: bb
          }
        }
        this.dead = Vb <= 0, this.dead && this.clearHits(), this.lastHealthPool = rb, this.maxHealth = Sb, this.hb = Vb > 0 ? Vb / Sb : 1, this.drawLow()
      }
      onHurt(bb, Lb) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Qb = Math.min(1, this.takeDamageFrac(Lb) / .3);
        null !== bb && this.parts.arcs && this.showArc(bb, Qb), this.parts.edgeGlow && this.flashEdge(null === bb ? null : bb - this.cameraHeading, .4 + .6 * Qb)
      }
      takeDamageFrac(bb) {
        if (void 0 !== bb && this.maxHealth) return bb / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Lb
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Lb
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const bb = Ab((Sb - this.hb) / .25),
          Lb = Ab((rb - this.hb) / .15000000000000002),
          Qb = this.hb < Sb;
        this.lowLayer.classList.toggle("Active", Qb), this.lowLayer.classList.toggle("Critical", this.hb < rb), this.lowLayer.style.opacity = String(Qb ? .55 + .3 * bb + .15 * Lb : 0)
      }
      showArc(bb, Lb) {
        var Qb, Yb;
        if (!this.arcLayer) return;
        let Vb = this.arcs.find((Lb => mb(Lb.direction, bb) < .6));
        if (!Vb) {
          const Lb = document.createElement("div");
          Lb.className = "DamageFeedbackArc", Lb.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Lb), Vb = {
            element: Lb,
            direction: bb,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Vb)
        }
        Vb.direction = bb, this.drawArcAngle(Vb);
        const Hb = Vb.fade ? Number(getComputedStyle(Vb.element).opacity) : 0;
        null === (Qb = Vb.fade) || void 0 === Qb || Qb.cancel(), null === (Yb = Vb.pop) || void 0 === Yb || Yb.cancel(), Vb.element.style.opacity = "1";
        const Sb = Vb.element.animate([{
          opacity: Hb
        }, {
          opacity: 1
        }], 144);
        Vb.fade = Sb, Vb.pop = Vb.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Lb
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const rb = Vb;
        Sb.onfinish = () => {
          if (rb.fade !== Sb) return;
          const bb = rb.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          bb.startTime = Sb.startTime, rb.fade = bb, bb.onfinish = () => {
            rb.fade === bb && (rb.element.remove(), Fb(this.arcs, rb))
          }
        }
      }
      drawArcAngle(bb) {
        const Lb = bb.direction - this.cameraHeading;
        (null === bb.drawnAngle || Math.abs(Lb - bb.drawnAngle) > .005) && (bb.drawnAngle = Lb, bb.element.style.rotate = `${Lb}rad`)
      }
      flashEdge(bb, Lb) {
        var Qb, Yb, Vb;
        if (!this.root) return;
        let Hb = this.flashes.find((Lb => null === Lb.angle || null === bb ? Lb.angle === bb : mb(Lb.angle, bb) < .5));
        if (!Hb) {
          const Lb = document.createElement("div");
          Lb.className = "DamageFeedbackFlash";
          const Qb = Lb.appendChild(document.createElement("div"));
          Qb.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Lb, this.arcLayer), Hb = {
            element: Lb,
            glow: Qb,
            angle: bb,
            level: 0,
            animation: null
          }, this.flashes.push(Hb)
        }
        const Sb = null === (Qb = Hb.animation) || void 0 === Qb || null === (Yb = Qb.effect) || void 0 === Yb ? void 0 : Yb.getComputedTiming().progress,
          rb = null === Sb || void 0 === Sb ? 0 : Hb.level * (1 - Sb);
        Hb.level = Math.min(1, Math.max(Lb, rb + .6 * Lb)), Hb.angle = bb;
        const {
          x: fb,
          y: Ab,
          rx: wb,
          ry: Xb
        } = function(bb, Lb) {
          const Qb = window.innerWidth,
            Yb = window.innerHeight;
          if (null === bb) return {
            x: Qb / 2,
            y: Yb / 2,
            rx: 0,
            ry: 0
          };
          const Vb = Math.sin(bb),
            Hb = -Math.cos(bb),
            Sb = Qb / 2 / Math.max(1e-6, Math.abs(Vb)),
            rb = Yb / 2 / Math.max(1e-6, Math.abs(Hb)),
            fb = Math.min(Sb, rb),
            mb = Math.round(Qb / 2 + Vb * fb),
            Ab = Math.round(Yb / 2 + Hb * fb),
            Fb = Yb / 100 * (.85 + .25 * Lb),
            wb = Sb <= rb,
            Xb = Math.round((wb ? 30 : 74) * Fb),
            Gb = Math.round((wb ? 58 : 26) * Fb);
          return {
            x: mb,
            y: Ab,
            rx: Xb,
            ry: Gb
          }
        }(bb, Hb.level), {
          style: Gb
        } = Hb.glow;
        Hb.glow.classList.toggle("Everywhere", null === bb), Gb.setProperty("--glowX", `${fb}px`), Gb.setProperty("--glowY", `${Ab}px`), Gb.setProperty("--glowRx", `${wb}px`), Gb.setProperty("--glowRy", `${Xb}px`), Hb.element.style.transformOrigin = `${fb}px ${Ab}px`, null === (Vb = Hb.animation) || void 0 === Vb || Vb.cancel();
        const Tb = Hb.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Hb.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Hb.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Hb.level
        });
        Hb.animation = Tb;
        const kb = Hb;
        Tb.onfinish = () => {
          kb.animation === Tb && (kb.element.remove(), Fb(this.flashes, kb))
        }
      }
      clearHits() {
        for (const Yb of this.arcs) {
          var bb, Lb;
          null === (bb = Yb.fade) || void 0 === bb || bb.cancel(), Yb.fade = null, null === (Lb = Yb.pop) || void 0 === Lb || Lb.cancel(), Yb.element.remove()
        }
        this.arcs.length = 0;
        for (const Yb of this.flashes) {
          var Qb;
          null === (Qb = Yb.animation) || void 0 === Qb || Qb.cancel(), Yb.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function mb(bb, Lb) {
      return Math.abs(Math.atan2(Math.sin(bb - Lb), Math.cos(bb - Lb)))
    }

    function Ab(bb) {
      return Math.max(0, Math.min(1, bb))
    }

    function Fb(bb, Lb) {
      const Qb = bb.indexOf(Lb); - 1 !== Qb && bb.splice(Qb, 1)
    }
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  },
  8440: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    const Yb = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Vb(bb) {
      return null === Yb ? Array.from(bb) : Array.from(Yb.segment(bb), (bb => {
        let {
          segment: Lb
        } = bb;
        return Lb
      }))
    }
  },
  42103: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      h: () => Hb
    });
    const Yb = new WeakMap;

    function Vb(bb) {
      let Lb = Yb.get(bb);
      return Lb || (Lb = {
        hidden: bb.hidden,
        x: NaN,
        y: NaN
      }, Yb.set(bb, Lb)), Lb
    }

    function Hb(bb, Lb) {
      const Qb = Vb(bb);
      Qb.hidden !== Lb && (Qb.hidden = Lb, bb.hidden = Lb)
    }

    function Sb(bb, Lb, Qb) {
      const Yb = Vb(bb);
      Yb.x === Lb && Yb.y === Qb || (Yb.x = Lb, Yb.y = Qb, bb.style.translate = `${Lb}vw ${Qb}vh`)
    }
  },
  40584: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    const Yb = {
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
for (const bb in modules) Object.freeze(modules[bb]);