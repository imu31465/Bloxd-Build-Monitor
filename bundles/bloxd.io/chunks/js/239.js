export const id = 239;
export const ids = [239];
export const modules = {
  35981: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      g: () => Cr,
      k: () => Kr
    });
    var pr = tr(72);
    const sr = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(rr) {
        var Lr;
        return null !== (Lr = this.inFlight.get(rr)) && void 0 !== Lr ? Lr : 0
      }
      setInFlight(rr, Lr) {
        this.getInFlight(rr) !== Lr && (this.inFlight.set(rr, Lr), this.notify())
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      getLanding(rr) {
        var Lr, tr;
        return null !== (Lr = null === (tr = this.landings.get(rr)) || void 0 === tr ? void 0 : tr.at(-1)) && void 0 !== Lr ? Lr : null
      }
      hasLanding(rr, Lr) {
        var tr, pr;
        return null !== (tr = null === (pr = this.landings.get(rr)) || void 0 === pr ? void 0 : pr.includes(Lr)) && void 0 !== tr && tr
      }
      addLanding(rr, Lr) {
        var tr;
        const pr = null !== (tr = this.landings.get(rr)) && void 0 !== tr ? tr : [];
        return this.landings.set(rr, [...pr, Lr]), this.notify(), () => {
          this.landings.set(rr, this.landings.get(rr).filter((rr => rr !== Lr))), this.notify()
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
    };

    function Kr(rr, Lr) {
      const [tr, Kr] = (0, pr.useState)((() => sr.getInFlight(rr)));
      return (0, pr.useLayoutEffect)((() => {
        const Lr = () => {
          Kr(sr.getInFlight(rr))
        };
        return Lr(), sr.subscribe(Lr)
      }), [rr]), Math.max(0, Lr - tr)
    }

    function Cr(rr, Lr) {
      let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, pr.useLayoutEffect)((() => {
        if (tr) return sr.addLanding(rr, Lr.current)
      }), [rr, Lr, tr])
    }
  },
  41978: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(41987);
    async function sr() {
      const {
        averageColors: rr
      } = await tr.e(250).then((() => tr(36146)));
      return new pr.d(rr)
    }
  },
  41949: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr
    });
    var pr = tr(38899),
      sr = tr(1317),
      Kr = tr(1389),
      Cr = tr(40768),
      br = tr(40825);
    class kr {
      constructor(rr, Lr) {
        var tr;
        this.classes = rr, this.distanceKey = Lr, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.oB = !1, this.vx = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.vx), null === (tr = window.visualViewport) || void 0 === tr || tr.addEventListener("resize", this.vx)
      }
      bindMarker(rr) {
        const Lr = this.refs.get(rr);
        if (Lr) return Lr;
        const tr = Lr => {
          var pr;
          null === (pr = this.markers.get(rr)) || void 0 === pr || pr.stopObserving(), this.markers.delete(rr), Lr && !this.oB ? (this.markers.set(rr, this.mount(Lr)), this.refs.set(rr, tr)) : this.refs.delete(rr)
        };
        return this.refs.set(rr, tr), tr
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(rr) {
        this.render = rr
      }
      update(rr, Lr, tr, pr, sr) {
        const Kr = this.markers.get(rr);
        Kr && (Kr.target ??= [0, 0, 0], Kr.target[0] = Lr, Kr.target[1] = tr, Kr.target[2] = pr, this.place(Kr), this.qK(Kr, sr && Math.hypot(Lr - sr[0], tr - sr[1], pr - sr[2])))
      }
      dispose() {
        var rr;
        this.oB = !0, window.removeEventListener("resize", this.vx), null === (rr = window.visualViewport) || void 0 === rr || rr.removeEventListener("resize", this.vx);
        for (const Lr of this.markers.values()) Lr.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(rr) {
        const {
          render: Lr,
          viewport: tr
        } = this;
        if (!Lr || !rr.target) return;
        const pr = (50 - Lr.screenBandPct.y) / 100 * tr.height,
          sr = {
            x: rr.halfSize.width + 8,
            top: rr.halfSize.height + 8,
            bottom: rr.halfSize.height + rr.labelsBelow + pr
          },
          Kr = Lr.projectWorldPosToViewport(rr.target),
          kr = null !== Kr && void 0 !== Kr ? Kr : Lr.projectWorldPosToScreenPos(rr.target),
          Sr = (0, br.e)({
            x: kr.x,
            y: kr.y,
            text: Kr
          }, sr, tr);
        (0, Cr.b)(rr.root, Math.round(100 * Sr.x) / 100, Math.round(100 * Sr.y) / 100)
      }
      qK(rr, Lr) {
        if (null === Lr) return void(null !== rr.metres && (rr.metres = null, rr.distance.textContent = ""));
        const tr = Date.now();
        (null === rr.metres || (0, pr.c)(Lr, rr.metres, rr.metresShownAt)) && (rr.metres = Math.round(Lr), rr.metresShownAt = tr, rr.distance.textContent = (0, sr.v)(Kr.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(rr.metres)
        }))
      }
      mount(rr) {
        const Lr = {
            root: rr,
            distance: rr.querySelector(`.${this.classes.distance}`),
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
          tr = rr.querySelector(`.${this.classes.labels}`),
          pr = new ResizeObserver((() => {
            Lr.halfSize = {
              width: Math.max(rr.offsetWidth, tr.offsetWidth) / 2,
              height: rr.offsetHeight / 2
            }, Lr.labelsBelow = tr.offsetTop + tr.offsetHeight - rr.offsetHeight, this.place(Lr)
          }));
        return pr.observe(rr, {
          box: "border-box"
        }), pr.observe(tr, {
          box: "border-box"
        }), Lr.stopObserving = () => {
          pr.disconnect()
        }, Lr
      }
    }
  },
  41960: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => eC
    });
    const pr = "ore sell",
      sr = "lumber ",
      Kr = "farm ",
      Cr = ["market", "demolition", "mining", "woodcutting", "farming"],
      br = "tutorial ";
    var kr = tr(72),
      Sr = tr(33),
      Rr = tr(40872),
      Nr = tr(40998),
      yr = tr(3677),
      qr = tr(3672),
      Br = tr(41949),
      ar = tr(4648);
    const er = "greenvilleBackpackView";
    class Zr {
      constructor(rr, Lr) {
        this.qN = rr, this.onCentredBurst = Lr, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      WN(rr) {
        if ("hide" === rr[0]) this.view = null;
        else if ("show" === rr[0]) {
          var Lr, tr;
          const pr = rr[3];
          this.view = {
            Ky: rr[1],
            shardsPerItem: rr[2],
            total: pr.reduce(((rr, Lr) => {
              let [, tr] = Lr;
              return rr + tr
            }), 0),
            contents: pr,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Lr = null === (tr = this.view) || void 0 === tr ? void 0 : tr.unload) && void 0 !== Lr ? Lr : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${rr[0]} with no backpack shown`);
          if ("unload" === rr[0]) {
            const Lr = this.view.total >= this.view.Ky && !(0, ar.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: rr[1],
                bursting: Lr
              }
            }, Lr && this.startBurst()
          } else {
            var pr, sr;
            const Lr = rr[1],
              tr = this.view.contents.find((rr => {
                let [tr] = rr;
                return tr === Lr
              })),
              Kr = this.view.contents.filter((rr => {
                let [tr] = rr;
                return tr !== Lr
              })),
              Cr = null !== (pr = null === tr || void 0 === tr ? void 0 : tr[1]) && void 0 !== pr ? pr : 0,
              br = null !== (sr = null === tr || void 0 === tr ? void 0 : tr[2]) && void 0 !== sr ? sr : 0;
            "shard" === rr[0] ? this.view = {
              ...this.view,
              contents: [...Kr, [Lr, Cr, br + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Kr, [Lr, Cr + 1, 0]],
              arrival: {
                item: Lr,
                token: ++this.arrivalToken,
                fromShards: br > 0
              }
            }
          }
        }
        this.qN(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var rr;
          this.burstTimer = null;
          const Lr = null === (rr = this.view) || void 0 === rr ? void 0 : rr.unload;
          Lr && (this.view = {
            ...this.view,
            unload: {
              ...Lr,
              bursting: !1
            }
          }, this.qN(this.view))
        }), 900)
      }
    }
    var vr = tr(1218),
      wr = tr.n(vr),
      xr = tr(38839),
      jr = tr(2227),
      gr = tr(3939),
      cr = tr(1669);
    const lr = "data:image/png;base64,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";
    var fr = tr(1423);
    const ur = (0, kr.forwardRef)((function(rr, Lr) {
      let {
        contents: tr,
        Ky: pr,
        full: sr,
        children: Kr
      } = rr;
      const Cr = [...tr].sort(((rr, Lr) => {
        let [tr] = rr, [pr] = Lr;
        return tr.localeCompare(pr)
      }));
      let br = 0;
      return (0, fr.jsxs)("div", {
        ref: Lr,
        className: "GreenvilleBackpackBag",
        children: [Kr, (0, fr.jsx)("img", {
          className: wr()("GreenvilleBackpackArt", {
            Full: sr
          }),
          src: lr,
          alt: "",
          draggable: !1
        }), (0, fr.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: Cr.map((rr => {
            let [Lr, tr] = rr;
            const sr = Math.min(1 - br, tr / pr),
              Kr = (0, fr.jsx)(Er, {
                item: Lr,
                below: br,
                share: sr
              }, Lr);
            return br += sr, Kr
          }))
        })]
      })
    }));

    function Hr() {
      const rr = new Image;
      rr.src = lr, rr.decode().catch((rr => {
        console.error("[greenville] backpack art failed to load", rr)
      }))
    }
    const Er = (0, kr.memo)((function(rr) {
      let {
        item: Lr,
        below: tr,
        share: pr
      } = rr;
      return (0, fr.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${tr})`,
          height: `calc(var(--rise) * ${pr} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((rr, tr) => (0, fr.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, fr.jsx)(jr.b, {
            itemName: Lr,
            amount: 0
          })
        }, tr)))
      })
    }));
    var Yr = tr(88),
      Fr = tr(26),
      ir = tr(2299),
      nr = tr(1317);
    const Dr = [{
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

    function Tr(rr, Lr) {
      const tr = rr.getBoundingClientRect(),
        pr = Lr.left + Lr.width / 2 - (tr.left + tr.width / 2);
      return rr.animate([{
        transform: `translate(${pr}px, ${Lr.bottom-tr.bottom}px) scale(${Lr.width/tr.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Jr(rr) {
      let {
        view: Lr,
        bursting: tr,
        bagRef: pr,
        cornerBag: sr,
        leftFrom: Kr
      } = rr;
      const {
        t: Cr
      } = (0, nr.z)(), {
        isTouchScreen: br
      } = (0, Fr.q)(["isTouchScreen"]), Sr = (0, kr.useRef)(null), Rr = (0, kr.useRef)(tr).current;
      return (0, kr.useLayoutEffect)((() => {
        const rr = Sr.current,
          Lr = Rr || (0, ar.e)() ? null : Tr(rr, sr.current.getBoundingClientRect());
        return () => {
          Kr.current = rr.getBoundingClientRect(), null === Lr || void 0 === Lr || Lr.cancel()
        }
      }), [Rr, sr, Kr]), (0, kr.useLayoutEffect)((() => {
        if (!tr || (0, ar.e)()) return;
        const rr = pr.current.animate(Dr, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          rr.cancel()
        }
      }), [tr, pr]), (0, Yr.createPortal)((0, fr.jsxs)("div", {
        className: wr()("GreenvilleBackpackSpotlight", {
          Bursting: tr
        }),
        role: "status",
        children: [(0, fr.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: Cr("greenvilleGame:backpackFull")
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, fr.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, fr.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, fr.jsx)("div", {
            ref: Sr,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, fr.jsx)(ur, {
              ref: pr,
              contents: Lr.contents,
              Ky: Lr.Ky,
              full: !tr
            })
          })]
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: [br && Cr("greenvilleGame:backpackReturnSurfaceTouch"), !br && (0, fr.jsxs)(fr.Fragment, {
            children: [(0, fr.jsx)(ir.d, {
              noaAction: "SpecialAction2"
            }), Cr("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Wr = tr(2237),
      Pr = tr(41962);
    const or = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Or = 1;

    function Ar(rr) {
      let {
        x: Lr,
        y: tr
      } = rr;
      return {
        x: Math.min(Math.max(Lr, 32), window.innerWidth - 32),
        y: Math.min(Math.max(tr, 32), window.innerHeight - 32)
      }
    }

    function dr(rr) {
      let {
        unload: Lr,
        from: tr
      } = rr;
      const pr = (0, gr.d)(),
        [sr, Kr] = (0, kr.useState)([]),
        [Cr, br] = (0, kr.useState)([]),
        Sr = (0, kr.useRef)(null),
        Rr = (0, kr.useRef)(null === Lr || void 0 === Lr ? void 0 : Lr.token);
      (0, kr.useLayoutEffect)((() => {
        if (null !== Lr && Lr.token !== Rr.current && (Rr.current = Lr.token, !pr && !(0, ar.e)())) {
          const rr = function(rr, Lr) {
            const tr = Math.max(1, Math.min(4, Math.floor(14 / rr.items.length))),
              pr = [];
            for (const [Kr, Cr] of rr.items) {
              const rr = Math.min(Cr, tr);
              for (let Lr = 0; Lr < rr; Lr++) pr.push({
                item: Kr,
                gain: Lr === rr - 1 ? Cr : null
              })
            }
            const sr = {
              x: Lr.left + Lr.width / 2,
              y: Lr.top + .55 * Lr.height
            };
            return pr.map(((rr, tr) => {
              let {
                item: Kr,
                gain: Cr
              } = rr;
              const br = (240 * (tr + .5) / pr.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                kr = Lr.height * (.6 + .35 * Math.random());
              return {
                id: Or++,
                item: Kr,
                order: tr,
                from: sr,
                burstTo: Ar({
                  x: sr.x + Math.cos(br) * kr,
                  y: sr.y + Math.sin(br) * kr
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Cr
              }
            }))
          }(Lr, tr.current.getBoundingClientRect());
          Kr((Lr => [...Lr, ...rr]))
        }
      }), [Lr]), (0, kr.useEffect)((() => () => {
        var rr;
        null === (rr = Sr.current) || void 0 === rr || rr.cancel()
      }), []);
      const Nr = (0, kr.useCallback)(((rr, Lr) => {
          var tr;
          null !== Lr && void 0 !== Lr && Lr.slot && (null === (tr = Sr.current) || void 0 === tr || tr.cancel(), Sr.current = Lr.element.animate(or, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Lr && null !== rr.gain) {
            const tr = Lr.element.getBoundingClientRect(),
              pr = {
                id: rr.id,
                item: rr.item,
                count: rr.gain,
                at: {
                  x: tr.left + tr.width / 2,
                  y: tr.top
                }
              };
            br((rr => [...rr, pr]))
          }
          Kr((Lr => Lr.filter((Lr => Lr.id !== rr.id))))
        }), []),
        yr = (0, kr.useCallback)((rr => {
          br((Lr => Lr.filter((Lr => Lr.id !== rr))))
        }), []);
      return (0, Yr.createPortal)((0, fr.jsxs)(fr.Fragment, {
        children: [sr.map((rr => (0, fr.jsx)(Xr, {
          flight: rr,
          onLanded: Nr
        }, rr.id))), Cr.map((rr => (0, fr.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: rr.at.x,
            top: rr.at.y
          },
          onAnimationEnd: () => {
            yr(rr.id)
          },
          children: ["+", rr.count, (0, fr.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, fr.jsx)(jr.b, {
              itemName: rr.item,
              amount: 0
            })
          })]
        }, rr.id)))]
      }), document.body)
    }

    function Ir(rr, Lr, tr) {
      let {
        x: pr,
        y: sr
      } = rr;
      return `translate(${pr}px, ${sr}px) scale(${Lr}) rotate(${tr}deg)`
    }

    function Xr(rr) {
      let {
        flight: Lr,
        onLanded: tr
      } = rr;
      const pr = (0, kr.useRef)(null);
      return (0, kr.useEffect)((() => {
        const {
          from: rr,
          burstTo: sr,
          spinDeg: Kr,
          order: Cr
        } = Lr, br = pr.current, kr = br.animate([{
          transform: Ir(rr, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: Ir(sr, 1.3, Kr),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Cr,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let Sr = null;
        return kr.onfinish = () => {
          const rr = function(rr) {
            const Lr = Wr.gameBridge.latest("hotbar").items.findIndex((Lr => (null === Lr || void 0 === Lr ? void 0 : Lr.name) === rr)),
              tr = -1 === Lr ? null : (0, Pr.c)(Lr);
            if (null !== tr) return {
              element: tr,
              slot: !0
            };
            const pr = document.querySelector(".HotBar");
            return null === pr ? null : {
              element: pr,
              slot: !1
            }
          }(Lr.item);
          if (null === rr) return void tr(Lr, null);
          const pr = rr.element.getBoundingClientRect();
          Sr = br.animate([{
            transform: Ir(sr, 1.3, Kr),
            easing: "ease-out"
          }, {
            transform: Ir({
              x: sr.x,
              y: sr.y - 24
            }, 1.4, 1.1 * Kr),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: Ir({
              x: pr.left + pr.width / 2,
              y: pr.top + pr.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Cr,
            fill: "both"
          }), Sr.onfinish = () => {
            tr(Lr, rr)
          }
        }, () => {
          kr.onfinish = null, kr.cancel(), null !== Sr && (Sr.onfinish = null, Sr.cancel())
        }
      }), [Lr, tr]), (0, fr.jsx)("div", {
        ref: pr,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, fr.jsx)(jr.b, {
          itemName: Lr.item,
          amount: 0
        })
      })
    }
    const Mr = [{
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
      hr = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let mr = 1;

    function Gr(rr) {
      let {
        controller: Lr
      } = rr;
      (0, cr.g)(er, null), (0, kr.useEffect)(Hr, []);
      const tr = Lr.getView();
      return null === tr ? null : (0, fr.jsx)(xr.g, {
        placement: "bottomLeft",
        children: (0, fr.jsx)(Qr, {
          view: tr
        })
      })
    }

    function Qr(rr) {
      let {
        view: Lr
      } = rr;
      const tr = (0, gr.d)(),
        [pr, sr] = (0, kr.useState)([]),
        Kr = (0, kr.useRef)(null),
        Cr = (0, kr.useRef)(null),
        br = (0, kr.useRef)(null),
        Sr = (0, kr.useRef)(null),
        Rr = (0, kr.useRef)([]),
        Nr = (0, kr.useRef)({
          arrival: Lr.arrival,
          showToken: Lr.showToken
        }),
        {
          arrival: yr,
          showToken: qr,
          unload: Br
        } = Lr,
        er = null !== Br && Br.bursting;
      (0, kr.useLayoutEffect)((() => {
        var rr;
        if (qr !== Nr.current.showToken) sr([]);
        else if (null !== yr && yr.token !== (null === (rr = Nr.current.arrival) || void 0 === rr ? void 0 : rr.token) && !(0, ar.e)()) {
          const rr = {
            id: mr++,
            item: yr.item,
            fromShards: yr.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          sr((Lr => Lr.length < 6 ? [...Lr, rr] : Lr))
        }
        Nr.current = {
          arrival: yr,
          showToken: qr
        }
      }), [yr, qr]), (0, kr.useEffect)((() => () => {
        for (const rr of Rr.current) rr.cancel()
      }), []);
      const Zr = (0, kr.useCallback)((() => {
          for (const rr of Rr.current) rr.cancel();
          Rr.current = [Kr.current.animate(Mr, {
            duration: 300,
            easing: "ease-out"
          }), Sr.current.animate(hr, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        vr = (0, kr.useCallback)((rr => {
          sr((Lr => Lr.filter((Lr => Lr.id !== rr)))), Zr()
        }), [Zr]),
        xr = Lr.total - pr.length,
        cr = xr >= Lr.Ky,
        lr = !tr && (cr || er);
      (0, kr.useLayoutEffect)((() => {
        const rr = br.current;
        if (lr || null === rr) return;
        if (br.current = null, (0, ar.e)()) return;
        const Lr = Tr(Kr.current, rr);
        return () => {
          Lr.cancel()
        }
      }), [lr]);
      const Hr = Lr.contents.map((rr => {
          let [tr, sr, Kr] = rr;
          const Cr = pr.filter((rr => rr.item === tr)),
            br = Cr.some((rr => rr.fromShards));
          return [tr, sr - Cr.length, br ? Lr.shardsPerItem : Kr]
        })),
        Er = Hr.filter((rr => {
          let [, Lr, tr] = rr;
          return Lr > 0 || tr > 0
        })).reverse().slice(0, 4);
      return (0, fr.jsxs)("div", {
        className: wr()("GreenvilleBackpack", {
          Away: lr
        }),
        children: [(0, fr.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, fr.jsx)("span", {
            ref: Sr,
            className: wr()("GreenvilleBackpackTotal", {
              Full: cr
            }),
            children: xr
          }), (0, fr.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Lr.Ky]
          })]
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, fr.jsx)(ur, {
            ref: Kr,
            contents: Hr,
            Ky: Lr.Ky,
            full: cr,
            children: pr.map((rr => (0, fr.jsx)(zr, {
              drop: rr,
              onLanded: vr
            }, rr.id)))
          }), lr && (0, fr.jsx)(Jr, {
            view: Lr,
            bursting: er,
            bagRef: Cr,
            cornerBag: Kr,
            leftFrom: br
          }), (0, fr.jsx)(dr, {
            unload: Br,
            from: lr ? Cr : Kr
          }), (0, fr.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Er.length > 0 && (0, fr.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Er.map((rr => {
                let [tr, pr, sr] = rr;
                return (0, fr.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, fr.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, fr.jsx)(jr.b, {
                      itemName: tr,
                      amount: 0
                    })
                  }), pr > 0 && (0, fr.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", pr]
                  }), sr > 0 && (0, fr.jsx)(Vr, {
                    shards: sr,
                    shardsPerItem: Lr.shardsPerItem
                  })]
                }, tr)
              }))
            })
          })]
        })]
      })
    }

    function Vr(rr) {
      let {
        shards: Lr,
        shardsPerItem: tr
      } = rr;
      return (0, fr.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: tr
        }, ((rr, tr) => (0, fr.jsx)("span", {
          className: wr()("GreenvilleBackpackShard", {
            Filled: tr < Lr
          })
        }, tr)))
      })
    }

    function zr(rr) {
      let {
        drop: Lr,
        onLanded: tr
      } = rr;
      const pr = (0, kr.useRef)(null);
      return (0, kr.useLayoutEffect)((() => {
        const {
          driftEm: rr,
          spinDeg: sr
        } = Lr, Kr = pr.current.animate([{
          transform: `translate(${rr}em, -3.2em) rotate(${sr}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*rr}em, -2.4em) rotate(${.7*sr}deg) scale(1.1)`,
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
        return Kr.onfinish = () => {
          tr(Lr.id)
        }, () => {
          Kr.onfinish = null, Kr.cancel()
        }
      }), [Lr, tr]), (0, fr.jsx)("div", {
        ref: pr,
        className: "GreenvilleBackpackFalling",
        children: (0, fr.jsx)(jr.b, {
          itemName: Lr.item,
          amount: 0
        })
      })
    }
    var Ur = tr(35988),
      rL = tr(3644),
      LL = tr(35981);
    const tL = "gold",
      pL = "Gold Coin";

    function sL() {
      var rr, Lr;
      return null !== (rr = null === (Lr = (0, rL.g)("currencyAmounts")) || void 0 === Lr ? void 0 : Lr[tL].amount) && void 0 !== rr ? rr : 0
    }
    const KL = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      CL = [{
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
    let bL = 1;

    function kL(rr) {
      var Lr;
      let {
        sounds: tr
      } = rr;
      const pr = null === (Lr = (0, rL.g)("currencyAmounts")) || void 0 === Lr ? void 0 : Lr[tL];
      return !pr || pr.hidden ? null : (0, fr.jsx)(SL, {
        gold: pr.amount,
        sounds: tr
      })
    }

    function SL(rr) {
      let {
        gold: Lr,
        sounds: tr
      } = rr;
      const pr = (0, gr.d)(),
        [sr, Kr] = (0, kr.useState)([]),
        Cr = (0, kr.useRef)(null),
        br = (0, kr.useRef)(null),
        Sr = (0, kr.useRef)(null),
        Rr = (0, kr.useRef)(null),
        Nr = (0, kr.useRef)(Lr);
      (0, kr.useLayoutEffect)((() => {
        const rr = Lr - Nr.current;
        if (Nr.current = Lr, !(rr <= 0) && (tr.onGain(), !pr && !(0, ar.e)())) {
          const Lr = function(rr) {
            const Lr = Math.max(1, Math.min(8, Math.floor(rr))),
              tr = Math.floor(rr / Lr),
              pr = [];
            for (let sr = 0; sr < Lr; sr++) {
              const Kr = -Math.PI / 2 + (1 === Lr ? 0 : 2.4 * (sr / (Lr - 1) - .5)) + .3 * (Math.random() - .5),
                Cr = 40 + 35 * Math.random();
              pr.push({
                id: bL++,
                burst: {
                  x: Math.cos(Kr) * Cr,
                  y: Math.sin(Kr) * Cr
                },
                gold: sr === Lr - 1 ? rr - tr * (Lr - 1) : tr,
                delayMs: 45 * sr,
                step: sr,
                steps: Lr
              })
            }
            return pr
          }(rr);
          Kr((rr => [...rr, ...Lr.slice(0, Math.max(0, 24 - rr.length))]))
        }
      }), [Lr]), (0, kr.useEffect)((() => () => {
        var rr;
        null === (rr = Sr.current) || void 0 === rr || rr.cancel()
      }), []), (0, kr.useLayoutEffect)((() => () => {
        LL.c.setInFlight(tL, 0)
      }), []);
      const yr = (0, kr.useCallback)(((rr, Lr) => {
          Rr.current = Lr, tr.onCoinLanded(rr.step, rr.steps), Kr((Lr => Lr.filter((Lr => {
            let {
              id: tr
            } = Lr;
            return tr !== rr.id
          }))))
        }), [tr]),
        qr = sr.length,
        Br = (0, kr.useRef)(qr);
      (0, kr.useEffect)((() => {
        var rr, Lr;
        qr < Br.current && (null === (rr = Sr.current) || void 0 === rr || rr.cancel(), Sr.current = (null !== (Lr = Rr.current) && void 0 !== Lr ? Lr : Cr.current).animate(0 === qr ? CL : KL, {
          duration: 0 === qr ? 380 : 160,
          easing: "ease-out"
        }));
        Br.current = qr
      }), [qr]);
      const er = sr.reduce(((rr, Lr) => rr + Lr.gold), 0);
      return (0, kr.useLayoutEffect)((() => {
        LL.c.setInFlight(tL, er)
      }), [er]), (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, fr.jsxs)("div", {
            ref: Cr,
            className: "GreenvilleGoldPurseBody",
            children: [(0, fr.jsx)("span", {
              ref: br,
              className: "GreenvilleGoldPurseIcon",
              children: (0, fr.jsx)(jr.b, {
                itemName: pL,
                amount: 0
              })
            }), (0, fr.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Ur.f)(Math.max(0, Lr - er))
            })]
          })
        }), (0, Yr.createPortal)(sr.map((rr => (0, fr.jsx)(RL, {
          coin: rr,
          target: br,
          onLanded: yr
        }, rr.id))), document.body)]
      })
    }

    function RL(rr) {
      let {
        coin: Lr,
        target: tr,
        onLanded: pr
      } = rr;
      const sr = (0, kr.useRef)(null),
        [Kr] = (0, kr.useState)((() => LL.c.getLanding(tL))),
        [Cr, br] = (0, kr.useState)(null !== Kr);
      return (0, kr.useEffect)((() => {
        const rr = (null !== Kr && void 0 !== Kr ? Kr : tr.current).getBoundingClientRect(),
          {
            burst: Cr
          } = Lr,
          kr = window.innerWidth / 2,
          Sr = window.innerHeight / 2,
          Rr = rr.left + rr.width / 2,
          Nr = rr.top + rr.height / 2,
          yr = sr.current.animate([{
            transform: `translate(${kr}px, ${Sr}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${kr+.7*Cr.x}px, ${Sr+.7*Cr.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${kr+Cr.x}px, ${Sr+Cr.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${kr+Cr.x}px, ${Sr+Cr.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Rr}px, ${Nr}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Lr.delayMs,
            fill: "both"
          });
        let qr = yr;
        qr.onfinish = () => {
          pr(Lr, Kr)
        };
        const Br = LL.c.subscribe((() => {
          var rr;
          if (null === Kr || qr !== yr || LL.c.hasLanding(tL, Kr)) return;
          const Cr = tr.current.getBoundingClientRect();
          yr.commitStyles(), qr = sr.current.animate([{
            transform: `translate(${Cr.left+Cr.width/2}px, ${Cr.top+Cr.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Lr.delayMs - Number(null !== (rr = yr.currentTime) && void 0 !== rr ? rr : 0)),
            easing: "ease-in",
            fill: "both"
          }), qr.onfinish = () => {
            pr(Lr, null)
          }, yr.onfinish = null, yr.cancel(), br(!1)
        }));
        return () => {
          Br(), qr.onfinish = null, qr.cancel()
        }
      }), [Lr, tr, Kr, pr]), (0, fr.jsx)("div", {
        ref: sr,
        className: wr()("GreenvilleGoldCoin", {
          IntoMenu: Cr
        }),
        children: (0, fr.jsx)(jr.b, {
          itemName: pL,
          amount: 0
        })
      })
    }
    class NL {
      constructor(rr, Lr, tr) {
        this.pacer = rr, this.send = Lr, this.onAnswersTimedOut = tr, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
          if (!this.flushing) {
            this.flushing = !0;
            try {
              for (; this.queued.length > 0 && this.pacer.tryStart();) {
                const rr = this.queued.shift();
                this.unanswered.push(rr), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(rr)
              }
            } finally {
              this.flushing = !1
            }
          }
        }, this.onAnswerTimeout = () => {
          this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
        }, rr.subscribe(this.flush)
      }
      getPending() {
        return [...this.unanswered, ...this.queued]
      }
      iN() {
        return 0 === this.unanswered.length && 0 === this.queued.length
      }
      getLastSent() {
        return this.unanswered.at(-1)
      }
      getLastPending() {
        var rr;
        return null !== (rr = this.queued.at(-1)) && void 0 !== rr ? rr : this.unanswered.at(-1)
      }
      push(rr) {
        this.queued.push(rr), this.flush()
      }
      dropWaiting() {
        const rr = this.queued.length > 0;
        return this.queued = [], rr
      }
      takeAnswer() {
        var rr;
        const Lr = null !== (rr = this.unanswered.shift()) && void 0 !== rr ? rr : null;
        return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), Lr
      }
      clear() {
        this.queued = [], this.unanswered = [], this.stopAnswerTimer()
      }
      stopAnswerTimer() {
        null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
      }
    }
    class yL {
      constructor(rr, Lr, tr, pr) {
        this.confirmed = rr, this.picks = void 0, this.picks = new NL(Lr, tr, pr)
      }
      confirm(rr) {
        this.confirmed = rr
      }
      getLastPending() {
        return this.picks.getLastPending()
      }
      getLatest() {
        var rr;
        return null !== (rr = this.getLastPending()) && void 0 !== rr ? rr : this.confirmed
      }
      iN() {
        return this.picks.iN()
      }
      pushLatest(rr) {
        var Lr;
        const tr = null !== (Lr = this.picks.getLastSent()) && void 0 !== Lr ? Lr : this.confirmed;
        this.picks.dropWaiting() && rr === tr || this.picks.push(rr)
      }
      takeAnswer() {
        this.picks.takeAnswer()
      }
      clear() {
        this.picks.clear()
      }
    }
    class qL {
      constructor(rr, Lr, tr) {
        this.closed = rr, this.qN = Lr, this.menu = tr, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = rr
      }
      getView() {
        return this.view
      }
      show(rr) {
        this.set(rr), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(rr) {
        this.view = rr, this.qN(rr)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const BL = "greenvilleDepotView",
      aL = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class eL extends qL {
      constructor(rr, Lr, tr, pr) {
        super(aL, rr, Lr), this.picks = void 0, this.select = rr => {
          this.set({
            ...this.getView(),
            selected: rr
          })
        }, this.iq = rr => {
          const Lr = this.getView();
          rr !== Lr.picked && (this.picks.pushLatest(rr), this.set({
            ...Lr,
            picked: rr,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const rr = this.getView();
          rr.open && this.set({
            ...rr,
            picked: this.picks.getLatest()
          })
        }, this.picks = new yL(0, pr, tr, this.onAnswersTimedOut)
      }
      WN(rr) {
        if ("openDepot" === rr[0]) {
          const Lr = rr[4];
          Lr && this.picks.takeAnswer();
          const tr = this.getView();
          if (Lr && !tr.open) return;
          this.picks.confirm(rr[2]);
          const pr = this.picks.getLatest(),
            sr = !tr.open;
          this.show({
            open: !0,
            explosives: rr[1],
            picked: pr,
            selected: sr ? pr : tr.selected,
            level: rr[3],
            line: sr ? "demolitionDepotIntro" : tr.line
          })
        } else "closeDepot" !== rr[0] && "hide" !== rr[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var ZL = tr(1554),
      vL = tr(1678),
      wL = tr(35955),
      xL = tr(4846),
      jL = tr(2207),
      gL = tr(5671);

    function cL(rr) {
      var Lr;
      let {
        item: tr,
        className: pr
      } = rr;
      return (0, fr.jsx)(jL.c, {
        className: pr,
        text: null !== (Lr = (0, wL.displayNameOf)((0, xL.c)(tr))) && void 0 !== Lr ? Lr : tr
      })
    }

    function lL(rr) {
      let {
        item: Lr
      } = rr;
      return (0, fr.jsx)(jr.b, {
        itemName: Lr,
        amount: 0
      })
    }

    function fL(rr) {
      let {
        open: Lr,
        onDismiss: tr,
        title: pr,
        className: sr,
        headerExtra: Kr,
        tabs: Cr,
        status: br,
        children: kr
      } = rr;
      const Sr = `${sr}Title`;
      return (0, fr.jsx)(gL.d, {
        show: Lr,
        close: tr,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, fr.jsxs)("section", {
          className: wr()("GreenvilleBoard", sr),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Sr,
          children: [(0, fr.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, fr.jsx)("h2", {
              id: Sr,
              className: "VisuallyHidden",
              children: pr
            }), Kr, (0, fr.jsx)(vL.i, {
              onClick: tr
            })]
          }), Cr, (0, fr.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: kr
          }), br && (0, fr.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: br.speaker
            }), br.line]
          })]
        })
      })
    }

    function uL(rr) {
      let {
        tabs: Lr,
        selected: tr,
        onSelect: pr
      } = rr;
      return (0, fr.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Lr.map((rr => {
          const Lr = rr.id === tr;
          return (0, fr.jsxs)("button", {
            type: "button",
            className: wr()("GreenvilleBoardTab", {
              Selected: Lr
            }),
            "aria-pressed": Lr,
            "data-pad-tab": !0,
            "data-pad-selected": Lr ? "true" : void 0,
            onClick: () => {
              pr(rr.id)
            },
            children: [rr.label, rr.badge]
          }, rr.id)
        }))
      })
    }

    function HL(rr) {
      let {
        className: Lr,
        roomy: tr = !1,
        children: pr
      } = rr;
      return (0, fr.jsx)("div", {
        className: wr()("GreenvilleBoardTiles", Lr, {
          Roomy: tr
        }),
        style: tr ? {
          "--tile-columns": (sr = kr.Children.count(pr), sr <= 3 ? sr : Math.min(4, Math.ceil(sr / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: pr
      });
      var sr
    }

    function EL(rr) {
      let {
        icon: Lr,
        name: tr,
        selected: pr,
        locked: sr = !1,
        className: Kr,
        onSelect: Cr,
        children: br
      } = rr;
      return (0, fr.jsxs)("button", {
        type: "button",
        className: wr()("GreenvilleBoardTile", Kr, {
          Selected: pr,
          Locked: sr
        }),
        "aria-pressed": pr,
        "data-pad-default-focus": pr || void 0,
        onClick: Cr,
        children: [(0, fr.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Lr
        }), (0, fr.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: tr
        }), br]
      })
    }

    function YL(rr) {
      let {
        icon: Lr,
        name: tr,
        badges: pr,
        children: sr
      } = rr;
      return (0, fr.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, fr.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, fr.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, fr.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Lr
            })
          }), (0, fr.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, fr.jsx)("h3", {
              children: tr
            }), pr && (0, fr.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: pr
            })]
          })]
        }), sr]
      })
    }

    function FL(rr) {
      let {
        level: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)();
      return (0, fr.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, fr.jsx)(ZL.d, {
          name: "lock"
        }), tr("greenvilleGame:boardLevelBadge", {
          level: Lr
        })]
      })
    }

    function iL() {
      const {
        t: rr
      } = (0, nr.z)();
      return (0, fr.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: rr("greenvilleGame:demolitionDepotPicked")
      })
    }

    function nL(rr) {
      let {
        line: Lr,
        picked: tr,
        level: pr
      } = rr;
      const sr = Lr[3];
      return (0, fr.jsxs)(fr.Fragment, {
        children: [tr && (0, fr.jsx)(iL, {}), sr > pr && (0, fr.jsx)(FL, {
          level: sr
        })]
      })
    }

    function DL(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), sr = Lr.selected, Kr = Lr.explosives[sr], [Cr, br, kr, Sr, Rr] = Kr, Nr = sr === Lr.picked, yr = Sr > Lr.level;
      return (0, fr.jsxs)(YL, {
        icon: (0, fr.jsx)(lL, {
          item: Cr
        }),
        name: pr(`greenvilleGame:${br}`),
        badges: yr && (0, fr.jsx)(FL, {
          level: Sr
        }),
        children: [(0, fr.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: pr(`greenvilleGame:${kr}`)
        }), (0, fr.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: pr("greenvilleGame:demolitionDepotMaxLive", {
            count: Rr
          })
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Nr && (0, fr.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: pr("greenvilleGame:demolitionDepotPicked")
          }), !Nr && (0, fr.jsx)(vL.d, {
            disabled: yr,
            onClick: () => {
              tr.iq(sr)
            },
            children: pr("greenvilleGame:demolitionDepotLoad")
          }), yr && (0, fr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pr("greenvilleGame:demolitionDepotLocked", {
              level: Sr
            })
          })]
        })]
      })
    }

    function TL(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, cr.g)(BL, Lr.getView()),
        {
          t: pr
        } = (0, nr.z)();
      return 0 === tr.explosives.length ? null : (0, fr.jsxs)(fL, {
        open: tr.open,
        onDismiss: Lr.dismiss,
        title: pr("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, fr.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: pr("greenvilleGame:demolitionDepotLevel", {
            level: tr.level
          })
        }),
        status: {
          speaker: pr("greenvilleGame:demolitionGrubnikName"),
          line: pr(`greenvilleGame:${tr.line}`)
        },
        children: [(0, fr.jsx)(HL, {
          roomy: !0,
          children: tr.explosives.map(((rr, sr) => {
            const [Kr, Cr, br, kr, Sr] = rr;
            return (0, fr.jsxs)(EL, {
              icon: (0, fr.jsx)(lL, {
                item: Kr
              }),
              name: pr(`greenvilleGame:${Cr}`),
              selected: sr === tr.selected,
              locked: kr > tr.level,
              className: wr()("GreenvilleDepotCrate", {
                Picked: sr === tr.picked
              }),
              onSelect: () => {
                Lr.select(sr)
              },
              children: [(0, fr.jsx)(nL, {
                line: rr,
                picked: sr === tr.picked,
                level: tr.level
              }), (0, fr.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: pr("greenvilleGame:demolitionDepotMaxLive", {
                  count: Sr
                })
              }), (0, fr.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: pr(`greenvilleGame:${br}`)
              })]
            }, Kr)
          }))
        }), (0, fr.jsx)(DL, {
          view: tr,
          controller: Lr
        })]
      })
    }
    const JL = "greenvilleGarageView",
      WL = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class PL extends qL {
      constructor(rr, Lr, tr, pr) {
        super(WL, rr, Lr), this.picks = void 0, this.select = rr => {
          this.set({
            ...this.getView(),
            selected: rr
          })
        }, this.iq = rr => {
          rr !== this.picks.getLastPending() && (this.picks.pushLatest(rr), this.set({
            ...this.getView(),
            out: rr,
            awaiting: !this.picks.iN(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const rr = this.getView();
          rr.open && this.set({
            ...rr,
            out: this.picks.getLatest(),
            awaiting: !this.picks.iN()
          })
        }, this.picks = new yL(null, pr, tr, this.onAnswersTimedOut)
      }
      WN(rr) {
        if ("open" === rr[0]) {
          var Lr;
          const tr = rr[3];
          tr && this.picks.takeAnswer();
          const pr = this.getView();
          if (tr && !pr.open) return;
          this.picks.confirm(rr[2]);
          const sr = rr[1],
            Kr = this.picks.getLatest(),
            Cr = !pr.open;
          this.show({
            open: !0,
            cars: sr,
            out: Kr,
            awaiting: !this.picks.iN(),
            selected: Cr ? null !== (Lr = null !== Kr && void 0 !== Kr ? Kr : sr[0]) && void 0 !== Lr ? Lr : null : pr.selected,
            line: Cr ? "dealershipGarageIntro" : pr.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function oL() {
      const {
        t: rr
      } = (0, nr.z)();
      return (0, fr.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: rr("greenvilleGame:dealershipGarageOut")
      })
    }

    function OL(rr) {
      let {
        car: Lr,
        out: tr,
        awaiting: pr,
        controller: sr
      } = rr;
      const {
        t: Kr
      } = (0, nr.z)();
      return (0, fr.jsx)(YL, {
        icon: (0, fr.jsx)(lL, {
          item: Lr
        }),
        name: (0, fr.jsx)(cL, {
          item: Lr
        }),
        children: (0, fr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [tr && (0, fr.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Kr("greenvilleGame:dealershipGarageOut")
          }), (0, fr.jsx)(vL.d, {
            disabled: tr && pr,
            onClick: () => {
              sr.iq(Lr)
            },
            children: Kr(tr ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function AL(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, cr.g)(JL, Lr.getView()),
        {
          t: pr
        } = (0, nr.z)(),
        sr = 0 === tr.cars.length;
      return (0, fr.jsxs)(fL, {
        open: tr.open,
        onDismiss: Lr.dismiss,
        title: pr("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: pr("greenvilleGame:dealershipDelName"),
          line: pr(sr ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${tr.line}`)
        },
        children: [!sr && (0, fr.jsx)(HL, {
          roomy: !0,
          children: tr.cars.map((rr => {
            const pr = rr === tr.out;
            return (0, fr.jsx)(EL, {
              icon: (0, fr.jsx)(lL, {
                item: rr
              }),
              name: (0, fr.jsx)(cL, {
                item: rr
              }),
              selected: rr === tr.selected,
              className: wr()("GreenvilleGarageBay", {
                Out: pr
              }),
              onSelect: () => {
                Lr.select(rr)
              },
              children: pr && (0, fr.jsx)(oL, {})
            }, rr)
          }))
        }), null !== tr.selected && (0, fr.jsx)(OL, {
          car: tr.selected,
          out: tr.selected === tr.out,
          awaiting: tr.awaiting,
          controller: Lr
        })]
      })
    }
    const dL = {
        kind: "intro"
      },
      IL = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: dL
      };

    function XL(rr) {
      let [Lr, tr, pr, sr, Kr, Cr] = rr;
      return {
        slot: Lr,
        titleKey: tr,
        items: pr,
        exp: sr,
        gold: Kr,
        xR: Cr,
        ready: pr.every((rr => {
          let [, Lr, tr] = rr;
          return tr >= Lr
        }))
      }
    }

    function ML(rr, Lr) {
      return "sell" === Lr.action ? function(rr, Lr) {
        const tr = rr.sellLines.map((rr => {
          const [tr, , pr] = rr;
          return null !== Lr && Lr !== tr ? rr : [tr, 0, pr]
        }));
        return {
          ...rr,
          sellLines: tr
        }
      }(rr, Lr.item) : "accept" === Lr.action ? function(rr, Lr) {
        var tr;
        const pr = rr.orders[Lr];
        return {
          ...rr,
          tracked: null !== (tr = rr.tracked) && void 0 !== tr ? tr : Lr,
          orders: rr.orders.map((rr => rr === pr ? {
            ...rr,
            xR: !0
          } : rr)),
          sellLines: rr.sellLines.map((rr => {
            const [Lr, tr, sr] = rr, Kr = pr.items.find((rr => {
              let [tr] = rr;
              return tr === Lr
            }));
            return void 0 === Kr ? rr : [Lr, Math.max(0, tr - Kr[1]), sr]
          }))
        }
      }(rr, Lr.slot) : "track" === Lr.action ? {
        ...rr,
        tracked: Lr.slot
      } : {
        ...rr,
        delivering: [...rr.delivering, Lr.slot]
      }
    }
    const hL = "greenvilleLumberMillView",
      mL = "greenvilleLumberTrackerView";
    class GL extends qL {
      constructor(rr, Lr, tr, pr, Kr) {
        super(IL, rr, tr), this.publishTracker = Lr, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = dL, this.selectTab = rr => {
          this.tab = rr, this.set({
            ...this.getView(),
            tab: rr
          })
        }, this.selectOrder = rr => {
          this.selectedSlot = rr, this.set({
            ...this.getView(),
            selectedSlot: rr
          })
        }, this.selectWood = rr => {
          this.selectedWood = rr, this.set({
            ...this.getView(),
            selectedWood: rr
          })
        }, this.accept = rr => {
          this.findOrder(rr).xR || this.queue({
            action: "accept",
            slot: rr
          })
        }, this.track = rr => {
          this.getView().tracked !== rr && this.findOrder(rr).xR && this.queue({
            action: "track",
            slot: rr
          })
        }, this.deliver = rr => {
          const Lr = this.findOrder(rr);
          Lr.xR && Lr.ready && !this.getView().delivering.includes(rr) && this.queue({
            action: "deliver",
            slot: rr
          })
        }, this.sell = rr => {
          this.getView().sellLines.some((Lr => {
            let [tr, pr] = Lr;
            return pr > 0 && (null === rr || rr === tr)
          })) && this.queue({
            action: "sell",
            item: rr
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new NL(Kr, (rr => {
          pr(function(rr) {
            return "sell" === rr.action ? null === rr.item ? `${sr}sell` : `${sr}sell ${rr.item}` : `${sr}${rr.action} ${rr.slot}`
          }(rr))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      WN(rr) {
        if ("open" === rr[0]) {
          const tr = rr[5],
            pr = tr ? this.commands.takeAnswer() : null,
            sr = !this.getView().open;
          if (tr && sr) return;
          if (sr) this.onReopened(rr);
          else if (null !== pr) {
            var Lr;
            this.line = null !== (Lr = function(rr, Lr, tr) {
              if ("deliver" === rr.action) {
                const [, pr] = Lr[1][rr.slot];
                return tr[1][rr.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: pr
                }
              }
              if ("sell" !== rr.action) return null;
              let pr = 0;
              return Lr[3].forEach(((Lr, sr) => {
                let [Kr, Cr] = Lr;
                null !== rr.item && rr.item !== Kr || (pr += Math.max(0, Cr - tr[3][sr][1]))
              })), pr > 0 ? {
                kind: "bought",
                count: pr
              } : null
            }(pr, this.board, rr)) && void 0 !== Lr ? Lr : this.line
          }
          this.board = rr, this.show(this.getBoardView())
        } else "close" === rr[0] ? this.close() : (this.tracker = null === rr[1] ? null : XL(rr[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(rr) {
        return this.getView().orders.find((Lr => Lr.slot === rr))
      }
      onReopened(rr) {
        let [, Lr, , tr] = rr;
        const pr = Lr.map(XL).find((rr => rr.xR && rr.ready)),
          sr = tr.findIndex((rr => {
            let [, Lr] = rr;
            return Lr > 0
          }));
        void 0 === pr && -1 !== sr || (this.tab = "orders"), void 0 !== pr && (this.selectedSlot = pr.slot), -1 === sr || this.selectedWood < tr.length && tr[this.selectedWood][1] > 0 || (this.selectedWood = sr), this.line = dL
      }
      getBoardView() {
        const [, rr, Lr, tr, pr] = this.board;
        let sr = {
          open: !0,
          orders: rr.map(XL),
          tracked: Lr,
          sellLines: tr,
          level: pr,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Kr of this.commands.getPending()) sr = ML(sr, Kr);
        return sr
      }
      queue(rr) {
        this.commands.push(rr), this.set(this.getBoardView())
      }
    }
    var QL = tr(1595),
      VL = tr(2282);

    function zL(rr) {
      let {
        amount: Lr,
        item: tr = pL,
        QS: pr,
        inTile: sr = !1,
        iconRef: Kr
      } = rr;
      return (0, fr.jsx)(QL.i, {
        delayShow: 200,
        hoverOnly: sr,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, fr.jsx)(UL, {
          item: tr,
          amount: Lr,
          QS: pr
        }),
        children: (0, fr.jsxs)("span", {
          className: wr()("GreenvilleBoardChip", {
            Short: void 0 !== pr && pr < Lr
          }),
          children: [(0, fr.jsx)("span", {
            ref: Kr,
            className: "GreenvilleBoardChipIcon",
            children: (0, fr.jsx)(lL, {
              item: tr
            })
          }), Lr.toLocaleString()]
        })
      })
    }

    function UL(rr) {
      let {
        item: Lr,
        amount: tr,
        QS: pr
      } = rr;
      const {
        t: sr
      } = (0, nr.z)(), Kr = (0, VL.g)("itemInfo", (rr => rr[Lr]));
      return (0, fr.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, fr.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, fr.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, fr.jsx)(lL, {
              item: Lr
            })
          }), (0, fr.jsx)(cL, {
            item: Lr,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Kr || void 0 === Kr ? void 0 : Kr.description) && (0, fr.jsx)(jL.c, {
          text: Kr.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== pr && (0, fr.jsxs)("div", {
          className: wr()("GreenvilleChipTooltipHeld", {
            Short: pr < tr
          }),
          children: [(0, fr.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: sr("greenvilleGame:boardYouHave")
          }), (0, fr.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: pr.toLocaleString()
            }), ` / ${tr.toLocaleString()}`]
          }), (0, fr.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, fr.jsx)("span", {
              style: {
                width: (tr > 0 ? 100 * Math.min(1, pr / tr) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function rt(rr) {
      let {
        children: Lr
      } = rr;
      const tr = (0, kr.useRef)(null);
      (0, LL.g)(tL, tr);
      const pr = (0, LL.k)(tL, sL());
      return (0, fr.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Lr, (0, fr.jsx)(zL, {
          amount: pr,
          iconRef: tr
        })]
      })
    }

    function Lt(rr, Lr, tr) {
      const pr = (0, kr.useRef)({
          slot: rr,
          xR: Lr
        }),
        sr = (0, kr.useRef)(-1 / 0);
      return (0, kr.useLayoutEffect)((() => {
        pr.current.slot === rr && pr.current.xR && !Lr && (sr.current = performance.now()), pr.current = {
          slot: rr,
          xR: Lr
        }
      }), [rr, Lr]), () => {
        performance.now() - sr.current >= 500 && tr(rr)
      }
    }
    const tt = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function pt(rr, Lr) {
      return rr.xR ? rr.ready ? "Ready" : rr.slot === Lr ? "Tracking" : "Accepted" : "New"
    }

    function st(rr) {
      let {
        state: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)();
      return (0, fr.jsx)("span", {
        className: wr()("GreenvilleBoardBadge GreenvilleLumberState", Lr, {
          Muted: "Accepted" === Lr
        }),
        children: tr(`greenvilleGame:${tt[Lr]}`)
      })
    }

    function Kt(rr) {
      let {
        order: Lr
      } = rr;
      return (0, fr.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Lr.items.map((rr => {
          let [Lr, tr, pr] = rr;
          const sr = pr >= tr;
          return (0, fr.jsxs)("span", {
            className: wr()("GreenvilleLumberNeed", {
              Met: sr
            }),
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, fr.jsx)(lL, {
                item: Lr
              })
            }), (0, fr.jsx)(cL, {
              item: Lr,
              className: "GreenvilleLumberNeedName"
            }), (0, fr.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(pr, tr).toLocaleString(), "/", tr.toLocaleString()]
            }), (0, fr.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: sr && "\u2713"
            })]
          }, Lr)
        }))
      })
    }

    function Ct(rr) {
      let {
        order: Lr,
        inTile: tr = !1
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return (0, fr.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, fr.jsx)(zL, {
          amount: Lr.gold,
          inTile: tr
        }), (0, fr.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: pr("greenvilleGame:boardExpGain", {
            exp: Lr.exp
          })
        })]
      })
    }

    function bt(rr) {
      let {
        view: Lr,
        order: tr,
        controller: pr
      } = rr;
      const {
        t: sr
      } = (0, nr.z)(), {
        slot: Kr,
        items: Cr,
        xR: br,
        ready: kr
      } = tr, Sr = Lt(Kr, br, pr.accept), Rr = Cr.reduce(((rr, Lr) => {
        let [, tr, pr] = Lr;
        return rr + Math.max(0, tr - pr)
      }), 0);
      return (0, fr.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!br && (0, fr.jsx)(vL.d, {
          onClick: Sr,
          children: sr("greenvilleGame:lumberBoardAccept")
        }), br && (0, fr.jsx)(vL.j, {
          disabled: !kr,
          loading: Lr.delivering.includes(Kr),
          onClick: () => {
            pr.deliver(Kr)
          },
          children: sr("greenvilleGame:lumberBoardDeliver")
        }), br && !kr && (0, fr.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: sr("greenvilleGame:lumberBoardDeliverMissing", {
            count: Rr
          })
        }), br && Kr !== Lr.tracked && (0, fr.jsx)(vL.I, {
          onClick: () => {
            pr.track(Kr)
          },
          children: sr("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function kt(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), sr = Lr.orders[Lr.selectedSlot], Kr = pt(sr, Lr.tracked), Cr = sr.xR && sr.slot === Lr.tracked;
      return (0, fr.jsxs)(YL, {
        icon: (0, fr.jsx)(lL, {
          item: sr.items[0][0]
        }),
        name: pr(`greenvilleGame:${sr.titleKey}`),
        badges: (0, fr.jsxs)(fr.Fragment, {
          children: [(0, fr.jsx)(st, {
            state: Kr
          }), Cr && "Ready" === Kr && (0, fr.jsx)(st, {
            state: "Tracking"
          })]
        }),
        children: [(0, fr.jsx)(Kt, {
          order: sr
        }), (0, fr.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:lumberBoardReward")
            }), (0, fr.jsx)("dd", {
              children: (0, fr.jsx)(Ct, {
                order: sr
              })
            })]
          })
        }), (0, fr.jsx)(bt, {
          view: Lr,
          order: sr,
          controller: tr
        })]
      })
    }

    function St(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)(HL, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Lr.orders.map((rr => {
            const sr = pt(rr, Lr.tracked);
            return (0, fr.jsxs)(EL, {
              icon: (0, fr.jsx)(lL, {
                item: rr.items[0][0]
              }),
              name: pr(`greenvilleGame:${rr.titleKey}`),
              selected: rr.slot === Lr.selectedSlot,
              className: wr()("GreenvilleLumberTicket", sr),
              onSelect: () => {
                tr.selectOrder(rr.slot)
              },
              children: [(0, fr.jsx)(st, {
                state: sr
              }), (0, fr.jsx)(Kt, {
                order: rr
              }), (0, fr.jsx)(Ct, {
                order: rr,
                inTile: !0
              })]
            }, rr.slot)
          }))
        }), (0, fr.jsx)(kt, {
          view: Lr,
          controller: tr
        })]
      })
    }

    function Rt(rr) {
      let {
        item: Lr
      } = rr;
      return (0, fr.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, fr.jsx)(lL, {
          item: Lr
        })
      })
    }

    function Nt(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), [sr, Kr, Cr] = Lr.sellLines[Lr.selectedWood], br = function(rr, Lr) {
        let tr = 0,
          pr = 0;
        for (const sr of rr.orders)
          if (sr.xR)
            for (const [rr, Kr, Cr] of sr.items) rr === Lr && (tr += Kr, pr = Cr);
        return Math.min(tr, pr)
      }(Lr, sr), kr = Lr.sellLines.some((rr => {
        let [, Lr] = rr;
        return Lr > 0
      }));
      return (0, fr.jsxs)(YL, {
        icon: (0, fr.jsx)(Rt, {
          item: sr
        }),
        name: (0, fr.jsx)(cL, {
          item: sr
        }),
        badges: Kr > 0 && (0, fr.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: pr("greenvilleGame:lumberBoardSellHeld", {
            count: Kr
          })
        }),
        children: [(0, fr.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:boardYouHave")
            }), (0, fr.jsx)("dd", {
              children: (br + Kr).toLocaleString()
            })]
          }), (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:lumberBoardSellKept")
            }), (0, fr.jsx)("dd", {
              children: br.toLocaleString()
            })]
          }), (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:lumberBoardSellSpare")
            }), (0, fr.jsx)("dd", {
              className: wr()("GreenvilleLumberSpare", {
                None: 0 === Kr
              }),
              children: Kr.toLocaleString()
            })]
          }), (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:lumberBoardSellEach")
            }), (0, fr.jsx)("dd", {
              children: (0, fr.jsx)(zL, {
                amount: Cr
              })
            })]
          })]
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, fr.jsxs)(vL.j, {
            disabled: 0 === Kr,
            onClick: () => {
              tr.sell(sr)
            },
            children: [Kr > 0 && pr("greenvilleGame:lumberBoardSell", {
              count: Kr
            }), 0 === Kr && pr(br > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, fr.jsx)(vL.d, {
            disabled: !kr,
            onClick: () => {
              tr.sell(null)
            },
            children: pr("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function yt(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)(HL, {
          className: "GreenvilleLumberWoodPile",
          children: Lr.sellLines.map(((rr, sr) => {
            let [Kr, Cr, br] = rr;
            return (0, fr.jsxs)(EL, {
              icon: (0, fr.jsx)(Rt, {
                item: Kr
              }),
              name: (0, fr.jsx)(cL, {
                item: Kr
              }),
              selected: sr === Lr.selectedWood,
              className: wr()("GreenvilleLumberWood", {
                Spare: Cr > 0
              }),
              onSelect: () => {
                tr.selectWood(sr)
              },
              children: [Cr > 0 && (0, fr.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: pr("greenvilleGame:lumberBoardSellHeld", {
                  count: Cr
                })
              }), (0, fr.jsx)(zL, {
                amount: br,
                inTile: !0
              })]
            }, Kr)
          }))
        }), (0, fr.jsx)(Nt, {
          view: Lr,
          controller: tr
        })]
      })
    }

    function qt(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, cr.g)(hL, Lr.getView()),
        {
          t: pr
        } = (0, nr.z)(),
        sr = function(rr) {
          const {
            t: Lr
          } = (0, nr.z)();
          return "delivered" === rr.kind ? Lr("greenvilleGame:lumberTimbertoothThanks", {
            order: Lr(`greenvilleGame:${rr.titleKey}`)
          }) : "bought" === rr.kind ? Lr("greenvilleGame:lumberTimbertoothBought", {
            count: rr.count
          }) : Lr("greenvilleGame:lumberBoardIntro")
        }(tr.line);
      if (0 === tr.orders.length) return null;
      const Kr = tr.orders.filter((rr => rr.xR && rr.ready)).length,
        Cr = tr.sellLines.reduce(((rr, Lr) => {
          let [, tr] = Lr;
          return rr + tr
        }), 0);
      return (0, fr.jsxs)(fL, {
        open: tr.open,
        onDismiss: Lr.dismiss,
        title: pr("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, fr.jsx)(rt, {
          children: (0, fr.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pr("greenvilleGame:lumberBoardLevel", {
              level: tr.level
            })
          })
        }),
        tabs: (0, fr.jsx)(uL, {
          tabs: [{
            id: "orders",
            label: pr("greenvilleGame:lumberBoardOrders"),
            badge: Kr > 0 && (0, fr.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: pr("greenvilleGame:lumberBoardReadyCount", {
                count: Kr
              })
            })
          }, {
            id: "sell",
            label: pr("greenvilleGame:lumberBoardSellHeading"),
            badge: Cr > 0 && (0, fr.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: pr("greenvilleGame:lumberBoardSellHeld", {
                count: Cr
              })
            })
          }],
          selected: tr.tab,
          onSelect: Lr.selectTab
        }),
        status: {
          speaker: pr("greenvilleGame:lumberTimbertoothName"),
          line: sr
        },
        children: ["orders" === tr.tab && (0, fr.jsx)(St, {
          view: tr,
          controller: Lr
        }), "sell" === tr.tab && (0, fr.jsx)(yt, {
          view: tr,
          controller: Lr
        })]
      })
    }

    function Bt(rr) {
      let {
        controller: Lr
      } = rr;
      (0, cr.g)(mL, null);
      const {
        t: tr
      } = (0, nr.z)(), pr = Lr.getTracker();
      return null === pr ? null : (0, fr.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, fr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: tr(`greenvilleGame:${pr.titleKey}`)
        }), (0, fr.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: pr.items.map((rr => {
            let [Lr, tr, pr] = rr;
            return (0, fr.jsxs)("li", {
              className: wr()("GreenvilleTrackerRow", {
                Done: pr >= tr
              }),
              children: [(0, fr.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, fr.jsx)(jr.b, {
                  itemName: Lr,
                  amount: 0
                })
              }), (0, fr.jsx)(cL, {
                item: Lr,
                className: "GreenvilleTrackerLabel"
              }), (0, fr.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(pr, tr), "/", tr]
              })]
            }, Lr)
          }))
        }), pr.ready && (0, fr.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: tr("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const et = "greenvilleOreBuyerView",
      Zt = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class vt extends qL {
      constructor(rr, Lr, tr, pr) {
        super(Zt, rr, Lr), this.sales = void 0, this.serverLines = [], this.select = rr => {
          this.set({
            ...this.getView(),
            selected: rr
          })
        }, this.sell = rr => {
          this.getView().lines.some((Lr => {
            let [tr, , , pr] = Lr;
            return pr > 0 && (null === rr || rr === tr)
          })) && (this.sales.push(rr), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const rr = this.getView();
          rr.open && this.set({
            ...rr,
            lines: this.getLines()
          })
        }, this.sales = new NL(pr, tr, this.onAnswersTimedOut)
      }
      WN(rr) {
        if ("close" !== rr[0]) {
          const [, Lr, tr] = rr, pr = "open" === rr[0] && rr[3];
          pr && this.sales.takeAnswer();
          const sr = this.getView();
          if ((pr || "refresh" === rr[0]) && !sr.open) return;
          this.serverLines = Lr;
          const Kr = Lr.findIndex((rr => rr[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: sr.open ? sr.selected : Math.max(0, Kr),
            level: tr
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const rr = this.sales.getPending();
        return this.serverLines.map((Lr => {
          const [tr, pr, sr, , Kr] = Lr;
          return rr.some((rr => null === rr || rr === tr)) ? [tr, pr, sr, 0, Kr] : Lr
        }))
      }
    }

    function wt(rr) {
      let {
        line: Lr,
        level: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), [, , sr, Kr, Cr] = Lr;
      return (0, fr.jsxs)(fr.Fragment, {
        children: [Kr > 0 && (0, fr.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: pr("greenvilleGame:oreBuyerHeld", {
            count: Kr
          })
        }), sr > tr && (0, fr.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, fr.jsx)(ZL.d, {
            name: "lock"
          }), pr("greenvilleGame:boardLevelBadge", {
            level: sr
          })]
        }), sr <= tr && Cr && (0, fr.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: pr("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function xt(rr) {
      let {
        line: Lr
      } = rr;
      return (0, fr.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, fr.jsx)(lL, {
          item: Lr[0]
        })
      })
    }

    function jt(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), sr = Lr.lines[Lr.selected], [Kr, Cr, br, kr, Sr] = sr, Rr = br > Lr.level, Nr = Lr.lines.some((rr => rr[3] > 0));
      return (0, fr.jsxs)(YL, {
        icon: (0, fr.jsx)(xt, {
          line: sr
        }),
        name: (0, fr.jsx)(cL, {
          item: Kr
        }),
        badges: (0, fr.jsx)(wt, {
          line: sr,
          level: Lr.level
        }),
        children: [(0, fr.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:boardYouHave")
            }), (0, fr.jsx)("dd", {
              className: wr()("GreenvilleOreHeld", {
                None: 0 === kr
              }),
              children: kr.toLocaleString()
            })]
          }), (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:oreBuyerPriceEach")
            }), (0, fr.jsx)("dd", {
              children: (0, fr.jsx)(zL, {
                amount: Cr
              })
            })]
          })]
        }), Sr && (0, fr.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: pr("greenvilleGame:oreBuyerLegendary")
        }), Rr && (0, fr.jsxs)(fr.Fragment, {
          children: [(0, fr.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: pr("greenvilleGame:oreBuyerLocked", {
              level: br
            })
          }), (0, fr.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: pr("greenvilleGame:oreBuyerTip")
          })]
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, fr.jsxs)(vL.j, {
            disabled: 0 === kr,
            onClick: () => {
              tr.sell(Kr)
            },
            children: [kr > 0 && pr("greenvilleGame:oreBuyerSell", {
              count: kr
            }), 0 === kr && pr("greenvilleGame:oreBuyerSellNone")]
          }), (0, fr.jsx)(vL.d, {
            disabled: !Nr,
            onClick: () => {
              tr.sell(null)
            },
            children: pr("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function gt(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, cr.g)(et, Lr.getView()),
        {
          t: pr
        } = (0, nr.z)();
      return 0 === tr.lines.length ? null : (0, fr.jsxs)(fL, {
        open: tr.open,
        onDismiss: Lr.dismiss,
        title: pr("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, fr.jsx)(rt, {
          children: (0, fr.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pr("greenvilleGame:oreBuyerLevel", {
              level: tr.level
            })
          })
        }),
        status: {
          speaker: pr("greenvilleGame:oreBuyerName"),
          line: pr("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, fr.jsx)(HL, {
          roomy: !0,
          children: tr.lines.map(((rr, pr) => {
            const [sr, Kr, Cr, br, kr] = rr;
            return (0, fr.jsxs)(EL, {
              icon: (0, fr.jsx)(xt, {
                line: rr
              }),
              name: (0, fr.jsx)(cL, {
                item: sr
              }),
              selected: pr === tr.selected,
              locked: Cr > tr.level && 0 === br,
              className: wr()("GreenvilleOreTile", {
                Legendary: kr
              }),
              onSelect: () => {
                Lr.select(pr)
              },
              children: [(0, fr.jsx)(wt, {
                line: rr,
                level: tr.level
              }), (0, fr.jsx)(zL, {
                amount: Kr,
                inTile: !0
              })]
            }, sr)
          }))
        }), (0, fr.jsx)(jt, {
          view: tr,
          controller: Lr
        })]
      })
    }
    const ct = {
      kind: "greet"
    };

    function lt(rr) {
      return rr.every((rr => {
        let [, , Lr, tr] = rr;
        return tr >= Lr
      }))
    }

    function ft(rr) {
      let [Lr, tr, pr, sr, Kr, Cr] = rr;
      return {
        slot: Lr,
        nameKey: tr,
        needs: pr,
        exp: sr,
        gold: Kr,
        xR: Cr,
        ready: lt(pr)
      }
    }

    function ut(rr, Lr) {
      let [, , tr, pr] = rr;
      return Lr ? tr : tr - pr
    }

    function Ht(rr, Lr) {
      let [tr, pr] = rr;
      return tr === Lr.item && null !== pr === Lr.golden
    }

    function Et(rr, Lr) {
      return (Lr.golden ? rr.goldenLines : rr.sellLines).find((rr => Ht(rr, Lr)))
    }

    function Yt(rr, Lr) {
      return "sell" === Lr.action ? nt(function(rr, Lr, tr) {
        const pr = rr => {
          if (null !== Lr && !Ht(rr, Lr)) return rr;
          const [pr, sr, Kr, Cr, br] = rr;
          return [pr, sr, Kr - ut(rr, tr), tr ? 0 : Cr, br]
        };
        return {
          ...rr,
          sellLines: rr.sellLines.map(pr),
          goldenLines: Ft(rr.goldenLines.map(pr))
        }
      }(rr, Lr.kind, Lr.all)) : "accept" === Lr.action ? function(rr, Lr) {
        var tr;
        const {
          needs: pr
        } = rr.orders[Lr], sr = rr => {
          const [Lr, tr, sr, Kr, Cr] = rr, br = it(pr, rr);
          return br ? [Lr, tr, sr, Math.min(sr, Kr + br[2]), Cr] : rr
        };
        return {
          ...rr,
          tracked: null !== (tr = rr.tracked) && void 0 !== tr ? tr : Lr,
          orders: rr.orders.map((rr => rr.slot === Lr ? {
            ...rr,
            xR: !0
          } : rr)),
          sellLines: rr.sellLines.map(sr),
          goldenLines: rr.goldenLines.map(sr)
        }
      }(rr, Lr.slot) : "track" === Lr.action ? {
        ...rr,
        tracked: Lr.slot
      } : nt(function(rr, Lr) {
        const {
          needs: tr
        } = rr.orders[Lr], pr = rr => {
          const [Lr, pr, sr, Kr, Cr] = rr, br = it(tr, rr);
          return br ? [Lr, pr, sr - br[2], Kr - br[2], Cr] : rr
        };
        return {
          ...rr,
          sellLines: rr.sellLines.map(pr),
          goldenLines: Ft(rr.goldenLines.map(pr)),
          delivering: [...rr.delivering, Lr]
        }
      }(rr, Lr.slot))
    }

    function Ft(rr) {
      return rr.filter((rr => {
        let [, , Lr] = rr;
        return Lr > 0
      }))
    }

    function it(rr, Lr) {
      let [tr, pr] = Lr;
      return rr.find((rr => {
        let [Lr, sr] = rr;
        return Lr === tr && sr === pr
      }))
    }

    function nt(rr) {
      const Lr = (Lr, tr) => {
          const pr = (null === tr ? rr.sellLines : rr.goldenLines).find((rr => {
            let [tr] = rr;
            return tr === Lr
          }));
          return pr ? pr[2] : 0
        },
        tr = rr.orders.map((tr => {
          if (rr.delivering.includes(tr.slot)) return tr;
          const pr = tr.needs.map((rr => {
            let [tr, pr, sr] = rr;
            return [tr, pr, sr, Lr(tr, pr)]
          }));
          return {
            ...tr,
            needs: pr,
            ready: lt(pr)
          }
        }));
      return {
        ...rr,
        orders: tr
      }
    }

    function Dt(rr) {
      let [, , , Lr, tr] = rr;
      return [...Lr, ...tr].reduce(((rr, Lr) => {
        let [, , tr] = Lr;
        return rr + tr
      }), 0)
    }
    const Tt = "greenvilleFarmBoardView",
      Jt = "greenvilleFarmTrackerView",
      Wt = {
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
        line: ct
      };
    class Pt extends qL {
      constructor(rr, Lr, tr, pr, sr) {
        super(Wt, rr, tr), this.publishTracker = Lr, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = ct, this.selectTab = rr => {
          this.tab = rr, this.set(this.getBoardView())
        }, this.selectOrder = rr => {
          this.selectedOrder = rr, this.set(this.getBoardView())
        }, this.selectProduce = rr => {
          this.selectedProduce = rr, this.set(this.getBoardView())
        }, this.accept = rr => {
          this.getView().orders[rr].xR || this.queue({
            action: "accept",
            slot: rr
          })
        }, this.track = rr => {
          const Lr = this.getView();
          Lr.tracked !== rr && Lr.orders[rr].xR && this.queue({
            action: "track",
            slot: rr
          })
        }, this.deliver = rr => {
          const Lr = this.getView(),
            tr = Lr.orders[rr];
          tr.xR && tr.ready && !Lr.delivering.includes(rr) && this.queue({
            action: "deliver",
            slot: rr
          })
        }, this.sell = (rr, Lr) => {
          this.queueSale({
            item: rr,
            golden: Lr
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new NL(sr, (rr => {
          pr(function(rr) {
            return "sell" !== rr.action ? `${Kr}${rr.action} ${rr.slot}` : rr.all ? `${Kr}sellAll` : null === rr.kind ? `${Kr}sell` : `${Kr}${rr.kind.golden?"sellGolden":"sell"} ${rr.kind.item}`
          }(rr))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      WN(rr) {
        if ("open" === rr[0]) {
          const tr = rr[7],
            pr = tr ? this.commands.takeAnswer() : null,
            sr = !this.getView().open;
          if (tr && sr) return;
          const Kr = this.board;
          if (this.board = rr, sr) this.onReopened();
          else if (null !== pr) {
            var Lr;
            this.line = null !== (Lr = function(rr, Lr, tr) {
              const pr = tr[6] - Lr[6];
              if (pr <= 0) return null;
              if ("deliver" === rr.action) return {
                kind: "delivered",
                nameKey: Lr[1][rr.slot][1],
                gold: pr
              };
              const sr = Dt(Lr) - Dt(tr);
              return "sell" === rr.action && sr > 0 ? {
                kind: "sold",
                count: sr,
                gold: pr
              } : null
            }(pr, Kr, rr)) && void 0 !== Lr ? Lr : this.line
          }
          this.show(this.settleView())
        } else "close" === rr[0] ? this.close() : (this.tracker = null === rr[1] ? null : ft(rr[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = ct;
        const rr = this.toView(this.board).orders.find((rr => rr.xR && rr.ready));
        rr && (this.tab = "orders", this.selectedOrder = rr.slot)
      }
      queueSale(rr, Lr) {
        const {
          sellLines: tr,
          goldenLines: pr
        } = this.getView();
        [...tr, ...pr].some((tr => ut(tr, Lr) > 0 && (null === rr || Ht(tr, rr)))) && this.queue({
          action: "sell",
          kind: rr,
          all: Lr
        })
      }
      toView(rr) {
        let [, Lr, tr, pr, sr, Kr] = rr;
        return {
          open: !0,
          orders: Lr.map(ft),
          tracked: tr,
          sellLines: pr,
          goldenLines: sr,
          level: Kr,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let rr = this.toView(this.board);
        for (const Lr of this.commands.getPending()) rr = Yt(rr, Lr);
        return {
          ...rr,
          selectedProduce: this.pickProduce(rr)
        }
      }
      settleView() {
        const rr = this.getBoardView();
        return this.commands.iN() && (this.selectedProduce = rr.selectedProduce), rr
      }
      pickProduce(rr) {
        var Lr, tr;
        const pr = this.selectedProduce;
        if (pr && Et(rr, pr)) return pr;
        if (pr) return {
          item: pr.item,
          golden: !1
        };
        const [sr, Kr] = null !== (Lr = null !== (tr = rr.goldenLines[0]) && void 0 !== tr ? tr : rr.sellLines.find((rr => {
          let [, , Lr] = rr;
          return Lr > 0
        }))) && void 0 !== Lr ? Lr : rr.sellLines[0];
        return {
          item: sr,
          golden: null !== Kr
        }
      }
      queue(rr) {
        this.commands.push(rr), this.set(this.getBoardView())
      }
    }
    var ot = tr(1580);

    function Ot() {
      const rr = (0, kr.useRef)(null);
      return (0, ot.b)(rr), (0, fr.jsx)("span", {
        ref: rr,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function At(rr) {
      let {
        item: Lr,
        golden: tr
      } = rr;
      return (0, fr.jsx)("span", {
        className: wr()("GreenvilleFarmProduce", {
          Golden: tr
        }),
        children: (0, fr.jsx)(lL, {
          item: Lr
        })
      })
    }

    function dt(rr) {
      let {
        item: Lr,
        goldenNameKey: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return null !== tr ? (0, fr.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: pr(tr)
      }) : (0, fr.jsx)(cL, {
        item: Lr
      })
    }
    const It = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function Xt(rr, Lr) {
      return rr.xR ? rr.ready ? "Ready" : Lr ? "Tracking" : "Accepted" : "New"
    }

    function Mt(rr) {
      return rr.needs.some((rr => {
        let [, Lr] = rr;
        return null !== Lr
      }))
    }

    function ht(rr) {
      let {
        order: Lr
      } = rr;
      const [tr, pr] = Lr.needs[0];
      return (0, fr.jsx)(At, {
        item: tr,
        golden: null !== pr
      })
    }

    function mt(rr) {
      let {
        state: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)();
      return (0, fr.jsx)("span", {
        className: wr()("GreenvilleBoardBadge GreenvilleFarmState", Lr),
        children: tr(It[Lr])
      })
    }

    function Gt(rr) {
      let {
        needs: Lr
      } = rr;
      return (0, fr.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Lr.map((rr => {
          let [Lr, tr, pr, sr] = rr;
          const Kr = sr >= pr;
          return (0, fr.jsxs)("span", {
            className: wr()("GreenvilleFarmNeed", {
              Met: Kr,
              Golden: null !== tr
            }),
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, fr.jsx)(At, {
                item: Lr,
                golden: null !== tr
              })
            }), (0, fr.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, fr.jsx)(dt, {
                item: Lr,
                goldenNameKey: tr
              })
            }), (0, fr.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Kr && "\u2713 ", Math.min(sr, pr), "/", pr]
            })]
          }, `${Lr}|${tr}`)
        }))
      })
    }

    function Qt(rr) {
      let {
        order: Lr,
        inTile: tr = !1
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return (0, fr.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, fr.jsx)(zL, {
          amount: Lr.gold,
          inTile: tr
        }), (0, fr.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: pr("greenvilleGame:boardExpGain", {
            exp: Lr.exp
          })
        })]
      })
    }

    function Vt(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), sr = Lr.orders[Lr.selectedOrder], {
        slot: Kr,
        nameKey: Cr,
        needs: br,
        xR: kr,
        ready: Sr
      } = sr, Rr = Kr === Lr.tracked, Nr = Lt(Kr, kr, tr.accept), yr = br.reduce(((rr, Lr) => {
        let [, , tr, pr] = Lr;
        return rr + Math.max(0, tr - pr)
      }), 0);
      return (0, fr.jsxs)(YL, {
        icon: (0, fr.jsx)(ht, {
          order: sr
        }),
        name: pr(Cr),
        badges: (0, fr.jsxs)(fr.Fragment, {
          children: [(0, fr.jsx)(mt, {
            state: Xt(sr, Rr)
          }), Mt(sr) && (0, fr.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: pr("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, fr.jsx)(Gt, {
          needs: br
        }), (0, fr.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:farmBoardReward")
            }), (0, fr.jsx)("dd", {
              children: (0, fr.jsx)(Qt, {
                order: sr
              })
            })]
          })
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!kr && (0, fr.jsx)(vL.d, {
            onClick: Nr,
            children: pr("greenvilleGame:farmOrderAccept")
          }), kr && Rr && (0, fr.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, fr.jsx)(ZL.d, {
              name: "crosshairs"
            }), pr("greenvilleGame:farmOrderTracking")]
          }), kr && !Rr && (0, fr.jsx)(vL.I, {
            onClick: () => {
              tr.track(Kr)
            },
            children: pr("greenvilleGame:farmOrderTrack")
          }), kr && (0, fr.jsx)(vL.j, {
            disabled: !Sr,
            loading: Lr.delivering.includes(Kr),
            onClick: () => {
              tr.deliver(Kr)
            },
            children: pr("greenvilleGame:farmOrderDeliver")
          }), kr && !Sr && (0, fr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pr("greenvilleGame:farmBoardMissing", {
              count: yr
            })
          })]
        })]
      })
    }

    function zt(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)(HL, {
          roomy: !0,
          children: Lr.orders.map((rr => (0, fr.jsxs)(EL, {
            icon: (0, fr.jsx)(ht, {
              order: rr
            }),
            name: pr(rr.nameKey),
            selected: rr.slot === Lr.selectedOrder,
            className: wr()("GreenvilleFarmBasket", {
              WantsGolden: Mt(rr)
            }),
            onSelect: () => {
              tr.selectOrder(rr.slot)
            },
            children: [(0, fr.jsx)(mt, {
              state: Xt(rr, rr.slot === Lr.tracked)
            }), (0, fr.jsx)(Gt, {
              needs: rr.needs
            }), (0, fr.jsx)(Qt, {
              order: rr,
              inTile: !0
            })]
          }, rr.slot)))
        }), (0, fr.jsx)(Vt, {
          view: Lr,
          controller: tr
        })]
      })
    }

    function Ut(rr) {
      let {
        line: Lr,
        selected: tr,
        onSelect: pr
      } = rr;
      const [sr, Kr, Cr, , br] = Lr, kr = null !== Kr;
      return (0, fr.jsxs)(EL, {
        icon: (0, fr.jsx)(At, {
          item: sr,
          golden: kr
        }),
        name: (0, fr.jsx)(dt, {
          item: sr,
          goldenNameKey: Kr
        }),
        selected: tr,
        className: wr()("GreenvilleFarmCrate", {
          Golden: kr,
          Empty: 0 === Cr
        }),
        onSelect: pr,
        children: [kr && (0, fr.jsx)(Ot, {}), Cr > 0 && (0, fr.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Cr]
        }), (0, fr.jsx)(zL, {
          amount: br,
          inTile: !0
        })]
      })
    }

    function rp(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), sr = [...Lr.sellLines, ...Lr.goldenLines], Kr = sr.some((rr => ut(rr, !1) > 0)), Cr = sr.some((rr => ut(rr, !0) > 0));
      return (0, fr.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, fr.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: pr("greenvilleGame:farmBoardPrices")
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, fr.jsx)(vL.d, {
            disabled: !Kr,
            onClick: tr.sellSpare,
            children: pr("greenvilleGame:farmStallSellSurplus")
          }), (0, fr.jsx)(vL.F, {
            disabled: !Cr,
            onClick: tr.sellAll,
            children: pr("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Lp(rr) {
      let {
        line: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), [sr, Kr, Cr, br, kr] = Lr, Sr = null !== Kr, Rr = ut(Lr, !1);
      return (0, fr.jsxs)(YL, {
        icon: (0, fr.jsx)(At, {
          item: sr,
          golden: Sr
        }),
        name: (0, fr.jsx)(dt, {
          item: sr,
          goldenNameKey: Kr
        }),
        badges: Sr && (0, fr.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: pr("greenvilleGame:farmBoardGolden")
        }),
        children: [Sr && (0, fr.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: pr("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, fr.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:boardYouHave")
            }), (0, fr.jsx)("dd", {
              children: Cr
            })]
          }), br > 0 && (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:farmBoardKept")
            }), (0, fr.jsx)("dd", {
              children: br
            })]
          }), (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:farmBoardSpare")
            }), (0, fr.jsx)("dd", {
              children: Rr
            })]
          }), (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: pr("greenvilleGame:farmBoardPriceEach")
            }), (0, fr.jsx)("dd", {
              children: (0, fr.jsx)(zL, {
                amount: kr
              })
            })]
          })]
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Rr > 0 && (0, fr.jsx)(vL.j, {
            onClick: () => {
              tr.sell(sr, Sr)
            },
            children: pr("greenvilleGame:farmBoardSell", {
              count: Rr
            })
          }), 0 === Cr && (0, fr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pr("greenvilleGame:farmStallNothing")
          }), Cr > 0 && 0 === Rr && (0, fr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pr("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function tp(rr) {
      let {
        view: Lr,
        produce: tr,
        controller: pr
      } = rr;
      const {
        t: sr
      } = (0, nr.z)(), Kr = rr => {
        const [Lr, sr] = rr;
        return (0, fr.jsx)(Ut, {
          line: rr,
          selected: Ht(rr, tr),
          onSelect: () => {
            pr.selectProduce({
              item: Lr,
              golden: null !== sr
            })
          }
        }, `${Lr}|${null!==sr}`)
      };
      return (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsxs)(HL, {
          children: [(0, fr.jsx)(rp, {
            view: Lr,
            controller: pr
          }), Lr.goldenLines.length > 0 && (0, fr.jsxs)(fr.Fragment, {
            children: [(0, fr.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: sr("greenvilleGame:farmBoardGoldenCrops")
            }), Lr.goldenLines.map(Kr), (0, fr.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Lr.sellLines.map(Kr)]
        }), (0, fr.jsx)(Lp, {
          line: Et(Lr, tr),
          controller: pr
        })]
      })
    }

    function pp(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, cr.g)(Tt, Lr.getView()),
        {
          t: pr
        } = (0, nr.z)(),
        sr = function(rr) {
          const {
            t: Lr
          } = (0, nr.z)();
          return "delivered" === rr.kind ? Lr("greenvilleGame:tillieDelivered", {
            order: Lr(rr.nameKey),
            gold: rr.gold
          }) : "sold" === rr.kind ? Lr("greenvilleGame:tillieSold", {
            count: rr.count,
            gold: rr.gold
          }) : Lr("greenvilleGame:tillieGreet")
        }(tr.line),
        Kr = tr.selectedProduce;
      if (null === Kr) return null;
      const Cr = function(rr) {
        return rr.orders.filter((rr => rr.xR && rr.ready)).length
      }(tr);
      return (0, fr.jsxs)(fL, {
        open: tr.open,
        onDismiss: Lr.dismiss,
        title: pr("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, fr.jsx)(rt, {
          children: (0, fr.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pr("greenvilleGame:farmBoardLevel", {
              level: tr.level
            })
          })
        }),
        tabs: (0, fr.jsx)(uL, {
          tabs: [{
            id: "orders",
            label: pr("greenvilleGame:farmBoardOrdersTab"),
            badge: Cr > 0 && (0, fr.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: pr("greenvilleGame:farmBoardReadyCount", {
                count: Cr
              })
            })
          }, {
            id: "stall",
            label: pr("greenvilleGame:farmBoardStallTab")
          }],
          selected: tr.tab,
          onSelect: Lr.selectTab
        }),
        status: {
          speaker: pr("greenvilleGame:farmTillieName"),
          line: sr
        },
        children: ["orders" === tr.tab && (0, fr.jsx)(zt, {
          view: tr,
          controller: Lr
        }), "stall" === tr.tab && (0, fr.jsx)(tp, {
          view: tr,
          produce: Kr,
          controller: Lr
        })]
      })
    }
    var sp = tr(40755);

    function Kp(rr) {
      let {
        controller: Lr
      } = rr;
      (0, cr.g)(Jt, null);
      const {
        t: tr
      } = (0, nr.z)(), pr = Lr.getTracker();
      return null === pr ? null : (0, fr.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, fr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: tr(pr.nameKey)
        }), (0, fr.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: pr.needs.map((rr => {
            let [Lr, pr, sr, Kr] = rr;
            return (0, fr.jsxs)("li", {
              className: wr()("GreenvilleTrackerRow", {
                Done: Kr >= sr,
                Golden: null !== pr
              }),
              children: [(0, fr.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, fr.jsx)(jr.b, {
                  itemName: Lr,
                  amount: 0
                })
              }), (0, fr.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === pr ? (0, sp.g)(tr, Lr) : tr(pr)
              }), (0, fr.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Kr, sr), "/", sr]
              })]
            }, `${Lr}|${pr}`)
          }))
        }), pr.ready && (0, fr.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: tr("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Cp = "greenvillePlaceView",
      bp = "greenvilleMoodView";
    class kp {
      constructor(rr, Lr) {
        this.publishPlace = rr, this.publishMood = Lr, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      WN(rr) {
        const Lr = performance.now();
        switch (rr[0]) {
          case "hudMood": {
            const [, tr, pr, sr, Kr, Cr, br] = rr;
            return this.mood = {
              energy: tr,
              earningsPercent: pr,
              breakEvenEnergy: sr,
              restedEndsAt: Kr > 0 ? Lr + Kr : 0,
              adBoosted: Cr,
              luckPercent: br
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Lr, tr, pr] = rr;
            this.place = {
              kind: Lr,
              place: tr,
              levels: pr
            };
            break
          }
          case "hudJob": {
            const [Lr, tr, pr, sr, Kr, Cr, br, kr, Sr] = rr;
            this.place = {
              kind: Lr,
              place: tr,
              job: pr,
              level: sr,
              expInto: Kr,
              expNeeded: Cr,
              status: null === br ? null : Sp(br),
              next: null === kr ? null : {
                item: kr[0],
                nameKey: kr[1],
                level: kr[2]
              },
              stats: Sr.map((rr => {
                let [Lr, tr, pr, sr] = rr;
                return {
                  stat: Lr,
                  value: tr,
                  max: pr,
                  boosted: sr
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [tr, pr, sr, Kr, Cr, br, kr, Sr, Rr] = rr;
            this.place = {
              kind: tr,
              houseName: pr,
              ownerName: sr,
              isOwner: Kr,
              visitorsAllowed: Cr,
              pvp: br,
              parkour: kr,
              runStartedAt: Sr < 0 ? null : this.getRunStart(Lr - Sr),
              bestTimes: Rr.map((rr => {
                let [Lr, tr] = rr;
                return {
                  playerName: Lr,
                  seconds: tr
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Lr, tr, pr] = rr;
            this.place = {
              kind: Lr,
              eliminations: tr,
              wins: pr
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(rr) {
        var Lr;
        const tr = "hudHome" === (null === (Lr = this.place) || void 0 === Lr ? void 0 : Lr.kind) ? this.place.runStartedAt : null;
        return null !== tr && Math.abs(tr - rr) < 500 ? tr : rr
      }
    }

    function Sp(rr) {
      switch (rr[0]) {
        case "hudTier":
          return {
            kind: rr[0], tierKey: rr[1], locked: rr[2]
          };
        case "hudBay":
          return {
            kind: rr[0], materialKey: rr[1], objectKey: rr[2], percent: rr[3]
          };
        case "hudBayEmpty":
          return {
            kind: rr[0]
          };
        case "hudFarmTier":
          return {
            kind: rr[0], goldenPercent: rr[1]
          }
      }
    }
    var Rp = tr(4970),
      Np = tr(1399),
      yp = tr(192);
    const qp = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"g":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Bp = yp.i.EN,
      ap = 1e3 * Bp,
      ep = Bp,
      Zp = ep + 2 * Bp,
      vp = 4 * Zp + ep;

    function wp(rr, Lr, tr) {
      return Lr >= rr.x0 && Lr <= rr.x1 && tr >= rr.z0 && tr <= rr.z1
    }
    const xp = qp.g,
      jp = Object.fromEntries(Object.entries(qp.d).map((rr => {
        let [Lr, {
          name: tr
        }] = rr;
        return [Lr, tr]
      })));

    function gp(rr, Lr) {
      return [ap + ep + rr * Zp, ap + ep + Lr * Zp]
    }

    function cp() {
      const rr = [];
      xp.forEach(((Lr, tr) => {
        Lr.forEach(((Lr, pr) => {
          if ("residential" !== Lr.kind) return;
          const [sr, Kr] = gp(pr, tr);
          for (const [tr, Cr, br] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) rr.push({
            chunk: [sr / Bp + tr, 0, Kr / Bp + Cr],
            facing: br,
            neighbourhood: Lr.name
          })
        }))
      }));
      const Lr = ap + vp / 2,
        tr = rr => {
          let {
            chunk: tr
          } = rr;
          return Math.hypot(tr[0] * Bp + Bp / 2 - Lr, tr[2] * Bp + Bp / 2 - Lr)
        };
      return rr.sort(((rr, Lr) => tr(rr) - tr(Lr)))
    }
    const lp = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      fp = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Hp(rr, Lr) {
      switch (Lr) {
        case "quarry":
          return jp.quarry;
        case "demolitionYard":
          return jp.industry;
        case "marketStreet":
          return jp.market;
        case "farm":
          return jp.farm;
        case "lumberMill":
          return jp.lumberMill;
        case "supermarket":
          return rr("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return rr(`greenvilleGame:${Lr}`)
      }
    }

    function Ep(rr) {
      let {
        controller: Lr,
        children: tr
      } = rr;
      (0, cr.g)(Cp, null);
      const [pr, sr] = (0, kr.useState)(null);
      (0, Rp.o)(pr, ".RightElements");
      const Kr = Lr.getPlace();
      return (0, fr.jsx)(xr.g, {
        placement: "topRight",
        children: (0, fr.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, fr.jsxs)("div", {
            ref: sr,
            className: "GreenvilleHudColumnStack",
            children: [tr, "hudTown" === (null === Kr || void 0 === Kr ? void 0 : Kr.kind) && (0, fr.jsx)(Fp, {
              levels: Kr.levels
            }), "hudJob" === (null === Kr || void 0 === Kr ? void 0 : Kr.kind) && (0, fr.jsx)(ip, {
              job: Kr
            }), "hudHome" === (null === Kr || void 0 === Kr ? void 0 : Kr.kind) && Kr.bestTimes.length > 0 && (0, fr.jsx)(np, {
              home: Kr
            }), "hudSpleef" === (null === Kr || void 0 === Kr ? void 0 : Kr.kind) && (0, fr.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, fr.jsx)(Yp, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Kr.eliminations],
                  ["greenvilleGame:spleefWins", Kr.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Yp(rr) {
      let {
        rows: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)();
      return (0, fr.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Lr.map((rr => {
          let [Lr, pr] = rr;
          return (0, fr.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: tr(Lr)
            }), (0, fr.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Ur.f)(pr)
            })]
          }, Lr)
        }))
      })
    }

    function Fp(rr) {
      let {
        levels: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)();
      return (0, fr.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, fr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: tr("greenvilleGame:jobs")
        }), (0, fr.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Cr.map(((rr, pr) => {
            const sr = Lr[pr];
            return (0, fr.jsxs)("li", {
              className: wr()("GreenvilleJobsStripJob", {
                Max: sr >= 50
              }),
              "aria-label": tr("greenvilleGame:jobLevel", {
                job: tr(`greenvilleGame:${rr}`),
                level: sr
              }),
              children: [(0, fr.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, fr.jsx)(jr.b, {
                  itemName: lp[rr],
                  amount: 0
                })
              }), (0, fr.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: tr("greenvilleGame:levelShort", {
                  level: sr
                })
              })]
            }, rr)
          }))
        })]
      })
    }

    function ip(rr) {
      let {
        job: {
          stats: Lr,
          next: tr
        }
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return (0, fr.jsxs)(fr.Fragment, {
        children: [Lr.length > 0 && (0, fr.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, fr.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Lr.map((rr => {
              let {
                stat: Lr,
                value: tr,
                max: sr,
                boosted: Kr
              } = rr;
              return (0, fr.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, fr.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: pr(fp[Lr])
                }), (0, fr.jsxs)("span", {
                  className: wr()("GreenvilleTrackerValue", {
                    Boosted: Kr
                  }),
                  children: [(0, Ur.f)(tr), null !== sr && `/${(0,Ur.f)(sr)}`]
                })]
              }, Lr)
            }))
          })
        }), null !== tr && (0, fr.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, fr.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: pr("greenvilleGame:nextUnlock")
          }), (0, fr.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, fr.jsx)(jr.b, {
                itemName: tr.item,
                amount: 0
              })
            }), (0, fr.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, fr.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: pr(tr.nameKey)
              }), (0, fr.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: pr("greenvilleGame:unlockAtLevel", {
                  level: tr.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function np(rr) {
      let {
        home: Lr
      } = rr;
      const {
        t: tr,
        selectedLanguage: pr
      } = (0, nr.z)(), sr = (0, VL.i)("hiddenPlayerNames");
      return (0, fr.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, fr.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, fr.jsx)(ZL.d, {
            name: "trophy"
          }), tr("greenvilleGame:parkourBestTimes")]
        }), (0, fr.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Lr.bestTimes.slice(0, 3).map(((rr, Lr) => {
            let {
              playerName: Kr,
              seconds: Cr
            } = rr;
            return (0, fr.jsxs)("li", {
              className: wr()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Lr
              }),
              children: [(0, fr.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Lr + 1
              }), (0, fr.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Np.e)(Kr, sr)
              }), (0, fr.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: tr("greenvilleGame:parkourTime", {
                  seconds: Cr.toLocaleString(pr.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Lr}|${Kr}`)
          }))
        })]
      })
    }
    const Dp = "greenvilleLevelUpsView";
    class Tp {
      constructor(rr) {
        this.publishReveals = rr, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = rr => {
          var Lr, tr;
          this.dispose(), this.heldAfterToken = null !== (Lr = null === (tr = this.reveals[0]) || void 0 === tr ? void 0 : tr.token) && void 0 !== Lr ? Lr : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), rr)
        }, this.celebrate = (rr, Lr) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: rr,
            gold: Lr,
            token: ++this.token
          }])
        }, this.revealed = rr => {
          this.setReveals(this.reveals.filter((Lr => Lr.token !== rr)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((rr => rr.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      WN(rr) {
        const [Lr, tr, pr] = rr;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Lr,
          level: tr,
          unlocks: pr.map((rr => {
            let [Lr, tr, pr] = rr;
            return {
              item: Lr,
              nameKey: tr,
              level: pr
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(rr) {
        this.reveals = rr, this.publishReveals(this.getReveals())
      }
    }
    const Jp = [{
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
      Wp = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Pp = Array.from({
        length: 16
      }, ((rr, Lr) => ({
        "--angle": 360 * Lr / 16 + Lr % 3 * 7 + "deg",
        "--distance": 5 + Lr % 4 * 1.2 + "rem",
        "--delay": Lr % 5 * 30 + "ms"
      })));

    function op(rr) {
      let {
        controller: Lr
      } = rr;
      (0, cr.g)(Dp, null);
      const tr = Lr.getReveals();
      return 0 === tr.length ? null : (0, Yr.createPortal)((0, fr.jsx)(Op, {
        reveal: tr[0],
        onDone: Lr.revealed
      }, tr[0].token), document.body)
    }

    function Op(rr) {
      let {
        reveal: Lr,
        onDone: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), sr = (0, kr.useRef)(null), Kr = "levelUp" === Lr.kind ? Lr.unlocks : [], Cr = 0 === Kr.length ? 2600 : 4200;
      return (0, kr.useLayoutEffect)((() => {
        const rr = document.querySelector(".GreenvilleTopBar");
        rr && sr.current.style.setProperty("--top-bar-bottom", `${rr.getBoundingClientRect().bottom}px`)
      }), []), (0, kr.useEffect)((() => {
        const rr = sr.current.animate(Jp, {
          duration: Cr,
          fill: "both"
        });
        return rr.onfinish = () => {
          tr(Lr.token)
        }, () => {
          rr.onfinish = null, rr.cancel()
        }
      }), [Lr, Cr, tr]), (0, fr.jsxs)("div", {
        ref: sr,
        className: wr()("GreenvilleLevelUpReveal", {
          Plain: 0 === Kr.length
        }),
        style: {
          "--reveal-ms": `${Cr}ms`,
          "--unlock-count": Kr.length
        },
        role: "status",
        children: [Kr.length > 0 && (0, fr.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, fr.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, fr.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, fr.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, fr.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Pp.map(((rr, Lr) => (0, fr.jsx)("span", {
                style: rr
              }, Lr)))
            }), (0, fr.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Kr.map((rr => (0, fr.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, fr.jsx)(jr.b, {
                  itemName: rr.item,
                  amount: 0
                })
              }, `${rr.level}|${rr.nameKey}`)))
            })]
          })
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Lr.kind && (0, fr.jsx)(Ap, {
            levelUp: Lr
          }), "celebration" === Lr.kind && (0, fr.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: pr(Wp[Lr.celebration], {
              gold: (0, Ur.f)(Lr.gold)
            })
          })]
        })]
      })
    }

    function Ap(rr) {
      let {
        levelUp: {
          job: Lr,
          level: tr,
          unlocks: pr
        }
      } = rr;
      const {
        t: sr
      } = (0, nr.z)(), Kr = sr(`greenvilleGame:${Lr}`);
      return (0, fr.jsxs)(fr.Fragment, {
        children: [pr.length > 0 && (0, fr.jsxs)(fr.Fragment, {
          children: [(0, fr.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sr("greenvilleGame:levelUpUnlockHeading", {
              job: Kr,
              level: 1 === pr.length ? pr[0].level : tr
            })
          }), (0, fr.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: pr.map((rr => (0, fr.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: sr(rr.nameKey)
            }, `${rr.level}|${rr.nameKey}`)))
          })]
        }), 0 === pr.length && (0, fr.jsxs)(fr.Fragment, {
          children: [(0, fr.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sr("greenvilleGame:levelUpHeading")
          }), (0, fr.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: sr("greenvilleGame:jobLevel", {
              job: Kr,
              level: tr
            })
          })]
        })]
      })
    }
    const dp = "greenvilleMarketView";

    function Ip(rr) {
      return rr.map((rr => {
        let [Lr, tr, pr, sr, Kr, Cr] = rr;
        return {
          key: `${Lr}|${tr}|${pr}|${sr}|${Kr}`,
          icon: Lr,
          target: [tr, pr, sr],
          item: Kr,
          label: Cr
        }
      }))
    }
    class Xp {
      constructor(rr) {
        this.qN = rr, this.view = null
      }
      getView() {
        return this.view
      }
      WN(rr) {
        const Lr = performance.now();
        switch (rr[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: Ip(rr[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [tr, pr, sr, Kr] = rr;
            this.view = {
              job: {
                kind: tr,
                goods: pr,
                tipEndsAt: Kr > 0 ? Lr + Kr : 0
              },
              waypoints: Ip(sr)
            };
            break
          }
          case "marketDeliver": {
            const [tr, pr, sr, Kr, Cr, br] = rr;
            this.view = {
              job: {
                kind: tr,
                parcelsLeft: pr,
                delivered: sr,
                gold: Kr,
                endsAt: Lr + br
              },
              waypoints: Ip(Cr)
            };
            break
          }
        }
        this.qN(this.view)
      }
    }
    var Mp = tr(38865);
    const hp = [{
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

    function mp(rr) {
      var Lr;
      let {
        controller: tr
      } = rr;
      (0, cr.g)(dp, null);
      const pr = null === (Lr = tr.getView()) || void 0 === Lr ? void 0 : Lr.job;
      return "marketDeliver" !== (null === pr || void 0 === pr ? void 0 : pr.kind) ? null : (0, fr.jsx)(Gp, {
        endsAt: pr.endsAt,
        delivered: pr.delivered
      })
    }

    function Gp(rr) {
      let {
        endsAt: Lr,
        delivered: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), sr = Math.max(0, Math.ceil((0, Mp.e)(Lr))), Kr = (0, kr.useRef)(null), Cr = (0, kr.useRef)(null), br = (0, kr.useRef)({
        endsAt: Lr,
        delivered: tr
      }), [Sr, Rr] = (0, kr.useState)(null);
      (0, kr.useLayoutEffect)((() => {
        const rr = tr > br.current.delivered ? Math.round((Lr - br.current.endsAt) / 1e3) : 0;
        var pr;
        (br.current = {
          endsAt: Lr,
          delivered: tr
        }, rr <= 0) || (Rr((Lr => {
          var tr;
          return {
            seconds: rr,
            token: (null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.token) && void 0 !== tr ? tr : 0) + 1
          }
        })), (0, ar.e)() || (null === (pr = Cr.current) || void 0 === pr || pr.cancel(), Cr.current = Kr.current.animate(hp, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Lr, tr]), (0, kr.useEffect)((() => () => {
        var rr;
        null === (rr = Cr.current) || void 0 === rr || rr.cancel()
      }), []);
      const Nr = Math.floor(sr / 60);
      return (0, fr.jsxs)("div", {
        className: wr()("GreenvilleMarketCountdown", {
          Urgent: sr < 10
        }),
        role: "timer",
        children: [(0, fr.jsxs)("div", {
          ref: Kr,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Nr, ":", String(sr % 60).padStart(2, "0")]
        }), null !== Sr && (0, fr.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Rr(null)
          },
          children: pr("greenvilleGame:marketCountdownAdded", {
            seconds: Sr.seconds
          })
        }, Sr.token)]
      })
    }

    function Qp(rr) {
      var Lr;
      let {
        controller: tr
      } = rr;
      (0, cr.g)(dp, null);
      const pr = null === (Lr = tr.getView()) || void 0 === Lr ? void 0 : Lr.job;
      return pr ? (0, fr.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === pr.kind && (0, fr.jsx)(Up, {
          shift: pr
        }), "marketDeliver" !== pr.kind && (0, fr.jsx)(Vp, {
          task: pr
        })]
      }) : null
    }

    function Vp(rr) {
      let {
        task: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)(), pr = "marketPick" === Lr.kind && Lr.goods.every((rr => {
        let [, Lr] = rr;
        return 0 === Lr
      }));
      return (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: tr("marketPick" === Lr.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, fr.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Lr.goods.map((rr => {
            let [Lr, pr, sr] = rr;
            return (0, fr.jsxs)("li", {
              className: wr()("GreenvilleTrackerRow", {
                Done: 0 === pr
              }),
              children: [(0, fr.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, fr.jsx)(jr.b, {
                  itemName: Lr,
                  amount: 0
                })
              }), (0, fr.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, sp.g)(tr, Lr)
              }), (0, fr.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [sr - pr, "/", sr]
              })]
            }, Lr)
          }))
        }), pr && (0, fr.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: tr("greenvilleGame:marketPanelReturn")
        }), !pr && 0 !== Lr.tipEndsAt && (0, fr.jsx)(zp, {
          endsAt: Lr.tipEndsAt
        })]
      })
    }

    function zp(rr) {
      let {
        endsAt: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)(), pr = Math.ceil((0, Mp.e)(Lr));
      return pr <= 0 ? null : (0, fr.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: tr("greenvilleGame:marketPanelTip", {
          seconds: pr
        })
      })
    }

    function Up(rr) {
      let {
        shift: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)();
      return (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: tr("greenvilleGame:marketPanelDeliveries")
        }), (0, fr.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, fr.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: tr("greenvilleGame:marketPanelParcels")
            }), (0, fr.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Lr.parcelsLeft
            })]
          }), (0, fr.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: tr("greenvilleGame:marketPanelDelivered")
            }), (0, fr.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Lr.delivered
            })]
          }), (0, fr.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: tr("greenvilleGame:marketPanelEarned")
            }), (0, fr.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, fr.jsx)(jr.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, fr.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Ur.f)(Lr.gold)
            })]
          })]
        }), 0 === Lr.parcelsLeft && (0, fr.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: tr("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const rs = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function Ls(rr) {
      var Lr;
      let {
        market: tr,
        markers: pr
      } = rr;
      (0, cr.g)(dp, null);
      const sr = null === (Lr = tr.getView()) || void 0 === Lr ? void 0 : Lr.waypoints;
      return null !== sr && void 0 !== sr && sr.length ? (0, fr.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: sr.map((rr => (0, fr.jsx)(ts, {
          waypoint: rr,
          bind: pr.waypoints.bindMarker(rr.key)
        }, rr.key)))
      }) : null
    }

    function ts(rr) {
      let {
        waypoint: {
          icon: Lr,
          item: tr,
          label: pr
        },
        bind: sr
      } = rr;
      return (0, fr.jsxs)(ps, {
        bind: sr,
        house: "marketHouse" === Lr,
        label: pr,
        children: [null !== tr && (0, fr.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, fr.jsx)(jr.b, {
            itemName: tr,
            amount: 0
          })
        }), null === tr && (0, fr.jsx)(ZL.d, {
          name: rs[Lr]
        })]
      })
    }

    function ps(rr) {
      let {
        bind: Lr,
        house: tr,
        label: pr,
        extra: sr,
        children: Kr
      } = rr;
      return (0, fr.jsxs)("div", {
        ref: Lr,
        className: wr()("GreenvilleMarketWaypoint", {
          House: tr
        }),
        children: [tr && (0, fr.jsx)(ss, {}), (0, fr.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Kr
        }), sr, (0, fr.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== pr && (0, fr.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: pr
          }), (0, fr.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function ss() {
      const rr = (0, kr.useRef)(null);
      return (0, ot.b)(rr), (0, fr.jsx)("span", {
        ref: rr,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Ks = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Cs {
      constructor(rr) {
        this.market = rr, this.waypoints = new Br.d(Ks, "greenvilleGame:marketDistance")
      }
      frame(rr, Lr) {
        this.waypoints.setRender(rr);
        const tr = this.market.getView();
        if (tr && this.waypoints.hasMarkers())
          for (const {
              key: pr,
              target: sr
            }
            of tr.waypoints) this.waypoints.update(pr, sr[0], sr[1] + 1, sr[2], Lr)
      }
    }
    const bs = "greenvilleMapView",
      ks = {
        open: !1
      };
    class Ss extends qL {
      constructor(rr, Lr, tr) {
        super(ks, rr, Lr), this.nav = tr, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(rr) {
        super.set(rr), this.nav.setFullMapOpen(rr.open)
      }
    }
    var Rs = tr(40983),
      Ns = tr(40970);
    const ys = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function qs(rr, Lr) {
      return Lr.map(((Lr, tr) => {
        const pr = Lr.lastIndexOf(" "),
          sr = Lr.slice(pr + 1);
        let Kr = ys[sr];
        return void 0 === Kr && (console.warn(`Greenville street "${Lr}" has no suffix abbreviation`), Kr = sr), {
          axis: rr,
          line: tr,
          name: Lr,
          shortName: Lr.slice(0, pr),
          suffix: Kr
        }
      }))
    }
    const Bs = {
        eastWest: qs("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: qs("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      as = {
        kind: "outside"
      };

    function es(rr, Lr, tr) {
      return 100 * (rr + 1) + Lr + (tr ? 1 : 0)
    }

    function Zs(rr, Lr, tr, pr) {
      return {
        x0: ap + rr,
        z0: ap + Lr,
        x1: ap + rr + tr - 1,
        z1: ap + Lr + pr - 1
      }
    }
    let vs = null;

    function ws(rr, Lr, tr, pr) {
      if (pr && "outside" !== pr.kind) {
        const {
          box: tr
        } = pr;
        if (!wp(tr, rr, Lr) && wp({
            x0: tr.x0 - 2,
            z0: tr.z0 - 2,
            x1: tr.x1 + 2,
            z1: tr.z1 + 2
          }, rr, Lr)) return pr
      }
      return function(rr, Lr, tr) {
        const {
          eastWest: pr,
          northSouth: sr
        } = Bs;
        switch (rr.kind) {
          case "outside":
            return as;
          case "street": {
            const Lr = rr.segment * Zp + ep,
              tr = rr.line * Zp;
            return {
              kind: "street",
              box: "eastWest" === rr.axis ? Zs(Lr, tr, Zp - ep, ep) : Zs(tr, Lr, ep, Zp - ep),
              street: Bs[rr.axis][rr.line],
              block: 100 * (rr.segment + 1)
            }
          }
          case "junction": {
            const Kr = Zs(rr.column * Zp, rr.row * Zp, ep, ep),
              Cr = [pr[rr.row], sr[rr.column]],
              br = "street" === (null === tr || void 0 === tr ? void 0 : tr.kind) ? tr.street : "junction" === (null === tr || void 0 === tr ? void 0 : tr.kind) ? tr.along : null,
              kr = br && Cr.includes(br) ? br : Math.abs(Math.sin(Lr)) > Math.abs(Math.cos(Lr)) ? Cr[0] : Cr[1];
            return {
              kind: "junction",
              box: Kr,
              along: kr,
              cross: kr === Cr[0] ? Cr[1] : Cr[0]
            }
          }
          case "plot": {
            const Lr = rr.column * Zp + ep + rr.dx * ep,
              tr = rr.row * Zp + ep + rr.dz * ep,
              sr = 0 === rr.dz;
            return {
              kind: "plot",
              box: Zs(Lr, tr, ep, ep),
              plotId: (Kr = (ap + Lr) / ep, Cr = (ap + tr) / ep, vs || (vs = new Map(cp().map(((rr, Lr) => {
                let {
                  chunk: tr
                } = rr;
                return [`${tr[0]},${tr[2]}`, Lr + 1]
              })))), vs.get(`${Kr},${Cr}`)),
              number: es(rr.column, 0 === rr.dx ? 30 : 70, sr),
              street: pr[sr ? rr.row : rr.row + 1],
              neighbourhood: rr.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Lr,
              row: tr,
              district: sr
            } = rr;
            return {
              kind: "tile",
              box: Zs(Lr * Zp + ep, tr * Zp + ep, Zp - ep, Zp - ep),
              district: sr,
              number: es(Lr, 50, !0),
              street: pr[tr]
            }
          }
        }
        var Kr, Cr
      }(function(rr, Lr) {
        const tr = rr - ap,
          pr = Lr - ap;
        if (tr < 0 || pr < 0 || tr >= vp || pr >= vp) return {
          kind: "outside"
        };
        const sr = Math.floor(tr / Zp),
          Kr = Math.floor(pr / Zp),
          Cr = tr - sr * Zp - ep,
          br = pr - Kr * Zp - ep;
        if (Cr < 0 && br < 0) return {
          kind: "junction",
          column: sr,
          row: Kr
        };
        if (br < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Kr,
          segment: sr
        };
        if (Cr < 0) return {
          kind: "street",
          axis: "northSouth",
          line: sr,
          segment: Kr
        };
        const kr = xp[Kr][sr];
        return "residential" === kr.kind ? {
          kind: "plot",
          column: sr,
          row: Kr,
          dx: Math.floor(Cr / ep),
          dz: Math.floor(br / ep),
          neighbourhood: kr.name
        } : {
          kind: "tile",
          column: sr,
          row: Kr,
          district: kr.district
        }
      }(rr, Lr), tr, pr)
    }

    function xs(rr) {
      switch (rr.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${rr.along.name}|${rr.cross.name}`;
        case "plot":
        case "tile":
          return `${rr.kind}|${rr.number}|${rr.street.name}`;
        case "street":
          return `street|${rr.block}|${rr.street.name}`
      }
    }
    const gs = yp.i.EN,
      cs = {
        origin: ap,
        size: vp,
        vL: -2 * gs,
        wL: 4 * gs
      },
      ls = new Set(["quarry", "industry"]);
    const fs = {
        origin: 1562 * gs,
        size: 13 * gs,
        vL: 0,
        wL: 5 * gs
      },
      us = tr.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Hs = tr(40879),
      Es = tr(40978),
      Ys = tr(41987),
      Fs = tr(41978),
      is = tr(258);
    const ns = yp.i.EN;
    class Ds {
      constructor(rr, Lr, tr) {
        this.api = rr, this.map = Lr, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(ns, ns), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.oB = !1, this.ids = new Uint16Array(ns * ns), this.tops = new Int32Array(ns * ns), this.edgeIds = new Uint16Array(ns), this.edgeTops = new Int32Array(ns), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = rr => {
          this.cancelIdle = null;
          let Lr = !1;
          const tr = performance.now();
          let pr = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const sr of this.order) {
              if (!this.readVersions(sr)) continue;
              const Kr = !rr.didTimeout && rr.timeRemaining() < 2;
              if (!pr && (Kr || performance.now() - tr > 6)) {
                Lr = !0;
                break
              }
              pr = !1, this.versions.set(this.current, sr * this.layers), this.paint(sr % this.columns, Math.floor(sr / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Lr ? 0 : 500)
        };
        const {
          origin: pr,
          size: sr,
          vL: Kr,
          wL: Cr
        } = Lr.area;
        this.columns = sr / ns, this.lowestLayer = Kr / ns, this.layers = (Cr - Kr) / ns, this.plots = new Set(tr.map((rr => {
          let {
            chunkX: Lr,
            chunkZ: tr
          } = rr;
          return tr * this.columns + Lr
        }))), this.heights = new Int32Array(sr * sr).fill(Ys.h), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = sr, this.canvas.height = sr, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== tr.length ? (this.focusOn(pr + sr / 2, pr + sr / 2), Promise.all([(0, Fs.c)(), this.drawBakedMap()]).then((rr => {
          let [Lr] = rr;
          this.colours = {
            lookup: Lr,
            drawn: Lr.getDrawnIds()
          }
        }), (rr => {
          console.error("Greenville map: block colours failed to load", rr)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(rr) {
        this.host = rr, null === rr || void 0 === rr || rr.replaceChildren(this.canvas)
      }
      focusOn(rr, Lr) {
        const {
          columns: tr
        } = this, {
          origin: pr
        } = this.map.area, sr = Math.min(tr - 1, Math.max(0, Math.floor((rr - pr) / ns))), Kr = Math.min(tr - 1, Math.max(0, Math.floor((Lr - pr) / ns)));
        sr === this.focus.column && Kr === this.focus.row || (this.focus = {
          column: sr,
          row: Kr
        }, this.order = [...this.plots].sort(((rr, Lr) => Math.hypot(rr % tr - sr, Math.floor(rr / tr) - Kr) - Math.hypot(Lr % tr - sr, Math.floor(Lr / tr) - Kr))))
      }
      forget(rr, Lr) {
        const tr = Lr * this.columns + rr;
        this.stale[tr] = 1, this.versions.fill(NaN, tr * this.layers, (tr + 1) * this.layers)
      }
      dispose() {
        var rr, Lr;
        null !== this.timer && clearTimeout(this.timer), null === (rr = this.cancelIdle) || void 0 === rr || rr.call(this), this.host = null, this.oB = !0, null === (Lr = this.baked) || void 0 === Lr || Lr.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const rr = await fetch(this.map.imageUrl);
          if (!rr.ok) throw new Error(`HTTP ${rr.status}`);
          const Lr = await createImageBitmap(await rr.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.oB) return void Lr.close();
          this.baked = Lr, this.context.drawImage(Lr, 0, 0)
        } catch (rr) {
          console.error("Greenville map: the baked map failed to load", rr)
        }
      }
      schedule(rr) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, is.b)(this.pass, {
            timeoutMs: 1e3
          })
        }), rr)
      }
      readVersions(rr) {
        const {
          origin: Lr
        } = this.map.area, tr = Lr / ns + rr % this.columns, pr = Lr / ns + Math.floor(rr / this.columns);
        let sr = !1;
        for (let Cr = 0; Cr < this.layers; Cr++) {
          var Kr;
          const Lr = null !== (Kr = this.api.getChunkVersion(tr, this.lowestLayer + Cr, pr)) && void 0 !== Kr ? Kr : 0;
          this.current[Cr] = Lr, sr ||= Lr !== this.versions[rr * this.layers + Cr]
        }
        return sr
      }
      repaintIfPainted(rr, Lr) {
        const tr = Lr * this.columns + rr;
        rr < this.columns && Lr < this.columns && 1 === this.painted[tr] && this.versions.fill(NaN, tr * this.layers, (tr + 1) * this.layers)
      }
      storeHeights(rr, Lr) {
        const {
          size: tr
        } = this.map.area;
        let pr = !1,
          sr = !1;
        for (let Kr = 0; Kr < this.ids.length; Kr++) {
          const Cr = Kr % ns,
            br = Math.floor(Kr / ns),
            kr = (Lr * ns + br) * tr + rr * ns + Cr,
            Sr = 0 === this.ids[Kr] ? Ys.h : this.tops[Kr];
          this.heights[kr] !== Sr && (pr ||= Cr === ns - 1, sr ||= br === ns - 1, this.heights[kr] = Sr)
        }
        pr && this.repaintIfPainted(rr + 1, Lr), sr && this.repaintIfPainted(rr, Lr + 1)
      }
      readEdgeHeights(rr, Lr, tr, pr, sr) {
        const {
          origin: Kr,
          size: Cr,
          vL: br,
          wL: kr
        } = this.map.area;
        this.api.readColumnTops(rr, Lr, tr, pr, br, kr, sr, this.edgeIds, this.edgeTops);
        const Sr = tr - rr;
        for (let Rr = 0; Rr < ns; Rr++) {
          const tr = (Lr - Kr + Math.floor(Rr / Sr)) * Cr + rr - Kr + Rr % Sr;
          this.heights[tr] = 0 === this.edgeIds[Rr] ? Ys.h : this.edgeTops[Rr]
        }
      }
      paint(rr, Lr, tr, pr) {
        const {
          origin: sr,
          size: Kr,
          vL: Cr,
          wL: br
        } = this.map.area, kr = Lr * this.columns + rr, Sr = 1 === this.stale[kr];
        this.stale[kr] = 0;
        const Rr = sr + rr * ns,
          Nr = sr + Lr * ns,
          yr = Kr - (rr + 1) * ns,
          {
            ids: qr,
            tops: Br,
            heights: ar
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(Sr && (this.context.clearRect(yr, Lr * ns, ns, ns), this.baked && this.context.drawImage(this.baked, yr, Lr * ns, ns, ns, yr, Lr * ns, ns, ns), qr.fill(0), this.storeHeights(rr, Lr)));
        this.painted[kr] = 1, this.api.readColumnTops(Rr, Nr, Rr + ns, Nr + ns, Cr, br, pr, qr, Br), this.storeHeights(rr, Lr), this.plots.has(kr - 1) || this.readEdgeHeights(Rr - 1, Nr, Rr, Nr + ns, pr), this.plots.has(kr - this.columns) || this.readEdgeHeights(Rr, Nr - 1, Rr + ns, Nr, pr);
        const er = this.image.data;
        for (let Zr = 0; Zr < ns; Zr++)
          for (let pr = 0; pr < ns; pr++) {
            const sr = 4 * (Zr * ns + ns - 1 - pr),
              Cr = qr[Zr * ns + pr];
            if (0 === Cr) {
              er[sr + 3] = 0;
              continue
            }
            const br = rr * ns + pr,
              kr = Lr * ns + Zr;
            tr.drawPixel(er, sr, Cr, Br[Zr * ns + pr], ar[(kr - 1) * Kr + br], ar[kr * Kr + br - 1])
          }
        this.context.putImageData(this.image, yr, Lr * ns)
      }
    }
    const Ts = 5 * Math.PI / 180,
      Ws = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Ps {
      constructor(rr) {
        this.onTerrainHost = rr, this.terrainHost = null, this.hN = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Ws
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = rr => {
          this.terrainHost = rr, this.onTerrainHost()
        }, this.mountWorld = rr => {
          var Lr;
          this.hN = rr, this.written = {
            ...Ws
          }, null === (Lr = this.worldResize) || void 0 === Lr || Lr.disconnect(), this.worldResize = null, rr && (this.worldResize = new ResizeObserver((rr => {
            let [Lr] = rr;
            this.worldPx = {
              width: Lr.contentRect.width,
              height: Lr.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(rr))
        }, this.mountArrow = rr => {
          var Lr;
          this.arrowTrack = rr, this.arrow = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".GreenvilleNavArrow")) && void 0 !== Lr ? Lr : null, this.written = {
            ...Ws
          }
        }, this.mountGoal = rr => {
          this.goalTrack = rr, rr && (rr.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(rr) {
        this.goal = rr, this.goalTrack && (this.goalTrack.hidden = null === rr), this.written.left = NaN
      }
      write(rr, Lr, tr, pr, sr, Kr, Cr) {
        const {
          hN: br,
          arrowTrack: kr,
          arrow: Sr,
          written: Rr
        } = this;
        if (!br || !kr || !Sr) return;
        const Nr = Math.abs(Math.atan2(Math.sin(tr - Rr.heading), Math.cos(tr - Rr.heading))),
          yr = Kr !== Rr.scale,
          {
            width: qr,
            height: Br
          } = this.worldPx,
          ar = yr || !(Math.hypot((pr - Rr.left) * qr, (sr - Rr.top) * Br) < 1),
          er = yr || !(Math.hypot(rr - Rr.u, Lr - Rr.v) * Math.min(qr, Br) * Kr < 1);
        ar && (this.written.left = pr, this.written.top = sr, br.style.transform = `translate(${100*pr}%, ${100*sr}%) scale(${Kr})`, this.writeGoal(pr, sr, Kr)), er && (this.written.u = rr, this.written.v = Lr, kr.style.transform = `translate(${100*rr}%, ${100*Lr}%)`), (yr || Nr >= Ts) && (Sr.style.transform = `translate(-50%, -50%) scale(${1/Kr}) rotate(${180+180*tr/Math.PI}deg)`, this.written.heading = tr), yr && (br.style.setProperty("--greenville-map-unzoom", String(1 / Kr)), br.style.setProperty("--greenville-map-fade", String(Cr)), this.written.scale = Kr)
      }
      writeGoal(rr, Lr, tr) {
        const {
          goal: pr,
          goalTrack: sr
        } = this;
        if (!pr || !sr) return;
        const Kr = rr + pr[0] * tr - .5,
          Cr = Lr + pr[1] * tr - .5,
          br = Math.min(1, .4 / Math.max(Math.abs(Kr), Math.abs(Cr)));
        sr.style.transform = `translate(${100*(.5+Kr*br)}%, ${100*(.5+Cr*br)}%)`
      }
    }
    const os = "greenvilleNavAddress",
      Os = "greenvilleNavPlots",
      As = "greenvilleNavMarkers",
      ds = {
        kind: "outside"
      };
    class Is {
      constructor(rr, Lr, tr, pr) {
        this.map = rr, this.publishAddress = Lr, this.publishPlots = tr, this.publishMarkers = pr, this.address = ds, this.addressKey = xs(ds), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Es.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Ps(this.placeTerrain), this.fullMap = new Ps(this.placeTerrain);
        const {
          origin: sr,
          size: Kr
        } = rr.area;
        this.logLocalScale = Math.log(Kr / 80), this.plots = {
          plots: (rr.city ? cp() : []).map(((rr, Lr) => {
            let {
              chunk: tr,
              facing: pr
            } = rr;
            return {
              plotId: Lr + 1,
              chunkX: tr[0] - sr / yp.i.EN,
              chunkZ: tr[2] - sr / yp.i.EN,
              facing: pr,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(rr) {
        this.terrain = new Ds(rr, this.map, this.plots.plots)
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
      setGoal(rr) {
        const {
          origin: Lr,
          size: tr
        } = this.map.area;
        this.minimap.setGoal(rr && [(Lr + tr - rr.x) / tr, (rr.z - Lr) / tr])
      }
      WN(rr) {
        const Lr = [...this.plots.plots];
        for (const [Kr, Cr, br] of "plotsAll" === rr[0] ? rr[1] : [rr[1]]) {
          const rr = Lr[Kr - 1];
          var tr;
          if (rr.state === Cr && rr.mine === br || (Lr[Kr - 1] = {
              ...rr,
              state: Cr,
              mine: br
            }), rr.state !== Cr) null === (tr = this.terrain) || void 0 === tr || tr.forget(rr.chunkX, rr.chunkZ)
        }
        this.plots = {
          plots: Lr,
          animate: "plotsOne" === rr[0]
        };
        const pr = Lr.find((rr => rr.mine)),
          sr = this.map.area.origin / yp.i.EN;
        this.homeGate = pr ? function(rr, Lr, tr) {
          const pr = rr[0] * Bp,
            sr = rr[2] * Bp,
            Kr = Bp / 2 + .5;
          return "north" === Lr ? [pr + Kr, sr - tr] : [pr + Bp - Kr, sr + Bp + tr]
        }([pr.chunkX + sr, 0, pr.chunkZ + sr], pr.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(rr) {
        this.markers = rr.map((rr => {
          const [Lr, tr] = [this.toMapUnits(rr[2]), this.toMapUnits(rr[3])];
          return "mapPlace" === rr[0] ? {
            kind: "place",
            place: rr[1],
            x: Lr,
            z: tr
          } : {
            kind: "npc",
            face: null === rr[1] ? "npc" : `npc_${rr[1]}`,
            x: Lr,
            z: tr
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(rr) {
        rr !== this.fullMapOpen && (this.fullMapOpen = rr, this.fullMapZoom = Es.e, this.placeTerrain())
      }
      setFullMapZoom(rr) {
        this.fullMapZoom = rr
      }
      frame(rr, Lr, tr) {
        if (!Lr) return;
        const pr = Math.floor(Lr[0]),
          sr = Math.floor(Lr[1]),
          Kr = Math.floor(Lr[2]),
          {
            origin: Cr,
            size: br
          } = this.map.area;
        if (pr !== this.block.x || sr !== this.block.y || Kr !== this.block.z) {
          pr === this.block.x && Kr === this.block.z || (this.terrain.focusOn(pr, Kr), this.address = ws(pr, Kr, rr.cameraHeading, this.address)), this.block = {
            x: pr,
            y: sr,
            z: Kr
          };
          const Lr = this.map.city && (kr = this.address, Sr = sr, Rr = this.inSewers, !(Sr >= (Rr ? -1 : -3)) && ("street" === kr.kind || "junction" === kr.kind || "tile" === kr.kind && !ls.has(kr.district))),
            tr = xs(this.address);
          tr === this.addressKey && Lr === this.inSewers || (this.addressKey = tr, this.inSewers = Lr, this.publishAddress(this.address))
        }
        var kr, Sr, Rr;
        const Nr = performance.now(),
          yr = function(rr, Lr, tr, pr) {
            return !rr || pr || "tile" === Lr.kind && "quarry" === Lr.district ? 1 : tr || "plot" !== Lr.kind && "tile" !== Lr.kind ? 0 : 1
          }(this.map.city, this.address, tr, this.inSewers);
        if (this.zoom !== yr) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const rr = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Nr - this.lastFrameMs) / 150);
          this.zoom += (yr - this.zoom) * (Number.isNaN(rr) ? 1 : rr), Math.abs(yr - this.zoom) < .002 && (this.zoom = yr)
        }
        this.lastFrameMs = Nr;
        const qr = (Cr + br - Lr[0]) / br,
          Br = (Lr[2] - Cr) / br,
          ar = rr.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: rr,
            x: Lr,
            y: tr
          } = this.fullMapZoom;
          this.fullMap.write(qr, Br, ar, Lr, tr, rr, 0)
        } else if (this.isMapShown()) {
          const rr = Math.exp(this.zoom * this.logLocalScale),
            Lr = qr + (.5 - qr) * this.zoom - qr * rr,
            tr = Br + (.5 - Br) * this.zoom - Br * rr;
          this.minimap.write(qr, Br, ar, Lr, tr, rr, this.zoom)
        }
      }
      toMapUnits(rr) {
        return (rr - this.map.area.origin) / yp.i.EN
      }
    }
    const Xs = vp / yp.i.EN,
      Ms = `matrix(-1 0 0 1 ${Xs} 0)`,
      hs = .08,
      ms = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      Gs = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Qs = {
        quarry: lp.mining,
        industry: lp.demolition,
        market: lp.market,
        lumberMill: lp.woodcutting,
        farm: lp.farming,
        dealership: "Light Blue Car"
      },
      Vs = {
        drillBay: lp.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: lp.demolition,
        farmField: lp.farming,
        woods: lp.woodcutting
      },
      zs = xp.flatMap(((rr, Lr) => rr.map(((rr, tr) => ({
        tile: rr,
        x: 1 + 3 * tr,
        z: 1 + 3 * Lr
      }))))),
      Us = zs.flatMap((rr => {
        let {
          tile: Lr,
          x: tr,
          z: pr
        } = rr;
        return "residential" === Lr.kind ? [] : [{
          tile: Lr,
          x: tr,
          z: pr
        }]
      })),
      rK = zs.flatMap((rr => {
        let {
          tile: Lr,
          x: tr,
          z: pr
        } = rr;
        return "residential" === Lr.kind ? [{
          name: Lr.name,
          x: tr,
          z: pr
        }] : []
      })),
      LK = [...Bs.eastWest, ...Bs.northSouth],
      tK = {
        "--greenville-sewers-fog": 32 / (2 * vp) * 100 + "%"
      },
      pK = {
        "--greenville-map-tile": 2 / Xs * 100 + "cqw"
      };

    function sK(rr, Lr) {
      return {
        left: (Xs - rr) / Xs * 100 + "%",
        top: Lr / Xs * 100 + "%"
      }
    }

    function KK(rr) {
      let {
        axis: Lr,
        line: tr
      } = rr;
      const pr = .3,
        sr = 3 * tr + pr,
        Kr = Xs - .6;
      return "eastWest" === Lr ? {
        x: pr,
        y: sr,
        width: Kr,
        height: .4
      } : {
        x: sr,
        y: pr,
        width: .4,
        height: Kr
      }
    }

    function CK(rr) {
      let {
        controller: Lr,
        full: tr = !1
      } = rr;
      const pr = tr ? Lr.fullMap : Lr.minimap;
      (0, cr.g)(Os, null), (0, cr.g)(os, null);
      const sr = Lr.isInSewers(),
        {
          plots: Kr,
          animate: Cr
        } = Lr.getPlots(),
        {
          city: br
        } = Lr.map;
      return (0, fr.jsxs)("div", {
        className: wr()("GreenvilleNavMap", {
          Full: tr,
          Sewers: sr
        }),
        style: tr ? pK : void 0,
        children: [(0, fr.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: pr.mountWorld,
          children: (0, fr.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [br && (0, fr.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Xs} ${Xs}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, fr.jsxs)("g", {
                transform: Ms,
                children: [(0, fr.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Xs,
                  height: Xs
                }), LK.map((rr => (0, fr.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...KK(rr)
                }, rr.name))), Us.map((rr => {
                  let {
                    tile: Lr,
                    x: tr,
                    z: pr
                  } = rr;
                  return (0, fr.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Lr.district,
                    x: tr,
                    y: pr,
                    width: 2,
                    height: 2
                  }, Lr.district)
                })), Kr.map((rr => (0, fr.jsx)(SK, {
                  plot: rr,
                  animate: Cr
                }, rr.plotId)))]
              })
            }), (0, fr.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: pr.mountTerrain
            }), br && (0, fr.jsxs)(fr.Fragment, {
              children: [(0, fr.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Xs} ${Xs}`,
                preserveAspectRatio: "none",
                children: (0, fr.jsx)("g", {
                  transform: Ms,
                  children: Kr.map((rr => (0, fr.jsx)("rect", {
                    className: wr()("GreenvilleNavLot", {
                      Vacant: "vacant" === rr.state,
                      Loading: "loading" === rr.state,
                      Mine: rr.mine
                    }),
                    x: rr.chunkX + hs,
                    y: rr.chunkZ + hs,
                    width: .84,
                    height: .84
                  }, rr.plotId)))
                })
              }), sr && (0, fr.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: us,
                alt: "",
                draggable: !1
              }), Us.map((rr => {
                let {
                  tile: Lr,
                  x: tr,
                  z: pr
                } = rr;
                const sr = Qs[Lr.district];
                return sr && (0, fr.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: sK(tr + 1, pr + 1),
                  children: (0, fr.jsx)(jr.b, {
                    itemName: sr,
                    amount: 0
                  })
                }, Lr.district)
              })), tr && (0, fr.jsx)(bK, {}), (0, fr.jsx)(kK, {
                controller: Lr
              })]
            }), (0, fr.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: pr.mountArrow,
              children: [sr && (0, fr.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: tK
              }), (0, fr.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, fr.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, fr.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Kr.map((rr => rr.mine && (0, fr.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: sK(rr.chunkX + .5, rr.chunkZ + ("north" === rr.facing ? 0 : 1)),
              children: (0, fr.jsx)(ZL.d, {
                name: "house"
              })
            }, rr.plotId)))]
          })
        }), !tr && (0, fr.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Lr.minimap.mountGoal,
          children: (0, fr.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, fr.jsx)(ZL.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function bK() {
      return (0, fr.jsxs)(fr.Fragment, {
        children: [Us.map((rr => {
          let {
            tile: Lr,
            x: tr,
            z: pr
          } = rr;
          return (0, fr.jsx)("span", {
            className: wr()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Lr.district in Qs
            }),
            style: sK(tr + 1, pr + 1),
            children: jp[Lr.district]
          }, Lr.district)
        })), rK.map((rr => {
          let {
            name: Lr,
            x: tr,
            z: pr
          } = rr;
          return (0, fr.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: sK(tr + 1, pr + 1),
            children: Lr
          }, Lr)
        }))]
      })
    }

    function kK(rr) {
      let {
        controller: Lr
      } = rr;
      return (0, cr.g)(As, null), (0, fr.jsx)(fr.Fragment, {
        children: Lr.getMarkers().map(((rr, Lr) => (0, fr.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: sK(rr.x, rr.z),
          children: ["npc" === rr.kind && (0, fr.jsx)(Hs.c, {
            icon: rr.face
          }), "place" === rr.kind && (0, fr.jsx)(jr.b, {
            itemName: Vs[rr.place],
            amount: 0
          })]
        }, Lr)))
      })
    }
    const SK = (0, kr.memo)((function(rr) {
      let {
        plot: Lr,
        animate: tr
      } = rr;
      const pr = (0, kr.useRef)(null),
        sr = (0, kr.useRef)(Lr.state),
        Kr = (0, kr.useRef)(null);
      return (0, kr.useLayoutEffect)((() => {
        var rr;
        const Cr = sr.current;
        sr.current = Lr.state, Cr !== Lr.state && (null === (rr = Kr.current) || void 0 === rr || rr.cancel(), tr && !(0, ar.e)() && ("built" === Lr.state ? Kr.current = pr.current.animate(ms, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Lr.state && (Kr.current = pr.current.animate(Gs, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Lr.state]), (0, kr.useEffect)((() => () => {
        var rr;
        null === (rr = Kr.current) || void 0 === rr || rr.cancel()
      }), []), (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Lr.chunkX + hs,
          y: Lr.chunkZ + hs,
          width: .84,
          height: .84
        }), (0, fr.jsx)("rect", {
          ref: pr,
          className: wr()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Lr.state,
            Built: "built" === Lr.state,
            Mine: Lr.mine
          }),
          x: Lr.chunkX + hs,
          y: Lr.chunkZ + hs,
          width: .84,
          height: .84
        })]
      })
    }));

    function RK(rr) {
      let {
        controller: Lr,
        nav: tr
      } = rr;
      const pr = (0, cr.g)(bs, Lr.getView()),
        {
          t: sr
        } = (0, nr.z)(),
        Kr = (0, kr.useRef)(null);
      return (0, fr.jsx)(fL, {
        open: pr.open,
        onDismiss: Lr.dismiss,
        title: sr("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, fr.jsxs)("div", {
          ref: Kr,
          className: "GreenvilleMapFrame",
          children: [(0, fr.jsx)(CK, {
            controller: tr,
            full: !0
          }), (0, fr.jsx)(NK, {
            frame: Kr,
            nav: tr
          })]
        })
      })
    }

    function NK(rr) {
      let {
        frame: Lr,
        nav: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)(), sr = (0, Ns.b)(Lr, !0, "", 1);
      return (0, kr.useEffect)((() => {
        tr.setFullMapZoom(sr.view)
      }), [tr, sr.view]), (0, fr.jsx)(Rs.d, {
        zoom: sr,
        zoomInLabel: pr("greenvilleGame:mapZoomIn"),
        zoomOutLabel: pr("greenvilleGame:mapZoomOut")
      })
    }
    var yK = tr(1696);

    function qK(rr) {
      let {
        controller: Lr,
        onOpen: tr
      } = rr;
      const [pr, sr] = (0, kr.useState)((() => Lr.isMapShown()));
      (0, cr.d)(os, (() => {
        sr(Lr.isMapShown())
      }));
      const Kr = (0, gr.d)(),
        {
          isTouchScreen: Cr
        } = (0, Fr.q)(["isTouchScreen"]),
        {
          t: br
        } = (0, nr.z)(),
        [Sr, Rr] = (0, kr.useState)(null);
      return function(rr) {
        (0, kr.useLayoutEffect)((() => {
          if (!rr) return;
          const Lr = rr.closest(".GreenvilleHudColumnStack"),
            tr = new ResizeObserver((() => {
              rr.offsetWidth > 0 && Lr.style.setProperty("--greenville-map-width", `${rr.offsetWidth}px`)
            }));
          return tr.observe(rr), () => {
            tr.disconnect()
          }
        }), [rr])
      }(Sr), (0, fr.jsx)("div", {
        className: wr()("GreenvilleNavRoom", {
          Hidden: Kr || !pr
        }),
        children: (0, fr.jsxs)("button", {
          ref: Rr,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": br("greenvilleGame:map"),
          ...(0, yK.e)(tr, "pointerup"),
          onMouseDown: rr => {
            rr.preventDefault()
          },
          children: [(0, fr.jsx)(CK, {
            controller: Lr
          }), (0, fr.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Cr && (0, fr.jsx)(ZL.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Cr && (0, fr.jsx)(ir.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const BK = tr.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      aK = tr.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      eK = {
        area: cs,
        imageUrl: BK,
        city: !0
      },
      ZK = {
        area: fs,
        imageUrl: aK,
        city: !1
      };

    function vK(rr) {
      return rr >= 75 ? "face-smile" : rr >= 50 ? "face-diagonal-mouth" : rr >= 25 ? "face-worried" : "face-dizzy"
    }

    function wK(rr) {
      const Lr = Math.round(rr);
      return `${Lr>0?"+":""}${Lr}%`
    }

    function xK(rr) {
      let {
        controller: Lr
      } = rr;
      (0, cr.g)(bp, null);
      const tr = Lr.getMood();
      return tr ? (0, fr.jsx)(xr.g, {
        placement: "statBars",
        children: (0, fr.jsx)(jK, {
          mood: tr
        })
      }) : null
    }

    function jK(rr) {
      let {
        mood: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)(), pr = function(rr) {
        const [, Lr] = (0, kr.useState)(0);
        return (0, kr.useEffect)((() => {
          const tr = rr - performance.now();
          if (tr <= 0) return;
          const pr = window.setTimeout((() => {
            Lr((rr => rr + 1))
          }), tr);
          return () => {
            window.clearTimeout(pr)
          }
        }), [rr]), rr > performance.now()
      }(Lr.restedEndsAt), {
        energy: sr,
        breakEvenEnergy: Kr,
        luckPercent: Cr
      } = Lr, br = null !== Cr && void 0 !== Cr ? Cr : Lr.earningsPercent;
      return (0, fr.jsxs)("div", {
        className: wr()("GreenvilleMoodChip", {
          Exhausted: sr < 25,
          Rested: pr,
          Tired: !pr && sr < Kr && sr >= 25,
          Drained: !pr && sr < 25
        }),
        role: "img",
        "aria-label": tr("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(sr)
        }),
        children: [(0, fr.jsx)(ZL.d, {
          name: vK(sr),
          className: "GreenvilleMoodChipFace"
        }), pr && (0, fr.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: tr("greenvilleGame:moodRestedGlyph")
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Kr}%`
          },
          children: [(0, fr.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, fr.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,sr))/100})`
              }
            })
          }), (0, fr.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Cr && (0, fr.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, fr.jsx)(jr.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, fr.jsxs)("span", {
          className: wr()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(br) > 0,
            Negative: Math.round(br) < 0
          }),
          children: [null !== Cr && (0, fr.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: tr("greenvilleGame:luck")
          }), wK(br)]
        }), Lr.adBoosted && (0, fr.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, fr.jsx)(ZL.d, {
            name: "bolt"
          })
        })]
      })
    }

    function gK(rr) {
      let {
        controller: Lr
      } = rr;
      (0, cr.g)(Cp, null);
      const tr = Lr.getPlace();
      return "hudHome" !== (null === tr || void 0 === tr ? void 0 : tr.kind) || null === tr.runStartedAt ? null : (0, fr.jsx)(cK, {
        startedAt: tr.runStartedAt
      })
    }

    function cK(rr) {
      let {
        startedAt: Lr
      } = rr;
      const tr = Math.max(0, Math.floor(-(0, Mp.e)(Lr)));
      return (0, fr.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, fr.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(tr / 60), ":", String(tr % 60).padStart(2, "0")]
        })
      })
    }
    const lK = "greenvilleSmugglerView",
      fK = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class uK extends qL {
      constructor(rr, Lr, tr, pr, sr) {
        super(fK, rr, Lr), this.onBought = sr, this.purchases = void 0, this.day = 0, this.select = rr => {
          this.set({
            ...this.getView(),
            selected: rr
          })
        }, this.buy = rr => {
          const Lr = this.getView();
          Lr.open && this.purchases.iN() && !Lr.soldOutSlots.includes(rr) && this.purchases.push([this.day, rr])
        }, this.purchases = new NL(pr, (rr => {
          let [Lr, pr] = rr;
          tr(Lr, pr)
        }), (() => {}))
      }
      WN(rr) {
        if ("close" === rr[0]) return void this.close();
        const [, Lr, tr, pr, sr, Kr] = rr;
        null !== Kr && this.purchases.takeAnswer();
        const Cr = this.getView();
        if (null !== Kr && !Cr.open) return;
        this.day = Lr;
        const [br, kr] = null !== Kr && void 0 !== Kr ? Kr : [null, null], Sr = tr.findIndex(((rr, Lr) => !sr.includes(Lr))), Rr = {
          open: !0,
          deals: tr,
          soldOutSlots: sr,
          selected: Cr.open ? Cr.selected : Math.max(0, Sr),
          rotatesAtMs: Date.now() + pr,
          statusKey: null === br ? kr : "greenvilleGame:smugglerBought",
          boughtSlot: br
        };
        null === Kr ? this.show(Rr) : this.set(Rr), null !== br && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var HK = tr(40992);
    const EK = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function YK(rr) {
      let {
        deal: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)(), [pr, sr] = Lr;
      return (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)(cL, {
          item: pr
        }), sr > 1 && ` ${tr("greenvilleGame:smugglerAmount",{amount:sr})}`]
      })
    }

    function FK(rr, Lr) {
      return rr.boughtSlot === Lr ? "bought" : rr.soldOutSlots.includes(Lr) ? "soldOut" : "forSale"
    }

    function iK(rr) {
      let {
        state: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)();
      return (0, fr.jsxs)(fr.Fragment, {
        children: ["bought" === Lr && (0, fr.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: tr("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Lr && (0, fr.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: tr("greenvilleGame:smugglerSoldOut")
        })]
      })
    }
    const nK = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function DK(rr) {
      let {
        view: Lr,
        gold: tr,
        controller: pr
      } = rr;
      const {
        t: sr
      } = (0, nr.z)(), Kr = Lr.selected, Cr = Lr.deals[Kr], [br, , kr] = Cr, Sr = FK(Lr, Kr), Rr = kr > tr;
      return (0, fr.jsxs)(YL, {
        icon: (0, fr.jsx)(lL, {
          item: br
        }),
        name: (0, fr.jsx)(YK, {
          deal: Cr
        }),
        badges: (0, fr.jsx)(iK, {
          state: Sr
        }),
        children: [(0, fr.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, fr.jsxs)("div", {
            children: [(0, fr.jsx)("dt", {
              children: sr("greenvilleGame:smugglerPrice")
            }), (0, fr.jsx)("dd", {
              children: (0, fr.jsx)(zL, {
                amount: kr,
                QS: "forSale" === Sr ? tr : void 0
              })
            })]
          })
        }), (0, fr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Sr && Rr && (0, fr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: sr("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, fr.jsx)(vL.j, {
            disabled: "forSale" !== Sr || Rr,
            onClick: () => {
              pr.buy(Kr)
            },
            children: sr(nK[Sr])
          })]
        })]
      })
    }

    function TK(rr) {
      var Lr;
      let {
        controller: tr
      } = rr;
      const pr = (0, cr.g)(lK, tr.getView()),
        sr = sL(),
        {
          t: Kr
        } = (0, nr.z)(),
        Cr = (0, HK.d)(EK, pr.rotatesAtMs, pr.open);
      return 0 === pr.deals.length ? null : (0, fr.jsxs)(fL, {
        open: pr.open,
        onDismiss: tr.dismiss,
        title: Kr("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, fr.jsx)(rt, {
          children: (0, fr.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Cr
          })
        }),
        status: {
          speaker: Kr("greenvilleGame:smugglerName"),
          line: Kr(null !== (Lr = pr.statusKey) && void 0 !== Lr ? Lr : "greenvilleGame:smugglerIntro")
        },
        children: [(0, fr.jsx)(HL, {
          roomy: !0,
          children: pr.deals.map(((rr, Lr) => {
            const [Kr, , Cr] = rr, br = FK(pr, Lr);
            return (0, fr.jsxs)(EL, {
              icon: (0, fr.jsx)(lL, {
                item: Kr
              }),
              name: (0, fr.jsx)(YK, {
                deal: rr
              }),
              selected: Lr === pr.selected,
              locked: "soldOut" === br,
              className: wr()("GreenvilleSmugglerPocket", {
                Bought: "bought" === br
              }),
              onSelect: () => {
                tr.select(Lr)
              },
              children: [(0, fr.jsx)(iK, {
                state: br
              }), (0, fr.jsx)(zL, {
                amount: Cr,
                QS: "forSale" === br ? sr : void 0,
                inTile: !0
              })]
            }, Lr)
          }))
        }), (0, fr.jsx)(DK, {
          view: pr,
          gold: sr,
          controller: tr
        })]
      })
    }
    const JK = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      WK = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function PK(rr) {
      return rr ? `${rr.number}|${rr.street.name}` : ""
    }

    function oK(rr) {
      let {
        address: Lr,
        large: tr,
        rootRef: pr
      } = rr;
      const sr = function(rr) {
          switch (rr.kind) {
            case "junction":
              return [{
                street: rr.along,
                number: null
              }, {
                street: rr.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: rr.street,
                number: rr.number
              }, null];
            case "street":
              return [{
                street: rr.street,
                number: rr.block
              }, null]
          }
        }(Lr),
        Kr = tr && "plot" === Lr.kind ? Lr.neighbourhood : null,
        Cr = (0, kr.useRef)(null),
        br = (0, kr.useRef)(null),
        Sr = (0, kr.useRef)(sr),
        Rr = (0, kr.useRef)({
          large: tr,
          top: 0,
          height: 0
        }),
        Nr = (0, kr.useRef)([]),
        yr = (0, kr.useRef)(null);
      (0, kr.useLayoutEffect)((() => {
        const rr = Sr.current;
        if (Sr.current = sr, (0, ar.e)()) return;
        const Lr = [];
        if (PK(rr[0]) !== PK(sr[0]) && Lr.push(Cr.current.animate(JK, {
            duration: 180,
            easing: "ease-out"
          })), sr[1] && !rr[1] && Lr.push(br.current.animate(WK, {
            duration: 220,
            easing: "ease-out"
          })), Lr.length > 0) {
          for (const rr of Nr.current) rr.cancel();
          Nr.current = Lr
        }
      }), [PK(sr[0]), PK(sr[1])]), (0, kr.useLayoutEffect)((() => {
        var rr;
        const Lr = pr.current,
          sr = Rr.current;
        Rr.current = {
          large: tr,
          top: Lr.offsetTop,
          height: Lr.offsetHeight
        }, sr.large === tr || 0 === sr.height || 0 === Lr.offsetHeight || (0, ar.e)() || (null === (rr = yr.current) || void 0 === rr || rr.cancel(), yr.current = Lr.animate([{
          transform: `translateY(${sr.top-Lr.offsetTop}px) scale(${sr.height/Lr.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [tr, Kr, PK(sr[0]), PK(sr[1])]), (0, kr.useEffect)((() => {
        const rr = pr.current,
          Lr = new ResizeObserver((() => {
            Rr.current = {
              ...Rr.current,
              top: rr.offsetTop,
              height: rr.offsetHeight
            }
          }));
        return Lr.observe(rr.parentElement), () => {
          var rr;
          Lr.disconnect();
          for (const Lr of Nr.current) Lr.cancel();
          null === (rr = yr.current) || void 0 === rr || rr.cancel()
        }
      }), [pr]);
      const [qr, Br] = sr;
      return (0, fr.jsxs)("div", {
        ref: pr,
        className: wr()("GreenvilleNavSign", {
          Large: tr
        }),
        children: [(0, fr.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Kr && (0, fr.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Kr
          }), (0, fr.jsx)(OK, {
            blade: qr,
            textRef: Cr
          })]
        }), Br && (0, fr.jsx)("div", {
          ref: br,
          className: "GreenvilleNavBlade",
          children: (0, fr.jsx)(OK, {
            blade: Br
          })
        })]
      })
    }

    function OK(rr) {
      let {
        blade: Lr,
        textRef: tr
      } = rr;
      return (0, fr.jsxs)("span", {
        ref: tr,
        className: "GreenvilleNavBladeText",
        children: [null !== Lr.number && (0, fr.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Lr.number
        }), (0, fr.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Lr.street.shortName, " ", (0, fr.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Lr.street.suffix
          })]
        })]
      })
    }
    const AK = "4rem",
      dK = `translateY(${AK}) scale(1.4)`,
      IK = [{
        transform: dK,
        opacity: 0
      }, {
        transform: dK,
        opacity: 1,
        offset: .12
      }, {
        transform: dK,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      XK = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function MK(rr) {
      var Lr;
      let {
        controller: tr,
        nav: pr
      } = rr;
      (0, cr.g)(Cp, null), (0, cr.g)(os, null);
      const {
        t: sr
      } = (0, nr.z)(), Kr = (0, gr.d)(), Cr = (0, kr.useRef)(null), br = (0, kr.useRef)(null), Sr = (0, kr.useRef)(null), Rr = (0, kr.useRef)(null), Nr = (0, kr.useRef)(null), yr = (0, kr.useRef)(null), qr = (0, VL.i)("hiddenPlayerNames"), Br = tr.getPlace(), er = pr.getAddress(), Zr = pr.isInSewers(), vr = Br && function(rr, Lr, tr, pr, sr) {
        if (pr) return {
          key: "sewers",
          name: rr("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Lr.kind) {
          case "hudTown":
            return "city" !== Lr.place ? {
              key: Lr.place,
              name: rr(`greenvilleGame:${Lr.place}`),
              eyebrow: null
            } : "tile" === tr.kind ? {
              key: `place|${jp[tr.district]}`,
              name: jp[tr.district],
              eyebrow: null
            } : "outside" === tr.kind ? {
              key: "city|outside",
              name: rr("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const tr = Hp(rr, Lr.place);
            return {
              key: `place|${tr}`,
              name: tr,
              eyebrow: null
            }
          }
          case "hudHome": {
            const tr = Lr.isOwner ? rr("greenvilleGame:placeYourHouse") : rr("greenvilleGame:homePlayersHouse", {
                player: (0, Np.e)(Lr.ownerName, sr)
              }),
              pr = `home|${Lr.ownerName}|${Lr.houseName}`;
            return null === Lr.houseName ? {
              key: pr,
              name: tr,
              eyebrow: null
            } : {
              key: pr,
              name: Lr.houseName,
              eyebrow: tr
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: rr("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(sr, Br, er, Zr, qr), wr = vr ? vr.key : null;
      if ((0, kr.useLayoutEffect)((() => {
          var rr, Lr, tr, pr;
          if (null === wr) return null === (tr = Rr.current) || void 0 === tr || tr.cancel(), void(null === (pr = Nr.current) || void 0 === pr || pr.cancel());
          if (Cr.current === wr) return;
          if (Cr.current = wr, Kr) return;
          const sr = (0, ar.e)();
          null === (rr = Rr.current) || void 0 === rr || rr.cancel(), Rr.current = br.current.animate(sr ? XK : IK, {
            duration: sr ? 400 : 2200
          }), null === (Lr = Nr.current) || void 0 === Lr || Lr.cancel(), !sr && Sr.current && (Nr.current = Sr.current.animate(function(rr) {
            const Lr = `0 calc(${AK} + ${(1.4-1)*rr}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: Lr,
              offset: .12
            }, {
              translate: Lr,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(br.current.offsetHeight), {
            duration: 2200
          }))
        }), [wr]), (0, kr.useEffect)((() => () => {
          var rr, Lr;
          null === (rr = Rr.current) || void 0 === rr || rr.cancel(), null === (Lr = Nr.current) || void 0 === Lr || Lr.cancel()
        }), []), !Br) return null;
      let xr = "outside" === er.kind || Zr ? null : er;
      return !vr || "plot" !== er.kind && "tile" !== er.kind ? vr && xr && (null === (Lr = yr.current) || void 0 === Lr ? void 0 : Lr.key) === vr.key && (xr = yr.current.address) : yr.current = {
        key: vr.key,
        address: er
      }, (0, fr.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [vr && (0, fr.jsx)(hK, {
          title: vr,
          tagRef: br,
          job: Zr || "hudJob" !== Br.kind ? null : Br,
          home: Zr || "hudHome" !== Br.kind ? null : Br,
          sewers: Zr
        }), xr && (0, fr.jsx)(oK, {
          address: xr,
          large: !vr,
          rootRef: Sr
        })]
      })
    }

    function hK(rr) {
      let {
        title: Lr,
        tagRef: tr,
        job: pr,
        home: sr,
        sewers: Kr
      } = rr;
      return (0, fr.jsxs)("div", {
        ref: tr,
        className: wr()("GreenvillePlaceTag", {
          Sewers: Kr
        }),
        role: "status",
        children: [null !== Lr.eyebrow && (0, fr.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Lr.eyebrow
        }), (0, fr.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Lr.name
        }), pr && (0, fr.jsx)(mK, {
          job: pr
        }), sr && (0, fr.jsx)(QK, {
          home: sr
        })]
      })
    }

    function mK(rr) {
      let {
        job: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)(), {
        level: pr,
        expInto: sr,
        expNeeded: Kr
      } = Lr, Cr = 0 === Kr;
      return (0, fr.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, fr.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, fr.jsx)(jr.b, {
            itemName: lp[Lr.job],
            amount: 0
          })
        }), (0, fr.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: tr("greenvilleGame:levelShort", {
            level: pr
          })
        }), (0, fr.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Cr ? 100 : Math.round(sr / Kr * 100),
          children: (0, fr.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Cr?1:Math.min(1,sr/Kr)})`
            }
          })
        }), !Cr && (0, fr.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Ur.f)(sr), "/", (0, Ur.f)(Kr)]
        }), Cr && (0, fr.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: tr("greenvilleGame:levelMax")
        }), null !== Lr.status && (0, fr.jsx)(GK, {
          status: Lr.status
        })]
      })
    }

    function GK(rr) {
      let {
        status: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)();
      switch (Lr.kind) {
        case "hudTier":
          return (0, fr.jsxs)("span", {
            className: wr()("GreenvillePlaceChip", {
              Locked: Lr.locked
            }),
            children: [Lr.locked && (0, fr.jsx)(ZL.d, {
              name: "lock"
            }), tr(`greenvilleGame:${Lr.tierKey}`)]
          });
        case "hudBay":
          return (0, fr.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [tr("greenvilleGame:demolitionBayObject", {
              material: tr(`greenvilleGame:${Lr.materialKey}`),
              object: tr(`greenvilleGame:${Lr.objectKey}`)
            }), (0, fr.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, fr.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Lr.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, fr.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: tr("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, fr.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: tr("greenvilleGame:farmGoldenChance", {
              percent: Lr.goldenPercent
            })
          })
      }
    }

    function QK(rr) {
      let {
        home: Lr
      } = rr;
      const {
        t: tr
      } = (0, nr.z)();
      return Lr.pvp || Lr.parkour || !Lr.visitorsAllowed ? (0, fr.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Lr.pvp && (0, fr.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: tr("greenvilleGame:houseChipPvp")
        }), Lr.parkour && (0, fr.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: tr("greenvilleGame:houseChipParkour")
        }), !Lr.visitorsAllowed && (0, fr.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, fr.jsx)(ZL.d, {
            name: "lock"
          }), tr("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const VK = "greenvilleTutorialView",
      zK = "target",
      UK = "home",
      rC = `${br}go`,
      LC = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function tC(rr) {
      return null === rr ? "" : "jobs" === rr.kind ? rr.kind : `${rr.owner}|${rr.lineKey}|${rr.action}`
    }
    class pC {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.markers = rr, this.qN = Lr, this.send = tr, this.pacer = pr, this.celebrate = sr, this.nav = Kr, this.view = LC, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = () => {
          this.press(rC)
        }, this.goTo = rr => {
          this.waiting = this.waiting.filter((rr => {
            let {
              command: Lr
            } = rr;
            return !Lr.startsWith(`${rC} `)
          })), this.press(`${rC} ${rr}`)
        }, this.skip = rr => {
          this.press(`${br}skip ${rr}`)
        }, this.iq = rr => {
          const Lr = this.view.picker;
          null === Lr || Lr.movingIn || rr === this.picks.getLatest() || (this.picks.pushLatest(rr), this.set({
            ...this.view,
            picker: {
              ...Lr,
              selected: this.picks.getLatest()
            }
          }))
        }, this.moveIn = () => {
          const rr = this.view.picker;
          null === rr || rr.movingIn || (this.queue({
            command: `${br}movein`,
            picker: !0
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, 15e3), this.set({
            ...this.view,
            picker: {
              ...rr,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const rr = this.view.picker;
          null !== rr && this.set({
            ...this.view,
            picker: {
              ...rr,
              selected: this.picks.getLatest()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const rr = this.view.picker;
          null !== rr && void 0 !== rr && rr.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...rr,
              selected: this.picks.getLatest(),
              movingIn: !1
            }
          }))
        }, this.flush = () => {
          if (!this.flushing) {
            for (this.flushing = !0; this.waiting.length > 0 && this.pacer.tryStart();) this.send(this.waiting.shift().command);
            this.flushing = !1
          }
        }, this.picks = new yL("", pr, (rr => {
          tr(`${br}try ${rr}`)
        }), this.showLatestPick), this.unsubscribePacer = pr.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      WN(rr) {
        switch (rr[0]) {
          case "tutCard": {
            const [, Lr, tr, pr, sr, Kr, Cr, br, kr] = rr;
            this.setCard({
              kind: "step",
              owner: Lr,
              lineKey: tr,
              byDevice: pr,
              count: sr,
              goal: Kr,
              action: Cr,
              target: br && {
                x: br[0],
                y: br[1],
                z: br[2],
                labelKey: br[3]
              },
              skippable: kr
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: rr[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Lr;
            const [, tr, pr, sr] = rr, Kr = this.view.picker;
            sr && this.picks.takeAnswer(), this.picks.confirm(pr), this.set({
              ...this.view,
              picker: {
                houses: tr.map((rr => {
                  let [Lr, tr, pr] = rr;
                  return {
                    schemName: Lr,
                    icon: tr,
                    titleKey: pr
                  }
                })),
                selected: this.picks.getLatest(),
                movingIn: null !== (Lr = null === Kr || void 0 === Kr ? void 0 : Kr.movingIn) && void 0 !== Lr && Lr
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
            this.celebrate(rr[1], rr[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: rr[1]
            })
        }
      }
      getTarget() {
        const rr = this.view.card;
        return "step" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const rr = this.nav.getHomeGate(),
          Lr = this.getTarget();
        return null === rr || Lr && Math.hypot(Lr.x - rr[0], Lr.z - rr[1]) < 12 ? null : rr
      }
      frame(rr, Lr) {
        if (this.markers.setRender(rr), !this.markers.hasMarkers()) return;
        const tr = this.getTarget();
        tr && this.markers.update(zK, tr.x, tr.y + 1, tr.z, Lr);
        const pr = Lr && this.getShownHome();
        pr && this.markers.update(UK, pr[0], 2, pr[1], Lr)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
      }
      setCard(rr) {
        tC(rr) !== tC(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((rr => {
          let {
            picker: Lr
          } = rr;
          return Lr
        }))), this.set({
          ...this.view,
          card: rr
        });
        const Lr = this.getTarget();
        this.nav.setGoal(Lr && {
          x: Lr.x,
          z: Lr.z
        })
      }
      set(rr) {
        this.view = rr, this.qN(rr)
      }
      press(rr) {
        const Lr = this.waiting.some((Lr => Lr.command === rr));
        this.pressed.has(rr) || Lr || (this.pressed.set(rr, setTimeout((() => {
          this.pressed.delete(rr)
        }), 3e3)), this.queue({
          command: rr,
          picker: !1
        }))
      }
      forgetPresses() {
        for (const rr of this.pressed.values()) clearTimeout(rr);
        this.pressed.clear()
      }
      queue(rr) {
        this.waiting.push(rr), this.flush()
      }
      dropPickerPresses() {
        this.picks.clear(), this.waiting = this.waiting.filter((rr => {
          let {
            picker: Lr
          } = rr;
          return !Lr
        })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
    }
    const sC = "GreenvilleHousePickerTitle";

    function KC() {}

    function CC(rr) {
      let {
        controller: Lr
      } = rr;
      (0, cr.g)(VK, null);
      const tr = Lr.getView().picker;
      return (0, fr.jsx)(gL.d, {
        show: null !== tr,
        forcePointerUnlock: null !== tr,
        close: KC,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== tr && (0, fr.jsx)(bC, {
          picker: tr,
          controller: Lr
        })
      })
    }

    function bC(rr) {
      let {
        picker: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return (0, fr.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": sC,
        children: [(0, fr.jsx)("h2", {
          id: sC,
          className: "GreenvilleHousePickerTitle",
          children: pr("greenvilleGame:tutPickerTitle")
        }), (0, fr.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Lr.houses.map((rr => {
            let {
              schemName: sr,
              icon: Kr,
              titleKey: Cr
            } = rr;
            const br = sr === Lr.selected;
            return (0, fr.jsxs)("button", {
              type: "button",
              className: wr()("GreenvilleHousePickerHouse", {
                Selected: br
              }),
              "aria-pressed": br,
              disabled: Lr.movingIn,
              "data-pad-default-focus": br || void 0,
              onClick: () => {
                tr.iq(sr)
              },
              children: [(0, fr.jsx)("img", {
                src: `/textures/games/greenville/${Kr}`,
                alt: "",
                draggable: !1
              }), (0, fr.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: pr(`greenvilleGame:${Cr}`)
              })]
            }, sr)
          }))
        }), (0, fr.jsx)(vL.j, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Lr.movingIn,
          onClick: tr.moveIn,
          children: pr("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var kC = tr(40764);
    const SC = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function RC(rr) {
      let {
        controller: Lr,
        hud: tr
      } = rr;
      (0, cr.g)(VK, null);
      const pr = Lr.getView().card;
      return (0, fr.jsxs)(fr.Fragment, {
        children: ["step" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, fr.jsx)(NC, {
          card: pr,
          controller: Lr,
          hud: tr
        }), "jobs" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, fr.jsx)(yC, {
          card: pr,
          controller: Lr
        })]
      })
    }

    function NC(rr) {
      let {
        card: Lr,
        controller: tr,
        hud: pr
      } = rr;
      const {
        t: sr
      } = (0, nr.z)(), {
        isTouchScreen: Kr
      } = (0, Fr.q)(["isTouchScreen"]);
      (0, cr.g)(Cp, null);
      const Cr = pr.getPlace(),
        br = "hudJob" === (null === Cr || void 0 === Cr ? void 0 : Cr.kind) && "quarry" === Cr.place,
        kr = sr(`greenvilleGame:${Lr.lineKey}${Lr.byDevice&&Kr?"Touch":""}`, {
          count: (0, Ur.f)(Lr.count),
          goal: (0, Ur.f)(Lr.goal),
          target: Lr.target && sr(Lr.target.labelKey)
        }),
        Sr = Lr.goal > 0,
        Rr = "go" === Lr.action && (0, fr.jsxs)(vL.j, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: tr.go,
          children: [sr("greenvilleGame:tutGo"), !Kr && !br && (0, fr.jsx)(ir.d, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, fr.jsxs)(BC, {
        heading: (0, fr.jsxs)(fr.Fragment, {
          children: [(0, fr.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: kr
          }), Sr && (0, fr.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Ur.f)(Math.min(Lr.count, Lr.goal)), "/", (0, Ur.f)(Lr.goal)]
          })]
        }),
        compactAction: Rr,
        children: [Sr && (0, fr.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, fr.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Lr.count/Lr.goal)}%`
            }
          })
        }), (Rr || Lr.skippable) && (0, fr.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [Rr, Lr.skippable && (0, fr.jsx)(qC, {
            owner: Lr.owner,
            controller: tr
          })]
        })]
      })
    }

    function yC(rr) {
      let {
        card: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return (0, fr.jsxs)(BC, {
        heading: (0, fr.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: pr("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, fr.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Lr.places.map((rr => (0, fr.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, fr.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, fr.jsx)(jr.b, {
                itemName: lp[SC[rr]],
                amount: 0
              })
            }), (0, fr.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Hp(pr, rr)
            }), (0, fr.jsx)(vL.j, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                tr.goTo(rr)
              },
              children: pr("greenvilleGame:tutGo")
            })]
          }, rr)))
        }), (0, fr.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, fr.jsx)(qC, {
            owner: "guide",
            controller: tr
          })
        })]
      })
    }

    function qC(rr) {
      let {
        owner: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, nr.z)();
      return (0, fr.jsx)(vL.e, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          tr.skip(Lr)
        },
        children: pr("guide" === Lr ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function BC(rr) {
      let {
        heading: Lr,
        compactAction: tr,
        children: pr
      } = rr;
      const sr = (0, kC.g)(),
        [Kr, Cr] = (0, kr.useState)(!1),
        br = sr && !Kr;
      return (0, fr.jsxs)("div", {
        className: wr()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: br
        }),
        children: [(0, fr.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [sr && (0, fr.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": Kr,
            ...(0, yK.e)((() => {
              Cr(!Kr)
            }), "pointerup"),
            children: [Lr, (0, fr.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: Kr ? "\u25b4" : "\u25be"
            })]
          }), !sr && Lr, br && tr]
        }), !br && pr]
      })
    }

    function aC(rr) {
      let {
        controller: Lr
      } = rr;
      (0, cr.g)(VK, null), (0, cr.g)(Os, null);
      const {
        isTouchScreen: tr
      } = (0, Fr.q)(["isTouchScreen"]), {
        t: pr
      } = (0, nr.z)(), sr = Lr.getTarget(), Kr = Lr.getShownHome();
      return null === sr && null === Kr ? null : (0, fr.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== sr && (0, fr.jsx)(ps, {
          bind: Lr.markers.bindMarker(zK),
          house: !0,
          label: pr(sr.labelKey),
          extra: tr && (0, fr.jsx)(ZL.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, fr.jsx)(ZL.d, {
            name: "flag"
          })
        }), null !== Kr && (0, fr.jsx)(ps, {
          bind: Lr.markers.bindMarker(UK),
          house: !0,
          label: pr("greenvilleGame:tutMarkHome"),
          children: (0, fr.jsx)(ZL.d, {
            name: "house"
          })
        })]
      })
    }
    const eC = function(rr, Lr, tr, sr) {
      let Kr, {
        localPlayerId: Cr
      } = sr;
      const br = new Tp((rr => {
          Sr.l.qN(Dp, rr)
        })),
        ar = new Zr((rr => {
          Sr.l.qN(er, rr)
        }), br.holdFor),
        vr = {
          onGain: () => {
            Kr.playSound(Cr, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (rr, Lr) => {
            Kr.playSound(Cr, "pickUp", .3, 1 + .5 * rr / Math.max(1, Lr - 1))
          }
        },
        wr = [],
        xr = {
          open: rr => {
            for (const Lr of wr) Lr !== rr && Lr.onMenuClosed();
            (0, qr.C)()
          },
          close: qr.i,
          dismiss: qr.l
        },
        jr = new Rr.c,
        gr = new vt((rr => {
          Sr.l.qN(et, rr)
        }), xr, (rr => {
          Kr.sendCommand(null === rr ? pr : `${pr} ${rr}`)
        }), jr),
        cr = new eL((rr => {
          Sr.l.qN(BL, rr)
        }), xr, (rr => {
          Kr.sendCommand(`demolition pick ${rr}`)
        }), jr),
        lr = new PL((rr => {
          Sr.l.qN(JL, rr)
        }), xr, (rr => {
          Kr.sendCommand(`garage pick ${rr}`)
        }), jr),
        fr = new Xp((rr => {
          Sr.l.qN(dp, rr)
        })),
        ur = new kp((rr => {
          Sr.l.qN(Cp, rr)
        }), (rr => {
          Sr.l.qN(bp, rr)
        })),
        Hr = new Is(function(rr) {
          return "profIsland" === rr ? ZK : eK
        }(tr), (rr => {
          Sr.l.qN(os, rr)
        }), (rr => {
          Sr.l.qN(Os, rr)
        }), (rr => {
          Sr.l.qN(As, rr)
        })),
        Er = new Ss((rr => {
          Sr.l.qN(bs, rr)
        }), xr, Hr);
      let Yr = null,
        Fr = null;
      const ir = new GL((rr => {
          Sr.l.qN(hL, rr)
        }), (rr => {
          Sr.l.qN(mL, rr)
        }), xr, (rr => {
          Kr.sendCommand(rr)
        }), jr),
        nr = new Pt((rr => {
          Sr.l.qN(Tt, rr)
        }), (rr => {
          Sr.l.qN(Jt, rr)
        }), xr, (rr => {
          Kr.sendCommand(rr)
        }), jr),
        Dr = new uK((rr => {
          Sr.l.qN(lK, rr)
        }), xr, ((rr, Lr) => {
          Kr.sendCommand(`smuggle ${rr} ${Lr}`)
        }), jr, (() => {
          (0, Nr.b)(Kr, Cr)
        }));
      wr.push(gr, cr, lr, ir, nr, Dr, Er);
      let Tr = null,
        Jr = null,
        Wr = null;
      return {
        onCreate: rr => {
          Kr = rr, Hr.start(rr), Yr = new Cs(fr), Fr = new pC(new Br.d(Ks, "greenvilleGame:marketDistance"), (rr => {
            Sr.l.qN(VK, rr)
          }), (Lr => {
            rr.sendCommand(Lr)
          }), jr, br.celebrate, Hr), Tr = (0, qr.P)((0, kr.createElement)(kr.Fragment, null, (0, kr.createElement)(Gr, {
            controller: ar
          }), (0, kr.createElement)(op, {
            controller: br
          }), (0, kr.createElement)(Ls, {
            market: fr,
            markers: Yr
          }), (0, kr.createElement)(aC, {
            controller: Fr
          }), (0, kr.createElement)(CC, {
            controller: Fr
          }), (0, kr.createElement)(mp, {
            controller: fr
          }), (0, kr.createElement)(MK, {
            controller: ur,
            nav: Hr
          }), (0, kr.createElement)(xK, {
            controller: ur
          }), (0, kr.createElement)(Ep, {
            controller: ur
          }, (0, kr.createElement)(RC, {
            controller: Fr,
            hud: ur
          }), (0, kr.createElement)(kL, {
            sounds: vr
          }), (0, kr.createElement)(qK, {
            controller: Hr,
            onOpen: Er.open
          }), (0, kr.createElement)(Kp, {
            controller: nr
          }), (0, kr.createElement)(Qp, {
            controller: fr
          }), (0, kr.createElement)(Bt, {
            controller: ir
          })), (0, kr.createElement)(gK, {
            controller: ur
          })), {
            content: (0, kr.createElement)(kr.Fragment, null, (0, kr.createElement)(gt, {
              controller: gr
            }), (0, kr.createElement)(TL, {
              controller: cr
            }), (0, kr.createElement)(AL, {
              controller: lr
            }), (0, kr.createElement)(qt, {
              controller: ir
            }), (0, kr.createElement)(pp, {
              controller: nr
            }), (0, kr.createElement)(TK, {
              controller: Dr
            }), (0, kr.createElement)(RK, {
              controller: Er,
              nav: Hr
            })),
            onClose: () => {
              for (const rr of wr) rr.onMenuClosed()
            }
          }), Jr = (0, qr.J)(Er.open), Wr = (0, yr.w)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Er.open
          })
        },
        onClose: () => {
          Tr(), Jr(), Wr(), Hr.dispose(), br.dispose(), ar.dispose(), gr.dropPresses(), cr.dropPresses(), lr.dropPresses(), Yr.waypoints.dispose(), ir.dropPresses(), nr.dropPresses(), Fr.dispose(), Dr.dropPresses(), jr.dispose()
        },
        onAfterRender: (rr, Lr) => {
          const tr = Kr.getPositionView(Cr);
          Yr.frame(Lr, tr), Fr.frame(Lr, tr), Hr.frame(Lr, tr, Kr.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          "greenvilleBackpack" === rr ? ar.WN(Lr) : "greenvilleOreBuyer" === rr ? gr.WN(Lr) : "greenvilleLumberMill" === rr ? ir.WN(Lr) : "greenvilleDemolition" === rr ? cr.WN(Lr) : "greenvilleGarage" === rr ? lr.WN(Lr) : "greenvilleFarmBoard" === rr ? nr.WN(Lr) : "greenvilleSmuggler" === rr ? Dr.WN(Lr) : "greenvilleMarket" === rr ? fr.WN(Lr) : "greenvilleHud" === rr ? ur.WN(Lr) : "greenvilleLevelUp" === rr ? br.WN(Lr) : "greenvillePlots" === rr ? Hr.WN(Lr) : "greenvilleMapMarkers" === rr ? Hr.receiveMarkers(Lr) : "greenvilleTutorial" === rr && Fr.WN(Lr)
        }
      }
    }
  },
  41962: (rr, Lr, tr) => {
    function pr(rr) {
      return document.querySelector(`.HotBar [data-inven-idx="${rr}"]`)
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  41987: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => Cr
    });
    var pr = tr(10657);
    const sr = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Kr = [150, 150, 150],
      Cr = -2147483648;
    class br {
      constructor(rr) {
        this.averages = rr, this.byId = new Map
      }
      get(rr) {
        var Lr, tr, Cr, br, kr;
        const Sr = this.byId.get(rr);
        if (void 0 !== Sr) return Sr;
        const Rr = null !== (Lr = null === (tr = pr.i[rr]) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : "",
          Nr = Rr.split("|")[0],
          yr = null !== (Cr = this.averages[Rr]) && void 0 !== Cr ? Cr : this.averages[Nr],
          qr = null !== (br = null !== (kr = null === yr || void 0 === yr ? void 0 : yr[0]) && void 0 !== kr ? kr : sr[Nr]) && void 0 !== br ? br : 0 === (null === yr || void 0 === yr ? void 0 : yr.length) ? null : Kr;
        return this.byId.set(rr, qr), qr
      }
      getDrawnIds() {
        const rr = new Uint8Array(65536);
        for (let Lr = 1; Lr < 65536; Lr++) void 0 !== pr.i[Lr] && null !== this.get(Lr) && (rr[Lr] = 1);
        return rr
      }
      drawPixel(rr, Lr, tr, pr, sr, Kr) {
        const br = function(rr, Lr, tr) {
            const pr = rr - Lr + (rr - tr);
            return Math.max(.65, Math.min(1.2, .97 + .055 * pr))
          }(pr, sr === Cr ? pr : sr, Kr === Cr ? pr : Kr),
          kr = this.get(tr);
        rr[Lr] = kr[0] * br, rr[Lr + 1] = kr[1] * br, rr[Lr + 2] = kr[2] * br, rr[Lr + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);