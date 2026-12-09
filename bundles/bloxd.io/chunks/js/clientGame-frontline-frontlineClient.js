export const id = 20;
export const ids = [20];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  37614: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => et,
      i: () => kt,
      k: () => mt,
      o: () => Tt,
      r: () => ot
    });
    var Lt = ht(64),
      Rt = ht(4547),
      At = ht(4079),
      bt = ht(26),
      Ut = ht(6046);
    const Gt = 8,
      et = "InGameHeaderContainer",
      kt = "TopRightElements",
      mt = "TopRightAlerts";

    function Tt(tt) {
      const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const pt = document.querySelector(`.${et}`),
          ht = document.querySelector(`.${kt}`),
          Lt = () => {
            const Lt = tt.getBoundingClientRect(),
              Rt = pt ? pt.getBoundingClientRect().right : 0,
              bt = ht ? ht.getBoundingClientRect().left : window.innerWidth,
              Ut = Lt.left < Rt + Gt,
              et = Lt.right > bt - Gt;
            At(Ut || et)
          };
        Lt();
        const Rt = new ResizeObserver(Lt);
        return Rt.observe(tt), pt && Rt.observe(pt), ht && Rt.observe(ht), () => {
          Rt.disconnect()
        }
      }), [tt, pt]), ht
    }
    const Ot = `.InGameUi .${et}`,
      rt = [Ot, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ft = `.InGameUi .${kt}`,
      Kt = `${ft} .${Ut.c}`,
      it = 1e3,
      qt = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ut, et] = (0, Lt.useState)(qt), kt = (0, Lt.useRef)(null);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const Lt = new ResizeObserver((() => {
          It()
        }));
        Lt.observe(tt), pt && pt !== tt && Lt.observe(pt);
        let Ut = [],
          Tt = null;

        function qt(tt, pt, ht) {
          et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
            top: tt,
            bottom: pt,
            belowToasts: ht
          }))
        }

        function ot(tt) {
          var ht, Lt;
          const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
          return Math.ceil(tt + Gt / 2) - Math.round(Rt)
        }

        function It() {
          var pt;
          const At = tt.getBoundingClientRect(),
            bt = Math.ceil(At.bottom),
            et = function() {
              var tt, pt;
              const ht = rt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              Tt = Rt ? document.querySelector(Kt) : null;
              const At = null === (tt = Tt) || void 0 === tt ? void 0 : tt.closest(ft),
                bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
                Gt = Tt && At && bt ? [...ht, Tt, At, bt] : ht;
              for (const Rt of Gt) Ut.includes(Rt) || Lt.observe(Rt);
              for (const Rt of Ut) Gt.includes(Rt) || Lt.unobserve(Rt);
              return Ut = Gt, ht
            }(),
            kt = function(tt) {
              if (!Tt) return null;
              const pt = Tt.getBoundingClientRect();
              return pt.height <= 0 ? null : Array.from(Tt.querySelectorAll(".NotificationToast")).some((pt => {
                const ht = pt.getBoundingClientRect();
                return ht.width > 0 && tt.left < ht.right + Gt && tt.right > ht.left - Gt
              })) ? ot(pt.bottom) : null
            }(At),
            it = et.filter((tt => {
              const pt = tt.getBoundingClientRect();
              return pt.width > 0 && pt.height > 0 && At.left < pt.right + Gt && At.right > pt.left - Gt
            }));
          if (0 === it.length && !ht) return void qt(null, bt, kt);
          const It = et.find((tt => tt.matches(Ot)));
          qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
        }
        kt.current = It;
        const Qt = setInterval(It, it);
        It(), window.addEventListener("resize", It);
        const Yt = (0, bt.o)(At.f, It);
        return () => {
          kt.current = null, Lt.disconnect(), clearInterval(Qt), window.removeEventListener("resize", It), Yt()
        }
      }), [tt, pt, ht, Rt]), (0, Lt.useLayoutEffect)((() => {
        var tt;
        null === (tt = kt.current) || void 0 === tt || tt.call(kt)
      }), [Ut.top, Ut.belowToasts]), Ut
    }
  },
  40803: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      i: () => Rt,
      l: () => At
    });
    var Lt = ht(64);

    function Rt(tt) {
      return Ut(tt, Gt)
    }

    function At(tt) {
      return Ut(tt, et)
    }

    function bt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Ut(tt, pt) {
      const [, ht] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (0 === tt) return;
        const Lt = window.setInterval((() => {
          const Lt = pt(tt);
          ht((pt => (null === pt || void 0 === pt ? void 0 : pt.endsAt) === tt && pt.value === Lt ? pt : {
            endsAt: tt,
            value: Lt
          }))
        }), 250);
        return () => {
          window.clearInterval(Lt)
        }
      }), [tt, pt]), pt(tt)
    }

    function Gt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function et(tt) {
      return Math.max(0, Math.ceil(Gt(tt)))
    }
  },
  40846: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    const Lt = [{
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

    function Rt(tt, pt, ht) {
      const Rt = Math.abs(tt - pt),
        At = Date.now() - ht;
      for (const bt of Lt)
        if (tt < bt.maxDist) return Rt >= bt.hardUpdateDist || At > bt.timeBetweenSoftChecks && Rt >= bt.softUpdateDist;
      return !1
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  42778: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      var Lt;
      const {
        width: Rt,
        height: At
      } = ht, bt = null !== (Lt = tt.text) && void 0 !== Lt ? Lt : tt, Ut = (bt.x / 100 - .5) * Rt, Gt = (bt.y / 100 - .5) * At, et = Rt / 2 - pt.x;
      if (null !== tt.text && Math.abs(Ut) <= et && Gt >= pt.top - At / 2 && Gt <= At / 2 - pt.bottom) return {
        x: bt.x,
        y: bt.y
      };
      const kt = Math.min(0 === Ut ? 1 / 0 : et / Math.abs(Ut), Gt > 0 ? (At / 2 - pt.bottom) / Gt : Gt < 0 ? (pt.top - At / 2) / Gt : 1 / 0);
      return !Number.isFinite(kt) || kt < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Ut * kt / Rt * 100,
        y: 50 + Gt * kt / At * 100
      }
    }
    ht.d(pt, {
      c: () => Lt
    })
  },
  43669: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt
    });
    const Lt = 1e3;

    function Rt(tt, pt) {
      const ht = performance.now() + tt;
      return 0 !== pt && Math.abs(ht - pt) < Lt ? pt : ht
    }
  },
  43918: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt
    });
    var Lt = ht(40846),
      Rt = ht(1418),
      At = ht(1460),
      bt = ht(42711),
      Ut = ht(42778);
    class Gt {
      constructor(tt, pt) {
        var ht;
        this.classes = tt, this.distanceKey = pt, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Wr = !1, this.FY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.FY), null === (ht = window.visualViewport) || void 0 === ht || ht.addEventListener("resize", this.FY)
      }
      bindMarker(tt) {
        const pt = this.refs.get(tt);
        if (pt) return pt;
        const ht = pt => {
          var Lt;
          null === (Lt = this.markers.get(tt)) || void 0 === Lt || Lt.stopObserving(), this.markers.delete(tt), pt && !this.Wr ? (this.markers.set(tt, this.mount(pt)), this.refs.set(tt, ht)) : this.refs.delete(tt)
        };
        return this.refs.set(tt, ht), ht
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(tt) {
        this.render = tt
      }
      update(tt, pt, ht, Lt, Rt) {
        const At = this.markers.get(tt);
        At && (At.target ??= [0, 0, 0], At.target[0] = pt, At.target[1] = ht, At.target[2] = Lt, this.place(At), this.pp(At, Rt && Math.hypot(pt - Rt[0], ht - Rt[1], Lt - Rt[2])))
      }
      toggleClass(tt, pt, ht) {
        var Lt;
        null === (Lt = this.markers.get(tt)) || void 0 === Lt || Lt.root.classList.toggle(pt, ht)
      }
      dispose() {
        var tt;
        this.Wr = !0, window.removeEventListener("resize", this.FY), null === (tt = window.visualViewport) || void 0 === tt || tt.removeEventListener("resize", this.FY);
        for (const pt of this.markers.values()) pt.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(tt) {
        const {
          render: pt,
          viewport: ht
        } = this;
        if (!pt || !tt.target) return;
        const Lt = (50 - pt.screenBandPct.y) / 100 * ht.height,
          Rt = {
            x: tt.halfSize.width + 8,
            top: tt.halfSize.height + 8,
            bottom: tt.halfSize.height + tt.labelsBelow + Lt
          },
          At = pt.projectWorldPosToViewport(tt.target),
          Gt = null !== At && void 0 !== At ? At : pt.projectWorldPosToScreenPos(tt.target),
          et = (0, Ut.c)({
            x: Gt.x,
            y: Gt.y,
            text: At
          }, Rt, ht);
        (0, bt.d)(tt.root, Math.round(100 * et.x) / 100, Math.round(100 * et.y) / 100)
      }
      pp(tt, pt) {
        if (null === pt) return void(null !== tt.metres && (tt.metres = null, tt.LO.textContent = ""));
        const ht = Date.now();
        (null === tt.metres || (0, Lt.c)(pt, tt.metres, tt.metresShownAt)) && (tt.metres = Math.round(pt), tt.metresShownAt = ht, tt.LO.textContent = (0, Rt.w)(At.f.get().getCurrentLanguageCode(), this.distanceKey, {
          LO: String(tt.metres)
        }))
      }
      mount(tt) {
        const pt = {
            root: tt,
            LO: tt.querySelector(`.${this.classes.LO}`),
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
          ht = tt.querySelector(`.${this.classes.labels}`),
          Lt = new ResizeObserver((() => {
            pt.halfSize = {
              width: Math.max(tt.offsetWidth, ht.offsetWidth) / 2,
              height: tt.offsetHeight / 2
            }, pt.labelsBelow = ht.offsetTop + ht.offsetHeight - tt.offsetHeight, this.place(pt)
          }));
        return Lt.observe(tt, {
          box: "border-box"
        }), Lt.observe(ht, {
          box: "border-box"
        }), pt.stopObserving = () => {
          Lt.disconnect()
        }, pt
      }
    }
  },
  43905: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => kp
    });
    const Lt = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Rt = ht(64),
      At = ht(3981),
      bt = ht(43910),
      Ut = ht(41157),
      Gt = ht(40813),
      et = ht(2169),
      kt = ht(26);
    const mt = {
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
    const Tt = 32;

    function Ot(tt, pt, ht, Lt) {
      return {
        tag: "line",
        attrs: {
          x1: tt,
          y1: pt,
          x2: ht,
          y2: Lt,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function rt(tt) {
      return {
        tag: "circle",
        attrs: {
          cx: Tt,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tt,
          r: tt,
          class: "Fill"
        }
      }
    }

    function ft(tt, pt) {
      return {
        tag: "path",
        attrs: {
          d: tt,
          "stroke-width": pt
        }
      }
    }

    function Kt(tt, pt, ht) {
      return {
        tag: "circle",
        attrs: {
          cx: Tt,
          cy: Tt,
          r: tt,
          "stroke-width": pt,
          class: ht
        }
      }
    }

    function it(tt, pt, ht) {
      return {
        tag: "text",
        attrs: {
          x: tt,
          y: pt,
          class: "Fill Label"
        },
        text: ht
      }
    }
    const qt = {
      pistol: tt => [Ot(Tt, Tt - tt - 5, Tt, Tt - tt), Ot(Tt - tt - 5, Tt, Tt - tt, Tt), Ot(Tt + tt, Tt, Tt + tt + 5, Tt), rt(1.4)],
      rifle: tt => [Ot(Tt, Tt - tt - 8, Tt, Tt - tt), Ot(Tt, Tt + tt, Tt, Tt + tt + 8), Ot(Tt - tt - 8, Tt, Tt - tt, Tt), Ot(Tt + tt, Tt, Tt + tt + 8, Tt), rt(1)],
      smg: tt => {
        const pt = Math.PI / 2,
          ht = [];
        for (let bt = 0; bt < 4; bt++) ht.push((Rt = bt * pt + .35, At = (bt + 1) * pt - .35, ft(`M${Tt+(Lt=6+tt)*Math.cos(Rt)} ${Tt+Lt*Math.sin(Rt)} A${Lt} ${Lt} 0 0 1 ${Tt+Lt*Math.cos(At)} ${Tt+Lt*Math.sin(At)}`, 2)));
        var Lt, Rt, At;
        return [...ht, rt(1.4)]
      },
      shotgun: tt => [Kt(tt, 3, "Ring Outline"), Kt(tt, 1.5, "Ring")],
      marksman: tt => [ft(`M${26-tt/2} ${39+tt/2} L32 33 L${38+tt/2} ${39+tt/2}`, 2), Ot(14 - tt, Tt, 24 - tt, Tt, 1.5), Ot(40 + tt, Tt, 50 + tt, Tt, 1.5), Ot(14 - tt, 30, 14 - tt, 34, 1.5), Ot(50 + tt, 30, 50 + tt, 34, 1.5)],
      machineGun: tt => {
        const pt = 10 + tt,
          ht = [];
        for (const [Lt, Rt] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) ht.push(ft(`M${Tt+Lt*pt} ${Tt+Rt*(pt-5)} L${Tt+Lt*pt} ${Tt+Rt*pt} L${Tt+Lt*(pt-5)} ${Tt+Rt*pt}`, 2));
        return [...ht, Ot(Tt, 28, Tt, 36, 1.5), Ot(28, Tt, 36, Tt, 1.5)]
      },
      launcher: () => [Ot(14, 30, 50, 30, 1.5), Ot(Tt, 24, Tt, 52, 1.5), Ot(28, 38, 36, 38, 1.5), Ot(29, 44, 35, 44, 1.5), Ot(30, 50, 34, 50, 1.5), it(38, 40, "100"), it(37, 46, "200"), rt(1.4, 30)],
      melee: () => [ft("M32 26 L38 32 L32 38 L26 32 Z", 1.5), rt(1.2)],
      throwable: () => [rt(1.6)]
    };

    function ot(tt) {
      let {
        tag: pt,
        attrs: ht,
        text: Lt
      } = tt, Rt = `<${pt}`;
      for (const [At, bt] of Object.entries(ht)) Rt += ` ${At}="${bt}"`;
      return void 0 === Lt ? `${Rt}/>` : `${Rt}>${Lt}</${pt}>`
    }
    class It {
      constructor(tt, pt) {
        this.api = tt, this.localPlayerId = pt, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = tt => {
          this.element = tt, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, tt && !this.enabled && (tt.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, et.getRemInPx)()))
        }, this.tokens = [kt.m.subscribe("aimingOverlay", (tt => {
          this.sniperOverlay = "sniper" === tt
        })), kt.m.subscribe("mouseState", (tt => {
          let {
            isDown: pt
          } = tt;
          this.mouseDown = pt
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      RD(tt) {
        tt !== this.enabled && (this.enabled = tt, this.drawnVisible = null, tt || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(tt, pt) {
        var ht, Lt;
        if (!this.enabled) return;
        const {
          api: Rt
        } = this, At = Rt.isAlive(this.localPlayerId) && null !== (ht = null === (Lt = Rt.oAt(this.localPlayerId)) || void 0 === Lt ? void 0 : Lt.name) && void 0 !== ht ? ht : null, bt = (Ut = At) && mt[Ut] || null;
        var Ut;
        if (this.setOwnsCrosshair(null !== bt), !this.element) return;
        const Gt = Rt.getHeldGunInaccuracy(),
          et = null !== Gt,
          kt = null !== bt && !this.sniperOverlay && Rt.isCrosshairShown();
        if (kt !== this.drawnVisible && (this.drawnVisible = kt, this.element.style.display = kt ? "block" : "none"), !kt) return;
        const Tt = et ? function(tt) {
            return "launcher" === tt || "melee" === tt || "throwable" === tt ? "none" : "shotgun" === tt ? "cone" : "offset"
          }(bt) : "none",
          Ot = null !== Gt && void 0 !== Gt ? Gt : 0;
        "cone" === Tt ? this.drawCone(bt, this.coneRadiusVh(Ot, pt) * this.gapPerVh, tt) : (this.coneDrawn = !1, this.draw(bt, "none" === Tt ? 2 : this.offsetGap(Ot)));
        const rt = !et && this.mouseDown;
        rt !== this.drawnPressed && (this.drawnPressed = rt, this.element.classList.toggle("Pressed", rt))
      }
      dispose() {
        for (const tt of this.tokens) kt.m.unsubscribe(tt);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(tt, pt) {
        var ht, Lt;
        tt !== this.drawnFamily ? (this.drawnFamily = tt, this.drawnGap = pt, this.element.innerHTML = function(tt, pt) {
          return `<svg viewBox="0 0 64 64">${qt[tt](pt).map(ot).join("")}</svg>`
        }(tt, pt), this.shapes = Array.from(null !== (ht = null === (Lt = this.element.firstElementChild) || void 0 === Lt ? void 0 : Lt.children) && void 0 !== ht ? ht : [])) : pt !== this.drawnGap && (this.drawnGap = pt, function(tt, pt, ht) {
          const Lt = qt[pt](ht);
          for (let Rt = 0; Rt < Lt.length; Rt++)
            for (const [pt, ht] of Object.entries(Lt[Rt].attrs)) {
              const Lt = String(ht);
              tt[Rt].getAttribute(pt) !== Lt && tt[Rt].setAttribute(pt, Lt)
            }
        }(this.shapes, tt, pt))
      }
      drawCone(tt, pt, ht) {
        tt === this.drawnFamily && this.coneDrawn ? this.shownRadius += (pt - this.shownRadius) * (1 - Math.exp(-ht / 80)) : this.shownRadius = pt, this.coneDrawn = !0, this.draw(tt, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(tt, pt) {
        if (!(pt > 0)) return 1;
        const ht = tt * Ut.i / 2;
        return Math.max(50 * Math.tan(ht) / pt, 1)
      }
      offsetGap(tt) {
        const pt = 2 + ((0, Gt.f)(tt) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * pt) / 2)
      }
      setOwnsCrosshair(tt) {
        tt !== this.ownsCrosshair && (this.ownsCrosshair = tt, document.body.classList.toggle("FrontlineCustomCrosshair", tt))
      }
    }
    var Qt = ht(1330),
      Yt = ht.n(Qt),
      Bt = ht(40774),
      Dt = ht(37614),
      Mt = ht(1418),
      Ct = ht(1760),
      jt = ht(40803),
      lt = ht(43914),
      Xt = ht(43669);
    const st = "frontlineHudChanged",
      dt = "frontlineScoreboardChanged";
    class Wt {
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
      dm(tt) {
        this.wire = tt, kt.m.bm(st, tt, !0)
      }
      receiveScoreboard(tt) {
        const pt = "scoreboard" === tt[0] ? (0, Xt.e)(tt[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: tt,
          endsAt: pt
        }, kt.m.bm(dt, this.scoreboard, !0)
      }
    }
    var ut = ht(1504);
    const Pt = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function gt(tt) {
      let {
        className: pt,
        point: ht
      } = tt;
      const [Lt, Rt, At, bt, Ut, Gt] = ht;
      return (0, ut.jsxs)("div", {
        className: Yt()(pt, `Owner-${Rt||"None"}`, `Leader-${bt||"None"}`, {
          Contested: Ut,
          Here: Gt
        }),
        children: [(0, ut.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Lt
        }), (0, ut.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${At}%`
          }
        })]
      })
    }
    const Ft = (0, Rt.memo)((function(tt) {
        let {
          points: pt,
          markers: ht
        } = tt;
        const {
          t: Lt
        } = (0, Mt.A)();
        return pt ? (0, ut.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: pt.map((tt => {
            const [pt, , , , , , , Rt] = tt;
            return (0, ut.jsxs)("div", {
              ref: ht.points.bindMarker(pt),
              className: "FrontlinePointMarker",
              children: [(0, ut.jsx)(gt, {
                className: "FrontlinePointMarkerTile",
                point: tt
              }), (0, ut.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Rt && (0, ut.jsx)("span", {
                  className: Yt()("FrontlinePointMarkerHomeTurf", `Team-${Rt}`),
                  children: Lt("frontlineHud:homeTurf", {
                    team: Lt(Pt[Rt])
                  })
                }), (0, ut.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, pt)
          }))
        }) : null
      })),
      nt = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      vt = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Zt(tt) {
      let {
        hud: pt,
        crosshair: ht,
        damage: Lt,
        markers: Rt
      } = tt;
      const At = (0, Ct.i)(st, pt.getWire()),
        bt = (0, Ct.i)(dt, pt.getScoreboard());
      return (0, ut.jsxs)(ut.Fragment, {
        children: [(0, ut.jsx)(lt.b, {
          controller: Lt
        }), (0, ut.jsx)(Ft, {
          points: "scoreboard" === bt.wire[0] ? bt.wire[6] : null,
          markers: Rt
        }), (0, ut.jsx)(Nt, {
          view: bt
        }), (0, ut.jsx)("div", {
          className: "FrontlineReticle",
          ref: ht.bindElement
        }), (0, ut.jsx)(Bt.i, {
          children: (0, ut.jsx)(yt, {
            wire: At
          })
        })]
      })
    }
    const yt = (0, Rt.memo)((function(tt) {
        let {
          wire: pt
        } = tt;
        const {
          t: ht
        } = (0, Mt.A)();
        if ("capture" === pt[0]) {
          const [, tt, Lt, Rt, At, bt, Ut] = pt, Gt = Math.round(Rt / 100 * 24);
          return (0, ut.jsxs)("div", {
            className: Yt()("FrontlinePlate", `Status-${Lt}`, `Leader-${At||"None"}`),
            children: [(0, ut.jsx)(Vt, {}), (0, ut.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, ut.jsx)("span", {
                className: "FrontlineObjective",
                children: tt
              }), (0, ut.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, ut.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: ht("frontlineHud:objective", {
                    point: tt,
                    friendly: bt,
                    enemy: Ut
                  })
                }), (0, ut.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: ht(nt[Lt])
                })]
              }), (0, ut.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Rt).padStart(3, "0"), (0, ut.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, ut.jsx)(xt, {
              segments: 24,
              lit: Gt
            })]
          })
        }
        if ("alert" === pt[0]) {
          const [, tt, Lt, Rt] = pt;
          return (0, ut.jsxs)("div", {
            className: Yt()("FrontlinePlate", "FrontlineAlert", `Tone-${Rt}`),
            children: [(0, ut.jsx)(Vt, {}), (0, ut.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: ht(vt[tt])
            }), (0, ut.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Lt
            })]
          })
        }
        return null
      })),
      Nt = (0, Rt.memo)((function(tt) {
        let {
          view: pt
        } = tt;
        const {
          t: ht
        } = (0, Mt.A)(), Lt = (0, Rt.useRef)(null), At = function(tt, pt) {
          const [ht, Lt] = (0, Rt.useState)(!1);
          return (0, Rt.useLayoutEffect)((() => {
            const pt = tt.current;
            if (!pt) return;
            const ht = document.querySelector(`.${Dt.f}`),
              Rt = document.querySelector(`.${Dt.i}`),
              At = () => {
                var tt;
                const At = pt.querySelector(".FrontlineTeamTrack"),
                  bt = (0, et.getRemInPx)(),
                  Ut = pt.getBoundingClientRect().width - 2 * (null !== (tt = null === At || void 0 === At ? void 0 : At.getBoundingClientRect().width) && void 0 !== tt ? tt : 0),
                  Gt = window.innerWidth / 2,
                  kt = ht ? ht.getBoundingClientRect().right : 0,
                  mt = Rt ? Rt.getBoundingClientRect().left : window.innerWidth,
                  Tt = Math.min(Gt - kt, mt - Gt) - Dt.c - Ut / 2,
                  Ot = Tt < 6 * bt,
                  rt = Ot ? (window.innerWidth - Ut) / 2 - Dt.c : Tt;
                pt.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(rt,14*bt)))}px`), Lt(Ot)
              };
            At();
            const bt = new ResizeObserver(At);
            for (const tt of [pt, ht, Rt]) tt && bt.observe(tt);
            return window.addEventListener("resize", At), () => {
              bt.disconnect(), window.removeEventListener("resize", At)
            }
          }), [tt, pt]), ht
        }(Lt, "scoreboard" === pt.wire[0]);
        if ("scoreboard" !== pt.wire[0]) return null;
        const [, bt, Ut, Gt, kt, , mt] = pt.wire, Tt = "Red" === bt ? "Blue" : "Red";
        return (0, ut.jsxs)("div", {
          className: Yt()("FrontlineScoreboardContainer", {
            Below: At
          }),
          children: [(0, ut.jsxs)("div", {
            ref: Lt,
            className: "FrontlineScoreboard",
            children: [(0, ut.jsx)(Vt, {}), (0, ut.jsx)(wt, {
              team: bt,
              tickets: Ut,
              goal: kt,
              side: "Friendly"
            }), (0, ut.jsx)("div", {
              className: "FrontlinePoints",
              children: mt.map((tt => (0, ut.jsx)(gt, {
                className: "FrontlinePoint",
                point: tt
              }, tt[0])))
            }), (0, ut.jsx)(wt, {
              team: Tt,
              tickets: Gt,
              goal: kt,
              side: "Enemy"
            })]
          }), (0, ut.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, ut.jsx)(Ht, {
              endsAt: pt.endsAt
            }), (0, ut.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: ht("frontlineHud:ticketGoal", {
                goal: kt
              })
            })]
          })]
        })
      }));

    function wt(tt) {
      let {
        team: pt,
        tickets: ht,
        goal: Lt,
        side: Rt
      } = tt;
      const {
        t: At
      } = (0, Mt.A)(), bt = String(ht).padStart(3, "0"), Ut = bt.search(/[1-9]/), Gt = -1 === Ut ? bt : bt.slice(0, Ut), et = Math.min(20, Math.floor(ht / Lt * 20));
      return (0, ut.jsxs)("div", {
        className: Yt()("FrontlineTeamScore", Rt, `Team-${pt}`),
        children: [(0, ut.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, ut.jsx)("span", {
            className: "Lead",
            children: Gt
          }), -1 !== Ut && bt.slice(Ut)]
        }), (0, ut.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, ut.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: At(Pt[pt])
          }), (0, ut.jsx)(xt, {
            segments: 20,
            lit: et
          })]
        })]
      })
    }

    function xt(tt) {
      let {
        segments: pt,
        lit: ht
      } = tt;
      return (0, ut.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: pt
        }, ((tt, pt) => (0, ut.jsx)("i", {
          className: Yt()({
            Lit: pt < ht
          })
        }, pt)))
      })
    }

    function Ht(tt) {
      let {
        endsAt: pt
      } = tt;
      const ht = (0, jt.l)(pt);
      return (0, ut.jsx)("div", {
        className: Yt()("FrontlineClock", {
          Urgent: ht <= 60
        }),
        children: (0, jt.e)(ht)
      })
    }

    function Vt() {
      return (0, ut.jsxs)(ut.Fragment, {
        children: [(0, ut.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, ut.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var ct = ht(43918);
    class zt {
      constructor(tt) {
        this.hud = tt, this.points = new ct.b({
          labels: "FrontlinePointMarkerLabels",
          LO: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(tt, pt) {
        this.points.setRender(tt);
        const ht = this.hud.getScoreboard().wire;
        if ("scoreboard" === ht[0] && this.points.hasMarkers())
          for (const [Lt, , , , , , Rt] of ht[6]) Rt && this.points.update(Lt, Rt[0], Rt[1] + 2.5, Rt[2], pt)
      }
    }
    var Et = ht(8812),
      St = ht(4455);
    const Jt = "frontlineRoundEndChanged";
    class tp {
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
      dm(tt) {
        const pt = "roundEnd" === tt[0] ? performance.now() + tt[5] : 0;
        this.view = {
          wire: tt,
          key: this.view.key + 1,
          endsAt: pt
        }, kt.m.bm(Jt, this.view, !0)
      }
    }
    var pp = ht(3726);
    const hp = (0, Rt.lazy)((() => (0, St.b)(Promise.all([ht.e(292), ht.e(255)]).then((() => ht(57930))), (tt => tt.FrontlineMvpLineup)))),
      Lp = [4800, 4e3, 3200],
      Rp = [1, 0, 2],
      Ap = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      bp = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Up(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, Ct.i)(Jt, pt.getView()),
        Lt = (0, jt.i)(ht.endsAt);
      return "roundEnd" !== ht.wire[0] || 1e3 * Lt < -2e3 ? null : (0, ut.jsx)(Gp, {
        wire: ht.wire,
        secondsLeft: Math.max(0, Math.ceil(Lt))
      }, ht.key)
    }
    const Gp = (0, Rt.memo)((function(tt) {
      let {
        wire: pt,
        secondsLeft: ht
      } = tt;
      const {
        t: At
      } = (0, Mt.A)();
      (0, Rt.useEffect)((() => (0, pp.g)()), []);
      const [, bt, Ut, Gt, et, , kt, mt] = pt, Tt = (0, Rt.useMemo)((() => Rp.filter((tt => tt < mt.length))), [mt]), Ot = (0, Rt.useMemo)((() => Tt.map((tt => {
        const [, , , , , pt, ht] = mt[tt];
        return {
          cosmetics: Lt.map(((tt, ht) => [tt, pt[ht]])),
          size: 0 === tt ? 1.15 : .85,
          heldGun: {
            name: ht,
            aimed: 0 === tt
          },
          showAfterMs: Lp[tt]
        }
      }))), [mt, Tt]);
      return (0, ut.jsxs)("div", {
        className: Yt()("FrontlineRoundEnd", `Result-${bt}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, ut.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, ut.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, ut.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, ut.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, ut.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (rt = At(Ap[bt]), /\p{Script=Arabic}/u.test(rt) ? [rt] : (0, Et.c)(rt)).map(((tt, pt) => (0, ut.jsx)("span", {
              style: {
                "--letter": pt
              },
              children: tt
            }, pt)))]
          }), (0, ut.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Ut && "victory" === bt && (0, ut.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: At("frontlineRoundEnd:comeback")
            }), (0, ut.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, ut.jsx)("b", {
                className: "Friendly",
                children: Gt
              }), " \u2013 ", (0, ut.jsx)("b", {
                className: "Enemy",
                children: et
              })]
            })]
          })]
        }), Tt.length > 0 && (0, ut.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Tt.length
          },
          children: [(0, ut.jsx)(Rt.Suspense, {
            fallback: null,
            children: (0, ut.jsx)(hp, {
              className: "FrontlineRoundEndLineup",
              players: Ot
            })
          }), Tt.map((tt => (0, ut.jsx)(ep, {
            mvp: mt[tt],
            place: tt
          }, tt)))]
        }), (0, ut.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: At("frontlineRoundEnd:nextFront", {
            map: kt,
            seconds: String(ht)
          })
        })]
      });
      var rt
    }));

    function ep(tt) {
      let {
        mvp: pt,
        place: ht
      } = tt;
      const {
        t: Lt
      } = (0, Mt.A)(), [Rt, At, bt, Ut, Gt] = pt, [et, kt] = Lt(function(tt, pt) {
        return 1 === pt && "damage" !== tt ? `frontlineRoundEnd:${tt}One` : `frontlineRoundEnd:${tt}`
      }(bt, Ut), {
        name: "\0",
        count: Ut.toLocaleString()
      }).split("\0");
      return (0, ut.jsxs)("div", {
        className: Yt()("FrontlineMvpCard", `Place-${ht+1}`, `Team-${At}`),
        style: {
          "--revealMs": `${Lp[ht]}ms`
        },
        children: [(0, ut.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, ut.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, ut.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Lt(bp[ht])
        }), (0, ut.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [et, (0, ut.jsx)("span", {
            className: "FrontlineMvpName",
            children: Rt
          }), kt]
        }), (0, ut.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Gt
        })]
      })
    }
    const kp = function(tt, pt, ht, Lt) {
      let {
        localPlayerId: Ut
      } = Lt;
      const Gt = new Wt,
        et = new tp;
      let kt = null,
        mt = null,
        Tt = null,
        Ot = null,
        rt = null,
        ft = [!1, !1];
      const Kt = () => {
        var tt, pt;
        const [ht, Lt] = ft;
        null === (tt = mt) || void 0 === tt || tt.RD(!ht), null === (pt = Tt) || void 0 === pt || pt.RD(!Lt)
      };
      return {
        onCreate: tt => {
          kt = tt, mt = new It(tt, Ut), Tt = new bt.b(tt, Ut), Ot = new zt(Gt), Kt(), rt = (0, At.L)((0, Rt.createElement)(Rt.Fragment, null, (0, Rt.createElement)(Zt, {
            hud: Gt,
            crosshair: mt,
            damage: Tt,
            markers: Ot
          }), (0, Rt.createElement)(Up, {
            controller: et
          })))
        },
        onClose: () => {
          var tt, pt, ht, Lt;
          null === (tt = rt) || void 0 === tt || tt(), null === (pt = mt) || void 0 === pt || pt.dispose(), mt = null, null === (ht = Tt) || void 0 === ht || ht.dispose(), Tt = null, null === (Lt = Ot) || void 0 === Lt || Lt.points.dispose(), Ot = null, kt = null
        },
        onAfterRender: (tt, pt) => {
          var ht, Lt, Rt, At, bt;
          null === (ht = mt) || void 0 === ht || ht.frame(tt, pt.tanHalfFovY), null === (Lt = Tt) || void 0 === Lt || Lt.frame(pt.cameraHeading), null === (Rt = Ot) || void 0 === Rt || Rt.frame(pt, null !== (At = null === (bt = kt) || void 0 === bt ? void 0 : bt.getPositionView(Ut)) && void 0 !== At ? At : null)
        },
        onReceivedMessageFromServer: (tt, pt) => {
          "frontlineHud" === tt ? Gt.dm(pt) : "frontlineScoreboard" === tt ? Gt.receiveScoreboard(pt) : "frontlineRoundEnd" === tt ? et.dm(pt) : "frontlinePrefs" === tt && (ft = pt, Kt())
        }
      }
    }
  },
  43914: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(64),
      Rt = ht(1504);
    const At = (0, Lt.memo)((function(tt) {
      let {
        controller: pt
      } = tt;
      return (0, Rt.jsxs)("div", {
        className: "DamageFeedback",
        ref: pt.bindElement,
        children: [(0, Rt.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Rt.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Rt.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43910: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt
    });
    var Lt = ht(3953),
      Rt = ht(26);
    const At = "DamageFeedbackArcsShown",
      bt = .45,
      Ut = .2;
    class Gt {
      constructor(tt, pt) {
        let {
          arcs: ht = !0,
          edgeGlow: Lt = !0,
          lowHealthShade: At = !0,
          enabled: bt = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = tt, this.localPlayerId = pt, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Ih = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = tt => {
          var pt, ht;
          this.clearHits(), this.root = tt, this.lowLayer = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackLow")) && void 0 !== pt ? pt : null, this.arcLayer = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackArcs")) && void 0 !== ht ? ht : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: ht,
          edgeGlow: Lt,
          lowHealthShade: At
        }, this.enabled = bt, this.token = Rt.m.subscribe("damagedByOtherPlayer", (tt => {
          let {
            direction: pt,
            ih: ht
          } = tt;
          this.onHurt(pt, ht)
        })), this.syncHealth(), this.showCustomDamage()
      }
      RD(tt) {
        tt !== this.enabled && (this.enabled = tt, this.showCustomDamage(), tt || this.clearHits(), this.showRoot())
      }
      frame(tt) {
        this.syncHealth(), this.cameraHeading = tt;
        for (const pt of this.arcs) this.drawArcAngle(pt)
      }
      dispose() {
        Rt.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(At)
      }
      showCustomDamage() {
        document.body.classList.toggle(At, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var tt;
        const pt = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          ht = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.watchingId) && void 0 !== tt ? tt : null;
        ht !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = ht);
        const Rt = (0, Lt.g)(pt, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          At = (0, Lt.g)(pt, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          bt = (0, Lt.g)(pt, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Rt, this.readHealth) && Object.is(At, this.readShield) && Object.is(bt, this.readMaxHealth)) return;
        if (this.readHealth = Rt, this.readShield = At, this.readMaxHealth = bt, null === Rt || void 0 === Rt || !bt) return this.lastHealthPool = null, this.maxHealth = null, this.Ih = 1, this.dead = !1, void this.drawLow();
        const Ut = Rt + (null !== At && void 0 !== At ? At : 0);
        if (null !== this.lastHealthPool && Ut < this.lastHealthPool) {
          const tt = performance.now(),
            pt = (this.lastHealthPool - Ut) / bt;
          this.lastDrop = tt - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + pt,
            at: this.lastDrop.at
          } : {
            frac: pt,
            at: tt
          }
        }
        this.dead = Rt <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ut, this.maxHealth = bt, this.Ih = Rt > 0 ? Rt / bt : 1, this.drawLow()
      }
      onHurt(tt, pt) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const ht = Math.min(1, this.takeDamageFrac(pt) / .3);
        null !== tt && this.parts.arcs && this.showArc(tt, ht), this.parts.edgeGlow && this.flashEdge(null === tt ? null : tt - this.cameraHeading, .4 + .6 * ht)
      }
      takeDamageFrac(tt) {
        if (void 0 !== tt && this.maxHealth) return tt / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: pt
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, pt
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const tt = kt((bt - this.Ih) / .25),
          pt = kt((Ut - this.Ih) / .15000000000000002),
          ht = this.Ih < bt;
        this.lowLayer.classList.toggle("Active", ht), this.lowLayer.classList.toggle("Critical", this.Ih < Ut), this.lowLayer.style.opacity = String(ht ? .55 + .3 * tt + .15 * pt : 0)
      }
      showArc(tt, pt) {
        var ht, Lt;
        if (!this.arcLayer) return;
        let Rt = this.arcs.find((pt => et(pt.direction, tt) < .6));
        if (!Rt) {
          const pt = document.createElement("div");
          pt.className = "DamageFeedbackArc", pt.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(pt), Rt = {
            element: pt,
            direction: tt,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Rt)
        }
        Rt.direction = tt, this.drawArcAngle(Rt);
        const At = Rt.fade ? Number(getComputedStyle(Rt.element).opacity) : 0;
        null === (ht = Rt.fade) || void 0 === ht || ht.cancel(), null === (Lt = Rt.pop) || void 0 === Lt || Lt.cancel(), Rt.element.style.opacity = "1";
        const bt = Rt.element.animate([{
          opacity: At
        }, {
          opacity: 1
        }], 144);
        Rt.fade = bt, Rt.pop = Rt.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * pt
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Ut = Rt;
        bt.onfinish = () => {
          if (Ut.fade !== bt) return;
          const tt = Ut.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          tt.startTime = bt.startTime, Ut.fade = tt, tt.onfinish = () => {
            Ut.fade === tt && (Ut.element.remove(), mt(this.arcs, Ut))
          }
        }
      }
      drawArcAngle(tt) {
        const pt = tt.direction - this.cameraHeading;
        (null === tt.drawnAngle || Math.abs(pt - tt.drawnAngle) > .005) && (tt.drawnAngle = pt, tt.element.style.rotate = `${pt}rad`)
      }
      flashEdge(tt, pt) {
        var ht, Lt, Rt;
        if (!this.root) return;
        let At = this.flashes.find((pt => null === pt.angle || null === tt ? pt.angle === tt : et(pt.angle, tt) < .5));
        if (!At) {
          const pt = document.createElement("div");
          pt.className = "DamageFeedbackFlash";
          const ht = pt.appendChild(document.createElement("div"));
          ht.className = "DamageFeedbackFlashGlow", this.root.insertBefore(pt, this.arcLayer), At = {
            element: pt,
            glow: ht,
            angle: tt,
            level: 0,
            animation: null
          }, this.flashes.push(At)
        }
        const bt = null === (ht = At.animation) || void 0 === ht || null === (Lt = ht.effect) || void 0 === Lt ? void 0 : Lt.getComputedTiming().progress,
          Ut = null === bt || void 0 === bt ? 0 : At.level * (1 - bt);
        At.level = Math.min(1, Math.max(pt, Ut + .6 * pt)), At.angle = tt;
        const {
          x: Gt,
          y: kt,
          rx: Tt,
          ry: Ot
        } = function(tt, pt) {
          const ht = window.innerWidth,
            Lt = window.innerHeight;
          if (null === tt) return {
            x: ht / 2,
            y: Lt / 2,
            rx: 0,
            ry: 0
          };
          const Rt = Math.sin(tt),
            At = -Math.cos(tt),
            bt = ht / 2 / Math.max(1e-6, Math.abs(Rt)),
            Ut = Lt / 2 / Math.max(1e-6, Math.abs(At)),
            Gt = Math.min(bt, Ut),
            et = Math.round(ht / 2 + Rt * Gt),
            kt = Math.round(Lt / 2 + At * Gt),
            mt = Lt / 100 * (.85 + .25 * pt),
            Tt = bt <= Ut,
            Ot = Math.round((Tt ? 30 : 74) * mt),
            rt = Math.round((Tt ? 58 : 26) * mt);
          return {
            x: et,
            y: kt,
            rx: Ot,
            ry: rt
          }
        }(tt, At.level), {
          style: rt
        } = At.glow;
        At.glow.classList.toggle("Everywhere", null === tt), rt.setProperty("--glowX", `${Gt}px`), rt.setProperty("--glowY", `${kt}px`), rt.setProperty("--glowRx", `${Tt}px`), rt.setProperty("--glowRy", `${Ot}px`), At.element.style.transformOrigin = `${Gt}px ${kt}px`, null === (Rt = At.animation) || void 0 === Rt || Rt.cancel();
        const ft = At.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: At.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * At.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * At.level
        });
        At.animation = ft;
        const Kt = At;
        ft.onfinish = () => {
          Kt.animation === ft && (Kt.element.remove(), mt(this.flashes, Kt))
        }
      }
      clearHits() {
        for (const Lt of this.arcs) {
          var tt, pt;
          null === (tt = Lt.fade) || void 0 === tt || tt.cancel(), Lt.fade = null, null === (pt = Lt.pop) || void 0 === pt || pt.cancel(), Lt.element.remove()
        }
        this.arcs.length = 0;
        for (const Lt of this.flashes) {
          var ht;
          null === (ht = Lt.animation) || void 0 === ht || ht.cancel(), Lt.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function et(tt, pt) {
      return Math.abs(Math.atan2(Math.sin(tt - pt), Math.cos(tt - pt)))
    }

    function kt(tt) {
      return Math.max(0, Math.min(1, tt))
    }

    function mt(tt, pt) {
      const ht = tt.indexOf(pt); - 1 !== ht && tt.splice(ht, 1)
    }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  8812: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    const Lt = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Rt(tt) {
      return null === Lt ? Array.from(tt) : Array.from(Lt.segment(tt), (tt => {
        let {
          segment: pt
        } = tt;
        return pt
      }))
    }
  },
  42711: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      f: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt) {
      let pt = Lt.get(tt);
      return pt || (pt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, Lt.set(tt, pt)), pt
    }

    function At(tt, pt) {
      const ht = Rt(tt);
      ht.hidden !== pt && (ht.hidden = pt, tt.hidden = pt)
    }

    function bt(tt, pt, ht) {
      const Lt = Rt(tt);
      Lt.x === pt && Lt.y === ht || (Lt.x = pt, Lt.y = ht, tt.style.translate = `${pt}vw ${ht}vh`)
    }
  },
  41186: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    const Lt = {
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
for (const tt in modules) Object.freeze(modules[tt]);