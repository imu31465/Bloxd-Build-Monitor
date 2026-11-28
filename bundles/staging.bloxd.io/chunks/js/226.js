export const id = 226;
export const ids = [226];
export const modules = {
  35476: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      g: () => Wt,
      k: () => Kt
    });
    var dt = bt(44);
    const qt = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(tt) {
        var jt;
        return null !== (jt = this.inFlight.get(tt)) && void 0 !== jt ? jt : 0
      }
      setInFlight(tt, jt) {
        this.getInFlight(tt) !== jt && (this.inFlight.set(tt, jt), this.notify())
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      getLanding(tt) {
        var jt, bt;
        return null !== (jt = null === (bt = this.landings.get(tt)) || void 0 === bt ? void 0 : bt.at(-1)) && void 0 !== jt ? jt : null
      }
      hasLanding(tt, jt) {
        var bt, dt;
        return null !== (bt = null === (dt = this.landings.get(tt)) || void 0 === dt ? void 0 : dt.includes(jt)) && void 0 !== bt && bt
      }
      addLanding(tt, jt) {
        var bt;
        const dt = null !== (bt = this.landings.get(tt)) && void 0 !== bt ? bt : [];
        return this.landings.set(tt, [...dt, jt]), this.notify(), () => {
          this.landings.set(tt, this.landings.get(tt).filter((tt => tt !== jt))), this.notify()
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    };

    function Kt(tt, jt) {
      const [bt, Kt] = (0, dt.useState)((() => qt.getInFlight(tt)));
      return (0, dt.useLayoutEffect)((() => {
        const jt = () => {
          Kt(qt.getInFlight(tt))
        };
        return jt(), qt.subscribe(jt)
      }), [tt]), Math.max(0, jt - bt)
    }

    function Wt(tt, jt) {
      let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, dt.useLayoutEffect)((() => {
        if (bt) return qt.addLanding(tt, jt.current)
      }), [tt, jt, bt])
    }
  },
  40989: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt
    });
    var dt = bt(40997);
    async function qt() {
      const {
        averageColors: tt
      } = await bt.e(235).then((() => bt(35575)));
      return new dt.d(tt)
    }
  },
  40967: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt
    });
    var dt = bt(38180),
      qt = bt(1204),
      Kt = bt(1274),
      Wt = bt(39960),
      Dt = bt(40011);
    class Qt {
      constructor(tt, jt) {
        var bt;
        this.classes = tt, this.distanceKey = jt, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.iI = !1, this.jB = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.jB), null === (bt = window.visualViewport) || void 0 === bt || bt.addEventListener("resize", this.jB)
      }
      bindMarker(tt) {
        const jt = this.refs.get(tt);
        if (jt) return jt;
        const bt = jt => {
          var dt;
          null === (dt = this.markers.get(tt)) || void 0 === dt || dt.stopObserving(), this.markers.delete(tt), jt && !this.iI ? (this.markers.set(tt, this.mount(jt)), this.refs.set(tt, bt)) : this.refs.delete(tt)
        };
        return this.refs.set(tt, bt), bt
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(tt) {
        this.render = tt
      }
      update(tt, jt, bt, dt, qt) {
        const Kt = this.markers.get(tt);
        Kt && (Kt.target ??= [0, 0, 0], Kt.target[0] = jt, Kt.target[1] = bt, Kt.target[2] = dt, this.place(Kt), this.Aj(Kt, qt && Math.hypot(jt - qt[0], bt - qt[1], dt - qt[2])))
      }
      dispose() {
        var tt;
        this.iI = !0, window.removeEventListener("resize", this.jB), null === (tt = window.visualViewport) || void 0 === tt || tt.removeEventListener("resize", this.jB);
        for (const jt of this.markers.values()) jt.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(tt) {
        const {
          render: jt,
          viewport: bt
        } = this;
        if (!jt || !tt.target) return;
        const dt = (50 - jt.screenBandPct.y) / 100 * bt.height,
          qt = {
            x: tt.halfSize.width + 8,
            top: tt.halfSize.height + 8,
            bottom: tt.halfSize.height + tt.labelsBelow + dt
          },
          Kt = jt.projectWorldPosToViewport(tt.target),
          Qt = null !== Kt && void 0 !== Kt ? Kt : jt.projectWorldPosToScreenPos(tt.target),
          Ct = (0, Dt.d)({
            x: Qt.x,
            y: Qt.y,
            text: Kt
          }, qt, bt);
        (0, Wt.d)(tt.root, Math.round(100 * Ct.x) / 100, Math.round(100 * Ct.y) / 100)
      }
      Aj(tt, jt) {
        if (null === jt) return void(null !== tt.metres && (tt.metres = null, tt.distance.textContent = ""));
        const bt = Date.now();
        (null === tt.metres || (0, dt.e)(jt, tt.metres, tt.metresShownAt)) && (tt.metres = Math.round(jt), tt.metresShownAt = bt, tt.distance.textContent = (0, qt.D)(Kt.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(tt.metres)
        }))
      }
      mount(tt) {
        const jt = {
            root: tt,
            distance: tt.querySelector(`.${this.classes.distance}`),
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
          bt = tt.querySelector(`.${this.classes.labels}`),
          dt = new ResizeObserver((() => {
            jt.halfSize = {
              width: Math.max(tt.offsetWidth, bt.offsetWidth) / 2,
              height: tt.offsetHeight / 2
            }, jt.labelsBelow = bt.offsetTop + bt.offsetHeight - tt.offsetHeight, this.place(jt)
          }));
        return dt.observe(tt, {
          box: "border-box"
        }), dt.observe(bt, {
          box: "border-box"
        }), jt.stopObserving = () => {
          dt.disconnect()
        }, jt
      }
    }
  },
  40975: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => AK
    });
    const dt = "ore sell",
      qt = "lumber ",
      Kt = "farm ",
      Wt = ["market", "demolition", "mining", "woodcutting", "farming"],
      Dt = "tutorial ";
    var Qt = bt(44),
      Ct = bt(19),
      Jt = bt(40043),
      Vt = bt(40162),
      pt = bt(3406),
      It = bt(3398),
      Tt = bt(40967);
    const nt = "greenvilleBackpackView";
    class ot {
      constructor(tt) {
        this.kC = tt, this.view = null, this.arrivalToken = 0, this.showToken = 0
      }
      getView() {
        return this.view
      }
      RJ(tt) {
        if ("hide" === tt[0]) this.view = null;
        else if ("show" === tt[0]) {
          const jt = tt[3];
          this.view = {
            EJ: tt[1],
            shardsPerItem: tt[2],
            total: jt.reduce(((tt, jt) => {
              let [, bt] = jt;
              return tt + bt
            }), 0),
            contents: jt,
            arrival: null,
            showToken: ++this.showToken
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${tt[0]} with no backpack shown`);
          {
            var jt, bt;
            const dt = tt[1],
              qt = this.view.contents.find((tt => {
                let [jt] = tt;
                return jt === dt
              })),
              Kt = this.view.contents.filter((tt => {
                let [jt] = tt;
                return jt !== dt
              })),
              Wt = null !== (jt = null === qt || void 0 === qt ? void 0 : qt[1]) && void 0 !== jt ? jt : 0,
              Dt = null !== (bt = null === qt || void 0 === qt ? void 0 : qt[2]) && void 0 !== bt ? bt : 0;
            "shard" === tt[0] ? this.view = {
              ...this.view,
              contents: [...Kt, [dt, Wt, Dt + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Kt, [dt, Wt + 1, 0]],
              arrival: {
                item: dt,
                token: ++this.arrivalToken,
                fromShards: Dt > 0
              }
            }
          }
        }
        this.kC(this.view)
      }
    }
    var rt = bt(1116),
      it = bt.n(rt),
      Rt = bt(16),
      zt = bt(38134),
      lt = bt(2051),
      Bt = bt(1539),
      Yt = bt(2116),
      Nt = bt(1204);
    const vt = "data:image/png;base64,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";
    var Ot = bt(1317);
    const St = (0, Qt.forwardRef)((function(tt, jt) {
      let {
        contents: bt,
        EJ: dt,
        full: qt,
        children: Kt
      } = tt;
      const Wt = [...bt].sort(((tt, jt) => {
        let [bt] = tt, [dt] = jt;
        return bt.localeCompare(dt)
      }));
      let Dt = 0;
      return (0, Ot.jsxs)("div", {
        ref: jt,
        className: "GreenvilleBackpackBag",
        children: [Kt, (0, Ot.jsx)("img", {
          className: it()("GreenvilleBackpackArt", {
            Full: qt
          }),
          src: vt,
          alt: "",
          draggable: !1
        }), (0, Ot.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: Wt.map((tt => {
            let [jt, bt] = tt;
            const qt = Math.min(1 - Dt, bt / dt),
              Kt = (0, Ot.jsx)(Ht, {
                item: jt,
                below: Dt,
                share: qt
              }, jt);
            return Dt += qt, Kt
          }))
        })]
      })
    }));

    function Mt() {
      const tt = new Image;
      tt.src = vt, tt.decode().catch((tt => {
        console.error("[greenville] backpack art failed to load", tt)
      }))
    }
    const Ht = (0, Qt.memo)((function(tt) {
        let {
          item: jt,
          below: bt,
          share: dt
        } = tt;
        return (0, Ot.jsx)("div", {
          className: "GreenvilleBackpackOre",
          style: {
            bottom: `calc(var(--rise) * ${bt})`,
            height: `calc(var(--rise) * ${dt} + var(--slant))`
          },
          children: Array.from({
            length: 18
          }, ((tt, bt) => (0, Ot.jsx)("div", {
            className: "GreenvilleBackpackOreTile",
            children: (0, Ot.jsx)(lt.d, {
              itemName: jt,
              amount: 0
            })
          }, bt)))
        })
      })),
      ct = [{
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
      st = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let mt = 1;

    function et(tt) {
      let {
        controller: jt
      } = tt;
      (0, Bt.j)(nt, null), (0, Qt.useEffect)(Mt, []);
      const bt = jt.getView();
      return null === bt ? null : (0, Ot.jsx)(zt.f, {
        placement: "bottomLeft",
        children: (0, Ot.jsx)(Ut, {
          view: bt
        })
      })
    }

    function Ut(tt) {
      let {
        view: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)(), {
        isTouchScreen: dt
      } = (0, Rt.m)(["isTouchScreen"]), [qt, Kt] = (0, Qt.useState)([]), Wt = (0, Qt.useRef)(null), Dt = (0, Qt.useRef)(null), Ct = (0, Qt.useRef)([]), Jt = (0, Qt.useRef)({
        arrival: jt.arrival,
        showToken: jt.showToken
      }), {
        arrival: Vt,
        showToken: pt
      } = jt;
      (0, Qt.useLayoutEffect)((() => {
        var tt;
        if (pt !== Jt.current.showToken) Kt([]);
        else if (null !== Vt && Vt.token !== (null === (tt = Jt.current.arrival) || void 0 === tt ? void 0 : tt.token) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const tt = {
            id: mt++,
            item: Vt.item,
            fromShards: Vt.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Kt((jt => jt.length < 6 ? [...jt, tt] : jt))
        }
        Jt.current = {
          arrival: Vt,
          showToken: pt
        }
      }), [Vt, pt]), (0, Qt.useEffect)((() => () => {
        for (const tt of Ct.current) tt.cancel()
      }), []);
      const It = (0, Qt.useCallback)((() => {
          for (const tt of Ct.current) tt.cancel();
          Ct.current = [Wt.current.animate(ct, {
            duration: 300,
            easing: "ease-out"
          }), Dt.current.animate(st, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Tt = (0, Qt.useCallback)((tt => {
          Kt((jt => jt.filter((jt => jt.id !== tt)))), It()
        }), [It]),
        nt = jt.total - qt.length,
        ot = nt >= jt.EJ,
        rt = jt.contents.map((tt => {
          let [bt, dt, Kt] = tt;
          const Wt = qt.filter((tt => tt.item === bt)),
            Dt = Wt.some((tt => tt.fromShards));
          return [bt, dt - Wt.length, Dt ? jt.shardsPerItem : Kt]
        })),
        zt = rt.filter((tt => {
          let [, jt, bt] = tt;
          return jt > 0 || bt > 0
        })).reverse().slice(0, 4),
        Bt = (0, Yt.t)("SpecialAction2");
      return (0, Ot.jsxs)("div", {
        className: "GreenvilleBackpack",
        children: [(0, Ot.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Ot.jsx)("span", {
            ref: Dt,
            className: it()("GreenvilleBackpackTotal", {
              Full: ot
            }),
            children: nt
          }), (0, Ot.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", jt.EJ]
          })]
        }), (0, Ot.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Ot.jsx)(St, {
            ref: Wt,
            contents: rt,
            EJ: jt.EJ,
            full: ot,
            children: qt.map((tt => (0, Ot.jsx)(xt, {
              drop: tt,
              onLanded: Tt
            }, tt.id)))
          }), (0, Ot.jsxs)("div", {
            className: "GreenvilleBackpackInfo",
            children: [zt.length > 0 && (0, Ot.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: zt.map((tt => {
                let [bt, dt, qt] = tt;
                return (0, Ot.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Ot.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Ot.jsx)(lt.d, {
                      itemName: bt,
                      amount: 0
                    })
                  }), dt > 0 && (0, Ot.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", dt]
                  }), qt > 0 && (0, Ot.jsx)(Gt, {
                    shards: qt,
                    shardsPerItem: jt.shardsPerItem
                  })]
                }, bt)
              }))
            }), ot && (0, Ot.jsxs)("div", {
              className: "GreenvilleBackpackFullLine",
              role: "status",
              children: [(0, Ot.jsx)("span", {
                className: "GreenvilleBackpackFullTitle SmallTextBold",
                children: bt("greenvilleGame:backpackFull")
              }), dt && (0, Ot.jsx)("span", {
                className: "SmallTextLight",
                children: bt("greenvilleGame:backpackReturnTouch")
              }), !dt && null !== Bt && (0, Ot.jsx)("span", {
                className: "SmallTextLight",
                children: bt("greenvilleGame:backpackReturnDesktop", {
                  key: (0, Yt.p)(Bt)
                })
              })]
            })]
          })]
        })]
      })
    }

    function Gt(tt) {
      let {
        shards: jt,
        shardsPerItem: bt
      } = tt;
      return (0, Ot.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: bt
        }, ((tt, bt) => (0, Ot.jsx)("span", {
          className: it()("GreenvilleBackpackShard", {
            Filled: bt < jt
          })
        }, bt)))
      })
    }

    function xt(tt) {
      let {
        drop: jt,
        onLanded: bt
      } = tt;
      const dt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        const {
          driftEm: tt,
          spinDeg: qt
        } = jt, Kt = dt.current.animate([{
          transform: `translate(${tt}em, -3.2em) rotate(${qt}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*tt}em, -2.4em) rotate(${.7*qt}deg) scale(1.1)`,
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
        return Kt.onfinish = () => {
          bt(jt.id)
        }, () => {
          Kt.onfinish = null, Kt.cancel()
        }
      }), [jt, bt]), (0, Ot.jsx)("div", {
        ref: dt,
        className: "GreenvilleBackpackFalling",
        children: (0, Ot.jsx)(lt.d, {
          itemName: jt.item,
          amount: 0
        })
      })
    }
    var ht = bt(64),
      Zt = bt(35485),
      Pt = bt(3364),
      ut = bt(3666),
      gt = bt(35476);
    const Xt = "gold",
      Et = "Gold Coin";

    function Ft() {
      var tt, jt;
      return null !== (tt = null === (jt = (0, Pt.h)("currencyAmounts")) || void 0 === jt ? void 0 : jt[Xt].amount) && void 0 !== tt ? tt : 0
    }
    const yt = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Lt = [{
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
    let kt = 1;

    function ft(tt) {
      var jt;
      let {
        sounds: bt
      } = tt;
      const dt = null === (jt = (0, Pt.h)("currencyAmounts")) || void 0 === jt ? void 0 : jt[Xt];
      return !dt || dt.hidden ? null : (0, Ot.jsx)(wt, {
        gold: dt.amount,
        sounds: bt
      })
    }

    function wt(tt) {
      let {
        gold: jt,
        sounds: bt
      } = tt;
      const dt = (0, ut.e)(),
        [qt, Kt] = (0, Qt.useState)([]),
        Wt = (0, Qt.useRef)(null),
        Dt = (0, Qt.useRef)(null),
        Ct = (0, Qt.useRef)(null),
        Jt = (0, Qt.useRef)(null),
        Vt = (0, Qt.useRef)(jt);
      (0, Qt.useLayoutEffect)((() => {
        const tt = jt - Vt.current;
        if (Vt.current = jt, !(tt <= 0) && (bt.onGain(), !dt && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
          const jt = function(tt) {
            const jt = Math.max(1, Math.min(8, Math.floor(tt))),
              bt = Math.floor(tt / jt),
              dt = [];
            for (let qt = 0; qt < jt; qt++) {
              const Kt = -Math.PI / 2 + (1 === jt ? 0 : 2.4 * (qt / (jt - 1) - .5)) + .3 * (Math.random() - .5),
                Wt = 40 + 35 * Math.random();
              dt.push({
                id: kt++,
                burst: {
                  x: Math.cos(Kt) * Wt,
                  y: Math.sin(Kt) * Wt
                },
                gold: qt === jt - 1 ? tt - bt * (jt - 1) : bt,
                delayMs: 45 * qt,
                step: qt,
                steps: jt
              })
            }
            return dt
          }(tt);
          Kt((tt => [...tt, ...jt.slice(0, Math.max(0, 24 - tt.length))]))
        }
      }), [jt]), (0, Qt.useEffect)((() => () => {
        var tt;
        null === (tt = Ct.current) || void 0 === tt || tt.cancel()
      }), []), (0, Qt.useLayoutEffect)((() => () => {
        gt.e.setInFlight(Xt, 0)
      }), []);
      const pt = (0, Qt.useCallback)(((tt, jt) => {
          Jt.current = jt, bt.onCoinLanded(tt.step, tt.steps), Kt((jt => jt.filter((jt => {
            let {
              id: bt
            } = jt;
            return bt !== tt.id
          }))))
        }), [bt]),
        It = qt.length,
        Tt = (0, Qt.useRef)(It);
      (0, Qt.useEffect)((() => {
        var tt, jt;
        It < Tt.current && (null === (tt = Ct.current) || void 0 === tt || tt.cancel(), Ct.current = (null !== (jt = Jt.current) && void 0 !== jt ? jt : Wt.current).animate(0 === It ? Lt : yt, {
          duration: 0 === It ? 380 : 160,
          easing: "ease-out"
        }));
        Tt.current = It
      }), [It]);
      const nt = qt.reduce(((tt, jt) => tt + jt.gold), 0);
      return (0, Qt.useLayoutEffect)((() => {
        gt.e.setInFlight(Xt, nt)
      }), [nt]), (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, Ot.jsxs)("div", {
            ref: Wt,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Ot.jsx)("span", {
              ref: Dt,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Ot.jsx)(lt.d, {
                itemName: Et,
                amount: 0
              })
            }), (0, Ot.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Zt.g)(Math.max(0, jt - nt))
            })]
          })
        }), (0, ht.createPortal)(qt.map((tt => (0, Ot.jsx)(At, {
          coin: tt,
          target: Dt,
          onLanded: pt
        }, tt.id))), document.body)]
      })
    }

    function At(tt) {
      let {
        coin: jt,
        target: bt,
        onLanded: dt
      } = tt;
      const qt = (0, Qt.useRef)(null),
        [Kt] = (0, Qt.useState)((() => gt.e.getLanding(Xt))),
        [Wt, Dt] = (0, Qt.useState)(null !== Kt);
      return (0, Qt.useEffect)((() => {
        const tt = (null !== Kt && void 0 !== Kt ? Kt : bt.current).getBoundingClientRect(),
          {
            burst: Wt
          } = jt,
          Qt = window.innerWidth / 2,
          Ct = window.innerHeight / 2,
          Jt = tt.left + tt.width / 2,
          Vt = tt.top + tt.height / 2,
          pt = qt.current.animate([{
            transform: `translate(${Qt}px, ${Ct}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Qt+.7*Wt.x}px, ${Ct+.7*Wt.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Qt+Wt.x}px, ${Ct+Wt.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Qt+Wt.x}px, ${Ct+Wt.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Jt}px, ${Vt}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: jt.delayMs,
            fill: "both"
          });
        let It = pt;
        It.onfinish = () => {
          dt(jt, Kt)
        };
        const Tt = gt.e.subscribe((() => {
          var tt;
          if (null === Kt || It !== pt || gt.e.hasLanding(Xt, Kt)) return;
          const Wt = bt.current.getBoundingClientRect();
          pt.commitStyles(), It = qt.current.animate([{
            transform: `translate(${Wt.left+Wt.width/2}px, ${Wt.top+Wt.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + jt.delayMs - Number(null !== (tt = pt.currentTime) && void 0 !== tt ? tt : 0)),
            easing: "ease-in",
            fill: "both"
          }), It.onfinish = () => {
            dt(jt, null)
          }, pt.onfinish = null, pt.cancel(), Dt(!1)
        }));
        return () => {
          Tt(), It.onfinish = null, It.cancel()
        }
      }), [jt, bt, Kt, dt]), (0, Ot.jsx)("div", {
        ref: qt,
        className: it()("GreenvilleGoldCoin", {
          IntoMenu: Wt
        }),
        children: (0, Ot.jsx)(lt.d, {
          itemName: Et,
          amount: 0
        })
      })
    }
    class tj {
      constructor(tt, jt, bt) {
        this.pacer = tt, this.send = jt, this.onAnswersTimedOut = bt, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
          if (!this.flushing) {
            this.flushing = !0;
            try {
              for (; this.queued.length > 0 && this.pacer.tryStart();) {
                const tt = this.queued.shift();
                this.unanswered.push(tt), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(tt)
              }
            } finally {
              this.flushing = !1
            }
          }
        }, this.onAnswerTimeout = () => {
          this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
        }, tt.subscribe(this.flush)
      }
      getPending() {
        return [...this.unanswered, ...this.queued]
      }
      TJ() {
        return 0 === this.unanswered.length && 0 === this.queued.length
      }
      getLastSent() {
        return this.unanswered.at(-1)
      }
      getLastPending() {
        var tt;
        return null !== (tt = this.queued.at(-1)) && void 0 !== tt ? tt : this.unanswered.at(-1)
      }
      push(tt) {
        this.queued.push(tt), this.flush()
      }
      dropWaiting() {
        const tt = this.queued.length > 0;
        return this.queued = [], tt
      }
      takeAnswer() {
        var tt;
        const jt = null !== (tt = this.unanswered.shift()) && void 0 !== tt ? tt : null;
        return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), jt
      }
      clear() {
        this.queued = [], this.unanswered = [], this.stopAnswerTimer()
      }
      stopAnswerTimer() {
        null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
      }
    }
    class jj {
      constructor(tt, jt, bt, dt) {
        this.confirmed = tt, this.picks = void 0, this.picks = new tj(jt, bt, dt)
      }
      confirm(tt) {
        this.confirmed = tt
      }
      getLastPending() {
        return this.picks.getLastPending()
      }
      getLatest() {
        var tt;
        return null !== (tt = this.getLastPending()) && void 0 !== tt ? tt : this.confirmed
      }
      TJ() {
        return this.picks.TJ()
      }
      pushLatest(tt) {
        var jt;
        const bt = null !== (jt = this.picks.getLastSent()) && void 0 !== jt ? jt : this.confirmed;
        this.picks.dropWaiting() && tt === bt || this.picks.push(tt)
      }
      takeAnswer() {
        this.picks.takeAnswer()
      }
      clear() {
        this.picks.clear()
      }
    }
    class bj {
      constructor(tt, jt, bt) {
        this.closed = tt, this.kC = jt, this.menu = bt, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = tt
      }
      getView() {
        return this.view
      }
      show(tt) {
        this.set(tt), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(tt) {
        this.view = tt, this.kC(tt)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const dj = "greenvilleDepotView",
      qj = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Kj extends bj {
      constructor(tt, jt, bt, dt) {
        super(qj, tt, jt), this.picks = void 0, this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.ap = tt => {
          const jt = this.getView();
          tt !== jt.picked && (this.picks.pushLatest(tt), this.set({
            ...jt,
            picked: tt,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            picked: this.picks.getLatest()
          })
        }, this.picks = new jj(0, dt, bt, this.onAnswersTimedOut)
      }
      RJ(tt) {
        if ("openDepot" === tt[0]) {
          const jt = tt[4];
          jt && this.picks.takeAnswer();
          const bt = this.getView();
          if (jt && !bt.open) return;
          this.picks.confirm(tt[2]);
          const dt = this.picks.getLatest(),
            qt = !bt.open;
          this.show({
            open: !0,
            explosives: tt[1],
            picked: dt,
            selected: qt ? dt : bt.selected,
            level: tt[3],
            line: qt ? "demolitionDepotIntro" : bt.line
          })
        } else "closeDepot" !== tt[0] && "hide" !== tt[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Wj = bt(1434),
      Dj = bt(1545),
      aj = bt(35472),
      Qj = bt(4507),
      Cj = bt(2037),
      Jj = bt(5285);

    function Vj(tt) {
      var jt;
      let {
        item: bt,
        className: dt
      } = tt;
      return (0, Ot.jsx)(Cj.b, {
        className: dt,
        text: null !== (jt = (0, aj.displayNameOf)((0, Qj.b)(bt))) && void 0 !== jt ? jt : bt
      })
    }

    function pj(tt) {
      let {
        item: jt
      } = tt;
      return (0, Ot.jsx)(lt.d, {
        itemName: jt,
        amount: 0
      })
    }

    function Ij(tt) {
      let {
        open: jt,
        onDismiss: bt,
        title: dt,
        className: qt,
        headerExtra: Kt,
        tabs: Wt,
        status: Dt,
        children: Qt
      } = tt;
      const Ct = `${qt}Title`;
      return (0, Ot.jsx)(Jj.b, {
        show: jt,
        close: bt,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Ot.jsxs)("section", {
          className: it()("GreenvilleBoard", qt),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Ct,
          children: [(0, Ot.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Ot.jsx)("h2", {
              id: Ct,
              className: "VisuallyHidden",
              children: dt
            }), Kt, (0, Ot.jsx)(Dj.n, {
              onClick: bt
            })]
          }), Wt, (0, Ot.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: Qt
          }), Dt && (0, Ot.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Dt.speaker
            }), Dt.line]
          })]
        })
      })
    }

    function Tj(tt) {
      let {
        tabs: jt,
        selected: bt,
        onSelect: dt
      } = tt;
      return (0, Ot.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: jt.map((tt => {
          const jt = tt.id === bt;
          return (0, Ot.jsxs)("button", {
            type: "button",
            className: it()("GreenvilleBoardTab", {
              Selected: jt
            }),
            "aria-pressed": jt,
            "data-pad-tab": !0,
            "data-pad-selected": jt ? "true" : void 0,
            onClick: () => {
              dt(tt.id)
            },
            children: [tt.label, tt.badge]
          }, tt.id)
        }))
      })
    }

    function nj(tt) {
      let {
        className: jt,
        roomy: bt = !1,
        children: dt
      } = tt;
      return (0, Ot.jsx)("div", {
        className: it()("GreenvilleBoardTiles", jt, {
          Roomy: bt
        }),
        style: bt ? {
          "--tile-columns": (qt = Qt.Children.count(dt), qt <= 3 ? qt : Math.min(4, Math.ceil(qt / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: dt
      });
      var qt
    }

    function oj(tt) {
      let {
        icon: jt,
        name: bt,
        selected: dt,
        locked: qt = !1,
        className: Kt,
        onSelect: Wt,
        children: Dt
      } = tt;
      return (0, Ot.jsxs)("button", {
        type: "button",
        className: it()("GreenvilleBoardTile", Kt, {
          Selected: dt,
          Locked: qt
        }),
        "aria-pressed": dt,
        "data-pad-default-focus": dt || void 0,
        onClick: Wt,
        children: [(0, Ot.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: jt
        }), (0, Ot.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: bt
        }), Dt]
      })
    }

    function rj(tt) {
      let {
        icon: jt,
        name: bt,
        badges: dt,
        children: qt
      } = tt;
      return (0, Ot.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Ot.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Ot.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Ot.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: jt
            })
          }), (0, Ot.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Ot.jsx)("h3", {
              children: bt
            }), dt && (0, Ot.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: dt
            })]
          })]
        }), qt]
      })
    }

    function ij(tt) {
      let {
        level: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Ot.jsx)(Wj.d, {
          name: "lock"
        }), bt("greenvilleGame:boardLevelBadge", {
          level: jt
        })]
      })
    }

    function Rj() {
      const {
        t: tt
      } = (0, Nt.J)();
      return (0, Ot.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: tt("greenvilleGame:demolitionDepotPicked")
      })
    }

    function zj(tt) {
      let {
        line: jt,
        picked: bt,
        level: dt
      } = tt;
      const qt = jt[3];
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [bt && (0, Ot.jsx)(Rj, {}), qt > dt && (0, Ot.jsx)(ij, {
          level: qt
        })]
      })
    }

    function lj(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), qt = jt.selected, Kt = jt.explosives[qt], [Wt, Dt, Qt, Ct, Jt] = Kt, Vt = qt === jt.picked, pt = Ct > jt.level;
      return (0, Ot.jsxs)(rj, {
        icon: (0, Ot.jsx)(pj, {
          item: Wt
        }),
        name: dt(`greenvilleGame:${Dt}`),
        badges: pt && (0, Ot.jsx)(ij, {
          level: Ct
        }),
        children: [(0, Ot.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: dt(`greenvilleGame:${Qt}`)
        }), (0, Ot.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: dt("greenvilleGame:demolitionDepotMaxLive", {
            count: Jt
          })
        }), (0, Ot.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Vt && (0, Ot.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: dt("greenvilleGame:demolitionDepotPicked")
          }), !Vt && (0, Ot.jsx)(Dj.f, {
            disabled: pt,
            onClick: () => {
              bt.ap(qt)
            },
            children: dt("greenvilleGame:demolitionDepotLoad")
          }), pt && (0, Ot.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: dt("greenvilleGame:demolitionDepotLocked", {
              level: Ct
            })
          })]
        })]
      })
    }

    function Bj(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Bt.j)(dj, jt.getView()),
        {
          t: dt
        } = (0, Nt.J)();
      return 0 === bt.explosives.length ? null : (0, Ot.jsxs)(Ij, {
        open: bt.open,
        onDismiss: jt.dismiss,
        title: dt("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Ot.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: dt("greenvilleGame:demolitionDepotLevel", {
            level: bt.level
          })
        }),
        status: {
          speaker: dt("greenvilleGame:demolitionGrubnikName"),
          line: dt(`greenvilleGame:${bt.line}`)
        },
        children: [(0, Ot.jsx)(nj, {
          roomy: !0,
          children: bt.explosives.map(((tt, qt) => {
            const [Kt, Wt, Dt, Qt, Ct] = tt;
            return (0, Ot.jsxs)(oj, {
              icon: (0, Ot.jsx)(pj, {
                item: Kt
              }),
              name: dt(`greenvilleGame:${Wt}`),
              selected: qt === bt.selected,
              locked: Qt > bt.level,
              className: it()("GreenvilleDepotCrate", {
                Picked: qt === bt.picked
              }),
              onSelect: () => {
                jt.select(qt)
              },
              children: [(0, Ot.jsx)(zj, {
                line: tt,
                picked: qt === bt.picked,
                level: bt.level
              }), (0, Ot.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: dt("greenvilleGame:demolitionDepotMaxLive", {
                  count: Ct
                })
              }), (0, Ot.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: dt(`greenvilleGame:${Dt}`)
              })]
            }, Kt)
          }))
        }), (0, Ot.jsx)(lj, {
          view: bt,
          controller: jt
        })]
      })
    }
    const Yj = "greenvilleGarageView",
      Nj = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class vj extends bj {
      constructor(tt, jt, bt, dt) {
        super(Nj, tt, jt), this.picks = void 0, this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.ap = tt => {
          tt !== this.picks.getLastPending() && (this.picks.pushLatest(tt), this.set({
            ...this.getView(),
            out: tt,
            awaiting: !this.picks.TJ(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            out: this.picks.getLatest(),
            awaiting: !this.picks.TJ()
          })
        }, this.picks = new jj(null, dt, bt, this.onAnswersTimedOut)
      }
      RJ(tt) {
        if ("open" === tt[0]) {
          var jt;
          const bt = tt[3];
          bt && this.picks.takeAnswer();
          const dt = this.getView();
          if (bt && !dt.open) return;
          this.picks.confirm(tt[2]);
          const qt = tt[1],
            Kt = this.picks.getLatest(),
            Wt = !dt.open;
          this.show({
            open: !0,
            cars: qt,
            out: Kt,
            awaiting: !this.picks.TJ(),
            selected: Wt ? null !== (jt = null !== Kt && void 0 !== Kt ? Kt : qt[0]) && void 0 !== jt ? jt : null : dt.selected,
            line: Wt ? "dealershipGarageIntro" : dt.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Oj() {
      const {
        t: tt
      } = (0, Nt.J)();
      return (0, Ot.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: tt("greenvilleGame:dealershipGarageOut")
      })
    }

    function Sj(tt) {
      let {
        car: jt,
        out: bt,
        awaiting: dt,
        controller: qt
      } = tt;
      const {
        t: Kt
      } = (0, Nt.J)();
      return (0, Ot.jsx)(rj, {
        icon: (0, Ot.jsx)(pj, {
          item: jt
        }),
        name: (0, Ot.jsx)(Vj, {
          item: jt
        }),
        children: (0, Ot.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [bt && (0, Ot.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Kt("greenvilleGame:dealershipGarageOut")
          }), (0, Ot.jsx)(Dj.f, {
            disabled: bt && dt,
            onClick: () => {
              qt.ap(jt)
            },
            children: Kt(bt ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Mj(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Bt.j)(Yj, jt.getView()),
        {
          t: dt
        } = (0, Nt.J)(),
        qt = 0 === bt.cars.length;
      return (0, Ot.jsxs)(Ij, {
        open: bt.open,
        onDismiss: jt.dismiss,
        title: dt("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: dt("greenvilleGame:dealershipDelName"),
          line: dt(qt ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${bt.line}`)
        },
        children: [!qt && (0, Ot.jsx)(nj, {
          roomy: !0,
          children: bt.cars.map((tt => {
            const dt = tt === bt.out;
            return (0, Ot.jsx)(oj, {
              icon: (0, Ot.jsx)(pj, {
                item: tt
              }),
              name: (0, Ot.jsx)(Vj, {
                item: tt
              }),
              selected: tt === bt.selected,
              className: it()("GreenvilleGarageBay", {
                Out: dt
              }),
              onSelect: () => {
                jt.select(tt)
              },
              children: dt && (0, Ot.jsx)(Oj, {})
            }, tt)
          }))
        }), null !== bt.selected && (0, Ot.jsx)(Sj, {
          car: bt.selected,
          out: bt.selected === bt.out,
          awaiting: bt.awaiting,
          controller: jt
        })]
      })
    }
    const Hj = {
        kind: "intro"
      },
      cj = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Hj
      };

    function sj(tt) {
      let [jt, bt, dt, qt, Kt, Wt] = tt;
      return {
        slot: jt,
        titleKey: bt,
        items: dt,
        exp: qt,
        gold: Kt,
        KC: Wt,
        ready: dt.every((tt => {
          let [, jt, bt] = tt;
          return bt >= jt
        }))
      }
    }

    function mj(tt, jt) {
      return "sell" === jt.action ? function(tt, jt) {
        const bt = tt.sellLines.map((tt => {
          const [bt, , dt] = tt;
          return null !== jt && jt !== bt ? tt : [bt, 0, dt]
        }));
        return {
          ...tt,
          sellLines: bt
        }
      }(tt, jt.item) : "accept" === jt.action ? function(tt, jt) {
        var bt;
        const dt = tt.orders[jt];
        return {
          ...tt,
          tracked: null !== (bt = tt.tracked) && void 0 !== bt ? bt : jt,
          orders: tt.orders.map((tt => tt === dt ? {
            ...tt,
            KC: !0
          } : tt)),
          sellLines: tt.sellLines.map((tt => {
            const [jt, bt, qt] = tt, Kt = dt.items.find((tt => {
              let [bt] = tt;
              return bt === jt
            }));
            return void 0 === Kt ? tt : [jt, Math.max(0, bt - Kt[1]), qt]
          }))
        }
      }(tt, jt.slot) : "track" === jt.action ? {
        ...tt,
        tracked: jt.slot
      } : {
        ...tt,
        delivering: [...tt.delivering, jt.slot]
      }
    }
    const ej = "greenvilleLumberMillView",
      Uj = "greenvilleLumberTrackerView";
    class Gj extends bj {
      constructor(tt, jt, bt, dt, Kt) {
        super(cj, tt, bt), this.publishTracker = jt, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Hj, this.selectTab = tt => {
          this.tab = tt, this.set({
            ...this.getView(),
            tab: tt
          })
        }, this.selectOrder = tt => {
          this.selectedSlot = tt, this.set({
            ...this.getView(),
            selectedSlot: tt
          })
        }, this.selectWood = tt => {
          this.selectedWood = tt, this.set({
            ...this.getView(),
            selectedWood: tt
          })
        }, this.accept = tt => {
          this.findOrder(tt).KC || this.queue({
            action: "accept",
            slot: tt
          })
        }, this.track = tt => {
          this.getView().tracked !== tt && this.findOrder(tt).KC && this.queue({
            action: "track",
            slot: tt
          })
        }, this.deliver = tt => {
          const jt = this.findOrder(tt);
          jt.KC && jt.ready && !this.getView().delivering.includes(tt) && this.queue({
            action: "deliver",
            slot: tt
          })
        }, this.sell = tt => {
          this.getView().sellLines.some((jt => {
            let [bt, dt] = jt;
            return dt > 0 && (null === tt || tt === bt)
          })) && this.queue({
            action: "sell",
            item: tt
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new tj(Kt, (tt => {
          dt(function(tt) {
            return "sell" === tt.action ? null === tt.item ? `${qt}sell` : `${qt}sell ${tt.item}` : `${qt}${tt.action} ${tt.slot}`
          }(tt))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      RJ(tt) {
        if ("open" === tt[0]) {
          const bt = tt[5],
            dt = bt ? this.commands.takeAnswer() : null,
            qt = !this.getView().open;
          if (bt && qt) return;
          if (qt) this.onReopened(tt);
          else if (null !== dt) {
            var jt;
            this.line = null !== (jt = function(tt, jt, bt) {
              if ("deliver" === tt.action) {
                const [, dt] = jt[1][tt.slot];
                return bt[1][tt.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: dt
                }
              }
              if ("sell" !== tt.action) return null;
              let dt = 0;
              return jt[3].forEach(((jt, qt) => {
                let [Kt, Wt] = jt;
                null !== tt.item && tt.item !== Kt || (dt += Math.max(0, Wt - bt[3][qt][1]))
              })), dt > 0 ? {
                kind: "bought",
                count: dt
              } : null
            }(dt, this.board, tt)) && void 0 !== jt ? jt : this.line
          }
          this.board = tt, this.show(this.getBoardView())
        } else "close" === tt[0] ? this.close() : (this.tracker = null === tt[1] ? null : sj(tt[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(tt) {
        return this.getView().orders.find((jt => jt.slot === tt))
      }
      onReopened(tt) {
        let [, jt, , bt] = tt;
        const dt = jt.map(sj).find((tt => tt.KC && tt.ready)),
          qt = bt.findIndex((tt => {
            let [, jt] = tt;
            return jt > 0
          }));
        void 0 === dt && -1 !== qt || (this.tab = "orders"), void 0 !== dt && (this.selectedSlot = dt.slot), -1 === qt || this.selectedWood < bt.length && bt[this.selectedWood][1] > 0 || (this.selectedWood = qt), this.line = Hj
      }
      getBoardView() {
        const [, tt, jt, bt, dt] = this.board;
        let qt = {
          open: !0,
          orders: tt.map(sj),
          tracked: jt,
          sellLines: bt,
          level: dt,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Kt of this.commands.getPending()) qt = mj(qt, Kt);
        return qt
      }
      queue(tt) {
        this.commands.push(tt), this.set(this.getBoardView())
      }
    }
    var xj = bt(1473),
      hj = bt(2098);

    function Zj(tt) {
      let {
        amount: jt,
        item: bt = Et,
        ED: dt,
        inTile: qt = !1,
        iconRef: Kt
      } = tt;
      return (0, Ot.jsx)(xj.f, {
        delayShow: 200,
        hoverOnly: qt,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Ot.jsx)(Pj, {
          item: bt,
          amount: jt,
          ED: dt
        }),
        children: (0, Ot.jsxs)("span", {
          className: it()("GreenvilleBoardChip", {
            Short: void 0 !== dt && dt < jt
          }),
          children: [(0, Ot.jsx)("span", {
            ref: Kt,
            className: "GreenvilleBoardChipIcon",
            children: (0, Ot.jsx)(pj, {
              item: bt
            })
          }), jt.toLocaleString()]
        })
      })
    }

    function Pj(tt) {
      let {
        item: jt,
        amount: bt,
        ED: dt
      } = tt;
      const {
        t: qt
      } = (0, Nt.J)(), Kt = (0, hj.f)("itemInfo", (tt => tt[jt]));
      return (0, Ot.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Ot.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Ot.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Ot.jsx)(pj, {
              item: jt
            })
          }), (0, Ot.jsx)(Vj, {
            item: jt,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Kt || void 0 === Kt ? void 0 : Kt.description) && (0, Ot.jsx)(Cj.b, {
          text: Kt.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== dt && (0, Ot.jsxs)("div", {
          className: it()("GreenvilleChipTooltipHeld", {
            Short: dt < bt
          }),
          children: [(0, Ot.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: qt("greenvilleGame:boardYouHave")
          }), (0, Ot.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: dt.toLocaleString()
            }), ` / ${bt.toLocaleString()}`]
          }), (0, Ot.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Ot.jsx)("span", {
              style: {
                width: (bt > 0 ? 100 * Math.min(1, dt / bt) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function uj(tt) {
      let {
        children: jt
      } = tt;
      const bt = (0, Qt.useRef)(null);
      (0, gt.g)(Xt, bt);
      const dt = (0, gt.k)(Xt, Ft());
      return (0, Ot.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [jt, (0, Ot.jsx)(Zj, {
          amount: dt,
          iconRef: bt
        })]
      })
    }

    function gj(tt, jt, bt) {
      const dt = (0, Qt.useRef)({
          slot: tt,
          KC: jt
        }),
        qt = (0, Qt.useRef)(-1 / 0);
      return (0, Qt.useLayoutEffect)((() => {
        dt.current.slot === tt && dt.current.KC && !jt && (qt.current = performance.now()), dt.current = {
          slot: tt,
          KC: jt
        }
      }), [tt, jt]), () => {
        performance.now() - qt.current >= 500 && bt(tt)
      }
    }
    const Xj = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Ej(tt, jt) {
      return tt.KC ? tt.ready ? "Ready" : tt.slot === jt ? "Tracking" : "Accepted" : "New"
    }

    function Fj(tt) {
      let {
        state: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)();
      return (0, Ot.jsx)("span", {
        className: it()("GreenvilleBoardBadge GreenvilleLumberState", jt, {
          Muted: "Accepted" === jt
        }),
        children: bt(`greenvilleGame:${Xj[jt]}`)
      })
    }

    function yj(tt) {
      let {
        order: jt
      } = tt;
      return (0, Ot.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: jt.items.map((tt => {
          let [jt, bt, dt] = tt;
          const qt = dt >= bt;
          return (0, Ot.jsxs)("span", {
            className: it()("GreenvilleLumberNeed", {
              Met: qt
            }),
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Ot.jsx)(pj, {
                item: jt
              })
            }), (0, Ot.jsx)(Vj, {
              item: jt,
              className: "GreenvilleLumberNeedName"
            }), (0, Ot.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(dt, bt).toLocaleString(), "/", bt.toLocaleString()]
            }), (0, Ot.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: qt && "\u2713"
            })]
          }, jt)
        }))
      })
    }

    function Lj(tt) {
      let {
        order: jt,
        inTile: bt = !1
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Ot.jsx)(Zj, {
          amount: jt.gold,
          inTile: bt
        }), (0, Ot.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: dt("greenvilleGame:boardExpGain", {
            exp: jt.exp
          })
        })]
      })
    }

    function kj(tt) {
      let {
        view: jt,
        order: bt,
        controller: dt
      } = tt;
      const {
        t: qt
      } = (0, Nt.J)(), {
        slot: Kt,
        items: Wt,
        KC: Dt,
        ready: Qt
      } = bt, Ct = gj(Kt, Dt, dt.accept), Jt = Wt.reduce(((tt, jt) => {
        let [, bt, dt] = jt;
        return tt + Math.max(0, bt - dt)
      }), 0);
      return (0, Ot.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Dt && (0, Ot.jsx)(Dj.f, {
          onClick: Ct,
          children: qt("greenvilleGame:lumberBoardAccept")
        }), Dt && (0, Ot.jsx)(Dj.q, {
          disabled: !Qt,
          loading: jt.delivering.includes(Kt),
          onClick: () => {
            dt.deliver(Kt)
          },
          children: qt("greenvilleGame:lumberBoardDeliver")
        }), Dt && !Qt && (0, Ot.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: qt("greenvilleGame:lumberBoardDeliverMissing", {
            count: Jt
          })
        }), Dt && Kt !== jt.tracked && (0, Ot.jsx)(Dj.P, {
          onClick: () => {
            dt.track(Kt)
          },
          children: qt("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function fj(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), qt = jt.orders[jt.selectedSlot], Kt = Ej(qt, jt.tracked), Wt = qt.KC && qt.slot === jt.tracked;
      return (0, Ot.jsxs)(rj, {
        icon: (0, Ot.jsx)(pj, {
          item: qt.items[0][0]
        }),
        name: dt(`greenvilleGame:${qt.titleKey}`),
        badges: (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsx)(Fj, {
            state: Kt
          }), Wt && "Ready" === Kt && (0, Ot.jsx)(Fj, {
            state: "Tracking"
          })]
        }),
        children: [(0, Ot.jsx)(yj, {
          order: qt
        }), (0, Ot.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:lumberBoardReward")
            }), (0, Ot.jsx)("dd", {
              children: (0, Ot.jsx)(Lj, {
                order: qt
              })
            })]
          })
        }), (0, Ot.jsx)(kj, {
          view: jt,
          order: qt,
          controller: bt
        })]
      })
    }

    function wj(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)(nj, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: jt.orders.map((tt => {
            const qt = Ej(tt, jt.tracked);
            return (0, Ot.jsxs)(oj, {
              icon: (0, Ot.jsx)(pj, {
                item: tt.items[0][0]
              }),
              name: dt(`greenvilleGame:${tt.titleKey}`),
              selected: tt.slot === jt.selectedSlot,
              className: it()("GreenvilleLumberTicket", qt),
              onSelect: () => {
                bt.selectOrder(tt.slot)
              },
              children: [(0, Ot.jsx)(Fj, {
                state: qt
              }), (0, Ot.jsx)(yj, {
                order: tt
              }), (0, Ot.jsx)(Lj, {
                order: tt,
                inTile: !0
              })]
            }, tt.slot)
          }))
        }), (0, Ot.jsx)(fj, {
          view: jt,
          controller: bt
        })]
      })
    }

    function Aj(tt) {
      let {
        item: jt
      } = tt;
      return (0, Ot.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Ot.jsx)(pj, {
          item: jt
        })
      })
    }

    function tb(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), [qt, Kt, Wt] = jt.sellLines[jt.selectedWood], Dt = function(tt, jt) {
        let bt = 0,
          dt = 0;
        for (const qt of tt.orders)
          if (qt.KC)
            for (const [tt, Kt, Wt] of qt.items) tt === jt && (bt += Kt, dt = Wt);
        return Math.min(bt, dt)
      }(jt, qt), Qt = jt.sellLines.some((tt => {
        let [, jt] = tt;
        return jt > 0
      }));
      return (0, Ot.jsxs)(rj, {
        icon: (0, Ot.jsx)(Aj, {
          item: qt
        }),
        name: (0, Ot.jsx)(Vj, {
          item: qt
        }),
        badges: Kt > 0 && (0, Ot.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: dt("greenvilleGame:lumberBoardSellHeld", {
            count: Kt
          })
        }),
        children: [(0, Ot.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:boardYouHave")
            }), (0, Ot.jsx)("dd", {
              children: (Dt + Kt).toLocaleString()
            })]
          }), (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:lumberBoardSellKept")
            }), (0, Ot.jsx)("dd", {
              children: Dt.toLocaleString()
            })]
          }), (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:lumberBoardSellSpare")
            }), (0, Ot.jsx)("dd", {
              className: it()("GreenvilleLumberSpare", {
                None: 0 === Kt
              }),
              children: Kt.toLocaleString()
            })]
          }), (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:lumberBoardSellEach")
            }), (0, Ot.jsx)("dd", {
              children: (0, Ot.jsx)(Zj, {
                amount: Wt
              })
            })]
          })]
        }), (0, Ot.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Ot.jsxs)(Dj.q, {
            disabled: 0 === Kt,
            onClick: () => {
              bt.sell(qt)
            },
            children: [Kt > 0 && dt("greenvilleGame:lumberBoardSell", {
              count: Kt
            }), 0 === Kt && dt(Dt > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Ot.jsx)(Dj.f, {
            disabled: !Qt,
            onClick: () => {
              bt.sell(null)
            },
            children: dt("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function jb(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)(nj, {
          className: "GreenvilleLumberWoodPile",
          children: jt.sellLines.map(((tt, qt) => {
            let [Kt, Wt, Dt] = tt;
            return (0, Ot.jsxs)(oj, {
              icon: (0, Ot.jsx)(Aj, {
                item: Kt
              }),
              name: (0, Ot.jsx)(Vj, {
                item: Kt
              }),
              selected: qt === jt.selectedWood,
              className: it()("GreenvilleLumberWood", {
                Spare: Wt > 0
              }),
              onSelect: () => {
                bt.selectWood(qt)
              },
              children: [Wt > 0 && (0, Ot.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: dt("greenvilleGame:lumberBoardSellHeld", {
                  count: Wt
                })
              }), (0, Ot.jsx)(Zj, {
                amount: Dt,
                inTile: !0
              })]
            }, Kt)
          }))
        }), (0, Ot.jsx)(tb, {
          view: jt,
          controller: bt
        })]
      })
    }

    function bb(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Bt.j)(ej, jt.getView()),
        {
          t: dt
        } = (0, Nt.J)(),
        qt = function(tt) {
          const {
            t: jt
          } = (0, Nt.J)();
          return "delivered" === tt.kind ? jt("greenvilleGame:lumberTimbertoothThanks", {
            order: jt(`greenvilleGame:${tt.titleKey}`)
          }) : "bought" === tt.kind ? jt("greenvilleGame:lumberTimbertoothBought", {
            count: tt.count
          }) : jt("greenvilleGame:lumberBoardIntro")
        }(bt.line);
      if (0 === bt.orders.length) return null;
      const Kt = bt.orders.filter((tt => tt.KC && tt.ready)).length,
        Wt = bt.sellLines.reduce(((tt, jt) => {
          let [, bt] = jt;
          return tt + bt
        }), 0);
      return (0, Ot.jsxs)(Ij, {
        open: bt.open,
        onDismiss: jt.dismiss,
        title: dt("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Ot.jsx)(uj, {
          children: (0, Ot.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: dt("greenvilleGame:lumberBoardLevel", {
              level: bt.level
            })
          })
        }),
        tabs: (0, Ot.jsx)(Tj, {
          tabs: [{
            id: "orders",
            label: dt("greenvilleGame:lumberBoardOrders"),
            badge: Kt > 0 && (0, Ot.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: dt("greenvilleGame:lumberBoardReadyCount", {
                count: Kt
              })
            })
          }, {
            id: "sell",
            label: dt("greenvilleGame:lumberBoardSellHeading"),
            badge: Wt > 0 && (0, Ot.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: dt("greenvilleGame:lumberBoardSellHeld", {
                count: Wt
              })
            })
          }],
          selected: bt.tab,
          onSelect: jt.selectTab
        }),
        status: {
          speaker: dt("greenvilleGame:lumberTimbertoothName"),
          line: qt
        },
        children: ["orders" === bt.tab && (0, Ot.jsx)(wj, {
          view: bt,
          controller: jt
        }), "sell" === bt.tab && (0, Ot.jsx)(jb, {
          view: bt,
          controller: jt
        })]
      })
    }

    function db(tt) {
      let {
        controller: jt
      } = tt;
      (0, Bt.j)(Uj, null);
      const {
        t: bt
      } = (0, Nt.J)(), dt = jt.getTracker();
      return null === dt ? null : (0, Ot.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Ot.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bt(`greenvilleGame:${dt.titleKey}`)
        }), (0, Ot.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: dt.items.map((tt => {
            let [jt, bt, dt] = tt;
            return (0, Ot.jsxs)("li", {
              className: it()("GreenvilleTrackerRow", {
                Done: dt >= bt
              }),
              children: [(0, Ot.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Ot.jsx)(lt.d, {
                  itemName: jt,
                  amount: 0
                })
              }), (0, Ot.jsx)(Vj, {
                item: jt,
                className: "GreenvilleTrackerLabel"
              }), (0, Ot.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(dt, bt), "/", bt]
              })]
            }, jt)
          }))
        }), dt.ready && (0, Ot.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: bt("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const qb = "greenvilleOreBuyerView",
      Kb = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Wb extends bj {
      constructor(tt, jt, bt, dt) {
        super(Kb, tt, jt), this.sales = void 0, this.serverLines = [], this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.sell = tt => {
          this.getView().lines.some((jt => {
            let [bt, , , , dt] = jt;
            return dt > 0 && (null === tt || tt === bt)
          })) && (this.sales.push(tt), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            lines: this.getLines()
          })
        }, this.sales = new tj(dt, bt, this.onAnswersTimedOut)
      }
      RJ(tt) {
        if ("close" !== tt[0]) {
          const [, jt, bt] = tt, dt = "open" === tt[0] && tt[3];
          dt && this.sales.takeAnswer();
          const qt = this.getView();
          if ((dt || "refresh" === tt[0]) && !qt.open) return;
          this.serverLines = jt;
          const Kt = jt.findIndex((tt => tt[4] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: qt.open ? qt.selected : Math.max(0, Kt),
            level: bt
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const tt = this.sales.getPending();
        return this.serverLines.map((jt => {
          const [bt, dt, qt, Kt, , Wt] = jt;
          return tt.some((tt => null === tt || tt === bt)) ? [bt, dt, qt, Kt, 0, Wt] : jt
        }))
      }
    }

    function Db(tt) {
      let {
        line: jt,
        level: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), [, , , qt, Kt, Wt] = jt;
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [Kt > 0 && (0, Ot.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: dt("greenvilleGame:oreBuyerHeld", {
            count: Kt
          })
        }), qt > bt && (0, Ot.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Ot.jsx)(Wj.d, {
            name: "lock"
          }), dt("greenvilleGame:boardLevelBadge", {
            level: qt
          })]
        }), qt <= bt && Wt && (0, Ot.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: dt("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function ab(tt) {
      let {
        line: jt
      } = tt;
      return (0, Ot.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Ot.jsx)(pj, {
          item: jt[0]
        })
      })
    }

    function Qb(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), qt = jt.lines[jt.selected], [Kt, Wt, Dt, Qt, Ct, Jt] = qt, Vt = Qt > jt.level, pt = jt.lines.some((tt => tt[4] > 0));
      return (0, Ot.jsxs)(rj, {
        icon: (0, Ot.jsx)(ab, {
          line: qt
        }),
        name: (0, Ot.jsx)(Vj, {
          item: Kt
        }),
        badges: (0, Ot.jsx)(Db, {
          line: qt,
          level: jt.level
        }),
        children: [(0, Ot.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:boardYouHave")
            }), (0, Ot.jsx)("dd", {
              className: it()("GreenvilleOreHeld", {
                None: 0 === Ct
              }),
              children: Ct.toLocaleString()
            })]
          }), (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:oreBuyerPriceEach")
            }), (0, Ot.jsx)("dd", {
              children: (0, Ot.jsx)(Zj, {
                amount: Wt
              })
            })]
          }), (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:oreBuyerExpEach")
            }), (0, Ot.jsxs)("dd", {
              className: "GreenvilleOreExp",
              children: ["+", Dt]
            })]
          })]
        }), Jt && (0, Ot.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: dt("greenvilleGame:oreBuyerLegendary")
        }), Vt && (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: dt("greenvilleGame:oreBuyerLocked", {
              level: Qt
            })
          }), (0, Ot.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: dt("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Ot.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Ot.jsxs)(Dj.q, {
            disabled: 0 === Ct,
            onClick: () => {
              bt.sell(Kt)
            },
            children: [Ct > 0 && dt("greenvilleGame:oreBuyerSell", {
              count: Ct
            }), 0 === Ct && dt("greenvilleGame:oreBuyerSellNone")]
          }), (0, Ot.jsx)(Dj.f, {
            disabled: !pt,
            onClick: () => {
              bt.sell(null)
            },
            children: dt("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Cb(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Bt.j)(qb, jt.getView()),
        {
          t: dt
        } = (0, Nt.J)();
      return 0 === bt.lines.length ? null : (0, Ot.jsxs)(Ij, {
        open: bt.open,
        onDismiss: jt.dismiss,
        title: dt("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Ot.jsx)(uj, {
          children: (0, Ot.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: dt("greenvilleGame:oreBuyerLevel", {
              level: bt.level
            })
          })
        }),
        status: {
          speaker: dt("greenvilleGame:oreBuyerName"),
          line: dt("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Ot.jsx)(nj, {
          roomy: !0,
          children: bt.lines.map(((tt, qt) => {
            const [Kt, Wt, Dt, Qt, Ct, Jt] = tt;
            return (0, Ot.jsxs)(oj, {
              icon: (0, Ot.jsx)(ab, {
                line: tt
              }),
              name: (0, Ot.jsx)(Vj, {
                item: Kt
              }),
              selected: qt === bt.selected,
              locked: Qt > bt.level && 0 === Ct,
              className: it()("GreenvilleOreTile", {
                Legendary: Jt
              }),
              onSelect: () => {
                jt.select(qt)
              },
              children: [(0, Ot.jsx)(Db, {
                line: tt,
                level: bt.level
              }), (0, Ot.jsxs)("span", {
                className: "GreenvilleOrePrice",
                children: [(0, Ot.jsx)(Zj, {
                  amount: Wt,
                  inTile: !0
                }), (0, Ot.jsx)("span", {
                  className: "GreenvilleOreExp",
                  children: dt("greenvilleGame:boardExpGain", {
                    exp: Dt
                  })
                })]
              })]
            }, Kt)
          }))
        }), (0, Ot.jsx)(Qb, {
          view: bt,
          controller: jt
        })]
      })
    }
    const Jb = {
      kind: "greet"
    };

    function Vb(tt) {
      return tt.every((tt => {
        let [, , jt, bt] = tt;
        return bt >= jt
      }))
    }

    function pb(tt) {
      let [jt, bt, dt, qt, Kt, Wt] = tt;
      return {
        slot: jt,
        nameKey: bt,
        needs: dt,
        exp: qt,
        gold: Kt,
        KC: Wt,
        ready: Vb(dt)
      }
    }

    function Ib(tt, jt) {
      let [, , bt, dt] = tt;
      return jt ? bt : bt - dt
    }

    function Tb(tt, jt) {
      let [bt, dt] = tt;
      return bt === jt.item && null !== dt === jt.golden
    }

    function nb(tt, jt) {
      return (jt.golden ? tt.goldenLines : tt.sellLines).find((tt => Tb(tt, jt)))
    }

    function ob(tt, jt) {
      return "sell" === jt.action ? Rb(function(tt, jt, bt) {
        const dt = tt => {
          if (null !== jt && !Tb(tt, jt)) return tt;
          const [dt, qt, Kt, Wt, Dt] = tt;
          return [dt, qt, Kt - Ib(tt, bt), bt ? 0 : Wt, Dt]
        };
        return {
          ...tt,
          sellLines: tt.sellLines.map(dt),
          goldenLines: rb(tt.goldenLines.map(dt))
        }
      }(tt, jt.kind, jt.all)) : "accept" === jt.action ? function(tt, jt) {
        var bt;
        const {
          needs: dt
        } = tt.orders[jt], qt = tt => {
          const [jt, bt, qt, Kt, Wt] = tt, Dt = ib(dt, tt);
          return Dt ? [jt, bt, qt, Math.min(qt, Kt + Dt[2]), Wt] : tt
        };
        return {
          ...tt,
          tracked: null !== (bt = tt.tracked) && void 0 !== bt ? bt : jt,
          orders: tt.orders.map((tt => tt.slot === jt ? {
            ...tt,
            KC: !0
          } : tt)),
          sellLines: tt.sellLines.map(qt),
          goldenLines: tt.goldenLines.map(qt)
        }
      }(tt, jt.slot) : "track" === jt.action ? {
        ...tt,
        tracked: jt.slot
      } : Rb(function(tt, jt) {
        const {
          needs: bt
        } = tt.orders[jt], dt = tt => {
          const [jt, dt, qt, Kt, Wt] = tt, Dt = ib(bt, tt);
          return Dt ? [jt, dt, qt - Dt[2], Kt - Dt[2], Wt] : tt
        };
        return {
          ...tt,
          sellLines: tt.sellLines.map(dt),
          goldenLines: rb(tt.goldenLines.map(dt)),
          delivering: [...tt.delivering, jt]
        }
      }(tt, jt.slot))
    }

    function rb(tt) {
      return tt.filter((tt => {
        let [, , jt] = tt;
        return jt > 0
      }))
    }

    function ib(tt, jt) {
      let [bt, dt] = jt;
      return tt.find((tt => {
        let [jt, qt] = tt;
        return jt === bt && qt === dt
      }))
    }

    function Rb(tt) {
      const jt = (jt, bt) => {
          const dt = (null === bt ? tt.sellLines : tt.goldenLines).find((tt => {
            let [bt] = tt;
            return bt === jt
          }));
          return dt ? dt[2] : 0
        },
        bt = tt.orders.map((bt => {
          if (tt.delivering.includes(bt.slot)) return bt;
          const dt = bt.needs.map((tt => {
            let [bt, dt, qt] = tt;
            return [bt, dt, qt, jt(bt, dt)]
          }));
          return {
            ...bt,
            needs: dt,
            ready: Vb(dt)
          }
        }));
      return {
        ...tt,
        orders: bt
      }
    }

    function zb(tt) {
      let [, , , jt, bt] = tt;
      return [...jt, ...bt].reduce(((tt, jt) => {
        let [, , bt] = jt;
        return tt + bt
      }), 0)
    }
    const lb = "greenvilleFarmBoardView",
      Bb = "greenvilleFarmTrackerView",
      Yb = {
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
        line: Jb
      };
    class Nb extends bj {
      constructor(tt, jt, bt, dt, qt) {
        super(Yb, tt, bt), this.publishTracker = jt, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Jb, this.selectTab = tt => {
          this.tab = tt, this.set(this.getBoardView())
        }, this.selectOrder = tt => {
          this.selectedOrder = tt, this.set(this.getBoardView())
        }, this.selectProduce = tt => {
          this.selectedProduce = tt, this.set(this.getBoardView())
        }, this.accept = tt => {
          this.getView().orders[tt].KC || this.queue({
            action: "accept",
            slot: tt
          })
        }, this.track = tt => {
          const jt = this.getView();
          jt.tracked !== tt && jt.orders[tt].KC && this.queue({
            action: "track",
            slot: tt
          })
        }, this.deliver = tt => {
          const jt = this.getView(),
            bt = jt.orders[tt];
          bt.KC && bt.ready && !jt.delivering.includes(tt) && this.queue({
            action: "deliver",
            slot: tt
          })
        }, this.sell = (tt, jt) => {
          this.queueSale({
            item: tt,
            golden: jt
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new tj(qt, (tt => {
          dt(function(tt) {
            return "sell" !== tt.action ? `${Kt}${tt.action} ${tt.slot}` : tt.all ? `${Kt}sellAll` : null === tt.kind ? `${Kt}sell` : `${Kt}${tt.kind.golden?"sellGolden":"sell"} ${tt.kind.item}`
          }(tt))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      RJ(tt) {
        if ("open" === tt[0]) {
          const bt = tt[7],
            dt = bt ? this.commands.takeAnswer() : null,
            qt = !this.getView().open;
          if (bt && qt) return;
          const Kt = this.board;
          if (this.board = tt, qt) this.onReopened();
          else if (null !== dt) {
            var jt;
            this.line = null !== (jt = function(tt, jt, bt) {
              const dt = bt[6] - jt[6];
              if (dt <= 0) return null;
              if ("deliver" === tt.action) return {
                kind: "delivered",
                nameKey: jt[1][tt.slot][1],
                gold: dt
              };
              const qt = zb(jt) - zb(bt);
              return "sell" === tt.action && qt > 0 ? {
                kind: "sold",
                count: qt,
                gold: dt
              } : null
            }(dt, Kt, tt)) && void 0 !== jt ? jt : this.line
          }
          this.show(this.settleView())
        } else "close" === tt[0] ? this.close() : (this.tracker = null === tt[1] ? null : pb(tt[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Jb;
        const tt = this.toView(this.board).orders.find((tt => tt.KC && tt.ready));
        tt && (this.tab = "orders", this.selectedOrder = tt.slot)
      }
      queueSale(tt, jt) {
        const {
          sellLines: bt,
          goldenLines: dt
        } = this.getView();
        [...bt, ...dt].some((bt => Ib(bt, jt) > 0 && (null === tt || Tb(bt, tt)))) && this.queue({
          action: "sell",
          kind: tt,
          all: jt
        })
      }
      toView(tt) {
        let [, jt, bt, dt, qt, Kt] = tt;
        return {
          open: !0,
          orders: jt.map(pb),
          tracked: bt,
          sellLines: dt,
          goldenLines: qt,
          level: Kt,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let tt = this.toView(this.board);
        for (const jt of this.commands.getPending()) tt = ob(tt, jt);
        return {
          ...tt,
          selectedProduce: this.pickProduce(tt)
        }
      }
      settleView() {
        const tt = this.getBoardView();
        return this.commands.TJ() && (this.selectedProduce = tt.selectedProduce), tt
      }
      pickProduce(tt) {
        var jt, bt;
        const dt = this.selectedProduce;
        if (dt && nb(tt, dt)) return dt;
        if (dt) return {
          item: dt.item,
          golden: !1
        };
        const [qt, Kt] = null !== (jt = null !== (bt = tt.goldenLines[0]) && void 0 !== bt ? bt : tt.sellLines.find((tt => {
          let [, , jt] = tt;
          return jt > 0
        }))) && void 0 !== jt ? jt : tt.sellLines[0];
        return {
          item: qt,
          golden: null !== Kt
        }
      }
      queue(tt) {
        this.commands.push(tt), this.set(this.getBoardView())
      }
    }
    var vb = bt(1455);

    function Ob() {
      const tt = (0, Qt.useRef)(null);
      return (0, vb.b)(tt), (0, Ot.jsx)("span", {
        ref: tt,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Sb(tt) {
      let {
        item: jt,
        golden: bt
      } = tt;
      return (0, Ot.jsx)("span", {
        className: it()("GreenvilleFarmProduce", {
          Golden: bt
        }),
        children: (0, Ot.jsx)(pj, {
          item: jt
        })
      })
    }

    function Mb(tt) {
      let {
        item: jt,
        goldenNameKey: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return null !== bt ? (0, Ot.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: dt(bt)
      }) : (0, Ot.jsx)(Vj, {
        item: jt
      })
    }
    const Hb = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function cb(tt, jt) {
      return tt.KC ? tt.ready ? "Ready" : jt ? "Tracking" : "Accepted" : "New"
    }

    function sb(tt) {
      return tt.needs.some((tt => {
        let [, jt] = tt;
        return null !== jt
      }))
    }

    function mb(tt) {
      let {
        order: jt
      } = tt;
      const [bt, dt] = jt.needs[0];
      return (0, Ot.jsx)(Sb, {
        item: bt,
        golden: null !== dt
      })
    }

    function eb(tt) {
      let {
        state: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)();
      return (0, Ot.jsx)("span", {
        className: it()("GreenvilleBoardBadge GreenvilleFarmState", jt),
        children: bt(Hb[jt])
      })
    }

    function Ub(tt) {
      let {
        needs: jt
      } = tt;
      return (0, Ot.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: jt.map((tt => {
          let [jt, bt, dt, qt] = tt;
          const Kt = qt >= dt;
          return (0, Ot.jsxs)("span", {
            className: it()("GreenvilleFarmNeed", {
              Met: Kt,
              Golden: null !== bt
            }),
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Ot.jsx)(Sb, {
                item: jt,
                golden: null !== bt
              })
            }), (0, Ot.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Ot.jsx)(Mb, {
                item: jt,
                goldenNameKey: bt
              })
            }), (0, Ot.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Kt && "\u2713 ", Math.min(qt, dt), "/", dt]
            })]
          }, `${jt}|${bt}`)
        }))
      })
    }

    function Gb(tt) {
      let {
        order: jt,
        inTile: bt = !1
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Ot.jsx)(Zj, {
          amount: jt.gold,
          inTile: bt
        }), (0, Ot.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: dt("greenvilleGame:boardExpGain", {
            exp: jt.exp
          })
        })]
      })
    }

    function xb(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), qt = jt.orders[jt.selectedOrder], {
        slot: Kt,
        nameKey: Wt,
        needs: Dt,
        KC: Qt,
        ready: Ct
      } = qt, Jt = Kt === jt.tracked, Vt = gj(Kt, Qt, bt.accept), pt = Dt.reduce(((tt, jt) => {
        let [, , bt, dt] = jt;
        return tt + Math.max(0, bt - dt)
      }), 0);
      return (0, Ot.jsxs)(rj, {
        icon: (0, Ot.jsx)(mb, {
          order: qt
        }),
        name: dt(Wt),
        badges: (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsx)(eb, {
            state: cb(qt, Jt)
          }), sb(qt) && (0, Ot.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: dt("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Ot.jsx)(Ub, {
          needs: Dt
        }), (0, Ot.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:farmBoardReward")
            }), (0, Ot.jsx)("dd", {
              children: (0, Ot.jsx)(Gb, {
                order: qt
              })
            })]
          })
        }), (0, Ot.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Qt && (0, Ot.jsx)(Dj.f, {
            onClick: Vt,
            children: dt("greenvilleGame:farmOrderAccept")
          }), Qt && Jt && (0, Ot.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Ot.jsx)(Wj.d, {
              name: "crosshairs"
            }), dt("greenvilleGame:farmOrderTracking")]
          }), Qt && !Jt && (0, Ot.jsx)(Dj.P, {
            onClick: () => {
              bt.track(Kt)
            },
            children: dt("greenvilleGame:farmOrderTrack")
          }), Qt && (0, Ot.jsx)(Dj.q, {
            disabled: !Ct,
            loading: jt.delivering.includes(Kt),
            onClick: () => {
              bt.deliver(Kt)
            },
            children: dt("greenvilleGame:farmOrderDeliver")
          }), Qt && !Ct && (0, Ot.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: dt("greenvilleGame:farmBoardMissing", {
              count: pt
            })
          })]
        })]
      })
    }

    function hb(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)(nj, {
          roomy: !0,
          children: jt.orders.map((tt => (0, Ot.jsxs)(oj, {
            icon: (0, Ot.jsx)(mb, {
              order: tt
            }),
            name: dt(tt.nameKey),
            selected: tt.slot === jt.selectedOrder,
            className: it()("GreenvilleFarmBasket", {
              WantsGolden: sb(tt)
            }),
            onSelect: () => {
              bt.selectOrder(tt.slot)
            },
            children: [(0, Ot.jsx)(eb, {
              state: cb(tt, tt.slot === jt.tracked)
            }), (0, Ot.jsx)(Ub, {
              needs: tt.needs
            }), (0, Ot.jsx)(Gb, {
              order: tt,
              inTile: !0
            })]
          }, tt.slot)))
        }), (0, Ot.jsx)(xb, {
          view: jt,
          controller: bt
        })]
      })
    }

    function Zb(tt) {
      let {
        line: jt,
        selected: bt,
        onSelect: dt
      } = tt;
      const [qt, Kt, Wt, , Dt] = jt, Qt = null !== Kt;
      return (0, Ot.jsxs)(oj, {
        icon: (0, Ot.jsx)(Sb, {
          item: qt,
          golden: Qt
        }),
        name: (0, Ot.jsx)(Mb, {
          item: qt,
          goldenNameKey: Kt
        }),
        selected: bt,
        className: it()("GreenvilleFarmCrate", {
          Golden: Qt,
          Empty: 0 === Wt
        }),
        onSelect: dt,
        children: [Qt && (0, Ot.jsx)(Ob, {}), Wt > 0 && (0, Ot.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Wt]
        }), (0, Ot.jsx)(Zj, {
          amount: Dt,
          inTile: !0
        })]
      })
    }

    function Pb(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), qt = [...jt.sellLines, ...jt.goldenLines], Kt = qt.some((tt => Ib(tt, !1) > 0)), Wt = qt.some((tt => Ib(tt, !0) > 0));
      return (0, Ot.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Ot.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: dt("greenvilleGame:farmBoardPrices")
        }), (0, Ot.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Ot.jsx)(Dj.f, {
            disabled: !Kt,
            onClick: bt.sellSpare,
            children: dt("greenvilleGame:farmStallSellSurplus")
          }), (0, Ot.jsx)(Dj.H, {
            disabled: !Wt,
            onClick: bt.sellAll,
            children: dt("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function ub(tt) {
      let {
        line: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), [qt, Kt, Wt, Dt, Qt] = jt, Ct = null !== Kt, Jt = Ib(jt, !1);
      return (0, Ot.jsxs)(rj, {
        icon: (0, Ot.jsx)(Sb, {
          item: qt,
          golden: Ct
        }),
        name: (0, Ot.jsx)(Mb, {
          item: qt,
          goldenNameKey: Kt
        }),
        badges: Ct && (0, Ot.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: dt("greenvilleGame:farmBoardGolden")
        }),
        children: [Ct && (0, Ot.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: dt("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Ot.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:boardYouHave")
            }), (0, Ot.jsx)("dd", {
              children: Wt
            })]
          }), Dt > 0 && (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:farmBoardKept")
            }), (0, Ot.jsx)("dd", {
              children: Dt
            })]
          }), (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:farmBoardSpare")
            }), (0, Ot.jsx)("dd", {
              children: Jt
            })]
          }), (0, Ot.jsxs)("div", {
            children: [(0, Ot.jsx)("dt", {
              children: dt("greenvilleGame:farmBoardPriceEach")
            }), (0, Ot.jsx)("dd", {
              children: (0, Ot.jsx)(Zj, {
                amount: Qt
              })
            })]
          })]
        }), (0, Ot.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Jt > 0 && (0, Ot.jsx)(Dj.q, {
            onClick: () => {
              bt.sell(qt, Ct)
            },
            children: dt("greenvilleGame:farmBoardSell", {
              count: Jt
            })
          }), 0 === Wt && (0, Ot.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: dt("greenvilleGame:farmStallNothing")
          }), Wt > 0 && 0 === Jt && (0, Ot.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: dt("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function gb(tt) {
      let {
        view: jt,
        produce: bt,
        controller: dt
      } = tt;
      const {
        t: qt
      } = (0, Nt.J)(), Kt = tt => {
        const [jt, qt] = tt;
        return (0, Ot.jsx)(Zb, {
          line: tt,
          selected: Tb(tt, bt),
          onSelect: () => {
            dt.selectProduce({
              item: jt,
              golden: null !== qt
            })
          }
        }, `${jt}|${null!==qt}`)
      };
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsxs)(nj, {
          children: [(0, Ot.jsx)(Pb, {
            view: jt,
            controller: dt
          }), jt.goldenLines.length > 0 && (0, Ot.jsxs)(Ot.Fragment, {
            children: [(0, Ot.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: qt("greenvilleGame:farmBoardGoldenCrops")
            }), jt.goldenLines.map(Kt), (0, Ot.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), jt.sellLines.map(Kt)]
        }), (0, Ot.jsx)(ub, {
          line: nb(jt, bt),
          controller: dt
        })]
      })
    }

    function Xb(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Bt.j)(lb, jt.getView()),
        {
          t: dt
        } = (0, Nt.J)(),
        qt = function(tt) {
          const {
            t: jt
          } = (0, Nt.J)();
          return "delivered" === tt.kind ? jt("greenvilleGame:tillieDelivered", {
            order: jt(tt.nameKey),
            gold: tt.gold
          }) : "sold" === tt.kind ? jt("greenvilleGame:tillieSold", {
            count: tt.count,
            gold: tt.gold
          }) : jt("greenvilleGame:tillieGreet")
        }(bt.line),
        Kt = bt.selectedProduce;
      if (null === Kt) return null;
      const Wt = function(tt) {
        return tt.orders.filter((tt => tt.KC && tt.ready)).length
      }(bt);
      return (0, Ot.jsxs)(Ij, {
        open: bt.open,
        onDismiss: jt.dismiss,
        title: dt("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Ot.jsx)(uj, {
          children: (0, Ot.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: dt("greenvilleGame:farmBoardLevel", {
              level: bt.level
            })
          })
        }),
        tabs: (0, Ot.jsx)(Tj, {
          tabs: [{
            id: "orders",
            label: dt("greenvilleGame:farmBoardOrdersTab"),
            badge: Wt > 0 && (0, Ot.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: dt("greenvilleGame:farmBoardReadyCount", {
                count: Wt
              })
            })
          }, {
            id: "stall",
            label: dt("greenvilleGame:farmBoardStallTab")
          }],
          selected: bt.tab,
          onSelect: jt.selectTab
        }),
        status: {
          speaker: dt("greenvilleGame:farmTillieName"),
          line: qt
        },
        children: ["orders" === bt.tab && (0, Ot.jsx)(hb, {
          view: bt,
          controller: jt
        }), "stall" === bt.tab && (0, Ot.jsx)(gb, {
          view: bt,
          produce: Kt,
          controller: jt
        })]
      })
    }
    var Eb = bt(39955);

    function Fb(tt) {
      let {
        controller: jt
      } = tt;
      (0, Bt.j)(Bb, null);
      const {
        t: bt
      } = (0, Nt.J)(), dt = jt.getTracker();
      return null === dt ? null : (0, Ot.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Ot.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bt(dt.nameKey)
        }), (0, Ot.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: dt.needs.map((tt => {
            let [jt, dt, qt, Kt] = tt;
            return (0, Ot.jsxs)("li", {
              className: it()("GreenvilleTrackerRow", {
                Done: Kt >= qt,
                Golden: null !== dt
              }),
              children: [(0, Ot.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Ot.jsx)(lt.d, {
                  itemName: jt,
                  amount: 0
                })
              }), (0, Ot.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === dt ? (0, Eb.d)(bt, jt) : bt(dt)
              }), (0, Ot.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Kt, qt), "/", qt]
              })]
            }, `${jt}|${dt}`)
          }))
        }), dt.ready && (0, Ot.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: bt("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const yb = "greenvillePlaceView",
      Lb = "greenvilleMoodView";
    class kb {
      constructor(tt, jt) {
        this.publishPlace = tt, this.publishMood = jt, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      RJ(tt) {
        const jt = performance.now();
        switch (tt[0]) {
          case "hudMood": {
            const [, bt, dt, qt, Kt, Wt, Dt] = tt;
            return this.mood = {
              energy: bt,
              earningsPercent: dt,
              breakEvenEnergy: qt,
              restedEndsAt: Kt > 0 ? jt + Kt : 0,
              adBoosted: Wt,
              luckPercent: Dt
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [jt, bt, dt] = tt;
            this.place = {
              kind: jt,
              place: bt,
              levels: dt
            };
            break
          }
          case "hudJob": {
            const [jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct] = tt;
            this.place = {
              kind: jt,
              place: bt,
              job: dt,
              level: qt,
              expInto: Kt,
              expNeeded: Wt,
              status: null === Dt ? null : fb(Dt),
              next: null === Qt ? null : {
                item: Qt[0],
                nameKey: Qt[1],
                level: Qt[2]
              },
              stats: Ct.map((tt => {
                let [jt, bt, dt, qt] = tt;
                return {
                  stat: jt,
                  value: bt,
                  max: dt,
                  boosted: qt
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt] = tt;
            this.place = {
              kind: bt,
              houseName: dt,
              ownerName: qt,
              isOwner: Kt,
              visitorsAllowed: Wt,
              pvp: Dt,
              parkour: Qt,
              runStartedAt: Ct < 0 ? null : this.getRunStart(jt - Ct),
              bestTimes: Jt.map((tt => {
                let [jt, bt] = tt;
                return {
                  playerName: jt,
                  seconds: bt
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [jt, bt, dt] = tt;
            this.place = {
              kind: jt,
              eliminations: bt,
              wins: dt
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(tt) {
        var jt;
        const bt = "hudHome" === (null === (jt = this.place) || void 0 === jt ? void 0 : jt.kind) ? this.place.runStartedAt : null;
        return null !== bt && Math.abs(bt - tt) < 500 ? bt : tt
      }
    }

    function fb(tt) {
      switch (tt[0]) {
        case "hudTier":
          return {
            kind: tt[0], tierKey: tt[1], locked: tt[2]
          };
        case "hudBay":
          return {
            kind: tt[0], materialKey: tt[1], objectKey: tt[2], percent: tt[3]
          };
        case "hudBayEmpty":
          return {
            kind: tt[0]
          };
        case "hudFarmTier":
          return {
            kind: tt[0], goldenPercent: tt[1]
          }
      }
    }
    var wb = bt(4656),
      Ab = bt(1290),
      td = bt(182);
    const jd = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"e":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      bd = td.e.VJ,
      dd = 1e3 * bd,
      qd = bd,
      Kd = qd + 2 * bd,
      Wd = 4 * Kd + qd;

    function Dd(tt, jt, bt) {
      return jt >= tt.x0 && jt <= tt.x1 && bt >= tt.z0 && bt <= tt.z1
    }
    const Qd = jd.e,
      Cd = Object.fromEntries(Object.entries(jd.c).map((tt => {
        let [jt, {
          name: bt
        }] = tt;
        return [jt, bt]
      })));

    function Jd(tt, jt) {
      return [dd + qd + tt * Kd, dd + qd + jt * Kd]
    }

    function Vd() {
      const tt = [];
      Qd.forEach(((jt, bt) => {
        jt.forEach(((jt, dt) => {
          if ("residential" !== jt.kind) return;
          const [qt, Kt] = Jd(dt, bt);
          for (const [bt, Wt, Dt] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) tt.push({
            chunk: [qt / bd + bt, 0, Kt / bd + Wt],
            facing: Dt,
            neighbourhood: jt.name
          })
        }))
      }));
      const jt = dd + Wd / 2,
        bt = tt => {
          let {
            chunk: bt
          } = tt;
          return Math.hypot(bt[0] * bd + bd / 2 - jt, bt[2] * bd + bd / 2 - jt)
        };
      return tt.sort(((tt, jt) => bt(tt) - bt(jt)))
    }
    const pd = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Id = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Td(tt, jt) {
      switch (jt) {
        case "quarry":
          return Cd.quarry;
        case "demolitionYard":
          return Cd.industry;
        case "marketStreet":
          return Cd.market;
        case "farm":
          return Cd.farm;
        case "lumberMill":
          return Cd.lumberMill;
        case "supermarket":
          return tt("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return tt(`greenvilleGame:${jt}`)
      }
    }

    function nd(tt) {
      let {
        controller: jt,
        children: bt
      } = tt;
      (0, Bt.j)(yb, null);
      const [dt, qt] = (0, Qt.useState)(null);
      (0, wb.m)(dt, ".RightElements");
      const Kt = jt.getPlace();
      return (0, Ot.jsx)(zt.f, {
        placement: "topRight",
        children: (0, Ot.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, Ot.jsxs)("div", {
            ref: qt,
            className: "GreenvilleHudColumnStack",
            children: [bt, "hudTown" === (null === Kt || void 0 === Kt ? void 0 : Kt.kind) && (0, Ot.jsx)(rd, {
              levels: Kt.levels
            }), "hudJob" === (null === Kt || void 0 === Kt ? void 0 : Kt.kind) && (0, Ot.jsx)(Rd, {
              job: Kt
            }), "hudHome" === (null === Kt || void 0 === Kt ? void 0 : Kt.kind) && Kt.bestTimes.length > 0 && (0, Ot.jsx)(zd, {
              home: Kt
            }), "hudSpleef" === (null === Kt || void 0 === Kt ? void 0 : Kt.kind) && (0, Ot.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, Ot.jsx)(od, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Kt.eliminations],
                  ["greenvilleGame:spleefWins", Kt.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function od(tt) {
      let {
        rows: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)();
      return (0, Ot.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: jt.map((tt => {
          let [jt, dt] = tt;
          return (0, Ot.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: bt(jt)
            }), (0, Ot.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Zt.g)(dt)
            })]
          }, jt)
        }))
      })
    }

    function rd(tt) {
      let {
        levels: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Ot.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bt("greenvilleGame:jobs")
        }), (0, Ot.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Wt.map(((tt, dt) => {
            const qt = jt[dt];
            return (0, Ot.jsxs)("li", {
              className: it()("GreenvilleJobsStripJob", {
                Max: qt >= 50
              }),
              "aria-label": bt("greenvilleGame:jobLevel", {
                job: bt(`greenvilleGame:${tt}`),
                level: qt
              }),
              children: [(0, Ot.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Ot.jsx)(lt.d, {
                  itemName: pd[tt],
                  amount: 0
                })
              }), (0, Ot.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: bt("greenvilleGame:levelShort", {
                  level: qt
                })
              })]
            }, tt)
          }))
        })]
      })
    }

    function Rd(tt) {
      let {
        job: {
          stats: jt,
          next: bt
        }
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [jt.length > 0 && (0, Ot.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, Ot.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: jt.map((tt => {
              let {
                stat: jt,
                value: bt,
                max: qt,
                boosted: Kt
              } = tt;
              return (0, Ot.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Ot.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: dt(Id[jt])
                }), (0, Ot.jsxs)("span", {
                  className: it()("GreenvilleTrackerValue", {
                    Boosted: Kt
                  }),
                  children: [(0, Zt.g)(bt), null !== qt && `/${(0,Zt.g)(qt)}`]
                })]
              }, jt)
            }))
          })
        }), null !== bt && (0, Ot.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Ot.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: dt("greenvilleGame:nextUnlock")
          }), (0, Ot.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Ot.jsx)(lt.d, {
                itemName: bt.item,
                amount: 0
              })
            }), (0, Ot.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Ot.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: dt(bt.nameKey)
              }), (0, Ot.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: dt("greenvilleGame:unlockAtLevel", {
                  level: bt.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function zd(tt) {
      let {
        home: jt
      } = tt;
      const {
        t: bt,
        selectedLanguage: dt
      } = (0, Nt.J)(), qt = (0, hj.g)("hiddenPlayerNames");
      return (0, Ot.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Ot.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Ot.jsx)(Wj.d, {
            name: "trophy"
          }), bt("greenvilleGame:parkourBestTimes")]
        }), (0, Ot.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: jt.bestTimes.slice(0, 3).map(((tt, jt) => {
            let {
              playerName: Kt,
              seconds: Wt
            } = tt;
            return (0, Ot.jsxs)("li", {
              className: it()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === jt
              }),
              children: [(0, Ot.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: jt + 1
              }), (0, Ot.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Ab.g)(Kt, qt)
              }), (0, Ot.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: bt("greenvilleGame:parkourTime", {
                  seconds: Wt.toLocaleString(dt.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${jt}|${Kt}`)
          }))
        })]
      })
    }
    const ld = "greenvilleLevelUpsView";
    class Bd {
      constructor(tt) {
        this.publishReveals = tt, this.reveals = [], this.token = 0, this.celebrate = (tt, jt) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: tt,
            gold: jt,
            token: ++this.token
          }])
        }, this.revealed = tt => {
          this.setReveals(this.reveals.filter((jt => jt.token !== tt)))
        }
      }
      getReveals() {
        return this.reveals
      }
      RJ(tt) {
        const [jt, bt, dt] = tt;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: jt,
          level: bt,
          unlocks: dt.map((tt => {
            let [jt, bt, dt] = tt;
            return {
              item: jt,
              nameKey: bt,
              level: dt
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(tt) {
        this.reveals = tt, this.publishReveals(tt)
      }
    }
    const Yd = [{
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
      Nd = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      vd = Array.from({
        length: 16
      }, ((tt, jt) => ({
        "--angle": 360 * jt / 16 + jt % 3 * 7 + "deg",
        "--distance": 5 + jt % 4 * 1.2 + "rem",
        "--delay": jt % 5 * 30 + "ms"
      })));

    function Od(tt) {
      let {
        controller: jt
      } = tt;
      (0, Bt.j)(ld, null);
      const bt = jt.getReveals();
      return 0 === bt.length ? null : (0, ht.createPortal)((0, Ot.jsx)(Sd, {
        reveal: bt[0],
        onDone: jt.revealed
      }, bt[0].token), document.body)
    }

    function Sd(tt) {
      let {
        reveal: jt,
        onDone: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), qt = (0, Qt.useRef)(null), Kt = "levelUp" === jt.kind ? jt.unlocks : [], Wt = 0 === Kt.length ? 2600 : 4200;
      return (0, Qt.useLayoutEffect)((() => {
        const tt = document.querySelector(".GreenvilleTopBar");
        tt && qt.current.style.setProperty("--top-bar-bottom", `${tt.getBoundingClientRect().bottom}px`)
      }), []), (0, Qt.useEffect)((() => {
        const tt = qt.current.animate(Yd, {
          duration: Wt,
          fill: "both"
        });
        return tt.onfinish = () => {
          bt(jt.token)
        }, () => {
          tt.onfinish = null, tt.cancel()
        }
      }), [jt, Wt, bt]), (0, Ot.jsxs)("div", {
        ref: qt,
        className: it()("GreenvilleLevelUpReveal", {
          Plain: 0 === Kt.length
        }),
        style: {
          "--reveal-ms": `${Wt}ms`,
          "--unlock-count": Kt.length
        },
        role: "status",
        children: [Kt.length > 0 && (0, Ot.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Ot.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Ot.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Ot.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Ot.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: vd.map(((tt, jt) => (0, Ot.jsx)("span", {
                style: tt
              }, jt)))
            }), (0, Ot.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Kt.map((tt => (0, Ot.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Ot.jsx)(lt.d, {
                  itemName: tt.item,
                  amount: 0
                })
              }, `${tt.level}|${tt.nameKey}`)))
            })]
          })
        }), (0, Ot.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === jt.kind && (0, Ot.jsx)(Md, {
            levelUp: jt
          }), "celebration" === jt.kind && (0, Ot.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: dt(Nd[jt.celebration], {
              gold: (0, Zt.g)(jt.gold)
            })
          })]
        })]
      })
    }

    function Md(tt) {
      let {
        levelUp: {
          job: jt,
          level: bt,
          unlocks: dt
        }
      } = tt;
      const {
        t: qt
      } = (0, Nt.J)(), Kt = qt(`greenvilleGame:${jt}`);
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [dt.length > 0 && (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: qt("greenvilleGame:levelUpUnlockHeading", {
              job: Kt,
              level: 1 === dt.length ? dt[0].level : bt
            })
          }), (0, Ot.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: dt.map((tt => (0, Ot.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: qt(tt.nameKey)
            }, `${tt.level}|${tt.nameKey}`)))
          })]
        }), 0 === dt.length && (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: qt("greenvilleGame:levelUpHeading")
          }), (0, Ot.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: qt("greenvilleGame:jobLevel", {
              job: Kt,
              level: bt
            })
          })]
        })]
      })
    }
    const Hd = "greenvilleMarketView";

    function cd(tt) {
      return tt.map((tt => {
        let [jt, bt, dt, qt, Kt, Wt] = tt;
        return {
          key: `${jt}|${bt}|${dt}|${qt}|${Kt}`,
          icon: jt,
          target: [bt, dt, qt],
          item: Kt,
          label: Wt
        }
      }))
    }
    class sd {
      constructor(tt) {
        this.kC = tt, this.view = null
      }
      getView() {
        return this.view
      }
      RJ(tt) {
        const jt = performance.now();
        switch (tt[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: cd(tt[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [bt, dt, qt, Kt] = tt;
            this.view = {
              job: {
                kind: bt,
                goods: dt,
                tipEndsAt: Kt > 0 ? jt + Kt : 0
              },
              waypoints: cd(qt)
            };
            break
          }
          case "marketDeliver": {
            const [bt, dt, qt, Kt, Wt, Dt] = tt;
            this.view = {
              job: {
                kind: bt,
                parcelsLeft: dt,
                delivered: qt,
                gold: Kt,
                endsAt: jt + Dt
              },
              waypoints: cd(Wt)
            };
            break
          }
        }
        this.kC(this.view)
      }
    }
    var md = bt(38140);
    const ed = [{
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

    function Ud(tt) {
      var jt;
      let {
        controller: bt
      } = tt;
      (0, Bt.j)(Hd, null);
      const dt = null === (jt = bt.getView()) || void 0 === jt ? void 0 : jt.job;
      return "marketDeliver" !== (null === dt || void 0 === dt ? void 0 : dt.kind) ? null : (0, Ot.jsx)(Gd, {
        endsAt: dt.endsAt,
        delivered: dt.delivered
      })
    }

    function Gd(tt) {
      let {
        endsAt: jt,
        delivered: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), qt = Math.max(0, Math.ceil((0, md.e)(jt))), Kt = (0, Qt.useRef)(null), Wt = (0, Qt.useRef)(null), Dt = (0, Qt.useRef)({
        endsAt: jt,
        delivered: bt
      }), [Ct, Jt] = (0, Qt.useState)(null);
      (0, Qt.useLayoutEffect)((() => {
        const tt = bt > Dt.current.delivered ? Math.round((jt - Dt.current.endsAt) / 1e3) : 0;
        var dt;
        (Dt.current = {
          endsAt: jt,
          delivered: bt
        }, tt <= 0) || (Jt((jt => {
          var bt;
          return {
            seconds: tt,
            token: (null !== (bt = null === jt || void 0 === jt ? void 0 : jt.token) && void 0 !== bt ? bt : 0) + 1
          }
        })), window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (dt = Wt.current) || void 0 === dt || dt.cancel(), Wt.current = Kt.current.animate(ed, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [jt, bt]), (0, Qt.useEffect)((() => () => {
        var tt;
        null === (tt = Wt.current) || void 0 === tt || tt.cancel()
      }), []);
      const Vt = Math.floor(qt / 60);
      return (0, Ot.jsxs)("div", {
        className: it()("GreenvilleMarketCountdown", {
          Urgent: qt < 10
        }),
        role: "timer",
        children: [(0, Ot.jsxs)("div", {
          ref: Kt,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Vt, ":", String(qt % 60).padStart(2, "0")]
        }), null !== Ct && (0, Ot.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Jt(null)
          },
          children: dt("greenvilleGame:marketCountdownAdded", {
            seconds: Ct.seconds
          })
        }, Ct.token)]
      })
    }

    function xd(tt) {
      var jt;
      let {
        controller: bt
      } = tt;
      (0, Bt.j)(Hd, null);
      const dt = null === (jt = bt.getView()) || void 0 === jt ? void 0 : jt.job;
      return dt ? (0, Ot.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === dt.kind && (0, Ot.jsx)(Pd, {
          shift: dt
        }), "marketDeliver" !== dt.kind && (0, Ot.jsx)(hd, {
          task: dt
        })]
      }) : null
    }

    function hd(tt) {
      let {
        task: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)(), dt = "marketPick" === jt.kind && jt.goods.every((tt => {
        let [, jt] = tt;
        return 0 === jt
      }));
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bt("marketPick" === jt.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Ot.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: jt.goods.map((tt => {
            let [jt, dt, qt] = tt;
            return (0, Ot.jsxs)("li", {
              className: it()("GreenvilleTrackerRow", {
                Done: 0 === dt
              }),
              children: [(0, Ot.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Ot.jsx)(lt.d, {
                  itemName: jt,
                  amount: 0
                })
              }), (0, Ot.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Eb.d)(bt, jt)
              }), (0, Ot.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [qt - dt, "/", qt]
              })]
            }, jt)
          }))
        }), dt && (0, Ot.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: bt("greenvilleGame:marketPanelReturn")
        }), !dt && 0 !== jt.tipEndsAt && (0, Ot.jsx)(Zd, {
          endsAt: jt.tipEndsAt
        })]
      })
    }

    function Zd(tt) {
      let {
        endsAt: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)(), dt = Math.ceil((0, md.e)(jt));
      return dt <= 0 ? null : (0, Ot.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: bt("greenvilleGame:marketPanelTip", {
          seconds: dt
        })
      })
    }

    function Pd(tt) {
      let {
        shift: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: bt("greenvilleGame:marketPanelDeliveries")
        }), (0, Ot.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Ot.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: bt("greenvilleGame:marketPanelParcels")
            }), (0, Ot.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: jt.parcelsLeft
            })]
          }), (0, Ot.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: bt("greenvilleGame:marketPanelDelivered")
            }), (0, Ot.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: jt.delivered
            })]
          }), (0, Ot.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: bt("greenvilleGame:marketPanelEarned")
            }), (0, Ot.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Ot.jsx)(lt.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Ot.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Zt.g)(jt.gold)
            })]
          })]
        }), 0 === jt.parcelsLeft && (0, Ot.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: bt("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const ud = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function gd(tt) {
      var jt;
      let {
        market: bt,
        markers: dt
      } = tt;
      (0, Bt.j)(Hd, null);
      const qt = null === (jt = bt.getView()) || void 0 === jt ? void 0 : jt.waypoints;
      return null !== qt && void 0 !== qt && qt.length ? (0, Ot.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: qt.map((tt => (0, Ot.jsx)(Xd, {
          waypoint: tt,
          bind: dt.waypoints.bindMarker(tt.key)
        }, tt.key)))
      }) : null
    }

    function Xd(tt) {
      let {
        waypoint: {
          icon: jt,
          item: bt,
          label: dt
        },
        bind: qt
      } = tt;
      return (0, Ot.jsxs)(Ed, {
        bind: qt,
        house: "marketHouse" === jt,
        label: dt,
        children: [null !== bt && (0, Ot.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Ot.jsx)(lt.d, {
            itemName: bt,
            amount: 0
          })
        }), null === bt && (0, Ot.jsx)(Wj.d, {
          name: ud[jt]
        })]
      })
    }

    function Ed(tt) {
      let {
        bind: jt,
        house: bt,
        label: dt,
        extra: qt,
        children: Kt
      } = tt;
      return (0, Ot.jsxs)("div", {
        ref: jt,
        className: it()("GreenvilleMarketWaypoint", {
          House: bt
        }),
        children: [bt && (0, Ot.jsx)(Fd, {}), (0, Ot.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Kt
        }), qt, (0, Ot.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== dt && (0, Ot.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: dt
          }), (0, Ot.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Fd() {
      const tt = (0, Qt.useRef)(null);
      return (0, vb.b)(tt), (0, Ot.jsx)("span", {
        ref: tt,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const yd = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Ld {
      constructor(tt) {
        this.market = tt, this.waypoints = new Tt.c(yd, "greenvilleGame:marketDistance")
      }
      frame(tt, jt) {
        this.waypoints.setRender(tt);
        const bt = this.market.getView();
        if (bt && this.waypoints.hasMarkers())
          for (const {
              key: dt,
              target: qt
            }
            of bt.waypoints) this.waypoints.update(dt, qt[0], qt[1] + 1, qt[2], jt)
      }
    }
    const kd = "greenvilleMapView",
      fd = {
        open: !1
      };
    class wd extends bj {
      constructor(tt, jt, bt) {
        super(fd, tt, jt), this.nav = bt, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(tt) {
        super.set(tt), this.nav.setFullMapOpen(tt.open)
      }
    }
    var Ad = bt(40141),
      tq = bt(40129);
    const jq = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function bq(tt, jt) {
      return jt.map(((jt, bt) => {
        const dt = jt.lastIndexOf(" "),
          qt = jt.slice(dt + 1);
        let Kt = jq[qt];
        return void 0 === Kt && (console.warn(`Greenville street "${jt}" has no suffix abbreviation`), Kt = qt), {
          axis: tt,
          line: bt,
          name: jt,
          shortName: jt.slice(0, dt),
          suffix: Kt
        }
      }))
    }
    const dq = {
        eastWest: bq("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: bq("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      qq = {
        kind: "outside"
      };

    function Kq(tt, jt, bt) {
      return 100 * (tt + 1) + jt + (bt ? 1 : 0)
    }

    function Wq(tt, jt, bt, dt) {
      return {
        x0: dd + tt,
        z0: dd + jt,
        x1: dd + tt + bt - 1,
        z1: dd + jt + dt - 1
      }
    }
    let Dq = null;

    function aq(tt, jt, bt, dt) {
      if (dt && "outside" !== dt.kind) {
        const {
          box: bt
        } = dt;
        if (!Dd(bt, tt, jt) && Dd({
            x0: bt.x0 - 2,
            z0: bt.z0 - 2,
            x1: bt.x1 + 2,
            z1: bt.z1 + 2
          }, tt, jt)) return dt
      }
      return function(tt, jt, bt) {
        const {
          eastWest: dt,
          northSouth: qt
        } = dq;
        switch (tt.kind) {
          case "outside":
            return qq;
          case "street": {
            const jt = tt.segment * Kd + qd,
              bt = tt.line * Kd;
            return {
              kind: "street",
              box: "eastWest" === tt.axis ? Wq(jt, bt, Kd - qd, qd) : Wq(bt, jt, qd, Kd - qd),
              street: dq[tt.axis][tt.line],
              block: 100 * (tt.segment + 1)
            }
          }
          case "junction": {
            const Kt = Wq(tt.column * Kd, tt.row * Kd, qd, qd),
              Wt = [dt[tt.row], qt[tt.column]],
              Dt = "street" === (null === bt || void 0 === bt ? void 0 : bt.kind) ? bt.street : "junction" === (null === bt || void 0 === bt ? void 0 : bt.kind) ? bt.along : null,
              Qt = Dt && Wt.includes(Dt) ? Dt : Math.abs(Math.sin(jt)) > Math.abs(Math.cos(jt)) ? Wt[0] : Wt[1];
            return {
              kind: "junction",
              box: Kt,
              along: Qt,
              cross: Qt === Wt[0] ? Wt[1] : Wt[0]
            }
          }
          case "plot": {
            const jt = tt.column * Kd + qd + tt.dx * qd,
              bt = tt.row * Kd + qd + tt.dz * qd,
              qt = 0 === tt.dz;
            return {
              kind: "plot",
              box: Wq(jt, bt, qd, qd),
              plotId: (Kt = (dd + jt) / qd, Wt = (dd + bt) / qd, Dq || (Dq = new Map(Vd().map(((tt, jt) => {
                let {
                  chunk: bt
                } = tt;
                return [`${bt[0]},${bt[2]}`, jt + 1]
              })))), Dq.get(`${Kt},${Wt}`)),
              number: Kq(tt.column, 0 === tt.dx ? 30 : 70, qt),
              street: dt[qt ? tt.row : tt.row + 1],
              neighbourhood: tt.neighbourhood
            }
          }
          case "tile": {
            const {
              column: jt,
              row: bt,
              district: qt
            } = tt;
            return {
              kind: "tile",
              box: Wq(jt * Kd + qd, bt * Kd + qd, Kd - qd, Kd - qd),
              district: qt,
              number: Kq(jt, 50, !0),
              street: dt[bt]
            }
          }
        }
        var Kt, Wt
      }(function(tt, jt) {
        const bt = tt - dd,
          dt = jt - dd;
        if (bt < 0 || dt < 0 || bt >= Wd || dt >= Wd) return {
          kind: "outside"
        };
        const qt = Math.floor(bt / Kd),
          Kt = Math.floor(dt / Kd),
          Wt = bt - qt * Kd - qd,
          Dt = dt - Kt * Kd - qd;
        if (Wt < 0 && Dt < 0) return {
          kind: "junction",
          column: qt,
          row: Kt
        };
        if (Dt < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Kt,
          segment: qt
        };
        if (Wt < 0) return {
          kind: "street",
          axis: "northSouth",
          line: qt,
          segment: Kt
        };
        const Qt = Qd[Kt][qt];
        return "residential" === Qt.kind ? {
          kind: "plot",
          column: qt,
          row: Kt,
          dx: Math.floor(Wt / qd),
          dz: Math.floor(Dt / qd),
          neighbourhood: Qt.name
        } : {
          kind: "tile",
          column: qt,
          row: Kt,
          district: Qt.district
        }
      }(tt, jt), bt, dt)
    }

    function Qq(tt) {
      switch (tt.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${tt.along.name}|${tt.cross.name}`;
        case "plot":
        case "tile":
          return `${tt.kind}|${tt.number}|${tt.street.name}`;
        case "street":
          return `street|${tt.block}|${tt.street.name}`
      }
    }
    const Cq = td.e.VJ,
      Jq = {
        origin: dd,
        size: Wd,
        nd: -2 * Cq,
        od: 4 * Cq
      },
      Vq = new Set(["quarry", "industry"]);
    const pq = {
        origin: 1562 * Cq,
        size: 13 * Cq,
        nd: 0,
        od: 5 * Cq
      },
      Iq = bt.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Tq = bt(40050),
      nq = bt(40137),
      oq = bt(40997),
      rq = bt(40989),
      iq = bt(242);
    const Rq = td.e.VJ;
    class zq {
      constructor(tt, jt, bt) {
        this.api = tt, this.map = jt, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Rq, Rq), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.iI = !1, this.ids = new Uint16Array(Rq * Rq), this.tops = new Int32Array(Rq * Rq), this.edgeIds = new Uint16Array(Rq), this.edgeTops = new Int32Array(Rq), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = tt => {
          this.cancelIdle = null;
          let jt = !1;
          const bt = performance.now();
          let dt = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const qt of this.order) {
              if (!this.readVersions(qt)) continue;
              const Kt = !tt.didTimeout && tt.timeRemaining() < 2;
              if (!dt && (Kt || performance.now() - bt > 6)) {
                jt = !0;
                break
              }
              dt = !1, this.versions.set(this.current, qt * this.layers), this.paint(qt % this.columns, Math.floor(qt / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(jt ? 0 : 500)
        };
        const {
          origin: dt,
          size: qt,
          nd: Kt,
          od: Wt
        } = jt.area;
        this.columns = qt / Rq, this.lowestLayer = Kt / Rq, this.layers = (Wt - Kt) / Rq, this.plots = new Set(bt.map((tt => {
          let {
            chunkX: jt,
            chunkZ: bt
          } = tt;
          return bt * this.columns + jt
        }))), this.heights = new Int32Array(qt * qt).fill(oq.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = qt, this.canvas.height = qt, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== bt.length ? (this.focusOn(dt + qt / 2, dt + qt / 2), Promise.all([(0, rq.b)(), this.drawBakedMap()]).then((tt => {
          let [jt] = tt;
          this.colours = {
            lookup: jt,
            drawn: jt.getDrawnIds()
          }
        }), (tt => {
          console.error("Greenville map: block colours failed to load", tt)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(tt) {
        this.host = tt, null === tt || void 0 === tt || tt.replaceChildren(this.canvas)
      }
      focusOn(tt, jt) {
        const {
          columns: bt
        } = this, {
          origin: dt
        } = this.map.area, qt = Math.min(bt - 1, Math.max(0, Math.floor((tt - dt) / Rq))), Kt = Math.min(bt - 1, Math.max(0, Math.floor((jt - dt) / Rq)));
        qt === this.focus.column && Kt === this.focus.row || (this.focus = {
          column: qt,
          row: Kt
        }, this.order = [...this.plots].sort(((tt, jt) => Math.hypot(tt % bt - qt, Math.floor(tt / bt) - Kt) - Math.hypot(jt % bt - qt, Math.floor(jt / bt) - Kt))))
      }
      forget(tt, jt) {
        const bt = jt * this.columns + tt;
        this.stale[bt] = 1, this.versions.fill(NaN, bt * this.layers, (bt + 1) * this.layers)
      }
      dispose() {
        var tt, jt;
        null !== this.timer && clearTimeout(this.timer), null === (tt = this.cancelIdle) || void 0 === tt || tt.call(this), this.host = null, this.iI = !0, null === (jt = this.baked) || void 0 === jt || jt.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const tt = await fetch(this.map.imageUrl);
          if (!tt.ok) throw new Error(`HTTP ${tt.status}`);
          const jt = await createImageBitmap(await tt.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.iI) return void jt.close();
          this.baked = jt, this.context.drawImage(jt, 0, 0)
        } catch (tt) {
          console.error("Greenville map: the baked map failed to load", tt)
        }
      }
      schedule(tt) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, iq.c)(this.pass, {
            timeoutMs: 1e3
          })
        }), tt)
      }
      readVersions(tt) {
        const {
          origin: jt
        } = this.map.area, bt = jt / Rq + tt % this.columns, dt = jt / Rq + Math.floor(tt / this.columns);
        let qt = !1;
        for (let Wt = 0; Wt < this.layers; Wt++) {
          var Kt;
          const jt = null !== (Kt = this.api.getChunkVersion(bt, this.lowestLayer + Wt, dt)) && void 0 !== Kt ? Kt : 0;
          this.current[Wt] = jt, qt ||= jt !== this.versions[tt * this.layers + Wt]
        }
        return qt
      }
      repaintIfPainted(tt, jt) {
        const bt = jt * this.columns + tt;
        tt < this.columns && jt < this.columns && 1 === this.painted[bt] && this.versions.fill(NaN, bt * this.layers, (bt + 1) * this.layers)
      }
      storeHeights(tt, jt) {
        const {
          size: bt
        } = this.map.area;
        let dt = !1,
          qt = !1;
        for (let Kt = 0; Kt < this.ids.length; Kt++) {
          const Wt = Kt % Rq,
            Dt = Math.floor(Kt / Rq),
            Qt = (jt * Rq + Dt) * bt + tt * Rq + Wt,
            Ct = 0 === this.ids[Kt] ? oq.e : this.tops[Kt];
          this.heights[Qt] !== Ct && (dt ||= Wt === Rq - 1, qt ||= Dt === Rq - 1, this.heights[Qt] = Ct)
        }
        dt && this.repaintIfPainted(tt + 1, jt), qt && this.repaintIfPainted(tt, jt + 1)
      }
      readEdgeHeights(tt, jt, bt, dt, qt) {
        const {
          origin: Kt,
          size: Wt,
          nd: Dt,
          od: Qt
        } = this.map.area;
        this.api.readColumnTops(tt, jt, bt, dt, Dt, Qt, qt, this.edgeIds, this.edgeTops);
        const Ct = bt - tt;
        for (let Jt = 0; Jt < Rq; Jt++) {
          const bt = (jt - Kt + Math.floor(Jt / Ct)) * Wt + tt - Kt + Jt % Ct;
          this.heights[bt] = 0 === this.edgeIds[Jt] ? oq.e : this.edgeTops[Jt]
        }
      }
      paint(tt, jt, bt, dt) {
        const {
          origin: qt,
          size: Kt,
          nd: Wt,
          od: Dt
        } = this.map.area, Qt = jt * this.columns + tt, Ct = 1 === this.stale[Qt];
        this.stale[Qt] = 0;
        const Jt = qt + tt * Rq,
          Vt = qt + jt * Rq,
          pt = Kt - (tt + 1) * Rq,
          {
            ids: It,
            tops: Tt,
            heights: nt
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(Ct && (this.context.clearRect(pt, jt * Rq, Rq, Rq), this.baked && this.context.drawImage(this.baked, pt, jt * Rq, Rq, Rq, pt, jt * Rq, Rq, Rq), It.fill(0), this.storeHeights(tt, jt)));
        this.painted[Qt] = 1, this.api.readColumnTops(Jt, Vt, Jt + Rq, Vt + Rq, Wt, Dt, dt, It, Tt), this.storeHeights(tt, jt), this.plots.has(Qt - 1) || this.readEdgeHeights(Jt - 1, Vt, Jt, Vt + Rq, dt), this.plots.has(Qt - this.columns) || this.readEdgeHeights(Jt, Vt - 1, Jt + Rq, Vt, dt);
        const ot = this.image.data;
        for (let rt = 0; rt < Rq; rt++)
          for (let dt = 0; dt < Rq; dt++) {
            const qt = 4 * (rt * Rq + Rq - 1 - dt),
              Wt = It[rt * Rq + dt];
            if (0 === Wt) {
              ot[qt + 3] = 0;
              continue
            }
            const Dt = tt * Rq + dt,
              Qt = jt * Rq + rt;
            bt.drawPixel(ot, qt, Wt, Tt[rt * Rq + dt], nt[(Qt - 1) * Kt + Dt], nt[Qt * Kt + Dt - 1])
          }
        this.context.putImageData(this.image, pt, jt * Rq)
      }
    }
    const lq = 5 * Math.PI / 180,
      Bq = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Yq {
      constructor(tt) {
        this.onTerrainHost = tt, this.terrainHost = null, this.OJ = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Bq
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = tt => {
          this.terrainHost = tt, this.onTerrainHost()
        }, this.mountWorld = tt => {
          var jt;
          this.OJ = tt, this.written = {
            ...Bq
          }, null === (jt = this.worldResize) || void 0 === jt || jt.disconnect(), this.worldResize = null, tt && (this.worldResize = new ResizeObserver((tt => {
            let [jt] = tt;
            this.worldPx = {
              width: jt.contentRect.width,
              height: jt.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(tt))
        }, this.mountArrow = tt => {
          var jt;
          this.arrowTrack = tt, this.arrow = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".GreenvilleNavArrow")) && void 0 !== jt ? jt : null, this.written = {
            ...Bq
          }
        }, this.mountGoal = tt => {
          this.goalTrack = tt, tt && (tt.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(tt) {
        this.goal = tt, this.goalTrack && (this.goalTrack.hidden = null === tt), this.written.left = NaN
      }
      write(tt, jt, bt, dt, qt, Kt, Wt) {
        const {
          OJ: Dt,
          arrowTrack: Qt,
          arrow: Ct,
          written: Jt
        } = this;
        if (!Dt || !Qt || !Ct) return;
        const Vt = Math.abs(Math.atan2(Math.sin(bt - Jt.heading), Math.cos(bt - Jt.heading))),
          pt = Kt !== Jt.scale,
          {
            width: It,
            height: Tt
          } = this.worldPx,
          nt = pt || !(Math.hypot((dt - Jt.left) * It, (qt - Jt.top) * Tt) < 1),
          ot = pt || !(Math.hypot(tt - Jt.u, jt - Jt.v) * Math.min(It, Tt) * Kt < 1);
        nt && (this.written.left = dt, this.written.top = qt, Dt.style.transform = `translate(${100*dt}%, ${100*qt}%) scale(${Kt})`, this.writeGoal(dt, qt, Kt)), ot && (this.written.u = tt, this.written.v = jt, Qt.style.transform = `translate(${100*tt}%, ${100*jt}%)`), (pt || Vt >= lq) && (Ct.style.transform = `translate(-50%, -50%) scale(${1/Kt}) rotate(${180+180*bt/Math.PI}deg)`, this.written.heading = bt), pt && (Dt.style.setProperty("--greenville-map-unzoom", String(1 / Kt)), Dt.style.setProperty("--greenville-map-fade", String(Wt)), this.written.scale = Kt)
      }
      writeGoal(tt, jt, bt) {
        const {
          goal: dt,
          goalTrack: qt
        } = this;
        if (!dt || !qt) return;
        const Kt = tt + dt[0] * bt - .5,
          Wt = jt + dt[1] * bt - .5,
          Dt = Math.min(1, .4 / Math.max(Math.abs(Kt), Math.abs(Wt)));
        qt.style.transform = `translate(${100*(.5+Kt*Dt)}%, ${100*(.5+Wt*Dt)}%)`
      }
    }
    const Nq = "greenvilleNavAddress",
      vq = "greenvilleNavPlots",
      Oq = "greenvilleNavMarkers",
      Sq = {
        kind: "outside"
      };
    class Mq {
      constructor(tt, jt, bt, dt) {
        this.map = tt, this.publishAddress = jt, this.publishPlots = bt, this.publishMarkers = dt, this.address = Sq, this.addressKey = Qq(Sq), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = nq.c, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Yq(this.placeTerrain), this.fullMap = new Yq(this.placeTerrain);
        const {
          origin: qt,
          size: Kt
        } = tt.area;
        this.logLocalScale = Math.log(Kt / 80), this.plots = {
          plots: (tt.city ? Vd() : []).map(((tt, jt) => {
            let {
              chunk: bt,
              facing: dt
            } = tt;
            return {
              plotId: jt + 1,
              chunkX: bt[0] - qt / td.e.VJ,
              chunkZ: bt[2] - qt / td.e.VJ,
              facing: dt,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(tt) {
        this.terrain = new zq(tt, this.map, this.plots.plots)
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
      setGoal(tt) {
        const {
          origin: jt,
          size: bt
        } = this.map.area;
        this.minimap.setGoal(tt && [(jt + bt - tt.x) / bt, (tt.z - jt) / bt])
      }
      RJ(tt) {
        const jt = [...this.plots.plots];
        for (const [Kt, Wt, Dt] of "plotsAll" === tt[0] ? tt[1] : [tt[1]]) {
          const tt = jt[Kt - 1];
          var bt;
          if (tt.state === Wt && tt.mine === Dt || (jt[Kt - 1] = {
              ...tt,
              state: Wt,
              mine: Dt
            }), tt.state !== Wt) null === (bt = this.terrain) || void 0 === bt || bt.forget(tt.chunkX, tt.chunkZ)
        }
        this.plots = {
          plots: jt,
          animate: "plotsOne" === tt[0]
        };
        const dt = jt.find((tt => tt.mine)),
          qt = this.map.area.origin / td.e.VJ;
        this.homeGate = dt ? function(tt, jt, bt) {
          const dt = tt[0] * bd,
            qt = tt[2] * bd,
            Kt = bd / 2 + .5;
          return "north" === jt ? [dt + Kt, qt - bt] : [dt + bd - Kt, qt + bd + bt]
        }([dt.chunkX + qt, 0, dt.chunkZ + qt], dt.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(tt) {
        this.markers = tt.map((tt => {
          const [jt, bt] = [this.toMapUnits(tt[2]), this.toMapUnits(tt[3])];
          return "mapPlace" === tt[0] ? {
            kind: "place",
            place: tt[1],
            x: jt,
            z: bt
          } : {
            kind: "npc",
            face: null === tt[1] ? "npc" : `npc_${tt[1]}`,
            x: jt,
            z: bt
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(tt) {
        tt !== this.fullMapOpen && (this.fullMapOpen = tt, this.fullMapZoom = nq.c, this.placeTerrain())
      }
      setFullMapZoom(tt) {
        this.fullMapZoom = tt
      }
      frame(tt, jt, bt) {
        if (!jt) return;
        const dt = Math.floor(jt[0]),
          qt = Math.floor(jt[1]),
          Kt = Math.floor(jt[2]),
          {
            origin: Wt,
            size: Dt
          } = this.map.area;
        if (dt !== this.block.x || qt !== this.block.y || Kt !== this.block.z) {
          dt === this.block.x && Kt === this.block.z || (this.terrain.focusOn(dt, Kt), this.address = aq(dt, Kt, tt.cameraHeading, this.address)), this.block = {
            x: dt,
            y: qt,
            z: Kt
          };
          const jt = this.map.city && (Qt = this.address, Ct = qt, Jt = this.inSewers, !(Ct >= (Jt ? -1 : -3)) && ("street" === Qt.kind || "junction" === Qt.kind || "tile" === Qt.kind && !Vq.has(Qt.district))),
            bt = Qq(this.address);
          bt === this.addressKey && jt === this.inSewers || (this.addressKey = bt, this.inSewers = jt, this.publishAddress(this.address))
        }
        var Qt, Ct, Jt;
        const Vt = performance.now(),
          pt = function(tt, jt, bt, dt) {
            return !tt || dt || "tile" === jt.kind && "quarry" === jt.district ? 1 : bt || "plot" !== jt.kind && "tile" !== jt.kind ? 0 : 1
          }(this.map.city, this.address, bt, this.inSewers);
        if (this.zoom !== pt) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const tt = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Vt - this.lastFrameMs) / 150);
          this.zoom += (pt - this.zoom) * (Number.isNaN(tt) ? 1 : tt), Math.abs(pt - this.zoom) < .002 && (this.zoom = pt)
        }
        this.lastFrameMs = Vt;
        const It = (Wt + Dt - jt[0]) / Dt,
          Tt = (jt[2] - Wt) / Dt,
          nt = tt.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: tt,
            x: jt,
            y: bt
          } = this.fullMapZoom;
          this.fullMap.write(It, Tt, nt, jt, bt, tt, 0)
        } else if (this.isMapShown()) {
          const tt = Math.exp(this.zoom * this.logLocalScale),
            jt = It + (.5 - It) * this.zoom - It * tt,
            bt = Tt + (.5 - Tt) * this.zoom - Tt * tt;
          this.minimap.write(It, Tt, nt, jt, bt, tt, this.zoom)
        }
      }
      toMapUnits(tt) {
        return (tt - this.map.area.origin) / td.e.VJ
      }
    }
    const Hq = Wd / td.e.VJ,
      cq = `matrix(-1 0 0 1 ${Hq} 0)`,
      sq = .08,
      mq = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      eq = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Uq = {
        quarry: pd.mining,
        industry: pd.demolition,
        market: pd.market,
        lumberMill: pd.woodcutting,
        farm: pd.farming,
        dealership: "Light Blue Car"
      },
      Gq = {
        drillBay: pd.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: pd.demolition,
        farmField: pd.farming,
        woods: pd.woodcutting
      },
      xq = Qd.flatMap(((tt, jt) => tt.map(((tt, bt) => ({
        tile: tt,
        x: 1 + 3 * bt,
        z: 1 + 3 * jt
      }))))),
      hq = xq.flatMap((tt => {
        let {
          tile: jt,
          x: bt,
          z: dt
        } = tt;
        return "residential" === jt.kind ? [] : [{
          tile: jt,
          x: bt,
          z: dt
        }]
      })),
      Zq = xq.flatMap((tt => {
        let {
          tile: jt,
          x: bt,
          z: dt
        } = tt;
        return "residential" === jt.kind ? [{
          name: jt.name,
          x: bt,
          z: dt
        }] : []
      })),
      Pq = [...dq.eastWest, ...dq.northSouth],
      uq = {
        "--greenville-sewers-fog": 32 / (2 * Wd) * 100 + "%"
      },
      gq = {
        "--greenville-map-tile": 2 / Hq * 100 + "cqw"
      };

    function Xq(tt, jt) {
      return {
        left: (Hq - tt) / Hq * 100 + "%",
        top: jt / Hq * 100 + "%"
      }
    }

    function Eq(tt) {
      let {
        axis: jt,
        line: bt
      } = tt;
      const dt = .3,
        qt = 3 * bt + dt,
        Kt = Hq - .6;
      return "eastWest" === jt ? {
        x: dt,
        y: qt,
        width: Kt,
        height: .4
      } : {
        x: qt,
        y: dt,
        width: .4,
        height: Kt
      }
    }

    function Fq(tt) {
      let {
        controller: jt,
        full: bt = !1
      } = tt;
      const dt = bt ? jt.fullMap : jt.minimap;
      (0, Bt.j)(vq, null), (0, Bt.j)(Nq, null);
      const qt = jt.isInSewers(),
        {
          plots: Kt,
          animate: Wt
        } = jt.getPlots(),
        {
          city: Dt
        } = jt.map;
      return (0, Ot.jsxs)("div", {
        className: it()("GreenvilleNavMap", {
          Full: bt,
          Sewers: qt
        }),
        style: bt ? gq : void 0,
        children: [(0, Ot.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: dt.mountWorld,
          children: (0, Ot.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Dt && (0, Ot.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Hq} ${Hq}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Ot.jsxs)("g", {
                transform: cq,
                children: [(0, Ot.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Hq,
                  height: Hq
                }), Pq.map((tt => (0, Ot.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Eq(tt)
                }, tt.name))), hq.map((tt => {
                  let {
                    tile: jt,
                    x: bt,
                    z: dt
                  } = tt;
                  return (0, Ot.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": jt.district,
                    x: bt,
                    y: dt,
                    width: 2,
                    height: 2
                  }, jt.district)
                })), Kt.map((tt => (0, Ot.jsx)(kq, {
                  plot: tt,
                  animate: Wt
                }, tt.plotId)))]
              })
            }), (0, Ot.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: dt.mountTerrain
            }), Dt && (0, Ot.jsxs)(Ot.Fragment, {
              children: [(0, Ot.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Hq} ${Hq}`,
                preserveAspectRatio: "none",
                children: (0, Ot.jsx)("g", {
                  transform: cq,
                  children: Kt.map((tt => (0, Ot.jsx)("rect", {
                    className: it()("GreenvilleNavLot", {
                      Vacant: "vacant" === tt.state,
                      Loading: "loading" === tt.state,
                      Mine: tt.mine
                    }),
                    x: tt.chunkX + sq,
                    y: tt.chunkZ + sq,
                    width: .84,
                    height: .84
                  }, tt.plotId)))
                })
              }), qt && (0, Ot.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Iq,
                alt: "",
                draggable: !1
              }), hq.map((tt => {
                let {
                  tile: jt,
                  x: bt,
                  z: dt
                } = tt;
                const qt = Uq[jt.district];
                return qt && (0, Ot.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Xq(bt + 1, dt + 1),
                  children: (0, Ot.jsx)(lt.d, {
                    itemName: qt,
                    amount: 0
                  })
                }, jt.district)
              })), bt && (0, Ot.jsx)(yq, {}), (0, Ot.jsx)(Lq, {
                controller: jt
              })]
            }), (0, Ot.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: dt.mountArrow,
              children: [qt && (0, Ot.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: uq
              }), (0, Ot.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Ot.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Ot.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Kt.map((tt => tt.mine && (0, Ot.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Xq(tt.chunkX + .5, tt.chunkZ + ("north" === tt.facing ? 0 : 1)),
              children: (0, Ot.jsx)(Wj.d, {
                name: "house"
              })
            }, tt.plotId)))]
          })
        }), !bt && (0, Ot.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: jt.minimap.mountGoal,
          children: (0, Ot.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Ot.jsx)(Wj.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function yq() {
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [hq.map((tt => {
          let {
            tile: jt,
            x: bt,
            z: dt
          } = tt;
          return (0, Ot.jsx)("span", {
            className: it()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: jt.district in Uq
            }),
            style: Xq(bt + 1, dt + 1),
            children: Cd[jt.district]
          }, jt.district)
        })), Zq.map((tt => {
          let {
            name: jt,
            x: bt,
            z: dt
          } = tt;
          return (0, Ot.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Xq(bt + 1, dt + 1),
            children: jt
          }, jt)
        }))]
      })
    }

    function Lq(tt) {
      let {
        controller: jt
      } = tt;
      return (0, Bt.j)(Oq, null), (0, Ot.jsx)(Ot.Fragment, {
        children: jt.getMarkers().map(((tt, jt) => (0, Ot.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Xq(tt.x, tt.z),
          children: ["npc" === tt.kind && (0, Ot.jsx)(Tq.c, {
            icon: tt.face
          }), "place" === tt.kind && (0, Ot.jsx)(lt.d, {
            itemName: Gq[tt.place],
            amount: 0
          })]
        }, jt)))
      })
    }
    const kq = (0, Qt.memo)((function(tt) {
      let {
        plot: jt,
        animate: bt
      } = tt;
      const dt = (0, Qt.useRef)(null),
        qt = (0, Qt.useRef)(jt.state),
        Kt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        var tt;
        const Wt = qt.current;
        qt.current = jt.state, Wt !== jt.state && (null === (tt = Kt.current) || void 0 === tt || tt.cancel(), bt && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && ("built" === jt.state ? Kt.current = dt.current.animate(mq, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === jt.state && (Kt.current = dt.current.animate(eq, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [jt.state]), (0, Qt.useEffect)((() => () => {
        var tt;
        null === (tt = Kt.current) || void 0 === tt || tt.cancel()
      }), []), (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: jt.chunkX + sq,
          y: jt.chunkZ + sq,
          width: .84,
          height: .84
        }), (0, Ot.jsx)("rect", {
          ref: dt,
          className: it()("GreenvilleNavPlotRoof", {
            Loading: "loading" === jt.state,
            Built: "built" === jt.state,
            Mine: jt.mine
          }),
          x: jt.chunkX + sq,
          y: jt.chunkZ + sq,
          width: .84,
          height: .84
        })]
      })
    }));

    function fq(tt) {
      let {
        controller: jt,
        nav: bt
      } = tt;
      const dt = (0, Bt.j)(kd, jt.getView()),
        {
          t: qt
        } = (0, Nt.J)(),
        Kt = (0, Qt.useRef)(null);
      return (0, Ot.jsx)(Ij, {
        open: dt.open,
        onDismiss: jt.dismiss,
        title: qt("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Ot.jsxs)("div", {
          ref: Kt,
          className: "GreenvilleMapFrame",
          children: [(0, Ot.jsx)(Fq, {
            controller: bt,
            full: !0
          }), (0, Ot.jsx)(wq, {
            frame: Kt,
            nav: bt
          })]
        })
      })
    }

    function wq(tt) {
      let {
        frame: jt,
        nav: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)(), qt = (0, tq.e)(jt, !0, "", 1);
      return (0, Qt.useEffect)((() => {
        bt.setFullMapZoom(qt.view)
      }), [bt, qt.view]), (0, Ot.jsx)(Ad.e, {
        zoom: qt,
        zoomInLabel: dt("greenvilleGame:mapZoomIn"),
        zoomOutLabel: dt("greenvilleGame:mapZoomOut")
      })
    }
    var Aq = bt(2110),
      tK = bt(1563);

    function jK(tt) {
      let {
        controller: jt,
        onOpen: bt
      } = tt;
      const [dt, qt] = (0, Qt.useState)((() => jt.isMapShown()));
      (0, Bt.g)(Nq, (() => {
        qt(jt.isMapShown())
      }));
      const Kt = (0, ut.e)(),
        {
          isTouchScreen: Wt
        } = (0, Rt.m)(["isTouchScreen"]),
        {
          t: Dt
        } = (0, Nt.J)(),
        [Ct, Jt] = (0, Qt.useState)(null);
      return function(tt) {
        (0, Qt.useLayoutEffect)((() => {
          if (!tt) return;
          const jt = tt.closest(".GreenvilleHudColumnStack"),
            bt = new ResizeObserver((() => {
              tt.offsetWidth > 0 && jt.style.setProperty("--greenville-map-width", `${tt.offsetWidth}px`)
            }));
          return bt.observe(tt), () => {
            bt.disconnect()
          }
        }), [tt])
      }(Ct), (0, Ot.jsx)("div", {
        className: it()("GreenvilleNavRoom", {
          Hidden: Kt || !dt
        }),
        children: (0, Ot.jsxs)("button", {
          ref: Jt,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Dt("greenvilleGame:map"),
          ...(0, tK.e)(bt, "pointerup"),
          onMouseDown: tt => {
            tt.preventDefault()
          },
          children: [(0, Ot.jsx)(Fq, {
            controller: jt
          }), (0, Ot.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Wt && (0, Ot.jsx)(Wj.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Wt && (0, Ot.jsx)(Aq.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const bK = bt.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      dK = bt.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      qK = {
        area: Jq,
        imageUrl: bK,
        city: !0
      },
      KK = {
        area: pq,
        imageUrl: dK,
        city: !1
      };

    function WK(tt) {
      return tt >= 75 ? "face-smile" : tt >= 50 ? "face-diagonal-mouth" : tt >= 25 ? "face-worried" : "face-dizzy"
    }

    function DK(tt) {
      const jt = Math.round(tt);
      return `${jt>0?"+":""}${jt}%`
    }

    function aK(tt) {
      let {
        controller: jt
      } = tt;
      (0, Bt.j)(Lb, null);
      const bt = jt.getMood();
      return bt ? (0, Ot.jsx)(zt.f, {
        placement: "statBars",
        children: (0, Ot.jsx)(QK, {
          mood: bt
        })
      }) : null
    }

    function QK(tt) {
      let {
        mood: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)(), dt = function(tt) {
        const [, jt] = (0, Qt.useState)(0);
        return (0, Qt.useEffect)((() => {
          const bt = tt - performance.now();
          if (bt <= 0) return;
          const dt = window.setTimeout((() => {
            jt((tt => tt + 1))
          }), bt);
          return () => {
            window.clearTimeout(dt)
          }
        }), [tt]), tt > performance.now()
      }(jt.restedEndsAt), {
        energy: qt,
        breakEvenEnergy: Kt,
        luckPercent: Wt
      } = jt, Dt = null !== Wt && void 0 !== Wt ? Wt : jt.earningsPercent;
      return (0, Ot.jsxs)("div", {
        className: it()("GreenvilleMoodChip", {
          Exhausted: qt < 25,
          Rested: dt,
          Tired: !dt && qt < Kt && qt >= 25,
          Drained: !dt && qt < 25
        }),
        role: "img",
        "aria-label": bt("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(qt)
        }),
        children: [(0, Ot.jsx)(Wj.d, {
          name: WK(qt),
          className: "GreenvilleMoodChipFace"
        }), dt && (0, Ot.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: bt("greenvilleGame:moodRestedGlyph")
        }), (0, Ot.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Kt}%`
          },
          children: [(0, Ot.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Ot.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,qt))/100})`
              }
            })
          }), (0, Ot.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Wt && (0, Ot.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Ot.jsx)(lt.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Ot.jsxs)("span", {
          className: it()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Dt) > 0,
            Negative: Math.round(Dt) < 0
          }),
          children: [null !== Wt && (0, Ot.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: bt("greenvilleGame:luck")
          }), DK(Dt)]
        }), jt.adBoosted && (0, Ot.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Ot.jsx)(Wj.d, {
            name: "bolt"
          })
        })]
      })
    }

    function CK(tt) {
      let {
        controller: jt
      } = tt;
      (0, Bt.j)(yb, null);
      const bt = jt.getPlace();
      return "hudHome" !== (null === bt || void 0 === bt ? void 0 : bt.kind) || null === bt.runStartedAt ? null : (0, Ot.jsx)(JK, {
        startedAt: bt.runStartedAt
      })
    }

    function JK(tt) {
      let {
        startedAt: jt
      } = tt;
      const bt = Math.max(0, Math.floor(-(0, md.e)(jt)));
      return (0, Ot.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Ot.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(bt / 60), ":", String(bt % 60).padStart(2, "0")]
        })
      })
    }
    const VK = "greenvilleSmugglerView",
      pK = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        rotatesAtMs: 0,
        pending: !1,
        status: null,
        boughtSlot: null,
        boughtCount: 0
      };
    class IK extends bj {
      constructor(tt, jt, bt, dt, qt) {
        super(pK, tt, jt), this.onBought = qt, this.purchases = void 0, this.day = 0, this.buy = tt => {
          const jt = this.getView();
          !jt.open || jt.pending || jt.soldOutSlots.includes(tt) || (this.purchases.push([this.day, tt]), this.set({
            ...jt,
            pending: !0
          }))
        }, this.syncPending = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            pending: !this.purchases.TJ()
          })
        }, this.purchases = new tj(dt, (tt => {
          let [jt, dt] = tt;
          bt(jt, dt)
        }), this.syncPending)
      }
      RJ(tt) {
        if ("close" === tt[0]) return void this.close();
        const [, jt, bt, dt, qt, Kt] = tt;
        null !== Kt && this.purchases.takeAnswer();
        const Wt = this.getView();
        if (null !== Kt && !Wt.open) return;
        this.day = jt;
        const [Dt, Qt] = null !== Kt && void 0 !== Kt ? Kt : [null, null], Ct = {
          open: !0,
          deals: bt,
          soldOutSlots: qt,
          rotatesAtMs: Date.now() + dt,
          pending: !this.purchases.TJ(),
          status: this.getStatus(Dt, Qt),
          boughtSlot: Dt,
          boughtCount: Wt.boughtCount + (null === Dt ? 0 : 1)
        };
        null === Kt ? this.show(Ct) : this.set(Ct), null !== Dt && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
      getStatus(tt, jt) {
        return null !== tt ? {
          tone: "bought",
          key: "greenvilleGame:smugglerBought"
        } : null === jt ? null : {
          tone: "refused",
          key: jt
        }
      }
    }
    var TK = bt(40157);
    const nK = {
      title: "greenvilleGame:smugglerTitle",
      intro: "greenvilleGame:smugglerIntro",
      buy: "greenvilleGame:smugglerBuy",
      justBought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut",
      amount: "greenvilleGame:smugglerAmount",
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function oK(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Bt.j)(VK, jt.getView()),
        dt = Ft(),
        {
          t: qt
        } = (0, Nt.J)();
      return (0, Ot.jsx)(TK.c, {
        keys: nK,
        open: bt.open,
        onDismiss: jt.dismiss,
        wallet: [{
          itemName: Et,
          amount: dt
        }],
        deals: bt.deals.map(((tt, jt) => {
          let [qt, Kt, Wt] = tt;
          return {
            slot: jt,
            itemName: qt,
            displayName: (0, Ot.jsx)(Vj, {
              item: qt
            }),
            enchantmentTier: null,
            amount: Kt,
            prices: [{
              itemName: Et,
              amount: Wt,
              owned: dt
            }],
            soldOut: bt.soldOutSlots.includes(jt),
            justBought: bt.boughtSlot === jt
          }
        })),
        rotatesAtMs: bt.rotatesAtMs,
        status: null === bt.status ? null : {
          tone: bt.status.tone,
          text: qt(bt.status.key)
        },
        pending: bt.pending,
        boughtCount: bt.boughtCount,
        onBuy: jt.buy
      })
    }
    const rK = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      iK = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function RK(tt) {
      return tt ? `${tt.number}|${tt.street.name}` : ""
    }

    function zK(tt) {
      let {
        address: jt,
        large: bt,
        rootRef: dt
      } = tt;
      const qt = function(tt) {
          switch (tt.kind) {
            case "junction":
              return [{
                street: tt.along,
                number: null
              }, {
                street: tt.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: tt.street,
                number: tt.number
              }, null];
            case "street":
              return [{
                street: tt.street,
                number: tt.block
              }, null]
          }
        }(jt),
        Kt = bt && "plot" === jt.kind ? jt.neighbourhood : null,
        Wt = (0, Qt.useRef)(null),
        Dt = (0, Qt.useRef)(null),
        Ct = (0, Qt.useRef)(qt),
        Jt = (0, Qt.useRef)({
          large: bt,
          top: 0,
          height: 0
        }),
        Vt = (0, Qt.useRef)([]),
        pt = (0, Qt.useRef)(null);
      (0, Qt.useLayoutEffect)((() => {
        const tt = Ct.current;
        if (Ct.current = qt, window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const jt = [];
        if (RK(tt[0]) !== RK(qt[0]) && jt.push(Wt.current.animate(rK, {
            duration: 180,
            easing: "ease-out"
          })), qt[1] && !tt[1] && jt.push(Dt.current.animate(iK, {
            duration: 220,
            easing: "ease-out"
          })), jt.length > 0) {
          for (const tt of Vt.current) tt.cancel();
          Vt.current = jt
        }
      }), [RK(qt[0]), RK(qt[1])]), (0, Qt.useLayoutEffect)((() => {
        var tt;
        const jt = dt.current,
          qt = Jt.current;
        Jt.current = {
          large: bt,
          top: jt.offsetTop,
          height: jt.offsetHeight
        }, qt.large === bt || 0 === qt.height || 0 === jt.offsetHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (tt = pt.current) || void 0 === tt || tt.cancel(), pt.current = jt.animate([{
          transform: `translateY(${qt.top-jt.offsetTop}px) scale(${qt.height/jt.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [bt, Kt, RK(qt[0]), RK(qt[1])]), (0, Qt.useEffect)((() => {
        const tt = dt.current,
          jt = new ResizeObserver((() => {
            Jt.current = {
              ...Jt.current,
              top: tt.offsetTop,
              height: tt.offsetHeight
            }
          }));
        return jt.observe(tt.parentElement), () => {
          var tt;
          jt.disconnect();
          for (const jt of Vt.current) jt.cancel();
          null === (tt = pt.current) || void 0 === tt || tt.cancel()
        }
      }), [dt]);
      const [It, Tt] = qt;
      return (0, Ot.jsxs)("div", {
        ref: dt,
        className: it()("GreenvilleNavSign", {
          Large: bt
        }),
        children: [(0, Ot.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Kt && (0, Ot.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Kt
          }), (0, Ot.jsx)(lK, {
            blade: It,
            textRef: Wt
          })]
        }), Tt && (0, Ot.jsx)("div", {
          ref: Dt,
          className: "GreenvilleNavBlade",
          children: (0, Ot.jsx)(lK, {
            blade: Tt
          })
        })]
      })
    }

    function lK(tt) {
      let {
        blade: jt,
        textRef: bt
      } = tt;
      return (0, Ot.jsxs)("span", {
        ref: bt,
        className: "GreenvilleNavBladeText",
        children: [null !== jt.number && (0, Ot.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: jt.number
        }), (0, Ot.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [jt.street.shortName, " ", (0, Ot.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: jt.street.suffix
          })]
        })]
      })
    }
    const BK = "4rem",
      YK = `translateY(${BK}) scale(1.4)`,
      NK = [{
        transform: YK,
        opacity: 0
      }, {
        transform: YK,
        opacity: 1,
        offset: .12
      }, {
        transform: YK,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      vK = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function OK(tt) {
      var jt;
      let {
        controller: bt,
        nav: dt
      } = tt;
      (0, Bt.j)(yb, null), (0, Bt.j)(Nq, null);
      const {
        t: qt
      } = (0, Nt.J)(), Kt = (0, ut.e)(), Wt = (0, Qt.useRef)(null), Dt = (0, Qt.useRef)(null), Ct = (0, Qt.useRef)(null), Jt = (0, Qt.useRef)(null), Vt = (0, Qt.useRef)(null), pt = (0, Qt.useRef)(null), It = (0, hj.g)("hiddenPlayerNames"), Tt = bt.getPlace(), nt = dt.getAddress(), ot = dt.isInSewers(), rt = Tt && function(tt, jt, bt, dt, qt) {
        if (dt) return {
          key: "sewers",
          name: tt("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (jt.kind) {
          case "hudTown":
            return "city" !== jt.place ? {
              key: jt.place,
              name: tt(`greenvilleGame:${jt.place}`),
              eyebrow: null
            } : "tile" === bt.kind ? {
              key: `place|${Cd[bt.district]}`,
              name: Cd[bt.district],
              eyebrow: null
            } : "outside" === bt.kind ? {
              key: "city|outside",
              name: tt("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const bt = Td(tt, jt.place);
            return {
              key: `place|${bt}`,
              name: bt,
              eyebrow: null
            }
          }
          case "hudHome": {
            const bt = jt.isOwner ? tt("greenvilleGame:placeYourHouse") : tt("greenvilleGame:homePlayersHouse", {
                player: (0, Ab.g)(jt.ownerName, qt)
              }),
              dt = `home|${jt.ownerName}|${jt.houseName}`;
            return null === jt.houseName ? {
              key: dt,
              name: bt,
              eyebrow: null
            } : {
              key: dt,
              name: jt.houseName,
              eyebrow: bt
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: tt("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(qt, Tt, nt, ot, It), it = rt ? rt.key : null;
      if ((0, Qt.useLayoutEffect)((() => {
          var tt, jt, bt, dt;
          if (null === it) return null === (bt = Jt.current) || void 0 === bt || bt.cancel(), void(null === (dt = Vt.current) || void 0 === dt || dt.cancel());
          if (Wt.current === it) return;
          if (Wt.current = it, Kt) return;
          const qt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          null === (tt = Jt.current) || void 0 === tt || tt.cancel(), Jt.current = Dt.current.animate(qt ? vK : NK, {
            duration: qt ? 400 : 2200
          }), null === (jt = Vt.current) || void 0 === jt || jt.cancel(), !qt && Ct.current && (Vt.current = Ct.current.animate(function(tt) {
            const jt = `0 calc(${BK} + ${(1.4-1)*tt}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: jt,
              offset: .12
            }, {
              translate: jt,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(Dt.current.offsetHeight), {
            duration: 2200
          }))
        }), [it]), (0, Qt.useEffect)((() => () => {
          var tt, jt;
          null === (tt = Jt.current) || void 0 === tt || tt.cancel(), null === (jt = Vt.current) || void 0 === jt || jt.cancel()
        }), []), !Tt) return null;
      let Rt = "outside" === nt.kind || ot ? null : nt;
      return !rt || "plot" !== nt.kind && "tile" !== nt.kind ? rt && Rt && (null === (jt = pt.current) || void 0 === jt ? void 0 : jt.key) === rt.key && (Rt = pt.current.address) : pt.current = {
        key: rt.key,
        address: nt
      }, (0, Ot.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [rt && (0, Ot.jsx)(SK, {
          title: rt,
          tagRef: Dt,
          job: ot || "hudJob" !== Tt.kind ? null : Tt,
          home: ot || "hudHome" !== Tt.kind ? null : Tt,
          sewers: ot
        }), Rt && (0, Ot.jsx)(zK, {
          address: Rt,
          large: !rt,
          rootRef: Ct
        })]
      })
    }

    function SK(tt) {
      let {
        title: jt,
        tagRef: bt,
        job: dt,
        home: qt,
        sewers: Kt
      } = tt;
      return (0, Ot.jsxs)("div", {
        ref: bt,
        className: it()("GreenvillePlaceTag", {
          Sewers: Kt
        }),
        role: "status",
        children: [null !== jt.eyebrow && (0, Ot.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: jt.eyebrow
        }), (0, Ot.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: jt.name
        }), dt && (0, Ot.jsx)(MK, {
          job: dt
        }), qt && (0, Ot.jsx)(cK, {
          home: qt
        })]
      })
    }

    function MK(tt) {
      let {
        job: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)(), {
        level: dt,
        expInto: qt,
        expNeeded: Kt
      } = jt, Wt = 0 === Kt;
      return (0, Ot.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Ot.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Ot.jsx)(lt.d, {
            itemName: pd[jt.job],
            amount: 0
          })
        }), (0, Ot.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: bt("greenvilleGame:levelShort", {
            level: dt
          })
        }), (0, Ot.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Wt ? 100 : Math.round(qt / Kt * 100),
          children: (0, Ot.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Wt?1:Math.min(1,qt/Kt)})`
            }
          })
        }), !Wt && (0, Ot.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Zt.g)(qt), "/", (0, Zt.g)(Kt)]
        }), Wt && (0, Ot.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: bt("greenvilleGame:levelMax")
        }), null !== jt.status && (0, Ot.jsx)(HK, {
          status: jt.status
        })]
      })
    }

    function HK(tt) {
      let {
        status: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)();
      switch (jt.kind) {
        case "hudTier":
          return (0, Ot.jsxs)("span", {
            className: it()("GreenvillePlaceChip", {
              Locked: jt.locked
            }),
            children: [jt.locked && (0, Ot.jsx)(Wj.d, {
              name: "lock"
            }), bt(`greenvilleGame:${jt.tierKey}`)]
          });
        case "hudBay":
          return (0, Ot.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [bt("greenvilleGame:demolitionBayObject", {
              material: bt(`greenvilleGame:${jt.materialKey}`),
              object: bt(`greenvilleGame:${jt.objectKey}`)
            }), (0, Ot.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Ot.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${jt.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Ot.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: bt("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Ot.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: bt("greenvilleGame:farmGoldenChance", {
              percent: jt.goldenPercent
            })
          })
      }
    }

    function cK(tt) {
      let {
        home: jt
      } = tt;
      const {
        t: bt
      } = (0, Nt.J)();
      return jt.pvp || jt.parkour || !jt.visitorsAllowed ? (0, Ot.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [jt.pvp && (0, Ot.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: bt("greenvilleGame:houseChipPvp")
        }), jt.parkour && (0, Ot.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: bt("greenvilleGame:houseChipParkour")
        }), !jt.visitorsAllowed && (0, Ot.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Ot.jsx)(Wj.d, {
            name: "lock"
          }), bt("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const sK = "greenvilleTutorialView",
      mK = "target",
      eK = "home",
      UK = `${Dt}go`,
      GK = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function xK(tt) {
      return null === tt ? "" : "jobs" === tt.kind ? tt.kind : `${tt.owner}|${tt.lineKey}|${tt.action}`
    }
    class hK {
      constructor(tt, jt, bt, dt, qt, Kt) {
        this.markers = tt, this.kC = jt, this.send = bt, this.pacer = dt, this.celebrate = qt, this.nav = Kt, this.view = GK, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = () => {
          this.press(UK)
        }, this.goTo = tt => {
          this.waiting = this.waiting.filter((tt => {
            let {
              command: jt
            } = tt;
            return !jt.startsWith(`${UK} `)
          })), this.press(`${UK} ${tt}`)
        }, this.skip = tt => {
          this.press(`${Dt}skip ${tt}`)
        }, this.ap = tt => {
          const jt = this.view.picker;
          null === jt || jt.movingIn || tt === this.picks.getLatest() || (this.picks.pushLatest(tt), this.set({
            ...this.view,
            picker: {
              ...jt,
              selected: this.picks.getLatest()
            }
          }))
        }, this.moveIn = () => {
          const tt = this.view.picker;
          null === tt || tt.movingIn || (this.queue({
            command: `${Dt}movein`,
            picker: !0
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, 15e3), this.set({
            ...this.view,
            picker: {
              ...tt,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const tt = this.view.picker;
          null !== tt && this.set({
            ...this.view,
            picker: {
              ...tt,
              selected: this.picks.getLatest()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const tt = this.view.picker;
          null !== tt && void 0 !== tt && tt.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...tt,
              selected: this.picks.getLatest(),
              movingIn: !1
            }
          }))
        }, this.flush = () => {
          if (!this.flushing) {
            for (this.flushing = !0; this.waiting.length > 0 && this.pacer.tryStart();) this.send(this.waiting.shift().command);
            this.flushing = !1
          }
        }, this.picks = new jj("", dt, (tt => {
          bt(`${Dt}try ${tt}`)
        }), this.showLatestPick), this.unsubscribePacer = dt.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      RJ(tt) {
        switch (tt[0]) {
          case "tutCard": {
            const [, jt, bt, dt, qt, Kt, Wt, Dt, Qt] = tt;
            this.setCard({
              kind: "step",
              owner: jt,
              lineKey: bt,
              byDevice: dt,
              count: qt,
              goal: Kt,
              action: Wt,
              target: Dt && {
                x: Dt[0],
                y: Dt[1],
                z: Dt[2],
                labelKey: Dt[3]
              },
              skippable: Qt
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: tt[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var jt;
            const [, bt, dt, qt] = tt, Kt = this.view.picker;
            qt && this.picks.takeAnswer(), this.picks.confirm(dt), this.set({
              ...this.view,
              picker: {
                houses: bt.map((tt => {
                  let [jt, bt, dt] = tt;
                  return {
                    schemName: jt,
                    icon: bt,
                    titleKey: dt
                  }
                })),
                selected: this.picks.getLatest(),
                movingIn: null !== (jt = null === Kt || void 0 === Kt ? void 0 : Kt.movingIn) && void 0 !== jt && jt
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
            this.celebrate(tt[1], tt[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: tt[1]
            })
        }
      }
      getTarget() {
        const tt = this.view.card;
        return "step" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const tt = this.nav.getHomeGate(),
          jt = this.getTarget();
        return null === tt || jt && Math.hypot(jt.x - tt[0], jt.z - tt[1]) < 12 ? null : tt
      }
      frame(tt, jt) {
        if (this.markers.setRender(tt), !this.markers.hasMarkers()) return;
        const bt = this.getTarget();
        bt && this.markers.update(mK, bt.x, bt.y + 1, bt.z, jt);
        const dt = jt && this.getShownHome();
        dt && this.markers.update(eK, dt[0], 2, dt[1], jt)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
      }
      setCard(tt) {
        xK(tt) !== xK(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((tt => {
          let {
            picker: jt
          } = tt;
          return jt
        }))), this.set({
          ...this.view,
          card: tt
        });
        const jt = this.getTarget();
        this.nav.setGoal(jt && {
          x: jt.x,
          z: jt.z
        })
      }
      set(tt) {
        this.view = tt, this.kC(tt)
      }
      press(tt) {
        const jt = this.waiting.some((jt => jt.command === tt));
        this.pressed.has(tt) || jt || (this.pressed.set(tt, setTimeout((() => {
          this.pressed.delete(tt)
        }), 3e3)), this.queue({
          command: tt,
          picker: !1
        }))
      }
      forgetPresses() {
        for (const tt of this.pressed.values()) clearTimeout(tt);
        this.pressed.clear()
      }
      queue(tt) {
        this.waiting.push(tt), this.flush()
      }
      dropPickerPresses() {
        this.picks.clear(), this.waiting = this.waiting.filter((tt => {
          let {
            picker: jt
          } = tt;
          return !jt
        })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
    }
    const ZK = "GreenvilleHousePickerTitle";

    function PK() {}

    function uK(tt) {
      let {
        controller: jt
      } = tt;
      (0, Bt.j)(sK, null);
      const bt = jt.getView().picker;
      return (0, Ot.jsx)(Jj.b, {
        show: null !== bt,
        forcePointerUnlock: null !== bt,
        close: PK,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== bt && (0, Ot.jsx)(gK, {
          picker: bt,
          controller: jt
        })
      })
    }

    function gK(tt) {
      let {
        picker: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": ZK,
        children: [(0, Ot.jsx)("h2", {
          id: ZK,
          className: "GreenvilleHousePickerTitle",
          children: dt("greenvilleGame:tutPickerTitle")
        }), (0, Ot.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: jt.houses.map((tt => {
            let {
              schemName: qt,
              icon: Kt,
              titleKey: Wt
            } = tt;
            const Dt = qt === jt.selected;
            return (0, Ot.jsxs)("button", {
              type: "button",
              className: it()("GreenvilleHousePickerHouse", {
                Selected: Dt
              }),
              "aria-pressed": Dt,
              disabled: jt.movingIn,
              "data-pad-default-focus": Dt || void 0,
              onClick: () => {
                bt.ap(qt)
              },
              children: [(0, Ot.jsx)("img", {
                src: `/textures/games/greenville/${Kt}`,
                alt: "",
                draggable: !1
              }), (0, Ot.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: dt(`greenvilleGame:${Wt}`)
              })]
            }, qt)
          }))
        }), (0, Ot.jsx)(Dj.q, {
          className: "GreenvilleHousePickerMoveIn",
          loading: jt.movingIn,
          onClick: bt.moveIn,
          children: dt("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var XK = bt(39957);
    const EK = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function FK(tt) {
      let {
        controller: jt,
        hud: bt
      } = tt;
      (0, Bt.j)(sK, null);
      const dt = jt.getView().card;
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: ["step" === (null === dt || void 0 === dt ? void 0 : dt.kind) && (0, Ot.jsx)(yK, {
          card: dt,
          controller: jt,
          hud: bt
        }), "jobs" === (null === dt || void 0 === dt ? void 0 : dt.kind) && (0, Ot.jsx)(LK, {
          card: dt,
          controller: jt
        })]
      })
    }

    function yK(tt) {
      let {
        card: jt,
        controller: bt,
        hud: dt
      } = tt;
      const {
        t: qt
      } = (0, Nt.J)(), {
        isTouchScreen: Kt
      } = (0, Rt.m)(["isTouchScreen"]);
      (0, Bt.j)(yb, null);
      const Wt = dt.getPlace(),
        Dt = "hudJob" === (null === Wt || void 0 === Wt ? void 0 : Wt.kind) && "quarry" === Wt.place,
        Qt = qt(`greenvilleGame:${jt.lineKey}${jt.byDevice&&Kt?"Touch":""}`, {
          count: (0, Zt.g)(jt.count),
          goal: (0, Zt.g)(jt.goal),
          target: jt.target && qt(jt.target.labelKey)
        }),
        Ct = jt.goal > 0,
        Jt = "go" === jt.action && (0, Ot.jsxs)(Dj.q, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: bt.go,
          children: [qt("greenvilleGame:tutGo"), !Kt && !Dt && (0, Ot.jsx)(Aq.c, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, Ot.jsxs)(fK, {
        heading: (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Qt
          }), Ct && (0, Ot.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Zt.g)(Math.min(jt.count, jt.goal)), "/", (0, Zt.g)(jt.goal)]
          })]
        }),
        compactAction: Jt,
        children: [Ct && (0, Ot.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Ot.jsx)("span", {
            style: {
              width: `${Math.min(100,100*jt.count/jt.goal)}%`
            }
          })
        }), (Jt || jt.skippable) && (0, Ot.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [Jt, jt.skippable && (0, Ot.jsx)(kK, {
            owner: jt.owner,
            controller: bt
          })]
        })]
      })
    }

    function LK(tt) {
      let {
        card: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return (0, Ot.jsxs)(fK, {
        heading: (0, Ot.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: dt("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, Ot.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: jt.places.map((tt => (0, Ot.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Ot.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Ot.jsx)(lt.d, {
                itemName: pd[EK[tt]],
                amount: 0
              })
            }), (0, Ot.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Td(dt, tt)
            }), (0, Ot.jsx)(Dj.q, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                bt.goTo(tt)
              },
              children: dt("greenvilleGame:tutGo")
            })]
          }, tt)))
        }), (0, Ot.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, Ot.jsx)(kK, {
            owner: "guide",
            controller: bt
          })
        })]
      })
    }

    function kK(tt) {
      let {
        owner: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Nt.J)();
      return (0, Ot.jsx)(Dj.j, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          bt.skip(jt)
        },
        children: dt("guide" === jt ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function fK(tt) {
      let {
        heading: jt,
        compactAction: bt,
        children: dt
      } = tt;
      const qt = (0, XK.h)(),
        [Kt, Wt] = (0, Qt.useState)(!1),
        Dt = qt && !Kt;
      return (0, Ot.jsxs)("div", {
        className: it()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: Dt
        }),
        children: [(0, Ot.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [qt && (0, Ot.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": Kt,
            ...(0, tK.e)((() => {
              Wt(!Kt)
            }), "pointerup"),
            children: [jt, (0, Ot.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: Kt ? "\u25b4" : "\u25be"
            })]
          }), !qt && jt, Dt && bt]
        }), !Dt && dt]
      })
    }

    function wK(tt) {
      let {
        controller: jt
      } = tt;
      (0, Bt.j)(sK, null), (0, Bt.j)(vq, null);
      const {
        isTouchScreen: bt
      } = (0, Rt.m)(["isTouchScreen"]), {
        t: dt
      } = (0, Nt.J)(), qt = jt.getTarget(), Kt = jt.getShownHome();
      return null === qt && null === Kt ? null : (0, Ot.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== qt && (0, Ot.jsx)(Ed, {
          bind: jt.markers.bindMarker(mK),
          house: !0,
          label: dt(qt.labelKey),
          extra: bt && (0, Ot.jsx)(Wj.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Ot.jsx)(Wj.d, {
            name: "flag"
          })
        }), null !== Kt && (0, Ot.jsx)(Ed, {
          bind: jt.markers.bindMarker(eK),
          house: !0,
          label: dt("greenvilleGame:tutMarkHome"),
          children: (0, Ot.jsx)(Wj.d, {
            name: "house"
          })
        })]
      })
    }
    const AK = function(tt, jt, bt, qt) {
      let Kt, {
        localPlayerId: Wt
      } = qt;
      const Dt = new ot((tt => {
          Ct.k.kC(nt, tt)
        })),
        rt = new Bd((tt => {
          Ct.k.kC(ld, tt)
        })),
        it = {
          onGain: () => {
            Kt.playSound(Wt, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (tt, jt) => {
            Kt.playSound(Wt, "pickUp", .3, 1 + .5 * tt / Math.max(1, jt - 1))
          }
        },
        Rt = [],
        zt = {
          open: tt => {
            for (const jt of Rt) jt !== tt && jt.onMenuClosed();
            (0, It.A)()
          },
          close: It.l,
          dismiss: It.o
        },
        lt = new Jt.d,
        Bt = new Wb((tt => {
          Ct.k.kC(qb, tt)
        }), zt, (tt => {
          Kt.sendCommand(null === tt ? dt : `${dt} ${tt}`)
        }), lt),
        Yt = new Kj((tt => {
          Ct.k.kC(dj, tt)
        }), zt, (tt => {
          Kt.sendCommand(`demolition pick ${tt}`)
        }), lt),
        Nt = new vj((tt => {
          Ct.k.kC(Yj, tt)
        }), zt, (tt => {
          Kt.sendCommand(`garage pick ${tt}`)
        }), lt),
        vt = new sd((tt => {
          Ct.k.kC(Hd, tt)
        })),
        Ot = new kb((tt => {
          Ct.k.kC(yb, tt)
        }), (tt => {
          Ct.k.kC(Lb, tt)
        })),
        St = new Mq(function(tt) {
          return "profIsland" === tt ? KK : qK
        }(bt), (tt => {
          Ct.k.kC(Nq, tt)
        }), (tt => {
          Ct.k.kC(vq, tt)
        }), (tt => {
          Ct.k.kC(Oq, tt)
        })),
        Mt = new wd((tt => {
          Ct.k.kC(kd, tt)
        }), zt, St);
      let Ht = null,
        ct = null;
      const st = new Gj((tt => {
          Ct.k.kC(ej, tt)
        }), (tt => {
          Ct.k.kC(Uj, tt)
        }), zt, (tt => {
          Kt.sendCommand(tt)
        }), lt),
        mt = new Nb((tt => {
          Ct.k.kC(lb, tt)
        }), (tt => {
          Ct.k.kC(Bb, tt)
        }), zt, (tt => {
          Kt.sendCommand(tt)
        }), lt),
        Ut = new IK((tt => {
          Ct.k.kC(VK, tt)
        }), zt, ((tt, jt) => {
          Kt.sendCommand(`smuggle ${tt} ${jt}`)
        }), lt, (() => {
          (0, Vt.b)(Kt, Wt)
        }));
      Rt.push(Bt, Yt, Nt, st, mt, Ut, Mt);
      let Gt = null,
        xt = null,
        ht = null;
      return {
        onCreate: tt => {
          Kt = tt, St.start(tt), Ht = new Ld(vt), ct = new hK(new Tt.c(yd, "greenvilleGame:marketDistance"), (tt => {
            Ct.k.kC(sK, tt)
          }), (jt => {
            tt.sendCommand(jt)
          }), lt, rt.celebrate, St), Gt = (0, It.K)((0, Qt.createElement)(Qt.Fragment, null, (0, Qt.createElement)(et, {
            controller: Dt
          }), (0, Qt.createElement)(Od, {
            controller: rt
          }), (0, Qt.createElement)(gd, {
            market: vt,
            markers: Ht
          }), (0, Qt.createElement)(wK, {
            controller: ct
          }), (0, Qt.createElement)(uK, {
            controller: ct
          }), (0, Qt.createElement)(Ud, {
            controller: vt
          }), (0, Qt.createElement)(OK, {
            controller: Ot,
            nav: St
          }), (0, Qt.createElement)(aK, {
            controller: Ot
          }), (0, Qt.createElement)(nd, {
            controller: Ot
          }, (0, Qt.createElement)(FK, {
            controller: ct,
            hud: Ot
          }), (0, Qt.createElement)(ft, {
            sounds: it
          }), (0, Qt.createElement)(jK, {
            controller: St,
            onOpen: Mt.open
          }), (0, Qt.createElement)(Fb, {
            controller: mt
          }), (0, Qt.createElement)(xd, {
            controller: vt
          }), (0, Qt.createElement)(db, {
            controller: st
          })), (0, Qt.createElement)(CK, {
            controller: Ot
          })), {
            content: (0, Qt.createElement)(Qt.Fragment, null, (0, Qt.createElement)(Cb, {
              controller: Bt
            }), (0, Qt.createElement)(Bj, {
              controller: Yt
            }), (0, Qt.createElement)(Mj, {
              controller: Nt
            }), (0, Qt.createElement)(bb, {
              controller: st
            }), (0, Qt.createElement)(Xb, {
              controller: mt
            }), (0, Qt.createElement)(oK, {
              controller: Ut
            }), (0, Qt.createElement)(fq, {
              controller: Mt,
              nav: St
            })),
            onClose: () => {
              for (const tt of Rt) tt.onMenuClosed()
            }
          }), xt = (0, It.E)(Mt.open), ht = (0, pt.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Mt.open
          })
        },
        onClose: () => {
          Gt(), xt(), ht(), St.dispose(), Bt.dropPresses(), Yt.dropPresses(), Nt.dropPresses(), Ht.waypoints.dispose(), st.dropPresses(), mt.dropPresses(), ct.dispose(), Ut.dropPresses(), lt.dispose()
        },
        onAfterRender: (tt, jt) => {
          const bt = Kt.getPositionView(Wt);
          Ht.frame(jt, bt), ct.frame(jt, bt), St.frame(jt, bt, Kt.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (tt, jt) => {
          "greenvilleBackpack" === tt ? Dt.RJ(jt) : "greenvilleOreBuyer" === tt ? Bt.RJ(jt) : "greenvilleLumberMill" === tt ? st.RJ(jt) : "greenvilleDemolition" === tt ? Yt.RJ(jt) : "greenvilleGarage" === tt ? Nt.RJ(jt) : "greenvilleFarmBoard" === tt ? mt.RJ(jt) : "greenvilleSmuggler" === tt ? Ut.RJ(jt) : "greenvilleMarket" === tt ? vt.RJ(jt) : "greenvilleHud" === tt ? Ot.RJ(jt) : "greenvilleLevelUp" === tt ? rt.RJ(jt) : "greenvillePlots" === tt ? St.RJ(jt) : "greenvilleMapMarkers" === tt ? St.receiveMarkers(jt) : "greenvilleTutorial" === tt && ct.RJ(jt)
        }
      }
    }
  },
  40997: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      e: () => Wt
    });
    var dt = bt(5751);
    const qt = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Kt = [150, 150, 150],
      Wt = -2147483648;
    class Dt {
      constructor(tt) {
        this.averages = tt, this.byId = new Map
      }
      get(tt) {
        var jt, bt, Wt, Dt, Qt;
        const Ct = this.byId.get(tt);
        if (void 0 !== Ct) return Ct;
        const Jt = null !== (jt = null === (bt = dt.h[tt]) || void 0 === bt ? void 0 : bt.name) && void 0 !== jt ? jt : "",
          Vt = Jt.split("|")[0],
          pt = null !== (Wt = this.averages[Jt]) && void 0 !== Wt ? Wt : this.averages[Vt],
          It = null !== (Dt = null !== (Qt = null === pt || void 0 === pt ? void 0 : pt[0]) && void 0 !== Qt ? Qt : qt[Vt]) && void 0 !== Dt ? Dt : 0 === (null === pt || void 0 === pt ? void 0 : pt.length) ? null : Kt;
        return this.byId.set(tt, It), It
      }
      getDrawnIds() {
        const tt = new Uint8Array(65536);
        for (let jt = 1; jt < 65536; jt++) void 0 !== dt.h[jt] && null !== this.get(jt) && (tt[jt] = 1);
        return tt
      }
      drawPixel(tt, jt, bt, dt, qt, Kt) {
        const Dt = function(tt, jt, bt) {
            const dt = tt - jt + (tt - bt);
            return Math.max(.65, Math.min(1.2, .97 + .055 * dt))
          }(dt, qt === Wt ? dt : qt, Kt === Wt ? dt : Kt),
          Qt = this.get(bt);
        tt[jt] = Qt[0] * Dt, tt[jt + 1] = Qt[1] * Dt, tt[jt + 2] = Qt[2] * Dt, tt[jt + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);