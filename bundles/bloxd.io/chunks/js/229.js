export const id = 229;
export const ids = [229];
export const modules = {
  35750: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      g: () => Ks,
      j: () => Ds
    });
    var Ts = fs(53);
    const ws = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var Qs;
        return null !== (Qs = this.inFlight.get(ss)) && void 0 !== Qs ? Qs : 0
      }
      setInFlight(ss, Qs) {
        this.getInFlight(ss) !== Qs && (this.inFlight.set(ss, Qs), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var Qs, fs;
        return null !== (Qs = null === (fs = this.landings.get(ss)) || void 0 === fs ? void 0 : fs.at(-1)) && void 0 !== Qs ? Qs : null
      }
      hasLanding(ss, Qs) {
        var fs, Ts;
        return null !== (fs = null === (Ts = this.landings.get(ss)) || void 0 === Ts ? void 0 : Ts.includes(Qs)) && void 0 !== fs && fs
      }
      addLanding(ss, Qs) {
        var fs;
        const Ts = null !== (fs = this.landings.get(ss)) && void 0 !== fs ? fs : [];
        return this.landings.set(ss, [...Ts, Qs]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== Qs))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function Ds(ss, Qs) {
      const [fs, Ds] = (0, Ts.useState)((() => ws.getInFlight(ss)));
      return (0, Ts.useLayoutEffect)((() => {
        const Qs = () => {
          Ds(ws.getInFlight(ss))
        };
        return Qs(), ws.subscribe(Qs)
      }), [ss]), Math.max(0, Qs - fs)
    }

    function Ks(ss, Qs) {
      let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Ts.useLayoutEffect)((() => {
        if (fs) return ws.addLanding(ss, Qs.current)
      }), [ss, Qs, fs])
    }
  },
  41539: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    var Ts = fs(41544);
    async function ws() {
      const {
        averageColors: ss
      } = await fs.e(239).then((() => fs(35896)));
      return new Ts.d(ss)
    }
  },
  41506: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Fs
    });
    var Ts = fs(38734),
      ws = fs(1260),
      Ds = fs(1326),
      Ks = fs(40512),
      ls = fs(40562);
    class Fs {
      constructor(ss, Qs) {
        var fs;
        this.classes = ss, this.distanceKey = Qs, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.nO = !1, this.hN = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.hN), null === (fs = window.visualViewport) || void 0 === fs || fs.addEventListener("resize", this.hN)
      }
      bindMarker(ss) {
        const Qs = this.refs.get(ss);
        if (Qs) return Qs;
        const fs = Qs => {
          var Ts;
          null === (Ts = this.markers.get(ss)) || void 0 === Ts || Ts.stopObserving(), this.markers.delete(ss), Qs && !this.nO ? (this.markers.set(ss, this.mount(Qs)), this.refs.set(ss, fs)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, fs), fs
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, Qs, fs, Ts, ws) {
        const Ds = this.markers.get(ss);
        Ds && (Ds.target ??= [0, 0, 0], Ds.target[0] = Qs, Ds.target[1] = fs, Ds.target[2] = Ts, this.place(Ds), this.mQ(Ds, ws && Math.hypot(Qs - ws[0], fs - ws[1], Ts - ws[2])))
      }
      dispose() {
        var ss;
        this.nO = !0, window.removeEventListener("resize", this.hN), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.hN);
        for (const Qs of this.markers.values()) Qs.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: Qs,
          viewport: fs
        } = this;
        if (!Qs || !ss.target) return;
        const Ts = (50 - Qs.screenBandPct.y) / 100 * fs.height,
          ws = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + Ts
          },
          Ds = Qs.projectWorldPosToViewport(ss.target),
          Fs = null !== Ds && void 0 !== Ds ? Ds : Qs.projectWorldPosToScreenPos(ss.target),
          vs = (0, ls.c)({
            x: Fs.x,
            y: Fs.y,
            text: Ds
          }, ws, fs);
        (0, Ks.b)(ss.root, Math.round(100 * vs.x) / 100, Math.round(100 * vs.y) / 100)
      }
      mQ(ss, Qs) {
        if (null === Qs) return void(null !== ss.metres && (ss.metres = null, ss.distance.textContent = ""));
        const fs = Date.now();
        (null === ss.metres || (0, Ts.c)(Qs, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(Qs), ss.metresShownAt = fs, ss.distance.textContent = (0, ws.A)(Ds.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ss.metres)
        }))
      }
      mount(ss) {
        const Qs = {
            root: ss,
            distance: ss.querySelector(`.${this.classes.distance}`),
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
          fs = ss.querySelector(`.${this.classes.labels}`),
          Ts = new ResizeObserver((() => {
            Qs.halfSize = {
              width: Math.max(ss.offsetWidth, fs.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, Qs.labelsBelow = fs.offsetTop + fs.offsetHeight - ss.offsetHeight, this.place(Qs)
          }));
        return Ts.observe(ss, {
          box: "border-box"
        }), Ts.observe(fs, {
          box: "border-box"
        }), Qs.stopObserving = () => {
          Ts.disconnect()
        }, Qs
      }
    }
  },
  41522: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => QK
    });
    const Ts = "ore sell",
      ws = "lumber ",
      Ds = "farm ",
      Ks = ["market", "demolition", "mining", "woodcutting", "farming"],
      ls = "tutorial ";
    var Fs = fs(53),
      vs = fs(28),
      Us = fs(40593),
      Hs = fs(40728),
      as = fs(3557),
      Bs = fs(3551),
      Os = fs(41506);
    const As = "greenvilleBackpackView";
    class Ms {
      constructor(ss) {
        this.oU = ss, this.view = null, this.arrivalToken = 0, this.showToken = 0
      }
      getView() {
        return this.view
      }
      GH(ss) {
        if ("hide" === ss[0]) this.view = null;
        else if ("show" === ss[0]) {
          const Qs = ss[3];
          this.view = {
            gH: ss[1],
            shardsPerItem: ss[2],
            total: Qs.reduce(((ss, Qs) => {
              let [, fs] = Qs;
              return ss + fs
            }), 0),
            contents: Qs,
            arrival: null,
            showToken: ++this.showToken
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ss[0]} with no backpack shown`);
          {
            var Qs, fs;
            const Ts = ss[1],
              ws = this.view.contents.find((ss => {
                let [Qs] = ss;
                return Qs === Ts
              })),
              Ds = this.view.contents.filter((ss => {
                let [Qs] = ss;
                return Qs !== Ts
              })),
              Ks = null !== (Qs = null === ws || void 0 === ws ? void 0 : ws[1]) && void 0 !== Qs ? Qs : 0,
              ls = null !== (fs = null === ws || void 0 === ws ? void 0 : ws[2]) && void 0 !== fs ? fs : 0;
            "shard" === ss[0] ? this.view = {
              ...this.view,
              contents: [...Ds, [Ts, Ks, ls + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Ds, [Ts, Ks + 1, 0]],
              arrival: {
                item: Ts,
                token: ++this.arrivalToken,
                fromShards: ls > 0
              }
            }
          }
        }
        this.oU(this.view)
      }
    }
    var ys = fs(1165),
      es = fs.n(ys),
      ns = fs(20),
      Ns = fs(38680),
      cs = fs(2137),
      Gs = fs(1600),
      Cs = fs(2207),
      ks = fs(1260);
    const hs = "data:image/png;base64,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";
    var Zs = fs(1357);
    const Ls = (0, Fs.forwardRef)((function(ss, Qs) {
      let {
        contents: fs,
        gH: Ts,
        full: ws,
        children: Ds
      } = ss;
      const Ks = [...fs].sort(((ss, Qs) => {
        let [fs] = ss, [Ts] = Qs;
        return fs.localeCompare(Ts)
      }));
      let ls = 0;
      return (0, Zs.jsxs)("div", {
        ref: Qs,
        className: "GreenvilleBackpackBag",
        children: [Ds, (0, Zs.jsx)("img", {
          className: es()("GreenvilleBackpackArt", {
            Full: ws
          }),
          src: hs,
          alt: "",
          draggable: !1
        }), (0, Zs.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: Ks.map((ss => {
            let [Qs, fs] = ss;
            const ws = Math.min(1 - ls, fs / Ts),
              Ds = (0, Zs.jsx)(ts, {
                item: Qs,
                below: ls,
                share: ws
              }, Qs);
            return ls += ws, Ds
          }))
        })]
      })
    }));

    function ds() {
      const ss = new Image;
      ss.src = hs, ss.decode().catch((ss => {
        console.error("[greenville] backpack art failed to load", ss)
      }))
    }
    const ts = (0, Fs.memo)((function(ss) {
        let {
          item: Qs,
          below: fs,
          share: Ts
        } = ss;
        return (0, Zs.jsx)("div", {
          className: "GreenvilleBackpackOre",
          style: {
            bottom: `calc(var(--rise) * ${fs})`,
            height: `calc(var(--rise) * ${Ts} + var(--slant))`
          },
          children: Array.from({
            length: 18
          }, ((ss, fs) => (0, Zs.jsx)("div", {
            className: "GreenvilleBackpackOreTile",
            children: (0, Zs.jsx)(cs.e, {
              itemName: Qs,
              amount: 0
            })
          }, fs)))
        })
      })),
      rs = [{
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
      us = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let Is = 1;

    function ps(ss) {
      let {
        controller: Qs
      } = ss;
      (0, Gs.i)(As, null), (0, Fs.useEffect)(ds, []);
      const fs = Qs.getView();
      return null === fs ? null : (0, Zs.jsx)(Ns.f, {
        placement: "bottomLeft",
        children: (0, Zs.jsx)(xs, {
          view: fs
        })
      })
    }

    function xs(ss) {
      let {
        view: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)(), {
        isTouchScreen: Ts
      } = (0, ns.o)(["isTouchScreen"]), [ws, Ds] = (0, Fs.useState)([]), Ks = (0, Fs.useRef)(null), ls = (0, Fs.useRef)(null), vs = (0, Fs.useRef)([]), Us = (0, Fs.useRef)({
        arrival: Qs.arrival,
        showToken: Qs.showToken
      }), {
        arrival: Hs,
        showToken: as
      } = Qs;
      (0, Fs.useLayoutEffect)((() => {
        var ss;
        if (as !== Us.current.showToken) Ds([]);
        else if (null !== Hs && Hs.token !== (null === (ss = Us.current.arrival) || void 0 === ss ? void 0 : ss.token) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const ss = {
            id: Is++,
            item: Hs.item,
            fromShards: Hs.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Ds((Qs => Qs.length < 6 ? [...Qs, ss] : Qs))
        }
        Us.current = {
          arrival: Hs,
          showToken: as
        }
      }), [Hs, as]), (0, Fs.useEffect)((() => () => {
        for (const ss of vs.current) ss.cancel()
      }), []);
      const Bs = (0, Fs.useCallback)((() => {
          for (const ss of vs.current) ss.cancel();
          vs.current = [Ks.current.animate(rs, {
            duration: 300,
            easing: "ease-out"
          }), ls.current.animate(us, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Os = (0, Fs.useCallback)((ss => {
          Ds((Qs => Qs.filter((Qs => Qs.id !== ss)))), Bs()
        }), [Bs]),
        As = Qs.total - ws.length,
        Ms = As >= Qs.gH,
        ys = Qs.contents.map((ss => {
          let [fs, Ts, Ds] = ss;
          const Ks = ws.filter((ss => ss.item === fs)),
            ls = Ks.some((ss => ss.fromShards));
          return [fs, Ts - Ks.length, ls ? Qs.shardsPerItem : Ds]
        })),
        Ns = ys.filter((ss => {
          let [, Qs, fs] = ss;
          return Qs > 0 || fs > 0
        })).reverse().slice(0, 4),
        Gs = (0, Cs.m)("SpecialAction2");
      return (0, Zs.jsxs)("div", {
        className: "GreenvilleBackpack",
        children: [(0, Zs.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Zs.jsx)("span", {
            ref: ls,
            className: es()("GreenvilleBackpackTotal", {
              Full: Ms
            }),
            children: As
          }), (0, Zs.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Qs.gH]
          })]
        }), (0, Zs.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Zs.jsx)(Ls, {
            ref: Ks,
            contents: ys,
            gH: Qs.gH,
            full: Ms,
            children: ws.map((ss => (0, Zs.jsx)(ms, {
              drop: ss,
              onLanded: Os
            }, ss.id)))
          }), (0, Zs.jsxs)("div", {
            className: "GreenvilleBackpackInfo",
            children: [Ns.length > 0 && (0, Zs.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Ns.map((ss => {
                let [fs, Ts, ws] = ss;
                return (0, Zs.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Zs.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Zs.jsx)(cs.e, {
                      itemName: fs,
                      amount: 0
                    })
                  }), Ts > 0 && (0, Zs.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Ts]
                  }), ws > 0 && (0, Zs.jsx)(qs, {
                    shards: ws,
                    shardsPerItem: Qs.shardsPerItem
                  })]
                }, fs)
              }))
            }), Ms && (0, Zs.jsxs)("div", {
              className: "GreenvilleBackpackFullLine",
              role: "status",
              children: [(0, Zs.jsx)("span", {
                className: "GreenvilleBackpackFullTitle SmallTextBold",
                children: fs("greenvilleGame:backpackFull")
              }), Ts && (0, Zs.jsx)("span", {
                className: "SmallTextLight",
                children: fs("greenvilleGame:backpackReturnTouch")
              }), !Ts && null !== Gs && (0, Zs.jsx)("span", {
                className: "SmallTextLight",
                children: fs("greenvilleGame:backpackReturnDesktop", {
                  key: (0, Cs.l)(Gs)
                })
              })]
            })]
          })]
        })]
      })
    }

    function qs(ss) {
      let {
        shards: Qs,
        shardsPerItem: fs
      } = ss;
      return (0, Zs.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: fs
        }, ((ss, fs) => (0, Zs.jsx)("span", {
          className: es()("GreenvilleBackpackShard", {
            Filled: fs < Qs
          })
        }, fs)))
      })
    }

    function ms(ss) {
      let {
        drop: Qs,
        onLanded: fs
      } = ss;
      const Ts = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => {
        const {
          driftEm: ss,
          spinDeg: ws
        } = Qs, Ds = Ts.current.animate([{
          transform: `translate(${ss}em, -3.2em) rotate(${ws}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ss}em, -2.4em) rotate(${.7*ws}deg) scale(1.1)`,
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
        return Ds.onfinish = () => {
          fs(Qs.id)
        }, () => {
          Ds.onfinish = null, Ds.cancel()
        }
      }), [Qs, fs]), (0, Zs.jsx)("div", {
        ref: Ts,
        className: "GreenvilleBackpackFalling",
        children: (0, Zs.jsx)(cs.e, {
          itemName: Qs.item,
          amount: 0
        })
      })
    }
    var is = fs(73),
      Vs = fs(35752),
      Es = fs(3519),
      zs = fs(3811),
      Ys = fs(35750);
    const gs = "gold",
      bs = "Gold Coin";

    function Ws() {
      var ss, Qs;
      return null !== (ss = null === (Qs = (0, Es.i)("currencyAmounts")) || void 0 === Qs ? void 0 : Qs[gs].amount) && void 0 !== ss ? ss : 0
    }
    const Xs = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Rs = [{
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
    let Ps = 1;

    function os(ss) {
      var Qs;
      let {
        sounds: fs
      } = ss;
      const Ts = null === (Qs = (0, Es.i)("currencyAmounts")) || void 0 === Qs ? void 0 : Qs[gs];
      return !Ts || Ts.hidden ? null : (0, Zs.jsx)(Ss, {
        gold: Ts.amount,
        sounds: fs
      })
    }

    function Ss(ss) {
      let {
        gold: Qs,
        sounds: fs
      } = ss;
      const Ts = (0, zs.e)(),
        [ws, Ds] = (0, Fs.useState)([]),
        Ks = (0, Fs.useRef)(null),
        ls = (0, Fs.useRef)(null),
        vs = (0, Fs.useRef)(null),
        Us = (0, Fs.useRef)(null),
        Hs = (0, Fs.useRef)(Qs);
      (0, Fs.useLayoutEffect)((() => {
        const ss = Qs - Hs.current;
        if (Hs.current = Qs, !(ss <= 0) && (fs.onGain(), !Ts && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
          const Qs = function(ss) {
            const Qs = Math.max(1, Math.min(8, Math.floor(ss))),
              fs = Math.floor(ss / Qs),
              Ts = [];
            for (let ws = 0; ws < Qs; ws++) {
              const Ds = -Math.PI / 2 + (1 === Qs ? 0 : 2.4 * (ws / (Qs - 1) - .5)) + .3 * (Math.random() - .5),
                Ks = 40 + 35 * Math.random();
              Ts.push({
                id: Ps++,
                burst: {
                  x: Math.cos(Ds) * Ks,
                  y: Math.sin(Ds) * Ks
                },
                gold: ws === Qs - 1 ? ss - fs * (Qs - 1) : fs,
                delayMs: 45 * ws,
                step: ws,
                steps: Qs
              })
            }
            return Ts
          }(ss);
          Ds((ss => [...ss, ...Qs.slice(0, Math.max(0, 24 - ss.length))]))
        }
      }), [Qs]), (0, Fs.useEffect)((() => () => {
        var ss;
        null === (ss = vs.current) || void 0 === ss || ss.cancel()
      }), []), (0, Fs.useLayoutEffect)((() => () => {
        Ys.c.setInFlight(gs, 0)
      }), []);
      const as = (0, Fs.useCallback)(((ss, Qs) => {
          Us.current = Qs, fs.onCoinLanded(ss.step, ss.steps), Ds((Qs => Qs.filter((Qs => {
            let {
              id: fs
            } = Qs;
            return fs !== ss.id
          }))))
        }), [fs]),
        Bs = ws.length,
        Os = (0, Fs.useRef)(Bs);
      (0, Fs.useEffect)((() => {
        var ss, Qs;
        Bs < Os.current && (null === (ss = vs.current) || void 0 === ss || ss.cancel(), vs.current = (null !== (Qs = Us.current) && void 0 !== Qs ? Qs : Ks.current).animate(0 === Bs ? Rs : Xs, {
          duration: 0 === Bs ? 380 : 160,
          easing: "ease-out"
        }));
        Os.current = Bs
      }), [Bs]);
      const As = ws.reduce(((ss, Qs) => ss + Qs.gold), 0);
      return (0, Fs.useLayoutEffect)((() => {
        Ys.c.setInFlight(gs, As)
      }), [As]), (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, Zs.jsxs)("div", {
            ref: Ks,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Zs.jsx)("span", {
              ref: ls,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Zs.jsx)(cs.e, {
                itemName: bs,
                amount: 0
              })
            }), (0, Zs.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Vs.f)(Math.max(0, Qs - As))
            })]
          })
        }), (0, is.createPortal)(ws.map((ss => (0, Zs.jsx)(sQ, {
          coin: ss,
          target: ls,
          onLanded: as
        }, ss.id))), document.body)]
      })
    }

    function sQ(ss) {
      let {
        coin: Qs,
        target: fs,
        onLanded: Ts
      } = ss;
      const ws = (0, Fs.useRef)(null),
        [Ds] = (0, Fs.useState)((() => Ys.c.getLanding(gs))),
        [Ks, ls] = (0, Fs.useState)(null !== Ds);
      return (0, Fs.useEffect)((() => {
        const ss = (null !== Ds && void 0 !== Ds ? Ds : fs.current).getBoundingClientRect(),
          {
            burst: Ks
          } = Qs,
          Fs = window.innerWidth / 2,
          vs = window.innerHeight / 2,
          Us = ss.left + ss.width / 2,
          Hs = ss.top + ss.height / 2,
          as = ws.current.animate([{
            transform: `translate(${Fs}px, ${vs}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Fs+.7*Ks.x}px, ${vs+.7*Ks.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Fs+Ks.x}px, ${vs+Ks.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Fs+Ks.x}px, ${vs+Ks.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Us}px, ${Hs}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Qs.delayMs,
            fill: "both"
          });
        let Bs = as;
        Bs.onfinish = () => {
          Ts(Qs, Ds)
        };
        const Os = Ys.c.subscribe((() => {
          var ss;
          if (null === Ds || Bs !== as || Ys.c.hasLanding(gs, Ds)) return;
          const Ks = fs.current.getBoundingClientRect();
          as.commitStyles(), Bs = ws.current.animate([{
            transform: `translate(${Ks.left+Ks.width/2}px, ${Ks.top+Ks.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Qs.delayMs - Number(null !== (ss = as.currentTime) && void 0 !== ss ? ss : 0)),
            easing: "ease-in",
            fill: "both"
          }), Bs.onfinish = () => {
            Ts(Qs, null)
          }, as.onfinish = null, as.cancel(), ls(!1)
        }));
        return () => {
          Os(), Bs.onfinish = null, Bs.cancel()
        }
      }), [Qs, fs, Ds, Ts]), (0, Zs.jsx)("div", {
        ref: ws,
        className: es()("GreenvilleGoldCoin", {
          IntoMenu: Ks
        }),
        children: (0, Zs.jsx)(cs.e, {
          itemName: bs,
          amount: 0
        })
      })
    }
    class QQ {
      constructor(ss, Qs, fs) {
        this.pacer = ss, this.send = Qs, this.onAnswersTimedOut = fs, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
          if (!this.flushing) {
            this.flushing = !0;
            try {
              for (; this.queued.length > 0 && this.pacer.tryStart();) {
                const ss = this.queued.shift();
                this.unanswered.push(ss), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(ss)
              }
            } finally {
              this.flushing = !1
            }
          }
        }, this.onAnswerTimeout = () => {
          this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
        }, ss.subscribe(this.flush)
      }
      getPending() {
        return [...this.unanswered, ...this.queued]
      }
      yH() {
        return 0 === this.unanswered.length && 0 === this.queued.length
      }
      getLastSent() {
        return this.unanswered.at(-1)
      }
      getLastPending() {
        var ss;
        return null !== (ss = this.queued.at(-1)) && void 0 !== ss ? ss : this.unanswered.at(-1)
      }
      push(ss) {
        this.queued.push(ss), this.flush()
      }
      dropWaiting() {
        const ss = this.queued.length > 0;
        return this.queued = [], ss
      }
      takeAnswer() {
        var ss;
        const Qs = null !== (ss = this.unanswered.shift()) && void 0 !== ss ? ss : null;
        return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), Qs
      }
      clear() {
        this.queued = [], this.unanswered = [], this.stopAnswerTimer()
      }
      stopAnswerTimer() {
        null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
      }
    }
    class fQ {
      constructor(ss, Qs, fs, Ts) {
        this.confirmed = ss, this.picks = void 0, this.picks = new QQ(Qs, fs, Ts)
      }
      confirm(ss) {
        this.confirmed = ss
      }
      getLastPending() {
        return this.picks.getLastPending()
      }
      getLatest() {
        var ss;
        return null !== (ss = this.getLastPending()) && void 0 !== ss ? ss : this.confirmed
      }
      yH() {
        return this.picks.yH()
      }
      pushLatest(ss) {
        var Qs;
        const fs = null !== (Qs = this.picks.getLastSent()) && void 0 !== Qs ? Qs : this.confirmed;
        this.picks.dropWaiting() && ss === fs || this.picks.push(ss)
      }
      takeAnswer() {
        this.picks.takeAnswer()
      }
      clear() {
        this.picks.clear()
      }
    }
    class TQ {
      constructor(ss, Qs, fs) {
        this.closed = ss, this.oU = Qs, this.menu = fs, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = ss
      }
      getView() {
        return this.view
      }
      show(ss) {
        this.set(ss), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(ss) {
        this.view = ss, this.oU(ss)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const wQ = "greenvilleDepotView",
      DQ = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class KQ extends TQ {
      constructor(ss, Qs, fs, Ts) {
        super(DQ, ss, Qs), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.aB = ss => {
          const Qs = this.getView();
          ss !== Qs.picked && (this.picks.pushLatest(ss), this.set({
            ...Qs,
            picked: ss,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            picked: this.picks.getLatest()
          })
        }, this.picks = new fQ(0, Ts, fs, this.onAnswersTimedOut)
      }
      GH(ss) {
        if ("openDepot" === ss[0]) {
          const Qs = ss[4];
          Qs && this.picks.takeAnswer();
          const fs = this.getView();
          if (Qs && !fs.open) return;
          this.picks.confirm(ss[2]);
          const Ts = this.picks.getLatest(),
            ws = !fs.open;
          this.show({
            open: !0,
            explosives: ss[1],
            picked: Ts,
            selected: ws ? Ts : fs.selected,
            level: ss[3],
            line: ws ? "demolitionDepotIntro" : fs.line
          })
        } else "closeDepot" !== ss[0] && "hide" !== ss[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var lQ = fs(1500),
      FQ = fs(1602),
      vQ = fs(35737),
      UQ = fs(4740),
      HQ = fs(2118),
      aQ = fs(5582);

    function BQ(ss) {
      var Qs;
      let {
        item: fs,
        className: Ts
      } = ss;
      return (0, Zs.jsx)(HQ.e, {
        className: Ts,
        text: null !== (Qs = (0, vQ.displayNameOf)((0, UQ.e)(fs))) && void 0 !== Qs ? Qs : fs
      })
    }

    function OQ(ss) {
      let {
        item: Qs
      } = ss;
      return (0, Zs.jsx)(cs.e, {
        itemName: Qs,
        amount: 0
      })
    }

    function AQ(ss) {
      let {
        open: Qs,
        onDismiss: fs,
        title: Ts,
        className: ws,
        headerExtra: Ds,
        tabs: Ks,
        status: ls,
        children: Fs
      } = ss;
      const vs = `${ws}Title`;
      return (0, Zs.jsx)(aQ.d, {
        show: Qs,
        close: fs,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Zs.jsxs)("section", {
          className: es()("GreenvilleBoard", ws),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": vs,
          children: [(0, Zs.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Zs.jsx)("h2", {
              id: vs,
              className: "VisuallyHidden",
              children: Ts
            }), Ds, (0, Zs.jsx)(FQ.l, {
              onClick: fs
            })]
          }), Ks, (0, Zs.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: Fs
          }), ls && (0, Zs.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: ls.speaker
            }), ls.line]
          })]
        })
      })
    }

    function MQ(ss) {
      let {
        tabs: Qs,
        selected: fs,
        onSelect: Ts
      } = ss;
      return (0, Zs.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Qs.map((ss => {
          const Qs = ss.id === fs;
          return (0, Zs.jsxs)("button", {
            type: "button",
            className: es()("GreenvilleBoardTab", {
              Selected: Qs
            }),
            "aria-pressed": Qs,
            "data-pad-tab": !0,
            "data-pad-selected": Qs ? "true" : void 0,
            onClick: () => {
              Ts(ss.id)
            },
            children: [ss.label, ss.badge]
          }, ss.id)
        }))
      })
    }

    function yQ(ss) {
      let {
        className: Qs,
        roomy: fs = !1,
        children: Ts
      } = ss;
      return (0, Zs.jsx)("div", {
        className: es()("GreenvilleBoardTiles", Qs, {
          Roomy: fs
        }),
        style: fs ? {
          "--tile-columns": (ws = Fs.Children.count(Ts), ws <= 3 ? ws : Math.min(4, Math.ceil(ws / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Ts
      });
      var ws
    }

    function eQ(ss) {
      let {
        icon: Qs,
        name: fs,
        selected: Ts,
        locked: ws = !1,
        className: Ds,
        onSelect: Ks,
        children: ls
      } = ss;
      return (0, Zs.jsxs)("button", {
        type: "button",
        className: es()("GreenvilleBoardTile", Ds, {
          Selected: Ts,
          Locked: ws
        }),
        "aria-pressed": Ts,
        "data-pad-default-focus": Ts || void 0,
        onClick: Ks,
        children: [(0, Zs.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Qs
        }), (0, Zs.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: fs
        }), ls]
      })
    }

    function nQ(ss) {
      let {
        icon: Qs,
        name: fs,
        badges: Ts,
        children: ws
      } = ss;
      return (0, Zs.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Zs.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Zs.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Zs.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Qs
            })
          }), (0, Zs.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Zs.jsx)("h3", {
              children: fs
            }), Ts && (0, Zs.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Ts
            })]
          })]
        }), ws]
      })
    }

    function NQ(ss) {
      let {
        level: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)();
      return (0, Zs.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Zs.jsx)(lQ.e, {
          name: "lock"
        }), fs("greenvilleGame:boardLevelBadge", {
          level: Qs
        })]
      })
    }

    function cQ() {
      const {
        t: ss
      } = (0, ks.D)();
      return (0, Zs.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:demolitionDepotPicked")
      })
    }

    function GQ(ss) {
      let {
        line: Qs,
        picked: fs,
        level: Ts
      } = ss;
      const ws = Qs[3];
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [fs && (0, Zs.jsx)(cQ, {}), ws > Ts && (0, Zs.jsx)(NQ, {
          level: ws
        })]
      })
    }

    function jQ(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), ws = Qs.selected, Ds = Qs.explosives[ws], [Ks, ls, Fs, vs, Us] = Ds, Hs = ws === Qs.picked, as = vs > Qs.level;
      return (0, Zs.jsxs)(nQ, {
        icon: (0, Zs.jsx)(OQ, {
          item: Ks
        }),
        name: Ts(`greenvilleGame:${ls}`),
        badges: as && (0, Zs.jsx)(NQ, {
          level: vs
        }),
        children: [(0, Zs.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Ts(`greenvilleGame:${Fs}`)
        }), (0, Zs.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Ts("greenvilleGame:demolitionDepotMaxLive", {
            count: Us
          })
        }), (0, Zs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Hs && (0, Zs.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Ts("greenvilleGame:demolitionDepotPicked")
          }), !Hs && (0, Zs.jsx)(FQ.h, {
            disabled: as,
            onClick: () => {
              fs.aB(ws)
            },
            children: Ts("greenvilleGame:demolitionDepotLoad")
          }), as && (0, Zs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Ts("greenvilleGame:demolitionDepotLocked", {
              level: vs
            })
          })]
        })]
      })
    }

    function CQ(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Gs.i)(wQ, Qs.getView()),
        {
          t: Ts
        } = (0, ks.D)();
      return 0 === fs.explosives.length ? null : (0, Zs.jsxs)(AQ, {
        open: fs.open,
        onDismiss: Qs.dismiss,
        title: Ts("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Zs.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Ts("greenvilleGame:demolitionDepotLevel", {
            level: fs.level
          })
        }),
        status: {
          speaker: Ts("greenvilleGame:demolitionGrubnikName"),
          line: Ts(`greenvilleGame:${fs.line}`)
        },
        children: [(0, Zs.jsx)(yQ, {
          roomy: !0,
          children: fs.explosives.map(((ss, ws) => {
            const [Ds, Ks, ls, Fs, vs] = ss;
            return (0, Zs.jsxs)(eQ, {
              icon: (0, Zs.jsx)(OQ, {
                item: Ds
              }),
              name: Ts(`greenvilleGame:${Ks}`),
              selected: ws === fs.selected,
              locked: Fs > fs.level,
              className: es()("GreenvilleDepotCrate", {
                Picked: ws === fs.picked
              }),
              onSelect: () => {
                Qs.select(ws)
              },
              children: [(0, Zs.jsx)(GQ, {
                line: ss,
                picked: ws === fs.picked,
                level: fs.level
              }), (0, Zs.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Ts("greenvilleGame:demolitionDepotMaxLive", {
                  count: vs
                })
              }), (0, Zs.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Ts(`greenvilleGame:${ls}`)
              })]
            }, Ds)
          }))
        }), (0, Zs.jsx)(jQ, {
          view: fs,
          controller: Qs
        })]
      })
    }
    const kQ = "greenvilleGarageView",
      hQ = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class ZQ extends TQ {
      constructor(ss, Qs, fs, Ts) {
        super(hQ, ss, Qs), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.aB = ss => {
          ss !== this.picks.getLastPending() && (this.picks.pushLatest(ss), this.set({
            ...this.getView(),
            out: ss,
            awaiting: !this.picks.yH(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            out: this.picks.getLatest(),
            awaiting: !this.picks.yH()
          })
        }, this.picks = new fQ(null, Ts, fs, this.onAnswersTimedOut)
      }
      GH(ss) {
        if ("open" === ss[0]) {
          var Qs;
          const fs = ss[3];
          fs && this.picks.takeAnswer();
          const Ts = this.getView();
          if (fs && !Ts.open) return;
          this.picks.confirm(ss[2]);
          const ws = ss[1],
            Ds = this.picks.getLatest(),
            Ks = !Ts.open;
          this.show({
            open: !0,
            cars: ws,
            out: Ds,
            awaiting: !this.picks.yH(),
            selected: Ks ? null !== (Qs = null !== Ds && void 0 !== Ds ? Ds : ws[0]) && void 0 !== Qs ? Qs : null : Ts.selected,
            line: Ks ? "dealershipGarageIntro" : Ts.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function LQ() {
      const {
        t: ss
      } = (0, ks.D)();
      return (0, Zs.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:dealershipGarageOut")
      })
    }

    function dQ(ss) {
      let {
        car: Qs,
        out: fs,
        awaiting: Ts,
        controller: ws
      } = ss;
      const {
        t: Ds
      } = (0, ks.D)();
      return (0, Zs.jsx)(nQ, {
        icon: (0, Zs.jsx)(OQ, {
          item: Qs
        }),
        name: (0, Zs.jsx)(BQ, {
          item: Qs
        }),
        children: (0, Zs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [fs && (0, Zs.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Ds("greenvilleGame:dealershipGarageOut")
          }), (0, Zs.jsx)(FQ.h, {
            disabled: fs && Ts,
            onClick: () => {
              ws.aB(Qs)
            },
            children: Ds(fs ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function tQ(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Gs.i)(kQ, Qs.getView()),
        {
          t: Ts
        } = (0, ks.D)(),
        ws = 0 === fs.cars.length;
      return (0, Zs.jsxs)(AQ, {
        open: fs.open,
        onDismiss: Qs.dismiss,
        title: Ts("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Ts("greenvilleGame:dealershipDelName"),
          line: Ts(ws ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${fs.line}`)
        },
        children: [!ws && (0, Zs.jsx)(yQ, {
          roomy: !0,
          children: fs.cars.map((ss => {
            const Ts = ss === fs.out;
            return (0, Zs.jsx)(eQ, {
              icon: (0, Zs.jsx)(OQ, {
                item: ss
              }),
              name: (0, Zs.jsx)(BQ, {
                item: ss
              }),
              selected: ss === fs.selected,
              className: es()("GreenvilleGarageBay", {
                Out: Ts
              }),
              onSelect: () => {
                Qs.select(ss)
              },
              children: Ts && (0, Zs.jsx)(LQ, {})
            }, ss)
          }))
        }), null !== fs.selected && (0, Zs.jsx)(dQ, {
          car: fs.selected,
          out: fs.selected === fs.out,
          awaiting: fs.awaiting,
          controller: Qs
        })]
      })
    }
    const JQ = {
        kind: "intro"
      },
      rQ = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: JQ
      };

    function uQ(ss) {
      let [Qs, fs, Ts, ws, Ds, Ks] = ss;
      return {
        slot: Qs,
        titleKey: fs,
        items: Ts,
        exp: ws,
        gold: Ds,
        vF: Ks,
        ready: Ts.every((ss => {
          let [, Qs, fs] = ss;
          return fs >= Qs
        }))
      }
    }

    function IQ(ss, Qs) {
      return "sell" === Qs.action ? function(ss, Qs) {
        const fs = ss.sellLines.map((ss => {
          const [fs, , Ts] = ss;
          return null !== Qs && Qs !== fs ? ss : [fs, 0, Ts]
        }));
        return {
          ...ss,
          sellLines: fs
        }
      }(ss, Qs.item) : "accept" === Qs.action ? function(ss, Qs) {
        var fs;
        const Ts = ss.orders[Qs];
        return {
          ...ss,
          tracked: null !== (fs = ss.tracked) && void 0 !== fs ? fs : Qs,
          orders: ss.orders.map((ss => ss === Ts ? {
            ...ss,
            vF: !0
          } : ss)),
          sellLines: ss.sellLines.map((ss => {
            const [Qs, fs, ws] = ss, Ds = Ts.items.find((ss => {
              let [fs] = ss;
              return fs === Qs
            }));
            return void 0 === Ds ? ss : [Qs, Math.max(0, fs - Ds[1]), ws]
          }))
        }
      }(ss, Qs.slot) : "track" === Qs.action ? {
        ...ss,
        tracked: Qs.slot
      } : {
        ...ss,
        delivering: [...ss.delivering, Qs.slot]
      }
    }
    const pQ = "greenvilleLumberMillView",
      xQ = "greenvilleLumberTrackerView";
    class qQ extends TQ {
      constructor(ss, Qs, fs, Ts, Ds) {
        super(rQ, ss, fs), this.publishTracker = Qs, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = JQ, this.selectTab = ss => {
          this.tab = ss, this.set({
            ...this.getView(),
            tab: ss
          })
        }, this.selectOrder = ss => {
          this.selectedSlot = ss, this.set({
            ...this.getView(),
            selectedSlot: ss
          })
        }, this.selectWood = ss => {
          this.selectedWood = ss, this.set({
            ...this.getView(),
            selectedWood: ss
          })
        }, this.accept = ss => {
          this.findOrder(ss).vF || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          this.getView().tracked !== ss && this.findOrder(ss).vF && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const Qs = this.findOrder(ss);
          Qs.vF && Qs.ready && !this.getView().delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = ss => {
          this.getView().sellLines.some((Qs => {
            let [fs, Ts] = Qs;
            return Ts > 0 && (null === ss || ss === fs)
          })) && this.queue({
            action: "sell",
            item: ss
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new QQ(Ds, (ss => {
          Ts(function(ss) {
            return "sell" === ss.action ? null === ss.item ? `${ws}sell` : `${ws}sell ${ss.item}` : `${ws}${ss.action} ${ss.slot}`
          }(ss))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      GH(ss) {
        if ("open" === ss[0]) {
          const fs = ss[5],
            Ts = fs ? this.commands.takeAnswer() : null,
            ws = !this.getView().open;
          if (fs && ws) return;
          if (ws) this.onReopened(ss);
          else if (null !== Ts) {
            var Qs;
            this.line = null !== (Qs = function(ss, Qs, fs) {
              if ("deliver" === ss.action) {
                const [, Ts] = Qs[1][ss.slot];
                return fs[1][ss.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Ts
                }
              }
              if ("sell" !== ss.action) return null;
              let Ts = 0;
              return Qs[3].forEach(((Qs, ws) => {
                let [Ds, Ks] = Qs;
                null !== ss.item && ss.item !== Ds || (Ts += Math.max(0, Ks - fs[3][ws][1]))
              })), Ts > 0 ? {
                kind: "bought",
                count: Ts
              } : null
            }(Ts, this.board, ss)) && void 0 !== Qs ? Qs : this.line
          }
          this.board = ss, this.show(this.getBoardView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : uQ(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ss) {
        return this.getView().orders.find((Qs => Qs.slot === ss))
      }
      onReopened(ss) {
        let [, Qs, , fs] = ss;
        const Ts = Qs.map(uQ).find((ss => ss.vF && ss.ready)),
          ws = fs.findIndex((ss => {
            let [, Qs] = ss;
            return Qs > 0
          }));
        void 0 === Ts && -1 !== ws || (this.tab = "orders"), void 0 !== Ts && (this.selectedSlot = Ts.slot), -1 === ws || this.selectedWood < fs.length && fs[this.selectedWood][1] > 0 || (this.selectedWood = ws), this.line = JQ
      }
      getBoardView() {
        const [, ss, Qs, fs, Ts] = this.board;
        let ws = {
          open: !0,
          orders: ss.map(uQ),
          tracked: Qs,
          sellLines: fs,
          level: Ts,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Ds of this.commands.getPending()) ws = IQ(ws, Ds);
        return ws
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var mQ = fs(1531),
      iQ = fs(2192);

    function VQ(ss) {
      let {
        amount: Qs,
        item: fs = bs,
        Vl: Ts,
        inTile: ws = !1,
        iconRef: Ds
      } = ss;
      return (0, Zs.jsx)(mQ.h, {
        delayShow: 200,
        hoverOnly: ws,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Zs.jsx)(EQ, {
          item: fs,
          amount: Qs,
          Vl: Ts
        }),
        children: (0, Zs.jsxs)("span", {
          className: es()("GreenvilleBoardChip", {
            Short: void 0 !== Ts && Ts < Qs
          }),
          children: [(0, Zs.jsx)("span", {
            ref: Ds,
            className: "GreenvilleBoardChipIcon",
            children: (0, Zs.jsx)(OQ, {
              item: fs
            })
          }), Qs.toLocaleString()]
        })
      })
    }

    function EQ(ss) {
      let {
        item: Qs,
        amount: fs,
        Vl: Ts
      } = ss;
      const {
        t: ws
      } = (0, ks.D)(), Ds = (0, iQ.e)("itemInfo", (ss => ss[Qs]));
      return (0, Zs.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Zs.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Zs.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Zs.jsx)(OQ, {
              item: Qs
            })
          }), (0, Zs.jsx)(BQ, {
            item: Qs,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Ds || void 0 === Ds ? void 0 : Ds.description) && (0, Zs.jsx)(HQ.e, {
          text: Ds.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Ts && (0, Zs.jsxs)("div", {
          className: es()("GreenvilleChipTooltipHeld", {
            Short: Ts < fs
          }),
          children: [(0, Zs.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: ws("greenvilleGame:boardYouHave")
          }), (0, Zs.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Ts.toLocaleString()
            }), ` / ${fs.toLocaleString()}`]
          }), (0, Zs.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Zs.jsx)("span", {
              style: {
                width: (fs > 0 ? 100 * Math.min(1, Ts / fs) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function zQ(ss) {
      let {
        children: Qs
      } = ss;
      const fs = (0, Fs.useRef)(null);
      (0, Ys.g)(gs, fs);
      const Ts = (0, Ys.j)(gs, Ws());
      return (0, Zs.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Qs, (0, Zs.jsx)(VQ, {
          amount: Ts,
          iconRef: fs
        })]
      })
    }

    function YQ(ss, Qs, fs) {
      const Ts = (0, Fs.useRef)({
          slot: ss,
          vF: Qs
        }),
        ws = (0, Fs.useRef)(-1 / 0);
      return (0, Fs.useLayoutEffect)((() => {
        Ts.current.slot === ss && Ts.current.vF && !Qs && (ws.current = performance.now()), Ts.current = {
          slot: ss,
          vF: Qs
        }
      }), [ss, Qs]), () => {
        performance.now() - ws.current >= 500 && fs(ss)
      }
    }
    const gQ = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function bQ(ss, Qs) {
      return ss.vF ? ss.ready ? "Ready" : ss.slot === Qs ? "Tracking" : "Accepted" : "New"
    }

    function WQ(ss) {
      let {
        state: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)();
      return (0, Zs.jsx)("span", {
        className: es()("GreenvilleBoardBadge GreenvilleLumberState", Qs, {
          Muted: "Accepted" === Qs
        }),
        children: fs(`greenvilleGame:${gQ[Qs]}`)
      })
    }

    function XQ(ss) {
      let {
        order: Qs
      } = ss;
      return (0, Zs.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Qs.items.map((ss => {
          let [Qs, fs, Ts] = ss;
          const ws = Ts >= fs;
          return (0, Zs.jsxs)("span", {
            className: es()("GreenvilleLumberNeed", {
              Met: ws
            }),
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Zs.jsx)(OQ, {
                item: Qs
              })
            }), (0, Zs.jsx)(BQ, {
              item: Qs,
              className: "GreenvilleLumberNeedName"
            }), (0, Zs.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Ts, fs).toLocaleString(), "/", fs.toLocaleString()]
            }), (0, Zs.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: ws && "\u2713"
            })]
          }, Qs)
        }))
      })
    }

    function RQ(ss) {
      let {
        order: Qs,
        inTile: fs = !1
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return (0, Zs.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Zs.jsx)(VQ, {
          amount: Qs.gold,
          inTile: fs
        }), (0, Zs.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Ts("greenvilleGame:boardExpGain", {
            exp: Qs.exp
          })
        })]
      })
    }

    function PQ(ss) {
      let {
        view: Qs,
        order: fs,
        controller: Ts
      } = ss;
      const {
        t: ws
      } = (0, ks.D)(), {
        slot: Ds,
        items: Ks,
        vF: ls,
        ready: Fs
      } = fs, vs = YQ(Ds, ls, Ts.accept), Us = Ks.reduce(((ss, Qs) => {
        let [, fs, Ts] = Qs;
        return ss + Math.max(0, fs - Ts)
      }), 0);
      return (0, Zs.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!ls && (0, Zs.jsx)(FQ.h, {
          onClick: vs,
          children: ws("greenvilleGame:lumberBoardAccept")
        }), ls && (0, Zs.jsx)(FQ.o, {
          disabled: !Fs,
          loading: Qs.delivering.includes(Ds),
          onClick: () => {
            Ts.deliver(Ds)
          },
          children: ws("greenvilleGame:lumberBoardDeliver")
        }), ls && !Fs && (0, Zs.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: ws("greenvilleGame:lumberBoardDeliverMissing", {
            count: Us
          })
        }), ls && Ds !== Qs.tracked && (0, Zs.jsx)(FQ.P, {
          onClick: () => {
            Ts.track(Ds)
          },
          children: ws("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function oQ(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), ws = Qs.orders[Qs.selectedSlot], Ds = bQ(ws, Qs.tracked), Ks = ws.vF && ws.slot === Qs.tracked;
      return (0, Zs.jsxs)(nQ, {
        icon: (0, Zs.jsx)(OQ, {
          item: ws.items[0][0]
        }),
        name: Ts(`greenvilleGame:${ws.titleKey}`),
        badges: (0, Zs.jsxs)(Zs.Fragment, {
          children: [(0, Zs.jsx)(WQ, {
            state: Ds
          }), Ks && "Ready" === Ds && (0, Zs.jsx)(WQ, {
            state: "Tracking"
          })]
        }),
        children: [(0, Zs.jsx)(XQ, {
          order: ws
        }), (0, Zs.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:lumberBoardReward")
            }), (0, Zs.jsx)("dd", {
              children: (0, Zs.jsx)(RQ, {
                order: ws
              })
            })]
          })
        }), (0, Zs.jsx)(PQ, {
          view: Qs,
          order: ws,
          controller: fs
        })]
      })
    }

    function SQ(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsx)(yQ, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Qs.orders.map((ss => {
            const ws = bQ(ss, Qs.tracked);
            return (0, Zs.jsxs)(eQ, {
              icon: (0, Zs.jsx)(OQ, {
                item: ss.items[0][0]
              }),
              name: Ts(`greenvilleGame:${ss.titleKey}`),
              selected: ss.slot === Qs.selectedSlot,
              className: es()("GreenvilleLumberTicket", ws),
              onSelect: () => {
                fs.selectOrder(ss.slot)
              },
              children: [(0, Zs.jsx)(WQ, {
                state: ws
              }), (0, Zs.jsx)(XQ, {
                order: ss
              }), (0, Zs.jsx)(RQ, {
                order: ss,
                inTile: !0
              })]
            }, ss.slot)
          }))
        }), (0, Zs.jsx)(oQ, {
          view: Qs,
          controller: fs
        })]
      })
    }

    function sf(ss) {
      let {
        item: Qs
      } = ss;
      return (0, Zs.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Zs.jsx)(OQ, {
          item: Qs
        })
      })
    }

    function Qf(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), [ws, Ds, Ks] = Qs.sellLines[Qs.selectedWood], ls = function(ss, Qs) {
        let fs = 0,
          Ts = 0;
        for (const ws of ss.orders)
          if (ws.vF)
            for (const [ss, Ds, Ks] of ws.items) ss === Qs && (fs += Ds, Ts = Ks);
        return Math.min(fs, Ts)
      }(Qs, ws), Fs = Qs.sellLines.some((ss => {
        let [, Qs] = ss;
        return Qs > 0
      }));
      return (0, Zs.jsxs)(nQ, {
        icon: (0, Zs.jsx)(sf, {
          item: ws
        }),
        name: (0, Zs.jsx)(BQ, {
          item: ws
        }),
        badges: Ds > 0 && (0, Zs.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Ts("greenvilleGame:lumberBoardSellHeld", {
            count: Ds
          })
        }),
        children: [(0, Zs.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:boardYouHave")
            }), (0, Zs.jsx)("dd", {
              children: (ls + Ds).toLocaleString()
            })]
          }), (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:lumberBoardSellKept")
            }), (0, Zs.jsx)("dd", {
              children: ls.toLocaleString()
            })]
          }), (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:lumberBoardSellSpare")
            }), (0, Zs.jsx)("dd", {
              className: es()("GreenvilleLumberSpare", {
                None: 0 === Ds
              }),
              children: Ds.toLocaleString()
            })]
          }), (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:lumberBoardSellEach")
            }), (0, Zs.jsx)("dd", {
              children: (0, Zs.jsx)(VQ, {
                amount: Ks
              })
            })]
          })]
        }), (0, Zs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Zs.jsxs)(FQ.o, {
            disabled: 0 === Ds,
            onClick: () => {
              fs.sell(ws)
            },
            children: [Ds > 0 && Ts("greenvilleGame:lumberBoardSell", {
              count: Ds
            }), 0 === Ds && Ts(ls > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Zs.jsx)(FQ.h, {
            disabled: !Fs,
            onClick: () => {
              fs.sell(null)
            },
            children: Ts("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function ff(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsx)(yQ, {
          className: "GreenvilleLumberWoodPile",
          children: Qs.sellLines.map(((ss, ws) => {
            let [Ds, Ks, ls] = ss;
            return (0, Zs.jsxs)(eQ, {
              icon: (0, Zs.jsx)(sf, {
                item: Ds
              }),
              name: (0, Zs.jsx)(BQ, {
                item: Ds
              }),
              selected: ws === Qs.selectedWood,
              className: es()("GreenvilleLumberWood", {
                Spare: Ks > 0
              }),
              onSelect: () => {
                fs.selectWood(ws)
              },
              children: [Ks > 0 && (0, Zs.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Ts("greenvilleGame:lumberBoardSellHeld", {
                  count: Ks
                })
              }), (0, Zs.jsx)(VQ, {
                amount: ls,
                inTile: !0
              })]
            }, Ds)
          }))
        }), (0, Zs.jsx)(Qf, {
          view: Qs,
          controller: fs
        })]
      })
    }

    function Tf(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Gs.i)(pQ, Qs.getView()),
        {
          t: Ts
        } = (0, ks.D)(),
        ws = function(ss) {
          const {
            t: Qs
          } = (0, ks.D)();
          return "delivered" === ss.kind ? Qs("greenvilleGame:lumberTimbertoothThanks", {
            order: Qs(`greenvilleGame:${ss.titleKey}`)
          }) : "bought" === ss.kind ? Qs("greenvilleGame:lumberTimbertoothBought", {
            count: ss.count
          }) : Qs("greenvilleGame:lumberBoardIntro")
        }(fs.line);
      if (0 === fs.orders.length) return null;
      const Ds = fs.orders.filter((ss => ss.vF && ss.ready)).length,
        Ks = fs.sellLines.reduce(((ss, Qs) => {
          let [, fs] = Qs;
          return ss + fs
        }), 0);
      return (0, Zs.jsxs)(AQ, {
        open: fs.open,
        onDismiss: Qs.dismiss,
        title: Ts("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Zs.jsx)(zQ, {
          children: (0, Zs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ts("greenvilleGame:lumberBoardLevel", {
              level: fs.level
            })
          })
        }),
        tabs: (0, Zs.jsx)(MQ, {
          tabs: [{
            id: "orders",
            label: Ts("greenvilleGame:lumberBoardOrders"),
            badge: Ds > 0 && (0, Zs.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Ts("greenvilleGame:lumberBoardReadyCount", {
                count: Ds
              })
            })
          }, {
            id: "sell",
            label: Ts("greenvilleGame:lumberBoardSellHeading"),
            badge: Ks > 0 && (0, Zs.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Ts("greenvilleGame:lumberBoardSellHeld", {
                count: Ks
              })
            })
          }],
          selected: fs.tab,
          onSelect: Qs.selectTab
        }),
        status: {
          speaker: Ts("greenvilleGame:lumberTimbertoothName"),
          line: ws
        },
        children: ["orders" === fs.tab && (0, Zs.jsx)(SQ, {
          view: fs,
          controller: Qs
        }), "sell" === fs.tab && (0, Zs.jsx)(ff, {
          view: fs,
          controller: Qs
        })]
      })
    }

    function wf(ss) {
      let {
        controller: Qs
      } = ss;
      (0, Gs.i)(xQ, null);
      const {
        t: fs
      } = (0, ks.D)(), Ts = Qs.getTracker();
      return null === Ts ? null : (0, Zs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Zs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: fs(`greenvilleGame:${Ts.titleKey}`)
        }), (0, Zs.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Ts.items.map((ss => {
            let [Qs, fs, Ts] = ss;
            return (0, Zs.jsxs)("li", {
              className: es()("GreenvilleTrackerRow", {
                Done: Ts >= fs
              }),
              children: [(0, Zs.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Zs.jsx)(cs.e, {
                  itemName: Qs,
                  amount: 0
                })
              }), (0, Zs.jsx)(BQ, {
                item: Qs,
                className: "GreenvilleTrackerLabel"
              }), (0, Zs.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Ts, fs), "/", fs]
              })]
            }, Qs)
          }))
        }), Ts.ready && (0, Zs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: fs("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const Df = "greenvilleOreBuyerView",
      Kf = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class lf extends TQ {
      constructor(ss, Qs, fs, Ts) {
        super(Kf, ss, Qs), this.sales = void 0, this.serverLines = [], this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.sell = ss => {
          this.getView().lines.some((Qs => {
            let [fs, , , , Ts] = Qs;
            return Ts > 0 && (null === ss || ss === fs)
          })) && (this.sales.push(ss), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            lines: this.getLines()
          })
        }, this.sales = new QQ(Ts, fs, this.onAnswersTimedOut)
      }
      GH(ss) {
        if ("close" !== ss[0]) {
          const [, Qs, fs] = ss, Ts = "open" === ss[0] && ss[3];
          Ts && this.sales.takeAnswer();
          const ws = this.getView();
          if ((Ts || "refresh" === ss[0]) && !ws.open) return;
          this.serverLines = Qs;
          const Ds = Qs.findIndex((ss => ss[4] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: ws.open ? ws.selected : Math.max(0, Ds),
            level: fs
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ss = this.sales.getPending();
        return this.serverLines.map((Qs => {
          const [fs, Ts, ws, Ds, , Ks] = Qs;
          return ss.some((ss => null === ss || ss === fs)) ? [fs, Ts, ws, Ds, 0, Ks] : Qs
        }))
      }
    }

    function Ff(ss) {
      let {
        line: Qs,
        level: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), [, , , ws, Ds, Ks] = Qs;
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [Ds > 0 && (0, Zs.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Ts("greenvilleGame:oreBuyerHeld", {
            count: Ds
          })
        }), ws > fs && (0, Zs.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Zs.jsx)(lQ.e, {
            name: "lock"
          }), Ts("greenvilleGame:boardLevelBadge", {
            level: ws
          })]
        }), ws <= fs && Ks && (0, Zs.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Ts("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function vf(ss) {
      let {
        line: Qs
      } = ss;
      return (0, Zs.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Zs.jsx)(OQ, {
          item: Qs[0]
        })
      })
    }

    function Uf(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), ws = Qs.lines[Qs.selected], [Ds, Ks, ls, Fs, vs, Us] = ws, Hs = Fs > Qs.level, as = Qs.lines.some((ss => ss[4] > 0));
      return (0, Zs.jsxs)(nQ, {
        icon: (0, Zs.jsx)(vf, {
          line: ws
        }),
        name: (0, Zs.jsx)(BQ, {
          item: Ds
        }),
        badges: (0, Zs.jsx)(Ff, {
          line: ws,
          level: Qs.level
        }),
        children: [(0, Zs.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:boardYouHave")
            }), (0, Zs.jsx)("dd", {
              className: es()("GreenvilleOreHeld", {
                None: 0 === vs
              }),
              children: vs.toLocaleString()
            })]
          }), (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:oreBuyerPriceEach")
            }), (0, Zs.jsx)("dd", {
              children: (0, Zs.jsx)(VQ, {
                amount: Ks
              })
            })]
          }), (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:oreBuyerExpEach")
            }), (0, Zs.jsxs)("dd", {
              className: "GreenvilleOreExp",
              children: ["+", ls]
            })]
          })]
        }), Us && (0, Zs.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Ts("greenvilleGame:oreBuyerLegendary")
        }), Hs && (0, Zs.jsxs)(Zs.Fragment, {
          children: [(0, Zs.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Ts("greenvilleGame:oreBuyerLocked", {
              level: Fs
            })
          }), (0, Zs.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Ts("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Zs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Zs.jsxs)(FQ.o, {
            disabled: 0 === vs,
            onClick: () => {
              fs.sell(Ds)
            },
            children: [vs > 0 && Ts("greenvilleGame:oreBuyerSell", {
              count: vs
            }), 0 === vs && Ts("greenvilleGame:oreBuyerSellNone")]
          }), (0, Zs.jsx)(FQ.h, {
            disabled: !as,
            onClick: () => {
              fs.sell(null)
            },
            children: Ts("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Hf(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Gs.i)(Df, Qs.getView()),
        {
          t: Ts
        } = (0, ks.D)();
      return 0 === fs.lines.length ? null : (0, Zs.jsxs)(AQ, {
        open: fs.open,
        onDismiss: Qs.dismiss,
        title: Ts("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Zs.jsx)(zQ, {
          children: (0, Zs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ts("greenvilleGame:oreBuyerLevel", {
              level: fs.level
            })
          })
        }),
        status: {
          speaker: Ts("greenvilleGame:oreBuyerName"),
          line: Ts("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Zs.jsx)(yQ, {
          roomy: !0,
          children: fs.lines.map(((ss, ws) => {
            const [Ds, Ks, ls, Fs, vs, Us] = ss;
            return (0, Zs.jsxs)(eQ, {
              icon: (0, Zs.jsx)(vf, {
                line: ss
              }),
              name: (0, Zs.jsx)(BQ, {
                item: Ds
              }),
              selected: ws === fs.selected,
              locked: Fs > fs.level && 0 === vs,
              className: es()("GreenvilleOreTile", {
                Legendary: Us
              }),
              onSelect: () => {
                Qs.select(ws)
              },
              children: [(0, Zs.jsx)(Ff, {
                line: ss,
                level: fs.level
              }), (0, Zs.jsxs)("span", {
                className: "GreenvilleOrePrice",
                children: [(0, Zs.jsx)(VQ, {
                  amount: Ks,
                  inTile: !0
                }), (0, Zs.jsx)("span", {
                  className: "GreenvilleOreExp",
                  children: Ts("greenvilleGame:boardExpGain", {
                    exp: ls
                  })
                })]
              })]
            }, Ds)
          }))
        }), (0, Zs.jsx)(Uf, {
          view: fs,
          controller: Qs
        })]
      })
    }
    const af = {
      kind: "greet"
    };

    function Bf(ss) {
      return ss.every((ss => {
        let [, , Qs, fs] = ss;
        return fs >= Qs
      }))
    }

    function Of(ss) {
      let [Qs, fs, Ts, ws, Ds, Ks] = ss;
      return {
        slot: Qs,
        nameKey: fs,
        needs: Ts,
        exp: ws,
        gold: Ds,
        vF: Ks,
        ready: Bf(Ts)
      }
    }

    function Af(ss, Qs) {
      let [, , fs, Ts] = ss;
      return Qs ? fs : fs - Ts
    }

    function Mf(ss, Qs) {
      let [fs, Ts] = ss;
      return fs === Qs.item && null !== Ts === Qs.golden
    }

    function yf(ss, Qs) {
      return (Qs.golden ? ss.goldenLines : ss.sellLines).find((ss => Mf(ss, Qs)))
    }

    function ef(ss, Qs) {
      return "sell" === Qs.action ? Gf(function(ss, Qs, fs) {
        const Ts = ss => {
          if (null !== Qs && !Mf(ss, Qs)) return ss;
          const [Ts, ws, Ds, Ks, ls] = ss;
          return [Ts, ws, Ds - Af(ss, fs), fs ? 0 : Ks, ls]
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(Ts),
          goldenLines: nf(ss.goldenLines.map(Ts))
        }
      }(ss, Qs.kind, Qs.all)) : "accept" === Qs.action ? function(ss, Qs) {
        var fs;
        const {
          needs: Ts
        } = ss.orders[Qs], ws = ss => {
          const [Qs, fs, ws, Ds, Ks] = ss, ls = Nf(Ts, ss);
          return ls ? [Qs, fs, ws, Math.min(ws, Ds + ls[2]), Ks] : ss
        };
        return {
          ...ss,
          tracked: null !== (fs = ss.tracked) && void 0 !== fs ? fs : Qs,
          orders: ss.orders.map((ss => ss.slot === Qs ? {
            ...ss,
            vF: !0
          } : ss)),
          sellLines: ss.sellLines.map(ws),
          goldenLines: ss.goldenLines.map(ws)
        }
      }(ss, Qs.slot) : "track" === Qs.action ? {
        ...ss,
        tracked: Qs.slot
      } : Gf(function(ss, Qs) {
        const {
          needs: fs
        } = ss.orders[Qs], Ts = ss => {
          const [Qs, Ts, ws, Ds, Ks] = ss, ls = Nf(fs, ss);
          return ls ? [Qs, Ts, ws - ls[2], Ds - ls[2], Ks] : ss
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(Ts),
          goldenLines: nf(ss.goldenLines.map(Ts)),
          delivering: [...ss.delivering, Qs]
        }
      }(ss, Qs.slot))
    }

    function nf(ss) {
      return ss.filter((ss => {
        let [, , Qs] = ss;
        return Qs > 0
      }))
    }

    function Nf(ss, Qs) {
      let [fs, Ts] = Qs;
      return ss.find((ss => {
        let [Qs, ws] = ss;
        return Qs === fs && ws === Ts
      }))
    }

    function Gf(ss) {
      const Qs = (Qs, fs) => {
          const Ts = (null === fs ? ss.sellLines : ss.goldenLines).find((ss => {
            let [fs] = ss;
            return fs === Qs
          }));
          return Ts ? Ts[2] : 0
        },
        fs = ss.orders.map((fs => {
          if (ss.delivering.includes(fs.slot)) return fs;
          const Ts = fs.needs.map((ss => {
            let [fs, Ts, ws] = ss;
            return [fs, Ts, ws, Qs(fs, Ts)]
          }));
          return {
            ...fs,
            needs: Ts,
            ready: Bf(Ts)
          }
        }));
      return {
        ...ss,
        orders: fs
      }
    }

    function jf(ss) {
      let [, , , Qs, fs] = ss;
      return [...Qs, ...fs].reduce(((ss, Qs) => {
        let [, , fs] = Qs;
        return ss + fs
      }), 0)
    }
    const Cf = "greenvilleFarmBoardView",
      kf = "greenvilleFarmTrackerView",
      hf = {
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
        line: af
      };
    class Zf extends TQ {
      constructor(ss, Qs, fs, Ts, ws) {
        super(hf, ss, fs), this.publishTracker = Qs, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = af, this.selectTab = ss => {
          this.tab = ss, this.set(this.getBoardView())
        }, this.selectOrder = ss => {
          this.selectedOrder = ss, this.set(this.getBoardView())
        }, this.selectProduce = ss => {
          this.selectedProduce = ss, this.set(this.getBoardView())
        }, this.accept = ss => {
          this.getView().orders[ss].vF || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          const Qs = this.getView();
          Qs.tracked !== ss && Qs.orders[ss].vF && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const Qs = this.getView(),
            fs = Qs.orders[ss];
          fs.vF && fs.ready && !Qs.delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = (ss, Qs) => {
          this.queueSale({
            item: ss,
            golden: Qs
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new QQ(ws, (ss => {
          Ts(function(ss) {
            return "sell" !== ss.action ? `${Ds}${ss.action} ${ss.slot}` : ss.all ? `${Ds}sellAll` : null === ss.kind ? `${Ds}sell` : `${Ds}${ss.kind.golden?"sellGolden":"sell"} ${ss.kind.item}`
          }(ss))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      GH(ss) {
        if ("open" === ss[0]) {
          const fs = ss[7],
            Ts = fs ? this.commands.takeAnswer() : null,
            ws = !this.getView().open;
          if (fs && ws) return;
          const Ds = this.board;
          if (this.board = ss, ws) this.onReopened();
          else if (null !== Ts) {
            var Qs;
            this.line = null !== (Qs = function(ss, Qs, fs) {
              const Ts = fs[6] - Qs[6];
              if (Ts <= 0) return null;
              if ("deliver" === ss.action) return {
                kind: "delivered",
                nameKey: Qs[1][ss.slot][1],
                gold: Ts
              };
              const ws = jf(Qs) - jf(fs);
              return "sell" === ss.action && ws > 0 ? {
                kind: "sold",
                count: ws,
                gold: Ts
              } : null
            }(Ts, Ds, ss)) && void 0 !== Qs ? Qs : this.line
          }
          this.show(this.settleView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : Of(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = af;
        const ss = this.toView(this.board).orders.find((ss => ss.vF && ss.ready));
        ss && (this.tab = "orders", this.selectedOrder = ss.slot)
      }
      queueSale(ss, Qs) {
        const {
          sellLines: fs,
          goldenLines: Ts
        } = this.getView();
        [...fs, ...Ts].some((fs => Af(fs, Qs) > 0 && (null === ss || Mf(fs, ss)))) && this.queue({
          action: "sell",
          kind: ss,
          all: Qs
        })
      }
      toView(ss) {
        let [, Qs, fs, Ts, ws, Ds] = ss;
        return {
          open: !0,
          orders: Qs.map(Of),
          tracked: fs,
          sellLines: Ts,
          goldenLines: ws,
          level: Ds,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ss = this.toView(this.board);
        for (const Qs of this.commands.getPending()) ss = ef(ss, Qs);
        return {
          ...ss,
          selectedProduce: this.pickProduce(ss)
        }
      }
      settleView() {
        const ss = this.getBoardView();
        return this.commands.yH() && (this.selectedProduce = ss.selectedProduce), ss
      }
      pickProduce(ss) {
        var Qs, fs;
        const Ts = this.selectedProduce;
        if (Ts && yf(ss, Ts)) return Ts;
        if (Ts) return {
          item: Ts.item,
          golden: !1
        };
        const [ws, Ds] = null !== (Qs = null !== (fs = ss.goldenLines[0]) && void 0 !== fs ? fs : ss.sellLines.find((ss => {
          let [, , Qs] = ss;
          return Qs > 0
        }))) && void 0 !== Qs ? Qs : ss.sellLines[0];
        return {
          item: ws,
          golden: null !== Ds
        }
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var Lf = fs(1519);

    function df() {
      const ss = (0, Fs.useRef)(null);
      return (0, Lf.e)(ss), (0, Zs.jsx)("span", {
        ref: ss,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function tf(ss) {
      let {
        item: Qs,
        golden: fs
      } = ss;
      return (0, Zs.jsx)("span", {
        className: es()("GreenvilleFarmProduce", {
          Golden: fs
        }),
        children: (0, Zs.jsx)(OQ, {
          item: Qs
        })
      })
    }

    function Jf(ss) {
      let {
        item: Qs,
        goldenNameKey: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return null !== fs ? (0, Zs.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Ts(fs)
      }) : (0, Zs.jsx)(BQ, {
        item: Qs
      })
    }
    const rf = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function uf(ss, Qs) {
      return ss.vF ? ss.ready ? "Ready" : Qs ? "Tracking" : "Accepted" : "New"
    }

    function If(ss) {
      return ss.needs.some((ss => {
        let [, Qs] = ss;
        return null !== Qs
      }))
    }

    function pf(ss) {
      let {
        order: Qs
      } = ss;
      const [fs, Ts] = Qs.needs[0];
      return (0, Zs.jsx)(tf, {
        item: fs,
        golden: null !== Ts
      })
    }

    function xf(ss) {
      let {
        state: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)();
      return (0, Zs.jsx)("span", {
        className: es()("GreenvilleBoardBadge GreenvilleFarmState", Qs),
        children: fs(rf[Qs])
      })
    }

    function qf(ss) {
      let {
        needs: Qs
      } = ss;
      return (0, Zs.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Qs.map((ss => {
          let [Qs, fs, Ts, ws] = ss;
          const Ds = ws >= Ts;
          return (0, Zs.jsxs)("span", {
            className: es()("GreenvilleFarmNeed", {
              Met: Ds,
              Golden: null !== fs
            }),
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Zs.jsx)(tf, {
                item: Qs,
                golden: null !== fs
              })
            }), (0, Zs.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Zs.jsx)(Jf, {
                item: Qs,
                goldenNameKey: fs
              })
            }), (0, Zs.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Ds && "\u2713 ", Math.min(ws, Ts), "/", Ts]
            })]
          }, `${Qs}|${fs}`)
        }))
      })
    }

    function mf(ss) {
      let {
        order: Qs,
        inTile: fs = !1
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return (0, Zs.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Zs.jsx)(VQ, {
          amount: Qs.gold,
          inTile: fs
        }), (0, Zs.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Ts("greenvilleGame:boardExpGain", {
            exp: Qs.exp
          })
        })]
      })
    }

    function Vf(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), ws = Qs.orders[Qs.selectedOrder], {
        slot: Ds,
        nameKey: Ks,
        needs: ls,
        vF: Fs,
        ready: vs
      } = ws, Us = Ds === Qs.tracked, Hs = YQ(Ds, Fs, fs.accept), as = ls.reduce(((ss, Qs) => {
        let [, , fs, Ts] = Qs;
        return ss + Math.max(0, fs - Ts)
      }), 0);
      return (0, Zs.jsxs)(nQ, {
        icon: (0, Zs.jsx)(pf, {
          order: ws
        }),
        name: Ts(Ks),
        badges: (0, Zs.jsxs)(Zs.Fragment, {
          children: [(0, Zs.jsx)(xf, {
            state: uf(ws, Us)
          }), If(ws) && (0, Zs.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Ts("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Zs.jsx)(qf, {
          needs: ls
        }), (0, Zs.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:farmBoardReward")
            }), (0, Zs.jsx)("dd", {
              children: (0, Zs.jsx)(mf, {
                order: ws
              })
            })]
          })
        }), (0, Zs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Fs && (0, Zs.jsx)(FQ.h, {
            onClick: Hs,
            children: Ts("greenvilleGame:farmOrderAccept")
          }), Fs && Us && (0, Zs.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Zs.jsx)(lQ.e, {
              name: "crosshairs"
            }), Ts("greenvilleGame:farmOrderTracking")]
          }), Fs && !Us && (0, Zs.jsx)(FQ.P, {
            onClick: () => {
              fs.track(Ds)
            },
            children: Ts("greenvilleGame:farmOrderTrack")
          }), Fs && (0, Zs.jsx)(FQ.o, {
            disabled: !vs,
            loading: Qs.delivering.includes(Ds),
            onClick: () => {
              fs.deliver(Ds)
            },
            children: Ts("greenvilleGame:farmOrderDeliver")
          }), Fs && !vs && (0, Zs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Ts("greenvilleGame:farmBoardMissing", {
              count: as
            })
          })]
        })]
      })
    }

    function Ef(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsx)(yQ, {
          roomy: !0,
          children: Qs.orders.map((ss => (0, Zs.jsxs)(eQ, {
            icon: (0, Zs.jsx)(pf, {
              order: ss
            }),
            name: Ts(ss.nameKey),
            selected: ss.slot === Qs.selectedOrder,
            className: es()("GreenvilleFarmBasket", {
              WantsGolden: If(ss)
            }),
            onSelect: () => {
              fs.selectOrder(ss.slot)
            },
            children: [(0, Zs.jsx)(xf, {
              state: uf(ss, ss.slot === Qs.tracked)
            }), (0, Zs.jsx)(qf, {
              needs: ss.needs
            }), (0, Zs.jsx)(mf, {
              order: ss,
              inTile: !0
            })]
          }, ss.slot)))
        }), (0, Zs.jsx)(Vf, {
          view: Qs,
          controller: fs
        })]
      })
    }

    function zf(ss) {
      let {
        line: Qs,
        selected: fs,
        onSelect: Ts
      } = ss;
      const [ws, Ds, Ks, , ls] = Qs, Fs = null !== Ds;
      return (0, Zs.jsxs)(eQ, {
        icon: (0, Zs.jsx)(tf, {
          item: ws,
          golden: Fs
        }),
        name: (0, Zs.jsx)(Jf, {
          item: ws,
          goldenNameKey: Ds
        }),
        selected: fs,
        className: es()("GreenvilleFarmCrate", {
          Golden: Fs,
          Empty: 0 === Ks
        }),
        onSelect: Ts,
        children: [Fs && (0, Zs.jsx)(df, {}), Ks > 0 && (0, Zs.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Ks]
        }), (0, Zs.jsx)(VQ, {
          amount: ls,
          inTile: !0
        })]
      })
    }

    function Yf(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), ws = [...Qs.sellLines, ...Qs.goldenLines], Ds = ws.some((ss => Af(ss, !1) > 0)), Ks = ws.some((ss => Af(ss, !0) > 0));
      return (0, Zs.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Zs.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Ts("greenvilleGame:farmBoardPrices")
        }), (0, Zs.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Zs.jsx)(FQ.h, {
            disabled: !Ds,
            onClick: fs.sellSpare,
            children: Ts("greenvilleGame:farmStallSellSurplus")
          }), (0, Zs.jsx)(FQ.J, {
            disabled: !Ks,
            onClick: fs.sellAll,
            children: Ts("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function gf(ss) {
      let {
        line: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), [ws, Ds, Ks, ls, Fs] = Qs, vs = null !== Ds, Us = Af(Qs, !1);
      return (0, Zs.jsxs)(nQ, {
        icon: (0, Zs.jsx)(tf, {
          item: ws,
          golden: vs
        }),
        name: (0, Zs.jsx)(Jf, {
          item: ws,
          goldenNameKey: Ds
        }),
        badges: vs && (0, Zs.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Ts("greenvilleGame:farmBoardGolden")
        }),
        children: [vs && (0, Zs.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Ts("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Zs.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:boardYouHave")
            }), (0, Zs.jsx)("dd", {
              children: Ks
            })]
          }), ls > 0 && (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:farmBoardKept")
            }), (0, Zs.jsx)("dd", {
              children: ls
            })]
          }), (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:farmBoardSpare")
            }), (0, Zs.jsx)("dd", {
              children: Us
            })]
          }), (0, Zs.jsxs)("div", {
            children: [(0, Zs.jsx)("dt", {
              children: Ts("greenvilleGame:farmBoardPriceEach")
            }), (0, Zs.jsx)("dd", {
              children: (0, Zs.jsx)(VQ, {
                amount: Fs
              })
            })]
          })]
        }), (0, Zs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Us > 0 && (0, Zs.jsx)(FQ.o, {
            onClick: () => {
              fs.sell(ws, vs)
            },
            children: Ts("greenvilleGame:farmBoardSell", {
              count: Us
            })
          }), 0 === Ks && (0, Zs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Ts("greenvilleGame:farmStallNothing")
          }), Ks > 0 && 0 === Us && (0, Zs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Ts("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function bf(ss) {
      let {
        view: Qs,
        produce: fs,
        controller: Ts
      } = ss;
      const {
        t: ws
      } = (0, ks.D)(), Ds = ss => {
        const [Qs, ws] = ss;
        return (0, Zs.jsx)(zf, {
          line: ss,
          selected: Mf(ss, fs),
          onSelect: () => {
            Ts.selectProduce({
              item: Qs,
              golden: null !== ws
            })
          }
        }, `${Qs}|${null!==ws}`)
      };
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsxs)(yQ, {
          children: [(0, Zs.jsx)(Yf, {
            view: Qs,
            controller: Ts
          }), Qs.goldenLines.length > 0 && (0, Zs.jsxs)(Zs.Fragment, {
            children: [(0, Zs.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: ws("greenvilleGame:farmBoardGoldenCrops")
            }), Qs.goldenLines.map(Ds), (0, Zs.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Qs.sellLines.map(Ds)]
        }), (0, Zs.jsx)(gf, {
          line: yf(Qs, fs),
          controller: Ts
        })]
      })
    }

    function Wf(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Gs.i)(Cf, Qs.getView()),
        {
          t: Ts
        } = (0, ks.D)(),
        ws = function(ss) {
          const {
            t: Qs
          } = (0, ks.D)();
          return "delivered" === ss.kind ? Qs("greenvilleGame:tillieDelivered", {
            order: Qs(ss.nameKey),
            gold: ss.gold
          }) : "sold" === ss.kind ? Qs("greenvilleGame:tillieSold", {
            count: ss.count,
            gold: ss.gold
          }) : Qs("greenvilleGame:tillieGreet")
        }(fs.line),
        Ds = fs.selectedProduce;
      if (null === Ds) return null;
      const Ks = function(ss) {
        return ss.orders.filter((ss => ss.vF && ss.ready)).length
      }(fs);
      return (0, Zs.jsxs)(AQ, {
        open: fs.open,
        onDismiss: Qs.dismiss,
        title: Ts("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Zs.jsx)(zQ, {
          children: (0, Zs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ts("greenvilleGame:farmBoardLevel", {
              level: fs.level
            })
          })
        }),
        tabs: (0, Zs.jsx)(MQ, {
          tabs: [{
            id: "orders",
            label: Ts("greenvilleGame:farmBoardOrdersTab"),
            badge: Ks > 0 && (0, Zs.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Ts("greenvilleGame:farmBoardReadyCount", {
                count: Ks
              })
            })
          }, {
            id: "stall",
            label: Ts("greenvilleGame:farmBoardStallTab")
          }],
          selected: fs.tab,
          onSelect: Qs.selectTab
        }),
        status: {
          speaker: Ts("greenvilleGame:farmTillieName"),
          line: ws
        },
        children: ["orders" === fs.tab && (0, Zs.jsx)(Ef, {
          view: fs,
          controller: Qs
        }), "stall" === fs.tab && (0, Zs.jsx)(bf, {
          view: fs,
          produce: Ds,
          controller: Qs
        })]
      })
    }
    var Xf = fs(40500);

    function Rf(ss) {
      let {
        controller: Qs
      } = ss;
      (0, Gs.i)(kf, null);
      const {
        t: fs
      } = (0, ks.D)(), Ts = Qs.getTracker();
      return null === Ts ? null : (0, Zs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Zs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: fs(Ts.nameKey)
        }), (0, Zs.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Ts.needs.map((ss => {
            let [Qs, Ts, ws, Ds] = ss;
            return (0, Zs.jsxs)("li", {
              className: es()("GreenvilleTrackerRow", {
                Done: Ds >= ws,
                Golden: null !== Ts
              }),
              children: [(0, Zs.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Zs.jsx)(cs.e, {
                  itemName: Qs,
                  amount: 0
                })
              }), (0, Zs.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Ts ? (0, Xf.f)(fs, Qs) : fs(Ts)
              }), (0, Zs.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Ds, ws), "/", ws]
              })]
            }, `${Qs}|${Ts}`)
          }))
        }), Ts.ready && (0, Zs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: fs("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Pf = "greenvillePlaceView",
      of = "greenvilleMoodView";
    class Sf {
      constructor(ss, Qs) {
        this.publishPlace = ss, this.publishMood = Qs, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      GH(ss) {
        const Qs = performance.now();
        switch (ss[0]) {
          case "hudMood": {
            const [, fs, Ts, ws, Ds, Ks, ls] = ss;
            return this.mood = {
              energy: fs,
              earningsPercent: Ts,
              breakEvenEnergy: ws,
              restedEndsAt: Ds > 0 ? Qs + Ds : 0,
              adBoosted: Ks,
              luckPercent: ls
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Qs, fs, Ts] = ss;
            this.place = {
              kind: Qs,
              place: fs,
              levels: Ts
            };
            break
          }
          case "hudJob": {
            const [Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs] = ss;
            this.place = {
              kind: Qs,
              place: fs,
              job: Ts,
              level: ws,
              expInto: Ds,
              expNeeded: Ks,
              status: null === ls ? null : sT(ls),
              next: null === Fs ? null : {
                item: Fs[0],
                nameKey: Fs[1],
                level: Fs[2]
              },
              stats: vs.map((ss => {
                let [Qs, fs, Ts, ws] = ss;
                return {
                  stat: Qs,
                  value: fs,
                  max: Ts,
                  boosted: ws
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us] = ss;
            this.place = {
              kind: fs,
              houseName: Ts,
              ownerName: ws,
              isOwner: Ds,
              visitorsAllowed: Ks,
              pvp: ls,
              parkour: Fs,
              runStartedAt: vs < 0 ? null : this.getRunStart(Qs - vs),
              bestTimes: Us.map((ss => {
                let [Qs, fs] = ss;
                return {
                  playerName: Qs,
                  seconds: fs
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Qs, fs, Ts] = ss;
            this.place = {
              kind: Qs,
              eliminations: fs,
              wins: Ts
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ss) {
        var Qs;
        const fs = "hudHome" === (null === (Qs = this.place) || void 0 === Qs ? void 0 : Qs.kind) ? this.place.runStartedAt : null;
        return null !== fs && Math.abs(fs - ss) < 500 ? fs : ss
      }
    }

    function sT(ss) {
      switch (ss[0]) {
        case "hudTier":
          return {
            kind: ss[0], tierKey: ss[1], locked: ss[2]
          };
        case "hudBay":
          return {
            kind: ss[0], materialKey: ss[1], objectKey: ss[2], percent: ss[3]
          };
        case "hudBayEmpty":
          return {
            kind: ss[0]
          };
        case "hudFarmTier":
          return {
            kind: ss[0], goldenPercent: ss[1]
          }
      }
    }
    var QT = fs(4898),
      fT = fs(1335),
      TT = fs(192);
    const wT = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"i":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      DT = TT.i.BH,
      KT = 1e3 * DT,
      lT = DT,
      FT = lT + 2 * DT,
      vT = 4 * FT + lT;

    function UT(ss, Qs, fs) {
      return Qs >= ss.x0 && Qs <= ss.x1 && fs >= ss.z0 && fs <= ss.z1
    }
    const HT = wT.i,
      aT = Object.fromEntries(Object.entries(wT.e).map((ss => {
        let [Qs, {
          name: fs
        }] = ss;
        return [Qs, fs]
      })));

    function BT(ss, Qs) {
      return [KT + lT + ss * FT, KT + lT + Qs * FT]
    }

    function OT() {
      const ss = [];
      HT.forEach(((Qs, fs) => {
        Qs.forEach(((Qs, Ts) => {
          if ("residential" !== Qs.kind) return;
          const [ws, Ds] = BT(Ts, fs);
          for (const [fs, Ks, ls] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ss.push({
            chunk: [ws / DT + fs, 0, Ds / DT + Ks],
            facing: ls,
            neighbourhood: Qs.name
          })
        }))
      }));
      const Qs = KT + vT / 2,
        fs = ss => {
          let {
            chunk: fs
          } = ss;
          return Math.hypot(fs[0] * DT + DT / 2 - Qs, fs[2] * DT + DT / 2 - Qs)
        };
      return ss.sort(((ss, Qs) => fs(ss) - fs(Qs)))
    }
    const AT = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      MT = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function yT(ss, Qs) {
      switch (Qs) {
        case "quarry":
          return aT.quarry;
        case "demolitionYard":
          return aT.industry;
        case "marketStreet":
          return aT.market;
        case "farm":
          return aT.farm;
        case "lumberMill":
          return aT.lumberMill;
        case "supermarket":
          return ss("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ss(`greenvilleGame:${Qs}`)
      }
    }

    function eT(ss) {
      let {
        controller: Qs,
        children: fs
      } = ss;
      (0, Gs.i)(Pf, null);
      const [Ts, ws] = (0, Fs.useState)(null);
      (0, QT.h)(Ts, ".RightElements");
      const Ds = Qs.getPlace();
      return (0, Zs.jsx)(Ns.f, {
        placement: "topRight",
        children: (0, Zs.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, Zs.jsxs)("div", {
            ref: ws,
            className: "GreenvilleHudColumnStack",
            children: [fs, "hudTown" === (null === Ds || void 0 === Ds ? void 0 : Ds.kind) && (0, Zs.jsx)(NT, {
              levels: Ds.levels
            }), "hudJob" === (null === Ds || void 0 === Ds ? void 0 : Ds.kind) && (0, Zs.jsx)(cT, {
              job: Ds
            }), "hudHome" === (null === Ds || void 0 === Ds ? void 0 : Ds.kind) && Ds.bestTimes.length > 0 && (0, Zs.jsx)(GT, {
              home: Ds
            }), "hudSpleef" === (null === Ds || void 0 === Ds ? void 0 : Ds.kind) && (0, Zs.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, Zs.jsx)(nT, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Ds.eliminations],
                  ["greenvilleGame:spleefWins", Ds.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function nT(ss) {
      let {
        rows: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)();
      return (0, Zs.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Qs.map((ss => {
          let [Qs, Ts] = ss;
          return (0, Zs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: fs(Qs)
            }), (0, Zs.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Vs.f)(Ts)
            })]
          }, Qs)
        }))
      })
    }

    function NT(ss) {
      let {
        levels: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)();
      return (0, Zs.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Zs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: fs("greenvilleGame:jobs")
        }), (0, Zs.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Ks.map(((ss, Ts) => {
            const ws = Qs[Ts];
            return (0, Zs.jsxs)("li", {
              className: es()("GreenvilleJobsStripJob", {
                Max: ws >= 50
              }),
              "aria-label": fs("greenvilleGame:jobLevel", {
                job: fs(`greenvilleGame:${ss}`),
                level: ws
              }),
              children: [(0, Zs.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Zs.jsx)(cs.e, {
                  itemName: AT[ss],
                  amount: 0
                })
              }), (0, Zs.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: fs("greenvilleGame:levelShort", {
                  level: ws
                })
              })]
            }, ss)
          }))
        })]
      })
    }

    function cT(ss) {
      let {
        job: {
          stats: Qs,
          next: fs
        }
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [Qs.length > 0 && (0, Zs.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, Zs.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Qs.map((ss => {
              let {
                stat: Qs,
                value: fs,
                max: ws,
                boosted: Ds
              } = ss;
              return (0, Zs.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Zs.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Ts(MT[Qs])
                }), (0, Zs.jsxs)("span", {
                  className: es()("GreenvilleTrackerValue", {
                    Boosted: Ds
                  }),
                  children: [(0, Vs.f)(fs), null !== ws && `/${(0,Vs.f)(ws)}`]
                })]
              }, Qs)
            }))
          })
        }), null !== fs && (0, Zs.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Zs.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Ts("greenvilleGame:nextUnlock")
          }), (0, Zs.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Zs.jsx)(cs.e, {
                itemName: fs.item,
                amount: 0
              })
            }), (0, Zs.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Zs.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Ts(fs.nameKey)
              }), (0, Zs.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Ts("greenvilleGame:unlockAtLevel", {
                  level: fs.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function GT(ss) {
      let {
        home: Qs
      } = ss;
      const {
        t: fs,
        selectedLanguage: Ts
      } = (0, ks.D)(), ws = (0, iQ.f)("hiddenPlayerNames");
      return (0, Zs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Zs.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Zs.jsx)(lQ.e, {
            name: "trophy"
          }), fs("greenvilleGame:parkourBestTimes")]
        }), (0, Zs.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Qs.bestTimes.slice(0, 3).map(((ss, Qs) => {
            let {
              playerName: Ds,
              seconds: Ks
            } = ss;
            return (0, Zs.jsxs)("li", {
              className: es()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Qs
              }),
              children: [(0, Zs.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Qs + 1
              }), (0, Zs.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, fT.g)(Ds, ws)
              }), (0, Zs.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: fs("greenvilleGame:parkourTime", {
                  seconds: Ks.toLocaleString(Ts.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Qs}|${Ds}`)
          }))
        })]
      })
    }
    const jT = "greenvilleLevelUpsView";
    class CT {
      constructor(ss) {
        this.publishReveals = ss, this.reveals = [], this.token = 0, this.celebrate = (ss, Qs) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ss,
            gold: Qs,
            token: ++this.token
          }])
        }, this.revealed = ss => {
          this.setReveals(this.reveals.filter((Qs => Qs.token !== ss)))
        }
      }
      getReveals() {
        return this.reveals
      }
      GH(ss) {
        const [Qs, fs, Ts] = ss;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Qs,
          level: fs,
          unlocks: Ts.map((ss => {
            let [Qs, fs, Ts] = ss;
            return {
              item: Qs,
              nameKey: fs,
              level: Ts
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ss) {
        this.reveals = ss, this.publishReveals(ss)
      }
    }
    const kT = [{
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
      hT = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      ZT = Array.from({
        length: 16
      }, ((ss, Qs) => ({
        "--angle": 360 * Qs / 16 + Qs % 3 * 7 + "deg",
        "--distance": 5 + Qs % 4 * 1.2 + "rem",
        "--delay": Qs % 5 * 30 + "ms"
      })));

    function LT(ss) {
      let {
        controller: Qs
      } = ss;
      (0, Gs.i)(jT, null);
      const fs = Qs.getReveals();
      return 0 === fs.length ? null : (0, is.createPortal)((0, Zs.jsx)(dT, {
        reveal: fs[0],
        onDone: Qs.revealed
      }, fs[0].token), document.body)
    }

    function dT(ss) {
      let {
        reveal: Qs,
        onDone: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), ws = (0, Fs.useRef)(null), Ds = "levelUp" === Qs.kind ? Qs.unlocks : [], Ks = 0 === Ds.length ? 2600 : 4200;
      return (0, Fs.useLayoutEffect)((() => {
        const ss = document.querySelector(".GreenvilleTopBar");
        ss && ws.current.style.setProperty("--top-bar-bottom", `${ss.getBoundingClientRect().bottom}px`)
      }), []), (0, Fs.useEffect)((() => {
        const ss = ws.current.animate(kT, {
          duration: Ks,
          fill: "both"
        });
        return ss.onfinish = () => {
          fs(Qs.token)
        }, () => {
          ss.onfinish = null, ss.cancel()
        }
      }), [Qs, Ks, fs]), (0, Zs.jsxs)("div", {
        ref: ws,
        className: es()("GreenvilleLevelUpReveal", {
          Plain: 0 === Ds.length
        }),
        style: {
          "--reveal-ms": `${Ks}ms`,
          "--unlock-count": Ds.length
        },
        role: "status",
        children: [Ds.length > 0 && (0, Zs.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Zs.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Zs.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Zs.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Zs.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: ZT.map(((ss, Qs) => (0, Zs.jsx)("span", {
                style: ss
              }, Qs)))
            }), (0, Zs.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Ds.map((ss => (0, Zs.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Zs.jsx)(cs.e, {
                  itemName: ss.item,
                  amount: 0
                })
              }, `${ss.level}|${ss.nameKey}`)))
            })]
          })
        }), (0, Zs.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Qs.kind && (0, Zs.jsx)(tT, {
            levelUp: Qs
          }), "celebration" === Qs.kind && (0, Zs.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Ts(hT[Qs.celebration], {
              gold: (0, Vs.f)(Qs.gold)
            })
          })]
        })]
      })
    }

    function tT(ss) {
      let {
        levelUp: {
          job: Qs,
          level: fs,
          unlocks: Ts
        }
      } = ss;
      const {
        t: ws
      } = (0, ks.D)(), Ds = ws(`greenvilleGame:${Qs}`);
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [Ts.length > 0 && (0, Zs.jsxs)(Zs.Fragment, {
          children: [(0, Zs.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: ws("greenvilleGame:levelUpUnlockHeading", {
              job: Ds,
              level: 1 === Ts.length ? Ts[0].level : fs
            })
          }), (0, Zs.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Ts.map((ss => (0, Zs.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: ws(ss.nameKey)
            }, `${ss.level}|${ss.nameKey}`)))
          })]
        }), 0 === Ts.length && (0, Zs.jsxs)(Zs.Fragment, {
          children: [(0, Zs.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: ws("greenvilleGame:levelUpHeading")
          }), (0, Zs.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: ws("greenvilleGame:jobLevel", {
              job: Ds,
              level: fs
            })
          })]
        })]
      })
    }
    const JT = "greenvilleMarketView";

    function rT(ss) {
      return ss.map((ss => {
        let [Qs, fs, Ts, ws, Ds, Ks] = ss;
        return {
          key: `${Qs}|${fs}|${Ts}|${ws}|${Ds}`,
          icon: Qs,
          target: [fs, Ts, ws],
          item: Ds,
          label: Ks
        }
      }))
    }
    class uT {
      constructor(ss) {
        this.oU = ss, this.view = null
      }
      getView() {
        return this.view
      }
      GH(ss) {
        const Qs = performance.now();
        switch (ss[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: rT(ss[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [fs, Ts, ws, Ds] = ss;
            this.view = {
              job: {
                kind: fs,
                goods: Ts,
                tipEndsAt: Ds > 0 ? Qs + Ds : 0
              },
              waypoints: rT(ws)
            };
            break
          }
          case "marketDeliver": {
            const [fs, Ts, ws, Ds, Ks, ls] = ss;
            this.view = {
              job: {
                kind: fs,
                parcelsLeft: Ts,
                delivered: ws,
                gold: Ds,
                endsAt: Qs + ls
              },
              waypoints: rT(Ks)
            };
            break
          }
        }
        this.oU(this.view)
      }
    }
    var IT = fs(38694);
    const pT = [{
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

    function xT(ss) {
      var Qs;
      let {
        controller: fs
      } = ss;
      (0, Gs.i)(JT, null);
      const Ts = null === (Qs = fs.getView()) || void 0 === Qs ? void 0 : Qs.job;
      return "marketDeliver" !== (null === Ts || void 0 === Ts ? void 0 : Ts.kind) ? null : (0, Zs.jsx)(qT, {
        endsAt: Ts.endsAt,
        delivered: Ts.delivered
      })
    }

    function qT(ss) {
      let {
        endsAt: Qs,
        delivered: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), ws = Math.max(0, Math.ceil((0, IT.f)(Qs))), Ds = (0, Fs.useRef)(null), Ks = (0, Fs.useRef)(null), ls = (0, Fs.useRef)({
        endsAt: Qs,
        delivered: fs
      }), [vs, Us] = (0, Fs.useState)(null);
      (0, Fs.useLayoutEffect)((() => {
        const ss = fs > ls.current.delivered ? Math.round((Qs - ls.current.endsAt) / 1e3) : 0;
        var Ts;
        (ls.current = {
          endsAt: Qs,
          delivered: fs
        }, ss <= 0) || (Us((Qs => {
          var fs;
          return {
            seconds: ss,
            token: (null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.token) && void 0 !== fs ? fs : 0) + 1
          }
        })), window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (Ts = Ks.current) || void 0 === Ts || Ts.cancel(), Ks.current = Ds.current.animate(pT, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Qs, fs]), (0, Fs.useEffect)((() => () => {
        var ss;
        null === (ss = Ks.current) || void 0 === ss || ss.cancel()
      }), []);
      const Hs = Math.floor(ws / 60);
      return (0, Zs.jsxs)("div", {
        className: es()("GreenvilleMarketCountdown", {
          Urgent: ws < 10
        }),
        role: "timer",
        children: [(0, Zs.jsxs)("div", {
          ref: Ds,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Hs, ":", String(ws % 60).padStart(2, "0")]
        }), null !== vs && (0, Zs.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Us(null)
          },
          children: Ts("greenvilleGame:marketCountdownAdded", {
            seconds: vs.seconds
          })
        }, vs.token)]
      })
    }

    function mT(ss) {
      var Qs;
      let {
        controller: fs
      } = ss;
      (0, Gs.i)(JT, null);
      const Ts = null === (Qs = fs.getView()) || void 0 === Qs ? void 0 : Qs.job;
      return Ts ? (0, Zs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Ts.kind && (0, Zs.jsx)(ET, {
          shift: Ts
        }), "marketDeliver" !== Ts.kind && (0, Zs.jsx)(iT, {
          task: Ts
        })]
      }) : null
    }

    function iT(ss) {
      let {
        task: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)(), Ts = "marketPick" === Qs.kind && Qs.goods.every((ss => {
        let [, Qs] = ss;
        return 0 === Qs
      }));
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: fs("marketPick" === Qs.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Zs.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Qs.goods.map((ss => {
            let [Qs, Ts, ws] = ss;
            return (0, Zs.jsxs)("li", {
              className: es()("GreenvilleTrackerRow", {
                Done: 0 === Ts
              }),
              children: [(0, Zs.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Zs.jsx)(cs.e, {
                  itemName: Qs,
                  amount: 0
                })
              }), (0, Zs.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Xf.f)(fs, Qs)
              }), (0, Zs.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [ws - Ts, "/", ws]
              })]
            }, Qs)
          }))
        }), Ts && (0, Zs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: fs("greenvilleGame:marketPanelReturn")
        }), !Ts && 0 !== Qs.tipEndsAt && (0, Zs.jsx)(VT, {
          endsAt: Qs.tipEndsAt
        })]
      })
    }

    function VT(ss) {
      let {
        endsAt: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)(), Ts = Math.ceil((0, IT.f)(Qs));
      return Ts <= 0 ? null : (0, Zs.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: fs("greenvilleGame:marketPanelTip", {
          seconds: Ts
        })
      })
    }

    function ET(ss) {
      let {
        shift: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)();
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: fs("greenvilleGame:marketPanelDeliveries")
        }), (0, Zs.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Zs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: fs("greenvilleGame:marketPanelParcels")
            }), (0, Zs.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Qs.parcelsLeft
            })]
          }), (0, Zs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: fs("greenvilleGame:marketPanelDelivered")
            }), (0, Zs.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Qs.delivered
            })]
          }), (0, Zs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: fs("greenvilleGame:marketPanelEarned")
            }), (0, Zs.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Zs.jsx)(cs.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Zs.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Vs.f)(Qs.gold)
            })]
          })]
        }), 0 === Qs.parcelsLeft && (0, Zs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: fs("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const zT = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function YT(ss) {
      var Qs;
      let {
        market: fs,
        markers: Ts
      } = ss;
      (0, Gs.i)(JT, null);
      const ws = null === (Qs = fs.getView()) || void 0 === Qs ? void 0 : Qs.waypoints;
      return null !== ws && void 0 !== ws && ws.length ? (0, Zs.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: ws.map((ss => (0, Zs.jsx)(gT, {
          waypoint: ss,
          bind: Ts.waypoints.bindMarker(ss.key)
        }, ss.key)))
      }) : null
    }

    function gT(ss) {
      let {
        waypoint: {
          icon: Qs,
          item: fs,
          label: Ts
        },
        bind: ws
      } = ss;
      return (0, Zs.jsxs)(bT, {
        bind: ws,
        house: "marketHouse" === Qs,
        label: Ts,
        children: [null !== fs && (0, Zs.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Zs.jsx)(cs.e, {
            itemName: fs,
            amount: 0
          })
        }), null === fs && (0, Zs.jsx)(lQ.e, {
          name: zT[Qs]
        })]
      })
    }

    function bT(ss) {
      let {
        bind: Qs,
        house: fs,
        label: Ts,
        extra: ws,
        children: Ds
      } = ss;
      return (0, Zs.jsxs)("div", {
        ref: Qs,
        className: es()("GreenvilleMarketWaypoint", {
          House: fs
        }),
        children: [fs && (0, Zs.jsx)(WT, {}), (0, Zs.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Ds
        }), ws, (0, Zs.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Ts && (0, Zs.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Ts
          }), (0, Zs.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function WT() {
      const ss = (0, Fs.useRef)(null);
      return (0, Lf.e)(ss), (0, Zs.jsx)("span", {
        ref: ss,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const XT = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class RT {
      constructor(ss) {
        this.market = ss, this.waypoints = new Os.e(XT, "greenvilleGame:marketDistance")
      }
      frame(ss, Qs) {
        this.waypoints.setRender(ss);
        const fs = this.market.getView();
        if (fs && this.waypoints.hasMarkers())
          for (const {
              key: Ts,
              target: ws
            }
            of fs.waypoints) this.waypoints.update(Ts, ws[0], ws[1] + 1, ws[2], Qs)
      }
    }
    const PT = "greenvilleMapView",
      oT = {
        open: !1
      };
    class ST extends TQ {
      constructor(ss, Qs, fs) {
        super(oT, ss, Qs), this.nav = fs, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(ss) {
        super.set(ss), this.nav.setFullMapOpen(ss.open)
      }
    }
    var sw = fs(40710),
      Qw = fs(40702);
    const fw = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Tw(ss, Qs) {
      return Qs.map(((Qs, fs) => {
        const Ts = Qs.lastIndexOf(" "),
          ws = Qs.slice(Ts + 1);
        let Ds = fw[ws];
        return void 0 === Ds && (console.warn(`Greenville street "${Qs}" has no suffix abbreviation`), Ds = ws), {
          axis: ss,
          line: fs,
          name: Qs,
          shortName: Qs.slice(0, Ts),
          suffix: Ds
        }
      }))
    }
    const ww = {
        eastWest: Tw("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Tw("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Dw = {
        kind: "outside"
      };

    function Kw(ss, Qs, fs) {
      return 100 * (ss + 1) + Qs + (fs ? 1 : 0)
    }

    function lw(ss, Qs, fs, Ts) {
      return {
        x0: KT + ss,
        z0: KT + Qs,
        x1: KT + ss + fs - 1,
        z1: KT + Qs + Ts - 1
      }
    }
    let Fw = null;

    function vw(ss, Qs, fs, Ts) {
      if (Ts && "outside" !== Ts.kind) {
        const {
          box: fs
        } = Ts;
        if (!UT(fs, ss, Qs) && UT({
            x0: fs.x0 - 2,
            z0: fs.z0 - 2,
            x1: fs.x1 + 2,
            z1: fs.z1 + 2
          }, ss, Qs)) return Ts
      }
      return function(ss, Qs, fs) {
        const {
          eastWest: Ts,
          northSouth: ws
        } = ww;
        switch (ss.kind) {
          case "outside":
            return Dw;
          case "street": {
            const Qs = ss.segment * FT + lT,
              fs = ss.line * FT;
            return {
              kind: "street",
              box: "eastWest" === ss.axis ? lw(Qs, fs, FT - lT, lT) : lw(fs, Qs, lT, FT - lT),
              street: ww[ss.axis][ss.line],
              block: 100 * (ss.segment + 1)
            }
          }
          case "junction": {
            const Ds = lw(ss.column * FT, ss.row * FT, lT, lT),
              Ks = [Ts[ss.row], ws[ss.column]],
              ls = "street" === (null === fs || void 0 === fs ? void 0 : fs.kind) ? fs.street : "junction" === (null === fs || void 0 === fs ? void 0 : fs.kind) ? fs.along : null,
              Fs = ls && Ks.includes(ls) ? ls : Math.abs(Math.sin(Qs)) > Math.abs(Math.cos(Qs)) ? Ks[0] : Ks[1];
            return {
              kind: "junction",
              box: Ds,
              along: Fs,
              cross: Fs === Ks[0] ? Ks[1] : Ks[0]
            }
          }
          case "plot": {
            const Qs = ss.column * FT + lT + ss.dx * lT,
              fs = ss.row * FT + lT + ss.dz * lT,
              ws = 0 === ss.dz;
            return {
              kind: "plot",
              box: lw(Qs, fs, lT, lT),
              plotId: (Ds = (KT + Qs) / lT, Ks = (KT + fs) / lT, Fw || (Fw = new Map(OT().map(((ss, Qs) => {
                let {
                  chunk: fs
                } = ss;
                return [`${fs[0]},${fs[2]}`, Qs + 1]
              })))), Fw.get(`${Ds},${Ks}`)),
              number: Kw(ss.column, 0 === ss.dx ? 30 : 70, ws),
              street: Ts[ws ? ss.row : ss.row + 1],
              neighbourhood: ss.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Qs,
              row: fs,
              district: ws
            } = ss;
            return {
              kind: "tile",
              box: lw(Qs * FT + lT, fs * FT + lT, FT - lT, FT - lT),
              district: ws,
              number: Kw(Qs, 50, !0),
              street: Ts[fs]
            }
          }
        }
        var Ds, Ks
      }(function(ss, Qs) {
        const fs = ss - KT,
          Ts = Qs - KT;
        if (fs < 0 || Ts < 0 || fs >= vT || Ts >= vT) return {
          kind: "outside"
        };
        const ws = Math.floor(fs / FT),
          Ds = Math.floor(Ts / FT),
          Ks = fs - ws * FT - lT,
          ls = Ts - Ds * FT - lT;
        if (Ks < 0 && ls < 0) return {
          kind: "junction",
          column: ws,
          row: Ds
        };
        if (ls < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Ds,
          segment: ws
        };
        if (Ks < 0) return {
          kind: "street",
          axis: "northSouth",
          line: ws,
          segment: Ds
        };
        const Fs = HT[Ds][ws];
        return "residential" === Fs.kind ? {
          kind: "plot",
          column: ws,
          row: Ds,
          dx: Math.floor(Ks / lT),
          dz: Math.floor(ls / lT),
          neighbourhood: Fs.name
        } : {
          kind: "tile",
          column: ws,
          row: Ds,
          district: Fs.district
        }
      }(ss, Qs), fs, Ts)
    }

    function Uw(ss) {
      switch (ss.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${ss.along.name}|${ss.cross.name}`;
        case "plot":
        case "tile":
          return `${ss.kind}|${ss.number}|${ss.street.name}`;
        case "street":
          return `street|${ss.block}|${ss.street.name}`
      }
    }
    const Hw = TT.i.BH,
      aw = {
        origin: KT,
        size: vT,
        Tf: -2 * Hw,
        wf: 4 * Hw
      },
      Bw = new Set(["quarry", "industry"]);
    const Ow = {
        origin: 1562 * Hw,
        size: 13 * Hw,
        Tf: 0,
        wf: 5 * Hw
      },
      Aw = fs.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Mw = fs(40600),
      yw = fs(40706),
      ew = fs(41544),
      nw = fs(41539),
      Nw = fs(245);
    const Gw = TT.i.BH;
    class jw {
      constructor(ss, Qs, fs) {
        this.api = ss, this.map = Qs, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Gw, Gw), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.nO = !1, this.ids = new Uint16Array(Gw * Gw), this.tops = new Int32Array(Gw * Gw), this.edgeIds = new Uint16Array(Gw), this.edgeTops = new Int32Array(Gw), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ss => {
          this.cancelIdle = null;
          let Qs = !1;
          const fs = performance.now();
          let Ts = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const ws of this.order) {
              if (!this.readVersions(ws)) continue;
              const Ds = !ss.didTimeout && ss.timeRemaining() < 2;
              if (!Ts && (Ds || performance.now() - fs > 6)) {
                Qs = !0;
                break
              }
              Ts = !1, this.versions.set(this.current, ws * this.layers), this.paint(ws % this.columns, Math.floor(ws / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Qs ? 0 : 500)
        };
        const {
          origin: Ts,
          size: ws,
          Tf: Ds,
          wf: Ks
        } = Qs.area;
        this.columns = ws / Gw, this.lowestLayer = Ds / Gw, this.layers = (Ks - Ds) / Gw, this.plots = new Set(fs.map((ss => {
          let {
            chunkX: Qs,
            chunkZ: fs
          } = ss;
          return fs * this.columns + Qs
        }))), this.heights = new Int32Array(ws * ws).fill(ew.g), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = ws, this.canvas.height = ws, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== fs.length ? (this.focusOn(Ts + ws / 2, Ts + ws / 2), Promise.all([(0, nw.b)(), this.drawBakedMap()]).then((ss => {
          let [Qs] = ss;
          this.colours = {
            lookup: Qs,
            drawn: Qs.getDrawnIds()
          }
        }), (ss => {
          console.error("Greenville map: block colours failed to load", ss)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ss) {
        this.host = ss, null === ss || void 0 === ss || ss.replaceChildren(this.canvas)
      }
      focusOn(ss, Qs) {
        const {
          columns: fs
        } = this, {
          origin: Ts
        } = this.map.area, ws = Math.min(fs - 1, Math.max(0, Math.floor((ss - Ts) / Gw))), Ds = Math.min(fs - 1, Math.max(0, Math.floor((Qs - Ts) / Gw)));
        ws === this.focus.column && Ds === this.focus.row || (this.focus = {
          column: ws,
          row: Ds
        }, this.order = [...this.plots].sort(((ss, Qs) => Math.hypot(ss % fs - ws, Math.floor(ss / fs) - Ds) - Math.hypot(Qs % fs - ws, Math.floor(Qs / fs) - Ds))))
      }
      forget(ss, Qs) {
        const fs = Qs * this.columns + ss;
        this.stale[fs] = 1, this.versions.fill(NaN, fs * this.layers, (fs + 1) * this.layers)
      }
      dispose() {
        var ss, Qs;
        null !== this.timer && clearTimeout(this.timer), null === (ss = this.cancelIdle) || void 0 === ss || ss.call(this), this.host = null, this.nO = !0, null === (Qs = this.baked) || void 0 === Qs || Qs.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ss = await fetch(this.map.imageUrl);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          const Qs = await createImageBitmap(await ss.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.nO) return void Qs.close();
          this.baked = Qs, this.context.drawImage(Qs, 0, 0)
        } catch (ss) {
          console.error("Greenville map: the baked map failed to load", ss)
        }
      }
      schedule(ss) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Nw.c)(this.pass, {
            timeoutMs: 1e3
          })
        }), ss)
      }
      readVersions(ss) {
        const {
          origin: Qs
        } = this.map.area, fs = Qs / Gw + ss % this.columns, Ts = Qs / Gw + Math.floor(ss / this.columns);
        let ws = !1;
        for (let Ks = 0; Ks < this.layers; Ks++) {
          var Ds;
          const Qs = null !== (Ds = this.api.getChunkVersion(fs, this.lowestLayer + Ks, Ts)) && void 0 !== Ds ? Ds : 0;
          this.current[Ks] = Qs, ws ||= Qs !== this.versions[ss * this.layers + Ks]
        }
        return ws
      }
      repaintIfPainted(ss, Qs) {
        const fs = Qs * this.columns + ss;
        ss < this.columns && Qs < this.columns && 1 === this.painted[fs] && this.versions.fill(NaN, fs * this.layers, (fs + 1) * this.layers)
      }
      storeHeights(ss, Qs) {
        const {
          size: fs
        } = this.map.area;
        let Ts = !1,
          ws = !1;
        for (let Ds = 0; Ds < this.ids.length; Ds++) {
          const Ks = Ds % Gw,
            ls = Math.floor(Ds / Gw),
            Fs = (Qs * Gw + ls) * fs + ss * Gw + Ks,
            vs = 0 === this.ids[Ds] ? ew.g : this.tops[Ds];
          this.heights[Fs] !== vs && (Ts ||= Ks === Gw - 1, ws ||= ls === Gw - 1, this.heights[Fs] = vs)
        }
        Ts && this.repaintIfPainted(ss + 1, Qs), ws && this.repaintIfPainted(ss, Qs + 1)
      }
      readEdgeHeights(ss, Qs, fs, Ts, ws) {
        const {
          origin: Ds,
          size: Ks,
          Tf: ls,
          wf: Fs
        } = this.map.area;
        this.api.readColumnTops(ss, Qs, fs, Ts, ls, Fs, ws, this.edgeIds, this.edgeTops);
        const vs = fs - ss;
        for (let Us = 0; Us < Gw; Us++) {
          const fs = (Qs - Ds + Math.floor(Us / vs)) * Ks + ss - Ds + Us % vs;
          this.heights[fs] = 0 === this.edgeIds[Us] ? ew.g : this.edgeTops[Us]
        }
      }
      paint(ss, Qs, fs, Ts) {
        const {
          origin: ws,
          size: Ds,
          Tf: Ks,
          wf: ls
        } = this.map.area, Fs = Qs * this.columns + ss, vs = 1 === this.stale[Fs];
        this.stale[Fs] = 0;
        const Us = ws + ss * Gw,
          Hs = ws + Qs * Gw,
          as = Ds - (ss + 1) * Gw,
          {
            ids: Bs,
            tops: Os,
            heights: As
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(vs && (this.context.clearRect(as, Qs * Gw, Gw, Gw), this.baked && this.context.drawImage(this.baked, as, Qs * Gw, Gw, Gw, as, Qs * Gw, Gw, Gw), Bs.fill(0), this.storeHeights(ss, Qs)));
        this.painted[Fs] = 1, this.api.readColumnTops(Us, Hs, Us + Gw, Hs + Gw, Ks, ls, Ts, Bs, Os), this.storeHeights(ss, Qs), this.plots.has(Fs - 1) || this.readEdgeHeights(Us - 1, Hs, Us, Hs + Gw, Ts), this.plots.has(Fs - this.columns) || this.readEdgeHeights(Us, Hs - 1, Us + Gw, Hs, Ts);
        const Ms = this.image.data;
        for (let ys = 0; ys < Gw; ys++)
          for (let Ts = 0; Ts < Gw; Ts++) {
            const ws = 4 * (ys * Gw + Gw - 1 - Ts),
              Ks = Bs[ys * Gw + Ts];
            if (0 === Ks) {
              Ms[ws + 3] = 0;
              continue
            }
            const ls = ss * Gw + Ts,
              Fs = Qs * Gw + ys;
            fs.drawPixel(Ms, ws, Ks, Os[ys * Gw + Ts], As[(Fs - 1) * Ds + ls], As[Fs * Ds + ls - 1])
          }
        this.context.putImageData(this.image, as, Qs * Gw)
      }
    }
    const Cw = 5 * Math.PI / 180,
      kw = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class hw {
      constructor(ss) {
        this.onTerrainHost = ss, this.terrainHost = null, this.tH = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...kw
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ss => {
          this.terrainHost = ss, this.onTerrainHost()
        }, this.mountWorld = ss => {
          var Qs;
          this.tH = ss, this.written = {
            ...kw
          }, null === (Qs = this.worldResize) || void 0 === Qs || Qs.disconnect(), this.worldResize = null, ss && (this.worldResize = new ResizeObserver((ss => {
            let [Qs] = ss;
            this.worldPx = {
              width: Qs.contentRect.width,
              height: Qs.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ss))
        }, this.mountArrow = ss => {
          var Qs;
          this.arrowTrack = ss, this.arrow = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".GreenvilleNavArrow")) && void 0 !== Qs ? Qs : null, this.written = {
            ...kw
          }
        }, this.mountGoal = ss => {
          this.goalTrack = ss, ss && (ss.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ss) {
        this.goal = ss, this.goalTrack && (this.goalTrack.hidden = null === ss), this.written.left = NaN
      }
      write(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const {
          tH: ls,
          arrowTrack: Fs,
          arrow: vs,
          written: Us
        } = this;
        if (!ls || !Fs || !vs) return;
        const Hs = Math.abs(Math.atan2(Math.sin(fs - Us.heading), Math.cos(fs - Us.heading))),
          as = Ds !== Us.scale,
          {
            width: Bs,
            height: Os
          } = this.worldPx,
          As = as || !(Math.hypot((Ts - Us.left) * Bs, (ws - Us.top) * Os) < 1),
          Ms = as || !(Math.hypot(ss - Us.u, Qs - Us.v) * Math.min(Bs, Os) * Ds < 1);
        As && (this.written.left = Ts, this.written.top = ws, ls.style.transform = `translate(${100*Ts}%, ${100*ws}%) scale(${Ds})`, this.writeGoal(Ts, ws, Ds)), Ms && (this.written.u = ss, this.written.v = Qs, Fs.style.transform = `translate(${100*ss}%, ${100*Qs}%)`), (as || Hs >= Cw) && (vs.style.transform = `translate(-50%, -50%) scale(${1/Ds}) rotate(${180+180*fs/Math.PI}deg)`, this.written.heading = fs), as && (ls.style.setProperty("--greenville-map-unzoom", String(1 / Ds)), ls.style.setProperty("--greenville-map-fade", String(Ks)), this.written.scale = Ds)
      }
      writeGoal(ss, Qs, fs) {
        const {
          goal: Ts,
          goalTrack: ws
        } = this;
        if (!Ts || !ws) return;
        const Ds = ss + Ts[0] * fs - .5,
          Ks = Qs + Ts[1] * fs - .5,
          ls = Math.min(1, .4 / Math.max(Math.abs(Ds), Math.abs(Ks)));
        ws.style.transform = `translate(${100*(.5+Ds*ls)}%, ${100*(.5+Ks*ls)}%)`
      }
    }
    const Zw = "greenvilleNavAddress",
      Lw = "greenvilleNavPlots",
      dw = "greenvilleNavMarkers",
      tw = {
        kind: "outside"
      };
    class Jw {
      constructor(ss, Qs, fs, Ts) {
        this.map = ss, this.publishAddress = Qs, this.publishPlots = fs, this.publishMarkers = Ts, this.address = tw, this.addressKey = Uw(tw), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = yw.f, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new hw(this.placeTerrain), this.fullMap = new hw(this.placeTerrain);
        const {
          origin: ws,
          size: Ds
        } = ss.area;
        this.logLocalScale = Math.log(Ds / 80), this.plots = {
          plots: (ss.city ? OT() : []).map(((ss, Qs) => {
            let {
              chunk: fs,
              facing: Ts
            } = ss;
            return {
              plotId: Qs + 1,
              chunkX: fs[0] - ws / TT.i.BH,
              chunkZ: fs[2] - ws / TT.i.BH,
              facing: Ts,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ss) {
        this.terrain = new jw(ss, this.map, this.plots.plots)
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
      setGoal(ss) {
        const {
          origin: Qs,
          size: fs
        } = this.map.area;
        this.minimap.setGoal(ss && [(Qs + fs - ss.x) / fs, (ss.z - Qs) / fs])
      }
      GH(ss) {
        const Qs = [...this.plots.plots];
        for (const [Ds, Ks, ls] of "plotsAll" === ss[0] ? ss[1] : [ss[1]]) {
          const ss = Qs[Ds - 1];
          var fs;
          if (ss.state === Ks && ss.mine === ls || (Qs[Ds - 1] = {
              ...ss,
              state: Ks,
              mine: ls
            }), ss.state !== Ks) null === (fs = this.terrain) || void 0 === fs || fs.forget(ss.chunkX, ss.chunkZ)
        }
        this.plots = {
          plots: Qs,
          animate: "plotsOne" === ss[0]
        };
        const Ts = Qs.find((ss => ss.mine)),
          ws = this.map.area.origin / TT.i.BH;
        this.homeGate = Ts ? function(ss, Qs, fs) {
          const Ts = ss[0] * DT,
            ws = ss[2] * DT,
            Ds = DT / 2 + .5;
          return "north" === Qs ? [Ts + Ds, ws - fs] : [Ts + DT - Ds, ws + DT + fs]
        }([Ts.chunkX + ws, 0, Ts.chunkZ + ws], Ts.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ss) {
        this.markers = ss.map((ss => {
          const [Qs, fs] = [this.toMapUnits(ss[2]), this.toMapUnits(ss[3])];
          return "mapPlace" === ss[0] ? {
            kind: "place",
            place: ss[1],
            x: Qs,
            z: fs
          } : {
            kind: "npc",
            face: null === ss[1] ? "npc" : `npc_${ss[1]}`,
            x: Qs,
            z: fs
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ss) {
        ss !== this.fullMapOpen && (this.fullMapOpen = ss, this.fullMapZoom = yw.f, this.placeTerrain())
      }
      setFullMapZoom(ss) {
        this.fullMapZoom = ss
      }
      frame(ss, Qs, fs) {
        if (!Qs) return;
        const Ts = Math.floor(Qs[0]),
          ws = Math.floor(Qs[1]),
          Ds = Math.floor(Qs[2]),
          {
            origin: Ks,
            size: ls
          } = this.map.area;
        if (Ts !== this.block.x || ws !== this.block.y || Ds !== this.block.z) {
          Ts === this.block.x && Ds === this.block.z || (this.terrain.focusOn(Ts, Ds), this.address = vw(Ts, Ds, ss.cameraHeading, this.address)), this.block = {
            x: Ts,
            y: ws,
            z: Ds
          };
          const Qs = this.map.city && (Fs = this.address, vs = ws, Us = this.inSewers, !(vs >= (Us ? -1 : -3)) && ("street" === Fs.kind || "junction" === Fs.kind || "tile" === Fs.kind && !Bw.has(Fs.district))),
            fs = Uw(this.address);
          fs === this.addressKey && Qs === this.inSewers || (this.addressKey = fs, this.inSewers = Qs, this.publishAddress(this.address))
        }
        var Fs, vs, Us;
        const Hs = performance.now(),
          as = function(ss, Qs, fs, Ts) {
            return !ss || Ts || "tile" === Qs.kind && "quarry" === Qs.district ? 1 : fs || "plot" !== Qs.kind && "tile" !== Qs.kind ? 0 : 1
          }(this.map.city, this.address, fs, this.inSewers);
        if (this.zoom !== as) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ss = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Hs - this.lastFrameMs) / 150);
          this.zoom += (as - this.zoom) * (Number.isNaN(ss) ? 1 : ss), Math.abs(as - this.zoom) < .002 && (this.zoom = as)
        }
        this.lastFrameMs = Hs;
        const Bs = (Ks + ls - Qs[0]) / ls,
          Os = (Qs[2] - Ks) / ls,
          As = ss.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ss,
            x: Qs,
            y: fs
          } = this.fullMapZoom;
          this.fullMap.write(Bs, Os, As, Qs, fs, ss, 0)
        } else if (this.isMapShown()) {
          const ss = Math.exp(this.zoom * this.logLocalScale),
            Qs = Bs + (.5 - Bs) * this.zoom - Bs * ss,
            fs = Os + (.5 - Os) * this.zoom - Os * ss;
          this.minimap.write(Bs, Os, As, Qs, fs, ss, this.zoom)
        }
      }
      toMapUnits(ss) {
        return (ss - this.map.area.origin) / TT.i.BH
      }
    }
    const rw = vT / TT.i.BH,
      uw = `matrix(-1 0 0 1 ${rw} 0)`,
      Iw = .08,
      pw = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      xw = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      qw = {
        quarry: AT.mining,
        industry: AT.demolition,
        market: AT.market,
        lumberMill: AT.woodcutting,
        farm: AT.farming,
        dealership: "Light Blue Car"
      },
      mw = {
        drillBay: AT.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: AT.demolition,
        farmField: AT.farming,
        woods: AT.woodcutting
      },
      iw = HT.flatMap(((ss, Qs) => ss.map(((ss, fs) => ({
        tile: ss,
        x: 1 + 3 * fs,
        z: 1 + 3 * Qs
      }))))),
      Vw = iw.flatMap((ss => {
        let {
          tile: Qs,
          x: fs,
          z: Ts
        } = ss;
        return "residential" === Qs.kind ? [] : [{
          tile: Qs,
          x: fs,
          z: Ts
        }]
      })),
      Ew = iw.flatMap((ss => {
        let {
          tile: Qs,
          x: fs,
          z: Ts
        } = ss;
        return "residential" === Qs.kind ? [{
          name: Qs.name,
          x: fs,
          z: Ts
        }] : []
      })),
      zw = [...ww.eastWest, ...ww.northSouth],
      Yw = {
        "--greenville-sewers-fog": 32 / (2 * vT) * 100 + "%"
      },
      gw = {
        "--greenville-map-tile": 2 / rw * 100 + "cqw"
      };

    function bw(ss, Qs) {
      return {
        left: (rw - ss) / rw * 100 + "%",
        top: Qs / rw * 100 + "%"
      }
    }

    function Ww(ss) {
      let {
        axis: Qs,
        line: fs
      } = ss;
      const Ts = .3,
        ws = 3 * fs + Ts,
        Ds = rw - .6;
      return "eastWest" === Qs ? {
        x: Ts,
        y: ws,
        width: Ds,
        height: .4
      } : {
        x: ws,
        y: Ts,
        width: .4,
        height: Ds
      }
    }

    function Xw(ss) {
      let {
        controller: Qs,
        full: fs = !1
      } = ss;
      const Ts = fs ? Qs.fullMap : Qs.minimap;
      (0, Gs.i)(Lw, null), (0, Gs.i)(Zw, null);
      const ws = Qs.isInSewers(),
        {
          plots: Ds,
          animate: Ks
        } = Qs.getPlots(),
        {
          city: ls
        } = Qs.map;
      return (0, Zs.jsxs)("div", {
        className: es()("GreenvilleNavMap", {
          Full: fs,
          Sewers: ws
        }),
        style: fs ? gw : void 0,
        children: [(0, Zs.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Ts.mountWorld,
          children: (0, Zs.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [ls && (0, Zs.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${rw} ${rw}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Zs.jsxs)("g", {
                transform: uw,
                children: [(0, Zs.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: rw,
                  height: rw
                }), zw.map((ss => (0, Zs.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Ww(ss)
                }, ss.name))), Vw.map((ss => {
                  let {
                    tile: Qs,
                    x: fs,
                    z: Ts
                  } = ss;
                  return (0, Zs.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Qs.district,
                    x: fs,
                    y: Ts,
                    width: 2,
                    height: 2
                  }, Qs.district)
                })), Ds.map((ss => (0, Zs.jsx)(ow, {
                  plot: ss,
                  animate: Ks
                }, ss.plotId)))]
              })
            }), (0, Zs.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Ts.mountTerrain
            }), ls && (0, Zs.jsxs)(Zs.Fragment, {
              children: [(0, Zs.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${rw} ${rw}`,
                preserveAspectRatio: "none",
                children: (0, Zs.jsx)("g", {
                  transform: uw,
                  children: Ds.map((ss => (0, Zs.jsx)("rect", {
                    className: es()("GreenvilleNavLot", {
                      Vacant: "vacant" === ss.state,
                      Loading: "loading" === ss.state,
                      Mine: ss.mine
                    }),
                    x: ss.chunkX + Iw,
                    y: ss.chunkZ + Iw,
                    width: .84,
                    height: .84
                  }, ss.plotId)))
                })
              }), ws && (0, Zs.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Aw,
                alt: "",
                draggable: !1
              }), Vw.map((ss => {
                let {
                  tile: Qs,
                  x: fs,
                  z: Ts
                } = ss;
                const ws = qw[Qs.district];
                return ws && (0, Zs.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: bw(fs + 1, Ts + 1),
                  children: (0, Zs.jsx)(cs.e, {
                    itemName: ws,
                    amount: 0
                  })
                }, Qs.district)
              })), fs && (0, Zs.jsx)(Rw, {}), (0, Zs.jsx)(Pw, {
                controller: Qs
              })]
            }), (0, Zs.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Ts.mountArrow,
              children: [ws && (0, Zs.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Yw
              }), (0, Zs.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Zs.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Zs.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Ds.map((ss => ss.mine && (0, Zs.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: bw(ss.chunkX + .5, ss.chunkZ + ("north" === ss.facing ? 0 : 1)),
              children: (0, Zs.jsx)(lQ.e, {
                name: "house"
              })
            }, ss.plotId)))]
          })
        }), !fs && (0, Zs.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Qs.minimap.mountGoal,
          children: (0, Zs.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Zs.jsx)(lQ.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Rw() {
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: [Vw.map((ss => {
          let {
            tile: Qs,
            x: fs,
            z: Ts
          } = ss;
          return (0, Zs.jsx)("span", {
            className: es()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Qs.district in qw
            }),
            style: bw(fs + 1, Ts + 1),
            children: aT[Qs.district]
          }, Qs.district)
        })), Ew.map((ss => {
          let {
            name: Qs,
            x: fs,
            z: Ts
          } = ss;
          return (0, Zs.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: bw(fs + 1, Ts + 1),
            children: Qs
          }, Qs)
        }))]
      })
    }

    function Pw(ss) {
      let {
        controller: Qs
      } = ss;
      return (0, Gs.i)(dw, null), (0, Zs.jsx)(Zs.Fragment, {
        children: Qs.getMarkers().map(((ss, Qs) => (0, Zs.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: bw(ss.x, ss.z),
          children: ["npc" === ss.kind && (0, Zs.jsx)(Mw.c, {
            icon: ss.face
          }), "place" === ss.kind && (0, Zs.jsx)(cs.e, {
            itemName: mw[ss.place],
            amount: 0
          })]
        }, Qs)))
      })
    }
    const ow = (0, Fs.memo)((function(ss) {
      let {
        plot: Qs,
        animate: fs
      } = ss;
      const Ts = (0, Fs.useRef)(null),
        ws = (0, Fs.useRef)(Qs.state),
        Ds = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => {
        var ss;
        const Ks = ws.current;
        ws.current = Qs.state, Ks !== Qs.state && (null === (ss = Ds.current) || void 0 === ss || ss.cancel(), fs && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && ("built" === Qs.state ? Ds.current = Ts.current.animate(pw, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Qs.state && (Ds.current = Ts.current.animate(xw, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Qs.state]), (0, Fs.useEffect)((() => () => {
        var ss;
        null === (ss = Ds.current) || void 0 === ss || ss.cancel()
      }), []), (0, Zs.jsxs)(Zs.Fragment, {
        children: [(0, Zs.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Qs.chunkX + Iw,
          y: Qs.chunkZ + Iw,
          width: .84,
          height: .84
        }), (0, Zs.jsx)("rect", {
          ref: Ts,
          className: es()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Qs.state,
            Built: "built" === Qs.state,
            Mine: Qs.mine
          }),
          x: Qs.chunkX + Iw,
          y: Qs.chunkZ + Iw,
          width: .84,
          height: .84
        })]
      })
    }));

    function Sw(ss) {
      let {
        controller: Qs,
        nav: fs
      } = ss;
      const Ts = (0, Gs.i)(PT, Qs.getView()),
        {
          t: ws
        } = (0, ks.D)(),
        Ds = (0, Fs.useRef)(null);
      return (0, Zs.jsx)(AQ, {
        open: Ts.open,
        onDismiss: Qs.dismiss,
        title: ws("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Zs.jsxs)("div", {
          ref: Ds,
          className: "GreenvilleMapFrame",
          children: [(0, Zs.jsx)(Xw, {
            controller: fs,
            full: !0
          }), (0, Zs.jsx)(sD, {
            frame: Ds,
            nav: fs
          })]
        })
      })
    }

    function sD(ss) {
      let {
        frame: Qs,
        nav: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)(), ws = (0, Qw.b)(Qs, !0, "", 1);
      return (0, Fs.useEffect)((() => {
        fs.setFullMapZoom(ws.view)
      }), [fs, ws.view]), (0, Zs.jsx)(sw.e, {
        zoom: ws,
        zoomInLabel: Ts("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Ts("greenvilleGame:mapZoomOut")
      })
    }
    var QD = fs(2201),
      fD = fs(1628);

    function TD(ss) {
      let {
        controller: Qs,
        onOpen: fs
      } = ss;
      const [Ts, ws] = (0, Fs.useState)((() => Qs.isMapShown()));
      (0, Gs.f)(Zw, (() => {
        ws(Qs.isMapShown())
      }));
      const Ds = (0, zs.e)(),
        {
          isTouchScreen: Ks
        } = (0, ns.o)(["isTouchScreen"]),
        {
          t: ls
        } = (0, ks.D)(),
        [vs, Us] = (0, Fs.useState)(null);
      return function(ss) {
        (0, Fs.useLayoutEffect)((() => {
          if (!ss) return;
          const Qs = ss.closest(".GreenvilleHudColumnStack"),
            fs = new ResizeObserver((() => {
              ss.offsetWidth > 0 && Qs.style.setProperty("--greenville-map-width", `${ss.offsetWidth}px`)
            }));
          return fs.observe(ss), () => {
            fs.disconnect()
          }
        }), [ss])
      }(vs), (0, Zs.jsx)("div", {
        className: es()("GreenvilleNavRoom", {
          Hidden: Ds || !Ts
        }),
        children: (0, Zs.jsxs)("button", {
          ref: Us,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": ls("greenvilleGame:map"),
          ...(0, fD.f)(fs, "pointerup"),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          children: [(0, Zs.jsx)(Xw, {
            controller: Qs
          }), (0, Zs.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Ks && (0, Zs.jsx)(lQ.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Ks && (0, Zs.jsx)(QD.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const wD = fs.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      DD = fs.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      KD = {
        area: aw,
        imageUrl: wD,
        city: !0
      },
      lD = {
        area: Ow,
        imageUrl: DD,
        city: !1
      };

    function FD(ss) {
      return ss >= 75 ? "face-smile" : ss >= 50 ? "face-diagonal-mouth" : ss >= 25 ? "face-worried" : "face-dizzy"
    }

    function vD(ss) {
      const Qs = Math.round(ss);
      return `${Qs>0?"+":""}${Qs}%`
    }

    function UD(ss) {
      let {
        controller: Qs
      } = ss;
      (0, Gs.i)(of, null);
      const fs = Qs.getMood();
      return fs ? (0, Zs.jsx)(Ns.f, {
        placement: "statBars",
        children: (0, Zs.jsx)(HD, {
          mood: fs
        })
      }) : null
    }

    function HD(ss) {
      let {
        mood: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)(), Ts = function(ss) {
        const [, Qs] = (0, Fs.useState)(0);
        return (0, Fs.useEffect)((() => {
          const fs = ss - performance.now();
          if (fs <= 0) return;
          const Ts = window.setTimeout((() => {
            Qs((ss => ss + 1))
          }), fs);
          return () => {
            window.clearTimeout(Ts)
          }
        }), [ss]), ss > performance.now()
      }(Qs.restedEndsAt), {
        energy: ws,
        breakEvenEnergy: Ds,
        luckPercent: Ks
      } = Qs, ls = null !== Ks && void 0 !== Ks ? Ks : Qs.earningsPercent;
      return (0, Zs.jsxs)("div", {
        className: es()("GreenvilleMoodChip", {
          Exhausted: ws < 25,
          Rested: Ts,
          Tired: !Ts && ws < Ds && ws >= 25,
          Drained: !Ts && ws < 25
        }),
        role: "img",
        "aria-label": fs("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(ws)
        }),
        children: [(0, Zs.jsx)(lQ.e, {
          name: FD(ws),
          className: "GreenvilleMoodChipFace"
        }), Ts && (0, Zs.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: fs("greenvilleGame:moodRestedGlyph")
        }), (0, Zs.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Ds}%`
          },
          children: [(0, Zs.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Zs.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,ws))/100})`
              }
            })
          }), (0, Zs.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Ks && (0, Zs.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Zs.jsx)(cs.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Zs.jsxs)("span", {
          className: es()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(ls) > 0,
            Negative: Math.round(ls) < 0
          }),
          children: [null !== Ks && (0, Zs.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: fs("greenvilleGame:luck")
          }), vD(ls)]
        }), Qs.adBoosted && (0, Zs.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Zs.jsx)(lQ.e, {
            name: "bolt"
          })
        })]
      })
    }

    function aD(ss) {
      let {
        controller: Qs
      } = ss;
      (0, Gs.i)(Pf, null);
      const fs = Qs.getPlace();
      return "hudHome" !== (null === fs || void 0 === fs ? void 0 : fs.kind) || null === fs.runStartedAt ? null : (0, Zs.jsx)(BD, {
        startedAt: fs.runStartedAt
      })
    }

    function BD(ss) {
      let {
        startedAt: Qs
      } = ss;
      const fs = Math.max(0, Math.floor(-(0, IT.f)(Qs)));
      return (0, Zs.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Zs.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(fs / 60), ":", String(fs % 60).padStart(2, "0")]
        })
      })
    }
    const OD = "greenvilleSmugglerView",
      AD = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        rotatesAtMs: 0,
        pending: !1,
        status: null,
        boughtSlot: null,
        boughtCount: 0
      };
    class MD extends TQ {
      constructor(ss, Qs, fs, Ts, ws) {
        super(AD, ss, Qs), this.onBought = ws, this.purchases = void 0, this.day = 0, this.buy = ss => {
          const Qs = this.getView();
          !Qs.open || Qs.pending || Qs.soldOutSlots.includes(ss) || (this.purchases.push([this.day, ss]), this.set({
            ...Qs,
            pending: !0
          }))
        }, this.syncPending = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            pending: !this.purchases.yH()
          })
        }, this.purchases = new QQ(Ts, (ss => {
          let [Qs, Ts] = ss;
          fs(Qs, Ts)
        }), this.syncPending)
      }
      GH(ss) {
        if ("close" === ss[0]) return void this.close();
        const [, Qs, fs, Ts, ws, Ds] = ss;
        null !== Ds && this.purchases.takeAnswer();
        const Ks = this.getView();
        if (null !== Ds && !Ks.open) return;
        this.day = Qs;
        const [ls, Fs] = null !== Ds && void 0 !== Ds ? Ds : [null, null], vs = {
          open: !0,
          deals: fs,
          soldOutSlots: ws,
          rotatesAtMs: Date.now() + Ts,
          pending: !this.purchases.yH(),
          status: this.getStatus(ls, Fs),
          boughtSlot: ls,
          boughtCount: Ks.boughtCount + (null === ls ? 0 : 1)
        };
        null === Ds ? this.show(vs) : this.set(vs), null !== ls && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
      getStatus(ss, Qs) {
        return null !== ss ? {
          tone: "bought",
          key: "greenvilleGame:smugglerBought"
        } : null === Qs ? null : {
          tone: "refused",
          key: Qs
        }
      }
    }
    var yD = fs(40719);
    const eD = {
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

    function nD(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Gs.i)(OD, Qs.getView()),
        Ts = Ws(),
        {
          t: ws
        } = (0, ks.D)();
      return (0, Zs.jsx)(yD.e, {
        keys: eD,
        open: fs.open,
        onDismiss: Qs.dismiss,
        wallet: [{
          itemName: bs,
          amount: Ts
        }],
        deals: fs.deals.map(((ss, Qs) => {
          let [ws, Ds, Ks] = ss;
          return {
            slot: Qs,
            itemName: ws,
            displayName: (0, Zs.jsx)(BQ, {
              item: ws
            }),
            enchantmentTier: null,
            amount: Ds,
            prices: [{
              itemName: bs,
              amount: Ks,
              owned: Ts
            }],
            soldOut: fs.soldOutSlots.includes(Qs),
            justBought: fs.boughtSlot === Qs
          }
        })),
        rotatesAtMs: fs.rotatesAtMs,
        status: null === fs.status ? null : {
          tone: fs.status.tone,
          text: ws(fs.status.key)
        },
        pending: fs.pending,
        boughtCount: fs.boughtCount,
        onBuy: Qs.buy
      })
    }
    const ND = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      cD = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function GD(ss) {
      return ss ? `${ss.number}|${ss.street.name}` : ""
    }

    function jD(ss) {
      let {
        address: Qs,
        large: fs,
        rootRef: Ts
      } = ss;
      const ws = function(ss) {
          switch (ss.kind) {
            case "junction":
              return [{
                street: ss.along,
                number: null
              }, {
                street: ss.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: ss.street,
                number: ss.number
              }, null];
            case "street":
              return [{
                street: ss.street,
                number: ss.block
              }, null]
          }
        }(Qs),
        Ds = fs && "plot" === Qs.kind ? Qs.neighbourhood : null,
        Ks = (0, Fs.useRef)(null),
        ls = (0, Fs.useRef)(null),
        vs = (0, Fs.useRef)(ws),
        Us = (0, Fs.useRef)({
          large: fs,
          top: 0,
          height: 0
        }),
        Hs = (0, Fs.useRef)([]),
        as = (0, Fs.useRef)(null);
      (0, Fs.useLayoutEffect)((() => {
        const ss = vs.current;
        if (vs.current = ws, window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const Qs = [];
        if (GD(ss[0]) !== GD(ws[0]) && Qs.push(Ks.current.animate(ND, {
            duration: 180,
            easing: "ease-out"
          })), ws[1] && !ss[1] && Qs.push(ls.current.animate(cD, {
            duration: 220,
            easing: "ease-out"
          })), Qs.length > 0) {
          for (const ss of Hs.current) ss.cancel();
          Hs.current = Qs
        }
      }), [GD(ws[0]), GD(ws[1])]), (0, Fs.useLayoutEffect)((() => {
        var ss;
        const Qs = Ts.current,
          ws = Us.current;
        Us.current = {
          large: fs,
          top: Qs.offsetTop,
          height: Qs.offsetHeight
        }, ws.large === fs || 0 === ws.height || 0 === Qs.offsetHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (ss = as.current) || void 0 === ss || ss.cancel(), as.current = Qs.animate([{
          transform: `translateY(${ws.top-Qs.offsetTop}px) scale(${ws.height/Qs.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [fs, Ds, GD(ws[0]), GD(ws[1])]), (0, Fs.useEffect)((() => {
        const ss = Ts.current,
          Qs = new ResizeObserver((() => {
            Us.current = {
              ...Us.current,
              top: ss.offsetTop,
              height: ss.offsetHeight
            }
          }));
        return Qs.observe(ss.parentElement), () => {
          var ss;
          Qs.disconnect();
          for (const Qs of Hs.current) Qs.cancel();
          null === (ss = as.current) || void 0 === ss || ss.cancel()
        }
      }), [Ts]);
      const [Bs, Os] = ws;
      return (0, Zs.jsxs)("div", {
        ref: Ts,
        className: es()("GreenvilleNavSign", {
          Large: fs
        }),
        children: [(0, Zs.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Ds && (0, Zs.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Ds
          }), (0, Zs.jsx)(CD, {
            blade: Bs,
            textRef: Ks
          })]
        }), Os && (0, Zs.jsx)("div", {
          ref: ls,
          className: "GreenvilleNavBlade",
          children: (0, Zs.jsx)(CD, {
            blade: Os
          })
        })]
      })
    }

    function CD(ss) {
      let {
        blade: Qs,
        textRef: fs
      } = ss;
      return (0, Zs.jsxs)("span", {
        ref: fs,
        className: "GreenvilleNavBladeText",
        children: [null !== Qs.number && (0, Zs.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Qs.number
        }), (0, Zs.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Qs.street.shortName, " ", (0, Zs.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Qs.street.suffix
          })]
        })]
      })
    }
    const kD = "4rem",
      hD = `translateY(${kD}) scale(1.4)`,
      ZD = [{
        transform: hD,
        opacity: 0
      }, {
        transform: hD,
        opacity: 1,
        offset: .12
      }, {
        transform: hD,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      LD = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function dD(ss) {
      var Qs;
      let {
        controller: fs,
        nav: Ts
      } = ss;
      (0, Gs.i)(Pf, null), (0, Gs.i)(Zw, null);
      const {
        t: ws
      } = (0, ks.D)(), Ds = (0, zs.e)(), Ks = (0, Fs.useRef)(null), ls = (0, Fs.useRef)(null), vs = (0, Fs.useRef)(null), Us = (0, Fs.useRef)(null), Hs = (0, Fs.useRef)(null), as = (0, Fs.useRef)(null), Bs = (0, iQ.f)("hiddenPlayerNames"), Os = fs.getPlace(), As = Ts.getAddress(), Ms = Ts.isInSewers(), ys = Os && function(ss, Qs, fs, Ts, ws) {
        if (Ts) return {
          key: "sewers",
          name: ss("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Qs.kind) {
          case "hudTown":
            return "city" !== Qs.place ? {
              key: Qs.place,
              name: ss(`greenvilleGame:${Qs.place}`),
              eyebrow: null
            } : "tile" === fs.kind ? {
              key: `place|${aT[fs.district]}`,
              name: aT[fs.district],
              eyebrow: null
            } : "outside" === fs.kind ? {
              key: "city|outside",
              name: ss("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const fs = yT(ss, Qs.place);
            return {
              key: `place|${fs}`,
              name: fs,
              eyebrow: null
            }
          }
          case "hudHome": {
            const fs = Qs.isOwner ? ss("greenvilleGame:placeYourHouse") : ss("greenvilleGame:homePlayersHouse", {
                player: (0, fT.g)(Qs.ownerName, ws)
              }),
              Ts = `home|${Qs.ownerName}|${Qs.houseName}`;
            return null === Qs.houseName ? {
              key: Ts,
              name: fs,
              eyebrow: null
            } : {
              key: Ts,
              name: Qs.houseName,
              eyebrow: fs
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ss("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(ws, Os, As, Ms, Bs), es = ys ? ys.key : null;
      if ((0, Fs.useLayoutEffect)((() => {
          var ss, Qs, fs, Ts;
          if (null === es) return null === (fs = Us.current) || void 0 === fs || fs.cancel(), void(null === (Ts = Hs.current) || void 0 === Ts || Ts.cancel());
          if (Ks.current === es) return;
          if (Ks.current = es, Ds) return;
          const ws = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          null === (ss = Us.current) || void 0 === ss || ss.cancel(), Us.current = ls.current.animate(ws ? LD : ZD, {
            duration: ws ? 400 : 2200
          }), null === (Qs = Hs.current) || void 0 === Qs || Qs.cancel(), !ws && vs.current && (Hs.current = vs.current.animate(function(ss) {
            const Qs = `0 calc(${kD} + ${(1.4-1)*ss}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: Qs,
              offset: .12
            }, {
              translate: Qs,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(ls.current.offsetHeight), {
            duration: 2200
          }))
        }), [es]), (0, Fs.useEffect)((() => () => {
          var ss, Qs;
          null === (ss = Us.current) || void 0 === ss || ss.cancel(), null === (Qs = Hs.current) || void 0 === Qs || Qs.cancel()
        }), []), !Os) return null;
      let ns = "outside" === As.kind || Ms ? null : As;
      return !ys || "plot" !== As.kind && "tile" !== As.kind ? ys && ns && (null === (Qs = as.current) || void 0 === Qs ? void 0 : Qs.key) === ys.key && (ns = as.current.address) : as.current = {
        key: ys.key,
        address: As
      }, (0, Zs.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [ys && (0, Zs.jsx)(tD, {
          title: ys,
          tagRef: ls,
          job: Ms || "hudJob" !== Os.kind ? null : Os,
          home: Ms || "hudHome" !== Os.kind ? null : Os,
          sewers: Ms
        }), ns && (0, Zs.jsx)(jD, {
          address: ns,
          large: !ys,
          rootRef: vs
        })]
      })
    }

    function tD(ss) {
      let {
        title: Qs,
        tagRef: fs,
        job: Ts,
        home: ws,
        sewers: Ds
      } = ss;
      return (0, Zs.jsxs)("div", {
        ref: fs,
        className: es()("GreenvillePlaceTag", {
          Sewers: Ds
        }),
        role: "status",
        children: [null !== Qs.eyebrow && (0, Zs.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Qs.eyebrow
        }), (0, Zs.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Qs.name
        }), Ts && (0, Zs.jsx)(JD, {
          job: Ts
        }), ws && (0, Zs.jsx)(uD, {
          home: ws
        })]
      })
    }

    function JD(ss) {
      let {
        job: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)(), {
        level: Ts,
        expInto: ws,
        expNeeded: Ds
      } = Qs, Ks = 0 === Ds;
      return (0, Zs.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Zs.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Zs.jsx)(cs.e, {
            itemName: AT[Qs.job],
            amount: 0
          })
        }), (0, Zs.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: fs("greenvilleGame:levelShort", {
            level: Ts
          })
        }), (0, Zs.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Ks ? 100 : Math.round(ws / Ds * 100),
          children: (0, Zs.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Ks?1:Math.min(1,ws/Ds)})`
            }
          })
        }), !Ks && (0, Zs.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Vs.f)(ws), "/", (0, Vs.f)(Ds)]
        }), Ks && (0, Zs.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: fs("greenvilleGame:levelMax")
        }), null !== Qs.status && (0, Zs.jsx)(rD, {
          status: Qs.status
        })]
      })
    }

    function rD(ss) {
      let {
        status: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)();
      switch (Qs.kind) {
        case "hudTier":
          return (0, Zs.jsxs)("span", {
            className: es()("GreenvillePlaceChip", {
              Locked: Qs.locked
            }),
            children: [Qs.locked && (0, Zs.jsx)(lQ.e, {
              name: "lock"
            }), fs(`greenvilleGame:${Qs.tierKey}`)]
          });
        case "hudBay":
          return (0, Zs.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [fs("greenvilleGame:demolitionBayObject", {
              material: fs(`greenvilleGame:${Qs.materialKey}`),
              object: fs(`greenvilleGame:${Qs.objectKey}`)
            }), (0, Zs.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Zs.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Qs.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Zs.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: fs("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Zs.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: fs("greenvilleGame:farmGoldenChance", {
              percent: Qs.goldenPercent
            })
          })
      }
    }

    function uD(ss) {
      let {
        home: Qs
      } = ss;
      const {
        t: fs
      } = (0, ks.D)();
      return Qs.pvp || Qs.parkour || !Qs.visitorsAllowed ? (0, Zs.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Qs.pvp && (0, Zs.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: fs("greenvilleGame:houseChipPvp")
        }), Qs.parkour && (0, Zs.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: fs("greenvilleGame:houseChipParkour")
        }), !Qs.visitorsAllowed && (0, Zs.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Zs.jsx)(lQ.e, {
            name: "lock"
          }), fs("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const ID = "greenvilleTutorialView",
      pD = "target",
      xD = "home",
      qD = `${ls}go`,
      mD = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function iD(ss) {
      return null === ss ? "" : "jobs" === ss.kind ? ss.kind : `${ss.owner}|${ss.lineKey}|${ss.action}`
    }
    class VD {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.markers = ss, this.oU = Qs, this.send = fs, this.pacer = Ts, this.celebrate = ws, this.nav = Ds, this.view = mD, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = () => {
          this.press(qD)
        }, this.goTo = ss => {
          this.waiting = this.waiting.filter((ss => {
            let {
              command: Qs
            } = ss;
            return !Qs.startsWith(`${qD} `)
          })), this.press(`${qD} ${ss}`)
        }, this.skip = ss => {
          this.press(`${ls}skip ${ss}`)
        }, this.aB = ss => {
          const Qs = this.view.picker;
          null === Qs || Qs.movingIn || ss === this.picks.getLatest() || (this.picks.pushLatest(ss), this.set({
            ...this.view,
            picker: {
              ...Qs,
              selected: this.picks.getLatest()
            }
          }))
        }, this.moveIn = () => {
          const ss = this.view.picker;
          null === ss || ss.movingIn || (this.queue({
            command: `${ls}movein`,
            picker: !0
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, 15e3), this.set({
            ...this.view,
            picker: {
              ...ss,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const ss = this.view.picker;
          null !== ss && this.set({
            ...this.view,
            picker: {
              ...ss,
              selected: this.picks.getLatest()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ss = this.view.picker;
          null !== ss && void 0 !== ss && ss.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ss,
              selected: this.picks.getLatest(),
              movingIn: !1
            }
          }))
        }, this.flush = () => {
          if (!this.flushing) {
            for (this.flushing = !0; this.waiting.length > 0 && this.pacer.tryStart();) this.send(this.waiting.shift().command);
            this.flushing = !1
          }
        }, this.picks = new fQ("", Ts, (ss => {
          fs(`${ls}try ${ss}`)
        }), this.showLatestPick), this.unsubscribePacer = Ts.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      GH(ss) {
        switch (ss[0]) {
          case "tutCard": {
            const [, Qs, fs, Ts, ws, Ds, Ks, ls, Fs] = ss;
            this.setCard({
              kind: "step",
              owner: Qs,
              lineKey: fs,
              byDevice: Ts,
              count: ws,
              goal: Ds,
              action: Ks,
              target: ls && {
                x: ls[0],
                y: ls[1],
                z: ls[2],
                labelKey: ls[3]
              },
              skippable: Fs
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: ss[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Qs;
            const [, fs, Ts, ws] = ss, Ds = this.view.picker;
            ws && this.picks.takeAnswer(), this.picks.confirm(Ts), this.set({
              ...this.view,
              picker: {
                houses: fs.map((ss => {
                  let [Qs, fs, Ts] = ss;
                  return {
                    schemName: Qs,
                    icon: fs,
                    titleKey: Ts
                  }
                })),
                selected: this.picks.getLatest(),
                movingIn: null !== (Qs = null === Ds || void 0 === Ds ? void 0 : Ds.movingIn) && void 0 !== Qs && Qs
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
            this.celebrate(ss[1], ss[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: ss[1]
            })
        }
      }
      getTarget() {
        const ss = this.view.card;
        return "step" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const ss = this.nav.getHomeGate(),
          Qs = this.getTarget();
        return null === ss || Qs && Math.hypot(Qs.x - ss[0], Qs.z - ss[1]) < 12 ? null : ss
      }
      frame(ss, Qs) {
        if (this.markers.setRender(ss), !this.markers.hasMarkers()) return;
        const fs = this.getTarget();
        fs && this.markers.update(pD, fs.x, fs.y + 1, fs.z, Qs);
        const Ts = Qs && this.getShownHome();
        Ts && this.markers.update(xD, Ts[0], 2, Ts[1], Qs)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
      }
      setCard(ss) {
        iD(ss) !== iD(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((ss => {
          let {
            picker: Qs
          } = ss;
          return Qs
        }))), this.set({
          ...this.view,
          card: ss
        });
        const Qs = this.getTarget();
        this.nav.setGoal(Qs && {
          x: Qs.x,
          z: Qs.z
        })
      }
      set(ss) {
        this.view = ss, this.oU(ss)
      }
      press(ss) {
        const Qs = this.waiting.some((Qs => Qs.command === ss));
        this.pressed.has(ss) || Qs || (this.pressed.set(ss, setTimeout((() => {
          this.pressed.delete(ss)
        }), 3e3)), this.queue({
          command: ss,
          picker: !1
        }))
      }
      forgetPresses() {
        for (const ss of this.pressed.values()) clearTimeout(ss);
        this.pressed.clear()
      }
      queue(ss) {
        this.waiting.push(ss), this.flush()
      }
      dropPickerPresses() {
        this.picks.clear(), this.waiting = this.waiting.filter((ss => {
          let {
            picker: Qs
          } = ss;
          return !Qs
        })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
    }
    const ED = "GreenvilleHousePickerTitle";

    function zD() {}

    function YD(ss) {
      let {
        controller: Qs
      } = ss;
      (0, Gs.i)(ID, null);
      const fs = Qs.getView().picker;
      return (0, Zs.jsx)(aQ.d, {
        show: null !== fs,
        forcePointerUnlock: null !== fs,
        close: zD,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== fs && (0, Zs.jsx)(gD, {
          picker: fs,
          controller: Qs
        })
      })
    }

    function gD(ss) {
      let {
        picker: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return (0, Zs.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": ED,
        children: [(0, Zs.jsx)("h2", {
          id: ED,
          className: "GreenvilleHousePickerTitle",
          children: Ts("greenvilleGame:tutPickerTitle")
        }), (0, Zs.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Qs.houses.map((ss => {
            let {
              schemName: ws,
              icon: Ds,
              titleKey: Ks
            } = ss;
            const ls = ws === Qs.selected;
            return (0, Zs.jsxs)("button", {
              type: "button",
              className: es()("GreenvilleHousePickerHouse", {
                Selected: ls
              }),
              "aria-pressed": ls,
              disabled: Qs.movingIn,
              "data-pad-default-focus": ls || void 0,
              onClick: () => {
                fs.aB(ws)
              },
              children: [(0, Zs.jsx)("img", {
                src: `/textures/games/greenville/${Ds}`,
                alt: "",
                draggable: !1
              }), (0, Zs.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Ts(`greenvilleGame:${Ks}`)
              })]
            }, ws)
          }))
        }), (0, Zs.jsx)(FQ.o, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Qs.movingIn,
          onClick: fs.moveIn,
          children: Ts("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var bD = fs(40509);
    const WD = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function XD(ss) {
      let {
        controller: Qs,
        hud: fs
      } = ss;
      (0, Gs.i)(ID, null);
      const Ts = Qs.getView().card;
      return (0, Zs.jsxs)(Zs.Fragment, {
        children: ["step" === (null === Ts || void 0 === Ts ? void 0 : Ts.kind) && (0, Zs.jsx)(RD, {
          card: Ts,
          controller: Qs,
          hud: fs
        }), "jobs" === (null === Ts || void 0 === Ts ? void 0 : Ts.kind) && (0, Zs.jsx)(PD, {
          card: Ts,
          controller: Qs
        })]
      })
    }

    function RD(ss) {
      let {
        card: Qs,
        controller: fs,
        hud: Ts
      } = ss;
      const {
        t: ws
      } = (0, ks.D)(), {
        isTouchScreen: Ds
      } = (0, ns.o)(["isTouchScreen"]);
      (0, Gs.i)(Pf, null);
      const Ks = Ts.getPlace(),
        ls = "hudJob" === (null === Ks || void 0 === Ks ? void 0 : Ks.kind) && "quarry" === Ks.place,
        Fs = ws(`greenvilleGame:${Qs.lineKey}${Qs.byDevice&&Ds?"Touch":""}`, {
          count: (0, Vs.f)(Qs.count),
          goal: (0, Vs.f)(Qs.goal),
          target: Qs.target && ws(Qs.target.labelKey)
        }),
        vs = Qs.goal > 0,
        Us = "go" === Qs.action && (0, Zs.jsxs)(FQ.o, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: fs.go,
          children: [ws("greenvilleGame:tutGo"), !Ds && !ls && (0, Zs.jsx)(QD.e, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, Zs.jsxs)(SD, {
        heading: (0, Zs.jsxs)(Zs.Fragment, {
          children: [(0, Zs.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Fs
          }), vs && (0, Zs.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Vs.f)(Math.min(Qs.count, Qs.goal)), "/", (0, Vs.f)(Qs.goal)]
          })]
        }),
        compactAction: Us,
        children: [vs && (0, Zs.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Zs.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Qs.count/Qs.goal)}%`
            }
          })
        }), (Us || Qs.skippable) && (0, Zs.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [Us, Qs.skippable && (0, Zs.jsx)(oD, {
            owner: Qs.owner,
            controller: fs
          })]
        })]
      })
    }

    function PD(ss) {
      let {
        card: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return (0, Zs.jsxs)(SD, {
        heading: (0, Zs.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Ts("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, Zs.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Qs.places.map((ss => (0, Zs.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Zs.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Zs.jsx)(cs.e, {
                itemName: AT[WD[ss]],
                amount: 0
              })
            }), (0, Zs.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: yT(Ts, ss)
            }), (0, Zs.jsx)(FQ.o, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                fs.goTo(ss)
              },
              children: Ts("greenvilleGame:tutGo")
            })]
          }, ss)))
        }), (0, Zs.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, Zs.jsx)(oD, {
            owner: "guide",
            controller: fs
          })
        })]
      })
    }

    function oD(ss) {
      let {
        owner: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, ks.D)();
      return (0, Zs.jsx)(FQ.k, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          fs.skip(Qs)
        },
        children: Ts("guide" === Qs ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function SD(ss) {
      let {
        heading: Qs,
        compactAction: fs,
        children: Ts
      } = ss;
      const ws = (0, bD.f)(),
        [Ds, Ks] = (0, Fs.useState)(!1),
        ls = ws && !Ds;
      return (0, Zs.jsxs)("div", {
        className: es()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: ls
        }),
        children: [(0, Zs.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [ws && (0, Zs.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": Ds,
            ...(0, fD.f)((() => {
              Ks(!Ds)
            }), "pointerup"),
            children: [Qs, (0, Zs.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: Ds ? "\u25b4" : "\u25be"
            })]
          }), !ws && Qs, ls && fs]
        }), !ls && Ts]
      })
    }

    function sK(ss) {
      let {
        controller: Qs
      } = ss;
      (0, Gs.i)(ID, null), (0, Gs.i)(Lw, null);
      const {
        isTouchScreen: fs
      } = (0, ns.o)(["isTouchScreen"]), {
        t: Ts
      } = (0, ks.D)(), ws = Qs.getTarget(), Ds = Qs.getShownHome();
      return null === ws && null === Ds ? null : (0, Zs.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== ws && (0, Zs.jsx)(bT, {
          bind: Qs.markers.bindMarker(pD),
          house: !0,
          label: Ts(ws.labelKey),
          extra: fs && (0, Zs.jsx)(lQ.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Zs.jsx)(lQ.e, {
            name: "flag"
          })
        }), null !== Ds && (0, Zs.jsx)(bT, {
          bind: Qs.markers.bindMarker(xD),
          house: !0,
          label: Ts("greenvilleGame:tutMarkHome"),
          children: (0, Zs.jsx)(lQ.e, {
            name: "house"
          })
        })]
      })
    }
    const QK = function(ss, Qs, fs, ws) {
      let Ds, {
        localPlayerId: Ks
      } = ws;
      const ls = new Ms((ss => {
          vs.k.oU(As, ss)
        })),
        ys = new CT((ss => {
          vs.k.oU(jT, ss)
        })),
        es = {
          onGain: () => {
            Ds.playSound(Ks, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ss, Qs) => {
            Ds.playSound(Ks, "pickUp", .3, 1 + .5 * ss / Math.max(1, Qs - 1))
          }
        },
        ns = [],
        Ns = {
          open: ss => {
            for (const Qs of ns) Qs !== ss && Qs.onMenuClosed();
            (0, Bs.y)()
          },
          close: Bs.k,
          dismiss: Bs.o
        },
        cs = new Us.b,
        Gs = new lf((ss => {
          vs.k.oU(Df, ss)
        }), Ns, (ss => {
          Ds.sendCommand(null === ss ? Ts : `${Ts} ${ss}`)
        }), cs),
        Cs = new KQ((ss => {
          vs.k.oU(wQ, ss)
        }), Ns, (ss => {
          Ds.sendCommand(`demolition pick ${ss}`)
        }), cs),
        ks = new ZQ((ss => {
          vs.k.oU(kQ, ss)
        }), Ns, (ss => {
          Ds.sendCommand(`garage pick ${ss}`)
        }), cs),
        hs = new uT((ss => {
          vs.k.oU(JT, ss)
        })),
        Zs = new Sf((ss => {
          vs.k.oU(Pf, ss)
        }), (ss => {
          vs.k.oU(of, ss)
        })),
        Ls = new Jw(function(ss) {
          return "profIsland" === ss ? lD : KD
        }(fs), (ss => {
          vs.k.oU(Zw, ss)
        }), (ss => {
          vs.k.oU(Lw, ss)
        }), (ss => {
          vs.k.oU(dw, ss)
        })),
        ds = new ST((ss => {
          vs.k.oU(PT, ss)
        }), Ns, Ls);
      let ts = null,
        rs = null;
      const us = new qQ((ss => {
          vs.k.oU(pQ, ss)
        }), (ss => {
          vs.k.oU(xQ, ss)
        }), Ns, (ss => {
          Ds.sendCommand(ss)
        }), cs),
        Is = new Zf((ss => {
          vs.k.oU(Cf, ss)
        }), (ss => {
          vs.k.oU(kf, ss)
        }), Ns, (ss => {
          Ds.sendCommand(ss)
        }), cs),
        xs = new MD((ss => {
          vs.k.oU(OD, ss)
        }), Ns, ((ss, Qs) => {
          Ds.sendCommand(`smuggle ${ss} ${Qs}`)
        }), cs, (() => {
          (0, Hs.d)(Ds, Ks)
        }));
      ns.push(Gs, Cs, ks, us, Is, xs, ds);
      let qs = null,
        ms = null,
        is = null;
      return {
        onCreate: ss => {
          Ds = ss, Ls.start(ss), ts = new RT(hs), rs = new VD(new Os.e(XT, "greenvilleGame:marketDistance"), (ss => {
            vs.k.oU(ID, ss)
          }), (Qs => {
            ss.sendCommand(Qs)
          }), cs, ys.celebrate, Ls), qs = (0, Bs.L)((0, Fs.createElement)(Fs.Fragment, null, (0, Fs.createElement)(ps, {
            controller: ls
          }), (0, Fs.createElement)(LT, {
            controller: ys
          }), (0, Fs.createElement)(YT, {
            market: hs,
            markers: ts
          }), (0, Fs.createElement)(sK, {
            controller: rs
          }), (0, Fs.createElement)(YD, {
            controller: rs
          }), (0, Fs.createElement)(xT, {
            controller: hs
          }), (0, Fs.createElement)(dD, {
            controller: Zs,
            nav: Ls
          }), (0, Fs.createElement)(UD, {
            controller: Zs
          }), (0, Fs.createElement)(eT, {
            controller: Zs
          }, (0, Fs.createElement)(XD, {
            controller: rs,
            hud: Zs
          }), (0, Fs.createElement)(os, {
            sounds: es
          }), (0, Fs.createElement)(TD, {
            controller: Ls,
            onOpen: ds.open
          }), (0, Fs.createElement)(Rf, {
            controller: Is
          }), (0, Fs.createElement)(mT, {
            controller: hs
          }), (0, Fs.createElement)(wf, {
            controller: us
          })), (0, Fs.createElement)(aD, {
            controller: Zs
          })), {
            content: (0, Fs.createElement)(Fs.Fragment, null, (0, Fs.createElement)(Hf, {
              controller: Gs
            }), (0, Fs.createElement)(CQ, {
              controller: Cs
            }), (0, Fs.createElement)(tQ, {
              controller: ks
            }), (0, Fs.createElement)(Tf, {
              controller: us
            }), (0, Fs.createElement)(Wf, {
              controller: Is
            }), (0, Fs.createElement)(nD, {
              controller: xs
            }), (0, Fs.createElement)(Sw, {
              controller: ds,
              nav: Ls
            })),
            onClose: () => {
              for (const ss of ns) ss.onMenuClosed()
            }
          }), ms = (0, Bs.D)(ds.open), is = (0, as.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: ds.open
          })
        },
        onClose: () => {
          qs(), ms(), is(), Ls.dispose(), Gs.dropPresses(), Cs.dropPresses(), ks.dropPresses(), ts.waypoints.dispose(), us.dropPresses(), Is.dropPresses(), rs.dispose(), xs.dropPresses(), cs.dispose()
        },
        onAfterRender: (ss, Qs) => {
          const fs = Ds.getPositionView(Ks);
          ts.frame(Qs, fs), rs.frame(Qs, fs), Ls.frame(Qs, fs, Ds.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          "greenvilleBackpack" === ss ? ls.GH(Qs) : "greenvilleOreBuyer" === ss ? Gs.GH(Qs) : "greenvilleLumberMill" === ss ? us.GH(Qs) : "greenvilleDemolition" === ss ? Cs.GH(Qs) : "greenvilleGarage" === ss ? ks.GH(Qs) : "greenvilleFarmBoard" === ss ? Is.GH(Qs) : "greenvilleSmuggler" === ss ? xs.GH(Qs) : "greenvilleMarket" === ss ? hs.GH(Qs) : "greenvilleHud" === ss ? Zs.GH(Qs) : "greenvilleLevelUp" === ss ? ys.GH(Qs) : "greenvillePlots" === ss ? Ls.GH(Qs) : "greenvilleMapMarkers" === ss ? Ls.receiveMarkers(Qs) : "greenvilleTutorial" === ss && rs.GH(Qs)
        }
      }
    }
  },
  41544: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      g: () => Ks
    });
    var Ts = fs(10664);
    const ws = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Ds = [150, 150, 150],
      Ks = -2147483648;
    class ls {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var Qs, fs, Ks, ls, Fs;
        const vs = this.byId.get(ss);
        if (void 0 !== vs) return vs;
        const Us = null !== (Qs = null === (fs = Ts.i[ss]) || void 0 === fs ? void 0 : fs.name) && void 0 !== Qs ? Qs : "",
          Hs = Us.split("|")[0],
          as = null !== (Ks = this.averages[Us]) && void 0 !== Ks ? Ks : this.averages[Hs],
          Bs = null !== (ls = null !== (Fs = null === as || void 0 === as ? void 0 : as[0]) && void 0 !== Fs ? Fs : ws[Hs]) && void 0 !== ls ? ls : 0 === (null === as || void 0 === as ? void 0 : as.length) ? null : Ds;
        return this.byId.set(ss, Bs), Bs
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let Qs = 1; Qs < 65536; Qs++) void 0 !== Ts.i[Qs] && null !== this.get(Qs) && (ss[Qs] = 1);
        return ss
      }
      drawPixel(ss, Qs, fs, Ts, ws, Ds) {
        const ls = function(ss, Qs, fs) {
            const Ts = ss - Qs + (ss - fs);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Ts))
          }(Ts, ws === Ks ? Ts : ws, Ds === Ks ? Ts : Ds),
          Fs = this.get(fs);
        ss[Qs] = Fs[0] * ls, ss[Qs + 1] = Fs[1] * ls, ss[Qs + 2] = Fs[2] * ls, ss[Qs + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);