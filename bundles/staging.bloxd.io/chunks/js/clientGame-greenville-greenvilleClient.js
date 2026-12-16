export const id = 23;
export const ids = [23];
export const modules = {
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
  42882: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(42890);
    async function Dw() {
      const {
        averageColors: ww
      } = await Uw.e(10).then((() => Uw(39122)));
      return new Fw.b(ww)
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
  66223: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow,
      e: () => jw,
      i: () => pw,
      j: () => Lw,
      n: () => tw,
      q: () => ew,
      r: () => Kw
    });
    const Fw = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Dw = [0, 1, 2, 0, 2, 3],
      uw = [4, 5];

    function jw(ww, Pw, Uw, Fw, Dw) {
      for (let jw = 0; jw < 6; jw++) uw.includes(jw) === Dw && Qw(ww, Pw, Uw, Fw, jw)
    }

    function pw(ww, Pw, Uw, Fw) {
      for (let Dw = 0; Dw < 6; Dw++) Qw(ww, Pw, Uw, Fw, Dw)
    }

    function ow(ww, Pw, Uw, Fw, Dw) {
      for (let uw = 0; uw < 3; uw++) {
        const [jw, ow] = [(uw + 1) % 3, (uw + 2) % 3];
        for (const Lw of [-1, 1])
          for (const Kw of [-1, 1]) {
            const tw = [Uw[0], Uw[1], Uw[2]];
            tw[jw] += Lw * Fw[jw] / 2, tw[ow] += Kw * Fw[ow] / 2;
            const ew = [Dw, Dw, Dw];
            ew[uw] = Fw[uw] + Dw, pw(ww, Pw, tw, ew)
          }
      }
    }

    function Lw(ww, Pw, Uw, uw, jw) {
      for (let pw = 0; pw < 6; pw++)
        for (const ow of [0, 1]) {
          const [Lw, Kw, tw] = [ow + 2, ow + 1, (ow + 3) % 4], ew = ww.length / 3;
          for (const [Pw, Dw] of [
              [ow, Kw],
              [Lw, Kw],
              [Lw, tw],
              [ow, tw]
            ])
            for (let ow = 0; ow < 3; ow++) {
              const Lw = Fw[3 * (4 * pw + Pw) + ow],
                Kw = Fw[3 * (4 * pw + Dw) + ow];
              ww.push((Lw + (Kw - Lw) * jw) * uw / 2 + Uw[ow])
            }
          for (const ww of Dw) Pw.push(ew + ww)
        }
    }

    function Kw(ww, Pw, Uw) {
      const Fw = [Pw[0] - ww[0], Pw[1] - ww[1], Pw[2] - ww[2]],
        Dw = [(ww[0] + Pw[0]) / 2, (ww[1] + Pw[1]) / 2, (ww[2] + Pw[2]) / 2],
        uw = [];
      for (let jw = 0; jw < 3; jw++) {
        const pw = (jw + 1) % 3,
          ow = (jw + 2) % 3;
        for (const Lw of [ww[pw], Pw[pw]])
          for (const Kw of [ww[ow], Pw[ow]]) {
            const ww = [0, 0, 0],
              Pw = [Uw, Uw, Uw];
            ww[jw] = Dw[jw], Pw[jw] = Fw[jw] + Uw, ww[pw] = Lw, ww[ow] = Kw, uw.push([ww, Pw])
          }
      }
      return uw
    }

    function tw(ww, Pw, Uw) {
      const Fw = Pw[0][0],
        Dw = [],
        uw = [];
      for (const [jw, ow] of Pw) pw(Dw, uw, [jw[0] - Fw[0], jw[1] - Fw[1], jw[2] - Fw[2]], ow);
      return ww.createGameMesh({
        positions: Dw,
        indices: uw
      }, Uw, Fw)
    }

    function ew(ww, Pw, Uw, Fw) {
      const Dw = [],
        uw = [];
      for (const [jw, ow, Lw, Kw, tw, ew] of Pw) pw(Dw, uw, [Kw + .5, tw + .5, ew + .5], [jw, ow, Lw]);
      return ww.createGameMesh({
        positions: Dw,
        indices: uw
      }, Uw, Fw)
    }

    function Qw(ww, Pw, Uw, uw, jw) {
      let [pw, ow, Lw] = Uw, [Kw, tw, ew] = uw;
      const Qw = ww.length / 3;
      for (let Dw = 4 * jw; Dw < 4 * jw + 4; Dw++) ww.push(Fw[3 * Dw] * Kw / 2 + pw, Fw[3 * Dw + 1] * tw / 2 + ow, Fw[3 * Dw + 2] * ew / 2 + Lw);
      for (const Fw of Dw) Pw.push(Qw + Fw)
    }
  },
  66400: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      e: () => pw
    });
    var Fw = Uw(472),
      Dw = Uw(38707),
      uw = Uw(6183);

    function jw(ww) {
      const Pw = (0, uw.d)(ww);
      return (0, Fw.Xb)(ww, void 0 === Pw ? void 0 : (0, Dw.displayNameOf)(Pw))
    }

    function pw(ww, Pw) {
      return ww(jw(Pw))
    }
  },
  66656: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Ij
    });
    const Fw = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Dw = Uw(76),
      uw = Uw(25),
      jw = Uw(66659),
      pw = Uw(4355),
      ow = Uw(4349),
      Lw = Uw(66636),
      Kw = Uw(4822);
    const tw = "greenvilleBackpackView";
    class ew {
      constructor(ww, Pw) {
        this.Kt = ww, this.onCentredBurst = Pw, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Gt(ww) {
        if ("hide" === ww[0]) this.view = null;
        else if ("show" === ww[0]) {
          var Pw, Uw;
          const [, Fw, Dw, uw, jw] = ww;
          this.view = {
            bag: Fw,
            capacity: Dw,
            shardsPerItem: uw,
            pile: jw.flatMap((ww => {
              let [Pw, Uw] = ww;
              return Array(Uw).fill(Pw)
            })),
            total: jw.reduce(((ww, Pw) => {
              let [, Uw] = Pw;
              return ww + Uw
            }), 0),
            contents: jw,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Pw = null === (Uw = this.view) || void 0 === Uw ? void 0 : Uw.unload) && void 0 !== Pw ? Pw : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ww[0]} with no backpack shown`);
          if ("unload" === ww[0]) {
            const Pw = this.view.total >= this.view.capacity && !(0, Kw.d)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ww[1],
                bursting: Pw
              }
            }, Pw && this.startBurst()
          } else {
            var Fw, Dw;
            const Pw = ww[1],
              Uw = this.view.contents.find((ww => {
                let [Uw] = ww;
                return Uw === Pw
              })),
              uw = this.view.contents.filter((ww => {
                let [Uw] = ww;
                return Uw !== Pw
              })),
              jw = null !== (Fw = null === Uw || void 0 === Uw ? void 0 : Uw[1]) && void 0 !== Fw ? Fw : 0,
              pw = null !== (Dw = null === Uw || void 0 === Uw ? void 0 : Uw[2]) && void 0 !== Dw ? Dw : 0;
            "shard" === ww[0] ? this.view = {
              ...this.view,
              contents: [...uw, [Pw, jw, pw + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...uw, [Pw, jw + 1, 0]],
              pile: [...this.view.pile, Pw],
              arrival: {
                item: Pw,
                token: ++this.arrivalToken,
                fromShards: pw > 0
              }
            }
          }
        }
        this.Kt(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ww;
          this.burstTimer = null;
          const Pw = null === (ww = this.view) || void 0 === ww ? void 0 : ww.unload;
          Pw && (this.view = {
            ...this.view,
            unload: {
              ...Pw,
              bursting: !1
            }
          }, this.Kt(this.view))
        }), 900)
      }
    }
    var Qw = Uw(1390),
      hw = Uw.n(Qw),
      Ew = Uw(41992),
      Zw = Uw(2780),
      gw = Uw(5328),
      Ww = Uw(1938);
    const nw = Uw.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const sw = Uw.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var aw = Uw(1428);
    const Aw = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: nw,
          front: sw
        }
      },
      lw = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      dw = (0, Dw.forwardRef)((function(ww, Pw) {
        let {
          bag: Uw,
          contents: Fw,
          pile: Dw,
          capacity: uw,
          full: jw,
          children: pw
        } = ww;
        const ow = Aw[Uw];
        return (0, aw.jsxs)("div", {
          ref: Pw,
          className: hw()("GreenvilleBackpackBag", ow.className, {
            Full: jw
          }),
          children: [pw, (0, aw.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: ow.back,
            alt: "",
            draggable: !1
          }), "rucksack" === Uw && (0, aw.jsx)(qw, {
            contents: Fw,
            capacity: uw
          }), "basket" === Uw && (0, aw.jsx)(Mw, {
            pile: Dw
          }), null !== ow.front && (0, aw.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: ow.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function Hw() {
      for (const {
          back: ww,
          front: Pw
        }
        of Object.values(Aw))
        for (const Uw of null === Pw ? [ww] : [ww, Pw]) {
          const ww = new Image;
          ww.src = Uw, ww.decode().catch((ww => {
            console.error("[greenville] bag art failed to load", Uw, ww)
          }))
        }
    }

    function qw(ww) {
      let {
        contents: Pw,
        capacity: Uw
      } = ww;
      const Fw = [...Pw].sort(((ww, Pw) => {
        let [Uw] = ww, [Fw] = Pw;
        return Uw.localeCompare(Fw)
      }));
      let Dw = 0;
      return (0, aw.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: Fw.map((ww => {
          let [Pw, Fw] = ww;
          const uw = Math.min(1 - Dw, Fw / Uw),
            jw = (0, aw.jsx)(mw, {
              item: Pw,
              below: Dw,
              share: uw
            }, Pw);
          return Dw += uw, jw
        }))
      })
    }

    function Mw(ww) {
      let {
        pile: Pw
      } = ww;
      return (0, aw.jsx)(aw.Fragment, {
        children: Pw.map(((ww, Pw) => {
          const [Uw, Fw, Dw] = lw[Pw];
          return (0, aw.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${Uw}%`,
              top: `${Fw}%`,
              rotate: `${Dw}deg`
            },
            children: (0, aw.jsx)(Zw.e, {
              itemName: ww,
              amount: 0
            })
          }, Pw)
        }))
      })
    }
    const mw = (0, Dw.memo)((function(ww) {
      let {
        item: Pw,
        below: Uw,
        share: Fw
      } = ww;
      return (0, aw.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Uw})`,
          height: `calc(var(--rise) * ${Fw} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ww, Uw) => (0, aw.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, aw.jsx)(Zw.e, {
            itemName: Pw,
            amount: 0
          })
        }, Uw)))
      })
    }));
    var fw = Uw(97),
      Bw = Uw(18),
      zw = Uw(2590),
      Yw = Uw(1527);
    const Sw = [{
      transform: "scale(1)"
    }, {
      transform: "scale(1.18, 0.78)",
      offset: .2
    }, {
      transform: "scale(0.88, 1.22) rotate(-5deg)",
      offset: .45
    }, {
      transform: "scale(1.05, 0.96) rotate(3deg)",
      offset: .7
    }, {
      transform: "scale(1)"
    }];

    function iw(ww, Pw) {
      const Uw = ww.getBoundingClientRect(),
        Fw = Pw.left + Pw.width / 2 - (Uw.left + Uw.width / 2);
      return ww.animate([{
        transform: `translate(${Fw}px, ${Pw.bottom-Uw.bottom}px) scale(${Pw.width/Uw.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function kw(ww) {
      let {
        view: Pw,
        bursting: Uw,
        leaving: Fw,
        bagRef: uw,
        cornerBag: jw,
        leftFrom: pw
      } = ww;
      const {
        t: ow
      } = (0, Yw.F)(), {
        isTouchScreen: Lw
      } = (0, Bw.p)(["isTouchScreen"]), tw = (0, Dw.useRef)(null), ew = (0, Dw.useRef)(Uw).current;
      return (0, Dw.useLayoutEffect)((() => {
        const ww = tw.current,
          Pw = ew || (0, Kw.d)() ? null : iw(ww, jw.current.getBoundingClientRect());
        return () => {
          pw.current = ww.getBoundingClientRect(), null === Pw || void 0 === Pw || Pw.cancel()
        }
      }), [ew, jw, pw]), (0, Dw.useLayoutEffect)((() => {
        if (!Uw || (0, Kw.d)()) return;
        const ww = uw.current.animate(Sw, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ww.cancel()
        }
      }), [Uw, uw]), (0, fw.createPortal)((0, aw.jsxs)("div", {
        className: hw()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === Pw.bag,
          Bursting: Uw,
          Leaving: Fw
        }),
        role: "status",
        children: [(0, aw.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: ow("basket" === Pw.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, aw.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, aw.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, aw.jsx)("div", {
            ref: tw,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, aw.jsx)(dw, {
              ref: uw,
              bag: Pw.bag,
              contents: Pw.contents,
              pile: Pw.pile,
              capacity: Pw.capacity,
              full: !Uw
            })
          })]
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === Pw.bag && ow("greenvilleGame:basketReturnClerk"), "rucksack" === Pw.bag && Lw && ow("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === Pw.bag && !Lw && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(zw.e, {
              noaAction: "SpecialAction2"
            }), ow("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var xw = Uw(2629),
      Gw = Uw(66668);
    const vw = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Cw = 1;

    function yw(ww) {
      let {
        x: Pw,
        y: Uw
      } = ww;
      return {
        x: Math.min(Math.max(Pw, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Uw, 32), window.innerHeight - 32)
      }
    }

    function Rw(ww) {
      let {
        unload: Pw,
        from: Uw
      } = ww;
      const Fw = (0, gw.d)(),
        [uw, jw] = (0, Dw.useState)([]),
        [pw, ow] = (0, Dw.useState)([]),
        Lw = (0, Dw.useRef)(null),
        tw = (0, Dw.useRef)(null === Pw || void 0 === Pw ? void 0 : Pw.token);
      (0, Dw.useLayoutEffect)((() => {
        if (null !== Pw && Pw.token !== tw.current && (tw.current = Pw.token, !Fw && !(0, Kw.d)())) {
          const ww = function(ww, Pw) {
            const Uw = Math.max(1, Math.min(4, Math.floor(14 / ww.items.length))),
              Fw = [];
            for (const [uw, jw] of ww.items) {
              const ww = Math.min(jw, Uw);
              for (let Pw = 0; Pw < ww; Pw++) Fw.push({
                item: uw,
                gain: Pw === ww - 1 ? jw : null
              })
            }
            const Dw = {
              x: Pw.left + Pw.width / 2,
              y: Pw.top + .55 * Pw.height
            };
            return Fw.map(((ww, Uw) => {
              let {
                item: uw,
                gain: jw
              } = ww;
              const pw = (240 * (Uw + .5) / Fw.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                ow = Pw.height * (.6 + .35 * Math.random());
              return {
                id: Cw++,
                item: uw,
                order: Uw,
                from: Dw,
                burstTo: yw({
                  x: Dw.x + Math.cos(pw) * ow,
                  y: Dw.y + Math.sin(pw) * ow
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: jw
              }
            }))
          }(Pw, Uw.current.getBoundingClientRect());
          jw((Pw => [...Pw, ...ww]))
        }
      }), [Pw]), (0, Dw.useEffect)((() => () => {
        var ww;
        null === (ww = Lw.current) || void 0 === ww || ww.cancel()
      }), []);
      const ew = (0, Dw.useCallback)(((ww, Pw) => {
          var Uw;
          null !== Pw && void 0 !== Pw && Pw.slot && (null === (Uw = Lw.current) || void 0 === Uw || Uw.cancel(), Lw.current = Pw.element.animate(vw, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Pw && null !== ww.gain) {
            const Uw = Pw.element.getBoundingClientRect(),
              Fw = {
                id: ww.id,
                item: ww.item,
                count: ww.gain,
                at: {
                  x: Uw.left + Uw.width / 2,
                  y: Uw.top
                }
              };
            ow((ww => [...ww, Fw]))
          }
          jw((Pw => Pw.filter((Pw => Pw.id !== ww.id))))
        }), []),
        Qw = (0, Dw.useCallback)((ww => {
          ow((Pw => Pw.filter((Pw => Pw.id !== ww))))
        }), []);
      return (0, fw.createPortal)((0, aw.jsxs)(aw.Fragment, {
        children: [uw.map((ww => (0, aw.jsx)(Tw, {
          flight: ww,
          onLanded: ew
        }, ww.id))), pw.map((ww => (0, aw.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ww.at.x,
            top: ww.at.y
          },
          onAnimationEnd: () => {
            Qw(ww.id)
          },
          children: ["+", ww.count, (0, aw.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, aw.jsx)(Zw.e, {
              itemName: ww.item,
              amount: 0
            })
          })]
        }, ww.id)))]
      }), document.body)
    }

    function Ow(ww, Pw, Uw) {
      let {
        x: Fw,
        y: Dw
      } = ww;
      return `translate(${Fw}px, ${Dw}px) scale(${Pw}) rotate(${Uw}deg)`
    }

    function Tw(ww) {
      let {
        flight: Pw,
        onLanded: Uw
      } = ww;
      const Fw = (0, Dw.useRef)(null);
      return (0, Dw.useEffect)((() => {
        const {
          from: ww,
          burstTo: Dw,
          spinDeg: uw,
          order: jw
        } = Pw, pw = Fw.current, ow = pw.animate([{
          transform: Ow(ww, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: Ow(Dw, 1.3, uw),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * jw,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let Lw = null;
        return ow.onfinish = () => {
          const ww = function(ww) {
            const Pw = xw.gameBridge.latest("hotbar").items.findIndex((Pw => (null === Pw || void 0 === Pw ? void 0 : Pw.name) === ww)),
              Uw = -1 === Pw ? null : (0, Gw.c)(Pw);
            if (null !== Uw) return {
              element: Uw,
              slot: !0
            };
            const Fw = document.querySelector(".HotBar");
            return null === Fw ? null : {
              element: Fw,
              slot: !1
            }
          }(Pw.item);
          if (null === ww) return void Uw(Pw, null);
          const Fw = ww.element.getBoundingClientRect();
          Lw = pw.animate([{
            transform: Ow(Dw, 1.3, uw),
            easing: "ease-out"
          }, {
            transform: Ow({
              x: Dw.x,
              y: Dw.y - 24
            }, 1.4, 1.1 * uw),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: Ow({
              x: Fw.left + Fw.width / 2,
              y: Fw.top + Fw.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * jw,
            fill: "both"
          }), Lw.onfinish = () => {
            Uw(Pw, ww)
          }
        }, () => {
          ow.onfinish = null, ow.cancel(), null !== Lw && (Lw.onfinish = null, Lw.cancel())
        }
      }), [Pw, Uw]), (0, aw.jsx)("div", {
        ref: Fw,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, aw.jsx)(Zw.e, {
          itemName: Pw.item,
          amount: 0
        })
      })
    }
    const Jw = 1800,
      Vw = [{
        transform: "scale(1)"
      }, {
        transform: "scale(1.12, 0.86)",
        offset: .3
      }, {
        transform: "scale(0.96, 1.05)",
        offset: .65
      }, {
        transform: "scale(1)"
      }],
      rw = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let Iw = 1;

    function Xw(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(tw, null), (0, Dw.useEffect)(Hw, []);
      const Uw = Pw.getView();
      return null === Uw ? null : (0, aw.jsx)(Ew.f, {
        placement: "bottomLeft",
        children: (0, aw.jsx)(Nw, {
          view: Uw
        })
      })
    }

    function Nw(ww) {
      let {
        view: Pw
      } = ww;
      const Uw = (0, gw.d)(),
        [Fw, uw] = (0, Dw.useState)([]),
        jw = (0, Dw.useRef)(null),
        pw = (0, Dw.useRef)(null),
        ow = (0, Dw.useRef)(null),
        Lw = (0, Dw.useRef)(null),
        tw = (0, Dw.useRef)([]),
        ew = (0, Dw.useRef)({
          arrival: Pw.arrival,
          showToken: Pw.showToken
        }),
        {
          arrival: Qw,
          showToken: Ew,
          unload: Ww
        } = Pw,
        nw = null !== Ww && Ww.bursting;
      (0, Dw.useLayoutEffect)((() => {
        var ww;
        if (Ew !== ew.current.showToken) uw([]);
        else if (null !== Qw && Qw.token !== (null === (ww = ew.current.arrival) || void 0 === ww ? void 0 : ww.token) && !(0, Kw.d)()) {
          const ww = {
            id: Iw++,
            item: Qw.item,
            fromShards: Qw.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          uw((Pw => Pw.length < 6 ? [...Pw, ww] : Pw))
        }
        ew.current = {
          arrival: Qw,
          showToken: Ew
        }
      }), [Qw, Ew]), (0, Dw.useEffect)((() => () => {
        for (const ww of tw.current) ww.cancel()
      }), []);
      const sw = (0, Dw.useCallback)((() => {
          for (const ww of tw.current) ww.cancel();
          tw.current = [jw.current.animate(Vw, {
            duration: 300,
            easing: "ease-out"
          }), Lw.current.animate(rw, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Aw = (0, Dw.useCallback)((ww => {
          uw((Pw => Pw.filter((Pw => Pw.id !== ww)))), sw()
        }), [sw]),
        lw = Pw.total - Fw.length,
        Hw = lw >= Pw.capacity,
        qw = function(ww) {
          const [Pw, Uw] = (0, Dw.useState)(null);
          return (0, Dw.useLayoutEffect)((() => {
            if (!ww) return void Uw(null);
            Uw("shown");
            const Pw = window.setTimeout((() => {
                Uw("leaving")
              }), Jw),
              Fw = window.setTimeout((() => {
                Uw(null)
              }), 2050);
            return () => {
              window.clearTimeout(Pw), window.clearTimeout(Fw)
            }
          }), [ww]), Pw
        }("basket" === Pw.bag && Hw),
        Mw = !Uw && ("basket" === Pw.bag ? null !== qw : Hw || nw);
      (0, Dw.useLayoutEffect)((() => {
        const ww = ow.current;
        if (Mw || null === ww) return;
        if (ow.current = null, (0, Kw.d)()) return;
        const Pw = iw(jw.current, ww);
        return () => {
          Pw.cancel()
        }
      }), [Mw]);
      const mw = Pw.contents.map((ww => {
          let [Uw, Dw, uw] = ww;
          const jw = Fw.filter((ww => ww.item === Uw)),
            pw = jw.some((ww => ww.fromShards));
          return [Uw, Dw - jw.length, pw ? Pw.shardsPerItem : uw]
        })),
        fw = mw.filter((ww => {
          let [, Pw, Uw] = ww;
          return Pw > 0 || Uw > 0
        })).reverse().slice(0, 4);
      return (0, aw.jsxs)("div", {
        className: hw()("GreenvilleBackpack", {
          Basket: "basket" === Pw.bag,
          Away: Mw
        }),
        children: [(0, aw.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, aw.jsx)("span", {
            ref: Lw,
            className: hw()("GreenvilleBackpackTotal", {
              Full: Hw
            }),
            children: lw
          }), (0, aw.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Pw.capacity]
          })]
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, aw.jsx)(dw, {
            ref: jw,
            bag: Pw.bag,
            contents: mw,
            pile: Pw.pile.slice(0, Pw.pile.length - Fw.length),
            capacity: Pw.capacity,
            full: Hw,
            children: Fw.map((ww => (0, aw.jsx)(wP, {
              drop: ww,
              onLanded: Aw
            }, ww.id)))
          }), Mw && (0, aw.jsx)(kw, {
            view: Pw,
            bursting: nw,
            leaving: "leaving" === qw,
            bagRef: pw,
            cornerBag: jw,
            leftFrom: ow
          }), (0, aw.jsx)(Rw, {
            unload: Ww,
            from: Mw ? pw : jw
          }), (0, aw.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: fw.length > 0 && (0, aw.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: fw.map((ww => {
                let [Uw, Fw, Dw] = ww;
                return (0, aw.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, aw.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, aw.jsx)(Zw.e, {
                      itemName: Uw,
                      amount: 0
                    })
                  }), Fw > 0 && (0, aw.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Fw]
                  }), Dw > 0 && (0, aw.jsx)(bw, {
                    shards: Dw,
                    shardsPerItem: Pw.shardsPerItem
                  })]
                }, Uw)
              }))
            })
          })]
        })]
      })
    }

    function bw(ww) {
      let {
        shards: Pw,
        shardsPerItem: Uw
      } = ww;
      return (0, aw.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Uw
        }, ((ww, Uw) => (0, aw.jsx)("span", {
          className: hw()("GreenvilleBackpackShard", {
            Filled: Uw < Pw
          })
        }, Uw)))
      })
    }

    function wP(ww) {
      let {
        drop: Pw,
        onLanded: Uw
      } = ww;
      const Fw = (0, Dw.useRef)(null);
      return (0, Dw.useLayoutEffect)((() => {
        const {
          driftEm: ww,
          spinDeg: Dw
        } = Pw, uw = Fw.current.animate([{
          transform: `translate(${ww}em, -3.2em) rotate(${Dw}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ww}em, -2.4em) rotate(${.7*Dw}deg) scale(1.1)`,
          opacity: 1,
          offset: .25
        }, {
          transform: "translate(0, 0.3em) rotate(0deg) scale(0.7)",
          opacity: 1,
          offset: .85
        }, {
          transform: "translate(0, 1em) scale(0.5)",
          opacity: 1
        }], {
          duration: 420,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        });
        return uw.onfinish = () => {
          Uw(Pw.id)
        }, () => {
          uw.onfinish = null, uw.cancel()
        }
      }), [Pw, Uw]), (0, aw.jsx)("div", {
        ref: Fw,
        className: "GreenvilleBackpackFalling",
        children: (0, aw.jsx)(Zw.e, {
          itemName: Pw.item,
          amount: 0
        })
      })
    }
    var PP = Uw(38754),
      UP = Uw(4325),
      FP = Uw(1597),
      DP = Uw(4677);
    const uP = "gold",
      jP = "Gold Coin";

    function pP() {
      var ww, Pw;
      return null !== (ww = null === (Pw = (0, UP.n)("currencyAmounts")) || void 0 === Pw ? void 0 : Pw[uP].amount) && void 0 !== ww ? ww : 0
    }
    const oP = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      LP = [{
        transform: "scale(1)",
        filter: "brightness(1)"
      }, {
        transform: "scale(1.3)",
        filter: "brightness(1.5)",
        offset: .3
      }, {
        transform: "scale(1)",
        filter: "brightness(1)"
      }];
    let KP = 1;

    function tP(ww) {
      var Pw;
      let {
        sounds: Uw
      } = ww;
      const Fw = null === (Pw = (0, UP.n)("currencyAmounts")) || void 0 === Pw ? void 0 : Pw[uP];
      return !Fw || Fw.hidden ? null : (0, aw.jsx)(eP, {
        gold: Fw.amount,
        sounds: Uw
      })
    }

    function eP(ww) {
      let {
        gold: Pw,
        sounds: Uw
      } = ww;
      const Fw = (0, gw.d)(),
        [uw, jw] = (0, Dw.useState)([]),
        pw = (0, Dw.useRef)(null),
        ow = (0, Dw.useRef)(null),
        Lw = (0, Dw.useRef)(null),
        tw = (0, Dw.useRef)(null),
        ew = (0, Dw.useRef)(Pw);
      (0, Dw.useLayoutEffect)((() => {
        const ww = Pw - ew.current;
        if (ew.current = Pw, !(ww <= 0) && (Uw.onGain(), !Fw && !(0, Kw.d)())) {
          const Pw = function(ww) {
            const Pw = Math.max(1, Math.min(8, Math.floor(ww))),
              Uw = Math.floor(ww / Pw),
              Fw = [];
            for (let Dw = 0; Dw < Pw; Dw++) {
              const uw = -Math.PI / 2 + (1 === Pw ? 0 : 2.4 * (Dw / (Pw - 1) - .5)) + .3 * (Math.random() - .5),
                jw = 40 + 35 * Math.random();
              Fw.push({
                id: KP++,
                burst: {
                  x: Math.cos(uw) * jw,
                  y: Math.sin(uw) * jw
                },
                gold: Dw === Pw - 1 ? ww - Uw * (Pw - 1) : Uw,
                delayMs: 45 * Dw,
                step: Dw,
                steps: Pw
              })
            }
            return Fw
          }(ww);
          jw((ww => [...ww, ...Pw.slice(0, Math.max(0, 24 - ww.length))]))
        }
      }), [Pw]), (0, Dw.useEffect)((() => () => {
        var ww;
        null === (ww = Lw.current) || void 0 === ww || ww.cancel()
      }), []), (0, Dw.useLayoutEffect)((() => () => {
        DP.d.setInFlight(uP, 0)
      }), []);
      const Qw = (0, Dw.useCallback)(((ww, Pw) => {
          tw.current = Pw, Uw.onCoinLanded(ww.step, ww.steps), jw((Pw => Pw.filter((Pw => {
            let {
              id: Uw
            } = Pw;
            return Uw !== ww.id
          }))))
        }), [Uw]),
        hw = uw.length,
        Ew = (0, Dw.useRef)(hw);
      (0, Dw.useEffect)((() => {
        var ww, Pw;
        hw < Ew.current && (null === (ww = Lw.current) || void 0 === ww || ww.cancel(), Lw.current = (null !== (Pw = tw.current) && void 0 !== Pw ? Pw : pw.current).animate(0 === hw ? LP : oP, {
          duration: 0 === hw ? 380 : 160,
          easing: "ease-out"
        }));
        Ew.current = hw
      }), [hw]);
      const Ww = uw.reduce(((ww, Pw) => ww + Pw.gold), 0);
      return (0, Dw.useLayoutEffect)((() => {
        DP.d.setInFlight(uP, Ww)
      }), [Ww]), (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(FP.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, aw.jsxs)("div", {
            ref: pw,
            className: "GreenvilleGoldPurseBody",
            children: [(0, aw.jsx)("span", {
              ref: ow,
              className: "GreenvilleGoldPurseIcon",
              children: (0, aw.jsx)(Zw.e, {
                itemName: jP,
                amount: 0
              })
            }), (0, aw.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, PP.h)(Math.max(0, Pw - Ww))
            })]
          })
        }), (0, fw.createPortal)(uw.map((ww => (0, aw.jsx)(QP, {
          coin: ww,
          target: ow,
          onLanded: Qw
        }, ww.id))), document.body)]
      })
    }

    function QP(ww) {
      let {
        coin: Pw,
        target: Uw,
        onLanded: Fw
      } = ww;
      const uw = (0, Dw.useRef)(null),
        [jw] = (0, Dw.useState)((() => DP.d.getLanding(uP))),
        [pw, ow] = (0, Dw.useState)(null !== jw);
      return (0, Dw.useEffect)((() => {
        const ww = (null !== jw && void 0 !== jw ? jw : Uw.current).getBoundingClientRect(),
          {
            burst: Dw
          } = Pw,
          pw = window.innerWidth / 2,
          Lw = window.innerHeight / 2,
          Kw = ww.left + ww.width / 2,
          tw = ww.top + ww.height / 2,
          ew = uw.current.animate([{
            transform: `translate(${pw}px, ${Lw}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${pw+.7*Dw.x}px, ${Lw+.7*Dw.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${pw+Dw.x}px, ${Lw+Dw.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${pw+Dw.x}px, ${Lw+Dw.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Kw}px, ${tw}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Pw.delayMs,
            fill: "both"
          });
        let Qw = ew;
        Qw.onfinish = () => {
          Fw(Pw, jw)
        };
        const hw = DP.d.subscribe((() => {
          var ww;
          if (null === jw || Qw !== ew || DP.d.hasLanding(uP, jw)) return;
          const Dw = Uw.current.getBoundingClientRect();
          ew.commitStyles(), Qw = uw.current.animate([{
            transform: `translate(${Dw.left+Dw.width/2}px, ${Dw.top+Dw.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Pw.delayMs - Number(null !== (ww = ew.currentTime) && void 0 !== ww ? ww : 0)),
            easing: "ease-in",
            fill: "both"
          }), Qw.onfinish = () => {
            Fw(Pw, null)
          }, ew.onfinish = null, ew.cancel(), ow(!1)
        }));
        return () => {
          hw(), Qw.onfinish = null, Qw.cancel()
        }
      }), [Pw, Uw, jw, Fw]), (0, aw.jsx)("div", {
        ref: uw,
        className: hw()("GreenvilleGoldCoin", {
          IntoMenu: pw
        }),
        children: (0, aw.jsx)(Zw.e, {
          itemName: jP,
          amount: 0
        })
      })
    }
    var hP = Uw(46428);
    class EP {
      constructor(ww) {
        this.onTimedOut = ww, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hP.b;
        this.timer ??= setTimeout(this.onTimeout, ww)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class ZP {
      constructor(ww, Pw) {
        this.send = ww, this.onAnswersTimedOut = Pw, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ww = performance.now();
          for (; this.unanswered.length > 0 && ww - this.unanswered[0].sentAtMs >= hP.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new EP(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ww => {
          let {
            request: Pw
          } = ww;
          return Pw
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(ww) {
        const Pw = this.nextId++;
        this.unanswered.push({
          request: ww,
          id: Pw,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ww, Pw)
      }
      takeAnswer(ww) {
        const Pw = this.unanswered.findIndex((Pw => Pw.id === ww));
        if (-1 === Pw) return null;
        const {
          request: Uw
        } = this.unanswered[Pw];
        return this.unanswered.splice(0, Pw + 1), this.waitForOldest(), Uw
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + hP.b - performance.now()))
      }
    }
    class gP {
      constructor(ww, Pw, Uw) {
        this.confirmed = ww, this.send = Pw, this.onAnswersTimedOut = Uw, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new EP(this.onAnswerTimeout)
      }
      confirm(ww) {
        this.confirmed = ww
      }
      getLastPending() {
        var ww, Pw;
        return null !== (ww = this.held) && void 0 !== ww ? ww : null === (Pw = this.sent) || void 0 === Pw ? void 0 : Pw.LQ
      }
      getLatest() {
        var ww;
        return null !== (ww = this.getLastPending()) && void 0 !== ww ? ww : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(ww) {
        void 0 === this.sent ? this.sendPick(ww) : this.held = ww
      }
      takeAnswer(ww, Pw) {
        var Uw;
        this.confirmed = Pw, ww === (null === (Uw = this.sent) || void 0 === Uw ? void 0 : Uw.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(ww) {
        this.sent = {
          LQ: ww,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ww, this.sent.id)
      }
      sendHeld() {
        const ww = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== ww && ww !== this.confirmed && (this.sendPick(ww), !0)
      }
    }
    class WP {
      constructor(ww, Pw, Uw) {
        this.closed = ww, this.Kt = Pw, this.menu = Uw, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = ww
      }
      getView() {
        return this.view
      }
      show(ww) {
        this.set(ww), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(ww) {
        this.view = ww, this.Kt(ww)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const nP = "greenvilleDepotView",
      sP = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class aP extends WP {
      constructor(ww, Pw, Uw) {
        super(sP, ww, Pw), this.picks = void 0, this.select = ww => {
          this.set({
            ...this.getView(),
            selected: ww
          })
        }, this.LQ = ww => {
          const Pw = this.getView();
          ww !== Pw.picked && (this.picks.push(ww), this.set({
            ...Pw,
            picked: ww,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ww = this.getView();
          ww.open && this.set({
            ...ww,
            picked: this.picks.getLatest()
          })
        }, this.picks = new gP(0, Uw, this.onAnswersTimedOut)
      }
      Gt(ww) {
        if ("openDepot" === ww[0]) {
          const Pw = ww[4];
          null !== Pw && this.picks.takeAnswer(Pw, ww[2]);
          const Uw = this.getView();
          if (null !== Pw && !Uw.open) return;
          this.picks.confirm(ww[2]);
          const Fw = this.picks.getLatest(),
            Dw = !Uw.open;
          this.show({
            open: !0,
            explosives: ww[1],
            picked: Fw,
            selected: Dw ? Fw : Uw.selected,
            level: ww[3],
            line: Dw ? "demolitionDepotIntro" : Uw.line
          })
        } else "closeDepot" !== ww[0] && "hide" !== ww[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var AP = Uw(1853),
      lP = Uw(1943),
      dP = Uw(38707),
      HP = Uw(6183),
      qP = Uw(2581),
      MP = Uw(6985);

    function mP(ww) {
      var Pw;
      let {
        item: Uw,
        className: Fw
      } = ww;
      return (0, aw.jsx)(qP.d, {
        className: Fw,
        text: null !== (Pw = (0, dP.displayNameOf)((0, HP.d)(Uw))) && void 0 !== Pw ? Pw : Uw
      })
    }

    function fP(ww) {
      let {
        item: Pw
      } = ww;
      return (0, aw.jsx)(Zw.e, {
        itemName: Pw,
        amount: 0
      })
    }

    function BP(ww) {
      let {
        open: Pw,
        onDismiss: Uw,
        title: Fw,
        className: Dw,
        headerExtra: uw,
        tabs: jw,
        status: pw,
        children: ow
      } = ww;
      const Lw = `${Dw}Title`;
      return (0, aw.jsx)(MP.e, {
        show: Pw,
        close: Uw,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, aw.jsxs)("section", {
          className: hw()("GreenvilleBoard", Dw),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Lw,
          children: [(0, aw.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, aw.jsx)("h2", {
              id: Lw,
              className: "VisuallyHidden",
              children: Fw
            }), uw, (0, aw.jsx)(lP.l, {
              onClick: Uw
            })]
          }), jw, (0, aw.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: ow
          }), pw && (0, aw.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: pw.speaker
            }), pw.line]
          })]
        })
      })
    }

    function zP(ww) {
      let {
        tabs: Pw,
        selected: Uw,
        onSelect: Fw
      } = ww;
      return (0, aw.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Pw.map((ww => {
          const Pw = ww.id === Uw;
          return (0, aw.jsxs)("button", {
            type: "button",
            className: hw()("GreenvilleBoardTab", {
              Selected: Pw
            }),
            "aria-pressed": Pw,
            "data-pad-tab": !0,
            "data-pad-selected": Pw ? "true" : void 0,
            onClick: () => {
              Fw(ww.id)
            },
            children: [ww.label, ww.badge]
          }, ww.id)
        }))
      })
    }

    function YP(ww) {
      let {
        className: Pw,
        roomy: Uw = !1,
        children: Fw
      } = ww;
      return (0, aw.jsx)("div", {
        className: hw()("GreenvilleBoardTiles", Pw, {
          Roomy: Uw
        }),
        style: Uw ? {
          "--tile-columns": (uw = Dw.Children.count(Fw), uw <= 3 ? uw : Math.min(4, Math.ceil(uw / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Fw
      });
      var uw
    }

    function SP(ww) {
      let {
        icon: Pw,
        name: Uw,
        selected: Fw,
        locked: Dw = !1,
        className: uw,
        onSelect: jw,
        children: pw
      } = ww;
      return (0, aw.jsxs)("button", {
        type: "button",
        className: hw()("GreenvilleBoardTile", uw, {
          Selected: Fw,
          Locked: Dw
        }),
        "aria-pressed": Fw,
        "data-pad-default-focus": Fw || void 0,
        onClick: jw,
        children: [(0, aw.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Pw
        }), (0, aw.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Uw
        }), pw]
      })
    }

    function iP(ww) {
      let {
        icon: Pw,
        name: Uw,
        badges: Fw,
        children: Dw
      } = ww;
      return (0, aw.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, aw.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, aw.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, aw.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Pw
            })
          }), (0, aw.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, aw.jsx)("h3", {
              children: Uw
            }), Fw && (0, aw.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Fw
            })]
          })]
        }), Dw]
      })
    }

    function kP(ww) {
      let {
        level: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)();
      return (0, aw.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, aw.jsx)(AP.b, {
          name: "lock"
        }), Uw("greenvilleGame:boardLevelBadge", {
          level: Pw
        })]
      })
    }

    function xP() {
      const {
        t: ww
      } = (0, Yw.F)();
      return (0, aw.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ww("greenvilleGame:demolitionDepotPicked")
      })
    }

    function GP(ww) {
      let {
        line: Pw,
        picked: Uw,
        level: Fw
      } = ww;
      const Dw = Pw[3];
      return (0, aw.jsxs)(aw.Fragment, {
        children: [Uw && (0, aw.jsx)(xP, {}), Dw > Fw && (0, aw.jsx)(kP, {
          level: Dw
        })]
      })
    }

    function vP(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), Dw = Pw.selected, uw = Pw.explosives[Dw], [jw, pw, ow, Lw, Kw] = uw, tw = Dw === Pw.picked, ew = Lw > Pw.level;
      return (0, aw.jsxs)(iP, {
        icon: (0, aw.jsx)(fP, {
          item: jw
        }),
        name: Fw(`greenvilleGame:${pw}`),
        badges: ew && (0, aw.jsx)(kP, {
          level: Lw
        }),
        children: [(0, aw.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Fw(`greenvilleGame:${ow}`)
        }), (0, aw.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Fw("greenvilleGame:demolitionDepotMaxLive", {
            count: Kw
          })
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [tw && (0, aw.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Fw("greenvilleGame:demolitionDepotPicked")
          }), !tw && (0, aw.jsx)(lP.g, {
            disabled: ew,
            onClick: () => {
              Uw.LQ(Dw)
            },
            children: Fw("greenvilleGame:demolitionDepotLoad")
          }), ew && (0, aw.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Fw("greenvilleGame:demolitionDepotLocked", {
              level: Lw
            })
          })]
        })]
      })
    }

    function CP(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, Ww.m)(nP, Pw.getView()),
        {
          t: Fw
        } = (0, Yw.F)();
      return 0 === Uw.explosives.length ? null : (0, aw.jsxs)(BP, {
        open: Uw.open,
        onDismiss: Pw.dismiss,
        title: Fw("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, aw.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Fw("greenvilleGame:demolitionDepotLevel", {
            level: Uw.level
          })
        }),
        status: {
          speaker: Fw("greenvilleGame:demolitionGrubnikName"),
          line: Fw(`greenvilleGame:${Uw.line}`)
        },
        children: [(0, aw.jsx)(YP, {
          roomy: !0,
          children: Uw.explosives.map(((ww, Dw) => {
            const [uw, jw, pw, ow, Lw] = ww;
            return (0, aw.jsxs)(SP, {
              icon: (0, aw.jsx)(fP, {
                item: uw
              }),
              name: Fw(`greenvilleGame:${jw}`),
              selected: Dw === Uw.selected,
              locked: ow > Uw.level,
              className: hw()("GreenvilleDepotCrate", {
                Picked: Dw === Uw.picked
              }),
              onSelect: () => {
                Pw.select(Dw)
              },
              children: [(0, aw.jsx)(GP, {
                line: ww,
                picked: Dw === Uw.picked,
                level: Uw.level
              }), (0, aw.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Fw("greenvilleGame:demolitionDepotMaxLive", {
                  count: Lw
                })
              }), (0, aw.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Fw(`greenvilleGame:${pw}`)
              })]
            }, uw)
          }))
        }), (0, aw.jsx)(vP, {
          view: Uw,
          controller: Pw
        })]
      })
    }
    const yP = "greenvilleGarageView",
      RP = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class OP extends WP {
      constructor(ww, Pw, Uw) {
        super(RP, ww, Pw), this.picks = void 0, this.select = ww => {
          this.set({
            ...this.getView(),
            selected: ww
          })
        }, this.LQ = ww => {
          ww !== this.picks.getLastPending() && (this.picks.push(ww), this.set({
            ...this.getView(),
            out: ww,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ww = this.getView();
          ww.open && this.set({
            ...ww,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new gP(null, Uw, this.onAnswersTimedOut)
      }
      Gt(ww) {
        if ("open" === ww[0]) {
          var Pw;
          const Uw = ww[3];
          null !== Uw && this.picks.takeAnswer(Uw, ww[2]);
          const Fw = this.getView();
          if (null !== Uw && !Fw.open) return;
          this.picks.confirm(ww[2]);
          const Dw = ww[1],
            uw = this.picks.getLatest(),
            jw = !Fw.open;
          this.show({
            open: !0,
            cars: Dw,
            out: uw,
            awaiting: !this.picks.isEmpty(),
            selected: jw ? null !== (Pw = null !== uw && void 0 !== uw ? uw : Dw[0]) && void 0 !== Pw ? Pw : null : Fw.selected,
            line: jw ? "dealershipGarageIntro" : Fw.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function cP() {
      const {
        t: ww
      } = (0, Yw.F)();
      return (0, aw.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ww("greenvilleGame:dealershipGarageOut")
      })
    }

    function TP(ww) {
      let {
        car: Pw,
        out: Uw,
        awaiting: Fw,
        controller: Dw
      } = ww;
      const {
        t: uw
      } = (0, Yw.F)();
      return (0, aw.jsx)(iP, {
        icon: (0, aw.jsx)(fP, {
          item: Pw
        }),
        name: (0, aw.jsx)(mP, {
          item: Pw
        }),
        children: (0, aw.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Uw && (0, aw.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: uw("greenvilleGame:dealershipGarageOut")
          }), (0, aw.jsx)(lP.g, {
            disabled: Uw && Fw,
            onClick: () => {
              Dw.LQ(Pw)
            },
            children: uw(Uw ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function JP(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, Ww.m)(yP, Pw.getView()),
        {
          t: Fw
        } = (0, Yw.F)(),
        Dw = 0 === Uw.cars.length;
      return (0, aw.jsxs)(BP, {
        open: Uw.open,
        onDismiss: Pw.dismiss,
        title: Fw("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Fw("greenvilleGame:dealershipDelName"),
          line: Fw(Dw ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Uw.line}`)
        },
        children: [!Dw && (0, aw.jsx)(YP, {
          roomy: !0,
          children: Uw.cars.map((ww => {
            const Fw = ww === Uw.out;
            return (0, aw.jsx)(SP, {
              icon: (0, aw.jsx)(fP, {
                item: ww
              }),
              name: (0, aw.jsx)(mP, {
                item: ww
              }),
              selected: ww === Uw.selected,
              className: hw()("GreenvilleGarageBay", {
                Out: Fw
              }),
              onSelect: () => {
                Pw.select(ww)
              },
              children: Fw && (0, aw.jsx)(cP, {})
            }, ww)
          }))
        }), null !== Uw.selected && (0, aw.jsx)(TP, {
          car: Uw.selected,
          out: Uw.selected === Uw.out,
          awaiting: Uw.awaiting,
          controller: Pw
        })]
      })
    }
    const VP = {
        kind: "intro"
      },
      rP = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: VP
      };

    function IP(ww) {
      let [Pw, Uw, Fw, Dw, uw, jw] = ww;
      return {
        slot: Pw,
        titleKey: Uw,
        items: Fw,
        exp: Dw,
        gold: uw,
        Gp: jw,
        ready: Fw.every((ww => {
          let [, Pw, Uw] = ww;
          return Uw >= Pw
        }))
      }
    }

    function XP(ww, Pw) {
      return "sell" === Pw.action ? function(ww, Pw) {
        const Uw = ww.sellLines.map((ww => {
          const [Uw, , Fw] = ww;
          return null !== Pw && Pw !== Uw ? ww : [Uw, 0, Fw]
        }));
        return {
          ...ww,
          sellLines: Uw
        }
      }(ww, Pw.item) : "accept" === Pw.action ? function(ww, Pw) {
        var Uw;
        const Fw = ww.orders[Pw];
        return {
          ...ww,
          tracked: null !== (Uw = ww.tracked) && void 0 !== Uw ? Uw : Pw,
          orders: ww.orders.map((ww => ww === Fw ? {
            ...ww,
            Gp: !0
          } : ww)),
          sellLines: ww.sellLines.map((ww => {
            const [Pw, Uw, Dw] = ww, uw = Fw.items.find((ww => {
              let [Uw] = ww;
              return Uw === Pw
            }));
            return void 0 === uw ? ww : [Pw, Math.max(0, Uw - uw[1]), Dw]
          }))
        }
      }(ww, Pw.slot) : "track" === Pw.action ? {
        ...ww,
        tracked: Pw.slot
      } : {
        ...ww,
        delivering: [...ww.delivering, Pw.slot]
      }
    }
    const NP = "greenvilleLumberMillView",
      bP = "greenvilleLumberTrackerView";
    class wU extends WP {
      constructor(ww, Pw, Uw, Fw) {
        super(rP, ww, Uw), this.publishTracker = Pw, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = VP, this.selectTab = ww => {
          this.tab = ww, this.set({
            ...this.getView(),
            tab: ww
          })
        }, this.selectOrder = ww => {
          this.selectedSlot = ww, this.set({
            ...this.getView(),
            selectedSlot: ww
          })
        }, this.selectWood = ww => {
          this.selectedWood = ww, this.set({
            ...this.getView(),
            selectedWood: ww
          })
        }, this.accept = ww => {
          this.findOrder(ww).Gp || this.queue({
            action: "accept",
            slot: ww
          })
        }, this.track = ww => {
          this.getView().tracked !== ww && this.findOrder(ww).Gp && this.queue({
            action: "track",
            slot: ww
          })
        }, this.deliver = ww => {
          const Pw = this.findOrder(ww);
          Pw.Gp && Pw.ready && !this.getView().delivering.includes(ww) && this.queue({
            action: "deliver",
            slot: ww
          })
        }, this.sell = ww => {
          this.getView().sellLines.some((Pw => {
            let [Uw, Fw] = Pw;
            return Fw > 0 && (null === ww || ww === Uw)
          })) && this.queue({
            action: "sell",
            item: ww
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new ZP(((ww, Pw) => {
          Fw(function(ww, Pw) {
            return "sell" === ww.action ? {
              lumberAction: "sell",
              lumberSellItem: ww.item,
              greenvilleLumberRequestId: Pw
            } : {
              lumberAction: ww.action,
              lumberSlot: ww.slot,
              greenvilleLumberRequestId: Pw
            }
          }(ww, Pw))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Gt(ww) {
        if ("open" === ww[0]) {
          const Uw = ww[5],
            Fw = null === Uw ? null : this.commands.takeAnswer(Uw),
            Dw = !this.getView().open;
          if (null !== Uw && Dw) return;
          if (Dw) this.onReopened(ww);
          else if (null !== Fw) {
            var Pw;
            this.line = null !== (Pw = function(ww, Pw, Uw) {
              if ("deliver" === ww.action) {
                const [, Fw] = Pw[1][ww.slot];
                return Uw[1][ww.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Fw
                }
              }
              if ("sell" !== ww.action) return null;
              let Fw = 0;
              return Pw[3].forEach(((Pw, Dw) => {
                let [uw, jw] = Pw;
                null !== ww.item && ww.item !== uw || (Fw += Math.max(0, jw - Uw[3][Dw][1]))
              })), Fw > 0 ? {
                kind: "bought",
                count: Fw
              } : null
            }(Fw, this.board, ww)) && void 0 !== Pw ? Pw : this.line
          }
          this.board = ww, this.show(this.getBoardView())
        } else "close" === ww[0] ? this.close() : (this.tracker = null === ww[1] ? null : IP(ww[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ww) {
        return this.getView().orders.find((Pw => Pw.slot === ww))
      }
      onReopened(ww) {
        let [, Pw, , Uw] = ww;
        const Fw = Pw.map(IP).find((ww => ww.Gp && ww.ready)),
          Dw = Uw.findIndex((ww => {
            let [, Pw] = ww;
            return Pw > 0
          }));
        void 0 === Fw && -1 !== Dw || (this.tab = "orders"), void 0 !== Fw && (this.selectedSlot = Fw.slot), -1 === Dw || this.selectedWood < Uw.length && Uw[this.selectedWood][1] > 0 || (this.selectedWood = Dw), this.line = VP
      }
      getBoardView() {
        const [, ww, Pw, Uw, Fw] = this.board;
        let Dw = {
          open: !0,
          orders: ww.map(IP),
          tracked: Pw,
          sellLines: Uw,
          level: Fw,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const uw of this.commands.getPending()) Dw = XP(Dw, uw);
        return Dw
      }
      queue(ww) {
        this.commands.push(ww), this.set(this.getBoardView())
      }
    }
    var PU = Uw(1825),
      UU = Uw(2683);

    function FU(ww) {
      let {
        amount: Pw,
        fullAmount: Uw = Pw,
        item: Fw = jP,
        held: Dw,
        inTile: uw = !1,
        iconRef: jw
      } = ww;
      return (0, aw.jsx)(PU.f, {
        delayShow: 200,
        hoverOnly: uw,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, aw.jsx)(DU, {
          item: Fw,
          amount: Pw,
          held: Dw
        }),
        children: (0, aw.jsxs)("span", {
          className: hw()("GreenvilleBoardChip", {
            Short: void 0 !== Dw && Dw < Pw
          }),
          children: [(0, aw.jsx)("span", {
            ref: jw,
            className: "GreenvilleBoardChipIcon",
            children: (0, aw.jsx)(fP, {
              item: Fw
            })
          }), Uw > Pw && (0, aw.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: Uw.toLocaleString()
          }), Pw.toLocaleString()]
        })
      })
    }

    function DU(ww) {
      let {
        item: Pw,
        amount: Uw,
        held: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Yw.F)(), uw = (0, UU.h)("itemInfo", (ww => ww[Pw]));
      return (0, aw.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, aw.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, aw.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, aw.jsx)(fP, {
              item: Pw
            })
          }), (0, aw.jsx)(mP, {
            item: Pw,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === uw || void 0 === uw ? void 0 : uw.description) && (0, aw.jsx)(qP.d, {
          text: uw.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Fw && (0, aw.jsxs)("div", {
          className: hw()("GreenvilleChipTooltipHeld", {
            Short: Fw < Uw
          }),
          children: [(0, aw.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Dw("greenvilleGame:boardYouHave")
          }), (0, aw.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Fw.toLocaleString()
            }), ` / ${Uw.toLocaleString()}`]
          }), (0, aw.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, aw.jsx)("span", {
              style: {
                width: (Uw > 0 ? 100 * Math.min(1, Fw / Uw) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function uU(ww) {
      let {
        children: Pw
      } = ww;
      const Uw = (0, Dw.useRef)(null);
      (0, DP.g)(uP, Uw);
      const Fw = (0, DP.j)(uP, pP());
      return (0, aw.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Pw, (0, aw.jsx)(FU, {
          amount: Fw,
          iconRef: Uw
        })]
      })
    }

    function jU(ww, Pw, Uw) {
      const Fw = (0, Dw.useRef)({
          slot: ww,
          Gp: Pw
        }),
        uw = (0, Dw.useRef)(-1 / 0);
      return (0, Dw.useLayoutEffect)((() => {
        Fw.current.slot === ww && Fw.current.Gp && !Pw && (uw.current = performance.now()), Fw.current = {
          slot: ww,
          Gp: Pw
        }
      }), [ww, Pw]), () => {
        performance.now() - uw.current >= 500 && Uw(ww)
      }
    }
    const pU = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function oU(ww, Pw) {
      return ww.Gp ? ww.ready ? "Ready" : ww.slot === Pw ? "Tracking" : "Accepted" : "New"
    }

    function LU(ww) {
      let {
        state: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)();
      return (0, aw.jsx)("span", {
        className: hw()("GreenvilleBoardBadge GreenvilleLumberState", Pw, {
          Muted: "Accepted" === Pw
        }),
        children: Uw(`greenvilleGame:${pU[Pw]}`)
      })
    }

    function KU(ww) {
      let {
        order: Pw
      } = ww;
      return (0, aw.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Pw.items.map((ww => {
          let [Pw, Uw, Fw] = ww;
          const Dw = Fw >= Uw;
          return (0, aw.jsxs)("span", {
            className: hw()("GreenvilleLumberNeed", {
              Met: Dw
            }),
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, aw.jsx)(fP, {
                item: Pw
              })
            }), (0, aw.jsx)(mP, {
              item: Pw,
              className: "GreenvilleLumberNeedName"
            }), (0, aw.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Fw, Uw).toLocaleString(), "/", Uw.toLocaleString()]
            }), (0, aw.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Dw && "\u2713"
            })]
          }, Pw)
        }))
      })
    }

    function tU(ww) {
      let {
        order: Pw,
        inTile: Uw = !1
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)();
      return (0, aw.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, aw.jsx)(FU, {
          amount: Pw.gold,
          inTile: Uw
        }), (0, aw.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Fw("greenvilleGame:boardExpGain", {
            exp: Pw.exp
          })
        })]
      })
    }

    function eU(ww) {
      let {
        view: Pw,
        order: Uw,
        controller: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Yw.F)(), {
        slot: uw,
        items: jw,
        Gp: pw,
        ready: ow
      } = Uw, Lw = jU(uw, pw, Fw.accept), Kw = jw.reduce(((ww, Pw) => {
        let [, Uw, Fw] = Pw;
        return ww + Math.max(0, Uw - Fw)
      }), 0);
      return (0, aw.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!pw && (0, aw.jsx)(lP.g, {
          onClick: Lw,
          children: Dw("greenvilleGame:lumberBoardAccept")
        }), pw && (0, aw.jsx)(lP.n, {
          disabled: !ow,
          loading: Pw.delivering.includes(uw),
          onClick: () => {
            Fw.deliver(uw)
          },
          children: Dw("greenvilleGame:lumberBoardDeliver")
        }), pw && !ow && (0, aw.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Dw("greenvilleGame:lumberBoardDeliverMissing", {
            count: Kw
          })
        }), pw && uw !== Pw.tracked && (0, aw.jsx)(lP.W, {
          onClick: () => {
            Fw.track(uw)
          },
          children: Dw("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function QU(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), Dw = Pw.orders[Pw.selectedSlot], uw = oU(Dw, Pw.tracked), jw = Dw.Gp && Dw.slot === Pw.tracked;
      return (0, aw.jsxs)(iP, {
        icon: (0, aw.jsx)(fP, {
          item: Dw.items[0][0]
        }),
        name: Fw(`greenvilleGame:${Dw.titleKey}`),
        badges: (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(LU, {
            state: uw
          }), jw && "Ready" === uw && (0, aw.jsx)(LU, {
            state: "Tracking"
          })]
        }),
        children: [(0, aw.jsx)(KU, {
          order: Dw
        }), (0, aw.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:lumberBoardReward")
            }), (0, aw.jsx)("dd", {
              children: (0, aw.jsx)(tU, {
                order: Dw
              })
            })]
          })
        }), (0, aw.jsx)(eU, {
          view: Pw,
          order: Dw,
          controller: Uw
        })]
      })
    }

    function hU(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)();
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(YP, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Pw.orders.map((ww => {
            const Dw = oU(ww, Pw.tracked);
            return (0, aw.jsxs)(SP, {
              icon: (0, aw.jsx)(fP, {
                item: ww.items[0][0]
              }),
              name: Fw(`greenvilleGame:${ww.titleKey}`),
              selected: ww.slot === Pw.selectedSlot,
              className: hw()("GreenvilleLumberTicket", Dw),
              onSelect: () => {
                Uw.selectOrder(ww.slot)
              },
              children: [(0, aw.jsx)(LU, {
                state: Dw
              }), (0, aw.jsx)(KU, {
                order: ww
              }), (0, aw.jsx)(tU, {
                order: ww,
                inTile: !0
              })]
            }, ww.slot)
          }))
        }), (0, aw.jsx)(QU, {
          view: Pw,
          controller: Uw
        })]
      })
    }

    function EU(ww) {
      let {
        item: Pw
      } = ww;
      return (0, aw.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, aw.jsx)(fP, {
          item: Pw
        })
      })
    }

    function ZU(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), [Dw, uw, jw] = Pw.sellLines[Pw.selectedWood], pw = function(ww, Pw) {
        let Uw = 0,
          Fw = 0;
        for (const Dw of ww.orders)
          if (Dw.Gp)
            for (const [ww, uw, jw] of Dw.items) ww === Pw && (Uw += uw, Fw = jw);
        return Math.min(Uw, Fw)
      }(Pw, Dw), ow = Pw.sellLines.some((ww => {
        let [, Pw] = ww;
        return Pw > 0
      }));
      return (0, aw.jsxs)(iP, {
        icon: (0, aw.jsx)(EU, {
          item: Dw
        }),
        name: (0, aw.jsx)(mP, {
          item: Dw
        }),
        badges: uw > 0 && (0, aw.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Fw("greenvilleGame:lumberBoardSellHeld", {
            count: uw
          })
        }),
        children: [(0, aw.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:boardYouHave")
            }), (0, aw.jsx)("dd", {
              children: (pw + uw).toLocaleString()
            })]
          }), (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:lumberBoardSellKept")
            }), (0, aw.jsx)("dd", {
              children: pw.toLocaleString()
            })]
          }), (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:lumberBoardSellSpare")
            }), (0, aw.jsx)("dd", {
              className: hw()("GreenvilleLumberSpare", {
                None: 0 === uw
              }),
              children: uw.toLocaleString()
            })]
          }), (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:lumberBoardSellEach")
            }), (0, aw.jsx)("dd", {
              children: (0, aw.jsx)(FU, {
                amount: jw
              })
            })]
          })]
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, aw.jsxs)(lP.n, {
            disabled: 0 === uw,
            onClick: () => {
              Uw.sell(Dw)
            },
            children: [uw > 0 && Fw("greenvilleGame:lumberBoardSell", {
              count: uw
            }), 0 === uw && Fw(pw > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, aw.jsx)(lP.g, {
            disabled: !ow,
            onClick: () => {
              Uw.sell(null)
            },
            children: Fw("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function gU(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)();
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(YP, {
          className: "GreenvilleLumberWoodPile",
          children: Pw.sellLines.map(((ww, Dw) => {
            let [uw, jw, pw] = ww;
            return (0, aw.jsxs)(SP, {
              icon: (0, aw.jsx)(EU, {
                item: uw
              }),
              name: (0, aw.jsx)(mP, {
                item: uw
              }),
              selected: Dw === Pw.selectedWood,
              className: hw()("GreenvilleLumberWood", {
                Spare: jw > 0
              }),
              onSelect: () => {
                Uw.selectWood(Dw)
              },
              children: [jw > 0 && (0, aw.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Fw("greenvilleGame:lumberBoardSellHeld", {
                  count: jw
                })
              }), (0, aw.jsx)(FU, {
                amount: pw,
                inTile: !0
              })]
            }, uw)
          }))
        }), (0, aw.jsx)(ZU, {
          view: Pw,
          controller: Uw
        })]
      })
    }

    function WU(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, Ww.m)(NP, Pw.getView()),
        {
          t: Fw
        } = (0, Yw.F)(),
        Dw = function(ww) {
          const {
            t: Pw
          } = (0, Yw.F)();
          return "delivered" === ww.kind ? Pw("greenvilleGame:lumberTimbertoothThanks", {
            order: Pw(`greenvilleGame:${ww.titleKey}`)
          }) : "bought" === ww.kind ? Pw("greenvilleGame:lumberTimbertoothBought", {
            count: ww.count
          }) : Pw("greenvilleGame:lumberBoardIntro")
        }(Uw.line);
      if (0 === Uw.orders.length) return null;
      const uw = Uw.orders.filter((ww => ww.Gp && ww.ready)).length,
        jw = Uw.sellLines.reduce(((ww, Pw) => {
          let [, Uw] = Pw;
          return ww + Uw
        }), 0);
      return (0, aw.jsxs)(BP, {
        open: Uw.open,
        onDismiss: Pw.dismiss,
        title: Fw("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, aw.jsx)(uU, {
          children: (0, aw.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Fw("greenvilleGame:lumberBoardLevel", {
              level: Uw.level
            })
          })
        }),
        tabs: (0, aw.jsx)(zP, {
          tabs: [{
            id: "orders",
            label: Fw("greenvilleGame:lumberBoardOrders"),
            badge: uw > 0 && (0, aw.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Fw("greenvilleGame:lumberBoardReadyCount", {
                count: uw
              })
            })
          }, {
            id: "sell",
            label: Fw("greenvilleGame:lumberBoardSellHeading"),
            badge: jw > 0 && (0, aw.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Fw("greenvilleGame:lumberBoardSellHeld", {
                count: jw
              })
            })
          }],
          selected: Uw.tab,
          onSelect: Pw.selectTab
        }),
        status: {
          speaker: Fw("greenvilleGame:lumberTimbertoothName"),
          line: Dw
        },
        children: ["orders" === Uw.tab && (0, aw.jsx)(hU, {
          view: Uw,
          controller: Pw
        }), "sell" === Uw.tab && (0, aw.jsx)(gU, {
          view: Uw,
          controller: Pw
        })]
      })
    }

    function nU(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(bP, null);
      const {
        t: Uw
      } = (0, Yw.F)(), Fw = Pw.getTracker();
      return null === Fw ? null : (0, aw.jsxs)(FP.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, aw.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Uw(`greenvilleGame:${Fw.titleKey}`)
        }), (0, aw.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Fw.items.map((ww => {
            let [Pw, Uw, Fw] = ww;
            return (0, aw.jsxs)("li", {
              className: hw()("GreenvilleTrackerRow", {
                Done: Fw >= Uw
              }),
              children: [(0, aw.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, aw.jsx)(Zw.e, {
                  itemName: Pw,
                  amount: 0
                })
              }), (0, aw.jsx)(mP, {
                item: Pw,
                className: "GreenvilleTrackerLabel"
              }), (0, aw.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Fw, Uw), "/", Uw]
              })]
            }, Pw)
          }))
        }), Fw.ready && (0, aw.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Uw("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const sU = "greenvilleOreBuyerView",
      aU = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class AU extends WP {
      constructor(ww, Pw, Uw) {
        super(aU, ww, Pw), this.sales = void 0, this.serverLines = [], this.select = ww => {
          this.set({
            ...this.getView(),
            selected: ww
          })
        }, this.sell = ww => {
          this.getView().lines.some((Pw => {
            let [Uw, , , Fw] = Pw;
            return Fw > 0 && (null === ww || ww === Uw)
          })) && (this.sales.push(ww), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const ww = this.getView();
          ww.open && this.set({
            ...ww,
            lines: this.getLines()
          })
        }, this.sales = new ZP(Uw, this.onAnswersTimedOut)
      }
      Gt(ww) {
        if ("close" !== ww[0]) {
          const [, Pw, Uw] = ww, Fw = "open" === ww[0] ? ww[3] : null;
          null !== Fw && this.sales.takeAnswer(Fw);
          const Dw = this.getView();
          if ((null !== Fw || "refresh" === ww[0]) && !Dw.open) return;
          this.serverLines = Pw;
          const uw = Pw.findIndex((ww => ww[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Dw.open ? Dw.selected : Math.max(0, uw),
            level: Uw
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ww = this.sales.getPending();
        return this.serverLines.map((Pw => {
          const [Uw, Fw, Dw, , uw] = Pw;
          return ww.some((ww => null === ww || ww === Uw)) ? [Uw, Fw, Dw, 0, uw] : Pw
        }))
      }
    }

    function lU(ww) {
      let {
        line: Pw,
        level: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), [, , Dw, uw, jw] = Pw;
      return (0, aw.jsxs)(aw.Fragment, {
        children: [uw > 0 && (0, aw.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Fw("greenvilleGame:oreBuyerHeld", {
            count: uw
          })
        }), Dw > Uw && (0, aw.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, aw.jsx)(AP.b, {
            name: "lock"
          }), Fw("greenvilleGame:boardLevelBadge", {
            level: Dw
          })]
        }), Dw <= Uw && jw && (0, aw.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Fw("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function dU(ww) {
      let {
        line: Pw
      } = ww;
      return (0, aw.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, aw.jsx)(fP, {
          item: Pw[0]
        })
      })
    }

    function HU(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), Dw = Pw.lines[Pw.selected], [uw, jw, pw, ow, Lw] = Dw, Kw = pw > Pw.level, tw = Pw.lines.some((ww => ww[3] > 0));
      return (0, aw.jsxs)(iP, {
        icon: (0, aw.jsx)(dU, {
          line: Dw
        }),
        name: (0, aw.jsx)(mP, {
          item: uw
        }),
        badges: (0, aw.jsx)(lU, {
          line: Dw,
          level: Pw.level
        }),
        children: [(0, aw.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:boardYouHave")
            }), (0, aw.jsx)("dd", {
              className: hw()("GreenvilleOreHeld", {
                None: 0 === ow
              }),
              children: ow.toLocaleString()
            })]
          }), (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:oreBuyerPriceEach")
            }), (0, aw.jsx)("dd", {
              children: (0, aw.jsx)(FU, {
                amount: jw
              })
            })]
          })]
        }), Lw && (0, aw.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Fw("greenvilleGame:oreBuyerLegendary")
        }), Kw && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Fw("greenvilleGame:oreBuyerLocked", {
              level: pw
            })
          }), (0, aw.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Fw("greenvilleGame:oreBuyerTip")
          })]
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, aw.jsxs)(lP.n, {
            disabled: 0 === ow,
            onClick: () => {
              Uw.sell(uw)
            },
            children: [ow > 0 && Fw("greenvilleGame:oreBuyerSell", {
              count: ow
            }), 0 === ow && Fw("greenvilleGame:oreBuyerSellNone")]
          }), (0, aw.jsx)(lP.g, {
            disabled: !tw,
            onClick: () => {
              Uw.sell(null)
            },
            children: Fw("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function qU(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, Ww.m)(sU, Pw.getView()),
        {
          t: Fw
        } = (0, Yw.F)();
      return 0 === Uw.lines.length ? null : (0, aw.jsxs)(BP, {
        open: Uw.open,
        onDismiss: Pw.dismiss,
        title: Fw("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, aw.jsx)(uU, {
          children: (0, aw.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Fw("greenvilleGame:oreBuyerLevel", {
              level: Uw.level
            })
          })
        }),
        status: {
          speaker: Fw("greenvilleGame:oreBuyerName"),
          line: Fw("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, aw.jsx)(YP, {
          roomy: !0,
          children: Uw.lines.map(((ww, Fw) => {
            const [Dw, uw, jw, pw, ow] = ww;
            return (0, aw.jsxs)(SP, {
              icon: (0, aw.jsx)(dU, {
                line: ww
              }),
              name: (0, aw.jsx)(mP, {
                item: Dw
              }),
              selected: Fw === Uw.selected,
              locked: jw > Uw.level && 0 === pw,
              className: hw()("GreenvilleOreTile", {
                Legendary: ow
              }),
              onSelect: () => {
                Pw.select(Fw)
              },
              children: [(0, aw.jsx)(lU, {
                line: ww,
                level: Uw.level
              }), (0, aw.jsx)(FU, {
                amount: uw,
                inTile: !0
              })]
            }, Dw)
          }))
        }), (0, aw.jsx)(HU, {
          view: Uw,
          controller: Pw
        })]
      })
    }
    const MU = {
      kind: "greet"
    };

    function mU(ww) {
      return ww.every((ww => {
        let [, , Pw, Uw] = ww;
        return Uw >= Pw
      }))
    }

    function fU(ww) {
      let [Pw, Uw, Fw, Dw, uw, jw] = ww;
      return {
        slot: Pw,
        nameKey: Uw,
        needs: Fw,
        exp: Dw,
        gold: uw,
        Gp: jw,
        ready: mU(Fw)
      }
    }

    function BU(ww, Pw) {
      let [, , Uw, Fw] = ww;
      return Pw ? Uw : Uw - Fw
    }

    function zU(ww, Pw) {
      let [Uw, Fw] = ww;
      return Uw === Pw.item && null !== Fw === Pw.golden
    }

    function YU(ww, Pw) {
      return (Pw.golden ? ww.goldenLines : ww.sellLines).find((ww => zU(ww, Pw)))
    }

    function SU(ww, Pw) {
      return "sell" === Pw.action ? xU(function(ww, Pw, Uw) {
        const Fw = ww => {
          if (null !== Pw && !zU(ww, Pw)) return ww;
          const [Fw, Dw, uw, jw, pw] = ww;
          return [Fw, Dw, uw - BU(ww, Uw), Uw ? 0 : jw, pw]
        };
        return {
          ...ww,
          sellLines: ww.sellLines.map(Fw),
          goldenLines: iU(ww.goldenLines.map(Fw))
        }
      }(ww, Pw.kind, Pw.all)) : "accept" === Pw.action ? function(ww, Pw) {
        var Uw;
        const {
          needs: Fw
        } = ww.orders[Pw], Dw = ww => {
          const [Pw, Uw, Dw, uw, jw] = ww, pw = kU(Fw, ww);
          return pw ? [Pw, Uw, Dw, Math.min(Dw, uw + pw[2]), jw] : ww
        };
        return {
          ...ww,
          tracked: null !== (Uw = ww.tracked) && void 0 !== Uw ? Uw : Pw,
          orders: ww.orders.map((ww => ww.slot === Pw ? {
            ...ww,
            Gp: !0
          } : ww)),
          sellLines: ww.sellLines.map(Dw),
          goldenLines: ww.goldenLines.map(Dw)
        }
      }(ww, Pw.slot) : "track" === Pw.action ? {
        ...ww,
        tracked: Pw.slot
      } : xU(function(ww, Pw) {
        const {
          needs: Uw
        } = ww.orders[Pw], Fw = ww => {
          const [Pw, Fw, Dw, uw, jw] = ww, pw = kU(Uw, ww);
          return pw ? [Pw, Fw, Dw - pw[2], uw - pw[2], jw] : ww
        };
        return {
          ...ww,
          sellLines: ww.sellLines.map(Fw),
          goldenLines: iU(ww.goldenLines.map(Fw)),
          delivering: [...ww.delivering, Pw]
        }
      }(ww, Pw.slot))
    }

    function iU(ww) {
      return ww.filter((ww => {
        let [, , Pw] = ww;
        return Pw > 0
      }))
    }

    function kU(ww, Pw) {
      let [Uw, Fw] = Pw;
      return ww.find((ww => {
        let [Pw, Dw] = ww;
        return Pw === Uw && Dw === Fw
      }))
    }

    function xU(ww) {
      const Pw = (Pw, Uw) => {
          const Fw = (null === Uw ? ww.sellLines : ww.goldenLines).find((ww => {
            let [Uw] = ww;
            return Uw === Pw
          }));
          return Fw ? Fw[2] : 0
        },
        Uw = ww.orders.map((Uw => {
          if (ww.delivering.includes(Uw.slot)) return Uw;
          const Fw = Uw.needs.map((ww => {
            let [Uw, Fw, Dw] = ww;
            return [Uw, Fw, Dw, Pw(Uw, Fw)]
          }));
          return {
            ...Uw,
            needs: Fw,
            ready: mU(Fw)
          }
        }));
      return {
        ...ww,
        orders: Uw
      }
    }

    function GU(ww) {
      let [, , , Pw, Uw] = ww;
      return [...Pw, ...Uw].reduce(((ww, Pw) => {
        let [, , Uw] = Pw;
        return ww + Uw
      }), 0)
    }
    const vU = "greenvilleFarmBoardView",
      CU = "greenvilleFarmTrackerView",
      yU = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        goldenLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedOrder: 0,
        selectedProduce: null,
        line: MU
      };
    class RU extends WP {
      constructor(ww, Pw, Uw, Fw) {
        super(yU, ww, Uw), this.publishTracker = Pw, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = MU, this.selectTab = ww => {
          this.tab = ww, this.set(this.getBoardView())
        }, this.selectOrder = ww => {
          this.selectedOrder = ww, this.set(this.getBoardView())
        }, this.selectProduce = ww => {
          this.selectedProduce = ww, this.set(this.getBoardView())
        }, this.accept = ww => {
          this.getView().orders[ww].Gp || this.queue({
            action: "accept",
            slot: ww
          })
        }, this.track = ww => {
          const Pw = this.getView();
          Pw.tracked !== ww && Pw.orders[ww].Gp && this.queue({
            action: "track",
            slot: ww
          })
        }, this.deliver = ww => {
          const Pw = this.getView(),
            Uw = Pw.orders[ww];
          Uw.Gp && Uw.ready && !Pw.delivering.includes(ww) && this.queue({
            action: "deliver",
            slot: ww
          })
        }, this.sell = (ww, Pw) => {
          this.queueSale({
            item: ww,
            golden: Pw
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new ZP(((ww, Pw) => {
          Fw(function(ww, Pw) {
            return "sell" !== ww.action ? {
              farmAction: ww.action,
              farmSlot: ww.slot,
              greenvilleFarmRequestId: Pw
            } : ww.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: Pw
            } : null === ww.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: Pw
            } : {
              farmAction: ww.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ww.kind.item,
              greenvilleFarmRequestId: Pw
            }
          }(ww, Pw))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Gt(ww) {
        if ("open" === ww[0]) {
          const Uw = ww[7],
            Fw = null === Uw ? null : this.commands.takeAnswer(Uw),
            Dw = !this.getView().open;
          if (null !== Uw && Dw) return;
          const uw = this.board;
          if (this.board = ww, Dw) this.onReopened();
          else if (null !== Fw) {
            var Pw;
            this.line = null !== (Pw = function(ww, Pw, Uw) {
              const Fw = Uw[6] - Pw[6];
              if (Fw <= 0) return null;
              if ("deliver" === ww.action) return {
                kind: "delivered",
                nameKey: Pw[1][ww.slot][1],
                gold: Fw
              };
              const Dw = GU(Pw) - GU(Uw);
              return "sell" === ww.action && Dw > 0 ? {
                kind: "sold",
                count: Dw,
                gold: Fw
              } : null
            }(Fw, uw, ww)) && void 0 !== Pw ? Pw : this.line
          }
          this.show(this.settleView())
        } else "close" === ww[0] ? this.close() : (this.tracker = null === ww[1] ? null : fU(ww[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = MU;
        const ww = this.toView(this.board).orders.find((ww => ww.Gp && ww.ready));
        ww && (this.tab = "orders", this.selectedOrder = ww.slot)
      }
      queueSale(ww, Pw) {
        const {
          sellLines: Uw,
          goldenLines: Fw
        } = this.getView();
        [...Uw, ...Fw].some((Uw => BU(Uw, Pw) > 0 && (null === ww || zU(Uw, ww)))) && this.queue({
          action: "sell",
          kind: ww,
          all: Pw
        })
      }
      toView(ww) {
        let [, Pw, Uw, Fw, Dw, uw] = ww;
        return {
          open: !0,
          orders: Pw.map(fU),
          tracked: Uw,
          sellLines: Fw,
          goldenLines: Dw,
          level: uw,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ww = this.toView(this.board);
        for (const Pw of this.commands.getPending()) ww = SU(ww, Pw);
        return {
          ...ww,
          selectedProduce: this.pickProduce(ww)
        }
      }
      settleView() {
        const ww = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = ww.selectedProduce), ww
      }
      pickProduce(ww) {
        var Pw, Uw;
        const Fw = this.selectedProduce;
        if (Fw && YU(ww, Fw)) return Fw;
        if (Fw) return {
          item: Fw.item,
          golden: !1
        };
        const [Dw, uw] = null !== (Pw = null !== (Uw = ww.goldenLines[0]) && void 0 !== Uw ? Uw : ww.sellLines.find((ww => {
          let [, , Pw] = ww;
          return Pw > 0
        }))) && void 0 !== Pw ? Pw : ww.sellLines[0];
        return {
          item: Dw,
          golden: null !== uw
        }
      }
      queue(ww) {
        this.commands.push(ww), this.set(this.getBoardView())
      }
    }
    var OU = Uw(1955);

    function cU() {
      const ww = (0, Dw.useRef)(null);
      return (0, OU.c)(ww), (0, aw.jsx)("span", {
        ref: ww,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function TU(ww) {
      let {
        item: Pw,
        golden: Uw
      } = ww;
      return (0, aw.jsx)("span", {
        className: hw()("GreenvilleFarmProduce", {
          Golden: Uw
        }),
        children: (0, aw.jsx)(fP, {
          item: Pw
        })
      })
    }

    function JU(ww) {
      let {
        item: Pw,
        goldenNameKey: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)();
      return null !== Uw ? (0, aw.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Fw(Uw)
      }) : (0, aw.jsx)(mP, {
        item: Pw
      })
    }
    const VU = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function rU(ww, Pw) {
      return ww.Gp ? ww.ready ? "Ready" : Pw ? "Tracking" : "Accepted" : "New"
    }

    function IU(ww) {
      return ww.needs.some((ww => {
        let [, Pw] = ww;
        return null !== Pw
      }))
    }

    function XU(ww) {
      let {
        order: Pw
      } = ww;
      const [Uw, Fw] = Pw.needs[0];
      return (0, aw.jsx)(TU, {
        item: Uw,
        golden: null !== Fw
      })
    }

    function NU(ww) {
      let {
        state: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)();
      return (0, aw.jsx)("span", {
        className: hw()("GreenvilleBoardBadge GreenvilleFarmState", Pw),
        children: Uw(VU[Pw])
      })
    }

    function bU(ww) {
      let {
        needs: Pw
      } = ww;
      return (0, aw.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Pw.map((ww => {
          let [Pw, Uw, Fw, Dw] = ww;
          const uw = Dw >= Fw;
          return (0, aw.jsxs)("span", {
            className: hw()("GreenvilleFarmNeed", {
              Met: uw,
              Golden: null !== Uw
            }),
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, aw.jsx)(TU, {
                item: Pw,
                golden: null !== Uw
              })
            }), (0, aw.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, aw.jsx)(JU, {
                item: Pw,
                goldenNameKey: Uw
              })
            }), (0, aw.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [uw && "\u2713 ", Math.min(Dw, Fw), "/", Fw]
            })]
          }, `${Pw}|${Uw}`)
        }))
      })
    }

    function wF(ww) {
      let {
        order: Pw,
        inTile: Uw = !1
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)();
      return (0, aw.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, aw.jsx)(FU, {
          amount: Pw.gold,
          inTile: Uw
        }), (0, aw.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Fw("greenvilleGame:boardExpGain", {
            exp: Pw.exp
          })
        })]
      })
    }

    function PF(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), Dw = Pw.orders[Pw.selectedOrder], {
        slot: uw,
        nameKey: jw,
        needs: pw,
        Gp: ow,
        ready: Lw
      } = Dw, Kw = uw === Pw.tracked, tw = jU(uw, ow, Uw.accept), ew = pw.reduce(((ww, Pw) => {
        let [, , Uw, Fw] = Pw;
        return ww + Math.max(0, Uw - Fw)
      }), 0);
      return (0, aw.jsxs)(iP, {
        icon: (0, aw.jsx)(XU, {
          order: Dw
        }),
        name: Fw(jw),
        badges: (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(NU, {
            state: rU(Dw, Kw)
          }), IU(Dw) && (0, aw.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Fw("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, aw.jsx)(bU, {
          needs: pw
        }), (0, aw.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:farmBoardReward")
            }), (0, aw.jsx)("dd", {
              children: (0, aw.jsx)(wF, {
                order: Dw
              })
            })]
          })
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!ow && (0, aw.jsx)(lP.g, {
            onClick: tw,
            children: Fw("greenvilleGame:farmOrderAccept")
          }), ow && Kw && (0, aw.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, aw.jsx)(AP.b, {
              name: "crosshairs"
            }), Fw("greenvilleGame:farmOrderTracking")]
          }), ow && !Kw && (0, aw.jsx)(lP.W, {
            onClick: () => {
              Uw.track(uw)
            },
            children: Fw("greenvilleGame:farmOrderTrack")
          }), ow && (0, aw.jsx)(lP.n, {
            disabled: !Lw,
            loading: Pw.delivering.includes(uw),
            onClick: () => {
              Uw.deliver(uw)
            },
            children: Fw("greenvilleGame:farmOrderDeliver")
          }), ow && !Lw && (0, aw.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Fw("greenvilleGame:farmBoardMissing", {
              count: ew
            })
          })]
        })]
      })
    }

    function UF(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)();
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(YP, {
          roomy: !0,
          children: Pw.orders.map((ww => (0, aw.jsxs)(SP, {
            icon: (0, aw.jsx)(XU, {
              order: ww
            }),
            name: Fw(ww.nameKey),
            selected: ww.slot === Pw.selectedOrder,
            className: hw()("GreenvilleFarmBasket", {
              WantsGolden: IU(ww)
            }),
            onSelect: () => {
              Uw.selectOrder(ww.slot)
            },
            children: [(0, aw.jsx)(NU, {
              state: rU(ww, ww.slot === Pw.tracked)
            }), (0, aw.jsx)(bU, {
              needs: ww.needs
            }), (0, aw.jsx)(wF, {
              order: ww,
              inTile: !0
            })]
          }, ww.slot)))
        }), (0, aw.jsx)(PF, {
          view: Pw,
          controller: Uw
        })]
      })
    }

    function FF(ww) {
      let {
        line: Pw,
        selected: Uw,
        onSelect: Fw
      } = ww;
      const [Dw, uw, jw, , pw] = Pw, ow = null !== uw;
      return (0, aw.jsxs)(SP, {
        icon: (0, aw.jsx)(TU, {
          item: Dw,
          golden: ow
        }),
        name: (0, aw.jsx)(JU, {
          item: Dw,
          goldenNameKey: uw
        }),
        selected: Uw,
        className: hw()("GreenvilleFarmCrate", {
          Golden: ow,
          Empty: 0 === jw
        }),
        onSelect: Fw,
        children: [ow && (0, aw.jsx)(cU, {}), jw > 0 && (0, aw.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", jw]
        }), (0, aw.jsx)(FU, {
          amount: pw,
          inTile: !0
        })]
      })
    }

    function DF(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), Dw = [...Pw.sellLines, ...Pw.goldenLines], uw = Dw.some((ww => BU(ww, !1) > 0)), jw = Dw.some((ww => BU(ww, !0) > 0));
      return (0, aw.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, aw.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Fw("greenvilleGame:farmBoardPrices")
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, aw.jsx)(lP.g, {
            disabled: !uw,
            onClick: Uw.sellSpare,
            children: Fw("greenvilleGame:farmStallSellSurplus")
          }), (0, aw.jsx)(lP.P, {
            disabled: !jw,
            onClick: Uw.sellAll,
            children: Fw("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function uF(ww) {
      let {
        line: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), [Dw, uw, jw, pw, ow] = Pw, Lw = null !== uw, Kw = BU(Pw, !1);
      return (0, aw.jsxs)(iP, {
        icon: (0, aw.jsx)(TU, {
          item: Dw,
          golden: Lw
        }),
        name: (0, aw.jsx)(JU, {
          item: Dw,
          goldenNameKey: uw
        }),
        badges: Lw && (0, aw.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Fw("greenvilleGame:farmBoardGolden")
        }),
        children: [Lw && (0, aw.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Fw("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, aw.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:boardYouHave")
            }), (0, aw.jsx)("dd", {
              children: jw
            })]
          }), pw > 0 && (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:farmBoardKept")
            }), (0, aw.jsx)("dd", {
              children: pw
            })]
          }), (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:farmBoardSpare")
            }), (0, aw.jsx)("dd", {
              children: Kw
            })]
          }), (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Fw("greenvilleGame:farmBoardPriceEach")
            }), (0, aw.jsx)("dd", {
              children: (0, aw.jsx)(FU, {
                amount: ow
              })
            })]
          })]
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Kw > 0 && (0, aw.jsx)(lP.n, {
            onClick: () => {
              Uw.sell(Dw, Lw)
            },
            children: Fw("greenvilleGame:farmBoardSell", {
              count: Kw
            })
          }), 0 === jw && (0, aw.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Fw("greenvilleGame:farmStallNothing")
          }), jw > 0 && 0 === Kw && (0, aw.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Fw("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function jF(ww) {
      let {
        view: Pw,
        produce: Uw,
        controller: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Yw.F)(), uw = ww => {
        const [Pw, Dw] = ww;
        return (0, aw.jsx)(FF, {
          line: ww,
          selected: zU(ww, Uw),
          onSelect: () => {
            Fw.selectProduce({
              item: Pw,
              golden: null !== Dw
            })
          }
        }, `${Pw}|${null!==Dw}`)
      };
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsxs)(YP, {
          children: [(0, aw.jsx)(DF, {
            view: Pw,
            controller: Fw
          }), Pw.goldenLines.length > 0 && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Dw("greenvilleGame:farmBoardGoldenCrops")
            }), Pw.goldenLines.map(uw), (0, aw.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Pw.sellLines.map(uw)]
        }), (0, aw.jsx)(uF, {
          line: YU(Pw, Uw),
          controller: Fw
        })]
      })
    }

    function pF(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, Ww.m)(vU, Pw.getView()),
        {
          t: Fw
        } = (0, Yw.F)(),
        Dw = function(ww) {
          const {
            t: Pw
          } = (0, Yw.F)();
          return "delivered" === ww.kind ? Pw("greenvilleGame:tillieDelivered", {
            order: Pw(ww.nameKey),
            gold: ww.gold
          }) : "sold" === ww.kind ? Pw("greenvilleGame:tillieSold", {
            count: ww.count,
            gold: ww.gold
          }) : Pw("greenvilleGame:tillieGreet")
        }(Uw.line),
        uw = Uw.selectedProduce;
      if (null === uw) return null;
      const jw = function(ww) {
        return ww.orders.filter((ww => ww.Gp && ww.ready)).length
      }(Uw);
      return (0, aw.jsxs)(BP, {
        open: Uw.open,
        onDismiss: Pw.dismiss,
        title: Fw("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, aw.jsx)(uU, {
          children: (0, aw.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Fw("greenvilleGame:farmBoardLevel", {
              level: Uw.level
            })
          })
        }),
        tabs: (0, aw.jsx)(zP, {
          tabs: [{
            id: "orders",
            label: Fw("greenvilleGame:farmBoardOrdersTab"),
            badge: jw > 0 && (0, aw.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Fw("greenvilleGame:farmBoardReadyCount", {
                count: jw
              })
            })
          }, {
            id: "stall",
            label: Fw("greenvilleGame:farmBoardStallTab")
          }],
          selected: Uw.tab,
          onSelect: Pw.selectTab
        }),
        status: {
          speaker: Fw("greenvilleGame:farmTillieName"),
          line: Dw
        },
        children: ["orders" === Uw.tab && (0, aw.jsx)(UF, {
          view: Uw,
          controller: Pw
        }), "stall" === Uw.tab && (0, aw.jsx)(jF, {
          view: Uw,
          produce: uw,
          controller: Pw
        })]
      })
    }
    var oF = Uw(66400);

    function LF(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(CU, null);
      const {
        t: Uw
      } = (0, Yw.F)(), Fw = Pw.getTracker();
      return null === Fw ? null : (0, aw.jsxs)(FP.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, aw.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Uw(Fw.nameKey)
        }), (0, aw.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Fw.needs.map((ww => {
            let [Pw, Fw, Dw, uw] = ww;
            return (0, aw.jsxs)("li", {
              className: hw()("GreenvilleTrackerRow", {
                Done: uw >= Dw,
                Golden: null !== Fw
              }),
              children: [(0, aw.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, aw.jsx)(Zw.e, {
                  itemName: Pw,
                  amount: 0
                })
              }), (0, aw.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Fw ? (0, oF.e)(Uw, Pw) : Uw(Fw)
              }), (0, aw.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(uw, Dw), "/", Dw]
              })]
            }, `${Pw}|${Fw}`)
          }))
        }), Fw.ready && (0, aw.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Uw("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const KF = "greenvillePlaceView",
      tF = "greenvilleMoodView";
    class eF {
      constructor(ww, Pw) {
        this.publishPlace = ww, this.publishMood = Pw, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Gt(ww) {
        const Pw = performance.now();
        switch (ww[0]) {
          case "hudMood": {
            const [, Uw, Fw, Dw, uw, jw, pw] = ww;
            return this.mood = {
              energy: Uw,
              earningsPercent: Fw,
              breakEvenEnergy: Dw,
              restedEndsAt: uw > 0 ? Pw + uw : 0,
              adBoosted: jw,
              luckPercent: pw
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Pw, Uw, Fw] = ww;
            this.place = {
              kind: Pw,
              place: Uw,
              levels: Fw
            };
            break
          }
          case "hudJob": {
            const [Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw] = ww;
            this.place = {
              kind: Pw,
              place: Uw,
              job: Fw,
              level: Dw,
              expInto: uw,
              expNeeded: jw,
              status: null === pw ? null : QF(pw),
              next: null === ow ? null : {
                item: ow[0],
                nameKey: ow[1],
                level: ow[2]
              },
              stats: Lw.map((ww => {
                let [Pw, Uw, Fw, Dw] = ww;
                return {
                  stat: Pw,
                  value: Uw,
                  max: Fw,
                  boosted: Dw
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw] = ww;
            this.place = {
              kind: Uw,
              houseName: Fw,
              ownerName: Dw,
              isOwner: uw,
              visitorsAllowed: jw,
              pvp: pw,
              parkour: ow,
              runStartedAt: Lw < 0 ? null : this.getRunStart(Pw - Lw),
              bestTimes: Kw.map((ww => {
                let [Pw, Uw] = ww;
                return {
                  playerName: Pw,
                  seconds: Uw
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Pw, Uw, Fw] = ww;
            this.place = {
              kind: Pw,
              eliminations: Uw,
              wins: Fw
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ww) {
        var Pw;
        const Uw = "hudHome" === (null === (Pw = this.place) || void 0 === Pw ? void 0 : Pw.kind) ? this.place.runStartedAt : null;
        return null !== Uw && Math.abs(Uw - ww) < 500 ? Uw : ww
      }
    }

    function QF(ww) {
      switch (ww[0]) {
        case "hudTier":
          return {
            kind: ww[0], tierKey: ww[1], locked: ww[2]
          };
        case "hudBay":
          return {
            kind: ww[0], materialKey: ww[1], objectKey: ww[2], percent: ww[3]
          };
        case "hudBayEmpty":
          return {
            kind: ww[0]
          };
        case "hudFarmTier":
          return {
            kind: ww[0], goldenPercent: ww[1]
          }
      }
    }
    var hF = Uw(6312),
      EF = Uw(1448),
      ZF = Uw(1182),
      gF = Uw(6620),
      WF = Uw(1587),
      nF = Uw(958);
    const sF = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"h":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      aF = nF.h.ft,
      AF = 1e3 * aF,
      lF = aF,
      dF = lF + 2 * aF,
      HF = 4 * dF + lF;

    function qF(ww, Pw, Uw) {
      return Pw >= ww.x0 && Pw <= ww.x1 && Uw >= ww.z0 && Uw <= ww.z1
    }
    const MF = sF.h,
      mF = Object.fromEntries(Object.entries(sF.e).map((ww => {
        let [Pw, {
          name: Uw
        }] = ww;
        return [Pw, Uw]
      })));

    function fF(ww, Pw) {
      return [AF + lF + ww * dF, AF + lF + Pw * dF]
    }

    function BF() {
      const ww = [];
      MF.forEach(((Pw, Uw) => {
        Pw.forEach(((Pw, Fw) => {
          if ("residential" !== Pw.kind) return;
          const [Dw, uw] = fF(Fw, Uw);
          for (const [Uw, jw, pw] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ww.push({
            chunk: [Dw / aF + Uw, 0, uw / aF + jw],
            facing: pw,
            neighbourhood: Pw.name
          })
        }))
      }));
      const Pw = AF + HF / 2,
        Uw = ww => {
          let {
            chunk: Uw
          } = ww;
          return Math.hypot(Uw[0] * aF + aF / 2 - Pw, Uw[2] * aF + aF / 2 - Pw)
        };
      return ww.sort(((ww, Pw) => Uw(ww) - Uw(Pw)))
    }
    const zF = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      YF = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function SF(ww, Pw) {
      switch (Pw) {
        case "quarry":
          return mF.quarry;
        case "demolitionYard":
          return mF.industry;
        case "marketStreet":
          return mF.market;
        case "farm":
          return mF.farm;
        case "lumberMill":
          return mF.lumberMill;
        case "supermarket":
          return ww("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ww(`greenvilleGame:${Pw}`)
      }
    }

    function iF(ww) {
      let {
        controller: Pw,
        children: Uw
      } = ww;
      (0, Ww.m)(KF, null);
      const [Fw, uw] = (0, Dw.useState)(null), [jw, pw] = (0, Dw.useState)(null);
      (0, hF.p)(jw, ".RightElements"),
      function(ww) {
        const Pw = (0, gF.e)(Ew.q),
          Uw = (0, ZF.k)(EF.s);
        (0, Dw.useLayoutEffect)((() => {
          if (!ww || null === Pw || !Uw) return;
          const Fw = new ResizeObserver((() => {
            ww.style.setProperty("--greenville-top-bar-below", `${Math.ceil(Pw-ww.getBoundingClientRect().top)}px`)
          }));
          return Fw.observe(ww, {
            box: "border-box"
          }), () => {
            Fw.disconnect(), ww.style.removeProperty("--greenville-top-bar-below")
          }
        }), [ww, Pw, Uw])
      }(Fw);
      const ow = Pw.getPlace(),
        Lw = "hudTown" === (null === ow || void 0 === ow ? void 0 : ow.kind) ? ow : null;
      return (0, aw.jsx)(Ew.f, {
        placement: "topRight",
        children: (0, aw.jsx)("div", {
          ref: uw,
          className: "GreenvilleHudColumn",
          children: (0, aw.jsxs)("div", {
            ref: pw,
            className: "GreenvilleHudColumnStack",
            children: [Uw, Lw && (0, aw.jsx)(xF, {
              levels: Lw.levels
            }), "hudJob" === (null === ow || void 0 === ow ? void 0 : ow.kind) && (0, aw.jsx)(GF, {
              job: ow
            }), "hudHome" === (null === ow || void 0 === ow ? void 0 : ow.kind) && ow.bestTimes.length > 0 && (0, aw.jsx)(vF, {
              home: ow
            }), "hudSpleef" === (null === ow || void 0 === ow ? void 0 : ow.kind) && (0, aw.jsx)(FP.d, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, aw.jsx)(kF, {
                rows: [
                  ["greenvilleGame:spleefEliminations", ow.eliminations],
                  ["greenvilleGame:spleefWins", ow.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function kF(ww) {
      let {
        rows: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)();
      return (0, aw.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Pw.map((ww => {
          let [Pw, Fw] = ww;
          return (0, aw.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Uw(Pw)
            }), (0, aw.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, PP.h)(Fw)
            })]
          }, Pw)
        }))
      })
    }

    function xF(ww) {
      let {
        levels: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)();
      return (0, aw.jsxs)(FP.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, aw.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Uw("greenvilleGame:jobs")
        }), (0, aw.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Fw.map(((ww, Fw) => {
            const Dw = Pw[Fw],
              uw = Uw(`greenvilleGame:${ww}`);
            return (0, aw.jsxs)("li", {
              className: hw()("GreenvilleJobsStripJob", {
                Max: Dw >= 50
              }),
              "aria-label": Uw("greenvilleGame:jobLevel", {
                job: uw,
                level: Dw
              }),
              children: [(0, aw.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, aw.jsx)(Zw.e, {
                  itemName: zF[ww],
                  amount: 0
                })
              }), (0, aw.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: uw
              }), (0, aw.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Uw("greenvilleGame:levelShort", {
                  level: Dw
                })
              })]
            }, ww)
          }))
        })]
      })
    }

    function GF(ww) {
      let {
        job: {
          stats: Pw,
          next: Uw
        }
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)();
      return (0, aw.jsxs)(aw.Fragment, {
        children: [Pw.length > 0 && (0, aw.jsx)(FP.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, aw.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Pw.map((ww => {
              let {
                stat: Pw,
                value: Uw,
                max: Dw,
                boosted: uw
              } = ww;
              return (0, aw.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, aw.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Fw(YF[Pw])
                }), (0, aw.jsxs)("span", {
                  className: hw()("GreenvilleTrackerValue", {
                    Boosted: uw
                  }),
                  children: [(0, PP.h)(Uw), null !== Dw && `/${(0,PP.h)(Dw)}`]
                })]
              }, Pw)
            }))
          })
        }), null !== Uw && (0, aw.jsxs)(FP.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, aw.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Fw("greenvilleGame:nextUnlock")
          }), (0, aw.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, aw.jsx)(Zw.e, {
                itemName: Uw.item,
                amount: 0
              })
            }), (0, aw.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, aw.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Fw(Uw.nameKey)
              }), (0, aw.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Fw("greenvilleGame:unlockAtLevel", {
                  level: Uw.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function vF(ww) {
      let {
        home: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, Yw.F)(), Dw = (0, UU.i)("hiddenPlayerNames");
      return (0, aw.jsxs)(FP.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, aw.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, aw.jsx)(AP.b, {
            name: "trophy"
          }), Uw("greenvilleGame:parkourBestTimes")]
        }), (0, aw.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Pw.bestTimes.slice(0, 3).map(((ww, Pw) => {
            let {
              playerName: uw,
              seconds: jw
            } = ww;
            return (0, aw.jsxs)("li", {
              className: hw()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Pw
              }),
              children: [(0, aw.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Pw + 1
              }), (0, aw.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, WF.g)(uw, Dw)
              }), (0, aw.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Uw("greenvilleGame:parkourTime", {
                  seconds: jw.toLocaleString(Fw.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Pw}|${uw}`)
          }))
        })]
      })
    }
    const CF = "greenvilleLevelUpsView";
    class yF {
      constructor(ww) {
        this.publishReveals = ww, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ww => {
          var Pw, Uw;
          this.dispose(), this.heldAfterToken = null !== (Pw = null === (Uw = this.reveals[0]) || void 0 === Uw ? void 0 : Uw.token) && void 0 !== Pw ? Pw : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ww)
        }, this.celebrate = (ww, Pw) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ww,
            gold: Pw,
            token: ++this.token
          }])
        }, this.revealed = ww => {
          this.setReveals(this.reveals.filter((Pw => Pw.token !== ww)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ww => ww.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Gt(ww) {
        const [Pw, Uw, Fw] = ww;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Pw,
          level: Uw,
          unlocks: Fw.map((ww => {
            let [Pw, Uw, Fw] = ww;
            return {
              item: Pw,
              nameKey: Uw,
              level: Fw
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ww) {
        this.reveals = ww, this.publishReveals(this.getReveals())
      }
    }
    const RF = [{
        opacity: 0
      }, {
        opacity: 1,
        offset: .04
      }, {
        opacity: 1,
        offset: .9
      }, {
        opacity: 0
      }],
      OF = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      cF = Array.from({
        length: 16
      }, ((ww, Pw) => ({
        "--angle": 360 * Pw / 16 + Pw % 3 * 7 + "deg",
        "--distance": 5 + Pw % 4 * 1.2 + "rem",
        "--delay": Pw % 5 * 30 + "ms"
      })));

    function TF(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(CF, null);
      const Uw = Pw.getReveals();
      return 0 === Uw.length ? null : (0, fw.createPortal)((0, aw.jsx)(JF, {
        reveal: Uw[0],
        onDone: Pw.revealed
      }, Uw[0].token), document.body)
    }

    function JF(ww) {
      let {
        reveal: Pw,
        onDone: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), uw = (0, Dw.useRef)(null), jw = "levelUp" === Pw.kind ? Pw.unlocks : [], pw = 0 === jw.length ? 2600 : 4200;
      return (0, Dw.useLayoutEffect)((() => {
        const ww = document.querySelector(".GreenvilleTopBar");
        ww && uw.current.style.setProperty("--top-bar-bottom", `${ww.getBoundingClientRect().bottom}px`)
      }), []), (0, Dw.useEffect)((() => {
        const ww = uw.current.animate(RF, {
          duration: pw,
          fill: "both"
        });
        return ww.onfinish = () => {
          Uw(Pw.token)
        }, () => {
          ww.onfinish = null, ww.cancel()
        }
      }), [Pw, pw, Uw]), (0, aw.jsxs)("div", {
        ref: uw,
        className: hw()("GreenvilleLevelUpReveal", {
          Plain: 0 === jw.length
        }),
        style: {
          "--reveal-ms": `${pw}ms`,
          "--unlock-count": jw.length
        },
        role: "status",
        children: [jw.length > 0 && (0, aw.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, aw.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, aw.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, aw.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, aw.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: cF.map(((ww, Pw) => (0, aw.jsx)("span", {
                style: ww
              }, Pw)))
            }), (0, aw.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: jw.map((ww => (0, aw.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, aw.jsx)(Zw.e, {
                  itemName: ww.item,
                  amount: 0
                })
              }, `${ww.level}|${ww.nameKey}`)))
            })]
          })
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Pw.kind && (0, aw.jsx)(VF, {
            levelUp: Pw
          }), "celebration" === Pw.kind && (0, aw.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Fw(OF[Pw.celebration], {
              gold: (0, PP.h)(Pw.gold)
            })
          })]
        })]
      })
    }

    function VF(ww) {
      let {
        levelUp: {
          job: Pw,
          level: Uw,
          unlocks: Fw
        }
      } = ww;
      const {
        t: Dw
      } = (0, Yw.F)(), uw = Dw(`greenvilleGame:${Pw}`);
      return (0, aw.jsxs)(aw.Fragment, {
        children: [Fw.length > 0 && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Dw("greenvilleGame:levelUpUnlockHeading", {
              job: uw,
              level: 1 === Fw.length ? Fw[0].level : Uw
            })
          }), (0, aw.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Fw.map((ww => (0, aw.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Dw(ww.nameKey)
            }, `${ww.level}|${ww.nameKey}`)))
          })]
        }), 0 === Fw.length && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Dw("greenvilleGame:levelUpHeading")
          }), (0, aw.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Dw("greenvilleGame:jobLevel", {
              job: uw,
              level: Uw
            })
          })]
        })]
      })
    }
    const rF = "greenvilleMarketView";

    function IF(ww) {
      return ww.map((ww => {
        let [Pw, Uw, Fw, Dw, uw, jw] = ww;
        return {
          key: `${Pw}|${Uw}|${Fw}|${Dw}|${uw}`,
          icon: Pw,
          target: [Uw, Fw, Dw],
          item: uw,
          label: jw
        }
      }))
    }

    function XF(ww, Pw) {
      return Pw > 0 ? ww + Pw : 0
    }
    class NF {
      constructor(ww) {
        this.Kt = ww, this.view = null
      }
      getView() {
        return this.view
      }
      Gt(ww) {
        const Pw = performance.now();
        switch (ww[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [Uw, Fw, Dw, uw, jw, pw] = ww;
            this.view = {
              job: {
                kind: Uw,
                goods: Fw,
                shelves: uw,
                speedyEndsAt: XF(Pw, jw),
                onTimeEndsAt: XF(Pw, pw)
              },
              waypoints: IF(Dw)
            };
            break
          }
          case "marketStock": {
            const [Uw, Fw, Dw, uw, jw] = ww;
            this.view = {
              job: {
                kind: Uw,
                goods: Fw,
                shelves: [],
                speedyEndsAt: XF(Pw, uw),
                onTimeEndsAt: XF(Pw, jw)
              },
              waypoints: IF(Dw)
            };
            break
          }
          case "marketDeliver": {
            const [Uw, Fw, Dw, uw, jw, pw] = ww;
            this.view = {
              job: {
                kind: Uw,
                parcelsLeft: Fw,
                delivered: Dw,
                gold: uw,
                endsAt: Pw + pw
              },
              waypoints: IF(jw)
            };
            break
          }
        }
        this.Kt(this.view)
      }
    }
    var bF = Uw(42019);
    const wD = [{
      transform: "scale(1)",
      filter: "brightness(1)"
    }, {
      transform: "scale(1.35)",
      filter: "brightness(1.4)",
      offset: .3
    }, {
      transform: "scale(1)",
      filter: "brightness(1)"
    }];

    function PD(ww) {
      var Pw;
      let {
        controller: Uw
      } = ww;
      (0, Ww.m)(rF, null);
      const Fw = null === (Pw = Uw.getView()) || void 0 === Pw ? void 0 : Pw.job;
      return "marketDeliver" !== (null === Fw || void 0 === Fw ? void 0 : Fw.kind) ? null : (0, aw.jsx)(Ew.f, {
        placement: "topCentre",
        children: (0, aw.jsx)(UD, {
          endsAt: Fw.endsAt,
          delivered: Fw.delivered
        })
      })
    }

    function UD(ww) {
      let {
        endsAt: Pw,
        delivered: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), uw = (0, bF.f)(Pw), jw = (0, Dw.useRef)(null), pw = (0, Dw.useRef)(null), ow = (0, Dw.useRef)({
        endsAt: Pw,
        delivered: Uw
      }), [Lw, tw] = (0, Dw.useState)(null);
      return (0, Dw.useLayoutEffect)((() => {
        const ww = Uw > ow.current.delivered ? Math.round((Pw - ow.current.endsAt) / 1e3) : 0;
        var Fw;
        (ow.current = {
          endsAt: Pw,
          delivered: Uw
        }, ww <= 0) || (tw((Pw => {
          var Uw;
          return {
            seconds: ww,
            token: (null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.token) && void 0 !== Uw ? Uw : 0) + 1
          }
        })), (0, Kw.d)() || (null === (Fw = pw.current) || void 0 === Fw || Fw.cancel(), pw.current = jw.current.animate(wD, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Pw, Uw]), (0, Dw.useEffect)((() => () => {
        var ww;
        null === (ww = pw.current) || void 0 === ww || ww.cancel()
      }), []), (0, aw.jsxs)("div", {
        className: hw()("GreenvilleMarketCountdown Market", {
          Urgent: uw < 10
        }),
        role: "timer",
        children: [(0, aw.jsx)("div", {
          ref: jw,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, bF.d)(uw)
        }), null !== Lw && (0, aw.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            tw(null)
          },
          children: Fw("greenvilleGame:marketCountdownAdded", {
            seconds: Lw.seconds
          })
        }, Lw.token)]
      })
    }

    function FD(ww) {
      var Pw;
      let {
        controller: Uw
      } = ww;
      (0, Ww.m)(rF, null);
      const Fw = null === (Pw = Uw.getView()) || void 0 === Pw ? void 0 : Pw.job;
      return Fw ? (0, aw.jsxs)(FP.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Fw.kind && (0, aw.jsx)(jD, {
          shift: Fw
        }), "marketDeliver" !== Fw.kind && (0, aw.jsx)(DD, {
          task: Fw
        })]
      }) : null
    }

    function DD(ww) {
      let {
        task: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)(), Fw = "marketPick" === Pw.kind && Pw.goods.every((ww => {
        let [, Pw] = ww;
        return 0 === Pw
      }));
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Uw("marketPick" === Pw.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, aw.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Pw.goods.map((ww => {
            let [Pw, Fw, Dw] = ww;
            return (0, aw.jsxs)("li", {
              className: hw()("GreenvilleTrackerRow", {
                Done: 0 === Fw
              }),
              children: [(0, aw.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, aw.jsx)(Zw.e, {
                  itemName: Pw,
                  amount: 0
                })
              }), (0, aw.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, oF.e)(Uw, Pw)
              }), (0, aw.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Dw - Fw, "/", Dw]
              })]
            }, Pw)
          }))
        }), Fw && (0, aw.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Uw("greenvilleGame:marketPanelReturn")
        }), (0, aw.jsx)(uD, {
          speedyEndsAt: Pw.speedyEndsAt,
          onTimeEndsAt: Pw.onTimeEndsAt
        })]
      })
    }

    function uD(ww) {
      let {
        speedyEndsAt: Pw,
        onTimeEndsAt: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), Dw = (0, bF.f)(Pw), uw = (0, bF.f)(Uw);
      return Dw > 0 ? (0, aw.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Fw("greenvilleGame:marketPanelSpeedy", {
          seconds: Dw
        })
      }) : uw > 0 ? (0, aw.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: Fw("greenvilleGame:marketPanelOnTime", {
          seconds: uw
        })
      }) : null
    }

    function jD(ww) {
      let {
        shift: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)();
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Uw("greenvilleGame:marketPanelDeliveries")
        }), (0, aw.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, aw.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Uw("greenvilleGame:marketPanelParcels")
            }), (0, aw.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Pw.parcelsLeft
            })]
          }), (0, aw.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Uw("greenvilleGame:marketPanelDelivered")
            }), (0, aw.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Pw.delivered
            })]
          }), (0, aw.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Uw("greenvilleGame:marketPanelEarned")
            }), (0, aw.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, aw.jsx)(Zw.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, aw.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, PP.h)(Pw.gold)
            })]
          })]
        }), 0 === Pw.parcelsLeft && (0, aw.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Uw("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var pD = Uw(66223);
    const oD = [1, .8, .2],
      LD = .02,
      KD = [];
    class tD {
      constructor(ww, Pw) {
        this.api = ww, this.market = Pw, this.shelves = KD, this.goods = new Map
      }
      frame() {
        var ww;
        const Pw = null === (ww = this.market.getView()) || void 0 === ww ? void 0 : ww.job,
          Uw = "marketPick" === (null === Pw || void 0 === Pw ? void 0 : Pw.kind) ? Pw.shelves : KD;
        if (Uw !== this.shelves) {
          this.shelves = Uw;
          for (const [ww, Pw] of this.goods) {
            Uw.some((Pw => {
              let [Uw] = Pw;
              return Uw === ww
            })) || (this.disposeMeshes(Pw), this.goods.delete(ww))
          }
          for (const [ww, Pw] of Uw) this.goods.has(ww) || this.goods.set(ww, [this.buildMesh(Pw, !1), this.buildMesh(Pw, !0)])
        }
      }
      dispose() {
        for (const ww of this.goods.values()) this.disposeMeshes(ww);
        this.goods.clear(), this.shelves = KD
      }
      buildMesh(ww, Pw) {
        const Uw = [ww[0], ww[1], ww[2]],
          Fw = [],
          Dw = [];
        for (let uw = 0; uw < ww.length; uw += 6) {
          const jw = [ww[uw] - Uw[0] - LD, ww[uw + 1] - Uw[1] - LD, ww[uw + 2] - Uw[2] - LD],
            pw = [ww[uw + 3] - Uw[0] + LD, ww[uw + 4] - Uw[1] + LD, ww[uw + 5] - Uw[2] + LD],
            ow = [pw[0] - jw[0], pw[1] - jw[1], pw[2] - jw[2]],
            Lw = [(jw[0] + pw[0]) / 2, (jw[1] + pw[1]) / 2, (jw[2] + pw[2]) / 2];
          Pw ? (0, pD.d)(Fw, Dw, Lw, ow, .06) : (0, pD.i)(Fw, Dw, Lw, ow)
        }
        return this.api.createGameMesh({
          positions: Fw,
          indices: Dw
        }, {
          rgb: oD,
          alpha: Pw ? .85 : .14
        }, Uw)
      }
      disposeMeshes(ww) {
        for (const Pw of ww) this.api.disposeGameMesh(Pw)
      }
    }
    const eD = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      QD = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function hD(ww) {
      let {
        market: Pw,
        markers: Uw
      } = ww;
      (0, Ww.m)(rF, null);
      const Fw = Pw.getView();
      if (null === Fw || void 0 === Fw || !Fw.waypoints.length) return null;
      const {
        job: Dw,
        waypoints: uw
      } = Fw, jw = "marketDeliver" === Dw.kind ? [] : Dw.goods;
      return (0, aw.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: uw.map((ww => {
          var Pw, Fw;
          return (0, aw.jsx)(ED, {
            waypoint: ww,
            left: null !== (Pw = null === (Fw = jw.find((Pw => {
              let [Uw] = Pw;
              return Uw === ww.item
            }))) || void 0 === Fw ? void 0 : Fw[1]) && void 0 !== Pw ? Pw : null,
            bind: Uw.waypoints.bindMarker(ww.key)
          }, ww.key)
        }))
      })
    }

    function ED(ww) {
      let {
        waypoint: {
          icon: Pw,
          item: Uw,
          label: Fw
        },
        left: Dw,
        bind: uw
      } = ww;
      return (0, aw.jsxs)(ZD, {
        bind: uw,
        look: QD[Pw],
        label: Fw,
        children: [null !== Uw && (0, aw.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, aw.jsx)(Zw.e, {
            itemName: Uw,
            amount: 0
          })
        }), null !== Dw && (0, aw.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Dw]
        }), null === Uw && (0, aw.jsx)(AP.b, {
          name: eD[Pw]
        })]
      })
    }

    function ZD(ww) {
      let {
        bind: Pw,
        look: Uw,
        label: Fw,
        extra: Dw,
        children: uw
      } = ww;
      return (0, aw.jsxs)("div", {
        ref: Pw,
        className: hw()("GreenvilleMarketWaypoint", {
          House: "house" === Uw,
          Shelf: "shelf" === Uw
        }),
        children: ["house" === Uw && (0, aw.jsx)(gD, {}), (0, aw.jsx)(FP.d, {
          level: "plain" === Uw ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: uw
        }), Dw, (0, aw.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Fw && (0, aw.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Fw
          }), (0, aw.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function gD() {
      const ww = (0, Dw.useRef)(null);
      return (0, OU.c)(ww), (0, aw.jsx)("span", {
        ref: ww,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const WD = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class nD {
      constructor(ww) {
        this.market = ww, this.waypoints = new Lw.d(WD, "greenvilleGame:marketDistance")
      }
      frame(ww, Pw) {
        this.waypoints.setRender(ww);
        const Uw = this.market.getView();
        if (Uw && this.waypoints.hasMarkers())
          for (const {
              key: Fw,
              icon: Dw,
              target: uw
            }
            of Uw.waypoints) {
            const [ww, jw, pw] = uw;
            if (this.waypoints.update(Fw, ww, jw + 1, pw, Pw), "marketShelf" === Dw && "marketPick" === Uw.job.kind) {
              const Uw = null !== Pw && Math.hypot(ww - Pw[0], pw - Pw[2]) < 6;
              this.waypoints.toggleClass(Fw, "Near", Uw)
            }
          }
      }
    }
    const sD = "greenvilleMapView",
      aD = {
        open: !1
      };
    class AD extends WP {
      constructor(ww, Pw, Uw) {
        super(aD, ww, Pw), this.nav = Uw, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(ww) {
        super.set(ww), this.nav.setFullMapOpen(ww.open)
      }
    }
    var lD = Uw(66674),
      dD = Uw(66691);
    const HD = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function qD(ww, Pw) {
      return Pw.map(((Pw, Uw) => {
        const Fw = Pw.lastIndexOf(" "),
          Dw = Pw.slice(Fw + 1);
        let uw = HD[Dw];
        return void 0 === uw && (console.warn(`Greenville street "${Pw}" has no suffix abbreviation`), uw = Dw), {
          axis: ww,
          line: Uw,
          name: Pw,
          shortName: Pw.slice(0, Fw),
          suffix: uw
        }
      }))
    }
    const MD = {
        eastWest: qD("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: qD("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      mD = {
        kind: "outside"
      };

    function fD(ww, Pw, Uw) {
      return 100 * (ww + 1) + Pw + (Uw ? 1 : 0)
    }

    function BD(ww, Pw, Uw, Fw) {
      return {
        x0: AF + ww,
        z0: AF + Pw,
        x1: AF + ww + Uw - 1,
        z1: AF + Pw + Fw - 1
      }
    }
    let zD = null;

    function YD(ww, Pw, Uw, Fw) {
      if (Fw && "outside" !== Fw.kind) {
        const {
          box: Uw
        } = Fw;
        if (!qF(Uw, ww, Pw) && qF({
            x0: Uw.x0 - 2,
            z0: Uw.z0 - 2,
            x1: Uw.x1 + 2,
            z1: Uw.z1 + 2
          }, ww, Pw)) return Fw
      }
      return function(ww, Pw, Uw) {
        const {
          eastWest: Fw,
          northSouth: Dw
        } = MD;
        switch (ww.kind) {
          case "outside":
            return mD;
          case "street": {
            const Pw = ww.segment * dF + lF,
              Uw = ww.line * dF;
            return {
              kind: "street",
              box: "eastWest" === ww.axis ? BD(Pw, Uw, dF - lF, lF) : BD(Uw, Pw, lF, dF - lF),
              street: MD[ww.axis][ww.line],
              block: 100 * (ww.segment + 1)
            }
          }
          case "junction": {
            const uw = BD(ww.column * dF, ww.row * dF, lF, lF),
              jw = [Fw[ww.row], Dw[ww.column]],
              pw = "street" === (null === Uw || void 0 === Uw ? void 0 : Uw.kind) ? Uw.street : "junction" === (null === Uw || void 0 === Uw ? void 0 : Uw.kind) ? Uw.along : null,
              ow = pw && jw.includes(pw) ? pw : Math.abs(Math.sin(Pw)) > Math.abs(Math.cos(Pw)) ? jw[0] : jw[1];
            return {
              kind: "junction",
              box: uw,
              along: ow,
              cross: ow === jw[0] ? jw[1] : jw[0]
            }
          }
          case "plot": {
            const Pw = ww.column * dF + lF + ww.dx * lF,
              Uw = ww.row * dF + lF + ww.dz * lF,
              Dw = 0 === ww.dz;
            return {
              kind: "plot",
              box: BD(Pw, Uw, lF, lF),
              plotId: (uw = (AF + Pw) / lF, jw = (AF + Uw) / lF, zD || (zD = new Map(BF().map(((ww, Pw) => {
                let {
                  chunk: Uw
                } = ww;
                return [`${Uw[0]},${Uw[2]}`, Pw + 1]
              })))), zD.get(`${uw},${jw}`)),
              number: fD(ww.column, 0 === ww.dx ? 30 : 70, Dw),
              street: Fw[Dw ? ww.row : ww.row + 1],
              neighbourhood: ww.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Pw,
              row: Uw,
              district: Dw
            } = ww;
            return {
              kind: "tile",
              box: BD(Pw * dF + lF, Uw * dF + lF, dF - lF, dF - lF),
              district: Dw,
              number: fD(Pw, 50, !0),
              street: Fw[Uw]
            }
          }
        }
        var uw, jw
      }(function(ww, Pw) {
        const Uw = ww - AF,
          Fw = Pw - AF;
        if (Uw < 0 || Fw < 0 || Uw >= HF || Fw >= HF) return {
          kind: "outside"
        };
        const Dw = Math.floor(Uw / dF),
          uw = Math.floor(Fw / dF),
          jw = Uw - Dw * dF - lF,
          pw = Fw - uw * dF - lF;
        if (jw < 0 && pw < 0) return {
          kind: "junction",
          column: Dw,
          row: uw
        };
        if (pw < 0) return {
          kind: "street",
          axis: "eastWest",
          line: uw,
          segment: Dw
        };
        if (jw < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Dw,
          segment: uw
        };
        const ow = MF[uw][Dw];
        return "residential" === ow.kind ? {
          kind: "plot",
          column: Dw,
          row: uw,
          dx: Math.floor(jw / lF),
          dz: Math.floor(pw / lF),
          neighbourhood: ow.name
        } : {
          kind: "tile",
          column: Dw,
          row: uw,
          district: ow.district
        }
      }(ww, Pw), Uw, Fw)
    }

    function SD(ww) {
      switch (ww.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${ww.along.name}|${ww.cross.name}`;
        case "plot":
        case "tile":
          return `${ww.kind}|${ww.number}|${ww.street.name}`;
        case "street":
          return `street|${ww.block}|${ww.street.name}`
      }
    }
    const iD = nF.h.ft,
      kD = {
        origin: AF,
        size: HF,
        xD: -2 * iD,
        GD: 4 * iD
      },
      xD = new Set(["quarry", "industry"]);
    const GD = {
        origin: 1562 * iD,
        size: 13 * iD,
        xD: 0,
        GD: 5 * iD
      },
      vD = Uw.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var CD = Uw(66703),
      yD = Uw(66682),
      RD = Uw(42890),
      OD = Uw(42882),
      cD = Uw(978);
    const TD = nF.h.ft;
    class JD {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.map = Pw, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(TD, TD), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.oQ = !1, this.ids = new Uint16Array(TD * TD), this.tops = new Int32Array(TD * TD), this.edgeIds = new Uint16Array(TD), this.edgeTops = new Int32Array(TD), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ww => {
          this.cancelIdle = null;
          let Pw = !1;
          const Uw = performance.now();
          let Fw = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Dw of this.order) {
              if (!this.readVersions(Dw)) continue;
              const uw = !ww.didTimeout && ww.timeRemaining() < 2;
              if (!Fw && (uw || performance.now() - Uw > 6)) {
                Pw = !0;
                break
              }
              Fw = !1, this.versions.set(this.current, Dw * this.layers), this.paint(Dw % this.columns, Math.floor(Dw / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Pw ? 0 : 500)
        };
        const {
          origin: Fw,
          size: Dw,
          xD: uw,
          GD: jw
        } = Pw.area;
        this.columns = Dw / TD, this.lowestLayer = uw / TD, this.layers = (jw - uw) / TD, this.plots = new Set(Uw.map((ww => {
          let {
            chunkX: Pw,
            chunkZ: Uw
          } = ww;
          return Uw * this.columns + Pw
        }))), this.heights = new Int32Array(Dw * Dw).fill(RD.d), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Dw, this.canvas.height = Dw, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Uw.length ? (this.focusOn(Fw + Dw / 2, Fw + Dw / 2), Promise.all([(0, OD.d)(), this.drawBakedMap()]).then((ww => {
          let [Pw] = ww;
          this.colours = {
            lookup: Pw,
            drawn: Pw.getDrawnIds()
          }
        }), (ww => {
          console.error("Greenville map: block colours failed to load", ww)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ww) {
        this.host = ww, null === ww || void 0 === ww || ww.replaceChildren(this.canvas)
      }
      focusOn(ww, Pw) {
        const {
          columns: Uw
        } = this, {
          origin: Fw
        } = this.map.area, Dw = Math.min(Uw - 1, Math.max(0, Math.floor((ww - Fw) / TD))), uw = Math.min(Uw - 1, Math.max(0, Math.floor((Pw - Fw) / TD)));
        Dw === this.focus.column && uw === this.focus.row || (this.focus = {
          column: Dw,
          row: uw
        }, this.order = [...this.plots].sort(((ww, Pw) => Math.hypot(ww % Uw - Dw, Math.floor(ww / Uw) - uw) - Math.hypot(Pw % Uw - Dw, Math.floor(Pw / Uw) - uw))))
      }
      forget(ww, Pw) {
        const Uw = Pw * this.columns + ww;
        this.stale[Uw] = 1, this.versions.fill(NaN, Uw * this.layers, (Uw + 1) * this.layers)
      }
      dispose() {
        var ww, Pw;
        null !== this.timer && clearTimeout(this.timer), null === (ww = this.cancelIdle) || void 0 === ww || ww.call(this), this.host = null, this.oQ = !0, null === (Pw = this.baked) || void 0 === Pw || Pw.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ww = await fetch(this.map.imageUrl);
          if (!ww.ok) throw new Error(`HTTP ${ww.status}`);
          const Pw = await createImageBitmap(await ww.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.oQ) return void Pw.close();
          this.baked = Pw, this.context.drawImage(Pw, 0, 0)
        } catch (ww) {
          console.error("Greenville map: the baked map failed to load", ww)
        }
      }
      schedule(ww) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, cD.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), ww)
      }
      readVersions(ww) {
        const {
          origin: Pw
        } = this.map.area, Uw = Pw / TD + ww % this.columns, Fw = Pw / TD + Math.floor(ww / this.columns);
        let Dw = !1;
        for (let jw = 0; jw < this.layers; jw++) {
          var uw;
          const Pw = null !== (uw = this.api.getChunkVersion(Uw, this.lowestLayer + jw, Fw)) && void 0 !== uw ? uw : 0;
          this.current[jw] = Pw, Dw ||= Pw !== this.versions[ww * this.layers + jw]
        }
        return Dw
      }
      repaintIfPainted(ww, Pw) {
        const Uw = Pw * this.columns + ww;
        ww < this.columns && Pw < this.columns && 1 === this.painted[Uw] && this.versions.fill(NaN, Uw * this.layers, (Uw + 1) * this.layers)
      }
      storeHeights(ww, Pw) {
        const {
          size: Uw
        } = this.map.area;
        let Fw = !1,
          Dw = !1;
        for (let uw = 0; uw < this.ids.length; uw++) {
          const jw = uw % TD,
            pw = Math.floor(uw / TD),
            ow = (Pw * TD + pw) * Uw + ww * TD + jw,
            Lw = 0 === this.ids[uw] ? RD.d : this.tops[uw];
          this.heights[ow] !== Lw && (Fw ||= jw === TD - 1, Dw ||= pw === TD - 1, this.heights[ow] = Lw)
        }
        Fw && this.repaintIfPainted(ww + 1, Pw), Dw && this.repaintIfPainted(ww, Pw + 1)
      }
      readEdgeHeights(ww, Pw, Uw, Fw, Dw) {
        const {
          origin: uw,
          size: jw,
          xD: pw,
          GD: ow
        } = this.map.area;
        this.api.readColumnTops(ww, Pw, Uw, Fw, pw, ow, Dw, this.edgeIds, this.edgeTops);
        const Lw = Uw - ww;
        for (let Kw = 0; Kw < TD; Kw++) {
          const Uw = (Pw - uw + Math.floor(Kw / Lw)) * jw + ww - uw + Kw % Lw;
          this.heights[Uw] = 0 === this.edgeIds[Kw] ? RD.d : this.edgeTops[Kw]
        }
      }
      paint(ww, Pw, Uw, Fw) {
        const {
          origin: Dw,
          size: uw,
          xD: jw,
          GD: pw
        } = this.map.area, ow = Pw * this.columns + ww, Lw = 1 === this.stale[ow];
        this.stale[ow] = 0;
        const Kw = Dw + ww * TD,
          tw = Dw + Pw * TD,
          ew = uw - (ww + 1) * TD,
          {
            ids: Qw,
            tops: hw,
            heights: Ew
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(Lw && (this.context.clearRect(ew, Pw * TD, TD, TD), this.baked && this.context.drawImage(this.baked, ew, Pw * TD, TD, TD, ew, Pw * TD, TD, TD), Qw.fill(0), this.storeHeights(ww, Pw)));
        this.painted[ow] = 1, this.api.readColumnTops(Kw, tw, Kw + TD, tw + TD, jw, pw, Fw, Qw, hw), this.storeHeights(ww, Pw), this.plots.has(ow - 1) || this.readEdgeHeights(Kw - 1, tw, Kw, tw + TD, Fw), this.plots.has(ow - this.columns) || this.readEdgeHeights(Kw, tw - 1, Kw + TD, tw, Fw);
        const Zw = this.image.data;
        for (let gw = 0; gw < TD; gw++)
          for (let Fw = 0; Fw < TD; Fw++) {
            const Dw = 4 * (gw * TD + TD - 1 - Fw),
              jw = Qw[gw * TD + Fw];
            if (0 === jw) {
              Zw[Dw + 3] = 0;
              continue
            }
            const pw = ww * TD + Fw,
              ow = Pw * TD + gw;
            Uw.drawPixel(Zw, Dw, jw, hw[gw * TD + Fw], Ew[(ow - 1) * uw + pw], Ew[ow * uw + pw - 1])
          }
        this.context.putImageData(this.image, ew, Pw * TD)
      }
    }
    const VD = 5 * Math.PI / 180,
      rD = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class ID {
      constructor(ww) {
        this.onTerrainHost = ww, this.terrainHost = null, this.Tt = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...rD
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ww => {
          this.terrainHost = ww, this.onTerrainHost()
        }, this.mountWorld = ww => {
          var Pw;
          this.Tt = ww, this.written = {
            ...rD
          }, null === (Pw = this.worldResize) || void 0 === Pw || Pw.disconnect(), this.worldResize = null, ww && (this.worldResize = new ResizeObserver((ww => {
            let [Pw] = ww;
            this.worldPx = {
              width: Pw.contentRect.width,
              height: Pw.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ww))
        }, this.mountArrow = ww => {
          var Pw;
          this.arrowTrack = ww, this.arrow = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".GreenvilleNavArrow")) && void 0 !== Pw ? Pw : null, this.written = {
            ...rD
          }
        }, this.mountGoal = ww => {
          this.goalTrack = ww, ww && (ww.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ww) {
        this.goal = ww, this.goalTrack && (this.goalTrack.hidden = null === ww), this.written.left = NaN
      }
      write(ww, Pw, Uw, Fw, Dw, uw, jw) {
        const {
          Tt: pw,
          arrowTrack: ow,
          arrow: Lw,
          written: Kw
        } = this;
        if (!pw || !ow || !Lw) return;
        const tw = Math.abs(Math.atan2(Math.sin(Uw - Kw.heading), Math.cos(Uw - Kw.heading))),
          ew = uw !== Kw.scale,
          {
            width: Qw,
            height: hw
          } = this.worldPx,
          Ew = ew || !(Math.hypot((Fw - Kw.left) * Qw, (Dw - Kw.top) * hw) < 1),
          Zw = ew || !(Math.hypot(ww - Kw.u, Pw - Kw.v) * Math.min(Qw, hw) * uw < 1);
        Ew && (this.written.left = Fw, this.written.top = Dw, pw.style.transform = `translate(${100*Fw}%, ${100*Dw}%) scale(${uw})`, this.writeGoal(Fw, Dw, uw)), Zw && (this.written.u = ww, this.written.v = Pw, ow.style.transform = `translate(${100*ww}%, ${100*Pw}%)`), (ew || tw >= VD) && (Lw.style.transform = `translate(-50%, -50%) scale(${1/uw}) rotate(${180+180*Uw/Math.PI}deg)`, this.written.heading = Uw), ew && (pw.style.setProperty("--greenville-map-unzoom", String(1 / uw)), pw.style.setProperty("--greenville-map-fade", String(jw)), this.written.scale = uw)
      }
      writeGoal(ww, Pw, Uw) {
        const {
          goal: Fw,
          goalTrack: Dw
        } = this;
        if (!Fw || !Dw) return;
        const uw = ww + Fw[0] * Uw - .5,
          jw = Pw + Fw[1] * Uw - .5,
          pw = Math.min(1, .4 / Math.max(Math.abs(uw), Math.abs(jw)));
        Dw.style.transform = `translate(${100*(.5+uw*pw)}%, ${100*(.5+jw*pw)}%)`
      }
    }
    const XD = "greenvilleNavAddress",
      ND = "greenvilleNavPlots",
      bD = "greenvilleNavMarkers",
      wu = {
        kind: "outside"
      };
    class Pu {
      constructor(ww, Pw, Uw, Fw) {
        this.map = ww, this.publishAddress = Pw, this.publishPlots = Uw, this.publishMarkers = Fw, this.address = wu, this.addressKey = SD(wu), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = yD.i, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new ID(this.placeTerrain), this.fullMap = new ID(this.placeTerrain);
        const {
          origin: Dw,
          size: uw
        } = ww.area;
        this.logLocalScale = Math.log(uw / 80), this.plots = {
          plots: (ww.city ? BF() : []).map(((ww, Pw) => {
            let {
              chunk: Uw,
              facing: Fw
            } = ww;
            return {
              plotId: Pw + 1,
              chunkX: Uw[0] - Dw / nF.h.ft,
              chunkZ: Uw[2] - Dw / nF.h.ft,
              facing: Fw,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ww) {
        this.terrain = new JD(ww, this.map, this.plots.plots)
      }
      dispose() {
        this.terrain.dispose()
      }
      getAddress() {
        return this.address
      }
      isInSewers() {
        return this.inSewers
      }
      isMapShown() {
        return !this.map.city || "outside" !== this.address.kind
      }
      getPlots() {
        return this.plots
      }
      getMarkers() {
        return this.markers
      }
      getHomeGate() {
        return this.homeGate
      }
      setGoal(ww) {
        const {
          origin: Pw,
          size: Uw
        } = this.map.area;
        this.minimap.setGoal(ww && [(Pw + Uw - ww.x) / Uw, (ww.z - Pw) / Uw])
      }
      Gt(ww) {
        const Pw = [...this.plots.plots];
        for (const [uw, jw, pw] of "plotsAll" === ww[0] ? ww[1] : [ww[1]]) {
          const ww = Pw[uw - 1];
          var Uw;
          if (ww.state === jw && ww.mine === pw || (Pw[uw - 1] = {
              ...ww,
              state: jw,
              mine: pw
            }), ww.state !== jw) null === (Uw = this.terrain) || void 0 === Uw || Uw.forget(ww.chunkX, ww.chunkZ)
        }
        this.plots = {
          plots: Pw,
          animate: "plotsOne" === ww[0]
        };
        const Fw = Pw.find((ww => ww.mine)),
          Dw = this.map.area.origin / nF.h.ft;
        this.homeGate = Fw ? function(ww, Pw, Uw) {
          const Fw = ww[0] * aF,
            Dw = ww[2] * aF,
            uw = aF / 2 + .5;
          return "north" === Pw ? [Fw + uw, Dw - Uw] : [Fw + aF - uw, Dw + aF + Uw]
        }([Fw.chunkX + Dw, 0, Fw.chunkZ + Dw], Fw.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ww) {
        this.markers = ww.map((ww => {
          const [Pw, Uw] = [this.toMapUnits(ww[2]), this.toMapUnits(ww[3])];
          return "mapPlace" === ww[0] ? {
            kind: "place",
            place: ww[1],
            x: Pw,
            z: Uw
          } : {
            kind: "npc",
            face: null === ww[1] ? "npc" : `npc_${ww[1]}`,
            x: Pw,
            z: Uw
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ww) {
        ww !== this.fullMapOpen && (this.fullMapOpen = ww, this.fullMapZoom = yD.i, this.placeTerrain())
      }
      setFullMapZoom(ww) {
        this.fullMapZoom = ww
      }
      frame(ww, Pw, Uw) {
        if (!Pw) return;
        const Fw = Math.floor(Pw[0]),
          Dw = Math.floor(Pw[1]),
          uw = Math.floor(Pw[2]),
          {
            origin: jw,
            size: pw
          } = this.map.area;
        if (Fw !== this.block.x || Dw !== this.block.y || uw !== this.block.z) {
          Fw === this.block.x && uw === this.block.z || (this.terrain.focusOn(Fw, uw), this.address = YD(Fw, uw, ww.cameraHeading, this.address)), this.block = {
            x: Fw,
            y: Dw,
            z: uw
          };
          const Pw = this.map.city && (ow = this.address, Lw = Dw, Kw = this.inSewers, !(Lw >= (Kw ? -1 : -3)) && ("street" === ow.kind || "junction" === ow.kind || "tile" === ow.kind && !xD.has(ow.district))),
            Uw = SD(this.address);
          Uw === this.addressKey && Pw === this.inSewers || (this.addressKey = Uw, this.inSewers = Pw, this.publishAddress(this.address))
        }
        var ow, Lw, Kw;
        const tw = performance.now(),
          ew = function(ww, Pw, Uw, Fw) {
            return !ww || Fw || "tile" === Pw.kind && "quarry" === Pw.district ? 1 : Uw || "plot" !== Pw.kind && "tile" !== Pw.kind ? 0 : 1
          }(this.map.city, this.address, Uw, this.inSewers);
        if (this.zoom !== ew) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ww = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(tw - this.lastFrameMs) / 150);
          this.zoom += (ew - this.zoom) * (Number.isNaN(ww) ? 1 : ww), Math.abs(ew - this.zoom) < .002 && (this.zoom = ew)
        }
        this.lastFrameMs = tw;
        const Qw = (jw + pw - Pw[0]) / pw,
          hw = (Pw[2] - jw) / pw,
          Ew = ww.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ww,
            x: Pw,
            y: Uw
          } = this.fullMapZoom;
          this.fullMap.write(Qw, hw, Ew, Pw, Uw, ww, 0)
        } else if (this.isMapShown()) {
          const ww = Math.exp(this.zoom * this.logLocalScale),
            Pw = Qw + (.5 - Qw) * this.zoom - Qw * ww,
            Uw = hw + (.5 - hw) * this.zoom - hw * ww;
          this.minimap.write(Qw, hw, Ew, Pw, Uw, ww, this.zoom)
        }
      }
      toMapUnits(ww) {
        return (ww - this.map.area.origin) / nF.h.ft
      }
    }
    const Uu = HF / nF.h.ft,
      Fu = `matrix(-1 0 0 1 ${Uu} 0)`,
      Du = .08,
      uu = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      ju = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      pu = {
        quarry: zF.mining,
        industry: zF.demolition,
        market: zF.market,
        lumberMill: zF.woodcutting,
        farm: zF.farming,
        dealership: "Light Blue Car"
      },
      ou = {
        drillBay: zF.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: zF.demolition,
        farmField: zF.farming,
        woods: zF.woodcutting
      },
      Lu = MF.flatMap(((ww, Pw) => ww.map(((ww, Uw) => ({
        tile: ww,
        x: 1 + 3 * Uw,
        z: 1 + 3 * Pw
      }))))),
      Ku = Lu.flatMap((ww => {
        let {
          tile: Pw,
          x: Uw,
          z: Fw
        } = ww;
        return "residential" === Pw.kind ? [] : [{
          tile: Pw,
          x: Uw,
          z: Fw
        }]
      })),
      tu = Lu.flatMap((ww => {
        let {
          tile: Pw,
          x: Uw,
          z: Fw
        } = ww;
        return "residential" === Pw.kind ? [{
          name: Pw.name,
          x: Uw,
          z: Fw
        }] : []
      })),
      eu = [...MD.eastWest, ...MD.northSouth],
      Qu = {
        "--greenville-sewers-fog": 32 / (2 * HF) * 100 + "%"
      },
      hu = {
        "--greenville-map-tile": 2 / Uu * 100 + "cqw"
      };

    function Eu(ww, Pw) {
      return {
        left: (Uu - ww) / Uu * 100 + "%",
        top: Pw / Uu * 100 + "%"
      }
    }

    function Zu(ww) {
      let {
        axis: Pw,
        line: Uw
      } = ww;
      const Fw = .3,
        Dw = 3 * Uw + Fw,
        uw = Uu - .6;
      return "eastWest" === Pw ? {
        x: Fw,
        y: Dw,
        width: uw,
        height: .4
      } : {
        x: Dw,
        y: Fw,
        width: .4,
        height: uw
      }
    }

    function gu(ww) {
      let {
        controller: Pw,
        full: Uw = !1
      } = ww;
      const Fw = Uw ? Pw.fullMap : Pw.minimap;
      (0, Ww.m)(ND, null), (0, Ww.m)(XD, null);
      const Dw = Pw.isInSewers(),
        {
          plots: uw,
          animate: jw
        } = Pw.getPlots(),
        {
          city: pw
        } = Pw.map;
      return (0, aw.jsxs)("div", {
        className: hw()("GreenvilleNavMap", {
          Full: Uw,
          Sewers: Dw
        }),
        style: Uw ? hu : void 0,
        children: [(0, aw.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Fw.mountWorld,
          children: (0, aw.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [pw && (0, aw.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Uu} ${Uu}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, aw.jsxs)("g", {
                transform: Fu,
                children: [(0, aw.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Uu,
                  height: Uu
                }), eu.map((ww => (0, aw.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Zu(ww)
                }, ww.name))), Ku.map((ww => {
                  let {
                    tile: Pw,
                    x: Uw,
                    z: Fw
                  } = ww;
                  return (0, aw.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Pw.district,
                    x: Uw,
                    y: Fw,
                    width: 2,
                    height: 2
                  }, Pw.district)
                })), uw.map((ww => (0, aw.jsx)(su, {
                  plot: ww,
                  animate: jw
                }, ww.plotId)))]
              })
            }), (0, aw.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Fw.mountTerrain
            }), pw && (0, aw.jsxs)(aw.Fragment, {
              children: [(0, aw.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Uu} ${Uu}`,
                preserveAspectRatio: "none",
                children: (0, aw.jsx)("g", {
                  transform: Fu,
                  children: uw.map((ww => (0, aw.jsx)("rect", {
                    className: hw()("GreenvilleNavLot", {
                      Vacant: "vacant" === ww.state,
                      Loading: "loading" === ww.state,
                      Mine: ww.mine
                    }),
                    x: ww.chunkX + Du,
                    y: ww.chunkZ + Du,
                    width: .84,
                    height: .84
                  }, ww.plotId)))
                })
              }), Dw && (0, aw.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: vD,
                alt: "",
                draggable: !1
              }), Ku.map((ww => {
                let {
                  tile: Pw,
                  x: Uw,
                  z: Fw
                } = ww;
                const Dw = pu[Pw.district];
                return Dw && (0, aw.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Eu(Uw + 1, Fw + 1),
                  children: (0, aw.jsx)(Zw.e, {
                    itemName: Dw,
                    amount: 0
                  })
                }, Pw.district)
              })), Uw && (0, aw.jsx)(Wu, {}), (0, aw.jsx)(nu, {
                controller: Pw
              })]
            }), (0, aw.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Fw.mountArrow,
              children: [Dw && (0, aw.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Qu
              }), (0, aw.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, aw.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, aw.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), uw.map((ww => ww.mine && (0, aw.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Eu(ww.chunkX + .5, ww.chunkZ + ("north" === ww.facing ? 0 : 1)),
              children: (0, aw.jsx)(AP.b, {
                name: "house"
              })
            }, ww.plotId)))]
          })
        }), !Uw && (0, aw.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Pw.minimap.mountGoal,
          children: (0, aw.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, aw.jsx)(AP.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Wu() {
      return (0, aw.jsxs)(aw.Fragment, {
        children: [Ku.map((ww => {
          let {
            tile: Pw,
            x: Uw,
            z: Fw
          } = ww;
          return (0, aw.jsx)("span", {
            className: hw()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Pw.district in pu
            }),
            style: Eu(Uw + 1, Fw + 1),
            children: mF[Pw.district]
          }, Pw.district)
        })), tu.map((ww => {
          let {
            name: Pw,
            x: Uw,
            z: Fw
          } = ww;
          return (0, aw.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Eu(Uw + 1, Fw + 1),
            children: Pw
          }, Pw)
        }))]
      })
    }

    function nu(ww) {
      let {
        controller: Pw
      } = ww;
      return (0, Ww.m)(bD, null), (0, aw.jsx)(aw.Fragment, {
        children: Pw.getMarkers().map(((ww, Pw) => (0, aw.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Eu(ww.x, ww.z),
          children: ["npc" === ww.kind && (0, aw.jsx)(CD.b, {
            icon: ww.face
          }), "place" === ww.kind && (0, aw.jsx)(Zw.e, {
            itemName: ou[ww.place],
            amount: 0
          })]
        }, Pw)))
      })
    }
    const su = (0, Dw.memo)((function(ww) {
      let {
        plot: Pw,
        animate: Uw
      } = ww;
      const Fw = (0, Dw.useRef)(null),
        uw = (0, Dw.useRef)(Pw.state),
        jw = (0, Dw.useRef)(null);
      return (0, Dw.useLayoutEffect)((() => {
        var ww;
        const Dw = uw.current;
        uw.current = Pw.state, Dw !== Pw.state && (null === (ww = jw.current) || void 0 === ww || ww.cancel(), Uw && !(0, Kw.d)() && ("built" === Pw.state ? jw.current = Fw.current.animate(uu, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Pw.state && (jw.current = Fw.current.animate(ju, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Pw.state]), (0, Dw.useEffect)((() => () => {
        var ww;
        null === (ww = jw.current) || void 0 === ww || ww.cancel()
      }), []), (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Pw.chunkX + Du,
          y: Pw.chunkZ + Du,
          width: .84,
          height: .84
        }), (0, aw.jsx)("rect", {
          ref: Fw,
          className: hw()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Pw.state,
            Built: "built" === Pw.state,
            Mine: Pw.mine
          }),
          x: Pw.chunkX + Du,
          y: Pw.chunkZ + Du,
          width: .84,
          height: .84
        })]
      })
    }));

    function au(ww) {
      let {
        controller: Pw,
        nav: Uw
      } = ww;
      const Fw = (0, Ww.m)(sD, Pw.getView()),
        {
          t: uw
        } = (0, Yw.F)(),
        jw = (0, Dw.useRef)(null);
      return (0, aw.jsx)(BP, {
        open: Fw.open,
        onDismiss: Pw.dismiss,
        title: uw("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, aw.jsxs)("div", {
          ref: jw,
          className: "GreenvilleMapFrame",
          children: [(0, aw.jsx)(gu, {
            controller: Uw,
            full: !0
          }), (0, aw.jsx)(Au, {
            frame: jw,
            nav: Uw
          })]
        })
      })
    }

    function Au(ww) {
      let {
        frame: Pw,
        nav: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)(), uw = (0, dD.d)(Pw, !0, "", 1);
      return (0, Dw.useEffect)((() => {
        Uw.setFullMapZoom(uw.view)
      }), [Uw, uw.view]), (0, aw.jsx)(lD.c, {
        zoom: uw,
        zoomInLabel: Fw("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Fw("greenvilleGame:mapZoomOut")
      })
    }
    var lu = Uw(1966);

    function du(ww) {
      let {
        controller: Pw,
        onOpen: Uw
      } = ww;
      const [Fw, uw] = (0, Dw.useState)((() => Pw.isMapShown()));
      (0, Ww.i)(XD, (() => {
        uw(Pw.isMapShown())
      }));
      const jw = (0, gw.d)(),
        {
          isTouchScreen: pw
        } = (0, Bw.p)(["isTouchScreen"]),
        {
          t: ow
        } = (0, Yw.F)(),
        [Lw, Kw] = (0, Dw.useState)(null);
      return function(ww) {
        (0, Dw.useLayoutEffect)((() => {
          if (!ww) return;
          const Pw = ww.closest(".GreenvilleHudColumnStack"),
            Uw = new ResizeObserver((() => {
              ww.offsetWidth > 0 && Pw.style.setProperty("--greenville-map-width", `${ww.offsetWidth}px`)
            }));
          return Uw.observe(ww), () => {
            Uw.disconnect()
          }
        }), [ww])
      }(Lw), (0, aw.jsx)("div", {
        className: hw()("GreenvilleNavRoom", {
          Hidden: jw || !Fw
        }),
        children: (0, aw.jsxs)(FP.d, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: Kw,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": ow("greenvilleGame:map"),
          ...(0, lu.f)(Uw, "pointerup"),
          onMouseDown: ww => {
            ww.preventDefault()
          },
          children: [(0, aw.jsx)(gu, {
            controller: Pw
          }), (0, aw.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [pw && (0, aw.jsx)(AP.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !pw && (0, aw.jsx)(zw.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const Hu = Uw.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      qu = Uw.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Mu = {
        area: kD,
        imageUrl: Hu,
        city: !0
      },
      mu = {
        area: GD,
        imageUrl: qu,
        city: !1
      };

    function fu(ww) {
      return ww >= 75 ? "face-smile" : ww >= 50 ? "face-diagonal-mouth" : ww >= 25 ? "face-worried" : "face-dizzy"
    }

    function Bu(ww) {
      const Pw = Math.round(ww);
      return `${Pw>0?"+":""}${Pw}%`
    }

    function zu(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(tF, null);
      const Uw = Pw.getMood();
      return Uw ? (0, aw.jsx)(Ew.f, {
        placement: "statBars",
        children: (0, aw.jsx)(Yu, {
          mood: Uw
        })
      }) : null
    }

    function Yu(ww) {
      let {
        mood: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)(), Fw = function(ww) {
        const [, Pw] = (0, Dw.useState)(0);
        return (0, Dw.useEffect)((() => {
          const Uw = ww - performance.now();
          if (Uw <= 0) return;
          const Fw = window.setTimeout((() => {
            Pw((ww => ww + 1))
          }), Uw);
          return () => {
            window.clearTimeout(Fw)
          }
        }), [ww]), ww > performance.now()
      }(Pw.restedEndsAt), {
        energy: uw,
        breakEvenEnergy: jw,
        luckPercent: pw
      } = Pw, ow = null !== pw && void 0 !== pw ? pw : Pw.earningsPercent;
      return (0, aw.jsxs)("div", {
        className: hw()("GreenvilleMoodChip", {
          Exhausted: uw < 25,
          Rested: Fw,
          Tired: !Fw && uw < jw && uw >= 25,
          Drained: !Fw && uw < 25
        }),
        role: "img",
        "aria-label": Uw("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(uw)
        }),
        children: [(0, aw.jsx)(AP.b, {
          name: fu(uw),
          className: "GreenvilleMoodChipFace"
        }), Fw && (0, aw.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Uw("greenvilleGame:moodRestedGlyph")
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${jw}%`
          },
          children: [(0, aw.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, aw.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,uw))/100})`
              }
            })
          }), (0, aw.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === pw && (0, aw.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, aw.jsx)(Zw.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, aw.jsxs)("span", {
          className: hw()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(ow) > 0,
            Negative: Math.round(ow) < 0
          }),
          children: [null !== pw && (0, aw.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Uw("greenvilleGame:luck")
          }), Bu(ow)]
        }), Pw.adBoosted && (0, aw.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, aw.jsx)(AP.b, {
            name: "bolt"
          })
        })]
      })
    }

    function Su(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(KF, null);
      const Uw = Pw.getPlace();
      return "hudHome" !== (null === Uw || void 0 === Uw ? void 0 : Uw.kind) || null === Uw.runStartedAt ? null : (0, aw.jsx)(Ew.f, {
        placement: "topCentre",
        children: (0, aw.jsx)(iu, {
          startedAt: Uw.runStartedAt
        })
      })
    }

    function iu(ww) {
      let {
        startedAt: Pw
      } = ww;
      const Uw = Math.max(0, Math.floor(-(0, bF.e)(Pw)));
      return (0, aw.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, aw.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Uw / 60), ":", String(Uw % 60).padStart(2, "0")]
        })
      })
    }
    const ku = "greenvilleSmugglerView",
      xu = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Gu extends WP {
      constructor(ww, Pw, Uw, Fw) {
        super(xu, ww, Pw), this.onBought = Fw, this.purchases = void 0, this.day = 0, this.select = ww => {
          this.set({
            ...this.getView(),
            selected: ww
          })
        }, this.buy = ww => {
          const Pw = this.getView();
          Pw.open && this.purchases.isEmpty() && !Pw.soldOutSlots.includes(ww) && this.purchases.push([this.day, ww])
        }, this.purchases = new ZP(((ww, Pw) => {
          let [Fw, Dw] = ww;
          Uw(Fw, Dw, Pw)
        }), (() => {}))
      }
      Gt(ww) {
        if ("close" === ww[0]) return void this.close();
        const [Pw, Uw, Fw, Dw, uw, jw] = ww;
        null !== jw && this.purchases.takeAnswer(jw[0]);
        const pw = this.getView();
        if ("update" === Pw && !pw.open) return;
        this.day = Uw;
        const ow = Fw.findIndex(((ww, Pw) => !uw.includes(Pw)));
        let Lw = "update" === Pw ? pw : xu;
        if (null !== jw) {
          const [, ww, Pw] = jw;
          Lw = {
            statusKey: null === ww ? Pw : "greenvilleGame:smugglerBought",
            boughtSlot: ww
          }
        }
        const Kw = {
          open: !0,
          deals: Fw,
          soldOutSlots: uw,
          selected: pw.open ? pw.selected : Math.max(0, ow),
          rotatesAtMs: Date.now() + Dw,
          statusKey: Lw.statusKey,
          boughtSlot: Lw.boughtSlot
        };
        "open" === Pw ? this.show(Kw) : this.set(Kw), null !== jw && null !== jw[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var vu = Uw(66746);
    const Cu = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function yu(ww) {
      let {
        deal: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)(), [Fw, Dw] = Pw;
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(mP, {
          item: Fw
        }), Dw > 1 && ` ${Uw("greenvilleGame:smugglerAmount",{amount:Dw})}`]
      })
    }

    function Ru(ww, Pw) {
      return ww.boughtSlot === Pw ? "bought" : ww.soldOutSlots.includes(Pw) ? "soldOut" : "forSale"
    }

    function Ou(ww) {
      let [, , Pw, Uw] = ww;
      return Pw < Uw
    }

    function cu(ww) {
      let {
        state: Pw,
        deal: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)();
      return (0, aw.jsxs)(aw.Fragment, {
        children: ["bought" === Pw && (0, aw.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Fw("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Pw && (0, aw.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Fw("greenvilleGame:smugglerSoldOut")
        }), "forSale" === Pw && Ou(Uw) && (0, aw.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, aw.jsx)(AP.b, {
            name: "cloud-fog"
          }), Fw("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const Tu = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Ju(ww) {
      let {
        view: Pw,
        gold: Uw,
        controller: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Yw.F)(), uw = Pw.selected, jw = Pw.deals[uw], [pw, , ow, Lw] = jw, Kw = Ru(Pw, uw), tw = ow > Uw;
      return (0, aw.jsxs)(iP, {
        icon: (0, aw.jsx)(fP, {
          item: pw
        }),
        name: (0, aw.jsx)(yu, {
          deal: jw
        }),
        badges: (0, aw.jsx)(cu, {
          state: Kw,
          deal: jw
        }),
        children: [(0, aw.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, aw.jsxs)("div", {
            children: [(0, aw.jsx)("dt", {
              children: Dw("greenvilleGame:smugglerPrice")
            }), (0, aw.jsx)("dd", {
              children: (0, aw.jsx)(FU, {
                amount: ow,
                fullAmount: "forSale" === Kw ? Lw : ow,
                held: "forSale" === Kw ? Uw : void 0
              })
            })]
          })
        }), (0, aw.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Kw && tw && (0, aw.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Dw("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, aw.jsx)(lP.n, {
            disabled: "forSale" !== Kw || tw,
            onClick: () => {
              Fw.buy(uw)
            },
            children: Dw(Tu[Kw])
          })]
        })]
      })
    }

    function Vu(ww) {
      var Pw;
      let {
        controller: Uw
      } = ww;
      const Fw = (0, Ww.m)(ku, Uw.getView()),
        Dw = pP(),
        {
          t: uw
        } = (0, Yw.F)(),
        jw = (0, vu.e)(Cu, Fw.rotatesAtMs, Fw.open);
      return 0 === Fw.deals.length ? null : (0, aw.jsxs)(BP, {
        open: Fw.open,
        onDismiss: Uw.dismiss,
        title: uw("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, aw.jsx)(uU, {
          children: (0, aw.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: jw
          })
        }),
        status: {
          speaker: uw("greenvilleGame:smugglerName"),
          line: uw(null !== (Pw = Fw.statusKey) && void 0 !== Pw ? Pw : "greenvilleGame:smugglerIntro")
        },
        children: [(0, aw.jsx)(YP, {
          roomy: !0,
          children: Fw.deals.map(((ww, Pw) => {
            const [uw, , jw] = ww, pw = Ru(Fw, Pw);
            return (0, aw.jsxs)(SP, {
              icon: (0, aw.jsx)(fP, {
                item: uw
              }),
              name: (0, aw.jsx)(yu, {
                deal: ww
              }),
              selected: Pw === Fw.selected,
              locked: "soldOut" === pw,
              className: hw()("GreenvilleSmugglerPocket", {
                Bought: "bought" === pw
              }),
              onSelect: () => {
                Uw.select(Pw)
              },
              children: [(0, aw.jsx)(cu, {
                state: pw,
                deal: ww
              }), (0, aw.jsx)(FU, {
                amount: jw,
                held: "forSale" === pw ? Dw : void 0,
                inTile: !0
              })]
            }, Pw)
          }))
        }), (0, aw.jsx)(Ju, {
          view: Fw,
          gold: Dw,
          controller: Uw
        })]
      })
    }
    var ru = Uw(42038);
    const Iu = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Xu = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Nu(ww) {
      return ww ? `${ww.number}|${ww.street.name}` : ""
    }

    function bu(ww) {
      let {
        address: Pw,
        large: Uw,
        rootRef: Fw
      } = ww;
      const uw = function(ww) {
          switch (ww.kind) {
            case "junction":
              return [{
                street: ww.along,
                number: null
              }, {
                street: ww.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: ww.street,
                number: ww.number
              }, null];
            case "street":
              return [{
                street: ww.street,
                number: ww.block
              }, null]
          }
        }(Pw),
        jw = Uw && "plot" === Pw.kind ? Pw.neighbourhood : null,
        pw = (0, Dw.useRef)(null),
        ow = (0, Dw.useRef)(null),
        Lw = (0, Dw.useRef)(uw),
        tw = (0, Dw.useRef)({
          large: Uw,
          top: 0,
          height: 0
        }),
        ew = (0, Dw.useRef)([]),
        Qw = (0, Dw.useRef)(null);
      (0, Dw.useLayoutEffect)((() => {
        const ww = Lw.current;
        if (Lw.current = uw, (0, Kw.d)()) return;
        const Pw = [];
        if (Nu(ww[0]) !== Nu(uw[0]) && Pw.push(pw.current.animate(Iu, {
            duration: 180,
            easing: "ease-out"
          })), uw[1] && !ww[1] && Pw.push(ow.current.animate(Xu, {
            duration: 220,
            easing: "ease-out"
          })), Pw.length > 0) {
          for (const ww of ew.current) ww.cancel();
          ew.current = Pw
        }
      }), [Nu(uw[0]), Nu(uw[1])]), (0, Dw.useLayoutEffect)((() => {
        var ww;
        const Pw = Fw.current,
          Dw = tw.current;
        tw.current = {
          large: Uw,
          top: Pw.offsetTop,
          height: Pw.offsetHeight
        }, Dw.large === Uw || 0 === Dw.height || 0 === Pw.offsetHeight || (0, Kw.d)() || (null === (ww = Qw.current) || void 0 === ww || ww.cancel(), Qw.current = Pw.animate([{
          transform: `translateY(${Dw.top-Pw.offsetTop}px) scale(${Dw.height/Pw.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Uw, jw, Nu(uw[0]), Nu(uw[1])]), (0, Dw.useEffect)((() => {
        const ww = Fw.current,
          Pw = new ResizeObserver((() => {
            tw.current = {
              ...tw.current,
              top: ww.offsetTop,
              height: ww.offsetHeight
            }
          }));
        return Pw.observe(ww.parentElement), () => {
          var ww;
          Pw.disconnect();
          for (const Pw of ew.current) Pw.cancel();
          null === (ww = Qw.current) || void 0 === ww || ww.cancel()
        }
      }), [Fw]);
      const [Ew, Zw] = uw;
      return (0, aw.jsxs)("div", {
        ref: Fw,
        className: hw()("GreenvilleNavSign", {
          Large: Uw
        }),
        children: [(0, aw.jsxs)(FP.d, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== jw && (0, aw.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: jw
          }), (0, aw.jsx)(wj, {
            blade: Ew,
            textRef: pw
          })]
        }), Zw && (0, aw.jsx)(FP.d, {
          level: 3,
          ref: ow,
          className: "GreenvilleNavBlade",
          children: (0, aw.jsx)(wj, {
            blade: Zw
          })
        })]
      })
    }

    function wj(ww) {
      let {
        blade: Pw,
        textRef: Uw
      } = ww;
      return (0, aw.jsxs)("span", {
        ref: Uw,
        className: "GreenvilleNavBladeText",
        children: [null !== Pw.number && (0, aw.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Pw.number
        }), (0, aw.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Pw.street.shortName, " ", (0, aw.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Pw.street.suffix
          })]
        })]
      })
    }
    const Pj = "4rem",
      Uj = `translateY(${Pj}) scale(1.4)`,
      Fj = [{
        transform: Uj,
        opacity: 0
      }, {
        transform: Uj,
        opacity: 1,
        offset: .12
      }, {
        transform: Uj,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Dj = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function uj(ww) {
      var Pw;
      let {
        controller: Uw,
        nav: Fw
      } = ww;
      (0, Ww.m)(KF, null), (0, Ww.m)(XD, null);
      const {
        t: uw
      } = (0, Yw.F)(), jw = (0, gw.d)(), pw = (0, Dw.useRef)(null), ow = (0, Dw.useRef)(null), Lw = (0, Dw.useRef)(null), tw = (0, Dw.useRef)(null), ew = (0, Dw.useRef)(null), Qw = (0, Dw.useRef)(null), hw = (0, UU.i)("hiddenPlayerNames"), [Zw, nw] = (0, Dw.useState)(null), {
        top: sw,
        bottom: Aw,
        belowToasts: lw
      } = (0, ru.A)(Zw, Zw, !1, !0), dw = Uw.getPlace(), Hw = Fw.getAddress(), qw = Fw.isInSewers(), Mw = dw && function(ww, Pw, Uw, Fw, Dw) {
        if (Fw) return {
          key: "sewers",
          name: ww("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Pw.kind) {
          case "hudTown":
            return "city" !== Pw.place ? {
              key: Pw.place,
              name: ww(`greenvilleGame:${Pw.place}`),
              eyebrow: null
            } : "tile" === Uw.kind ? {
              key: `place|${mF[Uw.district]}`,
              name: mF[Uw.district],
              eyebrow: null
            } : "outside" === Uw.kind ? {
              key: "city|outside",
              name: ww("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Uw = SF(ww, Pw.place);
            return {
              key: `place|${Uw}`,
              name: Uw,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Uw = Pw.isOwner ? ww("greenvilleGame:placeYourHouse") : ww("greenvilleGame:homePlayersHouse", {
                player: (0, WF.g)(Pw.ownerName, Dw)
              }),
              Fw = `home|${Pw.ownerName}|${Pw.houseName}`;
            return null === Pw.houseName ? {
              key: Fw,
              name: Uw,
              eyebrow: null
            } : {
              key: Fw,
              name: Pw.houseName,
              eyebrow: Uw
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ww("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(uw, dw, Hw, qw, hw), mw = Mw ? Mw.key : null;
      (0, Dw.useLayoutEffect)((() => {
        var ww, Pw, Uw, Fw;
        if (null === mw) return null === (Uw = tw.current) || void 0 === Uw || Uw.cancel(), void(null === (Fw = ew.current) || void 0 === Fw || Fw.cancel());
        if (pw.current === mw) return;
        if (pw.current = mw, jw) return;
        const Dw = (0, Kw.d)();
        null === (ww = tw.current) || void 0 === ww || ww.cancel(), tw.current = ow.current.animate(Dw ? Dj : Fj, {
          duration: Dw ? 400 : 2200
        }), null === (Pw = ew.current) || void 0 === Pw || Pw.cancel(), !Dw && Lw.current && (ew.current = Lw.current.animate(function(ww) {
          const Pw = `0 calc(${Pj} + ${(1.4-1)*ww}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: Pw,
            offset: .12
          }, {
            translate: Pw,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(ow.current.offsetHeight), {
          duration: 2200
        }))
      }), [mw]), (0, Dw.useLayoutEffect)((() => () => {
        var ww, Pw;
        null === (ww = tw.current) || void 0 === ww || ww.cancel(), null === (Pw = ew.current) || void 0 === Pw || Pw.cancel(), Ew.q.set(null)
      }), []);
      const fw = Zw && Aw;
      if ((0, Dw.useLayoutEffect)((() => {
          Ew.q.set(fw)
        }), [fw]), !dw) return null;
      let Bw = "outside" === Hw.kind || qw ? null : Hw;
      return !Mw || "plot" !== Hw.kind && "tile" !== Hw.kind ? Mw && Bw && (null === (Pw = Qw.current) || void 0 === Pw ? void 0 : Pw.key) === Mw.key && (Bw = Qw.current.address) : Qw.current = {
        key: Mw.key,
        address: Hw
      }, (0, aw.jsxs)("div", {
        ref: nw,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === sw ? void 0 : `${sw}px`,
          "--greenville-toasts-clearance": null === lw ? void 0 : `${lw}px`
        },
        children: [Mw && (0, aw.jsx)(jj, {
          title: Mw,
          tagRef: ow,
          job: qw || "hudJob" !== dw.kind ? null : dw,
          home: qw || "hudHome" !== dw.kind ? null : dw,
          sewers: qw
        }), Bw && (0, aw.jsx)(bu, {
          address: Bw,
          large: !Mw,
          rootRef: Lw
        })]
      })
    }

    function jj(ww) {
      let {
        title: Pw,
        tagRef: Uw,
        job: Fw,
        home: Dw,
        sewers: uw
      } = ww;
      return (0, aw.jsxs)(FP.d, {
        level: 3,
        surface: "hud",
        ref: Uw,
        className: hw()("GreenvillePlaceTag", {
          Sewers: uw
        }),
        role: "status",
        children: [null !== Pw.eyebrow && (0, aw.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Pw.eyebrow
        }), (0, aw.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Pw.name
        }), Fw && (0, aw.jsx)(pj, {
          job: Fw
        }), Dw && (0, aw.jsx)(Lj, {
          home: Dw
        })]
      })
    }

    function pj(ww) {
      let {
        job: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)(), {
        level: Fw,
        expInto: Dw,
        expNeeded: uw
      } = Pw, jw = 0 === uw;
      return (0, aw.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, aw.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, aw.jsx)(Zw.e, {
            itemName: zF[Pw.job],
            amount: 0
          })
        }), (0, aw.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Uw("greenvilleGame:levelShort", {
            level: Fw
          })
        }), (0, aw.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": jw ? 100 : Math.round(Dw / uw * 100),
          children: (0, aw.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${jw?1:Math.min(1,Dw/uw)})`
            }
          })
        }), !jw && (0, aw.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, PP.h)(Dw), "/", (0, PP.h)(uw)]
        }), jw && (0, aw.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Uw("greenvilleGame:levelMax")
        }), null !== Pw.status && (0, aw.jsx)(oj, {
          status: Pw.status
        })]
      })
    }

    function oj(ww) {
      let {
        status: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)();
      switch (Pw.kind) {
        case "hudTier":
          return (0, aw.jsxs)("span", {
            className: hw()("GreenvillePlaceChip", {
              Locked: Pw.locked
            }),
            children: [Pw.locked && (0, aw.jsx)(AP.b, {
              name: "lock"
            }), Uw(`greenvilleGame:${Pw.tierKey}`)]
          });
        case "hudBay":
          return (0, aw.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Uw("greenvilleGame:demolitionBayObject", {
              material: Uw(`greenvilleGame:${Pw.materialKey}`),
              object: Uw(`greenvilleGame:${Pw.objectKey}`)
            }), (0, aw.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, aw.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Pw.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, aw.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Uw("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, aw.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Uw("greenvilleGame:farmGoldenChance", {
              percent: Pw.goldenPercent
            })
          })
      }
    }

    function Lj(ww) {
      let {
        home: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Yw.F)();
      return Pw.pvp || Pw.parkour || !Pw.visitorsAllowed ? (0, aw.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Pw.pvp && (0, aw.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Uw("greenvilleGame:houseChipPvp")
        }), Pw.parkour && (0, aw.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Uw("greenvilleGame:houseChipParkour")
        }), !Pw.visitorsAllowed && (0, aw.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, aw.jsx)(AP.b, {
            name: "lock"
          }), Uw("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Kj = "greenvilleTutorialView",
      tj = "target",
      ej = "home",
      Qj = hP.b + 1e4,
      hj = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Ej(ww) {
      return null === ww ? "" : "jobs" === ww.kind ? ww.kind : `${ww.owner}|${ww.lineKey}|${ww.action}`
    }
    class Zj {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.markers = ww, this.Kt = Pw, this.send = Uw, this.celebrate = Fw, this.nav = Dw, this.view = hj, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = ww => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: ww
          })
        }, this.skip = ww => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: ww
          })
        }, this.LQ = ww => {
          const Pw = this.view.picker;
          null === Pw || Pw.movingIn || ww === this.getLatestHouse() || (this.tries.push(ww), this.set({
            ...this.view,
            picker: {
              ...Pw,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ww = this.view.picker;
          null === ww || ww.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Qj), this.set({
            ...this.view,
            picker: {
              ...ww,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const ww = this.view.picker;
          null !== ww && this.set({
            ...this.view,
            picker: {
              ...ww,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ww = this.view.picker;
          null !== ww && void 0 !== ww && ww.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ww,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new ZP(((ww, Pw) => {
          Uw({
            tutorialAction: "try",
            tutorialHouse: ww,
            greenvilleHouseTryRequestId: Pw
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Gt(ww) {
        switch (ww[0]) {
          case "tutCard": {
            const [, Pw, Uw, Fw, Dw, uw, jw, pw, ow] = ww;
            this.setCard({
              kind: "step",
              owner: Pw,
              lineKey: Uw,
              byDevice: Fw,
              count: Dw,
              goal: uw,
              action: jw,
              target: pw && {
                x: pw[0],
                y: pw[1],
                z: pw[2],
                labelKey: pw[3]
              },
              skippable: ow
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: ww[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Pw;
            const [, Uw, Fw, Dw] = ww, uw = this.view.picker;
            null !== Dw && this.tries.takeAnswer(Dw), this.confirmedHouse = Fw, this.set({
              ...this.view,
              picker: {
                houses: Uw.map((ww => {
                  let [Pw, Uw, Fw] = ww;
                  return {
                    schemName: Pw,
                    icon: Uw,
                    titleKey: Fw
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (Pw = null === uw || void 0 === uw ? void 0 : uw.movingIn) && void 0 !== Pw && Pw
              }
            });
            break
          }
          case "tutPickerClosed":
            this.dropPickerPresses(), this.set({
              ...this.view,
              picker: null
            });
            break;
          case "tutCelebrate":
            this.celebrate(ww[1], ww[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: ww[1]
            })
        }
      }
      getTarget() {
        const ww = this.view.card;
        return "step" === (null === ww || void 0 === ww ? void 0 : ww.kind) ? ww.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const ww = this.nav.getHomeGate(),
          Pw = this.getTarget();
        return null === ww || Pw && Math.hypot(Pw.x - ww[0], Pw.z - ww[1]) < 12 ? null : ww
      }
      frame(ww, Pw) {
        if (this.markers.setRender(ww), !this.markers.hasMarkers()) return;
        const Uw = this.getTarget();
        Uw && this.markers.update(tj, Uw.x, Uw.y + 1, Uw.z, Pw);
        const Fw = Pw && this.getShownHome();
        Fw && this.markers.update(ej, Fw[0], 2, Fw[1], Pw)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ww) {
        Ej(ww) !== Ej(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ww
        });
        const Pw = this.getTarget();
        this.nav.setGoal(Pw && {
          x: Pw.x,
          z: Pw.z
        })
      }
      set(ww) {
        this.view = ww, this.Kt(ww)
      }
      press(ww) {
        const Pw = JSON.stringify(ww);
        this.pressed.has(Pw) || (this.pressed.set(Pw, setTimeout((() => {
          this.pressed.delete(Pw)
        }), 3e3)), this.send(ww))
      }
      forgetPresses() {
        for (const ww of this.pressed.values()) clearTimeout(ww);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var ww;
        return null !== (ww = this.tries.getPending().at(-1)) && void 0 !== ww ? ww : this.confirmedHouse
      }
    }
    const gj = "GreenvilleHousePickerTitle";

    function Wj() {}

    function nj(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(Kj, null);
      const Uw = Pw.getView().picker;
      return (0, aw.jsx)(MP.e, {
        show: null !== Uw,
        forcePointerUnlock: null !== Uw,
        close: Wj,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Uw && (0, aw.jsx)(sj, {
          picker: Uw,
          controller: Pw
        })
      })
    }

    function sj(ww) {
      let {
        picker: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Yw.F)();
      return (0, aw.jsxs)(FP.d, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": gj,
        children: [(0, aw.jsx)("h2", {
          id: gj,
          className: "GreenvilleHousePickerTitle",
          children: Fw("greenvilleGame:tutPickerTitle")
        }), (0, aw.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Pw.houses.map((ww => {
            let {
              schemName: Dw,
              icon: uw,
              titleKey: jw
            } = ww;
            const pw = Dw === Pw.selected;
            return (0, aw.jsxs)("button", {
              type: "button",
              className: hw()("GreenvilleHousePickerHouse", {
                Selected: pw
              }),
              "aria-pressed": pw,
              disabled: Pw.movingIn,
              "data-pad-default-focus": pw || void 0,
              onClick: () => {
                Uw.LQ(Dw)
              },
              children: [(0, aw.jsx)("img", {
                src: `/textures/games/greenville/${uw}`,
                alt: "",
                draggable: !1
              }), (0, aw.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Fw(`greenvilleGame:${jw}`)
              })]
            }, Dw)
          }))
        }), (0, aw.jsx)(lP.n, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Pw.movingIn,
          onClick: Uw.moveIn,
          children: Fw("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var aj = Uw(66403),
      Aj = Uw(2162),
      lj = Uw(3055),
      dj = Uw(6577);

    function Hj(ww, Pw, Uw, Fw, uw) {
      const jw = uw ? null : Fw,
        {
          isTouchScreen: pw
        } = (0, Bw.p)(["isTouchScreen"]),
        ow = (0, gw.d)(),
        Lw = (0, Dw.useRef)(1 / 0),
        Kw = Pw => () => performance.now() >= Lw.current && !(0, Aj.q)() && null === ww.getView().picker && (Pw(), !0),
        tw = !pw && !ow && (null !== Uw || null !== jw),
        ew = (0, dj.f)("hudCard", tw ? {
          yes: Uw && Kw(Uw),
          no: jw && Kw(jw)
        } : null);
      return (0, Dw.useLayoutEffect)((() => {
        Lw.current = ew ? performance.now() + lj.s : 1 / 0
      }), [ew, Pw]), ew
    }

    function qj(ww) {
      let {
        keyCode: Pw
      } = ww;
      return (0, aw.jsx)(zw.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: Pw,
        padHidesKey: !0
      })
    }
    const Mj = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      mj = new gF.c;

    function fj() {
      const [ww, Pw] = (0, Dw.useState)(null);
      return (0, Dw.useLayoutEffect)((() => ww ? mj.claim(ww) : void 0), [ww]), (0, aw.jsx)("div", {
        ref: Pw,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Bj(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(Kj, null);
      const Uw = (0, ZF.k)(EF.s),
        Fw = (0, Ew.u)("topCentre"),
        uw = (0, gF.e)(mj),
        jw = Uw ? uw : Fw,
        [pw] = (0, Dw.useState)((() => {
          const ww = document.createElement("div");
          return ww.style.display = "contents", ww
        }));
      (0, Dw.useLayoutEffect)((() => {
        if (jw) return jw.append(pw), () => {
          pw.remove()
        }
      }), [jw, pw]);
      const ow = Pw.getView().card;
      return jw && (0, fw.createPortal)((0, aw.jsxs)(aw.Fragment, {
        children: ["step" === (null === ow || void 0 === ow ? void 0 : ow.kind) && (0, aw.jsx)(zj, {
          card: ow,
          controller: Pw,
          wide: !Uw
        }), "jobs" === (null === ow || void 0 === ow ? void 0 : ow.kind) && (0, aw.jsx)(Yj, {
          card: ow,
          controller: Pw,
          wide: !Uw
        })]
      }), pw)
    }

    function zj(ww) {
      let {
        card: Pw,
        controller: Uw,
        wide: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Yw.F)(), {
        isTouchScreen: uw
      } = (0, Bw.p)(["isTouchScreen"]), jw = Dw(`greenvilleGame:${Pw.lineKey}${Pw.byDevice&&uw?"Touch":""}`, {
        count: (0, PP.h)(Pw.count),
        goal: (0, PP.h)(Pw.goal),
        target: Pw.target && Dw(Pw.target.labelKey)
      }), pw = Pw.goal > 0, ow = Pw.skippable ? () => {
        Uw.skip(Pw.owner)
      } : null, Lw = ij(), Kw = Hj(Uw, Ej(Pw), "go" === Pw.action ? Uw.go : null, ow, Lw.compact), tw = "go" === Pw.action && (0, aw.jsxs)(lP.n, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: Uw.go,
        children: [Dw("greenvilleGame:tutGo"), Kw && (0, aw.jsx)(qj, {
          keyCode: "KeyY"
        })]
      });
      return (0, aw.jsx)(kj, {
        wide: Fw,
        fold: Lw,
        heading: (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: jw
          }), pw && (0, aw.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, PP.h)(Math.min(Pw.count, Pw.goal)), "/", (0, PP.h)(Pw.goal)]
          })]
        }),
        compactAction: tw,
        body: pw && (0, aw.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, aw.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Pw.count/Pw.goal)}%`
            }
          })
        }),
        actions: (tw || ow) && (0, aw.jsxs)(aw.Fragment, {
          children: [tw, ow && (0, aw.jsx)(Sj, {
            owner: Pw.owner,
            skip: ow,
            showKey: Kw
          })]
        })
      })
    }

    function Yj(ww) {
      let {
        card: Pw,
        controller: Uw,
        wide: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Yw.F)(), uw = () => {
        Uw.skip("guide")
      }, jw = ij(), pw = Hj(Uw, Ej(Pw), null, uw, jw.compact);
      return (0, aw.jsx)(kj, {
        wide: Fw,
        fold: jw,
        jobs: !0,
        heading: (0, aw.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Dw("greenvilleGame:tutJobsTitle")
        }),
        body: (0, aw.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Pw.places.map((ww => (0, aw.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, aw.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, aw.jsx)(Zw.e, {
                itemName: zF[Mj[ww]],
                amount: 0
              })
            }), (0, aw.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: SF(Dw, ww)
            }), (0, aw.jsx)(lP.n, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Uw.goTo(ww)
              },
              children: Dw("greenvilleGame:tutGo")
            })]
          }, ww)))
        }),
        actions: (0, aw.jsx)(Sj, {
          owner: "guide",
          skip: uw,
          showKey: pw
        })
      })
    }

    function Sj(ww) {
      let {
        owner: Pw,
        skip: Uw,
        showKey: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Yw.F)();
      return (0, aw.jsxs)(lP.k, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: Uw,
        children: [Dw("guide" === Pw ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Fw && (0, aw.jsx)(qj, {
          keyCode: "KeyX"
        })]
      })
    }

    function ij() {
      const ww = (0, aj.f)(),
        [Pw, Uw] = (0, Dw.useState)(!1);
      return {
        phone: ww,
        expanded: Pw,
        setExpanded: Uw,
        compact: ww && !Pw
      }
    }

    function kj(ww) {
      let {
        wide: Pw,
        fold: {
          phone: Uw,
          expanded: Fw,
          setExpanded: Dw,
          compact: uw
        },
        jobs: jw = !1,
        heading: pw,
        compactAction: ow,
        body: Lw,
        actions: Kw
      } = ww;
      return (0, aw.jsxs)(FP.d, {
        level: 3,
        surface: "hud",
        className: hw()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: Pw,
          Jobs: jw,
          Compact: uw
        }),
        children: [(0, aw.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, aw.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [Uw && (0, aw.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": Fw,
              ...(0, lu.f)((() => {
                Dw(!Fw)
              }), "pointerup"),
              children: [pw, (0, aw.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: Fw ? "\u25b4" : "\u25be"
              })]
            }), !Uw && pw, uw && ow]
          }), !uw && Lw]
        }), !uw && Kw && (0, aw.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Kw
        })]
      })
    }

    function xj(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(Kj, null), (0, Ww.m)(ND, null);
      const {
        isTouchScreen: Uw
      } = (0, Bw.p)(["isTouchScreen"]), {
        t: Fw
      } = (0, Yw.F)(), Dw = Pw.getTarget(), uw = Pw.getShownHome();
      return null === Dw && null === uw ? null : (0, aw.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Dw && (0, aw.jsx)(ZD, {
          bind: Pw.markers.bindMarker(tj),
          look: "house",
          label: Fw(Dw.labelKey),
          extra: Uw && (0, aw.jsx)(AP.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, aw.jsx)(AP.b, {
            name: "flag"
          })
        }), null !== uw && (0, aw.jsx)(ZD, {
          bind: Pw.markers.bindMarker(ej),
          look: "house",
          label: Fw("greenvilleGame:tutMarkHome"),
          children: (0, aw.jsx)(AP.b, {
            name: "house"
          })
        })]
      })
    }
    var Gj = Uw(66751),
      vj = Uw(66754);
    class Cj {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.localPlayerId = Pw, this.muffle = Uw, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ww.preloadSounds(["thunderRain"])
      }
      strike(ww, Pw, Uw) {
        const Fw = this.api.getCameraPosition(),
          Dw = Math.hypot(Fw[0] - ww, Fw[2] - Pw);
        if (Dw > 160) return;
        if ("underground" !== this.muffle()) {
          var uw;
          const ww = .55 * (1 - .6 * Dw / 160) * (Uw ? .35 : 1);
          null === (uw = this.flashAnimation) || void 0 === uw || uw.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: ww,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const jw = setTimeout((() => {
          this.thunders.delete(jw), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Dw / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Dw / 60 * 1e3);
        this.thunders.add(jw)
      }
      dispose() {
        var ww;
        null === (ww = this.flashAnimation) || void 0 === ww || ww.cancel(), this.flash.remove();
        for (const Pw of this.thunders) clearTimeout(Pw);
        this.thunders.clear()
      }
    }
    const yj = {
        rain: {
          style: vj.b,
          rate: .6
        },
        storm: {
          style: vj.b,
          rate: 1
        },
        snow: {
          style: {
            ...vj.f,
            desktop: {
              capacity: 1200,
              perS: 110
            },
            prefill: !1,
            roofThickness: 1
          },
          rate: 1
        }
      },
      Rj = "greenvilleWeatherView";
    class Oj {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.localPlayerId = Pw, this.name = Uw, this.sound = null, ww.preloadSounds([Uw])
      }
      set(ww, Pw) {
        0 === ww ? this.stop() : this.sound ? this.sound.setRelativeVolume(ww).setMuffle(Pw) : this.sound = this.api.playSound(this.localPlayerId, this.name, ww, 1, void 0, !0).setMuffle(Pw)
      }
      stop() {
        var ww;
        null === (ww = this.sound) || void 0 === ww || ww.stop(), this.sound = null
      }
    }
    class cj {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.localPlayerId = Pw, this.publishWeather = Uw, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Cj(ww, Pw, (() => this.muffle())), this.rain = new Oj(ww, Pw, "rainLoop"), this.roofPatter = new Oj(ww, Pw, "rainOnRoofLoop"), ww.prepareSoundMuffle("underground")
      }
      Gt(ww) {
        if ("weather" === ww[0]) this.weather = ww[1], this.publishWeather(this.weather);
        else if ("lightning" === ww[0]) {
          var Pw, Uw;
          this.lightning.strike(ww[1], ww[2], null !== (Pw = null === (Uw = this.precipitation) || void 0 === Uw ? void 0 : Uw.isRoofed()) && void 0 !== Pw && Pw)
        } else this.inCabin = ww[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ww, Pw) {
        this.inSewers = Pw;
        const Uw = performance.now(),
          Fw = 0 === this.lastMs ? 0 : Math.min(Uw - this.lastMs, 250);
        if (this.lastMs = Uw, this.shown !== this.weather && 0 === this.strength) {
          var Dw, uw;
          this.shown = this.weather;
          const ww = null === (Dw = yj[this.shown]) || void 0 === Dw ? void 0 : Dw.style;
          var jw;
          if (ww && ww !== (null === (uw = this.precipitation) || void 0 === uw ? void 0 : uw.style)) null === (jw = this.precipitation) || void 0 === jw || jw.dispose(), this.precipitation = new Gj.d(this.api, ww)
        }
        const pw = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = pw > this.strength ? Math.min(pw, this.strength + Fw / 2e4) : Math.max(pw, this.strength - Fw / 2e4);
        const ow = yj[this.shown];
        ow && this.precipitation.onAfterRender(ww, this.strength * ow.rate);
        const Lw = (null === ow || void 0 === ow ? void 0 : ow.style) === vj.b ? this.strength * ow.rate : 0;
        this.rain.set(.35 * Lw, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * Lw : 0, null)
      }
      dispose() {
        var ww;
        null === (ww = this.precipitation) || void 0 === ww || ww.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Tj = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Jj = {
        clear: Tj,
        rain: {
          ...Tj,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Tj,
          deliveryGold: 1.5
        },
        snow: {
          ...Tj,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Tj,
          smugglerPrice: .75
        }
      },
      Vj = {
        rain: {
          modifier: "Rain",
          icon: "cloud-rain",
          nameKey: "greenvilleGame:weatherRain",
          perkKey: "greenvilleGame:weatherPerkRain",
          perk: "farmGold"
        },
        storm: {
          modifier: "Storm",
          icon: "cloud-bolt",
          nameKey: "greenvilleGame:weatherStorm",
          perkKey: "greenvilleGame:weatherPerkStorm",
          perk: "deliveryGold"
        },
        snow: {
          modifier: "Snow",
          icon: "cloud-snow",
          nameKey: "greenvilleGame:weatherSnow",
          perkKey: "greenvilleGame:weatherPerkSnow",
          perk: "oreGold"
        },
        fog: {
          modifier: "Fog",
          icon: "cloud-fog",
          nameKey: "greenvilleGame:weatherFog",
          perkKey: "greenvilleGame:weatherPerkFog",
          perk: "smugglerPrice"
        }
      };

    function rj(ww) {
      let {
        controller: Pw
      } = ww;
      (0, Ww.m)(Rj, null);
      const {
        t: Uw
      } = (0, Yw.F)(), Fw = Pw ? Pw.getWeather() : "clear";
      if ("clear" === Fw) return null;
      const {
        modifier: Dw,
        icon: uw,
        nameKey: jw,
        perkKey: pw,
        perk: ow
      } = Vj[Fw], Lw = Uw(pw, {
        percent: Math.round(100 * Math.abs(Jj[Fw][ow] - 1))
      });
      return (0, aw.jsx)(Ew.f, {
        placement: "statBars",
        children: (0, aw.jsxs)("div", {
          className: hw()("GreenvilleWeatherChip", Dw),
          role: "img",
          "aria-label": `${Uw(jw)}: ${Lw}`,
          children: [(0, aw.jsx)(AP.b, {
            name: uw,
            className: "GreenvilleWeatherChipIcon"
          }), (0, aw.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: Lw
          })]
        })
      })
    }
    const Ij = function(ww, Pw, Uw, Fw) {
      let Kw, {
        localPlayerId: Qw
      } = Fw;
      const hw = new yF((ww => {
          uw.l.Kt(CF, ww)
        })),
        Ew = new ew((ww => {
          uw.l.Kt(tw, ww)
        }), hw.holdFor),
        Zw = {
          onGain: () => {
            Kw.playSound(Qw, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ww, Pw) => {
            Kw.playSound(Qw, "pickUp", .3, 1 + .5 * ww / Math.max(1, Pw - 1))
          }
        },
        gw = [],
        Ww = {
          open: ww => {
            for (const Pw of gw) Pw !== ww && Pw.onMenuClosed();
            (0, ow.K)()
          },
          close: ow.o,
          dismiss: ow.s
        },
        nw = new AU((ww => {
          uw.l.Kt(sU, ww)
        }), Ww, ((ww, Pw) => {
          Kw.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ww,
            greenvilleOreSellRequestId: Pw
          })
        })),
        sw = new aP((ww => {
          uw.l.Kt(nP, ww)
        }), Ww, ((ww, Pw) => {
          Kw.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ww,
            greenvilleDemolitionPickRequestId: Pw
          })
        })),
        aw = new OP((ww => {
          uw.l.Kt(yP, ww)
        }), Ww, ((ww, Pw) => {
          Kw.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ww,
            greenvilleGaragePickRequestId: Pw
          })
        })),
        Aw = new NF((ww => {
          uw.l.Kt(rF, ww)
        })),
        lw = new eF((ww => {
          uw.l.Kt(KF, ww)
        }), (ww => {
          uw.l.Kt(tF, ww)
        })),
        dw = new Pu(function(ww) {
          return "profIsland" === ww ? mu : Mu
        }(Uw), (ww => {
          uw.l.Kt(XD, ww)
        }), (ww => {
          uw.l.Kt(ND, ww)
        }), (ww => {
          uw.l.Kt(bD, ww)
        })),
        Hw = new AD((ww => {
          uw.l.Kt(sD, ww)
        }), Ww, dw);
      let qw = null,
        Mw = null,
        mw = null,
        fw = null;
      const Bw = new wU((ww => {
          uw.l.Kt(NP, ww)
        }), (ww => {
          uw.l.Kt(bP, ww)
        }), Ww, (ww => {
          Kw.sendMessageToServer("greenvilleLumberAction", ww)
        })),
        zw = new RU((ww => {
          uw.l.Kt(vU, ww)
        }), (ww => {
          uw.l.Kt(CU, ww)
        }), Ww, (ww => {
          Kw.sendMessageToServer("greenvilleFarmAction", ww)
        })),
        Yw = new Gu((ww => {
          uw.l.Kt(ku, ww)
        }), Ww, ((ww, Pw, Uw) => {
          Kw.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ww,
            smugglerSlot: Pw,
            greenvilleSmuggleRequestId: Uw
          })
        }), (() => {
          (0, jw.c)(Kw, Qw)
        }));
      gw.push(nw, sw, aw, Bw, zw, Yw, Hw);
      let Sw = null,
        iw = null,
        kw = null;
      return {
        onCreate: ww => {
          Kw = ww, dw.start(ww), qw = new nD(Aw), Mw = new tD(ww, Aw), fw = Uw ? null : new cj(ww, Qw, (ww => {
            uw.l.Kt(Rj, ww)
          })), mw = new Zj(new Lw.d(WD, "greenvilleGame:marketDistance"), (ww => {
            uw.l.Kt(Kj, ww)
          }), (Pw => {
            ww.sendMessageToServer("greenvilleTutorialAction", Pw)
          }), hw.celebrate, dw), Sw = (0, ow.W)((0, Dw.createElement)(Dw.Fragment, null, (0, Dw.createElement)(uj, {
            controller: lw,
            nav: dw
          }), (0, Dw.createElement)(Xw, {
            controller: Ew
          }), (0, Dw.createElement)(TF, {
            controller: hw
          }), (0, Dw.createElement)(hD, {
            market: Aw,
            markers: qw
          }), (0, Dw.createElement)(xj, {
            controller: mw
          }), (0, Dw.createElement)(nj, {
            controller: mw
          }), (0, Dw.createElement)(PD, {
            controller: Aw
          }), (0, Dw.createElement)(Bj, {
            controller: mw
          }), (0, Dw.createElement)(zu, {
            controller: lw
          }), (0, Dw.createElement)(rj, {
            controller: fw
          }), (0, Dw.createElement)(iF, {
            controller: lw
          }, (0, Dw.createElement)(fj), (0, Dw.createElement)(du, {
            controller: dw,
            onOpen: Hw.open
          }), (0, Dw.createElement)(tP, {
            sounds: Zw
          }), (0, Dw.createElement)(LF, {
            controller: zw
          }), (0, Dw.createElement)(FD, {
            controller: Aw
          }), (0, Dw.createElement)(nU, {
            controller: Bw
          })), (0, Dw.createElement)(Su, {
            controller: lw
          })), {
            content: (0, Dw.createElement)(Dw.Fragment, null, (0, Dw.createElement)(qU, {
              controller: nw
            }), (0, Dw.createElement)(CP, {
              controller: sw
            }), (0, Dw.createElement)(JP, {
              controller: aw
            }), (0, Dw.createElement)(WU, {
              controller: Bw
            }), (0, Dw.createElement)(pF, {
              controller: zw
            }), (0, Dw.createElement)(Vu, {
              controller: Yw
            }), (0, Dw.createElement)(au, {
              controller: Hw,
              nav: dw
            })),
            onClose: () => {
              for (const ww of gw) ww.onMenuClosed()
            }
          }), iw = (0, ow.R)(Hw.open), kw = (0, pw.t)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Hw.open
          })
        },
        onClose: () => {
          var ww;
          Sw(), iw(), kw(), dw.dispose(), hw.dispose(), Ew.dispose(), nw.dropPresses(), sw.dropPresses(), aw.dropPresses(), qw.waypoints.dispose(), Mw.dispose(), Bw.dropPresses(), zw.dropPresses(), mw.dispose(), Yw.dropPresses(), null === (ww = fw) || void 0 === ww || ww.dispose()
        },
        onAfterRender: (ww, Pw) => {
          var Uw;
          const Fw = Kw.getPositionView(Qw);
          qw.frame(Pw, Fw), Mw.frame(), mw.frame(Pw, Fw), dw.frame(Pw, Fw, Kw.isLocalPlayerInVehicle()), null === (Uw = fw) || void 0 === Uw || Uw.frame(Pw.cameraPosition, dw.isInSewers())
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          "greenvilleBackpack" === ww ? Ew.Gt(Pw) : "greenvilleOreBuyer" === ww ? nw.Gt(Pw) : "greenvilleLumberMill" === ww ? Bw.Gt(Pw) : "greenvilleDemolition" === ww ? sw.Gt(Pw) : "greenvilleGarage" === ww ? aw.Gt(Pw) : "greenvilleFarmBoard" === ww ? zw.Gt(Pw) : "greenvilleSmuggler" === ww ? Yw.Gt(Pw) : "greenvilleMarket" === ww ? Aw.Gt(Pw) : "greenvilleHud" === ww ? lw.Gt(Pw) : "greenvilleLevelUp" === ww ? hw.Gt(Pw) : "greenvillePlots" === ww ? dw.Gt(Pw) : "greenvilleMapMarkers" === ww ? dw.receiveMarkers(Pw) : "greenvilleTutorial" === ww ? mw.Gt(Pw) : "greenvilleWeather" === ww && fw.Gt(Pw)
        }
      }
    }
  },
  66214: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      c: () => uw
    });
    const Fw = 1 / .6,
      Dw = {
        kind: "smokePuff"
      };
    class uw {
      constructor(ww, Pw, Uw) {
        this.style = ww, this.capacity = Pw, this.half = Uw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ww, Pw, Uw) {
        var Fw;
        let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Uw === this.lastFrame) return !1;
        if (this.lastFrame = Uw, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const uw = null !== (Fw = this.particles) && void 0 !== Fw ? Fw : this.make(ww, Pw, Uw);
        return uw && (uw.moveTo(Pw, this.half), uw.emit(Dw)), !0
      }
      make(ww, Pw, Uw) {
        if (Uw - this.failedFrame < this.retryFrames && Uw >= this.failedFrame) return null;
        const uw = ww.createParticles(function(ww, Pw) {
          var Uw;
          const [
            [uw, jw, pw],
            [ow, Lw, Kw]
          ] = ww.colours, [tw, ew] = "number" === typeof ww.alpha ? [ww.alpha, ww.alpha] : ww.alpha, Qw = {
            minColor: [uw, jw, pw, tw],
            maxColor: [ow, Lw, Kw, ew]
          }, hw = [{
            timeFraction: 0,
            ...Qw
          }];
          return ww.hold && hw.push({
            timeFraction: ww.hold,
            ...Qw
          }), hw.push({
            timeFraction: 1,
            minColor: [uw, jw, pw, 0],
            maxColor: [ow, Lw, Kw, 0]
          }), {
            texture: null !== (Uw = ww.texture) && void 0 !== Uw ? Uw : ww.soft ? Dw : "square_particle",
            capacity: Pw,
            minLifeTime: ww.life[0] / Fw,
            maxLifeTime: ww.life[1] / Fw,
            minEmitPower: ww.power[0] * Fw,
            maxEmitPower: ww.power[1] * Fw,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            emitRate: 0,
            gravity: [0, ww.lift * Fw * Fw, 0],
            dir1: [-ww.spread, 1, -ww.spread],
            dir2: [ww.spread, 1, ww.spread],
            colorGradients: hw,
            blendMode: ww.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pw,
          half: this.half
        });
        return uw.isLive() ? (this.retryFrames = 0, this.particles = uw, uw) : (uw.dispose(), this.failedFrame = Uw, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66751: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(127);
    class Dw {
      constructor(ww, Pw) {
        this.api = ww, this.style = Pw, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Fw.isMobile)() ? Pw.touch : Pw.desktop;
        const {
          half: Uw,
          low: Dw,
          high: uw
        } = Pw.box;
        this.boxHalfExtents = [Uw, (uw - Dw) / 2, Uw]
      }
      onAfterRender(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Uw = performance.now(),
          Fw = 0 === this.lastMs ? 0 : Math.min(Uw - this.lastMs, 250) / 1e3;
        this.lastMs = Uw;
        const {
          half: Dw,
          low: uw,
          high: jw
        } = this.style.box, pw = Math.hypot(ww[0] - this.last[0], ww[1] - this.last[1], ww[2] - this.last[2]) > Dw;
        if (this.last[0] = ww[0], this.last[1] = ww[1], this.last[2] = ww[2], pw && this.dispose(), (pw || Uw >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Uw + 250, this.roofed = this.hasRoof(ww)), !this.api.particlesEnabled()) return void this.dispose();
        const ow = this.tier.perS * Pw;
        if (this.roofed || ow <= 0) return void(this.budget = 0);
        const Lw = this.at;
        let Kw;
        Lw[0] = ww[0], Lw[1] = ww[1] + (uw + jw) / 2, Lw[2] = ww[2], this.system ? (this.budget = Math.min(this.budget + ow * Fw, ow / 4), Kw = Math.floor(this.budget), this.budget -= Kw) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Lw,
          half: this.boxHalfExtents
        }), Kw = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Kw > 0 && (this.system.moveTo(Lw, this.boxHalfExtents), this.system.emit(Kw))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ww;
        null === (ww = this.system) || void 0 === ww || ww.dispose(), this.system = null
      }
      hasRoof(ww) {
        let [Pw, Uw, Fw] = ww;
        const Dw = Math.floor(Pw),
          uw = Math.floor(Fw);
        let jw = 0;
        for (let pw = Math.floor(Uw) + 1; pw <= Math.floor(Uw) + this.style.box.high; pw++)
          if (jw = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Dw, pw, uw)) ? jw + 1 : 0, jw >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66668: (ww, Pw, Uw) => {
    function Fw(ww) {
      return document.querySelector(`.HotBar [data-inven-idx="${ww}"]`)
    }
    Uw.d(Pw, {
      c: () => Fw
    })
  },
  66754: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => tw,
      f: () => ow
    });
    var Fw = Uw(4014),
      Dw = Uw(66214);

    function uw(ww, Pw, Uw, Fw) {
      let [Dw, uw, jw] = ww;
      return [{
        timeFraction: 0,
        minColor: [Dw, uw, jw, 0]
      }, {
        timeFraction: Uw,
        minColor: [Dw, uw, jw, Pw]
      }, {
        timeFraction: Fw,
        minColor: [Dw, uw, jw, Pw]
      }, {
        timeFraction: 1,
        minColor: [Dw, uw, jw, 0]
      }]
    }
    const jw = [8, 12],
      pw = .3,
      ow = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: jw[0] / Dw.b,
          maxLifeTime: jw[1] / Dw.b,
          minEmitPower: 1.1 * Dw.b * .8,
          maxEmitPower: 1.1 * Dw.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [pw, -1, pw],
          colorGradients: uw([245, 250, 255], .9, .12, .85),
          blendMode: Fw.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Lw = [.9, 1.2],
      Kw = [.04, .1],
      tw = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: Lw[0] / Dw.b,
          maxLifeTime: Lw[1] / Dw.b,
          minEmitPower: 14 * Dw.b * .9,
          maxEmitPower: 14 * Dw.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Kw[0], -1, Kw[0]],
          dir2: [Kw[1], -1, Kw[1]],
          colorGradients: uw([190, 210, 235], .6, .08, .9),
          blendMode: Fw.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66403: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      f: () => pw,
      i: () => jw
    });
    var Fw = Uw(1185);
    const Dw = "(max-height: 420px), (max-width: 650px)";

    function uw() {
      return (0, Fw.d)(Dw)
    }

    function jw(ww) {
      return (0, Fw.j)(Dw, ww)
    }

    function pw() {
      return (0, Fw.h)(Dw)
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
  42890: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      d: () => jw
    });
    var Fw = Uw(12813);
    const Dw = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      uw = [150, 150, 150],
      jw = -2147483648;
    class pw {
      constructor(ww) {
        this.averages = ww, this.byId = new Map
      }
      get(ww) {
        var Pw, Uw, jw, pw, ow;
        const Lw = this.byId.get(ww);
        if (void 0 !== Lw) return Lw;
        const Kw = null !== (Pw = null === (Uw = Fw.h[ww]) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : "",
          tw = Kw.split("|")[0],
          ew = null !== (jw = this.averages[Kw]) && void 0 !== jw ? jw : this.averages[tw],
          Qw = null !== (pw = null !== (ow = null === ew || void 0 === ew ? void 0 : ew[0]) && void 0 !== ow ? ow : Dw[tw]) && void 0 !== pw ? pw : 0 === (null === ew || void 0 === ew ? void 0 : ew.length) ? null : uw;
        return this.byId.set(ww, Qw), Qw
      }
      getDrawnIds() {
        const ww = new Uint8Array(65536);
        for (let Pw = 1; Pw < 65536; Pw++) void 0 !== Fw.h[Pw] && null !== this.get(Pw) && (ww[Pw] = 1);
        return ww
      }
      drawPixel(ww, Pw, Uw, Fw, Dw, uw) {
        const pw = function(ww, Pw, Uw) {
            const Fw = ww - Pw + (ww - Uw);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Fw))
          }(Fw, Dw === jw ? Fw : Dw, uw === jw ? Fw : uw),
          ow = this.get(Uw);
        ww[Pw] = ow[0] * pw, ww[Pw + 1] = ow[1] * pw, ww[Pw + 2] = ow[2] * pw, ww[Pw + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);