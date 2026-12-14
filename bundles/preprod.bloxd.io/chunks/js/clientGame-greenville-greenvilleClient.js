export const id = 23;
export const ids = [23];
export const modules = {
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
  41119: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(41124);
    async function yT() {
      const {
        averageColors: TT
      } = await NT.e(10).then((() => NT(37636)));
      return new dT.b(TT)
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
  64100: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      g: () => xT,
      i: () => YT,
      j: () => oT,
      n: () => hT,
      r: () => mT,
      t: () => VT
    });
    const dT = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      yT = [0, 1, 2, 0, 2, 3],
      rT = [4, 5];

    function xT(TT, wT, NT, dT, yT) {
      for (let xT = 0; xT < 6; xT++) rT.includes(xT) === yT && WT(TT, wT, NT, dT, xT)
    }

    function YT(TT, wT, NT, dT) {
      for (let yT = 0; yT < 6; yT++) WT(TT, wT, NT, dT, yT)
    }

    function GT(TT, wT, NT, dT, yT) {
      for (let rT = 0; rT < 3; rT++) {
        const [xT, GT] = [(rT + 1) % 3, (rT + 2) % 3];
        for (const oT of [-1, 1])
          for (const VT of [-1, 1]) {
            const hT = [NT[0], NT[1], NT[2]];
            hT[xT] += oT * dT[xT] / 2, hT[GT] += VT * dT[GT] / 2;
            const mT = [yT, yT, yT];
            mT[rT] = dT[rT] + yT, YT(TT, wT, hT, mT)
          }
      }
    }

    function oT(TT, wT, NT, rT, xT) {
      for (let YT = 0; YT < 6; YT++)
        for (const GT of [0, 1]) {
          const [oT, VT, hT] = [GT + 2, GT + 1, (GT + 3) % 4], mT = TT.length / 3;
          for (const [wT, yT] of [
              [GT, VT],
              [oT, VT],
              [oT, hT],
              [GT, hT]
            ])
            for (let GT = 0; GT < 3; GT++) {
              const oT = dT[3 * (4 * YT + wT) + GT],
                VT = dT[3 * (4 * YT + yT) + GT];
              TT.push((oT + (VT - oT) * xT) * rT / 2 + NT[GT])
            }
          for (const TT of yT) wT.push(mT + TT)
        }
    }

    function VT(TT, wT, NT) {
      const dT = [wT[0] - TT[0], wT[1] - TT[1], wT[2] - TT[2]],
        yT = [(TT[0] + wT[0]) / 2, (TT[1] + wT[1]) / 2, (TT[2] + wT[2]) / 2],
        rT = [];
      for (let xT = 0; xT < 3; xT++) {
        const YT = (xT + 1) % 3,
          GT = (xT + 2) % 3;
        for (const oT of [TT[YT], wT[YT]])
          for (const VT of [TT[GT], wT[GT]]) {
            const TT = [0, 0, 0],
              wT = [NT, NT, NT];
            TT[xT] = yT[xT], wT[xT] = dT[xT] + NT, TT[YT] = oT, TT[GT] = VT, rT.push([TT, wT])
          }
      }
      return rT
    }

    function hT(TT, wT, NT) {
      const dT = wT[0][0],
        yT = [],
        rT = [];
      for (const [xT, GT] of wT) YT(yT, rT, [xT[0] - dT[0], xT[1] - dT[1], xT[2] - dT[2]], GT);
      return TT.createGameMesh({
        positions: yT,
        indices: rT
      }, NT, dT)
    }

    function mT(TT, wT, NT, dT) {
      const yT = [],
        rT = [];
      for (const [xT, GT, oT, VT, hT, mT] of wT) YT(yT, rT, [VT + .5, hT + .5, mT + .5], [xT, GT, oT]);
      return TT.createGameMesh({
        positions: yT,
        indices: rT
      }, NT, dT)
    }

    function WT(TT, wT, NT, rT, xT) {
      let [YT, GT, oT] = NT, [VT, hT, mT] = rT;
      const WT = TT.length / 3;
      for (let yT = 4 * xT; yT < 4 * xT + 4; yT++) TT.push(dT[3 * yT] * VT / 2 + YT, dT[3 * yT + 1] * hT / 2 + GT, dT[3 * yT + 2] * mT / 2 + oT);
      for (const dT of yT) wT.push(WT + dT)
    }
  },
  64247: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      g: () => YT
    });
    var dT = NT(433),
      yT = NT(37370),
      rT = NT(5825);

    function xT(TT) {
      const wT = (0, rT.d)(TT);
      return (0, dT.bc)(TT, void 0 === wT ? void 0 : (0, yT.displayNameOf)(wT))
    }

    function YT(TT, wT) {
      return TT(xT(wT))
    }
  },
  64498: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => Qx
    });
    const dT = ["market", "demolition", "mining", "woodcutting", "farming"];
    var yT = NT(78),
      rT = NT(32),
      xT = NT(64505),
      YT = NT(4105),
      GT = NT(4103),
      oT = NT(64486),
      VT = NT(4536);
    const hT = "greenvilleBackpackView";
    class mT {
      constructor(TT, wT) {
        this.Xh = TT, this.onCentredBurst = wT, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Qh(TT) {
        if ("hide" === TT[0]) this.view = null;
        else if ("show" === TT[0]) {
          var wT, NT;
          const [, dT, yT, rT, xT] = TT;
          this.view = {
            bag: dT,
            capacity: yT,
            shardsPerItem: rT,
            pile: xT.flatMap((TT => {
              let [wT, NT] = TT;
              return Array(NT).fill(wT)
            })),
            total: xT.reduce(((TT, wT) => {
              let [, NT] = wT;
              return TT + NT
            }), 0),
            contents: xT,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (wT = null === (NT = this.view) || void 0 === NT ? void 0 : NT.unload) && void 0 !== wT ? wT : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${TT[0]} with no backpack shown`);
          if ("unload" === TT[0]) {
            const wT = this.view.total >= this.view.capacity && !(0, VT.c)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: TT[1],
                bursting: wT
              }
            }, wT && this.startBurst()
          } else {
            var dT, yT;
            const wT = TT[1],
              NT = this.view.contents.find((TT => {
                let [NT] = TT;
                return NT === wT
              })),
              rT = this.view.contents.filter((TT => {
                let [NT] = TT;
                return NT !== wT
              })),
              xT = null !== (dT = null === NT || void 0 === NT ? void 0 : NT[1]) && void 0 !== dT ? dT : 0,
              YT = null !== (yT = null === NT || void 0 === NT ? void 0 : NT[2]) && void 0 !== yT ? yT : 0;
            "shard" === TT[0] ? this.view = {
              ...this.view,
              contents: [...rT, [wT, xT, YT + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...rT, [wT, xT + 1, 0]],
              pile: [...this.view.pile, wT],
              arrival: {
                item: wT,
                token: ++this.arrivalToken,
                fromShards: YT > 0
              }
            }
          }
        }
        this.Xh(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var TT;
          this.burstTimer = null;
          const wT = null === (TT = this.view) || void 0 === TT ? void 0 : TT.unload;
          wT && (this.view = {
            ...this.view,
            unload: {
              ...wT,
              bursting: !1
            }
          }, this.Xh(this.view))
        }), 900)
      }
    }
    var WT = NT(1318),
      BT = NT.n(WT),
      FT = NT(40474),
      RT = NT(2628),
      ST = NT(5002),
      AT = NT(1826);
    const DT = NT.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const MT = NT.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var uT = NT(1513);
    const fT = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: DT,
          front: MT
        }
      },
      kT = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      XT = (0, yT.forwardRef)((function(TT, wT) {
        let {
          bag: NT,
          contents: dT,
          pile: yT,
          capacity: rT,
          full: xT,
          children: YT
        } = TT;
        const GT = fT[NT];
        return (0, uT.jsxs)("div", {
          ref: wT,
          className: BT()("GreenvilleBackpackBag", GT.className, {
            Full: xT
          }),
          children: [YT, (0, uT.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: GT.back,
            alt: "",
            draggable: !1
          }), "rucksack" === NT && (0, uT.jsx)(lT, {
            contents: dT,
            capacity: rT
          }), "basket" === NT && (0, uT.jsx)(bT, {
            pile: yT
          }), null !== GT.front && (0, uT.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: GT.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function UT() {
      for (const {
          back: TT,
          front: wT
        }
        of Object.values(fT))
        for (const NT of null === wT ? [TT] : [TT, wT]) {
          const TT = new Image;
          TT.src = NT, TT.decode().catch((TT => {
            console.error("[greenville] bag art failed to load", NT, TT)
          }))
        }
    }

    function lT(TT) {
      let {
        contents: wT,
        capacity: NT
      } = TT;
      const dT = [...wT].sort(((TT, wT) => {
        let [NT] = TT, [dT] = wT;
        return NT.localeCompare(dT)
      }));
      let yT = 0;
      return (0, uT.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: dT.map((TT => {
          let [wT, dT] = TT;
          const rT = Math.min(1 - yT, dT / NT),
            xT = (0, uT.jsx)(gT, {
              item: wT,
              below: yT,
              share: rT
            }, wT);
          return yT += rT, xT
        }))
      })
    }

    function bT(TT) {
      let {
        pile: wT
      } = TT;
      return (0, uT.jsx)(uT.Fragment, {
        children: wT.map(((TT, wT) => {
          const [NT, dT, yT] = kT[wT];
          return (0, uT.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${NT}%`,
              top: `${dT}%`,
              rotate: `${yT}deg`
            },
            children: (0, uT.jsx)(RT.b, {
              itemName: TT,
              amount: 0
            })
          }, wT)
        }))
      })
    }
    const gT = (0, yT.memo)((function(TT) {
      let {
        item: wT,
        below: NT,
        share: dT
      } = TT;
      return (0, uT.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${NT})`,
          height: `calc(var(--rise) * ${dT} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((TT, NT) => (0, uT.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, uT.jsx)(RT.b, {
            itemName: wT,
            amount: 0
          })
        }, NT)))
      })
    }));
    var eT = NT(93),
      LT = NT(26),
      ET = NT(2454),
      iT = NT(1414);
    const cT = [{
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

    function KT(TT, wT) {
      const NT = TT.getBoundingClientRect(),
        dT = wT.left + wT.width / 2 - (NT.left + NT.width / 2);
      return TT.animate([{
        transform: `translate(${dT}px, ${wT.bottom-NT.bottom}px) scale(${wT.width/NT.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function jT(TT) {
      let {
        view: wT,
        bursting: NT,
        leaving: dT,
        bagRef: rT,
        cornerBag: xT,
        leftFrom: YT
      } = TT;
      const {
        t: GT
      } = (0, iT.G)(), {
        isTouchScreen: oT
      } = (0, LT.i)(["isTouchScreen"]), hT = (0, yT.useRef)(null), mT = (0, yT.useRef)(NT).current;
      return (0, yT.useLayoutEffect)((() => {
        const TT = hT.current,
          wT = mT || (0, VT.c)() ? null : KT(TT, xT.current.getBoundingClientRect());
        return () => {
          YT.current = TT.getBoundingClientRect(), null === wT || void 0 === wT || wT.cancel()
        }
      }), [mT, xT, YT]), (0, yT.useLayoutEffect)((() => {
        if (!NT || (0, VT.c)()) return;
        const TT = rT.current.animate(cT, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          TT.cancel()
        }
      }), [NT, rT]), (0, eT.createPortal)((0, uT.jsxs)("div", {
        className: BT()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === wT.bag,
          Bursting: NT,
          Leaving: dT
        }),
        role: "status",
        children: [(0, uT.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: GT("basket" === wT.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, uT.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, uT.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, uT.jsx)("div", {
            ref: hT,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, uT.jsx)(XT, {
              ref: rT,
              bag: wT.bag,
              contents: wT.contents,
              pile: wT.pile,
              capacity: wT.capacity,
              full: !NT
            })
          })]
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === wT.bag && GT("greenvilleGame:basketReturnClerk"), "rucksack" === wT.bag && oT && GT("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === wT.bag && !oT && (0, uT.jsxs)(uT.Fragment, {
            children: [(0, uT.jsx)(ET.b, {
              noaAction: "SpecialAction2"
            }), GT("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var PT = NT(2496),
      qT = NT(64511);
    const zT = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let sT = 1;

    function aT(TT) {
      let {
        x: wT,
        y: NT
      } = TT;
      return {
        x: Math.min(Math.max(wT, 32), window.innerWidth - 32),
        y: Math.min(Math.max(NT, 32), window.innerHeight - 32)
      }
    }

    function pT(TT) {
      let {
        unload: wT,
        from: NT
      } = TT;
      const dT = (0, ST.c)(),
        [rT, xT] = (0, yT.useState)([]),
        [YT, GT] = (0, yT.useState)([]),
        oT = (0, yT.useRef)(null),
        hT = (0, yT.useRef)(null === wT || void 0 === wT ? void 0 : wT.token);
      (0, yT.useLayoutEffect)((() => {
        if (null !== wT && wT.token !== hT.current && (hT.current = wT.token, !dT && !(0, VT.c)())) {
          const TT = function(TT, wT) {
            const NT = Math.max(1, Math.min(4, Math.floor(14 / TT.items.length))),
              dT = [];
            for (const [rT, xT] of TT.items) {
              const TT = Math.min(xT, NT);
              for (let wT = 0; wT < TT; wT++) dT.push({
                item: rT,
                gain: wT === TT - 1 ? xT : null
              })
            }
            const yT = {
              x: wT.left + wT.width / 2,
              y: wT.top + .55 * wT.height
            };
            return dT.map(((TT, NT) => {
              let {
                item: rT,
                gain: xT
              } = TT;
              const YT = (240 * (NT + .5) / dT.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                GT = wT.height * (.6 + .35 * Math.random());
              return {
                id: sT++,
                item: rT,
                order: NT,
                from: yT,
                burstTo: aT({
                  x: yT.x + Math.cos(YT) * GT,
                  y: yT.y + Math.sin(YT) * GT
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: xT
              }
            }))
          }(wT, NT.current.getBoundingClientRect());
          xT((wT => [...wT, ...TT]))
        }
      }), [wT]), (0, yT.useEffect)((() => () => {
        var TT;
        null === (TT = oT.current) || void 0 === TT || TT.cancel()
      }), []);
      const mT = (0, yT.useCallback)(((TT, wT) => {
          var NT;
          null !== wT && void 0 !== wT && wT.slot && (null === (NT = oT.current) || void 0 === NT || NT.cancel(), oT.current = wT.element.animate(zT, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== wT && null !== TT.gain) {
            const NT = wT.element.getBoundingClientRect(),
              dT = {
                id: TT.id,
                item: TT.item,
                count: TT.gain,
                at: {
                  x: NT.left + NT.width / 2,
                  y: NT.top
                }
              };
            GT((TT => [...TT, dT]))
          }
          xT((wT => wT.filter((wT => wT.id !== TT.id))))
        }), []),
        WT = (0, yT.useCallback)((TT => {
          GT((wT => wT.filter((wT => wT.id !== TT))))
        }), []);
      return (0, eT.createPortal)((0, uT.jsxs)(uT.Fragment, {
        children: [rT.map((TT => (0, uT.jsx)(vT, {
          flight: TT,
          onLanded: mT
        }, TT.id))), YT.map((TT => (0, uT.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: TT.at.x,
            top: TT.at.y
          },
          onAnimationEnd: () => {
            WT(TT.id)
          },
          children: ["+", TT.count, (0, uT.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, uT.jsx)(RT.b, {
              itemName: TT.item,
              amount: 0
            })
          })]
        }, TT.id)))]
      }), document.body)
    }

    function nT(TT, wT, NT) {
      let {
        x: dT,
        y: yT
      } = TT;
      return `translate(${dT}px, ${yT}px) scale(${wT}) rotate(${NT}deg)`
    }

    function vT(TT) {
      let {
        flight: wT,
        onLanded: NT
      } = TT;
      const dT = (0, yT.useRef)(null);
      return (0, yT.useEffect)((() => {
        const {
          from: TT,
          burstTo: yT,
          spinDeg: rT,
          order: xT
        } = wT, YT = dT.current, GT = YT.animate([{
          transform: nT(TT, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: nT(yT, 1.3, rT),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * xT,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let oT = null;
        return GT.onfinish = () => {
          const TT = function(TT) {
            const wT = PT.gameBridge.latest("hotbar").items.findIndex((wT => (null === wT || void 0 === wT ? void 0 : wT.name) === TT)),
              NT = -1 === wT ? null : (0, qT.d)(wT);
            if (null !== NT) return {
              element: NT,
              slot: !0
            };
            const dT = document.querySelector(".HotBar");
            return null === dT ? null : {
              element: dT,
              slot: !1
            }
          }(wT.item);
          if (null === TT) return void NT(wT, null);
          const dT = TT.element.getBoundingClientRect();
          oT = YT.animate([{
            transform: nT(yT, 1.3, rT),
            easing: "ease-out"
          }, {
            transform: nT({
              x: yT.x,
              y: yT.y - 24
            }, 1.4, 1.1 * rT),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: nT({
              x: dT.left + dT.width / 2,
              y: dT.top + dT.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * xT,
            fill: "both"
          }), oT.onfinish = () => {
            NT(wT, TT)
          }
        }, () => {
          GT.onfinish = null, GT.cancel(), null !== oT && (oT.onfinish = null, oT.cancel())
        }
      }), [wT, NT]), (0, uT.jsx)("div", {
        ref: dT,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, uT.jsx)(RT.b, {
          itemName: wT.item,
          amount: 0
        })
      })
    }
    const JT = 1800,
      OT = [{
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
      CT = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let ZT = 1;

    function IT(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(hT, null), (0, yT.useEffect)(UT, []);
      const NT = wT.getView();
      return null === NT ? null : (0, uT.jsx)(FT.g, {
        placement: "bottomLeft",
        children: (0, uT.jsx)(tT, {
          view: NT
        })
      })
    }

    function tT(TT) {
      let {
        view: wT
      } = TT;
      const NT = (0, ST.c)(),
        [dT, rT] = (0, yT.useState)([]),
        xT = (0, yT.useRef)(null),
        YT = (0, yT.useRef)(null),
        GT = (0, yT.useRef)(null),
        oT = (0, yT.useRef)(null),
        hT = (0, yT.useRef)([]),
        mT = (0, yT.useRef)({
          arrival: wT.arrival,
          showToken: wT.showToken
        }),
        {
          arrival: WT,
          showToken: FT,
          unload: AT
        } = wT,
        DT = null !== AT && AT.bursting;
      (0, yT.useLayoutEffect)((() => {
        var TT;
        if (FT !== mT.current.showToken) rT([]);
        else if (null !== WT && WT.token !== (null === (TT = mT.current.arrival) || void 0 === TT ? void 0 : TT.token) && !(0, VT.c)()) {
          const TT = {
            id: ZT++,
            item: WT.item,
            fromShards: WT.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          rT((wT => wT.length < 6 ? [...wT, TT] : wT))
        }
        mT.current = {
          arrival: WT,
          showToken: FT
        }
      }), [WT, FT]), (0, yT.useEffect)((() => () => {
        for (const TT of hT.current) TT.cancel()
      }), []);
      const MT = (0, yT.useCallback)((() => {
          for (const TT of hT.current) TT.cancel();
          hT.current = [xT.current.animate(OT, {
            duration: 300,
            easing: "ease-out"
          }), oT.current.animate(CT, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        fT = (0, yT.useCallback)((TT => {
          rT((wT => wT.filter((wT => wT.id !== TT)))), MT()
        }), [MT]),
        kT = wT.total - dT.length,
        UT = kT >= wT.capacity,
        lT = function(TT) {
          const [wT, NT] = (0, yT.useState)(null);
          return (0, yT.useLayoutEffect)((() => {
            if (!TT) return void NT(null);
            NT("shown");
            const wT = window.setTimeout((() => {
                NT("leaving")
              }), JT),
              dT = window.setTimeout((() => {
                NT(null)
              }), 2050);
            return () => {
              window.clearTimeout(wT), window.clearTimeout(dT)
            }
          }), [TT]), wT
        }("basket" === wT.bag && UT),
        bT = !NT && ("basket" === wT.bag ? null !== lT : UT || DT);
      (0, yT.useLayoutEffect)((() => {
        const TT = GT.current;
        if (bT || null === TT) return;
        if (GT.current = null, (0, VT.c)()) return;
        const wT = KT(xT.current, TT);
        return () => {
          wT.cancel()
        }
      }), [bT]);
      const gT = wT.contents.map((TT => {
          let [NT, yT, rT] = TT;
          const xT = dT.filter((TT => TT.item === NT)),
            YT = xT.some((TT => TT.fromShards));
          return [NT, yT - xT.length, YT ? wT.shardsPerItem : rT]
        })),
        eT = gT.filter((TT => {
          let [, wT, NT] = TT;
          return wT > 0 || NT > 0
        })).reverse().slice(0, 4);
      return (0, uT.jsxs)("div", {
        className: BT()("GreenvilleBackpack", {
          Basket: "basket" === wT.bag,
          Away: bT
        }),
        children: [(0, uT.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, uT.jsx)("span", {
            ref: oT,
            className: BT()("GreenvilleBackpackTotal", {
              Full: UT
            }),
            children: kT
          }), (0, uT.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", wT.capacity]
          })]
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, uT.jsx)(XT, {
            ref: xT,
            bag: wT.bag,
            contents: gT,
            pile: wT.pile.slice(0, wT.pile.length - dT.length),
            capacity: wT.capacity,
            full: UT,
            children: dT.map((TT => (0, uT.jsx)(HT, {
              drop: TT,
              onLanded: fT
            }, TT.id)))
          }), bT && (0, uT.jsx)(jT, {
            view: wT,
            bursting: DT,
            leaving: "leaving" === lT,
            bagRef: YT,
            cornerBag: xT,
            leftFrom: GT
          }), (0, uT.jsx)(pT, {
            unload: AT,
            from: bT ? YT : xT
          }), (0, uT.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: eT.length > 0 && (0, uT.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: eT.map((TT => {
                let [NT, dT, yT] = TT;
                return (0, uT.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, uT.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, uT.jsx)(RT.b, {
                      itemName: NT,
                      amount: 0
                    })
                  }), dT > 0 && (0, uT.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", dT]
                  }), yT > 0 && (0, uT.jsx)(QT, {
                    shards: yT,
                    shardsPerItem: wT.shardsPerItem
                  })]
                }, NT)
              }))
            })
          })]
        })]
      })
    }

    function QT(TT) {
      let {
        shards: wT,
        shardsPerItem: NT
      } = TT;
      return (0, uT.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: NT
        }, ((TT, NT) => (0, uT.jsx)("span", {
          className: BT()("GreenvilleBackpackShard", {
            Filled: NT < wT
          })
        }, NT)))
      })
    }

    function HT(TT) {
      let {
        drop: wT,
        onLanded: NT
      } = TT;
      const dT = (0, yT.useRef)(null);
      return (0, yT.useLayoutEffect)((() => {
        const {
          driftEm: TT,
          spinDeg: yT
        } = wT, rT = dT.current.animate([{
          transform: `translate(${TT}em, -3.2em) rotate(${yT}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*TT}em, -2.4em) rotate(${.7*yT}deg) scale(1.1)`,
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
        return rT.onfinish = () => {
          NT(wT.id)
        }, () => {
          rT.onfinish = null, rT.cancel()
        }
      }), [wT, NT]), (0, uT.jsx)("div", {
        ref: dT,
        className: "GreenvilleBackpackFalling",
        children: (0, uT.jsx)(RT.b, {
          itemName: wT.item,
          amount: 0
        })
      })
    }
    var Tw = NT(37398),
      ww = NT(4081),
      Nw = NT(1501),
      dw = NT(4404);
    const yw = "gold",
      rw = "Gold Coin";

    function xw() {
      var TT, wT;
      return null !== (TT = null === (wT = (0, ww.l)("currencyAmounts")) || void 0 === wT ? void 0 : wT[yw].amount) && void 0 !== TT ? TT : 0
    }
    const Yw = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Gw = [{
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
    let ow = 1;

    function Vw(TT) {
      var wT;
      let {
        sounds: NT
      } = TT;
      const dT = null === (wT = (0, ww.l)("currencyAmounts")) || void 0 === wT ? void 0 : wT[yw];
      return !dT || dT.hidden ? null : (0, uT.jsx)(hw, {
        gold: dT.amount,
        sounds: NT
      })
    }

    function hw(TT) {
      let {
        gold: wT,
        sounds: NT
      } = TT;
      const dT = (0, ST.c)(),
        [rT, xT] = (0, yT.useState)([]),
        YT = (0, yT.useRef)(null),
        GT = (0, yT.useRef)(null),
        oT = (0, yT.useRef)(null),
        hT = (0, yT.useRef)(null),
        mT = (0, yT.useRef)(wT);
      (0, yT.useLayoutEffect)((() => {
        const TT = wT - mT.current;
        if (mT.current = wT, !(TT <= 0) && (NT.onGain(), !dT && !(0, VT.c)())) {
          const wT = function(TT) {
            const wT = Math.max(1, Math.min(8, Math.floor(TT))),
              NT = Math.floor(TT / wT),
              dT = [];
            for (let yT = 0; yT < wT; yT++) {
              const rT = -Math.PI / 2 + (1 === wT ? 0 : 2.4 * (yT / (wT - 1) - .5)) + .3 * (Math.random() - .5),
                xT = 40 + 35 * Math.random();
              dT.push({
                id: ow++,
                burst: {
                  x: Math.cos(rT) * xT,
                  y: Math.sin(rT) * xT
                },
                gold: yT === wT - 1 ? TT - NT * (wT - 1) : NT,
                delayMs: 45 * yT,
                step: yT,
                steps: wT
              })
            }
            return dT
          }(TT);
          xT((TT => [...TT, ...wT.slice(0, Math.max(0, 24 - TT.length))]))
        }
      }), [wT]), (0, yT.useEffect)((() => () => {
        var TT;
        null === (TT = oT.current) || void 0 === TT || TT.cancel()
      }), []), (0, yT.useLayoutEffect)((() => () => {
        dw.h.setInFlight(yw, 0)
      }), []);
      const WT = (0, yT.useCallback)(((TT, wT) => {
          hT.current = wT, NT.onCoinLanded(TT.step, TT.steps), xT((wT => wT.filter((wT => {
            let {
              id: NT
            } = wT;
            return NT !== TT.id
          }))))
        }), [NT]),
        BT = rT.length,
        FT = (0, yT.useRef)(BT);
      (0, yT.useEffect)((() => {
        var TT, wT;
        BT < FT.current && (null === (TT = oT.current) || void 0 === TT || TT.cancel(), oT.current = (null !== (wT = hT.current) && void 0 !== wT ? wT : YT.current).animate(0 === BT ? Gw : Yw, {
          duration: 0 === BT ? 380 : 160,
          easing: "ease-out"
        }));
        FT.current = BT
      }), [BT]);
      const AT = rT.reduce(((TT, wT) => TT + wT.gold), 0);
      return (0, yT.useLayoutEffect)((() => {
        dw.h.setInFlight(yw, AT)
      }), [AT]), (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)(Nw.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, uT.jsxs)("div", {
            ref: YT,
            className: "GreenvilleGoldPurseBody",
            children: [(0, uT.jsx)("span", {
              ref: GT,
              className: "GreenvilleGoldPurseIcon",
              children: (0, uT.jsx)(RT.b, {
                itemName: rw,
                amount: 0
              })
            }), (0, uT.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Tw.f)(Math.max(0, wT - AT))
            })]
          })
        }), (0, eT.createPortal)(rT.map((TT => (0, uT.jsx)(mw, {
          coin: TT,
          target: GT,
          onLanded: WT
        }, TT.id))), document.body)]
      })
    }

    function mw(TT) {
      let {
        coin: wT,
        target: NT,
        onLanded: dT
      } = TT;
      const rT = (0, yT.useRef)(null),
        [xT] = (0, yT.useState)((() => dw.h.getLanding(yw))),
        [YT, GT] = (0, yT.useState)(null !== xT);
      return (0, yT.useEffect)((() => {
        const TT = (null !== xT && void 0 !== xT ? xT : NT.current).getBoundingClientRect(),
          {
            burst: yT
          } = wT,
          YT = window.innerWidth / 2,
          oT = window.innerHeight / 2,
          VT = TT.left + TT.width / 2,
          hT = TT.top + TT.height / 2,
          mT = rT.current.animate([{
            transform: `translate(${YT}px, ${oT}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${YT+.7*yT.x}px, ${oT+.7*yT.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${YT+yT.x}px, ${oT+yT.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${YT+yT.x}px, ${oT+yT.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${VT}px, ${hT}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: wT.delayMs,
            fill: "both"
          });
        let WT = mT;
        WT.onfinish = () => {
          dT(wT, xT)
        };
        const BT = dw.h.subscribe((() => {
          var TT;
          if (null === xT || WT !== mT || dw.h.hasLanding(yw, xT)) return;
          const yT = NT.current.getBoundingClientRect();
          mT.commitStyles(), WT = rT.current.animate([{
            transform: `translate(${yT.left+yT.width/2}px, ${yT.top+yT.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + wT.delayMs - Number(null !== (TT = mT.currentTime) && void 0 !== TT ? TT : 0)),
            easing: "ease-in",
            fill: "both"
          }), WT.onfinish = () => {
            dT(wT, null)
          }, mT.onfinish = null, mT.cancel(), GT(!1)
        }));
        return () => {
          BT(), WT.onfinish = null, WT.cancel()
        }
      }), [wT, NT, xT, dT]), (0, uT.jsx)("div", {
        ref: rT,
        className: BT()("GreenvilleGoldCoin", {
          IntoMenu: YT
        }),
        children: (0, uT.jsx)(RT.b, {
          itemName: rw,
          amount: 0
        })
      })
    }
    var Ww = NT(44061);
    class Bw {
      constructor(TT) {
        this.onTimedOut = TT, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ww.e;
        this.timer ??= setTimeout(this.onTimeout, TT)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Fw {
      constructor(TT, wT) {
        this.send = TT, this.onAnswersTimedOut = wT, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const TT = performance.now();
          for (; this.unanswered.length > 0 && TT - this.unanswered[0].sentAtMs >= Ww.e;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Bw(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((TT => {
          let {
            request: wT
          } = TT;
          return wT
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(TT) {
        const wT = this.nextId++;
        this.unanswered.push({
          request: TT,
          id: wT,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(TT, wT)
      }
      takeAnswer(TT) {
        const wT = this.unanswered.findIndex((wT => wT.id === TT));
        if (-1 === wT) return null;
        const {
          request: NT
        } = this.unanswered[wT];
        return this.unanswered.splice(0, wT + 1), this.waitForOldest(), NT
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Ww.e - performance.now()))
      }
    }
    class Rw {
      constructor(TT, wT, NT) {
        this.confirmed = TT, this.send = wT, this.onAnswersTimedOut = NT, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Bw(this.onAnswerTimeout)
      }
      confirm(TT) {
        this.confirmed = TT
      }
      getLastPending() {
        var TT, wT;
        return null !== (TT = this.held) && void 0 !== TT ? TT : null === (wT = this.sent) || void 0 === wT ? void 0 : wT.XW
      }
      getLatest() {
        var TT;
        return null !== (TT = this.getLastPending()) && void 0 !== TT ? TT : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(TT) {
        void 0 === this.sent ? this.sendPick(TT) : this.held = TT
      }
      takeAnswer(TT, wT) {
        var NT;
        this.confirmed = wT, TT === (null === (NT = this.sent) || void 0 === NT ? void 0 : NT.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(TT) {
        this.sent = {
          XW: TT,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(TT, this.sent.id)
      }
      sendHeld() {
        const TT = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== TT && TT !== this.confirmed && (this.sendPick(TT), !0)
      }
    }
    class Sw {
      constructor(TT, wT, NT) {
        this.closed = TT, this.Xh = wT, this.menu = NT, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = TT
      }
      getView() {
        return this.view
      }
      show(TT) {
        this.set(TT), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(TT) {
        this.view = TT, this.Xh(TT)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const Aw = "greenvilleDepotView",
      Dw = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Mw extends Sw {
      constructor(TT, wT, NT) {
        super(Dw, TT, wT), this.picks = void 0, this.select = TT => {
          this.set({
            ...this.getView(),
            selected: TT
          })
        }, this.XW = TT => {
          const wT = this.getView();
          TT !== wT.picked && (this.picks.push(TT), this.set({
            ...wT,
            picked: TT,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const TT = this.getView();
          TT.open && this.set({
            ...TT,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Rw(0, NT, this.onAnswersTimedOut)
      }
      Qh(TT) {
        if ("openDepot" === TT[0]) {
          const wT = TT[4];
          null !== wT && this.picks.takeAnswer(wT, TT[2]);
          const NT = this.getView();
          if (null !== wT && !NT.open) return;
          this.picks.confirm(TT[2]);
          const dT = this.picks.getLatest(),
            yT = !NT.open;
          this.show({
            open: !0,
            explosives: TT[1],
            picked: dT,
            selected: yT ? dT : NT.selected,
            level: TT[3],
            line: yT ? "demolitionDepotIntro" : NT.line
          })
        } else "closeDepot" !== TT[0] && "hide" !== TT[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var uw = NT(1763),
      fw = NT(1828),
      kw = NT(37370),
      Xw = NT(5825),
      Uw = NT(2445),
      lw = NT(6490);

    function bw(TT) {
      var wT;
      let {
        item: NT,
        className: dT
      } = TT;
      return (0, uT.jsx)(Uw.d, {
        className: dT,
        text: null !== (wT = (0, kw.displayNameOf)((0, Xw.d)(NT))) && void 0 !== wT ? wT : NT
      })
    }

    function gw(TT) {
      let {
        item: wT
      } = TT;
      return (0, uT.jsx)(RT.b, {
        itemName: wT,
        amount: 0
      })
    }

    function ew(TT) {
      let {
        open: wT,
        onDismiss: NT,
        title: dT,
        className: yT,
        headerExtra: rT,
        tabs: xT,
        status: YT,
        children: GT
      } = TT;
      const oT = `${yT}Title`;
      return (0, uT.jsx)(lw.e, {
        show: wT,
        close: NT,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, uT.jsxs)("section", {
          className: BT()("GreenvilleBoard", yT),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": oT,
          children: [(0, uT.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, uT.jsx)("h2", {
              id: oT,
              className: "VisuallyHidden",
              children: dT
            }), rT, (0, uT.jsx)(fw.k, {
              onClick: NT
            })]
          }), xT, (0, uT.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: GT
          }), YT && (0, uT.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: YT.speaker
            }), YT.line]
          })]
        })
      })
    }

    function Lw(TT) {
      let {
        tabs: wT,
        selected: NT,
        onSelect: dT
      } = TT;
      return (0, uT.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: wT.map((TT => {
          const wT = TT.id === NT;
          return (0, uT.jsxs)("button", {
            type: "button",
            className: BT()("GreenvilleBoardTab", {
              Selected: wT
            }),
            "aria-pressed": wT,
            "data-pad-tab": !0,
            "data-pad-selected": wT ? "true" : void 0,
            onClick: () => {
              dT(TT.id)
            },
            children: [TT.label, TT.badge]
          }, TT.id)
        }))
      })
    }

    function Ew(TT) {
      let {
        className: wT,
        roomy: NT = !1,
        children: dT
      } = TT;
      return (0, uT.jsx)("div", {
        className: BT()("GreenvilleBoardTiles", wT, {
          Roomy: NT
        }),
        style: NT ? {
          "--tile-columns": (rT = yT.Children.count(dT), rT <= 3 ? rT : Math.min(4, Math.ceil(rT / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: dT
      });
      var rT
    }

    function iw(TT) {
      let {
        icon: wT,
        name: NT,
        selected: dT,
        locked: yT = !1,
        className: rT,
        onSelect: xT,
        children: YT
      } = TT;
      return (0, uT.jsxs)("button", {
        type: "button",
        className: BT()("GreenvilleBoardTile", rT, {
          Selected: dT,
          Locked: yT
        }),
        "aria-pressed": dT,
        "data-pad-default-focus": dT || void 0,
        onClick: xT,
        children: [(0, uT.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: wT
        }), (0, uT.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: NT
        }), YT]
      })
    }

    function Kw(TT) {
      let {
        icon: wT,
        name: NT,
        badges: dT,
        children: yT
      } = TT;
      return (0, uT.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, uT.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, uT.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, uT.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: wT
            })
          }), (0, uT.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, uT.jsx)("h3", {
              children: NT
            }), dT && (0, uT.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: dT
            })]
          })]
        }), yT]
      })
    }

    function jw(TT) {
      let {
        level: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)();
      return (0, uT.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, uT.jsx)(uw.d, {
          name: "lock"
        }), NT("greenvilleGame:boardLevelBadge", {
          level: wT
        })]
      })
    }

    function Pw() {
      const {
        t: TT
      } = (0, iT.G)();
      return (0, uT.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: TT("greenvilleGame:demolitionDepotPicked")
      })
    }

    function qw(TT) {
      let {
        line: wT,
        picked: NT,
        level: dT
      } = TT;
      const yT = wT[3];
      return (0, uT.jsxs)(uT.Fragment, {
        children: [NT && (0, uT.jsx)(Pw, {}), yT > dT && (0, uT.jsx)(jw, {
          level: yT
        })]
      })
    }

    function zw(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), yT = wT.selected, rT = wT.explosives[yT], [xT, YT, GT, oT, VT] = rT, hT = yT === wT.picked, mT = oT > wT.level;
      return (0, uT.jsxs)(Kw, {
        icon: (0, uT.jsx)(gw, {
          item: xT
        }),
        name: dT(`greenvilleGame:${YT}`),
        badges: mT && (0, uT.jsx)(jw, {
          level: oT
        }),
        children: [(0, uT.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: dT(`greenvilleGame:${GT}`)
        }), (0, uT.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: dT("greenvilleGame:demolitionDepotMaxLive", {
            count: VT
          })
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [hT && (0, uT.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: dT("greenvilleGame:demolitionDepotPicked")
          }), !hT && (0, uT.jsx)(fw.f, {
            disabled: mT,
            onClick: () => {
              NT.XW(yT)
            },
            children: dT("greenvilleGame:demolitionDepotLoad")
          }), mT && (0, uT.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: dT("greenvilleGame:demolitionDepotLocked", {
              level: oT
            })
          })]
        })]
      })
    }

    function sw(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, AT.j)(Aw, wT.getView()),
        {
          t: dT
        } = (0, iT.G)();
      return 0 === NT.explosives.length ? null : (0, uT.jsxs)(ew, {
        open: NT.open,
        onDismiss: wT.dismiss,
        title: dT("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, uT.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: dT("greenvilleGame:demolitionDepotLevel", {
            level: NT.level
          })
        }),
        status: {
          speaker: dT("greenvilleGame:demolitionGrubnikName"),
          line: dT(`greenvilleGame:${NT.line}`)
        },
        children: [(0, uT.jsx)(Ew, {
          roomy: !0,
          children: NT.explosives.map(((TT, yT) => {
            const [rT, xT, YT, GT, oT] = TT;
            return (0, uT.jsxs)(iw, {
              icon: (0, uT.jsx)(gw, {
                item: rT
              }),
              name: dT(`greenvilleGame:${xT}`),
              selected: yT === NT.selected,
              locked: GT > NT.level,
              className: BT()("GreenvilleDepotCrate", {
                Picked: yT === NT.picked
              }),
              onSelect: () => {
                wT.select(yT)
              },
              children: [(0, uT.jsx)(qw, {
                line: TT,
                picked: yT === NT.picked,
                level: NT.level
              }), (0, uT.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: dT("greenvilleGame:demolitionDepotMaxLive", {
                  count: oT
                })
              }), (0, uT.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: dT(`greenvilleGame:${YT}`)
              })]
            }, rT)
          }))
        }), (0, uT.jsx)(zw, {
          view: NT,
          controller: wT
        })]
      })
    }
    const aw = "greenvilleGarageView",
      pw = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class nw extends Sw {
      constructor(TT, wT, NT) {
        super(pw, TT, wT), this.picks = void 0, this.select = TT => {
          this.set({
            ...this.getView(),
            selected: TT
          })
        }, this.XW = TT => {
          TT !== this.picks.getLastPending() && (this.picks.push(TT), this.set({
            ...this.getView(),
            out: TT,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const TT = this.getView();
          TT.open && this.set({
            ...TT,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new Rw(null, NT, this.onAnswersTimedOut)
      }
      Qh(TT) {
        if ("open" === TT[0]) {
          var wT;
          const NT = TT[3];
          null !== NT && this.picks.takeAnswer(NT, TT[2]);
          const dT = this.getView();
          if (null !== NT && !dT.open) return;
          this.picks.confirm(TT[2]);
          const yT = TT[1],
            rT = this.picks.getLatest(),
            xT = !dT.open;
          this.show({
            open: !0,
            cars: yT,
            out: rT,
            awaiting: !this.picks.isEmpty(),
            selected: xT ? null !== (wT = null !== rT && void 0 !== rT ? rT : yT[0]) && void 0 !== wT ? wT : null : dT.selected,
            line: xT ? "dealershipGarageIntro" : dT.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function vw() {
      const {
        t: TT
      } = (0, iT.G)();
      return (0, uT.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: TT("greenvilleGame:dealershipGarageOut")
      })
    }

    function Jw(TT) {
      let {
        car: wT,
        out: NT,
        awaiting: dT,
        controller: yT
      } = TT;
      const {
        t: rT
      } = (0, iT.G)();
      return (0, uT.jsx)(Kw, {
        icon: (0, uT.jsx)(gw, {
          item: wT
        }),
        name: (0, uT.jsx)(bw, {
          item: wT
        }),
        children: (0, uT.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [NT && (0, uT.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: rT("greenvilleGame:dealershipGarageOut")
          }), (0, uT.jsx)(fw.f, {
            disabled: NT && dT,
            onClick: () => {
              yT.XW(wT)
            },
            children: rT(NT ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Ow(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, AT.j)(aw, wT.getView()),
        {
          t: dT
        } = (0, iT.G)(),
        yT = 0 === NT.cars.length;
      return (0, uT.jsxs)(ew, {
        open: NT.open,
        onDismiss: wT.dismiss,
        title: dT("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: dT("greenvilleGame:dealershipDelName"),
          line: dT(yT ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${NT.line}`)
        },
        children: [!yT && (0, uT.jsx)(Ew, {
          roomy: !0,
          children: NT.cars.map((TT => {
            const dT = TT === NT.out;
            return (0, uT.jsx)(iw, {
              icon: (0, uT.jsx)(gw, {
                item: TT
              }),
              name: (0, uT.jsx)(bw, {
                item: TT
              }),
              selected: TT === NT.selected,
              className: BT()("GreenvilleGarageBay", {
                Out: dT
              }),
              onSelect: () => {
                wT.select(TT)
              },
              children: dT && (0, uT.jsx)(vw, {})
            }, TT)
          }))
        }), null !== NT.selected && (0, uT.jsx)(Jw, {
          car: NT.selected,
          out: NT.selected === NT.out,
          awaiting: NT.awaiting,
          controller: wT
        })]
      })
    }
    const Cw = {
        kind: "intro"
      },
      Zw = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Cw
      };

    function Iw(TT) {
      let [wT, NT, dT, yT, rT, xT] = TT;
      return {
        slot: wT,
        titleKey: NT,
        items: dT,
        exp: yT,
        gold: rT,
        WY: xT,
        ready: dT.every((TT => {
          let [, wT, NT] = TT;
          return NT >= wT
        }))
      }
    }

    function tw(TT, wT) {
      return "sell" === wT.action ? function(TT, wT) {
        const NT = TT.sellLines.map((TT => {
          const [NT, , dT] = TT;
          return null !== wT && wT !== NT ? TT : [NT, 0, dT]
        }));
        return {
          ...TT,
          sellLines: NT
        }
      }(TT, wT.item) : "accept" === wT.action ? function(TT, wT) {
        var NT;
        const dT = TT.orders[wT];
        return {
          ...TT,
          tracked: null !== (NT = TT.tracked) && void 0 !== NT ? NT : wT,
          orders: TT.orders.map((TT => TT === dT ? {
            ...TT,
            WY: !0
          } : TT)),
          sellLines: TT.sellLines.map((TT => {
            const [wT, NT, yT] = TT, rT = dT.items.find((TT => {
              let [NT] = TT;
              return NT === wT
            }));
            return void 0 === rT ? TT : [wT, Math.max(0, NT - rT[1]), yT]
          }))
        }
      }(TT, wT.slot) : "track" === wT.action ? {
        ...TT,
        tracked: wT.slot
      } : {
        ...TT,
        delivering: [...TT.delivering, wT.slot]
      }
    }
    const Qw = "greenvilleLumberMillView",
      Hw = "greenvilleLumberTrackerView";
    class TN extends Sw {
      constructor(TT, wT, NT, dT) {
        super(Zw, TT, NT), this.publishTracker = wT, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Cw, this.selectTab = TT => {
          this.tab = TT, this.set({
            ...this.getView(),
            tab: TT
          })
        }, this.selectOrder = TT => {
          this.selectedSlot = TT, this.set({
            ...this.getView(),
            selectedSlot: TT
          })
        }, this.selectWood = TT => {
          this.selectedWood = TT, this.set({
            ...this.getView(),
            selectedWood: TT
          })
        }, this.accept = TT => {
          this.findOrder(TT).WY || this.queue({
            action: "accept",
            slot: TT
          })
        }, this.track = TT => {
          this.getView().tracked !== TT && this.findOrder(TT).WY && this.queue({
            action: "track",
            slot: TT
          })
        }, this.deliver = TT => {
          const wT = this.findOrder(TT);
          wT.WY && wT.ready && !this.getView().delivering.includes(TT) && this.queue({
            action: "deliver",
            slot: TT
          })
        }, this.sell = TT => {
          this.getView().sellLines.some((wT => {
            let [NT, dT] = wT;
            return dT > 0 && (null === TT || TT === NT)
          })) && this.queue({
            action: "sell",
            item: TT
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Fw(((TT, wT) => {
          dT(function(TT, wT) {
            return "sell" === TT.action ? {
              lumberAction: "sell",
              lumberSellItem: TT.item,
              greenvilleLumberRequestId: wT
            } : {
              lumberAction: TT.action,
              lumberSlot: TT.slot,
              greenvilleLumberRequestId: wT
            }
          }(TT, wT))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Qh(TT) {
        if ("open" === TT[0]) {
          const NT = TT[5],
            dT = null === NT ? null : this.commands.takeAnswer(NT),
            yT = !this.getView().open;
          if (null !== NT && yT) return;
          if (yT) this.onReopened(TT);
          else if (null !== dT) {
            var wT;
            this.line = null !== (wT = function(TT, wT, NT) {
              if ("deliver" === TT.action) {
                const [, dT] = wT[1][TT.slot];
                return NT[1][TT.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: dT
                }
              }
              if ("sell" !== TT.action) return null;
              let dT = 0;
              return wT[3].forEach(((wT, yT) => {
                let [rT, xT] = wT;
                null !== TT.item && TT.item !== rT || (dT += Math.max(0, xT - NT[3][yT][1]))
              })), dT > 0 ? {
                kind: "bought",
                count: dT
              } : null
            }(dT, this.board, TT)) && void 0 !== wT ? wT : this.line
          }
          this.board = TT, this.show(this.getBoardView())
        } else "close" === TT[0] ? this.close() : (this.tracker = null === TT[1] ? null : Iw(TT[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(TT) {
        return this.getView().orders.find((wT => wT.slot === TT))
      }
      onReopened(TT) {
        let [, wT, , NT] = TT;
        const dT = wT.map(Iw).find((TT => TT.WY && TT.ready)),
          yT = NT.findIndex((TT => {
            let [, wT] = TT;
            return wT > 0
          }));
        void 0 === dT && -1 !== yT || (this.tab = "orders"), void 0 !== dT && (this.selectedSlot = dT.slot), -1 === yT || this.selectedWood < NT.length && NT[this.selectedWood][1] > 0 || (this.selectedWood = yT), this.line = Cw
      }
      getBoardView() {
        const [, TT, wT, NT, dT] = this.board;
        let yT = {
          open: !0,
          orders: TT.map(Iw),
          tracked: wT,
          sellLines: NT,
          level: dT,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const rT of this.commands.getPending()) yT = tw(yT, rT);
        return yT
      }
      queue(TT) {
        this.commands.push(TT), this.set(this.getBoardView())
      }
    }
    var wN = NT(1734),
      NN = NT(2541);

    function dN(TT) {
      let {
        amount: wT,
        fullAmount: NT = wT,
        item: dT = rw,
        held: yT,
        inTile: rT = !1,
        iconRef: xT
      } = TT;
      return (0, uT.jsx)(wN.e, {
        delayShow: 200,
        hoverOnly: rT,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, uT.jsx)(yN, {
          item: dT,
          amount: wT,
          held: yT
        }),
        children: (0, uT.jsxs)("span", {
          className: BT()("GreenvilleBoardChip", {
            Short: void 0 !== yT && yT < wT
          }),
          children: [(0, uT.jsx)("span", {
            ref: xT,
            className: "GreenvilleBoardChipIcon",
            children: (0, uT.jsx)(gw, {
              item: dT
            })
          }), NT > wT && (0, uT.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: NT.toLocaleString()
          }), wT.toLocaleString()]
        })
      })
    }

    function yN(TT) {
      let {
        item: wT,
        amount: NT,
        held: dT
      } = TT;
      const {
        t: yT
      } = (0, iT.G)(), rT = (0, NN.i)("itemInfo", (TT => TT[wT]));
      return (0, uT.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, uT.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, uT.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, uT.jsx)(gw, {
              item: wT
            })
          }), (0, uT.jsx)(bw, {
            item: wT,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === rT || void 0 === rT ? void 0 : rT.description) && (0, uT.jsx)(Uw.d, {
          text: rT.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== dT && (0, uT.jsxs)("div", {
          className: BT()("GreenvilleChipTooltipHeld", {
            Short: dT < NT
          }),
          children: [(0, uT.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: yT("greenvilleGame:boardYouHave")
          }), (0, uT.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: dT.toLocaleString()
            }), ` / ${NT.toLocaleString()}`]
          }), (0, uT.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, uT.jsx)("span", {
              style: {
                width: (NT > 0 ? 100 * Math.min(1, dT / NT) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function rN(TT) {
      let {
        children: wT
      } = TT;
      const NT = (0, yT.useRef)(null);
      (0, dw.i)(yw, NT);
      const dT = (0, dw.l)(yw, xw());
      return (0, uT.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [wT, (0, uT.jsx)(dN, {
          amount: dT,
          iconRef: NT
        })]
      })
    }

    function xN(TT, wT, NT) {
      const dT = (0, yT.useRef)({
          slot: TT,
          WY: wT
        }),
        rT = (0, yT.useRef)(-1 / 0);
      return (0, yT.useLayoutEffect)((() => {
        dT.current.slot === TT && dT.current.WY && !wT && (rT.current = performance.now()), dT.current = {
          slot: TT,
          WY: wT
        }
      }), [TT, wT]), () => {
        performance.now() - rT.current >= 500 && NT(TT)
      }
    }
    const YN = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function GN(TT, wT) {
      return TT.WY ? TT.ready ? "Ready" : TT.slot === wT ? "Tracking" : "Accepted" : "New"
    }

    function oN(TT) {
      let {
        state: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)();
      return (0, uT.jsx)("span", {
        className: BT()("GreenvilleBoardBadge GreenvilleLumberState", wT, {
          Muted: "Accepted" === wT
        }),
        children: NT(`greenvilleGame:${YN[wT]}`)
      })
    }

    function VN(TT) {
      let {
        order: wT
      } = TT;
      return (0, uT.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: wT.items.map((TT => {
          let [wT, NT, dT] = TT;
          const yT = dT >= NT;
          return (0, uT.jsxs)("span", {
            className: BT()("GreenvilleLumberNeed", {
              Met: yT
            }),
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, uT.jsx)(gw, {
                item: wT
              })
            }), (0, uT.jsx)(bw, {
              item: wT,
              className: "GreenvilleLumberNeedName"
            }), (0, uT.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(dT, NT).toLocaleString(), "/", NT.toLocaleString()]
            }), (0, uT.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: yT && "\u2713"
            })]
          }, wT)
        }))
      })
    }

    function hN(TT) {
      let {
        order: wT,
        inTile: NT = !1
      } = TT;
      const {
        t: dT
      } = (0, iT.G)();
      return (0, uT.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, uT.jsx)(dN, {
          amount: wT.gold,
          inTile: NT
        }), (0, uT.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: dT("greenvilleGame:boardExpGain", {
            exp: wT.exp
          })
        })]
      })
    }

    function mN(TT) {
      let {
        view: wT,
        order: NT,
        controller: dT
      } = TT;
      const {
        t: yT
      } = (0, iT.G)(), {
        slot: rT,
        items: xT,
        WY: YT,
        ready: GT
      } = NT, oT = xN(rT, YT, dT.accept), VT = xT.reduce(((TT, wT) => {
        let [, NT, dT] = wT;
        return TT + Math.max(0, NT - dT)
      }), 0);
      return (0, uT.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!YT && (0, uT.jsx)(fw.f, {
          onClick: oT,
          children: yT("greenvilleGame:lumberBoardAccept")
        }), YT && (0, uT.jsx)(fw.m, {
          disabled: !GT,
          loading: wT.delivering.includes(rT),
          onClick: () => {
            dT.deliver(rT)
          },
          children: yT("greenvilleGame:lumberBoardDeliver")
        }), YT && !GT && (0, uT.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: yT("greenvilleGame:lumberBoardDeliverMissing", {
            count: VT
          })
        }), YT && rT !== wT.tracked && (0, uT.jsx)(fw.W, {
          onClick: () => {
            dT.track(rT)
          },
          children: yT("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function WN(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), yT = wT.orders[wT.selectedSlot], rT = GN(yT, wT.tracked), xT = yT.WY && yT.slot === wT.tracked;
      return (0, uT.jsxs)(Kw, {
        icon: (0, uT.jsx)(gw, {
          item: yT.items[0][0]
        }),
        name: dT(`greenvilleGame:${yT.titleKey}`),
        badges: (0, uT.jsxs)(uT.Fragment, {
          children: [(0, uT.jsx)(oN, {
            state: rT
          }), xT && "Ready" === rT && (0, uT.jsx)(oN, {
            state: "Tracking"
          })]
        }),
        children: [(0, uT.jsx)(VN, {
          order: yT
        }), (0, uT.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:lumberBoardReward")
            }), (0, uT.jsx)("dd", {
              children: (0, uT.jsx)(hN, {
                order: yT
              })
            })]
          })
        }), (0, uT.jsx)(mN, {
          view: wT,
          order: yT,
          controller: NT
        })]
      })
    }

    function BN(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)();
      return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)(Ew, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: wT.orders.map((TT => {
            const yT = GN(TT, wT.tracked);
            return (0, uT.jsxs)(iw, {
              icon: (0, uT.jsx)(gw, {
                item: TT.items[0][0]
              }),
              name: dT(`greenvilleGame:${TT.titleKey}`),
              selected: TT.slot === wT.selectedSlot,
              className: BT()("GreenvilleLumberTicket", yT),
              onSelect: () => {
                NT.selectOrder(TT.slot)
              },
              children: [(0, uT.jsx)(oN, {
                state: yT
              }), (0, uT.jsx)(VN, {
                order: TT
              }), (0, uT.jsx)(hN, {
                order: TT,
                inTile: !0
              })]
            }, TT.slot)
          }))
        }), (0, uT.jsx)(WN, {
          view: wT,
          controller: NT
        })]
      })
    }

    function FN(TT) {
      let {
        item: wT
      } = TT;
      return (0, uT.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, uT.jsx)(gw, {
          item: wT
        })
      })
    }

    function RN(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), [yT, rT, xT] = wT.sellLines[wT.selectedWood], YT = function(TT, wT) {
        let NT = 0,
          dT = 0;
        for (const yT of TT.orders)
          if (yT.WY)
            for (const [TT, rT, xT] of yT.items) TT === wT && (NT += rT, dT = xT);
        return Math.min(NT, dT)
      }(wT, yT), GT = wT.sellLines.some((TT => {
        let [, wT] = TT;
        return wT > 0
      }));
      return (0, uT.jsxs)(Kw, {
        icon: (0, uT.jsx)(FN, {
          item: yT
        }),
        name: (0, uT.jsx)(bw, {
          item: yT
        }),
        badges: rT > 0 && (0, uT.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: dT("greenvilleGame:lumberBoardSellHeld", {
            count: rT
          })
        }),
        children: [(0, uT.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:boardYouHave")
            }), (0, uT.jsx)("dd", {
              children: (YT + rT).toLocaleString()
            })]
          }), (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:lumberBoardSellKept")
            }), (0, uT.jsx)("dd", {
              children: YT.toLocaleString()
            })]
          }), (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:lumberBoardSellSpare")
            }), (0, uT.jsx)("dd", {
              className: BT()("GreenvilleLumberSpare", {
                None: 0 === rT
              }),
              children: rT.toLocaleString()
            })]
          }), (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:lumberBoardSellEach")
            }), (0, uT.jsx)("dd", {
              children: (0, uT.jsx)(dN, {
                amount: xT
              })
            })]
          })]
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, uT.jsxs)(fw.m, {
            disabled: 0 === rT,
            onClick: () => {
              NT.sell(yT)
            },
            children: [rT > 0 && dT("greenvilleGame:lumberBoardSell", {
              count: rT
            }), 0 === rT && dT(YT > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, uT.jsx)(fw.f, {
            disabled: !GT,
            onClick: () => {
              NT.sell(null)
            },
            children: dT("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function SN(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)();
      return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)(Ew, {
          className: "GreenvilleLumberWoodPile",
          children: wT.sellLines.map(((TT, yT) => {
            let [rT, xT, YT] = TT;
            return (0, uT.jsxs)(iw, {
              icon: (0, uT.jsx)(FN, {
                item: rT
              }),
              name: (0, uT.jsx)(bw, {
                item: rT
              }),
              selected: yT === wT.selectedWood,
              className: BT()("GreenvilleLumberWood", {
                Spare: xT > 0
              }),
              onSelect: () => {
                NT.selectWood(yT)
              },
              children: [xT > 0 && (0, uT.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: dT("greenvilleGame:lumberBoardSellHeld", {
                  count: xT
                })
              }), (0, uT.jsx)(dN, {
                amount: YT,
                inTile: !0
              })]
            }, rT)
          }))
        }), (0, uT.jsx)(RN, {
          view: wT,
          controller: NT
        })]
      })
    }

    function AN(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, AT.j)(Qw, wT.getView()),
        {
          t: dT
        } = (0, iT.G)(),
        yT = function(TT) {
          const {
            t: wT
          } = (0, iT.G)();
          return "delivered" === TT.kind ? wT("greenvilleGame:lumberTimbertoothThanks", {
            order: wT(`greenvilleGame:${TT.titleKey}`)
          }) : "bought" === TT.kind ? wT("greenvilleGame:lumberTimbertoothBought", {
            count: TT.count
          }) : wT("greenvilleGame:lumberBoardIntro")
        }(NT.line);
      if (0 === NT.orders.length) return null;
      const rT = NT.orders.filter((TT => TT.WY && TT.ready)).length,
        xT = NT.sellLines.reduce(((TT, wT) => {
          let [, NT] = wT;
          return TT + NT
        }), 0);
      return (0, uT.jsxs)(ew, {
        open: NT.open,
        onDismiss: wT.dismiss,
        title: dT("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, uT.jsx)(rN, {
          children: (0, uT.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: dT("greenvilleGame:lumberBoardLevel", {
              level: NT.level
            })
          })
        }),
        tabs: (0, uT.jsx)(Lw, {
          tabs: [{
            id: "orders",
            label: dT("greenvilleGame:lumberBoardOrders"),
            badge: rT > 0 && (0, uT.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: dT("greenvilleGame:lumberBoardReadyCount", {
                count: rT
              })
            })
          }, {
            id: "sell",
            label: dT("greenvilleGame:lumberBoardSellHeading"),
            badge: xT > 0 && (0, uT.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: dT("greenvilleGame:lumberBoardSellHeld", {
                count: xT
              })
            })
          }],
          selected: NT.tab,
          onSelect: wT.selectTab
        }),
        status: {
          speaker: dT("greenvilleGame:lumberTimbertoothName"),
          line: yT
        },
        children: ["orders" === NT.tab && (0, uT.jsx)(BN, {
          view: NT,
          controller: wT
        }), "sell" === NT.tab && (0, uT.jsx)(SN, {
          view: NT,
          controller: wT
        })]
      })
    }

    function DN(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(Hw, null);
      const {
        t: NT
      } = (0, iT.G)(), dT = wT.getTracker();
      return null === dT ? null : (0, uT.jsxs)(Nw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, uT.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: NT(`greenvilleGame:${dT.titleKey}`)
        }), (0, uT.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: dT.items.map((TT => {
            let [wT, NT, dT] = TT;
            return (0, uT.jsxs)("li", {
              className: BT()("GreenvilleTrackerRow", {
                Done: dT >= NT
              }),
              children: [(0, uT.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, uT.jsx)(RT.b, {
                  itemName: wT,
                  amount: 0
                })
              }), (0, uT.jsx)(bw, {
                item: wT,
                className: "GreenvilleTrackerLabel"
              }), (0, uT.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(dT, NT), "/", NT]
              })]
            }, wT)
          }))
        }), dT.ready && (0, uT.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: NT("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const MN = "greenvilleOreBuyerView",
      uN = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class fN extends Sw {
      constructor(TT, wT, NT) {
        super(uN, TT, wT), this.sales = void 0, this.serverLines = [], this.select = TT => {
          this.set({
            ...this.getView(),
            selected: TT
          })
        }, this.sell = TT => {
          this.getView().lines.some((wT => {
            let [NT, , , dT] = wT;
            return dT > 0 && (null === TT || TT === NT)
          })) && (this.sales.push(TT), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const TT = this.getView();
          TT.open && this.set({
            ...TT,
            lines: this.getLines()
          })
        }, this.sales = new Fw(NT, this.onAnswersTimedOut)
      }
      Qh(TT) {
        if ("close" !== TT[0]) {
          const [, wT, NT] = TT, dT = "open" === TT[0] ? TT[3] : null;
          null !== dT && this.sales.takeAnswer(dT);
          const yT = this.getView();
          if ((null !== dT || "refresh" === TT[0]) && !yT.open) return;
          this.serverLines = wT;
          const rT = wT.findIndex((TT => TT[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: yT.open ? yT.selected : Math.max(0, rT),
            level: NT
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const TT = this.sales.getPending();
        return this.serverLines.map((wT => {
          const [NT, dT, yT, , rT] = wT;
          return TT.some((TT => null === TT || TT === NT)) ? [NT, dT, yT, 0, rT] : wT
        }))
      }
    }

    function kN(TT) {
      let {
        line: wT,
        level: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), [, , yT, rT, xT] = wT;
      return (0, uT.jsxs)(uT.Fragment, {
        children: [rT > 0 && (0, uT.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: dT("greenvilleGame:oreBuyerHeld", {
            count: rT
          })
        }), yT > NT && (0, uT.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, uT.jsx)(uw.d, {
            name: "lock"
          }), dT("greenvilleGame:boardLevelBadge", {
            level: yT
          })]
        }), yT <= NT && xT && (0, uT.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: dT("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function XN(TT) {
      let {
        line: wT
      } = TT;
      return (0, uT.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, uT.jsx)(gw, {
          item: wT[0]
        })
      })
    }

    function UN(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), yT = wT.lines[wT.selected], [rT, xT, YT, GT, oT] = yT, VT = YT > wT.level, hT = wT.lines.some((TT => TT[3] > 0));
      return (0, uT.jsxs)(Kw, {
        icon: (0, uT.jsx)(XN, {
          line: yT
        }),
        name: (0, uT.jsx)(bw, {
          item: rT
        }),
        badges: (0, uT.jsx)(kN, {
          line: yT,
          level: wT.level
        }),
        children: [(0, uT.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:boardYouHave")
            }), (0, uT.jsx)("dd", {
              className: BT()("GreenvilleOreHeld", {
                None: 0 === GT
              }),
              children: GT.toLocaleString()
            })]
          }), (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:oreBuyerPriceEach")
            }), (0, uT.jsx)("dd", {
              children: (0, uT.jsx)(dN, {
                amount: xT
              })
            })]
          })]
        }), oT && (0, uT.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: dT("greenvilleGame:oreBuyerLegendary")
        }), VT && (0, uT.jsxs)(uT.Fragment, {
          children: [(0, uT.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: dT("greenvilleGame:oreBuyerLocked", {
              level: YT
            })
          }), (0, uT.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: dT("greenvilleGame:oreBuyerTip")
          })]
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, uT.jsxs)(fw.m, {
            disabled: 0 === GT,
            onClick: () => {
              NT.sell(rT)
            },
            children: [GT > 0 && dT("greenvilleGame:oreBuyerSell", {
              count: GT
            }), 0 === GT && dT("greenvilleGame:oreBuyerSellNone")]
          }), (0, uT.jsx)(fw.f, {
            disabled: !hT,
            onClick: () => {
              NT.sell(null)
            },
            children: dT("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function lN(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, AT.j)(MN, wT.getView()),
        {
          t: dT
        } = (0, iT.G)();
      return 0 === NT.lines.length ? null : (0, uT.jsxs)(ew, {
        open: NT.open,
        onDismiss: wT.dismiss,
        title: dT("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, uT.jsx)(rN, {
          children: (0, uT.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: dT("greenvilleGame:oreBuyerLevel", {
              level: NT.level
            })
          })
        }),
        status: {
          speaker: dT("greenvilleGame:oreBuyerName"),
          line: dT("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, uT.jsx)(Ew, {
          roomy: !0,
          children: NT.lines.map(((TT, dT) => {
            const [yT, rT, xT, YT, GT] = TT;
            return (0, uT.jsxs)(iw, {
              icon: (0, uT.jsx)(XN, {
                line: TT
              }),
              name: (0, uT.jsx)(bw, {
                item: yT
              }),
              selected: dT === NT.selected,
              locked: xT > NT.level && 0 === YT,
              className: BT()("GreenvilleOreTile", {
                Legendary: GT
              }),
              onSelect: () => {
                wT.select(dT)
              },
              children: [(0, uT.jsx)(kN, {
                line: TT,
                level: NT.level
              }), (0, uT.jsx)(dN, {
                amount: rT,
                inTile: !0
              })]
            }, yT)
          }))
        }), (0, uT.jsx)(UN, {
          view: NT,
          controller: wT
        })]
      })
    }
    const bN = {
      kind: "greet"
    };

    function gN(TT) {
      return TT.every((TT => {
        let [, , wT, NT] = TT;
        return NT >= wT
      }))
    }

    function eN(TT) {
      let [wT, NT, dT, yT, rT, xT] = TT;
      return {
        slot: wT,
        nameKey: NT,
        needs: dT,
        exp: yT,
        gold: rT,
        WY: xT,
        ready: gN(dT)
      }
    }

    function LN(TT, wT) {
      let [, , NT, dT] = TT;
      return wT ? NT : NT - dT
    }

    function EN(TT, wT) {
      let [NT, dT] = TT;
      return NT === wT.item && null !== dT === wT.golden
    }

    function iN(TT, wT) {
      return (wT.golden ? TT.goldenLines : TT.sellLines).find((TT => EN(TT, wT)))
    }

    function cN(TT, wT) {
      return "sell" === wT.action ? PN(function(TT, wT, NT) {
        const dT = TT => {
          if (null !== wT && !EN(TT, wT)) return TT;
          const [dT, yT, rT, xT, YT] = TT;
          return [dT, yT, rT - LN(TT, NT), NT ? 0 : xT, YT]
        };
        return {
          ...TT,
          sellLines: TT.sellLines.map(dT),
          goldenLines: KN(TT.goldenLines.map(dT))
        }
      }(TT, wT.kind, wT.all)) : "accept" === wT.action ? function(TT, wT) {
        var NT;
        const {
          needs: dT
        } = TT.orders[wT], yT = TT => {
          const [wT, NT, yT, rT, xT] = TT, YT = jN(dT, TT);
          return YT ? [wT, NT, yT, Math.min(yT, rT + YT[2]), xT] : TT
        };
        return {
          ...TT,
          tracked: null !== (NT = TT.tracked) && void 0 !== NT ? NT : wT,
          orders: TT.orders.map((TT => TT.slot === wT ? {
            ...TT,
            WY: !0
          } : TT)),
          sellLines: TT.sellLines.map(yT),
          goldenLines: TT.goldenLines.map(yT)
        }
      }(TT, wT.slot) : "track" === wT.action ? {
        ...TT,
        tracked: wT.slot
      } : PN(function(TT, wT) {
        const {
          needs: NT
        } = TT.orders[wT], dT = TT => {
          const [wT, dT, yT, rT, xT] = TT, YT = jN(NT, TT);
          return YT ? [wT, dT, yT - YT[2], rT - YT[2], xT] : TT
        };
        return {
          ...TT,
          sellLines: TT.sellLines.map(dT),
          goldenLines: KN(TT.goldenLines.map(dT)),
          delivering: [...TT.delivering, wT]
        }
      }(TT, wT.slot))
    }

    function KN(TT) {
      return TT.filter((TT => {
        let [, , wT] = TT;
        return wT > 0
      }))
    }

    function jN(TT, wT) {
      let [NT, dT] = wT;
      return TT.find((TT => {
        let [wT, yT] = TT;
        return wT === NT && yT === dT
      }))
    }

    function PN(TT) {
      const wT = (wT, NT) => {
          const dT = (null === NT ? TT.sellLines : TT.goldenLines).find((TT => {
            let [NT] = TT;
            return NT === wT
          }));
          return dT ? dT[2] : 0
        },
        NT = TT.orders.map((NT => {
          if (TT.delivering.includes(NT.slot)) return NT;
          const dT = NT.needs.map((TT => {
            let [NT, dT, yT] = TT;
            return [NT, dT, yT, wT(NT, dT)]
          }));
          return {
            ...NT,
            needs: dT,
            ready: gN(dT)
          }
        }));
      return {
        ...TT,
        orders: NT
      }
    }

    function qN(TT) {
      let [, , , wT, NT] = TT;
      return [...wT, ...NT].reduce(((TT, wT) => {
        let [, , NT] = wT;
        return TT + NT
      }), 0)
    }
    const zN = "greenvilleFarmBoardView",
      sN = "greenvilleFarmTrackerView",
      aN = {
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
        line: bN
      };
    class pN extends Sw {
      constructor(TT, wT, NT, dT) {
        super(aN, TT, NT), this.publishTracker = wT, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = bN, this.selectTab = TT => {
          this.tab = TT, this.set(this.getBoardView())
        }, this.selectOrder = TT => {
          this.selectedOrder = TT, this.set(this.getBoardView())
        }, this.selectProduce = TT => {
          this.selectedProduce = TT, this.set(this.getBoardView())
        }, this.accept = TT => {
          this.getView().orders[TT].WY || this.queue({
            action: "accept",
            slot: TT
          })
        }, this.track = TT => {
          const wT = this.getView();
          wT.tracked !== TT && wT.orders[TT].WY && this.queue({
            action: "track",
            slot: TT
          })
        }, this.deliver = TT => {
          const wT = this.getView(),
            NT = wT.orders[TT];
          NT.WY && NT.ready && !wT.delivering.includes(TT) && this.queue({
            action: "deliver",
            slot: TT
          })
        }, this.sell = (TT, wT) => {
          this.queueSale({
            item: TT,
            golden: wT
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Fw(((TT, wT) => {
          dT(function(TT, wT) {
            return "sell" !== TT.action ? {
              farmAction: TT.action,
              farmSlot: TT.slot,
              greenvilleFarmRequestId: wT
            } : TT.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: wT
            } : null === TT.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: wT
            } : {
              farmAction: TT.kind.golden ? "sellGolden" : "sell",
              farmSellItem: TT.kind.item,
              greenvilleFarmRequestId: wT
            }
          }(TT, wT))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Qh(TT) {
        if ("open" === TT[0]) {
          const NT = TT[7],
            dT = null === NT ? null : this.commands.takeAnswer(NT),
            yT = !this.getView().open;
          if (null !== NT && yT) return;
          const rT = this.board;
          if (this.board = TT, yT) this.onReopened();
          else if (null !== dT) {
            var wT;
            this.line = null !== (wT = function(TT, wT, NT) {
              const dT = NT[6] - wT[6];
              if (dT <= 0) return null;
              if ("deliver" === TT.action) return {
                kind: "delivered",
                nameKey: wT[1][TT.slot][1],
                gold: dT
              };
              const yT = qN(wT) - qN(NT);
              return "sell" === TT.action && yT > 0 ? {
                kind: "sold",
                count: yT,
                gold: dT
              } : null
            }(dT, rT, TT)) && void 0 !== wT ? wT : this.line
          }
          this.show(this.settleView())
        } else "close" === TT[0] ? this.close() : (this.tracker = null === TT[1] ? null : eN(TT[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = bN;
        const TT = this.toView(this.board).orders.find((TT => TT.WY && TT.ready));
        TT && (this.tab = "orders", this.selectedOrder = TT.slot)
      }
      queueSale(TT, wT) {
        const {
          sellLines: NT,
          goldenLines: dT
        } = this.getView();
        [...NT, ...dT].some((NT => LN(NT, wT) > 0 && (null === TT || EN(NT, TT)))) && this.queue({
          action: "sell",
          kind: TT,
          all: wT
        })
      }
      toView(TT) {
        let [, wT, NT, dT, yT, rT] = TT;
        return {
          open: !0,
          orders: wT.map(eN),
          tracked: NT,
          sellLines: dT,
          goldenLines: yT,
          level: rT,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let TT = this.toView(this.board);
        for (const wT of this.commands.getPending()) TT = cN(TT, wT);
        return {
          ...TT,
          selectedProduce: this.pickProduce(TT)
        }
      }
      settleView() {
        const TT = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = TT.selectedProduce), TT
      }
      pickProduce(TT) {
        var wT, NT;
        const dT = this.selectedProduce;
        if (dT && iN(TT, dT)) return dT;
        if (dT) return {
          item: dT.item,
          golden: !1
        };
        const [yT, rT] = null !== (wT = null !== (NT = TT.goldenLines[0]) && void 0 !== NT ? NT : TT.sellLines.find((TT => {
          let [, , wT] = TT;
          return wT > 0
        }))) && void 0 !== wT ? wT : TT.sellLines[0];
        return {
          item: yT,
          golden: null !== rT
        }
      }
      queue(TT) {
        this.commands.push(TT), this.set(this.getBoardView())
      }
    }
    var nN = NT(1844);

    function vN() {
      const TT = (0, yT.useRef)(null);
      return (0, nN.e)(TT), (0, uT.jsx)("span", {
        ref: TT,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function JN(TT) {
      let {
        item: wT,
        golden: NT
      } = TT;
      return (0, uT.jsx)("span", {
        className: BT()("GreenvilleFarmProduce", {
          Golden: NT
        }),
        children: (0, uT.jsx)(gw, {
          item: wT
        })
      })
    }

    function ON(TT) {
      let {
        item: wT,
        goldenNameKey: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)();
      return null !== NT ? (0, uT.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: dT(NT)
      }) : (0, uT.jsx)(bw, {
        item: wT
      })
    }
    const CN = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function ZN(TT, wT) {
      return TT.WY ? TT.ready ? "Ready" : wT ? "Tracking" : "Accepted" : "New"
    }

    function IN(TT) {
      return TT.needs.some((TT => {
        let [, wT] = TT;
        return null !== wT
      }))
    }

    function tN(TT) {
      let {
        order: wT
      } = TT;
      const [NT, dT] = wT.needs[0];
      return (0, uT.jsx)(JN, {
        item: NT,
        golden: null !== dT
      })
    }

    function QN(TT) {
      let {
        state: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)();
      return (0, uT.jsx)("span", {
        className: BT()("GreenvilleBoardBadge GreenvilleFarmState", wT),
        children: NT(CN[wT])
      })
    }

    function HN(TT) {
      let {
        needs: wT
      } = TT;
      return (0, uT.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: wT.map((TT => {
          let [wT, NT, dT, yT] = TT;
          const rT = yT >= dT;
          return (0, uT.jsxs)("span", {
            className: BT()("GreenvilleFarmNeed", {
              Met: rT,
              Golden: null !== NT
            }),
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, uT.jsx)(JN, {
                item: wT,
                golden: null !== NT
              })
            }), (0, uT.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, uT.jsx)(ON, {
                item: wT,
                goldenNameKey: NT
              })
            }), (0, uT.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [rT && "\u2713 ", Math.min(yT, dT), "/", dT]
            })]
          }, `${wT}|${NT}`)
        }))
      })
    }

    function Td(TT) {
      let {
        order: wT,
        inTile: NT = !1
      } = TT;
      const {
        t: dT
      } = (0, iT.G)();
      return (0, uT.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, uT.jsx)(dN, {
          amount: wT.gold,
          inTile: NT
        }), (0, uT.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: dT("greenvilleGame:boardExpGain", {
            exp: wT.exp
          })
        })]
      })
    }

    function wd(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), yT = wT.orders[wT.selectedOrder], {
        slot: rT,
        nameKey: xT,
        needs: YT,
        WY: GT,
        ready: oT
      } = yT, VT = rT === wT.tracked, hT = xN(rT, GT, NT.accept), mT = YT.reduce(((TT, wT) => {
        let [, , NT, dT] = wT;
        return TT + Math.max(0, NT - dT)
      }), 0);
      return (0, uT.jsxs)(Kw, {
        icon: (0, uT.jsx)(tN, {
          order: yT
        }),
        name: dT(xT),
        badges: (0, uT.jsxs)(uT.Fragment, {
          children: [(0, uT.jsx)(QN, {
            state: ZN(yT, VT)
          }), IN(yT) && (0, uT.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: dT("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, uT.jsx)(HN, {
          needs: YT
        }), (0, uT.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:farmBoardReward")
            }), (0, uT.jsx)("dd", {
              children: (0, uT.jsx)(Td, {
                order: yT
              })
            })]
          })
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!GT && (0, uT.jsx)(fw.f, {
            onClick: hT,
            children: dT("greenvilleGame:farmOrderAccept")
          }), GT && VT && (0, uT.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, uT.jsx)(uw.d, {
              name: "crosshairs"
            }), dT("greenvilleGame:farmOrderTracking")]
          }), GT && !VT && (0, uT.jsx)(fw.W, {
            onClick: () => {
              NT.track(rT)
            },
            children: dT("greenvilleGame:farmOrderTrack")
          }), GT && (0, uT.jsx)(fw.m, {
            disabled: !oT,
            loading: wT.delivering.includes(rT),
            onClick: () => {
              NT.deliver(rT)
            },
            children: dT("greenvilleGame:farmOrderDeliver")
          }), GT && !oT && (0, uT.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: dT("greenvilleGame:farmBoardMissing", {
              count: mT
            })
          })]
        })]
      })
    }

    function Nd(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)();
      return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)(Ew, {
          roomy: !0,
          children: wT.orders.map((TT => (0, uT.jsxs)(iw, {
            icon: (0, uT.jsx)(tN, {
              order: TT
            }),
            name: dT(TT.nameKey),
            selected: TT.slot === wT.selectedOrder,
            className: BT()("GreenvilleFarmBasket", {
              WantsGolden: IN(TT)
            }),
            onSelect: () => {
              NT.selectOrder(TT.slot)
            },
            children: [(0, uT.jsx)(QN, {
              state: ZN(TT, TT.slot === wT.tracked)
            }), (0, uT.jsx)(HN, {
              needs: TT.needs
            }), (0, uT.jsx)(Td, {
              order: TT,
              inTile: !0
            })]
          }, TT.slot)))
        }), (0, uT.jsx)(wd, {
          view: wT,
          controller: NT
        })]
      })
    }

    function dd(TT) {
      let {
        line: wT,
        selected: NT,
        onSelect: dT
      } = TT;
      const [yT, rT, xT, , YT] = wT, GT = null !== rT;
      return (0, uT.jsxs)(iw, {
        icon: (0, uT.jsx)(JN, {
          item: yT,
          golden: GT
        }),
        name: (0, uT.jsx)(ON, {
          item: yT,
          goldenNameKey: rT
        }),
        selected: NT,
        className: BT()("GreenvilleFarmCrate", {
          Golden: GT,
          Empty: 0 === xT
        }),
        onSelect: dT,
        children: [GT && (0, uT.jsx)(vN, {}), xT > 0 && (0, uT.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", xT]
        }), (0, uT.jsx)(dN, {
          amount: YT,
          inTile: !0
        })]
      })
    }

    function yd(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), yT = [...wT.sellLines, ...wT.goldenLines], rT = yT.some((TT => LN(TT, !1) > 0)), xT = yT.some((TT => LN(TT, !0) > 0));
      return (0, uT.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, uT.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: dT("greenvilleGame:farmBoardPrices")
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, uT.jsx)(fw.f, {
            disabled: !rT,
            onClick: NT.sellSpare,
            children: dT("greenvilleGame:farmStallSellSurplus")
          }), (0, uT.jsx)(fw.Q, {
            disabled: !xT,
            onClick: NT.sellAll,
            children: dT("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function rd(TT) {
      let {
        line: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), [yT, rT, xT, YT, GT] = wT, oT = null !== rT, VT = LN(wT, !1);
      return (0, uT.jsxs)(Kw, {
        icon: (0, uT.jsx)(JN, {
          item: yT,
          golden: oT
        }),
        name: (0, uT.jsx)(ON, {
          item: yT,
          goldenNameKey: rT
        }),
        badges: oT && (0, uT.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: dT("greenvilleGame:farmBoardGolden")
        }),
        children: [oT && (0, uT.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: dT("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, uT.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:boardYouHave")
            }), (0, uT.jsx)("dd", {
              children: xT
            })]
          }), YT > 0 && (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:farmBoardKept")
            }), (0, uT.jsx)("dd", {
              children: YT
            })]
          }), (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:farmBoardSpare")
            }), (0, uT.jsx)("dd", {
              children: VT
            })]
          }), (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: dT("greenvilleGame:farmBoardPriceEach")
            }), (0, uT.jsx)("dd", {
              children: (0, uT.jsx)(dN, {
                amount: GT
              })
            })]
          })]
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [VT > 0 && (0, uT.jsx)(fw.m, {
            onClick: () => {
              NT.sell(yT, oT)
            },
            children: dT("greenvilleGame:farmBoardSell", {
              count: VT
            })
          }), 0 === xT && (0, uT.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: dT("greenvilleGame:farmStallNothing")
          }), xT > 0 && 0 === VT && (0, uT.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: dT("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function xd(TT) {
      let {
        view: wT,
        produce: NT,
        controller: dT
      } = TT;
      const {
        t: yT
      } = (0, iT.G)(), rT = TT => {
        const [wT, yT] = TT;
        return (0, uT.jsx)(dd, {
          line: TT,
          selected: EN(TT, NT),
          onSelect: () => {
            dT.selectProduce({
              item: wT,
              golden: null !== yT
            })
          }
        }, `${wT}|${null!==yT}`)
      };
      return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsxs)(Ew, {
          children: [(0, uT.jsx)(yd, {
            view: wT,
            controller: dT
          }), wT.goldenLines.length > 0 && (0, uT.jsxs)(uT.Fragment, {
            children: [(0, uT.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: yT("greenvilleGame:farmBoardGoldenCrops")
            }), wT.goldenLines.map(rT), (0, uT.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), wT.sellLines.map(rT)]
        }), (0, uT.jsx)(rd, {
          line: iN(wT, NT),
          controller: dT
        })]
      })
    }

    function Yd(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, AT.j)(zN, wT.getView()),
        {
          t: dT
        } = (0, iT.G)(),
        yT = function(TT) {
          const {
            t: wT
          } = (0, iT.G)();
          return "delivered" === TT.kind ? wT("greenvilleGame:tillieDelivered", {
            order: wT(TT.nameKey),
            gold: TT.gold
          }) : "sold" === TT.kind ? wT("greenvilleGame:tillieSold", {
            count: TT.count,
            gold: TT.gold
          }) : wT("greenvilleGame:tillieGreet")
        }(NT.line),
        rT = NT.selectedProduce;
      if (null === rT) return null;
      const xT = function(TT) {
        return TT.orders.filter((TT => TT.WY && TT.ready)).length
      }(NT);
      return (0, uT.jsxs)(ew, {
        open: NT.open,
        onDismiss: wT.dismiss,
        title: dT("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, uT.jsx)(rN, {
          children: (0, uT.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: dT("greenvilleGame:farmBoardLevel", {
              level: NT.level
            })
          })
        }),
        tabs: (0, uT.jsx)(Lw, {
          tabs: [{
            id: "orders",
            label: dT("greenvilleGame:farmBoardOrdersTab"),
            badge: xT > 0 && (0, uT.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: dT("greenvilleGame:farmBoardReadyCount", {
                count: xT
              })
            })
          }, {
            id: "stall",
            label: dT("greenvilleGame:farmBoardStallTab")
          }],
          selected: NT.tab,
          onSelect: wT.selectTab
        }),
        status: {
          speaker: dT("greenvilleGame:farmTillieName"),
          line: yT
        },
        children: ["orders" === NT.tab && (0, uT.jsx)(Nd, {
          view: NT,
          controller: wT
        }), "stall" === NT.tab && (0, uT.jsx)(xd, {
          view: NT,
          produce: rT,
          controller: wT
        })]
      })
    }
    var Gd = NT(64247);

    function od(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(sN, null);
      const {
        t: NT
      } = (0, iT.G)(), dT = wT.getTracker();
      return null === dT ? null : (0, uT.jsxs)(Nw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, uT.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: NT(dT.nameKey)
        }), (0, uT.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: dT.needs.map((TT => {
            let [wT, dT, yT, rT] = TT;
            return (0, uT.jsxs)("li", {
              className: BT()("GreenvilleTrackerRow", {
                Done: rT >= yT,
                Golden: null !== dT
              }),
              children: [(0, uT.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, uT.jsx)(RT.b, {
                  itemName: wT,
                  amount: 0
                })
              }), (0, uT.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === dT ? (0, Gd.g)(NT, wT) : NT(dT)
              }), (0, uT.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(rT, yT), "/", yT]
              })]
            }, `${wT}|${dT}`)
          }))
        }), dT.ready && (0, uT.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: NT("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Vd = "greenvillePlaceView",
      hd = "greenvilleMoodView";
    class md {
      constructor(TT, wT) {
        this.publishPlace = TT, this.publishMood = wT, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Qh(TT) {
        const wT = performance.now();
        switch (TT[0]) {
          case "hudMood": {
            const [, NT, dT, yT, rT, xT, YT] = TT;
            return this.mood = {
              energy: NT,
              earningsPercent: dT,
              breakEvenEnergy: yT,
              restedEndsAt: rT > 0 ? wT + rT : 0,
              adBoosted: xT,
              luckPercent: YT
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [wT, NT, dT] = TT;
            this.place = {
              kind: wT,
              place: NT,
              levels: dT
            };
            break
          }
          case "hudJob": {
            const [wT, NT, dT, yT, rT, xT, YT, GT, oT] = TT;
            this.place = {
              kind: wT,
              place: NT,
              job: dT,
              level: yT,
              expInto: rT,
              expNeeded: xT,
              status: null === YT ? null : Wd(YT),
              next: null === GT ? null : {
                item: GT[0],
                nameKey: GT[1],
                level: GT[2]
              },
              stats: oT.map((TT => {
                let [wT, NT, dT, yT] = TT;
                return {
                  stat: wT,
                  value: NT,
                  max: dT,
                  boosted: yT
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [NT, dT, yT, rT, xT, YT, GT, oT, VT] = TT;
            this.place = {
              kind: NT,
              houseName: dT,
              ownerName: yT,
              isOwner: rT,
              visitorsAllowed: xT,
              pvp: YT,
              parkour: GT,
              runStartedAt: oT < 0 ? null : this.getRunStart(wT - oT),
              bestTimes: VT.map((TT => {
                let [wT, NT] = TT;
                return {
                  playerName: wT,
                  seconds: NT
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [wT, NT, dT] = TT;
            this.place = {
              kind: wT,
              eliminations: NT,
              wins: dT
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(TT) {
        var wT;
        const NT = "hudHome" === (null === (wT = this.place) || void 0 === wT ? void 0 : wT.kind) ? this.place.runStartedAt : null;
        return null !== NT && Math.abs(NT - TT) < 500 ? NT : TT
      }
    }

    function Wd(TT) {
      switch (TT[0]) {
        case "hudTier":
          return {
            kind: TT[0], tierKey: TT[1], locked: TT[2]
          };
        case "hudBay":
          return {
            kind: TT[0], materialKey: TT[1], objectKey: TT[2], percent: TT[3]
          };
        case "hudBayEmpty":
          return {
            kind: TT[0]
          };
        case "hudFarmTier":
          return {
            kind: TT[0], goldenPercent: TT[1]
          }
      }
    }
    var Bd = NT(5936),
      Fd = NT(1332),
      Rd = NT(1134),
      Sd = NT(40089),
      Ad = NT(1487),
      Dd = NT(884);
    const Md = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"d":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      ud = Dd.e.ph,
      fd = 1e3 * ud,
      kd = ud,
      Xd = kd + 2 * ud,
      Ud = 4 * Xd + kd;

    function ld(TT, wT, NT) {
      return wT >= TT.x0 && wT <= TT.x1 && NT >= TT.z0 && NT <= TT.z1
    }
    const bd = Md.d,
      gd = Object.fromEntries(Object.entries(Md.b).map((TT => {
        let [wT, {
          name: NT
        }] = TT;
        return [wT, NT]
      })));

    function ed(TT, wT) {
      return [fd + kd + TT * Xd, fd + kd + wT * Xd]
    }

    function Ld() {
      const TT = [];
      bd.forEach(((wT, NT) => {
        wT.forEach(((wT, dT) => {
          if ("residential" !== wT.kind) return;
          const [yT, rT] = ed(dT, NT);
          for (const [NT, xT, YT] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) TT.push({
            chunk: [yT / ud + NT, 0, rT / ud + xT],
            facing: YT,
            neighbourhood: wT.name
          })
        }))
      }));
      const wT = fd + Ud / 2,
        NT = TT => {
          let {
            chunk: NT
          } = TT;
          return Math.hypot(NT[0] * ud + ud / 2 - wT, NT[2] * ud + ud / 2 - wT)
        };
      return TT.sort(((TT, wT) => NT(TT) - NT(wT)))
    }
    const Ed = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      cd = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Kd(TT, wT) {
      switch (wT) {
        case "quarry":
          return gd.quarry;
        case "demolitionYard":
          return gd.industry;
        case "marketStreet":
          return gd.market;
        case "farm":
          return gd.farm;
        case "lumberMill":
          return gd.lumberMill;
        case "supermarket":
          return TT("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return TT(`greenvilleGame:${wT}`)
      }
    }

    function jd(TT) {
      let {
        controller: wT,
        children: NT
      } = TT;
      (0, AT.j)(Vd, null);
      const [dT, rT] = (0, yT.useState)(null), [xT, YT] = (0, yT.useState)(null);
      (0, Bd.p)(xT, ".RightElements"),
      function(TT) {
        const wT = (0, Sd.h)(FT.r),
          NT = (0, Rd.p)(Fd.k);
        (0, yT.useLayoutEffect)((() => {
          if (!TT || null === wT || !NT) return;
          const dT = new ResizeObserver((() => {
            TT.style.setProperty("--greenville-top-bar-below", `${Math.ceil(wT-TT.getBoundingClientRect().top)}px`)
          }));
          return dT.observe(TT, {
            box: "border-box"
          }), () => {
            dT.disconnect(), TT.style.removeProperty("--greenville-top-bar-below")
          }
        }), [TT, wT, NT])
      }(dT);
      const GT = wT.getPlace(),
        oT = "hudTown" === (null === GT || void 0 === GT ? void 0 : GT.kind) ? GT : null;
      return (0, uT.jsx)(FT.g, {
        placement: "topRight",
        children: (0, uT.jsx)("div", {
          ref: rT,
          className: "GreenvilleHudColumn",
          children: (0, uT.jsxs)("div", {
            ref: YT,
            className: "GreenvilleHudColumnStack",
            children: [NT, oT && (0, uT.jsx)(qd, {
              levels: oT.levels
            }), "hudJob" === (null === GT || void 0 === GT ? void 0 : GT.kind) && (0, uT.jsx)(zd, {
              job: GT
            }), "hudHome" === (null === GT || void 0 === GT ? void 0 : GT.kind) && GT.bestTimes.length > 0 && (0, uT.jsx)(sd, {
              home: GT
            }), "hudSpleef" === (null === GT || void 0 === GT ? void 0 : GT.kind) && (0, uT.jsx)(Nw.d, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, uT.jsx)(Pd, {
                rows: [
                  ["greenvilleGame:spleefEliminations", GT.eliminations],
                  ["greenvilleGame:spleefWins", GT.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Pd(TT) {
      let {
        rows: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)();
      return (0, uT.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: wT.map((TT => {
          let [wT, dT] = TT;
          return (0, uT.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: NT(wT)
            }), (0, uT.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Tw.f)(dT)
            })]
          }, wT)
        }))
      })
    }

    function qd(TT) {
      let {
        levels: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)();
      return (0, uT.jsxs)(Nw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, uT.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: NT("greenvilleGame:jobs")
        }), (0, uT.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: dT.map(((TT, dT) => {
            const yT = wT[dT],
              rT = NT(`greenvilleGame:${TT}`);
            return (0, uT.jsxs)("li", {
              className: BT()("GreenvilleJobsStripJob", {
                Max: yT >= 50
              }),
              "aria-label": NT("greenvilleGame:jobLevel", {
                job: rT,
                level: yT
              }),
              children: [(0, uT.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, uT.jsx)(RT.b, {
                  itemName: Ed[TT],
                  amount: 0
                })
              }), (0, uT.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: rT
              }), (0, uT.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: NT("greenvilleGame:levelShort", {
                  level: yT
                })
              })]
            }, TT)
          }))
        })]
      })
    }

    function zd(TT) {
      let {
        job: {
          stats: wT,
          next: NT
        }
      } = TT;
      const {
        t: dT
      } = (0, iT.G)();
      return (0, uT.jsxs)(uT.Fragment, {
        children: [wT.length > 0 && (0, uT.jsx)(Nw.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, uT.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: wT.map((TT => {
              let {
                stat: wT,
                value: NT,
                max: yT,
                boosted: rT
              } = TT;
              return (0, uT.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, uT.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: dT(cd[wT])
                }), (0, uT.jsxs)("span", {
                  className: BT()("GreenvilleTrackerValue", {
                    Boosted: rT
                  }),
                  children: [(0, Tw.f)(NT), null !== yT && `/${(0,Tw.f)(yT)}`]
                })]
              }, wT)
            }))
          })
        }), null !== NT && (0, uT.jsxs)(Nw.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, uT.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: dT("greenvilleGame:nextUnlock")
          }), (0, uT.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, uT.jsx)(RT.b, {
                itemName: NT.item,
                amount: 0
              })
            }), (0, uT.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, uT.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: dT(NT.nameKey)
              }), (0, uT.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: dT("greenvilleGame:unlockAtLevel", {
                  level: NT.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function sd(TT) {
      let {
        home: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, iT.G)(), yT = (0, NN.m)("hiddenPlayerNames");
      return (0, uT.jsxs)(Nw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, uT.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, uT.jsx)(uw.d, {
            name: "trophy"
          }), NT("greenvilleGame:parkourBestTimes")]
        }), (0, uT.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: wT.bestTimes.slice(0, 3).map(((TT, wT) => {
            let {
              playerName: rT,
              seconds: xT
            } = TT;
            return (0, uT.jsxs)("li", {
              className: BT()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === wT
              }),
              children: [(0, uT.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: wT + 1
              }), (0, uT.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Ad.f)(rT, yT)
              }), (0, uT.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: NT("greenvilleGame:parkourTime", {
                  seconds: xT.toLocaleString(dT.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${wT}|${rT}`)
          }))
        })]
      })
    }
    const pd = "greenvilleLevelUpsView";
    class nd {
      constructor(TT) {
        this.publishReveals = TT, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = TT => {
          var wT, NT;
          this.dispose(), this.heldAfterToken = null !== (wT = null === (NT = this.reveals[0]) || void 0 === NT ? void 0 : NT.token) && void 0 !== wT ? wT : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), TT)
        }, this.celebrate = (TT, wT) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: TT,
            gold: wT,
            token: ++this.token
          }])
        }, this.revealed = TT => {
          this.setReveals(this.reveals.filter((wT => wT.token !== TT)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((TT => TT.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Qh(TT) {
        const [wT, NT, dT] = TT;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: wT,
          level: NT,
          unlocks: dT.map((TT => {
            let [wT, NT, dT] = TT;
            return {
              item: wT,
              nameKey: NT,
              level: dT
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(TT) {
        this.reveals = TT, this.publishReveals(this.getReveals())
      }
    }
    const vd = [{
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
      Jd = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Od = Array.from({
        length: 16
      }, ((TT, wT) => ({
        "--angle": 360 * wT / 16 + wT % 3 * 7 + "deg",
        "--distance": 5 + wT % 4 * 1.2 + "rem",
        "--delay": wT % 5 * 30 + "ms"
      })));

    function Cd(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(pd, null);
      const NT = wT.getReveals();
      return 0 === NT.length ? null : (0, eT.createPortal)((0, uT.jsx)(Zd, {
        reveal: NT[0],
        onDone: wT.revealed
      }, NT[0].token), document.body)
    }

    function Zd(TT) {
      let {
        reveal: wT,
        onDone: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), rT = (0, yT.useRef)(null), xT = "levelUp" === wT.kind ? wT.unlocks : [], YT = 0 === xT.length ? 2600 : 4200;
      return (0, yT.useLayoutEffect)((() => {
        const TT = document.querySelector(".GreenvilleTopBar");
        TT && rT.current.style.setProperty("--top-bar-bottom", `${TT.getBoundingClientRect().bottom}px`)
      }), []), (0, yT.useEffect)((() => {
        const TT = rT.current.animate(vd, {
          duration: YT,
          fill: "both"
        });
        return TT.onfinish = () => {
          NT(wT.token)
        }, () => {
          TT.onfinish = null, TT.cancel()
        }
      }), [wT, YT, NT]), (0, uT.jsxs)("div", {
        ref: rT,
        className: BT()("GreenvilleLevelUpReveal", {
          Plain: 0 === xT.length
        }),
        style: {
          "--reveal-ms": `${YT}ms`,
          "--unlock-count": xT.length
        },
        role: "status",
        children: [xT.length > 0 && (0, uT.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, uT.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, uT.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, uT.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, uT.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Od.map(((TT, wT) => (0, uT.jsx)("span", {
                style: TT
              }, wT)))
            }), (0, uT.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: xT.map((TT => (0, uT.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, uT.jsx)(RT.b, {
                  itemName: TT.item,
                  amount: 0
                })
              }, `${TT.level}|${TT.nameKey}`)))
            })]
          })
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === wT.kind && (0, uT.jsx)(Id, {
            levelUp: wT
          }), "celebration" === wT.kind && (0, uT.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: dT(Jd[wT.celebration], {
              gold: (0, Tw.f)(wT.gold)
            })
          })]
        })]
      })
    }

    function Id(TT) {
      let {
        levelUp: {
          job: wT,
          level: NT,
          unlocks: dT
        }
      } = TT;
      const {
        t: yT
      } = (0, iT.G)(), rT = yT(`greenvilleGame:${wT}`);
      return (0, uT.jsxs)(uT.Fragment, {
        children: [dT.length > 0 && (0, uT.jsxs)(uT.Fragment, {
          children: [(0, uT.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: yT("greenvilleGame:levelUpUnlockHeading", {
              job: rT,
              level: 1 === dT.length ? dT[0].level : NT
            })
          }), (0, uT.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: dT.map((TT => (0, uT.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: yT(TT.nameKey)
            }, `${TT.level}|${TT.nameKey}`)))
          })]
        }), 0 === dT.length && (0, uT.jsxs)(uT.Fragment, {
          children: [(0, uT.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: yT("greenvilleGame:levelUpHeading")
          }), (0, uT.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: yT("greenvilleGame:jobLevel", {
              job: rT,
              level: NT
            })
          })]
        })]
      })
    }
    const td = "greenvilleMarketView";

    function Qd(TT) {
      return TT.map((TT => {
        let [wT, NT, dT, yT, rT, xT] = TT;
        return {
          key: `${wT}|${NT}|${dT}|${yT}|${rT}`,
          icon: wT,
          target: [NT, dT, yT],
          item: rT,
          label: xT
        }
      }))
    }

    function Hd(TT, wT) {
      return wT > 0 ? TT + wT : 0
    }
    class Ty {
      constructor(TT) {
        this.Xh = TT, this.view = null
      }
      getView() {
        return this.view
      }
      Qh(TT) {
        const wT = performance.now();
        switch (TT[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [NT, dT, yT, rT, xT, YT] = TT;
            this.view = {
              job: {
                kind: NT,
                goods: dT,
                shelves: rT,
                speedyEndsAt: Hd(wT, xT),
                onTimeEndsAt: Hd(wT, YT)
              },
              waypoints: Qd(yT)
            };
            break
          }
          case "marketStock": {
            const [NT, dT, yT, rT, xT] = TT;
            this.view = {
              job: {
                kind: NT,
                goods: dT,
                shelves: [],
                speedyEndsAt: Hd(wT, rT),
                onTimeEndsAt: Hd(wT, xT)
              },
              waypoints: Qd(yT)
            };
            break
          }
          case "marketDeliver": {
            const [NT, dT, yT, rT, xT, YT] = TT;
            this.view = {
              job: {
                kind: NT,
                parcelsLeft: dT,
                delivered: yT,
                gold: rT,
                endsAt: wT + YT
              },
              waypoints: Qd(xT)
            };
            break
          }
        }
        this.Xh(this.view)
      }
    }
    var wy = NT(40498);
    const Ny = [{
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

    function dy(TT) {
      var wT;
      let {
        controller: NT
      } = TT;
      (0, AT.j)(td, null);
      const dT = null === (wT = NT.getView()) || void 0 === wT ? void 0 : wT.job;
      return "marketDeliver" !== (null === dT || void 0 === dT ? void 0 : dT.kind) ? null : (0, uT.jsx)(FT.g, {
        placement: "topCentre",
        children: (0, uT.jsx)(yy, {
          endsAt: dT.endsAt,
          delivered: dT.delivered
        })
      })
    }

    function yy(TT) {
      let {
        endsAt: wT,
        delivered: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), rT = (0, wy.i)(wT), xT = (0, yT.useRef)(null), YT = (0, yT.useRef)(null), GT = (0, yT.useRef)({
        endsAt: wT,
        delivered: NT
      }), [oT, hT] = (0, yT.useState)(null);
      return (0, yT.useLayoutEffect)((() => {
        const TT = NT > GT.current.delivered ? Math.round((wT - GT.current.endsAt) / 1e3) : 0;
        var dT;
        (GT.current = {
          endsAt: wT,
          delivered: NT
        }, TT <= 0) || (hT((wT => {
          var NT;
          return {
            seconds: TT,
            token: (null !== (NT = null === wT || void 0 === wT ? void 0 : wT.token) && void 0 !== NT ? NT : 0) + 1
          }
        })), (0, VT.c)() || (null === (dT = YT.current) || void 0 === dT || dT.cancel(), YT.current = xT.current.animate(Ny, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [wT, NT]), (0, yT.useEffect)((() => () => {
        var TT;
        null === (TT = YT.current) || void 0 === TT || TT.cancel()
      }), []), (0, uT.jsxs)("div", {
        className: BT()("GreenvilleMarketCountdown Market", {
          Urgent: rT < 10
        }),
        role: "timer",
        children: [(0, uT.jsx)("div", {
          ref: xT,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, wy.b)(rT)
        }), null !== oT && (0, uT.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            hT(null)
          },
          children: dT("greenvilleGame:marketCountdownAdded", {
            seconds: oT.seconds
          })
        }, oT.token)]
      })
    }

    function ry(TT) {
      var wT;
      let {
        controller: NT
      } = TT;
      (0, AT.j)(td, null);
      const dT = null === (wT = NT.getView()) || void 0 === wT ? void 0 : wT.job;
      return dT ? (0, uT.jsxs)(Nw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === dT.kind && (0, uT.jsx)(Gy, {
          shift: dT
        }), "marketDeliver" !== dT.kind && (0, uT.jsx)(xy, {
          task: dT
        })]
      }) : null
    }

    function xy(TT) {
      let {
        task: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)(), dT = "marketPick" === wT.kind && wT.goods.every((TT => {
        let [, wT] = TT;
        return 0 === wT
      }));
      return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: NT("marketPick" === wT.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, uT.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: wT.goods.map((TT => {
            let [wT, dT, yT] = TT;
            return (0, uT.jsxs)("li", {
              className: BT()("GreenvilleTrackerRow", {
                Done: 0 === dT
              }),
              children: [(0, uT.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, uT.jsx)(RT.b, {
                  itemName: wT,
                  amount: 0
                })
              }), (0, uT.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Gd.g)(NT, wT)
              }), (0, uT.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [yT - dT, "/", yT]
              })]
            }, wT)
          }))
        }), dT && (0, uT.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: NT("greenvilleGame:marketPanelReturn")
        }), (0, uT.jsx)(Yy, {
          speedyEndsAt: wT.speedyEndsAt,
          onTimeEndsAt: wT.onTimeEndsAt
        })]
      })
    }

    function Yy(TT) {
      let {
        speedyEndsAt: wT,
        onTimeEndsAt: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), yT = (0, wy.i)(wT), rT = (0, wy.i)(NT);
      return yT > 0 ? (0, uT.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: dT("greenvilleGame:marketPanelSpeedy", {
          seconds: yT
        })
      }) : rT > 0 ? (0, uT.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: dT("greenvilleGame:marketPanelOnTime", {
          seconds: rT
        })
      }) : null
    }

    function Gy(TT) {
      let {
        shift: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)();
      return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: NT("greenvilleGame:marketPanelDeliveries")
        }), (0, uT.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, uT.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: NT("greenvilleGame:marketPanelParcels")
            }), (0, uT.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: wT.parcelsLeft
            })]
          }), (0, uT.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: NT("greenvilleGame:marketPanelDelivered")
            }), (0, uT.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: wT.delivered
            })]
          }), (0, uT.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: NT("greenvilleGame:marketPanelEarned")
            }), (0, uT.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, uT.jsx)(RT.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, uT.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Tw.f)(wT.gold)
            })]
          })]
        }), 0 === wT.parcelsLeft && (0, uT.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: NT("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var oy = NT(64100);
    const Vy = [1, .8, .2],
      hy = .02,
      my = [];
    class Wy {
      constructor(TT, wT) {
        this.api = TT, this.market = wT, this.shelves = my, this.goods = new Map
      }
      frame() {
        var TT;
        const wT = null === (TT = this.market.getView()) || void 0 === TT ? void 0 : TT.job,
          NT = "marketPick" === (null === wT || void 0 === wT ? void 0 : wT.kind) ? wT.shelves : my;
        if (NT !== this.shelves) {
          this.shelves = NT;
          for (const [TT, wT] of this.goods) {
            NT.some((wT => {
              let [NT] = wT;
              return NT === TT
            })) || (this.disposeMeshes(wT), this.goods.delete(TT))
          }
          for (const [TT, wT] of NT) this.goods.has(TT) || this.goods.set(TT, [this.buildMesh(wT, !1), this.buildMesh(wT, !0)])
        }
      }
      dispose() {
        for (const TT of this.goods.values()) this.disposeMeshes(TT);
        this.goods.clear(), this.shelves = my
      }
      buildMesh(TT, wT) {
        const NT = [TT[0], TT[1], TT[2]],
          dT = [],
          yT = [];
        for (let rT = 0; rT < TT.length; rT += 6) {
          const xT = [TT[rT] - NT[0] - hy, TT[rT + 1] - NT[1] - hy, TT[rT + 2] - NT[2] - hy],
            YT = [TT[rT + 3] - NT[0] + hy, TT[rT + 4] - NT[1] + hy, TT[rT + 5] - NT[2] + hy],
            GT = [YT[0] - xT[0], YT[1] - xT[1], YT[2] - xT[2]],
            oT = [(xT[0] + YT[0]) / 2, (xT[1] + YT[1]) / 2, (xT[2] + YT[2]) / 2];
          wT ? (0, oy.c)(dT, yT, oT, GT, .06) : (0, oy.i)(dT, yT, oT, GT)
        }
        return this.api.createGameMesh({
          positions: dT,
          indices: yT
        }, {
          rgb: Vy,
          alpha: wT ? .85 : .14
        }, NT)
      }
      disposeMeshes(TT) {
        for (const wT of TT) this.api.disposeGameMesh(wT)
      }
    }
    const By = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      Fy = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Ry(TT) {
      let {
        market: wT,
        markers: NT
      } = TT;
      (0, AT.j)(td, null);
      const dT = wT.getView();
      if (null === dT || void 0 === dT || !dT.waypoints.length) return null;
      const {
        job: yT,
        waypoints: rT
      } = dT, xT = "marketDeliver" === yT.kind ? [] : yT.goods;
      return (0, uT.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: rT.map((TT => {
          var wT, dT;
          return (0, uT.jsx)(Sy, {
            waypoint: TT,
            left: null !== (wT = null === (dT = xT.find((wT => {
              let [NT] = wT;
              return NT === TT.item
            }))) || void 0 === dT ? void 0 : dT[1]) && void 0 !== wT ? wT : null,
            bind: NT.waypoints.bindMarker(TT.key)
          }, TT.key)
        }))
      })
    }

    function Sy(TT) {
      let {
        waypoint: {
          icon: wT,
          item: NT,
          label: dT
        },
        left: yT,
        bind: rT
      } = TT;
      return (0, uT.jsxs)(Ay, {
        bind: rT,
        look: Fy[wT],
        label: dT,
        children: [null !== NT && (0, uT.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, uT.jsx)(RT.b, {
            itemName: NT,
            amount: 0
          })
        }), null !== yT && (0, uT.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", yT]
        }), null === NT && (0, uT.jsx)(uw.d, {
          name: By[wT]
        })]
      })
    }

    function Ay(TT) {
      let {
        bind: wT,
        look: NT,
        label: dT,
        extra: yT,
        children: rT
      } = TT;
      return (0, uT.jsxs)("div", {
        ref: wT,
        className: BT()("GreenvilleMarketWaypoint", {
          House: "house" === NT,
          Shelf: "shelf" === NT
        }),
        children: ["house" === NT && (0, uT.jsx)(Dy, {}), (0, uT.jsx)(Nw.d, {
          level: "plain" === NT ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: rT
        }), yT, (0, uT.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== dT && (0, uT.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: dT
          }), (0, uT.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Dy() {
      const TT = (0, yT.useRef)(null);
      return (0, nN.e)(TT), (0, uT.jsx)("span", {
        ref: TT,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const My = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class uy {
      constructor(TT) {
        this.market = TT, this.waypoints = new oT.b(My, "greenvilleGame:marketDistance")
      }
      frame(TT, wT) {
        this.waypoints.setRender(TT);
        const NT = this.market.getView();
        if (NT && this.waypoints.hasMarkers())
          for (const {
              key: dT,
              icon: yT,
              target: rT
            }
            of NT.waypoints) {
            const [TT, xT, YT] = rT;
            if (this.waypoints.update(dT, TT, xT + 1, YT, wT), "marketShelf" === yT && "marketPick" === NT.job.kind) {
              const NT = null !== wT && Math.hypot(TT - wT[0], YT - wT[2]) < 6;
              this.waypoints.toggleClass(dT, "Near", NT)
            }
          }
      }
    }
    const fy = "greenvilleMapView",
      ky = {
        open: !1
      };
    class Xy extends Sw {
      constructor(TT, wT, NT) {
        super(ky, TT, wT), this.nav = NT, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(TT) {
        super.set(TT), this.nav.setFullMapOpen(TT.open)
      }
    }
    var Uy = NT(64513),
      ly = NT(64524);
    const by = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function gy(TT, wT) {
      return wT.map(((wT, NT) => {
        const dT = wT.lastIndexOf(" "),
          yT = wT.slice(dT + 1);
        let rT = by[yT];
        return void 0 === rT && (console.warn(`Greenville street "${wT}" has no suffix abbreviation`), rT = yT), {
          axis: TT,
          line: NT,
          name: wT,
          shortName: wT.slice(0, dT),
          suffix: rT
        }
      }))
    }
    const ey = {
        eastWest: gy("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: gy("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Ly = {
        kind: "outside"
      };

    function Ey(TT, wT, NT) {
      return 100 * (TT + 1) + wT + (NT ? 1 : 0)
    }

    function iy(TT, wT, NT, dT) {
      return {
        x0: fd + TT,
        z0: fd + wT,
        x1: fd + TT + NT - 1,
        z1: fd + wT + dT - 1
      }
    }
    let cy = null;

    function Ky(TT, wT, NT, dT) {
      if (dT && "outside" !== dT.kind) {
        const {
          box: NT
        } = dT;
        if (!ld(NT, TT, wT) && ld({
            x0: NT.x0 - 2,
            z0: NT.z0 - 2,
            x1: NT.x1 + 2,
            z1: NT.z1 + 2
          }, TT, wT)) return dT
      }
      return function(TT, wT, NT) {
        const {
          eastWest: dT,
          northSouth: yT
        } = ey;
        switch (TT.kind) {
          case "outside":
            return Ly;
          case "street": {
            const wT = TT.segment * Xd + kd,
              NT = TT.line * Xd;
            return {
              kind: "street",
              box: "eastWest" === TT.axis ? iy(wT, NT, Xd - kd, kd) : iy(NT, wT, kd, Xd - kd),
              street: ey[TT.axis][TT.line],
              block: 100 * (TT.segment + 1)
            }
          }
          case "junction": {
            const rT = iy(TT.column * Xd, TT.row * Xd, kd, kd),
              xT = [dT[TT.row], yT[TT.column]],
              YT = "street" === (null === NT || void 0 === NT ? void 0 : NT.kind) ? NT.street : "junction" === (null === NT || void 0 === NT ? void 0 : NT.kind) ? NT.along : null,
              GT = YT && xT.includes(YT) ? YT : Math.abs(Math.sin(wT)) > Math.abs(Math.cos(wT)) ? xT[0] : xT[1];
            return {
              kind: "junction",
              box: rT,
              along: GT,
              cross: GT === xT[0] ? xT[1] : xT[0]
            }
          }
          case "plot": {
            const wT = TT.column * Xd + kd + TT.dx * kd,
              NT = TT.row * Xd + kd + TT.dz * kd,
              yT = 0 === TT.dz;
            return {
              kind: "plot",
              box: iy(wT, NT, kd, kd),
              plotId: (rT = (fd + wT) / kd, xT = (fd + NT) / kd, cy || (cy = new Map(Ld().map(((TT, wT) => {
                let {
                  chunk: NT
                } = TT;
                return [`${NT[0]},${NT[2]}`, wT + 1]
              })))), cy.get(`${rT},${xT}`)),
              number: Ey(TT.column, 0 === TT.dx ? 30 : 70, yT),
              street: dT[yT ? TT.row : TT.row + 1],
              neighbourhood: TT.neighbourhood
            }
          }
          case "tile": {
            const {
              column: wT,
              row: NT,
              district: yT
            } = TT;
            return {
              kind: "tile",
              box: iy(wT * Xd + kd, NT * Xd + kd, Xd - kd, Xd - kd),
              district: yT,
              number: Ey(wT, 50, !0),
              street: dT[NT]
            }
          }
        }
        var rT, xT
      }(function(TT, wT) {
        const NT = TT - fd,
          dT = wT - fd;
        if (NT < 0 || dT < 0 || NT >= Ud || dT >= Ud) return {
          kind: "outside"
        };
        const yT = Math.floor(NT / Xd),
          rT = Math.floor(dT / Xd),
          xT = NT - yT * Xd - kd,
          YT = dT - rT * Xd - kd;
        if (xT < 0 && YT < 0) return {
          kind: "junction",
          column: yT,
          row: rT
        };
        if (YT < 0) return {
          kind: "street",
          axis: "eastWest",
          line: rT,
          segment: yT
        };
        if (xT < 0) return {
          kind: "street",
          axis: "northSouth",
          line: yT,
          segment: rT
        };
        const GT = bd[rT][yT];
        return "residential" === GT.kind ? {
          kind: "plot",
          column: yT,
          row: rT,
          dx: Math.floor(xT / kd),
          dz: Math.floor(YT / kd),
          neighbourhood: GT.name
        } : {
          kind: "tile",
          column: yT,
          row: rT,
          district: GT.district
        }
      }(TT, wT), NT, dT)
    }

    function jy(TT) {
      switch (TT.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${TT.along.name}|${TT.cross.name}`;
        case "plot":
        case "tile":
          return `${TT.kind}|${TT.number}|${TT.street.name}`;
        case "street":
          return `street|${TT.block}|${TT.street.name}`
      }
    }
    const Py = Dd.e.ph,
      qy = {
        origin: fd,
        size: Ud,
        Ld: -2 * Py,
        Ed: 4 * Py
      },
      zy = new Set(["quarry", "industry"]);
    const sy = {
        origin: 1562 * Py,
        size: 13 * Py,
        Ld: 0,
        Ed: 5 * Py
      },
      ay = NT.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var py = NT(64536),
      ny = NT(64518),
      vy = NT(41124),
      Jy = NT(41119),
      Oy = NT(904);
    const Cy = Dd.e.ph;
    class Zy {
      constructor(TT, wT, NT) {
        this.api = TT, this.map = wT, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Cy, Cy), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.kW = !1, this.ids = new Uint16Array(Cy * Cy), this.tops = new Int32Array(Cy * Cy), this.edgeIds = new Uint16Array(Cy), this.edgeTops = new Int32Array(Cy), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = TT => {
          this.cancelIdle = null;
          let wT = !1;
          const NT = performance.now();
          let dT = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const yT of this.order) {
              if (!this.readVersions(yT)) continue;
              const rT = !TT.didTimeout && TT.timeRemaining() < 2;
              if (!dT && (rT || performance.now() - NT > 6)) {
                wT = !0;
                break
              }
              dT = !1, this.versions.set(this.current, yT * this.layers), this.paint(yT % this.columns, Math.floor(yT / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(wT ? 0 : 500)
        };
        const {
          origin: dT,
          size: yT,
          Ld: rT,
          Ed: xT
        } = wT.area;
        this.columns = yT / Cy, this.lowestLayer = rT / Cy, this.layers = (xT - rT) / Cy, this.plots = new Set(NT.map((TT => {
          let {
            chunkX: wT,
            chunkZ: NT
          } = TT;
          return NT * this.columns + wT
        }))), this.heights = new Int32Array(yT * yT).fill(vy.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = yT, this.canvas.height = yT, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== NT.length ? (this.focusOn(dT + yT / 2, dT + yT / 2), Promise.all([(0, Jy.b)(), this.drawBakedMap()]).then((TT => {
          let [wT] = TT;
          this.colours = {
            lookup: wT,
            drawn: wT.getDrawnIds()
          }
        }), (TT => {
          console.error("Greenville map: block colours failed to load", TT)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(TT) {
        this.host = TT, null === TT || void 0 === TT || TT.replaceChildren(this.canvas)
      }
      focusOn(TT, wT) {
        const {
          columns: NT
        } = this, {
          origin: dT
        } = this.map.area, yT = Math.min(NT - 1, Math.max(0, Math.floor((TT - dT) / Cy))), rT = Math.min(NT - 1, Math.max(0, Math.floor((wT - dT) / Cy)));
        yT === this.focus.column && rT === this.focus.row || (this.focus = {
          column: yT,
          row: rT
        }, this.order = [...this.plots].sort(((TT, wT) => Math.hypot(TT % NT - yT, Math.floor(TT / NT) - rT) - Math.hypot(wT % NT - yT, Math.floor(wT / NT) - rT))))
      }
      forget(TT, wT) {
        const NT = wT * this.columns + TT;
        this.stale[NT] = 1, this.versions.fill(NaN, NT * this.layers, (NT + 1) * this.layers)
      }
      dispose() {
        var TT, wT;
        null !== this.timer && clearTimeout(this.timer), null === (TT = this.cancelIdle) || void 0 === TT || TT.call(this), this.host = null, this.kW = !0, null === (wT = this.baked) || void 0 === wT || wT.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const TT = await fetch(this.map.imageUrl);
          if (!TT.ok) throw new Error(`HTTP ${TT.status}`);
          const wT = await createImageBitmap(await TT.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.kW) return void wT.close();
          this.baked = wT, this.context.drawImage(wT, 0, 0)
        } catch (TT) {
          console.error("Greenville map: the baked map failed to load", TT)
        }
      }
      schedule(TT) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Oy.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), TT)
      }
      readVersions(TT) {
        const {
          origin: wT
        } = this.map.area, NT = wT / Cy + TT % this.columns, dT = wT / Cy + Math.floor(TT / this.columns);
        let yT = !1;
        for (let xT = 0; xT < this.layers; xT++) {
          var rT;
          const wT = null !== (rT = this.api.getChunkVersion(NT, this.lowestLayer + xT, dT)) && void 0 !== rT ? rT : 0;
          this.current[xT] = wT, yT ||= wT !== this.versions[TT * this.layers + xT]
        }
        return yT
      }
      repaintIfPainted(TT, wT) {
        const NT = wT * this.columns + TT;
        TT < this.columns && wT < this.columns && 1 === this.painted[NT] && this.versions.fill(NaN, NT * this.layers, (NT + 1) * this.layers)
      }
      storeHeights(TT, wT) {
        const {
          size: NT
        } = this.map.area;
        let dT = !1,
          yT = !1;
        for (let rT = 0; rT < this.ids.length; rT++) {
          const xT = rT % Cy,
            YT = Math.floor(rT / Cy),
            GT = (wT * Cy + YT) * NT + TT * Cy + xT,
            oT = 0 === this.ids[rT] ? vy.e : this.tops[rT];
          this.heights[GT] !== oT && (dT ||= xT === Cy - 1, yT ||= YT === Cy - 1, this.heights[GT] = oT)
        }
        dT && this.repaintIfPainted(TT + 1, wT), yT && this.repaintIfPainted(TT, wT + 1)
      }
      readEdgeHeights(TT, wT, NT, dT, yT) {
        const {
          origin: rT,
          size: xT,
          Ld: YT,
          Ed: GT
        } = this.map.area;
        this.api.readColumnTops(TT, wT, NT, dT, YT, GT, yT, this.edgeIds, this.edgeTops);
        const oT = NT - TT;
        for (let VT = 0; VT < Cy; VT++) {
          const NT = (wT - rT + Math.floor(VT / oT)) * xT + TT - rT + VT % oT;
          this.heights[NT] = 0 === this.edgeIds[VT] ? vy.e : this.edgeTops[VT]
        }
      }
      paint(TT, wT, NT, dT) {
        const {
          origin: yT,
          size: rT,
          Ld: xT,
          Ed: YT
        } = this.map.area, GT = wT * this.columns + TT, oT = 1 === this.stale[GT];
        this.stale[GT] = 0;
        const VT = yT + TT * Cy,
          hT = yT + wT * Cy,
          mT = rT - (TT + 1) * Cy,
          {
            ids: WT,
            tops: BT,
            heights: FT
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(oT && (this.context.clearRect(mT, wT * Cy, Cy, Cy), this.baked && this.context.drawImage(this.baked, mT, wT * Cy, Cy, Cy, mT, wT * Cy, Cy, Cy), WT.fill(0), this.storeHeights(TT, wT)));
        this.painted[GT] = 1, this.api.readColumnTops(VT, hT, VT + Cy, hT + Cy, xT, YT, dT, WT, BT), this.storeHeights(TT, wT), this.plots.has(GT - 1) || this.readEdgeHeights(VT - 1, hT, VT, hT + Cy, dT), this.plots.has(GT - this.columns) || this.readEdgeHeights(VT, hT - 1, VT + Cy, hT, dT);
        const RT = this.image.data;
        for (let ST = 0; ST < Cy; ST++)
          for (let dT = 0; dT < Cy; dT++) {
            const yT = 4 * (ST * Cy + Cy - 1 - dT),
              xT = WT[ST * Cy + dT];
            if (0 === xT) {
              RT[yT + 3] = 0;
              continue
            }
            const YT = TT * Cy + dT,
              GT = wT * Cy + ST;
            NT.drawPixel(RT, yT, xT, BT[ST * Cy + dT], FT[(GT - 1) * rT + YT], FT[GT * rT + YT - 1])
          }
        this.context.putImageData(this.image, mT, wT * Cy)
      }
    }
    const Iy = 5 * Math.PI / 180,
      ty = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Qy {
      constructor(TT) {
        this.onTerrainHost = TT, this.terrainHost = null, this.rm = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...ty
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = TT => {
          this.terrainHost = TT, this.onTerrainHost()
        }, this.mountWorld = TT => {
          var wT;
          this.rm = TT, this.written = {
            ...ty
          }, null === (wT = this.worldResize) || void 0 === wT || wT.disconnect(), this.worldResize = null, TT && (this.worldResize = new ResizeObserver((TT => {
            let [wT] = TT;
            this.worldPx = {
              width: wT.contentRect.width,
              height: wT.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(TT))
        }, this.mountArrow = TT => {
          var wT;
          this.arrowTrack = TT, this.arrow = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.querySelector(".GreenvilleNavArrow")) && void 0 !== wT ? wT : null, this.written = {
            ...ty
          }
        }, this.mountGoal = TT => {
          this.goalTrack = TT, TT && (TT.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(TT) {
        this.goal = TT, this.goalTrack && (this.goalTrack.hidden = null === TT), this.written.left = NaN
      }
      write(TT, wT, NT, dT, yT, rT, xT) {
        const {
          rm: YT,
          arrowTrack: GT,
          arrow: oT,
          written: VT
        } = this;
        if (!YT || !GT || !oT) return;
        const hT = Math.abs(Math.atan2(Math.sin(NT - VT.heading), Math.cos(NT - VT.heading))),
          mT = rT !== VT.scale,
          {
            width: WT,
            height: BT
          } = this.worldPx,
          FT = mT || !(Math.hypot((dT - VT.left) * WT, (yT - VT.top) * BT) < 1),
          RT = mT || !(Math.hypot(TT - VT.u, wT - VT.v) * Math.min(WT, BT) * rT < 1);
        FT && (this.written.left = dT, this.written.top = yT, YT.style.transform = `translate(${100*dT}%, ${100*yT}%) scale(${rT})`, this.writeGoal(dT, yT, rT)), RT && (this.written.u = TT, this.written.v = wT, GT.style.transform = `translate(${100*TT}%, ${100*wT}%)`), (mT || hT >= Iy) && (oT.style.transform = `translate(-50%, -50%) scale(${1/rT}) rotate(${180+180*NT/Math.PI}deg)`, this.written.heading = NT), mT && (YT.style.setProperty("--greenville-map-unzoom", String(1 / rT)), YT.style.setProperty("--greenville-map-fade", String(xT)), this.written.scale = rT)
      }
      writeGoal(TT, wT, NT) {
        const {
          goal: dT,
          goalTrack: yT
        } = this;
        if (!dT || !yT) return;
        const rT = TT + dT[0] * NT - .5,
          xT = wT + dT[1] * NT - .5,
          YT = Math.min(1, .4 / Math.max(Math.abs(rT), Math.abs(xT)));
        yT.style.transform = `translate(${100*(.5+rT*YT)}%, ${100*(.5+xT*YT)}%)`
      }
    }
    const Hy = "greenvilleNavAddress",
      Tr = "greenvilleNavPlots",
      wr = "greenvilleNavMarkers",
      Nr = {
        kind: "outside"
      };
    class dr {
      constructor(TT, wT, NT, dT) {
        this.map = TT, this.publishAddress = wT, this.publishPlots = NT, this.publishMarkers = dT, this.address = Nr, this.addressKey = jy(Nr), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = ny.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Qy(this.placeTerrain), this.fullMap = new Qy(this.placeTerrain);
        const {
          origin: yT,
          size: rT
        } = TT.area;
        this.logLocalScale = Math.log(rT / 80), this.plots = {
          plots: (TT.city ? Ld() : []).map(((TT, wT) => {
            let {
              chunk: NT,
              facing: dT
            } = TT;
            return {
              plotId: wT + 1,
              chunkX: NT[0] - yT / Dd.e.ph,
              chunkZ: NT[2] - yT / Dd.e.ph,
              facing: dT,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(TT) {
        this.terrain = new Zy(TT, this.map, this.plots.plots)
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
      setGoal(TT) {
        const {
          origin: wT,
          size: NT
        } = this.map.area;
        this.minimap.setGoal(TT && [(wT + NT - TT.x) / NT, (TT.z - wT) / NT])
      }
      Qh(TT) {
        const wT = [...this.plots.plots];
        for (const [rT, xT, YT] of "plotsAll" === TT[0] ? TT[1] : [TT[1]]) {
          const TT = wT[rT - 1];
          var NT;
          if (TT.state === xT && TT.mine === YT || (wT[rT - 1] = {
              ...TT,
              state: xT,
              mine: YT
            }), TT.state !== xT) null === (NT = this.terrain) || void 0 === NT || NT.forget(TT.chunkX, TT.chunkZ)
        }
        this.plots = {
          plots: wT,
          animate: "plotsOne" === TT[0]
        };
        const dT = wT.find((TT => TT.mine)),
          yT = this.map.area.origin / Dd.e.ph;
        this.homeGate = dT ? function(TT, wT, NT) {
          const dT = TT[0] * ud,
            yT = TT[2] * ud,
            rT = ud / 2 + .5;
          return "north" === wT ? [dT + rT, yT - NT] : [dT + ud - rT, yT + ud + NT]
        }([dT.chunkX + yT, 0, dT.chunkZ + yT], dT.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(TT) {
        this.markers = TT.map((TT => {
          const [wT, NT] = [this.toMapUnits(TT[2]), this.toMapUnits(TT[3])];
          return "mapPlace" === TT[0] ? {
            kind: "place",
            place: TT[1],
            x: wT,
            z: NT
          } : {
            kind: "npc",
            face: null === TT[1] ? "npc" : `npc_${TT[1]}`,
            x: wT,
            z: NT
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(TT) {
        TT !== this.fullMapOpen && (this.fullMapOpen = TT, this.fullMapZoom = ny.g, this.placeTerrain())
      }
      setFullMapZoom(TT) {
        this.fullMapZoom = TT
      }
      frame(TT, wT, NT) {
        if (!wT) return;
        const dT = Math.floor(wT[0]),
          yT = Math.floor(wT[1]),
          rT = Math.floor(wT[2]),
          {
            origin: xT,
            size: YT
          } = this.map.area;
        if (dT !== this.block.x || yT !== this.block.y || rT !== this.block.z) {
          dT === this.block.x && rT === this.block.z || (this.terrain.focusOn(dT, rT), this.address = Ky(dT, rT, TT.cameraHeading, this.address)), this.block = {
            x: dT,
            y: yT,
            z: rT
          };
          const wT = this.map.city && (GT = this.address, oT = yT, VT = this.inSewers, !(oT >= (VT ? -1 : -3)) && ("street" === GT.kind || "junction" === GT.kind || "tile" === GT.kind && !zy.has(GT.district))),
            NT = jy(this.address);
          NT === this.addressKey && wT === this.inSewers || (this.addressKey = NT, this.inSewers = wT, this.publishAddress(this.address))
        }
        var GT, oT, VT;
        const hT = performance.now(),
          mT = function(TT, wT, NT, dT) {
            return !TT || dT || "tile" === wT.kind && "quarry" === wT.district ? 1 : NT || "plot" !== wT.kind && "tile" !== wT.kind ? 0 : 1
          }(this.map.city, this.address, NT, this.inSewers);
        if (this.zoom !== mT) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const TT = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(hT - this.lastFrameMs) / 150);
          this.zoom += (mT - this.zoom) * (Number.isNaN(TT) ? 1 : TT), Math.abs(mT - this.zoom) < .002 && (this.zoom = mT)
        }
        this.lastFrameMs = hT;
        const WT = (xT + YT - wT[0]) / YT,
          BT = (wT[2] - xT) / YT,
          FT = TT.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: TT,
            x: wT,
            y: NT
          } = this.fullMapZoom;
          this.fullMap.write(WT, BT, FT, wT, NT, TT, 0)
        } else if (this.isMapShown()) {
          const TT = Math.exp(this.zoom * this.logLocalScale),
            wT = WT + (.5 - WT) * this.zoom - WT * TT,
            NT = BT + (.5 - BT) * this.zoom - BT * TT;
          this.minimap.write(WT, BT, FT, wT, NT, TT, this.zoom)
        }
      }
      toMapUnits(TT) {
        return (TT - this.map.area.origin) / Dd.e.ph
      }
    }
    const yr = Ud / Dd.e.ph,
      rr = `matrix(-1 0 0 1 ${yr} 0)`,
      xr = .08,
      Yr = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      Gr = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      or = {
        quarry: Ed.mining,
        industry: Ed.demolition,
        market: Ed.market,
        lumberMill: Ed.woodcutting,
        farm: Ed.farming,
        dealership: "Light Blue Car"
      },
      Vr = {
        drillBay: Ed.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Ed.demolition,
        farmField: Ed.farming,
        woods: Ed.woodcutting
      },
      hr = bd.flatMap(((TT, wT) => TT.map(((TT, NT) => ({
        tile: TT,
        x: 1 + 3 * NT,
        z: 1 + 3 * wT
      }))))),
      mr = hr.flatMap((TT => {
        let {
          tile: wT,
          x: NT,
          z: dT
        } = TT;
        return "residential" === wT.kind ? [] : [{
          tile: wT,
          x: NT,
          z: dT
        }]
      })),
      Wr = hr.flatMap((TT => {
        let {
          tile: wT,
          x: NT,
          z: dT
        } = TT;
        return "residential" === wT.kind ? [{
          name: wT.name,
          x: NT,
          z: dT
        }] : []
      })),
      Br = [...ey.eastWest, ...ey.northSouth],
      Fr = {
        "--greenville-sewers-fog": 32 / (2 * Ud) * 100 + "%"
      },
      Rr = {
        "--greenville-map-tile": 2 / yr * 100 + "cqw"
      };

    function Sr(TT, wT) {
      return {
        left: (yr - TT) / yr * 100 + "%",
        top: wT / yr * 100 + "%"
      }
    }

    function Ar(TT) {
      let {
        axis: wT,
        line: NT
      } = TT;
      const dT = .3,
        yT = 3 * NT + dT,
        rT = yr - .6;
      return "eastWest" === wT ? {
        x: dT,
        y: yT,
        width: rT,
        height: .4
      } : {
        x: yT,
        y: dT,
        width: .4,
        height: rT
      }
    }

    function Dr(TT) {
      let {
        controller: wT,
        full: NT = !1
      } = TT;
      const dT = NT ? wT.fullMap : wT.minimap;
      (0, AT.j)(Tr, null), (0, AT.j)(Hy, null);
      const yT = wT.isInSewers(),
        {
          plots: rT,
          animate: xT
        } = wT.getPlots(),
        {
          city: YT
        } = wT.map;
      return (0, uT.jsxs)("div", {
        className: BT()("GreenvilleNavMap", {
          Full: NT,
          Sewers: yT
        }),
        style: NT ? Rr : void 0,
        children: [(0, uT.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: dT.mountWorld,
          children: (0, uT.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [YT && (0, uT.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${yr} ${yr}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, uT.jsxs)("g", {
                transform: rr,
                children: [(0, uT.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: yr,
                  height: yr
                }), Br.map((TT => (0, uT.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Ar(TT)
                }, TT.name))), mr.map((TT => {
                  let {
                    tile: wT,
                    x: NT,
                    z: dT
                  } = TT;
                  return (0, uT.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": wT.district,
                    x: NT,
                    y: dT,
                    width: 2,
                    height: 2
                  }, wT.district)
                })), rT.map((TT => (0, uT.jsx)(fr, {
                  plot: TT,
                  animate: xT
                }, TT.plotId)))]
              })
            }), (0, uT.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: dT.mountTerrain
            }), YT && (0, uT.jsxs)(uT.Fragment, {
              children: [(0, uT.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${yr} ${yr}`,
                preserveAspectRatio: "none",
                children: (0, uT.jsx)("g", {
                  transform: rr,
                  children: rT.map((TT => (0, uT.jsx)("rect", {
                    className: BT()("GreenvilleNavLot", {
                      Vacant: "vacant" === TT.state,
                      Loading: "loading" === TT.state,
                      Mine: TT.mine
                    }),
                    x: TT.chunkX + xr,
                    y: TT.chunkZ + xr,
                    width: .84,
                    height: .84
                  }, TT.plotId)))
                })
              }), yT && (0, uT.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: ay,
                alt: "",
                draggable: !1
              }), mr.map((TT => {
                let {
                  tile: wT,
                  x: NT,
                  z: dT
                } = TT;
                const yT = or[wT.district];
                return yT && (0, uT.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Sr(NT + 1, dT + 1),
                  children: (0, uT.jsx)(RT.b, {
                    itemName: yT,
                    amount: 0
                  })
                }, wT.district)
              })), NT && (0, uT.jsx)(Mr, {}), (0, uT.jsx)(ur, {
                controller: wT
              })]
            }), (0, uT.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: dT.mountArrow,
              children: [yT && (0, uT.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Fr
              }), (0, uT.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, uT.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, uT.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), rT.map((TT => TT.mine && (0, uT.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Sr(TT.chunkX + .5, TT.chunkZ + ("north" === TT.facing ? 0 : 1)),
              children: (0, uT.jsx)(uw.d, {
                name: "house"
              })
            }, TT.plotId)))]
          })
        }), !NT && (0, uT.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: wT.minimap.mountGoal,
          children: (0, uT.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, uT.jsx)(uw.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Mr() {
      return (0, uT.jsxs)(uT.Fragment, {
        children: [mr.map((TT => {
          let {
            tile: wT,
            x: NT,
            z: dT
          } = TT;
          return (0, uT.jsx)("span", {
            className: BT()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: wT.district in or
            }),
            style: Sr(NT + 1, dT + 1),
            children: gd[wT.district]
          }, wT.district)
        })), Wr.map((TT => {
          let {
            name: wT,
            x: NT,
            z: dT
          } = TT;
          return (0, uT.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Sr(NT + 1, dT + 1),
            children: wT
          }, wT)
        }))]
      })
    }

    function ur(TT) {
      let {
        controller: wT
      } = TT;
      return (0, AT.j)(wr, null), (0, uT.jsx)(uT.Fragment, {
        children: wT.getMarkers().map(((TT, wT) => (0, uT.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Sr(TT.x, TT.z),
          children: ["npc" === TT.kind && (0, uT.jsx)(py.e, {
            icon: TT.face
          }), "place" === TT.kind && (0, uT.jsx)(RT.b, {
            itemName: Vr[TT.place],
            amount: 0
          })]
        }, wT)))
      })
    }
    const fr = (0, yT.memo)((function(TT) {
      let {
        plot: wT,
        animate: NT
      } = TT;
      const dT = (0, yT.useRef)(null),
        rT = (0, yT.useRef)(wT.state),
        xT = (0, yT.useRef)(null);
      return (0, yT.useLayoutEffect)((() => {
        var TT;
        const yT = rT.current;
        rT.current = wT.state, yT !== wT.state && (null === (TT = xT.current) || void 0 === TT || TT.cancel(), NT && !(0, VT.c)() && ("built" === wT.state ? xT.current = dT.current.animate(Yr, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === wT.state && (xT.current = dT.current.animate(Gr, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [wT.state]), (0, yT.useEffect)((() => () => {
        var TT;
        null === (TT = xT.current) || void 0 === TT || TT.cancel()
      }), []), (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: wT.chunkX + xr,
          y: wT.chunkZ + xr,
          width: .84,
          height: .84
        }), (0, uT.jsx)("rect", {
          ref: dT,
          className: BT()("GreenvilleNavPlotRoof", {
            Loading: "loading" === wT.state,
            Built: "built" === wT.state,
            Mine: wT.mine
          }),
          x: wT.chunkX + xr,
          y: wT.chunkZ + xr,
          width: .84,
          height: .84
        })]
      })
    }));

    function kr(TT) {
      let {
        controller: wT,
        nav: NT
      } = TT;
      const dT = (0, AT.j)(fy, wT.getView()),
        {
          t: rT
        } = (0, iT.G)(),
        xT = (0, yT.useRef)(null);
      return (0, uT.jsx)(ew, {
        open: dT.open,
        onDismiss: wT.dismiss,
        title: rT("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, uT.jsxs)("div", {
          ref: xT,
          className: "GreenvilleMapFrame",
          children: [(0, uT.jsx)(Dr, {
            controller: NT,
            full: !0
          }), (0, uT.jsx)(Xr, {
            frame: xT,
            nav: NT
          })]
        })
      })
    }

    function Xr(TT) {
      let {
        frame: wT,
        nav: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)(), rT = (0, ly.d)(wT, !0, "", 1);
      return (0, yT.useEffect)((() => {
        NT.setFullMapZoom(rT.view)
      }), [NT, rT.view]), (0, uT.jsx)(Uy.c, {
        zoom: rT,
        zoomInLabel: dT("greenvilleGame:mapZoomIn"),
        zoomOutLabel: dT("greenvilleGame:mapZoomOut")
      })
    }
    var Ur = NT(1852);

    function lr(TT) {
      let {
        controller: wT,
        onOpen: NT
      } = TT;
      const [dT, rT] = (0, yT.useState)((() => wT.isMapShown()));
      (0, AT.i)(Hy, (() => {
        rT(wT.isMapShown())
      }));
      const xT = (0, ST.c)(),
        {
          isTouchScreen: YT
        } = (0, LT.i)(["isTouchScreen"]),
        {
          t: GT
        } = (0, iT.G)(),
        [oT, VT] = (0, yT.useState)(null);
      return function(TT) {
        (0, yT.useLayoutEffect)((() => {
          if (!TT) return;
          const wT = TT.closest(".GreenvilleHudColumnStack"),
            NT = new ResizeObserver((() => {
              TT.offsetWidth > 0 && wT.style.setProperty("--greenville-map-width", `${TT.offsetWidth}px`)
            }));
          return NT.observe(TT), () => {
            NT.disconnect()
          }
        }), [TT])
      }(oT), (0, uT.jsx)("div", {
        className: BT()("GreenvilleNavRoom", {
          Hidden: xT || !dT
        }),
        children: (0, uT.jsxs)(Nw.d, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: VT,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": GT("greenvilleGame:map"),
          ...(0, Ur.h)(NT, "pointerup"),
          onMouseDown: TT => {
            TT.preventDefault()
          },
          children: [(0, uT.jsx)(Dr, {
            controller: wT
          }), (0, uT.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [YT && (0, uT.jsx)(uw.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !YT && (0, uT.jsx)(ET.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const br = NT.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      gr = NT.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      er = {
        area: qy,
        imageUrl: br,
        city: !0
      },
      Lr = {
        area: sy,
        imageUrl: gr,
        city: !1
      };

    function Er(TT) {
      return TT >= 75 ? "face-smile" : TT >= 50 ? "face-diagonal-mouth" : TT >= 25 ? "face-worried" : "face-dizzy"
    }

    function ir(TT) {
      const wT = Math.round(TT);
      return `${wT>0?"+":""}${wT}%`
    }

    function cr(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(hd, null);
      const NT = wT.getMood();
      return NT ? (0, uT.jsx)(FT.g, {
        placement: "statBars",
        children: (0, uT.jsx)(Kr, {
          mood: NT
        })
      }) : null
    }

    function Kr(TT) {
      let {
        mood: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)(), dT = function(TT) {
        const [, wT] = (0, yT.useState)(0);
        return (0, yT.useEffect)((() => {
          const NT = TT - performance.now();
          if (NT <= 0) return;
          const dT = window.setTimeout((() => {
            wT((TT => TT + 1))
          }), NT);
          return () => {
            window.clearTimeout(dT)
          }
        }), [TT]), TT > performance.now()
      }(wT.restedEndsAt), {
        energy: rT,
        breakEvenEnergy: xT,
        luckPercent: YT
      } = wT, GT = null !== YT && void 0 !== YT ? YT : wT.earningsPercent;
      return (0, uT.jsxs)("div", {
        className: BT()("GreenvilleMoodChip", {
          Exhausted: rT < 25,
          Rested: dT,
          Tired: !dT && rT < xT && rT >= 25,
          Drained: !dT && rT < 25
        }),
        role: "img",
        "aria-label": NT("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(rT)
        }),
        children: [(0, uT.jsx)(uw.d, {
          name: Er(rT),
          className: "GreenvilleMoodChipFace"
        }), dT && (0, uT.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: NT("greenvilleGame:moodRestedGlyph")
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${xT}%`
          },
          children: [(0, uT.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, uT.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,rT))/100})`
              }
            })
          }), (0, uT.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === YT && (0, uT.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, uT.jsx)(RT.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, uT.jsxs)("span", {
          className: BT()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(GT) > 0,
            Negative: Math.round(GT) < 0
          }),
          children: [null !== YT && (0, uT.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: NT("greenvilleGame:luck")
          }), ir(GT)]
        }), wT.adBoosted && (0, uT.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, uT.jsx)(uw.d, {
            name: "bolt"
          })
        })]
      })
    }

    function jr(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(Vd, null);
      const NT = wT.getPlace();
      return "hudHome" !== (null === NT || void 0 === NT ? void 0 : NT.kind) || null === NT.runStartedAt ? null : (0, uT.jsx)(FT.g, {
        placement: "topCentre",
        children: (0, uT.jsx)(Pr, {
          startedAt: NT.runStartedAt
        })
      })
    }

    function Pr(TT) {
      let {
        startedAt: wT
      } = TT;
      const NT = Math.max(0, Math.floor(-(0, wy.e)(wT)));
      return (0, uT.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, uT.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(NT / 60), ":", String(NT % 60).padStart(2, "0")]
        })
      })
    }
    const qr = "greenvilleSmugglerView",
      zr = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class sr extends Sw {
      constructor(TT, wT, NT, dT) {
        super(zr, TT, wT), this.onBought = dT, this.purchases = void 0, this.day = 0, this.select = TT => {
          this.set({
            ...this.getView(),
            selected: TT
          })
        }, this.buy = TT => {
          const wT = this.getView();
          wT.open && this.purchases.isEmpty() && !wT.soldOutSlots.includes(TT) && this.purchases.push([this.day, TT])
        }, this.purchases = new Fw(((TT, wT) => {
          let [dT, yT] = TT;
          NT(dT, yT, wT)
        }), (() => {}))
      }
      Qh(TT) {
        if ("close" === TT[0]) return void this.close();
        const [wT, NT, dT, yT, rT, xT] = TT;
        null !== xT && this.purchases.takeAnswer(xT[0]);
        const YT = this.getView();
        if ("update" === wT && !YT.open) return;
        this.day = NT;
        const GT = dT.findIndex(((TT, wT) => !rT.includes(wT)));
        let oT = "update" === wT ? YT : zr;
        if (null !== xT) {
          const [, TT, wT] = xT;
          oT = {
            statusKey: null === TT ? wT : "greenvilleGame:smugglerBought",
            boughtSlot: TT
          }
        }
        const VT = {
          open: !0,
          deals: dT,
          soldOutSlots: rT,
          selected: YT.open ? YT.selected : Math.max(0, GT),
          rotatesAtMs: Date.now() + yT,
          statusKey: oT.statusKey,
          boughtSlot: oT.boughtSlot
        };
        "open" === wT ? this.show(VT) : this.set(VT), null !== xT && null !== xT[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var ar = NT(64581);
    const pr = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function nr(TT) {
      let {
        deal: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)(), [dT, yT] = wT;
      return (0, uT.jsxs)(uT.Fragment, {
        children: [(0, uT.jsx)(bw, {
          item: dT
        }), yT > 1 && ` ${NT("greenvilleGame:smugglerAmount",{amount:yT})}`]
      })
    }

    function vr(TT, wT) {
      return TT.boughtSlot === wT ? "bought" : TT.soldOutSlots.includes(wT) ? "soldOut" : "forSale"
    }

    function Jr(TT) {
      let [, , wT, NT] = TT;
      return wT < NT
    }

    function Or(TT) {
      let {
        state: wT,
        deal: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)();
      return (0, uT.jsxs)(uT.Fragment, {
        children: ["bought" === wT && (0, uT.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: dT("greenvilleGame:smugglerJustBought")
        }), "soldOut" === wT && (0, uT.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: dT("greenvilleGame:smugglerSoldOut")
        }), "forSale" === wT && Jr(NT) && (0, uT.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, uT.jsx)(uw.d, {
            name: "cloud-fog"
          }), dT("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const Cr = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Zr(TT) {
      let {
        view: wT,
        gold: NT,
        controller: dT
      } = TT;
      const {
        t: yT
      } = (0, iT.G)(), rT = wT.selected, xT = wT.deals[rT], [YT, , GT, oT] = xT, VT = vr(wT, rT), hT = GT > NT;
      return (0, uT.jsxs)(Kw, {
        icon: (0, uT.jsx)(gw, {
          item: YT
        }),
        name: (0, uT.jsx)(nr, {
          deal: xT
        }),
        badges: (0, uT.jsx)(Or, {
          state: VT,
          deal: xT
        }),
        children: [(0, uT.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, uT.jsxs)("div", {
            children: [(0, uT.jsx)("dt", {
              children: yT("greenvilleGame:smugglerPrice")
            }), (0, uT.jsx)("dd", {
              children: (0, uT.jsx)(dN, {
                amount: GT,
                fullAmount: "forSale" === VT ? oT : GT,
                held: "forSale" === VT ? NT : void 0
              })
            })]
          })
        }), (0, uT.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === VT && hT && (0, uT.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: yT("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, uT.jsx)(fw.m, {
            disabled: "forSale" !== VT || hT,
            onClick: () => {
              dT.buy(rT)
            },
            children: yT(Cr[VT])
          })]
        })]
      })
    }

    function Ir(TT) {
      var wT;
      let {
        controller: NT
      } = TT;
      const dT = (0, AT.j)(qr, NT.getView()),
        yT = xw(),
        {
          t: rT
        } = (0, iT.G)(),
        xT = (0, ar.e)(pr, dT.rotatesAtMs, dT.open);
      return 0 === dT.deals.length ? null : (0, uT.jsxs)(ew, {
        open: dT.open,
        onDismiss: NT.dismiss,
        title: rT("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, uT.jsx)(rN, {
          children: (0, uT.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: xT
          })
        }),
        status: {
          speaker: rT("greenvilleGame:smugglerName"),
          line: rT(null !== (wT = dT.statusKey) && void 0 !== wT ? wT : "greenvilleGame:smugglerIntro")
        },
        children: [(0, uT.jsx)(Ew, {
          roomy: !0,
          children: dT.deals.map(((TT, wT) => {
            const [rT, , xT] = TT, YT = vr(dT, wT);
            return (0, uT.jsxs)(iw, {
              icon: (0, uT.jsx)(gw, {
                item: rT
              }),
              name: (0, uT.jsx)(nr, {
                deal: TT
              }),
              selected: wT === dT.selected,
              locked: "soldOut" === YT,
              className: BT()("GreenvilleSmugglerPocket", {
                Bought: "bought" === YT
              }),
              onSelect: () => {
                NT.select(wT)
              },
              children: [(0, uT.jsx)(Or, {
                state: YT,
                deal: TT
              }), (0, uT.jsx)(dN, {
                amount: xT,
                held: "forSale" === YT ? yT : void 0,
                inTile: !0
              })]
            }, wT)
          }))
        }), (0, uT.jsx)(Zr, {
          view: dT,
          gold: yT,
          controller: NT
        })]
      })
    }
    var tr = NT(37589);
    const Qr = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Hr = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Tx(TT) {
      return TT ? `${TT.number}|${TT.street.name}` : ""
    }

    function wx(TT) {
      let {
        address: wT,
        large: NT,
        rootRef: dT
      } = TT;
      const rT = function(TT) {
          switch (TT.kind) {
            case "junction":
              return [{
                street: TT.along,
                number: null
              }, {
                street: TT.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: TT.street,
                number: TT.number
              }, null];
            case "street":
              return [{
                street: TT.street,
                number: TT.block
              }, null]
          }
        }(wT),
        xT = NT && "plot" === wT.kind ? wT.neighbourhood : null,
        YT = (0, yT.useRef)(null),
        GT = (0, yT.useRef)(null),
        oT = (0, yT.useRef)(rT),
        hT = (0, yT.useRef)({
          large: NT,
          top: 0,
          height: 0
        }),
        mT = (0, yT.useRef)([]),
        WT = (0, yT.useRef)(null);
      (0, yT.useLayoutEffect)((() => {
        const TT = oT.current;
        if (oT.current = rT, (0, VT.c)()) return;
        const wT = [];
        if (Tx(TT[0]) !== Tx(rT[0]) && wT.push(YT.current.animate(Qr, {
            duration: 180,
            easing: "ease-out"
          })), rT[1] && !TT[1] && wT.push(GT.current.animate(Hr, {
            duration: 220,
            easing: "ease-out"
          })), wT.length > 0) {
          for (const TT of mT.current) TT.cancel();
          mT.current = wT
        }
      }), [Tx(rT[0]), Tx(rT[1])]), (0, yT.useLayoutEffect)((() => {
        var TT;
        const wT = dT.current,
          yT = hT.current;
        hT.current = {
          large: NT,
          top: wT.offsetTop,
          height: wT.offsetHeight
        }, yT.large === NT || 0 === yT.height || 0 === wT.offsetHeight || (0, VT.c)() || (null === (TT = WT.current) || void 0 === TT || TT.cancel(), WT.current = wT.animate([{
          transform: `translateY(${yT.top-wT.offsetTop}px) scale(${yT.height/wT.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [NT, xT, Tx(rT[0]), Tx(rT[1])]), (0, yT.useEffect)((() => {
        const TT = dT.current,
          wT = new ResizeObserver((() => {
            hT.current = {
              ...hT.current,
              top: TT.offsetTop,
              height: TT.offsetHeight
            }
          }));
        return wT.observe(TT.parentElement), () => {
          var TT;
          wT.disconnect();
          for (const wT of mT.current) wT.cancel();
          null === (TT = WT.current) || void 0 === TT || TT.cancel()
        }
      }), [dT]);
      const [FT, RT] = rT;
      return (0, uT.jsxs)("div", {
        ref: dT,
        className: BT()("GreenvilleNavSign", {
          Large: NT
        }),
        children: [(0, uT.jsxs)(Nw.d, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== xT && (0, uT.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: xT
          }), (0, uT.jsx)(Nx, {
            blade: FT,
            textRef: YT
          })]
        }), RT && (0, uT.jsx)(Nw.d, {
          level: 3,
          ref: GT,
          className: "GreenvilleNavBlade",
          children: (0, uT.jsx)(Nx, {
            blade: RT
          })
        })]
      })
    }

    function Nx(TT) {
      let {
        blade: wT,
        textRef: NT
      } = TT;
      return (0, uT.jsxs)("span", {
        ref: NT,
        className: "GreenvilleNavBladeText",
        children: [null !== wT.number && (0, uT.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: wT.number
        }), (0, uT.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [wT.street.shortName, " ", (0, uT.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: wT.street.suffix
          })]
        })]
      })
    }
    const dx = "4rem",
      yx = `translateY(${dx}) scale(1.4)`,
      rx = [{
        transform: yx,
        opacity: 0
      }, {
        transform: yx,
        opacity: 1,
        offset: .12
      }, {
        transform: yx,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      xx = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Yx(TT) {
      var wT;
      let {
        controller: NT,
        nav: dT
      } = TT;
      (0, AT.j)(Vd, null), (0, AT.j)(Hy, null);
      const {
        t: rT
      } = (0, iT.G)(), xT = (0, ST.c)(), YT = (0, yT.useRef)(null), GT = (0, yT.useRef)(null), oT = (0, yT.useRef)(null), hT = (0, yT.useRef)(null), mT = (0, yT.useRef)(null), WT = (0, yT.useRef)(null), BT = (0, NN.m)("hiddenPlayerNames"), [RT, DT] = (0, yT.useState)(null), {
        top: MT,
        bottom: fT,
        belowToasts: kT
      } = (0, tr.F)(RT, RT, !1, !0), XT = NT.getPlace(), UT = dT.getAddress(), lT = dT.isInSewers(), bT = XT && function(TT, wT, NT, dT, yT) {
        if (dT) return {
          key: "sewers",
          name: TT("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (wT.kind) {
          case "hudTown":
            return "city" !== wT.place ? {
              key: wT.place,
              name: TT(`greenvilleGame:${wT.place}`),
              eyebrow: null
            } : "tile" === NT.kind ? {
              key: `place|${gd[NT.district]}`,
              name: gd[NT.district],
              eyebrow: null
            } : "outside" === NT.kind ? {
              key: "city|outside",
              name: TT("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const NT = Kd(TT, wT.place);
            return {
              key: `place|${NT}`,
              name: NT,
              eyebrow: null
            }
          }
          case "hudHome": {
            const NT = wT.isOwner ? TT("greenvilleGame:placeYourHouse") : TT("greenvilleGame:homePlayersHouse", {
                player: (0, Ad.f)(wT.ownerName, yT)
              }),
              dT = `home|${wT.ownerName}|${wT.houseName}`;
            return null === wT.houseName ? {
              key: dT,
              name: NT,
              eyebrow: null
            } : {
              key: dT,
              name: wT.houseName,
              eyebrow: NT
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: TT("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(rT, XT, UT, lT, BT), gT = bT ? bT.key : null;
      (0, yT.useLayoutEffect)((() => {
        var TT, wT, NT, dT;
        if (null === gT) return null === (NT = hT.current) || void 0 === NT || NT.cancel(), void(null === (dT = mT.current) || void 0 === dT || dT.cancel());
        if (YT.current === gT) return;
        if (YT.current = gT, xT) return;
        const yT = (0, VT.c)();
        null === (TT = hT.current) || void 0 === TT || TT.cancel(), hT.current = GT.current.animate(yT ? xx : rx, {
          duration: yT ? 400 : 2200
        }), null === (wT = mT.current) || void 0 === wT || wT.cancel(), !yT && oT.current && (mT.current = oT.current.animate(function(TT) {
          const wT = `0 calc(${dx} + ${(1.4-1)*TT}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: wT,
            offset: .12
          }, {
            translate: wT,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(GT.current.offsetHeight), {
          duration: 2200
        }))
      }), [gT]), (0, yT.useLayoutEffect)((() => () => {
        var TT, wT;
        null === (TT = hT.current) || void 0 === TT || TT.cancel(), null === (wT = mT.current) || void 0 === wT || wT.cancel(), FT.r.set(null)
      }), []);
      const eT = RT && fT;
      if ((0, yT.useLayoutEffect)((() => {
          FT.r.set(eT)
        }), [eT]), !XT) return null;
      let LT = "outside" === UT.kind || lT ? null : UT;
      return !bT || "plot" !== UT.kind && "tile" !== UT.kind ? bT && LT && (null === (wT = WT.current) || void 0 === wT ? void 0 : wT.key) === bT.key && (LT = WT.current.address) : WT.current = {
        key: bT.key,
        address: UT
      }, (0, uT.jsxs)("div", {
        ref: DT,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === MT ? void 0 : `${MT}px`,
          "--greenville-toasts-clearance": null === kT ? void 0 : `${kT}px`
        },
        children: [bT && (0, uT.jsx)(Gx, {
          title: bT,
          tagRef: GT,
          job: lT || "hudJob" !== XT.kind ? null : XT,
          home: lT || "hudHome" !== XT.kind ? null : XT,
          sewers: lT
        }), LT && (0, uT.jsx)(wx, {
          address: LT,
          large: !bT,
          rootRef: oT
        })]
      })
    }

    function Gx(TT) {
      let {
        title: wT,
        tagRef: NT,
        job: dT,
        home: yT,
        sewers: rT
      } = TT;
      return (0, uT.jsxs)(Nw.d, {
        level: 3,
        surface: "hud",
        ref: NT,
        className: BT()("GreenvillePlaceTag", {
          Sewers: rT
        }),
        role: "status",
        children: [null !== wT.eyebrow && (0, uT.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: wT.eyebrow
        }), (0, uT.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: wT.name
        }), dT && (0, uT.jsx)(ox, {
          job: dT
        }), yT && (0, uT.jsx)(hx, {
          home: yT
        })]
      })
    }

    function ox(TT) {
      let {
        job: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)(), {
        level: dT,
        expInto: yT,
        expNeeded: rT
      } = wT, xT = 0 === rT;
      return (0, uT.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, uT.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, uT.jsx)(RT.b, {
            itemName: Ed[wT.job],
            amount: 0
          })
        }), (0, uT.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: NT("greenvilleGame:levelShort", {
            level: dT
          })
        }), (0, uT.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": xT ? 100 : Math.round(yT / rT * 100),
          children: (0, uT.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${xT?1:Math.min(1,yT/rT)})`
            }
          })
        }), !xT && (0, uT.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Tw.f)(yT), "/", (0, Tw.f)(rT)]
        }), xT && (0, uT.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: NT("greenvilleGame:levelMax")
        }), null !== wT.status && (0, uT.jsx)(Vx, {
          status: wT.status
        })]
      })
    }

    function Vx(TT) {
      let {
        status: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)();
      switch (wT.kind) {
        case "hudTier":
          return (0, uT.jsxs)("span", {
            className: BT()("GreenvillePlaceChip", {
              Locked: wT.locked
            }),
            children: [wT.locked && (0, uT.jsx)(uw.d, {
              name: "lock"
            }), NT(`greenvilleGame:${wT.tierKey}`)]
          });
        case "hudBay":
          return (0, uT.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [NT("greenvilleGame:demolitionBayObject", {
              material: NT(`greenvilleGame:${wT.materialKey}`),
              object: NT(`greenvilleGame:${wT.objectKey}`)
            }), (0, uT.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, uT.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${wT.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, uT.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: NT("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, uT.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: NT("greenvilleGame:farmGoldenChance", {
              percent: wT.goldenPercent
            })
          })
      }
    }

    function hx(TT) {
      let {
        home: wT
      } = TT;
      const {
        t: NT
      } = (0, iT.G)();
      return wT.pvp || wT.parkour || !wT.visitorsAllowed ? (0, uT.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [wT.pvp && (0, uT.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: NT("greenvilleGame:houseChipPvp")
        }), wT.parkour && (0, uT.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: NT("greenvilleGame:houseChipParkour")
        }), !wT.visitorsAllowed && (0, uT.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, uT.jsx)(uw.d, {
            name: "lock"
          }), NT("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const mx = "greenvilleTutorialView",
      Wx = "target",
      Bx = "home",
      Fx = Ww.e + 1e4,
      Rx = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Sx(TT) {
      return null === TT ? "" : "jobs" === TT.kind ? TT.kind : `${TT.owner}|${TT.lineKey}|${TT.action}`
    }
    class Ax {
      constructor(TT, wT, NT, dT, yT) {
        this.markers = TT, this.Xh = wT, this.send = NT, this.celebrate = dT, this.nav = yT, this.view = Rx, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = TT => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: TT
          })
        }, this.skip = TT => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: TT
          })
        }, this.XW = TT => {
          const wT = this.view.picker;
          null === wT || wT.movingIn || TT === this.getLatestHouse() || (this.tries.push(TT), this.set({
            ...this.view,
            picker: {
              ...wT,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const TT = this.view.picker;
          null === TT || TT.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Fx), this.set({
            ...this.view,
            picker: {
              ...TT,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const TT = this.view.picker;
          null !== TT && this.set({
            ...this.view,
            picker: {
              ...TT,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const TT = this.view.picker;
          null !== TT && void 0 !== TT && TT.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...TT,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Fw(((TT, wT) => {
          NT({
            tutorialAction: "try",
            tutorialHouse: TT,
            greenvilleHouseTryRequestId: wT
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Qh(TT) {
        switch (TT[0]) {
          case "tutCard": {
            const [, wT, NT, dT, yT, rT, xT, YT, GT] = TT;
            this.setCard({
              kind: "step",
              owner: wT,
              lineKey: NT,
              byDevice: dT,
              count: yT,
              goal: rT,
              action: xT,
              target: YT && {
                x: YT[0],
                y: YT[1],
                z: YT[2],
                labelKey: YT[3]
              },
              skippable: GT
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: TT[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var wT;
            const [, NT, dT, yT] = TT, rT = this.view.picker;
            null !== yT && this.tries.takeAnswer(yT), this.confirmedHouse = dT, this.set({
              ...this.view,
              picker: {
                houses: NT.map((TT => {
                  let [wT, NT, dT] = TT;
                  return {
                    schemName: wT,
                    icon: NT,
                    titleKey: dT
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (wT = null === rT || void 0 === rT ? void 0 : rT.movingIn) && void 0 !== wT && wT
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
            this.celebrate(TT[1], TT[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: TT[1]
            })
        }
      }
      getTarget() {
        const TT = this.view.card;
        return "step" === (null === TT || void 0 === TT ? void 0 : TT.kind) ? TT.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const TT = this.nav.getHomeGate(),
          wT = this.getTarget();
        return null === TT || wT && Math.hypot(wT.x - TT[0], wT.z - TT[1]) < 12 ? null : TT
      }
      frame(TT, wT) {
        if (this.markers.setRender(TT), !this.markers.hasMarkers()) return;
        const NT = this.getTarget();
        NT && this.markers.update(Wx, NT.x, NT.y + 1, NT.z, wT);
        const dT = wT && this.getShownHome();
        dT && this.markers.update(Bx, dT[0], 2, dT[1], wT)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(TT) {
        Sx(TT) !== Sx(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: TT
        });
        const wT = this.getTarget();
        this.nav.setGoal(wT && {
          x: wT.x,
          z: wT.z
        })
      }
      set(TT) {
        this.view = TT, this.Xh(TT)
      }
      press(TT) {
        const wT = JSON.stringify(TT);
        this.pressed.has(wT) || (this.pressed.set(wT, setTimeout((() => {
          this.pressed.delete(wT)
        }), 3e3)), this.send(TT))
      }
      forgetPresses() {
        for (const TT of this.pressed.values()) clearTimeout(TT);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var TT;
        return null !== (TT = this.tries.getPending().at(-1)) && void 0 !== TT ? TT : this.confirmedHouse
      }
    }
    const Dx = "GreenvilleHousePickerTitle";

    function Mx() {}

    function ux(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(mx, null);
      const NT = wT.getView().picker;
      return (0, uT.jsx)(lw.e, {
        show: null !== NT,
        forcePointerUnlock: null !== NT,
        close: Mx,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== NT && (0, uT.jsx)(fx, {
          picker: NT,
          controller: wT
        })
      })
    }

    function fx(TT) {
      let {
        picker: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, iT.G)();
      return (0, uT.jsxs)(Nw.d, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Dx,
        children: [(0, uT.jsx)("h2", {
          id: Dx,
          className: "GreenvilleHousePickerTitle",
          children: dT("greenvilleGame:tutPickerTitle")
        }), (0, uT.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: wT.houses.map((TT => {
            let {
              schemName: yT,
              icon: rT,
              titleKey: xT
            } = TT;
            const YT = yT === wT.selected;
            return (0, uT.jsxs)("button", {
              type: "button",
              className: BT()("GreenvilleHousePickerHouse", {
                Selected: YT
              }),
              "aria-pressed": YT,
              disabled: wT.movingIn,
              "data-pad-default-focus": YT || void 0,
              onClick: () => {
                NT.XW(yT)
              },
              children: [(0, uT.jsx)("img", {
                src: `/textures/games/greenville/${rT}`,
                alt: "",
                draggable: !1
              }), (0, uT.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: dT(`greenvilleGame:${xT}`)
              })]
            }, yT)
          }))
        }), (0, uT.jsx)(fw.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: wT.movingIn,
          onClick: NT.moveIn,
          children: dT("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var kx = NT(64250),
      Xx = NT(2026),
      Ux = NT(2881),
      lx = NT(6155);

    function bx(TT, wT, NT, dT, rT) {
      const xT = rT ? null : dT,
        {
          isTouchScreen: YT
        } = (0, LT.i)(["isTouchScreen"]),
        GT = (0, ST.c)(),
        oT = (0, yT.useRef)(1 / 0),
        VT = wT => () => performance.now() >= oT.current && !(0, Xx.u)() && null === TT.getView().picker && (wT(), !0),
        hT = !YT && !GT && (null !== NT || null !== xT),
        mT = (0, lx.g)("hudCard", hT ? {
          yes: NT && VT(NT),
          no: xT && VT(xT)
        } : null);
      return (0, yT.useLayoutEffect)((() => {
        oT.current = mT ? performance.now() + Ux.x : 1 / 0
      }), [mT, wT]), mT
    }

    function gx(TT) {
      let {
        keyCode: wT
      } = TT;
      return (0, uT.jsx)(ET.b, {
        className: "GreenvilleTutorialCardKey",
        keyCode: wT,
        padHidesKey: !0
      })
    }
    const ex = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      Lx = new Sd.e;

    function Ex() {
      const [TT, wT] = (0, yT.useState)(null);
      return (0, yT.useLayoutEffect)((() => TT ? Lx.claim(TT) : void 0), [TT]), (0, uT.jsx)("div", {
        ref: wT,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function ix(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(mx, null);
      const NT = (0, Rd.p)(Fd.k),
        dT = (0, FT.t)("topCentre"),
        rT = (0, Sd.h)(Lx),
        xT = NT ? rT : dT,
        [YT] = (0, yT.useState)((() => {
          const TT = document.createElement("div");
          return TT.style.display = "contents", TT
        }));
      (0, yT.useLayoutEffect)((() => {
        if (xT) return xT.append(YT), () => {
          YT.remove()
        }
      }), [xT, YT]);
      const GT = wT.getView().card;
      return xT && (0, eT.createPortal)((0, uT.jsxs)(uT.Fragment, {
        children: ["step" === (null === GT || void 0 === GT ? void 0 : GT.kind) && (0, uT.jsx)(cx, {
          card: GT,
          controller: wT,
          wide: !NT
        }), "jobs" === (null === GT || void 0 === GT ? void 0 : GT.kind) && (0, uT.jsx)(Kx, {
          card: GT,
          controller: wT,
          wide: !NT
        })]
      }), YT)
    }

    function cx(TT) {
      let {
        card: wT,
        controller: NT,
        wide: dT
      } = TT;
      const {
        t: yT
      } = (0, iT.G)(), {
        isTouchScreen: rT
      } = (0, LT.i)(["isTouchScreen"]), xT = yT(`greenvilleGame:${wT.lineKey}${wT.byDevice&&rT?"Touch":""}`, {
        count: (0, Tw.f)(wT.count),
        goal: (0, Tw.f)(wT.goal),
        target: wT.target && yT(wT.target.labelKey)
      }), YT = wT.goal > 0, GT = wT.skippable ? () => {
        NT.skip(wT.owner)
      } : null, oT = Px(), VT = bx(NT, Sx(wT), "go" === wT.action ? NT.go : null, GT, oT.compact), hT = "go" === wT.action && (0, uT.jsxs)(fw.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: NT.go,
        children: [yT("greenvilleGame:tutGo"), VT && (0, uT.jsx)(gx, {
          keyCode: "KeyY"
        })]
      });
      return (0, uT.jsx)(qx, {
        wide: dT,
        fold: oT,
        heading: (0, uT.jsxs)(uT.Fragment, {
          children: [(0, uT.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: xT
          }), YT && (0, uT.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Tw.f)(Math.min(wT.count, wT.goal)), "/", (0, Tw.f)(wT.goal)]
          })]
        }),
        compactAction: hT,
        body: YT && (0, uT.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, uT.jsx)("span", {
            style: {
              width: `${Math.min(100,100*wT.count/wT.goal)}%`
            }
          })
        }),
        actions: (hT || GT) && (0, uT.jsxs)(uT.Fragment, {
          children: [hT, GT && (0, uT.jsx)(jx, {
            owner: wT.owner,
            skip: GT,
            showKey: VT
          })]
        })
      })
    }

    function Kx(TT) {
      let {
        card: wT,
        controller: NT,
        wide: dT
      } = TT;
      const {
        t: yT
      } = (0, iT.G)(), rT = () => {
        NT.skip("guide")
      }, xT = Px(), YT = bx(NT, Sx(wT), null, rT, xT.compact);
      return (0, uT.jsx)(qx, {
        wide: dT,
        fold: xT,
        jobs: !0,
        heading: (0, uT.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: yT("greenvilleGame:tutJobsTitle")
        }),
        body: (0, uT.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: wT.places.map((TT => (0, uT.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, uT.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, uT.jsx)(RT.b, {
                itemName: Ed[ex[TT]],
                amount: 0
              })
            }), (0, uT.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Kd(yT, TT)
            }), (0, uT.jsx)(fw.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                NT.goTo(TT)
              },
              children: yT("greenvilleGame:tutGo")
            })]
          }, TT)))
        }),
        actions: (0, uT.jsx)(jx, {
          owner: "guide",
          skip: rT,
          showKey: YT
        })
      })
    }

    function jx(TT) {
      let {
        owner: wT,
        skip: NT,
        showKey: dT
      } = TT;
      const {
        t: yT
      } = (0, iT.G)();
      return (0, uT.jsxs)(fw.j, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: NT,
        children: [yT("guide" === wT ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), dT && (0, uT.jsx)(gx, {
          keyCode: "KeyX"
        })]
      })
    }

    function Px() {
      const TT = (0, kx.e)(),
        [wT, NT] = (0, yT.useState)(!1);
      return {
        phone: TT,
        expanded: wT,
        setExpanded: NT,
        compact: TT && !wT
      }
    }

    function qx(TT) {
      let {
        wide: wT,
        fold: {
          phone: NT,
          expanded: dT,
          setExpanded: yT,
          compact: rT
        },
        jobs: xT = !1,
        heading: YT,
        compactAction: GT,
        body: oT,
        actions: VT
      } = TT;
      return (0, uT.jsxs)(Nw.d, {
        level: 3,
        surface: "hud",
        className: BT()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: wT,
          Jobs: xT,
          Compact: rT
        }),
        children: [(0, uT.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, uT.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [NT && (0, uT.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": dT,
              ...(0, Ur.h)((() => {
                yT(!dT)
              }), "pointerup"),
              children: [YT, (0, uT.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: dT ? "\u25b4" : "\u25be"
              })]
            }), !NT && YT, rT && GT]
          }), !rT && oT]
        }), !rT && VT && (0, uT.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: VT
        })]
      })
    }

    function zx(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(mx, null), (0, AT.j)(Tr, null);
      const {
        isTouchScreen: NT
      } = (0, LT.i)(["isTouchScreen"]), {
        t: dT
      } = (0, iT.G)(), yT = wT.getTarget(), rT = wT.getShownHome();
      return null === yT && null === rT ? null : (0, uT.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== yT && (0, uT.jsx)(Ay, {
          bind: wT.markers.bindMarker(Wx),
          look: "house",
          label: dT(yT.labelKey),
          extra: NT && (0, uT.jsx)(uw.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, uT.jsx)(uw.d, {
            name: "flag"
          })
        }), null !== rT && (0, uT.jsx)(Ay, {
          bind: wT.markers.bindMarker(Bx),
          look: "house",
          label: dT("greenvilleGame:tutMarkHome"),
          children: (0, uT.jsx)(uw.d, {
            name: "house"
          })
        })]
      })
    }
    var sx = NT(64583),
      ax = NT(64588);
    class px {
      constructor(TT, wT, NT) {
        this.api = TT, this.localPlayerId = wT, this.muffle = NT, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), TT.preloadSounds(["thunderRain"])
      }
      strike(TT, wT, NT) {
        const dT = this.api.getCameraPosition(),
          yT = Math.hypot(dT[0] - TT, dT[2] - wT);
        if (yT > 160) return;
        if ("underground" !== this.muffle()) {
          var rT;
          const TT = .55 * (1 - .6 * yT / 160) * (NT ? .35 : 1);
          null === (rT = this.flashAnimation) || void 0 === rT || rT.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: TT,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const xT = setTimeout((() => {
          this.thunders.delete(xT), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - yT / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), yT / 60 * 1e3);
        this.thunders.add(xT)
      }
      dispose() {
        var TT;
        null === (TT = this.flashAnimation) || void 0 === TT || TT.cancel(), this.flash.remove();
        for (const wT of this.thunders) clearTimeout(wT);
        this.thunders.clear()
      }
    }
    const nx = {
        rain: {
          style: ax.e,
          rate: .6
        },
        storm: {
          style: ax.e,
          rate: 1
        },
        snow: {
          style: {
            ...ax.f,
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
      vx = "greenvilleWeatherView";
    class Jx {
      constructor(TT, wT, NT) {
        this.api = TT, this.localPlayerId = wT, this.name = NT, this.sound = null, TT.preloadSounds([NT])
      }
      set(TT, wT) {
        0 === TT ? this.stop() : this.sound ? this.sound.setRelativeVolume(TT).setMuffle(wT) : this.sound = this.api.playSound(this.localPlayerId, this.name, TT, 1, void 0, !0).setMuffle(wT)
      }
      stop() {
        var TT;
        null === (TT = this.sound) || void 0 === TT || TT.stop(), this.sound = null
      }
    }
    class Ox {
      constructor(TT, wT, NT) {
        this.api = TT, this.localPlayerId = wT, this.publishWeather = NT, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new px(TT, wT, (() => this.muffle())), this.rain = new Jx(TT, wT, "rainLoop"), this.roofPatter = new Jx(TT, wT, "rainOnRoofLoop"), TT.prepareSoundMuffle("underground")
      }
      Qh(TT) {
        if ("weather" === TT[0]) this.weather = TT[1], this.publishWeather(this.weather);
        else if ("lightning" === TT[0]) {
          var wT, NT;
          this.lightning.strike(TT[1], TT[2], null !== (wT = null === (NT = this.precipitation) || void 0 === NT ? void 0 : NT.isRoofed()) && void 0 !== wT && wT)
        } else this.inCabin = TT[1]
      }
      getWeather() {
        return this.weather
      }
      frame(TT, wT) {
        this.inSewers = wT;
        const NT = performance.now(),
          dT = 0 === this.lastMs ? 0 : Math.min(NT - this.lastMs, 250);
        if (this.lastMs = NT, this.shown !== this.weather && 0 === this.strength) {
          var yT, rT;
          this.shown = this.weather;
          const TT = null === (yT = nx[this.shown]) || void 0 === yT ? void 0 : yT.style;
          var xT;
          if (TT && TT !== (null === (rT = this.precipitation) || void 0 === rT ? void 0 : rT.style)) null === (xT = this.precipitation) || void 0 === xT || xT.dispose(), this.precipitation = new sx.e(this.api, TT)
        }
        const YT = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = YT > this.strength ? Math.min(YT, this.strength + dT / 2e4) : Math.max(YT, this.strength - dT / 2e4);
        const GT = nx[this.shown];
        GT && this.precipitation.onAfterRender(TT, this.strength * GT.rate);
        const oT = (null === GT || void 0 === GT ? void 0 : GT.style) === ax.e ? this.strength * GT.rate : 0;
        this.rain.set(.35 * oT, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * oT : 0, null)
      }
      dispose() {
        var TT;
        null === (TT = this.precipitation) || void 0 === TT || TT.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Cx = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Zx = {
        clear: Cx,
        rain: {
          ...Cx,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Cx,
          deliveryGold: 1.5
        },
        snow: {
          ...Cx,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Cx,
          smugglerPrice: .75
        }
      },
      Ix = {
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

    function tx(TT) {
      let {
        controller: wT
      } = TT;
      (0, AT.j)(vx, null);
      const {
        t: NT
      } = (0, iT.G)(), dT = wT ? wT.getWeather() : "clear";
      if ("clear" === dT) return null;
      const {
        modifier: yT,
        icon: rT,
        nameKey: xT,
        perkKey: YT,
        perk: GT
      } = Ix[dT], oT = NT(YT, {
        percent: Math.round(100 * Math.abs(Zx[dT][GT] - 1))
      });
      return (0, uT.jsx)(FT.g, {
        placement: "statBars",
        children: (0, uT.jsxs)("div", {
          className: BT()("GreenvilleWeatherChip", yT),
          role: "img",
          "aria-label": `${NT(xT)}: ${oT}`,
          children: [(0, uT.jsx)(uw.d, {
            name: rT,
            className: "GreenvilleWeatherChipIcon"
          }), (0, uT.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: oT
          })]
        })
      })
    }
    const Qx = function(TT, wT, NT, dT) {
      let VT, {
        localPlayerId: WT
      } = dT;
      const BT = new nd((TT => {
          rT.h.Xh(pd, TT)
        })),
        FT = new mT((TT => {
          rT.h.Xh(hT, TT)
        }), BT.holdFor),
        RT = {
          onGain: () => {
            VT.playSound(WT, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (TT, wT) => {
            VT.playSound(WT, "pickUp", .3, 1 + .5 * TT / Math.max(1, wT - 1))
          }
        },
        ST = [],
        AT = {
          open: TT => {
            for (const wT of ST) wT !== TT && wT.onMenuClosed();
            (0, GT.F)()
          },
          close: GT.m,
          dismiss: GT.n
        },
        DT = new fN((TT => {
          rT.h.Xh(MN, TT)
        }), AT, ((TT, wT) => {
          VT.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: TT,
            greenvilleOreSellRequestId: wT
          })
        })),
        MT = new Mw((TT => {
          rT.h.Xh(Aw, TT)
        }), AT, ((TT, wT) => {
          VT.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: TT,
            greenvilleDemolitionPickRequestId: wT
          })
        })),
        uT = new nw((TT => {
          rT.h.Xh(aw, TT)
        }), AT, ((TT, wT) => {
          VT.sendMessageToServer("greenvilleGaragePick", {
            garageCar: TT,
            greenvilleGaragePickRequestId: wT
          })
        })),
        fT = new Ty((TT => {
          rT.h.Xh(td, TT)
        })),
        kT = new md((TT => {
          rT.h.Xh(Vd, TT)
        }), (TT => {
          rT.h.Xh(hd, TT)
        })),
        XT = new dr(function(TT) {
          return "profIsland" === TT ? Lr : er
        }(NT), (TT => {
          rT.h.Xh(Hy, TT)
        }), (TT => {
          rT.h.Xh(Tr, TT)
        }), (TT => {
          rT.h.Xh(wr, TT)
        })),
        UT = new Xy((TT => {
          rT.h.Xh(fy, TT)
        }), AT, XT);
      let lT = null,
        bT = null,
        gT = null,
        eT = null;
      const LT = new TN((TT => {
          rT.h.Xh(Qw, TT)
        }), (TT => {
          rT.h.Xh(Hw, TT)
        }), AT, (TT => {
          VT.sendMessageToServer("greenvilleLumberAction", TT)
        })),
        ET = new pN((TT => {
          rT.h.Xh(zN, TT)
        }), (TT => {
          rT.h.Xh(sN, TT)
        }), AT, (TT => {
          VT.sendMessageToServer("greenvilleFarmAction", TT)
        })),
        iT = new sr((TT => {
          rT.h.Xh(qr, TT)
        }), AT, ((TT, wT, NT) => {
          VT.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: TT,
            smugglerSlot: wT,
            greenvilleSmuggleRequestId: NT
          })
        }), (() => {
          (0, xT.d)(VT, WT)
        }));
      ST.push(DT, MT, uT, LT, ET, iT, UT);
      let cT = null,
        KT = null,
        jT = null;
      return {
        onCreate: TT => {
          VT = TT, XT.start(TT), lT = new uy(fT), bT = new Wy(TT, fT), eT = NT ? null : new Ox(TT, WT, (TT => {
            rT.h.Xh(vx, TT)
          })), gT = new Ax(new oT.b(My, "greenvilleGame:marketDistance"), (TT => {
            rT.h.Xh(mx, TT)
          }), (wT => {
            TT.sendMessageToServer("greenvilleTutorialAction", wT)
          }), BT.celebrate, XT), cT = (0, GT.W)((0, yT.createElement)(yT.Fragment, null, (0, yT.createElement)(Yx, {
            controller: kT,
            nav: XT
          }), (0, yT.createElement)(IT, {
            controller: FT
          }), (0, yT.createElement)(Cd, {
            controller: BT
          }), (0, yT.createElement)(Ry, {
            market: fT,
            markers: lT
          }), (0, yT.createElement)(zx, {
            controller: gT
          }), (0, yT.createElement)(ux, {
            controller: gT
          }), (0, yT.createElement)(dy, {
            controller: fT
          }), (0, yT.createElement)(ix, {
            controller: gT
          }), (0, yT.createElement)(cr, {
            controller: kT
          }), (0, yT.createElement)(tx, {
            controller: eT
          }), (0, yT.createElement)(jd, {
            controller: kT
          }, (0, yT.createElement)(Ex), (0, yT.createElement)(lr, {
            controller: XT,
            onOpen: UT.open
          }), (0, yT.createElement)(Vw, {
            sounds: RT
          }), (0, yT.createElement)(od, {
            controller: ET
          }), (0, yT.createElement)(ry, {
            controller: fT
          }), (0, yT.createElement)(DN, {
            controller: LT
          })), (0, yT.createElement)(jr, {
            controller: kT
          })), {
            content: (0, yT.createElement)(yT.Fragment, null, (0, yT.createElement)(lN, {
              controller: DT
            }), (0, yT.createElement)(sw, {
              controller: MT
            }), (0, yT.createElement)(Ow, {
              controller: uT
            }), (0, yT.createElement)(AN, {
              controller: LT
            }), (0, yT.createElement)(Yd, {
              controller: ET
            }), (0, yT.createElement)(Ir, {
              controller: iT
            }), (0, yT.createElement)(kr, {
              controller: UT,
              nav: XT
            })),
            onClose: () => {
              for (const TT of ST) TT.onMenuClosed()
            }
          }), KT = (0, GT.P)(UT.open), jT = (0, YT.q)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: UT.open
          })
        },
        onClose: () => {
          var TT;
          cT(), KT(), jT(), XT.dispose(), BT.dispose(), FT.dispose(), DT.dropPresses(), MT.dropPresses(), uT.dropPresses(), lT.waypoints.dispose(), bT.dispose(), LT.dropPresses(), ET.dropPresses(), gT.dispose(), iT.dropPresses(), null === (TT = eT) || void 0 === TT || TT.dispose()
        },
        onAfterRender: (TT, wT) => {
          var NT;
          const dT = VT.getPositionView(WT);
          lT.frame(wT, dT), bT.frame(), gT.frame(wT, dT), XT.frame(wT, dT, VT.isLocalPlayerInVehicle()), null === (NT = eT) || void 0 === NT || NT.frame(wT.cameraPosition, XT.isInSewers())
        },
        onReceivedMessageFromServer: (TT, wT) => {
          "greenvilleBackpack" === TT ? FT.Qh(wT) : "greenvilleOreBuyer" === TT ? DT.Qh(wT) : "greenvilleLumberMill" === TT ? LT.Qh(wT) : "greenvilleDemolition" === TT ? MT.Qh(wT) : "greenvilleGarage" === TT ? uT.Qh(wT) : "greenvilleFarmBoard" === TT ? ET.Qh(wT) : "greenvilleSmuggler" === TT ? iT.Qh(wT) : "greenvilleMarket" === TT ? fT.Qh(wT) : "greenvilleHud" === TT ? kT.Qh(wT) : "greenvilleLevelUp" === TT ? BT.Qh(wT) : "greenvillePlots" === TT ? XT.Qh(wT) : "greenvilleMapMarkers" === TT ? XT.receiveMarkers(wT) : "greenvilleTutorial" === TT ? gT.Qh(wT) : "greenvilleWeather" === TT && eT.Qh(wT)
        }
      }
    }
  },
  64511: (TT, wT, NT) => {
    function dT(TT) {
      return document.querySelector(`.HotBar [data-inven-idx="${TT}"]`)
    }
    NT.d(wT, {
      d: () => dT
    })
  },
  64250: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      e: () => YT,
      g: () => xT
    });
    var dT = NT(1143);
    const yT = "(max-height: 420px), (max-width: 650px)";

    function rT() {
      return (0, dT.b)(yT)
    }

    function xT(TT) {
      return (0, dT.f)(yT, TT)
    }

    function YT() {
      return (0, dT.d)(yT)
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
  41124: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      e: () => xT
    });
    var dT = NT(12068);
    const yT = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      rT = [150, 150, 150],
      xT = -2147483648;
    class YT {
      constructor(TT) {
        this.averages = TT, this.byId = new Map
      }
      get(TT) {
        var wT, NT, xT, YT, GT;
        const oT = this.byId.get(TT);
        if (void 0 !== oT) return oT;
        const VT = null !== (wT = null === (NT = dT.i[TT]) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : "",
          hT = VT.split("|")[0],
          mT = null !== (xT = this.averages[VT]) && void 0 !== xT ? xT : this.averages[hT],
          WT = null !== (YT = null !== (GT = null === mT || void 0 === mT ? void 0 : mT[0]) && void 0 !== GT ? GT : yT[hT]) && void 0 !== YT ? YT : 0 === (null === mT || void 0 === mT ? void 0 : mT.length) ? null : rT;
        return this.byId.set(TT, WT), WT
      }
      getDrawnIds() {
        const TT = new Uint8Array(65536);
        for (let wT = 1; wT < 65536; wT++) void 0 !== dT.i[wT] && null !== this.get(wT) && (TT[wT] = 1);
        return TT
      }
      drawPixel(TT, wT, NT, dT, yT, rT) {
        const YT = function(TT, wT, NT) {
            const dT = TT - wT + (TT - NT);
            return Math.max(.65, Math.min(1.2, .97 + .055 * dT))
          }(dT, yT === xT ? dT : yT, rT === xT ? dT : rT),
          GT = this.get(NT);
        TT[wT] = GT[0] * YT, TT[wT + 1] = GT[1] * YT, TT[wT + 2] = GT[2] * YT, TT[wT + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);