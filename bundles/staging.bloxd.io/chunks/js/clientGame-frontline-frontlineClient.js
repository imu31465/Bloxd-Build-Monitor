export const id = 21;
export const ids = [21];
export const modules = {
  41992: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw,
      f: () => Ww,
      g: () => Qw,
      k: () => sw,
      m: () => ew,
      q: () => nw,
      u: () => gw
    });
    var Fw = Uw(38667),
      Dw = Uw(4349),
      uw = Uw(4355),
      jw = Uw(12061),
      pw = Uw(1938),
      ow = Uw(6620),
      Lw = Uw(76),
      Kw = Uw(97),
      tw = Uw(1428);

    function ew() {
      var ww;
      return (0, pw.m)(Dw.h, (0, Dw.I)()), (0, tw.jsx)(tw.Fragment, {
        children: null === (ww = (0, Dw.I)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function Qw(ww) {
      var Pw;
      let {
        show: Uw
      } = ww;
      (0, pw.m)(Dw.h, (0, Dw.I)());
      const ow = null === (Pw = (0, Dw.I)()) || void 0 === Pw ? void 0 : Pw.menu;
      return (0, Lw.useEffect)((() => {
        var ww;
        Uw || (null === ow || void 0 === ow || null === (ww = ow.onClose) || void 0 === ww || ww.call(ow), (0, uw.n)())
      }), [Uw, ow]), (0, Lw.useEffect)((() => Uw ? (0, jw.h)(uw.v, uw.f) : void 0), [Uw]), (0, tw.jsx)(Fw.d, {
        showing: Uw,
        globallyUniqueKey: "clientGameMenu",
        children: null === ow || void 0 === ow ? void 0 : ow.content
      })
    }
    const hw = new Map;

    function Ew(ww) {
      let Pw = hw.get(ww);
      return Pw || (Pw = new ow.c, hw.set(ww, Pw)), Pw
    }

    function Zw(ww) {
      let {
        placement: Pw = "bottom"
      } = ww;
      const Uw = (0, Lw.useRef)(null);
      return (0, Lw.useLayoutEffect)((() => Ew(Pw).claim(Uw.current)), [Pw]), (0, tw.jsx)("div", {
        ref: Uw,
        id: `clientGameHud-${Pw}`,
        style: {
          display: "contents"
        }
      })
    }

    function gw(ww) {
      return (0, ow.e)(Ew(ww))
    }

    function Ww(ww) {
      let {
        children: Pw,
        placement: Uw = "bottom"
      } = ww;
      const Fw = gw(Uw);
      return Fw ? (0, Kw.createPortal)(Pw, Fw) : null
    }
    const nw = new ow.c;

    function sw() {
      const ww = (0, ow.e)(nw);
      return (0, tw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, tw.jsx)(Zw, {
          placement: "topCentre"
        })
      })
    }
  },
  38667: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(6987),
      Dw = Uw(6968);

    function uw(ww) {
      let {
        children: Pw,
        showing: Uw,
        globallyUniqueKey: uw,
        alwaysMountChildren: jw = !1,
        doGameplayStartStopOnShow: pw = !0,
        keepsMovement: ow = !1
      } = ww;
      return (0, Dw.d)(!0, Uw, uw, ow), (0, Fw.e)(pw, Uw), Uw || jw ? Pw : null
    }
  },
  42038: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Hw,
      b: () => Ww,
      d: () => gw,
      h: () => Ew,
      i: () => Zw,
      j: () => ow,
      l: () => Lw,
      o: () => Kw,
      p: () => tw,
      s: () => nw,
      t: () => sw,
      x: () => aw,
      y: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(5033),
      uw = Uw(4447),
      jw = Uw(25),
      pw = Uw(6600);
    const ow = 8,
      Lw = "InGameHeaderContainer",
      Kw = "TopRightElements",
      tw = "TopRightAlerts";

    function ew(ww) {
      const [Pw] = (0, Dw.d)(), [Uw, uw] = (0, Fw.useState)(!1);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Pw = document.querySelector(`.${Lw}`),
          Uw = document.querySelector(`.${Kw}`),
          Fw = () => {
            const Fw = ww.getBoundingClientRect(),
              Dw = Pw ? Pw.getBoundingClientRect().right : 0,
              jw = Uw ? Uw.getBoundingClientRect().left : window.innerWidth,
              pw = Fw.left < Dw + ow,
              Lw = Fw.right > jw - ow;
            uw(pw || Lw)
          };
        Fw();
        const Dw = new ResizeObserver(Fw);
        return Dw.observe(ww), Pw && Dw.observe(Pw), Uw && Dw.observe(Uw), () => {
          Dw.disconnect()
        }
      }), [ww, Pw]), Uw
    }
    const Qw = `.InGameUi .${Lw}`,
      hw = [Qw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Ew = `.InGameUi .${Kw}`,
      Zw = `${Ew} .${pw.e}`,
      gw = "cornerPushed",
      Ww = 1e3;

    function nw(ww, Pw, Uw) {
      for (const Fw of Uw) Pw.includes(Fw) || ww.observe(Fw);
      for (const Fw of Pw) Uw.includes(Fw) || ww.unobserve(Fw);
      return Uw
    }

    function sw(ww, Pw) {
      return Aw(ww).some((ww => lw(ww, Pw)))
    }

    function aw(ww, Pw) {
      return Aw(ww).some((ww => {
        var Uw;
        return ww.getBoundingClientRect().bottom > Pw.top && 0 !== (null === (Uw = ww.closest(`.${pw.k}-exit`)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().height) && lw(ww, Pw)
      }))
    }

    function Aw(ww) {
      return Array.from(ww.querySelectorAll(`:scope > .${pw.k} .NotificationToast`))
    }

    function lw(ww, Pw) {
      const Uw = ww.getBoundingClientRect(),
        Fw = new DOMMatrixReadOnly(getComputedStyle(ww).transform).m41;
      return Uw.width > 0 && Pw.left < Uw.right - Fw + ow && Pw.right > Uw.left - Fw - ow
    }
    const dw = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww,
        Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Dw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pw, Lw] = (0, Fw.useState)(dw), Kw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Fw = new ResizeObserver((() => {
          Aw()
        }));
        Fw.observe(ww), Pw && Pw !== ww && Fw.observe(Pw);
        let pw = [],
          ew = null;

        function gw(ww, Pw, Uw) {
          Lw((Fw => Fw.top === ww && Fw.bottom === Pw && Fw.belowToasts === Uw ? Fw : {
            top: ww,
            bottom: Pw,
            belowToasts: Uw
          }))
        }

        function aw(ww) {
          var Uw, Fw;
          const Dw = null !== (Uw = null === Pw || void 0 === Pw || null === (Fw = Pw.offsetParent) || void 0 === Fw ? void 0 : Fw.getBoundingClientRect().top) && void 0 !== Uw ? Uw : 0;
          return Math.ceil(ww + ow / 2) - Math.round(Dw)
        }

        function Aw() {
          var Pw;
          const uw = ww.getBoundingClientRect(),
            jw = Math.ceil(uw.bottom),
            Lw = function() {
              var ww, Pw;
              const Uw = hw.map((ww => document.querySelector(ww))).filter((ww => null !== ww));
              ew = Dw ? document.querySelector(Zw) : null;
              const uw = null === (ww = ew) || void 0 === ww ? void 0 : ww.closest(Ew),
                jw = null === (Pw = ew) || void 0 === Pw ? void 0 : Pw.closest(`.${tw}`);
              return pw = nw(Fw, pw, ew && uw && jw ? [...Uw, ew, uw, jw] : Uw), Uw
            }(),
            Kw = function(ww) {
              if (!ew) return null;
              const Pw = ew.getBoundingClientRect();
              return Pw.height <= 0 ? null : sw(ew, ww) ? aw(Pw.bottom) : null
            }(uw),
            Ww = Lw.filter((ww => {
              const Pw = ww.getBoundingClientRect();
              return Pw.width > 0 && Pw.height > 0 && uw.left < Pw.right + ow && uw.right > Pw.left - ow
            }));
          if (0 === Ww.length && !Uw) return void gw(null, jw, Kw);
          const Aw = Lw.find((ww => ww.matches(Qw)));
          gw(aw(Math.max(null !== (Pw = null === Aw || void 0 === Aw ? void 0 : Aw.getBoundingClientRect().bottom) && void 0 !== Pw ? Pw : 0, ...Ww.map((ww => ww.getBoundingClientRect().bottom)))), jw, Kw)
        }
        Kw.current = Aw;
        const lw = setInterval(Aw, Ww);
        Aw(), window.addEventListener("resize", Aw);
        const dw = (0, jw.o)(uw.f, Aw);
        return () => {
          Kw.current = null, Fw.disconnect(), clearInterval(lw), window.removeEventListener("resize", Aw), dw()
        }
      }), [ww, Pw, Uw, Dw]), (0, Fw.useLayoutEffect)((() => {
        var ww;
        null === (ww = Kw.current) || void 0 === ww || ww.call(Kw)
      }), [pw.top, pw.belowToasts]), pw
    }
  },
  42019: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      e: () => Dw,
      f: () => uw
    });
    var Fw = Uw(76);

    function Dw(ww) {
      return pw(ww, ow)
    }

    function uw(ww) {
      return pw(ww, Lw)
    }

    function jw(ww) {
      return `${Math.floor(ww/60)}:${String(ww%60).padStart(2,"0")}`
    }

    function pw(ww, Pw) {
      const [, Uw] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        if (0 === ww) return;
        const Fw = window.setInterval((() => {
          const Fw = Pw(ww);
          Uw((Pw => (null === Pw || void 0 === Pw ? void 0 : Pw.endsAt) === ww && Pw.value === Fw ? Pw : {
            endsAt: ww,
            value: Fw
          }))
        }), 250);
        return () => {
          window.clearInterval(Fw)
        }
      }), [ww, Pw]), Pw(ww)
    }

    function ow(ww) {
      return (ww - performance.now()) / 1e3
    }

    function Lw(ww) {
      return Math.max(0, Math.ceil(ow(ww)))
    }
  },
  42051: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    const Fw = [{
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

    function Dw(ww, Pw, Uw) {
      const Dw = Math.abs(ww - Pw),
        uw = Date.now() - Uw;
      for (const jw of Fw)
        if (ww < jw.maxDist) return Dw >= jw.hardUpdateDist || uw > jw.timeBetweenSoftChecks && Dw >= jw.softUpdateDist;
      return !1
    }
  },
  12061: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => Dw
    });
    let Fw = null;
    const Dw = function(ww) {
        const Pw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Fw = Pw, () => {
          Fw === Pw && (Fw = null)
        }
      },
      uw = () => {
        var ww;
        return null !== (ww = Fw) && void 0 !== ww && ww.canCycle() ? Fw.cycle : null
      }
  },
  66640: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw) {
      var Fw;
      const {
        width: Dw,
        height: uw
      } = Uw, jw = null !== (Fw = ww.text) && void 0 !== Fw ? Fw : ww, pw = (jw.x / 100 - .5) * Dw, ow = (jw.y / 100 - .5) * uw, Lw = Dw / 2 - Pw.x;
      if (null !== ww.text && Math.abs(pw) <= Lw && ow >= Pw.top - uw / 2 && ow <= uw / 2 - Pw.bottom) return {
        x: jw.x,
        y: jw.y
      };
      const Kw = Math.min(0 === pw ? 1 / 0 : Lw / Math.abs(pw), ow > 0 ? (uw / 2 - Pw.bottom) / ow : ow < 0 ? (Pw.top - uw / 2) / ow : 1 / 0);
      return !Number.isFinite(Kw) || Kw < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + pw * Kw / Dw * 100,
        y: 50 + ow * Kw / uw * 100
      }
    }
    Uw.d(Pw, {
      b: () => Fw
    })
  },
  66318: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    const Fw = 1e3;

    function Dw(ww, Pw) {
      const Uw = performance.now() + ww;
      return 0 !== Pw && Math.abs(Uw - Pw) < Fw ? Pw : Uw
    }
  },
  66636: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow
    });
    var Fw = Uw(42051),
      Dw = Uw(1527),
      uw = Uw(1577),
      jw = Uw(66406),
      pw = Uw(66640);
    class ow {
      constructor(ww, Pw) {
        var Uw;
        this.classes = ww, this.distanceKey = Pw, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.oQ = !1, this.zW = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.zW), null === (Uw = window.visualViewport) || void 0 === Uw || Uw.addEventListener("resize", this.zW)
      }
      bindMarker(ww) {
        const Pw = this.refs.get(ww);
        if (Pw) return Pw;
        const Uw = Pw => {
          var Fw;
          null === (Fw = this.markers.get(ww)) || void 0 === Fw || Fw.stopObserving(), this.markers.delete(ww), Pw && !this.oQ ? (this.markers.set(ww, this.mount(Pw)), this.refs.set(ww, Uw)) : this.refs.delete(ww)
        };
        return this.refs.set(ww, Uw), Uw
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ww) {
        this.render = ww
      }
      update(ww, Pw, Uw, Fw, Dw) {
        const uw = this.markers.get(ww);
        uw && (uw.target ??= [0, 0, 0], uw.target[0] = Pw, uw.target[1] = Uw, uw.target[2] = Fw, this.place(uw), this.RP(uw, Dw && Math.hypot(Pw - Dw[0], Uw - Dw[1], Fw - Dw[2])))
      }
      toggleClass(ww, Pw, Uw) {
        var Fw;
        null === (Fw = this.markers.get(ww)) || void 0 === Fw || Fw.root.classList.toggle(Pw, Uw)
      }
      dispose() {
        var ww;
        this.oQ = !0, window.removeEventListener("resize", this.zW), null === (ww = window.visualViewport) || void 0 === ww || ww.removeEventListener("resize", this.zW);
        for (const Pw of this.markers.values()) Pw.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ww) {
        const {
          render: Pw,
          viewport: Uw
        } = this;
        if (!Pw || !ww.target) return;
        const Fw = (50 - Pw.screenBandPct.y) / 100 * Uw.height,
          Dw = {
            x: ww.halfSize.width + 8,
            top: ww.halfSize.height + 8,
            bottom: ww.halfSize.height + ww.labelsBelow + Fw
          },
          uw = Pw.projectWorldPosToViewport(ww.target),
          ow = null !== uw && void 0 !== uw ? uw : Pw.projectWorldPosToScreenPos(ww.target),
          Lw = (0, pw.b)({
            x: ow.x,
            y: ow.y,
            text: uw
          }, Dw, Uw);
        (0, jw.e)(ww.root, Math.round(100 * Lw.x) / 100, Math.round(100 * Lw.y) / 100)
      }
      RP(ww, Pw) {
        if (null === Pw) return void(null !== ww.metres && (ww.metres = null, ww.distance.textContent = ""));
        const Uw = Date.now();
        (null === ww.metres || (0, Fw.d)(Pw, ww.metres, ww.metresShownAt)) && (ww.metres = Math.round(Pw), ww.metresShownAt = Uw, ww.distance.textContent = (0, Dw.A)(uw.i.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ww.metres)
        }))
      }
      mount(ww) {
        const Pw = {
            root: ww,
            distance: ww.querySelector(`.${this.classes.distance}`),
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
          Uw = ww.querySelector(`.${this.classes.labels}`),
          Fw = new ResizeObserver((() => {
            Pw.halfSize = {
              width: Math.max(ww.offsetWidth, Uw.offsetWidth) / 2,
              height: ww.offsetHeight / 2
            }, Pw.labelsBelow = Uw.offsetTop + Uw.offsetHeight - ww.offsetHeight, this.place(Pw)
          }));
        return Fw.observe(ww, {
          box: "border-box"
        }), Fw.observe(Uw, {
          box: "border-box"
        }), Pw.stopObserving = () => {
          Fw.disconnect()
        }, Pw
      }
    }
  },
  66615: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => KP
    });
    const Fw = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Dw = Uw(76),
      uw = Uw(4349),
      jw = Uw(66624),
      pw = Uw(42591),
      ow = Uw(42031),
      Lw = Uw(2360),
      Kw = Uw(25);
    const tw = {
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
    const ew = 32;

    function Qw(ww, Pw, Uw, Fw) {
      return {
        tag: "line",
        attrs: {
          x1: ww,
          y1: Pw,
          x2: Uw,
          y2: Fw,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function hw(ww) {
      return {
        tag: "circle",
        attrs: {
          cx: ew,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ew,
          r: ww,
          class: "Fill"
        }
      }
    }

    function Ew(ww, Pw) {
      return {
        tag: "path",
        attrs: {
          d: ww,
          "stroke-width": Pw
        }
      }
    }

    function Zw(ww, Pw, Uw) {
      return {
        tag: "circle",
        attrs: {
          cx: ew,
          cy: ew,
          r: ww,
          "stroke-width": Pw,
          class: Uw
        }
      }
    }

    function gw(ww, Pw, Uw) {
      return {
        tag: "text",
        attrs: {
          x: ww,
          y: Pw,
          class: "Fill Label"
        },
        text: Uw
      }
    }
    const Ww = {
      pistol: ww => [Qw(ew, ew - ww - 5, ew, ew - ww), Qw(ew - ww - 5, ew, ew - ww, ew), Qw(ew + ww, ew, ew + ww + 5, ew), hw(1.4)],
      rifle: ww => [Qw(ew, ew - ww - 8, ew, ew - ww), Qw(ew, ew + ww, ew, ew + ww + 8), Qw(ew - ww - 8, ew, ew - ww, ew), Qw(ew + ww, ew, ew + ww + 8, ew), hw(1)],
      smg: ww => {
        const Pw = Math.PI / 2,
          Uw = [];
        for (let jw = 0; jw < 4; jw++) Uw.push((Dw = jw * Pw + .35, uw = (jw + 1) * Pw - .35, Ew(`M${ew+(Fw=6+ww)*Math.cos(Dw)} ${ew+Fw*Math.sin(Dw)} A${Fw} ${Fw} 0 0 1 ${ew+Fw*Math.cos(uw)} ${ew+Fw*Math.sin(uw)}`, 2)));
        var Fw, Dw, uw;
        return [...Uw, hw(1.4)]
      },
      shotgun: ww => [Zw(ww, 3, "Ring Outline"), Zw(ww, 1.5, "Ring")],
      marksman: ww => [Ew(`M${26-ww/2} ${39+ww/2} L32 33 L${38+ww/2} ${39+ww/2}`, 2), Qw(14 - ww, ew, 24 - ww, ew, 1.5), Qw(40 + ww, ew, 50 + ww, ew, 1.5), Qw(14 - ww, 30, 14 - ww, 34, 1.5), Qw(50 + ww, 30, 50 + ww, 34, 1.5)],
      machineGun: ww => {
        const Pw = 10 + ww,
          Uw = [];
        for (const [Fw, Dw] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Uw.push(Ew(`M${ew+Fw*Pw} ${ew+Dw*(Pw-5)} L${ew+Fw*Pw} ${ew+Dw*Pw} L${ew+Fw*(Pw-5)} ${ew+Dw*Pw}`, 2));
        return [...Uw, Qw(ew, 28, ew, 36, 1.5), Qw(28, ew, 36, ew, 1.5)]
      },
      launcher: () => [Qw(14, 30, 50, 30, 1.5), Qw(ew, 24, ew, 52, 1.5), Qw(28, 38, 36, 38, 1.5), Qw(29, 44, 35, 44, 1.5), Qw(30, 50, 34, 50, 1.5), gw(38, 40, "100"), gw(37, 46, "200"), hw(1.4, 30)],
      melee: () => [Ew("M32 26 L38 32 L32 38 L26 32 Z", 1.5), hw(1.2)],
      throwable: () => [hw(1.6)]
    };

    function nw(ww) {
      let {
        tag: Pw,
        attrs: Uw,
        text: Fw
      } = ww, Dw = `<${Pw}`;
      for (const [uw, jw] of Object.entries(Uw)) Dw += ` ${uw}="${jw}"`;
      return void 0 === Fw ? `${Dw}/>` : `${Dw}>${Fw}</${Pw}>`
    }
    class sw {
      constructor(ww, Pw) {
        this.api = ww, this.localPlayerId = Pw, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ww => {
          this.element = ww, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ww && !this.enabled && (ww.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Lw.getRemInPx)()))
        }, this.tokens = [Kw.l.subscribe("aimingOverlay", (ww => {
          this.sniperOverlay = "sniper" === ww
        })), Kw.l.subscribe("mouseState", (ww => {
          let {
            isDown: Pw
          } = ww;
          this.mouseDown = Pw
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      XM(ww) {
        ww !== this.enabled && (this.enabled = ww, this.drawnVisible = null, ww || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ww, Pw) {
        var Uw, Fw;
        if (!this.enabled) return;
        const {
          api: Dw
        } = this, uw = Dw.isAlive(this.localPlayerId) && null !== (Uw = null === (Fw = Dw.oR(this.localPlayerId)) || void 0 === Fw ? void 0 : Fw.name) && void 0 !== Uw ? Uw : null, jw = (pw = uw) && tw[pw] || null;
        var pw;
        if (this.setOwnsCrosshair(null !== jw), !this.element) return;
        const ow = Dw.getHeldGunInaccuracy(),
          Lw = null !== ow,
          Kw = null !== jw && !this.sniperOverlay && Dw.isCrosshairShown();
        if (Kw !== this.drawnVisible && (this.drawnVisible = Kw, this.element.style.display = Kw ? "block" : "none"), !Kw) return;
        const ew = Lw ? function(ww) {
            return "launcher" === ww || "melee" === ww || "throwable" === ww ? "none" : "shotgun" === ww ? "cone" : "offset"
          }(jw) : "none",
          Qw = null !== ow && void 0 !== ow ? ow : 0;
        "cone" === ew ? this.drawCone(jw, this.coneRadiusVh(Qw, Pw) * this.gapPerVh, ww) : (this.coneDrawn = !1, this.draw(jw, "none" === ew ? 2 : this.offsetGap(Qw)));
        const hw = !Lw && this.mouseDown;
        hw !== this.drawnPressed && (this.drawnPressed = hw, this.element.classList.toggle("Pressed", hw))
      }
      dispose() {
        for (const ww of this.tokens) Kw.l.unsubscribe(ww);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ww, Pw) {
        var Uw, Fw;
        ww !== this.drawnFamily ? (this.drawnFamily = ww, this.drawnGap = Pw, this.element.innerHTML = function(ww, Pw) {
          return `<svg viewBox="0 0 64 64">${Ww[ww](Pw).map(nw).join("")}</svg>`
        }(ww, Pw), this.shapes = Array.from(null !== (Uw = null === (Fw = this.element.firstElementChild) || void 0 === Fw ? void 0 : Fw.children) && void 0 !== Uw ? Uw : [])) : Pw !== this.drawnGap && (this.drawnGap = Pw, function(ww, Pw, Uw) {
          const Fw = Ww[Pw](Uw);
          for (let Dw = 0; Dw < Fw.length; Dw++)
            for (const [Pw, Uw] of Object.entries(Fw[Dw].attrs)) {
              const Fw = String(Uw);
              ww[Dw].getAttribute(Pw) !== Fw && ww[Dw].setAttribute(Pw, Fw)
            }
        }(this.shapes, ww, Pw))
      }
      drawCone(ww, Pw, Uw) {
        ww === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Pw - this.shownRadius) * (1 - Math.exp(-Uw / 80)) : this.shownRadius = Pw, this.coneDrawn = !0, this.draw(ww, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ww, Pw) {
        if (!(Pw > 0)) return 1;
        const Uw = ww * pw.f / 2;
        return Math.max(50 * Math.tan(Uw) / Pw, 1)
      }
      offsetGap(ww) {
        const Pw = 2 + ((0, ow.f)(ww) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Pw) / 2)
      }
      setOwnsCrosshair(ww) {
        ww !== this.ownsCrosshair && (this.ownsCrosshair = ww, document.body.classList.toggle("FrontlineCustomCrosshair", ww))
      }
    }
    var aw = Uw(1390),
      Aw = Uw.n(aw),
      lw = Uw(41992),
      dw = Uw(42038),
      Hw = Uw(1527),
      qw = Uw(1938),
      Mw = Uw(42019),
      mw = Uw(66627),
      fw = Uw(66318);
    const Bw = "frontlineHudChanged",
      zw = "frontlineScoreboardChanged";
    class Yw {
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
      Gt(ww) {
        this.wire = ww, Kw.l.Kt(Bw, ww, !0)
      }
      receiveScoreboard(ww) {
        const Pw = "scoreboard" === ww[0] ? (0, fw.c)(ww[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ww,
          endsAt: Pw
        }, Kw.l.Kt(zw, this.scoreboard, !0)
      }
    }
    var Sw = Uw(1428);
    const iw = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function kw(ww) {
      let {
        className: Pw,
        point: Uw
      } = ww;
      const [Fw, Dw, uw, jw, pw, ow] = Uw;
      return (0, Sw.jsxs)("div", {
        className: Aw()(Pw, `Owner-${Dw||"None"}`, `Leader-${jw||"None"}`, {
          Contested: pw,
          Here: ow
        }),
        children: [(0, Sw.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Fw
        }), (0, Sw.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${uw}%`
          }
        })]
      })
    }
    const xw = (0, Dw.memo)((function(ww) {
        let {
          points: Pw,
          markers: Uw
        } = ww;
        const {
          t: Fw
        } = (0, Hw.F)();
        return Pw ? (0, Sw.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Pw.map((ww => {
            const [Pw, , , , , , , Dw] = ww;
            return (0, Sw.jsxs)("div", {
              ref: Uw.points.bindMarker(Pw),
              className: "FrontlinePointMarker",
              children: [(0, Sw.jsx)(kw, {
                className: "FrontlinePointMarkerTile",
                point: ww
              }), (0, Sw.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Dw && (0, Sw.jsx)("span", {
                  className: Aw()("FrontlinePointMarkerHomeTurf", `Team-${Dw}`),
                  children: Fw("frontlineHud:homeTurf", {
                    team: Fw(iw[Dw])
                  })
                }), (0, Sw.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Pw)
          }))
        }) : null
      })),
      Gw = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      vw = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Cw(ww) {
      let {
        hud: Pw,
        crosshair: Uw,
        damage: Fw,
        markers: Dw
      } = ww;
      const uw = (0, qw.m)(Bw, Pw.getWire()),
        jw = (0, qw.m)(zw, Pw.getScoreboard());
      return (0, Sw.jsxs)(Sw.Fragment, {
        children: [(0, Sw.jsx)(mw.d, {
          controller: Fw
        }), (0, Sw.jsx)(xw, {
          points: "scoreboard" === jw.wire[0] ? jw.wire[6] : null,
          markers: Dw
        }), (0, Sw.jsx)(Rw, {
          view: jw
        }), (0, Sw.jsx)("div", {
          className: "FrontlineReticle",
          ref: Uw.bindElement
        }), (0, Sw.jsx)(lw.f, {
          children: (0, Sw.jsx)(yw, {
            wire: uw
          })
        })]
      })
    }
    const yw = (0, Dw.memo)((function(ww) {
        let {
          wire: Pw
        } = ww;
        const {
          t: Uw
        } = (0, Hw.F)();
        if ("capture" === Pw[0]) {
          const [, ww, Fw, Dw, uw, jw, pw] = Pw, ow = Math.round(Dw / 100 * 24);
          return (0, Sw.jsxs)("div", {
            className: Aw()("FrontlinePlate", `Status-${Fw}`, `Leader-${uw||"None"}`),
            children: [(0, Sw.jsx)(Vw, {}), (0, Sw.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Sw.jsx)("span", {
                className: "FrontlineObjective",
                children: ww
              }), (0, Sw.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Sw.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Uw("frontlineHud:objective", {
                    point: ww,
                    friendly: jw,
                    enemy: pw
                  })
                }), (0, Sw.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Uw(Gw[Fw])
                })]
              }), (0, Sw.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Dw).padStart(3, "0"), (0, Sw.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Sw.jsx)(Tw, {
              segments: 24,
              lit: ow
            })]
          })
        }
        if ("alert" === Pw[0]) {
          const [, ww, Fw, Dw] = Pw;
          return (0, Sw.jsxs)("div", {
            className: Aw()("FrontlinePlate", "FrontlineAlert", `Tone-${Dw}`),
            children: [(0, Sw.jsx)(Vw, {}), (0, Sw.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Uw(vw[ww])
            }), (0, Sw.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Fw
            })]
          })
        }
        return null
      })),
      Rw = (0, Dw.memo)((function(ww) {
        let {
          view: Pw
        } = ww;
        const {
          t: Uw
        } = (0, Hw.F)(), Fw = (0, Dw.useRef)(null), uw = function(ww, Pw) {
          const [Uw, Fw] = (0, Dw.useState)(!1);
          return (0, Dw.useLayoutEffect)((() => {
            const Pw = ww.current;
            if (!Pw) return;
            const Uw = document.querySelector(`.${dw.l}`),
              Dw = document.querySelector(`.${dw.o}`),
              uw = () => {
                var ww;
                const uw = Pw.querySelector(".FrontlineTeamTrack"),
                  jw = (0, Lw.getRemInPx)(),
                  pw = Pw.getBoundingClientRect().width - 2 * (null !== (ww = null === uw || void 0 === uw ? void 0 : uw.getBoundingClientRect().width) && void 0 !== ww ? ww : 0),
                  ow = window.innerWidth / 2,
                  Kw = Uw ? Uw.getBoundingClientRect().right : 0,
                  tw = Dw ? Dw.getBoundingClientRect().left : window.innerWidth,
                  ew = Math.min(ow - Kw, tw - ow) - dw.j - pw / 2,
                  Qw = ew < 6 * jw,
                  hw = Qw ? (window.innerWidth - pw) / 2 - dw.j : ew;
                Pw.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(hw,14*jw)))}px`), Fw(Qw)
              };
            uw();
            const jw = new ResizeObserver(uw);
            for (const ww of [Pw, Uw, Dw]) ww && jw.observe(ww);
            return window.addEventListener("resize", uw), () => {
              jw.disconnect(), window.removeEventListener("resize", uw)
            }
          }), [ww, Pw]), Uw
        }(Fw, "scoreboard" === Pw.wire[0]);
        if ("scoreboard" !== Pw.wire[0]) return null;
        const [, jw, pw, ow, Kw, , tw] = Pw.wire, ew = "Red" === jw ? "Blue" : "Red";
        return (0, Sw.jsxs)("div", {
          className: Aw()("FrontlineScoreboardContainer", {
            Below: uw
          }),
          children: [(0, Sw.jsxs)("div", {
            ref: Fw,
            className: "FrontlineScoreboard",
            children: [(0, Sw.jsx)(Vw, {}), (0, Sw.jsx)(Ow, {
              team: jw,
              tickets: pw,
              goal: Kw,
              side: "Friendly"
            }), (0, Sw.jsx)("div", {
              className: "FrontlinePoints",
              children: tw.map((ww => (0, Sw.jsx)(kw, {
                className: "FrontlinePoint",
                point: ww
              }, ww[0])))
            }), (0, Sw.jsx)(Ow, {
              team: ew,
              tickets: ow,
              goal: Kw,
              side: "Enemy"
            })]
          }), (0, Sw.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Sw.jsx)(Jw, {
              endsAt: Pw.endsAt
            }), (0, Sw.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Uw("frontlineHud:ticketGoal", {
                goal: Kw
              })
            })]
          })]
        })
      }));

    function Ow(ww) {
      let {
        team: Pw,
        tickets: Uw,
        goal: Fw,
        side: Dw
      } = ww;
      const {
        t: uw
      } = (0, Hw.F)(), jw = String(Uw).padStart(3, "0"), pw = jw.search(/[1-9]/), ow = -1 === pw ? jw : jw.slice(0, pw), Lw = Math.min(20, Math.floor(Uw / Fw * 20));
      return (0, Sw.jsxs)("div", {
        className: Aw()("FrontlineTeamScore", Dw, `Team-${Pw}`),
        children: [(0, Sw.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Sw.jsx)("span", {
            className: "Lead",
            children: ow
          }), -1 !== pw && jw.slice(pw)]
        }), (0, Sw.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Sw.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: uw(iw[Pw])
          }), (0, Sw.jsx)(Tw, {
            segments: 20,
            lit: Lw
          })]
        })]
      })
    }

    function Tw(ww) {
      let {
        segments: Pw,
        lit: Uw
      } = ww;
      return (0, Sw.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Pw
        }, ((ww, Pw) => (0, Sw.jsx)("i", {
          className: Aw()({
            Lit: Pw < Uw
          })
        }, Pw)))
      })
    }

    function Jw(ww) {
      let {
        endsAt: Pw
      } = ww;
      const Uw = (0, Mw.f)(Pw);
      return (0, Sw.jsx)("div", {
        className: Aw()("FrontlineClock", {
          Urgent: Uw <= 60
        }),
        children: (0, Mw.d)(Uw)
      })
    }

    function Vw() {
      return (0, Sw.jsxs)(Sw.Fragment, {
        children: [(0, Sw.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Sw.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var rw = Uw(66636);
    class Iw {
      constructor(ww) {
        this.hud = ww, this.points = new rw.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ww, Pw) {
        this.points.setRender(ww);
        const Uw = this.hud.getScoreboard().wire;
        if ("scoreboard" === Uw[0] && this.points.hasMarkers())
          for (const [Fw, , , , , , Dw] of Uw[6]) Dw && this.points.update(Fw, Dw[0], Dw[1] + 2.5, Dw[2], Pw)
      }
    }
    var Xw = Uw(9342),
      Nw = Uw(4933);
    const bw = "frontlineRoundEndChanged";
    class wP {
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
      Gt(ww) {
        const Pw = "roundEnd" === ww[0] ? performance.now() + ww[5] : 0;
        this.view = {
          wire: ww,
          key: this.view.key + 1,
          endsAt: Pw
        }, Kw.l.Kt(bw, this.view, !0)
      }
    }
    var PP = Uw(4084);
    const UP = (0, Dw.lazy)((() => (0, Nw.d)(Promise.all([Uw.e(325), Uw.e(295)]).then((() => Uw(68865))), (ww => ww.FrontlineMvpLineup)))),
      FP = [4800, 4e3, 3200],
      DP = [1, 0, 2],
      uP = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      jP = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function pP(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, qw.m)(bw, Pw.getView()),
        Fw = (0, Mw.e)(Uw.endsAt);
      return "roundEnd" !== Uw.wire[0] || 1e3 * Fw < -2e3 ? null : (0, Sw.jsx)(oP, {
        wire: Uw.wire,
        secondsLeft: Math.max(0, Math.ceil(Fw))
      }, Uw.key)
    }
    const oP = (0, Dw.memo)((function(ww) {
      let {
        wire: Pw,
        secondsLeft: Uw
      } = ww;
      const {
        t: uw
      } = (0, Hw.F)();
      (0, Dw.useEffect)((() => (0, PP.h)()), []);
      const [, jw, pw, ow, Lw, , Kw, tw] = Pw, ew = (0, Dw.useMemo)((() => DP.filter((ww => ww < tw.length))), [tw]), Qw = (0, Dw.useMemo)((() => ew.map((ww => {
        const [, , , , , Pw, Uw] = tw[ww];
        return {
          cosmetics: Fw.map(((ww, Uw) => [ww, Pw[Uw]])),
          size: 0 === ww ? 1.15 : .85,
          heldGun: {
            name: Uw,
            aimed: 0 === ww
          },
          showAfterMs: FP[ww]
        }
      }))), [tw, ew]);
      return (0, Sw.jsxs)("div", {
        className: Aw()("FrontlineRoundEnd", `Result-${jw}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Sw.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Sw.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Sw.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Sw.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Sw.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (hw = uw(uP[jw]), /\p{Script=Arabic}/u.test(hw) ? [hw] : (0, Xw.d)(hw)).map(((ww, Pw) => (0, Sw.jsx)("span", {
              style: {
                "--letter": Pw
              },
              children: ww
            }, Pw)))]
          }), (0, Sw.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [pw && "victory" === jw && (0, Sw.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: uw("frontlineRoundEnd:comeback")
            }), (0, Sw.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Sw.jsx)("b", {
                className: "Friendly",
                children: ow
              }), " \u2013 ", (0, Sw.jsx)("b", {
                className: "Enemy",
                children: Lw
              })]
            })]
          })]
        }), ew.length > 0 && (0, Sw.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": ew.length
          },
          children: [(0, Sw.jsx)(Dw.Suspense, {
            fallback: null,
            children: (0, Sw.jsx)(UP, {
              className: "FrontlineRoundEndLineup",
              players: Qw
            })
          }), ew.map((ww => (0, Sw.jsx)(LP, {
            mvp: tw[ww],
            place: ww
          }, ww)))]
        }), (0, Sw.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: uw("frontlineRoundEnd:nextFront", {
            map: Kw,
            seconds: String(Uw)
          })
        })]
      });
      var hw
    }));

    function LP(ww) {
      let {
        mvp: Pw,
        place: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Hw.F)(), [Dw, uw, jw, pw, ow] = Pw, [Lw, Kw] = Fw(function(ww, Pw) {
        return 1 === Pw && "damage" !== ww ? `frontlineRoundEnd:${ww}One` : `frontlineRoundEnd:${ww}`
      }(jw, pw), {
        name: "\0",
        count: pw.toLocaleString()
      }).split("\0");
      return (0, Sw.jsxs)("div", {
        className: Aw()("FrontlineMvpCard", `Place-${Uw+1}`, `Team-${uw}`),
        style: {
          "--revealMs": `${FP[Uw]}ms`
        },
        children: [(0, Sw.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Sw.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Sw.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Fw(jP[Uw])
        }), (0, Sw.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Lw, (0, Sw.jsx)("span", {
            className: "FrontlineMvpName",
            children: Dw
          }), Kw]
        }), (0, Sw.jsx)("div", {
          className: "FrontlineMvpKit",
          children: ow
        })]
      })
    }
    const KP = function(ww, Pw, Uw, Fw) {
      let {
        localPlayerId: pw
      } = Fw;
      const ow = new Yw,
        Lw = new wP;
      let Kw = null,
        tw = null,
        ew = null,
        Qw = null,
        hw = null,
        Ew = [!1, !1];
      const Zw = () => {
        var ww, Pw;
        const [Uw, Fw] = Ew;
        null === (ww = tw) || void 0 === ww || ww.XM(!Uw), null === (Pw = ew) || void 0 === Pw || Pw.XM(!Fw)
      };
      return {
        onCreate: ww => {
          Kw = ww, tw = new sw(ww, pw), ew = new jw.e(ww, pw), Qw = new Iw(ow), Zw(), hw = (0, uw.W)((0, Dw.createElement)(Dw.Fragment, null, (0, Dw.createElement)(Cw, {
            hud: ow,
            crosshair: tw,
            damage: ew,
            markers: Qw
          }), (0, Dw.createElement)(pP, {
            controller: Lw
          })))
        },
        onClose: () => {
          var ww, Pw, Uw, Fw;
          null === (ww = hw) || void 0 === ww || ww(), null === (Pw = tw) || void 0 === Pw || Pw.dispose(), tw = null, null === (Uw = ew) || void 0 === Uw || Uw.dispose(), ew = null, null === (Fw = Qw) || void 0 === Fw || Fw.points.dispose(), Qw = null, Kw = null
        },
        onAfterRender: (ww, Pw) => {
          var Uw, Fw, Dw, uw, jw;
          null === (Uw = tw) || void 0 === Uw || Uw.frame(ww, Pw.tanHalfFovY), null === (Fw = ew) || void 0 === Fw || Fw.frame(Pw.cameraHeading), null === (Dw = Qw) || void 0 === Dw || Dw.frame(Pw, null !== (uw = null === (jw = Kw) || void 0 === jw ? void 0 : jw.getPositionView(pw)) && void 0 !== uw ? uw : null)
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          "frontlineHud" === ww ? ow.Gt(Pw) : "frontlineScoreboard" === ww ? ow.receiveScoreboard(Pw) : "frontlineRoundEnd" === ww ? Lw.Gt(Pw) : "frontlinePrefs" === ww && (Ew = Pw, Zw())
        }
      }
    }
  },
  66627: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(1428);
    const uw = (0, Fw.memo)((function(ww) {
      let {
        controller: Pw
      } = ww;
      return (0, Dw.jsxs)("div", {
        className: "DamageFeedback",
        ref: Pw.bindElement,
        children: [(0, Dw.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Dw.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Dw.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66624: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Lw
    });
    var Fw = Uw(4332),
      Dw = Uw(25);
    const uw = "DamageFeedbackArcsShown",
      jw = "DamageFeedbackLowShown",
      pw = .45,
      ow = .2;
    class Lw {
      constructor(ww, Pw) {
        let {
          arcs: Uw = !0,
          edgeGlow: Fw = !0,
          lowHealthShade: uw = !0,
          enabled: jw = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ww, this.localPlayerId = Pw, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.ku = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ww => {
          var Pw, Uw;
          this.clearHits(), this.root = ww, this.lowLayer = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".DamageFeedbackLow")) && void 0 !== Pw ? Pw : null, this.arcLayer = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".DamageFeedbackArcs")) && void 0 !== Uw ? Uw : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Uw,
          edgeGlow: Fw,
          lowHealthShade: uw
        }, this.enabled = jw, this.token = Dw.l.subscribe("damagedByOtherPlayer", (ww => {
          let {
            direction: Pw,
            Su: Uw
          } = ww;
          this.onHurt(Pw, Uw)
        })), this.syncHealth(), this.showBodyClasses()
      }
      XM(ww) {
        ww !== this.enabled && (this.enabled = ww, this.showBodyClasses(), ww || this.clearHits(), this.showRoot())
      }
      frame(ww) {
        this.syncHealth(), this.cameraHeading = ww;
        for (const Pw of this.arcs) this.drawArcAngle(Pw)
      }
      dispose() {
        Dw.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(uw, jw)
      }
      showBodyClasses() {
        document.body.classList.toggle(uw, this.enabled && this.parts.arcs), document.body.classList.toggle(jw, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ww;
        const Pw = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Uw = null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.watchingId) && void 0 !== ww ? ww : null;
        Uw !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Uw);
        const Dw = (0, Fw.f)(Pw, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          uw = (0, Fw.f)(Pw, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          jw = (0, Fw.f)(Pw, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Dw, this.readHealth) && Object.is(uw, this.readShield) && Object.is(jw, this.readMaxHealth)) return;
        if (this.readHealth = Dw, this.readShield = uw, this.readMaxHealth = jw, null === Dw || void 0 === Dw || !jw) return this.lastHealthPool = null, this.maxHealth = null, this.ku = 1, this.dead = !1, void this.drawLow();
        const pw = Dw + (null !== uw && void 0 !== uw ? uw : 0);
        if (null !== this.lastHealthPool && pw < this.lastHealthPool) {
          const ww = performance.now(),
            Pw = (this.lastHealthPool - pw) / jw;
          this.lastDrop = ww - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Pw,
            at: this.lastDrop.at
          } : {
            frac: Pw,
            at: ww
          }
        }
        this.dead = Dw <= 0, this.dead && this.clearHits(), this.lastHealthPool = pw, this.maxHealth = jw, this.ku = Dw > 0 ? Dw / jw : 1, this.drawLow()
      }
      onHurt(ww, Pw) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Uw = Math.min(1, this.takeDamageFrac(Pw) / .3);
        null !== ww && this.parts.arcs && this.showArc(ww, Uw), this.parts.edgeGlow && this.flashEdge(null === ww ? null : ww - this.cameraHeading, .4 + .6 * Uw)
      }
      takeDamageFrac(ww) {
        if (void 0 !== ww && this.maxHealth) return ww / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Pw
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Pw
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ww = tw((pw - this.ku) / .25),
          Pw = tw((ow - this.ku) / .15000000000000002),
          Uw = this.ku < pw;
        this.lowLayer.classList.toggle("Active", Uw), this.lowLayer.classList.toggle("Critical", this.ku < ow), this.lowLayer.style.opacity = String(Uw ? .55 + .3 * ww + .15 * Pw : 0)
      }
      showArc(ww, Pw) {
        var Uw, Fw;
        if (!this.arcLayer) return;
        let Dw = this.arcs.find((Pw => Kw(Pw.direction, ww) < .6));
        if (!Dw) {
          const Pw = document.createElement("div");
          Pw.className = "DamageFeedbackArc", Pw.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Pw), Dw = {
            element: Pw,
            direction: ww,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Dw)
        }
        Dw.direction = ww, this.drawArcAngle(Dw);
        const uw = Dw.fade ? Number(getComputedStyle(Dw.element).opacity) : 0;
        null === (Uw = Dw.fade) || void 0 === Uw || Uw.cancel(), null === (Fw = Dw.pop) || void 0 === Fw || Fw.cancel(), Dw.element.style.opacity = "1";
        const jw = Dw.element.animate([{
          opacity: uw
        }, {
          opacity: 1
        }], 144);
        Dw.fade = jw, Dw.pop = Dw.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Pw
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const pw = Dw;
        jw.onfinish = () => {
          if (pw.fade !== jw) return;
          const ww = pw.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ww.startTime = jw.startTime, pw.fade = ww, ww.onfinish = () => {
            pw.fade === ww && (pw.element.remove(), ew(this.arcs, pw))
          }
        }
      }
      drawArcAngle(ww) {
        const Pw = ww.direction - this.cameraHeading;
        (null === ww.drawnAngle || Math.abs(Pw - ww.drawnAngle) > .005) && (ww.drawnAngle = Pw, ww.element.style.rotate = `${Pw}rad`)
      }
      flashEdge(ww, Pw) {
        var Uw, Fw, Dw;
        if (!this.root) return;
        let uw = this.flashes.find((Pw => null === Pw.angle || null === ww ? Pw.angle === ww : Kw(Pw.angle, ww) < .5));
        if (!uw) {
          const Pw = document.createElement("div");
          Pw.className = "DamageFeedbackFlash";
          const Uw = Pw.appendChild(document.createElement("div"));
          Uw.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Pw, this.arcLayer), uw = {
            element: Pw,
            glow: Uw,
            angle: ww,
            level: 0,
            animation: null
          }, this.flashes.push(uw)
        }
        const jw = null === (Uw = uw.animation) || void 0 === Uw || null === (Fw = Uw.effect) || void 0 === Fw ? void 0 : Fw.getComputedTiming().progress,
          pw = null === jw || void 0 === jw ? 0 : uw.level * (1 - jw);
        uw.level = Math.min(1, Math.max(Pw, pw + .6 * Pw)), uw.angle = ww;
        const {
          x: ow,
          y: Lw,
          rx: tw,
          ry: Qw
        } = function(ww, Pw) {
          const Uw = window.innerWidth,
            Fw = window.innerHeight;
          if (null === ww) return {
            x: Uw / 2,
            y: Fw / 2,
            rx: 0,
            ry: 0
          };
          const Dw = Math.sin(ww),
            uw = -Math.cos(ww),
            jw = Uw / 2 / Math.max(1e-6, Math.abs(Dw)),
            pw = Fw / 2 / Math.max(1e-6, Math.abs(uw)),
            ow = Math.min(jw, pw),
            Lw = Math.round(Uw / 2 + Dw * ow),
            Kw = Math.round(Fw / 2 + uw * ow),
            tw = Fw / 100 * (.85 + .25 * Pw),
            ew = jw <= pw,
            Qw = Math.round((ew ? 30 : 74) * tw),
            hw = Math.round((ew ? 58 : 26) * tw);
          return {
            x: Lw,
            y: Kw,
            rx: Qw,
            ry: hw
          }
        }(ww, uw.level), {
          style: hw
        } = uw.glow;
        uw.glow.classList.toggle("Everywhere", null === ww), hw.setProperty("--glowX", `${ow}px`), hw.setProperty("--glowY", `${Lw}px`), hw.setProperty("--glowRx", `${tw}px`), hw.setProperty("--glowRy", `${Qw}px`), uw.element.style.transformOrigin = `${ow}px ${Lw}px`, null === (Dw = uw.animation) || void 0 === Dw || Dw.cancel();
        const Ew = uw.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: uw.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * uw.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * uw.level
        });
        uw.animation = Ew;
        const Zw = uw;
        Ew.onfinish = () => {
          Zw.animation === Ew && (Zw.element.remove(), ew(this.flashes, Zw))
        }
      }
      clearHits() {
        for (const Fw of this.arcs) {
          var ww, Pw;
          null === (ww = Fw.fade) || void 0 === ww || ww.cancel(), Fw.fade = null, null === (Pw = Fw.pop) || void 0 === Pw || Pw.cancel(), Fw.element.remove()
        }
        this.arcs.length = 0;
        for (const Fw of this.flashes) {
          var Uw;
          null === (Uw = Fw.animation) || void 0 === Uw || Uw.cancel(), Fw.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Kw(ww, Pw) {
      return Math.abs(Math.atan2(Math.sin(ww - Pw), Math.cos(ww - Pw)))
    }

    function tw(ww) {
      return Math.max(0, Math.min(1, ww))
    }

    function ew(ww, Pw) {
      const Uw = ww.indexOf(Pw); - 1 !== Uw && ww.splice(Uw, 1)
    }
  },
  9342: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    const Fw = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Dw(ww) {
      return null === Fw ? Array.from(ww) : Array.from(Fw.segment(ww), (ww => {
        let {
          segment: Pw
        } = ww;
        return Pw
      }))
    }
  },
  66406: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => uw
    });
    const Fw = new WeakMap;

    function Dw(ww) {
      let Pw = Fw.get(ww);
      return Pw || (Pw = {
        hidden: ww.hidden,
        x: NaN,
        y: NaN
      }, Fw.set(ww, Pw)), Pw
    }

    function uw(ww, Pw) {
      const Uw = Dw(ww);
      Uw.hidden !== Pw && (Uw.hidden = Pw, ww.hidden = Pw)
    }

    function jw(ww, Pw, Uw) {
      const Fw = Dw(ww);
      Fw.x === Pw && Fw.y === Uw || (Fw.x = Pw, Fw.y = Uw, ww.style.translate = `${Pw}vw ${Uw}vh`)
    }
  },
  42622: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = {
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
for (const ww in modules) Object.freeze(modules[ww]);