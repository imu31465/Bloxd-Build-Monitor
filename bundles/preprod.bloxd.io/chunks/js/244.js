export const id = 244;
export const ids = [244];
export const modules = {
  36723: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      g: () => Ys,
      j: () => Gs
    });
    var fs = xs(66);
    const Bs = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var ds;
        return null !== (ds = this.inFlight.get(ss)) && void 0 !== ds ? ds : 0
      }
      setInFlight(ss, ds) {
        this.getInFlight(ss) !== ds && (this.inFlight.set(ss, ds), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var ds, xs;
        return null !== (ds = null === (xs = this.landings.get(ss)) || void 0 === xs ? void 0 : xs.at(-1)) && void 0 !== ds ? ds : null
      }
      hasLanding(ss, ds) {
        var xs, fs;
        return null !== (xs = null === (fs = this.landings.get(ss)) || void 0 === fs ? void 0 : fs.includes(ds)) && void 0 !== xs && xs
      }
      addLanding(ss, ds) {
        var xs;
        const fs = null !== (xs = this.landings.get(ss)) && void 0 !== xs ? xs : [];
        return this.landings.set(ss, [...fs, ds]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== ds))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function Gs(ss, ds) {
      const [xs, Gs] = (0, fs.useState)((() => Bs.getInFlight(ss)));
      return (0, fs.useLayoutEffect)((() => {
        const ds = () => {
          Gs(Bs.getInFlight(ss))
        };
        return ds(), Bs.subscribe(ds)
      }), [ss]), Math.max(0, ds - xs)
    }

    function Ys(ss, ds) {
      let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, fs.useLayoutEffect)((() => {
        if (xs) return Bs.addLanding(ss, ds.current)
      }), [ss, ds, xs])
    }
  },
  42898: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(42904);
    async function Bs() {
      const {
        averageColors: ss
      } = await xs.e(259).then((() => xs(36915)));
      return new fs.d(ss)
    }
  },
  42873: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs
    });
    var fs = xs(39872),
      Bs = xs(1418),
      Gs = xs(1477),
      Ys = xs(41767),
      Xs = xs(41827);
    class rs {
      constructor(ss, ds) {
        var xs;
        this.classes = ss, this.distanceKey = ds, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.UK = !1, this.Qp = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Qp), null === (xs = window.visualViewport) || void 0 === xs || xs.addEventListener("resize", this.Qp)
      }
      bindMarker(ss) {
        const ds = this.refs.get(ss);
        if (ds) return ds;
        const xs = ds => {
          var fs;
          null === (fs = this.markers.get(ss)) || void 0 === fs || fs.stopObserving(), this.markers.delete(ss), ds && !this.UK ? (this.markers.set(ss, this.mount(ds)), this.refs.set(ss, xs)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, xs), xs
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, ds, xs, fs, Bs) {
        const Gs = this.markers.get(ss);
        Gs && (Gs.target ??= [0, 0, 0], Gs.target[0] = ds, Gs.target[1] = xs, Gs.target[2] = fs, this.place(Gs), this.EB(Gs, Bs && Math.hypot(ds - Bs[0], xs - Bs[1], fs - Bs[2])))
      }
      toggleClass(ss, ds, xs) {
        var fs;
        null === (fs = this.markers.get(ss)) || void 0 === fs || fs.root.classList.toggle(ds, xs)
      }
      dispose() {
        var ss;
        this.UK = !0, window.removeEventListener("resize", this.Qp), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.Qp);
        for (const ds of this.markers.values()) ds.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: ds,
          viewport: xs
        } = this;
        if (!ds || !ss.target) return;
        const fs = (50 - ds.screenBandPct.y) / 100 * xs.height,
          Bs = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + fs
          },
          Gs = ds.projectWorldPosToViewport(ss.target),
          rs = null !== Gs && void 0 !== Gs ? Gs : ds.projectWorldPosToScreenPos(ss.target),
          Es = (0, Xs.d)({
            x: rs.x,
            y: rs.y,
            text: Gs
          }, Bs, xs);
        (0, Ys.c)(ss.root, Math.round(100 * Es.x) / 100, Math.round(100 * Es.y) / 100)
      }
      EB(ss, ds) {
        if (null === ds) return void(null !== ss.metres && (ss.metres = null, ss.distance.textContent = ""));
        const xs = Date.now();
        (null === ss.metres || (0, fs.e)(ds, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(ds), ss.metresShownAt = xs, ss.distance.textContent = (0, Bs.B)(Gs.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ss.metres)
        }))
      }
      mount(ss) {
        const ds = {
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
          xs = ss.querySelector(`.${this.classes.labels}`),
          fs = new ResizeObserver((() => {
            ds.halfSize = {
              width: Math.max(ss.offsetWidth, xs.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, ds.labelsBelow = xs.offsetTop + xs.offsetHeight - ss.offsetHeight, this.place(ds)
          }));
        return fs.observe(ss, {
          box: "border-box"
        }), fs.observe(xs, {
          box: "border-box"
        }), ds.stopObserving = () => {
          fs.disconnect()
        }, ds
      }
    }
  },
  42891: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => lB
    });
    const fs = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Bs = xs(66),
      Gs = xs(19),
      Ys = xs(41977),
      Xs = xs(3875),
      rs = xs(3872),
      Es = xs(42873),
      qs = xs(4989);
    const Ns = "greenvilleBackpackView";
    class Ks {
      constructor(ss, ds) {
        this.EE = ss, this.onCentredBurst = ds, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      ZE(ss) {
        if ("hide" === ss[0]) this.view = null;
        else if ("show" === ss[0]) {
          var ds, xs;
          const [, fs, Bs, Gs, Ys] = ss;
          this.view = {
            bag: fs,
            capacity: Bs,
            shardsPerItem: Gs,
            pile: Ys.flatMap((ss => {
              let [ds, xs] = ss;
              return Array(xs).fill(ds)
            })),
            total: Ys.reduce(((ss, ds) => {
              let [, xs] = ds;
              return ss + xs
            }), 0),
            contents: Ys,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (ds = null === (xs = this.view) || void 0 === xs ? void 0 : xs.unload) && void 0 !== ds ? ds : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ss[0]} with no backpack shown`);
          if ("unload" === ss[0]) {
            const ds = this.view.total >= this.view.capacity && !(0, qs.c)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ss[1],
                bursting: ds
              }
            }, ds && this.startBurst()
          } else {
            var fs, Bs;
            const ds = ss[1],
              xs = this.view.contents.find((ss => {
                let [xs] = ss;
                return xs === ds
              })),
              Gs = this.view.contents.filter((ss => {
                let [xs] = ss;
                return xs !== ds
              })),
              Ys = null !== (fs = null === xs || void 0 === xs ? void 0 : xs[1]) && void 0 !== fs ? fs : 0,
              Xs = null !== (Bs = null === xs || void 0 === xs ? void 0 : xs[2]) && void 0 !== Bs ? Bs : 0;
            "shard" === ss[0] ? this.view = {
              ...this.view,
              contents: [...Gs, [ds, Ys, Xs + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Gs, [ds, Ys + 1, 0]],
              pile: [...this.view.pile, ds],
              arrival: {
                item: ds,
                token: ++this.arrivalToken,
                fromShards: Xs > 0
              }
            }
          }
        }
        this.EE(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ss;
          this.burstTimer = null;
          const ds = null === (ss = this.view) || void 0 === ss ? void 0 : ss.unload;
          ds && (this.view = {
            ...this.view,
            unload: {
              ...ds,
              bursting: !1
            }
          }, this.EE(this.view))
        }), 900)
      }
    }
    var ws = xs(1311),
      Ls = xs.n(ws),
      Vs = xs(39810),
      Fs = xs(2492),
      is = xs(4126),
      Os = xs(1765);
    const ps = xs.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const us = xs.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var gs = xs(1518);
    const es = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: ps,
          front: us
        }
      },
      Rs = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Ss = (0, Bs.forwardRef)((function(ss, ds) {
        let {
          bag: xs,
          contents: fs,
          pile: Bs,
          capacity: Gs,
          full: Ys,
          children: Xs
        } = ss;
        const rs = es[xs];
        return (0, gs.jsxs)("div", {
          ref: ds,
          className: Ls()("GreenvilleBackpackBag", rs.className, {
            Full: Ys
          }),
          children: [Xs, (0, gs.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: rs.back,
            alt: "",
            draggable: !1
          }), "rucksack" === xs && (0, gs.jsx)(Ws, {
            contents: fs,
            capacity: Gs
          }), "basket" === xs && (0, gs.jsx)(cs, {
            pile: Bs
          }), null !== rs.front && (0, gs.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: rs.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function bs() {
      for (const {
          back: ss,
          front: ds
        }
        of Object.values(es))
        for (const xs of null === ds ? [ss] : [ss, ds]) {
          const ss = new Image;
          ss.src = xs, ss.decode().catch((ss => {
            console.error("[greenville] bag art failed to load", xs, ss)
          }))
        }
    }

    function Ws(ss) {
      let {
        contents: ds,
        capacity: xs
      } = ss;
      const fs = [...ds].sort(((ss, ds) => {
        let [xs] = ss, [fs] = ds;
        return xs.localeCompare(fs)
      }));
      let Bs = 0;
      return (0, gs.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: fs.map((ss => {
          let [ds, fs] = ss;
          const Gs = Math.min(1 - Bs, fs / xs),
            Ys = (0, gs.jsx)(Hs, {
              item: ds,
              below: Bs,
              share: Gs
            }, ds);
          return Bs += Gs, Ys
        }))
      })
    }

    function cs(ss) {
      let {
        pile: ds
      } = ss;
      return (0, gs.jsx)(gs.Fragment, {
        children: ds.map(((ss, ds) => {
          const [xs, fs, Bs] = Rs[ds];
          return (0, gs.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${xs}%`,
              top: `${fs}%`,
              rotate: `${Bs}deg`
            },
            children: (0, gs.jsx)(Fs.d, {
              itemName: ss,
              amount: 0
            })
          }, ds)
        }))
      })
    }
    const Hs = (0, Bs.memo)((function(ss) {
      let {
        item: ds,
        below: xs,
        share: fs
      } = ss;
      return (0, gs.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${xs})`,
          height: `calc(var(--rise) * ${fs} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ss, xs) => (0, gs.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, gs.jsx)(Fs.d, {
            itemName: ds,
            amount: 0
          })
        }, xs)))
      })
    }));
    var vs = xs(88),
      Us = xs(16),
      Ts = xs(2314),
      ys = xs(1418);
    const Zs = [{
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

    function Cs(ss, ds) {
      const xs = ss.getBoundingClientRect(),
        fs = ds.left + ds.width / 2 - (xs.left + xs.width / 2);
      return ss.animate([{
        transform: `translate(${fs}px, ${ds.bottom-xs.bottom}px) scale(${ds.width/xs.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function As(ss) {
      let {
        view: ds,
        bursting: xs,
        leaving: fs,
        bagRef: Gs,
        cornerBag: Ys,
        leftFrom: Xs
      } = ss;
      const {
        t: rs
      } = (0, ys.I)(), {
        isTouchScreen: Es
      } = (0, Us.o)(["isTouchScreen"]), Ns = (0, Bs.useRef)(null), Ks = (0, Bs.useRef)(xs).current;
      return (0, Bs.useLayoutEffect)((() => {
        const ss = Ns.current,
          ds = Ks || (0, qs.c)() ? null : Cs(ss, Ys.current.getBoundingClientRect());
        return () => {
          Xs.current = ss.getBoundingClientRect(), null === ds || void 0 === ds || ds.cancel()
        }
      }), [Ks, Ys, Xs]), (0, Bs.useLayoutEffect)((() => {
        if (!xs || (0, qs.c)()) return;
        const ss = Gs.current.animate(Zs, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ss.cancel()
        }
      }), [xs, Gs]), (0, vs.createPortal)((0, gs.jsxs)("div", {
        className: Ls()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === ds.bag,
          Bursting: xs,
          Leaving: fs
        }),
        role: "status",
        children: [(0, gs.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: rs("basket" === ds.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, gs.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, gs.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, gs.jsx)("div", {
            ref: Ns,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, gs.jsx)(Ss, {
              ref: Gs,
              bag: ds.bag,
              contents: ds.contents,
              pile: ds.pile,
              capacity: ds.capacity,
              full: !xs
            })
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === ds.bag && rs("greenvilleGame:basketReturnClerk"), "rucksack" === ds.bag && Es && rs("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === ds.bag && !Es && (0, gs.jsxs)(gs.Fragment, {
            children: [(0, gs.jsx)(Ts.d, {
              noaAction: "SpecialAction2"
            }), rs("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var zs = xs(2367),
      as = xs(42893);
    const ls = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let os = 1;

    function ms(ss) {
      let {
        x: ds,
        y: xs
      } = ss;
      return {
        x: Math.min(Math.max(ds, 32), window.innerWidth - 32),
        y: Math.min(Math.max(xs, 32), window.innerHeight - 32)
      }
    }

    function Is(ss) {
      let {
        unload: ds,
        from: xs
      } = ss;
      const fs = (0, is.b)(),
        [Gs, Ys] = (0, Bs.useState)([]),
        [Xs, rs] = (0, Bs.useState)([]),
        Es = (0, Bs.useRef)(null),
        Ns = (0, Bs.useRef)(null === ds || void 0 === ds ? void 0 : ds.token);
      (0, Bs.useLayoutEffect)((() => {
        if (null !== ds && ds.token !== Ns.current && (Ns.current = ds.token, !fs && !(0, qs.c)())) {
          const ss = function(ss, ds) {
            const xs = Math.max(1, Math.min(4, Math.floor(14 / ss.items.length))),
              fs = [];
            for (const [Gs, Ys] of ss.items) {
              const ss = Math.min(Ys, xs);
              for (let ds = 0; ds < ss; ds++) fs.push({
                item: Gs,
                gain: ds === ss - 1 ? Ys : null
              })
            }
            const Bs = {
              x: ds.left + ds.width / 2,
              y: ds.top + .55 * ds.height
            };
            return fs.map(((ss, xs) => {
              let {
                item: Gs,
                gain: Ys
              } = ss;
              const Xs = (240 * (xs + .5) / fs.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                rs = ds.height * (.6 + .35 * Math.random());
              return {
                id: os++,
                item: Gs,
                order: xs,
                from: Bs,
                burstTo: ms({
                  x: Bs.x + Math.cos(Xs) * rs,
                  y: Bs.y + Math.sin(Xs) * rs
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Ys
              }
            }))
          }(ds, xs.current.getBoundingClientRect());
          Ys((ds => [...ds, ...ss]))
        }
      }), [ds]), (0, Bs.useEffect)((() => () => {
        var ss;
        null === (ss = Es.current) || void 0 === ss || ss.cancel()
      }), []);
      const Ks = (0, Bs.useCallback)(((ss, ds) => {
          var xs;
          null !== ds && void 0 !== ds && ds.slot && (null === (xs = Es.current) || void 0 === xs || xs.cancel(), Es.current = ds.element.animate(ls, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== ds && null !== ss.gain) {
            const xs = ds.element.getBoundingClientRect(),
              fs = {
                id: ss.id,
                item: ss.item,
                count: ss.gain,
                at: {
                  x: xs.left + xs.width / 2,
                  y: xs.top
                }
              };
            rs((ss => [...ss, fs]))
          }
          Ys((ds => ds.filter((ds => ds.id !== ss.id))))
        }), []),
        ws = (0, Bs.useCallback)((ss => {
          rs((ds => ds.filter((ds => ds.id !== ss))))
        }), []);
      return (0, vs.createPortal)((0, gs.jsxs)(gs.Fragment, {
        children: [Gs.map((ss => (0, gs.jsx)(ks, {
          flight: ss,
          onLanded: Ks
        }, ss.id))), Xs.map((ss => (0, gs.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ss.at.x,
            top: ss.at.y
          },
          onAnimationEnd: () => {
            ws(ss.id)
          },
          children: ["+", ss.count, (0, gs.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, gs.jsx)(Fs.d, {
              itemName: ss.item,
              amount: 0
            })
          })]
        }, ss.id)))]
      }), document.body)
    }

    function Qs(ss, ds, xs) {
      let {
        x: fs,
        y: Bs
      } = ss;
      return `translate(${fs}px, ${Bs}px) scale(${ds}) rotate(${xs}deg)`
    }

    function ks(ss) {
      let {
        flight: ds,
        onLanded: xs
      } = ss;
      const fs = (0, Bs.useRef)(null);
      return (0, Bs.useEffect)((() => {
        const {
          from: ss,
          burstTo: Bs,
          spinDeg: Gs,
          order: Ys
        } = ds, Xs = fs.current, rs = Xs.animate([{
          transform: Qs(ss, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: Qs(Bs, 1.3, Gs),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Ys,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let Es = null;
        return rs.onfinish = () => {
          const ss = function(ss) {
            const ds = zs.gameBridge.latest("hotbar").items.findIndex((ds => (null === ds || void 0 === ds ? void 0 : ds.name) === ss)),
              xs = -1 === ds ? null : (0, as.c)(ds);
            if (null !== xs) return {
              element: xs,
              slot: !0
            };
            const fs = document.querySelector(".HotBar");
            return null === fs ? null : {
              element: fs,
              slot: !1
            }
          }(ds.item);
          if (null === ss) return void xs(ds, null);
          const fs = ss.element.getBoundingClientRect();
          Es = Xs.animate([{
            transform: Qs(Bs, 1.3, Gs),
            easing: "ease-out"
          }, {
            transform: Qs({
              x: Bs.x,
              y: Bs.y - 24
            }, 1.4, 1.1 * Gs),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: Qs({
              x: fs.left + fs.width / 2,
              y: fs.top + fs.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Ys,
            fill: "both"
          }), Es.onfinish = () => {
            xs(ds, ss)
          }
        }, () => {
          rs.onfinish = null, rs.cancel(), null !== Es && (Es.onfinish = null, Es.cancel())
        }
      }), [ds, xs]), (0, gs.jsx)("div", {
        ref: fs,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, gs.jsx)(Fs.d, {
          itemName: ds.item,
          amount: 0
        })
      })
    }
    const Ps = 1800,
      ns = [{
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
      Ms = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let ts = 1;

    function hs(ss) {
      let {
        controller: ds
      } = ss;
      (0, Os.f)(Ns, null), (0, Bs.useEffect)(bs, []);
      const xs = ds.getView();
      return null === xs ? null : (0, gs.jsx)(Vs.h, {
        placement: "bottomLeft",
        children: (0, gs.jsx)(Ds, {
          view: xs
        })
      })
    }

    function Ds(ss) {
      let {
        view: ds
      } = ss;
      const xs = (0, is.b)(),
        [fs, Gs] = (0, Bs.useState)([]),
        Ys = (0, Bs.useRef)(null),
        Xs = (0, Bs.useRef)(null),
        rs = (0, Bs.useRef)(null),
        Es = (0, Bs.useRef)(null),
        Ns = (0, Bs.useRef)([]),
        Ks = (0, Bs.useRef)({
          arrival: ds.arrival,
          showToken: ds.showToken
        }),
        {
          arrival: ws,
          showToken: Vs,
          unload: Os
        } = ds,
        ps = null !== Os && Os.bursting;
      (0, Bs.useLayoutEffect)((() => {
        var ss;
        if (Vs !== Ks.current.showToken) Gs([]);
        else if (null !== ws && ws.token !== (null === (ss = Ks.current.arrival) || void 0 === ss ? void 0 : ss.token) && !(0, qs.c)()) {
          const ss = {
            id: ts++,
            item: ws.item,
            fromShards: ws.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Gs((ds => ds.length < 6 ? [...ds, ss] : ds))
        }
        Ks.current = {
          arrival: ws,
          showToken: Vs
        }
      }), [ws, Vs]), (0, Bs.useEffect)((() => () => {
        for (const ss of Ns.current) ss.cancel()
      }), []);
      const us = (0, Bs.useCallback)((() => {
          for (const ss of Ns.current) ss.cancel();
          Ns.current = [Ys.current.animate(ns, {
            duration: 300,
            easing: "ease-out"
          }), Es.current.animate(Ms, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        es = (0, Bs.useCallback)((ss => {
          Gs((ds => ds.filter((ds => ds.id !== ss)))), us()
        }), [us]),
        Rs = ds.total - fs.length,
        bs = Rs >= ds.capacity,
        Ws = function(ss) {
          const [ds, xs] = (0, Bs.useState)(null);
          return (0, Bs.useLayoutEffect)((() => {
            if (!ss) return void xs(null);
            xs("shown");
            const ds = window.setTimeout((() => {
                xs("leaving")
              }), Ps),
              fs = window.setTimeout((() => {
                xs(null)
              }), 2050);
            return () => {
              window.clearTimeout(ds), window.clearTimeout(fs)
            }
          }), [ss]), ds
        }("basket" === ds.bag && bs),
        cs = !xs && ("basket" === ds.bag ? null !== Ws : bs || ps);
      (0, Bs.useLayoutEffect)((() => {
        const ss = rs.current;
        if (cs || null === ss) return;
        if (rs.current = null, (0, qs.c)()) return;
        const ds = Cs(Ys.current, ss);
        return () => {
          ds.cancel()
        }
      }), [cs]);
      const Hs = ds.contents.map((ss => {
          let [xs, Bs, Gs] = ss;
          const Ys = fs.filter((ss => ss.item === xs)),
            Xs = Ys.some((ss => ss.fromShards));
          return [xs, Bs - Ys.length, Xs ? ds.shardsPerItem : Gs]
        })),
        vs = Hs.filter((ss => {
          let [, ds, xs] = ss;
          return ds > 0 || xs > 0
        })).reverse().slice(0, 4);
      return (0, gs.jsxs)("div", {
        className: Ls()("GreenvilleBackpack", {
          Basket: "basket" === ds.bag,
          Away: cs
        }),
        children: [(0, gs.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, gs.jsx)("span", {
            ref: Es,
            className: Ls()("GreenvilleBackpackTotal", {
              Full: bs
            }),
            children: Rs
          }), (0, gs.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", ds.capacity]
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, gs.jsx)(Ss, {
            ref: Ys,
            bag: ds.bag,
            contents: Hs,
            pile: ds.pile.slice(0, ds.pile.length - fs.length),
            capacity: ds.capacity,
            full: bs,
            children: fs.map((ss => (0, gs.jsx)(jj, {
              drop: ss,
              onLanded: es
            }, ss.id)))
          }), cs && (0, gs.jsx)(As, {
            view: ds,
            bursting: ps,
            leaving: "leaving" === Ws,
            bagRef: Xs,
            cornerBag: Ys,
            leftFrom: rs
          }), (0, gs.jsx)(Is, {
            unload: Os,
            from: cs ? Xs : Ys
          }), (0, gs.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: vs.length > 0 && (0, gs.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: vs.map((ss => {
                let [xs, fs, Bs] = ss;
                return (0, gs.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, gs.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, gs.jsx)(Fs.d, {
                      itemName: xs,
                      amount: 0
                    })
                  }), fs > 0 && (0, gs.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", fs]
                  }), Bs > 0 && (0, gs.jsx)(sj, {
                    shards: Bs,
                    shardsPerItem: ds.shardsPerItem
                  })]
                }, xs)
              }))
            })
          })]
        })]
      })
    }

    function sj(ss) {
      let {
        shards: ds,
        shardsPerItem: xs
      } = ss;
      return (0, gs.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: xs
        }, ((ss, xs) => (0, gs.jsx)("span", {
          className: Ls()("GreenvilleBackpackShard", {
            Filled: xs < ds
          })
        }, xs)))
      })
    }

    function jj(ss) {
      let {
        drop: ds,
        onLanded: xs
      } = ss;
      const fs = (0, Bs.useRef)(null);
      return (0, Bs.useLayoutEffect)((() => {
        const {
          driftEm: ss,
          spinDeg: Bs
        } = ds, Gs = fs.current.animate([{
          transform: `translate(${ss}em, -3.2em) rotate(${Bs}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ss}em, -2.4em) rotate(${.7*Bs}deg) scale(1.1)`,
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
        return Gs.onfinish = () => {
          xs(ds.id)
        }, () => {
          Gs.onfinish = null, Gs.cancel()
        }
      }), [ds, xs]), (0, gs.jsx)("div", {
        ref: fs,
        className: "GreenvilleBackpackFalling",
        children: (0, gs.jsx)(Fs.d, {
          itemName: ds.item,
          amount: 0
        })
      })
    }
    var dj = xs(36730),
      xj = xs(3847),
      fj = xs(36723);
    const Jj = "gold",
      Bj = "Gold Coin";

    function Gj() {
      var ss, ds;
      return null !== (ss = null === (ds = (0, xj.g)("currencyAmounts")) || void 0 === ds ? void 0 : ds[Jj].amount) && void 0 !== ss ? ss : 0
    }
    const Yj = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Xj = [{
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
    let rj = 1;

    function Ej(ss) {
      var ds;
      let {
        sounds: xs
      } = ss;
      const fs = null === (ds = (0, xj.g)("currencyAmounts")) || void 0 === ds ? void 0 : ds[Jj];
      return !fs || fs.hidden ? null : (0, gs.jsx)(qj, {
        gold: fs.amount,
        sounds: xs
      })
    }

    function qj(ss) {
      let {
        gold: ds,
        sounds: xs
      } = ss;
      const fs = (0, is.b)(),
        [Gs, Ys] = (0, Bs.useState)([]),
        Xs = (0, Bs.useRef)(null),
        rs = (0, Bs.useRef)(null),
        Es = (0, Bs.useRef)(null),
        Ns = (0, Bs.useRef)(null),
        Ks = (0, Bs.useRef)(ds);
      (0, Bs.useLayoutEffect)((() => {
        const ss = ds - Ks.current;
        if (Ks.current = ds, !(ss <= 0) && (xs.onGain(), !fs && !(0, qs.c)())) {
          const ds = function(ss) {
            const ds = Math.max(1, Math.min(8, Math.floor(ss))),
              xs = Math.floor(ss / ds),
              fs = [];
            for (let Bs = 0; Bs < ds; Bs++) {
              const Gs = -Math.PI / 2 + (1 === ds ? 0 : 2.4 * (Bs / (ds - 1) - .5)) + .3 * (Math.random() - .5),
                Ys = 40 + 35 * Math.random();
              fs.push({
                id: rj++,
                burst: {
                  x: Math.cos(Gs) * Ys,
                  y: Math.sin(Gs) * Ys
                },
                gold: Bs === ds - 1 ? ss - xs * (ds - 1) : xs,
                delayMs: 45 * Bs,
                step: Bs,
                steps: ds
              })
            }
            return fs
          }(ss);
          Ys((ss => [...ss, ...ds.slice(0, Math.max(0, 24 - ss.length))]))
        }
      }), [ds]), (0, Bs.useEffect)((() => () => {
        var ss;
        null === (ss = Es.current) || void 0 === ss || ss.cancel()
      }), []), (0, Bs.useLayoutEffect)((() => () => {
        fj.c.setInFlight(Jj, 0)
      }), []);
      const ws = (0, Bs.useCallback)(((ss, ds) => {
          Ns.current = ds, xs.onCoinLanded(ss.step, ss.steps), Ys((ds => ds.filter((ds => {
            let {
              id: xs
            } = ds;
            return xs !== ss.id
          }))))
        }), [xs]),
        Ls = Gs.length,
        Vs = (0, Bs.useRef)(Ls);
      (0, Bs.useEffect)((() => {
        var ss, ds;
        Ls < Vs.current && (null === (ss = Es.current) || void 0 === ss || ss.cancel(), Es.current = (null !== (ds = Ns.current) && void 0 !== ds ? ds : Xs.current).animate(0 === Ls ? Xj : Yj, {
          duration: 0 === Ls ? 380 : 160,
          easing: "ease-out"
        }));
        Vs.current = Ls
      }), [Ls]);
      const Os = Gs.reduce(((ss, ds) => ss + ds.gold), 0);
      return (0, Bs.useLayoutEffect)((() => {
        fj.c.setInFlight(Jj, Os)
      }), [Os]), (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, gs.jsxs)("div", {
            ref: Xs,
            className: "GreenvilleGoldPurseBody",
            children: [(0, gs.jsx)("span", {
              ref: rs,
              className: "GreenvilleGoldPurseIcon",
              children: (0, gs.jsx)(Fs.d, {
                itemName: Bj,
                amount: 0
              })
            }), (0, gs.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, dj.d)(Math.max(0, ds - Os))
            })]
          })
        }), (0, vs.createPortal)(Gs.map((ss => (0, gs.jsx)(Nj, {
          coin: ss,
          target: rs,
          onLanded: ws
        }, ss.id))), document.body)]
      })
    }

    function Nj(ss) {
      let {
        coin: ds,
        target: xs,
        onLanded: fs
      } = ss;
      const Gs = (0, Bs.useRef)(null),
        [Ys] = (0, Bs.useState)((() => fj.c.getLanding(Jj))),
        [Xs, rs] = (0, Bs.useState)(null !== Ys);
      return (0, Bs.useEffect)((() => {
        const ss = (null !== Ys && void 0 !== Ys ? Ys : xs.current).getBoundingClientRect(),
          {
            burst: Bs
          } = ds,
          Xs = window.innerWidth / 2,
          Es = window.innerHeight / 2,
          qs = ss.left + ss.width / 2,
          Ns = ss.top + ss.height / 2,
          Ks = Gs.current.animate([{
            transform: `translate(${Xs}px, ${Es}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Xs+.7*Bs.x}px, ${Es+.7*Bs.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Xs+Bs.x}px, ${Es+Bs.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Xs+Bs.x}px, ${Es+Bs.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${qs}px, ${Ns}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: ds.delayMs,
            fill: "both"
          });
        let ws = Ks;
        ws.onfinish = () => {
          fs(ds, Ys)
        };
        const Ls = fj.c.subscribe((() => {
          var ss;
          if (null === Ys || ws !== Ks || fj.c.hasLanding(Jj, Ys)) return;
          const Bs = xs.current.getBoundingClientRect();
          Ks.commitStyles(), ws = Gs.current.animate([{
            transform: `translate(${Bs.left+Bs.width/2}px, ${Bs.top+Bs.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + ds.delayMs - Number(null !== (ss = Ks.currentTime) && void 0 !== ss ? ss : 0)),
            easing: "ease-in",
            fill: "both"
          }), ws.onfinish = () => {
            fs(ds, null)
          }, Ks.onfinish = null, Ks.cancel(), rs(!1)
        }));
        return () => {
          Ls(), ws.onfinish = null, ws.cancel()
        }
      }), [ds, xs, Ys, fs]), (0, gs.jsx)("div", {
        ref: Gs,
        className: Ls()("GreenvilleGoldCoin", {
          IntoMenu: Xs
        }),
        children: (0, gs.jsx)(Fs.d, {
          itemName: Bj,
          amount: 0
        })
      })
    }
    var Kj = xs(41751);
    class wj {
      constructor(ss) {
        this.onTimedOut = ss, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kj.b;
        this.timer ??= setTimeout(this.onTimeout, ss)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Lj {
      constructor(ss, ds) {
        this.send = ss, this.onAnswersTimedOut = ds, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ss = performance.now();
          for (; this.unanswered.length > 0 && ss - this.unanswered[0].sentAtMs >= Kj.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new wj(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ss => {
          let {
            request: ds
          } = ss;
          return ds
        }))
      }
      cE() {
        return 0 === this.unanswered.length
      }
      push(ss) {
        const ds = this.nextId++;
        this.unanswered.push({
          request: ss,
          id: ds,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ss, ds)
      }
      takeAnswer(ss) {
        const ds = this.unanswered.findIndex((ds => ds.id === ss));
        if (-1 === ds) return null;
        const {
          request: xs
        } = this.unanswered[ds];
        return this.unanswered.splice(0, ds + 1), this.waitForOldest(), xs
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Kj.b - performance.now()))
      }
    }
    class Vj {
      constructor(ss, ds, xs) {
        this.confirmed = ss, this.send = ds, this.onAnswersTimedOut = xs, this.sent = void 0, this.er = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new wj(this.onAnswerTimeout)
      }
      confirm(ss) {
        this.confirmed = ss
      }
      getLastPending() {
        var ss, ds;
        return null !== (ss = this.er) && void 0 !== ss ? ss : null === (ds = this.sent) || void 0 === ds ? void 0 : ds.RN
      }
      getLatest() {
        var ss;
        return null !== (ss = this.getLastPending()) && void 0 !== ss ? ss : this.confirmed
      }
      cE() {
        return void 0 === this.sent
      }
      push(ss) {
        void 0 === this.sent ? this.sendPick(ss) : this.er = ss
      }
      takeAnswer(ss, ds) {
        var xs;
        this.confirmed = ds, ss === (null === (xs = this.sent) || void 0 === xs ? void 0 : xs.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.er = void 0, this.answerTimer.stop()
      }
      sendPick(ss) {
        this.sent = {
          RN: ss,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ss, this.sent.id)
      }
      sendHeld() {
        const ss = this.er;
        return this.sent = void 0, this.er = void 0, void 0 !== ss && ss !== this.confirmed && (this.sendPick(ss), !0)
      }
    }
    class Fj {
      constructor(ss, ds, xs) {
        this.closed = ss, this.EE = ds, this.menu = xs, this.view = void 0, this.dismiss = () => {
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
        this.view = ss, this.EE(ss)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const ij = "greenvilleDepotView",
      Oj = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class pj extends Fj {
      constructor(ss, ds, xs) {
        super(Oj, ss, ds), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.RN = ss => {
          const ds = this.getView();
          ss !== ds.picked && (this.picks.push(ss), this.set({
            ...ds,
            picked: ss,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Vj(0, xs, this.onAnswersTimedOut)
      }
      ZE(ss) {
        if ("openDepot" === ss[0]) {
          const ds = ss[4];
          null !== ds && this.picks.takeAnswer(ds, ss[2]);
          const xs = this.getView();
          if (null !== ds && !xs.open) return;
          this.picks.confirm(ss[2]);
          const fs = this.picks.getLatest(),
            Bs = !xs.open;
          this.show({
            open: !0,
            explosives: ss[1],
            picked: fs,
            selected: Bs ? fs : xs.selected,
            level: ss[3],
            line: Bs ? "demolitionDepotIntro" : xs.line
          })
        } else "closeDepot" !== ss[0] && "hide" !== ss[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var uj = xs(1676),
      gj = xs(1774),
      ej = xs(36692),
      Rj = xs(5161),
      Sj = xs(2307),
      bj = xs(5944);

    function Wj(ss) {
      var ds;
      let {
        item: xs,
        className: fs
      } = ss;
      return (0, gs.jsx)(Sj.e, {
        className: fs,
        text: null !== (ds = (0, ej.displayNameOf)((0, Rj.b)(xs))) && void 0 !== ds ? ds : xs
      })
    }

    function cj(ss) {
      let {
        item: ds
      } = ss;
      return (0, gs.jsx)(Fs.d, {
        itemName: ds,
        amount: 0
      })
    }

    function Hj(ss) {
      let {
        open: ds,
        onDismiss: xs,
        title: fs,
        className: Bs,
        headerExtra: Gs,
        tabs: Ys,
        status: Xs,
        children: rs
      } = ss;
      const Es = `${Bs}Title`;
      return (0, gs.jsx)(bj.e, {
        show: ds,
        close: xs,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, gs.jsxs)("section", {
          className: Ls()("GreenvilleBoard", Bs),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Es,
          children: [(0, gs.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, gs.jsx)("h2", {
              id: Es,
              className: "VisuallyHidden",
              children: fs
            }), Gs, (0, gs.jsx)(gj.i, {
              onClick: xs
            })]
          }), Ys, (0, gs.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: rs
          }), Xs && (0, gs.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Xs.speaker
            }), Xs.line]
          })]
        })
      })
    }

    function vj(ss) {
      let {
        tabs: ds,
        selected: xs,
        onSelect: fs
      } = ss;
      return (0, gs.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: ds.map((ss => {
          const ds = ss.id === xs;
          return (0, gs.jsxs)("button", {
            type: "button",
            className: Ls()("GreenvilleBoardTab", {
              Selected: ds
            }),
            "aria-pressed": ds,
            "data-pad-tab": !0,
            "data-pad-selected": ds ? "true" : void 0,
            onClick: () => {
              fs(ss.id)
            },
            children: [ss.label, ss.badge]
          }, ss.id)
        }))
      })
    }

    function Uj(ss) {
      let {
        className: ds,
        roomy: xs = !1,
        children: fs
      } = ss;
      return (0, gs.jsx)("div", {
        className: Ls()("GreenvilleBoardTiles", ds, {
          Roomy: xs
        }),
        style: xs ? {
          "--tile-columns": (Gs = Bs.Children.count(fs), Gs <= 3 ? Gs : Math.min(4, Math.ceil(Gs / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: fs
      });
      var Gs
    }

    function Tj(ss) {
      let {
        icon: ds,
        name: xs,
        selected: fs,
        locked: Bs = !1,
        className: Gs,
        onSelect: Ys,
        children: Xs
      } = ss;
      return (0, gs.jsxs)("button", {
        type: "button",
        className: Ls()("GreenvilleBoardTile", Gs, {
          Selected: fs,
          Locked: Bs
        }),
        "aria-pressed": fs,
        "data-pad-default-focus": fs || void 0,
        onClick: Ys,
        children: [(0, gs.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: ds
        }), (0, gs.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: xs
        }), Xs]
      })
    }

    function yj(ss) {
      let {
        icon: ds,
        name: xs,
        badges: fs,
        children: Bs
      } = ss;
      return (0, gs.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, gs.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, gs.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: ds
            })
          }), (0, gs.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, gs.jsx)("h3", {
              children: xs
            }), fs && (0, gs.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: fs
            })]
          })]
        }), Bs]
      })
    }

    function Zj(ss) {
      let {
        level: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)();
      return (0, gs.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, gs.jsx)(uj.e, {
          name: "lock"
        }), xs("greenvilleGame:boardLevelBadge", {
          level: ds
        })]
      })
    }

    function Cj() {
      const {
        t: ss
      } = (0, ys.I)();
      return (0, gs.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Aj(ss) {
      let {
        line: ds,
        picked: xs,
        level: fs
      } = ss;
      const Bs = ds[3];
      return (0, gs.jsxs)(gs.Fragment, {
        children: [xs && (0, gs.jsx)(Cj, {}), Bs > fs && (0, gs.jsx)(Zj, {
          level: Bs
        })]
      })
    }

    function zj(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), Bs = ds.selected, Gs = ds.explosives[Bs], [Ys, Xs, rs, Es, qs] = Gs, Ns = Bs === ds.picked, Ks = Es > ds.level;
      return (0, gs.jsxs)(yj, {
        icon: (0, gs.jsx)(cj, {
          item: Ys
        }),
        name: fs(`greenvilleGame:${Xs}`),
        badges: Ks && (0, gs.jsx)(Zj, {
          level: Es
        }),
        children: [(0, gs.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: fs(`greenvilleGame:${rs}`)
        }), (0, gs.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: fs("greenvilleGame:demolitionDepotMaxLive", {
            count: qs
          })
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ns && (0, gs.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: fs("greenvilleGame:demolitionDepotPicked")
          }), !Ns && (0, gs.jsx)(gj.e, {
            disabled: Ks,
            onClick: () => {
              xs.RN(Bs)
            },
            children: fs("greenvilleGame:demolitionDepotLoad")
          }), Ks && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fs("greenvilleGame:demolitionDepotLocked", {
              level: Es
            })
          })]
        })]
      })
    }

    function aj(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Os.f)(ij, ds.getView()),
        {
          t: fs
        } = (0, ys.I)();
      return 0 === xs.explosives.length ? null : (0, gs.jsxs)(Hj, {
        open: xs.open,
        onDismiss: ds.dismiss,
        title: fs("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, gs.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: fs("greenvilleGame:demolitionDepotLevel", {
            level: xs.level
          })
        }),
        status: {
          speaker: fs("greenvilleGame:demolitionGrubnikName"),
          line: fs(`greenvilleGame:${xs.line}`)
        },
        children: [(0, gs.jsx)(Uj, {
          roomy: !0,
          children: xs.explosives.map(((ss, Bs) => {
            const [Gs, Ys, Xs, rs, Es] = ss;
            return (0, gs.jsxs)(Tj, {
              icon: (0, gs.jsx)(cj, {
                item: Gs
              }),
              name: fs(`greenvilleGame:${Ys}`),
              selected: Bs === xs.selected,
              locked: rs > xs.level,
              className: Ls()("GreenvilleDepotCrate", {
                Picked: Bs === xs.picked
              }),
              onSelect: () => {
                ds.select(Bs)
              },
              children: [(0, gs.jsx)(Aj, {
                line: ss,
                picked: Bs === xs.picked,
                level: xs.level
              }), (0, gs.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: fs("greenvilleGame:demolitionDepotMaxLive", {
                  count: Es
                })
              }), (0, gs.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: fs(`greenvilleGame:${Xs}`)
              })]
            }, Gs)
          }))
        }), (0, gs.jsx)(zj, {
          view: xs,
          controller: ds
        })]
      })
    }
    const lj = "greenvilleGarageView",
      oj = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class mj extends Fj {
      constructor(ss, ds, xs) {
        super(oj, ss, ds), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.RN = ss => {
          ss !== this.picks.getLastPending() && (this.picks.push(ss), this.set({
            ...this.getView(),
            out: ss,
            awaiting: !this.picks.cE(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            out: this.picks.getLatest(),
            awaiting: !this.picks.cE()
          })
        }, this.picks = new Vj(null, xs, this.onAnswersTimedOut)
      }
      ZE(ss) {
        if ("open" === ss[0]) {
          var ds;
          const xs = ss[3];
          null !== xs && this.picks.takeAnswer(xs, ss[2]);
          const fs = this.getView();
          if (null !== xs && !fs.open) return;
          this.picks.confirm(ss[2]);
          const Bs = ss[1],
            Gs = this.picks.getLatest(),
            Ys = !fs.open;
          this.show({
            open: !0,
            cars: Bs,
            out: Gs,
            awaiting: !this.picks.cE(),
            selected: Ys ? null !== (ds = null !== Gs && void 0 !== Gs ? Gs : Bs[0]) && void 0 !== ds ? ds : null : fs.selected,
            line: Ys ? "dealershipGarageIntro" : fs.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Ij() {
      const {
        t: ss
      } = (0, ys.I)();
      return (0, gs.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:dealershipGarageOut")
      })
    }

    function Qj(ss) {
      let {
        car: ds,
        out: xs,
        awaiting: fs,
        controller: Bs
      } = ss;
      const {
        t: Gs
      } = (0, ys.I)();
      return (0, gs.jsx)(yj, {
        icon: (0, gs.jsx)(cj, {
          item: ds
        }),
        name: (0, gs.jsx)(Wj, {
          item: ds
        }),
        children: (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [xs && (0, gs.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Gs("greenvilleGame:dealershipGarageOut")
          }), (0, gs.jsx)(gj.e, {
            disabled: xs && fs,
            onClick: () => {
              Bs.RN(ds)
            },
            children: Gs(xs ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function kj(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Os.f)(lj, ds.getView()),
        {
          t: fs
        } = (0, ys.I)(),
        Bs = 0 === xs.cars.length;
      return (0, gs.jsxs)(Hj, {
        open: xs.open,
        onDismiss: ds.dismiss,
        title: fs("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: fs("greenvilleGame:dealershipDelName"),
          line: fs(Bs ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${xs.line}`)
        },
        children: [!Bs && (0, gs.jsx)(Uj, {
          roomy: !0,
          children: xs.cars.map((ss => {
            const fs = ss === xs.out;
            return (0, gs.jsx)(Tj, {
              icon: (0, gs.jsx)(cj, {
                item: ss
              }),
              name: (0, gs.jsx)(Wj, {
                item: ss
              }),
              selected: ss === xs.selected,
              className: Ls()("GreenvilleGarageBay", {
                Out: fs
              }),
              onSelect: () => {
                ds.select(ss)
              },
              children: fs && (0, gs.jsx)(Ij, {})
            }, ss)
          }))
        }), null !== xs.selected && (0, gs.jsx)(Qj, {
          car: xs.selected,
          out: xs.selected === xs.out,
          awaiting: xs.awaiting,
          controller: ds
        })]
      })
    }
    const Pj = {
        kind: "intro"
      },
      nj = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Pj
      };

    function Mj(ss) {
      let [ds, xs, fs, Bs, Gs, Ys] = ss;
      return {
        slot: ds,
        titleKey: xs,
        items: fs,
        exp: Bs,
        gold: Gs,
        GX: Ys,
        ready: fs.every((ss => {
          let [, ds, xs] = ss;
          return xs >= ds
        }))
      }
    }

    function tj(ss, ds) {
      return "sell" === ds.action ? function(ss, ds) {
        const xs = ss.sellLines.map((ss => {
          const [xs, , fs] = ss;
          return null !== ds && ds !== xs ? ss : [xs, 0, fs]
        }));
        return {
          ...ss,
          sellLines: xs
        }
      }(ss, ds.item) : "accept" === ds.action ? function(ss, ds) {
        var xs;
        const fs = ss.orders[ds];
        return {
          ...ss,
          tracked: null !== (xs = ss.tracked) && void 0 !== xs ? xs : ds,
          orders: ss.orders.map((ss => ss === fs ? {
            ...ss,
            GX: !0
          } : ss)),
          sellLines: ss.sellLines.map((ss => {
            const [ds, xs, Bs] = ss, Gs = fs.items.find((ss => {
              let [xs] = ss;
              return xs === ds
            }));
            return void 0 === Gs ? ss : [ds, Math.max(0, xs - Gs[1]), Bs]
          }))
        }
      }(ss, ds.slot) : "track" === ds.action ? {
        ...ss,
        tracked: ds.slot
      } : {
        ...ss,
        delivering: [...ss.delivering, ds.slot]
      }
    }
    const hj = "greenvilleLumberMillView",
      Dj = "greenvilleLumberTrackerView";
    class sd extends Fj {
      constructor(ss, ds, xs, fs) {
        super(nj, ss, xs), this.publishTracker = ds, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Pj, this.selectTab = ss => {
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
          this.findOrder(ss).GX || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          this.getView().tracked !== ss && this.findOrder(ss).GX && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const ds = this.findOrder(ss);
          ds.GX && ds.ready && !this.getView().delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = ss => {
          this.getView().sellLines.some((ds => {
            let [xs, fs] = ds;
            return fs > 0 && (null === ss || ss === xs)
          })) && this.queue({
            action: "sell",
            item: ss
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Lj(((ss, ds) => {
          fs(function(ss, ds) {
            return "sell" === ss.action ? {
              lumberAction: "sell",
              lumberSellItem: ss.item,
              greenvilleLumberRequestId: ds
            } : {
              lumberAction: ss.action,
              lumberSlot: ss.slot,
              greenvilleLumberRequestId: ds
            }
          }(ss, ds))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ZE(ss) {
        if ("open" === ss[0]) {
          const xs = ss[5],
            fs = null === xs ? null : this.commands.takeAnswer(xs),
            Bs = !this.getView().open;
          if (null !== xs && Bs) return;
          if (Bs) this.onReopened(ss);
          else if (null !== fs) {
            var ds;
            this.line = null !== (ds = function(ss, ds, xs) {
              if ("deliver" === ss.action) {
                const [, fs] = ds[1][ss.slot];
                return xs[1][ss.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: fs
                }
              }
              if ("sell" !== ss.action) return null;
              let fs = 0;
              return ds[3].forEach(((ds, Bs) => {
                let [Gs, Ys] = ds;
                null !== ss.item && ss.item !== Gs || (fs += Math.max(0, Ys - xs[3][Bs][1]))
              })), fs > 0 ? {
                kind: "bought",
                count: fs
              } : null
            }(fs, this.board, ss)) && void 0 !== ds ? ds : this.line
          }
          this.board = ss, this.show(this.getBoardView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : Mj(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ss) {
        return this.getView().orders.find((ds => ds.slot === ss))
      }
      onReopened(ss) {
        let [, ds, , xs] = ss;
        const fs = ds.map(Mj).find((ss => ss.GX && ss.ready)),
          Bs = xs.findIndex((ss => {
            let [, ds] = ss;
            return ds > 0
          }));
        void 0 === fs && -1 !== Bs || (this.tab = "orders"), void 0 !== fs && (this.selectedSlot = fs.slot), -1 === Bs || this.selectedWood < xs.length && xs[this.selectedWood][1] > 0 || (this.selectedWood = Bs), this.line = Pj
      }
      getBoardView() {
        const [, ss, ds, xs, fs] = this.board;
        let Bs = {
          open: !0,
          orders: ss.map(Mj),
          tracked: ds,
          sellLines: xs,
          level: fs,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Gs of this.commands.getPending()) Bs = tj(Bs, Gs);
        return Bs
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var jd = xs(1646),
      dd = xs(2421);

    function xd(ss) {
      let {
        amount: ds,
        fullAmount: xs = ds,
        item: fs = Bj,
        er: Bs,
        inTile: Gs = !1,
        iconRef: Ys
      } = ss;
      return (0, gs.jsx)(jd.e, {
        delayShow: 200,
        hoverOnly: Gs,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, gs.jsx)(fd, {
          item: fs,
          amount: ds,
          er: Bs
        }),
        children: (0, gs.jsxs)("span", {
          className: Ls()("GreenvilleBoardChip", {
            Short: void 0 !== Bs && Bs < ds
          }),
          children: [(0, gs.jsx)("span", {
            ref: Ys,
            className: "GreenvilleBoardChipIcon",
            children: (0, gs.jsx)(cj, {
              item: fs
            })
          }), xs > ds && (0, gs.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: xs.toLocaleString()
          }), ds.toLocaleString()]
        })
      })
    }

    function fd(ss) {
      let {
        item: ds,
        amount: xs,
        er: fs
      } = ss;
      const {
        t: Bs
      } = (0, ys.I)(), Gs = (0, dd.h)("itemInfo", (ss => ss[ds]));
      return (0, gs.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, gs.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, gs.jsx)(cj, {
              item: ds
            })
          }), (0, gs.jsx)(Wj, {
            item: ds,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Gs || void 0 === Gs ? void 0 : Gs.description) && (0, gs.jsx)(Sj.e, {
          text: Gs.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== fs && (0, gs.jsxs)("div", {
          className: Ls()("GreenvilleChipTooltipHeld", {
            Short: fs < xs
          }),
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Bs("greenvilleGame:boardYouHave")
          }), (0, gs.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: fs.toLocaleString()
            }), ` / ${xs.toLocaleString()}`]
          }), (0, gs.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, gs.jsx)("span", {
              style: {
                width: (xs > 0 ? 100 * Math.min(1, fs / xs) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Jd(ss) {
      let {
        children: ds
      } = ss;
      const xs = (0, Bs.useRef)(null);
      (0, fj.g)(Jj, xs);
      const fs = (0, fj.j)(Jj, Gj());
      return (0, gs.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [ds, (0, gs.jsx)(xd, {
          amount: fs,
          iconRef: xs
        })]
      })
    }

    function Bd(ss, ds, xs) {
      const fs = (0, Bs.useRef)({
          slot: ss,
          GX: ds
        }),
        Gs = (0, Bs.useRef)(-1 / 0);
      return (0, Bs.useLayoutEffect)((() => {
        fs.current.slot === ss && fs.current.GX && !ds && (Gs.current = performance.now()), fs.current = {
          slot: ss,
          GX: ds
        }
      }), [ss, ds]), () => {
        performance.now() - Gs.current >= 500 && xs(ss)
      }
    }
    const Gd = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Yd(ss, ds) {
      return ss.GX ? ss.ready ? "Ready" : ss.slot === ds ? "Tracking" : "Accepted" : "New"
    }

    function Xd(ss) {
      let {
        state: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)();
      return (0, gs.jsx)("span", {
        className: Ls()("GreenvilleBoardBadge GreenvilleLumberState", ds, {
          Muted: "Accepted" === ds
        }),
        children: xs(`greenvilleGame:${Gd[ds]}`)
      })
    }

    function rd(ss) {
      let {
        order: ds
      } = ss;
      return (0, gs.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: ds.items.map((ss => {
          let [ds, xs, fs] = ss;
          const Bs = fs >= xs;
          return (0, gs.jsxs)("span", {
            className: Ls()("GreenvilleLumberNeed", {
              Met: Bs
            }),
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, gs.jsx)(cj, {
                item: ds
              })
            }), (0, gs.jsx)(Wj, {
              item: ds,
              className: "GreenvilleLumberNeedName"
            }), (0, gs.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(fs, xs).toLocaleString(), "/", xs.toLocaleString()]
            }), (0, gs.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Bs && "\u2713"
            })]
          }, ds)
        }))
      })
    }

    function Ed(ss) {
      let {
        order: ds,
        inTile: xs = !1
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, gs.jsx)(xd, {
          amount: ds.gold,
          inTile: xs
        }), (0, gs.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: fs("greenvilleGame:boardExpGain", {
            exp: ds.exp
          })
        })]
      })
    }

    function qd(ss) {
      let {
        view: ds,
        order: xs,
        controller: fs
      } = ss;
      const {
        t: Bs
      } = (0, ys.I)(), {
        slot: Gs,
        items: Ys,
        GX: Xs,
        ready: rs
      } = xs, Es = Bd(Gs, Xs, fs.accept), qs = Ys.reduce(((ss, ds) => {
        let [, xs, fs] = ds;
        return ss + Math.max(0, xs - fs)
      }), 0);
      return (0, gs.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Xs && (0, gs.jsx)(gj.e, {
          onClick: Es,
          children: Bs("greenvilleGame:lumberBoardAccept")
        }), Xs && (0, gs.jsx)(gj.l, {
          disabled: !rs,
          loading: ds.delivering.includes(Gs),
          onClick: () => {
            fs.deliver(Gs)
          },
          children: Bs("greenvilleGame:lumberBoardDeliver")
        }), Xs && !rs && (0, gs.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Bs("greenvilleGame:lumberBoardDeliverMissing", {
            count: qs
          })
        }), Xs && Gs !== ds.tracked && (0, gs.jsx)(gj.Z, {
          onClick: () => {
            fs.track(Gs)
          },
          children: Bs("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Nd(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), Bs = ds.orders[ds.selectedSlot], Gs = Yd(Bs, ds.tracked), Ys = Bs.GX && Bs.slot === ds.tracked;
      return (0, gs.jsxs)(yj, {
        icon: (0, gs.jsx)(cj, {
          item: Bs.items[0][0]
        }),
        name: fs(`greenvilleGame:${Bs.titleKey}`),
        badges: (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)(Xd, {
            state: Gs
          }), Ys && "Ready" === Gs && (0, gs.jsx)(Xd, {
            state: "Tracking"
          })]
        }),
        children: [(0, gs.jsx)(rd, {
          order: Bs
        }), (0, gs.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:lumberBoardReward")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(Ed, {
                order: Bs
              })
            })]
          })
        }), (0, gs.jsx)(qd, {
          view: ds,
          order: Bs,
          controller: xs
        })]
      })
    }

    function Kd(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(Uj, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: ds.orders.map((ss => {
            const Bs = Yd(ss, ds.tracked);
            return (0, gs.jsxs)(Tj, {
              icon: (0, gs.jsx)(cj, {
                item: ss.items[0][0]
              }),
              name: fs(`greenvilleGame:${ss.titleKey}`),
              selected: ss.slot === ds.selectedSlot,
              className: Ls()("GreenvilleLumberTicket", Bs),
              onSelect: () => {
                xs.selectOrder(ss.slot)
              },
              children: [(0, gs.jsx)(Xd, {
                state: Bs
              }), (0, gs.jsx)(rd, {
                order: ss
              }), (0, gs.jsx)(Ed, {
                order: ss,
                inTile: !0
              })]
            }, ss.slot)
          }))
        }), (0, gs.jsx)(Nd, {
          view: ds,
          controller: xs
        })]
      })
    }

    function wd(ss) {
      let {
        item: ds
      } = ss;
      return (0, gs.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, gs.jsx)(cj, {
          item: ds
        })
      })
    }

    function Ld(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), [Bs, Gs, Ys] = ds.sellLines[ds.selectedWood], Xs = function(ss, ds) {
        let xs = 0,
          fs = 0;
        for (const Bs of ss.orders)
          if (Bs.GX)
            for (const [ss, Gs, Ys] of Bs.items) ss === ds && (xs += Gs, fs = Ys);
        return Math.min(xs, fs)
      }(ds, Bs), rs = ds.sellLines.some((ss => {
        let [, ds] = ss;
        return ds > 0
      }));
      return (0, gs.jsxs)(yj, {
        icon: (0, gs.jsx)(wd, {
          item: Bs
        }),
        name: (0, gs.jsx)(Wj, {
          item: Bs
        }),
        badges: Gs > 0 && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: fs("greenvilleGame:lumberBoardSellHeld", {
            count: Gs
          })
        }),
        children: [(0, gs.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:boardYouHave")
            }), (0, gs.jsx)("dd", {
              children: (Xs + Gs).toLocaleString()
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:lumberBoardSellKept")
            }), (0, gs.jsx)("dd", {
              children: Xs.toLocaleString()
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:lumberBoardSellSpare")
            }), (0, gs.jsx)("dd", {
              className: Ls()("GreenvilleLumberSpare", {
                None: 0 === Gs
              }),
              children: Gs.toLocaleString()
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:lumberBoardSellEach")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(xd, {
                amount: Ys
              })
            })]
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, gs.jsxs)(gj.l, {
            disabled: 0 === Gs,
            onClick: () => {
              xs.sell(Bs)
            },
            children: [Gs > 0 && fs("greenvilleGame:lumberBoardSell", {
              count: Gs
            }), 0 === Gs && fs(Xs > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, gs.jsx)(gj.e, {
            disabled: !rs,
            onClick: () => {
              xs.sell(null)
            },
            children: fs("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Vd(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(Uj, {
          className: "GreenvilleLumberWoodPile",
          children: ds.sellLines.map(((ss, Bs) => {
            let [Gs, Ys, Xs] = ss;
            return (0, gs.jsxs)(Tj, {
              icon: (0, gs.jsx)(wd, {
                item: Gs
              }),
              name: (0, gs.jsx)(Wj, {
                item: Gs
              }),
              selected: Bs === ds.selectedWood,
              className: Ls()("GreenvilleLumberWood", {
                Spare: Ys > 0
              }),
              onSelect: () => {
                xs.selectWood(Bs)
              },
              children: [Ys > 0 && (0, gs.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: fs("greenvilleGame:lumberBoardSellHeld", {
                  count: Ys
                })
              }), (0, gs.jsx)(xd, {
                amount: Xs,
                inTile: !0
              })]
            }, Gs)
          }))
        }), (0, gs.jsx)(Ld, {
          view: ds,
          controller: xs
        })]
      })
    }

    function Fd(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Os.f)(hj, ds.getView()),
        {
          t: fs
        } = (0, ys.I)(),
        Bs = function(ss) {
          const {
            t: ds
          } = (0, ys.I)();
          return "delivered" === ss.kind ? ds("greenvilleGame:lumberTimbertoothThanks", {
            order: ds(`greenvilleGame:${ss.titleKey}`)
          }) : "bought" === ss.kind ? ds("greenvilleGame:lumberTimbertoothBought", {
            count: ss.count
          }) : ds("greenvilleGame:lumberBoardIntro")
        }(xs.line);
      if (0 === xs.orders.length) return null;
      const Gs = xs.orders.filter((ss => ss.GX && ss.ready)).length,
        Ys = xs.sellLines.reduce(((ss, ds) => {
          let [, xs] = ds;
          return ss + xs
        }), 0);
      return (0, gs.jsxs)(Hj, {
        open: xs.open,
        onDismiss: ds.dismiss,
        title: fs("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, gs.jsx)(Jd, {
          children: (0, gs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: fs("greenvilleGame:lumberBoardLevel", {
              level: xs.level
            })
          })
        }),
        tabs: (0, gs.jsx)(vj, {
          tabs: [{
            id: "orders",
            label: fs("greenvilleGame:lumberBoardOrders"),
            badge: Gs > 0 && (0, gs.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: fs("greenvilleGame:lumberBoardReadyCount", {
                count: Gs
              })
            })
          }, {
            id: "sell",
            label: fs("greenvilleGame:lumberBoardSellHeading"),
            badge: Ys > 0 && (0, gs.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: fs("greenvilleGame:lumberBoardSellHeld", {
                count: Ys
              })
            })
          }],
          selected: xs.tab,
          onSelect: ds.selectTab
        }),
        status: {
          speaker: fs("greenvilleGame:lumberTimbertoothName"),
          line: Bs
        },
        children: ["orders" === xs.tab && (0, gs.jsx)(Kd, {
          view: xs,
          controller: ds
        }), "sell" === xs.tab && (0, gs.jsx)(Vd, {
          view: xs,
          controller: ds
        })]
      })
    }

    function Od(ss) {
      let {
        controller: ds
      } = ss;
      (0, Os.f)(Dj, null);
      const {
        t: xs
      } = (0, ys.I)(), fs = ds.getTracker();
      return null === fs ? null : (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: xs(`greenvilleGame:${fs.titleKey}`)
        }), (0, gs.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: fs.items.map((ss => {
            let [ds, xs, fs] = ss;
            return (0, gs.jsxs)("li", {
              className: Ls()("GreenvilleTrackerRow", {
                Done: fs >= xs
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, gs.jsx)(Fs.d, {
                  itemName: ds,
                  amount: 0
                })
              }), (0, gs.jsx)(Wj, {
                item: ds,
                className: "GreenvilleTrackerLabel"
              }), (0, gs.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(fs, xs), "/", xs]
              })]
            }, ds)
          }))
        }), fs.ready && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: xs("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const pd = "greenvilleOreBuyerView",
      ud = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class gd extends Fj {
      constructor(ss, ds, xs) {
        super(ud, ss, ds), this.sales = void 0, this.serverLines = [], this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.sell = ss => {
          this.getView().lines.some((ds => {
            let [xs, , , fs] = ds;
            return fs > 0 && (null === ss || ss === xs)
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
        }, this.sales = new Lj(xs, this.onAnswersTimedOut)
      }
      ZE(ss) {
        if ("close" !== ss[0]) {
          const [, ds, xs] = ss, fs = "open" === ss[0] ? ss[3] : null;
          null !== fs && this.sales.takeAnswer(fs);
          const Bs = this.getView();
          if ((null !== fs || "refresh" === ss[0]) && !Bs.open) return;
          this.serverLines = ds;
          const Gs = ds.findIndex((ss => ss[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Bs.open ? Bs.selected : Math.max(0, Gs),
            level: xs
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ss = this.sales.getPending();
        return this.serverLines.map((ds => {
          const [xs, fs, Bs, , Gs] = ds;
          return ss.some((ss => null === ss || ss === xs)) ? [xs, fs, Bs, 0, Gs] : ds
        }))
      }
    }

    function ed(ss) {
      let {
        line: ds,
        level: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), [, , Bs, Gs, Ys] = ds;
      return (0, gs.jsxs)(gs.Fragment, {
        children: [Gs > 0 && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: fs("greenvilleGame:oreBuyerHeld", {
            count: Gs
          })
        }), Bs > xs && (0, gs.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, gs.jsx)(uj.e, {
            name: "lock"
          }), fs("greenvilleGame:boardLevelBadge", {
            level: Bs
          })]
        }), Bs <= xs && Ys && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: fs("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Rd(ss) {
      let {
        line: ds
      } = ss;
      return (0, gs.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, gs.jsx)(cj, {
          item: ds[0]
        })
      })
    }

    function Sd(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), Bs = ds.lines[ds.selected], [Gs, Ys, Xs, rs, Es] = Bs, qs = Xs > ds.level, Ns = ds.lines.some((ss => ss[3] > 0));
      return (0, gs.jsxs)(yj, {
        icon: (0, gs.jsx)(Rd, {
          line: Bs
        }),
        name: (0, gs.jsx)(Wj, {
          item: Gs
        }),
        badges: (0, gs.jsx)(ed, {
          line: Bs,
          level: ds.level
        }),
        children: [(0, gs.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:boardYouHave")
            }), (0, gs.jsx)("dd", {
              className: Ls()("GreenvilleOreHeld", {
                None: 0 === rs
              }),
              children: rs.toLocaleString()
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:oreBuyerPriceEach")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(xd, {
                amount: Ys
              })
            })]
          })]
        }), Es && (0, gs.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: fs("greenvilleGame:oreBuyerLegendary")
        }), qs && (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: fs("greenvilleGame:oreBuyerLocked", {
              level: Xs
            })
          }), (0, gs.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: fs("greenvilleGame:oreBuyerTip")
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, gs.jsxs)(gj.l, {
            disabled: 0 === rs,
            onClick: () => {
              xs.sell(Gs)
            },
            children: [rs > 0 && fs("greenvilleGame:oreBuyerSell", {
              count: rs
            }), 0 === rs && fs("greenvilleGame:oreBuyerSellNone")]
          }), (0, gs.jsx)(gj.e, {
            disabled: !Ns,
            onClick: () => {
              xs.sell(null)
            },
            children: fs("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function bd(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Os.f)(pd, ds.getView()),
        {
          t: fs
        } = (0, ys.I)();
      return 0 === xs.lines.length ? null : (0, gs.jsxs)(Hj, {
        open: xs.open,
        onDismiss: ds.dismiss,
        title: fs("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, gs.jsx)(Jd, {
          children: (0, gs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: fs("greenvilleGame:oreBuyerLevel", {
              level: xs.level
            })
          })
        }),
        status: {
          speaker: fs("greenvilleGame:oreBuyerName"),
          line: fs("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, gs.jsx)(Uj, {
          roomy: !0,
          children: xs.lines.map(((ss, fs) => {
            const [Bs, Gs, Ys, Xs, rs] = ss;
            return (0, gs.jsxs)(Tj, {
              icon: (0, gs.jsx)(Rd, {
                line: ss
              }),
              name: (0, gs.jsx)(Wj, {
                item: Bs
              }),
              selected: fs === xs.selected,
              locked: Ys > xs.level && 0 === Xs,
              className: Ls()("GreenvilleOreTile", {
                Legendary: rs
              }),
              onSelect: () => {
                ds.select(fs)
              },
              children: [(0, gs.jsx)(ed, {
                line: ss,
                level: xs.level
              }), (0, gs.jsx)(xd, {
                amount: Gs,
                inTile: !0
              })]
            }, Bs)
          }))
        }), (0, gs.jsx)(Sd, {
          view: xs,
          controller: ds
        })]
      })
    }
    const Wd = {
      kind: "greet"
    };

    function cd(ss) {
      return ss.every((ss => {
        let [, , ds, xs] = ss;
        return xs >= ds
      }))
    }

    function Hd(ss) {
      let [ds, xs, fs, Bs, Gs, Ys] = ss;
      return {
        slot: ds,
        nameKey: xs,
        needs: fs,
        exp: Bs,
        gold: Gs,
        GX: Ys,
        ready: cd(fs)
      }
    }

    function vd(ss, ds) {
      let [, , xs, fs] = ss;
      return ds ? xs : xs - fs
    }

    function Ud(ss, ds) {
      let [xs, fs] = ss;
      return xs === ds.item && null !== fs === ds.golden
    }

    function Td(ss, ds) {
      return (ds.golden ? ss.goldenLines : ss.sellLines).find((ss => Ud(ss, ds)))
    }

    function yd(ss, ds) {
      return "sell" === ds.action ? Ad(function(ss, ds, xs) {
        const fs = ss => {
          if (null !== ds && !Ud(ss, ds)) return ss;
          const [fs, Bs, Gs, Ys, Xs] = ss;
          return [fs, Bs, Gs - vd(ss, xs), xs ? 0 : Ys, Xs]
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(fs),
          goldenLines: Zd(ss.goldenLines.map(fs))
        }
      }(ss, ds.kind, ds.all)) : "accept" === ds.action ? function(ss, ds) {
        var xs;
        const {
          needs: fs
        } = ss.orders[ds], Bs = ss => {
          const [ds, xs, Bs, Gs, Ys] = ss, Xs = Cd(fs, ss);
          return Xs ? [ds, xs, Bs, Math.min(Bs, Gs + Xs[2]), Ys] : ss
        };
        return {
          ...ss,
          tracked: null !== (xs = ss.tracked) && void 0 !== xs ? xs : ds,
          orders: ss.orders.map((ss => ss.slot === ds ? {
            ...ss,
            GX: !0
          } : ss)),
          sellLines: ss.sellLines.map(Bs),
          goldenLines: ss.goldenLines.map(Bs)
        }
      }(ss, ds.slot) : "track" === ds.action ? {
        ...ss,
        tracked: ds.slot
      } : Ad(function(ss, ds) {
        const {
          needs: xs
        } = ss.orders[ds], fs = ss => {
          const [ds, fs, Bs, Gs, Ys] = ss, Xs = Cd(xs, ss);
          return Xs ? [ds, fs, Bs - Xs[2], Gs - Xs[2], Ys] : ss
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(fs),
          goldenLines: Zd(ss.goldenLines.map(fs)),
          delivering: [...ss.delivering, ds]
        }
      }(ss, ds.slot))
    }

    function Zd(ss) {
      return ss.filter((ss => {
        let [, , ds] = ss;
        return ds > 0
      }))
    }

    function Cd(ss, ds) {
      let [xs, fs] = ds;
      return ss.find((ss => {
        let [ds, Bs] = ss;
        return ds === xs && Bs === fs
      }))
    }

    function Ad(ss) {
      const ds = (ds, xs) => {
          const fs = (null === xs ? ss.sellLines : ss.goldenLines).find((ss => {
            let [xs] = ss;
            return xs === ds
          }));
          return fs ? fs[2] : 0
        },
        xs = ss.orders.map((xs => {
          if (ss.delivering.includes(xs.slot)) return xs;
          const fs = xs.needs.map((ss => {
            let [xs, fs, Bs] = ss;
            return [xs, fs, Bs, ds(xs, fs)]
          }));
          return {
            ...xs,
            needs: fs,
            ready: cd(fs)
          }
        }));
      return {
        ...ss,
        orders: xs
      }
    }

    function zd(ss) {
      let [, , , ds, xs] = ss;
      return [...ds, ...xs].reduce(((ss, ds) => {
        let [, , xs] = ds;
        return ss + xs
      }), 0)
    }
    const ld = "greenvilleFarmBoardView",
      od = "greenvilleFarmTrackerView",
      md = {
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
        line: Wd
      };
    class Id extends Fj {
      constructor(ss, ds, xs, fs) {
        super(md, ss, xs), this.publishTracker = ds, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Wd, this.selectTab = ss => {
          this.tab = ss, this.set(this.getBoardView())
        }, this.selectOrder = ss => {
          this.selectedOrder = ss, this.set(this.getBoardView())
        }, this.selectProduce = ss => {
          this.selectedProduce = ss, this.set(this.getBoardView())
        }, this.accept = ss => {
          this.getView().orders[ss].GX || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          const ds = this.getView();
          ds.tracked !== ss && ds.orders[ss].GX && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const ds = this.getView(),
            xs = ds.orders[ss];
          xs.GX && xs.ready && !ds.delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = (ss, ds) => {
          this.queueSale({
            item: ss,
            golden: ds
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Lj(((ss, ds) => {
          fs(function(ss, ds) {
            return "sell" !== ss.action ? {
              farmAction: ss.action,
              farmSlot: ss.slot,
              greenvilleFarmRequestId: ds
            } : ss.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: ds
            } : null === ss.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: ds
            } : {
              farmAction: ss.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ss.kind.item,
              greenvilleFarmRequestId: ds
            }
          }(ss, ds))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ZE(ss) {
        if ("open" === ss[0]) {
          const xs = ss[7],
            fs = null === xs ? null : this.commands.takeAnswer(xs),
            Bs = !this.getView().open;
          if (null !== xs && Bs) return;
          const Gs = this.board;
          if (this.board = ss, Bs) this.onReopened();
          else if (null !== fs) {
            var ds;
            this.line = null !== (ds = function(ss, ds, xs) {
              const fs = xs[6] - ds[6];
              if (fs <= 0) return null;
              if ("deliver" === ss.action) return {
                kind: "delivered",
                nameKey: ds[1][ss.slot][1],
                gold: fs
              };
              const Bs = zd(ds) - zd(xs);
              return "sell" === ss.action && Bs > 0 ? {
                kind: "sold",
                count: Bs,
                gold: fs
              } : null
            }(fs, Gs, ss)) && void 0 !== ds ? ds : this.line
          }
          this.show(this.settleView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : Hd(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Wd;
        const ss = this.toView(this.board).orders.find((ss => ss.GX && ss.ready));
        ss && (this.tab = "orders", this.selectedOrder = ss.slot)
      }
      queueSale(ss, ds) {
        const {
          sellLines: xs,
          goldenLines: fs
        } = this.getView();
        [...xs, ...fs].some((xs => vd(xs, ds) > 0 && (null === ss || Ud(xs, ss)))) && this.queue({
          action: "sell",
          kind: ss,
          all: ds
        })
      }
      toView(ss) {
        let [, ds, xs, fs, Bs, Gs] = ss;
        return {
          open: !0,
          orders: ds.map(Hd),
          tracked: xs,
          sellLines: fs,
          goldenLines: Bs,
          level: Gs,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ss = this.toView(this.board);
        for (const ds of this.commands.getPending()) ss = yd(ss, ds);
        return {
          ...ss,
          selectedProduce: this.pickProduce(ss)
        }
      }
      settleView() {
        const ss = this.getBoardView();
        return this.commands.cE() && (this.selectedProduce = ss.selectedProduce), ss
      }
      pickProduce(ss) {
        var ds, xs;
        const fs = this.selectedProduce;
        if (fs && Td(ss, fs)) return fs;
        if (fs) return {
          item: fs.item,
          golden: !1
        };
        const [Bs, Gs] = null !== (ds = null !== (xs = ss.goldenLines[0]) && void 0 !== xs ? xs : ss.sellLines.find((ss => {
          let [, , ds] = ss;
          return ds > 0
        }))) && void 0 !== ds ? ds : ss.sellLines[0];
        return {
          item: Bs,
          golden: null !== Gs
        }
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var Qd = xs(1793);

    function kd() {
      const ss = (0, Bs.useRef)(null);
      return (0, Qd.c)(ss), (0, gs.jsx)("span", {
        ref: ss,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Pd(ss) {
      let {
        item: ds,
        golden: xs
      } = ss;
      return (0, gs.jsx)("span", {
        className: Ls()("GreenvilleFarmProduce", {
          Golden: xs
        }),
        children: (0, gs.jsx)(cj, {
          item: ds
        })
      })
    }

    function nd(ss) {
      let {
        item: ds,
        goldenNameKey: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return null !== xs ? (0, gs.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: fs(xs)
      }) : (0, gs.jsx)(Wj, {
        item: ds
      })
    }
    const Md = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function td(ss, ds) {
      return ss.GX ? ss.ready ? "Ready" : ds ? "Tracking" : "Accepted" : "New"
    }

    function hd(ss) {
      return ss.needs.some((ss => {
        let [, ds] = ss;
        return null !== ds
      }))
    }

    function Dd(ss) {
      let {
        order: ds
      } = ss;
      const [xs, fs] = ds.needs[0];
      return (0, gs.jsx)(Pd, {
        item: xs,
        golden: null !== fs
      })
    }

    function sx(ss) {
      let {
        state: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)();
      return (0, gs.jsx)("span", {
        className: Ls()("GreenvilleBoardBadge GreenvilleFarmState", ds),
        children: xs(Md[ds])
      })
    }

    function jx(ss) {
      let {
        needs: ds
      } = ss;
      return (0, gs.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: ds.map((ss => {
          let [ds, xs, fs, Bs] = ss;
          const Gs = Bs >= fs;
          return (0, gs.jsxs)("span", {
            className: Ls()("GreenvilleFarmNeed", {
              Met: Gs,
              Golden: null !== xs
            }),
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, gs.jsx)(Pd, {
                item: ds,
                golden: null !== xs
              })
            }), (0, gs.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, gs.jsx)(nd, {
                item: ds,
                goldenNameKey: xs
              })
            }), (0, gs.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Gs && "\u2713 ", Math.min(Bs, fs), "/", fs]
            })]
          }, `${ds}|${xs}`)
        }))
      })
    }

    function dx(ss) {
      let {
        order: ds,
        inTile: xs = !1
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, gs.jsx)(xd, {
          amount: ds.gold,
          inTile: xs
        }), (0, gs.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: fs("greenvilleGame:boardExpGain", {
            exp: ds.exp
          })
        })]
      })
    }

    function xx(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), Bs = ds.orders[ds.selectedOrder], {
        slot: Gs,
        nameKey: Ys,
        needs: Xs,
        GX: rs,
        ready: Es
      } = Bs, qs = Gs === ds.tracked, Ns = Bd(Gs, rs, xs.accept), Ks = Xs.reduce(((ss, ds) => {
        let [, , xs, fs] = ds;
        return ss + Math.max(0, xs - fs)
      }), 0);
      return (0, gs.jsxs)(yj, {
        icon: (0, gs.jsx)(Dd, {
          order: Bs
        }),
        name: fs(Ys),
        badges: (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)(sx, {
            state: td(Bs, qs)
          }), hd(Bs) && (0, gs.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: fs("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, gs.jsx)(jx, {
          needs: Xs
        }), (0, gs.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:farmBoardReward")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(dx, {
                order: Bs
              })
            })]
          })
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!rs && (0, gs.jsx)(gj.e, {
            onClick: Ns,
            children: fs("greenvilleGame:farmOrderAccept")
          }), rs && qs && (0, gs.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, gs.jsx)(uj.e, {
              name: "crosshairs"
            }), fs("greenvilleGame:farmOrderTracking")]
          }), rs && !qs && (0, gs.jsx)(gj.Z, {
            onClick: () => {
              xs.track(Gs)
            },
            children: fs("greenvilleGame:farmOrderTrack")
          }), rs && (0, gs.jsx)(gj.l, {
            disabled: !Es,
            loading: ds.delivering.includes(Gs),
            onClick: () => {
              xs.deliver(Gs)
            },
            children: fs("greenvilleGame:farmOrderDeliver")
          }), rs && !Es && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fs("greenvilleGame:farmBoardMissing", {
              count: Ks
            })
          })]
        })]
      })
    }

    function fx(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(Uj, {
          roomy: !0,
          children: ds.orders.map((ss => (0, gs.jsxs)(Tj, {
            icon: (0, gs.jsx)(Dd, {
              order: ss
            }),
            name: fs(ss.nameKey),
            selected: ss.slot === ds.selectedOrder,
            className: Ls()("GreenvilleFarmBasket", {
              WantsGolden: hd(ss)
            }),
            onSelect: () => {
              xs.selectOrder(ss.slot)
            },
            children: [(0, gs.jsx)(sx, {
              state: td(ss, ss.slot === ds.tracked)
            }), (0, gs.jsx)(jx, {
              needs: ss.needs
            }), (0, gs.jsx)(dx, {
              order: ss,
              inTile: !0
            })]
          }, ss.slot)))
        }), (0, gs.jsx)(xx, {
          view: ds,
          controller: xs
        })]
      })
    }

    function Jx(ss) {
      let {
        line: ds,
        selected: xs,
        onSelect: fs
      } = ss;
      const [Bs, Gs, Ys, , Xs] = ds, rs = null !== Gs;
      return (0, gs.jsxs)(Tj, {
        icon: (0, gs.jsx)(Pd, {
          item: Bs,
          golden: rs
        }),
        name: (0, gs.jsx)(nd, {
          item: Bs,
          goldenNameKey: Gs
        }),
        selected: xs,
        className: Ls()("GreenvilleFarmCrate", {
          Golden: rs,
          Empty: 0 === Ys
        }),
        onSelect: fs,
        children: [rs && (0, gs.jsx)(kd, {}), Ys > 0 && (0, gs.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Ys]
        }), (0, gs.jsx)(xd, {
          amount: Xs,
          inTile: !0
        })]
      })
    }

    function Bx(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), Bs = [...ds.sellLines, ...ds.goldenLines], Gs = Bs.some((ss => vd(ss, !1) > 0)), Ys = Bs.some((ss => vd(ss, !0) > 0));
      return (0, gs.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, gs.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: fs("greenvilleGame:farmBoardPrices")
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, gs.jsx)(gj.e, {
            disabled: !Gs,
            onClick: xs.sellSpare,
            children: fs("greenvilleGame:farmStallSellSurplus")
          }), (0, gs.jsx)(gj.Q, {
            disabled: !Ys,
            onClick: xs.sellAll,
            children: fs("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Gx(ss) {
      let {
        line: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), [Bs, Gs, Ys, Xs, rs] = ds, Es = null !== Gs, qs = vd(ds, !1);
      return (0, gs.jsxs)(yj, {
        icon: (0, gs.jsx)(Pd, {
          item: Bs,
          golden: Es
        }),
        name: (0, gs.jsx)(nd, {
          item: Bs,
          goldenNameKey: Gs
        }),
        badges: Es && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: fs("greenvilleGame:farmBoardGolden")
        }),
        children: [Es && (0, gs.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: fs("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, gs.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:boardYouHave")
            }), (0, gs.jsx)("dd", {
              children: Ys
            })]
          }), Xs > 0 && (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:farmBoardKept")
            }), (0, gs.jsx)("dd", {
              children: Xs
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:farmBoardSpare")
            }), (0, gs.jsx)("dd", {
              children: qs
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: fs("greenvilleGame:farmBoardPriceEach")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(xd, {
                amount: rs
              })
            })]
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [qs > 0 && (0, gs.jsx)(gj.l, {
            onClick: () => {
              xs.sell(Bs, Es)
            },
            children: fs("greenvilleGame:farmBoardSell", {
              count: qs
            })
          }), 0 === Ys && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fs("greenvilleGame:farmStallNothing")
          }), Ys > 0 && 0 === qs && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fs("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Yx(ss) {
      let {
        view: ds,
        produce: xs,
        controller: fs
      } = ss;
      const {
        t: Bs
      } = (0, ys.I)(), Gs = ss => {
        const [ds, Bs] = ss;
        return (0, gs.jsx)(Jx, {
          line: ss,
          selected: Ud(ss, xs),
          onSelect: () => {
            fs.selectProduce({
              item: ds,
              golden: null !== Bs
            })
          }
        }, `${ds}|${null!==Bs}`)
      };
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsxs)(Uj, {
          children: [(0, gs.jsx)(Bx, {
            view: ds,
            controller: fs
          }), ds.goldenLines.length > 0 && (0, gs.jsxs)(gs.Fragment, {
            children: [(0, gs.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Bs("greenvilleGame:farmBoardGoldenCrops")
            }), ds.goldenLines.map(Gs), (0, gs.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), ds.sellLines.map(Gs)]
        }), (0, gs.jsx)(Gx, {
          line: Td(ds, xs),
          controller: fs
        })]
      })
    }

    function Xx(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Os.f)(ld, ds.getView()),
        {
          t: fs
        } = (0, ys.I)(),
        Bs = function(ss) {
          const {
            t: ds
          } = (0, ys.I)();
          return "delivered" === ss.kind ? ds("greenvilleGame:tillieDelivered", {
            order: ds(ss.nameKey),
            gold: ss.gold
          }) : "sold" === ss.kind ? ds("greenvilleGame:tillieSold", {
            count: ss.count,
            gold: ss.gold
          }) : ds("greenvilleGame:tillieGreet")
        }(xs.line),
        Gs = xs.selectedProduce;
      if (null === Gs) return null;
      const Ys = function(ss) {
        return ss.orders.filter((ss => ss.GX && ss.ready)).length
      }(xs);
      return (0, gs.jsxs)(Hj, {
        open: xs.open,
        onDismiss: ds.dismiss,
        title: fs("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, gs.jsx)(Jd, {
          children: (0, gs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: fs("greenvilleGame:farmBoardLevel", {
              level: xs.level
            })
          })
        }),
        tabs: (0, gs.jsx)(vj, {
          tabs: [{
            id: "orders",
            label: fs("greenvilleGame:farmBoardOrdersTab"),
            badge: Ys > 0 && (0, gs.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: fs("greenvilleGame:farmBoardReadyCount", {
                count: Ys
              })
            })
          }, {
            id: "stall",
            label: fs("greenvilleGame:farmBoardStallTab")
          }],
          selected: xs.tab,
          onSelect: ds.selectTab
        }),
        status: {
          speaker: fs("greenvilleGame:farmTillieName"),
          line: Bs
        },
        children: ["orders" === xs.tab && (0, gs.jsx)(fx, {
          view: xs,
          controller: ds
        }), "stall" === xs.tab && (0, gs.jsx)(Yx, {
          view: xs,
          produce: Gs,
          controller: ds
        })]
      })
    }
    var rx = xs(41754);

    function Ex(ss) {
      let {
        controller: ds
      } = ss;
      (0, Os.f)(od, null);
      const {
        t: xs
      } = (0, ys.I)(), fs = ds.getTracker();
      return null === fs ? null : (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: xs(fs.nameKey)
        }), (0, gs.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: fs.needs.map((ss => {
            let [ds, fs, Bs, Gs] = ss;
            return (0, gs.jsxs)("li", {
              className: Ls()("GreenvilleTrackerRow", {
                Done: Gs >= Bs,
                Golden: null !== fs
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, gs.jsx)(Fs.d, {
                  itemName: ds,
                  amount: 0
                })
              }), (0, gs.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === fs ? (0, rx.h)(xs, ds) : xs(fs)
              }), (0, gs.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Gs, Bs), "/", Bs]
              })]
            }, `${ds}|${fs}`)
          }))
        }), fs.ready && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: xs("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const qx = "greenvillePlaceView",
      Nx = "greenvilleMoodView";
    class Kx {
      constructor(ss, ds) {
        this.publishPlace = ss, this.publishMood = ds, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      ZE(ss) {
        const ds = performance.now();
        switch (ss[0]) {
          case "hudMood": {
            const [, xs, fs, Bs, Gs, Ys, Xs] = ss;
            return this.mood = {
              energy: xs,
              earningsPercent: fs,
              breakEvenEnergy: Bs,
              restedEndsAt: Gs > 0 ? ds + Gs : 0,
              adBoosted: Ys,
              luckPercent: Xs
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [ds, xs, fs] = ss;
            this.place = {
              kind: ds,
              place: xs,
              levels: fs
            };
            break
          }
          case "hudJob": {
            const [ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es] = ss;
            this.place = {
              kind: ds,
              place: xs,
              job: fs,
              level: Bs,
              expInto: Gs,
              expNeeded: Ys,
              status: null === Xs ? null : wx(Xs),
              next: null === rs ? null : {
                item: rs[0],
                nameKey: rs[1],
                level: rs[2]
              },
              stats: Es.map((ss => {
                let [ds, xs, fs, Bs] = ss;
                return {
                  stat: ds,
                  value: xs,
                  max: fs,
                  boosted: Bs
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs] = ss;
            this.place = {
              kind: xs,
              houseName: fs,
              ownerName: Bs,
              isOwner: Gs,
              visitorsAllowed: Ys,
              pvp: Xs,
              parkour: rs,
              runStartedAt: Es < 0 ? null : this.getRunStart(ds - Es),
              bestTimes: qs.map((ss => {
                let [ds, xs] = ss;
                return {
                  playerName: ds,
                  seconds: xs
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [ds, xs, fs] = ss;
            this.place = {
              kind: ds,
              eliminations: xs,
              wins: fs
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ss) {
        var ds;
        const xs = "hudHome" === (null === (ds = this.place) || void 0 === ds ? void 0 : ds.kind) ? this.place.runStartedAt : null;
        return null !== xs && Math.abs(xs - ss) < 500 ? xs : ss
      }
    }

    function wx(ss) {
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
    var Lx = xs(5282),
      Vx = xs(1492),
      Fx = xs(856);
    const ix = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"g":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Ox = Fx.e.SE,
      px = 1e3 * Ox,
      ux = Ox,
      gx = ux + 2 * Ox,
      ex = 4 * gx + ux;

    function Rx(ss, ds, xs) {
      return ds >= ss.x0 && ds <= ss.x1 && xs >= ss.z0 && xs <= ss.z1
    }
    const Sx = ix.g,
      bx = Object.fromEntries(Object.entries(ix.c).map((ss => {
        let [ds, {
          name: xs
        }] = ss;
        return [ds, xs]
      })));

    function Wx(ss, ds) {
      return [px + ux + ss * gx, px + ux + ds * gx]
    }

    function cx() {
      const ss = [];
      Sx.forEach(((ds, xs) => {
        ds.forEach(((ds, fs) => {
          if ("residential" !== ds.kind) return;
          const [Bs, Gs] = Wx(fs, xs);
          for (const [xs, Ys, Xs] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ss.push({
            chunk: [Bs / Ox + xs, 0, Gs / Ox + Ys],
            facing: Xs,
            neighbourhood: ds.name
          })
        }))
      }));
      const ds = px + ex / 2,
        xs = ss => {
          let {
            chunk: xs
          } = ss;
          return Math.hypot(xs[0] * Ox + Ox / 2 - ds, xs[2] * Ox + Ox / 2 - ds)
        };
      return ss.sort(((ss, ds) => xs(ss) - xs(ds)))
    }
    const Hx = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      vx = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Ux(ss, ds) {
      switch (ds) {
        case "quarry":
          return bx.quarry;
        case "demolitionYard":
          return bx.industry;
        case "marketStreet":
          return bx.market;
        case "farm":
          return bx.farm;
        case "lumberMill":
          return bx.lumberMill;
        case "supermarket":
          return ss("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ss(`greenvilleGame:${ds}`)
      }
    }

    function Tx(ss) {
      let {
        controller: ds,
        children: xs
      } = ss;
      (0, Os.f)(qx, null);
      const [fs, Gs] = (0, Bs.useState)(null);
      (0, Lx.i)(fs, ".RightElements");
      const Ys = ds.getPlace();
      return (0, gs.jsx)(Vs.h, {
        placement: "topRight",
        children: (0, gs.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, gs.jsxs)("div", {
            ref: Gs,
            className: "GreenvilleHudColumnStack",
            children: [xs, "hudTown" === (null === Ys || void 0 === Ys ? void 0 : Ys.kind) && (0, gs.jsx)(Zx, {
              levels: Ys.levels
            }), "hudJob" === (null === Ys || void 0 === Ys ? void 0 : Ys.kind) && (0, gs.jsx)(Cx, {
              job: Ys
            }), "hudHome" === (null === Ys || void 0 === Ys ? void 0 : Ys.kind) && Ys.bestTimes.length > 0 && (0, gs.jsx)(Ax, {
              home: Ys
            }), "hudSpleef" === (null === Ys || void 0 === Ys ? void 0 : Ys.kind) && (0, gs.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, gs.jsx)(yx, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Ys.eliminations],
                  ["greenvilleGame:spleefWins", Ys.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function yx(ss) {
      let {
        rows: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)();
      return (0, gs.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: ds.map((ss => {
          let [ds, fs] = ss;
          return (0, gs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: xs(ds)
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, dj.d)(fs)
            })]
          }, ds)
        }))
      })
    }

    function Zx(ss) {
      let {
        levels: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)();
      return (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: xs("greenvilleGame:jobs")
        }), (0, gs.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: fs.map(((ss, fs) => {
            const Bs = ds[fs];
            return (0, gs.jsxs)("li", {
              className: Ls()("GreenvilleJobsStripJob", {
                Max: Bs >= 50
              }),
              "aria-label": xs("greenvilleGame:jobLevel", {
                job: xs(`greenvilleGame:${ss}`),
                level: Bs
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, gs.jsx)(Fs.d, {
                  itemName: Hx[ss],
                  amount: 0
                })
              }), (0, gs.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: xs("greenvilleGame:levelShort", {
                  level: Bs
                })
              })]
            }, ss)
          }))
        })]
      })
    }

    function Cx(ss) {
      let {
        job: {
          stats: ds,
          next: xs
        }
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [ds.length > 0 && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, gs.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: ds.map((ss => {
              let {
                stat: ds,
                value: xs,
                max: Bs,
                boosted: Gs
              } = ss;
              return (0, gs.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, gs.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: fs(vx[ds])
                }), (0, gs.jsxs)("span", {
                  className: Ls()("GreenvilleTrackerValue", {
                    Boosted: Gs
                  }),
                  children: [(0, dj.d)(xs), null !== Bs && `/${(0,dj.d)(Bs)}`]
                })]
              }, ds)
            }))
          })
        }), null !== xs && (0, gs.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: fs("greenvilleGame:nextUnlock")
          }), (0, gs.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, gs.jsx)(Fs.d, {
                itemName: xs.item,
                amount: 0
              })
            }), (0, gs.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, gs.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: fs(xs.nameKey)
              }), (0, gs.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: fs("greenvilleGame:unlockAtLevel", {
                  level: xs.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Ax(ss) {
      let {
        home: ds
      } = ss;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, ys.I)(), Bs = (0, dd.j)("hiddenPlayerNames");
      return (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, gs.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, gs.jsx)(uj.e, {
            name: "trophy"
          }), xs("greenvilleGame:parkourBestTimes")]
        }), (0, gs.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: ds.bestTimes.slice(0, 3).map(((ss, ds) => {
            let {
              playerName: Gs,
              seconds: Ys
            } = ss;
            return (0, gs.jsxs)("li", {
              className: Ls()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === ds
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: ds + 1
              }), (0, gs.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Vx.e)(Gs, Bs)
              }), (0, gs.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: xs("greenvilleGame:parkourTime", {
                  seconds: Ys.toLocaleString(fs.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${ds}|${Gs}`)
          }))
        })]
      })
    }
    const zx = "greenvilleLevelUpsView";
    class ax {
      constructor(ss) {
        this.publishReveals = ss, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ss => {
          var ds, xs;
          this.dispose(), this.heldAfterToken = null !== (ds = null === (xs = this.reveals[0]) || void 0 === xs ? void 0 : xs.token) && void 0 !== ds ? ds : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ss)
        }, this.celebrate = (ss, ds) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ss,
            gold: ds,
            token: ++this.token
          }])
        }, this.revealed = ss => {
          this.setReveals(this.reveals.filter((ds => ds.token !== ss)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ss => ss.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      ZE(ss) {
        const [ds, xs, fs] = ss;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: ds,
          level: xs,
          unlocks: fs.map((ss => {
            let [ds, xs, fs] = ss;
            return {
              item: ds,
              nameKey: xs,
              level: fs
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ss) {
        this.reveals = ss, this.publishReveals(this.getReveals())
      }
    }
    const lx = [{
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
      ox = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      mx = Array.from({
        length: 16
      }, ((ss, ds) => ({
        "--angle": 360 * ds / 16 + ds % 3 * 7 + "deg",
        "--distance": 5 + ds % 4 * 1.2 + "rem",
        "--delay": ds % 5 * 30 + "ms"
      })));

    function Ix(ss) {
      let {
        controller: ds
      } = ss;
      (0, Os.f)(zx, null);
      const xs = ds.getReveals();
      return 0 === xs.length ? null : (0, vs.createPortal)((0, gs.jsx)(Qx, {
        reveal: xs[0],
        onDone: ds.revealed
      }, xs[0].token), document.body)
    }

    function Qx(ss) {
      let {
        reveal: ds,
        onDone: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), Gs = (0, Bs.useRef)(null), Ys = "levelUp" === ds.kind ? ds.unlocks : [], Xs = 0 === Ys.length ? 2600 : 4200;
      return (0, Bs.useLayoutEffect)((() => {
        const ss = document.querySelector(".GreenvilleTopBar");
        ss && Gs.current.style.setProperty("--top-bar-bottom", `${ss.getBoundingClientRect().bottom}px`)
      }), []), (0, Bs.useEffect)((() => {
        const ss = Gs.current.animate(lx, {
          duration: Xs,
          fill: "both"
        });
        return ss.onfinish = () => {
          xs(ds.token)
        }, () => {
          ss.onfinish = null, ss.cancel()
        }
      }), [ds, Xs, xs]), (0, gs.jsxs)("div", {
        ref: Gs,
        className: Ls()("GreenvilleLevelUpReveal", {
          Plain: 0 === Ys.length
        }),
        style: {
          "--reveal-ms": `${Xs}ms`,
          "--unlock-count": Ys.length
        },
        role: "status",
        children: [Ys.length > 0 && (0, gs.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, gs.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, gs.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, gs.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, gs.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: mx.map(((ss, ds) => (0, gs.jsx)("span", {
                style: ss
              }, ds)))
            }), (0, gs.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Ys.map((ss => (0, gs.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, gs.jsx)(Fs.d, {
                  itemName: ss.item,
                  amount: 0
                })
              }, `${ss.level}|${ss.nameKey}`)))
            })]
          })
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === ds.kind && (0, gs.jsx)(kx, {
            levelUp: ds
          }), "celebration" === ds.kind && (0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: fs(ox[ds.celebration], {
              gold: (0, dj.d)(ds.gold)
            })
          })]
        })]
      })
    }

    function kx(ss) {
      let {
        levelUp: {
          job: ds,
          level: xs,
          unlocks: fs
        }
      } = ss;
      const {
        t: Bs
      } = (0, ys.I)(), Gs = Bs(`greenvilleGame:${ds}`);
      return (0, gs.jsxs)(gs.Fragment, {
        children: [fs.length > 0 && (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Bs("greenvilleGame:levelUpUnlockHeading", {
              job: Gs,
              level: 1 === fs.length ? fs[0].level : xs
            })
          }), (0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: fs.map((ss => (0, gs.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Bs(ss.nameKey)
            }, `${ss.level}|${ss.nameKey}`)))
          })]
        }), 0 === fs.length && (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Bs("greenvilleGame:levelUpHeading")
          }), (0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Bs("greenvilleGame:jobLevel", {
              job: Gs,
              level: xs
            })
          })]
        })]
      })
    }
    const Px = "greenvilleMarketView";

    function nx(ss) {
      return ss.map((ss => {
        let [ds, xs, fs, Bs, Gs, Ys] = ss;
        return {
          key: `${ds}|${xs}|${fs}|${Bs}|${Gs}`,
          icon: ds,
          target: [xs, fs, Bs],
          item: Gs,
          label: Ys
        }
      }))
    }

    function Mx(ss, ds) {
      return ds > 0 ? ss + ds : 0
    }
    class tx {
      constructor(ss) {
        this.EE = ss, this.view = null
      }
      getView() {
        return this.view
      }
      ZE(ss) {
        const ds = performance.now();
        switch (ss[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [xs, fs, Bs, Gs, Ys, Xs] = ss;
            this.view = {
              job: {
                kind: xs,
                goods: fs,
                shelves: Gs,
                speedyEndsAt: Mx(ds, Ys),
                onTimeEndsAt: Mx(ds, Xs)
              },
              waypoints: nx(Bs)
            };
            break
          }
          case "marketStock": {
            const [xs, fs, Bs, Gs, Ys] = ss;
            this.view = {
              job: {
                kind: xs,
                goods: fs,
                shelves: [],
                speedyEndsAt: Mx(ds, Gs),
                onTimeEndsAt: Mx(ds, Ys)
              },
              waypoints: nx(Bs)
            };
            break
          }
          case "marketDeliver": {
            const [xs, fs, Bs, Gs, Ys, Xs] = ss;
            this.view = {
              job: {
                kind: xs,
                parcelsLeft: fs,
                delivered: Bs,
                gold: Gs,
                endsAt: ds + Xs
              },
              waypoints: nx(Ys)
            };
            break
          }
        }
        this.EE(this.view)
      }
    }
    var hx = xs(39838);
    const Dx = [{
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

    function sf(ss) {
      var ds;
      let {
        controller: xs
      } = ss;
      (0, Os.f)(Px, null);
      const fs = null === (ds = xs.getView()) || void 0 === ds ? void 0 : ds.job;
      return "marketDeliver" !== (null === fs || void 0 === fs ? void 0 : fs.kind) ? null : (0, gs.jsx)(jf, {
        endsAt: fs.endsAt,
        delivered: fs.delivered
      })
    }

    function jf(ss) {
      let {
        endsAt: ds,
        delivered: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), Gs = (0, hx.f)(ds), Ys = (0, Bs.useRef)(null), Xs = (0, Bs.useRef)(null), rs = (0, Bs.useRef)({
        endsAt: ds,
        delivered: xs
      }), [Es, Ns] = (0, Bs.useState)(null);
      return (0, Bs.useLayoutEffect)((() => {
        const ss = xs > rs.current.delivered ? Math.round((ds - rs.current.endsAt) / 1e3) : 0;
        var fs;
        (rs.current = {
          endsAt: ds,
          delivered: xs
        }, ss <= 0) || (Ns((ds => {
          var xs;
          return {
            seconds: ss,
            token: (null !== (xs = null === ds || void 0 === ds ? void 0 : ds.token) && void 0 !== xs ? xs : 0) + 1
          }
        })), (0, qs.c)() || (null === (fs = Xs.current) || void 0 === fs || fs.cancel(), Xs.current = Ys.current.animate(Dx, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [ds, xs]), (0, Bs.useEffect)((() => () => {
        var ss;
        null === (ss = Xs.current) || void 0 === ss || ss.cancel()
      }), []), (0, gs.jsxs)("div", {
        className: Ls()("GreenvilleMarketCountdown", {
          Urgent: Gs < 10
        }),
        role: "timer",
        children: [(0, gs.jsx)("div", {
          ref: Ys,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, hx.b)(Gs)
        }), null !== Es && (0, gs.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Ns(null)
          },
          children: fs("greenvilleGame:marketCountdownAdded", {
            seconds: Es.seconds
          })
        }, Es.token)]
      })
    }

    function df(ss) {
      var ds;
      let {
        controller: xs
      } = ss;
      (0, Os.f)(Px, null);
      const fs = null === (ds = xs.getView()) || void 0 === ds ? void 0 : ds.job;
      return fs ? (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === fs.kind && (0, gs.jsx)(Jf, {
          shift: fs
        }), "marketDeliver" !== fs.kind && (0, gs.jsx)(xf, {
          task: fs
        })]
      }) : null
    }

    function xf(ss) {
      let {
        task: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)(), fs = "marketPick" === ds.kind && ds.goods.every((ss => {
        let [, ds] = ss;
        return 0 === ds
      }));
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: xs("marketPick" === ds.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, gs.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: ds.goods.map((ss => {
            let [ds, fs, Bs] = ss;
            return (0, gs.jsxs)("li", {
              className: Ls()("GreenvilleTrackerRow", {
                Done: 0 === fs
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, gs.jsx)(Fs.d, {
                  itemName: ds,
                  amount: 0
                })
              }), (0, gs.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, rx.h)(xs, ds)
              }), (0, gs.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Bs - fs, "/", Bs]
              })]
            }, ds)
          }))
        }), fs && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: xs("greenvilleGame:marketPanelReturn")
        }), (0, gs.jsx)(ff, {
          speedyEndsAt: ds.speedyEndsAt,
          onTimeEndsAt: ds.onTimeEndsAt
        })]
      })
    }

    function ff(ss) {
      let {
        speedyEndsAt: ds,
        onTimeEndsAt: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), Bs = (0, hx.f)(ds), Gs = (0, hx.f)(xs);
      return Bs > 0 ? (0, gs.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: fs("greenvilleGame:marketPanelSpeedy", {
          seconds: Bs
        })
      }) : Gs > 0 ? (0, gs.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: fs("greenvilleGame:marketPanelOnTime", {
          seconds: Gs
        })
      }) : null
    }

    function Jf(ss) {
      let {
        shift: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: xs("greenvilleGame:marketPanelDeliveries")
        }), (0, gs.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, gs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: xs("greenvilleGame:marketPanelParcels")
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ds.parcelsLeft
            })]
          }), (0, gs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: xs("greenvilleGame:marketPanelDelivered")
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ds.delivered
            })]
          }), (0, gs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: xs("greenvilleGame:marketPanelEarned")
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, gs.jsx)(Fs.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, dj.d)(ds.gold)
            })]
          })]
        }), 0 === ds.parcelsLeft && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: xs("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Bf = xs(41798);
    const Gf = [1, .8, .2],
      Yf = .02,
      Xf = [];
    class rf {
      constructor(ss, ds) {
        this.api = ss, this.market = ds, this.shelves = Xf, this.goods = new Map
      }
      frame() {
        var ss;
        const ds = null === (ss = this.market.getView()) || void 0 === ss ? void 0 : ss.job,
          xs = "marketPick" === (null === ds || void 0 === ds ? void 0 : ds.kind) ? ds.shelves : Xf;
        if (xs !== this.shelves) {
          this.shelves = xs;
          for (const [ss, ds] of this.goods) {
            xs.some((ds => {
              let [xs] = ds;
              return xs === ss
            })) || (this.disposeMeshes(ds), this.goods.delete(ss))
          }
          for (const [ss, ds] of xs) this.goods.has(ss) || this.goods.set(ss, [this.buildMesh(ds, !1), this.buildMesh(ds, !0)])
        }
      }
      dispose() {
        for (const ss of this.goods.values()) this.disposeMeshes(ss);
        this.goods.clear(), this.shelves = Xf
      }
      buildMesh(ss, ds) {
        const xs = [ss[0], ss[1], ss[2]],
          fs = [],
          Bs = [];
        for (let Gs = 0; Gs < ss.length; Gs += 6) {
          const Ys = [ss[Gs] - xs[0] - Yf, ss[Gs + 1] - xs[1] - Yf, ss[Gs + 2] - xs[2] - Yf],
            Xs = [ss[Gs + 3] - xs[0] + Yf, ss[Gs + 4] - xs[1] + Yf, ss[Gs + 5] - xs[2] + Yf],
            rs = [Xs[0] - Ys[0], Xs[1] - Ys[1], Xs[2] - Ys[2]],
            Es = [(Ys[0] + Xs[0]) / 2, (Ys[1] + Xs[1]) / 2, (Ys[2] + Xs[2]) / 2];
          ds ? (0, Bf.d)(fs, Bs, Es, rs, .06) : (0, Bf.h)(fs, Bs, Es, rs)
        }
        return this.api.createGameMesh({
          positions: fs,
          indices: Bs
        }, {
          rgb: Gf,
          alpha: ds ? .85 : .14
        }, xs)
      }
      disposeMeshes(ss) {
        for (const ds of ss) this.api.disposeGameMesh(ds)
      }
    }
    const Ef = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      qf = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Nf(ss) {
      let {
        market: ds,
        markers: xs
      } = ss;
      (0, Os.f)(Px, null);
      const fs = ds.getView();
      if (null === fs || void 0 === fs || !fs.waypoints.length) return null;
      const {
        job: Bs,
        waypoints: Gs
      } = fs, Ys = "marketDeliver" === Bs.kind ? [] : Bs.goods;
      return (0, gs.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Gs.map((ss => {
          var ds, fs;
          return (0, gs.jsx)(Kf, {
            waypoint: ss,
            left: null !== (ds = null === (fs = Ys.find((ds => {
              let [xs] = ds;
              return xs === ss.item
            }))) || void 0 === fs ? void 0 : fs[1]) && void 0 !== ds ? ds : null,
            bind: xs.waypoints.bindMarker(ss.key)
          }, ss.key)
        }))
      })
    }

    function Kf(ss) {
      let {
        waypoint: {
          icon: ds,
          item: xs,
          label: fs
        },
        left: Bs,
        bind: Gs
      } = ss;
      return (0, gs.jsxs)(wf, {
        bind: Gs,
        look: qf[ds],
        label: fs,
        children: [null !== xs && (0, gs.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, gs.jsx)(Fs.d, {
            itemName: xs,
            amount: 0
          })
        }), null !== Bs && (0, gs.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Bs]
        }), null === xs && (0, gs.jsx)(uj.e, {
          name: Ef[ds]
        })]
      })
    }

    function wf(ss) {
      let {
        bind: ds,
        look: xs,
        label: fs,
        extra: Bs,
        children: Gs
      } = ss;
      return (0, gs.jsxs)("div", {
        ref: ds,
        className: Ls()("GreenvilleMarketWaypoint", {
          House: "house" === xs,
          Shelf: "shelf" === xs
        }),
        children: ["house" === xs && (0, gs.jsx)(Lf, {}), (0, gs.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Gs
        }), Bs, (0, gs.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== fs && (0, gs.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: fs
          }), (0, gs.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Lf() {
      const ss = (0, Bs.useRef)(null);
      return (0, Qd.c)(ss), (0, gs.jsx)("span", {
        ref: ss,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Vf = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Ff {
      constructor(ss) {
        this.market = ss, this.waypoints = new Es.d(Vf, "greenvilleGame:marketDistance")
      }
      frame(ss, ds) {
        this.waypoints.setRender(ss);
        const xs = this.market.getView();
        if (xs && this.waypoints.hasMarkers())
          for (const {
              key: fs,
              icon: Bs,
              target: Gs
            }
            of xs.waypoints) {
            const [ss, Ys, Xs] = Gs;
            if (this.waypoints.update(fs, ss, Ys + 1, Xs, ds), "marketShelf" === Bs && "marketPick" === xs.job.kind) {
              const xs = null !== ds && Math.hypot(ss - ds[0], Xs - ds[2]) < 6;
              this.waypoints.toggleClass(fs, "Near", xs)
            }
          }
      }
    }
    const Of = "greenvilleMapView",
      pf = {
        open: !1
      };
    class uf extends Fj {
      constructor(ss, ds, xs) {
        super(pf, ss, ds), this.nav = xs, this.open = () => {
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
    var gf = xs(41961),
      ef = xs(41945);
    const Rf = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Sf(ss, ds) {
      return ds.map(((ds, xs) => {
        const fs = ds.lastIndexOf(" "),
          Bs = ds.slice(fs + 1);
        let Gs = Rf[Bs];
        return void 0 === Gs && (console.warn(`Greenville street "${ds}" has no suffix abbreviation`), Gs = Bs), {
          axis: ss,
          line: xs,
          name: ds,
          shortName: ds.slice(0, fs),
          suffix: Gs
        }
      }))
    }
    const bf = {
        eastWest: Sf("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Sf("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Wf = {
        kind: "outside"
      };

    function Hf(ss, ds, xs) {
      return 100 * (ss + 1) + ds + (xs ? 1 : 0)
    }

    function vf(ss, ds, xs, fs) {
      return {
        x0: px + ss,
        z0: px + ds,
        x1: px + ss + xs - 1,
        z1: px + ds + fs - 1
      }
    }
    let Uf = null;

    function Tf(ss, ds, xs, fs) {
      if (fs && "outside" !== fs.kind) {
        const {
          box: xs
        } = fs;
        if (!Rx(xs, ss, ds) && Rx({
            x0: xs.x0 - 2,
            z0: xs.z0 - 2,
            x1: xs.x1 + 2,
            z1: xs.z1 + 2
          }, ss, ds)) return fs
      }
      return function(ss, ds, xs) {
        const {
          eastWest: fs,
          northSouth: Bs
        } = bf;
        switch (ss.kind) {
          case "outside":
            return Wf;
          case "street": {
            const ds = ss.segment * gx + ux,
              xs = ss.line * gx;
            return {
              kind: "street",
              box: "eastWest" === ss.axis ? vf(ds, xs, gx - ux, ux) : vf(xs, ds, ux, gx - ux),
              street: bf[ss.axis][ss.line],
              block: 100 * (ss.segment + 1)
            }
          }
          case "junction": {
            const Gs = vf(ss.column * gx, ss.row * gx, ux, ux),
              Ys = [fs[ss.row], Bs[ss.column]],
              Xs = "street" === (null === xs || void 0 === xs ? void 0 : xs.kind) ? xs.street : "junction" === (null === xs || void 0 === xs ? void 0 : xs.kind) ? xs.along : null,
              rs = Xs && Ys.includes(Xs) ? Xs : Math.abs(Math.sin(ds)) > Math.abs(Math.cos(ds)) ? Ys[0] : Ys[1];
            return {
              kind: "junction",
              box: Gs,
              along: rs,
              cross: rs === Ys[0] ? Ys[1] : Ys[0]
            }
          }
          case "plot": {
            const ds = ss.column * gx + ux + ss.dx * ux,
              xs = ss.row * gx + ux + ss.dz * ux,
              Bs = 0 === ss.dz;
            return {
              kind: "plot",
              box: vf(ds, xs, ux, ux),
              plotId: (Gs = (px + ds) / ux, Ys = (px + xs) / ux, Uf || (Uf = new Map(cx().map(((ss, ds) => {
                let {
                  chunk: xs
                } = ss;
                return [`${xs[0]},${xs[2]}`, ds + 1]
              })))), Uf.get(`${Gs},${Ys}`)),
              number: Hf(ss.column, 0 === ss.dx ? 30 : 70, Bs),
              street: fs[Bs ? ss.row : ss.row + 1],
              neighbourhood: ss.neighbourhood
            }
          }
          case "tile": {
            const {
              column: ds,
              row: xs,
              district: Bs
            } = ss;
            return {
              kind: "tile",
              box: vf(ds * gx + ux, xs * gx + ux, gx - ux, gx - ux),
              district: Bs,
              number: Hf(ds, 50, !0),
              street: fs[xs]
            }
          }
        }
        var Gs, Ys
      }(function(ss, ds) {
        const xs = ss - px,
          fs = ds - px;
        if (xs < 0 || fs < 0 || xs >= ex || fs >= ex) return {
          kind: "outside"
        };
        const Bs = Math.floor(xs / gx),
          Gs = Math.floor(fs / gx),
          Ys = xs - Bs * gx - ux,
          Xs = fs - Gs * gx - ux;
        if (Ys < 0 && Xs < 0) return {
          kind: "junction",
          column: Bs,
          row: Gs
        };
        if (Xs < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Gs,
          segment: Bs
        };
        if (Ys < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Bs,
          segment: Gs
        };
        const rs = Sx[Gs][Bs];
        return "residential" === rs.kind ? {
          kind: "plot",
          column: Bs,
          row: Gs,
          dx: Math.floor(Ys / ux),
          dz: Math.floor(Xs / ux),
          neighbourhood: rs.name
        } : {
          kind: "tile",
          column: Bs,
          row: Gs,
          district: rs.district
        }
      }(ss, ds), xs, fs)
    }

    function yf(ss) {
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
    const Zf = Fx.e.SE,
      Cf = {
        origin: px,
        size: ex,
        ix: -2 * Zf,
        Ox: 4 * Zf
      },
      Af = new Set(["quarry", "industry"]);
    const zf = {
        origin: 1562 * Zf,
        size: 13 * Zf,
        ix: 0,
        Ox: 5 * Zf
      },
      af = xs.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var lf = xs(41866),
      of = xs(41954),
      mf = xs(42904),
      If = xs(42898),
      Qf = xs(883);
    const kf = Fx.e.SE;
    class Pf {
      constructor(ss, ds, xs) {
        this.api = ss, this.map = ds, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(kf, kf), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.UK = !1, this.ids = new Uint16Array(kf * kf), this.tops = new Int32Array(kf * kf), this.edgeIds = new Uint16Array(kf), this.edgeTops = new Int32Array(kf), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ss => {
          this.cancelIdle = null;
          let ds = !1;
          const xs = performance.now();
          let fs = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Bs of this.order) {
              if (!this.readVersions(Bs)) continue;
              const Gs = !ss.didTimeout && ss.timeRemaining() < 2;
              if (!fs && (Gs || performance.now() - xs > 6)) {
                ds = !0;
                break
              }
              fs = !1, this.versions.set(this.current, Bs * this.layers), this.paint(Bs % this.columns, Math.floor(Bs / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(ds ? 0 : 500)
        };
        const {
          origin: fs,
          size: Bs,
          ix: Gs,
          Ox: Ys
        } = ds.area;
        this.columns = Bs / kf, this.lowestLayer = Gs / kf, this.layers = (Ys - Gs) / kf, this.plots = new Set(xs.map((ss => {
          let {
            chunkX: ds,
            chunkZ: xs
          } = ss;
          return xs * this.columns + ds
        }))), this.heights = new Int32Array(Bs * Bs).fill(mf.h), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Bs, this.canvas.height = Bs, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== xs.length ? (this.focusOn(fs + Bs / 2, fs + Bs / 2), Promise.all([(0, If.b)(), this.drawBakedMap()]).then((ss => {
          let [ds] = ss;
          this.colours = {
            lookup: ds,
            drawn: ds.getDrawnIds()
          }
        }), (ss => {
          console.error("Greenville map: block colours failed to load", ss)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ss) {
        this.host = ss, null === ss || void 0 === ss || ss.replaceChildren(this.canvas)
      }
      focusOn(ss, ds) {
        const {
          columns: xs
        } = this, {
          origin: fs
        } = this.map.area, Bs = Math.min(xs - 1, Math.max(0, Math.floor((ss - fs) / kf))), Gs = Math.min(xs - 1, Math.max(0, Math.floor((ds - fs) / kf)));
        Bs === this.focus.column && Gs === this.focus.row || (this.focus = {
          column: Bs,
          row: Gs
        }, this.order = [...this.plots].sort(((ss, ds) => Math.hypot(ss % xs - Bs, Math.floor(ss / xs) - Gs) - Math.hypot(ds % xs - Bs, Math.floor(ds / xs) - Gs))))
      }
      forget(ss, ds) {
        const xs = ds * this.columns + ss;
        this.stale[xs] = 1, this.versions.fill(NaN, xs * this.layers, (xs + 1) * this.layers)
      }
      dispose() {
        var ss, ds;
        null !== this.timer && clearTimeout(this.timer), null === (ss = this.cancelIdle) || void 0 === ss || ss.call(this), this.host = null, this.UK = !0, null === (ds = this.baked) || void 0 === ds || ds.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ss = await fetch(this.map.imageUrl);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          const ds = await createImageBitmap(await ss.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.UK) return void ds.close();
          this.baked = ds, this.context.drawImage(ds, 0, 0)
        } catch (ss) {
          console.error("Greenville map: the baked map failed to load", ss)
        }
      }
      schedule(ss) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Qf.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), ss)
      }
      readVersions(ss) {
        const {
          origin: ds
        } = this.map.area, xs = ds / kf + ss % this.columns, fs = ds / kf + Math.floor(ss / this.columns);
        let Bs = !1;
        for (let Ys = 0; Ys < this.layers; Ys++) {
          var Gs;
          const ds = null !== (Gs = this.api.getChunkVersion(xs, this.lowestLayer + Ys, fs)) && void 0 !== Gs ? Gs : 0;
          this.current[Ys] = ds, Bs ||= ds !== this.versions[ss * this.layers + Ys]
        }
        return Bs
      }
      repaintIfPainted(ss, ds) {
        const xs = ds * this.columns + ss;
        ss < this.columns && ds < this.columns && 1 === this.painted[xs] && this.versions.fill(NaN, xs * this.layers, (xs + 1) * this.layers)
      }
      storeHeights(ss, ds) {
        const {
          size: xs
        } = this.map.area;
        let fs = !1,
          Bs = !1;
        for (let Gs = 0; Gs < this.ids.length; Gs++) {
          const Ys = Gs % kf,
            Xs = Math.floor(Gs / kf),
            rs = (ds * kf + Xs) * xs + ss * kf + Ys,
            Es = 0 === this.ids[Gs] ? mf.h : this.tops[Gs];
          this.heights[rs] !== Es && (fs ||= Ys === kf - 1, Bs ||= Xs === kf - 1, this.heights[rs] = Es)
        }
        fs && this.repaintIfPainted(ss + 1, ds), Bs && this.repaintIfPainted(ss, ds + 1)
      }
      readEdgeHeights(ss, ds, xs, fs, Bs) {
        const {
          origin: Gs,
          size: Ys,
          ix: Xs,
          Ox: rs
        } = this.map.area;
        this.api.readColumnTops(ss, ds, xs, fs, Xs, rs, Bs, this.edgeIds, this.edgeTops);
        const Es = xs - ss;
        for (let qs = 0; qs < kf; qs++) {
          const xs = (ds - Gs + Math.floor(qs / Es)) * Ys + ss - Gs + qs % Es;
          this.heights[xs] = 0 === this.edgeIds[qs] ? mf.h : this.edgeTops[qs]
        }
      }
      paint(ss, ds, xs, fs) {
        const {
          origin: Bs,
          size: Gs,
          ix: Ys,
          Ox: Xs
        } = this.map.area, rs = ds * this.columns + ss, Es = 1 === this.stale[rs];
        this.stale[rs] = 0;
        const qs = Bs + ss * kf,
          Ns = Bs + ds * kf,
          Ks = Gs - (ss + 1) * kf,
          {
            ids: ws,
            tops: Ls,
            heights: Vs
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(Es && (this.context.clearRect(Ks, ds * kf, kf, kf), this.baked && this.context.drawImage(this.baked, Ks, ds * kf, kf, kf, Ks, ds * kf, kf, kf), ws.fill(0), this.storeHeights(ss, ds)));
        this.painted[rs] = 1, this.api.readColumnTops(qs, Ns, qs + kf, Ns + kf, Ys, Xs, fs, ws, Ls), this.storeHeights(ss, ds), this.plots.has(rs - 1) || this.readEdgeHeights(qs - 1, Ns, qs, Ns + kf, fs), this.plots.has(rs - this.columns) || this.readEdgeHeights(qs, Ns - 1, qs + kf, Ns, fs);
        const Fs = this.image.data;
        for (let is = 0; is < kf; is++)
          for (let fs = 0; fs < kf; fs++) {
            const Bs = 4 * (is * kf + kf - 1 - fs),
              Ys = ws[is * kf + fs];
            if (0 === Ys) {
              Fs[Bs + 3] = 0;
              continue
            }
            const Xs = ss * kf + fs,
              rs = ds * kf + is;
            xs.drawPixel(Fs, Bs, Ys, Ls[is * kf + fs], Vs[(rs - 1) * Gs + Xs], Vs[rs * Gs + Xs - 1])
          }
        this.context.putImageData(this.image, Ks, ds * kf)
      }
    }
    const nf = 5 * Math.PI / 180,
      Mf = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class tf {
      constructor(ss) {
        this.onTerrainHost = ss, this.terrainHost = null, this.mE = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Mf
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ss => {
          this.terrainHost = ss, this.onTerrainHost()
        }, this.mountWorld = ss => {
          var ds;
          this.mE = ss, this.written = {
            ...Mf
          }, null === (ds = this.worldResize) || void 0 === ds || ds.disconnect(), this.worldResize = null, ss && (this.worldResize = new ResizeObserver((ss => {
            let [ds] = ss;
            this.worldPx = {
              width: ds.contentRect.width,
              height: ds.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ss))
        }, this.mountArrow = ss => {
          var ds;
          this.arrowTrack = ss, this.arrow = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.querySelector(".GreenvilleNavArrow")) && void 0 !== ds ? ds : null, this.written = {
            ...Mf
          }
        }, this.mountGoal = ss => {
          this.goalTrack = ss, ss && (ss.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ss) {
        this.goal = ss, this.goalTrack && (this.goalTrack.hidden = null === ss), this.written.left = NaN
      }
      write(ss, ds, xs, fs, Bs, Gs, Ys) {
        const {
          mE: Xs,
          arrowTrack: rs,
          arrow: Es,
          written: qs
        } = this;
        if (!Xs || !rs || !Es) return;
        const Ns = Math.abs(Math.atan2(Math.sin(xs - qs.heading), Math.cos(xs - qs.heading))),
          Ks = Gs !== qs.scale,
          {
            width: ws,
            height: Ls
          } = this.worldPx,
          Vs = Ks || !(Math.hypot((fs - qs.left) * ws, (Bs - qs.top) * Ls) < 1),
          Fs = Ks || !(Math.hypot(ss - qs.u, ds - qs.v) * Math.min(ws, Ls) * Gs < 1);
        Vs && (this.written.left = fs, this.written.top = Bs, Xs.style.transform = `translate(${100*fs}%, ${100*Bs}%) scale(${Gs})`, this.writeGoal(fs, Bs, Gs)), Fs && (this.written.u = ss, this.written.v = ds, rs.style.transform = `translate(${100*ss}%, ${100*ds}%)`), (Ks || Ns >= nf) && (Es.style.transform = `translate(-50%, -50%) scale(${1/Gs}) rotate(${180+180*xs/Math.PI}deg)`, this.written.heading = xs), Ks && (Xs.style.setProperty("--greenville-map-unzoom", String(1 / Gs)), Xs.style.setProperty("--greenville-map-fade", String(Ys)), this.written.scale = Gs)
      }
      writeGoal(ss, ds, xs) {
        const {
          goal: fs,
          goalTrack: Bs
        } = this;
        if (!fs || !Bs) return;
        const Gs = ss + fs[0] * xs - .5,
          Ys = ds + fs[1] * xs - .5,
          Xs = Math.min(1, .4 / Math.max(Math.abs(Gs), Math.abs(Ys)));
        Bs.style.transform = `translate(${100*(.5+Gs*Xs)}%, ${100*(.5+Ys*Xs)}%)`
      }
    }
    const hf = "greenvilleNavAddress",
      Df = "greenvilleNavPlots",
      sJ = "greenvilleNavMarkers",
      jJ = {
        kind: "outside"
      };
    class dJ {
      constructor(ss, ds, xs, fs) {
        this.map = ss, this.publishAddress = ds, this.publishPlots = xs, this.publishMarkers = fs, this.address = jJ, this.addressKey = yf(jJ), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = of.h, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new tf(this.placeTerrain), this.fullMap = new tf(this.placeTerrain);
        const {
          origin: Bs,
          size: Gs
        } = ss.area;
        this.logLocalScale = Math.log(Gs / 80), this.plots = {
          plots: (ss.city ? cx() : []).map(((ss, ds) => {
            let {
              chunk: xs,
              facing: fs
            } = ss;
            return {
              plotId: ds + 1,
              chunkX: xs[0] - Bs / Fx.e.SE,
              chunkZ: xs[2] - Bs / Fx.e.SE,
              facing: fs,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ss) {
        this.terrain = new Pf(ss, this.map, this.plots.plots)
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
          origin: ds,
          size: xs
        } = this.map.area;
        this.minimap.setGoal(ss && [(ds + xs - ss.x) / xs, (ss.z - ds) / xs])
      }
      ZE(ss) {
        const ds = [...this.plots.plots];
        for (const [Gs, Ys, Xs] of "plotsAll" === ss[0] ? ss[1] : [ss[1]]) {
          const ss = ds[Gs - 1];
          var xs;
          if (ss.state === Ys && ss.mine === Xs || (ds[Gs - 1] = {
              ...ss,
              state: Ys,
              mine: Xs
            }), ss.state !== Ys) null === (xs = this.terrain) || void 0 === xs || xs.forget(ss.chunkX, ss.chunkZ)
        }
        this.plots = {
          plots: ds,
          animate: "plotsOne" === ss[0]
        };
        const fs = ds.find((ss => ss.mine)),
          Bs = this.map.area.origin / Fx.e.SE;
        this.homeGate = fs ? function(ss, ds, xs) {
          const fs = ss[0] * Ox,
            Bs = ss[2] * Ox,
            Gs = Ox / 2 + .5;
          return "north" === ds ? [fs + Gs, Bs - xs] : [fs + Ox - Gs, Bs + Ox + xs]
        }([fs.chunkX + Bs, 0, fs.chunkZ + Bs], fs.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ss) {
        this.markers = ss.map((ss => {
          const [ds, xs] = [this.toMapUnits(ss[2]), this.toMapUnits(ss[3])];
          return "mapPlace" === ss[0] ? {
            kind: "place",
            place: ss[1],
            x: ds,
            z: xs
          } : {
            kind: "npc",
            face: null === ss[1] ? "npc" : `npc_${ss[1]}`,
            x: ds,
            z: xs
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ss) {
        ss !== this.fullMapOpen && (this.fullMapOpen = ss, this.fullMapZoom = of.h, this.placeTerrain())
      }
      setFullMapZoom(ss) {
        this.fullMapZoom = ss
      }
      frame(ss, ds, xs) {
        if (!ds) return;
        const fs = Math.floor(ds[0]),
          Bs = Math.floor(ds[1]),
          Gs = Math.floor(ds[2]),
          {
            origin: Ys,
            size: Xs
          } = this.map.area;
        if (fs !== this.block.x || Bs !== this.block.y || Gs !== this.block.z) {
          fs === this.block.x && Gs === this.block.z || (this.terrain.focusOn(fs, Gs), this.address = Tf(fs, Gs, ss.cameraHeading, this.address)), this.block = {
            x: fs,
            y: Bs,
            z: Gs
          };
          const ds = this.map.city && (rs = this.address, Es = Bs, qs = this.inSewers, !(Es >= (qs ? -1 : -3)) && ("street" === rs.kind || "junction" === rs.kind || "tile" === rs.kind && !Af.has(rs.district))),
            xs = yf(this.address);
          xs === this.addressKey && ds === this.inSewers || (this.addressKey = xs, this.inSewers = ds, this.publishAddress(this.address))
        }
        var rs, Es, qs;
        const Ns = performance.now(),
          Ks = function(ss, ds, xs, fs) {
            return !ss || fs || "tile" === ds.kind && "quarry" === ds.district ? 1 : xs || "plot" !== ds.kind && "tile" !== ds.kind ? 0 : 1
          }(this.map.city, this.address, xs, this.inSewers);
        if (this.zoom !== Ks) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ss = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Ns - this.lastFrameMs) / 150);
          this.zoom += (Ks - this.zoom) * (Number.isNaN(ss) ? 1 : ss), Math.abs(Ks - this.zoom) < .002 && (this.zoom = Ks)
        }
        this.lastFrameMs = Ns;
        const ws = (Ys + Xs - ds[0]) / Xs,
          Ls = (ds[2] - Ys) / Xs,
          Vs = ss.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ss,
            x: ds,
            y: xs
          } = this.fullMapZoom;
          this.fullMap.write(ws, Ls, Vs, ds, xs, ss, 0)
        } else if (this.isMapShown()) {
          const ss = Math.exp(this.zoom * this.logLocalScale),
            ds = ws + (.5 - ws) * this.zoom - ws * ss,
            xs = Ls + (.5 - Ls) * this.zoom - Ls * ss;
          this.minimap.write(ws, Ls, Vs, ds, xs, ss, this.zoom)
        }
      }
      toMapUnits(ss) {
        return (ss - this.map.area.origin) / Fx.e.SE
      }
    }
    const xJ = ex / Fx.e.SE,
      fJ = `matrix(-1 0 0 1 ${xJ} 0)`,
      JJ = .08,
      BJ = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      GJ = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      YJ = {
        quarry: Hx.mining,
        industry: Hx.demolition,
        market: Hx.market,
        lumberMill: Hx.woodcutting,
        farm: Hx.farming,
        dealership: "Light Blue Car"
      },
      XJ = {
        drillBay: Hx.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Hx.demolition,
        farmField: Hx.farming,
        woods: Hx.woodcutting
      },
      rJ = Sx.flatMap(((ss, ds) => ss.map(((ss, xs) => ({
        tile: ss,
        x: 1 + 3 * xs,
        z: 1 + 3 * ds
      }))))),
      EJ = rJ.flatMap((ss => {
        let {
          tile: ds,
          x: xs,
          z: fs
        } = ss;
        return "residential" === ds.kind ? [] : [{
          tile: ds,
          x: xs,
          z: fs
        }]
      })),
      qJ = rJ.flatMap((ss => {
        let {
          tile: ds,
          x: xs,
          z: fs
        } = ss;
        return "residential" === ds.kind ? [{
          name: ds.name,
          x: xs,
          z: fs
        }] : []
      })),
      NJ = [...bf.eastWest, ...bf.northSouth],
      KJ = {
        "--greenville-sewers-fog": 32 / (2 * ex) * 100 + "%"
      },
      wJ = {
        "--greenville-map-tile": 2 / xJ * 100 + "cqw"
      };

    function LJ(ss, ds) {
      return {
        left: (xJ - ss) / xJ * 100 + "%",
        top: ds / xJ * 100 + "%"
      }
    }

    function VJ(ss) {
      let {
        axis: ds,
        line: xs
      } = ss;
      const fs = .3,
        Bs = 3 * xs + fs,
        Gs = xJ - .6;
      return "eastWest" === ds ? {
        x: fs,
        y: Bs,
        width: Gs,
        height: .4
      } : {
        x: Bs,
        y: fs,
        width: .4,
        height: Gs
      }
    }

    function FJ(ss) {
      let {
        controller: ds,
        full: xs = !1
      } = ss;
      const fs = xs ? ds.fullMap : ds.minimap;
      (0, Os.f)(Df, null), (0, Os.f)(hf, null);
      const Bs = ds.isInSewers(),
        {
          plots: Gs,
          animate: Ys
        } = ds.getPlots(),
        {
          city: Xs
        } = ds.map;
      return (0, gs.jsxs)("div", {
        className: Ls()("GreenvilleNavMap", {
          Full: xs,
          Sewers: Bs
        }),
        style: xs ? wJ : void 0,
        children: [(0, gs.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: fs.mountWorld,
          children: (0, gs.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Xs && (0, gs.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${xJ} ${xJ}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, gs.jsxs)("g", {
                transform: fJ,
                children: [(0, gs.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: xJ,
                  height: xJ
                }), NJ.map((ss => (0, gs.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...VJ(ss)
                }, ss.name))), EJ.map((ss => {
                  let {
                    tile: ds,
                    x: xs,
                    z: fs
                  } = ss;
                  return (0, gs.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": ds.district,
                    x: xs,
                    y: fs,
                    width: 2,
                    height: 2
                  }, ds.district)
                })), Gs.map((ss => (0, gs.jsx)(pJ, {
                  plot: ss,
                  animate: Ys
                }, ss.plotId)))]
              })
            }), (0, gs.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: fs.mountTerrain
            }), Xs && (0, gs.jsxs)(gs.Fragment, {
              children: [(0, gs.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${xJ} ${xJ}`,
                preserveAspectRatio: "none",
                children: (0, gs.jsx)("g", {
                  transform: fJ,
                  children: Gs.map((ss => (0, gs.jsx)("rect", {
                    className: Ls()("GreenvilleNavLot", {
                      Vacant: "vacant" === ss.state,
                      Loading: "loading" === ss.state,
                      Mine: ss.mine
                    }),
                    x: ss.chunkX + JJ,
                    y: ss.chunkZ + JJ,
                    width: .84,
                    height: .84
                  }, ss.plotId)))
                })
              }), Bs && (0, gs.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: af,
                alt: "",
                draggable: !1
              }), EJ.map((ss => {
                let {
                  tile: ds,
                  x: xs,
                  z: fs
                } = ss;
                const Bs = YJ[ds.district];
                return Bs && (0, gs.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: LJ(xs + 1, fs + 1),
                  children: (0, gs.jsx)(Fs.d, {
                    itemName: Bs,
                    amount: 0
                  })
                }, ds.district)
              })), xs && (0, gs.jsx)(iJ, {}), (0, gs.jsx)(OJ, {
                controller: ds
              })]
            }), (0, gs.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: fs.mountArrow,
              children: [Bs && (0, gs.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: KJ
              }), (0, gs.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, gs.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, gs.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Gs.map((ss => ss.mine && (0, gs.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: LJ(ss.chunkX + .5, ss.chunkZ + ("north" === ss.facing ? 0 : 1)),
              children: (0, gs.jsx)(uj.e, {
                name: "house"
              })
            }, ss.plotId)))]
          })
        }), !xs && (0, gs.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: ds.minimap.mountGoal,
          children: (0, gs.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, gs.jsx)(uj.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function iJ() {
      return (0, gs.jsxs)(gs.Fragment, {
        children: [EJ.map((ss => {
          let {
            tile: ds,
            x: xs,
            z: fs
          } = ss;
          return (0, gs.jsx)("span", {
            className: Ls()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: ds.district in YJ
            }),
            style: LJ(xs + 1, fs + 1),
            children: bx[ds.district]
          }, ds.district)
        })), qJ.map((ss => {
          let {
            name: ds,
            x: xs,
            z: fs
          } = ss;
          return (0, gs.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: LJ(xs + 1, fs + 1),
            children: ds
          }, ds)
        }))]
      })
    }

    function OJ(ss) {
      let {
        controller: ds
      } = ss;
      return (0, Os.f)(sJ, null), (0, gs.jsx)(gs.Fragment, {
        children: ds.getMarkers().map(((ss, ds) => (0, gs.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: LJ(ss.x, ss.z),
          children: ["npc" === ss.kind && (0, gs.jsx)(lf.e, {
            icon: ss.face
          }), "place" === ss.kind && (0, gs.jsx)(Fs.d, {
            itemName: XJ[ss.place],
            amount: 0
          })]
        }, ds)))
      })
    }
    const pJ = (0, Bs.memo)((function(ss) {
      let {
        plot: ds,
        animate: xs
      } = ss;
      const fs = (0, Bs.useRef)(null),
        Gs = (0, Bs.useRef)(ds.state),
        Ys = (0, Bs.useRef)(null);
      return (0, Bs.useLayoutEffect)((() => {
        var ss;
        const Bs = Gs.current;
        Gs.current = ds.state, Bs !== ds.state && (null === (ss = Ys.current) || void 0 === ss || ss.cancel(), xs && !(0, qs.c)() && ("built" === ds.state ? Ys.current = fs.current.animate(BJ, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === ds.state && (Ys.current = fs.current.animate(GJ, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [ds.state]), (0, Bs.useEffect)((() => () => {
        var ss;
        null === (ss = Ys.current) || void 0 === ss || ss.cancel()
      }), []), (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: ds.chunkX + JJ,
          y: ds.chunkZ + JJ,
          width: .84,
          height: .84
        }), (0, gs.jsx)("rect", {
          ref: fs,
          className: Ls()("GreenvilleNavPlotRoof", {
            Loading: "loading" === ds.state,
            Built: "built" === ds.state,
            Mine: ds.mine
          }),
          x: ds.chunkX + JJ,
          y: ds.chunkZ + JJ,
          width: .84,
          height: .84
        })]
      })
    }));

    function uJ(ss) {
      let {
        controller: ds,
        nav: xs
      } = ss;
      const fs = (0, Os.f)(Of, ds.getView()),
        {
          t: Gs
        } = (0, ys.I)(),
        Ys = (0, Bs.useRef)(null);
      return (0, gs.jsx)(Hj, {
        open: fs.open,
        onDismiss: ds.dismiss,
        title: Gs("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, gs.jsxs)("div", {
          ref: Ys,
          className: "GreenvilleMapFrame",
          children: [(0, gs.jsx)(FJ, {
            controller: xs,
            full: !0
          }), (0, gs.jsx)(gJ, {
            frame: Ys,
            nav: xs
          })]
        })
      })
    }

    function gJ(ss) {
      let {
        frame: ds,
        nav: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)(), Gs = (0, ef.b)(ds, !0, "", 1);
      return (0, Bs.useEffect)((() => {
        xs.setFullMapZoom(Gs.view)
      }), [xs, Gs.view]), (0, gs.jsx)(gf.b, {
        zoom: Gs,
        zoomInLabel: fs("greenvilleGame:mapZoomIn"),
        zoomOutLabel: fs("greenvilleGame:mapZoomOut")
      })
    }
    var eJ = xs(1805);

    function RJ(ss) {
      let {
        controller: ds,
        onOpen: xs
      } = ss;
      const [fs, Gs] = (0, Bs.useState)((() => ds.isMapShown()));
      (0, Os.e)(hf, (() => {
        Gs(ds.isMapShown())
      }));
      const Ys = (0, is.b)(),
        {
          isTouchScreen: Xs
        } = (0, Us.o)(["isTouchScreen"]),
        {
          t: rs
        } = (0, ys.I)(),
        [Es, qs] = (0, Bs.useState)(null);
      return function(ss) {
        (0, Bs.useLayoutEffect)((() => {
          if (!ss) return;
          const ds = ss.closest(".GreenvilleHudColumnStack"),
            xs = new ResizeObserver((() => {
              ss.offsetWidth > 0 && ds.style.setProperty("--greenville-map-width", `${ss.offsetWidth}px`)
            }));
          return xs.observe(ss), () => {
            xs.disconnect()
          }
        }), [ss])
      }(Es), (0, gs.jsx)("div", {
        className: Ls()("GreenvilleNavRoom", {
          Hidden: Ys || !fs
        }),
        children: (0, gs.jsxs)("button", {
          ref: qs,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": rs("greenvilleGame:map"),
          ...(0, eJ.f)(xs, "pointerup"),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          children: [(0, gs.jsx)(FJ, {
            controller: ds
          }), (0, gs.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Xs && (0, gs.jsx)(uj.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Xs && (0, gs.jsx)(Ts.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const SJ = xs.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      bJ = xs.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      WJ = {
        area: Cf,
        imageUrl: SJ,
        city: !0
      },
      cJ = {
        area: zf,
        imageUrl: bJ,
        city: !1
      };

    function HJ(ss) {
      return ss >= 75 ? "face-smile" : ss >= 50 ? "face-diagonal-mouth" : ss >= 25 ? "face-worried" : "face-dizzy"
    }

    function vJ(ss) {
      const ds = Math.round(ss);
      return `${ds>0?"+":""}${ds}%`
    }

    function UJ(ss) {
      let {
        controller: ds
      } = ss;
      (0, Os.f)(Nx, null);
      const xs = ds.getMood();
      return xs ? (0, gs.jsx)(Vs.h, {
        placement: "statBars",
        children: (0, gs.jsx)(TJ, {
          mood: xs
        })
      }) : null
    }

    function TJ(ss) {
      let {
        mood: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)(), fs = function(ss) {
        const [, ds] = (0, Bs.useState)(0);
        return (0, Bs.useEffect)((() => {
          const xs = ss - performance.now();
          if (xs <= 0) return;
          const fs = window.setTimeout((() => {
            ds((ss => ss + 1))
          }), xs);
          return () => {
            window.clearTimeout(fs)
          }
        }), [ss]), ss > performance.now()
      }(ds.restedEndsAt), {
        energy: Gs,
        breakEvenEnergy: Ys,
        luckPercent: Xs
      } = ds, rs = null !== Xs && void 0 !== Xs ? Xs : ds.earningsPercent;
      return (0, gs.jsxs)("div", {
        className: Ls()("GreenvilleMoodChip", {
          Exhausted: Gs < 25,
          Rested: fs,
          Tired: !fs && Gs < Ys && Gs >= 25,
          Drained: !fs && Gs < 25
        }),
        role: "img",
        "aria-label": xs("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Gs)
        }),
        children: [(0, gs.jsx)(uj.e, {
          name: HJ(Gs),
          className: "GreenvilleMoodChipFace"
        }), fs && (0, gs.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: xs("greenvilleGame:moodRestedGlyph")
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Ys}%`
          },
          children: [(0, gs.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, gs.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Gs))/100})`
              }
            })
          }), (0, gs.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Xs && (0, gs.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, gs.jsx)(Fs.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, gs.jsxs)("span", {
          className: Ls()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(rs) > 0,
            Negative: Math.round(rs) < 0
          }),
          children: [null !== Xs && (0, gs.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: xs("greenvilleGame:luck")
          }), vJ(rs)]
        }), ds.adBoosted && (0, gs.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, gs.jsx)(uj.e, {
            name: "bolt"
          })
        })]
      })
    }

    function yJ(ss) {
      let {
        controller: ds
      } = ss;
      (0, Os.f)(qx, null);
      const xs = ds.getPlace();
      return "hudHome" !== (null === xs || void 0 === xs ? void 0 : xs.kind) || null === xs.runStartedAt ? null : (0, gs.jsx)(ZJ, {
        startedAt: xs.runStartedAt
      })
    }

    function ZJ(ss) {
      let {
        startedAt: ds
      } = ss;
      const xs = Math.max(0, Math.floor(-(0, hx.d)(ds)));
      return (0, gs.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, gs.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(xs / 60), ":", String(xs % 60).padStart(2, "0")]
        })
      })
    }
    const CJ = "greenvilleSmugglerView",
      AJ = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class zJ extends Fj {
      constructor(ss, ds, xs, fs) {
        super(AJ, ss, ds), this.onBought = fs, this.purchases = void 0, this.day = 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.buy = ss => {
          const ds = this.getView();
          ds.open && this.purchases.cE() && !ds.soldOutSlots.includes(ss) && this.purchases.push([this.day, ss])
        }, this.purchases = new Lj(((ss, ds) => {
          let [fs, Bs] = ss;
          xs(fs, Bs, ds)
        }), (() => {}))
      }
      ZE(ss) {
        if ("close" === ss[0]) return void this.close();
        const [ds, xs, fs, Bs, Gs, Ys] = ss;
        null !== Ys && this.purchases.takeAnswer(Ys[0]);
        const Xs = this.getView();
        if ("update" === ds && !Xs.open) return;
        this.day = xs;
        const rs = fs.findIndex(((ss, ds) => !Gs.includes(ds)));
        let Es = "update" === ds ? Xs : AJ;
        if (null !== Ys) {
          const [, ss, ds] = Ys;
          Es = {
            statusKey: null === ss ? ds : "greenvilleGame:smugglerBought",
            boughtSlot: ss
          }
        }
        const qs = {
          open: !0,
          deals: fs,
          soldOutSlots: Gs,
          selected: Xs.open ? Xs.selected : Math.max(0, rs),
          rotatesAtMs: Date.now() + Bs,
          statusKey: Es.statusKey,
          boughtSlot: Es.boughtSlot
        };
        "open" === ds ? this.show(qs) : this.set(qs), null !== Ys && null !== Ys[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var aJ = xs(41968);
    const lJ = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function oJ(ss) {
      let {
        deal: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)(), [fs, Bs] = ds;
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(Wj, {
          item: fs
        }), Bs > 1 && ` ${xs("greenvilleGame:smugglerAmount",{amount:Bs})}`]
      })
    }

    function mJ(ss, ds) {
      return ss.boughtSlot === ds ? "bought" : ss.soldOutSlots.includes(ds) ? "soldOut" : "forSale"
    }

    function IJ(ss) {
      let [, , ds, xs] = ss;
      return ds < xs
    }

    function QJ(ss) {
      let {
        state: ds,
        deal: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: ["bought" === ds && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: fs("greenvilleGame:smugglerJustBought")
        }), "soldOut" === ds && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: fs("greenvilleGame:smugglerSoldOut")
        }), "forSale" === ds && IJ(xs) && (0, gs.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, gs.jsx)(uj.e, {
            name: "cloud-fog"
          }), fs("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const kJ = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function PJ(ss) {
      let {
        view: ds,
        gold: xs,
        controller: fs
      } = ss;
      const {
        t: Bs
      } = (0, ys.I)(), Gs = ds.selected, Ys = ds.deals[Gs], [Xs, , rs, Es] = Ys, qs = mJ(ds, Gs), Ns = rs > xs;
      return (0, gs.jsxs)(yj, {
        icon: (0, gs.jsx)(cj, {
          item: Xs
        }),
        name: (0, gs.jsx)(oJ, {
          deal: Ys
        }),
        badges: (0, gs.jsx)(QJ, {
          state: qs,
          deal: Ys
        }),
        children: [(0, gs.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: Bs("greenvilleGame:smugglerPrice")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(xd, {
                amount: rs,
                fullAmount: "forSale" === qs ? Es : rs,
                er: "forSale" === qs ? xs : void 0
              })
            })]
          })
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === qs && Ns && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Bs("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, gs.jsx)(gj.l, {
            disabled: "forSale" !== qs || Ns,
            onClick: () => {
              fs.buy(Gs)
            },
            children: Bs(kJ[qs])
          })]
        })]
      })
    }

    function nJ(ss) {
      var ds;
      let {
        controller: xs
      } = ss;
      const fs = (0, Os.f)(CJ, xs.getView()),
        Bs = Gj(),
        {
          t: Gs
        } = (0, ys.I)(),
        Ys = (0, aJ.c)(lJ, fs.rotatesAtMs, fs.open);
      return 0 === fs.deals.length ? null : (0, gs.jsxs)(Hj, {
        open: fs.open,
        onDismiss: xs.dismiss,
        title: Gs("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, gs.jsx)(Jd, {
          children: (0, gs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ys
          })
        }),
        status: {
          speaker: Gs("greenvilleGame:smugglerName"),
          line: Gs(null !== (ds = fs.statusKey) && void 0 !== ds ? ds : "greenvilleGame:smugglerIntro")
        },
        children: [(0, gs.jsx)(Uj, {
          roomy: !0,
          children: fs.deals.map(((ss, ds) => {
            const [Gs, , Ys] = ss, Xs = mJ(fs, ds);
            return (0, gs.jsxs)(Tj, {
              icon: (0, gs.jsx)(cj, {
                item: Gs
              }),
              name: (0, gs.jsx)(oJ, {
                deal: ss
              }),
              selected: ds === fs.selected,
              locked: "soldOut" === Xs,
              className: Ls()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Xs
              }),
              onSelect: () => {
                xs.select(ds)
              },
              children: [(0, gs.jsx)(QJ, {
                state: Xs,
                deal: ss
              }), (0, gs.jsx)(xd, {
                amount: Ys,
                er: "forSale" === Xs ? Bs : void 0,
                inTile: !0
              })]
            }, ds)
          }))
        }), (0, gs.jsx)(PJ, {
          view: fs,
          gold: Bs,
          controller: xs
        })]
      })
    }
    const MJ = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      tJ = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function hJ(ss) {
      return ss ? `${ss.number}|${ss.street.name}` : ""
    }

    function DJ(ss) {
      let {
        address: ds,
        large: xs,
        rootRef: fs
      } = ss;
      const Gs = function(ss) {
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
        }(ds),
        Ys = xs && "plot" === ds.kind ? ds.neighbourhood : null,
        Xs = (0, Bs.useRef)(null),
        rs = (0, Bs.useRef)(null),
        Es = (0, Bs.useRef)(Gs),
        Ns = (0, Bs.useRef)({
          large: xs,
          top: 0,
          height: 0
        }),
        Ks = (0, Bs.useRef)([]),
        ws = (0, Bs.useRef)(null);
      (0, Bs.useLayoutEffect)((() => {
        const ss = Es.current;
        if (Es.current = Gs, (0, qs.c)()) return;
        const ds = [];
        if (hJ(ss[0]) !== hJ(Gs[0]) && ds.push(Xs.current.animate(MJ, {
            duration: 180,
            easing: "ease-out"
          })), Gs[1] && !ss[1] && ds.push(rs.current.animate(tJ, {
            duration: 220,
            easing: "ease-out"
          })), ds.length > 0) {
          for (const ss of Ks.current) ss.cancel();
          Ks.current = ds
        }
      }), [hJ(Gs[0]), hJ(Gs[1])]), (0, Bs.useLayoutEffect)((() => {
        var ss;
        const ds = fs.current,
          Bs = Ns.current;
        Ns.current = {
          large: xs,
          top: ds.offsetTop,
          height: ds.offsetHeight
        }, Bs.large === xs || 0 === Bs.height || 0 === ds.offsetHeight || (0, qs.c)() || (null === (ss = ws.current) || void 0 === ss || ss.cancel(), ws.current = ds.animate([{
          transform: `translateY(${Bs.top-ds.offsetTop}px) scale(${Bs.height/ds.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [xs, Ys, hJ(Gs[0]), hJ(Gs[1])]), (0, Bs.useEffect)((() => {
        const ss = fs.current,
          ds = new ResizeObserver((() => {
            Ns.current = {
              ...Ns.current,
              top: ss.offsetTop,
              height: ss.offsetHeight
            }
          }));
        return ds.observe(ss.parentElement), () => {
          var ss;
          ds.disconnect();
          for (const ds of Ks.current) ds.cancel();
          null === (ss = ws.current) || void 0 === ss || ss.cancel()
        }
      }), [fs]);
      const [Vs, Fs] = Gs;
      return (0, gs.jsxs)("div", {
        ref: fs,
        className: Ls()("GreenvilleNavSign", {
          Large: xs
        }),
        children: [(0, gs.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Ys && (0, gs.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Ys
          }), (0, gs.jsx)(sB, {
            blade: Vs,
            textRef: Xs
          })]
        }), Fs && (0, gs.jsx)("div", {
          ref: rs,
          className: "GreenvilleNavBlade",
          children: (0, gs.jsx)(sB, {
            blade: Fs
          })
        })]
      })
    }

    function sB(ss) {
      let {
        blade: ds,
        textRef: xs
      } = ss;
      return (0, gs.jsxs)("span", {
        ref: xs,
        className: "GreenvilleNavBladeText",
        children: [null !== ds.number && (0, gs.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: ds.number
        }), (0, gs.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [ds.street.shortName, " ", (0, gs.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: ds.street.suffix
          })]
        })]
      })
    }
    const jB = "4rem",
      dB = `translateY(${jB}) scale(1.4)`,
      xB = [{
        transform: dB,
        opacity: 0
      }, {
        transform: dB,
        opacity: 1,
        offset: .12
      }, {
        transform: dB,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      fB = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function JB(ss) {
      var ds;
      let {
        controller: xs,
        nav: fs
      } = ss;
      (0, Os.f)(qx, null), (0, Os.f)(hf, null);
      const {
        t: Gs
      } = (0, ys.I)(), Ys = (0, is.b)(), Xs = (0, Bs.useRef)(null), rs = (0, Bs.useRef)(null), Es = (0, Bs.useRef)(null), Ns = (0, Bs.useRef)(null), Ks = (0, Bs.useRef)(null), ws = (0, Bs.useRef)(null), Ls = (0, dd.j)("hiddenPlayerNames"), Vs = xs.getPlace(), Fs = fs.getAddress(), ps = fs.isInSewers(), us = Vs && function(ss, ds, xs, fs, Bs) {
        if (fs) return {
          key: "sewers",
          name: ss("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (ds.kind) {
          case "hudTown":
            return "city" !== ds.place ? {
              key: ds.place,
              name: ss(`greenvilleGame:${ds.place}`),
              eyebrow: null
            } : "tile" === xs.kind ? {
              key: `place|${bx[xs.district]}`,
              name: bx[xs.district],
              eyebrow: null
            } : "outside" === xs.kind ? {
              key: "city|outside",
              name: ss("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const xs = Ux(ss, ds.place);
            return {
              key: `place|${xs}`,
              name: xs,
              eyebrow: null
            }
          }
          case "hudHome": {
            const xs = ds.isOwner ? ss("greenvilleGame:placeYourHouse") : ss("greenvilleGame:homePlayersHouse", {
                player: (0, Vx.e)(ds.ownerName, Bs)
              }),
              fs = `home|${ds.ownerName}|${ds.houseName}`;
            return null === ds.houseName ? {
              key: fs,
              name: xs,
              eyebrow: null
            } : {
              key: fs,
              name: ds.houseName,
              eyebrow: xs
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ss("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Gs, Vs, Fs, ps, Ls), es = us ? us.key : null;
      if ((0, Bs.useLayoutEffect)((() => {
          var ss, ds, xs, fs;
          if (null === es) return null === (xs = Ns.current) || void 0 === xs || xs.cancel(), void(null === (fs = Ks.current) || void 0 === fs || fs.cancel());
          if (Xs.current === es) return;
          if (Xs.current = es, Ys) return;
          const Bs = (0, qs.c)();
          null === (ss = Ns.current) || void 0 === ss || ss.cancel(), Ns.current = rs.current.animate(Bs ? fB : xB, {
            duration: Bs ? 400 : 2200
          }), null === (ds = Ks.current) || void 0 === ds || ds.cancel(), !Bs && Es.current && (Ks.current = Es.current.animate(function(ss) {
            const ds = `0 calc(${jB} + ${(1.4-1)*ss}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: ds,
              offset: .12
            }, {
              translate: ds,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(rs.current.offsetHeight), {
            duration: 2200
          }))
        }), [es]), (0, Bs.useEffect)((() => () => {
          var ss, ds;
          null === (ss = Ns.current) || void 0 === ss || ss.cancel(), null === (ds = Ks.current) || void 0 === ds || ds.cancel()
        }), []), !Vs) return null;
      let Rs = "outside" === Fs.kind || ps ? null : Fs;
      return !us || "plot" !== Fs.kind && "tile" !== Fs.kind ? us && Rs && (null === (ds = ws.current) || void 0 === ds ? void 0 : ds.key) === us.key && (Rs = ws.current.address) : ws.current = {
        key: us.key,
        address: Fs
      }, (0, gs.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [us && (0, gs.jsx)(BB, {
          title: us,
          tagRef: rs,
          job: ps || "hudJob" !== Vs.kind ? null : Vs,
          home: ps || "hudHome" !== Vs.kind ? null : Vs,
          sewers: ps
        }), Rs && (0, gs.jsx)(DJ, {
          address: Rs,
          large: !us,
          rootRef: Es
        })]
      })
    }

    function BB(ss) {
      let {
        title: ds,
        tagRef: xs,
        job: fs,
        home: Bs,
        sewers: Gs
      } = ss;
      return (0, gs.jsxs)("div", {
        ref: xs,
        className: Ls()("GreenvillePlaceTag", {
          Sewers: Gs
        }),
        role: "status",
        children: [null !== ds.eyebrow && (0, gs.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: ds.eyebrow
        }), (0, gs.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: ds.name
        }), fs && (0, gs.jsx)(GB, {
          job: fs
        }), Bs && (0, gs.jsx)(XB, {
          home: Bs
        })]
      })
    }

    function GB(ss) {
      let {
        job: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)(), {
        level: fs,
        expInto: Bs,
        expNeeded: Gs
      } = ds, Ys = 0 === Gs;
      return (0, gs.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, gs.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, gs.jsx)(Fs.d, {
            itemName: Hx[ds.job],
            amount: 0
          })
        }), (0, gs.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: xs("greenvilleGame:levelShort", {
            level: fs
          })
        }), (0, gs.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Ys ? 100 : Math.round(Bs / Gs * 100),
          children: (0, gs.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Ys?1:Math.min(1,Bs/Gs)})`
            }
          })
        }), !Ys && (0, gs.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, dj.d)(Bs), "/", (0, dj.d)(Gs)]
        }), Ys && (0, gs.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: xs("greenvilleGame:levelMax")
        }), null !== ds.status && (0, gs.jsx)(YB, {
          status: ds.status
        })]
      })
    }

    function YB(ss) {
      let {
        status: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)();
      switch (ds.kind) {
        case "hudTier":
          return (0, gs.jsxs)("span", {
            className: Ls()("GreenvillePlaceChip", {
              Locked: ds.locked
            }),
            children: [ds.locked && (0, gs.jsx)(uj.e, {
              name: "lock"
            }), xs(`greenvilleGame:${ds.tierKey}`)]
          });
        case "hudBay":
          return (0, gs.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [xs("greenvilleGame:demolitionBayObject", {
              material: xs(`greenvilleGame:${ds.materialKey}`),
              object: xs(`greenvilleGame:${ds.objectKey}`)
            }), (0, gs.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, gs.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${ds.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, gs.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: xs("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, gs.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: xs("greenvilleGame:farmGoldenChance", {
              percent: ds.goldenPercent
            })
          })
      }
    }

    function XB(ss) {
      let {
        home: ds
      } = ss;
      const {
        t: xs
      } = (0, ys.I)();
      return ds.pvp || ds.parkour || !ds.visitorsAllowed ? (0, gs.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [ds.pvp && (0, gs.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: xs("greenvilleGame:houseChipPvp")
        }), ds.parkour && (0, gs.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: xs("greenvilleGame:houseChipParkour")
        }), !ds.visitorsAllowed && (0, gs.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, gs.jsx)(uj.e, {
            name: "lock"
          }), xs("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const rB = "greenvilleTutorialView",
      EB = "target",
      qB = "home",
      NB = Kj.b + 1e4,
      KB = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function wB(ss) {
      return null === ss ? "" : "jobs" === ss.kind ? ss.kind : `${ss.owner}|${ss.lineKey}|${ss.action}`
    }
    class LB {
      constructor(ss, ds, xs, fs, Bs) {
        this.markers = ss, this.EE = ds, this.send = xs, this.celebrate = fs, this.nav = Bs, this.view = KB, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = ss => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: ss
          })
        }, this.skip = ss => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: ss
          })
        }, this.RN = ss => {
          const ds = this.view.picker;
          null === ds || ds.movingIn || ss === this.getLatestHouse() || (this.tries.push(ss), this.set({
            ...this.view,
            picker: {
              ...ds,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ss = this.view.picker;
          null === ss || ss.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, NB), this.set({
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
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ss = this.view.picker;
          null !== ss && void 0 !== ss && ss.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ss,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Lj(((ss, ds) => {
          xs({
            tutorialAction: "try",
            tutorialHouse: ss,
            greenvilleHouseTryRequestId: ds
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      ZE(ss) {
        switch (ss[0]) {
          case "tutCard": {
            const [, ds, xs, fs, Bs, Gs, Ys, Xs, rs] = ss;
            this.setCard({
              kind: "step",
              owner: ds,
              lineKey: xs,
              byDevice: fs,
              count: Bs,
              goal: Gs,
              action: Ys,
              target: Xs && {
                x: Xs[0],
                y: Xs[1],
                z: Xs[2],
                labelKey: Xs[3]
              },
              skippable: rs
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
            var ds;
            const [, xs, fs, Bs] = ss, Gs = this.view.picker;
            null !== Bs && this.tries.takeAnswer(Bs), this.confirmedHouse = fs, this.set({
              ...this.view,
              picker: {
                houses: xs.map((ss => {
                  let [ds, xs, fs] = ss;
                  return {
                    schemName: ds,
                    icon: xs,
                    titleKey: fs
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (ds = null === Gs || void 0 === Gs ? void 0 : Gs.movingIn) && void 0 !== ds && ds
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
          ds = this.getTarget();
        return null === ss || ds && Math.hypot(ds.x - ss[0], ds.z - ss[1]) < 12 ? null : ss
      }
      frame(ss, ds) {
        if (this.markers.setRender(ss), !this.markers.hasMarkers()) return;
        const xs = this.getTarget();
        xs && this.markers.update(EB, xs.x, xs.y + 1, xs.z, ds);
        const fs = ds && this.getShownHome();
        fs && this.markers.update(qB, fs[0], 2, fs[1], ds)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ss) {
        wB(ss) !== wB(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ss
        });
        const ds = this.getTarget();
        this.nav.setGoal(ds && {
          x: ds.x,
          z: ds.z
        })
      }
      set(ss) {
        this.view = ss, this.EE(ss)
      }
      press(ss) {
        const ds = JSON.stringify(ss);
        this.pressed.has(ds) || (this.pressed.set(ds, setTimeout((() => {
          this.pressed.delete(ds)
        }), 3e3)), this.send(ss))
      }
      forgetPresses() {
        for (const ss of this.pressed.values()) clearTimeout(ss);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var ss;
        return null !== (ss = this.tries.getPending().at(-1)) && void 0 !== ss ? ss : this.confirmedHouse
      }
    }
    const VB = "GreenvilleHousePickerTitle";

    function FB() {}

    function iB(ss) {
      let {
        controller: ds
      } = ss;
      (0, Os.f)(rB, null);
      const xs = ds.getView().picker;
      return (0, gs.jsx)(bj.e, {
        show: null !== xs,
        forcePointerUnlock: null !== xs,
        close: FB,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== xs && (0, gs.jsx)(OB, {
          picker: xs,
          controller: ds
        })
      })
    }

    function OB(ss) {
      let {
        picker: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": VB,
        children: [(0, gs.jsx)("h2", {
          id: VB,
          className: "GreenvilleHousePickerTitle",
          children: fs("greenvilleGame:tutPickerTitle")
        }), (0, gs.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: ds.houses.map((ss => {
            let {
              schemName: Bs,
              icon: Gs,
              titleKey: Ys
            } = ss;
            const Xs = Bs === ds.selected;
            return (0, gs.jsxs)("button", {
              type: "button",
              className: Ls()("GreenvilleHousePickerHouse", {
                Selected: Xs
              }),
              "aria-pressed": Xs,
              disabled: ds.movingIn,
              "data-pad-default-focus": Xs || void 0,
              onClick: () => {
                xs.RN(Bs)
              },
              children: [(0, gs.jsx)("img", {
                src: `/textures/games/greenville/${Gs}`,
                alt: "",
                draggable: !1
              }), (0, gs.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: fs(`greenvilleGame:${Ys}`)
              })]
            }, Bs)
          }))
        }), (0, gs.jsx)(gj.l, {
          className: "GreenvilleHousePickerMoveIn",
          loading: ds.movingIn,
          onClick: xs.moveIn,
          children: fs("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var pB = xs(41760);
    const uB = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function gB(ss) {
      let {
        controller: ds,
        hud: xs
      } = ss;
      (0, Os.f)(rB, null);
      const fs = ds.getView().card;
      return (0, gs.jsxs)(gs.Fragment, {
        children: ["step" === (null === fs || void 0 === fs ? void 0 : fs.kind) && (0, gs.jsx)(eB, {
          card: fs,
          controller: ds,
          hud: xs
        }), "jobs" === (null === fs || void 0 === fs ? void 0 : fs.kind) && (0, gs.jsx)(RB, {
          card: fs,
          controller: ds
        })]
      })
    }

    function eB(ss) {
      let {
        card: ds,
        controller: xs,
        hud: fs
      } = ss;
      const {
        t: Bs
      } = (0, ys.I)(), {
        isTouchScreen: Gs
      } = (0, Us.o)(["isTouchScreen"]);
      (0, Os.f)(qx, null);
      const Ys = fs.getPlace(),
        Xs = "hudJob" === (null === Ys || void 0 === Ys ? void 0 : Ys.kind) && "quarry" === Ys.place,
        rs = Bs(`greenvilleGame:${ds.lineKey}${ds.byDevice&&Gs?"Touch":""}`, {
          count: (0, dj.d)(ds.count),
          goal: (0, dj.d)(ds.goal),
          target: ds.target && Bs(ds.target.labelKey)
        }),
        Es = ds.goal > 0,
        qs = "go" === ds.action && (0, gs.jsxs)(gj.l, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: xs.go,
          children: [Bs("greenvilleGame:tutGo"), !Gs && !Xs && (0, gs.jsx)(Ts.d, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, gs.jsxs)(bB, {
        heading: (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: rs
          }), Es && (0, gs.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, dj.d)(Math.min(ds.count, ds.goal)), "/", (0, dj.d)(ds.goal)]
          })]
        }),
        compactAction: qs,
        children: [Es && (0, gs.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, gs.jsx)("span", {
            style: {
              width: `${Math.min(100,100*ds.count/ds.goal)}%`
            }
          })
        }), (qs || ds.skippable) && (0, gs.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [qs, ds.skippable && (0, gs.jsx)(SB, {
            owner: ds.owner,
            controller: xs
          })]
        })]
      })
    }

    function RB(ss) {
      let {
        card: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsxs)(bB, {
        heading: (0, gs.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: fs("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, gs.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: ds.places.map((ss => (0, gs.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, gs.jsx)(Fs.d, {
                itemName: Hx[uB[ss]],
                amount: 0
              })
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Ux(fs, ss)
            }), (0, gs.jsx)(gj.l, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                xs.goTo(ss)
              },
              children: fs("greenvilleGame:tutGo")
            })]
          }, ss)))
        }), (0, gs.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, gs.jsx)(SB, {
            owner: "guide",
            controller: xs
          })
        })]
      })
    }

    function SB(ss) {
      let {
        owner: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, ys.I)();
      return (0, gs.jsx)(gj.g, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          xs.skip(ds)
        },
        children: fs("guide" === ds ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function bB(ss) {
      let {
        heading: ds,
        compactAction: xs,
        children: fs
      } = ss;
      const Gs = (0, pB.d)(),
        [Ys, Xs] = (0, Bs.useState)(!1),
        rs = Gs && !Ys;
      return (0, gs.jsxs)("div", {
        className: Ls()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: rs
        }),
        children: [(0, gs.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [Gs && (0, gs.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": Ys,
            ...(0, eJ.f)((() => {
              Xs(!Ys)
            }), "pointerup"),
            children: [ds, (0, gs.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: Ys ? "\u25b4" : "\u25be"
            })]
          }), !Gs && ds, rs && xs]
        }), !rs && fs]
      })
    }

    function WB(ss) {
      let {
        controller: ds
      } = ss;
      (0, Os.f)(rB, null), (0, Os.f)(Df, null);
      const {
        isTouchScreen: xs
      } = (0, Us.o)(["isTouchScreen"]), {
        t: fs
      } = (0, ys.I)(), Bs = ds.getTarget(), Gs = ds.getShownHome();
      return null === Bs && null === Gs ? null : (0, gs.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Bs && (0, gs.jsx)(wf, {
          bind: ds.markers.bindMarker(EB),
          look: "house",
          label: fs(Bs.labelKey),
          extra: xs && (0, gs.jsx)(uj.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, gs.jsx)(uj.e, {
            name: "flag"
          })
        }), null !== Gs && (0, gs.jsx)(wf, {
          bind: ds.markers.bindMarker(qB),
          look: "house",
          label: fs("greenvilleGame:tutMarkHome"),
          children: (0, gs.jsx)(uj.e, {
            name: "house"
          })
        })]
      })
    }
    var cB = xs(42923),
      HB = xs(42929);
    class vB {
      constructor(ss, ds, xs) {
        this.api = ss, this.localPlayerId = ds, this.muffle = xs, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ss.preloadSounds(["thunderRain"])
      }
      strike(ss, ds, xs) {
        const fs = this.api.getCameraPosition(),
          Bs = Math.hypot(fs[0] - ss, fs[2] - ds);
        if (Bs > 160) return;
        if ("underground" !== this.muffle()) {
          var Gs;
          const ss = .55 * (1 - .6 * Bs / 160) * (xs ? .35 : 1);
          null === (Gs = this.flashAnimation) || void 0 === Gs || Gs.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: ss,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const Ys = setTimeout((() => {
          this.thunders.delete(Ys), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Bs / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Bs / 60 * 1e3);
        this.thunders.add(Ys)
      }
      dispose() {
        var ss;
        null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel(), this.flash.remove();
        for (const ds of this.thunders) clearTimeout(ds);
        this.thunders.clear()
      }
    }
    const UB = {
        rain: {
          style: HB.c,
          rate: .6
        },
        storm: {
          style: HB.c,
          rate: 1
        },
        snow: {
          style: {
            ...HB.g,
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
      TB = "greenvilleWeatherView";
    class yB {
      constructor(ss, ds, xs) {
        this.api = ss, this.localPlayerId = ds, this.name = xs, this.sound = null, ss.preloadSounds([xs])
      }
      set(ss, ds) {
        0 === ss ? this.stop() : this.sound ? this.sound.setRelativeVolume(ss).setMuffle(ds) : this.sound = this.api.playSound(this.localPlayerId, this.name, ss, 1, void 0, !0).setMuffle(ds)
      }
      stop() {
        var ss;
        null === (ss = this.sound) || void 0 === ss || ss.stop(), this.sound = null
      }
    }
    class ZB {
      constructor(ss, ds, xs) {
        this.api = ss, this.localPlayerId = ds, this.publishWeather = xs, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new vB(ss, ds, (() => this.muffle())), this.rain = new yB(ss, ds, "rainLoop"), this.roofPatter = new yB(ss, ds, "rainOnRoofLoop"), ss.prepareSoundMuffle("underground")
      }
      ZE(ss) {
        if ("weather" === ss[0]) this.weather = ss[1], this.publishWeather(this.weather);
        else if ("lightning" === ss[0]) {
          var ds, xs;
          this.lightning.strike(ss[1], ss[2], null !== (ds = null === (xs = this.precipitation) || void 0 === xs ? void 0 : xs.isRoofed()) && void 0 !== ds && ds)
        } else this.inCabin = ss[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ss, ds) {
        this.inSewers = ds;
        const xs = performance.now(),
          fs = 0 === this.lastMs ? 0 : Math.min(xs - this.lastMs, 250);
        if (this.lastMs = xs, this.shown !== this.weather && 0 === this.strength) {
          var Bs, Gs;
          this.shown = this.weather;
          const ss = null === (Bs = UB[this.shown]) || void 0 === Bs ? void 0 : Bs.style;
          var Ys;
          if (ss && ss !== (null === (Gs = this.precipitation) || void 0 === Gs ? void 0 : Gs.style)) null === (Ys = this.precipitation) || void 0 === Ys || Ys.dispose(), this.precipitation = new cB.d(this.api, ss)
        }
        const Xs = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Xs > this.strength ? Math.min(Xs, this.strength + fs / 2e4) : Math.max(Xs, this.strength - fs / 2e4);
        const rs = UB[this.shown];
        rs && this.precipitation.onAfterRender(ss, this.strength * rs.rate);
        const Es = (null === rs || void 0 === rs ? void 0 : rs.style) === HB.c ? this.strength * rs.rate : 0;
        this.rain.set(.35 * Es, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * Es : 0, null)
      }
      dispose() {
        var ss;
        null === (ss = this.precipitation) || void 0 === ss || ss.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const CB = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      AB = {
        clear: CB,
        rain: {
          ...CB,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...CB,
          deliveryGold: 1.5
        },
        snow: {
          ...CB,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...CB,
          smugglerPrice: .75
        }
      },
      zB = {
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

    function aB(ss) {
      let {
        controller: ds
      } = ss;
      (0, Os.f)(TB, null);
      const {
        t: xs
      } = (0, ys.I)(), fs = ds ? ds.getWeather() : "clear";
      if ("clear" === fs) return null;
      const {
        modifier: Bs,
        icon: Gs,
        nameKey: Ys,
        perkKey: Xs,
        perk: rs
      } = zB[fs], Es = xs(Xs, {
        percent: Math.round(100 * Math.abs(AB[fs][rs] - 1))
      });
      return (0, gs.jsx)(Vs.h, {
        placement: "statBars",
        children: (0, gs.jsxs)("div", {
          className: Ls()("GreenvilleWeatherChip", Bs),
          role: "img",
          "aria-label": `${xs(Ys)}: ${Es}`,
          children: [(0, gs.jsx)(uj.e, {
            name: Gs,
            className: "GreenvilleWeatherChipIcon"
          }), (0, gs.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: Es
          })]
        })
      })
    }
    const lB = function(ss, ds, xs, fs) {
      let qs, {
        localPlayerId: ws
      } = fs;
      const Ls = new ax((ss => {
          Gs.k.EE(zx, ss)
        })),
        Vs = new Ks((ss => {
          Gs.k.EE(Ns, ss)
        }), Ls.holdFor),
        Fs = {
          onGain: () => {
            qs.playSound(ws, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ss, ds) => {
            qs.playSound(ws, "pickUp", .3, 1 + .5 * ss / Math.max(1, ds - 1))
          }
        },
        is = [],
        Os = {
          open: ss => {
            for (const ds of is) ds !== ss && ds.onMenuClosed();
            (0, rs.D)()
          },
          close: rs.p,
          dismiss: rs.q
        },
        ps = new gd((ss => {
          Gs.k.EE(pd, ss)
        }), Os, ((ss, ds) => {
          qs.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ss,
            greenvilleOreSellRequestId: ds
          })
        })),
        us = new pj((ss => {
          Gs.k.EE(ij, ss)
        }), Os, ((ss, ds) => {
          qs.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ss,
            greenvilleDemolitionPickRequestId: ds
          })
        })),
        gs = new mj((ss => {
          Gs.k.EE(lj, ss)
        }), Os, ((ss, ds) => {
          qs.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ss,
            greenvilleGaragePickRequestId: ds
          })
        })),
        es = new tx((ss => {
          Gs.k.EE(Px, ss)
        })),
        Rs = new Kx((ss => {
          Gs.k.EE(qx, ss)
        }), (ss => {
          Gs.k.EE(Nx, ss)
        })),
        Ss = new dJ(function(ss) {
          return "profIsland" === ss ? cJ : WJ
        }(xs), (ss => {
          Gs.k.EE(hf, ss)
        }), (ss => {
          Gs.k.EE(Df, ss)
        }), (ss => {
          Gs.k.EE(sJ, ss)
        })),
        bs = new uf((ss => {
          Gs.k.EE(Of, ss)
        }), Os, Ss);
      let Ws = null,
        cs = null,
        Hs = null,
        vs = null;
      const Us = new sd((ss => {
          Gs.k.EE(hj, ss)
        }), (ss => {
          Gs.k.EE(Dj, ss)
        }), Os, (ss => {
          qs.sendMessageToServer("greenvilleLumberAction", ss)
        })),
        Ts = new Id((ss => {
          Gs.k.EE(ld, ss)
        }), (ss => {
          Gs.k.EE(od, ss)
        }), Os, (ss => {
          qs.sendMessageToServer("greenvilleFarmAction", ss)
        })),
        ys = new zJ((ss => {
          Gs.k.EE(CJ, ss)
        }), Os, ((ss, ds, xs) => {
          qs.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ss,
            smugglerSlot: ds,
            greenvilleSmuggleRequestId: xs
          })
        }), (() => {
          (0, Ys.d)(qs, ws)
        }));
      is.push(ps, us, gs, Us, Ts, ys, bs);
      let Zs = null,
        Cs = null,
        As = null;
      return {
        onCreate: ss => {
          qs = ss, Ss.start(ss), Ws = new Ff(es), cs = new rf(ss, es), vs = xs ? null : new ZB(ss, ws, (ss => {
            Gs.k.EE(TB, ss)
          })), Hs = new LB(new Es.d(Vf, "greenvilleGame:marketDistance"), (ss => {
            Gs.k.EE(rB, ss)
          }), (ds => {
            ss.sendMessageToServer("greenvilleTutorialAction", ds)
          }), Ls.celebrate, Ss), Zs = (0, rs.P)((0, Bs.createElement)(Bs.Fragment, null, (0, Bs.createElement)(hs, {
            controller: Vs
          }), (0, Bs.createElement)(Ix, {
            controller: Ls
          }), (0, Bs.createElement)(Nf, {
            market: es,
            markers: Ws
          }), (0, Bs.createElement)(WB, {
            controller: Hs
          }), (0, Bs.createElement)(iB, {
            controller: Hs
          }), (0, Bs.createElement)(sf, {
            controller: es
          }), (0, Bs.createElement)(JB, {
            controller: Rs,
            nav: Ss
          }), (0, Bs.createElement)(UJ, {
            controller: Rs
          }), (0, Bs.createElement)(aB, {
            controller: vs
          }), (0, Bs.createElement)(Tx, {
            controller: Rs
          }, (0, Bs.createElement)(gB, {
            controller: Hs,
            hud: Rs
          }), (0, Bs.createElement)(Ej, {
            sounds: Fs
          }), (0, Bs.createElement)(RJ, {
            controller: Ss,
            onOpen: bs.open
          }), (0, Bs.createElement)(Ex, {
            controller: Ts
          }), (0, Bs.createElement)(df, {
            controller: es
          }), (0, Bs.createElement)(Od, {
            controller: Us
          })), (0, Bs.createElement)(yJ, {
            controller: Rs
          })), {
            content: (0, Bs.createElement)(Bs.Fragment, null, (0, Bs.createElement)(bd, {
              controller: ps
            }), (0, Bs.createElement)(aj, {
              controller: us
            }), (0, Bs.createElement)(kj, {
              controller: gs
            }), (0, Bs.createElement)(Fd, {
              controller: Us
            }), (0, Bs.createElement)(Xx, {
              controller: Ts
            }), (0, Bs.createElement)(nJ, {
              controller: ys
            }), (0, Bs.createElement)(uJ, {
              controller: bs,
              nav: Ss
            })),
            onClose: () => {
              for (const ss of is) ss.onMenuClosed()
            }
          }), Cs = (0, rs.L)(bs.open), As = (0, Xs.x)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: bs.open
          })
        },
        onClose: () => {
          var ss;
          Zs(), Cs(), As(), Ss.dispose(), Ls.dispose(), Vs.dispose(), ps.dropPresses(), us.dropPresses(), gs.dropPresses(), Ws.waypoints.dispose(), cs.dispose(), Us.dropPresses(), Ts.dropPresses(), Hs.dispose(), ys.dropPresses(), null === (ss = vs) || void 0 === ss || ss.dispose()
        },
        onAfterRender: (ss, ds) => {
          var xs;
          const fs = qs.getPositionView(ws);
          Ws.frame(ds, fs), cs.frame(), Hs.frame(ds, fs), Ss.frame(ds, fs, qs.isLocalPlayerInVehicle()), null === (xs = vs) || void 0 === xs || xs.frame(ds.cameraPosition, Ss.isInSewers())
        },
        onReceivedMessageFromServer: (ss, ds) => {
          "greenvilleBackpack" === ss ? Vs.ZE(ds) : "greenvilleOreBuyer" === ss ? ps.ZE(ds) : "greenvilleLumberMill" === ss ? Us.ZE(ds) : "greenvilleDemolition" === ss ? us.ZE(ds) : "greenvilleGarage" === ss ? gs.ZE(ds) : "greenvilleFarmBoard" === ss ? Ts.ZE(ds) : "greenvilleSmuggler" === ss ? ys.ZE(ds) : "greenvilleMarket" === ss ? es.ZE(ds) : "greenvilleHud" === ss ? Rs.ZE(ds) : "greenvilleLevelUp" === ss ? Ls.ZE(ds) : "greenvillePlots" === ss ? Ss.ZE(ds) : "greenvilleMapMarkers" === ss ? Ss.receiveMarkers(ds) : "greenvilleTutorial" === ss ? Hs.ZE(ds) : "greenvilleWeather" === ss && vs.ZE(ds)
        }
      }
    }
  },
  42476: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => Gs
    });
    const fs = 1 / .6,
      Bs = {
        kind: "smokePuff"
      };
    class Gs {
      constructor(ss, ds, xs) {
        this.style = ss, this.capacity = ds, this.half = xs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, ds, xs) {
        let Gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return xs !== this.lastFrame && (this.lastFrame = xs, this.particles || (this.particles = ss.createParticles(function(ss, ds) {
          const [
            [xs, Gs, Ys],
            [Xs, rs, Es]
          ] = ss.colours;
          return {
            texture: ss.soft ? Bs : "square_particle",
            capacity: ds,
            minLifeTime: ss.life[0] / fs,
            maxLifeTime: ss.life[1] / fs,
            minEmitPower: ss.power[0] * fs,
            maxEmitPower: ss.power[1] * fs,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * fs * fs, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [xs, Gs, Ys, ss.alpha],
              maxColor: [Xs, rs, Es, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [xs, Gs, Ys, 0],
              maxColor: [Xs, rs, Es, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: ds,
          half: this.half
        })), this.particles.moveTo(ds, this.half), this.particles.emit(Gs), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  42923: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(117);
    class Bs {
      constructor(ss, ds) {
        this.api = ss, this.style = ds, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, fs.isMobile)() ? ds.touch : ds.desktop;
        const {
          half: xs,
          low: Bs,
          high: Gs
        } = ds.box;
        this.boxHalfExtents = [xs, (Gs - Bs) / 2, xs]
      }
      onAfterRender(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xs = performance.now(),
          fs = 0 === this.lastMs ? 0 : Math.min(xs - this.lastMs, 250) / 1e3;
        this.lastMs = xs;
        const {
          half: Bs,
          low: Gs,
          high: Ys
        } = this.style.box, Xs = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > Bs;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], Xs && this.dispose(), (Xs || xs >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = xs + 250, this.roofed = this.hasRoof(ss)), !this.api.particlesEnabled()) return void this.dispose();
        const rs = this.tier.perS * ds;
        if (this.roofed || rs <= 0) return void(this.budget = 0);
        const Es = this.at;
        let qs;
        Es[0] = ss[0], Es[1] = ss[1] + (Gs + Ys) / 2, Es[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + rs * fs, rs / 4), qs = Math.floor(this.budget), this.budget -= qs) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Es,
          half: this.boxHalfExtents
        }), qs = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), qs > 0 && (this.system.moveTo(Es, this.boxHalfExtents), this.system.emit(qs))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [ds, xs, fs] = ss;
        const Bs = Math.floor(ds),
          Gs = Math.floor(fs);
        let Ys = 0;
        for (let Xs = Math.floor(xs) + 1; Xs <= Math.floor(xs) + this.style.box.high; Xs++)
          if (Ys = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Bs, Xs, Gs)) ? Ys + 1 : 0, Ys >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  42893: (ss, ds, xs) => {
    function fs(ss) {
      return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  42929: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns,
      g: () => rs
    });
    var fs = xs(3409),
      Bs = xs(42476);

    function Gs(ss, ds, xs, fs) {
      let [Bs, Gs, Ys] = ss;
      return [{
        timeFraction: 0,
        minColor: [Bs, Gs, Ys, 0]
      }, {
        timeFraction: xs,
        minColor: [Bs, Gs, Ys, ds]
      }, {
        timeFraction: fs,
        minColor: [Bs, Gs, Ys, ds]
      }, {
        timeFraction: 1,
        minColor: [Bs, Gs, Ys, 0]
      }]
    }
    const Ys = [8, 12],
      Xs = .3,
      rs = {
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
          minLifeTime: Ys[0] / Bs.b,
          maxLifeTime: Ys[1] / Bs.b,
          minEmitPower: 1.1 * Bs.b * .8,
          maxEmitPower: 1.1 * Bs.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Xs, -1, Xs],
          colorGradients: Gs([245, 250, 255], .9, .12, .85),
          blendMode: fs.f.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Es = [.9, 1.2],
      qs = [.04, .1],
      Ns = {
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
          minLifeTime: Es[0] / Bs.b,
          maxLifeTime: Es[1] / Bs.b,
          minEmitPower: 14 * Bs.b * .9,
          maxEmitPower: 14 * Bs.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [qs[0], -1, qs[0]],
          dir2: [qs[1], -1, qs[1]],
          colorGradients: Gs([190, 210, 235], .6, .08, .9),
          blendMode: fs.f.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  42904: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      h: () => Ys
    });
    var fs = xs(11351);
    const Bs = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Gs = [150, 150, 150],
      Ys = -2147483648;
    class Xs {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var ds, xs, Ys, Xs, rs;
        const Es = this.byId.get(ss);
        if (void 0 !== Es) return Es;
        const qs = null !== (ds = null === (xs = fs.f[ss]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : "",
          Ns = qs.split("|")[0],
          Ks = null !== (Ys = this.averages[qs]) && void 0 !== Ys ? Ys : this.averages[Ns],
          ws = null !== (Xs = null !== (rs = null === Ks || void 0 === Ks ? void 0 : Ks[0]) && void 0 !== rs ? rs : Bs[Ns]) && void 0 !== Xs ? Xs : 0 === (null === Ks || void 0 === Ks ? void 0 : Ks.length) ? null : Gs;
        return this.byId.set(ss, ws), ws
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let ds = 1; ds < 65536; ds++) void 0 !== fs.f[ds] && null !== this.get(ds) && (ss[ds] = 1);
        return ss
      }
      drawPixel(ss, ds, xs, fs, Bs, Gs) {
        const Xs = function(ss, ds, xs) {
            const fs = ss - ds + (ss - xs);
            return Math.max(.65, Math.min(1.2, .97 + .055 * fs))
          }(fs, Bs === Ys ? fs : Bs, Gs === Ys ? fs : Gs),
          rs = this.get(xs);
        ss[ds] = rs[0] * Xs, ss[ds + 1] = rs[1] * Xs, ss[ds + 2] = rs[2] * Xs, ss[ds + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);