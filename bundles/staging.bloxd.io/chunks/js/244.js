export const id = 244;
export const ids = [244];
export const modules = {
  36580: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Ps,
      h: () => Es
    });
    var ks = ts(49);
    const os = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var Cs;
        return null !== (Cs = this.inFlight.get(ss)) && void 0 !== Cs ? Cs : 0
      }
      setInFlight(ss, Cs) {
        this.getInFlight(ss) !== Cs && (this.inFlight.set(ss, Cs), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var Cs, ts;
        return null !== (Cs = null === (ts = this.landings.get(ss)) || void 0 === ts ? void 0 : ts.at(-1)) && void 0 !== Cs ? Cs : null
      }
      hasLanding(ss, Cs) {
        var ts, ks;
        return null !== (ts = null === (ks = this.landings.get(ss)) || void 0 === ks ? void 0 : ks.includes(Cs)) && void 0 !== ts && ts
      }
      addLanding(ss, Cs) {
        var ts;
        const ks = null !== (ts = this.landings.get(ss)) && void 0 !== ts ? ts : [];
        return this.landings.set(ss, [...ks, Cs]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== Cs))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function Es(ss, Cs) {
      const [ts, Es] = (0, ks.useState)((() => os.getInFlight(ss)));
      return (0, ks.useLayoutEffect)((() => {
        const Cs = () => {
          Es(os.getInFlight(ss))
        };
        return Cs(), os.subscribe(Cs)
      }), [ss]), Math.max(0, Cs - ts)
    }

    function Ps(ss, Cs) {
      let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, ks.useLayoutEffect)((() => {
        if (ts) return os.addLanding(ss, Cs.current)
      }), [ss, Cs, ts])
    }
  },
  42761: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os
    });
    var ks = ts(42764);
    async function os() {
      const {
        averageColors: ss
      } = await ts.e(259).then((() => ts(36749)));
      return new ks.e(ss)
    }
  },
  42736: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs
    });
    var ks = ts(39780),
      os = ts(1428),
      Es = ts(1464),
      Ps = ts(41629),
      Os = ts(41683);
    class zs {
      constructor(ss, Cs) {
        var ts;
        this.classes = ss, this.distanceKey = Cs, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Nf = !1, this.lV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.lV), null === (ts = window.visualViewport) || void 0 === ts || ts.addEventListener("resize", this.lV)
      }
      bindMarker(ss) {
        const Cs = this.refs.get(ss);
        if (Cs) return Cs;
        const ts = Cs => {
          var ks;
          null === (ks = this.markers.get(ss)) || void 0 === ks || ks.stopObserving(), this.markers.delete(ss), Cs && !this.Nf ? (this.markers.set(ss, this.mount(Cs)), this.refs.set(ss, ts)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, ts), ts
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, Cs, ts, ks, os) {
        const Es = this.markers.get(ss);
        Es && (Es.target ??= [0, 0, 0], Es.target[0] = Cs, Es.target[1] = ts, Es.target[2] = ks, this.place(Es), this.Ot(Es, os && Math.hypot(Cs - os[0], ts - os[1], ks - os[2])))
      }
      toggleClass(ss, Cs, ts) {
        var ks;
        null === (ks = this.markers.get(ss)) || void 0 === ks || ks.root.classList.toggle(Cs, ts)
      }
      dispose() {
        var ss;
        this.Nf = !0, window.removeEventListener("resize", this.lV), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.lV);
        for (const Cs of this.markers.values()) Cs.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: Cs,
          viewport: ts
        } = this;
        if (!Cs || !ss.target) return;
        const ks = (50 - Cs.screenBandPct.y) / 100 * ts.height,
          os = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + ks
          },
          Es = Cs.projectWorldPosToViewport(ss.target),
          zs = null !== Es && void 0 !== Es ? Es : Cs.projectWorldPosToScreenPos(ss.target),
          hs = (0, Os.b)({
            x: zs.x,
            y: zs.y,
            text: Es
          }, os, ts);
        (0, Ps.d)(ss.root, Math.round(100 * hs.x) / 100, Math.round(100 * hs.y) / 100)
      }
      Ot(ss, Cs) {
        if (null === Cs) return void(null !== ss.metres && (ss.metres = null, ss.distance.textContent = ""));
        const ts = Date.now();
        (null === ss.metres || (0, ks.b)(Cs, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(Cs), ss.metresShownAt = ts, ss.distance.textContent = (0, os.z)(Es.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ss.metres)
        }))
      }
      mount(ss) {
        const Cs = {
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
          ts = ss.querySelector(`.${this.classes.labels}`),
          ks = new ResizeObserver((() => {
            Cs.halfSize = {
              width: Math.max(ss.offsetWidth, ts.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, Cs.labelsBelow = ts.offsetTop + ts.offsetHeight - ss.offsetHeight, this.place(Cs)
          }));
        return ks.observe(ss, {
          box: "border-box"
        }), ks.observe(ts, {
          box: "border-box"
        }), Cs.stopObserving = () => {
          ks.disconnect()
        }, Cs
      }
    }
  },
  42744: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => sO
    });
    const ks = ["market", "demolition", "mining", "woodcutting", "farming"];
    var os = ts(49),
      Es = ts(14),
      Ps = ts(41839),
      Os = ts(3873),
      zs = ts(3865),
      hs = ts(42736),
      ps = ts(5040);
    const xs = "greenvilleBackpackView";
    class Ds {
      constructor(ss, Cs) {
        this.vx = ss, this.onCentredBurst = Cs, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      sD(ss) {
        if ("hide" === ss[0]) this.view = null;
        else if ("show" === ss[0]) {
          var Cs, ts;
          const [, ks, os, Es, Ps] = ss;
          this.view = {
            bag: ks,
            capacity: os,
            shardsPerItem: Es,
            pile: Ps.flatMap((ss => {
              let [Cs, ts] = ss;
              return Array(ts).fill(Cs)
            })),
            total: Ps.reduce(((ss, Cs) => {
              let [, ts] = Cs;
              return ss + ts
            }), 0),
            contents: Ps,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Cs = null === (ts = this.view) || void 0 === ts ? void 0 : ts.unload) && void 0 !== Cs ? Cs : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ss[0]} with no backpack shown`);
          if ("unload" === ss[0]) {
            const Cs = this.view.total >= this.view.capacity && !(0, ps.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ss[1],
                bursting: Cs
              }
            }, Cs && this.startBurst()
          } else {
            var ks, os;
            const Cs = ss[1],
              ts = this.view.contents.find((ss => {
                let [ts] = ss;
                return ts === Cs
              })),
              Es = this.view.contents.filter((ss => {
                let [ts] = ss;
                return ts !== Cs
              })),
              Ps = null !== (ks = null === ts || void 0 === ts ? void 0 : ts[1]) && void 0 !== ks ? ks : 0,
              Os = null !== (os = null === ts || void 0 === ts ? void 0 : ts[2]) && void 0 !== os ? os : 0;
            "shard" === ss[0] ? this.view = {
              ...this.view,
              contents: [...Es, [Cs, Ps, Os + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Es, [Cs, Ps + 1, 0]],
              pile: [...this.view.pile, Cs],
              arrival: {
                item: Cs,
                token: ++this.arrivalToken,
                fromShards: Os > 0
              }
            }
          }
        }
        this.vx(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ss;
          this.burstTimer = null;
          const Cs = null === (ss = this.view) || void 0 === ss ? void 0 : ss.unload;
          Cs && (this.view = {
            ...this.view,
            unload: {
              ...Cs,
              bursting: !1
            }
          }, this.vx(this.view))
        }), 900)
      }
    }
    var qs = ts(1325),
      fs = ts.n(qs),
      Hs = ts(39694),
      Ts = ts(2477),
      Ms = ts(4159),
      ws = ts(1762);
    const Xs = ts.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const As = ts.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Ss = ts(1516);
    const us = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: Xs,
          front: As
        }
      },
      ns = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      vs = (0, os.forwardRef)((function(ss, Cs) {
        let {
          bag: ts,
          contents: ks,
          pile: os,
          capacity: Es,
          full: Ps,
          children: Os
        } = ss;
        const zs = us[ts];
        return (0, Ss.jsxs)("div", {
          ref: Cs,
          className: fs()("GreenvilleBackpackBag", zs.className, {
            Full: Ps
          }),
          children: [Os, (0, Ss.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: zs.back,
            alt: "",
            draggable: !1
          }), "rucksack" === ts && (0, Ss.jsx)(Vs, {
            contents: ks,
            capacity: Es
          }), "basket" === ts && (0, Ss.jsx)(Gs, {
            pile: os
          }), null !== zs.front && (0, Ss.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: zs.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function ls() {
      for (const {
          back: ss,
          front: Cs
        }
        of Object.values(us))
        for (const ts of null === Cs ? [ss] : [ss, Cs]) {
          const ss = new Image;
          ss.src = ts, ss.decode().catch((ss => {
            console.error("[greenville] bag art failed to load", ts, ss)
          }))
        }
    }

    function Vs(ss) {
      let {
        contents: Cs,
        capacity: ts
      } = ss;
      const ks = [...Cs].sort(((ss, Cs) => {
        let [ts] = ss, [ks] = Cs;
        return ts.localeCompare(ks)
      }));
      let os = 0;
      return (0, Ss.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: ks.map((ss => {
          let [Cs, ks] = ss;
          const Es = Math.min(1 - os, ks / ts),
            Ps = (0, Ss.jsx)(as, {
              item: Cs,
              below: os,
              share: Es
            }, Cs);
          return os += Es, Ps
        }))
      })
    }

    function Gs(ss) {
      let {
        pile: Cs
      } = ss;
      return (0, Ss.jsx)(Ss.Fragment, {
        children: Cs.map(((ss, Cs) => {
          const [ts, ks, os] = ns[Cs];
          return (0, Ss.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${ts}%`,
              top: `${ks}%`,
              rotate: `${os}deg`
            },
            children: (0, Ss.jsx)(Ts.c, {
              itemName: ss,
              amount: 0
            })
          }, Cs)
        }))
      })
    }
    const as = (0, os.memo)((function(ss) {
      let {
        item: Cs,
        below: ts,
        share: ks
      } = ss;
      return (0, Ss.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${ts})`,
          height: `calc(var(--rise) * ${ks} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ss, ts) => (0, Ss.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Ss.jsx)(Ts.c, {
            itemName: Cs,
            amount: 0
          })
        }, ts)))
      })
    }));
    var Fs = ts(66),
      Bs = ts(12),
      bs = ts(2301),
      cs = ts(1428);
    const Ks = [{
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

    function Rs(ss, Cs) {
      const ts = ss.getBoundingClientRect(),
        ks = Cs.left + Cs.width / 2 - (ts.left + ts.width / 2);
      return ss.animate([{
        transform: `translate(${ks}px, ${Cs.bottom-ts.bottom}px) scale(${Cs.width/ts.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Ls(ss) {
      let {
        view: Cs,
        bursting: ts,
        leaving: ks,
        bagRef: Es,
        cornerBag: Ps,
        leftFrom: Os
      } = ss;
      const {
        t: zs
      } = (0, cs.F)(), {
        isTouchScreen: hs
      } = (0, Bs.j)(["isTouchScreen"]), xs = (0, os.useRef)(null), Ds = (0, os.useRef)(ts).current;
      return (0, os.useLayoutEffect)((() => {
        const ss = xs.current,
          Cs = Ds || (0, ps.b)() ? null : Rs(ss, Ps.current.getBoundingClientRect());
        return () => {
          Os.current = ss.getBoundingClientRect(), null === Cs || void 0 === Cs || Cs.cancel()
        }
      }), [Ds, Ps, Os]), (0, os.useLayoutEffect)((() => {
        if (!ts || (0, ps.b)()) return;
        const ss = Es.current.animate(Ks, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ss.cancel()
        }
      }), [ts, Es]), (0, Fs.createPortal)((0, Ss.jsxs)("div", {
        className: fs()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === Cs.bag,
          Bursting: ts,
          Leaving: ks
        }),
        role: "status",
        children: [(0, Ss.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: zs("basket" === Cs.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Ss.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Ss.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Ss.jsx)("div", {
            ref: xs,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Ss.jsx)(vs, {
              ref: Es,
              bag: Cs.bag,
              contents: Cs.contents,
              pile: Cs.pile,
              capacity: Cs.capacity,
              full: !ts
            })
          })]
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === Cs.bag && zs("greenvilleGame:basketReturnClerk"), "rucksack" === Cs.bag && hs && zs("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === Cs.bag && !hs && (0, Ss.jsxs)(Ss.Fragment, {
            children: [(0, Ss.jsx)(bs.e, {
              noaAction: "SpecialAction2"
            }), zs("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var gs = ts(2347),
      Us = ts(42751);
    const ys = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Ws = 1;

    function is(ss) {
      let {
        x: Cs,
        y: ts
      } = ss;
      return {
        x: Math.min(Math.max(Cs, 32), window.innerWidth - 32),
        y: Math.min(Math.max(ts, 32), window.innerHeight - 32)
      }
    }

    function rs(ss) {
      let {
        unload: Cs,
        from: ts
      } = ss;
      const ks = (0, Ms.b)(),
        [Es, Ps] = (0, os.useState)([]),
        [Os, zs] = (0, os.useState)([]),
        hs = (0, os.useRef)(null),
        xs = (0, os.useRef)(null === Cs || void 0 === Cs ? void 0 : Cs.token);
      (0, os.useLayoutEffect)((() => {
        if (null !== Cs && Cs.token !== xs.current && (xs.current = Cs.token, !ks && !(0, ps.b)())) {
          const ss = function(ss, Cs) {
            const ts = Math.max(1, Math.min(4, Math.floor(14 / ss.items.length))),
              ks = [];
            for (const [Es, Ps] of ss.items) {
              const ss = Math.min(Ps, ts);
              for (let Cs = 0; Cs < ss; Cs++) ks.push({
                item: Es,
                gain: Cs === ss - 1 ? Ps : null
              })
            }
            const os = {
              x: Cs.left + Cs.width / 2,
              y: Cs.top + .55 * Cs.height
            };
            return ks.map(((ss, ts) => {
              let {
                item: Es,
                gain: Ps
              } = ss;
              const Os = (240 * (ts + .5) / ks.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                zs = Cs.height * (.6 + .35 * Math.random());
              return {
                id: Ws++,
                item: Es,
                order: ts,
                from: os,
                burstTo: is({
                  x: os.x + Math.cos(Os) * zs,
                  y: os.y + Math.sin(Os) * zs
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Ps
              }
            }))
          }(Cs, ts.current.getBoundingClientRect());
          Ps((Cs => [...Cs, ...ss]))
        }
      }), [Cs]), (0, os.useEffect)((() => () => {
        var ss;
        null === (ss = hs.current) || void 0 === ss || ss.cancel()
      }), []);
      const Ds = (0, os.useCallback)(((ss, Cs) => {
          var ts;
          null !== Cs && void 0 !== Cs && Cs.slot && (null === (ts = hs.current) || void 0 === ts || ts.cancel(), hs.current = Cs.element.animate(ys, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Cs && null !== ss.gain) {
            const ts = Cs.element.getBoundingClientRect(),
              ks = {
                id: ss.id,
                item: ss.item,
                count: ss.gain,
                at: {
                  x: ts.left + ts.width / 2,
                  y: ts.top
                }
              };
            zs((ss => [...ss, ks]))
          }
          Ps((Cs => Cs.filter((Cs => Cs.id !== ss.id))))
        }), []),
        qs = (0, os.useCallback)((ss => {
          zs((Cs => Cs.filter((Cs => Cs.id !== ss))))
        }), []);
      return (0, Fs.createPortal)((0, Ss.jsxs)(Ss.Fragment, {
        children: [Es.map((ss => (0, Ss.jsx)(Qs, {
          flight: ss,
          onLanded: Ds
        }, ss.id))), Os.map((ss => (0, Ss.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ss.at.x,
            top: ss.at.y
          },
          onAnimationEnd: () => {
            qs(ss.id)
          },
          children: ["+", ss.count, (0, Ss.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Ss.jsx)(Ts.c, {
              itemName: ss.item,
              amount: 0
            })
          })]
        }, ss.id)))]
      }), document.body)
    }

    function Zs(ss, Cs, ts) {
      let {
        x: ks,
        y: os
      } = ss;
      return `translate(${ks}px, ${os}px) scale(${Cs}) rotate(${ts}deg)`
    }

    function Qs(ss) {
      let {
        flight: Cs,
        onLanded: ts
      } = ss;
      const ks = (0, os.useRef)(null);
      return (0, os.useEffect)((() => {
        const {
          from: ss,
          burstTo: os,
          spinDeg: Es,
          order: Ps
        } = Cs, Os = ks.current, zs = Os.animate([{
          transform: Zs(ss, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: Zs(os, 1.3, Es),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Ps,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let hs = null;
        return zs.onfinish = () => {
          const ss = function(ss) {
            const Cs = gs.gameBridge.latest("hotbar").items.findIndex((Cs => (null === Cs || void 0 === Cs ? void 0 : Cs.name) === ss)),
              ts = -1 === Cs ? null : (0, Us.b)(Cs);
            if (null !== ts) return {
              element: ts,
              slot: !0
            };
            const ks = document.querySelector(".HotBar");
            return null === ks ? null : {
              element: ks,
              slot: !1
            }
          }(Cs.item);
          if (null === ss) return void ts(Cs, null);
          const ks = ss.element.getBoundingClientRect();
          hs = Os.animate([{
            transform: Zs(os, 1.3, Es),
            easing: "ease-out"
          }, {
            transform: Zs({
              x: os.x,
              y: os.y - 24
            }, 1.4, 1.1 * Es),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: Zs({
              x: ks.left + ks.width / 2,
              y: ks.top + ks.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Ps,
            fill: "both"
          }), hs.onfinish = () => {
            ts(Cs, ss)
          }
        }, () => {
          zs.onfinish = null, zs.cancel(), null !== hs && (hs.onfinish = null, hs.cancel())
        }
      }), [Cs, ts]), (0, Ss.jsx)("div", {
        ref: ks,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Ss.jsx)(Ts.c, {
          itemName: Cs.item,
          amount: 0
        })
      })
    }
    const Is = 1800,
      Ys = [{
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
      ds = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let es = 1;

    function Ns(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(xs, null), (0, os.useEffect)(ls, []);
      const ts = Cs.getView();
      return null === ts ? null : (0, Ss.jsx)(Hs.d, {
        placement: "bottomLeft",
        children: (0, Ss.jsx)(ms, {
          view: ts
        })
      })
    }

    function ms(ss) {
      let {
        view: Cs
      } = ss;
      const ts = (0, Ms.b)(),
        [ks, Es] = (0, os.useState)([]),
        Ps = (0, os.useRef)(null),
        Os = (0, os.useRef)(null),
        zs = (0, os.useRef)(null),
        hs = (0, os.useRef)(null),
        xs = (0, os.useRef)([]),
        Ds = (0, os.useRef)({
          arrival: Cs.arrival,
          showToken: Cs.showToken
        }),
        {
          arrival: qs,
          showToken: Hs,
          unload: ws
        } = Cs,
        Xs = null !== ws && ws.bursting;
      (0, os.useLayoutEffect)((() => {
        var ss;
        if (Hs !== Ds.current.showToken) Es([]);
        else if (null !== qs && qs.token !== (null === (ss = Ds.current.arrival) || void 0 === ss ? void 0 : ss.token) && !(0, ps.b)()) {
          const ss = {
            id: es++,
            item: qs.item,
            fromShards: qs.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Es((Cs => Cs.length < 6 ? [...Cs, ss] : Cs))
        }
        Ds.current = {
          arrival: qs,
          showToken: Hs
        }
      }), [qs, Hs]), (0, os.useEffect)((() => () => {
        for (const ss of xs.current) ss.cancel()
      }), []);
      const As = (0, os.useCallback)((() => {
          for (const ss of xs.current) ss.cancel();
          xs.current = [Ps.current.animate(Ys, {
            duration: 300,
            easing: "ease-out"
          }), hs.current.animate(ds, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        us = (0, os.useCallback)((ss => {
          Es((Cs => Cs.filter((Cs => Cs.id !== ss)))), As()
        }), [As]),
        ns = Cs.total - ks.length,
        ls = ns >= Cs.capacity,
        Vs = function(ss) {
          const [Cs, ts] = (0, os.useState)(null);
          return (0, os.useLayoutEffect)((() => {
            if (!ss) return void ts(null);
            ts("shown");
            const Cs = window.setTimeout((() => {
                ts("leaving")
              }), Is),
              ks = window.setTimeout((() => {
                ts(null)
              }), 2050);
            return () => {
              window.clearTimeout(Cs), window.clearTimeout(ks)
            }
          }), [ss]), Cs
        }("basket" === Cs.bag && ls),
        Gs = !ts && ("basket" === Cs.bag ? null !== Vs : ls || Xs);
      (0, os.useLayoutEffect)((() => {
        const ss = zs.current;
        if (Gs || null === ss) return;
        if (zs.current = null, (0, ps.b)()) return;
        const Cs = Rs(Ps.current, ss);
        return () => {
          Cs.cancel()
        }
      }), [Gs]);
      const as = Cs.contents.map((ss => {
          let [ts, os, Es] = ss;
          const Ps = ks.filter((ss => ss.item === ts)),
            Os = Ps.some((ss => ss.fromShards));
          return [ts, os - Ps.length, Os ? Cs.shardsPerItem : Es]
        })),
        Fs = as.filter((ss => {
          let [, Cs, ts] = ss;
          return Cs > 0 || ts > 0
        })).reverse().slice(0, 4);
      return (0, Ss.jsxs)("div", {
        className: fs()("GreenvilleBackpack", {
          Basket: "basket" === Cs.bag,
          Away: Gs
        }),
        children: [(0, Ss.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Ss.jsx)("span", {
            ref: hs,
            className: fs()("GreenvilleBackpackTotal", {
              Full: ls
            }),
            children: ns
          }), (0, Ss.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Cs.capacity]
          })]
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Ss.jsx)(vs, {
            ref: Ps,
            bag: Cs.bag,
            contents: as,
            pile: Cs.pile.slice(0, Cs.pile.length - ks.length),
            capacity: Cs.capacity,
            full: ls,
            children: ks.map((ss => (0, Ss.jsx)(CC, {
              drop: ss,
              onLanded: us
            }, ss.id)))
          }), Gs && (0, Ss.jsx)(Ls, {
            view: Cs,
            bursting: Xs,
            leaving: "leaving" === Vs,
            bagRef: Os,
            cornerBag: Ps,
            leftFrom: zs
          }), (0, Ss.jsx)(rs, {
            unload: ws,
            from: Gs ? Os : Ps
          }), (0, Ss.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Fs.length > 0 && (0, Ss.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Fs.map((ss => {
                let [ts, ks, os] = ss;
                return (0, Ss.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Ss.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Ss.jsx)(Ts.c, {
                      itemName: ts,
                      amount: 0
                    })
                  }), ks > 0 && (0, Ss.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", ks]
                  }), os > 0 && (0, Ss.jsx)(sC, {
                    shards: os,
                    shardsPerItem: Cs.shardsPerItem
                  })]
                }, ts)
              }))
            })
          })]
        })]
      })
    }

    function sC(ss) {
      let {
        shards: Cs,
        shardsPerItem: ts
      } = ss;
      return (0, Ss.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: ts
        }, ((ss, ts) => (0, Ss.jsx)("span", {
          className: fs()("GreenvilleBackpackShard", {
            Filled: ts < Cs
          })
        }, ts)))
      })
    }

    function CC(ss) {
      let {
        drop: Cs,
        onLanded: ts
      } = ss;
      const ks = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => {
        const {
          driftEm: ss,
          spinDeg: os
        } = Cs, Es = ks.current.animate([{
          transform: `translate(${ss}em, -3.2em) rotate(${os}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ss}em, -2.4em) rotate(${.7*os}deg) scale(1.1)`,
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
        return Es.onfinish = () => {
          ts(Cs.id)
        }, () => {
          Es.onfinish = null, Es.cancel()
        }
      }), [Cs, ts]), (0, Ss.jsx)("div", {
        ref: ks,
        className: "GreenvilleBackpackFalling",
        children: (0, Ss.jsx)(Ts.c, {
          itemName: Cs.item,
          amount: 0
        })
      })
    }
    var tC = ts(36585),
      kC = ts(3846),
      oC = ts(36580);
    const EC = "gold",
      PC = "Gold Coin";

    function OC() {
      var ss, Cs;
      return null !== (ss = null === (Cs = (0, kC.i)("currencyAmounts")) || void 0 === Cs ? void 0 : Cs[EC].amount) && void 0 !== ss ? ss : 0
    }
    const zC = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      hC = [{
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
    let pC = 1;

    function xC(ss) {
      var Cs;
      let {
        sounds: ts
      } = ss;
      const ks = null === (Cs = (0, kC.i)("currencyAmounts")) || void 0 === Cs ? void 0 : Cs[EC];
      return !ks || ks.hidden ? null : (0, Ss.jsx)(DC, {
        gold: ks.amount,
        sounds: ts
      })
    }

    function DC(ss) {
      let {
        gold: Cs,
        sounds: ts
      } = ss;
      const ks = (0, Ms.b)(),
        [Es, Ps] = (0, os.useState)([]),
        Os = (0, os.useRef)(null),
        zs = (0, os.useRef)(null),
        hs = (0, os.useRef)(null),
        xs = (0, os.useRef)(null),
        Ds = (0, os.useRef)(Cs);
      (0, os.useLayoutEffect)((() => {
        const ss = Cs - Ds.current;
        if (Ds.current = Cs, !(ss <= 0) && (ts.onGain(), !ks && !(0, ps.b)())) {
          const Cs = function(ss) {
            const Cs = Math.max(1, Math.min(8, Math.floor(ss))),
              ts = Math.floor(ss / Cs),
              ks = [];
            for (let os = 0; os < Cs; os++) {
              const Es = -Math.PI / 2 + (1 === Cs ? 0 : 2.4 * (os / (Cs - 1) - .5)) + .3 * (Math.random() - .5),
                Ps = 40 + 35 * Math.random();
              ks.push({
                id: pC++,
                burst: {
                  x: Math.cos(Es) * Ps,
                  y: Math.sin(Es) * Ps
                },
                gold: os === Cs - 1 ? ss - ts * (Cs - 1) : ts,
                delayMs: 45 * os,
                step: os,
                steps: Cs
              })
            }
            return ks
          }(ss);
          Ps((ss => [...ss, ...Cs.slice(0, Math.max(0, 24 - ss.length))]))
        }
      }), [Cs]), (0, os.useEffect)((() => () => {
        var ss;
        null === (ss = hs.current) || void 0 === ss || ss.cancel()
      }), []), (0, os.useLayoutEffect)((() => () => {
        oC.d.setInFlight(EC, 0)
      }), []);
      const qs = (0, os.useCallback)(((ss, Cs) => {
          xs.current = Cs, ts.onCoinLanded(ss.step, ss.steps), Ps((Cs => Cs.filter((Cs => {
            let {
              id: ts
            } = Cs;
            return ts !== ss.id
          }))))
        }), [ts]),
        fs = Es.length,
        Hs = (0, os.useRef)(fs);
      (0, os.useEffect)((() => {
        var ss, Cs;
        fs < Hs.current && (null === (ss = hs.current) || void 0 === ss || ss.cancel(), hs.current = (null !== (Cs = xs.current) && void 0 !== Cs ? Cs : Os.current).animate(0 === fs ? hC : zC, {
          duration: 0 === fs ? 380 : 160,
          easing: "ease-out"
        }));
        Hs.current = fs
      }), [fs]);
      const ws = Es.reduce(((ss, Cs) => ss + Cs.gold), 0);
      return (0, os.useLayoutEffect)((() => {
        oC.d.setInFlight(EC, ws)
      }), [ws]), (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, Ss.jsxs)("div", {
            ref: Os,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Ss.jsx)("span", {
              ref: zs,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Ss.jsx)(Ts.c, {
                itemName: PC,
                amount: 0
              })
            }), (0, Ss.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, tC.i)(Math.max(0, Cs - ws))
            })]
          })
        }), (0, Fs.createPortal)(Es.map((ss => (0, Ss.jsx)(qC, {
          coin: ss,
          target: zs,
          onLanded: qs
        }, ss.id))), document.body)]
      })
    }

    function qC(ss) {
      let {
        coin: Cs,
        target: ts,
        onLanded: ks
      } = ss;
      const Es = (0, os.useRef)(null),
        [Ps] = (0, os.useState)((() => oC.d.getLanding(EC))),
        [Os, zs] = (0, os.useState)(null !== Ps);
      return (0, os.useEffect)((() => {
        const ss = (null !== Ps && void 0 !== Ps ? Ps : ts.current).getBoundingClientRect(),
          {
            burst: os
          } = Cs,
          Os = window.innerWidth / 2,
          hs = window.innerHeight / 2,
          ps = ss.left + ss.width / 2,
          xs = ss.top + ss.height / 2,
          Ds = Es.current.animate([{
            transform: `translate(${Os}px, ${hs}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Os+.7*os.x}px, ${hs+.7*os.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Os+os.x}px, ${hs+os.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Os+os.x}px, ${hs+os.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${ps}px, ${xs}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Cs.delayMs,
            fill: "both"
          });
        let qs = Ds;
        qs.onfinish = () => {
          ks(Cs, Ps)
        };
        const fs = oC.d.subscribe((() => {
          var ss;
          if (null === Ps || qs !== Ds || oC.d.hasLanding(EC, Ps)) return;
          const os = ts.current.getBoundingClientRect();
          Ds.commitStyles(), qs = Es.current.animate([{
            transform: `translate(${os.left+os.width/2}px, ${os.top+os.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Cs.delayMs - Number(null !== (ss = Ds.currentTime) && void 0 !== ss ? ss : 0)),
            easing: "ease-in",
            fill: "both"
          }), qs.onfinish = () => {
            ks(Cs, null)
          }, Ds.onfinish = null, Ds.cancel(), zs(!1)
        }));
        return () => {
          fs(), qs.onfinish = null, qs.cancel()
        }
      }), [Cs, ts, Ps, ks]), (0, Ss.jsx)("div", {
        ref: Es,
        className: fs()("GreenvilleGoldCoin", {
          IntoMenu: Os
        }),
        children: (0, Ss.jsx)(Ts.c, {
          itemName: PC,
          amount: 0
        })
      })
    }
    var fC = ts(41608);
    class HC {
      constructor(ss) {
        this.onTimedOut = ss, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fC.d;
        this.timer ??= setTimeout(this.onTimeout, ss)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class TC {
      constructor(ss, Cs) {
        this.send = ss, this.onAnswersTimedOut = Cs, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ss = performance.now();
          for (; this.unanswered.length > 0 && ss - this.unanswered[0].sentAtMs >= fC.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new HC(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ss => {
          let {
            request: Cs
          } = ss;
          return Cs
        }))
      }
      Ix() {
        return 0 === this.unanswered.length
      }
      push(ss) {
        const Cs = this.nextId++;
        this.unanswered.push({
          request: ss,
          id: Cs,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ss, Cs)
      }
      takeAnswer(ss) {
        const Cs = this.unanswered.findIndex((Cs => Cs.id === ss));
        if (-1 === Cs) return null;
        const {
          request: ts
        } = this.unanswered[Cs];
        return this.unanswered.splice(0, Cs + 1), this.waitForOldest(), ts
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + fC.d - performance.now()))
      }
    }
    class MC {
      constructor(ss, Cs, ts) {
        this.confirmed = ss, this.send = Cs, this.onAnswersTimedOut = ts, this.sent = void 0, this.hO = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new HC(this.onAnswerTimeout)
      }
      confirm(ss) {
        this.confirmed = ss
      }
      getLastPending() {
        var ss, Cs;
        return null !== (ss = this.hO) && void 0 !== ss ? ss : null === (Cs = this.sent) || void 0 === Cs ? void 0 : Cs.Uq
      }
      getLatest() {
        var ss;
        return null !== (ss = this.getLastPending()) && void 0 !== ss ? ss : this.confirmed
      }
      Ix() {
        return void 0 === this.sent
      }
      push(ss) {
        void 0 === this.sent ? this.sendPick(ss) : this.hO = ss
      }
      takeAnswer(ss, Cs) {
        var ts;
        this.confirmed = Cs, ss === (null === (ts = this.sent) || void 0 === ts ? void 0 : ts.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.hO = void 0, this.answerTimer.stop()
      }
      sendPick(ss) {
        this.sent = {
          Uq: ss,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ss, this.sent.id)
      }
      sendHeld() {
        const ss = this.hO;
        return this.sent = void 0, this.hO = void 0, void 0 !== ss && ss !== this.confirmed && (this.sendPick(ss), !0)
      }
    }
    class wC {
      constructor(ss, Cs, ts) {
        this.closed = ss, this.vx = Cs, this.menu = ts, this.view = void 0, this.dismiss = () => {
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
        this.view = ss, this.vx(ss)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const XC = "greenvilleDepotView",
      AC = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class SC extends wC {
      constructor(ss, Cs, ts) {
        super(AC, ss, Cs), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.Uq = ss => {
          const Cs = this.getView();
          ss !== Cs.picked && (this.picks.push(ss), this.set({
            ...Cs,
            picked: ss,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            picked: this.picks.getLatest()
          })
        }, this.picks = new MC(0, ts, this.onAnswersTimedOut)
      }
      sD(ss) {
        if ("openDepot" === ss[0]) {
          const Cs = ss[4];
          null !== Cs && this.picks.takeAnswer(Cs, ss[2]);
          const ts = this.getView();
          if (null !== Cs && !ts.open) return;
          this.picks.confirm(ss[2]);
          const ks = this.picks.getLatest(),
            os = !ts.open;
          this.show({
            open: !0,
            explosives: ss[1],
            picked: ks,
            selected: os ? ks : ts.selected,
            level: ss[3],
            line: os ? "demolitionDepotIntro" : ts.line
          })
        } else "closeDepot" !== ss[0] && "hide" !== ss[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var uC = ts(1679),
      nC = ts(1766),
      vC = ts(36541),
      lC = ts(5215),
      VC = ts(2295),
      GC = ts(5972);

    function aC(ss) {
      var Cs;
      let {
        item: ts,
        className: ks
      } = ss;
      return (0, Ss.jsx)(VC.c, {
        className: ks,
        text: null !== (Cs = (0, vC.displayNameOf)((0, lC.b)(ts))) && void 0 !== Cs ? Cs : ts
      })
    }

    function FC(ss) {
      let {
        item: Cs
      } = ss;
      return (0, Ss.jsx)(Ts.c, {
        itemName: Cs,
        amount: 0
      })
    }

    function BC(ss) {
      let {
        open: Cs,
        onDismiss: ts,
        title: ks,
        className: os,
        headerExtra: Es,
        tabs: Ps,
        status: Os,
        children: zs
      } = ss;
      const hs = `${os}Title`;
      return (0, Ss.jsx)(GC.c, {
        show: Cs,
        close: ts,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Ss.jsxs)("section", {
          className: fs()("GreenvilleBoard", os),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": hs,
          children: [(0, Ss.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Ss.jsx)("h2", {
              id: hs,
              className: "VisuallyHidden",
              children: ks
            }), Es, (0, Ss.jsx)(nC.e, {
              onClick: ts
            })]
          }), Ps, (0, Ss.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: zs
          }), Os && (0, Ss.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Os.speaker
            }), Os.line]
          })]
        })
      })
    }

    function bC(ss) {
      let {
        tabs: Cs,
        selected: ts,
        onSelect: ks
      } = ss;
      return (0, Ss.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Cs.map((ss => {
          const Cs = ss.id === ts;
          return (0, Ss.jsxs)("button", {
            type: "button",
            className: fs()("GreenvilleBoardTab", {
              Selected: Cs
            }),
            "aria-pressed": Cs,
            "data-pad-tab": !0,
            "data-pad-selected": Cs ? "true" : void 0,
            onClick: () => {
              ks(ss.id)
            },
            children: [ss.label, ss.badge]
          }, ss.id)
        }))
      })
    }

    function cC(ss) {
      let {
        className: Cs,
        roomy: ts = !1,
        children: ks
      } = ss;
      return (0, Ss.jsx)("div", {
        className: fs()("GreenvilleBoardTiles", Cs, {
          Roomy: ts
        }),
        style: ts ? {
          "--tile-columns": (Es = os.Children.count(ks), Es <= 3 ? Es : Math.min(4, Math.ceil(Es / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: ks
      });
      var Es
    }

    function KC(ss) {
      let {
        icon: Cs,
        name: ts,
        selected: ks,
        locked: os = !1,
        className: Es,
        onSelect: Ps,
        children: Os
      } = ss;
      return (0, Ss.jsxs)("button", {
        type: "button",
        className: fs()("GreenvilleBoardTile", Es, {
          Selected: ks,
          Locked: os
        }),
        "aria-pressed": ks,
        "data-pad-default-focus": ks || void 0,
        onClick: Ps,
        children: [(0, Ss.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Cs
        }), (0, Ss.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: ts
        }), Os]
      })
    }

    function RC(ss) {
      let {
        icon: Cs,
        name: ts,
        badges: ks,
        children: os
      } = ss;
      return (0, Ss.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Ss.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Ss.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Ss.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Cs
            })
          }), (0, Ss.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Ss.jsx)("h3", {
              children: ts
            }), ks && (0, Ss.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: ks
            })]
          })]
        }), os]
      })
    }

    function LC(ss) {
      let {
        level: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)();
      return (0, Ss.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Ss.jsx)(uC.c, {
          name: "lock"
        }), ts("greenvilleGame:boardLevelBadge", {
          level: Cs
        })]
      })
    }

    function gC() {
      const {
        t: ss
      } = (0, cs.F)();
      return (0, Ss.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:demolitionDepotPicked")
      })
    }

    function UC(ss) {
      let {
        line: Cs,
        picked: ts,
        level: ks
      } = ss;
      const os = Cs[3];
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [ts && (0, Ss.jsx)(gC, {}), os > ks && (0, Ss.jsx)(LC, {
          level: os
        })]
      })
    }

    function yC(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), os = Cs.selected, Es = Cs.explosives[os], [Ps, Os, zs, hs, ps] = Es, xs = os === Cs.picked, Ds = hs > Cs.level;
      return (0, Ss.jsxs)(RC, {
        icon: (0, Ss.jsx)(FC, {
          item: Ps
        }),
        name: ks(`greenvilleGame:${Os}`),
        badges: Ds && (0, Ss.jsx)(LC, {
          level: hs
        }),
        children: [(0, Ss.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: ks(`greenvilleGame:${zs}`)
        }), (0, Ss.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: ks("greenvilleGame:demolitionDepotMaxLive", {
            count: ps
          })
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [xs && (0, Ss.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: ks("greenvilleGame:demolitionDepotPicked")
          }), !xs && (0, Ss.jsx)(nC.c, {
            disabled: Ds,
            onClick: () => {
              ts.Uq(os)
            },
            children: ks("greenvilleGame:demolitionDepotLoad")
          }), Ds && (0, Ss.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ks("greenvilleGame:demolitionDepotLocked", {
              level: hs
            })
          })]
        })]
      })
    }

    function WC(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, ws.g)(XC, Cs.getView()),
        {
          t: ks
        } = (0, cs.F)();
      return 0 === ts.explosives.length ? null : (0, Ss.jsxs)(BC, {
        open: ts.open,
        onDismiss: Cs.dismiss,
        title: ks("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Ss.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: ks("greenvilleGame:demolitionDepotLevel", {
            level: ts.level
          })
        }),
        status: {
          speaker: ks("greenvilleGame:demolitionGrubnikName"),
          line: ks(`greenvilleGame:${ts.line}`)
        },
        children: [(0, Ss.jsx)(cC, {
          roomy: !0,
          children: ts.explosives.map(((ss, os) => {
            const [Es, Ps, Os, zs, hs] = ss;
            return (0, Ss.jsxs)(KC, {
              icon: (0, Ss.jsx)(FC, {
                item: Es
              }),
              name: ks(`greenvilleGame:${Ps}`),
              selected: os === ts.selected,
              locked: zs > ts.level,
              className: fs()("GreenvilleDepotCrate", {
                Picked: os === ts.picked
              }),
              onSelect: () => {
                Cs.select(os)
              },
              children: [(0, Ss.jsx)(UC, {
                line: ss,
                picked: os === ts.picked,
                level: ts.level
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: ks("greenvilleGame:demolitionDepotMaxLive", {
                  count: hs
                })
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: ks(`greenvilleGame:${Os}`)
              })]
            }, Es)
          }))
        }), (0, Ss.jsx)(yC, {
          view: ts,
          controller: Cs
        })]
      })
    }
    const iC = "greenvilleGarageView",
      rC = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class ZC extends wC {
      constructor(ss, Cs, ts) {
        super(rC, ss, Cs), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.Uq = ss => {
          ss !== this.picks.getLastPending() && (this.picks.push(ss), this.set({
            ...this.getView(),
            out: ss,
            awaiting: !this.picks.Ix(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            out: this.picks.getLatest(),
            awaiting: !this.picks.Ix()
          })
        }, this.picks = new MC(null, ts, this.onAnswersTimedOut)
      }
      sD(ss) {
        if ("open" === ss[0]) {
          var Cs;
          const ts = ss[3];
          null !== ts && this.picks.takeAnswer(ts, ss[2]);
          const ks = this.getView();
          if (null !== ts && !ks.open) return;
          this.picks.confirm(ss[2]);
          const os = ss[1],
            Es = this.picks.getLatest(),
            Ps = !ks.open;
          this.show({
            open: !0,
            cars: os,
            out: Es,
            awaiting: !this.picks.Ix(),
            selected: Ps ? null !== (Cs = null !== Es && void 0 !== Es ? Es : os[0]) && void 0 !== Cs ? Cs : null : ks.selected,
            line: Ps ? "dealershipGarageIntro" : ks.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function QC() {
      const {
        t: ss
      } = (0, cs.F)();
      return (0, Ss.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:dealershipGarageOut")
      })
    }

    function JC(ss) {
      let {
        car: Cs,
        out: ts,
        awaiting: ks,
        controller: os
      } = ss;
      const {
        t: Es
      } = (0, cs.F)();
      return (0, Ss.jsx)(RC, {
        icon: (0, Ss.jsx)(FC, {
          item: Cs
        }),
        name: (0, Ss.jsx)(aC, {
          item: Cs
        }),
        children: (0, Ss.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [ts && (0, Ss.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Es("greenvilleGame:dealershipGarageOut")
          }), (0, Ss.jsx)(nC.c, {
            disabled: ts && ks,
            onClick: () => {
              os.Uq(Cs)
            },
            children: Es(ts ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function IC(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, ws.g)(iC, Cs.getView()),
        {
          t: ks
        } = (0, cs.F)(),
        os = 0 === ts.cars.length;
      return (0, Ss.jsxs)(BC, {
        open: ts.open,
        onDismiss: Cs.dismiss,
        title: ks("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: ks("greenvilleGame:dealershipDelName"),
          line: ks(os ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${ts.line}`)
        },
        children: [!os && (0, Ss.jsx)(cC, {
          roomy: !0,
          children: ts.cars.map((ss => {
            const ks = ss === ts.out;
            return (0, Ss.jsx)(KC, {
              icon: (0, Ss.jsx)(FC, {
                item: ss
              }),
              name: (0, Ss.jsx)(aC, {
                item: ss
              }),
              selected: ss === ts.selected,
              className: fs()("GreenvilleGarageBay", {
                Out: ks
              }),
              onSelect: () => {
                Cs.select(ss)
              },
              children: ks && (0, Ss.jsx)(QC, {})
            }, ss)
          }))
        }), null !== ts.selected && (0, Ss.jsx)(JC, {
          car: ts.selected,
          out: ts.selected === ts.out,
          awaiting: ts.awaiting,
          controller: Cs
        })]
      })
    }
    const YC = {
        kind: "intro"
      },
      dC = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: YC
      };

    function eC(ss) {
      let [Cs, ts, ks, os, Es, Ps] = ss;
      return {
        slot: Cs,
        titleKey: ts,
        items: ks,
        exp: os,
        gold: Es,
        wz: Ps,
        ready: ks.every((ss => {
          let [, Cs, ts] = ss;
          return ts >= Cs
        }))
      }
    }

    function NC(ss, Cs) {
      return "sell" === Cs.action ? function(ss, Cs) {
        const ts = ss.sellLines.map((ss => {
          const [ts, , ks] = ss;
          return null !== Cs && Cs !== ts ? ss : [ts, 0, ks]
        }));
        return {
          ...ss,
          sellLines: ts
        }
      }(ss, Cs.item) : "accept" === Cs.action ? function(ss, Cs) {
        var ts;
        const ks = ss.orders[Cs];
        return {
          ...ss,
          tracked: null !== (ts = ss.tracked) && void 0 !== ts ? ts : Cs,
          orders: ss.orders.map((ss => ss === ks ? {
            ...ss,
            wz: !0
          } : ss)),
          sellLines: ss.sellLines.map((ss => {
            const [Cs, ts, os] = ss, Es = ks.items.find((ss => {
              let [ts] = ss;
              return ts === Cs
            }));
            return void 0 === Es ? ss : [Cs, Math.max(0, ts - Es[1]), os]
          }))
        }
      }(ss, Cs.slot) : "track" === Cs.action ? {
        ...ss,
        tracked: Cs.slot
      } : {
        ...ss,
        delivering: [...ss.delivering, Cs.slot]
      }
    }
    const mC = "greenvilleLumberMillView",
      jC = "greenvilleLumberTrackerView";
    class st extends wC {
      constructor(ss, Cs, ts, ks) {
        super(dC, ss, ts), this.publishTracker = Cs, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = YC, this.selectTab = ss => {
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
          this.findOrder(ss).wz || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          this.getView().tracked !== ss && this.findOrder(ss).wz && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const Cs = this.findOrder(ss);
          Cs.wz && Cs.ready && !this.getView().delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = ss => {
          this.getView().sellLines.some((Cs => {
            let [ts, ks] = Cs;
            return ks > 0 && (null === ss || ss === ts)
          })) && this.queue({
            action: "sell",
            item: ss
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new TC(((ss, Cs) => {
          ks(function(ss, Cs) {
            return "sell" === ss.action ? {
              lumberAction: "sell",
              lumberSellItem: ss.item,
              greenvilleLumberRequestId: Cs
            } : {
              lumberAction: ss.action,
              lumberSlot: ss.slot,
              greenvilleLumberRequestId: Cs
            }
          }(ss, Cs))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      sD(ss) {
        if ("open" === ss[0]) {
          const ts = ss[5],
            ks = null === ts ? null : this.commands.takeAnswer(ts),
            os = !this.getView().open;
          if (null !== ts && os) return;
          if (os) this.onReopened(ss);
          else if (null !== ks) {
            var Cs;
            this.line = null !== (Cs = function(ss, Cs, ts) {
              if ("deliver" === ss.action) {
                const [, ks] = Cs[1][ss.slot];
                return ts[1][ss.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: ks
                }
              }
              if ("sell" !== ss.action) return null;
              let ks = 0;
              return Cs[3].forEach(((Cs, os) => {
                let [Es, Ps] = Cs;
                null !== ss.item && ss.item !== Es || (ks += Math.max(0, Ps - ts[3][os][1]))
              })), ks > 0 ? {
                kind: "bought",
                count: ks
              } : null
            }(ks, this.board, ss)) && void 0 !== Cs ? Cs : this.line
          }
          this.board = ss, this.show(this.getBoardView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : eC(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ss) {
        return this.getView().orders.find((Cs => Cs.slot === ss))
      }
      onReopened(ss) {
        let [, Cs, , ts] = ss;
        const ks = Cs.map(eC).find((ss => ss.wz && ss.ready)),
          os = ts.findIndex((ss => {
            let [, Cs] = ss;
            return Cs > 0
          }));
        void 0 === ks && -1 !== os || (this.tab = "orders"), void 0 !== ks && (this.selectedSlot = ks.slot), -1 === os || this.selectedWood < ts.length && ts[this.selectedWood][1] > 0 || (this.selectedWood = os), this.line = YC
      }
      getBoardView() {
        const [, ss, Cs, ts, ks] = this.board;
        let os = {
          open: !0,
          orders: ss.map(eC),
          tracked: Cs,
          sellLines: ts,
          level: ks,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Es of this.commands.getPending()) os = NC(os, Es);
        return os
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var Ct = ts(1649),
      tt = ts(2418);

    function kt(ss) {
      let {
        amount: Cs,
        fullAmount: ts = Cs,
        item: ks = PC,
        hO: os,
        inTile: Es = !1,
        iconRef: Ps
      } = ss;
      return (0, Ss.jsx)(Ct.g, {
        delayShow: 200,
        hoverOnly: Es,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Ss.jsx)(ot, {
          item: ks,
          amount: Cs,
          hO: os
        }),
        children: (0, Ss.jsxs)("span", {
          className: fs()("GreenvilleBoardChip", {
            Short: void 0 !== os && os < Cs
          }),
          children: [(0, Ss.jsx)("span", {
            ref: Ps,
            className: "GreenvilleBoardChipIcon",
            children: (0, Ss.jsx)(FC, {
              item: ks
            })
          }), ts > Cs && (0, Ss.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: ts.toLocaleString()
          }), Cs.toLocaleString()]
        })
      })
    }

    function ot(ss) {
      let {
        item: Cs,
        amount: ts,
        hO: ks
      } = ss;
      const {
        t: os
      } = (0, cs.F)(), Es = (0, tt.d)("itemInfo", (ss => ss[Cs]));
      return (0, Ss.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Ss.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Ss.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Ss.jsx)(FC, {
              item: Cs
            })
          }), (0, Ss.jsx)(aC, {
            item: Cs,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Es || void 0 === Es ? void 0 : Es.description) && (0, Ss.jsx)(VC.c, {
          text: Es.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== ks && (0, Ss.jsxs)("div", {
          className: fs()("GreenvilleChipTooltipHeld", {
            Short: ks < ts
          }),
          children: [(0, Ss.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: os("greenvilleGame:boardYouHave")
          }), (0, Ss.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: ks.toLocaleString()
            }), ` / ${ts.toLocaleString()}`]
          }), (0, Ss.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Ss.jsx)("span", {
              style: {
                width: (ts > 0 ? 100 * Math.min(1, ks / ts) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Et(ss) {
      let {
        children: Cs
      } = ss;
      const ts = (0, os.useRef)(null);
      (0, oC.e)(EC, ts);
      const ks = (0, oC.h)(EC, OC());
      return (0, Ss.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Cs, (0, Ss.jsx)(kt, {
          amount: ks,
          iconRef: ts
        })]
      })
    }

    function Pt(ss, Cs, ts) {
      const ks = (0, os.useRef)({
          slot: ss,
          wz: Cs
        }),
        Es = (0, os.useRef)(-1 / 0);
      return (0, os.useLayoutEffect)((() => {
        ks.current.slot === ss && ks.current.wz && !Cs && (Es.current = performance.now()), ks.current = {
          slot: ss,
          wz: Cs
        }
      }), [ss, Cs]), () => {
        performance.now() - Es.current >= 500 && ts(ss)
      }
    }
    const Ot = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function zt(ss, Cs) {
      return ss.wz ? ss.ready ? "Ready" : ss.slot === Cs ? "Tracking" : "Accepted" : "New"
    }

    function ht(ss) {
      let {
        state: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)();
      return (0, Ss.jsx)("span", {
        className: fs()("GreenvilleBoardBadge GreenvilleLumberState", Cs, {
          Muted: "Accepted" === Cs
        }),
        children: ts(`greenvilleGame:${Ot[Cs]}`)
      })
    }

    function pt(ss) {
      let {
        order: Cs
      } = ss;
      return (0, Ss.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Cs.items.map((ss => {
          let [Cs, ts, ks] = ss;
          const os = ks >= ts;
          return (0, Ss.jsxs)("span", {
            className: fs()("GreenvilleLumberNeed", {
              Met: os
            }),
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Ss.jsx)(FC, {
                item: Cs
              })
            }), (0, Ss.jsx)(aC, {
              item: Cs,
              className: "GreenvilleLumberNeedName"
            }), (0, Ss.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(ks, ts).toLocaleString(), "/", ts.toLocaleString()]
            }), (0, Ss.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: os && "\u2713"
            })]
          }, Cs)
        }))
      })
    }

    function xt(ss) {
      let {
        order: Cs,
        inTile: ts = !1
      } = ss;
      const {
        t: ks
      } = (0, cs.F)();
      return (0, Ss.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Ss.jsx)(kt, {
          amount: Cs.gold,
          inTile: ts
        }), (0, Ss.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: ks("greenvilleGame:boardExpGain", {
            exp: Cs.exp
          })
        })]
      })
    }

    function Dt(ss) {
      let {
        view: Cs,
        order: ts,
        controller: ks
      } = ss;
      const {
        t: os
      } = (0, cs.F)(), {
        slot: Es,
        items: Ps,
        wz: Os,
        ready: zs
      } = ts, hs = Pt(Es, Os, ks.accept), ps = Ps.reduce(((ss, Cs) => {
        let [, ts, ks] = Cs;
        return ss + Math.max(0, ts - ks)
      }), 0);
      return (0, Ss.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Os && (0, Ss.jsx)(nC.c, {
          onClick: hs,
          children: os("greenvilleGame:lumberBoardAccept")
        }), Os && (0, Ss.jsx)(nC.h, {
          disabled: !zs,
          loading: Cs.delivering.includes(Es),
          onClick: () => {
            ks.deliver(Es)
          },
          children: os("greenvilleGame:lumberBoardDeliver")
        }), Os && !zs && (0, Ss.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: os("greenvilleGame:lumberBoardDeliverMissing", {
            count: ps
          })
        }), Os && Es !== Cs.tracked && (0, Ss.jsx)(nC.P, {
          onClick: () => {
            ks.track(Es)
          },
          children: os("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function qt(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), os = Cs.orders[Cs.selectedSlot], Es = zt(os, Cs.tracked), Ps = os.wz && os.slot === Cs.tracked;
      return (0, Ss.jsxs)(RC, {
        icon: (0, Ss.jsx)(FC, {
          item: os.items[0][0]
        }),
        name: ks(`greenvilleGame:${os.titleKey}`),
        badges: (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)(ht, {
            state: Es
          }), Ps && "Ready" === Es && (0, Ss.jsx)(ht, {
            state: "Tracking"
          })]
        }),
        children: [(0, Ss.jsx)(pt, {
          order: os
        }), (0, Ss.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:lumberBoardReward")
            }), (0, Ss.jsx)("dd", {
              children: (0, Ss.jsx)(xt, {
                order: os
              })
            })]
          })
        }), (0, Ss.jsx)(Dt, {
          view: Cs,
          order: os,
          controller: ts
        })]
      })
    }

    function ft(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)();
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(cC, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Cs.orders.map((ss => {
            const os = zt(ss, Cs.tracked);
            return (0, Ss.jsxs)(KC, {
              icon: (0, Ss.jsx)(FC, {
                item: ss.items[0][0]
              }),
              name: ks(`greenvilleGame:${ss.titleKey}`),
              selected: ss.slot === Cs.selectedSlot,
              className: fs()("GreenvilleLumberTicket", os),
              onSelect: () => {
                ts.selectOrder(ss.slot)
              },
              children: [(0, Ss.jsx)(ht, {
                state: os
              }), (0, Ss.jsx)(pt, {
                order: ss
              }), (0, Ss.jsx)(xt, {
                order: ss,
                inTile: !0
              })]
            }, ss.slot)
          }))
        }), (0, Ss.jsx)(qt, {
          view: Cs,
          controller: ts
        })]
      })
    }

    function Ht(ss) {
      let {
        item: Cs
      } = ss;
      return (0, Ss.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Ss.jsx)(FC, {
          item: Cs
        })
      })
    }

    function Tt(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), [os, Es, Ps] = Cs.sellLines[Cs.selectedWood], Os = function(ss, Cs) {
        let ts = 0,
          ks = 0;
        for (const os of ss.orders)
          if (os.wz)
            for (const [ss, Es, Ps] of os.items) ss === Cs && (ts += Es, ks = Ps);
        return Math.min(ts, ks)
      }(Cs, os), zs = Cs.sellLines.some((ss => {
        let [, Cs] = ss;
        return Cs > 0
      }));
      return (0, Ss.jsxs)(RC, {
        icon: (0, Ss.jsx)(Ht, {
          item: os
        }),
        name: (0, Ss.jsx)(aC, {
          item: os
        }),
        badges: Es > 0 && (0, Ss.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: ks("greenvilleGame:lumberBoardSellHeld", {
            count: Es
          })
        }),
        children: [(0, Ss.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:boardYouHave")
            }), (0, Ss.jsx)("dd", {
              children: (Os + Es).toLocaleString()
            })]
          }), (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:lumberBoardSellKept")
            }), (0, Ss.jsx)("dd", {
              children: Os.toLocaleString()
            })]
          }), (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:lumberBoardSellSpare")
            }), (0, Ss.jsx)("dd", {
              className: fs()("GreenvilleLumberSpare", {
                None: 0 === Es
              }),
              children: Es.toLocaleString()
            })]
          }), (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:lumberBoardSellEach")
            }), (0, Ss.jsx)("dd", {
              children: (0, Ss.jsx)(kt, {
                amount: Ps
              })
            })]
          })]
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Ss.jsxs)(nC.h, {
            disabled: 0 === Es,
            onClick: () => {
              ts.sell(os)
            },
            children: [Es > 0 && ks("greenvilleGame:lumberBoardSell", {
              count: Es
            }), 0 === Es && ks(Os > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Ss.jsx)(nC.c, {
            disabled: !zs,
            onClick: () => {
              ts.sell(null)
            },
            children: ks("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Mt(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)();
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(cC, {
          className: "GreenvilleLumberWoodPile",
          children: Cs.sellLines.map(((ss, os) => {
            let [Es, Ps, Os] = ss;
            return (0, Ss.jsxs)(KC, {
              icon: (0, Ss.jsx)(Ht, {
                item: Es
              }),
              name: (0, Ss.jsx)(aC, {
                item: Es
              }),
              selected: os === Cs.selectedWood,
              className: fs()("GreenvilleLumberWood", {
                Spare: Ps > 0
              }),
              onSelect: () => {
                ts.selectWood(os)
              },
              children: [Ps > 0 && (0, Ss.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: ks("greenvilleGame:lumberBoardSellHeld", {
                  count: Ps
                })
              }), (0, Ss.jsx)(kt, {
                amount: Os,
                inTile: !0
              })]
            }, Es)
          }))
        }), (0, Ss.jsx)(Tt, {
          view: Cs,
          controller: ts
        })]
      })
    }

    function wt(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, ws.g)(mC, Cs.getView()),
        {
          t: ks
        } = (0, cs.F)(),
        os = function(ss) {
          const {
            t: Cs
          } = (0, cs.F)();
          return "delivered" === ss.kind ? Cs("greenvilleGame:lumberTimbertoothThanks", {
            order: Cs(`greenvilleGame:${ss.titleKey}`)
          }) : "bought" === ss.kind ? Cs("greenvilleGame:lumberTimbertoothBought", {
            count: ss.count
          }) : Cs("greenvilleGame:lumberBoardIntro")
        }(ts.line);
      if (0 === ts.orders.length) return null;
      const Es = ts.orders.filter((ss => ss.wz && ss.ready)).length,
        Ps = ts.sellLines.reduce(((ss, Cs) => {
          let [, ts] = Cs;
          return ss + ts
        }), 0);
      return (0, Ss.jsxs)(BC, {
        open: ts.open,
        onDismiss: Cs.dismiss,
        title: ks("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Ss.jsx)(Et, {
          children: (0, Ss.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: ks("greenvilleGame:lumberBoardLevel", {
              level: ts.level
            })
          })
        }),
        tabs: (0, Ss.jsx)(bC, {
          tabs: [{
            id: "orders",
            label: ks("greenvilleGame:lumberBoardOrders"),
            badge: Es > 0 && (0, Ss.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: ks("greenvilleGame:lumberBoardReadyCount", {
                count: Es
              })
            })
          }, {
            id: "sell",
            label: ks("greenvilleGame:lumberBoardSellHeading"),
            badge: Ps > 0 && (0, Ss.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: ks("greenvilleGame:lumberBoardSellHeld", {
                count: Ps
              })
            })
          }],
          selected: ts.tab,
          onSelect: Cs.selectTab
        }),
        status: {
          speaker: ks("greenvilleGame:lumberTimbertoothName"),
          line: os
        },
        children: ["orders" === ts.tab && (0, Ss.jsx)(ft, {
          view: ts,
          controller: Cs
        }), "sell" === ts.tab && (0, Ss.jsx)(Mt, {
          view: ts,
          controller: Cs
        })]
      })
    }

    function Xt(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(jC, null);
      const {
        t: ts
      } = (0, cs.F)(), ks = Cs.getTracker();
      return null === ks ? null : (0, Ss.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Ss.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ts(`greenvilleGame:${ks.titleKey}`)
        }), (0, Ss.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: ks.items.map((ss => {
            let [Cs, ts, ks] = ss;
            return (0, Ss.jsxs)("li", {
              className: fs()("GreenvilleTrackerRow", {
                Done: ks >= ts
              }),
              children: [(0, Ss.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Ss.jsx)(Ts.c, {
                  itemName: Cs,
                  amount: 0
                })
              }), (0, Ss.jsx)(aC, {
                item: Cs,
                className: "GreenvilleTrackerLabel"
              }), (0, Ss.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(ks, ts), "/", ts]
              })]
            }, Cs)
          }))
        }), ks.ready && (0, Ss.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: ts("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const At = "greenvilleOreBuyerView",
      St = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class ut extends wC {
      constructor(ss, Cs, ts) {
        super(St, ss, Cs), this.sales = void 0, this.serverLines = [], this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.sell = ss => {
          this.getView().lines.some((Cs => {
            let [ts, , , ks] = Cs;
            return ks > 0 && (null === ss || ss === ts)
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
        }, this.sales = new TC(ts, this.onAnswersTimedOut)
      }
      sD(ss) {
        if ("close" !== ss[0]) {
          const [, Cs, ts] = ss, ks = "open" === ss[0] ? ss[3] : null;
          null !== ks && this.sales.takeAnswer(ks);
          const os = this.getView();
          if ((null !== ks || "refresh" === ss[0]) && !os.open) return;
          this.serverLines = Cs;
          const Es = Cs.findIndex((ss => ss[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: os.open ? os.selected : Math.max(0, Es),
            level: ts
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ss = this.sales.getPending();
        return this.serverLines.map((Cs => {
          const [ts, ks, os, , Es] = Cs;
          return ss.some((ss => null === ss || ss === ts)) ? [ts, ks, os, 0, Es] : Cs
        }))
      }
    }

    function nt(ss) {
      let {
        line: Cs,
        level: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), [, , os, Es, Ps] = Cs;
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [Es > 0 && (0, Ss.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: ks("greenvilleGame:oreBuyerHeld", {
            count: Es
          })
        }), os > ts && (0, Ss.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Ss.jsx)(uC.c, {
            name: "lock"
          }), ks("greenvilleGame:boardLevelBadge", {
            level: os
          })]
        }), os <= ts && Ps && (0, Ss.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: ks("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function vt(ss) {
      let {
        line: Cs
      } = ss;
      return (0, Ss.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Ss.jsx)(FC, {
          item: Cs[0]
        })
      })
    }

    function lt(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), os = Cs.lines[Cs.selected], [Es, Ps, Os, zs, hs] = os, ps = Os > Cs.level, xs = Cs.lines.some((ss => ss[3] > 0));
      return (0, Ss.jsxs)(RC, {
        icon: (0, Ss.jsx)(vt, {
          line: os
        }),
        name: (0, Ss.jsx)(aC, {
          item: Es
        }),
        badges: (0, Ss.jsx)(nt, {
          line: os,
          level: Cs.level
        }),
        children: [(0, Ss.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:boardYouHave")
            }), (0, Ss.jsx)("dd", {
              className: fs()("GreenvilleOreHeld", {
                None: 0 === zs
              }),
              children: zs.toLocaleString()
            })]
          }), (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:oreBuyerPriceEach")
            }), (0, Ss.jsx)("dd", {
              children: (0, Ss.jsx)(kt, {
                amount: Ps
              })
            })]
          })]
        }), hs && (0, Ss.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: ks("greenvilleGame:oreBuyerLegendary")
        }), ps && (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: ks("greenvilleGame:oreBuyerLocked", {
              level: Os
            })
          }), (0, Ss.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: ks("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Ss.jsxs)(nC.h, {
            disabled: 0 === zs,
            onClick: () => {
              ts.sell(Es)
            },
            children: [zs > 0 && ks("greenvilleGame:oreBuyerSell", {
              count: zs
            }), 0 === zs && ks("greenvilleGame:oreBuyerSellNone")]
          }), (0, Ss.jsx)(nC.c, {
            disabled: !xs,
            onClick: () => {
              ts.sell(null)
            },
            children: ks("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Vt(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, ws.g)(At, Cs.getView()),
        {
          t: ks
        } = (0, cs.F)();
      return 0 === ts.lines.length ? null : (0, Ss.jsxs)(BC, {
        open: ts.open,
        onDismiss: Cs.dismiss,
        title: ks("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Ss.jsx)(Et, {
          children: (0, Ss.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: ks("greenvilleGame:oreBuyerLevel", {
              level: ts.level
            })
          })
        }),
        status: {
          speaker: ks("greenvilleGame:oreBuyerName"),
          line: ks("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Ss.jsx)(cC, {
          roomy: !0,
          children: ts.lines.map(((ss, ks) => {
            const [os, Es, Ps, Os, zs] = ss;
            return (0, Ss.jsxs)(KC, {
              icon: (0, Ss.jsx)(vt, {
                line: ss
              }),
              name: (0, Ss.jsx)(aC, {
                item: os
              }),
              selected: ks === ts.selected,
              locked: Ps > ts.level && 0 === Os,
              className: fs()("GreenvilleOreTile", {
                Legendary: zs
              }),
              onSelect: () => {
                Cs.select(ks)
              },
              children: [(0, Ss.jsx)(nt, {
                line: ss,
                level: ts.level
              }), (0, Ss.jsx)(kt, {
                amount: Es,
                inTile: !0
              })]
            }, os)
          }))
        }), (0, Ss.jsx)(lt, {
          view: ts,
          controller: Cs
        })]
      })
    }
    const Gt = {
      kind: "greet"
    };

    function Ft(ss) {
      return ss.every((ss => {
        let [, , Cs, ts] = ss;
        return ts >= Cs
      }))
    }

    function Bt(ss) {
      let [Cs, ts, ks, os, Es, Ps] = ss;
      return {
        slot: Cs,
        nameKey: ts,
        needs: ks,
        exp: os,
        gold: Es,
        wz: Ps,
        ready: Ft(ks)
      }
    }

    function bt(ss, Cs) {
      let [, , ts, ks] = ss;
      return Cs ? ts : ts - ks
    }

    function ct(ss, Cs) {
      let [ts, ks] = ss;
      return ts === Cs.item && null !== ks === Cs.golden
    }

    function Kt(ss, Cs) {
      return (Cs.golden ? ss.goldenLines : ss.sellLines).find((ss => ct(ss, Cs)))
    }

    function Rt(ss, Cs) {
      return "sell" === Cs.action ? Ut(function(ss, Cs, ts) {
        const ks = ss => {
          if (null !== Cs && !ct(ss, Cs)) return ss;
          const [ks, os, Es, Ps, Os] = ss;
          return [ks, os, Es - bt(ss, ts), ts ? 0 : Ps, Os]
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(ks),
          goldenLines: Lt(ss.goldenLines.map(ks))
        }
      }(ss, Cs.kind, Cs.all)) : "accept" === Cs.action ? function(ss, Cs) {
        var ts;
        const {
          needs: ks
        } = ss.orders[Cs], os = ss => {
          const [Cs, ts, os, Es, Ps] = ss, Os = gt(ks, ss);
          return Os ? [Cs, ts, os, Math.min(os, Es + Os[2]), Ps] : ss
        };
        return {
          ...ss,
          tracked: null !== (ts = ss.tracked) && void 0 !== ts ? ts : Cs,
          orders: ss.orders.map((ss => ss.slot === Cs ? {
            ...ss,
            wz: !0
          } : ss)),
          sellLines: ss.sellLines.map(os),
          goldenLines: ss.goldenLines.map(os)
        }
      }(ss, Cs.slot) : "track" === Cs.action ? {
        ...ss,
        tracked: Cs.slot
      } : Ut(function(ss, Cs) {
        const {
          needs: ts
        } = ss.orders[Cs], ks = ss => {
          const [Cs, ks, os, Es, Ps] = ss, Os = gt(ts, ss);
          return Os ? [Cs, ks, os - Os[2], Es - Os[2], Ps] : ss
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(ks),
          goldenLines: Lt(ss.goldenLines.map(ks)),
          delivering: [...ss.delivering, Cs]
        }
      }(ss, Cs.slot))
    }

    function Lt(ss) {
      return ss.filter((ss => {
        let [, , Cs] = ss;
        return Cs > 0
      }))
    }

    function gt(ss, Cs) {
      let [ts, ks] = Cs;
      return ss.find((ss => {
        let [Cs, os] = ss;
        return Cs === ts && os === ks
      }))
    }

    function Ut(ss) {
      const Cs = (Cs, ts) => {
          const ks = (null === ts ? ss.sellLines : ss.goldenLines).find((ss => {
            let [ts] = ss;
            return ts === Cs
          }));
          return ks ? ks[2] : 0
        },
        ts = ss.orders.map((ts => {
          if (ss.delivering.includes(ts.slot)) return ts;
          const ks = ts.needs.map((ss => {
            let [ts, ks, os] = ss;
            return [ts, ks, os, Cs(ts, ks)]
          }));
          return {
            ...ts,
            needs: ks,
            ready: Ft(ks)
          }
        }));
      return {
        ...ss,
        orders: ts
      }
    }

    function yt(ss) {
      let [, , , Cs, ts] = ss;
      return [...Cs, ...ts].reduce(((ss, Cs) => {
        let [, , ts] = Cs;
        return ss + ts
      }), 0)
    }
    const Wt = "greenvilleFarmBoardView",
      it = "greenvilleFarmTrackerView",
      rt = {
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
        line: Gt
      };
    class Zt extends wC {
      constructor(ss, Cs, ts, ks) {
        super(rt, ss, ts), this.publishTracker = Cs, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Gt, this.selectTab = ss => {
          this.tab = ss, this.set(this.getBoardView())
        }, this.selectOrder = ss => {
          this.selectedOrder = ss, this.set(this.getBoardView())
        }, this.selectProduce = ss => {
          this.selectedProduce = ss, this.set(this.getBoardView())
        }, this.accept = ss => {
          this.getView().orders[ss].wz || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          const Cs = this.getView();
          Cs.tracked !== ss && Cs.orders[ss].wz && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const Cs = this.getView(),
            ts = Cs.orders[ss];
          ts.wz && ts.ready && !Cs.delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = (ss, Cs) => {
          this.queueSale({
            item: ss,
            golden: Cs
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new TC(((ss, Cs) => {
          ks(function(ss, Cs) {
            return "sell" !== ss.action ? {
              farmAction: ss.action,
              farmSlot: ss.slot,
              greenvilleFarmRequestId: Cs
            } : ss.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: Cs
            } : null === ss.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: Cs
            } : {
              farmAction: ss.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ss.kind.item,
              greenvilleFarmRequestId: Cs
            }
          }(ss, Cs))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      sD(ss) {
        if ("open" === ss[0]) {
          const ts = ss[7],
            ks = null === ts ? null : this.commands.takeAnswer(ts),
            os = !this.getView().open;
          if (null !== ts && os) return;
          const Es = this.board;
          if (this.board = ss, os) this.onReopened();
          else if (null !== ks) {
            var Cs;
            this.line = null !== (Cs = function(ss, Cs, ts) {
              const ks = ts[6] - Cs[6];
              if (ks <= 0) return null;
              if ("deliver" === ss.action) return {
                kind: "delivered",
                nameKey: Cs[1][ss.slot][1],
                gold: ks
              };
              const os = yt(Cs) - yt(ts);
              return "sell" === ss.action && os > 0 ? {
                kind: "sold",
                count: os,
                gold: ks
              } : null
            }(ks, Es, ss)) && void 0 !== Cs ? Cs : this.line
          }
          this.show(this.settleView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : Bt(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Gt;
        const ss = this.toView(this.board).orders.find((ss => ss.wz && ss.ready));
        ss && (this.tab = "orders", this.selectedOrder = ss.slot)
      }
      queueSale(ss, Cs) {
        const {
          sellLines: ts,
          goldenLines: ks
        } = this.getView();
        [...ts, ...ks].some((ts => bt(ts, Cs) > 0 && (null === ss || ct(ts, ss)))) && this.queue({
          action: "sell",
          kind: ss,
          all: Cs
        })
      }
      toView(ss) {
        let [, Cs, ts, ks, os, Es] = ss;
        return {
          open: !0,
          orders: Cs.map(Bt),
          tracked: ts,
          sellLines: ks,
          goldenLines: os,
          level: Es,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ss = this.toView(this.board);
        for (const Cs of this.commands.getPending()) ss = Rt(ss, Cs);
        return {
          ...ss,
          selectedProduce: this.pickProduce(ss)
        }
      }
      settleView() {
        const ss = this.getBoardView();
        return this.commands.Ix() && (this.selectedProduce = ss.selectedProduce), ss
      }
      pickProduce(ss) {
        var Cs, ts;
        const ks = this.selectedProduce;
        if (ks && Kt(ss, ks)) return ks;
        if (ks) return {
          item: ks.item,
          golden: !1
        };
        const [os, Es] = null !== (Cs = null !== (ts = ss.goldenLines[0]) && void 0 !== ts ? ts : ss.sellLines.find((ss => {
          let [, , Cs] = ss;
          return Cs > 0
        }))) && void 0 !== Cs ? Cs : ss.sellLines[0];
        return {
          item: os,
          golden: null !== Es
        }
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var Qt = ts(1786);

    function Jt() {
      const ss = (0, os.useRef)(null);
      return (0, Qt.c)(ss), (0, Ss.jsx)("span", {
        ref: ss,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function It(ss) {
      let {
        item: Cs,
        golden: ts
      } = ss;
      return (0, Ss.jsx)("span", {
        className: fs()("GreenvilleFarmProduce", {
          Golden: ts
        }),
        children: (0, Ss.jsx)(FC, {
          item: Cs
        })
      })
    }

    function Yt(ss) {
      let {
        item: Cs,
        goldenNameKey: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)();
      return null !== ts ? (0, Ss.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: ks(ts)
      }) : (0, Ss.jsx)(aC, {
        item: Cs
      })
    }
    const dt = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function et(ss, Cs) {
      return ss.wz ? ss.ready ? "Ready" : Cs ? "Tracking" : "Accepted" : "New"
    }

    function Nt(ss) {
      return ss.needs.some((ss => {
        let [, Cs] = ss;
        return null !== Cs
      }))
    }

    function mt(ss) {
      let {
        order: Cs
      } = ss;
      const [ts, ks] = Cs.needs[0];
      return (0, Ss.jsx)(It, {
        item: ts,
        golden: null !== ks
      })
    }

    function jt(ss) {
      let {
        state: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)();
      return (0, Ss.jsx)("span", {
        className: fs()("GreenvilleBoardBadge GreenvilleFarmState", Cs),
        children: ts(dt[Cs])
      })
    }

    function sk(ss) {
      let {
        needs: Cs
      } = ss;
      return (0, Ss.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Cs.map((ss => {
          let [Cs, ts, ks, os] = ss;
          const Es = os >= ks;
          return (0, Ss.jsxs)("span", {
            className: fs()("GreenvilleFarmNeed", {
              Met: Es,
              Golden: null !== ts
            }),
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Ss.jsx)(It, {
                item: Cs,
                golden: null !== ts
              })
            }), (0, Ss.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Ss.jsx)(Yt, {
                item: Cs,
                goldenNameKey: ts
              })
            }), (0, Ss.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Es && "\u2713 ", Math.min(os, ks), "/", ks]
            })]
          }, `${Cs}|${ts}`)
        }))
      })
    }

    function Ck(ss) {
      let {
        order: Cs,
        inTile: ts = !1
      } = ss;
      const {
        t: ks
      } = (0, cs.F)();
      return (0, Ss.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Ss.jsx)(kt, {
          amount: Cs.gold,
          inTile: ts
        }), (0, Ss.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: ks("greenvilleGame:boardExpGain", {
            exp: Cs.exp
          })
        })]
      })
    }

    function tk(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), os = Cs.orders[Cs.selectedOrder], {
        slot: Es,
        nameKey: Ps,
        needs: Os,
        wz: zs,
        ready: hs
      } = os, ps = Es === Cs.tracked, xs = Pt(Es, zs, ts.accept), Ds = Os.reduce(((ss, Cs) => {
        let [, , ts, ks] = Cs;
        return ss + Math.max(0, ts - ks)
      }), 0);
      return (0, Ss.jsxs)(RC, {
        icon: (0, Ss.jsx)(mt, {
          order: os
        }),
        name: ks(Ps),
        badges: (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)(jt, {
            state: et(os, ps)
          }), Nt(os) && (0, Ss.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: ks("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Ss.jsx)(sk, {
          needs: Os
        }), (0, Ss.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:farmBoardReward")
            }), (0, Ss.jsx)("dd", {
              children: (0, Ss.jsx)(Ck, {
                order: os
              })
            })]
          })
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!zs && (0, Ss.jsx)(nC.c, {
            onClick: xs,
            children: ks("greenvilleGame:farmOrderAccept")
          }), zs && ps && (0, Ss.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Ss.jsx)(uC.c, {
              name: "crosshairs"
            }), ks("greenvilleGame:farmOrderTracking")]
          }), zs && !ps && (0, Ss.jsx)(nC.P, {
            onClick: () => {
              ts.track(Es)
            },
            children: ks("greenvilleGame:farmOrderTrack")
          }), zs && (0, Ss.jsx)(nC.h, {
            disabled: !hs,
            loading: Cs.delivering.includes(Es),
            onClick: () => {
              ts.deliver(Es)
            },
            children: ks("greenvilleGame:farmOrderDeliver")
          }), zs && !hs && (0, Ss.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ks("greenvilleGame:farmBoardMissing", {
              count: Ds
            })
          })]
        })]
      })
    }

    function kk(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)();
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(cC, {
          roomy: !0,
          children: Cs.orders.map((ss => (0, Ss.jsxs)(KC, {
            icon: (0, Ss.jsx)(mt, {
              order: ss
            }),
            name: ks(ss.nameKey),
            selected: ss.slot === Cs.selectedOrder,
            className: fs()("GreenvilleFarmBasket", {
              WantsGolden: Nt(ss)
            }),
            onSelect: () => {
              ts.selectOrder(ss.slot)
            },
            children: [(0, Ss.jsx)(jt, {
              state: et(ss, ss.slot === Cs.tracked)
            }), (0, Ss.jsx)(sk, {
              needs: ss.needs
            }), (0, Ss.jsx)(Ck, {
              order: ss,
              inTile: !0
            })]
          }, ss.slot)))
        }), (0, Ss.jsx)(tk, {
          view: Cs,
          controller: ts
        })]
      })
    }

    function Ek(ss) {
      let {
        line: Cs,
        selected: ts,
        onSelect: ks
      } = ss;
      const [os, Es, Ps, , Os] = Cs, zs = null !== Es;
      return (0, Ss.jsxs)(KC, {
        icon: (0, Ss.jsx)(It, {
          item: os,
          golden: zs
        }),
        name: (0, Ss.jsx)(Yt, {
          item: os,
          goldenNameKey: Es
        }),
        selected: ts,
        className: fs()("GreenvilleFarmCrate", {
          Golden: zs,
          Empty: 0 === Ps
        }),
        onSelect: ks,
        children: [zs && (0, Ss.jsx)(Jt, {}), Ps > 0 && (0, Ss.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Ps]
        }), (0, Ss.jsx)(kt, {
          amount: Os,
          inTile: !0
        })]
      })
    }

    function Pk(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), os = [...Cs.sellLines, ...Cs.goldenLines], Es = os.some((ss => bt(ss, !1) > 0)), Ps = os.some((ss => bt(ss, !0) > 0));
      return (0, Ss.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Ss.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: ks("greenvilleGame:farmBoardPrices")
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Ss.jsx)(nC.c, {
            disabled: !Es,
            onClick: ts.sellSpare,
            children: ks("greenvilleGame:farmStallSellSurplus")
          }), (0, Ss.jsx)(nC.H, {
            disabled: !Ps,
            onClick: ts.sellAll,
            children: ks("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Ok(ss) {
      let {
        line: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), [os, Es, Ps, Os, zs] = Cs, hs = null !== Es, ps = bt(Cs, !1);
      return (0, Ss.jsxs)(RC, {
        icon: (0, Ss.jsx)(It, {
          item: os,
          golden: hs
        }),
        name: (0, Ss.jsx)(Yt, {
          item: os,
          goldenNameKey: Es
        }),
        badges: hs && (0, Ss.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: ks("greenvilleGame:farmBoardGolden")
        }),
        children: [hs && (0, Ss.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: ks("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Ss.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:boardYouHave")
            }), (0, Ss.jsx)("dd", {
              children: Ps
            })]
          }), Os > 0 && (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:farmBoardKept")
            }), (0, Ss.jsx)("dd", {
              children: Os
            })]
          }), (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:farmBoardSpare")
            }), (0, Ss.jsx)("dd", {
              children: ps
            })]
          }), (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: ks("greenvilleGame:farmBoardPriceEach")
            }), (0, Ss.jsx)("dd", {
              children: (0, Ss.jsx)(kt, {
                amount: zs
              })
            })]
          })]
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [ps > 0 && (0, Ss.jsx)(nC.h, {
            onClick: () => {
              ts.sell(os, hs)
            },
            children: ks("greenvilleGame:farmBoardSell", {
              count: ps
            })
          }), 0 === Ps && (0, Ss.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ks("greenvilleGame:farmStallNothing")
          }), Ps > 0 && 0 === ps && (0, Ss.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ks("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function zk(ss) {
      let {
        view: Cs,
        produce: ts,
        controller: ks
      } = ss;
      const {
        t: os
      } = (0, cs.F)(), Es = ss => {
        const [Cs, os] = ss;
        return (0, Ss.jsx)(Ek, {
          line: ss,
          selected: ct(ss, ts),
          onSelect: () => {
            ks.selectProduce({
              item: Cs,
              golden: null !== os
            })
          }
        }, `${Cs}|${null!==os}`)
      };
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsxs)(cC, {
          children: [(0, Ss.jsx)(Pk, {
            view: Cs,
            controller: ks
          }), Cs.goldenLines.length > 0 && (0, Ss.jsxs)(Ss.Fragment, {
            children: [(0, Ss.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: os("greenvilleGame:farmBoardGoldenCrops")
            }), Cs.goldenLines.map(Es), (0, Ss.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Cs.sellLines.map(Es)]
        }), (0, Ss.jsx)(Ok, {
          line: Kt(Cs, ts),
          controller: ks
        })]
      })
    }

    function hk(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, ws.g)(Wt, Cs.getView()),
        {
          t: ks
        } = (0, cs.F)(),
        os = function(ss) {
          const {
            t: Cs
          } = (0, cs.F)();
          return "delivered" === ss.kind ? Cs("greenvilleGame:tillieDelivered", {
            order: Cs(ss.nameKey),
            gold: ss.gold
          }) : "sold" === ss.kind ? Cs("greenvilleGame:tillieSold", {
            count: ss.count,
            gold: ss.gold
          }) : Cs("greenvilleGame:tillieGreet")
        }(ts.line),
        Es = ts.selectedProduce;
      if (null === Es) return null;
      const Ps = function(ss) {
        return ss.orders.filter((ss => ss.wz && ss.ready)).length
      }(ts);
      return (0, Ss.jsxs)(BC, {
        open: ts.open,
        onDismiss: Cs.dismiss,
        title: ks("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Ss.jsx)(Et, {
          children: (0, Ss.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: ks("greenvilleGame:farmBoardLevel", {
              level: ts.level
            })
          })
        }),
        tabs: (0, Ss.jsx)(bC, {
          tabs: [{
            id: "orders",
            label: ks("greenvilleGame:farmBoardOrdersTab"),
            badge: Ps > 0 && (0, Ss.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: ks("greenvilleGame:farmBoardReadyCount", {
                count: Ps
              })
            })
          }, {
            id: "stall",
            label: ks("greenvilleGame:farmBoardStallTab")
          }],
          selected: ts.tab,
          onSelect: Cs.selectTab
        }),
        status: {
          speaker: ks("greenvilleGame:farmTillieName"),
          line: os
        },
        children: ["orders" === ts.tab && (0, Ss.jsx)(kk, {
          view: ts,
          controller: Cs
        }), "stall" === ts.tab && (0, Ss.jsx)(zk, {
          view: ts,
          produce: Es,
          controller: Cs
        })]
      })
    }
    var pk = ts(41617);

    function xk(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(it, null);
      const {
        t: ts
      } = (0, cs.F)(), ks = Cs.getTracker();
      return null === ks ? null : (0, Ss.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Ss.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ts(ks.nameKey)
        }), (0, Ss.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: ks.needs.map((ss => {
            let [Cs, ks, os, Es] = ss;
            return (0, Ss.jsxs)("li", {
              className: fs()("GreenvilleTrackerRow", {
                Done: Es >= os,
                Golden: null !== ks
              }),
              children: [(0, Ss.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Ss.jsx)(Ts.c, {
                  itemName: Cs,
                  amount: 0
                })
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === ks ? (0, pk.h)(ts, Cs) : ts(ks)
              }), (0, Ss.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Es, os), "/", os]
              })]
            }, `${Cs}|${ks}`)
          }))
        }), ks.ready && (0, Ss.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: ts("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Dk = "greenvillePlaceView",
      qk = "greenvilleMoodView";
    class fk {
      constructor(ss, Cs) {
        this.publishPlace = ss, this.publishMood = Cs, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      sD(ss) {
        const Cs = performance.now();
        switch (ss[0]) {
          case "hudMood": {
            const [, ts, ks, os, Es, Ps, Os] = ss;
            return this.mood = {
              energy: ts,
              earningsPercent: ks,
              breakEvenEnergy: os,
              restedEndsAt: Es > 0 ? Cs + Es : 0,
              adBoosted: Ps,
              luckPercent: Os
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Cs, ts, ks] = ss;
            this.place = {
              kind: Cs,
              place: ts,
              levels: ks
            };
            break
          }
          case "hudJob": {
            const [Cs, ts, ks, os, Es, Ps, Os, zs, hs] = ss;
            this.place = {
              kind: Cs,
              place: ts,
              job: ks,
              level: os,
              expInto: Es,
              expNeeded: Ps,
              status: null === Os ? null : Hk(Os),
              next: null === zs ? null : {
                item: zs[0],
                nameKey: zs[1],
                level: zs[2]
              },
              stats: hs.map((ss => {
                let [Cs, ts, ks, os] = ss;
                return {
                  stat: Cs,
                  value: ts,
                  max: ks,
                  boosted: os
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [ts, ks, os, Es, Ps, Os, zs, hs, ps] = ss;
            this.place = {
              kind: ts,
              houseName: ks,
              ownerName: os,
              isOwner: Es,
              visitorsAllowed: Ps,
              pvp: Os,
              parkour: zs,
              runStartedAt: hs < 0 ? null : this.getRunStart(Cs - hs),
              bestTimes: ps.map((ss => {
                let [Cs, ts] = ss;
                return {
                  playerName: Cs,
                  seconds: ts
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Cs, ts, ks] = ss;
            this.place = {
              kind: Cs,
              eliminations: ts,
              wins: ks
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ss) {
        var Cs;
        const ts = "hudHome" === (null === (Cs = this.place) || void 0 === Cs ? void 0 : Cs.kind) ? this.place.runStartedAt : null;
        return null !== ts && Math.abs(ts - ss) < 500 ? ts : ss
      }
    }

    function Hk(ss) {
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
    var Tk = ts(5334),
      Mk = ts(1334),
      wk = ts(1182),
      Xk = ts(39702),
      Ak = ts(1469),
      Sk = ts(831);
    const uk = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"e":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      nk = Sk.f.Zx,
      vk = 1e3 * nk,
      lk = nk,
      Vk = lk + 2 * nk,
      Gk = 4 * Vk + lk;

    function ak(ss, Cs, ts) {
      return Cs >= ss.x0 && Cs <= ss.x1 && ts >= ss.z0 && ts <= ss.z1
    }
    const Fk = uk.e,
      Bk = Object.fromEntries(Object.entries(uk.c).map((ss => {
        let [Cs, {
          name: ts
        }] = ss;
        return [Cs, ts]
      })));

    function bk(ss, Cs) {
      return [vk + lk + ss * Vk, vk + lk + Cs * Vk]
    }

    function ck() {
      const ss = [];
      Fk.forEach(((Cs, ts) => {
        Cs.forEach(((Cs, ks) => {
          if ("residential" !== Cs.kind) return;
          const [os, Es] = bk(ks, ts);
          for (const [ts, Ps, Os] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ss.push({
            chunk: [os / nk + ts, 0, Es / nk + Ps],
            facing: Os,
            neighbourhood: Cs.name
          })
        }))
      }));
      const Cs = vk + Gk / 2,
        ts = ss => {
          let {
            chunk: ts
          } = ss;
          return Math.hypot(ts[0] * nk + nk / 2 - Cs, ts[2] * nk + nk / 2 - Cs)
        };
      return ss.sort(((ss, Cs) => ts(ss) - ts(Cs)))
    }
    const Kk = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Rk = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Lk(ss, Cs) {
      switch (Cs) {
        case "quarry":
          return Bk.quarry;
        case "demolitionYard":
          return Bk.industry;
        case "marketStreet":
          return Bk.market;
        case "farm":
          return Bk.farm;
        case "lumberMill":
          return Bk.lumberMill;
        case "supermarket":
          return ss("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ss(`greenvilleGame:${Cs}`)
      }
    }

    function gk(ss) {
      let {
        controller: Cs,
        children: ts
      } = ss;
      (0, ws.g)(Dk, null);
      const [ks, Es] = (0, os.useState)(null), [Ps, Os] = (0, os.useState)(null);
      (0, Tk.i)(Ps, ".RightElements"),
      function(ss) {
        const Cs = (0, Xk.d)(Hs.s),
          ts = (0, wk.r)(Mk.h);
        (0, os.useLayoutEffect)((() => {
          if (!ss || null === Cs || !ts) return;
          const ks = new ResizeObserver((() => {
            ss.style.setProperty("--greenville-top-bar-below", `${Math.ceil(Cs-ss.getBoundingClientRect().top)}px`)
          }));
          return ks.observe(ss, {
            box: "border-box"
          }), () => {
            ks.disconnect(), ss.style.removeProperty("--greenville-top-bar-below")
          }
        }), [ss, Cs, ts])
      }(ks);
      const zs = Cs.getPlace(),
        hs = "hudTown" === (null === zs || void 0 === zs ? void 0 : zs.kind) ? zs : null;
      return (0, Ss.jsx)(Hs.d, {
        placement: "topRight",
        children: (0, Ss.jsx)("div", {
          ref: Es,
          className: "GreenvilleHudColumn",
          children: (0, Ss.jsxs)("div", {
            ref: Os,
            className: "GreenvilleHudColumnStack",
            children: [ts, hs && (0, Ss.jsx)(yk, {
              levels: hs.levels
            }), "hudJob" === (null === zs || void 0 === zs ? void 0 : zs.kind) && (0, Ss.jsx)(Wk, {
              job: zs
            }), "hudHome" === (null === zs || void 0 === zs ? void 0 : zs.kind) && zs.bestTimes.length > 0 && (0, Ss.jsx)(ik, {
              home: zs
            }), "hudSpleef" === (null === zs || void 0 === zs ? void 0 : zs.kind) && (0, Ss.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, Ss.jsx)(Uk, {
                rows: [
                  ["greenvilleGame:spleefEliminations", zs.eliminations],
                  ["greenvilleGame:spleefWins", zs.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Uk(ss) {
      let {
        rows: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)();
      return (0, Ss.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Cs.map((ss => {
          let [Cs, ks] = ss;
          return (0, Ss.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: ts(Cs)
            }), (0, Ss.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, tC.i)(ks)
            })]
          }, Cs)
        }))
      })
    }

    function yk(ss) {
      let {
        levels: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)();
      return (0, Ss.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Ss.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ts("greenvilleGame:jobs")
        }), (0, Ss.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: ks.map(((ss, ks) => {
            const os = Cs[ks],
              Es = ts(`greenvilleGame:${ss}`);
            return (0, Ss.jsxs)("li", {
              className: fs()("GreenvilleJobsStripJob", {
                Max: os >= 50
              }),
              "aria-label": ts("greenvilleGame:jobLevel", {
                job: Es,
                level: os
              }),
              children: [(0, Ss.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Ss.jsx)(Ts.c, {
                  itemName: Kk[ss],
                  amount: 0
                })
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Es
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: ts("greenvilleGame:levelShort", {
                  level: os
                })
              })]
            }, ss)
          }))
        })]
      })
    }

    function Wk(ss) {
      let {
        job: {
          stats: Cs,
          next: ts
        }
      } = ss;
      const {
        t: ks
      } = (0, cs.F)();
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [Cs.length > 0 && (0, Ss.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, Ss.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Cs.map((ss => {
              let {
                stat: Cs,
                value: ts,
                max: os,
                boosted: Es
              } = ss;
              return (0, Ss.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Ss.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: ks(Rk[Cs])
                }), (0, Ss.jsxs)("span", {
                  className: fs()("GreenvilleTrackerValue", {
                    Boosted: Es
                  }),
                  children: [(0, tC.i)(ts), null !== os && `/${(0,tC.i)(os)}`]
                })]
              }, Cs)
            }))
          })
        }), null !== ts && (0, Ss.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Ss.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: ks("greenvilleGame:nextUnlock")
          }), (0, Ss.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Ss.jsx)(Ts.c, {
                itemName: ts.item,
                amount: 0
              })
            }), (0, Ss.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Ss.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: ks(ts.nameKey)
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: ks("greenvilleGame:unlockAtLevel", {
                  level: ts.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function ik(ss) {
      let {
        home: Cs
      } = ss;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, cs.F)(), os = (0, tt.g)("hiddenPlayerNames");
      return (0, Ss.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Ss.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Ss.jsx)(uC.c, {
            name: "trophy"
          }), ts("greenvilleGame:parkourBestTimes")]
        }), (0, Ss.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Cs.bestTimes.slice(0, 3).map(((ss, Cs) => {
            let {
              playerName: Es,
              seconds: Ps
            } = ss;
            return (0, Ss.jsxs)("li", {
              className: fs()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Cs
              }),
              children: [(0, Ss.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Cs + 1
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Ak.e)(Es, os)
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: ts("greenvilleGame:parkourTime", {
                  seconds: Ps.toLocaleString(ks.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Cs}|${Es}`)
          }))
        })]
      })
    }
    const rk = "greenvilleLevelUpsView";
    class Zk {
      constructor(ss) {
        this.publishReveals = ss, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ss => {
          var Cs, ts;
          this.dispose(), this.heldAfterToken = null !== (Cs = null === (ts = this.reveals[0]) || void 0 === ts ? void 0 : ts.token) && void 0 !== Cs ? Cs : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ss)
        }, this.celebrate = (ss, Cs) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ss,
            gold: Cs,
            token: ++this.token
          }])
        }, this.revealed = ss => {
          this.setReveals(this.reveals.filter((Cs => Cs.token !== ss)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ss => ss.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      sD(ss) {
        const [Cs, ts, ks] = ss;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Cs,
          level: ts,
          unlocks: ks.map((ss => {
            let [Cs, ts, ks] = ss;
            return {
              item: Cs,
              nameKey: ts,
              level: ks
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ss) {
        this.reveals = ss, this.publishReveals(this.getReveals())
      }
    }
    const Qk = [{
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
      Jk = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Ik = Array.from({
        length: 16
      }, ((ss, Cs) => ({
        "--angle": 360 * Cs / 16 + Cs % 3 * 7 + "deg",
        "--distance": 5 + Cs % 4 * 1.2 + "rem",
        "--delay": Cs % 5 * 30 + "ms"
      })));

    function Yk(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(rk, null);
      const ts = Cs.getReveals();
      return 0 === ts.length ? null : (0, Fs.createPortal)((0, Ss.jsx)(dk, {
        reveal: ts[0],
        onDone: Cs.revealed
      }, ts[0].token), document.body)
    }

    function dk(ss) {
      let {
        reveal: Cs,
        onDone: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), Es = (0, os.useRef)(null), Ps = "levelUp" === Cs.kind ? Cs.unlocks : [], Os = 0 === Ps.length ? 2600 : 4200;
      return (0, os.useLayoutEffect)((() => {
        const ss = document.querySelector(".GreenvilleTopBar");
        ss && Es.current.style.setProperty("--top-bar-bottom", `${ss.getBoundingClientRect().bottom}px`)
      }), []), (0, os.useEffect)((() => {
        const ss = Es.current.animate(Qk, {
          duration: Os,
          fill: "both"
        });
        return ss.onfinish = () => {
          ts(Cs.token)
        }, () => {
          ss.onfinish = null, ss.cancel()
        }
      }), [Cs, Os, ts]), (0, Ss.jsxs)("div", {
        ref: Es,
        className: fs()("GreenvilleLevelUpReveal", {
          Plain: 0 === Ps.length
        }),
        style: {
          "--reveal-ms": `${Os}ms`,
          "--unlock-count": Ps.length
        },
        role: "status",
        children: [Ps.length > 0 && (0, Ss.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Ss.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Ss.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Ss.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Ss.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Ik.map(((ss, Cs) => (0, Ss.jsx)("span", {
                style: ss
              }, Cs)))
            }), (0, Ss.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Ps.map((ss => (0, Ss.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Ss.jsx)(Ts.c, {
                  itemName: ss.item,
                  amount: 0
                })
              }, `${ss.level}|${ss.nameKey}`)))
            })]
          })
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Cs.kind && (0, Ss.jsx)(ek, {
            levelUp: Cs
          }), "celebration" === Cs.kind && (0, Ss.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: ks(Jk[Cs.celebration], {
              gold: (0, tC.i)(Cs.gold)
            })
          })]
        })]
      })
    }

    function ek(ss) {
      let {
        levelUp: {
          job: Cs,
          level: ts,
          unlocks: ks
        }
      } = ss;
      const {
        t: os
      } = (0, cs.F)(), Es = os(`greenvilleGame:${Cs}`);
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [ks.length > 0 && (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: os("greenvilleGame:levelUpUnlockHeading", {
              job: Es,
              level: 1 === ks.length ? ks[0].level : ts
            })
          }), (0, Ss.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: ks.map((ss => (0, Ss.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: os(ss.nameKey)
            }, `${ss.level}|${ss.nameKey}`)))
          })]
        }), 0 === ks.length && (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: os("greenvilleGame:levelUpHeading")
          }), (0, Ss.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: os("greenvilleGame:jobLevel", {
              job: Es,
              level: ts
            })
          })]
        })]
      })
    }
    const Nk = "greenvilleMarketView";

    function mk(ss) {
      return ss.map((ss => {
        let [Cs, ts, ks, os, Es, Ps] = ss;
        return {
          key: `${Cs}|${ts}|${ks}|${os}|${Es}`,
          icon: Cs,
          target: [ts, ks, os],
          item: Es,
          label: Ps
        }
      }))
    }

    function jk(ss, Cs) {
      return Cs > 0 ? ss + Cs : 0
    }
    class so {
      constructor(ss) {
        this.vx = ss, this.view = null
      }
      getView() {
        return this.view
      }
      sD(ss) {
        const Cs = performance.now();
        switch (ss[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [ts, ks, os, Es, Ps, Os] = ss;
            this.view = {
              job: {
                kind: ts,
                goods: ks,
                shelves: Es,
                speedyEndsAt: jk(Cs, Ps),
                onTimeEndsAt: jk(Cs, Os)
              },
              waypoints: mk(os)
            };
            break
          }
          case "marketStock": {
            const [ts, ks, os, Es, Ps] = ss;
            this.view = {
              job: {
                kind: ts,
                goods: ks,
                shelves: [],
                speedyEndsAt: jk(Cs, Es),
                onTimeEndsAt: jk(Cs, Ps)
              },
              waypoints: mk(os)
            };
            break
          }
          case "marketDeliver": {
            const [ts, ks, os, Es, Ps, Os] = ss;
            this.view = {
              job: {
                kind: ts,
                parcelsLeft: ks,
                delivered: os,
                gold: Es,
                endsAt: Cs + Os
              },
              waypoints: mk(Ps)
            };
            break
          }
        }
        this.vx(this.view)
      }
    }
    var Co = ts(39738);
    const to = [{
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

    function ko(ss) {
      var Cs;
      let {
        controller: ts
      } = ss;
      (0, ws.g)(Nk, null);
      const ks = null === (Cs = ts.getView()) || void 0 === Cs ? void 0 : Cs.job;
      return "marketDeliver" !== (null === ks || void 0 === ks ? void 0 : ks.kind) ? null : (0, Ss.jsx)(Hs.d, {
        placement: "topCentre",
        children: (0, Ss.jsx)(oo, {
          endsAt: ks.endsAt,
          delivered: ks.delivered
        })
      })
    }

    function oo(ss) {
      let {
        endsAt: Cs,
        delivered: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), Es = (0, Co.l)(Cs), Ps = (0, os.useRef)(null), Os = (0, os.useRef)(null), zs = (0, os.useRef)({
        endsAt: Cs,
        delivered: ts
      }), [hs, xs] = (0, os.useState)(null);
      return (0, os.useLayoutEffect)((() => {
        const ss = ts > zs.current.delivered ? Math.round((Cs - zs.current.endsAt) / 1e3) : 0;
        var ks;
        (zs.current = {
          endsAt: Cs,
          delivered: ts
        }, ss <= 0) || (xs((Cs => {
          var ts;
          return {
            seconds: ss,
            token: (null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.token) && void 0 !== ts ? ts : 0) + 1
          }
        })), (0, ps.b)() || (null === (ks = Os.current) || void 0 === ks || ks.cancel(), Os.current = Ps.current.animate(to, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Cs, ts]), (0, os.useEffect)((() => () => {
        var ss;
        null === (ss = Os.current) || void 0 === ss || ss.cancel()
      }), []), (0, Ss.jsxs)("div", {
        className: fs()("GreenvilleMarketCountdown Market", {
          Urgent: Es < 10
        }),
        role: "timer",
        children: [(0, Ss.jsx)("div", {
          ref: Ps,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, Co.e)(Es)
        }), null !== hs && (0, Ss.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            xs(null)
          },
          children: ks("greenvilleGame:marketCountdownAdded", {
            seconds: hs.seconds
          })
        }, hs.token)]
      })
    }

    function Eo(ss) {
      var Cs;
      let {
        controller: ts
      } = ss;
      (0, ws.g)(Nk, null);
      const ks = null === (Cs = ts.getView()) || void 0 === Cs ? void 0 : Cs.job;
      return ks ? (0, Ss.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === ks.kind && (0, Ss.jsx)(zo, {
          shift: ks
        }), "marketDeliver" !== ks.kind && (0, Ss.jsx)(Po, {
          task: ks
        })]
      }) : null
    }

    function Po(ss) {
      let {
        task: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)(), ks = "marketPick" === Cs.kind && Cs.goods.every((ss => {
        let [, Cs] = ss;
        return 0 === Cs
      }));
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ts("marketPick" === Cs.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Ss.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Cs.goods.map((ss => {
            let [Cs, ks, os] = ss;
            return (0, Ss.jsxs)("li", {
              className: fs()("GreenvilleTrackerRow", {
                Done: 0 === ks
              }),
              children: [(0, Ss.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Ss.jsx)(Ts.c, {
                  itemName: Cs,
                  amount: 0
                })
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, pk.h)(ts, Cs)
              }), (0, Ss.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [os - ks, "/", os]
              })]
            }, Cs)
          }))
        }), ks && (0, Ss.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: ts("greenvilleGame:marketPanelReturn")
        }), (0, Ss.jsx)(Oo, {
          speedyEndsAt: Cs.speedyEndsAt,
          onTimeEndsAt: Cs.onTimeEndsAt
        })]
      })
    }

    function Oo(ss) {
      let {
        speedyEndsAt: Cs,
        onTimeEndsAt: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), os = (0, Co.l)(Cs), Es = (0, Co.l)(ts);
      return os > 0 ? (0, Ss.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: ks("greenvilleGame:marketPanelSpeedy", {
          seconds: os
        })
      }) : Es > 0 ? (0, Ss.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: ks("greenvilleGame:marketPanelOnTime", {
          seconds: Es
        })
      }) : null
    }

    function zo(ss) {
      let {
        shift: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)();
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ts("greenvilleGame:marketPanelDeliveries")
        }), (0, Ss.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Ss.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: ts("greenvilleGame:marketPanelParcels")
            }), (0, Ss.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Cs.parcelsLeft
            })]
          }), (0, Ss.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: ts("greenvilleGame:marketPanelDelivered")
            }), (0, Ss.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Cs.delivered
            })]
          }), (0, Ss.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: ts("greenvilleGame:marketPanelEarned")
            }), (0, Ss.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Ss.jsx)(Ts.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Ss.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, tC.i)(Cs.gold)
            })]
          })]
        }), 0 === Cs.parcelsLeft && (0, Ss.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: ts("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var ho = ts(41655);
    const po = [1, .8, .2],
      xo = .02,
      Do = [];
    class qo {
      constructor(ss, Cs) {
        this.api = ss, this.market = Cs, this.shelves = Do, this.goods = new Map
      }
      frame() {
        var ss;
        const Cs = null === (ss = this.market.getView()) || void 0 === ss ? void 0 : ss.job,
          ts = "marketPick" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) ? Cs.shelves : Do;
        if (ts !== this.shelves) {
          this.shelves = ts;
          for (const [ss, Cs] of this.goods) {
            ts.some((Cs => {
              let [ts] = Cs;
              return ts === ss
            })) || (this.disposeMeshes(Cs), this.goods.delete(ss))
          }
          for (const [ss, Cs] of ts) this.goods.has(ss) || this.goods.set(ss, [this.buildMesh(Cs, !1), this.buildMesh(Cs, !0)])
        }
      }
      dispose() {
        for (const ss of this.goods.values()) this.disposeMeshes(ss);
        this.goods.clear(), this.shelves = Do
      }
      buildMesh(ss, Cs) {
        const ts = [ss[0], ss[1], ss[2]],
          ks = [],
          os = [];
        for (let Es = 0; Es < ss.length; Es += 6) {
          const Ps = [ss[Es] - ts[0] - xo, ss[Es + 1] - ts[1] - xo, ss[Es + 2] - ts[2] - xo],
            Os = [ss[Es + 3] - ts[0] + xo, ss[Es + 4] - ts[1] + xo, ss[Es + 5] - ts[2] + xo],
            zs = [Os[0] - Ps[0], Os[1] - Ps[1], Os[2] - Ps[2]],
            hs = [(Ps[0] + Os[0]) / 2, (Ps[1] + Os[1]) / 2, (Ps[2] + Os[2]) / 2];
          Cs ? (0, ho.b)(ks, os, hs, zs, .06) : (0, ho.h)(ks, os, hs, zs)
        }
        return this.api.createGameMesh({
          positions: ks,
          indices: os
        }, {
          rgb: po,
          alpha: Cs ? .85 : .14
        }, ts)
      }
      disposeMeshes(ss) {
        for (const Cs of ss) this.api.disposeGameMesh(Cs)
      }
    }
    const fo = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      Ho = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function To(ss) {
      let {
        market: Cs,
        markers: ts
      } = ss;
      (0, ws.g)(Nk, null);
      const ks = Cs.getView();
      if (null === ks || void 0 === ks || !ks.waypoints.length) return null;
      const {
        job: os,
        waypoints: Es
      } = ks, Ps = "marketDeliver" === os.kind ? [] : os.goods;
      return (0, Ss.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Es.map((ss => {
          var Cs, ks;
          return (0, Ss.jsx)(Mo, {
            waypoint: ss,
            left: null !== (Cs = null === (ks = Ps.find((Cs => {
              let [ts] = Cs;
              return ts === ss.item
            }))) || void 0 === ks ? void 0 : ks[1]) && void 0 !== Cs ? Cs : null,
            bind: ts.waypoints.bindMarker(ss.key)
          }, ss.key)
        }))
      })
    }

    function Mo(ss) {
      let {
        waypoint: {
          icon: Cs,
          item: ts,
          label: ks
        },
        left: os,
        bind: Es
      } = ss;
      return (0, Ss.jsxs)(wo, {
        bind: Es,
        look: Ho[Cs],
        label: ks,
        children: [null !== ts && (0, Ss.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Ss.jsx)(Ts.c, {
            itemName: ts,
            amount: 0
          })
        }), null !== os && (0, Ss.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", os]
        }), null === ts && (0, Ss.jsx)(uC.c, {
          name: fo[Cs]
        })]
      })
    }

    function wo(ss) {
      let {
        bind: Cs,
        look: ts,
        label: ks,
        extra: os,
        children: Es
      } = ss;
      return (0, Ss.jsxs)("div", {
        ref: Cs,
        className: fs()("GreenvilleMarketWaypoint", {
          House: "house" === ts,
          Shelf: "shelf" === ts
        }),
        children: ["house" === ts && (0, Ss.jsx)(Xo, {}), (0, Ss.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Es
        }), os, (0, Ss.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== ks && (0, Ss.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: ks
          }), (0, Ss.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Xo() {
      const ss = (0, os.useRef)(null);
      return (0, Qt.c)(ss), (0, Ss.jsx)("span", {
        ref: ss,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Ao = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class So {
      constructor(ss) {
        this.market = ss, this.waypoints = new hs.c(Ao, "greenvilleGame:marketDistance")
      }
      frame(ss, Cs) {
        this.waypoints.setRender(ss);
        const ts = this.market.getView();
        if (ts && this.waypoints.hasMarkers())
          for (const {
              key: ks,
              icon: os,
              target: Es
            }
            of ts.waypoints) {
            const [ss, Ps, Os] = Es;
            if (this.waypoints.update(ks, ss, Ps + 1, Os, Cs), "marketShelf" === os && "marketPick" === ts.job.kind) {
              const ts = null !== Cs && Math.hypot(ss - Cs[0], Os - Cs[2]) < 6;
              this.waypoints.toggleClass(ks, "Near", ts)
            }
          }
      }
    }
    const uo = "greenvilleMapView",
      no = {
        open: !1
      };
    class vo extends wC {
      constructor(ss, Cs, ts) {
        super(no, ss, Cs), this.nav = ts, this.open = () => {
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
    var Vo = ts(41828),
      Go = ts(41818);
    const ao = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Fo(ss, Cs) {
      return Cs.map(((Cs, ts) => {
        const ks = Cs.lastIndexOf(" "),
          os = Cs.slice(ks + 1);
        let Es = ao[os];
        return void 0 === Es && (console.warn(`Greenville street "${Cs}" has no suffix abbreviation`), Es = os), {
          axis: ss,
          line: ts,
          name: Cs,
          shortName: Cs.slice(0, ks),
          suffix: Es
        }
      }))
    }
    const Bo = {
        eastWest: Fo("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Fo("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      bo = {
        kind: "outside"
      };

    function co(ss, Cs, ts) {
      return 100 * (ss + 1) + Cs + (ts ? 1 : 0)
    }

    function Ko(ss, Cs, ts, ks) {
      return {
        x0: vk + ss,
        z0: vk + Cs,
        x1: vk + ss + ts - 1,
        z1: vk + Cs + ks - 1
      }
    }
    let Ro = null;

    function Lo(ss, Cs, ts, ks) {
      if (ks && "outside" !== ks.kind) {
        const {
          box: ts
        } = ks;
        if (!ak(ts, ss, Cs) && ak({
            x0: ts.x0 - 2,
            z0: ts.z0 - 2,
            x1: ts.x1 + 2,
            z1: ts.z1 + 2
          }, ss, Cs)) return ks
      }
      return function(ss, Cs, ts) {
        const {
          eastWest: ks,
          northSouth: os
        } = Bo;
        switch (ss.kind) {
          case "outside":
            return bo;
          case "street": {
            const Cs = ss.segment * Vk + lk,
              ts = ss.line * Vk;
            return {
              kind: "street",
              box: "eastWest" === ss.axis ? Ko(Cs, ts, Vk - lk, lk) : Ko(ts, Cs, lk, Vk - lk),
              street: Bo[ss.axis][ss.line],
              block: 100 * (ss.segment + 1)
            }
          }
          case "junction": {
            const Es = Ko(ss.column * Vk, ss.row * Vk, lk, lk),
              Ps = [ks[ss.row], os[ss.column]],
              Os = "street" === (null === ts || void 0 === ts ? void 0 : ts.kind) ? ts.street : "junction" === (null === ts || void 0 === ts ? void 0 : ts.kind) ? ts.along : null,
              zs = Os && Ps.includes(Os) ? Os : Math.abs(Math.sin(Cs)) > Math.abs(Math.cos(Cs)) ? Ps[0] : Ps[1];
            return {
              kind: "junction",
              box: Es,
              along: zs,
              cross: zs === Ps[0] ? Ps[1] : Ps[0]
            }
          }
          case "plot": {
            const Cs = ss.column * Vk + lk + ss.dx * lk,
              ts = ss.row * Vk + lk + ss.dz * lk,
              os = 0 === ss.dz;
            return {
              kind: "plot",
              box: Ko(Cs, ts, lk, lk),
              plotId: (Es = (vk + Cs) / lk, Ps = (vk + ts) / lk, Ro || (Ro = new Map(ck().map(((ss, Cs) => {
                let {
                  chunk: ts
                } = ss;
                return [`${ts[0]},${ts[2]}`, Cs + 1]
              })))), Ro.get(`${Es},${Ps}`)),
              number: co(ss.column, 0 === ss.dx ? 30 : 70, os),
              street: ks[os ? ss.row : ss.row + 1],
              neighbourhood: ss.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Cs,
              row: ts,
              district: os
            } = ss;
            return {
              kind: "tile",
              box: Ko(Cs * Vk + lk, ts * Vk + lk, Vk - lk, Vk - lk),
              district: os,
              number: co(Cs, 50, !0),
              street: ks[ts]
            }
          }
        }
        var Es, Ps
      }(function(ss, Cs) {
        const ts = ss - vk,
          ks = Cs - vk;
        if (ts < 0 || ks < 0 || ts >= Gk || ks >= Gk) return {
          kind: "outside"
        };
        const os = Math.floor(ts / Vk),
          Es = Math.floor(ks / Vk),
          Ps = ts - os * Vk - lk,
          Os = ks - Es * Vk - lk;
        if (Ps < 0 && Os < 0) return {
          kind: "junction",
          column: os,
          row: Es
        };
        if (Os < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Es,
          segment: os
        };
        if (Ps < 0) return {
          kind: "street",
          axis: "northSouth",
          line: os,
          segment: Es
        };
        const zs = Fk[Es][os];
        return "residential" === zs.kind ? {
          kind: "plot",
          column: os,
          row: Es,
          dx: Math.floor(Ps / lk),
          dz: Math.floor(Os / lk),
          neighbourhood: zs.name
        } : {
          kind: "tile",
          column: os,
          row: Es,
          district: zs.district
        }
      }(ss, Cs), ts, ks)
    }

    function go(ss) {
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
    const Uo = Sk.f.Zx,
      yo = {
        origin: vk,
        size: Gk,
        Zk: -2 * Uo,
        Qk: 4 * Uo
      },
      Wo = new Set(["quarry", "industry"]);
    const io = {
        origin: 1562 * Uo,
        size: 13 * Uo,
        Zk: 0,
        Qk: 5 * Uo
      },
      ro = ts.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Zo = ts(41718),
      Qo = ts(41826),
      Jo = ts(42764),
      Io = ts(42761),
      Yo = ts(857);
    const eo = Sk.f.Zx;
    class No {
      constructor(ss, Cs, ts) {
        this.api = ss, this.map = Cs, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(eo, eo), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Nf = !1, this.ids = new Uint16Array(eo * eo), this.tops = new Int32Array(eo * eo), this.edgeIds = new Uint16Array(eo), this.edgeTops = new Int32Array(eo), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ss => {
          this.cancelIdle = null;
          let Cs = !1;
          const ts = performance.now();
          let ks = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const os of this.order) {
              if (!this.readVersions(os)) continue;
              const Es = !ss.didTimeout && ss.timeRemaining() < 2;
              if (!ks && (Es || performance.now() - ts > 6)) {
                Cs = !0;
                break
              }
              ks = !1, this.versions.set(this.current, os * this.layers), this.paint(os % this.columns, Math.floor(os / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Cs ? 0 : 500)
        };
        const {
          origin: ks,
          size: os,
          Zk: Es,
          Qk: Ps
        } = Cs.area;
        this.columns = os / eo, this.lowestLayer = Es / eo, this.layers = (Ps - Es) / eo, this.plots = new Set(ts.map((ss => {
          let {
            chunkX: Cs,
            chunkZ: ts
          } = ss;
          return ts * this.columns + Cs
        }))), this.heights = new Int32Array(os * os).fill(Jo.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = os, this.canvas.height = os, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== ts.length ? (this.focusOn(ks + os / 2, ks + os / 2), Promise.all([(0, Io.d)(), this.drawBakedMap()]).then((ss => {
          let [Cs] = ss;
          this.colours = {
            lookup: Cs,
            drawn: Cs.getDrawnIds()
          }
        }), (ss => {
          console.error("Greenville map: block colours failed to load", ss)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ss) {
        this.host = ss, null === ss || void 0 === ss || ss.replaceChildren(this.canvas)
      }
      focusOn(ss, Cs) {
        const {
          columns: ts
        } = this, {
          origin: ks
        } = this.map.area, os = Math.min(ts - 1, Math.max(0, Math.floor((ss - ks) / eo))), Es = Math.min(ts - 1, Math.max(0, Math.floor((Cs - ks) / eo)));
        os === this.focus.column && Es === this.focus.row || (this.focus = {
          column: os,
          row: Es
        }, this.order = [...this.plots].sort(((ss, Cs) => Math.hypot(ss % ts - os, Math.floor(ss / ts) - Es) - Math.hypot(Cs % ts - os, Math.floor(Cs / ts) - Es))))
      }
      forget(ss, Cs) {
        const ts = Cs * this.columns + ss;
        this.stale[ts] = 1, this.versions.fill(NaN, ts * this.layers, (ts + 1) * this.layers)
      }
      dispose() {
        var ss, Cs;
        null !== this.timer && clearTimeout(this.timer), null === (ss = this.cancelIdle) || void 0 === ss || ss.call(this), this.host = null, this.Nf = !0, null === (Cs = this.baked) || void 0 === Cs || Cs.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ss = await fetch(this.map.imageUrl);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          const Cs = await createImageBitmap(await ss.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Nf) return void Cs.close();
          this.baked = Cs, this.context.drawImage(Cs, 0, 0)
        } catch (ss) {
          console.error("Greenville map: the baked map failed to load", ss)
        }
      }
      schedule(ss) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Yo.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), ss)
      }
      readVersions(ss) {
        const {
          origin: Cs
        } = this.map.area, ts = Cs / eo + ss % this.columns, ks = Cs / eo + Math.floor(ss / this.columns);
        let os = !1;
        for (let Ps = 0; Ps < this.layers; Ps++) {
          var Es;
          const Cs = null !== (Es = this.api.getChunkVersion(ts, this.lowestLayer + Ps, ks)) && void 0 !== Es ? Es : 0;
          this.current[Ps] = Cs, os ||= Cs !== this.versions[ss * this.layers + Ps]
        }
        return os
      }
      repaintIfPainted(ss, Cs) {
        const ts = Cs * this.columns + ss;
        ss < this.columns && Cs < this.columns && 1 === this.painted[ts] && this.versions.fill(NaN, ts * this.layers, (ts + 1) * this.layers)
      }
      storeHeights(ss, Cs) {
        const {
          size: ts
        } = this.map.area;
        let ks = !1,
          os = !1;
        for (let Es = 0; Es < this.ids.length; Es++) {
          const Ps = Es % eo,
            Os = Math.floor(Es / eo),
            zs = (Cs * eo + Os) * ts + ss * eo + Ps,
            hs = 0 === this.ids[Es] ? Jo.f : this.tops[Es];
          this.heights[zs] !== hs && (ks ||= Ps === eo - 1, os ||= Os === eo - 1, this.heights[zs] = hs)
        }
        ks && this.repaintIfPainted(ss + 1, Cs), os && this.repaintIfPainted(ss, Cs + 1)
      }
      readEdgeHeights(ss, Cs, ts, ks, os) {
        const {
          origin: Es,
          size: Ps,
          Zk: Os,
          Qk: zs
        } = this.map.area;
        this.api.readColumnTops(ss, Cs, ts, ks, Os, zs, os, this.edgeIds, this.edgeTops);
        const hs = ts - ss;
        for (let ps = 0; ps < eo; ps++) {
          const ts = (Cs - Es + Math.floor(ps / hs)) * Ps + ss - Es + ps % hs;
          this.heights[ts] = 0 === this.edgeIds[ps] ? Jo.f : this.edgeTops[ps]
        }
      }
      paint(ss, Cs, ts, ks) {
        const {
          origin: os,
          size: Es,
          Zk: Ps,
          Qk: Os
        } = this.map.area, zs = Cs * this.columns + ss, hs = 1 === this.stale[zs];
        this.stale[zs] = 0;
        const ps = os + ss * eo,
          xs = os + Cs * eo,
          Ds = Es - (ss + 1) * eo,
          {
            ids: qs,
            tops: fs,
            heights: Hs
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(hs && (this.context.clearRect(Ds, Cs * eo, eo, eo), this.baked && this.context.drawImage(this.baked, Ds, Cs * eo, eo, eo, Ds, Cs * eo, eo, eo), qs.fill(0), this.storeHeights(ss, Cs)));
        this.painted[zs] = 1, this.api.readColumnTops(ps, xs, ps + eo, xs + eo, Ps, Os, ks, qs, fs), this.storeHeights(ss, Cs), this.plots.has(zs - 1) || this.readEdgeHeights(ps - 1, xs, ps, xs + eo, ks), this.plots.has(zs - this.columns) || this.readEdgeHeights(ps, xs - 1, ps + eo, xs, ks);
        const Ts = this.image.data;
        for (let Ms = 0; Ms < eo; Ms++)
          for (let ks = 0; ks < eo; ks++) {
            const os = 4 * (Ms * eo + eo - 1 - ks),
              Ps = qs[Ms * eo + ks];
            if (0 === Ps) {
              Ts[os + 3] = 0;
              continue
            }
            const Os = ss * eo + ks,
              zs = Cs * eo + Ms;
            ts.drawPixel(Ts, os, Ps, fs[Ms * eo + ks], Hs[(zs - 1) * Es + Os], Hs[zs * Es + Os - 1])
          }
        this.context.putImageData(this.image, Ds, Cs * eo)
      }
    }
    const mo = 5 * Math.PI / 180,
      jo = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class sE {
      constructor(ss) {
        this.onTerrainHost = ss, this.terrainHost = null, this.OD = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...jo
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ss => {
          this.terrainHost = ss, this.onTerrainHost()
        }, this.mountWorld = ss => {
          var Cs;
          this.OD = ss, this.written = {
            ...jo
          }, null === (Cs = this.worldResize) || void 0 === Cs || Cs.disconnect(), this.worldResize = null, ss && (this.worldResize = new ResizeObserver((ss => {
            let [Cs] = ss;
            this.worldPx = {
              width: Cs.contentRect.width,
              height: Cs.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ss))
        }, this.mountArrow = ss => {
          var Cs;
          this.arrowTrack = ss, this.arrow = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".GreenvilleNavArrow")) && void 0 !== Cs ? Cs : null, this.written = {
            ...jo
          }
        }, this.mountGoal = ss => {
          this.goalTrack = ss, ss && (ss.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ss) {
        this.goal = ss, this.goalTrack && (this.goalTrack.hidden = null === ss), this.written.left = NaN
      }
      write(ss, Cs, ts, ks, os, Es, Ps) {
        const {
          OD: Os,
          arrowTrack: zs,
          arrow: hs,
          written: ps
        } = this;
        if (!Os || !zs || !hs) return;
        const xs = Math.abs(Math.atan2(Math.sin(ts - ps.heading), Math.cos(ts - ps.heading))),
          Ds = Es !== ps.scale,
          {
            width: qs,
            height: fs
          } = this.worldPx,
          Hs = Ds || !(Math.hypot((ks - ps.left) * qs, (os - ps.top) * fs) < 1),
          Ts = Ds || !(Math.hypot(ss - ps.u, Cs - ps.v) * Math.min(qs, fs) * Es < 1);
        Hs && (this.written.left = ks, this.written.top = os, Os.style.transform = `translate(${100*ks}%, ${100*os}%) scale(${Es})`, this.writeGoal(ks, os, Es)), Ts && (this.written.u = ss, this.written.v = Cs, zs.style.transform = `translate(${100*ss}%, ${100*Cs}%)`), (Ds || xs >= mo) && (hs.style.transform = `translate(-50%, -50%) scale(${1/Es}) rotate(${180+180*ts/Math.PI}deg)`, this.written.heading = ts), Ds && (Os.style.setProperty("--greenville-map-unzoom", String(1 / Es)), Os.style.setProperty("--greenville-map-fade", String(Ps)), this.written.scale = Es)
      }
      writeGoal(ss, Cs, ts) {
        const {
          goal: ks,
          goalTrack: os
        } = this;
        if (!ks || !os) return;
        const Es = ss + ks[0] * ts - .5,
          Ps = Cs + ks[1] * ts - .5,
          Os = Math.min(1, .4 / Math.max(Math.abs(Es), Math.abs(Ps)));
        os.style.transform = `translate(${100*(.5+Es*Os)}%, ${100*(.5+Ps*Os)}%)`
      }
    }
    const CE = "greenvilleNavAddress",
      tE = "greenvilleNavPlots",
      kE = "greenvilleNavMarkers",
      oE = {
        kind: "outside"
      };
    class EE {
      constructor(ss, Cs, ts, ks) {
        this.map = ss, this.publishAddress = Cs, this.publishPlots = ts, this.publishMarkers = ks, this.address = oE, this.addressKey = go(oE), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Qo.f, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new sE(this.placeTerrain), this.fullMap = new sE(this.placeTerrain);
        const {
          origin: os,
          size: Es
        } = ss.area;
        this.logLocalScale = Math.log(Es / 80), this.plots = {
          plots: (ss.city ? ck() : []).map(((ss, Cs) => {
            let {
              chunk: ts,
              facing: ks
            } = ss;
            return {
              plotId: Cs + 1,
              chunkX: ts[0] - os / Sk.f.Zx,
              chunkZ: ts[2] - os / Sk.f.Zx,
              facing: ks,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ss) {
        this.terrain = new No(ss, this.map, this.plots.plots)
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
          origin: Cs,
          size: ts
        } = this.map.area;
        this.minimap.setGoal(ss && [(Cs + ts - ss.x) / ts, (ss.z - Cs) / ts])
      }
      sD(ss) {
        const Cs = [...this.plots.plots];
        for (const [Es, Ps, Os] of "plotsAll" === ss[0] ? ss[1] : [ss[1]]) {
          const ss = Cs[Es - 1];
          var ts;
          if (ss.state === Ps && ss.mine === Os || (Cs[Es - 1] = {
              ...ss,
              state: Ps,
              mine: Os
            }), ss.state !== Ps) null === (ts = this.terrain) || void 0 === ts || ts.forget(ss.chunkX, ss.chunkZ)
        }
        this.plots = {
          plots: Cs,
          animate: "plotsOne" === ss[0]
        };
        const ks = Cs.find((ss => ss.mine)),
          os = this.map.area.origin / Sk.f.Zx;
        this.homeGate = ks ? function(ss, Cs, ts) {
          const ks = ss[0] * nk,
            os = ss[2] * nk,
            Es = nk / 2 + .5;
          return "north" === Cs ? [ks + Es, os - ts] : [ks + nk - Es, os + nk + ts]
        }([ks.chunkX + os, 0, ks.chunkZ + os], ks.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ss) {
        this.markers = ss.map((ss => {
          const [Cs, ts] = [this.toMapUnits(ss[2]), this.toMapUnits(ss[3])];
          return "mapPlace" === ss[0] ? {
            kind: "place",
            place: ss[1],
            x: Cs,
            z: ts
          } : {
            kind: "npc",
            face: null === ss[1] ? "npc" : `npc_${ss[1]}`,
            x: Cs,
            z: ts
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ss) {
        ss !== this.fullMapOpen && (this.fullMapOpen = ss, this.fullMapZoom = Qo.f, this.placeTerrain())
      }
      setFullMapZoom(ss) {
        this.fullMapZoom = ss
      }
      frame(ss, Cs, ts) {
        if (!Cs) return;
        const ks = Math.floor(Cs[0]),
          os = Math.floor(Cs[1]),
          Es = Math.floor(Cs[2]),
          {
            origin: Ps,
            size: Os
          } = this.map.area;
        if (ks !== this.block.x || os !== this.block.y || Es !== this.block.z) {
          ks === this.block.x && Es === this.block.z || (this.terrain.focusOn(ks, Es), this.address = Lo(ks, Es, ss.cameraHeading, this.address)), this.block = {
            x: ks,
            y: os,
            z: Es
          };
          const Cs = this.map.city && (zs = this.address, hs = os, ps = this.inSewers, !(hs >= (ps ? -1 : -3)) && ("street" === zs.kind || "junction" === zs.kind || "tile" === zs.kind && !Wo.has(zs.district))),
            ts = go(this.address);
          ts === this.addressKey && Cs === this.inSewers || (this.addressKey = ts, this.inSewers = Cs, this.publishAddress(this.address))
        }
        var zs, hs, ps;
        const xs = performance.now(),
          Ds = function(ss, Cs, ts, ks) {
            return !ss || ks || "tile" === Cs.kind && "quarry" === Cs.district ? 1 : ts || "plot" !== Cs.kind && "tile" !== Cs.kind ? 0 : 1
          }(this.map.city, this.address, ts, this.inSewers);
        if (this.zoom !== Ds) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ss = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(xs - this.lastFrameMs) / 150);
          this.zoom += (Ds - this.zoom) * (Number.isNaN(ss) ? 1 : ss), Math.abs(Ds - this.zoom) < .002 && (this.zoom = Ds)
        }
        this.lastFrameMs = xs;
        const qs = (Ps + Os - Cs[0]) / Os,
          fs = (Cs[2] - Ps) / Os,
          Hs = ss.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ss,
            x: Cs,
            y: ts
          } = this.fullMapZoom;
          this.fullMap.write(qs, fs, Hs, Cs, ts, ss, 0)
        } else if (this.isMapShown()) {
          const ss = Math.exp(this.zoom * this.logLocalScale),
            Cs = qs + (.5 - qs) * this.zoom - qs * ss,
            ts = fs + (.5 - fs) * this.zoom - fs * ss;
          this.minimap.write(qs, fs, Hs, Cs, ts, ss, this.zoom)
        }
      }
      toMapUnits(ss) {
        return (ss - this.map.area.origin) / Sk.f.Zx
      }
    }
    const PE = Gk / Sk.f.Zx,
      OE = `matrix(-1 0 0 1 ${PE} 0)`,
      zE = .08,
      hE = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      pE = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      xE = {
        quarry: Kk.mining,
        industry: Kk.demolition,
        market: Kk.market,
        lumberMill: Kk.woodcutting,
        farm: Kk.farming,
        dealership: "Light Blue Car"
      },
      DE = {
        drillBay: Kk.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Kk.demolition,
        farmField: Kk.farming,
        woods: Kk.woodcutting
      },
      qE = Fk.flatMap(((ss, Cs) => ss.map(((ss, ts) => ({
        tile: ss,
        x: 1 + 3 * ts,
        z: 1 + 3 * Cs
      }))))),
      fE = qE.flatMap((ss => {
        let {
          tile: Cs,
          x: ts,
          z: ks
        } = ss;
        return "residential" === Cs.kind ? [] : [{
          tile: Cs,
          x: ts,
          z: ks
        }]
      })),
      HE = qE.flatMap((ss => {
        let {
          tile: Cs,
          x: ts,
          z: ks
        } = ss;
        return "residential" === Cs.kind ? [{
          name: Cs.name,
          x: ts,
          z: ks
        }] : []
      })),
      TE = [...Bo.eastWest, ...Bo.northSouth],
      ME = {
        "--greenville-sewers-fog": 32 / (2 * Gk) * 100 + "%"
      },
      wE = {
        "--greenville-map-tile": 2 / PE * 100 + "cqw"
      };

    function XE(ss, Cs) {
      return {
        left: (PE - ss) / PE * 100 + "%",
        top: Cs / PE * 100 + "%"
      }
    }

    function AE(ss) {
      let {
        axis: Cs,
        line: ts
      } = ss;
      const ks = .3,
        os = 3 * ts + ks,
        Es = PE - .6;
      return "eastWest" === Cs ? {
        x: ks,
        y: os,
        width: Es,
        height: .4
      } : {
        x: os,
        y: ks,
        width: .4,
        height: Es
      }
    }

    function SE(ss) {
      let {
        controller: Cs,
        full: ts = !1
      } = ss;
      const ks = ts ? Cs.fullMap : Cs.minimap;
      (0, ws.g)(tE, null), (0, ws.g)(CE, null);
      const os = Cs.isInSewers(),
        {
          plots: Es,
          animate: Ps
        } = Cs.getPlots(),
        {
          city: Os
        } = Cs.map;
      return (0, Ss.jsxs)("div", {
        className: fs()("GreenvilleNavMap", {
          Full: ts,
          Sewers: os
        }),
        style: ts ? wE : void 0,
        children: [(0, Ss.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: ks.mountWorld,
          children: (0, Ss.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Os && (0, Ss.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${PE} ${PE}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Ss.jsxs)("g", {
                transform: OE,
                children: [(0, Ss.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: PE,
                  height: PE
                }), TE.map((ss => (0, Ss.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...AE(ss)
                }, ss.name))), fE.map((ss => {
                  let {
                    tile: Cs,
                    x: ts,
                    z: ks
                  } = ss;
                  return (0, Ss.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Cs.district,
                    x: ts,
                    y: ks,
                    width: 2,
                    height: 2
                  }, Cs.district)
                })), Es.map((ss => (0, Ss.jsx)(vE, {
                  plot: ss,
                  animate: Ps
                }, ss.plotId)))]
              })
            }), (0, Ss.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: ks.mountTerrain
            }), Os && (0, Ss.jsxs)(Ss.Fragment, {
              children: [(0, Ss.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${PE} ${PE}`,
                preserveAspectRatio: "none",
                children: (0, Ss.jsx)("g", {
                  transform: OE,
                  children: Es.map((ss => (0, Ss.jsx)("rect", {
                    className: fs()("GreenvilleNavLot", {
                      Vacant: "vacant" === ss.state,
                      Loading: "loading" === ss.state,
                      Mine: ss.mine
                    }),
                    x: ss.chunkX + zE,
                    y: ss.chunkZ + zE,
                    width: .84,
                    height: .84
                  }, ss.plotId)))
                })
              }), os && (0, Ss.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: ro,
                alt: "",
                draggable: !1
              }), fE.map((ss => {
                let {
                  tile: Cs,
                  x: ts,
                  z: ks
                } = ss;
                const os = xE[Cs.district];
                return os && (0, Ss.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: XE(ts + 1, ks + 1),
                  children: (0, Ss.jsx)(Ts.c, {
                    itemName: os,
                    amount: 0
                  })
                }, Cs.district)
              })), ts && (0, Ss.jsx)(uE, {}), (0, Ss.jsx)(nE, {
                controller: Cs
              })]
            }), (0, Ss.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: ks.mountArrow,
              children: [os && (0, Ss.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: ME
              }), (0, Ss.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Ss.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Ss.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Es.map((ss => ss.mine && (0, Ss.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: XE(ss.chunkX + .5, ss.chunkZ + ("north" === ss.facing ? 0 : 1)),
              children: (0, Ss.jsx)(uC.c, {
                name: "house"
              })
            }, ss.plotId)))]
          })
        }), !ts && (0, Ss.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Cs.minimap.mountGoal,
          children: (0, Ss.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Ss.jsx)(uC.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function uE() {
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [fE.map((ss => {
          let {
            tile: Cs,
            x: ts,
            z: ks
          } = ss;
          return (0, Ss.jsx)("span", {
            className: fs()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Cs.district in xE
            }),
            style: XE(ts + 1, ks + 1),
            children: Bk[Cs.district]
          }, Cs.district)
        })), HE.map((ss => {
          let {
            name: Cs,
            x: ts,
            z: ks
          } = ss;
          return (0, Ss.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: XE(ts + 1, ks + 1),
            children: Cs
          }, Cs)
        }))]
      })
    }

    function nE(ss) {
      let {
        controller: Cs
      } = ss;
      return (0, ws.g)(kE, null), (0, Ss.jsx)(Ss.Fragment, {
        children: Cs.getMarkers().map(((ss, Cs) => (0, Ss.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: XE(ss.x, ss.z),
          children: ["npc" === ss.kind && (0, Ss.jsx)(Zo.c, {
            icon: ss.face
          }), "place" === ss.kind && (0, Ss.jsx)(Ts.c, {
            itemName: DE[ss.place],
            amount: 0
          })]
        }, Cs)))
      })
    }
    const vE = (0, os.memo)((function(ss) {
      let {
        plot: Cs,
        animate: ts
      } = ss;
      const ks = (0, os.useRef)(null),
        Es = (0, os.useRef)(Cs.state),
        Ps = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => {
        var ss;
        const os = Es.current;
        Es.current = Cs.state, os !== Cs.state && (null === (ss = Ps.current) || void 0 === ss || ss.cancel(), ts && !(0, ps.b)() && ("built" === Cs.state ? Ps.current = ks.current.animate(hE, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Cs.state && (Ps.current = ks.current.animate(pE, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Cs.state]), (0, os.useEffect)((() => () => {
        var ss;
        null === (ss = Ps.current) || void 0 === ss || ss.cancel()
      }), []), (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Cs.chunkX + zE,
          y: Cs.chunkZ + zE,
          width: .84,
          height: .84
        }), (0, Ss.jsx)("rect", {
          ref: ks,
          className: fs()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Cs.state,
            Built: "built" === Cs.state,
            Mine: Cs.mine
          }),
          x: Cs.chunkX + zE,
          y: Cs.chunkZ + zE,
          width: .84,
          height: .84
        })]
      })
    }));

    function lE(ss) {
      let {
        controller: Cs,
        nav: ts
      } = ss;
      const ks = (0, ws.g)(uo, Cs.getView()),
        {
          t: Es
        } = (0, cs.F)(),
        Ps = (0, os.useRef)(null);
      return (0, Ss.jsx)(BC, {
        open: ks.open,
        onDismiss: Cs.dismiss,
        title: Es("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Ss.jsxs)("div", {
          ref: Ps,
          className: "GreenvilleMapFrame",
          children: [(0, Ss.jsx)(SE, {
            controller: ts,
            full: !0
          }), (0, Ss.jsx)(VE, {
            frame: Ps,
            nav: ts
          })]
        })
      })
    }

    function VE(ss) {
      let {
        frame: Cs,
        nav: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)(), Es = (0, Go.b)(Cs, !0, "", 1);
      return (0, os.useEffect)((() => {
        ts.setFullMapZoom(Es.view)
      }), [ts, Es.view]), (0, Ss.jsx)(Vo.d, {
        zoom: Es,
        zoomInLabel: ks("greenvilleGame:mapZoomIn"),
        zoomOutLabel: ks("greenvilleGame:mapZoomOut")
      })
    }
    var GE = ts(1801);

    function aE(ss) {
      let {
        controller: Cs,
        onOpen: ts
      } = ss;
      const [ks, Es] = (0, os.useState)((() => Cs.isMapShown()));
      (0, ws.e)(CE, (() => {
        Es(Cs.isMapShown())
      }));
      const Ps = (0, Ms.b)(),
        {
          isTouchScreen: Os
        } = (0, Bs.j)(["isTouchScreen"]),
        {
          t: zs
        } = (0, cs.F)(),
        [hs, ps] = (0, os.useState)(null);
      return function(ss) {
        (0, os.useLayoutEffect)((() => {
          if (!ss) return;
          const Cs = ss.closest(".GreenvilleHudColumnStack"),
            ts = new ResizeObserver((() => {
              ss.offsetWidth > 0 && Cs.style.setProperty("--greenville-map-width", `${ss.offsetWidth}px`)
            }));
          return ts.observe(ss), () => {
            ts.disconnect()
          }
        }), [ss])
      }(hs), (0, Ss.jsx)("div", {
        className: fs()("GreenvilleNavRoom", {
          Hidden: Ps || !ks
        }),
        children: (0, Ss.jsxs)("button", {
          ref: ps,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": zs("greenvilleGame:map"),
          ...(0, GE.i)(ts, "pointerup"),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          children: [(0, Ss.jsx)(SE, {
            controller: Cs
          }), (0, Ss.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Os && (0, Ss.jsx)(uC.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Os && (0, Ss.jsx)(bs.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const FE = ts.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      BE = ts.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      bE = {
        area: yo,
        imageUrl: FE,
        city: !0
      },
      cE = {
        area: io,
        imageUrl: BE,
        city: !1
      };

    function KE(ss) {
      return ss >= 75 ? "face-smile" : ss >= 50 ? "face-diagonal-mouth" : ss >= 25 ? "face-worried" : "face-dizzy"
    }

    function RE(ss) {
      const Cs = Math.round(ss);
      return `${Cs>0?"+":""}${Cs}%`
    }

    function LE(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(qk, null);
      const ts = Cs.getMood();
      return ts ? (0, Ss.jsx)(Hs.d, {
        placement: "statBars",
        children: (0, Ss.jsx)(gE, {
          mood: ts
        })
      }) : null
    }

    function gE(ss) {
      let {
        mood: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)(), ks = function(ss) {
        const [, Cs] = (0, os.useState)(0);
        return (0, os.useEffect)((() => {
          const ts = ss - performance.now();
          if (ts <= 0) return;
          const ks = window.setTimeout((() => {
            Cs((ss => ss + 1))
          }), ts);
          return () => {
            window.clearTimeout(ks)
          }
        }), [ss]), ss > performance.now()
      }(Cs.restedEndsAt), {
        energy: Es,
        breakEvenEnergy: Ps,
        luckPercent: Os
      } = Cs, zs = null !== Os && void 0 !== Os ? Os : Cs.earningsPercent;
      return (0, Ss.jsxs)("div", {
        className: fs()("GreenvilleMoodChip", {
          Exhausted: Es < 25,
          Rested: ks,
          Tired: !ks && Es < Ps && Es >= 25,
          Drained: !ks && Es < 25
        }),
        role: "img",
        "aria-label": ts("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Es)
        }),
        children: [(0, Ss.jsx)(uC.c, {
          name: KE(Es),
          className: "GreenvilleMoodChipFace"
        }), ks && (0, Ss.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: ts("greenvilleGame:moodRestedGlyph")
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Ps}%`
          },
          children: [(0, Ss.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Ss.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Es))/100})`
              }
            })
          }), (0, Ss.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Os && (0, Ss.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Ss.jsx)(Ts.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Ss.jsxs)("span", {
          className: fs()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(zs) > 0,
            Negative: Math.round(zs) < 0
          }),
          children: [null !== Os && (0, Ss.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: ts("greenvilleGame:luck")
          }), RE(zs)]
        }), Cs.adBoosted && (0, Ss.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Ss.jsx)(uC.c, {
            name: "bolt"
          })
        })]
      })
    }

    function UE(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(Dk, null);
      const ts = Cs.getPlace();
      return "hudHome" !== (null === ts || void 0 === ts ? void 0 : ts.kind) || null === ts.runStartedAt ? null : (0, Ss.jsx)(Hs.d, {
        placement: "topCentre",
        children: (0, Ss.jsx)(yE, {
          startedAt: ts.runStartedAt
        })
      })
    }

    function yE(ss) {
      let {
        startedAt: Cs
      } = ss;
      const ts = Math.max(0, Math.floor(-(0, Co.i)(Cs)));
      return (0, Ss.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Ss.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(ts / 60), ":", String(ts % 60).padStart(2, "0")]
        })
      })
    }
    const WE = "greenvilleSmugglerView",
      iE = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class rE extends wC {
      constructor(ss, Cs, ts, ks) {
        super(iE, ss, Cs), this.onBought = ks, this.purchases = void 0, this.day = 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.buy = ss => {
          const Cs = this.getView();
          Cs.open && this.purchases.Ix() && !Cs.soldOutSlots.includes(ss) && this.purchases.push([this.day, ss])
        }, this.purchases = new TC(((ss, Cs) => {
          let [ks, os] = ss;
          ts(ks, os, Cs)
        }), (() => {}))
      }
      sD(ss) {
        if ("close" === ss[0]) return void this.close();
        const [Cs, ts, ks, os, Es, Ps] = ss;
        null !== Ps && this.purchases.takeAnswer(Ps[0]);
        const Os = this.getView();
        if ("update" === Cs && !Os.open) return;
        this.day = ts;
        const zs = ks.findIndex(((ss, Cs) => !Es.includes(Cs)));
        let hs = "update" === Cs ? Os : iE;
        if (null !== Ps) {
          const [, ss, Cs] = Ps;
          hs = {
            statusKey: null === ss ? Cs : "greenvilleGame:smugglerBought",
            boughtSlot: ss
          }
        }
        const ps = {
          open: !0,
          deals: ks,
          soldOutSlots: Es,
          selected: Os.open ? Os.selected : Math.max(0, zs),
          rotatesAtMs: Date.now() + os,
          statusKey: hs.statusKey,
          boughtSlot: hs.boughtSlot
        };
        "open" === Cs ? this.show(ps) : this.set(ps), null !== Ps && null !== Ps[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var ZE = ts(41836);
    const QE = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function JE(ss) {
      let {
        deal: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)(), [ks, os] = Cs;
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(aC, {
          item: ks
        }), os > 1 && ` ${ts("greenvilleGame:smugglerAmount",{amount:os})}`]
      })
    }

    function IE(ss, Cs) {
      return ss.boughtSlot === Cs ? "bought" : ss.soldOutSlots.includes(Cs) ? "soldOut" : "forSale"
    }

    function YE(ss) {
      let [, , Cs, ts] = ss;
      return Cs < ts
    }

    function dE(ss) {
      let {
        state: Cs,
        deal: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)();
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: ["bought" === Cs && (0, Ss.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: ks("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Cs && (0, Ss.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: ks("greenvilleGame:smugglerSoldOut")
        }), "forSale" === Cs && YE(ts) && (0, Ss.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Ss.jsx)(uC.c, {
            name: "cloud-fog"
          }), ks("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const eE = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function NE(ss) {
      let {
        view: Cs,
        gold: ts,
        controller: ks
      } = ss;
      const {
        t: os
      } = (0, cs.F)(), Es = Cs.selected, Ps = Cs.deals[Es], [Os, , zs, hs] = Ps, ps = IE(Cs, Es), xs = zs > ts;
      return (0, Ss.jsxs)(RC, {
        icon: (0, Ss.jsx)(FC, {
          item: Os
        }),
        name: (0, Ss.jsx)(JE, {
          deal: Ps
        }),
        badges: (0, Ss.jsx)(dE, {
          state: ps,
          deal: Ps
        }),
        children: [(0, Ss.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Ss.jsxs)("div", {
            children: [(0, Ss.jsx)("dt", {
              children: os("greenvilleGame:smugglerPrice")
            }), (0, Ss.jsx)("dd", {
              children: (0, Ss.jsx)(kt, {
                amount: zs,
                fullAmount: "forSale" === ps ? hs : zs,
                hO: "forSale" === ps ? ts : void 0
              })
            })]
          })
        }), (0, Ss.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === ps && xs && (0, Ss.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: os("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Ss.jsx)(nC.h, {
            disabled: "forSale" !== ps || xs,
            onClick: () => {
              ks.buy(Es)
            },
            children: os(eE[ps])
          })]
        })]
      })
    }

    function mE(ss) {
      var Cs;
      let {
        controller: ts
      } = ss;
      const ks = (0, ws.g)(WE, ts.getView()),
        os = OC(),
        {
          t: Es
        } = (0, cs.F)(),
        Ps = (0, ZE.e)(QE, ks.rotatesAtMs, ks.open);
      return 0 === ks.deals.length ? null : (0, Ss.jsxs)(BC, {
        open: ks.open,
        onDismiss: ts.dismiss,
        title: Es("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Ss.jsx)(Et, {
          children: (0, Ss.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ps
          })
        }),
        status: {
          speaker: Es("greenvilleGame:smugglerName"),
          line: Es(null !== (Cs = ks.statusKey) && void 0 !== Cs ? Cs : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Ss.jsx)(cC, {
          roomy: !0,
          children: ks.deals.map(((ss, Cs) => {
            const [Es, , Ps] = ss, Os = IE(ks, Cs);
            return (0, Ss.jsxs)(KC, {
              icon: (0, Ss.jsx)(FC, {
                item: Es
              }),
              name: (0, Ss.jsx)(JE, {
                deal: ss
              }),
              selected: Cs === ks.selected,
              locked: "soldOut" === Os,
              className: fs()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Os
              }),
              onSelect: () => {
                ts.select(Cs)
              },
              children: [(0, Ss.jsx)(dE, {
                state: Os,
                deal: ss
              }), (0, Ss.jsx)(kt, {
                amount: Ps,
                hO: "forSale" === Os ? os : void 0,
                inTile: !0
              })]
            }, Cs)
          }))
        }), (0, Ss.jsx)(NE, {
          view: ks,
          gold: os,
          controller: ts
        })]
      })
    }
    var jE = ts(36715);
    const sP = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      CP = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function tP(ss) {
      return ss ? `${ss.number}|${ss.street.name}` : ""
    }

    function kP(ss) {
      let {
        address: Cs,
        large: ts,
        rootRef: ks
      } = ss;
      const Es = function(ss) {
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
        }(Cs),
        Ps = ts && "plot" === Cs.kind ? Cs.neighbourhood : null,
        Os = (0, os.useRef)(null),
        zs = (0, os.useRef)(null),
        hs = (0, os.useRef)(Es),
        xs = (0, os.useRef)({
          large: ts,
          top: 0,
          height: 0
        }),
        Ds = (0, os.useRef)([]),
        qs = (0, os.useRef)(null);
      (0, os.useLayoutEffect)((() => {
        const ss = hs.current;
        if (hs.current = Es, (0, ps.b)()) return;
        const Cs = [];
        if (tP(ss[0]) !== tP(Es[0]) && Cs.push(Os.current.animate(sP, {
            duration: 180,
            easing: "ease-out"
          })), Es[1] && !ss[1] && Cs.push(zs.current.animate(CP, {
            duration: 220,
            easing: "ease-out"
          })), Cs.length > 0) {
          for (const ss of Ds.current) ss.cancel();
          Ds.current = Cs
        }
      }), [tP(Es[0]), tP(Es[1])]), (0, os.useLayoutEffect)((() => {
        var ss;
        const Cs = ks.current,
          os = xs.current;
        xs.current = {
          large: ts,
          top: Cs.offsetTop,
          height: Cs.offsetHeight
        }, os.large === ts || 0 === os.height || 0 === Cs.offsetHeight || (0, ps.b)() || (null === (ss = qs.current) || void 0 === ss || ss.cancel(), qs.current = Cs.animate([{
          transform: `translateY(${os.top-Cs.offsetTop}px) scale(${os.height/Cs.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [ts, Ps, tP(Es[0]), tP(Es[1])]), (0, os.useEffect)((() => {
        const ss = ks.current,
          Cs = new ResizeObserver((() => {
            xs.current = {
              ...xs.current,
              top: ss.offsetTop,
              height: ss.offsetHeight
            }
          }));
        return Cs.observe(ss.parentElement), () => {
          var ss;
          Cs.disconnect();
          for (const Cs of Ds.current) Cs.cancel();
          null === (ss = qs.current) || void 0 === ss || ss.cancel()
        }
      }), [ks]);
      const [Hs, Ts] = Es;
      return (0, Ss.jsxs)("div", {
        ref: ks,
        className: fs()("GreenvilleNavSign", {
          Large: ts
        }),
        children: [(0, Ss.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Ps && (0, Ss.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Ps
          }), (0, Ss.jsx)(oP, {
            blade: Hs,
            textRef: Os
          })]
        }), Ts && (0, Ss.jsx)("div", {
          ref: zs,
          className: "GreenvilleNavBlade",
          children: (0, Ss.jsx)(oP, {
            blade: Ts
          })
        })]
      })
    }

    function oP(ss) {
      let {
        blade: Cs,
        textRef: ts
      } = ss;
      return (0, Ss.jsxs)("span", {
        ref: ts,
        className: "GreenvilleNavBladeText",
        children: [null !== Cs.number && (0, Ss.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Cs.number
        }), (0, Ss.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Cs.street.shortName, " ", (0, Ss.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Cs.street.suffix
          })]
        })]
      })
    }
    const EP = "4rem",
      PP = `translateY(${EP}) scale(1.4)`,
      OP = [{
        transform: PP,
        opacity: 0
      }, {
        transform: PP,
        opacity: 1,
        offset: .12
      }, {
        transform: PP,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      zP = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function hP(ss) {
      var Cs;
      let {
        controller: ts,
        nav: ks
      } = ss;
      (0, ws.g)(Dk, null), (0, ws.g)(CE, null);
      const {
        t: Es
      } = (0, cs.F)(), Ps = (0, Ms.b)(), Os = (0, os.useRef)(null), zs = (0, os.useRef)(null), hs = (0, os.useRef)(null), xs = (0, os.useRef)(null), Ds = (0, os.useRef)(null), qs = (0, os.useRef)(null), fs = (0, tt.g)("hiddenPlayerNames"), [Ts, Xs] = (0, os.useState)(null), {
        top: As,
        bottom: us
      } = (0, jE.l)(Ts), ns = ts.getPlace(), vs = ks.getAddress(), ls = ks.isInSewers(), Vs = ns && function(ss, Cs, ts, ks, os) {
        if (ks) return {
          key: "sewers",
          name: ss("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Cs.kind) {
          case "hudTown":
            return "city" !== Cs.place ? {
              key: Cs.place,
              name: ss(`greenvilleGame:${Cs.place}`),
              eyebrow: null
            } : "tile" === ts.kind ? {
              key: `place|${Bk[ts.district]}`,
              name: Bk[ts.district],
              eyebrow: null
            } : "outside" === ts.kind ? {
              key: "city|outside",
              name: ss("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const ts = Lk(ss, Cs.place);
            return {
              key: `place|${ts}`,
              name: ts,
              eyebrow: null
            }
          }
          case "hudHome": {
            const ts = Cs.isOwner ? ss("greenvilleGame:placeYourHouse") : ss("greenvilleGame:homePlayersHouse", {
                player: (0, Ak.e)(Cs.ownerName, os)
              }),
              ks = `home|${Cs.ownerName}|${Cs.houseName}`;
            return null === Cs.houseName ? {
              key: ks,
              name: ts,
              eyebrow: null
            } : {
              key: ks,
              name: Cs.houseName,
              eyebrow: ts
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ss("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Es, ns, vs, ls, fs), Gs = Vs ? Vs.key : null;
      (0, os.useLayoutEffect)((() => {
        var ss, Cs, ts, ks;
        if (null === Gs) return null === (ts = xs.current) || void 0 === ts || ts.cancel(), void(null === (ks = Ds.current) || void 0 === ks || ks.cancel());
        if (Os.current === Gs) return;
        if (Os.current = Gs, Ps) return;
        const os = (0, ps.b)();
        null === (ss = xs.current) || void 0 === ss || ss.cancel(), xs.current = zs.current.animate(os ? zP : OP, {
          duration: os ? 400 : 2200
        }), null === (Cs = Ds.current) || void 0 === Cs || Cs.cancel(), !os && hs.current && (Ds.current = hs.current.animate(function(ss) {
          const Cs = `0 calc(${EP} + ${(1.4-1)*ss}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: Cs,
            offset: .12
          }, {
            translate: Cs,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(zs.current.offsetHeight), {
          duration: 2200
        }))
      }), [Gs]), (0, os.useLayoutEffect)((() => () => {
        var ss, Cs;
        null === (ss = xs.current) || void 0 === ss || ss.cancel(), null === (Cs = Ds.current) || void 0 === Cs || Cs.cancel(), Hs.s.set(null)
      }), []);
      const as = Ts && us;
      if ((0, os.useLayoutEffect)((() => {
          Hs.s.set(as)
        }), [as]), !ns) return null;
      let Fs = "outside" === vs.kind || ls ? null : vs;
      return !Vs || "plot" !== vs.kind && "tile" !== vs.kind ? Vs && Fs && (null === (Cs = qs.current) || void 0 === Cs ? void 0 : Cs.key) === Vs.key && (Fs = qs.current.address) : qs.current = {
        key: Vs.key,
        address: vs
      }, (0, Ss.jsxs)("div", {
        ref: Xs,
        className: "GreenvilleTopBar",
        style: null === As ? void 0 : {
          "--greenville-top-clearance": `${As}px`
        },
        children: [Vs && (0, Ss.jsx)(pP, {
          title: Vs,
          tagRef: zs,
          job: ls || "hudJob" !== ns.kind ? null : ns,
          home: ls || "hudHome" !== ns.kind ? null : ns,
          sewers: ls
        }), Fs && (0, Ss.jsx)(kP, {
          address: Fs,
          large: !Vs,
          rootRef: hs
        })]
      })
    }

    function pP(ss) {
      let {
        title: Cs,
        tagRef: ts,
        job: ks,
        home: os,
        sewers: Es
      } = ss;
      return (0, Ss.jsxs)("div", {
        ref: ts,
        className: fs()("GreenvillePlaceTag", {
          Sewers: Es
        }),
        role: "status",
        children: [null !== Cs.eyebrow && (0, Ss.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Cs.eyebrow
        }), (0, Ss.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Cs.name
        }), ks && (0, Ss.jsx)(xP, {
          job: ks
        }), os && (0, Ss.jsx)(qP, {
          home: os
        })]
      })
    }

    function xP(ss) {
      let {
        job: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)(), {
        level: ks,
        expInto: os,
        expNeeded: Es
      } = Cs, Ps = 0 === Es;
      return (0, Ss.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Ss.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Ss.jsx)(Ts.c, {
            itemName: Kk[Cs.job],
            amount: 0
          })
        }), (0, Ss.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: ts("greenvilleGame:levelShort", {
            level: ks
          })
        }), (0, Ss.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Ps ? 100 : Math.round(os / Es * 100),
          children: (0, Ss.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Ps?1:Math.min(1,os/Es)})`
            }
          })
        }), !Ps && (0, Ss.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, tC.i)(os), "/", (0, tC.i)(Es)]
        }), Ps && (0, Ss.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: ts("greenvilleGame:levelMax")
        }), null !== Cs.status && (0, Ss.jsx)(DP, {
          status: Cs.status
        })]
      })
    }

    function DP(ss) {
      let {
        status: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)();
      switch (Cs.kind) {
        case "hudTier":
          return (0, Ss.jsxs)("span", {
            className: fs()("GreenvillePlaceChip", {
              Locked: Cs.locked
            }),
            children: [Cs.locked && (0, Ss.jsx)(uC.c, {
              name: "lock"
            }), ts(`greenvilleGame:${Cs.tierKey}`)]
          });
        case "hudBay":
          return (0, Ss.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [ts("greenvilleGame:demolitionBayObject", {
              material: ts(`greenvilleGame:${Cs.materialKey}`),
              object: ts(`greenvilleGame:${Cs.objectKey}`)
            }), (0, Ss.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Ss.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Cs.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Ss.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: ts("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Ss.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: ts("greenvilleGame:farmGoldenChance", {
              percent: Cs.goldenPercent
            })
          })
      }
    }

    function qP(ss) {
      let {
        home: Cs
      } = ss;
      const {
        t: ts
      } = (0, cs.F)();
      return Cs.pvp || Cs.parkour || !Cs.visitorsAllowed ? (0, Ss.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Cs.pvp && (0, Ss.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: ts("greenvilleGame:houseChipPvp")
        }), Cs.parkour && (0, Ss.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: ts("greenvilleGame:houseChipParkour")
        }), !Cs.visitorsAllowed && (0, Ss.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Ss.jsx)(uC.c, {
            name: "lock"
          }), ts("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const fP = "greenvilleTutorialView",
      HP = "target",
      TP = "home",
      MP = fC.d + 1e4,
      wP = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function XP(ss) {
      return null === ss ? "" : "jobs" === ss.kind ? ss.kind : `${ss.owner}|${ss.lineKey}|${ss.action}`
    }
    class AP {
      constructor(ss, Cs, ts, ks, os) {
        this.markers = ss, this.vx = Cs, this.send = ts, this.celebrate = ks, this.nav = os, this.view = wP, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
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
        }, this.Uq = ss => {
          const Cs = this.view.picker;
          null === Cs || Cs.movingIn || ss === this.getLatestHouse() || (this.tries.push(ss), this.set({
            ...this.view,
            picker: {
              ...Cs,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ss = this.view.picker;
          null === ss || ss.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, MP), this.set({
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
        }, this.tries = new TC(((ss, Cs) => {
          ts({
            tutorialAction: "try",
            tutorialHouse: ss,
            greenvilleHouseTryRequestId: Cs
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      sD(ss) {
        switch (ss[0]) {
          case "tutCard": {
            const [, Cs, ts, ks, os, Es, Ps, Os, zs] = ss;
            this.setCard({
              kind: "step",
              owner: Cs,
              lineKey: ts,
              byDevice: ks,
              count: os,
              goal: Es,
              action: Ps,
              target: Os && {
                x: Os[0],
                y: Os[1],
                z: Os[2],
                labelKey: Os[3]
              },
              skippable: zs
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
            var Cs;
            const [, ts, ks, os] = ss, Es = this.view.picker;
            null !== os && this.tries.takeAnswer(os), this.confirmedHouse = ks, this.set({
              ...this.view,
              picker: {
                houses: ts.map((ss => {
                  let [Cs, ts, ks] = ss;
                  return {
                    schemName: Cs,
                    icon: ts,
                    titleKey: ks
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (Cs = null === Es || void 0 === Es ? void 0 : Es.movingIn) && void 0 !== Cs && Cs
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
          Cs = this.getTarget();
        return null === ss || Cs && Math.hypot(Cs.x - ss[0], Cs.z - ss[1]) < 12 ? null : ss
      }
      frame(ss, Cs) {
        if (this.markers.setRender(ss), !this.markers.hasMarkers()) return;
        const ts = this.getTarget();
        ts && this.markers.update(HP, ts.x, ts.y + 1, ts.z, Cs);
        const ks = Cs && this.getShownHome();
        ks && this.markers.update(TP, ks[0], 2, ks[1], Cs)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ss) {
        XP(ss) !== XP(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ss
        });
        const Cs = this.getTarget();
        this.nav.setGoal(Cs && {
          x: Cs.x,
          z: Cs.z
        })
      }
      set(ss) {
        this.view = ss, this.vx(ss)
      }
      press(ss) {
        const Cs = JSON.stringify(ss);
        this.pressed.has(Cs) || (this.pressed.set(Cs, setTimeout((() => {
          this.pressed.delete(Cs)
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
    const SP = "GreenvilleHousePickerTitle";

    function uP() {}

    function nP(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(fP, null);
      const ts = Cs.getView().picker;
      return (0, Ss.jsx)(GC.c, {
        show: null !== ts,
        forcePointerUnlock: null !== ts,
        close: uP,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== ts && (0, Ss.jsx)(vP, {
          picker: ts,
          controller: Cs
        })
      })
    }

    function vP(ss) {
      let {
        picker: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, cs.F)();
      return (0, Ss.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": SP,
        children: [(0, Ss.jsx)("h2", {
          id: SP,
          className: "GreenvilleHousePickerTitle",
          children: ks("greenvilleGame:tutPickerTitle")
        }), (0, Ss.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Cs.houses.map((ss => {
            let {
              schemName: os,
              icon: Es,
              titleKey: Ps
            } = ss;
            const Os = os === Cs.selected;
            return (0, Ss.jsxs)("button", {
              type: "button",
              className: fs()("GreenvilleHousePickerHouse", {
                Selected: Os
              }),
              "aria-pressed": Os,
              disabled: Cs.movingIn,
              "data-pad-default-focus": Os || void 0,
              onClick: () => {
                ts.Uq(os)
              },
              children: [(0, Ss.jsx)("img", {
                src: `/textures/games/greenville/${Es}`,
                alt: "",
                draggable: !1
              }), (0, Ss.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: ks(`greenvilleGame:${Ps}`)
              })]
            }, os)
          }))
        }), (0, Ss.jsx)(nC.h, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Cs.movingIn,
          onClick: ts.moveIn,
          children: ks("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var lP = ts(41621),
      VP = ts(1974),
      GP = ts(5579),
      aP = ts(5565);

    function FP(ss, Cs, ts, ks, Es) {
      const Ps = Es ? null : ks,
        {
          isTouchScreen: Os
        } = (0, Bs.j)(["isTouchScreen"]),
        zs = (0, Ms.b)(),
        hs = (0, os.useRef)(1 / 0),
        ps = Cs => () => {
          performance.now() >= hs.current && !(0, VP.p)() && null === ss.getView().picker && Cs()
        },
        xs = !Os && !zs && (null !== ts || null !== Ps),
        Ds = (0, aP.e)("hudCard", xs ? {
          yes: ts && ps(ts),
          no: Ps && ps(Ps)
        } : null);
      return (0, os.useLayoutEffect)((() => {
        hs.current = Ds ? performance.now() + GP.r : 1 / 0
      }), [Ds, Cs]), Ds
    }

    function BP(ss) {
      let {
        keyCode: Cs
      } = ss;
      return (0, Ss.jsx)(bs.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: Cs,
        padHidesKey: !0
      })
    }
    const bP = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      cP = new Xk.c;

    function KP() {
      const [ss, Cs] = (0, os.useState)(null);
      return (0, os.useLayoutEffect)((() => ss ? cP.claim(ss) : void 0), [ss]), (0, Ss.jsx)("div", {
        ref: Cs,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function RP(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(fP, null);
      const ts = (0, wk.r)(Mk.h),
        ks = (0, Hs.u)("topCentre"),
        Es = (0, Xk.d)(cP),
        Ps = ts ? Es : ks,
        [Os] = (0, os.useState)((() => {
          const ss = document.createElement("div");
          return ss.style.display = "contents", ss
        }));
      (0, os.useLayoutEffect)((() => {
        if (Ps) return Ps.append(Os), () => {
          Os.remove()
        }
      }), [Ps, Os]);
      const zs = Cs.getView().card;
      return Ps && (0, Fs.createPortal)((0, Ss.jsxs)(Ss.Fragment, {
        children: ["step" === (null === zs || void 0 === zs ? void 0 : zs.kind) && (0, Ss.jsx)(LP, {
          card: zs,
          controller: Cs,
          wide: !ts
        }), "jobs" === (null === zs || void 0 === zs ? void 0 : zs.kind) && (0, Ss.jsx)(gP, {
          card: zs,
          controller: Cs,
          wide: !ts
        })]
      }), Os)
    }

    function LP(ss) {
      let {
        card: Cs,
        controller: ts,
        wide: ks
      } = ss;
      const {
        t: os
      } = (0, cs.F)(), {
        isTouchScreen: Es
      } = (0, Bs.j)(["isTouchScreen"]), Ps = os(`greenvilleGame:${Cs.lineKey}${Cs.byDevice&&Es?"Touch":""}`, {
        count: (0, tC.i)(Cs.count),
        goal: (0, tC.i)(Cs.goal),
        target: Cs.target && os(Cs.target.labelKey)
      }), Os = Cs.goal > 0, zs = Cs.skippable ? () => {
        ts.skip(Cs.owner)
      } : null, hs = yP(), ps = FP(ts, XP(Cs), "go" === Cs.action ? ts.go : null, zs, hs.compact), xs = "go" === Cs.action && (0, Ss.jsxs)(nC.h, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: ts.go,
        children: [os("greenvilleGame:tutGo"), ps && (0, Ss.jsx)(BP, {
          keyCode: "KeyY"
        })]
      });
      return (0, Ss.jsx)(WP, {
        wide: ks,
        fold: hs,
        heading: (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Ps
          }), Os && (0, Ss.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, tC.i)(Math.min(Cs.count, Cs.goal)), "/", (0, tC.i)(Cs.goal)]
          })]
        }),
        compactAction: xs,
        body: Os && (0, Ss.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Ss.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Cs.count/Cs.goal)}%`
            }
          })
        }),
        actions: (xs || zs) && (0, Ss.jsxs)(Ss.Fragment, {
          children: [xs, zs && (0, Ss.jsx)(UP, {
            owner: Cs.owner,
            skip: zs,
            showKey: ps
          })]
        })
      })
    }

    function gP(ss) {
      let {
        card: Cs,
        controller: ts,
        wide: ks
      } = ss;
      const {
        t: os
      } = (0, cs.F)(), Es = () => {
        ts.skip("guide")
      }, Ps = yP(), Os = FP(ts, XP(Cs), null, Es, Ps.compact);
      return (0, Ss.jsx)(WP, {
        wide: ks,
        fold: Ps,
        jobs: !0,
        heading: (0, Ss.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: os("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Ss.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Cs.places.map((ss => (0, Ss.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Ss.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Ss.jsx)(Ts.c, {
                itemName: Kk[bP[ss]],
                amount: 0
              })
            }), (0, Ss.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Lk(os, ss)
            }), (0, Ss.jsx)(nC.h, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                ts.goTo(ss)
              },
              children: os("greenvilleGame:tutGo")
            })]
          }, ss)))
        }),
        actions: (0, Ss.jsx)(UP, {
          owner: "guide",
          skip: Es,
          showKey: Os
        })
      })
    }

    function UP(ss) {
      let {
        owner: Cs,
        skip: ts,
        showKey: ks
      } = ss;
      const {
        t: os
      } = (0, cs.F)();
      return (0, Ss.jsxs)(nC.d, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: ts,
        children: [os("guide" === Cs ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), ks && (0, Ss.jsx)(BP, {
          keyCode: "KeyX"
        })]
      })
    }

    function yP() {
      const ss = (0, lP.f)(),
        [Cs, ts] = (0, os.useState)(!1);
      return {
        phone: ss,
        expanded: Cs,
        setExpanded: ts,
        compact: ss && !Cs
      }
    }

    function WP(ss) {
      let {
        wide: Cs,
        fold: {
          phone: ts,
          expanded: ks,
          setExpanded: os,
          compact: Es
        },
        jobs: Ps = !1,
        heading: Os,
        compactAction: zs,
        body: hs,
        actions: ps
      } = ss;
      return (0, Ss.jsxs)("div", {
        className: fs()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: Cs,
          Jobs: Ps,
          Compact: Es
        }),
        children: [(0, Ss.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Ss.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [ts && (0, Ss.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": ks,
              ...(0, GE.i)((() => {
                os(!ks)
              }), "pointerup"),
              children: [Os, (0, Ss.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: ks ? "\u25b4" : "\u25be"
              })]
            }), !ts && Os, Es && zs]
          }), !Es && hs]
        }), !Es && ps && (0, Ss.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: ps
        })]
      })
    }

    function iP(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(fP, null), (0, ws.g)(tE, null);
      const {
        isTouchScreen: ts
      } = (0, Bs.j)(["isTouchScreen"]), {
        t: ks
      } = (0, cs.F)(), os = Cs.getTarget(), Es = Cs.getShownHome();
      return null === os && null === Es ? null : (0, Ss.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== os && (0, Ss.jsx)(wo, {
          bind: Cs.markers.bindMarker(HP),
          look: "house",
          label: ks(os.labelKey),
          extra: ts && (0, Ss.jsx)(uC.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Ss.jsx)(uC.c, {
            name: "flag"
          })
        }), null !== Es && (0, Ss.jsx)(wo, {
          bind: Cs.markers.bindMarker(TP),
          look: "house",
          label: ks("greenvilleGame:tutMarkHome"),
          children: (0, Ss.jsx)(uC.c, {
            name: "house"
          })
        })]
      })
    }
    var rP = ts(42775),
      ZP = ts(42781);
    class QP {
      constructor(ss, Cs, ts) {
        this.api = ss, this.localPlayerId = Cs, this.muffle = ts, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ss.preloadSounds(["thunderRain"])
      }
      strike(ss, Cs, ts) {
        const ks = this.api.getCameraPosition(),
          os = Math.hypot(ks[0] - ss, ks[2] - Cs);
        if (os > 160) return;
        if ("underground" !== this.muffle()) {
          var Es;
          const ss = .55 * (1 - .6 * os / 160) * (ts ? .35 : 1);
          null === (Es = this.flashAnimation) || void 0 === Es || Es.cancel(), this.flashAnimation = this.flash.animate([{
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
        const Ps = setTimeout((() => {
          this.thunders.delete(Ps), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - os / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), os / 60 * 1e3);
        this.thunders.add(Ps)
      }
      dispose() {
        var ss;
        null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel(), this.flash.remove();
        for (const Cs of this.thunders) clearTimeout(Cs);
        this.thunders.clear()
      }
    }
    const JP = {
        rain: {
          style: ZP.b,
          rate: .6
        },
        storm: {
          style: ZP.b,
          rate: 1
        },
        snow: {
          style: {
            ...ZP.d,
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
      IP = "greenvilleWeatherView";
    class YP {
      constructor(ss, Cs, ts) {
        this.api = ss, this.localPlayerId = Cs, this.name = ts, this.sound = null, ss.preloadSounds([ts])
      }
      set(ss, Cs) {
        0 === ss ? this.stop() : this.sound ? this.sound.setRelativeVolume(ss).setMuffle(Cs) : this.sound = this.api.playSound(this.localPlayerId, this.name, ss, 1, void 0, !0).setMuffle(Cs)
      }
      stop() {
        var ss;
        null === (ss = this.sound) || void 0 === ss || ss.stop(), this.sound = null
      }
    }
    class dP {
      constructor(ss, Cs, ts) {
        this.api = ss, this.localPlayerId = Cs, this.publishWeather = ts, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new QP(ss, Cs, (() => this.muffle())), this.rain = new YP(ss, Cs, "rainLoop"), this.roofPatter = new YP(ss, Cs, "rainOnRoofLoop"), ss.prepareSoundMuffle("underground")
      }
      sD(ss) {
        if ("weather" === ss[0]) this.weather = ss[1], this.publishWeather(this.weather);
        else if ("lightning" === ss[0]) {
          var Cs, ts;
          this.lightning.strike(ss[1], ss[2], null !== (Cs = null === (ts = this.precipitation) || void 0 === ts ? void 0 : ts.isRoofed()) && void 0 !== Cs && Cs)
        } else this.inCabin = ss[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ss, Cs) {
        this.inSewers = Cs;
        const ts = performance.now(),
          ks = 0 === this.lastMs ? 0 : Math.min(ts - this.lastMs, 250);
        if (this.lastMs = ts, this.shown !== this.weather && 0 === this.strength) {
          var os, Es;
          this.shown = this.weather;
          const ss = null === (os = JP[this.shown]) || void 0 === os ? void 0 : os.style;
          var Ps;
          if (ss && ss !== (null === (Es = this.precipitation) || void 0 === Es ? void 0 : Es.style)) null === (Ps = this.precipitation) || void 0 === Ps || Ps.dispose(), this.precipitation = new rP.c(this.api, ss)
        }
        const Os = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Os > this.strength ? Math.min(Os, this.strength + ks / 2e4) : Math.max(Os, this.strength - ks / 2e4);
        const zs = JP[this.shown];
        zs && this.precipitation.onAfterRender(ss, this.strength * zs.rate);
        const hs = (null === zs || void 0 === zs ? void 0 : zs.style) === ZP.b ? this.strength * zs.rate : 0;
        this.rain.set(.35 * hs, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * hs : 0, null)
      }
      dispose() {
        var ss;
        null === (ss = this.precipitation) || void 0 === ss || ss.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const eP = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      NP = {
        clear: eP,
        rain: {
          ...eP,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...eP,
          deliveryGold: 1.5
        },
        snow: {
          ...eP,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...eP,
          smugglerPrice: .75
        }
      },
      mP = {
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

    function jP(ss) {
      let {
        controller: Cs
      } = ss;
      (0, ws.g)(IP, null);
      const {
        t: ts
      } = (0, cs.F)(), ks = Cs ? Cs.getWeather() : "clear";
      if ("clear" === ks) return null;
      const {
        modifier: os,
        icon: Es,
        nameKey: Ps,
        perkKey: Os,
        perk: zs
      } = mP[ks], hs = ts(Os, {
        percent: Math.round(100 * Math.abs(NP[ks][zs] - 1))
      });
      return (0, Ss.jsx)(Hs.d, {
        placement: "statBars",
        children: (0, Ss.jsxs)("div", {
          className: fs()("GreenvilleWeatherChip", os),
          role: "img",
          "aria-label": `${ts(Ps)}: ${hs}`,
          children: [(0, Ss.jsx)(uC.c, {
            name: Es,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Ss.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: hs
          })]
        })
      })
    }
    const sO = function(ss, Cs, ts, ks) {
      let ps, {
        localPlayerId: qs
      } = ks;
      const fs = new Zk((ss => {
          Es.j.vx(rk, ss)
        })),
        Hs = new Ds((ss => {
          Es.j.vx(xs, ss)
        }), fs.holdFor),
        Ts = {
          onGain: () => {
            ps.playSound(qs, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ss, Cs) => {
            ps.playSound(qs, "pickUp", .3, 1 + .5 * ss / Math.max(1, Cs - 1))
          }
        },
        Ms = [],
        ws = {
          open: ss => {
            for (const Cs of Ms) Cs !== ss && Cs.onMenuClosed();
            (0, zs.F)()
          },
          close: zs.o,
          dismiss: zs.r
        },
        Xs = new ut((ss => {
          Es.j.vx(At, ss)
        }), ws, ((ss, Cs) => {
          ps.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ss,
            greenvilleOreSellRequestId: Cs
          })
        })),
        As = new SC((ss => {
          Es.j.vx(XC, ss)
        }), ws, ((ss, Cs) => {
          ps.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ss,
            greenvilleDemolitionPickRequestId: Cs
          })
        })),
        Ss = new ZC((ss => {
          Es.j.vx(iC, ss)
        }), ws, ((ss, Cs) => {
          ps.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ss,
            greenvilleGaragePickRequestId: Cs
          })
        })),
        us = new so((ss => {
          Es.j.vx(Nk, ss)
        })),
        ns = new fk((ss => {
          Es.j.vx(Dk, ss)
        }), (ss => {
          Es.j.vx(qk, ss)
        })),
        vs = new EE(function(ss) {
          return "profIsland" === ss ? cE : bE
        }(ts), (ss => {
          Es.j.vx(CE, ss)
        }), (ss => {
          Es.j.vx(tE, ss)
        }), (ss => {
          Es.j.vx(kE, ss)
        })),
        ls = new vo((ss => {
          Es.j.vx(uo, ss)
        }), ws, vs);
      let Vs = null,
        Gs = null,
        as = null,
        Fs = null;
      const Bs = new st((ss => {
          Es.j.vx(mC, ss)
        }), (ss => {
          Es.j.vx(jC, ss)
        }), ws, (ss => {
          ps.sendMessageToServer("greenvilleLumberAction", ss)
        })),
        bs = new Zt((ss => {
          Es.j.vx(Wt, ss)
        }), (ss => {
          Es.j.vx(it, ss)
        }), ws, (ss => {
          ps.sendMessageToServer("greenvilleFarmAction", ss)
        })),
        cs = new rE((ss => {
          Es.j.vx(WE, ss)
        }), ws, ((ss, Cs, ts) => {
          ps.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ss,
            smugglerSlot: Cs,
            greenvilleSmuggleRequestId: ts
          })
        }), (() => {
          (0, Ps.e)(ps, qs)
        }));
      Ms.push(Xs, As, Ss, Bs, bs, cs, ls);
      let Ks = null,
        Rs = null,
        Ls = null;
      return {
        onCreate: ss => {
          ps = ss, vs.start(ss), Vs = new So(us), Gs = new qo(ss, us), Fs = ts ? null : new dP(ss, qs, (ss => {
            Es.j.vx(IP, ss)
          })), as = new AP(new hs.c(Ao, "greenvilleGame:marketDistance"), (ss => {
            Es.j.vx(fP, ss)
          }), (Cs => {
            ss.sendMessageToServer("greenvilleTutorialAction", Cs)
          }), fs.celebrate, vs), Ks = (0, zs.S)((0, os.createElement)(os.Fragment, null, (0, os.createElement)(hP, {
            controller: ns,
            nav: vs
          }), (0, os.createElement)(Ns, {
            controller: Hs
          }), (0, os.createElement)(Yk, {
            controller: fs
          }), (0, os.createElement)(To, {
            market: us,
            markers: Vs
          }), (0, os.createElement)(iP, {
            controller: as
          }), (0, os.createElement)(nP, {
            controller: as
          }), (0, os.createElement)(ko, {
            controller: us
          }), (0, os.createElement)(RP, {
            controller: as
          }), (0, os.createElement)(LE, {
            controller: ns
          }), (0, os.createElement)(jP, {
            controller: Fs
          }), (0, os.createElement)(gk, {
            controller: ns
          }, (0, os.createElement)(KP), (0, os.createElement)(aE, {
            controller: vs,
            onOpen: ls.open
          }), (0, os.createElement)(xC, {
            sounds: Ts
          }), (0, os.createElement)(xk, {
            controller: bs
          }), (0, os.createElement)(Eo, {
            controller: us
          }), (0, os.createElement)(Xt, {
            controller: Bs
          })), (0, os.createElement)(UE, {
            controller: ns
          })), {
            content: (0, os.createElement)(os.Fragment, null, (0, os.createElement)(Vt, {
              controller: Xs
            }), (0, os.createElement)(WC, {
              controller: As
            }), (0, os.createElement)(IC, {
              controller: Ss
            }), (0, os.createElement)(wt, {
              controller: Bs
            }), (0, os.createElement)(hk, {
              controller: bs
            }), (0, os.createElement)(mE, {
              controller: cs
            }), (0, os.createElement)(lE, {
              controller: ls,
              nav: vs
            })),
            onClose: () => {
              for (const ss of Ms) ss.onMenuClosed()
            }
          }), Rs = (0, zs.L)(ls.open), Ls = (0, Os.x)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: ls.open
          })
        },
        onClose: () => {
          var ss;
          Ks(), Rs(), Ls(), vs.dispose(), fs.dispose(), Hs.dispose(), Xs.dropPresses(), As.dropPresses(), Ss.dropPresses(), Vs.waypoints.dispose(), Gs.dispose(), Bs.dropPresses(), bs.dropPresses(), as.dispose(), cs.dropPresses(), null === (ss = Fs) || void 0 === ss || ss.dispose()
        },
        onAfterRender: (ss, Cs) => {
          var ts;
          const ks = ps.getPositionView(qs);
          Vs.frame(Cs, ks), Gs.frame(), as.frame(Cs, ks), vs.frame(Cs, ks, ps.isLocalPlayerInVehicle()), null === (ts = Fs) || void 0 === ts || ts.frame(Cs.cameraPosition, vs.isInSewers())
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          "greenvilleBackpack" === ss ? Hs.sD(Cs) : "greenvilleOreBuyer" === ss ? Xs.sD(Cs) : "greenvilleLumberMill" === ss ? Bs.sD(Cs) : "greenvilleDemolition" === ss ? As.sD(Cs) : "greenvilleGarage" === ss ? Ss.sD(Cs) : "greenvilleFarmBoard" === ss ? bs.sD(Cs) : "greenvilleSmuggler" === ss ? cs.sD(Cs) : "greenvilleMarket" === ss ? us.sD(Cs) : "greenvilleHud" === ss ? ns.sD(Cs) : "greenvilleLevelUp" === ss ? fs.sD(Cs) : "greenvillePlots" === ss ? vs.sD(Cs) : "greenvilleMapMarkers" === ss ? vs.receiveMarkers(Cs) : "greenvilleTutorial" === ss ? as.sD(Cs) : "greenvilleWeather" === ss && Fs.sD(Cs)
        }
      }
    }
  },
  42327: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      h: () => Es
    });
    const ks = 1 / .6,
      os = {
        kind: "smokePuff"
      };
    class Es {
      constructor(ss, Cs, ts) {
        this.style = ss, this.capacity = Cs, this.half = ts, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Cs, ts) {
        let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return ts !== this.lastFrame && (this.lastFrame = ts, this.particles || (this.particles = ss.createParticles(function(ss, Cs) {
          const [
            [ts, Es, Ps],
            [Os, zs, hs]
          ] = ss.colours;
          return {
            texture: ss.soft ? os : "square_particle",
            capacity: Cs,
            minLifeTime: ss.life[0] / ks,
            maxLifeTime: ss.life[1] / ks,
            minEmitPower: ss.power[0] * ks,
            maxEmitPower: ss.power[1] * ks,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * ks * ks, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [ts, Es, Ps, ss.alpha],
              maxColor: [Os, zs, hs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [ts, Es, Ps, 0],
              maxColor: [Os, zs, hs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: Cs,
          half: this.half
        })), this.particles.moveTo(Cs, this.half), this.particles.emit(Es), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  42775: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(91);
    class os {
      constructor(ss, Cs) {
        this.api = ss, this.style = Cs, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, ks.isMobile)() ? Cs.touch : Cs.desktop;
        const {
          half: ts,
          low: os,
          high: Es
        } = Cs.box;
        this.boxHalfExtents = [ts, (Es - os) / 2, ts]
      }
      onAfterRender(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ts = performance.now(),
          ks = 0 === this.lastMs ? 0 : Math.min(ts - this.lastMs, 250) / 1e3;
        this.lastMs = ts;
        const {
          half: os,
          low: Es,
          high: Ps
        } = this.style.box, Os = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > os;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], Os && this.dispose(), (Os || ts >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = ts + 250, this.roofed = this.hasRoof(ss)), !this.api.particlesEnabled()) return void this.dispose();
        const zs = this.tier.perS * Cs;
        if (this.roofed || zs <= 0) return void(this.budget = 0);
        const hs = this.at;
        let ps;
        hs[0] = ss[0], hs[1] = ss[1] + (Es + Ps) / 2, hs[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + zs * ks, zs / 4), ps = Math.floor(this.budget), this.budget -= ps) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: hs,
          half: this.boxHalfExtents
        }), ps = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), ps > 0 && (this.system.moveTo(hs, this.boxHalfExtents), this.system.emit(ps))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [Cs, ts, ks] = ss;
        const os = Math.floor(Cs),
          Es = Math.floor(ks);
        let Ps = 0;
        for (let Os = Math.floor(ts) + 1; Os <= Math.floor(ts) + this.style.box.high; Os++)
          if (Ps = this.api.isSolidToPlayerBlockId(this.api.getBlockId(os, Os, Es)) ? Ps + 1 : 0, Ps >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  42751: (ss, Cs, ts) => {
    function ks(ss) {
      return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  42781: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => xs,
      d: () => zs
    });
    var ks = ts(3402),
      os = ts(42327);

    function Es(ss, Cs, ts, ks) {
      let [os, Es, Ps] = ss;
      return [{
        timeFraction: 0,
        minColor: [os, Es, Ps, 0]
      }, {
        timeFraction: ts,
        minColor: [os, Es, Ps, Cs]
      }, {
        timeFraction: ks,
        minColor: [os, Es, Ps, Cs]
      }, {
        timeFraction: 1,
        minColor: [os, Es, Ps, 0]
      }]
    }
    const Ps = [8, 12],
      Os = .3,
      zs = {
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
          minLifeTime: Ps[0] / os.e,
          maxLifeTime: Ps[1] / os.e,
          minEmitPower: 1.1 * os.e * .8,
          maxEmitPower: 1.1 * os.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Os, -1, Os],
          colorGradients: Es([245, 250, 255], .9, .12, .85),
          blendMode: ks.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      hs = [.9, 1.2],
      ps = [.04, .1],
      xs = {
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
          minLifeTime: hs[0] / os.e,
          maxLifeTime: hs[1] / os.e,
          minEmitPower: 14 * os.e * .9,
          maxEmitPower: 14 * os.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [ps[0], -1, ps[0]],
          dir2: [ps[1], -1, ps[1]],
          colorGradients: Es([190, 210, 235], .6, .08, .9),
          blendMode: ks.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  42764: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os,
      f: () => Ps
    });
    var ks = ts(11557);
    const os = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Es = [150, 150, 150],
      Ps = -2147483648;
    class Os {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var Cs, ts, Ps, Os, zs;
        const hs = this.byId.get(ss);
        if (void 0 !== hs) return hs;
        const ps = null !== (Cs = null === (ts = ks.g[ss]) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : "",
          xs = ps.split("|")[0],
          Ds = null !== (Ps = this.averages[ps]) && void 0 !== Ps ? Ps : this.averages[xs],
          qs = null !== (Os = null !== (zs = null === Ds || void 0 === Ds ? void 0 : Ds[0]) && void 0 !== zs ? zs : os[xs]) && void 0 !== Os ? Os : 0 === (null === Ds || void 0 === Ds ? void 0 : Ds.length) ? null : Es;
        return this.byId.set(ss, qs), qs
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let Cs = 1; Cs < 65536; Cs++) void 0 !== ks.g[Cs] && null !== this.get(Cs) && (ss[Cs] = 1);
        return ss
      }
      drawPixel(ss, Cs, ts, ks, os, Es) {
        const Os = function(ss, Cs, ts) {
            const ks = ss - Cs + (ss - ts);
            return Math.max(.65, Math.min(1.2, .97 + .055 * ks))
          }(ks, os === Ps ? ks : os, Es === Ps ? ks : Es),
          zs = this.get(ts);
        ss[Cs] = zs[0] * Os, ss[Cs + 1] = zs[1] * Os, ss[Cs + 2] = zs[2] * Os, ss[Cs + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);