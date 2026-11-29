export const id = 226;
export const ids = [226];
export const modules = {
  35515: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      f: () => AX,
      h: () => nX
    });
    var fX = CX(58);
    const aX = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(XX) {
        var RX;
        return null !== (RX = this.inFlight.get(XX)) && void 0 !== RX ? RX : 0
      }
      setInFlight(XX, RX) {
        this.getInFlight(XX) !== RX && (this.inFlight.set(XX, RX), this.notify())
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      getLanding(XX) {
        var RX, CX;
        return null !== (RX = null === (CX = this.landings.get(XX)) || void 0 === CX ? void 0 : CX.at(-1)) && void 0 !== RX ? RX : null
      }
      hasLanding(XX, RX) {
        var CX, fX;
        return null !== (CX = null === (fX = this.landings.get(XX)) || void 0 === fX ? void 0 : fX.includes(RX)) && void 0 !== CX && CX
      }
      addLanding(XX, RX) {
        var CX;
        const fX = null !== (CX = this.landings.get(XX)) && void 0 !== CX ? CX : [];
        return this.landings.set(XX, [...fX, RX]), this.notify(), () => {
          this.landings.set(XX, this.landings.get(XX).filter((XX => XX !== RX))), this.notify()
        }
      }
      notify() {
        for (const XX of this.listeners) XX()
      }
    };

    function nX(XX, RX) {
      const [CX, nX] = (0, fX.useState)((() => aX.getInFlight(XX)));
      return (0, fX.useLayoutEffect)((() => {
        const RX = () => {
          nX(aX.getInFlight(XX))
        };
        return RX(), aX.subscribe(RX)
      }), [XX]), Math.max(0, RX - CX)
    }

    function AX(XX, RX) {
      let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, fX.useLayoutEffect)((() => {
        if (CX) return aX.addLanding(XX, RX.current)
      }), [XX, RX, CX])
    }
  },
  41152: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(41156);
    async function aX() {
      const {
        averageColors: XX
      } = await CX.e(235).then((() => CX(35613)));
      return new fX.c(XX)
    }
  },
  41129: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX
    });
    var fX = CX(38190),
      aX = CX(1275),
      nX = CX(1335),
      AX = CX(40023),
      oX = CX(40080);
    class iX {
      constructor(XX, RX) {
        var CX;
        this.classes = XX, this.distanceKey = RX, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.vG = !1, this.kS = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.kS), null === (CX = window.visualViewport) || void 0 === CX || CX.addEventListener("resize", this.kS)
      }
      bindMarker(XX) {
        const RX = this.refs.get(XX);
        if (RX) return RX;
        const CX = RX => {
          var fX;
          null === (fX = this.markers.get(XX)) || void 0 === fX || fX.stopObserving(), this.markers.delete(XX), RX && !this.vG ? (this.markers.set(XX, this.mount(RX)), this.refs.set(XX, CX)) : this.refs.delete(XX)
        };
        return this.refs.set(XX, CX), CX
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(XX) {
        this.render = XX
      }
      update(XX, RX, CX, fX, aX) {
        const nX = this.markers.get(XX);
        nX && (nX.target ??= [0, 0, 0], nX.target[0] = RX, nX.target[1] = CX, nX.target[2] = fX, this.place(nX), this.sR(nX, aX && Math.hypot(RX - aX[0], CX - aX[1], fX - aX[2])))
      }
      dispose() {
        var XX;
        this.vG = !0, window.removeEventListener("resize", this.kS), null === (XX = window.visualViewport) || void 0 === XX || XX.removeEventListener("resize", this.kS);
        for (const RX of this.markers.values()) RX.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(XX) {
        const {
          render: RX,
          viewport: CX
        } = this;
        if (!RX || !XX.target) return;
        const fX = (50 - RX.screenBandPct.y) / 100 * CX.height,
          aX = {
            x: XX.halfSize.width + 8,
            top: XX.halfSize.height + 8,
            bottom: XX.halfSize.height + XX.labelsBelow + fX
          },
          nX = RX.projectWorldPosToViewport(XX.target),
          iX = null !== nX && void 0 !== nX ? nX : RX.projectWorldPosToScreenPos(XX.target),
          LX = (0, oX.b)({
            x: iX.x,
            y: iX.y,
            text: nX
          }, aX, CX);
        (0, AX.e)(XX.root, Math.round(100 * LX.x) / 100, Math.round(100 * LX.y) / 100)
      }
      sR(XX, RX) {
        if (null === RX) return void(null !== XX.metres && (XX.metres = null, XX.distance.textContent = ""));
        const CX = Date.now();
        (null === XX.metres || (0, fX.b)(RX, XX.metres, XX.metresShownAt)) && (XX.metres = Math.round(RX), XX.metresShownAt = CX, XX.distance.textContent = (0, aX.z)(nX.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(XX.metres)
        }))
      }
      mount(XX) {
        const RX = {
            root: XX,
            distance: XX.querySelector(`.${this.classes.distance}`),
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
          CX = XX.querySelector(`.${this.classes.labels}`),
          fX = new ResizeObserver((() => {
            RX.halfSize = {
              width: Math.max(XX.offsetWidth, CX.offsetWidth) / 2,
              height: XX.offsetHeight / 2
            }, RX.labelsBelow = CX.offsetTop + CX.offsetHeight - XX.offsetHeight, this.place(RX)
          }));
        return fX.observe(XX, {
          box: "border-box"
        }), fX.observe(CX, {
          box: "border-box"
        }), RX.stopObserving = () => {
          fX.disconnect()
        }, RX
      }
    }
  },
  41141: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => RA
    });
    const fX = "ore sell",
      aX = "lumber ",
      nX = "farm ",
      AX = ["market", "demolition", "mining", "woodcutting", "farming"],
      oX = "tutorial ";
    var iX = CX(58),
      LX = CX(27),
      cX = CX(40117),
      dX = CX(40242),
      hX = CX(3490),
      PX = CX(3483),
      GX = CX(41129);
    const NX = "greenvilleBackpackView";
    class eX {
      constructor(XX) {
        this.ed = XX, this.view = null, this.arrivalToken = 0, this.showToken = 0
      }
      getView() {
        return this.view
      }
      ld(XX) {
        if ("hide" === XX[0]) this.view = null;
        else if ("show" === XX[0]) {
          const RX = XX[3];
          this.view = {
            dh: XX[1],
            shardsPerItem: XX[2],
            total: RX.reduce(((XX, RX) => {
              let [, CX] = RX;
              return XX + CX
            }), 0),
            contents: RX,
            arrival: null,
            showToken: ++this.showToken
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${XX[0]} with no backpack shown`);
          {
            var RX, CX;
            const fX = XX[1],
              aX = this.view.contents.find((XX => {
                let [RX] = XX;
                return RX === fX
              })),
              nX = this.view.contents.filter((XX => {
                let [RX] = XX;
                return RX !== fX
              })),
              AX = null !== (RX = null === aX || void 0 === aX ? void 0 : aX[1]) && void 0 !== RX ? RX : 0,
              oX = null !== (CX = null === aX || void 0 === aX ? void 0 : aX[2]) && void 0 !== CX ? CX : 0;
            "shard" === XX[0] ? this.view = {
              ...this.view,
              contents: [...nX, [fX, AX, oX + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...nX, [fX, AX + 1, 0]],
              arrival: {
                item: fX,
                token: ++this.arrivalToken,
                fromShards: oX > 0
              }
            }
          }
        }
        this.ed(this.view)
      }
    }
    var bX = CX(1189),
      QX = CX.n(bX),
      TX = CX(23),
      uX = CX(38128),
      jX = CX(2124),
      SX = CX(1585),
      zX = CX(2206),
      WX = CX(1275);
    const ZX = "data:image/png;base64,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";
    var JX = CX(1373);
    const pX = (0, iX.forwardRef)((function(XX, RX) {
      let {
        contents: CX,
        dh: fX,
        full: aX,
        children: nX
      } = XX;
      const AX = [...CX].sort(((XX, RX) => {
        let [CX] = XX, [fX] = RX;
        return CX.localeCompare(fX)
      }));
      let oX = 0;
      return (0, JX.jsxs)("div", {
        ref: RX,
        className: "GreenvilleBackpackBag",
        children: [nX, (0, JX.jsx)("img", {
          className: QX()("GreenvilleBackpackArt", {
            Full: aX
          }),
          src: ZX,
          alt: "",
          draggable: !1
        }), (0, JX.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: AX.map((XX => {
            let [RX, CX] = XX;
            const aX = Math.min(1 - oX, CX / fX),
              nX = (0, JX.jsx)(VX, {
                item: RX,
                below: oX,
                share: aX
              }, RX);
            return oX += aX, nX
          }))
        })]
      })
    }));

    function BX() {
      const XX = new Image;
      XX.src = ZX, XX.decode().catch((XX => {
        console.error("[greenville] backpack art failed to load", XX)
      }))
    }
    const VX = (0, iX.memo)((function(XX) {
        let {
          item: RX,
          below: CX,
          share: fX
        } = XX;
        return (0, JX.jsx)("div", {
          className: "GreenvilleBackpackOre",
          style: {
            bottom: `calc(var(--rise) * ${CX})`,
            height: `calc(var(--rise) * ${fX} + var(--slant))`
          },
          children: Array.from({
            length: 18
          }, ((XX, CX) => (0, JX.jsx)("div", {
            className: "GreenvilleBackpackOreTile",
            children: (0, JX.jsx)(jX.b, {
              itemName: RX,
              amount: 0
            })
          }, CX)))
        })
      })),
      MX = [{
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
      UX = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let FX = 1;

    function xX(XX) {
      let {
        controller: RX
      } = XX;
      (0, SX.d)(NX, null), (0, iX.useEffect)(BX, []);
      const CX = RX.getView();
      return null === CX ? null : (0, JX.jsx)(uX.c, {
        placement: "bottomLeft",
        children: (0, JX.jsx)(yX, {
          view: CX
        })
      })
    }

    function yX(XX) {
      let {
        view: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)(), {
        isTouchScreen: fX
      } = (0, TX.n)(["isTouchScreen"]), [aX, nX] = (0, iX.useState)([]), AX = (0, iX.useRef)(null), oX = (0, iX.useRef)(null), LX = (0, iX.useRef)([]), cX = (0, iX.useRef)({
        arrival: RX.arrival,
        showToken: RX.showToken
      }), {
        arrival: dX,
        showToken: hX
      } = RX;
      (0, iX.useLayoutEffect)((() => {
        var XX;
        if (hX !== cX.current.showToken) nX([]);
        else if (null !== dX && dX.token !== (null === (XX = cX.current.arrival) || void 0 === XX ? void 0 : XX.token) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const XX = {
            id: FX++,
            item: dX.item,
            fromShards: dX.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          nX((RX => RX.length < 6 ? [...RX, XX] : RX))
        }
        cX.current = {
          arrival: dX,
          showToken: hX
        }
      }), [dX, hX]), (0, iX.useEffect)((() => () => {
        for (const XX of LX.current) XX.cancel()
      }), []);
      const PX = (0, iX.useCallback)((() => {
          for (const XX of LX.current) XX.cancel();
          LX.current = [AX.current.animate(MX, {
            duration: 300,
            easing: "ease-out"
          }), oX.current.animate(UX, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        GX = (0, iX.useCallback)((XX => {
          nX((RX => RX.filter((RX => RX.id !== XX)))), PX()
        }), [PX]),
        NX = RX.total - aX.length,
        eX = NX >= RX.dh,
        bX = RX.contents.map((XX => {
          let [CX, fX, nX] = XX;
          const AX = aX.filter((XX => XX.item === CX)),
            oX = AX.some((XX => XX.fromShards));
          return [CX, fX - AX.length, oX ? RX.shardsPerItem : nX]
        })),
        uX = bX.filter((XX => {
          let [, RX, CX] = XX;
          return RX > 0 || CX > 0
        })).reverse().slice(0, 4),
        SX = (0, zX.v)("SpecialAction2");
      return (0, JX.jsxs)("div", {
        className: "GreenvilleBackpack",
        children: [(0, JX.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, JX.jsx)("span", {
            ref: oX,
            className: QX()("GreenvilleBackpackTotal", {
              Full: eX
            }),
            children: NX
          }), (0, JX.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", RX.dh]
          })]
        }), (0, JX.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, JX.jsx)(pX, {
            ref: AX,
            contents: bX,
            dh: RX.dh,
            full: eX,
            children: aX.map((XX => (0, JX.jsx)(mX, {
              drop: XX,
              onLanded: GX
            }, XX.id)))
          }), (0, JX.jsxs)("div", {
            className: "GreenvilleBackpackInfo",
            children: [uX.length > 0 && (0, JX.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: uX.map((XX => {
                let [CX, fX, aX] = XX;
                return (0, JX.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, JX.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, JX.jsx)(jX.b, {
                      itemName: CX,
                      amount: 0
                    })
                  }), fX > 0 && (0, JX.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", fX]
                  }), aX > 0 && (0, JX.jsx)(kX, {
                    shards: aX,
                    shardsPerItem: RX.shardsPerItem
                  })]
                }, CX)
              }))
            }), eX && (0, JX.jsxs)("div", {
              className: "GreenvilleBackpackFullLine",
              role: "status",
              children: [(0, JX.jsx)("span", {
                className: "GreenvilleBackpackFullTitle SmallTextBold",
                children: CX("greenvilleGame:backpackFull")
              }), fX && (0, JX.jsx)("span", {
                className: "SmallTextLight",
                children: CX("greenvilleGame:backpackReturnTouch")
              }), !fX && null !== SX && (0, JX.jsx)("span", {
                className: "SmallTextLight",
                children: CX("greenvilleGame:backpackReturnDesktop", {
                  key: (0, zX.s)(SX)
                })
              })]
            })]
          })]
        })]
      })
    }

    function kX(XX) {
      let {
        shards: RX,
        shardsPerItem: CX
      } = XX;
      return (0, JX.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: CX
        }, ((XX, CX) => (0, JX.jsx)("span", {
          className: QX()("GreenvilleBackpackShard", {
            Filled: CX < RX
          })
        }, CX)))
      })
    }

    function mX(XX) {
      let {
        drop: RX,
        onLanded: CX
      } = XX;
      const fX = (0, iX.useRef)(null);
      return (0, iX.useLayoutEffect)((() => {
        const {
          driftEm: XX,
          spinDeg: aX
        } = RX, nX = fX.current.animate([{
          transform: `translate(${XX}em, -3.2em) rotate(${aX}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*XX}em, -2.4em) rotate(${.7*aX}deg) scale(1.1)`,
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
        return nX.onfinish = () => {
          CX(RX.id)
        }, () => {
          nX.onfinish = null, nX.cancel()
        }
      }), [RX, CX]), (0, JX.jsx)("div", {
        ref: fX,
        className: "GreenvilleBackpackFalling",
        children: (0, JX.jsx)(jX.b, {
          itemName: RX.item,
          amount: 0
        })
      })
    }
    var vX = CX(82),
      KX = CX(35523),
      qX = CX(3460),
      lX = CX(3692),
      YX = CX(35515);
    const DX = "gold",
      IX = "Gold Coin";

    function wX() {
      var XX, RX;
      return null !== (XX = null === (RX = (0, qX.k)("currencyAmounts")) || void 0 === RX ? void 0 : RX[DX].amount) && void 0 !== XX ? XX : 0
    }
    const HX = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      sX = [{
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
    let OX = 1;

    function gX(XX) {
      var RX;
      let {
        sounds: CX
      } = XX;
      const fX = null === (RX = (0, qX.k)("currencyAmounts")) || void 0 === RX ? void 0 : RX[DX];
      return !fX || fX.hidden ? null : (0, JX.jsx)(EX, {
        gold: fX.amount,
        sounds: CX
      })
    }

    function EX(XX) {
      let {
        gold: RX,
        sounds: CX
      } = XX;
      const fX = (0, lX.e)(),
        [aX, nX] = (0, iX.useState)([]),
        AX = (0, iX.useRef)(null),
        oX = (0, iX.useRef)(null),
        LX = (0, iX.useRef)(null),
        cX = (0, iX.useRef)(null),
        dX = (0, iX.useRef)(RX);
      (0, iX.useLayoutEffect)((() => {
        const XX = RX - dX.current;
        if (dX.current = RX, !(XX <= 0) && (CX.onGain(), !fX && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
          const RX = function(XX) {
            const RX = Math.max(1, Math.min(8, Math.floor(XX))),
              CX = Math.floor(XX / RX),
              fX = [];
            for (let aX = 0; aX < RX; aX++) {
              const nX = -Math.PI / 2 + (1 === RX ? 0 : 2.4 * (aX / (RX - 1) - .5)) + .3 * (Math.random() - .5),
                AX = 40 + 35 * Math.random();
              fX.push({
                id: OX++,
                burst: {
                  x: Math.cos(nX) * AX,
                  y: Math.sin(nX) * AX
                },
                gold: aX === RX - 1 ? XX - CX * (RX - 1) : CX,
                delayMs: 45 * aX,
                step: aX,
                steps: RX
              })
            }
            return fX
          }(XX);
          nX((XX => [...XX, ...RX.slice(0, Math.max(0, 24 - XX.length))]))
        }
      }), [RX]), (0, iX.useEffect)((() => () => {
        var XX;
        null === (XX = LX.current) || void 0 === XX || XX.cancel()
      }), []), (0, iX.useLayoutEffect)((() => () => {
        YX.d.setInFlight(DX, 0)
      }), []);
      const hX = (0, iX.useCallback)(((XX, RX) => {
          cX.current = RX, CX.onCoinLanded(XX.step, XX.steps), nX((RX => RX.filter((RX => {
            let {
              id: CX
            } = RX;
            return CX !== XX.id
          }))))
        }), [CX]),
        PX = aX.length,
        GX = (0, iX.useRef)(PX);
      (0, iX.useEffect)((() => {
        var XX, RX;
        PX < GX.current && (null === (XX = LX.current) || void 0 === XX || XX.cancel(), LX.current = (null !== (RX = cX.current) && void 0 !== RX ? RX : AX.current).animate(0 === PX ? sX : HX, {
          duration: 0 === PX ? 380 : 160,
          easing: "ease-out"
        }));
        GX.current = PX
      }), [PX]);
      const NX = aX.reduce(((XX, RX) => XX + RX.gold), 0);
      return (0, iX.useLayoutEffect)((() => {
        YX.d.setInFlight(DX, NX)
      }), [NX]), (0, JX.jsxs)(JX.Fragment, {
        children: [(0, JX.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, JX.jsxs)("div", {
            ref: AX,
            className: "GreenvilleGoldPurseBody",
            children: [(0, JX.jsx)("span", {
              ref: oX,
              className: "GreenvilleGoldPurseIcon",
              children: (0, JX.jsx)(jX.b, {
                itemName: IX,
                amount: 0
              })
            }), (0, JX.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, KX.e)(Math.max(0, RX - NX))
            })]
          })
        }), (0, vX.createPortal)(aX.map((XX => (0, JX.jsx)(tX, {
          coin: XX,
          target: oX,
          onLanded: hX
        }, XX.id))), document.body)]
      })
    }

    function tX(XX) {
      let {
        coin: RX,
        target: CX,
        onLanded: fX
      } = XX;
      const aX = (0, iX.useRef)(null),
        [nX] = (0, iX.useState)((() => YX.d.getLanding(DX))),
        [AX, oX] = (0, iX.useState)(null !== nX);
      return (0, iX.useEffect)((() => {
        const XX = (null !== nX && void 0 !== nX ? nX : CX.current).getBoundingClientRect(),
          {
            burst: AX
          } = RX,
          iX = window.innerWidth / 2,
          LX = window.innerHeight / 2,
          cX = XX.left + XX.width / 2,
          dX = XX.top + XX.height / 2,
          hX = aX.current.animate([{
            transform: `translate(${iX}px, ${LX}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${iX+.7*AX.x}px, ${LX+.7*AX.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${iX+AX.x}px, ${LX+AX.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${iX+AX.x}px, ${LX+AX.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${cX}px, ${dX}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: RX.delayMs,
            fill: "both"
          });
        let PX = hX;
        PX.onfinish = () => {
          fX(RX, nX)
        };
        const GX = YX.d.subscribe((() => {
          var XX;
          if (null === nX || PX !== hX || YX.d.hasLanding(DX, nX)) return;
          const AX = CX.current.getBoundingClientRect();
          hX.commitStyles(), PX = aX.current.animate([{
            transform: `translate(${AX.left+AX.width/2}px, ${AX.top+AX.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + RX.delayMs - Number(null !== (XX = hX.currentTime) && void 0 !== XX ? XX : 0)),
            easing: "ease-in",
            fill: "both"
          }), PX.onfinish = () => {
            fX(RX, null)
          }, hX.onfinish = null, hX.cancel(), oX(!1)
        }));
        return () => {
          GX(), PX.onfinish = null, PX.cancel()
        }
      }), [RX, CX, nX, fX]), (0, JX.jsx)("div", {
        ref: aX,
        className: QX()("GreenvilleGoldCoin", {
          IntoMenu: AX
        }),
        children: (0, JX.jsx)(jX.b, {
          itemName: IX,
          amount: 0
        })
      })
    }
    class rX {
      constructor(XX, RX, CX) {
        this.pacer = XX, this.send = RX, this.onAnswersTimedOut = CX, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
          if (!this.flushing) {
            this.flushing = !0;
            try {
              for (; this.queued.length > 0 && this.pacer.tryStart();) {
                const XX = this.queued.shift();
                this.unanswered.push(XX), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(XX)
              }
            } finally {
              this.flushing = !1
            }
          }
        }, this.onAnswerTimeout = () => {
          this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
        }, XX.subscribe(this.flush)
      }
      getPending() {
        return [...this.unanswered, ...this.queued]
      }
      yd() {
        return 0 === this.unanswered.length && 0 === this.queued.length
      }
      getLastSent() {
        return this.unanswered.at(-1)
      }
      getLastPending() {
        var XX;
        return null !== (XX = this.queued.at(-1)) && void 0 !== XX ? XX : this.unanswered.at(-1)
      }
      push(XX) {
        this.queued.push(XX), this.flush()
      }
      dropWaiting() {
        const XX = this.queued.length > 0;
        return this.queued = [], XX
      }
      takeAnswer() {
        var XX;
        const RX = null !== (XX = this.unanswered.shift()) && void 0 !== XX ? XX : null;
        return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), RX
      }
      clear() {
        this.queued = [], this.unanswered = [], this.stopAnswerTimer()
      }
      stopAnswerTimer() {
        null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
      }
    }
    class XR {
      constructor(XX, RX, CX, fX) {
        this.confirmed = XX, this.picks = void 0, this.picks = new rX(RX, CX, fX)
      }
      confirm(XX) {
        this.confirmed = XX
      }
      getLastPending() {
        return this.picks.getLastPending()
      }
      getLatest() {
        var XX;
        return null !== (XX = this.getLastPending()) && void 0 !== XX ? XX : this.confirmed
      }
      yd() {
        return this.picks.yd()
      }
      pushLatest(XX) {
        var RX;
        const CX = null !== (RX = this.picks.getLastSent()) && void 0 !== RX ? RX : this.confirmed;
        this.picks.dropWaiting() && XX === CX || this.picks.push(XX)
      }
      takeAnswer() {
        this.picks.takeAnswer()
      }
      clear() {
        this.picks.clear()
      }
    }
    class RR {
      constructor(XX, RX, CX) {
        this.closed = XX, this.ed = RX, this.menu = CX, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = XX
      }
      getView() {
        return this.view
      }
      show(XX) {
        this.set(XX), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(XX) {
        this.view = XX, this.ed(XX)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const CR = "greenvilleDepotView",
      fR = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class aR extends RR {
      constructor(XX, RX, CX, fX) {
        super(fR, XX, RX), this.picks = void 0, this.select = XX => {
          this.set({
            ...this.getView(),
            selected: XX
          })
        }, this.UP = XX => {
          const RX = this.getView();
          XX !== RX.picked && (this.picks.pushLatest(XX), this.set({
            ...RX,
            picked: XX,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const XX = this.getView();
          XX.open && this.set({
            ...XX,
            picked: this.picks.getLatest()
          })
        }, this.picks = new XR(0, fX, CX, this.onAnswersTimedOut)
      }
      ld(XX) {
        if ("openDepot" === XX[0]) {
          const RX = XX[4];
          RX && this.picks.takeAnswer();
          const CX = this.getView();
          if (RX && !CX.open) return;
          this.picks.confirm(XX[2]);
          const fX = this.picks.getLatest(),
            aX = !CX.open;
          this.show({
            open: !0,
            explosives: XX[1],
            picked: fX,
            selected: aX ? fX : CX.selected,
            level: XX[3],
            line: aX ? "demolitionDepotIntro" : CX.line
          })
        } else "closeDepot" !== XX[0] && "hide" !== XX[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var nR = CX(1482),
      AR = CX(1590),
      oR = CX(35503),
      iR = CX(4511),
      LR = CX(2113),
      cR = CX(5233);

    function dR(XX) {
      var RX;
      let {
        item: CX,
        className: fX
      } = XX;
      return (0, JX.jsx)(LR.e, {
        className: fX,
        text: null !== (RX = (0, oR.displayNameOf)((0, iR.e)(CX))) && void 0 !== RX ? RX : CX
      })
    }

    function hR(XX) {
      let {
        item: RX
      } = XX;
      return (0, JX.jsx)(jX.b, {
        itemName: RX,
        amount: 0
      })
    }

    function PR(XX) {
      let {
        open: RX,
        onDismiss: CX,
        title: fX,
        className: aX,
        headerExtra: nX,
        tabs: AX,
        status: oX,
        children: iX
      } = XX;
      const LX = `${aX}Title`;
      return (0, JX.jsx)(cR.b, {
        show: RX,
        close: CX,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, JX.jsxs)("section", {
          className: QX()("GreenvilleBoard", aX),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": LX,
          children: [(0, JX.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, JX.jsx)("h2", {
              id: LX,
              className: "VisuallyHidden",
              children: fX
            }), nX, (0, JX.jsx)(AR.j, {
              onClick: CX
            })]
          }), AX, (0, JX.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: iX
          }), oX && (0, JX.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: oX.speaker
            }), oX.line]
          })]
        })
      })
    }

    function GR(XX) {
      let {
        tabs: RX,
        selected: CX,
        onSelect: fX
      } = XX;
      return (0, JX.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: RX.map((XX => {
          const RX = XX.id === CX;
          return (0, JX.jsxs)("button", {
            type: "button",
            className: QX()("GreenvilleBoardTab", {
              Selected: RX
            }),
            "aria-pressed": RX,
            "data-pad-tab": !0,
            "data-pad-selected": RX ? "true" : void 0,
            onClick: () => {
              fX(XX.id)
            },
            children: [XX.label, XX.badge]
          }, XX.id)
        }))
      })
    }

    function NR(XX) {
      let {
        className: RX,
        roomy: CX = !1,
        children: fX
      } = XX;
      return (0, JX.jsx)("div", {
        className: QX()("GreenvilleBoardTiles", RX, {
          Roomy: CX
        }),
        style: CX ? {
          "--tile-columns": (aX = iX.Children.count(fX), aX <= 3 ? aX : Math.min(4, Math.ceil(aX / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: fX
      });
      var aX
    }

    function eR(XX) {
      let {
        icon: RX,
        name: CX,
        selected: fX,
        locked: aX = !1,
        className: nX,
        onSelect: AX,
        children: oX
      } = XX;
      return (0, JX.jsxs)("button", {
        type: "button",
        className: QX()("GreenvilleBoardTile", nX, {
          Selected: fX,
          Locked: aX
        }),
        "aria-pressed": fX,
        "data-pad-default-focus": fX || void 0,
        onClick: AX,
        children: [(0, JX.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: RX
        }), (0, JX.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: CX
        }), oX]
      })
    }

    function bR(XX) {
      let {
        icon: RX,
        name: CX,
        badges: fX,
        children: aX
      } = XX;
      return (0, JX.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, JX.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, JX.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, JX.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: RX
            })
          }), (0, JX.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, JX.jsx)("h3", {
              children: CX
            }), fX && (0, JX.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: fX
            })]
          })]
        }), aX]
      })
    }

    function QR(XX) {
      let {
        level: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)();
      return (0, JX.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, JX.jsx)(nR.c, {
          name: "lock"
        }), CX("greenvilleGame:boardLevelBadge", {
          level: RX
        })]
      })
    }

    function TR() {
      const {
        t: XX
      } = (0, WX.E)();
      return (0, JX.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: XX("greenvilleGame:demolitionDepotPicked")
      })
    }

    function uR(XX) {
      let {
        line: RX,
        picked: CX,
        level: fX
      } = XX;
      const aX = RX[3];
      return (0, JX.jsxs)(JX.Fragment, {
        children: [CX && (0, JX.jsx)(TR, {}), aX > fX && (0, JX.jsx)(QR, {
          level: aX
        })]
      })
    }

    function jR(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), aX = RX.selected, nX = RX.explosives[aX], [AX, oX, iX, LX, cX] = nX, dX = aX === RX.picked, hX = LX > RX.level;
      return (0, JX.jsxs)(bR, {
        icon: (0, JX.jsx)(hR, {
          item: AX
        }),
        name: fX(`greenvilleGame:${oX}`),
        badges: hX && (0, JX.jsx)(QR, {
          level: LX
        }),
        children: [(0, JX.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: fX(`greenvilleGame:${iX}`)
        }), (0, JX.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: fX("greenvilleGame:demolitionDepotMaxLive", {
            count: cX
          })
        }), (0, JX.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [dX && (0, JX.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: fX("greenvilleGame:demolitionDepotPicked")
          }), !dX && (0, JX.jsx)(AR.d, {
            disabled: hX,
            onClick: () => {
              CX.UP(aX)
            },
            children: fX("greenvilleGame:demolitionDepotLoad")
          }), hX && (0, JX.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fX("greenvilleGame:demolitionDepotLocked", {
              level: LX
            })
          })]
        })]
      })
    }

    function SR(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, SX.d)(CR, RX.getView()),
        {
          t: fX
        } = (0, WX.E)();
      return 0 === CX.explosives.length ? null : (0, JX.jsxs)(PR, {
        open: CX.open,
        onDismiss: RX.dismiss,
        title: fX("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, JX.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: fX("greenvilleGame:demolitionDepotLevel", {
            level: CX.level
          })
        }),
        status: {
          speaker: fX("greenvilleGame:demolitionGrubnikName"),
          line: fX(`greenvilleGame:${CX.line}`)
        },
        children: [(0, JX.jsx)(NR, {
          roomy: !0,
          children: CX.explosives.map(((XX, aX) => {
            const [nX, AX, oX, iX, LX] = XX;
            return (0, JX.jsxs)(eR, {
              icon: (0, JX.jsx)(hR, {
                item: nX
              }),
              name: fX(`greenvilleGame:${AX}`),
              selected: aX === CX.selected,
              locked: iX > CX.level,
              className: QX()("GreenvilleDepotCrate", {
                Picked: aX === CX.picked
              }),
              onSelect: () => {
                RX.select(aX)
              },
              children: [(0, JX.jsx)(uR, {
                line: XX,
                picked: aX === CX.picked,
                level: CX.level
              }), (0, JX.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: fX("greenvilleGame:demolitionDepotMaxLive", {
                  count: LX
                })
              }), (0, JX.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: fX(`greenvilleGame:${oX}`)
              })]
            }, nX)
          }))
        }), (0, JX.jsx)(jR, {
          view: CX,
          controller: RX
        })]
      })
    }
    const zR = "greenvilleGarageView",
      WR = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class ZR extends RR {
      constructor(XX, RX, CX, fX) {
        super(WR, XX, RX), this.picks = void 0, this.select = XX => {
          this.set({
            ...this.getView(),
            selected: XX
          })
        }, this.UP = XX => {
          XX !== this.picks.getLastPending() && (this.picks.pushLatest(XX), this.set({
            ...this.getView(),
            out: XX,
            awaiting: !this.picks.yd(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const XX = this.getView();
          XX.open && this.set({
            ...XX,
            out: this.picks.getLatest(),
            awaiting: !this.picks.yd()
          })
        }, this.picks = new XR(null, fX, CX, this.onAnswersTimedOut)
      }
      ld(XX) {
        if ("open" === XX[0]) {
          var RX;
          const CX = XX[3];
          CX && this.picks.takeAnswer();
          const fX = this.getView();
          if (CX && !fX.open) return;
          this.picks.confirm(XX[2]);
          const aX = XX[1],
            nX = this.picks.getLatest(),
            AX = !fX.open;
          this.show({
            open: !0,
            cars: aX,
            out: nX,
            awaiting: !this.picks.yd(),
            selected: AX ? null !== (RX = null !== nX && void 0 !== nX ? nX : aX[0]) && void 0 !== RX ? RX : null : fX.selected,
            line: AX ? "dealershipGarageIntro" : fX.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function JR() {
      const {
        t: XX
      } = (0, WX.E)();
      return (0, JX.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: XX("greenvilleGame:dealershipGarageOut")
      })
    }

    function pR(XX) {
      let {
        car: RX,
        out: CX,
        awaiting: fX,
        controller: aX
      } = XX;
      const {
        t: nX
      } = (0, WX.E)();
      return (0, JX.jsx)(bR, {
        icon: (0, JX.jsx)(hR, {
          item: RX
        }),
        name: (0, JX.jsx)(dR, {
          item: RX
        }),
        children: (0, JX.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [CX && (0, JX.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: nX("greenvilleGame:dealershipGarageOut")
          }), (0, JX.jsx)(AR.d, {
            disabled: CX && fX,
            onClick: () => {
              aX.UP(RX)
            },
            children: nX(CX ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function BR(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, SX.d)(zR, RX.getView()),
        {
          t: fX
        } = (0, WX.E)(),
        aX = 0 === CX.cars.length;
      return (0, JX.jsxs)(PR, {
        open: CX.open,
        onDismiss: RX.dismiss,
        title: fX("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: fX("greenvilleGame:dealershipDelName"),
          line: fX(aX ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${CX.line}`)
        },
        children: [!aX && (0, JX.jsx)(NR, {
          roomy: !0,
          children: CX.cars.map((XX => {
            const fX = XX === CX.out;
            return (0, JX.jsx)(eR, {
              icon: (0, JX.jsx)(hR, {
                item: XX
              }),
              name: (0, JX.jsx)(dR, {
                item: XX
              }),
              selected: XX === CX.selected,
              className: QX()("GreenvilleGarageBay", {
                Out: fX
              }),
              onSelect: () => {
                RX.select(XX)
              },
              children: fX && (0, JX.jsx)(JR, {})
            }, XX)
          }))
        }), null !== CX.selected && (0, JX.jsx)(pR, {
          car: CX.selected,
          out: CX.selected === CX.out,
          awaiting: CX.awaiting,
          controller: RX
        })]
      })
    }
    const VR = {
        kind: "intro"
      },
      MR = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: VR
      };

    function UR(XX) {
      let [RX, CX, fX, aX, nX, AX] = XX;
      return {
        slot: RX,
        titleKey: CX,
        items: fX,
        exp: aX,
        gold: nX,
        Wc: AX,
        ready: fX.every((XX => {
          let [, RX, CX] = XX;
          return CX >= RX
        }))
      }
    }

    function FR(XX, RX) {
      return "sell" === RX.action ? function(XX, RX) {
        const CX = XX.sellLines.map((XX => {
          const [CX, , fX] = XX;
          return null !== RX && RX !== CX ? XX : [CX, 0, fX]
        }));
        return {
          ...XX,
          sellLines: CX
        }
      }(XX, RX.item) : "accept" === RX.action ? function(XX, RX) {
        var CX;
        const fX = XX.orders[RX];
        return {
          ...XX,
          tracked: null !== (CX = XX.tracked) && void 0 !== CX ? CX : RX,
          orders: XX.orders.map((XX => XX === fX ? {
            ...XX,
            Wc: !0
          } : XX)),
          sellLines: XX.sellLines.map((XX => {
            const [RX, CX, aX] = XX, nX = fX.items.find((XX => {
              let [CX] = XX;
              return CX === RX
            }));
            return void 0 === nX ? XX : [RX, Math.max(0, CX - nX[1]), aX]
          }))
        }
      }(XX, RX.slot) : "track" === RX.action ? {
        ...XX,
        tracked: RX.slot
      } : {
        ...XX,
        delivering: [...XX.delivering, RX.slot]
      }
    }
    const xR = "greenvilleLumberMillView",
      yR = "greenvilleLumberTrackerView";
    class kR extends RR {
      constructor(XX, RX, CX, fX, nX) {
        super(MR, XX, CX), this.publishTracker = RX, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = VR, this.selectTab = XX => {
          this.tab = XX, this.set({
            ...this.getView(),
            tab: XX
          })
        }, this.selectOrder = XX => {
          this.selectedSlot = XX, this.set({
            ...this.getView(),
            selectedSlot: XX
          })
        }, this.selectWood = XX => {
          this.selectedWood = XX, this.set({
            ...this.getView(),
            selectedWood: XX
          })
        }, this.accept = XX => {
          this.findOrder(XX).Wc || this.queue({
            action: "accept",
            slot: XX
          })
        }, this.track = XX => {
          this.getView().tracked !== XX && this.findOrder(XX).Wc && this.queue({
            action: "track",
            slot: XX
          })
        }, this.deliver = XX => {
          const RX = this.findOrder(XX);
          RX.Wc && RX.ready && !this.getView().delivering.includes(XX) && this.queue({
            action: "deliver",
            slot: XX
          })
        }, this.sell = XX => {
          this.getView().sellLines.some((RX => {
            let [CX, fX] = RX;
            return fX > 0 && (null === XX || XX === CX)
          })) && this.queue({
            action: "sell",
            item: XX
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new rX(nX, (XX => {
          fX(function(XX) {
            return "sell" === XX.action ? null === XX.item ? `${aX}sell` : `${aX}sell ${XX.item}` : `${aX}${XX.action} ${XX.slot}`
          }(XX))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ld(XX) {
        if ("open" === XX[0]) {
          const CX = XX[5],
            fX = CX ? this.commands.takeAnswer() : null,
            aX = !this.getView().open;
          if (CX && aX) return;
          if (aX) this.onReopened(XX);
          else if (null !== fX) {
            var RX;
            this.line = null !== (RX = function(XX, RX, CX) {
              if ("deliver" === XX.action) {
                const [, fX] = RX[1][XX.slot];
                return CX[1][XX.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: fX
                }
              }
              if ("sell" !== XX.action) return null;
              let fX = 0;
              return RX[3].forEach(((RX, aX) => {
                let [nX, AX] = RX;
                null !== XX.item && XX.item !== nX || (fX += Math.max(0, AX - CX[3][aX][1]))
              })), fX > 0 ? {
                kind: "bought",
                count: fX
              } : null
            }(fX, this.board, XX)) && void 0 !== RX ? RX : this.line
          }
          this.board = XX, this.show(this.getBoardView())
        } else "close" === XX[0] ? this.close() : (this.tracker = null === XX[1] ? null : UR(XX[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(XX) {
        return this.getView().orders.find((RX => RX.slot === XX))
      }
      onReopened(XX) {
        let [, RX, , CX] = XX;
        const fX = RX.map(UR).find((XX => XX.Wc && XX.ready)),
          aX = CX.findIndex((XX => {
            let [, RX] = XX;
            return RX > 0
          }));
        void 0 === fX && -1 !== aX || (this.tab = "orders"), void 0 !== fX && (this.selectedSlot = fX.slot), -1 === aX || this.selectedWood < CX.length && CX[this.selectedWood][1] > 0 || (this.selectedWood = aX), this.line = VR
      }
      getBoardView() {
        const [, XX, RX, CX, fX] = this.board;
        let aX = {
          open: !0,
          orders: XX.map(UR),
          tracked: RX,
          sellLines: CX,
          level: fX,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const nX of this.commands.getPending()) aX = FR(aX, nX);
        return aX
      }
      queue(XX) {
        this.commands.push(XX), this.set(this.getBoardView())
      }
    }
    var mR = CX(1517),
      vR = CX(2188);

    function KR(XX) {
      let {
        amount: RX,
        item: CX = IX,
        ii: fX,
        inTile: aX = !1,
        iconRef: nX
      } = XX;
      return (0, JX.jsx)(mR.e, {
        delayShow: 200,
        hoverOnly: aX,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, JX.jsx)(qR, {
          item: CX,
          amount: RX,
          ii: fX
        }),
        children: (0, JX.jsxs)("span", {
          className: QX()("GreenvilleBoardChip", {
            Short: void 0 !== fX && fX < RX
          }),
          children: [(0, JX.jsx)("span", {
            ref: nX,
            className: "GreenvilleBoardChipIcon",
            children: (0, JX.jsx)(hR, {
              item: CX
            })
          }), RX.toLocaleString()]
        })
      })
    }

    function qR(XX) {
      let {
        item: RX,
        amount: CX,
        ii: fX
      } = XX;
      const {
        t: aX
      } = (0, WX.E)(), nX = (0, vR.g)("itemInfo", (XX => XX[RX]));
      return (0, JX.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, JX.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, JX.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, JX.jsx)(hR, {
              item: RX
            })
          }), (0, JX.jsx)(dR, {
            item: RX,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === nX || void 0 === nX ? void 0 : nX.description) && (0, JX.jsx)(LR.e, {
          text: nX.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== fX && (0, JX.jsxs)("div", {
          className: QX()("GreenvilleChipTooltipHeld", {
            Short: fX < CX
          }),
          children: [(0, JX.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: aX("greenvilleGame:boardYouHave")
          }), (0, JX.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: fX.toLocaleString()
            }), ` / ${CX.toLocaleString()}`]
          }), (0, JX.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, JX.jsx)("span", {
              style: {
                width: (CX > 0 ? 100 * Math.min(1, fX / CX) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function lR(XX) {
      let {
        children: RX
      } = XX;
      const CX = (0, iX.useRef)(null);
      (0, YX.f)(DX, CX);
      const fX = (0, YX.h)(DX, wX());
      return (0, JX.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [RX, (0, JX.jsx)(KR, {
          amount: fX,
          iconRef: CX
        })]
      })
    }

    function YR(XX, RX, CX) {
      const fX = (0, iX.useRef)({
          slot: XX,
          Wc: RX
        }),
        aX = (0, iX.useRef)(-1 / 0);
      return (0, iX.useLayoutEffect)((() => {
        fX.current.slot === XX && fX.current.Wc && !RX && (aX.current = performance.now()), fX.current = {
          slot: XX,
          Wc: RX
        }
      }), [XX, RX]), () => {
        performance.now() - aX.current >= 500 && CX(XX)
      }
    }
    const DR = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function IR(XX, RX) {
      return XX.Wc ? XX.ready ? "Ready" : XX.slot === RX ? "Tracking" : "Accepted" : "New"
    }

    function wR(XX) {
      let {
        state: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)();
      return (0, JX.jsx)("span", {
        className: QX()("GreenvilleBoardBadge GreenvilleLumberState", RX, {
          Muted: "Accepted" === RX
        }),
        children: CX(`greenvilleGame:${DR[RX]}`)
      })
    }

    function HR(XX) {
      let {
        order: RX
      } = XX;
      return (0, JX.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: RX.items.map((XX => {
          let [RX, CX, fX] = XX;
          const aX = fX >= CX;
          return (0, JX.jsxs)("span", {
            className: QX()("GreenvilleLumberNeed", {
              Met: aX
            }),
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, JX.jsx)(hR, {
                item: RX
              })
            }), (0, JX.jsx)(dR, {
              item: RX,
              className: "GreenvilleLumberNeedName"
            }), (0, JX.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(fX, CX).toLocaleString(), "/", CX.toLocaleString()]
            }), (0, JX.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: aX && "\u2713"
            })]
          }, RX)
        }))
      })
    }

    function sR(XX) {
      let {
        order: RX,
        inTile: CX = !1
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return (0, JX.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, JX.jsx)(KR, {
          amount: RX.gold,
          inTile: CX
        }), (0, JX.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: fX("greenvilleGame:boardExpGain", {
            exp: RX.exp
          })
        })]
      })
    }

    function OR(XX) {
      let {
        view: RX,
        order: CX,
        controller: fX
      } = XX;
      const {
        t: aX
      } = (0, WX.E)(), {
        slot: nX,
        items: AX,
        Wc: oX,
        ready: iX
      } = CX, LX = YR(nX, oX, fX.accept), cX = AX.reduce(((XX, RX) => {
        let [, CX, fX] = RX;
        return XX + Math.max(0, CX - fX)
      }), 0);
      return (0, JX.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!oX && (0, JX.jsx)(AR.d, {
          onClick: LX,
          children: aX("greenvilleGame:lumberBoardAccept")
        }), oX && (0, JX.jsx)(AR.n, {
          disabled: !iX,
          loading: RX.delivering.includes(nX),
          onClick: () => {
            fX.deliver(nX)
          },
          children: aX("greenvilleGame:lumberBoardDeliver")
        }), oX && !iX && (0, JX.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: aX("greenvilleGame:lumberBoardDeliverMissing", {
            count: cX
          })
        }), oX && nX !== RX.tracked && (0, JX.jsx)(AR.R, {
          onClick: () => {
            fX.track(nX)
          },
          children: aX("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function gR(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), aX = RX.orders[RX.selectedSlot], nX = IR(aX, RX.tracked), AX = aX.Wc && aX.slot === RX.tracked;
      return (0, JX.jsxs)(bR, {
        icon: (0, JX.jsx)(hR, {
          item: aX.items[0][0]
        }),
        name: fX(`greenvilleGame:${aX.titleKey}`),
        badges: (0, JX.jsxs)(JX.Fragment, {
          children: [(0, JX.jsx)(wR, {
            state: nX
          }), AX && "Ready" === nX && (0, JX.jsx)(wR, {
            state: "Tracking"
          })]
        }),
        children: [(0, JX.jsx)(HR, {
          order: aX
        }), (0, JX.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:lumberBoardReward")
            }), (0, JX.jsx)("dd", {
              children: (0, JX.jsx)(sR, {
                order: aX
              })
            })]
          })
        }), (0, JX.jsx)(OR, {
          view: RX,
          order: aX,
          controller: CX
        })]
      })
    }

    function ER(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return (0, JX.jsxs)(JX.Fragment, {
        children: [(0, JX.jsx)(NR, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: RX.orders.map((XX => {
            const aX = IR(XX, RX.tracked);
            return (0, JX.jsxs)(eR, {
              icon: (0, JX.jsx)(hR, {
                item: XX.items[0][0]
              }),
              name: fX(`greenvilleGame:${XX.titleKey}`),
              selected: XX.slot === RX.selectedSlot,
              className: QX()("GreenvilleLumberTicket", aX),
              onSelect: () => {
                CX.selectOrder(XX.slot)
              },
              children: [(0, JX.jsx)(wR, {
                state: aX
              }), (0, JX.jsx)(HR, {
                order: XX
              }), (0, JX.jsx)(sR, {
                order: XX,
                inTile: !0
              })]
            }, XX.slot)
          }))
        }), (0, JX.jsx)(gR, {
          view: RX,
          controller: CX
        })]
      })
    }

    function tR(XX) {
      let {
        item: RX
      } = XX;
      return (0, JX.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, JX.jsx)(hR, {
          item: RX
        })
      })
    }

    function rR(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), [aX, nX, AX] = RX.sellLines[RX.selectedWood], oX = function(XX, RX) {
        let CX = 0,
          fX = 0;
        for (const aX of XX.orders)
          if (aX.Wc)
            for (const [XX, nX, AX] of aX.items) XX === RX && (CX += nX, fX = AX);
        return Math.min(CX, fX)
      }(RX, aX), iX = RX.sellLines.some((XX => {
        let [, RX] = XX;
        return RX > 0
      }));
      return (0, JX.jsxs)(bR, {
        icon: (0, JX.jsx)(tR, {
          item: aX
        }),
        name: (0, JX.jsx)(dR, {
          item: aX
        }),
        badges: nX > 0 && (0, JX.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: fX("greenvilleGame:lumberBoardSellHeld", {
            count: nX
          })
        }),
        children: [(0, JX.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:boardYouHave")
            }), (0, JX.jsx)("dd", {
              children: (oX + nX).toLocaleString()
            })]
          }), (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:lumberBoardSellKept")
            }), (0, JX.jsx)("dd", {
              children: oX.toLocaleString()
            })]
          }), (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:lumberBoardSellSpare")
            }), (0, JX.jsx)("dd", {
              className: QX()("GreenvilleLumberSpare", {
                None: 0 === nX
              }),
              children: nX.toLocaleString()
            })]
          }), (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:lumberBoardSellEach")
            }), (0, JX.jsx)("dd", {
              children: (0, JX.jsx)(KR, {
                amount: AX
              })
            })]
          })]
        }), (0, JX.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, JX.jsxs)(AR.n, {
            disabled: 0 === nX,
            onClick: () => {
              CX.sell(aX)
            },
            children: [nX > 0 && fX("greenvilleGame:lumberBoardSell", {
              count: nX
            }), 0 === nX && fX(oX > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, JX.jsx)(AR.d, {
            disabled: !iX,
            onClick: () => {
              CX.sell(null)
            },
            children: fX("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function XC(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return (0, JX.jsxs)(JX.Fragment, {
        children: [(0, JX.jsx)(NR, {
          className: "GreenvilleLumberWoodPile",
          children: RX.sellLines.map(((XX, aX) => {
            let [nX, AX, oX] = XX;
            return (0, JX.jsxs)(eR, {
              icon: (0, JX.jsx)(tR, {
                item: nX
              }),
              name: (0, JX.jsx)(dR, {
                item: nX
              }),
              selected: aX === RX.selectedWood,
              className: QX()("GreenvilleLumberWood", {
                Spare: AX > 0
              }),
              onSelect: () => {
                CX.selectWood(aX)
              },
              children: [AX > 0 && (0, JX.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: fX("greenvilleGame:lumberBoardSellHeld", {
                  count: AX
                })
              }), (0, JX.jsx)(KR, {
                amount: oX,
                inTile: !0
              })]
            }, nX)
          }))
        }), (0, JX.jsx)(rR, {
          view: RX,
          controller: CX
        })]
      })
    }

    function RC(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, SX.d)(xR, RX.getView()),
        {
          t: fX
        } = (0, WX.E)(),
        aX = function(XX) {
          const {
            t: RX
          } = (0, WX.E)();
          return "delivered" === XX.kind ? RX("greenvilleGame:lumberTimbertoothThanks", {
            order: RX(`greenvilleGame:${XX.titleKey}`)
          }) : "bought" === XX.kind ? RX("greenvilleGame:lumberTimbertoothBought", {
            count: XX.count
          }) : RX("greenvilleGame:lumberBoardIntro")
        }(CX.line);
      if (0 === CX.orders.length) return null;
      const nX = CX.orders.filter((XX => XX.Wc && XX.ready)).length,
        AX = CX.sellLines.reduce(((XX, RX) => {
          let [, CX] = RX;
          return XX + CX
        }), 0);
      return (0, JX.jsxs)(PR, {
        open: CX.open,
        onDismiss: RX.dismiss,
        title: fX("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, JX.jsx)(lR, {
          children: (0, JX.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: fX("greenvilleGame:lumberBoardLevel", {
              level: CX.level
            })
          })
        }),
        tabs: (0, JX.jsx)(GR, {
          tabs: [{
            id: "orders",
            label: fX("greenvilleGame:lumberBoardOrders"),
            badge: nX > 0 && (0, JX.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: fX("greenvilleGame:lumberBoardReadyCount", {
                count: nX
              })
            })
          }, {
            id: "sell",
            label: fX("greenvilleGame:lumberBoardSellHeading"),
            badge: AX > 0 && (0, JX.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: fX("greenvilleGame:lumberBoardSellHeld", {
                count: AX
              })
            })
          }],
          selected: CX.tab,
          onSelect: RX.selectTab
        }),
        status: {
          speaker: fX("greenvilleGame:lumberTimbertoothName"),
          line: aX
        },
        children: ["orders" === CX.tab && (0, JX.jsx)(ER, {
          view: CX,
          controller: RX
        }), "sell" === CX.tab && (0, JX.jsx)(XC, {
          view: CX,
          controller: RX
        })]
      })
    }

    function CC(XX) {
      let {
        controller: RX
      } = XX;
      (0, SX.d)(yR, null);
      const {
        t: CX
      } = (0, WX.E)(), fX = RX.getTracker();
      return null === fX ? null : (0, JX.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, JX.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: CX(`greenvilleGame:${fX.titleKey}`)
        }), (0, JX.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: fX.items.map((XX => {
            let [RX, CX, fX] = XX;
            return (0, JX.jsxs)("li", {
              className: QX()("GreenvilleTrackerRow", {
                Done: fX >= CX
              }),
              children: [(0, JX.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, JX.jsx)(jX.b, {
                  itemName: RX,
                  amount: 0
                })
              }), (0, JX.jsx)(dR, {
                item: RX,
                className: "GreenvilleTrackerLabel"
              }), (0, JX.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(fX, CX), "/", CX]
              })]
            }, RX)
          }))
        }), fX.ready && (0, JX.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: CX("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const fC = "greenvilleOreBuyerView",
      aC = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class nC extends RR {
      constructor(XX, RX, CX, fX) {
        super(aC, XX, RX), this.sales = void 0, this.serverLines = [], this.select = XX => {
          this.set({
            ...this.getView(),
            selected: XX
          })
        }, this.sell = XX => {
          this.getView().lines.some((RX => {
            let [CX, , , , fX] = RX;
            return fX > 0 && (null === XX || XX === CX)
          })) && (this.sales.push(XX), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const XX = this.getView();
          XX.open && this.set({
            ...XX,
            lines: this.getLines()
          })
        }, this.sales = new rX(fX, CX, this.onAnswersTimedOut)
      }
      ld(XX) {
        if ("close" !== XX[0]) {
          const [, RX, CX] = XX, fX = "open" === XX[0] && XX[3];
          fX && this.sales.takeAnswer();
          const aX = this.getView();
          if ((fX || "refresh" === XX[0]) && !aX.open) return;
          this.serverLines = RX;
          const nX = RX.findIndex((XX => XX[4] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: aX.open ? aX.selected : Math.max(0, nX),
            level: CX
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const XX = this.sales.getPending();
        return this.serverLines.map((RX => {
          const [CX, fX, aX, nX, , AX] = RX;
          return XX.some((XX => null === XX || XX === CX)) ? [CX, fX, aX, nX, 0, AX] : RX
        }))
      }
    }

    function AC(XX) {
      let {
        line: RX,
        level: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), [, , , aX, nX, AX] = RX;
      return (0, JX.jsxs)(JX.Fragment, {
        children: [nX > 0 && (0, JX.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: fX("greenvilleGame:oreBuyerHeld", {
            count: nX
          })
        }), aX > CX && (0, JX.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, JX.jsx)(nR.c, {
            name: "lock"
          }), fX("greenvilleGame:boardLevelBadge", {
            level: aX
          })]
        }), aX <= CX && AX && (0, JX.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: fX("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function oC(XX) {
      let {
        line: RX
      } = XX;
      return (0, JX.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, JX.jsx)(hR, {
          item: RX[0]
        })
      })
    }

    function iC(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), aX = RX.lines[RX.selected], [nX, AX, oX, iX, LX, cX] = aX, dX = iX > RX.level, hX = RX.lines.some((XX => XX[4] > 0));
      return (0, JX.jsxs)(bR, {
        icon: (0, JX.jsx)(oC, {
          line: aX
        }),
        name: (0, JX.jsx)(dR, {
          item: nX
        }),
        badges: (0, JX.jsx)(AC, {
          line: aX,
          level: RX.level
        }),
        children: [(0, JX.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:boardYouHave")
            }), (0, JX.jsx)("dd", {
              className: QX()("GreenvilleOreHeld", {
                None: 0 === LX
              }),
              children: LX.toLocaleString()
            })]
          }), (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:oreBuyerPriceEach")
            }), (0, JX.jsx)("dd", {
              children: (0, JX.jsx)(KR, {
                amount: AX
              })
            })]
          }), (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:oreBuyerExpEach")
            }), (0, JX.jsxs)("dd", {
              className: "GreenvilleOreExp",
              children: ["+", oX]
            })]
          })]
        }), cX && (0, JX.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: fX("greenvilleGame:oreBuyerLegendary")
        }), dX && (0, JX.jsxs)(JX.Fragment, {
          children: [(0, JX.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: fX("greenvilleGame:oreBuyerLocked", {
              level: iX
            })
          }), (0, JX.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: fX("greenvilleGame:oreBuyerTip")
          })]
        }), (0, JX.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, JX.jsxs)(AR.n, {
            disabled: 0 === LX,
            onClick: () => {
              CX.sell(nX)
            },
            children: [LX > 0 && fX("greenvilleGame:oreBuyerSell", {
              count: LX
            }), 0 === LX && fX("greenvilleGame:oreBuyerSellNone")]
          }), (0, JX.jsx)(AR.d, {
            disabled: !hX,
            onClick: () => {
              CX.sell(null)
            },
            children: fX("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function LC(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, SX.d)(fC, RX.getView()),
        {
          t: fX
        } = (0, WX.E)();
      return 0 === CX.lines.length ? null : (0, JX.jsxs)(PR, {
        open: CX.open,
        onDismiss: RX.dismiss,
        title: fX("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, JX.jsx)(lR, {
          children: (0, JX.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: fX("greenvilleGame:oreBuyerLevel", {
              level: CX.level
            })
          })
        }),
        status: {
          speaker: fX("greenvilleGame:oreBuyerName"),
          line: fX("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, JX.jsx)(NR, {
          roomy: !0,
          children: CX.lines.map(((XX, aX) => {
            const [nX, AX, oX, iX, LX, cX] = XX;
            return (0, JX.jsxs)(eR, {
              icon: (0, JX.jsx)(oC, {
                line: XX
              }),
              name: (0, JX.jsx)(dR, {
                item: nX
              }),
              selected: aX === CX.selected,
              locked: iX > CX.level && 0 === LX,
              className: QX()("GreenvilleOreTile", {
                Legendary: cX
              }),
              onSelect: () => {
                RX.select(aX)
              },
              children: [(0, JX.jsx)(AC, {
                line: XX,
                level: CX.level
              }), (0, JX.jsxs)("span", {
                className: "GreenvilleOrePrice",
                children: [(0, JX.jsx)(KR, {
                  amount: AX,
                  inTile: !0
                }), (0, JX.jsx)("span", {
                  className: "GreenvilleOreExp",
                  children: fX("greenvilleGame:boardExpGain", {
                    exp: oX
                  })
                })]
              })]
            }, nX)
          }))
        }), (0, JX.jsx)(iC, {
          view: CX,
          controller: RX
        })]
      })
    }
    const cC = {
      kind: "greet"
    };

    function dC(XX) {
      return XX.every((XX => {
        let [, , RX, CX] = XX;
        return CX >= RX
      }))
    }

    function hC(XX) {
      let [RX, CX, fX, aX, nX, AX] = XX;
      return {
        slot: RX,
        nameKey: CX,
        needs: fX,
        exp: aX,
        gold: nX,
        Wc: AX,
        ready: dC(fX)
      }
    }

    function PC(XX, RX) {
      let [, , CX, fX] = XX;
      return RX ? CX : CX - fX
    }

    function GC(XX, RX) {
      let [CX, fX] = XX;
      return CX === RX.item && null !== fX === RX.golden
    }

    function NC(XX, RX) {
      return (RX.golden ? XX.goldenLines : XX.sellLines).find((XX => GC(XX, RX)))
    }

    function eC(XX, RX) {
      return "sell" === RX.action ? TC(function(XX, RX, CX) {
        const fX = XX => {
          if (null !== RX && !GC(XX, RX)) return XX;
          const [fX, aX, nX, AX, oX] = XX;
          return [fX, aX, nX - PC(XX, CX), CX ? 0 : AX, oX]
        };
        return {
          ...XX,
          sellLines: XX.sellLines.map(fX),
          goldenLines: bC(XX.goldenLines.map(fX))
        }
      }(XX, RX.kind, RX.all)) : "accept" === RX.action ? function(XX, RX) {
        var CX;
        const {
          needs: fX
        } = XX.orders[RX], aX = XX => {
          const [RX, CX, aX, nX, AX] = XX, oX = QC(fX, XX);
          return oX ? [RX, CX, aX, Math.min(aX, nX + oX[2]), AX] : XX
        };
        return {
          ...XX,
          tracked: null !== (CX = XX.tracked) && void 0 !== CX ? CX : RX,
          orders: XX.orders.map((XX => XX.slot === RX ? {
            ...XX,
            Wc: !0
          } : XX)),
          sellLines: XX.sellLines.map(aX),
          goldenLines: XX.goldenLines.map(aX)
        }
      }(XX, RX.slot) : "track" === RX.action ? {
        ...XX,
        tracked: RX.slot
      } : TC(function(XX, RX) {
        const {
          needs: CX
        } = XX.orders[RX], fX = XX => {
          const [RX, fX, aX, nX, AX] = XX, oX = QC(CX, XX);
          return oX ? [RX, fX, aX - oX[2], nX - oX[2], AX] : XX
        };
        return {
          ...XX,
          sellLines: XX.sellLines.map(fX),
          goldenLines: bC(XX.goldenLines.map(fX)),
          delivering: [...XX.delivering, RX]
        }
      }(XX, RX.slot))
    }

    function bC(XX) {
      return XX.filter((XX => {
        let [, , RX] = XX;
        return RX > 0
      }))
    }

    function QC(XX, RX) {
      let [CX, fX] = RX;
      return XX.find((XX => {
        let [RX, aX] = XX;
        return RX === CX && aX === fX
      }))
    }

    function TC(XX) {
      const RX = (RX, CX) => {
          const fX = (null === CX ? XX.sellLines : XX.goldenLines).find((XX => {
            let [CX] = XX;
            return CX === RX
          }));
          return fX ? fX[2] : 0
        },
        CX = XX.orders.map((CX => {
          if (XX.delivering.includes(CX.slot)) return CX;
          const fX = CX.needs.map((XX => {
            let [CX, fX, aX] = XX;
            return [CX, fX, aX, RX(CX, fX)]
          }));
          return {
            ...CX,
            needs: fX,
            ready: dC(fX)
          }
        }));
      return {
        ...XX,
        orders: CX
      }
    }

    function uC(XX) {
      let [, , , RX, CX] = XX;
      return [...RX, ...CX].reduce(((XX, RX) => {
        let [, , CX] = RX;
        return XX + CX
      }), 0)
    }
    const jC = "greenvilleFarmBoardView",
      SC = "greenvilleFarmTrackerView",
      zC = {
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
        line: cC
      };
    class WC extends RR {
      constructor(XX, RX, CX, fX, aX) {
        super(zC, XX, CX), this.publishTracker = RX, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = cC, this.selectTab = XX => {
          this.tab = XX, this.set(this.getBoardView())
        }, this.selectOrder = XX => {
          this.selectedOrder = XX, this.set(this.getBoardView())
        }, this.selectProduce = XX => {
          this.selectedProduce = XX, this.set(this.getBoardView())
        }, this.accept = XX => {
          this.getView().orders[XX].Wc || this.queue({
            action: "accept",
            slot: XX
          })
        }, this.track = XX => {
          const RX = this.getView();
          RX.tracked !== XX && RX.orders[XX].Wc && this.queue({
            action: "track",
            slot: XX
          })
        }, this.deliver = XX => {
          const RX = this.getView(),
            CX = RX.orders[XX];
          CX.Wc && CX.ready && !RX.delivering.includes(XX) && this.queue({
            action: "deliver",
            slot: XX
          })
        }, this.sell = (XX, RX) => {
          this.queueSale({
            item: XX,
            golden: RX
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new rX(aX, (XX => {
          fX(function(XX) {
            return "sell" !== XX.action ? `${nX}${XX.action} ${XX.slot}` : XX.all ? `${nX}sellAll` : null === XX.kind ? `${nX}sell` : `${nX}${XX.kind.golden?"sellGolden":"sell"} ${XX.kind.item}`
          }(XX))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ld(XX) {
        if ("open" === XX[0]) {
          const CX = XX[7],
            fX = CX ? this.commands.takeAnswer() : null,
            aX = !this.getView().open;
          if (CX && aX) return;
          const nX = this.board;
          if (this.board = XX, aX) this.onReopened();
          else if (null !== fX) {
            var RX;
            this.line = null !== (RX = function(XX, RX, CX) {
              const fX = CX[6] - RX[6];
              if (fX <= 0) return null;
              if ("deliver" === XX.action) return {
                kind: "delivered",
                nameKey: RX[1][XX.slot][1],
                gold: fX
              };
              const aX = uC(RX) - uC(CX);
              return "sell" === XX.action && aX > 0 ? {
                kind: "sold",
                count: aX,
                gold: fX
              } : null
            }(fX, nX, XX)) && void 0 !== RX ? RX : this.line
          }
          this.show(this.settleView())
        } else "close" === XX[0] ? this.close() : (this.tracker = null === XX[1] ? null : hC(XX[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = cC;
        const XX = this.toView(this.board).orders.find((XX => XX.Wc && XX.ready));
        XX && (this.tab = "orders", this.selectedOrder = XX.slot)
      }
      queueSale(XX, RX) {
        const {
          sellLines: CX,
          goldenLines: fX
        } = this.getView();
        [...CX, ...fX].some((CX => PC(CX, RX) > 0 && (null === XX || GC(CX, XX)))) && this.queue({
          action: "sell",
          kind: XX,
          all: RX
        })
      }
      toView(XX) {
        let [, RX, CX, fX, aX, nX] = XX;
        return {
          open: !0,
          orders: RX.map(hC),
          tracked: CX,
          sellLines: fX,
          goldenLines: aX,
          level: nX,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let XX = this.toView(this.board);
        for (const RX of this.commands.getPending()) XX = eC(XX, RX);
        return {
          ...XX,
          selectedProduce: this.pickProduce(XX)
        }
      }
      settleView() {
        const XX = this.getBoardView();
        return this.commands.yd() && (this.selectedProduce = XX.selectedProduce), XX
      }
      pickProduce(XX) {
        var RX, CX;
        const fX = this.selectedProduce;
        if (fX && NC(XX, fX)) return fX;
        if (fX) return {
          item: fX.item,
          golden: !1
        };
        const [aX, nX] = null !== (RX = null !== (CX = XX.goldenLines[0]) && void 0 !== CX ? CX : XX.sellLines.find((XX => {
          let [, , RX] = XX;
          return RX > 0
        }))) && void 0 !== RX ? RX : XX.sellLines[0];
        return {
          item: aX,
          golden: null !== nX
        }
      }
      queue(XX) {
        this.commands.push(XX), this.set(this.getBoardView())
      }
    }
    var ZC = CX(1501);

    function JC() {
      const XX = (0, iX.useRef)(null);
      return (0, ZC.b)(XX), (0, JX.jsx)("span", {
        ref: XX,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function pC(XX) {
      let {
        item: RX,
        golden: CX
      } = XX;
      return (0, JX.jsx)("span", {
        className: QX()("GreenvilleFarmProduce", {
          Golden: CX
        }),
        children: (0, JX.jsx)(hR, {
          item: RX
        })
      })
    }

    function BC(XX) {
      let {
        item: RX,
        goldenNameKey: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return null !== CX ? (0, JX.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: fX(CX)
      }) : (0, JX.jsx)(dR, {
        item: RX
      })
    }
    const VC = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function MC(XX, RX) {
      return XX.Wc ? XX.ready ? "Ready" : RX ? "Tracking" : "Accepted" : "New"
    }

    function UC(XX) {
      return XX.needs.some((XX => {
        let [, RX] = XX;
        return null !== RX
      }))
    }

    function FC(XX) {
      let {
        order: RX
      } = XX;
      const [CX, fX] = RX.needs[0];
      return (0, JX.jsx)(pC, {
        item: CX,
        golden: null !== fX
      })
    }

    function xC(XX) {
      let {
        state: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)();
      return (0, JX.jsx)("span", {
        className: QX()("GreenvilleBoardBadge GreenvilleFarmState", RX),
        children: CX(VC[RX])
      })
    }

    function yC(XX) {
      let {
        needs: RX
      } = XX;
      return (0, JX.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: RX.map((XX => {
          let [RX, CX, fX, aX] = XX;
          const nX = aX >= fX;
          return (0, JX.jsxs)("span", {
            className: QX()("GreenvilleFarmNeed", {
              Met: nX,
              Golden: null !== CX
            }),
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, JX.jsx)(pC, {
                item: RX,
                golden: null !== CX
              })
            }), (0, JX.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, JX.jsx)(BC, {
                item: RX,
                goldenNameKey: CX
              })
            }), (0, JX.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [nX && "\u2713 ", Math.min(aX, fX), "/", fX]
            })]
          }, `${RX}|${CX}`)
        }))
      })
    }

    function kC(XX) {
      let {
        order: RX,
        inTile: CX = !1
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return (0, JX.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, JX.jsx)(KR, {
          amount: RX.gold,
          inTile: CX
        }), (0, JX.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: fX("greenvilleGame:boardExpGain", {
            exp: RX.exp
          })
        })]
      })
    }

    function mC(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), aX = RX.orders[RX.selectedOrder], {
        slot: nX,
        nameKey: AX,
        needs: oX,
        Wc: iX,
        ready: LX
      } = aX, cX = nX === RX.tracked, dX = YR(nX, iX, CX.accept), hX = oX.reduce(((XX, RX) => {
        let [, , CX, fX] = RX;
        return XX + Math.max(0, CX - fX)
      }), 0);
      return (0, JX.jsxs)(bR, {
        icon: (0, JX.jsx)(FC, {
          order: aX
        }),
        name: fX(AX),
        badges: (0, JX.jsxs)(JX.Fragment, {
          children: [(0, JX.jsx)(xC, {
            state: MC(aX, cX)
          }), UC(aX) && (0, JX.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: fX("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, JX.jsx)(yC, {
          needs: oX
        }), (0, JX.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:farmBoardReward")
            }), (0, JX.jsx)("dd", {
              children: (0, JX.jsx)(kC, {
                order: aX
              })
            })]
          })
        }), (0, JX.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!iX && (0, JX.jsx)(AR.d, {
            onClick: dX,
            children: fX("greenvilleGame:farmOrderAccept")
          }), iX && cX && (0, JX.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, JX.jsx)(nR.c, {
              name: "crosshairs"
            }), fX("greenvilleGame:farmOrderTracking")]
          }), iX && !cX && (0, JX.jsx)(AR.R, {
            onClick: () => {
              CX.track(nX)
            },
            children: fX("greenvilleGame:farmOrderTrack")
          }), iX && (0, JX.jsx)(AR.n, {
            disabled: !LX,
            loading: RX.delivering.includes(nX),
            onClick: () => {
              CX.deliver(nX)
            },
            children: fX("greenvilleGame:farmOrderDeliver")
          }), iX && !LX && (0, JX.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fX("greenvilleGame:farmBoardMissing", {
              count: hX
            })
          })]
        })]
      })
    }

    function vC(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return (0, JX.jsxs)(JX.Fragment, {
        children: [(0, JX.jsx)(NR, {
          roomy: !0,
          children: RX.orders.map((XX => (0, JX.jsxs)(eR, {
            icon: (0, JX.jsx)(FC, {
              order: XX
            }),
            name: fX(XX.nameKey),
            selected: XX.slot === RX.selectedOrder,
            className: QX()("GreenvilleFarmBasket", {
              WantsGolden: UC(XX)
            }),
            onSelect: () => {
              CX.selectOrder(XX.slot)
            },
            children: [(0, JX.jsx)(xC, {
              state: MC(XX, XX.slot === RX.tracked)
            }), (0, JX.jsx)(yC, {
              needs: XX.needs
            }), (0, JX.jsx)(kC, {
              order: XX,
              inTile: !0
            })]
          }, XX.slot)))
        }), (0, JX.jsx)(mC, {
          view: RX,
          controller: CX
        })]
      })
    }

    function KC(XX) {
      let {
        line: RX,
        selected: CX,
        onSelect: fX
      } = XX;
      const [aX, nX, AX, , oX] = RX, iX = null !== nX;
      return (0, JX.jsxs)(eR, {
        icon: (0, JX.jsx)(pC, {
          item: aX,
          golden: iX
        }),
        name: (0, JX.jsx)(BC, {
          item: aX,
          goldenNameKey: nX
        }),
        selected: CX,
        className: QX()("GreenvilleFarmCrate", {
          Golden: iX,
          Empty: 0 === AX
        }),
        onSelect: fX,
        children: [iX && (0, JX.jsx)(JC, {}), AX > 0 && (0, JX.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", AX]
        }), (0, JX.jsx)(KR, {
          amount: oX,
          inTile: !0
        })]
      })
    }

    function qC(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), aX = [...RX.sellLines, ...RX.goldenLines], nX = aX.some((XX => PC(XX, !1) > 0)), AX = aX.some((XX => PC(XX, !0) > 0));
      return (0, JX.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, JX.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: fX("greenvilleGame:farmBoardPrices")
        }), (0, JX.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, JX.jsx)(AR.d, {
            disabled: !nX,
            onClick: CX.sellSpare,
            children: fX("greenvilleGame:farmStallSellSurplus")
          }), (0, JX.jsx)(AR.I, {
            disabled: !AX,
            onClick: CX.sellAll,
            children: fX("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function lC(XX) {
      let {
        line: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), [aX, nX, AX, oX, iX] = RX, LX = null !== nX, cX = PC(RX, !1);
      return (0, JX.jsxs)(bR, {
        icon: (0, JX.jsx)(pC, {
          item: aX,
          golden: LX
        }),
        name: (0, JX.jsx)(BC, {
          item: aX,
          goldenNameKey: nX
        }),
        badges: LX && (0, JX.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: fX("greenvilleGame:farmBoardGolden")
        }),
        children: [LX && (0, JX.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: fX("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, JX.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:boardYouHave")
            }), (0, JX.jsx)("dd", {
              children: AX
            })]
          }), oX > 0 && (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:farmBoardKept")
            }), (0, JX.jsx)("dd", {
              children: oX
            })]
          }), (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:farmBoardSpare")
            }), (0, JX.jsx)("dd", {
              children: cX
            })]
          }), (0, JX.jsxs)("div", {
            children: [(0, JX.jsx)("dt", {
              children: fX("greenvilleGame:farmBoardPriceEach")
            }), (0, JX.jsx)("dd", {
              children: (0, JX.jsx)(KR, {
                amount: iX
              })
            })]
          })]
        }), (0, JX.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [cX > 0 && (0, JX.jsx)(AR.n, {
            onClick: () => {
              CX.sell(aX, LX)
            },
            children: fX("greenvilleGame:farmBoardSell", {
              count: cX
            })
          }), 0 === AX && (0, JX.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fX("greenvilleGame:farmStallNothing")
          }), AX > 0 && 0 === cX && (0, JX.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fX("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function YC(XX) {
      let {
        view: RX,
        produce: CX,
        controller: fX
      } = XX;
      const {
        t: aX
      } = (0, WX.E)(), nX = XX => {
        const [RX, aX] = XX;
        return (0, JX.jsx)(KC, {
          line: XX,
          selected: GC(XX, CX),
          onSelect: () => {
            fX.selectProduce({
              item: RX,
              golden: null !== aX
            })
          }
        }, `${RX}|${null!==aX}`)
      };
      return (0, JX.jsxs)(JX.Fragment, {
        children: [(0, JX.jsxs)(NR, {
          children: [(0, JX.jsx)(qC, {
            view: RX,
            controller: fX
          }), RX.goldenLines.length > 0 && (0, JX.jsxs)(JX.Fragment, {
            children: [(0, JX.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: aX("greenvilleGame:farmBoardGoldenCrops")
            }), RX.goldenLines.map(nX), (0, JX.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), RX.sellLines.map(nX)]
        }), (0, JX.jsx)(lC, {
          line: NC(RX, CX),
          controller: fX
        })]
      })
    }

    function DC(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, SX.d)(jC, RX.getView()),
        {
          t: fX
        } = (0, WX.E)(),
        aX = function(XX) {
          const {
            t: RX
          } = (0, WX.E)();
          return "delivered" === XX.kind ? RX("greenvilleGame:tillieDelivered", {
            order: RX(XX.nameKey),
            gold: XX.gold
          }) : "sold" === XX.kind ? RX("greenvilleGame:tillieSold", {
            count: XX.count,
            gold: XX.gold
          }) : RX("greenvilleGame:tillieGreet")
        }(CX.line),
        nX = CX.selectedProduce;
      if (null === nX) return null;
      const AX = function(XX) {
        return XX.orders.filter((XX => XX.Wc && XX.ready)).length
      }(CX);
      return (0, JX.jsxs)(PR, {
        open: CX.open,
        onDismiss: RX.dismiss,
        title: fX("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, JX.jsx)(lR, {
          children: (0, JX.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: fX("greenvilleGame:farmBoardLevel", {
              level: CX.level
            })
          })
        }),
        tabs: (0, JX.jsx)(GR, {
          tabs: [{
            id: "orders",
            label: fX("greenvilleGame:farmBoardOrdersTab"),
            badge: AX > 0 && (0, JX.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: fX("greenvilleGame:farmBoardReadyCount", {
                count: AX
              })
            })
          }, {
            id: "stall",
            label: fX("greenvilleGame:farmBoardStallTab")
          }],
          selected: CX.tab,
          onSelect: RX.selectTab
        }),
        status: {
          speaker: fX("greenvilleGame:farmTillieName"),
          line: aX
        },
        children: ["orders" === CX.tab && (0, JX.jsx)(vC, {
          view: CX,
          controller: RX
        }), "stall" === CX.tab && (0, JX.jsx)(YC, {
          view: CX,
          produce: nX,
          controller: RX
        })]
      })
    }
    var IC = CX(40007);

    function wC(XX) {
      let {
        controller: RX
      } = XX;
      (0, SX.d)(SC, null);
      const {
        t: CX
      } = (0, WX.E)(), fX = RX.getTracker();
      return null === fX ? null : (0, JX.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, JX.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: CX(fX.nameKey)
        }), (0, JX.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: fX.needs.map((XX => {
            let [RX, fX, aX, nX] = XX;
            return (0, JX.jsxs)("li", {
              className: QX()("GreenvilleTrackerRow", {
                Done: nX >= aX,
                Golden: null !== fX
              }),
              children: [(0, JX.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, JX.jsx)(jX.b, {
                  itemName: RX,
                  amount: 0
                })
              }), (0, JX.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === fX ? (0, IC.g)(CX, RX) : CX(fX)
              }), (0, JX.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(nX, aX), "/", aX]
              })]
            }, `${RX}|${fX}`)
          }))
        }), fX.ready && (0, JX.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: CX("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const HC = "greenvillePlaceView",
      sC = "greenvilleMoodView";
    class OC {
      constructor(XX, RX) {
        this.publishPlace = XX, this.publishMood = RX, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      ld(XX) {
        const RX = performance.now();
        switch (XX[0]) {
          case "hudMood": {
            const [, CX, fX, aX, nX, AX, oX] = XX;
            return this.mood = {
              energy: CX,
              earningsPercent: fX,
              breakEvenEnergy: aX,
              restedEndsAt: nX > 0 ? RX + nX : 0,
              adBoosted: AX,
              luckPercent: oX
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [RX, CX, fX] = XX;
            this.place = {
              kind: RX,
              place: CX,
              levels: fX
            };
            break
          }
          case "hudJob": {
            const [RX, CX, fX, aX, nX, AX, oX, iX, LX] = XX;
            this.place = {
              kind: RX,
              place: CX,
              job: fX,
              level: aX,
              expInto: nX,
              expNeeded: AX,
              status: null === oX ? null : gC(oX),
              next: null === iX ? null : {
                item: iX[0],
                nameKey: iX[1],
                level: iX[2]
              },
              stats: LX.map((XX => {
                let [RX, CX, fX, aX] = XX;
                return {
                  stat: RX,
                  value: CX,
                  max: fX,
                  boosted: aX
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [CX, fX, aX, nX, AX, oX, iX, LX, cX] = XX;
            this.place = {
              kind: CX,
              houseName: fX,
              ownerName: aX,
              isOwner: nX,
              visitorsAllowed: AX,
              pvp: oX,
              parkour: iX,
              runStartedAt: LX < 0 ? null : this.getRunStart(RX - LX),
              bestTimes: cX.map((XX => {
                let [RX, CX] = XX;
                return {
                  playerName: RX,
                  seconds: CX
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [RX, CX, fX] = XX;
            this.place = {
              kind: RX,
              eliminations: CX,
              wins: fX
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(XX) {
        var RX;
        const CX = "hudHome" === (null === (RX = this.place) || void 0 === RX ? void 0 : RX.kind) ? this.place.runStartedAt : null;
        return null !== CX && Math.abs(CX - XX) < 500 ? CX : XX
      }
    }

    function gC(XX) {
      switch (XX[0]) {
        case "hudTier":
          return {
            kind: XX[0], tierKey: XX[1], locked: XX[2]
          };
        case "hudBay":
          return {
            kind: XX[0], materialKey: XX[1], objectKey: XX[2], percent: XX[3]
          };
        case "hudBayEmpty":
          return {
            kind: XX[0]
          };
        case "hudFarmTier":
          return {
            kind: XX[0], goldenPercent: XX[1]
          }
      }
    }
    var EC = CX(4641),
      tC = CX(1344),
      rC = CX(210);
    const Xf = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"h":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Rf = rC.d.Ud,
      Cf = 1e3 * Rf,
      ff = Rf,
      af = ff + 2 * Rf,
      nf = 4 * af + ff;

    function Af(XX, RX, CX) {
      return RX >= XX.x0 && RX <= XX.x1 && CX >= XX.z0 && CX <= XX.z1
    }
    const of = Xf.h, Lf = Object.fromEntries(Object.entries(Xf.e).map((XX => {
      let [RX, {
        name: CX
      }] = XX;
      return [RX, CX]
    })));

    function df(XX, RX) {
      return [Cf + ff + XX * af, Cf + ff + RX * af]
    }

    function hf() {
      const XX = [];
      of.forEach(((RX, CX) => {
        RX.forEach(((RX, fX) => {
          if ("residential" !== RX.kind) return;
          const [aX, nX] = df(fX, CX);
          for (const [CX, AX, oX] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) XX.push({
            chunk: [aX / Rf + CX, 0, nX / Rf + AX],
            facing: oX,
            neighbourhood: RX.name
          })
        }))
      }));
      const RX = Cf + nf / 2,
        CX = XX => {
          let {
            chunk: CX
          } = XX;
          return Math.hypot(CX[0] * Rf + Rf / 2 - RX, CX[2] * Rf + Rf / 2 - RX)
        };
      return XX.sort(((XX, RX) => CX(XX) - CX(RX)))
    }
    const Pf = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Gf = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Nf(XX, RX) {
      switch (RX) {
        case "quarry":
          return Lf.quarry;
        case "demolitionYard":
          return Lf.industry;
        case "marketStreet":
          return Lf.market;
        case "farm":
          return Lf.farm;
        case "lumberMill":
          return Lf.lumberMill;
        case "supermarket":
          return XX("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return XX(`greenvilleGame:${RX}`)
      }
    }

    function ef(XX) {
      let {
        controller: RX,
        children: CX
      } = XX;
      (0, SX.d)(HC, null);
      const [fX, aX] = (0, iX.useState)(null);
      (0, EC.i)(fX, ".RightElements");
      const nX = RX.getPlace();
      return (0, JX.jsx)(uX.c, {
        placement: "topRight",
        children: (0, JX.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, JX.jsxs)("div", {
            ref: aX,
            className: "GreenvilleHudColumnStack",
            children: [CX, "hudTown" === (null === nX || void 0 === nX ? void 0 : nX.kind) && (0, JX.jsx)(Qf, {
              levels: nX.levels
            }), "hudJob" === (null === nX || void 0 === nX ? void 0 : nX.kind) && (0, JX.jsx)(Tf, {
              job: nX
            }), "hudHome" === (null === nX || void 0 === nX ? void 0 : nX.kind) && nX.bestTimes.length > 0 && (0, JX.jsx)(uf, {
              home: nX
            }), "hudSpleef" === (null === nX || void 0 === nX ? void 0 : nX.kind) && (0, JX.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, JX.jsx)(bf, {
                rows: [
                  ["greenvilleGame:spleefEliminations", nX.eliminations],
                  ["greenvilleGame:spleefWins", nX.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function bf(XX) {
      let {
        rows: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)();
      return (0, JX.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: RX.map((XX => {
          let [RX, fX] = XX;
          return (0, JX.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: CX(RX)
            }), (0, JX.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, KX.e)(fX)
            })]
          }, RX)
        }))
      })
    }

    function Qf(XX) {
      let {
        levels: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)();
      return (0, JX.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, JX.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: CX("greenvilleGame:jobs")
        }), (0, JX.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: AX.map(((XX, fX) => {
            const aX = RX[fX];
            return (0, JX.jsxs)("li", {
              className: QX()("GreenvilleJobsStripJob", {
                Max: aX >= 50
              }),
              "aria-label": CX("greenvilleGame:jobLevel", {
                job: CX(`greenvilleGame:${XX}`),
                level: aX
              }),
              children: [(0, JX.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, JX.jsx)(jX.b, {
                  itemName: Pf[XX],
                  amount: 0
                })
              }), (0, JX.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: CX("greenvilleGame:levelShort", {
                  level: aX
                })
              })]
            }, XX)
          }))
        })]
      })
    }

    function Tf(XX) {
      let {
        job: {
          stats: RX,
          next: CX
        }
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return (0, JX.jsxs)(JX.Fragment, {
        children: [RX.length > 0 && (0, JX.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, JX.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: RX.map((XX => {
              let {
                stat: RX,
                value: CX,
                max: aX,
                boosted: nX
              } = XX;
              return (0, JX.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, JX.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: fX(Gf[RX])
                }), (0, JX.jsxs)("span", {
                  className: QX()("GreenvilleTrackerValue", {
                    Boosted: nX
                  }),
                  children: [(0, KX.e)(CX), null !== aX && `/${(0,KX.e)(aX)}`]
                })]
              }, RX)
            }))
          })
        }), null !== CX && (0, JX.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, JX.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: fX("greenvilleGame:nextUnlock")
          }), (0, JX.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, JX.jsx)(jX.b, {
                itemName: CX.item,
                amount: 0
              })
            }), (0, JX.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, JX.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: fX(CX.nameKey)
              }), (0, JX.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: fX("greenvilleGame:unlockAtLevel", {
                  level: CX.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function uf(XX) {
      let {
        home: RX
      } = XX;
      const {
        t: CX,
        selectedLanguage: fX
      } = (0, WX.E)(), aX = (0, vR.h)("hiddenPlayerNames");
      return (0, JX.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, JX.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, JX.jsx)(nR.c, {
            name: "trophy"
          }), CX("greenvilleGame:parkourBestTimes")]
        }), (0, JX.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: RX.bestTimes.slice(0, 3).map(((XX, RX) => {
            let {
              playerName: nX,
              seconds: AX
            } = XX;
            return (0, JX.jsxs)("li", {
              className: QX()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === RX
              }),
              children: [(0, JX.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: RX + 1
              }), (0, JX.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, tC.e)(nX, aX)
              }), (0, JX.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: CX("greenvilleGame:parkourTime", {
                  seconds: AX.toLocaleString(fX.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${RX}|${nX}`)
          }))
        })]
      })
    }
    const jf = "greenvilleLevelUpsView";
    class Sf {
      constructor(XX) {
        this.publishReveals = XX, this.reveals = [], this.token = 0, this.celebrate = (XX, RX) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: XX,
            gold: RX,
            token: ++this.token
          }])
        }, this.revealed = XX => {
          this.setReveals(this.reveals.filter((RX => RX.token !== XX)))
        }
      }
      getReveals() {
        return this.reveals
      }
      ld(XX) {
        const [RX, CX, fX] = XX;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: RX,
          level: CX,
          unlocks: fX.map((XX => {
            let [RX, CX, fX] = XX;
            return {
              item: RX,
              nameKey: CX,
              level: fX
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(XX) {
        this.reveals = XX, this.publishReveals(XX)
      }
    }
    const zf = [{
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
      Wf = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Zf = Array.from({
        length: 16
      }, ((XX, RX) => ({
        "--angle": 360 * RX / 16 + RX % 3 * 7 + "deg",
        "--distance": 5 + RX % 4 * 1.2 + "rem",
        "--delay": RX % 5 * 30 + "ms"
      })));

    function Jf(XX) {
      let {
        controller: RX
      } = XX;
      (0, SX.d)(jf, null);
      const CX = RX.getReveals();
      return 0 === CX.length ? null : (0, vX.createPortal)((0, JX.jsx)(pf, {
        reveal: CX[0],
        onDone: RX.revealed
      }, CX[0].token), document.body)
    }

    function pf(XX) {
      let {
        reveal: RX,
        onDone: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), aX = (0, iX.useRef)(null), nX = "levelUp" === RX.kind ? RX.unlocks : [], AX = 0 === nX.length ? 2600 : 4200;
      return (0, iX.useLayoutEffect)((() => {
        const XX = document.querySelector(".GreenvilleTopBar");
        XX && aX.current.style.setProperty("--top-bar-bottom", `${XX.getBoundingClientRect().bottom}px`)
      }), []), (0, iX.useEffect)((() => {
        const XX = aX.current.animate(zf, {
          duration: AX,
          fill: "both"
        });
        return XX.onfinish = () => {
          CX(RX.token)
        }, () => {
          XX.onfinish = null, XX.cancel()
        }
      }), [RX, AX, CX]), (0, JX.jsxs)("div", {
        ref: aX,
        className: QX()("GreenvilleLevelUpReveal", {
          Plain: 0 === nX.length
        }),
        style: {
          "--reveal-ms": `${AX}ms`,
          "--unlock-count": nX.length
        },
        role: "status",
        children: [nX.length > 0 && (0, JX.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, JX.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, JX.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, JX.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, JX.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Zf.map(((XX, RX) => (0, JX.jsx)("span", {
                style: XX
              }, RX)))
            }), (0, JX.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: nX.map((XX => (0, JX.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, JX.jsx)(jX.b, {
                  itemName: XX.item,
                  amount: 0
                })
              }, `${XX.level}|${XX.nameKey}`)))
            })]
          })
        }), (0, JX.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === RX.kind && (0, JX.jsx)(Bf, {
            levelUp: RX
          }), "celebration" === RX.kind && (0, JX.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: fX(Wf[RX.celebration], {
              gold: (0, KX.e)(RX.gold)
            })
          })]
        })]
      })
    }

    function Bf(XX) {
      let {
        levelUp: {
          job: RX,
          level: CX,
          unlocks: fX
        }
      } = XX;
      const {
        t: aX
      } = (0, WX.E)(), nX = aX(`greenvilleGame:${RX}`);
      return (0, JX.jsxs)(JX.Fragment, {
        children: [fX.length > 0 && (0, JX.jsxs)(JX.Fragment, {
          children: [(0, JX.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: aX("greenvilleGame:levelUpUnlockHeading", {
              job: nX,
              level: 1 === fX.length ? fX[0].level : CX
            })
          }), (0, JX.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: fX.map((XX => (0, JX.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: aX(XX.nameKey)
            }, `${XX.level}|${XX.nameKey}`)))
          })]
        }), 0 === fX.length && (0, JX.jsxs)(JX.Fragment, {
          children: [(0, JX.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: aX("greenvilleGame:levelUpHeading")
          }), (0, JX.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: aX("greenvilleGame:jobLevel", {
              job: nX,
              level: CX
            })
          })]
        })]
      })
    }
    const Vf = "greenvilleMarketView";

    function Mf(XX) {
      return XX.map((XX => {
        let [RX, CX, fX, aX, nX, AX] = XX;
        return {
          key: `${RX}|${CX}|${fX}|${aX}|${nX}`,
          icon: RX,
          target: [CX, fX, aX],
          item: nX,
          label: AX
        }
      }))
    }
    class Uf {
      constructor(XX) {
        this.ed = XX, this.view = null
      }
      getView() {
        return this.view
      }
      ld(XX) {
        const RX = performance.now();
        switch (XX[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: Mf(XX[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [CX, fX, aX, nX] = XX;
            this.view = {
              job: {
                kind: CX,
                goods: fX,
                tipEndsAt: nX > 0 ? RX + nX : 0
              },
              waypoints: Mf(aX)
            };
            break
          }
          case "marketDeliver": {
            const [CX, fX, aX, nX, AX, oX] = XX;
            this.view = {
              job: {
                kind: CX,
                parcelsLeft: fX,
                delivered: aX,
                gold: nX,
                endsAt: RX + oX
              },
              waypoints: Mf(AX)
            };
            break
          }
        }
        this.ed(this.view)
      }
    }
    var Ff = CX(38142);
    const xf = [{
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

    function yf(XX) {
      var RX;
      let {
        controller: CX
      } = XX;
      (0, SX.d)(Vf, null);
      const fX = null === (RX = CX.getView()) || void 0 === RX ? void 0 : RX.job;
      return "marketDeliver" !== (null === fX || void 0 === fX ? void 0 : fX.kind) ? null : (0, JX.jsx)(kf, {
        endsAt: fX.endsAt,
        delivered: fX.delivered
      })
    }

    function kf(XX) {
      let {
        endsAt: RX,
        delivered: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), aX = Math.max(0, Math.ceil((0, Ff.e)(RX))), nX = (0, iX.useRef)(null), AX = (0, iX.useRef)(null), oX = (0, iX.useRef)({
        endsAt: RX,
        delivered: CX
      }), [LX, cX] = (0, iX.useState)(null);
      (0, iX.useLayoutEffect)((() => {
        const XX = CX > oX.current.delivered ? Math.round((RX - oX.current.endsAt) / 1e3) : 0;
        var fX;
        (oX.current = {
          endsAt: RX,
          delivered: CX
        }, XX <= 0) || (cX((RX => {
          var CX;
          return {
            seconds: XX,
            token: (null !== (CX = null === RX || void 0 === RX ? void 0 : RX.token) && void 0 !== CX ? CX : 0) + 1
          }
        })), window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (fX = AX.current) || void 0 === fX || fX.cancel(), AX.current = nX.current.animate(xf, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [RX, CX]), (0, iX.useEffect)((() => () => {
        var XX;
        null === (XX = AX.current) || void 0 === XX || XX.cancel()
      }), []);
      const dX = Math.floor(aX / 60);
      return (0, JX.jsxs)("div", {
        className: QX()("GreenvilleMarketCountdown", {
          Urgent: aX < 10
        }),
        role: "timer",
        children: [(0, JX.jsxs)("div", {
          ref: nX,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [dX, ":", String(aX % 60).padStart(2, "0")]
        }), null !== LX && (0, JX.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            cX(null)
          },
          children: fX("greenvilleGame:marketCountdownAdded", {
            seconds: LX.seconds
          })
        }, LX.token)]
      })
    }

    function mf(XX) {
      var RX;
      let {
        controller: CX
      } = XX;
      (0, SX.d)(Vf, null);
      const fX = null === (RX = CX.getView()) || void 0 === RX ? void 0 : RX.job;
      return fX ? (0, JX.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === fX.kind && (0, JX.jsx)(qf, {
          shift: fX
        }), "marketDeliver" !== fX.kind && (0, JX.jsx)(vf, {
          task: fX
        })]
      }) : null
    }

    function vf(XX) {
      let {
        task: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)(), fX = "marketPick" === RX.kind && RX.goods.every((XX => {
        let [, RX] = XX;
        return 0 === RX
      }));
      return (0, JX.jsxs)(JX.Fragment, {
        children: [(0, JX.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: CX("marketPick" === RX.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, JX.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: RX.goods.map((XX => {
            let [RX, fX, aX] = XX;
            return (0, JX.jsxs)("li", {
              className: QX()("GreenvilleTrackerRow", {
                Done: 0 === fX
              }),
              children: [(0, JX.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, JX.jsx)(jX.b, {
                  itemName: RX,
                  amount: 0
                })
              }), (0, JX.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, IC.g)(CX, RX)
              }), (0, JX.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [aX - fX, "/", aX]
              })]
            }, RX)
          }))
        }), fX && (0, JX.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: CX("greenvilleGame:marketPanelReturn")
        }), !fX && 0 !== RX.tipEndsAt && (0, JX.jsx)(Kf, {
          endsAt: RX.tipEndsAt
        })]
      })
    }

    function Kf(XX) {
      let {
        endsAt: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)(), fX = Math.ceil((0, Ff.e)(RX));
      return fX <= 0 ? null : (0, JX.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: CX("greenvilleGame:marketPanelTip", {
          seconds: fX
        })
      })
    }

    function qf(XX) {
      let {
        shift: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)();
      return (0, JX.jsxs)(JX.Fragment, {
        children: [(0, JX.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: CX("greenvilleGame:marketPanelDeliveries")
        }), (0, JX.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, JX.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: CX("greenvilleGame:marketPanelParcels")
            }), (0, JX.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: RX.parcelsLeft
            })]
          }), (0, JX.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: CX("greenvilleGame:marketPanelDelivered")
            }), (0, JX.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: RX.delivered
            })]
          }), (0, JX.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: CX("greenvilleGame:marketPanelEarned")
            }), (0, JX.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, JX.jsx)(jX.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, JX.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, KX.e)(RX.gold)
            })]
          })]
        }), 0 === RX.parcelsLeft && (0, JX.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: CX("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const lf = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function Yf(XX) {
      var RX;
      let {
        market: CX,
        markers: fX
      } = XX;
      (0, SX.d)(Vf, null);
      const aX = null === (RX = CX.getView()) || void 0 === RX ? void 0 : RX.waypoints;
      return null !== aX && void 0 !== aX && aX.length ? (0, JX.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: aX.map((XX => (0, JX.jsx)(Df, {
          waypoint: XX,
          bind: fX.waypoints.bindMarker(XX.key)
        }, XX.key)))
      }) : null
    }

    function Df(XX) {
      let {
        waypoint: {
          icon: RX,
          item: CX,
          label: fX
        },
        bind: aX
      } = XX;
      return (0, JX.jsxs)(If, {
        bind: aX,
        house: "marketHouse" === RX,
        label: fX,
        children: [null !== CX && (0, JX.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, JX.jsx)(jX.b, {
            itemName: CX,
            amount: 0
          })
        }), null === CX && (0, JX.jsx)(nR.c, {
          name: lf[RX]
        })]
      })
    }

    function If(XX) {
      let {
        bind: RX,
        house: CX,
        label: fX,
        extra: aX,
        children: nX
      } = XX;
      return (0, JX.jsxs)("div", {
        ref: RX,
        className: QX()("GreenvilleMarketWaypoint", {
          House: CX
        }),
        children: [CX && (0, JX.jsx)(wf, {}), (0, JX.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: nX
        }), aX, (0, JX.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== fX && (0, JX.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: fX
          }), (0, JX.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function wf() {
      const XX = (0, iX.useRef)(null);
      return (0, ZC.b)(XX), (0, JX.jsx)("span", {
        ref: XX,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Hf = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class sf {
      constructor(XX) {
        this.market = XX, this.waypoints = new GX.c(Hf, "greenvilleGame:marketDistance")
      }
      frame(XX, RX) {
        this.waypoints.setRender(XX);
        const CX = this.market.getView();
        if (CX && this.waypoints.hasMarkers())
          for (const {
              key: fX,
              target: aX
            }
            of CX.waypoints) this.waypoints.update(fX, aX[0], aX[1] + 1, aX[2], RX)
      }
    }
    const Of = "greenvilleMapView",
      gf = {
        open: !1
      };
    class Ef extends RR {
      constructor(XX, RX, CX) {
        super(gf, XX, RX), this.nav = CX, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(XX) {
        super.set(XX), this.nav.setFullMapOpen(XX.open)
      }
    }
    var tf = CX(40218),
      rf = CX(40209);
    const Xa = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Ra(XX, RX) {
      return RX.map(((RX, CX) => {
        const fX = RX.lastIndexOf(" "),
          aX = RX.slice(fX + 1);
        let nX = Xa[aX];
        return void 0 === nX && (console.warn(`Greenville street "${RX}" has no suffix abbreviation`), nX = aX), {
          axis: XX,
          line: CX,
          name: RX,
          shortName: RX.slice(0, fX),
          suffix: nX
        }
      }))
    }
    const Ca = {
        eastWest: Ra("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Ra("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      fa = {
        kind: "outside"
      };

    function aa(XX, RX, CX) {
      return 100 * (XX + 1) + RX + (CX ? 1 : 0)
    }

    function na(XX, RX, CX, fX) {
      return {
        x0: Cf + XX,
        z0: Cf + RX,
        x1: Cf + XX + CX - 1,
        z1: Cf + RX + fX - 1
      }
    }
    let Aa = null;

    function oa(XX, RX, CX, fX) {
      if (fX && "outside" !== fX.kind) {
        const {
          box: CX
        } = fX;
        if (!Af(CX, XX, RX) && Af({
            x0: CX.x0 - 2,
            z0: CX.z0 - 2,
            x1: CX.x1 + 2,
            z1: CX.z1 + 2
          }, XX, RX)) return fX
      }
      return function(XX, RX, CX) {
        const {
          eastWest: fX,
          northSouth: aX
        } = Ca;
        switch (XX.kind) {
          case "outside":
            return fa;
          case "street": {
            const RX = XX.segment * af + ff,
              CX = XX.line * af;
            return {
              kind: "street",
              box: "eastWest" === XX.axis ? na(RX, CX, af - ff, ff) : na(CX, RX, ff, af - ff),
              street: Ca[XX.axis][XX.line],
              block: 100 * (XX.segment + 1)
            }
          }
          case "junction": {
            const nX = na(XX.column * af, XX.row * af, ff, ff),
              AX = [fX[XX.row], aX[XX.column]],
              oX = "street" === (null === CX || void 0 === CX ? void 0 : CX.kind) ? CX.street : "junction" === (null === CX || void 0 === CX ? void 0 : CX.kind) ? CX.along : null,
              iX = oX && AX.includes(oX) ? oX : Math.abs(Math.sin(RX)) > Math.abs(Math.cos(RX)) ? AX[0] : AX[1];
            return {
              kind: "junction",
              box: nX,
              along: iX,
              cross: iX === AX[0] ? AX[1] : AX[0]
            }
          }
          case "plot": {
            const RX = XX.column * af + ff + XX.dx * ff,
              CX = XX.row * af + ff + XX.dz * ff,
              aX = 0 === XX.dz;
            return {
              kind: "plot",
              box: na(RX, CX, ff, ff),
              plotId: (nX = (Cf + RX) / ff, AX = (Cf + CX) / ff, Aa || (Aa = new Map(hf().map(((XX, RX) => {
                let {
                  chunk: CX
                } = XX;
                return [`${CX[0]},${CX[2]}`, RX + 1]
              })))), Aa.get(`${nX},${AX}`)),
              number: aa(XX.column, 0 === XX.dx ? 30 : 70, aX),
              street: fX[aX ? XX.row : XX.row + 1],
              neighbourhood: XX.neighbourhood
            }
          }
          case "tile": {
            const {
              column: RX,
              row: CX,
              district: aX
            } = XX;
            return {
              kind: "tile",
              box: na(RX * af + ff, CX * af + ff, af - ff, af - ff),
              district: aX,
              number: aa(RX, 50, !0),
              street: fX[CX]
            }
          }
        }
        var nX, AX
      }(function(XX, RX) {
        const CX = XX - Cf,
          fX = RX - Cf;
        if (CX < 0 || fX < 0 || CX >= nf || fX >= nf) return {
          kind: "outside"
        };
        const aX = Math.floor(CX / af),
          nX = Math.floor(fX / af),
          AX = CX - aX * af - ff,
          oX = fX - nX * af - ff;
        if (AX < 0 && oX < 0) return {
          kind: "junction",
          column: aX,
          row: nX
        };
        if (oX < 0) return {
          kind: "street",
          axis: "eastWest",
          line: nX,
          segment: aX
        };
        if (AX < 0) return {
          kind: "street",
          axis: "northSouth",
          line: aX,
          segment: nX
        };
        const iX = of [nX][aX];
        return "residential" === iX.kind ? {
          kind: "plot",
          column: aX,
          row: nX,
          dx: Math.floor(AX / ff),
          dz: Math.floor(oX / ff),
          neighbourhood: iX.name
        } : {
          kind: "tile",
          column: aX,
          row: nX,
          district: iX.district
        }
      }(XX, RX), CX, fX)
    }

    function ia(XX) {
      switch (XX.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${XX.along.name}|${XX.cross.name}`;
        case "plot":
        case "tile":
          return `${XX.kind}|${XX.number}|${XX.street.name}`;
        case "street":
          return `street|${XX.block}|${XX.street.name}`
      }
    }
    const La = rC.d.Ud,
      ca = {
        origin: Cf,
        size: nf,
        Nf: -2 * La,
        ef: 4 * La
      },
      da = new Set(["quarry", "industry"]);
    const ha = {
        origin: 1562 * La,
        size: 13 * La,
        Nf: 0,
        ef: 5 * La
      },
      Pa = CX.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Ga = CX(40124),
      Na = CX(40211),
      ea = CX(41156),
      ba = CX(41152),
      Qa = CX(266);
    const Ta = rC.d.Ud;
    class ua {
      constructor(XX, RX, CX) {
        this.api = XX, this.map = RX, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Ta, Ta), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.vG = !1, this.ids = new Uint16Array(Ta * Ta), this.tops = new Int32Array(Ta * Ta), this.edgeIds = new Uint16Array(Ta), this.edgeTops = new Int32Array(Ta), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = XX => {
          this.cancelIdle = null;
          let RX = !1;
          const CX = performance.now();
          let fX = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const aX of this.order) {
              if (!this.readVersions(aX)) continue;
              const nX = !XX.didTimeout && XX.timeRemaining() < 2;
              if (!fX && (nX || performance.now() - CX > 6)) {
                RX = !0;
                break
              }
              fX = !1, this.versions.set(this.current, aX * this.layers), this.paint(aX % this.columns, Math.floor(aX / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(RX ? 0 : 500)
        };
        const {
          origin: fX,
          size: aX,
          Nf: nX,
          ef: AX
        } = RX.area;
        this.columns = aX / Ta, this.lowestLayer = nX / Ta, this.layers = (AX - nX) / Ta, this.plots = new Set(CX.map((XX => {
          let {
            chunkX: RX,
            chunkZ: CX
          } = XX;
          return CX * this.columns + RX
        }))), this.heights = new Int32Array(aX * aX).fill(ea.g), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = aX, this.canvas.height = aX, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== CX.length ? (this.focusOn(fX + aX / 2, fX + aX / 2), Promise.all([(0, ba.c)(), this.drawBakedMap()]).then((XX => {
          let [RX] = XX;
          this.colours = {
            lookup: RX,
            drawn: RX.getDrawnIds()
          }
        }), (XX => {
          console.error("Greenville map: block colours failed to load", XX)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(XX) {
        this.host = XX, null === XX || void 0 === XX || XX.replaceChildren(this.canvas)
      }
      focusOn(XX, RX) {
        const {
          columns: CX
        } = this, {
          origin: fX
        } = this.map.area, aX = Math.min(CX - 1, Math.max(0, Math.floor((XX - fX) / Ta))), nX = Math.min(CX - 1, Math.max(0, Math.floor((RX - fX) / Ta)));
        aX === this.focus.column && nX === this.focus.row || (this.focus = {
          column: aX,
          row: nX
        }, this.order = [...this.plots].sort(((XX, RX) => Math.hypot(XX % CX - aX, Math.floor(XX / CX) - nX) - Math.hypot(RX % CX - aX, Math.floor(RX / CX) - nX))))
      }
      forget(XX, RX) {
        const CX = RX * this.columns + XX;
        this.stale[CX] = 1, this.versions.fill(NaN, CX * this.layers, (CX + 1) * this.layers)
      }
      dispose() {
        var XX, RX;
        null !== this.timer && clearTimeout(this.timer), null === (XX = this.cancelIdle) || void 0 === XX || XX.call(this), this.host = null, this.vG = !0, null === (RX = this.baked) || void 0 === RX || RX.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const XX = await fetch(this.map.imageUrl);
          if (!XX.ok) throw new Error(`HTTP ${XX.status}`);
          const RX = await createImageBitmap(await XX.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.vG) return void RX.close();
          this.baked = RX, this.context.drawImage(RX, 0, 0)
        } catch (XX) {
          console.error("Greenville map: the baked map failed to load", XX)
        }
      }
      schedule(XX) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Qa.c)(this.pass, {
            timeoutMs: 1e3
          })
        }), XX)
      }
      readVersions(XX) {
        const {
          origin: RX
        } = this.map.area, CX = RX / Ta + XX % this.columns, fX = RX / Ta + Math.floor(XX / this.columns);
        let aX = !1;
        for (let AX = 0; AX < this.layers; AX++) {
          var nX;
          const RX = null !== (nX = this.api.getChunkVersion(CX, this.lowestLayer + AX, fX)) && void 0 !== nX ? nX : 0;
          this.current[AX] = RX, aX ||= RX !== this.versions[XX * this.layers + AX]
        }
        return aX
      }
      repaintIfPainted(XX, RX) {
        const CX = RX * this.columns + XX;
        XX < this.columns && RX < this.columns && 1 === this.painted[CX] && this.versions.fill(NaN, CX * this.layers, (CX + 1) * this.layers)
      }
      storeHeights(XX, RX) {
        const {
          size: CX
        } = this.map.area;
        let fX = !1,
          aX = !1;
        for (let nX = 0; nX < this.ids.length; nX++) {
          const AX = nX % Ta,
            oX = Math.floor(nX / Ta),
            iX = (RX * Ta + oX) * CX + XX * Ta + AX,
            LX = 0 === this.ids[nX] ? ea.g : this.tops[nX];
          this.heights[iX] !== LX && (fX ||= AX === Ta - 1, aX ||= oX === Ta - 1, this.heights[iX] = LX)
        }
        fX && this.repaintIfPainted(XX + 1, RX), aX && this.repaintIfPainted(XX, RX + 1)
      }
      readEdgeHeights(XX, RX, CX, fX, aX) {
        const {
          origin: nX,
          size: AX,
          Nf: oX,
          ef: iX
        } = this.map.area;
        this.api.readColumnTops(XX, RX, CX, fX, oX, iX, aX, this.edgeIds, this.edgeTops);
        const LX = CX - XX;
        for (let cX = 0; cX < Ta; cX++) {
          const CX = (RX - nX + Math.floor(cX / LX)) * AX + XX - nX + cX % LX;
          this.heights[CX] = 0 === this.edgeIds[cX] ? ea.g : this.edgeTops[cX]
        }
      }
      paint(XX, RX, CX, fX) {
        const {
          origin: aX,
          size: nX,
          Nf: AX,
          ef: oX
        } = this.map.area, iX = RX * this.columns + XX, LX = 1 === this.stale[iX];
        this.stale[iX] = 0;
        const cX = aX + XX * Ta,
          dX = aX + RX * Ta,
          hX = nX - (XX + 1) * Ta,
          {
            ids: PX,
            tops: GX,
            heights: NX
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(LX && (this.context.clearRect(hX, RX * Ta, Ta, Ta), this.baked && this.context.drawImage(this.baked, hX, RX * Ta, Ta, Ta, hX, RX * Ta, Ta, Ta), PX.fill(0), this.storeHeights(XX, RX)));
        this.painted[iX] = 1, this.api.readColumnTops(cX, dX, cX + Ta, dX + Ta, AX, oX, fX, PX, GX), this.storeHeights(XX, RX), this.plots.has(iX - 1) || this.readEdgeHeights(cX - 1, dX, cX, dX + Ta, fX), this.plots.has(iX - this.columns) || this.readEdgeHeights(cX, dX - 1, cX + Ta, dX, fX);
        const eX = this.image.data;
        for (let bX = 0; bX < Ta; bX++)
          for (let fX = 0; fX < Ta; fX++) {
            const aX = 4 * (bX * Ta + Ta - 1 - fX),
              AX = PX[bX * Ta + fX];
            if (0 === AX) {
              eX[aX + 3] = 0;
              continue
            }
            const oX = XX * Ta + fX,
              iX = RX * Ta + bX;
            CX.drawPixel(eX, aX, AX, GX[bX * Ta + fX], NX[(iX - 1) * nX + oX], NX[iX * nX + oX - 1])
          }
        this.context.putImageData(this.image, hX, RX * Ta)
      }
    }
    const ja = 5 * Math.PI / 180,
      Sa = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class za {
      constructor(XX) {
        this.onTerrainHost = XX, this.terrainHost = null, this.Od = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Sa
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = XX => {
          this.terrainHost = XX, this.onTerrainHost()
        }, this.mountWorld = XX => {
          var RX;
          this.Od = XX, this.written = {
            ...Sa
          }, null === (RX = this.worldResize) || void 0 === RX || RX.disconnect(), this.worldResize = null, XX && (this.worldResize = new ResizeObserver((XX => {
            let [RX] = XX;
            this.worldPx = {
              width: RX.contentRect.width,
              height: RX.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(XX))
        }, this.mountArrow = XX => {
          var RX;
          this.arrowTrack = XX, this.arrow = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.querySelector(".GreenvilleNavArrow")) && void 0 !== RX ? RX : null, this.written = {
            ...Sa
          }
        }, this.mountGoal = XX => {
          this.goalTrack = XX, XX && (XX.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(XX) {
        this.goal = XX, this.goalTrack && (this.goalTrack.hidden = null === XX), this.written.left = NaN
      }
      write(XX, RX, CX, fX, aX, nX, AX) {
        const {
          Od: oX,
          arrowTrack: iX,
          arrow: LX,
          written: cX
        } = this;
        if (!oX || !iX || !LX) return;
        const dX = Math.abs(Math.atan2(Math.sin(CX - cX.heading), Math.cos(CX - cX.heading))),
          hX = nX !== cX.scale,
          {
            width: PX,
            height: GX
          } = this.worldPx,
          NX = hX || !(Math.hypot((fX - cX.left) * PX, (aX - cX.top) * GX) < 1),
          eX = hX || !(Math.hypot(XX - cX.u, RX - cX.v) * Math.min(PX, GX) * nX < 1);
        NX && (this.written.left = fX, this.written.top = aX, oX.style.transform = `translate(${100*fX}%, ${100*aX}%) scale(${nX})`, this.writeGoal(fX, aX, nX)), eX && (this.written.u = XX, this.written.v = RX, iX.style.transform = `translate(${100*XX}%, ${100*RX}%)`), (hX || dX >= ja) && (LX.style.transform = `translate(-50%, -50%) scale(${1/nX}) rotate(${180+180*CX/Math.PI}deg)`, this.written.heading = CX), hX && (oX.style.setProperty("--greenville-map-unzoom", String(1 / nX)), oX.style.setProperty("--greenville-map-fade", String(AX)), this.written.scale = nX)
      }
      writeGoal(XX, RX, CX) {
        const {
          goal: fX,
          goalTrack: aX
        } = this;
        if (!fX || !aX) return;
        const nX = XX + fX[0] * CX - .5,
          AX = RX + fX[1] * CX - .5,
          oX = Math.min(1, .4 / Math.max(Math.abs(nX), Math.abs(AX)));
        aX.style.transform = `translate(${100*(.5+nX*oX)}%, ${100*(.5+AX*oX)}%)`
      }
    }
    const Wa = "greenvilleNavAddress",
      Za = "greenvilleNavPlots",
      Ja = "greenvilleNavMarkers",
      pa = {
        kind: "outside"
      };
    class Ba {
      constructor(XX, RX, CX, fX) {
        this.map = XX, this.publishAddress = RX, this.publishPlots = CX, this.publishMarkers = fX, this.address = pa, this.addressKey = ia(pa), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Na.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new za(this.placeTerrain), this.fullMap = new za(this.placeTerrain);
        const {
          origin: aX,
          size: nX
        } = XX.area;
        this.logLocalScale = Math.log(nX / 80), this.plots = {
          plots: (XX.city ? hf() : []).map(((XX, RX) => {
            let {
              chunk: CX,
              facing: fX
            } = XX;
            return {
              plotId: RX + 1,
              chunkX: CX[0] - aX / rC.d.Ud,
              chunkZ: CX[2] - aX / rC.d.Ud,
              facing: fX,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(XX) {
        this.terrain = new ua(XX, this.map, this.plots.plots)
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
      setGoal(XX) {
        const {
          origin: RX,
          size: CX
        } = this.map.area;
        this.minimap.setGoal(XX && [(RX + CX - XX.x) / CX, (XX.z - RX) / CX])
      }
      ld(XX) {
        const RX = [...this.plots.plots];
        for (const [nX, AX, oX] of "plotsAll" === XX[0] ? XX[1] : [XX[1]]) {
          const XX = RX[nX - 1];
          var CX;
          if (XX.state === AX && XX.mine === oX || (RX[nX - 1] = {
              ...XX,
              state: AX,
              mine: oX
            }), XX.state !== AX) null === (CX = this.terrain) || void 0 === CX || CX.forget(XX.chunkX, XX.chunkZ)
        }
        this.plots = {
          plots: RX,
          animate: "plotsOne" === XX[0]
        };
        const fX = RX.find((XX => XX.mine)),
          aX = this.map.area.origin / rC.d.Ud;
        this.homeGate = fX ? function(XX, RX, CX) {
          const fX = XX[0] * Rf,
            aX = XX[2] * Rf,
            nX = Rf / 2 + .5;
          return "north" === RX ? [fX + nX, aX - CX] : [fX + Rf - nX, aX + Rf + CX]
        }([fX.chunkX + aX, 0, fX.chunkZ + aX], fX.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(XX) {
        this.markers = XX.map((XX => {
          const [RX, CX] = [this.toMapUnits(XX[2]), this.toMapUnits(XX[3])];
          return "mapPlace" === XX[0] ? {
            kind: "place",
            place: XX[1],
            x: RX,
            z: CX
          } : {
            kind: "npc",
            face: null === XX[1] ? "npc" : `npc_${XX[1]}`,
            x: RX,
            z: CX
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(XX) {
        XX !== this.fullMapOpen && (this.fullMapOpen = XX, this.fullMapZoom = Na.e, this.placeTerrain())
      }
      setFullMapZoom(XX) {
        this.fullMapZoom = XX
      }
      frame(XX, RX, CX) {
        if (!RX) return;
        const fX = Math.floor(RX[0]),
          aX = Math.floor(RX[1]),
          nX = Math.floor(RX[2]),
          {
            origin: AX,
            size: oX
          } = this.map.area;
        if (fX !== this.block.x || aX !== this.block.y || nX !== this.block.z) {
          fX === this.block.x && nX === this.block.z || (this.terrain.focusOn(fX, nX), this.address = oa(fX, nX, XX.cameraHeading, this.address)), this.block = {
            x: fX,
            y: aX,
            z: nX
          };
          const RX = this.map.city && (iX = this.address, LX = aX, cX = this.inSewers, !(LX >= (cX ? -1 : -3)) && ("street" === iX.kind || "junction" === iX.kind || "tile" === iX.kind && !da.has(iX.district))),
            CX = ia(this.address);
          CX === this.addressKey && RX === this.inSewers || (this.addressKey = CX, this.inSewers = RX, this.publishAddress(this.address))
        }
        var iX, LX, cX;
        const dX = performance.now(),
          hX = function(XX, RX, CX, fX) {
            return !XX || fX || "tile" === RX.kind && "quarry" === RX.district ? 1 : CX || "plot" !== RX.kind && "tile" !== RX.kind ? 0 : 1
          }(this.map.city, this.address, CX, this.inSewers);
        if (this.zoom !== hX) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const XX = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(dX - this.lastFrameMs) / 150);
          this.zoom += (hX - this.zoom) * (Number.isNaN(XX) ? 1 : XX), Math.abs(hX - this.zoom) < .002 && (this.zoom = hX)
        }
        this.lastFrameMs = dX;
        const PX = (AX + oX - RX[0]) / oX,
          GX = (RX[2] - AX) / oX,
          NX = XX.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: XX,
            x: RX,
            y: CX
          } = this.fullMapZoom;
          this.fullMap.write(PX, GX, NX, RX, CX, XX, 0)
        } else if (this.isMapShown()) {
          const XX = Math.exp(this.zoom * this.logLocalScale),
            RX = PX + (.5 - PX) * this.zoom - PX * XX,
            CX = GX + (.5 - GX) * this.zoom - GX * XX;
          this.minimap.write(PX, GX, NX, RX, CX, XX, this.zoom)
        }
      }
      toMapUnits(XX) {
        return (XX - this.map.area.origin) / rC.d.Ud
      }
    }
    const Va = nf / rC.d.Ud,
      Ma = `matrix(-1 0 0 1 ${Va} 0)`,
      Ua = .08,
      Fa = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      xa = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      ya = {
        quarry: Pf.mining,
        industry: Pf.demolition,
        market: Pf.market,
        lumberMill: Pf.woodcutting,
        farm: Pf.farming,
        dealership: "Light Blue Car"
      },
      ka = {
        drillBay: Pf.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Pf.demolition,
        farmField: Pf.farming,
        woods: Pf.woodcutting
      },
      ma = of.flatMap(((XX, RX) => XX.map(((XX, CX) => ({
        tile: XX,
        x: 1 + 3 * CX,
        z: 1 + 3 * RX
      }))))),
      va = ma.flatMap((XX => {
        let {
          tile: RX,
          x: CX,
          z: fX
        } = XX;
        return "residential" === RX.kind ? [] : [{
          tile: RX,
          x: CX,
          z: fX
        }]
      })),
      Ka = ma.flatMap((XX => {
        let {
          tile: RX,
          x: CX,
          z: fX
        } = XX;
        return "residential" === RX.kind ? [{
          name: RX.name,
          x: CX,
          z: fX
        }] : []
      })),
      qa = [...Ca.eastWest, ...Ca.northSouth],
      la = {
        "--greenville-sewers-fog": 32 / (2 * nf) * 100 + "%"
      },
      Ya = {
        "--greenville-map-tile": 2 / Va * 100 + "cqw"
      };

    function Da(XX, RX) {
      return {
        left: (Va - XX) / Va * 100 + "%",
        top: RX / Va * 100 + "%"
      }
    }

    function Ia(XX) {
      let {
        axis: RX,
        line: CX
      } = XX;
      const fX = .3,
        aX = 3 * CX + fX,
        nX = Va - .6;
      return "eastWest" === RX ? {
        x: fX,
        y: aX,
        width: nX,
        height: .4
      } : {
        x: aX,
        y: fX,
        width: .4,
        height: nX
      }
    }

    function wa(XX) {
      let {
        controller: RX,
        full: CX = !1
      } = XX;
      const fX = CX ? RX.fullMap : RX.minimap;
      (0, SX.d)(Za, null), (0, SX.d)(Wa, null);
      const aX = RX.isInSewers(),
        {
          plots: nX,
          animate: AX
        } = RX.getPlots(),
        {
          city: oX
        } = RX.map;
      return (0, JX.jsxs)("div", {
        className: QX()("GreenvilleNavMap", {
          Full: CX,
          Sewers: aX
        }),
        style: CX ? Ya : void 0,
        children: [(0, JX.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: fX.mountWorld,
          children: (0, JX.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [oX && (0, JX.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Va} ${Va}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, JX.jsxs)("g", {
                transform: Ma,
                children: [(0, JX.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Va,
                  height: Va
                }), qa.map((XX => (0, JX.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Ia(XX)
                }, XX.name))), va.map((XX => {
                  let {
                    tile: RX,
                    x: CX,
                    z: fX
                  } = XX;
                  return (0, JX.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": RX.district,
                    x: CX,
                    y: fX,
                    width: 2,
                    height: 2
                  }, RX.district)
                })), nX.map((XX => (0, JX.jsx)(Oa, {
                  plot: XX,
                  animate: AX
                }, XX.plotId)))]
              })
            }), (0, JX.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: fX.mountTerrain
            }), oX && (0, JX.jsxs)(JX.Fragment, {
              children: [(0, JX.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Va} ${Va}`,
                preserveAspectRatio: "none",
                children: (0, JX.jsx)("g", {
                  transform: Ma,
                  children: nX.map((XX => (0, JX.jsx)("rect", {
                    className: QX()("GreenvilleNavLot", {
                      Vacant: "vacant" === XX.state,
                      Loading: "loading" === XX.state,
                      Mine: XX.mine
                    }),
                    x: XX.chunkX + Ua,
                    y: XX.chunkZ + Ua,
                    width: .84,
                    height: .84
                  }, XX.plotId)))
                })
              }), aX && (0, JX.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Pa,
                alt: "",
                draggable: !1
              }), va.map((XX => {
                let {
                  tile: RX,
                  x: CX,
                  z: fX
                } = XX;
                const aX = ya[RX.district];
                return aX && (0, JX.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Da(CX + 1, fX + 1),
                  children: (0, JX.jsx)(jX.b, {
                    itemName: aX,
                    amount: 0
                  })
                }, RX.district)
              })), CX && (0, JX.jsx)(Ha, {}), (0, JX.jsx)(sa, {
                controller: RX
              })]
            }), (0, JX.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: fX.mountArrow,
              children: [aX && (0, JX.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: la
              }), (0, JX.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, JX.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, JX.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), nX.map((XX => XX.mine && (0, JX.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Da(XX.chunkX + .5, XX.chunkZ + ("north" === XX.facing ? 0 : 1)),
              children: (0, JX.jsx)(nR.c, {
                name: "house"
              })
            }, XX.plotId)))]
          })
        }), !CX && (0, JX.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: RX.minimap.mountGoal,
          children: (0, JX.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, JX.jsx)(nR.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Ha() {
      return (0, JX.jsxs)(JX.Fragment, {
        children: [va.map((XX => {
          let {
            tile: RX,
            x: CX,
            z: fX
          } = XX;
          return (0, JX.jsx)("span", {
            className: QX()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: RX.district in ya
            }),
            style: Da(CX + 1, fX + 1),
            children: Lf[RX.district]
          }, RX.district)
        })), Ka.map((XX => {
          let {
            name: RX,
            x: CX,
            z: fX
          } = XX;
          return (0, JX.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Da(CX + 1, fX + 1),
            children: RX
          }, RX)
        }))]
      })
    }

    function sa(XX) {
      let {
        controller: RX
      } = XX;
      return (0, SX.d)(Ja, null), (0, JX.jsx)(JX.Fragment, {
        children: RX.getMarkers().map(((XX, RX) => (0, JX.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Da(XX.x, XX.z),
          children: ["npc" === XX.kind && (0, JX.jsx)(Ga.b, {
            icon: XX.face
          }), "place" === XX.kind && (0, JX.jsx)(jX.b, {
            itemName: ka[XX.place],
            amount: 0
          })]
        }, RX)))
      })
    }
    const Oa = (0, iX.memo)((function(XX) {
      let {
        plot: RX,
        animate: CX
      } = XX;
      const fX = (0, iX.useRef)(null),
        aX = (0, iX.useRef)(RX.state),
        nX = (0, iX.useRef)(null);
      return (0, iX.useLayoutEffect)((() => {
        var XX;
        const AX = aX.current;
        aX.current = RX.state, AX !== RX.state && (null === (XX = nX.current) || void 0 === XX || XX.cancel(), CX && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && ("built" === RX.state ? nX.current = fX.current.animate(Fa, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === RX.state && (nX.current = fX.current.animate(xa, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [RX.state]), (0, iX.useEffect)((() => () => {
        var XX;
        null === (XX = nX.current) || void 0 === XX || XX.cancel()
      }), []), (0, JX.jsxs)(JX.Fragment, {
        children: [(0, JX.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: RX.chunkX + Ua,
          y: RX.chunkZ + Ua,
          width: .84,
          height: .84
        }), (0, JX.jsx)("rect", {
          ref: fX,
          className: QX()("GreenvilleNavPlotRoof", {
            Loading: "loading" === RX.state,
            Built: "built" === RX.state,
            Mine: RX.mine
          }),
          x: RX.chunkX + Ua,
          y: RX.chunkZ + Ua,
          width: .84,
          height: .84
        })]
      })
    }));

    function ga(XX) {
      let {
        controller: RX,
        nav: CX
      } = XX;
      const fX = (0, SX.d)(Of, RX.getView()),
        {
          t: aX
        } = (0, WX.E)(),
        nX = (0, iX.useRef)(null);
      return (0, JX.jsx)(PR, {
        open: fX.open,
        onDismiss: RX.dismiss,
        title: aX("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, JX.jsxs)("div", {
          ref: nX,
          className: "GreenvilleMapFrame",
          children: [(0, JX.jsx)(wa, {
            controller: CX,
            full: !0
          }), (0, JX.jsx)(Ea, {
            frame: nX,
            nav: CX
          })]
        })
      })
    }

    function Ea(XX) {
      let {
        frame: RX,
        nav: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)(), aX = (0, rf.c)(RX, !0, "", 1);
      return (0, iX.useEffect)((() => {
        CX.setFullMapZoom(aX.view)
      }), [CX, aX.view]), (0, JX.jsx)(tf.d, {
        zoom: aX,
        zoomInLabel: fX("greenvilleGame:mapZoomIn"),
        zoomOutLabel: fX("greenvilleGame:mapZoomOut")
      })
    }
    var ta = CX(2204),
      ra = CX(1616);

    function Xn(XX) {
      let {
        controller: RX,
        onOpen: CX
      } = XX;
      const [fX, aX] = (0, iX.useState)((() => RX.isMapShown()));
      (0, SX.c)(Wa, (() => {
        aX(RX.isMapShown())
      }));
      const nX = (0, lX.e)(),
        {
          isTouchScreen: AX
        } = (0, TX.n)(["isTouchScreen"]),
        {
          t: oX
        } = (0, WX.E)(),
        [LX, cX] = (0, iX.useState)(null);
      return function(XX) {
        (0, iX.useLayoutEffect)((() => {
          if (!XX) return;
          const RX = XX.closest(".GreenvilleHudColumnStack"),
            CX = new ResizeObserver((() => {
              XX.offsetWidth > 0 && RX.style.setProperty("--greenville-map-width", `${XX.offsetWidth}px`)
            }));
          return CX.observe(XX), () => {
            CX.disconnect()
          }
        }), [XX])
      }(LX), (0, JX.jsx)("div", {
        className: QX()("GreenvilleNavRoom", {
          Hidden: nX || !fX
        }),
        children: (0, JX.jsxs)("button", {
          ref: cX,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": oX("greenvilleGame:map"),
          ...(0, ra.i)(CX, "pointerup"),
          onMouseDown: XX => {
            XX.preventDefault()
          },
          children: [(0, JX.jsx)(wa, {
            controller: RX
          }), (0, JX.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [AX && (0, JX.jsx)(nR.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !AX && (0, JX.jsx)(ta.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const Rn = CX.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Cn = CX.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      fn = {
        area: ca,
        imageUrl: Rn,
        city: !0
      },
      an = {
        area: ha,
        imageUrl: Cn,
        city: !1
      };

    function nn(XX) {
      return XX >= 75 ? "face-smile" : XX >= 50 ? "face-diagonal-mouth" : XX >= 25 ? "face-worried" : "face-dizzy"
    }

    function An(XX) {
      const RX = Math.round(XX);
      return `${RX>0?"+":""}${RX}%`
    }

    function Ln(XX) {
      let {
        controller: RX
      } = XX;
      (0, SX.d)(sC, null);
      const CX = RX.getMood();
      return CX ? (0, JX.jsx)(uX.c, {
        placement: "statBars",
        children: (0, JX.jsx)(cn, {
          mood: CX
        })
      }) : null
    }

    function cn(XX) {
      let {
        mood: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)(), fX = function(XX) {
        const [, RX] = (0, iX.useState)(0);
        return (0, iX.useEffect)((() => {
          const CX = XX - performance.now();
          if (CX <= 0) return;
          const fX = window.setTimeout((() => {
            RX((XX => XX + 1))
          }), CX);
          return () => {
            window.clearTimeout(fX)
          }
        }), [XX]), XX > performance.now()
      }(RX.restedEndsAt), {
        energy: aX,
        breakEvenEnergy: nX,
        luckPercent: AX
      } = RX, oX = null !== AX && void 0 !== AX ? AX : RX.earningsPercent;
      return (0, JX.jsxs)("div", {
        className: QX()("GreenvilleMoodChip", {
          Exhausted: aX < 25,
          Rested: fX,
          Tired: !fX && aX < nX && aX >= 25,
          Drained: !fX && aX < 25
        }),
        role: "img",
        "aria-label": CX("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(aX)
        }),
        children: [(0, JX.jsx)(nR.c, {
          name: nn(aX),
          className: "GreenvilleMoodChipFace"
        }), fX && (0, JX.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: CX("greenvilleGame:moodRestedGlyph")
        }), (0, JX.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${nX}%`
          },
          children: [(0, JX.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, JX.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,aX))/100})`
              }
            })
          }), (0, JX.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === AX && (0, JX.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, JX.jsx)(jX.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, JX.jsxs)("span", {
          className: QX()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(oX) > 0,
            Negative: Math.round(oX) < 0
          }),
          children: [null !== AX && (0, JX.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: CX("greenvilleGame:luck")
          }), An(oX)]
        }), RX.adBoosted && (0, JX.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, JX.jsx)(nR.c, {
            name: "bolt"
          })
        })]
      })
    }

    function dn(XX) {
      let {
        controller: RX
      } = XX;
      (0, SX.d)(HC, null);
      const CX = RX.getPlace();
      return "hudHome" !== (null === CX || void 0 === CX ? void 0 : CX.kind) || null === CX.runStartedAt ? null : (0, JX.jsx)(hn, {
        startedAt: CX.runStartedAt
      })
    }

    function hn(XX) {
      let {
        startedAt: RX
      } = XX;
      const CX = Math.max(0, Math.floor(-(0, Ff.e)(RX)));
      return (0, JX.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, JX.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(CX / 60), ":", String(CX % 60).padStart(2, "0")]
        })
      })
    }
    const Pn = "greenvilleSmugglerView",
      Gn = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        rotatesAtMs: 0,
        pending: !1,
        status: null,
        boughtSlot: null,
        boughtCount: 0
      };
    class Nn extends RR {
      constructor(XX, RX, CX, fX, aX) {
        super(Gn, XX, RX), this.onBought = aX, this.purchases = void 0, this.day = 0, this.buy = XX => {
          const RX = this.getView();
          !RX.open || RX.pending || RX.soldOutSlots.includes(XX) || (this.purchases.push([this.day, XX]), this.set({
            ...RX,
            pending: !0
          }))
        }, this.syncPending = () => {
          const XX = this.getView();
          XX.open && this.set({
            ...XX,
            pending: !this.purchases.yd()
          })
        }, this.purchases = new rX(fX, (XX => {
          let [RX, fX] = XX;
          CX(RX, fX)
        }), this.syncPending)
      }
      ld(XX) {
        if ("close" === XX[0]) return void this.close();
        const [, RX, CX, fX, aX, nX] = XX;
        null !== nX && this.purchases.takeAnswer();
        const AX = this.getView();
        if (null !== nX && !AX.open) return;
        this.day = RX;
        const [oX, iX] = null !== nX && void 0 !== nX ? nX : [null, null], LX = {
          open: !0,
          deals: CX,
          soldOutSlots: aX,
          rotatesAtMs: Date.now() + fX,
          pending: !this.purchases.yd(),
          status: this.getStatus(oX, iX),
          boughtSlot: oX,
          boughtCount: AX.boughtCount + (null === oX ? 0 : 1)
        };
        null === nX ? this.show(LX) : this.set(LX), null !== oX && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
      getStatus(XX, RX) {
        return null !== XX ? {
          tone: "bought",
          key: "greenvilleGame:smugglerBought"
        } : null === RX ? null : {
          tone: "refused",
          key: RX
        }
      }
    }
    var en = CX(40234);
    const bn = {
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

    function Qn(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, SX.d)(Pn, RX.getView()),
        fX = wX(),
        {
          t: aX
        } = (0, WX.E)();
      return (0, JX.jsx)(en.e, {
        keys: bn,
        open: CX.open,
        onDismiss: RX.dismiss,
        wallet: [{
          itemName: IX,
          amount: fX
        }],
        deals: CX.deals.map(((XX, RX) => {
          let [aX, nX, AX] = XX;
          return {
            slot: RX,
            itemName: aX,
            displayName: (0, JX.jsx)(dR, {
              item: aX
            }),
            enchantmentTier: null,
            amount: nX,
            prices: [{
              itemName: IX,
              amount: AX,
              owned: fX
            }],
            soldOut: CX.soldOutSlots.includes(RX),
            justBought: CX.boughtSlot === RX
          }
        })),
        rotatesAtMs: CX.rotatesAtMs,
        status: null === CX.status ? null : {
          tone: CX.status.tone,
          text: aX(CX.status.key)
        },
        pending: CX.pending,
        boughtCount: CX.boughtCount,
        onBuy: RX.buy
      })
    }
    const Tn = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      un = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function jn(XX) {
      return XX ? `${XX.number}|${XX.street.name}` : ""
    }

    function Sn(XX) {
      let {
        address: RX,
        large: CX,
        rootRef: fX
      } = XX;
      const aX = function(XX) {
          switch (XX.kind) {
            case "junction":
              return [{
                street: XX.along,
                number: null
              }, {
                street: XX.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: XX.street,
                number: XX.number
              }, null];
            case "street":
              return [{
                street: XX.street,
                number: XX.block
              }, null]
          }
        }(RX),
        nX = CX && "plot" === RX.kind ? RX.neighbourhood : null,
        AX = (0, iX.useRef)(null),
        oX = (0, iX.useRef)(null),
        LX = (0, iX.useRef)(aX),
        cX = (0, iX.useRef)({
          large: CX,
          top: 0,
          height: 0
        }),
        dX = (0, iX.useRef)([]),
        hX = (0, iX.useRef)(null);
      (0, iX.useLayoutEffect)((() => {
        const XX = LX.current;
        if (LX.current = aX, window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const RX = [];
        if (jn(XX[0]) !== jn(aX[0]) && RX.push(AX.current.animate(Tn, {
            duration: 180,
            easing: "ease-out"
          })), aX[1] && !XX[1] && RX.push(oX.current.animate(un, {
            duration: 220,
            easing: "ease-out"
          })), RX.length > 0) {
          for (const XX of dX.current) XX.cancel();
          dX.current = RX
        }
      }), [jn(aX[0]), jn(aX[1])]), (0, iX.useLayoutEffect)((() => {
        var XX;
        const RX = fX.current,
          aX = cX.current;
        cX.current = {
          large: CX,
          top: RX.offsetTop,
          height: RX.offsetHeight
        }, aX.large === CX || 0 === aX.height || 0 === RX.offsetHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (XX = hX.current) || void 0 === XX || XX.cancel(), hX.current = RX.animate([{
          transform: `translateY(${aX.top-RX.offsetTop}px) scale(${aX.height/RX.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [CX, nX, jn(aX[0]), jn(aX[1])]), (0, iX.useEffect)((() => {
        const XX = fX.current,
          RX = new ResizeObserver((() => {
            cX.current = {
              ...cX.current,
              top: XX.offsetTop,
              height: XX.offsetHeight
            }
          }));
        return RX.observe(XX.parentElement), () => {
          var XX;
          RX.disconnect();
          for (const RX of dX.current) RX.cancel();
          null === (XX = hX.current) || void 0 === XX || XX.cancel()
        }
      }), [fX]);
      const [PX, GX] = aX;
      return (0, JX.jsxs)("div", {
        ref: fX,
        className: QX()("GreenvilleNavSign", {
          Large: CX
        }),
        children: [(0, JX.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== nX && (0, JX.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: nX
          }), (0, JX.jsx)(zn, {
            blade: PX,
            textRef: AX
          })]
        }), GX && (0, JX.jsx)("div", {
          ref: oX,
          className: "GreenvilleNavBlade",
          children: (0, JX.jsx)(zn, {
            blade: GX
          })
        })]
      })
    }

    function zn(XX) {
      let {
        blade: RX,
        textRef: CX
      } = XX;
      return (0, JX.jsxs)("span", {
        ref: CX,
        className: "GreenvilleNavBladeText",
        children: [null !== RX.number && (0, JX.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: RX.number
        }), (0, JX.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [RX.street.shortName, " ", (0, JX.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: RX.street.suffix
          })]
        })]
      })
    }
    const Wn = "4rem",
      Zn = `translateY(${Wn}) scale(1.4)`,
      Jn = [{
        transform: Zn,
        opacity: 0
      }, {
        transform: Zn,
        opacity: 1,
        offset: .12
      }, {
        transform: Zn,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      pn = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Bn(XX) {
      var RX;
      let {
        controller: CX,
        nav: fX
      } = XX;
      (0, SX.d)(HC, null), (0, SX.d)(Wa, null);
      const {
        t: aX
      } = (0, WX.E)(), nX = (0, lX.e)(), AX = (0, iX.useRef)(null), oX = (0, iX.useRef)(null), LX = (0, iX.useRef)(null), cX = (0, iX.useRef)(null), dX = (0, iX.useRef)(null), hX = (0, iX.useRef)(null), PX = (0, vR.h)("hiddenPlayerNames"), GX = CX.getPlace(), NX = fX.getAddress(), eX = fX.isInSewers(), bX = GX && function(XX, RX, CX, fX, aX) {
        if (fX) return {
          key: "sewers",
          name: XX("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (RX.kind) {
          case "hudTown":
            return "city" !== RX.place ? {
              key: RX.place,
              name: XX(`greenvilleGame:${RX.place}`),
              eyebrow: null
            } : "tile" === CX.kind ? {
              key: `place|${Lf[CX.district]}`,
              name: Lf[CX.district],
              eyebrow: null
            } : "outside" === CX.kind ? {
              key: "city|outside",
              name: XX("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const CX = Nf(XX, RX.place);
            return {
              key: `place|${CX}`,
              name: CX,
              eyebrow: null
            }
          }
          case "hudHome": {
            const CX = RX.isOwner ? XX("greenvilleGame:placeYourHouse") : XX("greenvilleGame:homePlayersHouse", {
                player: (0, tC.e)(RX.ownerName, aX)
              }),
              fX = `home|${RX.ownerName}|${RX.houseName}`;
            return null === RX.houseName ? {
              key: fX,
              name: CX,
              eyebrow: null
            } : {
              key: fX,
              name: RX.houseName,
              eyebrow: CX
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: XX("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(aX, GX, NX, eX, PX), QX = bX ? bX.key : null;
      if ((0, iX.useLayoutEffect)((() => {
          var XX, RX, CX, fX;
          if (null === QX) return null === (CX = cX.current) || void 0 === CX || CX.cancel(), void(null === (fX = dX.current) || void 0 === fX || fX.cancel());
          if (AX.current === QX) return;
          if (AX.current = QX, nX) return;
          const aX = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          null === (XX = cX.current) || void 0 === XX || XX.cancel(), cX.current = oX.current.animate(aX ? pn : Jn, {
            duration: aX ? 400 : 2200
          }), null === (RX = dX.current) || void 0 === RX || RX.cancel(), !aX && LX.current && (dX.current = LX.current.animate(function(XX) {
            const RX = `0 calc(${Wn} + ${(1.4-1)*XX}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: RX,
              offset: .12
            }, {
              translate: RX,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(oX.current.offsetHeight), {
            duration: 2200
          }))
        }), [QX]), (0, iX.useEffect)((() => () => {
          var XX, RX;
          null === (XX = cX.current) || void 0 === XX || XX.cancel(), null === (RX = dX.current) || void 0 === RX || RX.cancel()
        }), []), !GX) return null;
      let TX = "outside" === NX.kind || eX ? null : NX;
      return !bX || "plot" !== NX.kind && "tile" !== NX.kind ? bX && TX && (null === (RX = hX.current) || void 0 === RX ? void 0 : RX.key) === bX.key && (TX = hX.current.address) : hX.current = {
        key: bX.key,
        address: NX
      }, (0, JX.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [bX && (0, JX.jsx)(Vn, {
          title: bX,
          tagRef: oX,
          job: eX || "hudJob" !== GX.kind ? null : GX,
          home: eX || "hudHome" !== GX.kind ? null : GX,
          sewers: eX
        }), TX && (0, JX.jsx)(Sn, {
          address: TX,
          large: !bX,
          rootRef: LX
        })]
      })
    }

    function Vn(XX) {
      let {
        title: RX,
        tagRef: CX,
        job: fX,
        home: aX,
        sewers: nX
      } = XX;
      return (0, JX.jsxs)("div", {
        ref: CX,
        className: QX()("GreenvillePlaceTag", {
          Sewers: nX
        }),
        role: "status",
        children: [null !== RX.eyebrow && (0, JX.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: RX.eyebrow
        }), (0, JX.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: RX.name
        }), fX && (0, JX.jsx)(Mn, {
          job: fX
        }), aX && (0, JX.jsx)(Fn, {
          home: aX
        })]
      })
    }

    function Mn(XX) {
      let {
        job: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)(), {
        level: fX,
        expInto: aX,
        expNeeded: nX
      } = RX, AX = 0 === nX;
      return (0, JX.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, JX.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, JX.jsx)(jX.b, {
            itemName: Pf[RX.job],
            amount: 0
          })
        }), (0, JX.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: CX("greenvilleGame:levelShort", {
            level: fX
          })
        }), (0, JX.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": AX ? 100 : Math.round(aX / nX * 100),
          children: (0, JX.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${AX?1:Math.min(1,aX/nX)})`
            }
          })
        }), !AX && (0, JX.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, KX.e)(aX), "/", (0, KX.e)(nX)]
        }), AX && (0, JX.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: CX("greenvilleGame:levelMax")
        }), null !== RX.status && (0, JX.jsx)(Un, {
          status: RX.status
        })]
      })
    }

    function Un(XX) {
      let {
        status: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)();
      switch (RX.kind) {
        case "hudTier":
          return (0, JX.jsxs)("span", {
            className: QX()("GreenvillePlaceChip", {
              Locked: RX.locked
            }),
            children: [RX.locked && (0, JX.jsx)(nR.c, {
              name: "lock"
            }), CX(`greenvilleGame:${RX.tierKey}`)]
          });
        case "hudBay":
          return (0, JX.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [CX("greenvilleGame:demolitionBayObject", {
              material: CX(`greenvilleGame:${RX.materialKey}`),
              object: CX(`greenvilleGame:${RX.objectKey}`)
            }), (0, JX.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, JX.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${RX.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, JX.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: CX("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, JX.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: CX("greenvilleGame:farmGoldenChance", {
              percent: RX.goldenPercent
            })
          })
      }
    }

    function Fn(XX) {
      let {
        home: RX
      } = XX;
      const {
        t: CX
      } = (0, WX.E)();
      return RX.pvp || RX.parkour || !RX.visitorsAllowed ? (0, JX.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [RX.pvp && (0, JX.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: CX("greenvilleGame:houseChipPvp")
        }), RX.parkour && (0, JX.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: CX("greenvilleGame:houseChipParkour")
        }), !RX.visitorsAllowed && (0, JX.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, JX.jsx)(nR.c, {
            name: "lock"
          }), CX("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const xn = "greenvilleTutorialView",
      yn = "target",
      kn = "home",
      mn = `${oX}go`,
      vn = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Kn(XX) {
      return null === XX ? "" : "jobs" === XX.kind ? XX.kind : `${XX.owner}|${XX.lineKey}|${XX.action}`
    }
    class qn {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.markers = XX, this.ed = RX, this.send = CX, this.pacer = fX, this.celebrate = aX, this.nav = nX, this.view = vn, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = () => {
          this.press(mn)
        }, this.goTo = XX => {
          this.waiting = this.waiting.filter((XX => {
            let {
              command: RX
            } = XX;
            return !RX.startsWith(`${mn} `)
          })), this.press(`${mn} ${XX}`)
        }, this.skip = XX => {
          this.press(`${oX}skip ${XX}`)
        }, this.UP = XX => {
          const RX = this.view.picker;
          null === RX || RX.movingIn || XX === this.picks.getLatest() || (this.picks.pushLatest(XX), this.set({
            ...this.view,
            picker: {
              ...RX,
              selected: this.picks.getLatest()
            }
          }))
        }, this.moveIn = () => {
          const XX = this.view.picker;
          null === XX || XX.movingIn || (this.queue({
            command: `${oX}movein`,
            picker: !0
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, 15e3), this.set({
            ...this.view,
            picker: {
              ...XX,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const XX = this.view.picker;
          null !== XX && this.set({
            ...this.view,
            picker: {
              ...XX,
              selected: this.picks.getLatest()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const XX = this.view.picker;
          null !== XX && void 0 !== XX && XX.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...XX,
              selected: this.picks.getLatest(),
              movingIn: !1
            }
          }))
        }, this.flush = () => {
          if (!this.flushing) {
            for (this.flushing = !0; this.waiting.length > 0 && this.pacer.tryStart();) this.send(this.waiting.shift().command);
            this.flushing = !1
          }
        }, this.picks = new XR("", fX, (XX => {
          CX(`${oX}try ${XX}`)
        }), this.showLatestPick), this.unsubscribePacer = fX.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      ld(XX) {
        switch (XX[0]) {
          case "tutCard": {
            const [, RX, CX, fX, aX, nX, AX, oX, iX] = XX;
            this.setCard({
              kind: "step",
              owner: RX,
              lineKey: CX,
              byDevice: fX,
              count: aX,
              goal: nX,
              action: AX,
              target: oX && {
                x: oX[0],
                y: oX[1],
                z: oX[2],
                labelKey: oX[3]
              },
              skippable: iX
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: XX[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var RX;
            const [, CX, fX, aX] = XX, nX = this.view.picker;
            aX && this.picks.takeAnswer(), this.picks.confirm(fX), this.set({
              ...this.view,
              picker: {
                houses: CX.map((XX => {
                  let [RX, CX, fX] = XX;
                  return {
                    schemName: RX,
                    icon: CX,
                    titleKey: fX
                  }
                })),
                selected: this.picks.getLatest(),
                movingIn: null !== (RX = null === nX || void 0 === nX ? void 0 : nX.movingIn) && void 0 !== RX && RX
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
            this.celebrate(XX[1], XX[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: XX[1]
            })
        }
      }
      getTarget() {
        const XX = this.view.card;
        return "step" === (null === XX || void 0 === XX ? void 0 : XX.kind) ? XX.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const XX = this.nav.getHomeGate(),
          RX = this.getTarget();
        return null === XX || RX && Math.hypot(RX.x - XX[0], RX.z - XX[1]) < 12 ? null : XX
      }
      frame(XX, RX) {
        if (this.markers.setRender(XX), !this.markers.hasMarkers()) return;
        const CX = this.getTarget();
        CX && this.markers.update(yn, CX.x, CX.y + 1, CX.z, RX);
        const fX = RX && this.getShownHome();
        fX && this.markers.update(kn, fX[0], 2, fX[1], RX)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
      }
      setCard(XX) {
        Kn(XX) !== Kn(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((XX => {
          let {
            picker: RX
          } = XX;
          return RX
        }))), this.set({
          ...this.view,
          card: XX
        });
        const RX = this.getTarget();
        this.nav.setGoal(RX && {
          x: RX.x,
          z: RX.z
        })
      }
      set(XX) {
        this.view = XX, this.ed(XX)
      }
      press(XX) {
        const RX = this.waiting.some((RX => RX.command === XX));
        this.pressed.has(XX) || RX || (this.pressed.set(XX, setTimeout((() => {
          this.pressed.delete(XX)
        }), 3e3)), this.queue({
          command: XX,
          picker: !1
        }))
      }
      forgetPresses() {
        for (const XX of this.pressed.values()) clearTimeout(XX);
        this.pressed.clear()
      }
      queue(XX) {
        this.waiting.push(XX), this.flush()
      }
      dropPickerPresses() {
        this.picks.clear(), this.waiting = this.waiting.filter((XX => {
          let {
            picker: RX
          } = XX;
          return !RX
        })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
    }
    const Yn = "GreenvilleHousePickerTitle";

    function Dn() {}

    function In(XX) {
      let {
        controller: RX
      } = XX;
      (0, SX.d)(xn, null);
      const CX = RX.getView().picker;
      return (0, JX.jsx)(cR.b, {
        show: null !== CX,
        forcePointerUnlock: null !== CX,
        close: Dn,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== CX && (0, JX.jsx)(wn, {
          picker: CX,
          controller: RX
        })
      })
    }

    function wn(XX) {
      let {
        picker: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return (0, JX.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Yn,
        children: [(0, JX.jsx)("h2", {
          id: Yn,
          className: "GreenvilleHousePickerTitle",
          children: fX("greenvilleGame:tutPickerTitle")
        }), (0, JX.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: RX.houses.map((XX => {
            let {
              schemName: aX,
              icon: nX,
              titleKey: AX
            } = XX;
            const oX = aX === RX.selected;
            return (0, JX.jsxs)("button", {
              type: "button",
              className: QX()("GreenvilleHousePickerHouse", {
                Selected: oX
              }),
              "aria-pressed": oX,
              disabled: RX.movingIn,
              "data-pad-default-focus": oX || void 0,
              onClick: () => {
                CX.UP(aX)
              },
              children: [(0, JX.jsx)("img", {
                src: `/textures/games/greenville/${nX}`,
                alt: "",
                draggable: !1
              }), (0, JX.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: fX(`greenvilleGame:${AX}`)
              })]
            }, aX)
          }))
        }), (0, JX.jsx)(AR.n, {
          className: "GreenvilleHousePickerMoveIn",
          loading: RX.movingIn,
          onClick: CX.moveIn,
          children: fX("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Hn = CX(40016);
    const sn = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function On(XX) {
      let {
        controller: RX,
        hud: CX
      } = XX;
      (0, SX.d)(xn, null);
      const fX = RX.getView().card;
      return (0, JX.jsxs)(JX.Fragment, {
        children: ["step" === (null === fX || void 0 === fX ? void 0 : fX.kind) && (0, JX.jsx)(gn, {
          card: fX,
          controller: RX,
          hud: CX
        }), "jobs" === (null === fX || void 0 === fX ? void 0 : fX.kind) && (0, JX.jsx)(En, {
          card: fX,
          controller: RX
        })]
      })
    }

    function gn(XX) {
      let {
        card: RX,
        controller: CX,
        hud: fX
      } = XX;
      const {
        t: aX
      } = (0, WX.E)(), {
        isTouchScreen: nX
      } = (0, TX.n)(["isTouchScreen"]);
      (0, SX.d)(HC, null);
      const AX = fX.getPlace(),
        oX = "hudJob" === (null === AX || void 0 === AX ? void 0 : AX.kind) && "quarry" === AX.place,
        iX = aX(`greenvilleGame:${RX.lineKey}${RX.byDevice&&nX?"Touch":""}`, {
          count: (0, KX.e)(RX.count),
          goal: (0, KX.e)(RX.goal),
          target: RX.target && aX(RX.target.labelKey)
        }),
        LX = RX.goal > 0,
        cX = "go" === RX.action && (0, JX.jsxs)(AR.n, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: CX.go,
          children: [aX("greenvilleGame:tutGo"), !nX && !oX && (0, JX.jsx)(ta.b, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, JX.jsxs)(rn, {
        heading: (0, JX.jsxs)(JX.Fragment, {
          children: [(0, JX.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: iX
          }), LX && (0, JX.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, KX.e)(Math.min(RX.count, RX.goal)), "/", (0, KX.e)(RX.goal)]
          })]
        }),
        compactAction: cX,
        children: [LX && (0, JX.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, JX.jsx)("span", {
            style: {
              width: `${Math.min(100,100*RX.count/RX.goal)}%`
            }
          })
        }), (cX || RX.skippable) && (0, JX.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [cX, RX.skippable && (0, JX.jsx)(tn, {
            owner: RX.owner,
            controller: CX
          })]
        })]
      })
    }

    function En(XX) {
      let {
        card: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return (0, JX.jsxs)(rn, {
        heading: (0, JX.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: fX("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, JX.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: RX.places.map((XX => (0, JX.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, JX.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, JX.jsx)(jX.b, {
                itemName: Pf[sn[XX]],
                amount: 0
              })
            }), (0, JX.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Nf(fX, XX)
            }), (0, JX.jsx)(AR.n, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                CX.goTo(XX)
              },
              children: fX("greenvilleGame:tutGo")
            })]
          }, XX)))
        }), (0, JX.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, JX.jsx)(tn, {
            owner: "guide",
            controller: CX
          })
        })]
      })
    }

    function tn(XX) {
      let {
        owner: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, WX.E)();
      return (0, JX.jsx)(AR.h, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          CX.skip(RX)
        },
        children: fX("guide" === RX ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function rn(XX) {
      let {
        heading: RX,
        compactAction: CX,
        children: fX
      } = XX;
      const aX = (0, Hn.f)(),
        [nX, AX] = (0, iX.useState)(!1),
        oX = aX && !nX;
      return (0, JX.jsxs)("div", {
        className: QX()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: oX
        }),
        children: [(0, JX.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [aX && (0, JX.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": nX,
            ...(0, ra.i)((() => {
              AX(!nX)
            }), "pointerup"),
            children: [RX, (0, JX.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: nX ? "\u25b4" : "\u25be"
            })]
          }), !aX && RX, oX && CX]
        }), !oX && fX]
      })
    }

    function XA(XX) {
      let {
        controller: RX
      } = XX;
      (0, SX.d)(xn, null), (0, SX.d)(Za, null);
      const {
        isTouchScreen: CX
      } = (0, TX.n)(["isTouchScreen"]), {
        t: fX
      } = (0, WX.E)(), aX = RX.getTarget(), nX = RX.getShownHome();
      return null === aX && null === nX ? null : (0, JX.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== aX && (0, JX.jsx)(If, {
          bind: RX.markers.bindMarker(yn),
          house: !0,
          label: fX(aX.labelKey),
          extra: CX && (0, JX.jsx)(nR.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, JX.jsx)(nR.c, {
            name: "flag"
          })
        }), null !== nX && (0, JX.jsx)(If, {
          bind: RX.markers.bindMarker(kn),
          house: !0,
          label: fX("greenvilleGame:tutMarkHome"),
          children: (0, JX.jsx)(nR.c, {
            name: "house"
          })
        })]
      })
    }
    const RA = function(XX, RX, CX, aX) {
      let nX, {
        localPlayerId: AX
      } = aX;
      const oX = new eX((XX => {
          LX.j.ed(NX, XX)
        })),
        bX = new Sf((XX => {
          LX.j.ed(jf, XX)
        })),
        QX = {
          onGain: () => {
            nX.playSound(AX, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (XX, RX) => {
            nX.playSound(AX, "pickUp", .3, 1 + .5 * XX / Math.max(1, RX - 1))
          }
        },
        TX = [],
        uX = {
          open: XX => {
            for (const RX of TX) RX !== XX && RX.onMenuClosed();
            (0, PX.x)()
          },
          close: PX.h,
          dismiss: PX.i
        },
        jX = new cX.e,
        SX = new nC((XX => {
          LX.j.ed(fC, XX)
        }), uX, (XX => {
          nX.sendCommand(null === XX ? fX : `${fX} ${XX}`)
        }), jX),
        zX = new aR((XX => {
          LX.j.ed(CR, XX)
        }), uX, (XX => {
          nX.sendCommand(`demolition pick ${XX}`)
        }), jX),
        WX = new ZR((XX => {
          LX.j.ed(zR, XX)
        }), uX, (XX => {
          nX.sendCommand(`garage pick ${XX}`)
        }), jX),
        ZX = new Uf((XX => {
          LX.j.ed(Vf, XX)
        })),
        JX = new OC((XX => {
          LX.j.ed(HC, XX)
        }), (XX => {
          LX.j.ed(sC, XX)
        })),
        pX = new Ba(function(XX) {
          return "profIsland" === XX ? an : fn
        }(CX), (XX => {
          LX.j.ed(Wa, XX)
        }), (XX => {
          LX.j.ed(Za, XX)
        }), (XX => {
          LX.j.ed(Ja, XX)
        })),
        BX = new Ef((XX => {
          LX.j.ed(Of, XX)
        }), uX, pX);
      let VX = null,
        MX = null;
      const UX = new kR((XX => {
          LX.j.ed(xR, XX)
        }), (XX => {
          LX.j.ed(yR, XX)
        }), uX, (XX => {
          nX.sendCommand(XX)
        }), jX),
        FX = new WC((XX => {
          LX.j.ed(jC, XX)
        }), (XX => {
          LX.j.ed(SC, XX)
        }), uX, (XX => {
          nX.sendCommand(XX)
        }), jX),
        yX = new Nn((XX => {
          LX.j.ed(Pn, XX)
        }), uX, ((XX, RX) => {
          nX.sendCommand(`smuggle ${XX} ${RX}`)
        }), jX, (() => {
          (0, dX.d)(nX, AX)
        }));
      TX.push(SX, zX, WX, UX, FX, yX, BX);
      let kX = null,
        mX = null,
        vX = null;
      return {
        onCreate: XX => {
          nX = XX, pX.start(XX), VX = new sf(ZX), MX = new qn(new GX.c(Hf, "greenvilleGame:marketDistance"), (XX => {
            LX.j.ed(xn, XX)
          }), (RX => {
            XX.sendCommand(RX)
          }), jX, bX.celebrate, pX), kX = (0, PX.J)((0, iX.createElement)(iX.Fragment, null, (0, iX.createElement)(xX, {
            controller: oX
          }), (0, iX.createElement)(Jf, {
            controller: bX
          }), (0, iX.createElement)(Yf, {
            market: ZX,
            markers: VX
          }), (0, iX.createElement)(XA, {
            controller: MX
          }), (0, iX.createElement)(In, {
            controller: MX
          }), (0, iX.createElement)(yf, {
            controller: ZX
          }), (0, iX.createElement)(Bn, {
            controller: JX,
            nav: pX
          }), (0, iX.createElement)(Ln, {
            controller: JX
          }), (0, iX.createElement)(ef, {
            controller: JX
          }, (0, iX.createElement)(On, {
            controller: MX,
            hud: JX
          }), (0, iX.createElement)(gX, {
            sounds: QX
          }), (0, iX.createElement)(Xn, {
            controller: pX,
            onOpen: BX.open
          }), (0, iX.createElement)(wC, {
            controller: FX
          }), (0, iX.createElement)(mf, {
            controller: ZX
          }), (0, iX.createElement)(CC, {
            controller: UX
          })), (0, iX.createElement)(dn, {
            controller: JX
          })), {
            content: (0, iX.createElement)(iX.Fragment, null, (0, iX.createElement)(LC, {
              controller: SX
            }), (0, iX.createElement)(SR, {
              controller: zX
            }), (0, iX.createElement)(BR, {
              controller: WX
            }), (0, iX.createElement)(RC, {
              controller: UX
            }), (0, iX.createElement)(DC, {
              controller: FX
            }), (0, iX.createElement)(Qn, {
              controller: yX
            }), (0, iX.createElement)(ga, {
              controller: BX,
              nav: pX
            })),
            onClose: () => {
              for (const XX of TX) XX.onMenuClosed()
            }
          }), mX = (0, PX.D)(BX.open), vX = (0, hX.y)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: BX.open
          })
        },
        onClose: () => {
          kX(), mX(), vX(), pX.dispose(), SX.dropPresses(), zX.dropPresses(), WX.dropPresses(), VX.waypoints.dispose(), UX.dropPresses(), FX.dropPresses(), MX.dispose(), yX.dropPresses(), jX.dispose()
        },
        onAfterRender: (XX, RX) => {
          const CX = nX.getPositionView(AX);
          VX.frame(RX, CX), MX.frame(RX, CX), pX.frame(RX, CX, nX.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (XX, RX) => {
          "greenvilleBackpack" === XX ? oX.ld(RX) : "greenvilleOreBuyer" === XX ? SX.ld(RX) : "greenvilleLumberMill" === XX ? UX.ld(RX) : "greenvilleDemolition" === XX ? zX.ld(RX) : "greenvilleGarage" === XX ? WX.ld(RX) : "greenvilleFarmBoard" === XX ? FX.ld(RX) : "greenvilleSmuggler" === XX ? yX.ld(RX) : "greenvilleMarket" === XX ? ZX.ld(RX) : "greenvilleHud" === XX ? JX.ld(RX) : "greenvilleLevelUp" === XX ? bX.ld(RX) : "greenvillePlots" === XX ? pX.ld(RX) : "greenvilleMapMarkers" === XX ? pX.receiveMarkers(RX) : "greenvilleTutorial" === XX && MX.ld(RX)
        }
      }
    }
  },
  41156: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      g: () => AX
    });
    var fX = CX(5691);
    const aX = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      nX = [150, 150, 150],
      AX = -2147483648;
    class oX {
      constructor(XX) {
        this.averages = XX, this.byId = new Map
      }
      get(XX) {
        var RX, CX, AX, oX, iX;
        const LX = this.byId.get(XX);
        if (void 0 !== LX) return LX;
        const cX = null !== (RX = null === (CX = fX.k[XX]) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : "",
          dX = cX.split("|")[0],
          hX = null !== (AX = this.averages[cX]) && void 0 !== AX ? AX : this.averages[dX],
          PX = null !== (oX = null !== (iX = null === hX || void 0 === hX ? void 0 : hX[0]) && void 0 !== iX ? iX : aX[dX]) && void 0 !== oX ? oX : 0 === (null === hX || void 0 === hX ? void 0 : hX.length) ? null : nX;
        return this.byId.set(XX, PX), PX
      }
      getDrawnIds() {
        const XX = new Uint8Array(65536);
        for (let RX = 1; RX < 65536; RX++) void 0 !== fX.k[RX] && null !== this.get(RX) && (XX[RX] = 1);
        return XX
      }
      drawPixel(XX, RX, CX, fX, aX, nX) {
        const oX = function(XX, RX, CX) {
            const fX = XX - RX + (XX - CX);
            return Math.max(.65, Math.min(1.2, .97 + .055 * fX))
          }(fX, aX === AX ? fX : aX, nX === AX ? fX : nX),
          iX = this.get(CX);
        XX[RX] = iX[0] * oX, XX[RX + 1] = iX[1] * oX, XX[RX + 2] = iX[2] * oX, XX[RX + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);