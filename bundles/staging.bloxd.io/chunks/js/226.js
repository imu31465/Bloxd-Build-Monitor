export const id = 226;
export const ids = [226];
export const modules = {
  35492: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      g: () => WJ,
      i: () => nJ
    });
    var eJ = cJ(45);
    const sJ = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(JJ) {
        var ZJ;
        return null !== (ZJ = this.inFlight.get(JJ)) && void 0 !== ZJ ? ZJ : 0
      }
      setInFlight(JJ, ZJ) {
        this.getInFlight(JJ) !== ZJ && (this.inFlight.set(JJ, ZJ), this.notify())
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      getLanding(JJ) {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = this.landings.get(JJ)) || void 0 === cJ ? void 0 : cJ.at(-1)) && void 0 !== ZJ ? ZJ : null
      }
      hasLanding(JJ, ZJ) {
        var cJ, eJ;
        return null !== (cJ = null === (eJ = this.landings.get(JJ)) || void 0 === eJ ? void 0 : eJ.includes(ZJ)) && void 0 !== cJ && cJ
      }
      addLanding(JJ, ZJ) {
        var cJ;
        const eJ = null !== (cJ = this.landings.get(JJ)) && void 0 !== cJ ? cJ : [];
        return this.landings.set(JJ, [...eJ, ZJ]), this.notify(), () => {
          this.landings.set(JJ, this.landings.get(JJ).filter((JJ => JJ !== ZJ))), this.notify()
        }
      }
      notify() {
        for (const JJ of this.listeners) JJ()
      }
    };

    function nJ(JJ, ZJ) {
      const [cJ, nJ] = (0, eJ.useState)((() => sJ.getInFlight(JJ)));
      return (0, eJ.useLayoutEffect)((() => {
        const ZJ = () => {
          nJ(sJ.getInFlight(JJ))
        };
        return ZJ(), sJ.subscribe(ZJ)
      }), [JJ]), Math.max(0, ZJ - cJ)
    }

    function WJ(JJ, ZJ) {
      let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, eJ.useLayoutEffect)((() => {
        if (cJ) return sJ.addLanding(JJ, ZJ.current)
      }), [JJ, ZJ, cJ])
    }
  },
  41125: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(41127);
    async function sJ() {
      const {
        averageColors: JJ
      } = await cJ.e(235).then((() => cJ(35566)));
      return new eJ.b(JJ)
    }
  },
  41109: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ
    });
    var eJ = cJ(38232),
      sJ = cJ(1201),
      nJ = cJ(1278),
      WJ = cJ(39994),
      PJ = cJ(40054);
    class xJ {
      constructor(JJ, ZJ) {
        var cJ;
        this.classes = JJ, this.distanceKey = ZJ, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.KC = !1, this.mq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mq), null === (cJ = window.visualViewport) || void 0 === cJ || cJ.addEventListener("resize", this.mq)
      }
      bindMarker(JJ) {
        const ZJ = this.refs.get(JJ);
        if (ZJ) return ZJ;
        const cJ = ZJ => {
          var eJ;
          null === (eJ = this.markers.get(JJ)) || void 0 === eJ || eJ.stopObserving(), this.markers.delete(JJ), ZJ && !this.KC ? (this.markers.set(JJ, this.mount(ZJ)), this.refs.set(JJ, cJ)) : this.refs.delete(JJ)
        };
        return this.refs.set(JJ, cJ), cJ
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(JJ) {
        this.render = JJ
      }
      update(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this.markers.get(JJ);
        nJ && (nJ.target ??= [0, 0, 0], nJ.target[0] = ZJ, nJ.target[1] = cJ, nJ.target[2] = eJ, this.place(nJ), this.BZ(nJ, sJ && Math.hypot(ZJ - sJ[0], cJ - sJ[1], eJ - sJ[2])))
      }
      dispose() {
        var JJ;
        this.KC = !0, window.removeEventListener("resize", this.mq), null === (JJ = window.visualViewport) || void 0 === JJ || JJ.removeEventListener("resize", this.mq);
        for (const ZJ of this.markers.values()) ZJ.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(JJ) {
        const {
          render: ZJ,
          viewport: cJ
        } = this;
        if (!ZJ || !JJ.target) return;
        const eJ = (50 - ZJ.screenBandPct.y) / 100 * cJ.height,
          sJ = {
            x: JJ.halfSize.width + 8,
            top: JJ.halfSize.height + 8,
            bottom: JJ.halfSize.height + JJ.labelsBelow + eJ
          },
          nJ = ZJ.projectWorldPosToViewport(JJ.target),
          xJ = null !== nJ && void 0 !== nJ ? nJ : ZJ.projectWorldPosToScreenPos(JJ.target),
          FJ = (0, PJ.d)({
            x: xJ.x,
            y: xJ.y,
            text: nJ
          }, sJ, cJ);
        (0, WJ.b)(JJ.root, Math.round(100 * FJ.x) / 100, Math.round(100 * FJ.y) / 100)
      }
      BZ(JJ, ZJ) {
        if (null === ZJ) return void(null !== JJ.metres && (JJ.metres = null, JJ.distance.textContent = ""));
        const cJ = Date.now();
        (null === JJ.metres || (0, eJ.b)(ZJ, JJ.metres, JJ.metresShownAt)) && (JJ.metres = Math.round(ZJ), JJ.metresShownAt = cJ, JJ.distance.textContent = (0, sJ.t)(nJ.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(JJ.metres)
        }))
      }
      mount(JJ) {
        const ZJ = {
            root: JJ,
            distance: JJ.querySelector(`.${this.classes.distance}`),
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
          cJ = JJ.querySelector(`.${this.classes.labels}`),
          eJ = new ResizeObserver((() => {
            ZJ.halfSize = {
              width: Math.max(JJ.offsetWidth, cJ.offsetWidth) / 2,
              height: JJ.offsetHeight / 2
            }, ZJ.labelsBelow = cJ.offsetTop + cJ.offsetHeight - JJ.offsetHeight, this.place(ZJ)
          }));
        return eJ.observe(JJ, {
          box: "border-box"
        }), eJ.observe(cJ, {
          box: "border-box"
        }), ZJ.stopObserving = () => {
          eJ.disconnect()
        }, ZJ
      }
    }
  },
  41113: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => ZW
    });
    const eJ = "ore sell",
      sJ = "lumber ",
      nJ = "farm ",
      WJ = ["market", "demolition", "mining", "woodcutting", "farming"],
      PJ = "tutorial ";
    var xJ = cJ(45),
      FJ = cJ(18),
      iJ = cJ(40090),
      hJ = cJ(40217),
      SJ = cJ(3516),
      RJ = cJ(3511),
      CJ = cJ(41109);
    const tJ = "greenvilleBackpackView";
    class gJ {
      constructor(JJ) {
        this.ph = JJ, this.view = null, this.arrivalToken = 0, this.showToken = 0
      }
      getView() {
        return this.view
      }
      yh(JJ) {
        if ("hide" === JJ[0]) this.view = null;
        else if ("show" === JJ[0]) {
          const ZJ = JJ[3];
          this.view = {
            tS: JJ[1],
            shardsPerItem: JJ[2],
            total: ZJ.reduce(((JJ, ZJ) => {
              let [, cJ] = ZJ;
              return JJ + cJ
            }), 0),
            contents: ZJ,
            arrival: null,
            showToken: ++this.showToken
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${JJ[0]} with no backpack shown`);
          {
            var ZJ, cJ;
            const eJ = JJ[1],
              sJ = this.view.contents.find((JJ => {
                let [ZJ] = JJ;
                return ZJ === eJ
              })),
              nJ = this.view.contents.filter((JJ => {
                let [ZJ] = JJ;
                return ZJ !== eJ
              })),
              WJ = null !== (ZJ = null === sJ || void 0 === sJ ? void 0 : sJ[1]) && void 0 !== ZJ ? ZJ : 0,
              PJ = null !== (cJ = null === sJ || void 0 === sJ ? void 0 : sJ[2]) && void 0 !== cJ ? cJ : 0;
            "shard" === JJ[0] ? this.view = {
              ...this.view,
              contents: [...nJ, [eJ, WJ, PJ + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...nJ, [eJ, WJ + 1, 0]],
              arrival: {
                item: eJ,
                token: ++this.arrivalToken,
                fromShards: PJ > 0
              }
            }
          }
        }
        this.ph(this.view)
      }
    }
    var pJ = cJ(1116),
      qJ = cJ.n(pJ),
      jJ = cJ(16),
      IJ = cJ(38177),
      wJ = cJ(2072),
      LJ = cJ(1532),
      AJ = cJ(2149),
      bJ = cJ(1201);
    const EJ = "data:image/png;base64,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";
    var HJ = cJ(1317);
    const aJ = (0, xJ.forwardRef)((function(JJ, ZJ) {
      let {
        contents: cJ,
        tS: eJ,
        full: sJ,
        children: nJ
      } = JJ;
      const WJ = [...cJ].sort(((JJ, ZJ) => {
        let [cJ] = JJ, [eJ] = ZJ;
        return cJ.localeCompare(eJ)
      }));
      let PJ = 0;
      return (0, HJ.jsxs)("div", {
        ref: ZJ,
        className: "GreenvilleBackpackBag",
        children: [nJ, (0, HJ.jsx)("img", {
          className: qJ()("GreenvilleBackpackArt", {
            Full: sJ
          }),
          src: EJ,
          alt: "",
          draggable: !1
        }), (0, HJ.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: WJ.map((JJ => {
            let [ZJ, cJ] = JJ;
            const sJ = Math.min(1 - PJ, cJ / eJ),
              nJ = (0, HJ.jsx)(zJ, {
                item: ZJ,
                below: PJ,
                share: sJ
              }, ZJ);
            return PJ += sJ, nJ
          }))
        })]
      })
    }));

    function vJ() {
      const JJ = new Image;
      JJ.src = EJ, JJ.decode().catch((JJ => {
        console.error("[greenville] backpack art failed to load", JJ)
      }))
    }
    const zJ = (0, xJ.memo)((function(JJ) {
        let {
          item: ZJ,
          below: cJ,
          share: eJ
        } = JJ;
        return (0, HJ.jsx)("div", {
          className: "GreenvilleBackpackOre",
          style: {
            bottom: `calc(var(--rise) * ${cJ})`,
            height: `calc(var(--rise) * ${eJ} + var(--slant))`
          },
          children: Array.from({
            length: 18
          }, ((JJ, cJ) => (0, HJ.jsx)("div", {
            className: "GreenvilleBackpackOreTile",
            children: (0, HJ.jsx)(wJ.b, {
              itemName: ZJ,
              amount: 0
            })
          }, cJ)))
        })
      })),
      QJ = [{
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
      VJ = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let GJ = 1;

    function kJ(JJ) {
      let {
        controller: ZJ
      } = JJ;
      (0, LJ.h)(tJ, null), (0, xJ.useEffect)(vJ, []);
      const cJ = ZJ.getView();
      return null === cJ ? null : (0, HJ.jsx)(IJ.g, {
        placement: "bottomLeft",
        children: (0, HJ.jsx)(dJ, {
          view: cJ
        })
      })
    }

    function dJ(JJ) {
      let {
        view: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)(), {
        isTouchScreen: eJ
      } = (0, jJ.n)(["isTouchScreen"]), [sJ, nJ] = (0, xJ.useState)([]), WJ = (0, xJ.useRef)(null), PJ = (0, xJ.useRef)(null), FJ = (0, xJ.useRef)([]), iJ = (0, xJ.useRef)({
        arrival: ZJ.arrival,
        showToken: ZJ.showToken
      }), {
        arrival: hJ,
        showToken: SJ
      } = ZJ;
      (0, xJ.useLayoutEffect)((() => {
        var JJ;
        if (SJ !== iJ.current.showToken) nJ([]);
        else if (null !== hJ && hJ.token !== (null === (JJ = iJ.current.arrival) || void 0 === JJ ? void 0 : JJ.token) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const JJ = {
            id: GJ++,
            item: hJ.item,
            fromShards: hJ.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          nJ((ZJ => ZJ.length < 6 ? [...ZJ, JJ] : ZJ))
        }
        iJ.current = {
          arrival: hJ,
          showToken: SJ
        }
      }), [hJ, SJ]), (0, xJ.useEffect)((() => () => {
        for (const JJ of FJ.current) JJ.cancel()
      }), []);
      const RJ = (0, xJ.useCallback)((() => {
          for (const JJ of FJ.current) JJ.cancel();
          FJ.current = [WJ.current.animate(QJ, {
            duration: 300,
            easing: "ease-out"
          }), PJ.current.animate(VJ, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        CJ = (0, xJ.useCallback)((JJ => {
          nJ((ZJ => ZJ.filter((ZJ => ZJ.id !== JJ)))), RJ()
        }), [RJ]),
        tJ = ZJ.total - sJ.length,
        gJ = tJ >= ZJ.tS,
        pJ = ZJ.contents.map((JJ => {
          let [cJ, eJ, nJ] = JJ;
          const WJ = sJ.filter((JJ => JJ.item === cJ)),
            PJ = WJ.some((JJ => JJ.fromShards));
          return [cJ, eJ - WJ.length, PJ ? ZJ.shardsPerItem : nJ]
        })),
        IJ = pJ.filter((JJ => {
          let [, ZJ, cJ] = JJ;
          return ZJ > 0 || cJ > 0
        })).reverse().slice(0, 4),
        LJ = (0, AJ.q)("SpecialAction2");
      return (0, HJ.jsxs)("div", {
        className: "GreenvilleBackpack",
        children: [(0, HJ.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, HJ.jsx)("span", {
            ref: PJ,
            className: qJ()("GreenvilleBackpackTotal", {
              Full: gJ
            }),
            children: tJ
          }), (0, HJ.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", ZJ.tS]
          })]
        }), (0, HJ.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, HJ.jsx)(aJ, {
            ref: WJ,
            contents: pJ,
            tS: ZJ.tS,
            full: gJ,
            children: sJ.map((JJ => (0, HJ.jsx)(YJ, {
              drop: JJ,
              onLanded: CJ
            }, JJ.id)))
          }), (0, HJ.jsxs)("div", {
            className: "GreenvilleBackpackInfo",
            children: [IJ.length > 0 && (0, HJ.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: IJ.map((JJ => {
                let [cJ, eJ, sJ] = JJ;
                return (0, HJ.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, HJ.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, HJ.jsx)(wJ.b, {
                      itemName: cJ,
                      amount: 0
                    })
                  }), eJ > 0 && (0, HJ.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", eJ]
                  }), sJ > 0 && (0, HJ.jsx)(MJ, {
                    shards: sJ,
                    shardsPerItem: ZJ.shardsPerItem
                  })]
                }, cJ)
              }))
            }), gJ && (0, HJ.jsxs)("div", {
              className: "GreenvilleBackpackFullLine",
              role: "status",
              children: [(0, HJ.jsx)("span", {
                className: "GreenvilleBackpackFullTitle SmallTextBold",
                children: cJ("greenvilleGame:backpackFull")
              }), eJ && (0, HJ.jsx)("span", {
                className: "SmallTextLight",
                children: cJ("greenvilleGame:backpackReturnTouch")
              }), !eJ && null !== LJ && (0, HJ.jsx)("span", {
                className: "SmallTextLight",
                children: cJ("greenvilleGame:backpackReturnDesktop", {
                  key: (0, AJ.p)(LJ)
                })
              })]
            })]
          })]
        })]
      })
    }

    function MJ(JJ) {
      let {
        shards: ZJ,
        shardsPerItem: cJ
      } = JJ;
      return (0, HJ.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: cJ
        }, ((JJ, cJ) => (0, HJ.jsx)("span", {
          className: qJ()("GreenvilleBackpackShard", {
            Filled: cJ < ZJ
          })
        }, cJ)))
      })
    }

    function YJ(JJ) {
      let {
        drop: ZJ,
        onLanded: cJ
      } = JJ;
      const eJ = (0, xJ.useRef)(null);
      return (0, xJ.useLayoutEffect)((() => {
        const {
          driftEm: JJ,
          spinDeg: sJ
        } = ZJ, nJ = eJ.current.animate([{
          transform: `translate(${JJ}em, -3.2em) rotate(${sJ}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*JJ}em, -2.4em) rotate(${.7*sJ}deg) scale(1.1)`,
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
        return nJ.onfinish = () => {
          cJ(ZJ.id)
        }, () => {
          nJ.onfinish = null, nJ.cancel()
        }
      }), [ZJ, cJ]), (0, HJ.jsx)("div", {
        ref: eJ,
        className: "GreenvilleBackpackFalling",
        children: (0, HJ.jsx)(wJ.b, {
          itemName: ZJ.item,
          amount: 0
        })
      })
    }
    var uJ = cJ(56),
      OJ = cJ(35497),
      KJ = cJ(3482),
      lJ = cJ(3742),
      NJ = cJ(35492);
    const yJ = "gold",
      DJ = "Gold Coin";

    function BJ() {
      var JJ, ZJ;
      return null !== (JJ = null === (ZJ = (0, KJ.h)("currencyAmounts")) || void 0 === ZJ ? void 0 : ZJ[yJ].amount) && void 0 !== JJ ? JJ : 0
    }
    const rJ = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      mJ = [{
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
    let fJ = 1;

    function XJ(JJ) {
      var ZJ;
      let {
        sounds: cJ
      } = JJ;
      const eJ = null === (ZJ = (0, KJ.h)("currencyAmounts")) || void 0 === ZJ ? void 0 : ZJ[yJ];
      return !eJ || eJ.hidden ? null : (0, HJ.jsx)(UJ, {
        gold: eJ.amount,
        sounds: cJ
      })
    }

    function UJ(JJ) {
      let {
        gold: ZJ,
        sounds: cJ
      } = JJ;
      const eJ = (0, lJ.e)(),
        [sJ, nJ] = (0, xJ.useState)([]),
        WJ = (0, xJ.useRef)(null),
        PJ = (0, xJ.useRef)(null),
        FJ = (0, xJ.useRef)(null),
        iJ = (0, xJ.useRef)(null),
        hJ = (0, xJ.useRef)(ZJ);
      (0, xJ.useLayoutEffect)((() => {
        const JJ = ZJ - hJ.current;
        if (hJ.current = ZJ, !(JJ <= 0) && (cJ.onGain(), !eJ && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
          const ZJ = function(JJ) {
            const ZJ = Math.max(1, Math.min(8, Math.floor(JJ))),
              cJ = Math.floor(JJ / ZJ),
              eJ = [];
            for (let sJ = 0; sJ < ZJ; sJ++) {
              const nJ = -Math.PI / 2 + (1 === ZJ ? 0 : 2.4 * (sJ / (ZJ - 1) - .5)) + .3 * (Math.random() - .5),
                WJ = 40 + 35 * Math.random();
              eJ.push({
                id: fJ++,
                burst: {
                  x: Math.cos(nJ) * WJ,
                  y: Math.sin(nJ) * WJ
                },
                gold: sJ === ZJ - 1 ? JJ - cJ * (ZJ - 1) : cJ,
                delayMs: 45 * sJ,
                step: sJ,
                steps: ZJ
              })
            }
            return eJ
          }(JJ);
          nJ((JJ => [...JJ, ...ZJ.slice(0, Math.max(0, 24 - JJ.length))]))
        }
      }), [ZJ]), (0, xJ.useEffect)((() => () => {
        var JJ;
        null === (JJ = FJ.current) || void 0 === JJ || JJ.cancel()
      }), []), (0, xJ.useLayoutEffect)((() => () => {
        NJ.c.setInFlight(yJ, 0)
      }), []);
      const SJ = (0, xJ.useCallback)(((JJ, ZJ) => {
          iJ.current = ZJ, cJ.onCoinLanded(JJ.step, JJ.steps), nJ((ZJ => ZJ.filter((ZJ => {
            let {
              id: cJ
            } = ZJ;
            return cJ !== JJ.id
          }))))
        }), [cJ]),
        RJ = sJ.length,
        CJ = (0, xJ.useRef)(RJ);
      (0, xJ.useEffect)((() => {
        var JJ, ZJ;
        RJ < CJ.current && (null === (JJ = FJ.current) || void 0 === JJ || JJ.cancel(), FJ.current = (null !== (ZJ = iJ.current) && void 0 !== ZJ ? ZJ : WJ.current).animate(0 === RJ ? mJ : rJ, {
          duration: 0 === RJ ? 380 : 160,
          easing: "ease-out"
        }));
        CJ.current = RJ
      }), [RJ]);
      const tJ = sJ.reduce(((JJ, ZJ) => JJ + ZJ.gold), 0);
      return (0, xJ.useLayoutEffect)((() => {
        NJ.c.setInFlight(yJ, tJ)
      }), [tJ]), (0, HJ.jsxs)(HJ.Fragment, {
        children: [(0, HJ.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, HJ.jsxs)("div", {
            ref: WJ,
            className: "GreenvilleGoldPurseBody",
            children: [(0, HJ.jsx)("span", {
              ref: PJ,
              className: "GreenvilleGoldPurseIcon",
              children: (0, HJ.jsx)(wJ.b, {
                itemName: DJ,
                amount: 0
              })
            }), (0, HJ.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, OJ.g)(Math.max(0, ZJ - tJ))
            })]
          })
        }), (0, uJ.createPortal)(sJ.map((JJ => (0, HJ.jsx)(TJ, {
          coin: JJ,
          target: PJ,
          onLanded: SJ
        }, JJ.id))), document.body)]
      })
    }

    function TJ(JJ) {
      let {
        coin: ZJ,
        target: cJ,
        onLanded: eJ
      } = JJ;
      const sJ = (0, xJ.useRef)(null),
        [nJ] = (0, xJ.useState)((() => NJ.c.getLanding(yJ))),
        [WJ, PJ] = (0, xJ.useState)(null !== nJ);
      return (0, xJ.useEffect)((() => {
        const JJ = (null !== nJ && void 0 !== nJ ? nJ : cJ.current).getBoundingClientRect(),
          {
            burst: WJ
          } = ZJ,
          xJ = window.innerWidth / 2,
          FJ = window.innerHeight / 2,
          iJ = JJ.left + JJ.width / 2,
          hJ = JJ.top + JJ.height / 2,
          SJ = sJ.current.animate([{
            transform: `translate(${xJ}px, ${FJ}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${xJ+.7*WJ.x}px, ${FJ+.7*WJ.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${xJ+WJ.x}px, ${FJ+WJ.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${xJ+WJ.x}px, ${FJ+WJ.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${iJ}px, ${hJ}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: ZJ.delayMs,
            fill: "both"
          });
        let RJ = SJ;
        RJ.onfinish = () => {
          eJ(ZJ, nJ)
        };
        const CJ = NJ.c.subscribe((() => {
          var JJ;
          if (null === nJ || RJ !== SJ || NJ.c.hasLanding(yJ, nJ)) return;
          const WJ = cJ.current.getBoundingClientRect();
          SJ.commitStyles(), RJ = sJ.current.animate([{
            transform: `translate(${WJ.left+WJ.width/2}px, ${WJ.top+WJ.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + ZJ.delayMs - Number(null !== (JJ = SJ.currentTime) && void 0 !== JJ ? JJ : 0)),
            easing: "ease-in",
            fill: "both"
          }), RJ.onfinish = () => {
            eJ(ZJ, null)
          }, SJ.onfinish = null, SJ.cancel(), PJ(!1)
        }));
        return () => {
          CJ(), RJ.onfinish = null, RJ.cancel()
        }
      }), [ZJ, cJ, nJ, eJ]), (0, HJ.jsx)("div", {
        ref: sJ,
        className: qJ()("GreenvilleGoldCoin", {
          IntoMenu: WJ
        }),
        children: (0, HJ.jsx)(wJ.b, {
          itemName: DJ,
          amount: 0
        })
      })
    }
    class oJ {
      constructor(JJ, ZJ, cJ) {
        this.pacer = JJ, this.send = ZJ, this.onAnswersTimedOut = cJ, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
          if (!this.flushing) {
            this.flushing = !0;
            try {
              for (; this.queued.length > 0 && this.pacer.tryStart();) {
                const JJ = this.queued.shift();
                this.unanswered.push(JJ), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(JJ)
              }
            } finally {
              this.flushing = !1
            }
          }
        }, this.onAnswerTimeout = () => {
          this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
        }, JJ.subscribe(this.flush)
      }
      getPending() {
        return [...this.unanswered, ...this.queued]
      }
      Yh() {
        return 0 === this.unanswered.length && 0 === this.queued.length
      }
      getLastSent() {
        return this.unanswered.at(-1)
      }
      getLastPending() {
        var JJ;
        return null !== (JJ = this.queued.at(-1)) && void 0 !== JJ ? JJ : this.unanswered.at(-1)
      }
      push(JJ) {
        this.queued.push(JJ), this.flush()
      }
      dropWaiting() {
        const JJ = this.queued.length > 0;
        return this.queued = [], JJ
      }
      takeAnswer() {
        var JJ;
        const ZJ = null !== (JJ = this.unanswered.shift()) && void 0 !== JJ ? JJ : null;
        return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), ZJ
      }
      clear() {
        this.queued = [], this.unanswered = [], this.stopAnswerTimer()
      }
      stopAnswerTimer() {
        null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
      }
    }
    class JZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.confirmed = JJ, this.picks = void 0, this.picks = new oJ(ZJ, cJ, eJ)
      }
      confirm(JJ) {
        this.confirmed = JJ
      }
      getLastPending() {
        return this.picks.getLastPending()
      }
      getLatest() {
        var JJ;
        return null !== (JJ = this.getLastPending()) && void 0 !== JJ ? JJ : this.confirmed
      }
      Yh() {
        return this.picks.Yh()
      }
      pushLatest(JJ) {
        var ZJ;
        const cJ = null !== (ZJ = this.picks.getLastSent()) && void 0 !== ZJ ? ZJ : this.confirmed;
        this.picks.dropWaiting() && JJ === cJ || this.picks.push(JJ)
      }
      takeAnswer() {
        this.picks.takeAnswer()
      }
      clear() {
        this.picks.clear()
      }
    }
    class ZZ {
      constructor(JJ, ZJ, cJ) {
        this.closed = JJ, this.ph = ZJ, this.menu = cJ, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = JJ
      }
      getView() {
        return this.view
      }
      show(JJ) {
        this.set(JJ), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(JJ) {
        this.view = JJ, this.ph(JJ)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const cZ = "greenvilleDepotView",
      eZ = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class sZ extends ZZ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(eZ, JJ, ZJ), this.picks = void 0, this.select = JJ => {
          this.set({
            ...this.getView(),
            selected: JJ
          })
        }, this.GR = JJ => {
          const ZJ = this.getView();
          JJ !== ZJ.picked && (this.picks.pushLatest(JJ), this.set({
            ...ZJ,
            picked: JJ,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const JJ = this.getView();
          JJ.open && this.set({
            ...JJ,
            picked: this.picks.getLatest()
          })
        }, this.picks = new JZ(0, eJ, cJ, this.onAnswersTimedOut)
      }
      yh(JJ) {
        if ("openDepot" === JJ[0]) {
          const ZJ = JJ[4];
          ZJ && this.picks.takeAnswer();
          const cJ = this.getView();
          if (ZJ && !cJ.open) return;
          this.picks.confirm(JJ[2]);
          const eJ = this.picks.getLatest(),
            sJ = !cJ.open;
          this.show({
            open: !0,
            explosives: JJ[1],
            picked: eJ,
            selected: sJ ? eJ : cJ.selected,
            level: JJ[3],
            line: sJ ? "demolitionDepotIntro" : cJ.line
          })
        } else "closeDepot" !== JJ[0] && "hide" !== JJ[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var nZ = cJ(1409),
      WZ = cJ(1536),
      PZ = cJ(35483),
      xZ = cJ(4588),
      FZ = cJ(2046),
      iZ = cJ(5337);

    function hZ(JJ) {
      var ZJ;
      let {
        item: cJ,
        className: eJ
      } = JJ;
      return (0, HJ.jsx)(FZ.b, {
        className: eJ,
        text: null !== (ZJ = (0, PZ.displayNameOf)((0, xZ.d)(cJ))) && void 0 !== ZJ ? ZJ : cJ
      })
    }

    function SZ(JJ) {
      let {
        item: ZJ
      } = JJ;
      return (0, HJ.jsx)(wJ.b, {
        itemName: ZJ,
        amount: 0
      })
    }

    function RZ(JJ) {
      let {
        open: ZJ,
        onDismiss: cJ,
        title: eJ,
        className: sJ,
        headerExtra: nJ,
        tabs: WJ,
        status: PJ,
        children: xJ
      } = JJ;
      const FJ = `${sJ}Title`;
      return (0, HJ.jsx)(iZ.e, {
        show: ZJ,
        close: cJ,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, HJ.jsxs)("section", {
          className: qJ()("GreenvilleBoard", sJ),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": FJ,
          children: [(0, HJ.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, HJ.jsx)("h2", {
              id: FJ,
              className: "VisuallyHidden",
              children: eJ
            }), nJ, (0, HJ.jsx)(WZ.m, {
              onClick: cJ
            })]
          }), WJ, (0, HJ.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: xJ
          }), PJ && (0, HJ.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: PJ.speaker
            }), PJ.line]
          })]
        })
      })
    }

    function CZ(JJ) {
      let {
        tabs: ZJ,
        selected: cJ,
        onSelect: eJ
      } = JJ;
      return (0, HJ.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: ZJ.map((JJ => {
          const ZJ = JJ.id === cJ;
          return (0, HJ.jsxs)("button", {
            type: "button",
            className: qJ()("GreenvilleBoardTab", {
              Selected: ZJ
            }),
            "aria-pressed": ZJ,
            "data-pad-tab": !0,
            "data-pad-selected": ZJ ? "true" : void 0,
            onClick: () => {
              eJ(JJ.id)
            },
            children: [JJ.label, JJ.badge]
          }, JJ.id)
        }))
      })
    }

    function tZ(JJ) {
      let {
        className: ZJ,
        roomy: cJ = !1,
        children: eJ
      } = JJ;
      return (0, HJ.jsx)("div", {
        className: qJ()("GreenvilleBoardTiles", ZJ, {
          Roomy: cJ
        }),
        style: cJ ? {
          "--tile-columns": (sJ = xJ.Children.count(eJ), sJ <= 3 ? sJ : Math.min(4, Math.ceil(sJ / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: eJ
      });
      var sJ
    }

    function gZ(JJ) {
      let {
        icon: ZJ,
        name: cJ,
        selected: eJ,
        locked: sJ = !1,
        className: nJ,
        onSelect: WJ,
        children: PJ
      } = JJ;
      return (0, HJ.jsxs)("button", {
        type: "button",
        className: qJ()("GreenvilleBoardTile", nJ, {
          Selected: eJ,
          Locked: sJ
        }),
        "aria-pressed": eJ,
        "data-pad-default-focus": eJ || void 0,
        onClick: WJ,
        children: [(0, HJ.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: ZJ
        }), (0, HJ.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: cJ
        }), PJ]
      })
    }

    function pZ(JJ) {
      let {
        icon: ZJ,
        name: cJ,
        badges: eJ,
        children: sJ
      } = JJ;
      return (0, HJ.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, HJ.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, HJ.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, HJ.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: ZJ
            })
          }), (0, HJ.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, HJ.jsx)("h3", {
              children: cJ
            }), eJ && (0, HJ.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: eJ
            })]
          })]
        }), sJ]
      })
    }

    function qZ(JJ) {
      let {
        level: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, HJ.jsx)(nZ.e, {
          name: "lock"
        }), cJ("greenvilleGame:boardLevelBadge", {
          level: ZJ
        })]
      })
    }

    function jZ() {
      const {
        t: JJ
      } = (0, bJ.y)();
      return (0, HJ.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: JJ("greenvilleGame:demolitionDepotPicked")
      })
    }

    function IZ(JJ) {
      let {
        line: ZJ,
        picked: cJ,
        level: eJ
      } = JJ;
      const sJ = ZJ[3];
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [cJ && (0, HJ.jsx)(jZ, {}), sJ > eJ && (0, HJ.jsx)(qZ, {
          level: sJ
        })]
      })
    }

    function wZ(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), sJ = ZJ.selected, nJ = ZJ.explosives[sJ], [WJ, PJ, xJ, FJ, iJ] = nJ, hJ = sJ === ZJ.picked, SJ = FJ > ZJ.level;
      return (0, HJ.jsxs)(pZ, {
        icon: (0, HJ.jsx)(SZ, {
          item: WJ
        }),
        name: eJ(`greenvilleGame:${PJ}`),
        badges: SJ && (0, HJ.jsx)(qZ, {
          level: FJ
        }),
        children: [(0, HJ.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: eJ(`greenvilleGame:${xJ}`)
        }), (0, HJ.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: eJ("greenvilleGame:demolitionDepotMaxLive", {
            count: iJ
          })
        }), (0, HJ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [hJ && (0, HJ.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: eJ("greenvilleGame:demolitionDepotPicked")
          }), !hJ && (0, HJ.jsx)(WZ.e, {
            disabled: SJ,
            onClick: () => {
              cJ.GR(sJ)
            },
            children: eJ("greenvilleGame:demolitionDepotLoad")
          }), SJ && (0, HJ.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: eJ("greenvilleGame:demolitionDepotLocked", {
              level: FJ
            })
          })]
        })]
      })
    }

    function LZ(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, LJ.h)(cZ, ZJ.getView()),
        {
          t: eJ
        } = (0, bJ.y)();
      return 0 === cJ.explosives.length ? null : (0, HJ.jsxs)(RZ, {
        open: cJ.open,
        onDismiss: ZJ.dismiss,
        title: eJ("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, HJ.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: eJ("greenvilleGame:demolitionDepotLevel", {
            level: cJ.level
          })
        }),
        status: {
          speaker: eJ("greenvilleGame:demolitionGrubnikName"),
          line: eJ(`greenvilleGame:${cJ.line}`)
        },
        children: [(0, HJ.jsx)(tZ, {
          roomy: !0,
          children: cJ.explosives.map(((JJ, sJ) => {
            const [nJ, WJ, PJ, xJ, FJ] = JJ;
            return (0, HJ.jsxs)(gZ, {
              icon: (0, HJ.jsx)(SZ, {
                item: nJ
              }),
              name: eJ(`greenvilleGame:${WJ}`),
              selected: sJ === cJ.selected,
              locked: xJ > cJ.level,
              className: qJ()("GreenvilleDepotCrate", {
                Picked: sJ === cJ.picked
              }),
              onSelect: () => {
                ZJ.select(sJ)
              },
              children: [(0, HJ.jsx)(IZ, {
                line: JJ,
                picked: sJ === cJ.picked,
                level: cJ.level
              }), (0, HJ.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: eJ("greenvilleGame:demolitionDepotMaxLive", {
                  count: FJ
                })
              }), (0, HJ.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: eJ(`greenvilleGame:${PJ}`)
              })]
            }, nJ)
          }))
        }), (0, HJ.jsx)(wZ, {
          view: cJ,
          controller: ZJ
        })]
      })
    }
    const AZ = "greenvilleGarageView",
      bZ = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class EZ extends ZZ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(bZ, JJ, ZJ), this.picks = void 0, this.select = JJ => {
          this.set({
            ...this.getView(),
            selected: JJ
          })
        }, this.GR = JJ => {
          JJ !== this.picks.getLastPending() && (this.picks.pushLatest(JJ), this.set({
            ...this.getView(),
            out: JJ,
            awaiting: !this.picks.Yh(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const JJ = this.getView();
          JJ.open && this.set({
            ...JJ,
            out: this.picks.getLatest(),
            awaiting: !this.picks.Yh()
          })
        }, this.picks = new JZ(null, eJ, cJ, this.onAnswersTimedOut)
      }
      yh(JJ) {
        if ("open" === JJ[0]) {
          var ZJ;
          const cJ = JJ[3];
          cJ && this.picks.takeAnswer();
          const eJ = this.getView();
          if (cJ && !eJ.open) return;
          this.picks.confirm(JJ[2]);
          const sJ = JJ[1],
            nJ = this.picks.getLatest(),
            WJ = !eJ.open;
          this.show({
            open: !0,
            cars: sJ,
            out: nJ,
            awaiting: !this.picks.Yh(),
            selected: WJ ? null !== (ZJ = null !== nJ && void 0 !== nJ ? nJ : sJ[0]) && void 0 !== ZJ ? ZJ : null : eJ.selected,
            line: WJ ? "dealershipGarageIntro" : eJ.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function HZ() {
      const {
        t: JJ
      } = (0, bJ.y)();
      return (0, HJ.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: JJ("greenvilleGame:dealershipGarageOut")
      })
    }

    function aZ(JJ) {
      let {
        car: ZJ,
        out: cJ,
        awaiting: eJ,
        controller: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, bJ.y)();
      return (0, HJ.jsx)(pZ, {
        icon: (0, HJ.jsx)(SZ, {
          item: ZJ
        }),
        name: (0, HJ.jsx)(hZ, {
          item: ZJ
        }),
        children: (0, HJ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [cJ && (0, HJ.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: nJ("greenvilleGame:dealershipGarageOut")
          }), (0, HJ.jsx)(WZ.e, {
            disabled: cJ && eJ,
            onClick: () => {
              sJ.GR(ZJ)
            },
            children: nJ(cJ ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function vZ(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, LJ.h)(AZ, ZJ.getView()),
        {
          t: eJ
        } = (0, bJ.y)(),
        sJ = 0 === cJ.cars.length;
      return (0, HJ.jsxs)(RZ, {
        open: cJ.open,
        onDismiss: ZJ.dismiss,
        title: eJ("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: eJ("greenvilleGame:dealershipDelName"),
          line: eJ(sJ ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${cJ.line}`)
        },
        children: [!sJ && (0, HJ.jsx)(tZ, {
          roomy: !0,
          children: cJ.cars.map((JJ => {
            const eJ = JJ === cJ.out;
            return (0, HJ.jsx)(gZ, {
              icon: (0, HJ.jsx)(SZ, {
                item: JJ
              }),
              name: (0, HJ.jsx)(hZ, {
                item: JJ
              }),
              selected: JJ === cJ.selected,
              className: qJ()("GreenvilleGarageBay", {
                Out: eJ
              }),
              onSelect: () => {
                ZJ.select(JJ)
              },
              children: eJ && (0, HJ.jsx)(HZ, {})
            }, JJ)
          }))
        }), null !== cJ.selected && (0, HJ.jsx)(aZ, {
          car: cJ.selected,
          out: cJ.selected === cJ.out,
          awaiting: cJ.awaiting,
          controller: ZJ
        })]
      })
    }
    const zZ = {
        kind: "intro"
      },
      QZ = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: zZ
      };

    function VZ(JJ) {
      let [ZJ, cJ, eJ, sJ, nJ, WJ] = JJ;
      return {
        slot: ZJ,
        titleKey: cJ,
        items: eJ,
        exp: sJ,
        gold: nJ,
        Ei: WJ,
        ready: eJ.every((JJ => {
          let [, ZJ, cJ] = JJ;
          return cJ >= ZJ
        }))
      }
    }

    function GZ(JJ, ZJ) {
      return "sell" === ZJ.action ? function(JJ, ZJ) {
        const cJ = JJ.sellLines.map((JJ => {
          const [cJ, , eJ] = JJ;
          return null !== ZJ && ZJ !== cJ ? JJ : [cJ, 0, eJ]
        }));
        return {
          ...JJ,
          sellLines: cJ
        }
      }(JJ, ZJ.item) : "accept" === ZJ.action ? function(JJ, ZJ) {
        var cJ;
        const eJ = JJ.orders[ZJ];
        return {
          ...JJ,
          tracked: null !== (cJ = JJ.tracked) && void 0 !== cJ ? cJ : ZJ,
          orders: JJ.orders.map((JJ => JJ === eJ ? {
            ...JJ,
            Ei: !0
          } : JJ)),
          sellLines: JJ.sellLines.map((JJ => {
            const [ZJ, cJ, sJ] = JJ, nJ = eJ.items.find((JJ => {
              let [cJ] = JJ;
              return cJ === ZJ
            }));
            return void 0 === nJ ? JJ : [ZJ, Math.max(0, cJ - nJ[1]), sJ]
          }))
        }
      }(JJ, ZJ.slot) : "track" === ZJ.action ? {
        ...JJ,
        tracked: ZJ.slot
      } : {
        ...JJ,
        delivering: [...JJ.delivering, ZJ.slot]
      }
    }
    const kZ = "greenvilleLumberMillView",
      dZ = "greenvilleLumberTrackerView";
    class MZ extends ZZ {
      constructor(JJ, ZJ, cJ, eJ, nJ) {
        super(QZ, JJ, cJ), this.publishTracker = ZJ, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = zZ, this.selectTab = JJ => {
          this.tab = JJ, this.set({
            ...this.getView(),
            tab: JJ
          })
        }, this.selectOrder = JJ => {
          this.selectedSlot = JJ, this.set({
            ...this.getView(),
            selectedSlot: JJ
          })
        }, this.selectWood = JJ => {
          this.selectedWood = JJ, this.set({
            ...this.getView(),
            selectedWood: JJ
          })
        }, this.accept = JJ => {
          this.findOrder(JJ).Ei || this.queue({
            action: "accept",
            slot: JJ
          })
        }, this.track = JJ => {
          this.getView().tracked !== JJ && this.findOrder(JJ).Ei && this.queue({
            action: "track",
            slot: JJ
          })
        }, this.deliver = JJ => {
          const ZJ = this.findOrder(JJ);
          ZJ.Ei && ZJ.ready && !this.getView().delivering.includes(JJ) && this.queue({
            action: "deliver",
            slot: JJ
          })
        }, this.sell = JJ => {
          this.getView().sellLines.some((ZJ => {
            let [cJ, eJ] = ZJ;
            return eJ > 0 && (null === JJ || JJ === cJ)
          })) && this.queue({
            action: "sell",
            item: JJ
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new oJ(nJ, (JJ => {
          eJ(function(JJ) {
            return "sell" === JJ.action ? null === JJ.item ? `${sJ}sell` : `${sJ}sell ${JJ.item}` : `${sJ}${JJ.action} ${JJ.slot}`
          }(JJ))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      yh(JJ) {
        if ("open" === JJ[0]) {
          const cJ = JJ[5],
            eJ = cJ ? this.commands.takeAnswer() : null,
            sJ = !this.getView().open;
          if (cJ && sJ) return;
          if (sJ) this.onReopened(JJ);
          else if (null !== eJ) {
            var ZJ;
            this.line = null !== (ZJ = function(JJ, ZJ, cJ) {
              if ("deliver" === JJ.action) {
                const [, eJ] = ZJ[1][JJ.slot];
                return cJ[1][JJ.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: eJ
                }
              }
              if ("sell" !== JJ.action) return null;
              let eJ = 0;
              return ZJ[3].forEach(((ZJ, sJ) => {
                let [nJ, WJ] = ZJ;
                null !== JJ.item && JJ.item !== nJ || (eJ += Math.max(0, WJ - cJ[3][sJ][1]))
              })), eJ > 0 ? {
                kind: "bought",
                count: eJ
              } : null
            }(eJ, this.board, JJ)) && void 0 !== ZJ ? ZJ : this.line
          }
          this.board = JJ, this.show(this.getBoardView())
        } else "close" === JJ[0] ? this.close() : (this.tracker = null === JJ[1] ? null : VZ(JJ[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(JJ) {
        return this.getView().orders.find((ZJ => ZJ.slot === JJ))
      }
      onReopened(JJ) {
        let [, ZJ, , cJ] = JJ;
        const eJ = ZJ.map(VZ).find((JJ => JJ.Ei && JJ.ready)),
          sJ = cJ.findIndex((JJ => {
            let [, ZJ] = JJ;
            return ZJ > 0
          }));
        void 0 === eJ && -1 !== sJ || (this.tab = "orders"), void 0 !== eJ && (this.selectedSlot = eJ.slot), -1 === sJ || this.selectedWood < cJ.length && cJ[this.selectedWood][1] > 0 || (this.selectedWood = sJ), this.line = zZ
      }
      getBoardView() {
        const [, JJ, ZJ, cJ, eJ] = this.board;
        let sJ = {
          open: !0,
          orders: JJ.map(VZ),
          tracked: ZJ,
          sellLines: cJ,
          level: eJ,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const nJ of this.commands.getPending()) sJ = GZ(sJ, nJ);
        return sJ
      }
      queue(JJ) {
        this.commands.push(JJ), this.set(this.getBoardView())
      }
    }
    var YZ = cJ(1440),
      uZ = cJ(2132);

    function OZ(JJ) {
      let {
        amount: ZJ,
        item: cJ = DJ,
        xx: eJ,
        inTile: sJ = !1,
        iconRef: nJ
      } = JJ;
      return (0, HJ.jsx)(YZ.e, {
        delayShow: 200,
        hoverOnly: sJ,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, HJ.jsx)(KZ, {
          item: cJ,
          amount: ZJ,
          xx: eJ
        }),
        children: (0, HJ.jsxs)("span", {
          className: qJ()("GreenvilleBoardChip", {
            Short: void 0 !== eJ && eJ < ZJ
          }),
          children: [(0, HJ.jsx)("span", {
            ref: nJ,
            className: "GreenvilleBoardChipIcon",
            children: (0, HJ.jsx)(SZ, {
              item: cJ
            })
          }), ZJ.toLocaleString()]
        })
      })
    }

    function KZ(JJ) {
      let {
        item: ZJ,
        amount: cJ,
        xx: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, bJ.y)(), nJ = (0, uZ.d)("itemInfo", (JJ => JJ[ZJ]));
      return (0, HJ.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, HJ.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, HJ.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, HJ.jsx)(SZ, {
              item: ZJ
            })
          }), (0, HJ.jsx)(hZ, {
            item: ZJ,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === nJ || void 0 === nJ ? void 0 : nJ.description) && (0, HJ.jsx)(FZ.b, {
          text: nJ.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== eJ && (0, HJ.jsxs)("div", {
          className: qJ()("GreenvilleChipTooltipHeld", {
            Short: eJ < cJ
          }),
          children: [(0, HJ.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: sJ("greenvilleGame:boardYouHave")
          }), (0, HJ.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: eJ.toLocaleString()
            }), ` / ${cJ.toLocaleString()}`]
          }), (0, HJ.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, HJ.jsx)("span", {
              style: {
                width: (cJ > 0 ? 100 * Math.min(1, eJ / cJ) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function lZ(JJ) {
      let {
        children: ZJ
      } = JJ;
      const cJ = (0, xJ.useRef)(null);
      (0, NJ.g)(yJ, cJ);
      const eJ = (0, NJ.i)(yJ, BJ());
      return (0, HJ.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [ZJ, (0, HJ.jsx)(OZ, {
          amount: eJ,
          iconRef: cJ
        })]
      })
    }

    function NZ(JJ, ZJ, cJ) {
      const eJ = (0, xJ.useRef)({
          slot: JJ,
          Ei: ZJ
        }),
        sJ = (0, xJ.useRef)(-1 / 0);
      return (0, xJ.useLayoutEffect)((() => {
        eJ.current.slot === JJ && eJ.current.Ei && !ZJ && (sJ.current = performance.now()), eJ.current = {
          slot: JJ,
          Ei: ZJ
        }
      }), [JJ, ZJ]), () => {
        performance.now() - sJ.current >= 500 && cJ(JJ)
      }
    }
    const yZ = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function DZ(JJ, ZJ) {
      return JJ.Ei ? JJ.ready ? "Ready" : JJ.slot === ZJ ? "Tracking" : "Accepted" : "New"
    }

    function BZ(JJ) {
      let {
        state: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)();
      return (0, HJ.jsx)("span", {
        className: qJ()("GreenvilleBoardBadge GreenvilleLumberState", ZJ, {
          Muted: "Accepted" === ZJ
        }),
        children: cJ(`greenvilleGame:${yZ[ZJ]}`)
      })
    }

    function rZ(JJ) {
      let {
        order: ZJ
      } = JJ;
      return (0, HJ.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: ZJ.items.map((JJ => {
          let [ZJ, cJ, eJ] = JJ;
          const sJ = eJ >= cJ;
          return (0, HJ.jsxs)("span", {
            className: qJ()("GreenvilleLumberNeed", {
              Met: sJ
            }),
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, HJ.jsx)(SZ, {
                item: ZJ
              })
            }), (0, HJ.jsx)(hZ, {
              item: ZJ,
              className: "GreenvilleLumberNeedName"
            }), (0, HJ.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(eJ, cJ).toLocaleString(), "/", cJ.toLocaleString()]
            }), (0, HJ.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: sJ && "\u2713"
            })]
          }, ZJ)
        }))
      })
    }

    function mZ(JJ) {
      let {
        order: ZJ,
        inTile: cJ = !1
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, HJ.jsx)(OZ, {
          amount: ZJ.gold,
          inTile: cJ
        }), (0, HJ.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: eJ("greenvilleGame:boardExpGain", {
            exp: ZJ.exp
          })
        })]
      })
    }

    function fZ(JJ) {
      let {
        view: ZJ,
        order: cJ,
        controller: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, bJ.y)(), {
        slot: nJ,
        items: WJ,
        Ei: PJ,
        ready: xJ
      } = cJ, FJ = NZ(nJ, PJ, eJ.accept), iJ = WJ.reduce(((JJ, ZJ) => {
        let [, cJ, eJ] = ZJ;
        return JJ + Math.max(0, cJ - eJ)
      }), 0);
      return (0, HJ.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!PJ && (0, HJ.jsx)(WZ.e, {
          onClick: FJ,
          children: sJ("greenvilleGame:lumberBoardAccept")
        }), PJ && (0, HJ.jsx)(WZ.o, {
          disabled: !xJ,
          loading: ZJ.delivering.includes(nJ),
          onClick: () => {
            eJ.deliver(nJ)
          },
          children: sJ("greenvilleGame:lumberBoardDeliver")
        }), PJ && !xJ && (0, HJ.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: sJ("greenvilleGame:lumberBoardDeliverMissing", {
            count: iJ
          })
        }), PJ && nJ !== ZJ.tracked && (0, HJ.jsx)(WZ.X, {
          onClick: () => {
            eJ.track(nJ)
          },
          children: sJ("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function XZ(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), sJ = ZJ.orders[ZJ.selectedSlot], nJ = DZ(sJ, ZJ.tracked), WJ = sJ.Ei && sJ.slot === ZJ.tracked;
      return (0, HJ.jsxs)(pZ, {
        icon: (0, HJ.jsx)(SZ, {
          item: sJ.items[0][0]
        }),
        name: eJ(`greenvilleGame:${sJ.titleKey}`),
        badges: (0, HJ.jsxs)(HJ.Fragment, {
          children: [(0, HJ.jsx)(BZ, {
            state: nJ
          }), WJ && "Ready" === nJ && (0, HJ.jsx)(BZ, {
            state: "Tracking"
          })]
        }),
        children: [(0, HJ.jsx)(rZ, {
          order: sJ
        }), (0, HJ.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:lumberBoardReward")
            }), (0, HJ.jsx)("dd", {
              children: (0, HJ.jsx)(mZ, {
                order: sJ
              })
            })]
          })
        }), (0, HJ.jsx)(fZ, {
          view: ZJ,
          order: sJ,
          controller: cJ
        })]
      })
    }

    function UZ(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [(0, HJ.jsx)(tZ, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: ZJ.orders.map((JJ => {
            const sJ = DZ(JJ, ZJ.tracked);
            return (0, HJ.jsxs)(gZ, {
              icon: (0, HJ.jsx)(SZ, {
                item: JJ.items[0][0]
              }),
              name: eJ(`greenvilleGame:${JJ.titleKey}`),
              selected: JJ.slot === ZJ.selectedSlot,
              className: qJ()("GreenvilleLumberTicket", sJ),
              onSelect: () => {
                cJ.selectOrder(JJ.slot)
              },
              children: [(0, HJ.jsx)(BZ, {
                state: sJ
              }), (0, HJ.jsx)(rZ, {
                order: JJ
              }), (0, HJ.jsx)(mZ, {
                order: JJ,
                inTile: !0
              })]
            }, JJ.slot)
          }))
        }), (0, HJ.jsx)(XZ, {
          view: ZJ,
          controller: cJ
        })]
      })
    }

    function TZ(JJ) {
      let {
        item: ZJ
      } = JJ;
      return (0, HJ.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, HJ.jsx)(SZ, {
          item: ZJ
        })
      })
    }

    function oZ(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), [sJ, nJ, WJ] = ZJ.sellLines[ZJ.selectedWood], PJ = function(JJ, ZJ) {
        let cJ = 0,
          eJ = 0;
        for (const sJ of JJ.orders)
          if (sJ.Ei)
            for (const [JJ, nJ, WJ] of sJ.items) JJ === ZJ && (cJ += nJ, eJ = WJ);
        return Math.min(cJ, eJ)
      }(ZJ, sJ), xJ = ZJ.sellLines.some((JJ => {
        let [, ZJ] = JJ;
        return ZJ > 0
      }));
      return (0, HJ.jsxs)(pZ, {
        icon: (0, HJ.jsx)(TZ, {
          item: sJ
        }),
        name: (0, HJ.jsx)(hZ, {
          item: sJ
        }),
        badges: nJ > 0 && (0, HJ.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: eJ("greenvilleGame:lumberBoardSellHeld", {
            count: nJ
          })
        }),
        children: [(0, HJ.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:boardYouHave")
            }), (0, HJ.jsx)("dd", {
              children: (PJ + nJ).toLocaleString()
            })]
          }), (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:lumberBoardSellKept")
            }), (0, HJ.jsx)("dd", {
              children: PJ.toLocaleString()
            })]
          }), (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:lumberBoardSellSpare")
            }), (0, HJ.jsx)("dd", {
              className: qJ()("GreenvilleLumberSpare", {
                None: 0 === nJ
              }),
              children: nJ.toLocaleString()
            })]
          }), (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:lumberBoardSellEach")
            }), (0, HJ.jsx)("dd", {
              children: (0, HJ.jsx)(OZ, {
                amount: WJ
              })
            })]
          })]
        }), (0, HJ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, HJ.jsxs)(WZ.o, {
            disabled: 0 === nJ,
            onClick: () => {
              cJ.sell(sJ)
            },
            children: [nJ > 0 && eJ("greenvilleGame:lumberBoardSell", {
              count: nJ
            }), 0 === nJ && eJ(PJ > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, HJ.jsx)(WZ.e, {
            disabled: !xJ,
            onClick: () => {
              cJ.sell(null)
            },
            children: eJ("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Jc(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [(0, HJ.jsx)(tZ, {
          className: "GreenvilleLumberWoodPile",
          children: ZJ.sellLines.map(((JJ, sJ) => {
            let [nJ, WJ, PJ] = JJ;
            return (0, HJ.jsxs)(gZ, {
              icon: (0, HJ.jsx)(TZ, {
                item: nJ
              }),
              name: (0, HJ.jsx)(hZ, {
                item: nJ
              }),
              selected: sJ === ZJ.selectedWood,
              className: qJ()("GreenvilleLumberWood", {
                Spare: WJ > 0
              }),
              onSelect: () => {
                cJ.selectWood(sJ)
              },
              children: [WJ > 0 && (0, HJ.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: eJ("greenvilleGame:lumberBoardSellHeld", {
                  count: WJ
                })
              }), (0, HJ.jsx)(OZ, {
                amount: PJ,
                inTile: !0
              })]
            }, nJ)
          }))
        }), (0, HJ.jsx)(oZ, {
          view: ZJ,
          controller: cJ
        })]
      })
    }

    function Zc(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, LJ.h)(kZ, ZJ.getView()),
        {
          t: eJ
        } = (0, bJ.y)(),
        sJ = function(JJ) {
          const {
            t: ZJ
          } = (0, bJ.y)();
          return "delivered" === JJ.kind ? ZJ("greenvilleGame:lumberTimbertoothThanks", {
            order: ZJ(`greenvilleGame:${JJ.titleKey}`)
          }) : "bought" === JJ.kind ? ZJ("greenvilleGame:lumberTimbertoothBought", {
            count: JJ.count
          }) : ZJ("greenvilleGame:lumberBoardIntro")
        }(cJ.line);
      if (0 === cJ.orders.length) return null;
      const nJ = cJ.orders.filter((JJ => JJ.Ei && JJ.ready)).length,
        WJ = cJ.sellLines.reduce(((JJ, ZJ) => {
          let [, cJ] = ZJ;
          return JJ + cJ
        }), 0);
      return (0, HJ.jsxs)(RZ, {
        open: cJ.open,
        onDismiss: ZJ.dismiss,
        title: eJ("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, HJ.jsx)(lZ, {
          children: (0, HJ.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: eJ("greenvilleGame:lumberBoardLevel", {
              level: cJ.level
            })
          })
        }),
        tabs: (0, HJ.jsx)(CZ, {
          tabs: [{
            id: "orders",
            label: eJ("greenvilleGame:lumberBoardOrders"),
            badge: nJ > 0 && (0, HJ.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: eJ("greenvilleGame:lumberBoardReadyCount", {
                count: nJ
              })
            })
          }, {
            id: "sell",
            label: eJ("greenvilleGame:lumberBoardSellHeading"),
            badge: WJ > 0 && (0, HJ.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: eJ("greenvilleGame:lumberBoardSellHeld", {
                count: WJ
              })
            })
          }],
          selected: cJ.tab,
          onSelect: ZJ.selectTab
        }),
        status: {
          speaker: eJ("greenvilleGame:lumberTimbertoothName"),
          line: sJ
        },
        children: ["orders" === cJ.tab && (0, HJ.jsx)(UZ, {
          view: cJ,
          controller: ZJ
        }), "sell" === cJ.tab && (0, HJ.jsx)(Jc, {
          view: cJ,
          controller: ZJ
        })]
      })
    }

    function cc(JJ) {
      let {
        controller: ZJ
      } = JJ;
      (0, LJ.h)(dZ, null);
      const {
        t: cJ
      } = (0, bJ.y)(), eJ = ZJ.getTracker();
      return null === eJ ? null : (0, HJ.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, HJ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: cJ(`greenvilleGame:${eJ.titleKey}`)
        }), (0, HJ.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: eJ.items.map((JJ => {
            let [ZJ, cJ, eJ] = JJ;
            return (0, HJ.jsxs)("li", {
              className: qJ()("GreenvilleTrackerRow", {
                Done: eJ >= cJ
              }),
              children: [(0, HJ.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, HJ.jsx)(wJ.b, {
                  itemName: ZJ,
                  amount: 0
                })
              }), (0, HJ.jsx)(hZ, {
                item: ZJ,
                className: "GreenvilleTrackerLabel"
              }), (0, HJ.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(eJ, cJ), "/", cJ]
              })]
            }, ZJ)
          }))
        }), eJ.ready && (0, HJ.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: cJ("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const ec = "greenvilleOreBuyerView",
      sc = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class nc extends ZZ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(sc, JJ, ZJ), this.sales = void 0, this.serverLines = [], this.select = JJ => {
          this.set({
            ...this.getView(),
            selected: JJ
          })
        }, this.sell = JJ => {
          this.getView().lines.some((ZJ => {
            let [cJ, , , , eJ] = ZJ;
            return eJ > 0 && (null === JJ || JJ === cJ)
          })) && (this.sales.push(JJ), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const JJ = this.getView();
          JJ.open && this.set({
            ...JJ,
            lines: this.getLines()
          })
        }, this.sales = new oJ(eJ, cJ, this.onAnswersTimedOut)
      }
      yh(JJ) {
        if ("close" !== JJ[0]) {
          const [, ZJ, cJ] = JJ, eJ = "open" === JJ[0] && JJ[3];
          eJ && this.sales.takeAnswer();
          const sJ = this.getView();
          if ((eJ || "refresh" === JJ[0]) && !sJ.open) return;
          this.serverLines = ZJ;
          const nJ = ZJ.findIndex((JJ => JJ[4] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: sJ.open ? sJ.selected : Math.max(0, nJ),
            level: cJ
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const JJ = this.sales.getPending();
        return this.serverLines.map((ZJ => {
          const [cJ, eJ, sJ, nJ, , WJ] = ZJ;
          return JJ.some((JJ => null === JJ || JJ === cJ)) ? [cJ, eJ, sJ, nJ, 0, WJ] : ZJ
        }))
      }
    }

    function Wc(JJ) {
      let {
        line: ZJ,
        level: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), [, , , sJ, nJ, WJ] = ZJ;
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [nJ > 0 && (0, HJ.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: eJ("greenvilleGame:oreBuyerHeld", {
            count: nJ
          })
        }), sJ > cJ && (0, HJ.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, HJ.jsx)(nZ.e, {
            name: "lock"
          }), eJ("greenvilleGame:boardLevelBadge", {
            level: sJ
          })]
        }), sJ <= cJ && WJ && (0, HJ.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: eJ("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Pc(JJ) {
      let {
        line: ZJ
      } = JJ;
      return (0, HJ.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, HJ.jsx)(SZ, {
          item: ZJ[0]
        })
      })
    }

    function xc(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), sJ = ZJ.lines[ZJ.selected], [nJ, WJ, PJ, xJ, FJ, iJ] = sJ, hJ = xJ > ZJ.level, SJ = ZJ.lines.some((JJ => JJ[4] > 0));
      return (0, HJ.jsxs)(pZ, {
        icon: (0, HJ.jsx)(Pc, {
          line: sJ
        }),
        name: (0, HJ.jsx)(hZ, {
          item: nJ
        }),
        badges: (0, HJ.jsx)(Wc, {
          line: sJ,
          level: ZJ.level
        }),
        children: [(0, HJ.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:boardYouHave")
            }), (0, HJ.jsx)("dd", {
              className: qJ()("GreenvilleOreHeld", {
                None: 0 === FJ
              }),
              children: FJ.toLocaleString()
            })]
          }), (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:oreBuyerPriceEach")
            }), (0, HJ.jsx)("dd", {
              children: (0, HJ.jsx)(OZ, {
                amount: WJ
              })
            })]
          }), (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:oreBuyerExpEach")
            }), (0, HJ.jsxs)("dd", {
              className: "GreenvilleOreExp",
              children: ["+", PJ]
            })]
          })]
        }), iJ && (0, HJ.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: eJ("greenvilleGame:oreBuyerLegendary")
        }), hJ && (0, HJ.jsxs)(HJ.Fragment, {
          children: [(0, HJ.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: eJ("greenvilleGame:oreBuyerLocked", {
              level: xJ
            })
          }), (0, HJ.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: eJ("greenvilleGame:oreBuyerTip")
          })]
        }), (0, HJ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, HJ.jsxs)(WZ.o, {
            disabled: 0 === FJ,
            onClick: () => {
              cJ.sell(nJ)
            },
            children: [FJ > 0 && eJ("greenvilleGame:oreBuyerSell", {
              count: FJ
            }), 0 === FJ && eJ("greenvilleGame:oreBuyerSellNone")]
          }), (0, HJ.jsx)(WZ.e, {
            disabled: !SJ,
            onClick: () => {
              cJ.sell(null)
            },
            children: eJ("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Fc(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, LJ.h)(ec, ZJ.getView()),
        {
          t: eJ
        } = (0, bJ.y)();
      return 0 === cJ.lines.length ? null : (0, HJ.jsxs)(RZ, {
        open: cJ.open,
        onDismiss: ZJ.dismiss,
        title: eJ("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, HJ.jsx)(lZ, {
          children: (0, HJ.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: eJ("greenvilleGame:oreBuyerLevel", {
              level: cJ.level
            })
          })
        }),
        status: {
          speaker: eJ("greenvilleGame:oreBuyerName"),
          line: eJ("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, HJ.jsx)(tZ, {
          roomy: !0,
          children: cJ.lines.map(((JJ, sJ) => {
            const [nJ, WJ, PJ, xJ, FJ, iJ] = JJ;
            return (0, HJ.jsxs)(gZ, {
              icon: (0, HJ.jsx)(Pc, {
                line: JJ
              }),
              name: (0, HJ.jsx)(hZ, {
                item: nJ
              }),
              selected: sJ === cJ.selected,
              locked: xJ > cJ.level && 0 === FJ,
              className: qJ()("GreenvilleOreTile", {
                Legendary: iJ
              }),
              onSelect: () => {
                ZJ.select(sJ)
              },
              children: [(0, HJ.jsx)(Wc, {
                line: JJ,
                level: cJ.level
              }), (0, HJ.jsxs)("span", {
                className: "GreenvilleOrePrice",
                children: [(0, HJ.jsx)(OZ, {
                  amount: WJ,
                  inTile: !0
                }), (0, HJ.jsx)("span", {
                  className: "GreenvilleOreExp",
                  children: eJ("greenvilleGame:boardExpGain", {
                    exp: PJ
                  })
                })]
              })]
            }, nJ)
          }))
        }), (0, HJ.jsx)(xc, {
          view: cJ,
          controller: ZJ
        })]
      })
    }
    const ic = {
      kind: "greet"
    };

    function hc(JJ) {
      return JJ.every((JJ => {
        let [, , ZJ, cJ] = JJ;
        return cJ >= ZJ
      }))
    }

    function Sc(JJ) {
      let [ZJ, cJ, eJ, sJ, nJ, WJ] = JJ;
      return {
        slot: ZJ,
        nameKey: cJ,
        needs: eJ,
        exp: sJ,
        gold: nJ,
        Ei: WJ,
        ready: hc(eJ)
      }
    }

    function Rc(JJ, ZJ) {
      let [, , cJ, eJ] = JJ;
      return ZJ ? cJ : cJ - eJ
    }

    function Cc(JJ, ZJ) {
      let [cJ, eJ] = JJ;
      return cJ === ZJ.item && null !== eJ === ZJ.golden
    }

    function tc(JJ, ZJ) {
      return (ZJ.golden ? JJ.goldenLines : JJ.sellLines).find((JJ => Cc(JJ, ZJ)))
    }

    function gc(JJ, ZJ) {
      return "sell" === ZJ.action ? jc(function(JJ, ZJ, cJ) {
        const eJ = JJ => {
          if (null !== ZJ && !Cc(JJ, ZJ)) return JJ;
          const [eJ, sJ, nJ, WJ, PJ] = JJ;
          return [eJ, sJ, nJ - Rc(JJ, cJ), cJ ? 0 : WJ, PJ]
        };
        return {
          ...JJ,
          sellLines: JJ.sellLines.map(eJ),
          goldenLines: pc(JJ.goldenLines.map(eJ))
        }
      }(JJ, ZJ.kind, ZJ.all)) : "accept" === ZJ.action ? function(JJ, ZJ) {
        var cJ;
        const {
          needs: eJ
        } = JJ.orders[ZJ], sJ = JJ => {
          const [ZJ, cJ, sJ, nJ, WJ] = JJ, PJ = qc(eJ, JJ);
          return PJ ? [ZJ, cJ, sJ, Math.min(sJ, nJ + PJ[2]), WJ] : JJ
        };
        return {
          ...JJ,
          tracked: null !== (cJ = JJ.tracked) && void 0 !== cJ ? cJ : ZJ,
          orders: JJ.orders.map((JJ => JJ.slot === ZJ ? {
            ...JJ,
            Ei: !0
          } : JJ)),
          sellLines: JJ.sellLines.map(sJ),
          goldenLines: JJ.goldenLines.map(sJ)
        }
      }(JJ, ZJ.slot) : "track" === ZJ.action ? {
        ...JJ,
        tracked: ZJ.slot
      } : jc(function(JJ, ZJ) {
        const {
          needs: cJ
        } = JJ.orders[ZJ], eJ = JJ => {
          const [ZJ, eJ, sJ, nJ, WJ] = JJ, PJ = qc(cJ, JJ);
          return PJ ? [ZJ, eJ, sJ - PJ[2], nJ - PJ[2], WJ] : JJ
        };
        return {
          ...JJ,
          sellLines: JJ.sellLines.map(eJ),
          goldenLines: pc(JJ.goldenLines.map(eJ)),
          delivering: [...JJ.delivering, ZJ]
        }
      }(JJ, ZJ.slot))
    }

    function pc(JJ) {
      return JJ.filter((JJ => {
        let [, , ZJ] = JJ;
        return ZJ > 0
      }))
    }

    function qc(JJ, ZJ) {
      let [cJ, eJ] = ZJ;
      return JJ.find((JJ => {
        let [ZJ, sJ] = JJ;
        return ZJ === cJ && sJ === eJ
      }))
    }

    function jc(JJ) {
      const ZJ = (ZJ, cJ) => {
          const eJ = (null === cJ ? JJ.sellLines : JJ.goldenLines).find((JJ => {
            let [cJ] = JJ;
            return cJ === ZJ
          }));
          return eJ ? eJ[2] : 0
        },
        cJ = JJ.orders.map((cJ => {
          if (JJ.delivering.includes(cJ.slot)) return cJ;
          const eJ = cJ.needs.map((JJ => {
            let [cJ, eJ, sJ] = JJ;
            return [cJ, eJ, sJ, ZJ(cJ, eJ)]
          }));
          return {
            ...cJ,
            needs: eJ,
            ready: hc(eJ)
          }
        }));
      return {
        ...JJ,
        orders: cJ
      }
    }

    function Ic(JJ) {
      let [, , , ZJ, cJ] = JJ;
      return [...ZJ, ...cJ].reduce(((JJ, ZJ) => {
        let [, , cJ] = ZJ;
        return JJ + cJ
      }), 0)
    }
    const wc = "greenvilleFarmBoardView",
      Lc = "greenvilleFarmTrackerView",
      Ac = {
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
        line: ic
      };
    class bc extends ZZ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        super(Ac, JJ, cJ), this.publishTracker = ZJ, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = ic, this.selectTab = JJ => {
          this.tab = JJ, this.set(this.getBoardView())
        }, this.selectOrder = JJ => {
          this.selectedOrder = JJ, this.set(this.getBoardView())
        }, this.selectProduce = JJ => {
          this.selectedProduce = JJ, this.set(this.getBoardView())
        }, this.accept = JJ => {
          this.getView().orders[JJ].Ei || this.queue({
            action: "accept",
            slot: JJ
          })
        }, this.track = JJ => {
          const ZJ = this.getView();
          ZJ.tracked !== JJ && ZJ.orders[JJ].Ei && this.queue({
            action: "track",
            slot: JJ
          })
        }, this.deliver = JJ => {
          const ZJ = this.getView(),
            cJ = ZJ.orders[JJ];
          cJ.Ei && cJ.ready && !ZJ.delivering.includes(JJ) && this.queue({
            action: "deliver",
            slot: JJ
          })
        }, this.sell = (JJ, ZJ) => {
          this.queueSale({
            item: JJ,
            golden: ZJ
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new oJ(sJ, (JJ => {
          eJ(function(JJ) {
            return "sell" !== JJ.action ? `${nJ}${JJ.action} ${JJ.slot}` : JJ.all ? `${nJ}sellAll` : null === JJ.kind ? `${nJ}sell` : `${nJ}${JJ.kind.golden?"sellGolden":"sell"} ${JJ.kind.item}`
          }(JJ))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      yh(JJ) {
        if ("open" === JJ[0]) {
          const cJ = JJ[7],
            eJ = cJ ? this.commands.takeAnswer() : null,
            sJ = !this.getView().open;
          if (cJ && sJ) return;
          const nJ = this.board;
          if (this.board = JJ, sJ) this.onReopened();
          else if (null !== eJ) {
            var ZJ;
            this.line = null !== (ZJ = function(JJ, ZJ, cJ) {
              const eJ = cJ[6] - ZJ[6];
              if (eJ <= 0) return null;
              if ("deliver" === JJ.action) return {
                kind: "delivered",
                nameKey: ZJ[1][JJ.slot][1],
                gold: eJ
              };
              const sJ = Ic(ZJ) - Ic(cJ);
              return "sell" === JJ.action && sJ > 0 ? {
                kind: "sold",
                count: sJ,
                gold: eJ
              } : null
            }(eJ, nJ, JJ)) && void 0 !== ZJ ? ZJ : this.line
          }
          this.show(this.settleView())
        } else "close" === JJ[0] ? this.close() : (this.tracker = null === JJ[1] ? null : Sc(JJ[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = ic;
        const JJ = this.toView(this.board).orders.find((JJ => JJ.Ei && JJ.ready));
        JJ && (this.tab = "orders", this.selectedOrder = JJ.slot)
      }
      queueSale(JJ, ZJ) {
        const {
          sellLines: cJ,
          goldenLines: eJ
        } = this.getView();
        [...cJ, ...eJ].some((cJ => Rc(cJ, ZJ) > 0 && (null === JJ || Cc(cJ, JJ)))) && this.queue({
          action: "sell",
          kind: JJ,
          all: ZJ
        })
      }
      toView(JJ) {
        let [, ZJ, cJ, eJ, sJ, nJ] = JJ;
        return {
          open: !0,
          orders: ZJ.map(Sc),
          tracked: cJ,
          sellLines: eJ,
          goldenLines: sJ,
          level: nJ,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let JJ = this.toView(this.board);
        for (const ZJ of this.commands.getPending()) JJ = gc(JJ, ZJ);
        return {
          ...JJ,
          selectedProduce: this.pickProduce(JJ)
        }
      }
      settleView() {
        const JJ = this.getBoardView();
        return this.commands.Yh() && (this.selectedProduce = JJ.selectedProduce), JJ
      }
      pickProduce(JJ) {
        var ZJ, cJ;
        const eJ = this.selectedProduce;
        if (eJ && tc(JJ, eJ)) return eJ;
        if (eJ) return {
          item: eJ.item,
          golden: !1
        };
        const [sJ, nJ] = null !== (ZJ = null !== (cJ = JJ.goldenLines[0]) && void 0 !== cJ ? cJ : JJ.sellLines.find((JJ => {
          let [, , ZJ] = JJ;
          return ZJ > 0
        }))) && void 0 !== ZJ ? ZJ : JJ.sellLines[0];
        return {
          item: sJ,
          golden: null !== nJ
        }
      }
      queue(JJ) {
        this.commands.push(JJ), this.set(this.getBoardView())
      }
    }
    var Ec = cJ(1418);

    function Hc() {
      const JJ = (0, xJ.useRef)(null);
      return (0, Ec.b)(JJ), (0, HJ.jsx)("span", {
        ref: JJ,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function ac(JJ) {
      let {
        item: ZJ,
        golden: cJ
      } = JJ;
      return (0, HJ.jsx)("span", {
        className: qJ()("GreenvilleFarmProduce", {
          Golden: cJ
        }),
        children: (0, HJ.jsx)(SZ, {
          item: ZJ
        })
      })
    }

    function vc(JJ) {
      let {
        item: ZJ,
        goldenNameKey: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return null !== cJ ? (0, HJ.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: eJ(cJ)
      }) : (0, HJ.jsx)(hZ, {
        item: ZJ
      })
    }
    const zc = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function Qc(JJ, ZJ) {
      return JJ.Ei ? JJ.ready ? "Ready" : ZJ ? "Tracking" : "Accepted" : "New"
    }

    function Vc(JJ) {
      return JJ.needs.some((JJ => {
        let [, ZJ] = JJ;
        return null !== ZJ
      }))
    }

    function Gc(JJ) {
      let {
        order: ZJ
      } = JJ;
      const [cJ, eJ] = ZJ.needs[0];
      return (0, HJ.jsx)(ac, {
        item: cJ,
        golden: null !== eJ
      })
    }

    function kc(JJ) {
      let {
        state: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)();
      return (0, HJ.jsx)("span", {
        className: qJ()("GreenvilleBoardBadge GreenvilleFarmState", ZJ),
        children: cJ(zc[ZJ])
      })
    }

    function dc(JJ) {
      let {
        needs: ZJ
      } = JJ;
      return (0, HJ.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: ZJ.map((JJ => {
          let [ZJ, cJ, eJ, sJ] = JJ;
          const nJ = sJ >= eJ;
          return (0, HJ.jsxs)("span", {
            className: qJ()("GreenvilleFarmNeed", {
              Met: nJ,
              Golden: null !== cJ
            }),
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, HJ.jsx)(ac, {
                item: ZJ,
                golden: null !== cJ
              })
            }), (0, HJ.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, HJ.jsx)(vc, {
                item: ZJ,
                goldenNameKey: cJ
              })
            }), (0, HJ.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [nJ && "\u2713 ", Math.min(sJ, eJ), "/", eJ]
            })]
          }, `${ZJ}|${cJ}`)
        }))
      })
    }

    function Mc(JJ) {
      let {
        order: ZJ,
        inTile: cJ = !1
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, HJ.jsx)(OZ, {
          amount: ZJ.gold,
          inTile: cJ
        }), (0, HJ.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: eJ("greenvilleGame:boardExpGain", {
            exp: ZJ.exp
          })
        })]
      })
    }

    function Yc(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), sJ = ZJ.orders[ZJ.selectedOrder], {
        slot: nJ,
        nameKey: WJ,
        needs: PJ,
        Ei: xJ,
        ready: FJ
      } = sJ, iJ = nJ === ZJ.tracked, hJ = NZ(nJ, xJ, cJ.accept), SJ = PJ.reduce(((JJ, ZJ) => {
        let [, , cJ, eJ] = ZJ;
        return JJ + Math.max(0, cJ - eJ)
      }), 0);
      return (0, HJ.jsxs)(pZ, {
        icon: (0, HJ.jsx)(Gc, {
          order: sJ
        }),
        name: eJ(WJ),
        badges: (0, HJ.jsxs)(HJ.Fragment, {
          children: [(0, HJ.jsx)(kc, {
            state: Qc(sJ, iJ)
          }), Vc(sJ) && (0, HJ.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: eJ("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, HJ.jsx)(dc, {
          needs: PJ
        }), (0, HJ.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:farmBoardReward")
            }), (0, HJ.jsx)("dd", {
              children: (0, HJ.jsx)(Mc, {
                order: sJ
              })
            })]
          })
        }), (0, HJ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!xJ && (0, HJ.jsx)(WZ.e, {
            onClick: hJ,
            children: eJ("greenvilleGame:farmOrderAccept")
          }), xJ && iJ && (0, HJ.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, HJ.jsx)(nZ.e, {
              name: "crosshairs"
            }), eJ("greenvilleGame:farmOrderTracking")]
          }), xJ && !iJ && (0, HJ.jsx)(WZ.X, {
            onClick: () => {
              cJ.track(nJ)
            },
            children: eJ("greenvilleGame:farmOrderTrack")
          }), xJ && (0, HJ.jsx)(WZ.o, {
            disabled: !FJ,
            loading: ZJ.delivering.includes(nJ),
            onClick: () => {
              cJ.deliver(nJ)
            },
            children: eJ("greenvilleGame:farmOrderDeliver")
          }), xJ && !FJ && (0, HJ.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: eJ("greenvilleGame:farmBoardMissing", {
              count: SJ
            })
          })]
        })]
      })
    }

    function uc(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [(0, HJ.jsx)(tZ, {
          roomy: !0,
          children: ZJ.orders.map((JJ => (0, HJ.jsxs)(gZ, {
            icon: (0, HJ.jsx)(Gc, {
              order: JJ
            }),
            name: eJ(JJ.nameKey),
            selected: JJ.slot === ZJ.selectedOrder,
            className: qJ()("GreenvilleFarmBasket", {
              WantsGolden: Vc(JJ)
            }),
            onSelect: () => {
              cJ.selectOrder(JJ.slot)
            },
            children: [(0, HJ.jsx)(kc, {
              state: Qc(JJ, JJ.slot === ZJ.tracked)
            }), (0, HJ.jsx)(dc, {
              needs: JJ.needs
            }), (0, HJ.jsx)(Mc, {
              order: JJ,
              inTile: !0
            })]
          }, JJ.slot)))
        }), (0, HJ.jsx)(Yc, {
          view: ZJ,
          controller: cJ
        })]
      })
    }

    function Oc(JJ) {
      let {
        line: ZJ,
        selected: cJ,
        onSelect: eJ
      } = JJ;
      const [sJ, nJ, WJ, , PJ] = ZJ, xJ = null !== nJ;
      return (0, HJ.jsxs)(gZ, {
        icon: (0, HJ.jsx)(ac, {
          item: sJ,
          golden: xJ
        }),
        name: (0, HJ.jsx)(vc, {
          item: sJ,
          goldenNameKey: nJ
        }),
        selected: cJ,
        className: qJ()("GreenvilleFarmCrate", {
          Golden: xJ,
          Empty: 0 === WJ
        }),
        onSelect: eJ,
        children: [xJ && (0, HJ.jsx)(Hc, {}), WJ > 0 && (0, HJ.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", WJ]
        }), (0, HJ.jsx)(OZ, {
          amount: PJ,
          inTile: !0
        })]
      })
    }

    function Kc(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), sJ = [...ZJ.sellLines, ...ZJ.goldenLines], nJ = sJ.some((JJ => Rc(JJ, !1) > 0)), WJ = sJ.some((JJ => Rc(JJ, !0) > 0));
      return (0, HJ.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, HJ.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: eJ("greenvilleGame:farmBoardPrices")
        }), (0, HJ.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, HJ.jsx)(WZ.e, {
            disabled: !nJ,
            onClick: cJ.sellSpare,
            children: eJ("greenvilleGame:farmStallSellSurplus")
          }), (0, HJ.jsx)(WZ.Q, {
            disabled: !WJ,
            onClick: cJ.sellAll,
            children: eJ("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function lc(JJ) {
      let {
        line: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), [sJ, nJ, WJ, PJ, xJ] = ZJ, FJ = null !== nJ, iJ = Rc(ZJ, !1);
      return (0, HJ.jsxs)(pZ, {
        icon: (0, HJ.jsx)(ac, {
          item: sJ,
          golden: FJ
        }),
        name: (0, HJ.jsx)(vc, {
          item: sJ,
          goldenNameKey: nJ
        }),
        badges: FJ && (0, HJ.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: eJ("greenvilleGame:farmBoardGolden")
        }),
        children: [FJ && (0, HJ.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: eJ("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, HJ.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:boardYouHave")
            }), (0, HJ.jsx)("dd", {
              children: WJ
            })]
          }), PJ > 0 && (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:farmBoardKept")
            }), (0, HJ.jsx)("dd", {
              children: PJ
            })]
          }), (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:farmBoardSpare")
            }), (0, HJ.jsx)("dd", {
              children: iJ
            })]
          }), (0, HJ.jsxs)("div", {
            children: [(0, HJ.jsx)("dt", {
              children: eJ("greenvilleGame:farmBoardPriceEach")
            }), (0, HJ.jsx)("dd", {
              children: (0, HJ.jsx)(OZ, {
                amount: xJ
              })
            })]
          })]
        }), (0, HJ.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [iJ > 0 && (0, HJ.jsx)(WZ.o, {
            onClick: () => {
              cJ.sell(sJ, FJ)
            },
            children: eJ("greenvilleGame:farmBoardSell", {
              count: iJ
            })
          }), 0 === WJ && (0, HJ.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: eJ("greenvilleGame:farmStallNothing")
          }), WJ > 0 && 0 === iJ && (0, HJ.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: eJ("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Nc(JJ) {
      let {
        view: ZJ,
        produce: cJ,
        controller: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, bJ.y)(), nJ = JJ => {
        const [ZJ, sJ] = JJ;
        return (0, HJ.jsx)(Oc, {
          line: JJ,
          selected: Cc(JJ, cJ),
          onSelect: () => {
            eJ.selectProduce({
              item: ZJ,
              golden: null !== sJ
            })
          }
        }, `${ZJ}|${null!==sJ}`)
      };
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [(0, HJ.jsxs)(tZ, {
          children: [(0, HJ.jsx)(Kc, {
            view: ZJ,
            controller: eJ
          }), ZJ.goldenLines.length > 0 && (0, HJ.jsxs)(HJ.Fragment, {
            children: [(0, HJ.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: sJ("greenvilleGame:farmBoardGoldenCrops")
            }), ZJ.goldenLines.map(nJ), (0, HJ.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), ZJ.sellLines.map(nJ)]
        }), (0, HJ.jsx)(lc, {
          line: tc(ZJ, cJ),
          controller: eJ
        })]
      })
    }

    function yc(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, LJ.h)(wc, ZJ.getView()),
        {
          t: eJ
        } = (0, bJ.y)(),
        sJ = function(JJ) {
          const {
            t: ZJ
          } = (0, bJ.y)();
          return "delivered" === JJ.kind ? ZJ("greenvilleGame:tillieDelivered", {
            order: ZJ(JJ.nameKey),
            gold: JJ.gold
          }) : "sold" === JJ.kind ? ZJ("greenvilleGame:tillieSold", {
            count: JJ.count,
            gold: JJ.gold
          }) : ZJ("greenvilleGame:tillieGreet")
        }(cJ.line),
        nJ = cJ.selectedProduce;
      if (null === nJ) return null;
      const WJ = function(JJ) {
        return JJ.orders.filter((JJ => JJ.Ei && JJ.ready)).length
      }(cJ);
      return (0, HJ.jsxs)(RZ, {
        open: cJ.open,
        onDismiss: ZJ.dismiss,
        title: eJ("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, HJ.jsx)(lZ, {
          children: (0, HJ.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: eJ("greenvilleGame:farmBoardLevel", {
              level: cJ.level
            })
          })
        }),
        tabs: (0, HJ.jsx)(CZ, {
          tabs: [{
            id: "orders",
            label: eJ("greenvilleGame:farmBoardOrdersTab"),
            badge: WJ > 0 && (0, HJ.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: eJ("greenvilleGame:farmBoardReadyCount", {
                count: WJ
              })
            })
          }, {
            id: "stall",
            label: eJ("greenvilleGame:farmBoardStallTab")
          }],
          selected: cJ.tab,
          onSelect: ZJ.selectTab
        }),
        status: {
          speaker: eJ("greenvilleGame:farmTillieName"),
          line: sJ
        },
        children: ["orders" === cJ.tab && (0, HJ.jsx)(uc, {
          view: cJ,
          controller: ZJ
        }), "stall" === cJ.tab && (0, HJ.jsx)(Nc, {
          view: cJ,
          produce: nJ,
          controller: ZJ
        })]
      })
    }
    var Dc = cJ(39983);

    function Bc(JJ) {
      let {
        controller: ZJ
      } = JJ;
      (0, LJ.h)(Lc, null);
      const {
        t: cJ
      } = (0, bJ.y)(), eJ = ZJ.getTracker();
      return null === eJ ? null : (0, HJ.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, HJ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: cJ(eJ.nameKey)
        }), (0, HJ.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: eJ.needs.map((JJ => {
            let [ZJ, eJ, sJ, nJ] = JJ;
            return (0, HJ.jsxs)("li", {
              className: qJ()("GreenvilleTrackerRow", {
                Done: nJ >= sJ,
                Golden: null !== eJ
              }),
              children: [(0, HJ.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, HJ.jsx)(wJ.b, {
                  itemName: ZJ,
                  amount: 0
                })
              }), (0, HJ.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === eJ ? (0, Dc.h)(cJ, ZJ) : cJ(eJ)
              }), (0, HJ.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(nJ, sJ), "/", sJ]
              })]
            }, `${ZJ}|${eJ}`)
          }))
        }), eJ.ready && (0, HJ.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: cJ("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const rc = "greenvillePlaceView",
      mc = "greenvilleMoodView";
    class fc {
      constructor(JJ, ZJ) {
        this.publishPlace = JJ, this.publishMood = ZJ, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      yh(JJ) {
        const ZJ = performance.now();
        switch (JJ[0]) {
          case "hudMood": {
            const [, cJ, eJ, sJ, nJ, WJ, PJ] = JJ;
            return this.mood = {
              energy: cJ,
              earningsPercent: eJ,
              breakEvenEnergy: sJ,
              restedEndsAt: nJ > 0 ? ZJ + nJ : 0,
              adBoosted: WJ,
              luckPercent: PJ
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [ZJ, cJ, eJ] = JJ;
            this.place = {
              kind: ZJ,
              place: cJ,
              levels: eJ
            };
            break
          }
          case "hudJob": {
            const [ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ] = JJ;
            this.place = {
              kind: ZJ,
              place: cJ,
              job: eJ,
              level: sJ,
              expInto: nJ,
              expNeeded: WJ,
              status: null === PJ ? null : Xc(PJ),
              next: null === xJ ? null : {
                item: xJ[0],
                nameKey: xJ[1],
                level: xJ[2]
              },
              stats: FJ.map((JJ => {
                let [ZJ, cJ, eJ, sJ] = JJ;
                return {
                  stat: ZJ,
                  value: cJ,
                  max: eJ,
                  boosted: sJ
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ] = JJ;
            this.place = {
              kind: cJ,
              houseName: eJ,
              ownerName: sJ,
              isOwner: nJ,
              visitorsAllowed: WJ,
              pvp: PJ,
              parkour: xJ,
              runStartedAt: FJ < 0 ? null : this.getRunStart(ZJ - FJ),
              bestTimes: iJ.map((JJ => {
                let [ZJ, cJ] = JJ;
                return {
                  playerName: ZJ,
                  seconds: cJ
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [ZJ, cJ, eJ] = JJ;
            this.place = {
              kind: ZJ,
              eliminations: cJ,
              wins: eJ
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(JJ) {
        var ZJ;
        const cJ = "hudHome" === (null === (ZJ = this.place) || void 0 === ZJ ? void 0 : ZJ.kind) ? this.place.runStartedAt : null;
        return null !== cJ && Math.abs(cJ - JJ) < 500 ? cJ : JJ
      }
    }

    function Xc(JJ) {
      switch (JJ[0]) {
        case "hudTier":
          return {
            kind: JJ[0], tierKey: JJ[1], locked: JJ[2]
          };
        case "hudBay":
          return {
            kind: JJ[0], materialKey: JJ[1], objectKey: JJ[2], percent: JJ[3]
          };
        case "hudBayEmpty":
          return {
            kind: JJ[0]
          };
        case "hudFarmTier":
          return {
            kind: JJ[0], goldenPercent: JJ[1]
          }
      }
    }
    var Uc = cJ(4731),
      Tc = cJ(1294),
      oc = cJ(186);
    const Je = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"c":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Ze = oc.h.kh,
      ce = 1e3 * Ze,
      ee = Ze,
      se = ee + 2 * Ze,
      ne = 4 * se + ee;

    function We(JJ, ZJ, cJ) {
      return ZJ >= JJ.x0 && ZJ <= JJ.x1 && cJ >= JJ.z0 && cJ <= JJ.z1
    }
    const Pe = Je.c,
      xe = Object.fromEntries(Object.entries(Je.b).map((JJ => {
        let [ZJ, {
          name: cJ
        }] = JJ;
        return [ZJ, cJ]
      })));

    function Fe(JJ, ZJ) {
      return [ce + ee + JJ * se, ce + ee + ZJ * se]
    }

    function ie() {
      const JJ = [];
      Pe.forEach(((ZJ, cJ) => {
        ZJ.forEach(((ZJ, eJ) => {
          if ("residential" !== ZJ.kind) return;
          const [sJ, nJ] = Fe(eJ, cJ);
          for (const [cJ, WJ, PJ] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) JJ.push({
            chunk: [sJ / Ze + cJ, 0, nJ / Ze + WJ],
            facing: PJ,
            neighbourhood: ZJ.name
          })
        }))
      }));
      const ZJ = ce + ne / 2,
        cJ = JJ => {
          let {
            chunk: cJ
          } = JJ;
          return Math.hypot(cJ[0] * Ze + Ze / 2 - ZJ, cJ[2] * Ze + Ze / 2 - ZJ)
        };
      return JJ.sort(((JJ, ZJ) => cJ(JJ) - cJ(ZJ)))
    }
    const he = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Se = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Re(JJ, ZJ) {
      switch (ZJ) {
        case "quarry":
          return xe.quarry;
        case "demolitionYard":
          return xe.industry;
        case "marketStreet":
          return xe.market;
        case "farm":
          return xe.farm;
        case "lumberMill":
          return xe.lumberMill;
        case "supermarket":
          return JJ("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return JJ(`greenvilleGame:${ZJ}`)
      }
    }

    function Ce(JJ) {
      let {
        controller: ZJ,
        children: cJ
      } = JJ;
      (0, LJ.h)(rc, null);
      const [eJ, sJ] = (0, xJ.useState)(null);
      (0, Uc.j)(eJ, ".RightElements");
      const nJ = ZJ.getPlace();
      return (0, HJ.jsx)(IJ.g, {
        placement: "topRight",
        children: (0, HJ.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, HJ.jsxs)("div", {
            ref: sJ,
            className: "GreenvilleHudColumnStack",
            children: [cJ, "hudTown" === (null === nJ || void 0 === nJ ? void 0 : nJ.kind) && (0, HJ.jsx)(ge, {
              levels: nJ.levels
            }), "hudJob" === (null === nJ || void 0 === nJ ? void 0 : nJ.kind) && (0, HJ.jsx)(pe, {
              job: nJ
            }), "hudHome" === (null === nJ || void 0 === nJ ? void 0 : nJ.kind) && nJ.bestTimes.length > 0 && (0, HJ.jsx)(qe, {
              home: nJ
            }), "hudSpleef" === (null === nJ || void 0 === nJ ? void 0 : nJ.kind) && (0, HJ.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, HJ.jsx)(te, {
                rows: [
                  ["greenvilleGame:spleefEliminations", nJ.eliminations],
                  ["greenvilleGame:spleefWins", nJ.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function te(JJ) {
      let {
        rows: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)();
      return (0, HJ.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: ZJ.map((JJ => {
          let [ZJ, eJ] = JJ;
          return (0, HJ.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: cJ(ZJ)
            }), (0, HJ.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, OJ.g)(eJ)
            })]
          }, ZJ)
        }))
      })
    }

    function ge(JJ) {
      let {
        levels: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, HJ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: cJ("greenvilleGame:jobs")
        }), (0, HJ.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: WJ.map(((JJ, eJ) => {
            const sJ = ZJ[eJ];
            return (0, HJ.jsxs)("li", {
              className: qJ()("GreenvilleJobsStripJob", {
                Max: sJ >= 50
              }),
              "aria-label": cJ("greenvilleGame:jobLevel", {
                job: cJ(`greenvilleGame:${JJ}`),
                level: sJ
              }),
              children: [(0, HJ.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, HJ.jsx)(wJ.b, {
                  itemName: he[JJ],
                  amount: 0
                })
              }), (0, HJ.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: cJ("greenvilleGame:levelShort", {
                  level: sJ
                })
              })]
            }, JJ)
          }))
        })]
      })
    }

    function pe(JJ) {
      let {
        job: {
          stats: ZJ,
          next: cJ
        }
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [ZJ.length > 0 && (0, HJ.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, HJ.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: ZJ.map((JJ => {
              let {
                stat: ZJ,
                value: cJ,
                max: sJ,
                boosted: nJ
              } = JJ;
              return (0, HJ.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, HJ.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: eJ(Se[ZJ])
                }), (0, HJ.jsxs)("span", {
                  className: qJ()("GreenvilleTrackerValue", {
                    Boosted: nJ
                  }),
                  children: [(0, OJ.g)(cJ), null !== sJ && `/${(0,OJ.g)(sJ)}`]
                })]
              }, ZJ)
            }))
          })
        }), null !== cJ && (0, HJ.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, HJ.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: eJ("greenvilleGame:nextUnlock")
          }), (0, HJ.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, HJ.jsx)(wJ.b, {
                itemName: cJ.item,
                amount: 0
              })
            }), (0, HJ.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, HJ.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: eJ(cJ.nameKey)
              }), (0, HJ.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: eJ("greenvilleGame:unlockAtLevel", {
                  level: cJ.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function qe(JJ) {
      let {
        home: ZJ
      } = JJ;
      const {
        t: cJ,
        selectedLanguage: eJ
      } = (0, bJ.y)(), sJ = (0, uZ.g)("hiddenPlayerNames");
      return (0, HJ.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, HJ.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, HJ.jsx)(nZ.e, {
            name: "trophy"
          }), cJ("greenvilleGame:parkourBestTimes")]
        }), (0, HJ.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: ZJ.bestTimes.slice(0, 3).map(((JJ, ZJ) => {
            let {
              playerName: nJ,
              seconds: WJ
            } = JJ;
            return (0, HJ.jsxs)("li", {
              className: qJ()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === ZJ
              }),
              children: [(0, HJ.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: ZJ + 1
              }), (0, HJ.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Tc.f)(nJ, sJ)
              }), (0, HJ.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: cJ("greenvilleGame:parkourTime", {
                  seconds: WJ.toLocaleString(eJ.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${ZJ}|${nJ}`)
          }))
        })]
      })
    }
    const je = "greenvilleLevelUpsView";
    class Ie {
      constructor(JJ) {
        this.publishReveals = JJ, this.reveals = [], this.token = 0, this.celebrate = (JJ, ZJ) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: JJ,
            gold: ZJ,
            token: ++this.token
          }])
        }, this.revealed = JJ => {
          this.setReveals(this.reveals.filter((ZJ => ZJ.token !== JJ)))
        }
      }
      getReveals() {
        return this.reveals
      }
      yh(JJ) {
        const [ZJ, cJ, eJ] = JJ;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: ZJ,
          level: cJ,
          unlocks: eJ.map((JJ => {
            let [ZJ, cJ, eJ] = JJ;
            return {
              item: ZJ,
              nameKey: cJ,
              level: eJ
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(JJ) {
        this.reveals = JJ, this.publishReveals(JJ)
      }
    }
    const we = [{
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
      Le = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Ae = Array.from({
        length: 16
      }, ((JJ, ZJ) => ({
        "--angle": 360 * ZJ / 16 + ZJ % 3 * 7 + "deg",
        "--distance": 5 + ZJ % 4 * 1.2 + "rem",
        "--delay": ZJ % 5 * 30 + "ms"
      })));

    function be(JJ) {
      let {
        controller: ZJ
      } = JJ;
      (0, LJ.h)(je, null);
      const cJ = ZJ.getReveals();
      return 0 === cJ.length ? null : (0, uJ.createPortal)((0, HJ.jsx)(Ee, {
        reveal: cJ[0],
        onDone: ZJ.revealed
      }, cJ[0].token), document.body)
    }

    function Ee(JJ) {
      let {
        reveal: ZJ,
        onDone: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), sJ = (0, xJ.useRef)(null), nJ = "levelUp" === ZJ.kind ? ZJ.unlocks : [], WJ = 0 === nJ.length ? 2600 : 4200;
      return (0, xJ.useLayoutEffect)((() => {
        const JJ = document.querySelector(".GreenvilleTopBar");
        JJ && sJ.current.style.setProperty("--top-bar-bottom", `${JJ.getBoundingClientRect().bottom}px`)
      }), []), (0, xJ.useEffect)((() => {
        const JJ = sJ.current.animate(we, {
          duration: WJ,
          fill: "both"
        });
        return JJ.onfinish = () => {
          cJ(ZJ.token)
        }, () => {
          JJ.onfinish = null, JJ.cancel()
        }
      }), [ZJ, WJ, cJ]), (0, HJ.jsxs)("div", {
        ref: sJ,
        className: qJ()("GreenvilleLevelUpReveal", {
          Plain: 0 === nJ.length
        }),
        style: {
          "--reveal-ms": `${WJ}ms`,
          "--unlock-count": nJ.length
        },
        role: "status",
        children: [nJ.length > 0 && (0, HJ.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, HJ.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, HJ.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, HJ.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, HJ.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Ae.map(((JJ, ZJ) => (0, HJ.jsx)("span", {
                style: JJ
              }, ZJ)))
            }), (0, HJ.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: nJ.map((JJ => (0, HJ.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, HJ.jsx)(wJ.b, {
                  itemName: JJ.item,
                  amount: 0
                })
              }, `${JJ.level}|${JJ.nameKey}`)))
            })]
          })
        }), (0, HJ.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === ZJ.kind && (0, HJ.jsx)(He, {
            levelUp: ZJ
          }), "celebration" === ZJ.kind && (0, HJ.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: eJ(Le[ZJ.celebration], {
              gold: (0, OJ.g)(ZJ.gold)
            })
          })]
        })]
      })
    }

    function He(JJ) {
      let {
        levelUp: {
          job: ZJ,
          level: cJ,
          unlocks: eJ
        }
      } = JJ;
      const {
        t: sJ
      } = (0, bJ.y)(), nJ = sJ(`greenvilleGame:${ZJ}`);
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [eJ.length > 0 && (0, HJ.jsxs)(HJ.Fragment, {
          children: [(0, HJ.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sJ("greenvilleGame:levelUpUnlockHeading", {
              job: nJ,
              level: 1 === eJ.length ? eJ[0].level : cJ
            })
          }), (0, HJ.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: eJ.map((JJ => (0, HJ.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: sJ(JJ.nameKey)
            }, `${JJ.level}|${JJ.nameKey}`)))
          })]
        }), 0 === eJ.length && (0, HJ.jsxs)(HJ.Fragment, {
          children: [(0, HJ.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sJ("greenvilleGame:levelUpHeading")
          }), (0, HJ.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: sJ("greenvilleGame:jobLevel", {
              job: nJ,
              level: cJ
            })
          })]
        })]
      })
    }
    const ae = "greenvilleMarketView";

    function ve(JJ) {
      return JJ.map((JJ => {
        let [ZJ, cJ, eJ, sJ, nJ, WJ] = JJ;
        return {
          key: `${ZJ}|${cJ}|${eJ}|${sJ}|${nJ}`,
          icon: ZJ,
          target: [cJ, eJ, sJ],
          item: nJ,
          label: WJ
        }
      }))
    }
    class ze {
      constructor(JJ) {
        this.ph = JJ, this.view = null
      }
      getView() {
        return this.view
      }
      yh(JJ) {
        const ZJ = performance.now();
        switch (JJ[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: ve(JJ[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [cJ, eJ, sJ, nJ] = JJ;
            this.view = {
              job: {
                kind: cJ,
                goods: eJ,
                tipEndsAt: nJ > 0 ? ZJ + nJ : 0
              },
              waypoints: ve(sJ)
            };
            break
          }
          case "marketDeliver": {
            const [cJ, eJ, sJ, nJ, WJ, PJ] = JJ;
            this.view = {
              job: {
                kind: cJ,
                parcelsLeft: eJ,
                delivered: sJ,
                gold: nJ,
                endsAt: ZJ + PJ
              },
              waypoints: ve(WJ)
            };
            break
          }
        }
        this.ph(this.view)
      }
    }
    var Qe = cJ(38197);
    const Ve = [{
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

    function Ge(JJ) {
      var ZJ;
      let {
        controller: cJ
      } = JJ;
      (0, LJ.h)(ae, null);
      const eJ = null === (ZJ = cJ.getView()) || void 0 === ZJ ? void 0 : ZJ.job;
      return "marketDeliver" !== (null === eJ || void 0 === eJ ? void 0 : eJ.kind) ? null : (0, HJ.jsx)(ke, {
        endsAt: eJ.endsAt,
        delivered: eJ.delivered
      })
    }

    function ke(JJ) {
      let {
        endsAt: ZJ,
        delivered: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), sJ = Math.max(0, Math.ceil((0, Qe.e)(ZJ))), nJ = (0, xJ.useRef)(null), WJ = (0, xJ.useRef)(null), PJ = (0, xJ.useRef)({
        endsAt: ZJ,
        delivered: cJ
      }), [FJ, iJ] = (0, xJ.useState)(null);
      (0, xJ.useLayoutEffect)((() => {
        const JJ = cJ > PJ.current.delivered ? Math.round((ZJ - PJ.current.endsAt) / 1e3) : 0;
        var eJ;
        (PJ.current = {
          endsAt: ZJ,
          delivered: cJ
        }, JJ <= 0) || (iJ((ZJ => {
          var cJ;
          return {
            seconds: JJ,
            token: (null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.token) && void 0 !== cJ ? cJ : 0) + 1
          }
        })), window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (eJ = WJ.current) || void 0 === eJ || eJ.cancel(), WJ.current = nJ.current.animate(Ve, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [ZJ, cJ]), (0, xJ.useEffect)((() => () => {
        var JJ;
        null === (JJ = WJ.current) || void 0 === JJ || JJ.cancel()
      }), []);
      const hJ = Math.floor(sJ / 60);
      return (0, HJ.jsxs)("div", {
        className: qJ()("GreenvilleMarketCountdown", {
          Urgent: sJ < 10
        }),
        role: "timer",
        children: [(0, HJ.jsxs)("div", {
          ref: nJ,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [hJ, ":", String(sJ % 60).padStart(2, "0")]
        }), null !== FJ && (0, HJ.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            iJ(null)
          },
          children: eJ("greenvilleGame:marketCountdownAdded", {
            seconds: FJ.seconds
          })
        }, FJ.token)]
      })
    }

    function de(JJ) {
      var ZJ;
      let {
        controller: cJ
      } = JJ;
      (0, LJ.h)(ae, null);
      const eJ = null === (ZJ = cJ.getView()) || void 0 === ZJ ? void 0 : ZJ.job;
      return eJ ? (0, HJ.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === eJ.kind && (0, HJ.jsx)(ue, {
          shift: eJ
        }), "marketDeliver" !== eJ.kind && (0, HJ.jsx)(Me, {
          task: eJ
        })]
      }) : null
    }

    function Me(JJ) {
      let {
        task: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)(), eJ = "marketPick" === ZJ.kind && ZJ.goods.every((JJ => {
        let [, ZJ] = JJ;
        return 0 === ZJ
      }));
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [(0, HJ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: cJ("marketPick" === ZJ.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, HJ.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: ZJ.goods.map((JJ => {
            let [ZJ, eJ, sJ] = JJ;
            return (0, HJ.jsxs)("li", {
              className: qJ()("GreenvilleTrackerRow", {
                Done: 0 === eJ
              }),
              children: [(0, HJ.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, HJ.jsx)(wJ.b, {
                  itemName: ZJ,
                  amount: 0
                })
              }), (0, HJ.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Dc.h)(cJ, ZJ)
              }), (0, HJ.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [sJ - eJ, "/", sJ]
              })]
            }, ZJ)
          }))
        }), eJ && (0, HJ.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: cJ("greenvilleGame:marketPanelReturn")
        }), !eJ && 0 !== ZJ.tipEndsAt && (0, HJ.jsx)(Ye, {
          endsAt: ZJ.tipEndsAt
        })]
      })
    }

    function Ye(JJ) {
      let {
        endsAt: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)(), eJ = Math.ceil((0, Qe.e)(ZJ));
      return eJ <= 0 ? null : (0, HJ.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: cJ("greenvilleGame:marketPanelTip", {
          seconds: eJ
        })
      })
    }

    function ue(JJ) {
      let {
        shift: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [(0, HJ.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: cJ("greenvilleGame:marketPanelDeliveries")
        }), (0, HJ.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, HJ.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: cJ("greenvilleGame:marketPanelParcels")
            }), (0, HJ.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ZJ.parcelsLeft
            })]
          }), (0, HJ.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: cJ("greenvilleGame:marketPanelDelivered")
            }), (0, HJ.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ZJ.delivered
            })]
          }), (0, HJ.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: cJ("greenvilleGame:marketPanelEarned")
            }), (0, HJ.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, HJ.jsx)(wJ.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, HJ.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, OJ.g)(ZJ.gold)
            })]
          })]
        }), 0 === ZJ.parcelsLeft && (0, HJ.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: cJ("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const Oe = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function Ke(JJ) {
      var ZJ;
      let {
        market: cJ,
        markers: eJ
      } = JJ;
      (0, LJ.h)(ae, null);
      const sJ = null === (ZJ = cJ.getView()) || void 0 === ZJ ? void 0 : ZJ.waypoints;
      return null !== sJ && void 0 !== sJ && sJ.length ? (0, HJ.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: sJ.map((JJ => (0, HJ.jsx)(le, {
          waypoint: JJ,
          bind: eJ.waypoints.bindMarker(JJ.key)
        }, JJ.key)))
      }) : null
    }

    function le(JJ) {
      let {
        waypoint: {
          icon: ZJ,
          item: cJ,
          label: eJ
        },
        bind: sJ
      } = JJ;
      return (0, HJ.jsxs)(Ne, {
        bind: sJ,
        house: "marketHouse" === ZJ,
        label: eJ,
        children: [null !== cJ && (0, HJ.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, HJ.jsx)(wJ.b, {
            itemName: cJ,
            amount: 0
          })
        }), null === cJ && (0, HJ.jsx)(nZ.e, {
          name: Oe[ZJ]
        })]
      })
    }

    function Ne(JJ) {
      let {
        bind: ZJ,
        house: cJ,
        label: eJ,
        extra: sJ,
        children: nJ
      } = JJ;
      return (0, HJ.jsxs)("div", {
        ref: ZJ,
        className: qJ()("GreenvilleMarketWaypoint", {
          House: cJ
        }),
        children: [cJ && (0, HJ.jsx)(ye, {}), (0, HJ.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: nJ
        }), sJ, (0, HJ.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== eJ && (0, HJ.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: eJ
          }), (0, HJ.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function ye() {
      const JJ = (0, xJ.useRef)(null);
      return (0, Ec.b)(JJ), (0, HJ.jsx)("span", {
        ref: JJ,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const De = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Be {
      constructor(JJ) {
        this.market = JJ, this.waypoints = new CJ.c(De, "greenvilleGame:marketDistance")
      }
      frame(JJ, ZJ) {
        this.waypoints.setRender(JJ);
        const cJ = this.market.getView();
        if (cJ && this.waypoints.hasMarkers())
          for (const {
              key: eJ,
              target: sJ
            }
            of cJ.waypoints) this.waypoints.update(eJ, sJ[0], sJ[1] + 1, sJ[2], ZJ)
      }
    }
    const re = "greenvilleMapView",
      me = {
        open: !1
      };
    class fe extends ZZ {
      constructor(JJ, ZJ, cJ) {
        super(me, JJ, ZJ), this.nav = cJ, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(JJ) {
        super.set(JJ), this.nav.setFullMapOpen(JJ.open)
      }
    }
    var Xe = cJ(40200),
      Ue = cJ(40184);
    const Te = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function oe(JJ, ZJ) {
      return ZJ.map(((ZJ, cJ) => {
        const eJ = ZJ.lastIndexOf(" "),
          sJ = ZJ.slice(eJ + 1);
        let nJ = Te[sJ];
        return void 0 === nJ && (console.warn(`Greenville street "${ZJ}" has no suffix abbreviation`), nJ = sJ), {
          axis: JJ,
          line: cJ,
          name: ZJ,
          shortName: ZJ.slice(0, eJ),
          suffix: nJ
        }
      }))
    }
    const Zs = {
        eastWest: oe("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: oe("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      cs = {
        kind: "outside"
      };

    function es(JJ, ZJ, cJ) {
      return 100 * (JJ + 1) + ZJ + (cJ ? 1 : 0)
    }

    function ss(JJ, ZJ, cJ, eJ) {
      return {
        x0: ce + JJ,
        z0: ce + ZJ,
        x1: ce + JJ + cJ - 1,
        z1: ce + ZJ + eJ - 1
      }
    }
    let ns = null;

    function Ws(JJ, ZJ, cJ, eJ) {
      if (eJ && "outside" !== eJ.kind) {
        const {
          box: cJ
        } = eJ;
        if (!We(cJ, JJ, ZJ) && We({
            x0: cJ.x0 - 2,
            z0: cJ.z0 - 2,
            x1: cJ.x1 + 2,
            z1: cJ.z1 + 2
          }, JJ, ZJ)) return eJ
      }
      return function(JJ, ZJ, cJ) {
        const {
          eastWest: eJ,
          northSouth: sJ
        } = Zs;
        switch (JJ.kind) {
          case "outside":
            return cs;
          case "street": {
            const ZJ = JJ.segment * se + ee,
              cJ = JJ.line * se;
            return {
              kind: "street",
              box: "eastWest" === JJ.axis ? ss(ZJ, cJ, se - ee, ee) : ss(cJ, ZJ, ee, se - ee),
              street: Zs[JJ.axis][JJ.line],
              block: 100 * (JJ.segment + 1)
            }
          }
          case "junction": {
            const nJ = ss(JJ.column * se, JJ.row * se, ee, ee),
              WJ = [eJ[JJ.row], sJ[JJ.column]],
              PJ = "street" === (null === cJ || void 0 === cJ ? void 0 : cJ.kind) ? cJ.street : "junction" === (null === cJ || void 0 === cJ ? void 0 : cJ.kind) ? cJ.along : null,
              xJ = PJ && WJ.includes(PJ) ? PJ : Math.abs(Math.sin(ZJ)) > Math.abs(Math.cos(ZJ)) ? WJ[0] : WJ[1];
            return {
              kind: "junction",
              box: nJ,
              along: xJ,
              cross: xJ === WJ[0] ? WJ[1] : WJ[0]
            }
          }
          case "plot": {
            const ZJ = JJ.column * se + ee + JJ.dx * ee,
              cJ = JJ.row * se + ee + JJ.dz * ee,
              sJ = 0 === JJ.dz;
            return {
              kind: "plot",
              box: ss(ZJ, cJ, ee, ee),
              plotId: (nJ = (ce + ZJ) / ee, WJ = (ce + cJ) / ee, ns || (ns = new Map(ie().map(((JJ, ZJ) => {
                let {
                  chunk: cJ
                } = JJ;
                return [`${cJ[0]},${cJ[2]}`, ZJ + 1]
              })))), ns.get(`${nJ},${WJ}`)),
              number: es(JJ.column, 0 === JJ.dx ? 30 : 70, sJ),
              street: eJ[sJ ? JJ.row : JJ.row + 1],
              neighbourhood: JJ.neighbourhood
            }
          }
          case "tile": {
            const {
              column: ZJ,
              row: cJ,
              district: sJ
            } = JJ;
            return {
              kind: "tile",
              box: ss(ZJ * se + ee, cJ * se + ee, se - ee, se - ee),
              district: sJ,
              number: es(ZJ, 50, !0),
              street: eJ[cJ]
            }
          }
        }
        var nJ, WJ
      }(function(JJ, ZJ) {
        const cJ = JJ - ce,
          eJ = ZJ - ce;
        if (cJ < 0 || eJ < 0 || cJ >= ne || eJ >= ne) return {
          kind: "outside"
        };
        const sJ = Math.floor(cJ / se),
          nJ = Math.floor(eJ / se),
          WJ = cJ - sJ * se - ee,
          PJ = eJ - nJ * se - ee;
        if (WJ < 0 && PJ < 0) return {
          kind: "junction",
          column: sJ,
          row: nJ
        };
        if (PJ < 0) return {
          kind: "street",
          axis: "eastWest",
          line: nJ,
          segment: sJ
        };
        if (WJ < 0) return {
          kind: "street",
          axis: "northSouth",
          line: sJ,
          segment: nJ
        };
        const xJ = Pe[nJ][sJ];
        return "residential" === xJ.kind ? {
          kind: "plot",
          column: sJ,
          row: nJ,
          dx: Math.floor(WJ / ee),
          dz: Math.floor(PJ / ee),
          neighbourhood: xJ.name
        } : {
          kind: "tile",
          column: sJ,
          row: nJ,
          district: xJ.district
        }
      }(JJ, ZJ), cJ, eJ)
    }

    function Ps(JJ) {
      switch (JJ.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${JJ.along.name}|${JJ.cross.name}`;
        case "plot":
        case "tile":
          return `${JJ.kind}|${JJ.number}|${JJ.street.name}`;
        case "street":
          return `street|${JJ.block}|${JJ.street.name}`
      }
    }
    const xs = oc.h.kh,
      Fs = {
        origin: ce,
        size: ne,
        he: -2 * xs,
        Se: 4 * xs
      },
      is = new Set(["quarry", "industry"]);
    const hs = {
        origin: 1562 * xs,
        size: 13 * xs,
        he: 0,
        Se: 5 * xs
      },
      Ss = cJ.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Rs = cJ(40098),
      Cs = cJ(40192),
      ts = cJ(41127),
      gs = cJ(41125),
      ps = cJ(259);
    const qs = oc.h.kh;
    class Is {
      constructor(JJ, ZJ, cJ) {
        this.api = JJ, this.map = ZJ, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(qs, qs), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.KC = !1, this.ids = new Uint16Array(qs * qs), this.tops = new Int32Array(qs * qs), this.edgeIds = new Uint16Array(qs), this.edgeTops = new Int32Array(qs), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = JJ => {
          this.cancelIdle = null;
          let ZJ = !1;
          const cJ = performance.now();
          let eJ = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const sJ of this.order) {
              if (!this.readVersions(sJ)) continue;
              const nJ = !JJ.didTimeout && JJ.timeRemaining() < 2;
              if (!eJ && (nJ || performance.now() - cJ > 6)) {
                ZJ = !0;
                break
              }
              eJ = !1, this.versions.set(this.current, sJ * this.layers), this.paint(sJ % this.columns, Math.floor(sJ / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(ZJ ? 0 : 500)
        };
        const {
          origin: eJ,
          size: sJ,
          he: nJ,
          Se: WJ
        } = ZJ.area;
        this.columns = sJ / qs, this.lowestLayer = nJ / qs, this.layers = (WJ - nJ) / qs, this.plots = new Set(cJ.map((JJ => {
          let {
            chunkX: ZJ,
            chunkZ: cJ
          } = JJ;
          return cJ * this.columns + ZJ
        }))), this.heights = new Int32Array(sJ * sJ).fill(ts.c), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = sJ, this.canvas.height = sJ, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== cJ.length ? (this.focusOn(eJ + sJ / 2, eJ + sJ / 2), Promise.all([(0, gs.e)(), this.drawBakedMap()]).then((JJ => {
          let [ZJ] = JJ;
          this.colours = {
            lookup: ZJ,
            drawn: ZJ.getDrawnIds()
          }
        }), (JJ => {
          console.error("Greenville map: block colours failed to load", JJ)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(JJ) {
        this.host = JJ, null === JJ || void 0 === JJ || JJ.replaceChildren(this.canvas)
      }
      focusOn(JJ, ZJ) {
        const {
          columns: cJ
        } = this, {
          origin: eJ
        } = this.map.area, sJ = Math.min(cJ - 1, Math.max(0, Math.floor((JJ - eJ) / qs))), nJ = Math.min(cJ - 1, Math.max(0, Math.floor((ZJ - eJ) / qs)));
        sJ === this.focus.column && nJ === this.focus.row || (this.focus = {
          column: sJ,
          row: nJ
        }, this.order = [...this.plots].sort(((JJ, ZJ) => Math.hypot(JJ % cJ - sJ, Math.floor(JJ / cJ) - nJ) - Math.hypot(ZJ % cJ - sJ, Math.floor(ZJ / cJ) - nJ))))
      }
      forget(JJ, ZJ) {
        const cJ = ZJ * this.columns + JJ;
        this.stale[cJ] = 1, this.versions.fill(NaN, cJ * this.layers, (cJ + 1) * this.layers)
      }
      dispose() {
        var JJ, ZJ;
        null !== this.timer && clearTimeout(this.timer), null === (JJ = this.cancelIdle) || void 0 === JJ || JJ.call(this), this.host = null, this.KC = !0, null === (ZJ = this.baked) || void 0 === ZJ || ZJ.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const JJ = await fetch(this.map.imageUrl);
          if (!JJ.ok) throw new Error(`HTTP ${JJ.status}`);
          const ZJ = await createImageBitmap(await JJ.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.KC) return void ZJ.close();
          this.baked = ZJ, this.context.drawImage(ZJ, 0, 0)
        } catch (JJ) {
          console.error("Greenville map: the baked map failed to load", JJ)
        }
      }
      schedule(JJ) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, ps.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), JJ)
      }
      readVersions(JJ) {
        const {
          origin: ZJ
        } = this.map.area, cJ = ZJ / qs + JJ % this.columns, eJ = ZJ / qs + Math.floor(JJ / this.columns);
        let sJ = !1;
        for (let WJ = 0; WJ < this.layers; WJ++) {
          var nJ;
          const ZJ = null !== (nJ = this.api.getChunkVersion(cJ, this.lowestLayer + WJ, eJ)) && void 0 !== nJ ? nJ : 0;
          this.current[WJ] = ZJ, sJ ||= ZJ !== this.versions[JJ * this.layers + WJ]
        }
        return sJ
      }
      repaintIfPainted(JJ, ZJ) {
        const cJ = ZJ * this.columns + JJ;
        JJ < this.columns && ZJ < this.columns && 1 === this.painted[cJ] && this.versions.fill(NaN, cJ * this.layers, (cJ + 1) * this.layers)
      }
      storeHeights(JJ, ZJ) {
        const {
          size: cJ
        } = this.map.area;
        let eJ = !1,
          sJ = !1;
        for (let nJ = 0; nJ < this.ids.length; nJ++) {
          const WJ = nJ % qs,
            PJ = Math.floor(nJ / qs),
            xJ = (ZJ * qs + PJ) * cJ + JJ * qs + WJ,
            FJ = 0 === this.ids[nJ] ? ts.c : this.tops[nJ];
          this.heights[xJ] !== FJ && (eJ ||= WJ === qs - 1, sJ ||= PJ === qs - 1, this.heights[xJ] = FJ)
        }
        eJ && this.repaintIfPainted(JJ + 1, ZJ), sJ && this.repaintIfPainted(JJ, ZJ + 1)
      }
      readEdgeHeights(JJ, ZJ, cJ, eJ, sJ) {
        const {
          origin: nJ,
          size: WJ,
          he: PJ,
          Se: xJ
        } = this.map.area;
        this.api.readColumnTops(JJ, ZJ, cJ, eJ, PJ, xJ, sJ, this.edgeIds, this.edgeTops);
        const FJ = cJ - JJ;
        for (let iJ = 0; iJ < qs; iJ++) {
          const cJ = (ZJ - nJ + Math.floor(iJ / FJ)) * WJ + JJ - nJ + iJ % FJ;
          this.heights[cJ] = 0 === this.edgeIds[iJ] ? ts.c : this.edgeTops[iJ]
        }
      }
      paint(JJ, ZJ, cJ, eJ) {
        const {
          origin: sJ,
          size: nJ,
          he: WJ,
          Se: PJ
        } = this.map.area, xJ = ZJ * this.columns + JJ, FJ = 1 === this.stale[xJ];
        this.stale[xJ] = 0;
        const iJ = sJ + JJ * qs,
          hJ = sJ + ZJ * qs,
          SJ = nJ - (JJ + 1) * qs,
          {
            ids: RJ,
            tops: CJ,
            heights: tJ
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(FJ && (this.context.clearRect(SJ, ZJ * qs, qs, qs), this.baked && this.context.drawImage(this.baked, SJ, ZJ * qs, qs, qs, SJ, ZJ * qs, qs, qs), RJ.fill(0), this.storeHeights(JJ, ZJ)));
        this.painted[xJ] = 1, this.api.readColumnTops(iJ, hJ, iJ + qs, hJ + qs, WJ, PJ, eJ, RJ, CJ), this.storeHeights(JJ, ZJ), this.plots.has(xJ - 1) || this.readEdgeHeights(iJ - 1, hJ, iJ, hJ + qs, eJ), this.plots.has(xJ - this.columns) || this.readEdgeHeights(iJ, hJ - 1, iJ + qs, hJ, eJ);
        const gJ = this.image.data;
        for (let pJ = 0; pJ < qs; pJ++)
          for (let eJ = 0; eJ < qs; eJ++) {
            const sJ = 4 * (pJ * qs + qs - 1 - eJ),
              WJ = RJ[pJ * qs + eJ];
            if (0 === WJ) {
              gJ[sJ + 3] = 0;
              continue
            }
            const PJ = JJ * qs + eJ,
              xJ = ZJ * qs + pJ;
            cJ.drawPixel(gJ, sJ, WJ, CJ[pJ * qs + eJ], tJ[(xJ - 1) * nJ + PJ], tJ[xJ * nJ + PJ - 1])
          }
        this.context.putImageData(this.image, SJ, ZJ * qs)
      }
    }
    const ws = 5 * Math.PI / 180,
      Ls = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class As {
      constructor(JJ) {
        this.onTerrainHost = JJ, this.terrainHost = null, this.Uh = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Ls
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = JJ => {
          this.terrainHost = JJ, this.onTerrainHost()
        }, this.mountWorld = JJ => {
          var ZJ;
          this.Uh = JJ, this.written = {
            ...Ls
          }, null === (ZJ = this.worldResize) || void 0 === ZJ || ZJ.disconnect(), this.worldResize = null, JJ && (this.worldResize = new ResizeObserver((JJ => {
            let [ZJ] = JJ;
            this.worldPx = {
              width: ZJ.contentRect.width,
              height: ZJ.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(JJ))
        }, this.mountArrow = JJ => {
          var ZJ;
          this.arrowTrack = JJ, this.arrow = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.querySelector(".GreenvilleNavArrow")) && void 0 !== ZJ ? ZJ : null, this.written = {
            ...Ls
          }
        }, this.mountGoal = JJ => {
          this.goalTrack = JJ, JJ && (JJ.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(JJ) {
        this.goal = JJ, this.goalTrack && (this.goalTrack.hidden = null === JJ), this.written.left = NaN
      }
      write(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const {
          Uh: PJ,
          arrowTrack: xJ,
          arrow: FJ,
          written: iJ
        } = this;
        if (!PJ || !xJ || !FJ) return;
        const hJ = Math.abs(Math.atan2(Math.sin(cJ - iJ.heading), Math.cos(cJ - iJ.heading))),
          SJ = nJ !== iJ.scale,
          {
            width: RJ,
            height: CJ
          } = this.worldPx,
          tJ = SJ || !(Math.hypot((eJ - iJ.left) * RJ, (sJ - iJ.top) * CJ) < 1),
          gJ = SJ || !(Math.hypot(JJ - iJ.u, ZJ - iJ.v) * Math.min(RJ, CJ) * nJ < 1);
        tJ && (this.written.left = eJ, this.written.top = sJ, PJ.style.transform = `translate(${100*eJ}%, ${100*sJ}%) scale(${nJ})`, this.writeGoal(eJ, sJ, nJ)), gJ && (this.written.u = JJ, this.written.v = ZJ, xJ.style.transform = `translate(${100*JJ}%, ${100*ZJ}%)`), (SJ || hJ >= ws) && (FJ.style.transform = `translate(-50%, -50%) scale(${1/nJ}) rotate(${180+180*cJ/Math.PI}deg)`, this.written.heading = cJ), SJ && (PJ.style.setProperty("--greenville-map-unzoom", String(1 / nJ)), PJ.style.setProperty("--greenville-map-fade", String(WJ)), this.written.scale = nJ)
      }
      writeGoal(JJ, ZJ, cJ) {
        const {
          goal: eJ,
          goalTrack: sJ
        } = this;
        if (!eJ || !sJ) return;
        const nJ = JJ + eJ[0] * cJ - .5,
          WJ = ZJ + eJ[1] * cJ - .5,
          PJ = Math.min(1, .4 / Math.max(Math.abs(nJ), Math.abs(WJ)));
        sJ.style.transform = `translate(${100*(.5+nJ*PJ)}%, ${100*(.5+WJ*PJ)}%)`
      }
    }
    const bs = "greenvilleNavAddress",
      Es = "greenvilleNavPlots",
      Hs = "greenvilleNavMarkers",
      as = {
        kind: "outside"
      };
    class vs {
      constructor(JJ, ZJ, cJ, eJ) {
        this.map = JJ, this.publishAddress = ZJ, this.publishPlots = cJ, this.publishMarkers = eJ, this.address = as, this.addressKey = Ps(as), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Cs.f, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new As(this.placeTerrain), this.fullMap = new As(this.placeTerrain);
        const {
          origin: sJ,
          size: nJ
        } = JJ.area;
        this.logLocalScale = Math.log(nJ / 80), this.plots = {
          plots: (JJ.city ? ie() : []).map(((JJ, ZJ) => {
            let {
              chunk: cJ,
              facing: eJ
            } = JJ;
            return {
              plotId: ZJ + 1,
              chunkX: cJ[0] - sJ / oc.h.kh,
              chunkZ: cJ[2] - sJ / oc.h.kh,
              facing: eJ,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(JJ) {
        this.terrain = new Is(JJ, this.map, this.plots.plots)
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
      setGoal(JJ) {
        const {
          origin: ZJ,
          size: cJ
        } = this.map.area;
        this.minimap.setGoal(JJ && [(ZJ + cJ - JJ.x) / cJ, (JJ.z - ZJ) / cJ])
      }
      yh(JJ) {
        const ZJ = [...this.plots.plots];
        for (const [nJ, WJ, PJ] of "plotsAll" === JJ[0] ? JJ[1] : [JJ[1]]) {
          const JJ = ZJ[nJ - 1];
          var cJ;
          if (JJ.state === WJ && JJ.mine === PJ || (ZJ[nJ - 1] = {
              ...JJ,
              state: WJ,
              mine: PJ
            }), JJ.state !== WJ) null === (cJ = this.terrain) || void 0 === cJ || cJ.forget(JJ.chunkX, JJ.chunkZ)
        }
        this.plots = {
          plots: ZJ,
          animate: "plotsOne" === JJ[0]
        };
        const eJ = ZJ.find((JJ => JJ.mine)),
          sJ = this.map.area.origin / oc.h.kh;
        this.homeGate = eJ ? function(JJ, ZJ, cJ) {
          const eJ = JJ[0] * Ze,
            sJ = JJ[2] * Ze,
            nJ = Ze / 2 + .5;
          return "north" === ZJ ? [eJ + nJ, sJ - cJ] : [eJ + Ze - nJ, sJ + Ze + cJ]
        }([eJ.chunkX + sJ, 0, eJ.chunkZ + sJ], eJ.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(JJ) {
        this.markers = JJ.map((JJ => {
          const [ZJ, cJ] = [this.toMapUnits(JJ[2]), this.toMapUnits(JJ[3])];
          return "mapPlace" === JJ[0] ? {
            kind: "place",
            place: JJ[1],
            x: ZJ,
            z: cJ
          } : {
            kind: "npc",
            face: null === JJ[1] ? "npc" : `npc_${JJ[1]}`,
            x: ZJ,
            z: cJ
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(JJ) {
        JJ !== this.fullMapOpen && (this.fullMapOpen = JJ, this.fullMapZoom = Cs.f, this.placeTerrain())
      }
      setFullMapZoom(JJ) {
        this.fullMapZoom = JJ
      }
      frame(JJ, ZJ, cJ) {
        if (!ZJ) return;
        const eJ = Math.floor(ZJ[0]),
          sJ = Math.floor(ZJ[1]),
          nJ = Math.floor(ZJ[2]),
          {
            origin: WJ,
            size: PJ
          } = this.map.area;
        if (eJ !== this.block.x || sJ !== this.block.y || nJ !== this.block.z) {
          eJ === this.block.x && nJ === this.block.z || (this.terrain.focusOn(eJ, nJ), this.address = Ws(eJ, nJ, JJ.cameraHeading, this.address)), this.block = {
            x: eJ,
            y: sJ,
            z: nJ
          };
          const ZJ = this.map.city && (xJ = this.address, FJ = sJ, iJ = this.inSewers, !(FJ >= (iJ ? -1 : -3)) && ("street" === xJ.kind || "junction" === xJ.kind || "tile" === xJ.kind && !is.has(xJ.district))),
            cJ = Ps(this.address);
          cJ === this.addressKey && ZJ === this.inSewers || (this.addressKey = cJ, this.inSewers = ZJ, this.publishAddress(this.address))
        }
        var xJ, FJ, iJ;
        const hJ = performance.now(),
          SJ = function(JJ, ZJ, cJ, eJ) {
            return !JJ || eJ || "tile" === ZJ.kind && "quarry" === ZJ.district ? 1 : cJ || "plot" !== ZJ.kind && "tile" !== ZJ.kind ? 0 : 1
          }(this.map.city, this.address, cJ, this.inSewers);
        if (this.zoom !== SJ) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const JJ = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(hJ - this.lastFrameMs) / 150);
          this.zoom += (SJ - this.zoom) * (Number.isNaN(JJ) ? 1 : JJ), Math.abs(SJ - this.zoom) < .002 && (this.zoom = SJ)
        }
        this.lastFrameMs = hJ;
        const RJ = (WJ + PJ - ZJ[0]) / PJ,
          CJ = (ZJ[2] - WJ) / PJ,
          tJ = JJ.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: JJ,
            x: ZJ,
            y: cJ
          } = this.fullMapZoom;
          this.fullMap.write(RJ, CJ, tJ, ZJ, cJ, JJ, 0)
        } else if (this.isMapShown()) {
          const JJ = Math.exp(this.zoom * this.logLocalScale),
            ZJ = RJ + (.5 - RJ) * this.zoom - RJ * JJ,
            cJ = CJ + (.5 - CJ) * this.zoom - CJ * JJ;
          this.minimap.write(RJ, CJ, tJ, ZJ, cJ, JJ, this.zoom)
        }
      }
      toMapUnits(JJ) {
        return (JJ - this.map.area.origin) / oc.h.kh
      }
    }
    const zs = ne / oc.h.kh,
      Qs = `matrix(-1 0 0 1 ${zs} 0)`,
      Vs = .08,
      Gs = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      ks = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      ds = {
        quarry: he.mining,
        industry: he.demolition,
        market: he.market,
        lumberMill: he.woodcutting,
        farm: he.farming,
        dealership: "Light Blue Car"
      },
      Ms = {
        drillBay: he.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: he.demolition,
        farmField: he.farming,
        woods: he.woodcutting
      },
      Ys = Pe.flatMap(((JJ, ZJ) => JJ.map(((JJ, cJ) => ({
        tile: JJ,
        x: 1 + 3 * cJ,
        z: 1 + 3 * ZJ
      }))))),
      us = Ys.flatMap((JJ => {
        let {
          tile: ZJ,
          x: cJ,
          z: eJ
        } = JJ;
        return "residential" === ZJ.kind ? [] : [{
          tile: ZJ,
          x: cJ,
          z: eJ
        }]
      })),
      Os = Ys.flatMap((JJ => {
        let {
          tile: ZJ,
          x: cJ,
          z: eJ
        } = JJ;
        return "residential" === ZJ.kind ? [{
          name: ZJ.name,
          x: cJ,
          z: eJ
        }] : []
      })),
      Ks = [...Zs.eastWest, ...Zs.northSouth],
      ls = {
        "--greenville-sewers-fog": 32 / (2 * ne) * 100 + "%"
      },
      Ns = {
        "--greenville-map-tile": 2 / zs * 100 + "cqw"
      };

    function ys(JJ, ZJ) {
      return {
        left: (zs - JJ) / zs * 100 + "%",
        top: ZJ / zs * 100 + "%"
      }
    }

    function Ds(JJ) {
      let {
        axis: ZJ,
        line: cJ
      } = JJ;
      const eJ = .3,
        sJ = 3 * cJ + eJ,
        nJ = zs - .6;
      return "eastWest" === ZJ ? {
        x: eJ,
        y: sJ,
        width: nJ,
        height: .4
      } : {
        x: sJ,
        y: eJ,
        width: .4,
        height: nJ
      }
    }

    function Bs(JJ) {
      let {
        controller: ZJ,
        full: cJ = !1
      } = JJ;
      const eJ = cJ ? ZJ.fullMap : ZJ.minimap;
      (0, LJ.h)(Es, null), (0, LJ.h)(bs, null);
      const sJ = ZJ.isInSewers(),
        {
          plots: nJ,
          animate: WJ
        } = ZJ.getPlots(),
        {
          city: PJ
        } = ZJ.map;
      return (0, HJ.jsxs)("div", {
        className: qJ()("GreenvilleNavMap", {
          Full: cJ,
          Sewers: sJ
        }),
        style: cJ ? Ns : void 0,
        children: [(0, HJ.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: eJ.mountWorld,
          children: (0, HJ.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [PJ && (0, HJ.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${zs} ${zs}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, HJ.jsxs)("g", {
                transform: Qs,
                children: [(0, HJ.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: zs,
                  height: zs
                }), Ks.map((JJ => (0, HJ.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Ds(JJ)
                }, JJ.name))), us.map((JJ => {
                  let {
                    tile: ZJ,
                    x: cJ,
                    z: eJ
                  } = JJ;
                  return (0, HJ.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": ZJ.district,
                    x: cJ,
                    y: eJ,
                    width: 2,
                    height: 2
                  }, ZJ.district)
                })), nJ.map((JJ => (0, HJ.jsx)(fs, {
                  plot: JJ,
                  animate: WJ
                }, JJ.plotId)))]
              })
            }), (0, HJ.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: eJ.mountTerrain
            }), PJ && (0, HJ.jsxs)(HJ.Fragment, {
              children: [(0, HJ.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${zs} ${zs}`,
                preserveAspectRatio: "none",
                children: (0, HJ.jsx)("g", {
                  transform: Qs,
                  children: nJ.map((JJ => (0, HJ.jsx)("rect", {
                    className: qJ()("GreenvilleNavLot", {
                      Vacant: "vacant" === JJ.state,
                      Loading: "loading" === JJ.state,
                      Mine: JJ.mine
                    }),
                    x: JJ.chunkX + Vs,
                    y: JJ.chunkZ + Vs,
                    width: .84,
                    height: .84
                  }, JJ.plotId)))
                })
              }), sJ && (0, HJ.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Ss,
                alt: "",
                draggable: !1
              }), us.map((JJ => {
                let {
                  tile: ZJ,
                  x: cJ,
                  z: eJ
                } = JJ;
                const sJ = ds[ZJ.district];
                return sJ && (0, HJ.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: ys(cJ + 1, eJ + 1),
                  children: (0, HJ.jsx)(wJ.b, {
                    itemName: sJ,
                    amount: 0
                  })
                }, ZJ.district)
              })), cJ && (0, HJ.jsx)(rs, {}), (0, HJ.jsx)(ms, {
                controller: ZJ
              })]
            }), (0, HJ.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: eJ.mountArrow,
              children: [sJ && (0, HJ.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: ls
              }), (0, HJ.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, HJ.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, HJ.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), nJ.map((JJ => JJ.mine && (0, HJ.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: ys(JJ.chunkX + .5, JJ.chunkZ + ("north" === JJ.facing ? 0 : 1)),
              children: (0, HJ.jsx)(nZ.e, {
                name: "house"
              })
            }, JJ.plotId)))]
          })
        }), !cJ && (0, HJ.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: ZJ.minimap.mountGoal,
          children: (0, HJ.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, HJ.jsx)(nZ.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function rs() {
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: [us.map((JJ => {
          let {
            tile: ZJ,
            x: cJ,
            z: eJ
          } = JJ;
          return (0, HJ.jsx)("span", {
            className: qJ()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: ZJ.district in ds
            }),
            style: ys(cJ + 1, eJ + 1),
            children: xe[ZJ.district]
          }, ZJ.district)
        })), Os.map((JJ => {
          let {
            name: ZJ,
            x: cJ,
            z: eJ
          } = JJ;
          return (0, HJ.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: ys(cJ + 1, eJ + 1),
            children: ZJ
          }, ZJ)
        }))]
      })
    }

    function ms(JJ) {
      let {
        controller: ZJ
      } = JJ;
      return (0, LJ.h)(Hs, null), (0, HJ.jsx)(HJ.Fragment, {
        children: ZJ.getMarkers().map(((JJ, ZJ) => (0, HJ.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: ys(JJ.x, JJ.z),
          children: ["npc" === JJ.kind && (0, HJ.jsx)(Rs.d, {
            icon: JJ.face
          }), "place" === JJ.kind && (0, HJ.jsx)(wJ.b, {
            itemName: Ms[JJ.place],
            amount: 0
          })]
        }, ZJ)))
      })
    }
    const fs = (0, xJ.memo)((function(JJ) {
      let {
        plot: ZJ,
        animate: cJ
      } = JJ;
      const eJ = (0, xJ.useRef)(null),
        sJ = (0, xJ.useRef)(ZJ.state),
        nJ = (0, xJ.useRef)(null);
      return (0, xJ.useLayoutEffect)((() => {
        var JJ;
        const WJ = sJ.current;
        sJ.current = ZJ.state, WJ !== ZJ.state && (null === (JJ = nJ.current) || void 0 === JJ || JJ.cancel(), cJ && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && ("built" === ZJ.state ? nJ.current = eJ.current.animate(Gs, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === ZJ.state && (nJ.current = eJ.current.animate(ks, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [ZJ.state]), (0, xJ.useEffect)((() => () => {
        var JJ;
        null === (JJ = nJ.current) || void 0 === JJ || JJ.cancel()
      }), []), (0, HJ.jsxs)(HJ.Fragment, {
        children: [(0, HJ.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: ZJ.chunkX + Vs,
          y: ZJ.chunkZ + Vs,
          width: .84,
          height: .84
        }), (0, HJ.jsx)("rect", {
          ref: eJ,
          className: qJ()("GreenvilleNavPlotRoof", {
            Loading: "loading" === ZJ.state,
            Built: "built" === ZJ.state,
            Mine: ZJ.mine
          }),
          x: ZJ.chunkX + Vs,
          y: ZJ.chunkZ + Vs,
          width: .84,
          height: .84
        })]
      })
    }));

    function Xs(JJ) {
      let {
        controller: ZJ,
        nav: cJ
      } = JJ;
      const eJ = (0, LJ.h)(re, ZJ.getView()),
        {
          t: sJ
        } = (0, bJ.y)(),
        nJ = (0, xJ.useRef)(null);
      return (0, HJ.jsx)(RZ, {
        open: eJ.open,
        onDismiss: ZJ.dismiss,
        title: sJ("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, HJ.jsxs)("div", {
          ref: nJ,
          className: "GreenvilleMapFrame",
          children: [(0, HJ.jsx)(Bs, {
            controller: cJ,
            full: !0
          }), (0, HJ.jsx)(Us, {
            frame: nJ,
            nav: cJ
          })]
        })
      })
    }

    function Us(JJ) {
      let {
        frame: ZJ,
        nav: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)(), sJ = (0, Ue.e)(ZJ, !0, "", 1);
      return (0, xJ.useEffect)((() => {
        cJ.setFullMapZoom(sJ.view)
      }), [cJ, sJ.view]), (0, HJ.jsx)(Xe.d, {
        zoom: sJ,
        zoomInLabel: eJ("greenvilleGame:mapZoomIn"),
        zoomOutLabel: eJ("greenvilleGame:mapZoomOut")
      })
    }
    var Ts = cJ(2143),
      os = cJ(1564);

    function Jn(JJ) {
      let {
        controller: ZJ,
        onOpen: cJ
      } = JJ;
      const [eJ, sJ] = (0, xJ.useState)((() => ZJ.isMapShown()));
      (0, LJ.f)(bs, (() => {
        sJ(ZJ.isMapShown())
      }));
      const nJ = (0, lJ.e)(),
        {
          isTouchScreen: WJ
        } = (0, jJ.n)(["isTouchScreen"]),
        {
          t: PJ
        } = (0, bJ.y)(),
        [FJ, iJ] = (0, xJ.useState)(null);
      return function(JJ) {
        (0, xJ.useLayoutEffect)((() => {
          if (!JJ) return;
          const ZJ = JJ.closest(".GreenvilleHudColumnStack"),
            cJ = new ResizeObserver((() => {
              JJ.offsetWidth > 0 && ZJ.style.setProperty("--greenville-map-width", `${JJ.offsetWidth}px`)
            }));
          return cJ.observe(JJ), () => {
            cJ.disconnect()
          }
        }), [JJ])
      }(FJ), (0, HJ.jsx)("div", {
        className: qJ()("GreenvilleNavRoom", {
          Hidden: nJ || !eJ
        }),
        children: (0, HJ.jsxs)("button", {
          ref: iJ,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": PJ("greenvilleGame:map"),
          ...(0, os.g)(cJ, "pointerup"),
          onMouseDown: JJ => {
            JJ.preventDefault()
          },
          children: [(0, HJ.jsx)(Bs, {
            controller: ZJ
          }), (0, HJ.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [WJ && (0, HJ.jsx)(nZ.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !WJ && (0, HJ.jsx)(Ts.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const Zn = cJ.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      cn = cJ.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      en = {
        area: Fs,
        imageUrl: Zn,
        city: !0
      },
      sn = {
        area: hs,
        imageUrl: cn,
        city: !1
      };

    function nn(JJ) {
      return JJ >= 75 ? "face-smile" : JJ >= 50 ? "face-diagonal-mouth" : JJ >= 25 ? "face-worried" : "face-dizzy"
    }

    function Wn(JJ) {
      const ZJ = Math.round(JJ);
      return `${ZJ>0?"+":""}${ZJ}%`
    }

    function Pn(JJ) {
      let {
        controller: ZJ
      } = JJ;
      (0, LJ.h)(mc, null);
      const cJ = ZJ.getMood();
      return cJ ? (0, HJ.jsx)(IJ.g, {
        placement: "statBars",
        children: (0, HJ.jsx)(xn, {
          mood: cJ
        })
      }) : null
    }

    function xn(JJ) {
      let {
        mood: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)(), eJ = function(JJ) {
        const [, ZJ] = (0, xJ.useState)(0);
        return (0, xJ.useEffect)((() => {
          const cJ = JJ - performance.now();
          if (cJ <= 0) return;
          const eJ = window.setTimeout((() => {
            ZJ((JJ => JJ + 1))
          }), cJ);
          return () => {
            window.clearTimeout(eJ)
          }
        }), [JJ]), JJ > performance.now()
      }(ZJ.restedEndsAt), {
        energy: sJ,
        breakEvenEnergy: nJ,
        luckPercent: WJ
      } = ZJ, PJ = null !== WJ && void 0 !== WJ ? WJ : ZJ.earningsPercent;
      return (0, HJ.jsxs)("div", {
        className: qJ()("GreenvilleMoodChip", {
          Exhausted: sJ < 25,
          Rested: eJ,
          Tired: !eJ && sJ < nJ && sJ >= 25,
          Drained: !eJ && sJ < 25
        }),
        role: "img",
        "aria-label": cJ("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(sJ)
        }),
        children: [(0, HJ.jsx)(nZ.e, {
          name: nn(sJ),
          className: "GreenvilleMoodChipFace"
        }), eJ && (0, HJ.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: cJ("greenvilleGame:moodRestedGlyph")
        }), (0, HJ.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${nJ}%`
          },
          children: [(0, HJ.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, HJ.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,sJ))/100})`
              }
            })
          }), (0, HJ.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === WJ && (0, HJ.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, HJ.jsx)(wJ.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, HJ.jsxs)("span", {
          className: qJ()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(PJ) > 0,
            Negative: Math.round(PJ) < 0
          }),
          children: [null !== WJ && (0, HJ.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: cJ("greenvilleGame:luck")
          }), Wn(PJ)]
        }), ZJ.adBoosted && (0, HJ.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, HJ.jsx)(nZ.e, {
            name: "bolt"
          })
        })]
      })
    }

    function Fn(JJ) {
      let {
        controller: ZJ
      } = JJ;
      (0, LJ.h)(rc, null);
      const cJ = ZJ.getPlace();
      return "hudHome" !== (null === cJ || void 0 === cJ ? void 0 : cJ.kind) || null === cJ.runStartedAt ? null : (0, HJ.jsx)(hn, {
        startedAt: cJ.runStartedAt
      })
    }

    function hn(JJ) {
      let {
        startedAt: ZJ
      } = JJ;
      const cJ = Math.max(0, Math.floor(-(0, Qe.e)(ZJ)));
      return (0, HJ.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, HJ.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(cJ / 60), ":", String(cJ % 60).padStart(2, "0")]
        })
      })
    }
    const Sn = "greenvilleSmugglerView",
      Rn = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        rotatesAtMs: 0,
        pending: !1,
        status: null,
        boughtSlot: null,
        boughtCount: 0
      };
    class Cn extends ZZ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        super(Rn, JJ, ZJ), this.onBought = sJ, this.purchases = void 0, this.day = 0, this.buy = JJ => {
          const ZJ = this.getView();
          !ZJ.open || ZJ.pending || ZJ.soldOutSlots.includes(JJ) || (this.purchases.push([this.day, JJ]), this.set({
            ...ZJ,
            pending: !0
          }))
        }, this.syncPending = () => {
          const JJ = this.getView();
          JJ.open && this.set({
            ...JJ,
            pending: !this.purchases.Yh()
          })
        }, this.purchases = new oJ(eJ, (JJ => {
          let [ZJ, eJ] = JJ;
          cJ(ZJ, eJ)
        }), this.syncPending)
      }
      yh(JJ) {
        if ("close" === JJ[0]) return void this.close();
        const [, ZJ, cJ, eJ, sJ, nJ] = JJ;
        null !== nJ && this.purchases.takeAnswer();
        const WJ = this.getView();
        if (null !== nJ && !WJ.open) return;
        this.day = ZJ;
        const [PJ, xJ] = null !== nJ && void 0 !== nJ ? nJ : [null, null], FJ = {
          open: !0,
          deals: cJ,
          soldOutSlots: sJ,
          rotatesAtMs: Date.now() + eJ,
          pending: !this.purchases.Yh(),
          status: this.getStatus(PJ, xJ),
          boughtSlot: PJ,
          boughtCount: WJ.boughtCount + (null === PJ ? 0 : 1)
        };
        null === nJ ? this.show(FJ) : this.set(FJ), null !== PJ && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
      getStatus(JJ, ZJ) {
        return null !== JJ ? {
          tone: "bought",
          key: "greenvilleGame:smugglerBought"
        } : null === ZJ ? null : {
          tone: "refused",
          key: ZJ
        }
      }
    }
    var tn = cJ(40211);
    const gn = {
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

    function pn(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, LJ.h)(Sn, ZJ.getView()),
        eJ = BJ(),
        {
          t: sJ
        } = (0, bJ.y)();
      return (0, HJ.jsx)(tn.e, {
        keys: gn,
        open: cJ.open,
        onDismiss: ZJ.dismiss,
        wallet: [{
          itemName: DJ,
          amount: eJ
        }],
        deals: cJ.deals.map(((JJ, ZJ) => {
          let [sJ, nJ, WJ] = JJ;
          return {
            slot: ZJ,
            itemName: sJ,
            displayName: (0, HJ.jsx)(hZ, {
              item: sJ
            }),
            enchantmentTier: null,
            amount: nJ,
            prices: [{
              itemName: DJ,
              amount: WJ,
              owned: eJ
            }],
            soldOut: cJ.soldOutSlots.includes(ZJ),
            justBought: cJ.boughtSlot === ZJ
          }
        })),
        rotatesAtMs: cJ.rotatesAtMs,
        status: null === cJ.status ? null : {
          tone: cJ.status.tone,
          text: sJ(cJ.status.key)
        },
        pending: cJ.pending,
        boughtCount: cJ.boughtCount,
        onBuy: ZJ.buy
      })
    }
    const qn = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      jn = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function In(JJ) {
      return JJ ? `${JJ.number}|${JJ.street.name}` : ""
    }

    function wn(JJ) {
      let {
        address: ZJ,
        large: cJ,
        rootRef: eJ
      } = JJ;
      const sJ = function(JJ) {
          switch (JJ.kind) {
            case "junction":
              return [{
                street: JJ.along,
                number: null
              }, {
                street: JJ.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: JJ.street,
                number: JJ.number
              }, null];
            case "street":
              return [{
                street: JJ.street,
                number: JJ.block
              }, null]
          }
        }(ZJ),
        nJ = cJ && "plot" === ZJ.kind ? ZJ.neighbourhood : null,
        WJ = (0, xJ.useRef)(null),
        PJ = (0, xJ.useRef)(null),
        FJ = (0, xJ.useRef)(sJ),
        iJ = (0, xJ.useRef)({
          large: cJ,
          top: 0,
          height: 0
        }),
        hJ = (0, xJ.useRef)([]),
        SJ = (0, xJ.useRef)(null);
      (0, xJ.useLayoutEffect)((() => {
        const JJ = FJ.current;
        if (FJ.current = sJ, window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ZJ = [];
        if (In(JJ[0]) !== In(sJ[0]) && ZJ.push(WJ.current.animate(qn, {
            duration: 180,
            easing: "ease-out"
          })), sJ[1] && !JJ[1] && ZJ.push(PJ.current.animate(jn, {
            duration: 220,
            easing: "ease-out"
          })), ZJ.length > 0) {
          for (const JJ of hJ.current) JJ.cancel();
          hJ.current = ZJ
        }
      }), [In(sJ[0]), In(sJ[1])]), (0, xJ.useLayoutEffect)((() => {
        var JJ;
        const ZJ = eJ.current,
          sJ = iJ.current;
        iJ.current = {
          large: cJ,
          top: ZJ.offsetTop,
          height: ZJ.offsetHeight
        }, sJ.large === cJ || 0 === sJ.height || 0 === ZJ.offsetHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (JJ = SJ.current) || void 0 === JJ || JJ.cancel(), SJ.current = ZJ.animate([{
          transform: `translateY(${sJ.top-ZJ.offsetTop}px) scale(${sJ.height/ZJ.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [cJ, nJ, In(sJ[0]), In(sJ[1])]), (0, xJ.useEffect)((() => {
        const JJ = eJ.current,
          ZJ = new ResizeObserver((() => {
            iJ.current = {
              ...iJ.current,
              top: JJ.offsetTop,
              height: JJ.offsetHeight
            }
          }));
        return ZJ.observe(JJ.parentElement), () => {
          var JJ;
          ZJ.disconnect();
          for (const ZJ of hJ.current) ZJ.cancel();
          null === (JJ = SJ.current) || void 0 === JJ || JJ.cancel()
        }
      }), [eJ]);
      const [RJ, CJ] = sJ;
      return (0, HJ.jsxs)("div", {
        ref: eJ,
        className: qJ()("GreenvilleNavSign", {
          Large: cJ
        }),
        children: [(0, HJ.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== nJ && (0, HJ.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: nJ
          }), (0, HJ.jsx)(Ln, {
            blade: RJ,
            textRef: WJ
          })]
        }), CJ && (0, HJ.jsx)("div", {
          ref: PJ,
          className: "GreenvilleNavBlade",
          children: (0, HJ.jsx)(Ln, {
            blade: CJ
          })
        })]
      })
    }

    function Ln(JJ) {
      let {
        blade: ZJ,
        textRef: cJ
      } = JJ;
      return (0, HJ.jsxs)("span", {
        ref: cJ,
        className: "GreenvilleNavBladeText",
        children: [null !== ZJ.number && (0, HJ.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: ZJ.number
        }), (0, HJ.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [ZJ.street.shortName, " ", (0, HJ.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: ZJ.street.suffix
          })]
        })]
      })
    }
    const An = "4rem",
      bn = `translateY(${An}) scale(1.4)`,
      En = [{
        transform: bn,
        opacity: 0
      }, {
        transform: bn,
        opacity: 1,
        offset: .12
      }, {
        transform: bn,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Hn = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function an(JJ) {
      var ZJ;
      let {
        controller: cJ,
        nav: eJ
      } = JJ;
      (0, LJ.h)(rc, null), (0, LJ.h)(bs, null);
      const {
        t: sJ
      } = (0, bJ.y)(), nJ = (0, lJ.e)(), WJ = (0, xJ.useRef)(null), PJ = (0, xJ.useRef)(null), FJ = (0, xJ.useRef)(null), iJ = (0, xJ.useRef)(null), hJ = (0, xJ.useRef)(null), SJ = (0, xJ.useRef)(null), RJ = (0, uZ.g)("hiddenPlayerNames"), CJ = cJ.getPlace(), tJ = eJ.getAddress(), gJ = eJ.isInSewers(), pJ = CJ && function(JJ, ZJ, cJ, eJ, sJ) {
        if (eJ) return {
          key: "sewers",
          name: JJ("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (ZJ.kind) {
          case "hudTown":
            return "city" !== ZJ.place ? {
              key: ZJ.place,
              name: JJ(`greenvilleGame:${ZJ.place}`),
              eyebrow: null
            } : "tile" === cJ.kind ? {
              key: `place|${xe[cJ.district]}`,
              name: xe[cJ.district],
              eyebrow: null
            } : "outside" === cJ.kind ? {
              key: "city|outside",
              name: JJ("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const cJ = Re(JJ, ZJ.place);
            return {
              key: `place|${cJ}`,
              name: cJ,
              eyebrow: null
            }
          }
          case "hudHome": {
            const cJ = ZJ.isOwner ? JJ("greenvilleGame:placeYourHouse") : JJ("greenvilleGame:homePlayersHouse", {
                player: (0, Tc.f)(ZJ.ownerName, sJ)
              }),
              eJ = `home|${ZJ.ownerName}|${ZJ.houseName}`;
            return null === ZJ.houseName ? {
              key: eJ,
              name: cJ,
              eyebrow: null
            } : {
              key: eJ,
              name: ZJ.houseName,
              eyebrow: cJ
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: JJ("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(sJ, CJ, tJ, gJ, RJ), qJ = pJ ? pJ.key : null;
      if ((0, xJ.useLayoutEffect)((() => {
          var JJ, ZJ, cJ, eJ;
          if (null === qJ) return null === (cJ = iJ.current) || void 0 === cJ || cJ.cancel(), void(null === (eJ = hJ.current) || void 0 === eJ || eJ.cancel());
          if (WJ.current === qJ) return;
          if (WJ.current = qJ, nJ) return;
          const sJ = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          null === (JJ = iJ.current) || void 0 === JJ || JJ.cancel(), iJ.current = PJ.current.animate(sJ ? Hn : En, {
            duration: sJ ? 400 : 2200
          }), null === (ZJ = hJ.current) || void 0 === ZJ || ZJ.cancel(), !sJ && FJ.current && (hJ.current = FJ.current.animate(function(JJ) {
            const ZJ = `0 calc(${An} + ${(1.4-1)*JJ}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: ZJ,
              offset: .12
            }, {
              translate: ZJ,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(PJ.current.offsetHeight), {
            duration: 2200
          }))
        }), [qJ]), (0, xJ.useEffect)((() => () => {
          var JJ, ZJ;
          null === (JJ = iJ.current) || void 0 === JJ || JJ.cancel(), null === (ZJ = hJ.current) || void 0 === ZJ || ZJ.cancel()
        }), []), !CJ) return null;
      let jJ = "outside" === tJ.kind || gJ ? null : tJ;
      return !pJ || "plot" !== tJ.kind && "tile" !== tJ.kind ? pJ && jJ && (null === (ZJ = SJ.current) || void 0 === ZJ ? void 0 : ZJ.key) === pJ.key && (jJ = SJ.current.address) : SJ.current = {
        key: pJ.key,
        address: tJ
      }, (0, HJ.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [pJ && (0, HJ.jsx)(vn, {
          title: pJ,
          tagRef: PJ,
          job: gJ || "hudJob" !== CJ.kind ? null : CJ,
          home: gJ || "hudHome" !== CJ.kind ? null : CJ,
          sewers: gJ
        }), jJ && (0, HJ.jsx)(wn, {
          address: jJ,
          large: !pJ,
          rootRef: FJ
        })]
      })
    }

    function vn(JJ) {
      let {
        title: ZJ,
        tagRef: cJ,
        job: eJ,
        home: sJ,
        sewers: nJ
      } = JJ;
      return (0, HJ.jsxs)("div", {
        ref: cJ,
        className: qJ()("GreenvillePlaceTag", {
          Sewers: nJ
        }),
        role: "status",
        children: [null !== ZJ.eyebrow && (0, HJ.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: ZJ.eyebrow
        }), (0, HJ.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: ZJ.name
        }), eJ && (0, HJ.jsx)(zn, {
          job: eJ
        }), sJ && (0, HJ.jsx)(Vn, {
          home: sJ
        })]
      })
    }

    function zn(JJ) {
      let {
        job: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)(), {
        level: eJ,
        expInto: sJ,
        expNeeded: nJ
      } = ZJ, WJ = 0 === nJ;
      return (0, HJ.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, HJ.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, HJ.jsx)(wJ.b, {
            itemName: he[ZJ.job],
            amount: 0
          })
        }), (0, HJ.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: cJ("greenvilleGame:levelShort", {
            level: eJ
          })
        }), (0, HJ.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": WJ ? 100 : Math.round(sJ / nJ * 100),
          children: (0, HJ.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${WJ?1:Math.min(1,sJ/nJ)})`
            }
          })
        }), !WJ && (0, HJ.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, OJ.g)(sJ), "/", (0, OJ.g)(nJ)]
        }), WJ && (0, HJ.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: cJ("greenvilleGame:levelMax")
        }), null !== ZJ.status && (0, HJ.jsx)(Qn, {
          status: ZJ.status
        })]
      })
    }

    function Qn(JJ) {
      let {
        status: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)();
      switch (ZJ.kind) {
        case "hudTier":
          return (0, HJ.jsxs)("span", {
            className: qJ()("GreenvillePlaceChip", {
              Locked: ZJ.locked
            }),
            children: [ZJ.locked && (0, HJ.jsx)(nZ.e, {
              name: "lock"
            }), cJ(`greenvilleGame:${ZJ.tierKey}`)]
          });
        case "hudBay":
          return (0, HJ.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [cJ("greenvilleGame:demolitionBayObject", {
              material: cJ(`greenvilleGame:${ZJ.materialKey}`),
              object: cJ(`greenvilleGame:${ZJ.objectKey}`)
            }), (0, HJ.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, HJ.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${ZJ.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, HJ.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: cJ("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, HJ.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: cJ("greenvilleGame:farmGoldenChance", {
              percent: ZJ.goldenPercent
            })
          })
      }
    }

    function Vn(JJ) {
      let {
        home: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, bJ.y)();
      return ZJ.pvp || ZJ.parkour || !ZJ.visitorsAllowed ? (0, HJ.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [ZJ.pvp && (0, HJ.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: cJ("greenvilleGame:houseChipPvp")
        }), ZJ.parkour && (0, HJ.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: cJ("greenvilleGame:houseChipParkour")
        }), !ZJ.visitorsAllowed && (0, HJ.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, HJ.jsx)(nZ.e, {
            name: "lock"
          }), cJ("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Gn = "greenvilleTutorialView",
      kn = "target",
      dn = "home",
      Mn = `${PJ}go`,
      Yn = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function un(JJ) {
      return null === JJ ? "" : "jobs" === JJ.kind ? JJ.kind : `${JJ.owner}|${JJ.lineKey}|${JJ.action}`
    }
    class On {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.markers = JJ, this.ph = ZJ, this.send = cJ, this.pacer = eJ, this.celebrate = sJ, this.nav = nJ, this.view = Yn, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = () => {
          this.press(Mn)
        }, this.goTo = JJ => {
          this.waiting = this.waiting.filter((JJ => {
            let {
              command: ZJ
            } = JJ;
            return !ZJ.startsWith(`${Mn} `)
          })), this.press(`${Mn} ${JJ}`)
        }, this.skip = JJ => {
          this.press(`${PJ}skip ${JJ}`)
        }, this.GR = JJ => {
          const ZJ = this.view.picker;
          null === ZJ || ZJ.movingIn || JJ === this.picks.getLatest() || (this.picks.pushLatest(JJ), this.set({
            ...this.view,
            picker: {
              ...ZJ,
              selected: this.picks.getLatest()
            }
          }))
        }, this.moveIn = () => {
          const JJ = this.view.picker;
          null === JJ || JJ.movingIn || (this.queue({
            command: `${PJ}movein`,
            picker: !0
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, 15e3), this.set({
            ...this.view,
            picker: {
              ...JJ,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const JJ = this.view.picker;
          null !== JJ && this.set({
            ...this.view,
            picker: {
              ...JJ,
              selected: this.picks.getLatest()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const JJ = this.view.picker;
          null !== JJ && void 0 !== JJ && JJ.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...JJ,
              selected: this.picks.getLatest(),
              movingIn: !1
            }
          }))
        }, this.flush = () => {
          if (!this.flushing) {
            for (this.flushing = !0; this.waiting.length > 0 && this.pacer.tryStart();) this.send(this.waiting.shift().command);
            this.flushing = !1
          }
        }, this.picks = new JZ("", eJ, (JJ => {
          cJ(`${PJ}try ${JJ}`)
        }), this.showLatestPick), this.unsubscribePacer = eJ.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      yh(JJ) {
        switch (JJ[0]) {
          case "tutCard": {
            const [, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ] = JJ;
            this.setCard({
              kind: "step",
              owner: ZJ,
              lineKey: cJ,
              byDevice: eJ,
              count: sJ,
              goal: nJ,
              action: WJ,
              target: PJ && {
                x: PJ[0],
                y: PJ[1],
                z: PJ[2],
                labelKey: PJ[3]
              },
              skippable: xJ
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: JJ[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var ZJ;
            const [, cJ, eJ, sJ] = JJ, nJ = this.view.picker;
            sJ && this.picks.takeAnswer(), this.picks.confirm(eJ), this.set({
              ...this.view,
              picker: {
                houses: cJ.map((JJ => {
                  let [ZJ, cJ, eJ] = JJ;
                  return {
                    schemName: ZJ,
                    icon: cJ,
                    titleKey: eJ
                  }
                })),
                selected: this.picks.getLatest(),
                movingIn: null !== (ZJ = null === nJ || void 0 === nJ ? void 0 : nJ.movingIn) && void 0 !== ZJ && ZJ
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
            this.celebrate(JJ[1], JJ[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: JJ[1]
            })
        }
      }
      getTarget() {
        const JJ = this.view.card;
        return "step" === (null === JJ || void 0 === JJ ? void 0 : JJ.kind) ? JJ.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const JJ = this.nav.getHomeGate(),
          ZJ = this.getTarget();
        return null === JJ || ZJ && Math.hypot(ZJ.x - JJ[0], ZJ.z - JJ[1]) < 12 ? null : JJ
      }
      frame(JJ, ZJ) {
        if (this.markers.setRender(JJ), !this.markers.hasMarkers()) return;
        const cJ = this.getTarget();
        cJ && this.markers.update(kn, cJ.x, cJ.y + 1, cJ.z, ZJ);
        const eJ = ZJ && this.getShownHome();
        eJ && this.markers.update(dn, eJ[0], 2, eJ[1], ZJ)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
      }
      setCard(JJ) {
        un(JJ) !== un(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((JJ => {
          let {
            picker: ZJ
          } = JJ;
          return ZJ
        }))), this.set({
          ...this.view,
          card: JJ
        });
        const ZJ = this.getTarget();
        this.nav.setGoal(ZJ && {
          x: ZJ.x,
          z: ZJ.z
        })
      }
      set(JJ) {
        this.view = JJ, this.ph(JJ)
      }
      press(JJ) {
        const ZJ = this.waiting.some((ZJ => ZJ.command === JJ));
        this.pressed.has(JJ) || ZJ || (this.pressed.set(JJ, setTimeout((() => {
          this.pressed.delete(JJ)
        }), 3e3)), this.queue({
          command: JJ,
          picker: !1
        }))
      }
      forgetPresses() {
        for (const JJ of this.pressed.values()) clearTimeout(JJ);
        this.pressed.clear()
      }
      queue(JJ) {
        this.waiting.push(JJ), this.flush()
      }
      dropPickerPresses() {
        this.picks.clear(), this.waiting = this.waiting.filter((JJ => {
          let {
            picker: ZJ
          } = JJ;
          return !ZJ
        })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
    }
    const Kn = "GreenvilleHousePickerTitle";

    function Nn() {}

    function yn(JJ) {
      let {
        controller: ZJ
      } = JJ;
      (0, LJ.h)(Gn, null);
      const cJ = ZJ.getView().picker;
      return (0, HJ.jsx)(iZ.e, {
        show: null !== cJ,
        forcePointerUnlock: null !== cJ,
        close: Nn,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== cJ && (0, HJ.jsx)(Dn, {
          picker: cJ,
          controller: ZJ
        })
      })
    }

    function Dn(JJ) {
      let {
        picker: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Kn,
        children: [(0, HJ.jsx)("h2", {
          id: Kn,
          className: "GreenvilleHousePickerTitle",
          children: eJ("greenvilleGame:tutPickerTitle")
        }), (0, HJ.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: ZJ.houses.map((JJ => {
            let {
              schemName: sJ,
              icon: nJ,
              titleKey: WJ
            } = JJ;
            const PJ = sJ === ZJ.selected;
            return (0, HJ.jsxs)("button", {
              type: "button",
              className: qJ()("GreenvilleHousePickerHouse", {
                Selected: PJ
              }),
              "aria-pressed": PJ,
              disabled: ZJ.movingIn,
              "data-pad-default-focus": PJ || void 0,
              onClick: () => {
                cJ.GR(sJ)
              },
              children: [(0, HJ.jsx)("img", {
                src: `/textures/games/greenville/${nJ}`,
                alt: "",
                draggable: !1
              }), (0, HJ.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: eJ(`greenvilleGame:${WJ}`)
              })]
            }, sJ)
          }))
        }), (0, HJ.jsx)(WZ.o, {
          className: "GreenvilleHousePickerMoveIn",
          loading: ZJ.movingIn,
          onClick: cJ.moveIn,
          children: eJ("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Bn = cJ(39988);
    const rn = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function mn(JJ) {
      let {
        controller: ZJ,
        hud: cJ
      } = JJ;
      (0, LJ.h)(Gn, null);
      const eJ = ZJ.getView().card;
      return (0, HJ.jsxs)(HJ.Fragment, {
        children: ["step" === (null === eJ || void 0 === eJ ? void 0 : eJ.kind) && (0, HJ.jsx)(fn, {
          card: eJ,
          controller: ZJ,
          hud: cJ
        }), "jobs" === (null === eJ || void 0 === eJ ? void 0 : eJ.kind) && (0, HJ.jsx)(Xn, {
          card: eJ,
          controller: ZJ
        })]
      })
    }

    function fn(JJ) {
      let {
        card: ZJ,
        controller: cJ,
        hud: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, bJ.y)(), {
        isTouchScreen: nJ
      } = (0, jJ.n)(["isTouchScreen"]);
      (0, LJ.h)(rc, null);
      const WJ = eJ.getPlace(),
        PJ = "hudJob" === (null === WJ || void 0 === WJ ? void 0 : WJ.kind) && "quarry" === WJ.place,
        xJ = sJ(`greenvilleGame:${ZJ.lineKey}${ZJ.byDevice&&nJ?"Touch":""}`, {
          count: (0, OJ.g)(ZJ.count),
          goal: (0, OJ.g)(ZJ.goal),
          target: ZJ.target && sJ(ZJ.target.labelKey)
        }),
        FJ = ZJ.goal > 0,
        iJ = "go" === ZJ.action && (0, HJ.jsxs)(WZ.o, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: cJ.go,
          children: [sJ("greenvilleGame:tutGo"), !nJ && !PJ && (0, HJ.jsx)(Ts.b, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, HJ.jsxs)(Tn, {
        heading: (0, HJ.jsxs)(HJ.Fragment, {
          children: [(0, HJ.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: xJ
          }), FJ && (0, HJ.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, OJ.g)(Math.min(ZJ.count, ZJ.goal)), "/", (0, OJ.g)(ZJ.goal)]
          })]
        }),
        compactAction: iJ,
        children: [FJ && (0, HJ.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, HJ.jsx)("span", {
            style: {
              width: `${Math.min(100,100*ZJ.count/ZJ.goal)}%`
            }
          })
        }), (iJ || ZJ.skippable) && (0, HJ.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [iJ, ZJ.skippable && (0, HJ.jsx)(Un, {
            owner: ZJ.owner,
            controller: cJ
          })]
        })]
      })
    }

    function Xn(JJ) {
      let {
        card: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return (0, HJ.jsxs)(Tn, {
        heading: (0, HJ.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: eJ("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, HJ.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: ZJ.places.map((JJ => (0, HJ.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, HJ.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, HJ.jsx)(wJ.b, {
                itemName: he[rn[JJ]],
                amount: 0
              })
            }), (0, HJ.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Re(eJ, JJ)
            }), (0, HJ.jsx)(WZ.o, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                cJ.goTo(JJ)
              },
              children: eJ("greenvilleGame:tutGo")
            })]
          }, JJ)))
        }), (0, HJ.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, HJ.jsx)(Un, {
            owner: "guide",
            controller: cJ
          })
        })]
      })
    }

    function Un(JJ) {
      let {
        owner: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, bJ.y)();
      return (0, HJ.jsx)(WZ.i, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          cJ.skip(ZJ)
        },
        children: eJ("guide" === ZJ ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function Tn(JJ) {
      let {
        heading: ZJ,
        compactAction: cJ,
        children: eJ
      } = JJ;
      const sJ = (0, Bn.f)(),
        [nJ, WJ] = (0, xJ.useState)(!1),
        PJ = sJ && !nJ;
      return (0, HJ.jsxs)("div", {
        className: qJ()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: PJ
        }),
        children: [(0, HJ.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [sJ && (0, HJ.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": nJ,
            ...(0, os.g)((() => {
              WJ(!nJ)
            }), "pointerup"),
            children: [ZJ, (0, HJ.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: nJ ? "\u25b4" : "\u25be"
            })]
          }), !sJ && ZJ, PJ && cJ]
        }), !PJ && eJ]
      })
    }

    function JW(JJ) {
      let {
        controller: ZJ
      } = JJ;
      (0, LJ.h)(Gn, null), (0, LJ.h)(Es, null);
      const {
        isTouchScreen: cJ
      } = (0, jJ.n)(["isTouchScreen"]), {
        t: eJ
      } = (0, bJ.y)(), sJ = ZJ.getTarget(), nJ = ZJ.getShownHome();
      return null === sJ && null === nJ ? null : (0, HJ.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== sJ && (0, HJ.jsx)(Ne, {
          bind: ZJ.markers.bindMarker(kn),
          house: !0,
          label: eJ(sJ.labelKey),
          extra: cJ && (0, HJ.jsx)(nZ.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, HJ.jsx)(nZ.e, {
            name: "flag"
          })
        }), null !== nJ && (0, HJ.jsx)(Ne, {
          bind: ZJ.markers.bindMarker(dn),
          house: !0,
          label: eJ("greenvilleGame:tutMarkHome"),
          children: (0, HJ.jsx)(nZ.e, {
            name: "house"
          })
        })]
      })
    }
    const ZW = function(JJ, ZJ, cJ, sJ) {
      let nJ, {
        localPlayerId: WJ
      } = sJ;
      const PJ = new gJ((JJ => {
          FJ.j.ph(tJ, JJ)
        })),
        pJ = new Ie((JJ => {
          FJ.j.ph(je, JJ)
        })),
        qJ = {
          onGain: () => {
            nJ.playSound(WJ, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (JJ, ZJ) => {
            nJ.playSound(WJ, "pickUp", .3, 1 + .5 * JJ / Math.max(1, ZJ - 1))
          }
        },
        jJ = [],
        IJ = {
          open: JJ => {
            for (const ZJ of jJ) ZJ !== JJ && ZJ.onMenuClosed();
            (0, RJ.C)()
          },
          close: RJ.n,
          dismiss: RJ.r
        },
        wJ = new iJ.b,
        LJ = new nc((JJ => {
          FJ.j.ph(ec, JJ)
        }), IJ, (JJ => {
          nJ.sendCommand(null === JJ ? eJ : `${eJ} ${JJ}`)
        }), wJ),
        AJ = new sZ((JJ => {
          FJ.j.ph(cZ, JJ)
        }), IJ, (JJ => {
          nJ.sendCommand(`demolition pick ${JJ}`)
        }), wJ),
        bJ = new EZ((JJ => {
          FJ.j.ph(AZ, JJ)
        }), IJ, (JJ => {
          nJ.sendCommand(`garage pick ${JJ}`)
        }), wJ),
        EJ = new ze((JJ => {
          FJ.j.ph(ae, JJ)
        })),
        HJ = new fc((JJ => {
          FJ.j.ph(rc, JJ)
        }), (JJ => {
          FJ.j.ph(mc, JJ)
        })),
        aJ = new vs(function(JJ) {
          return "profIsland" === JJ ? sn : en
        }(cJ), (JJ => {
          FJ.j.ph(bs, JJ)
        }), (JJ => {
          FJ.j.ph(Es, JJ)
        }), (JJ => {
          FJ.j.ph(Hs, JJ)
        })),
        vJ = new fe((JJ => {
          FJ.j.ph(re, JJ)
        }), IJ, aJ);
      let zJ = null,
        QJ = null;
      const VJ = new MZ((JJ => {
          FJ.j.ph(kZ, JJ)
        }), (JJ => {
          FJ.j.ph(dZ, JJ)
        }), IJ, (JJ => {
          nJ.sendCommand(JJ)
        }), wJ),
        GJ = new bc((JJ => {
          FJ.j.ph(wc, JJ)
        }), (JJ => {
          FJ.j.ph(Lc, JJ)
        }), IJ, (JJ => {
          nJ.sendCommand(JJ)
        }), wJ),
        dJ = new Cn((JJ => {
          FJ.j.ph(Sn, JJ)
        }), IJ, ((JJ, ZJ) => {
          nJ.sendCommand(`smuggle ${JJ} ${ZJ}`)
        }), wJ, (() => {
          (0, hJ.c)(nJ, WJ)
        }));
      jJ.push(LJ, AJ, bJ, VJ, GJ, dJ, vJ);
      let MJ = null,
        YJ = null,
        uJ = null;
      return {
        onCreate: JJ => {
          nJ = JJ, aJ.start(JJ), zJ = new Be(EJ), QJ = new On(new CJ.c(De, "greenvilleGame:marketDistance"), (JJ => {
            FJ.j.ph(Gn, JJ)
          }), (ZJ => {
            JJ.sendCommand(ZJ)
          }), wJ, pJ.celebrate, aJ), MJ = (0, RJ.P)((0, xJ.createElement)(xJ.Fragment, null, (0, xJ.createElement)(kJ, {
            controller: PJ
          }), (0, xJ.createElement)(be, {
            controller: pJ
          }), (0, xJ.createElement)(Ke, {
            market: EJ,
            markers: zJ
          }), (0, xJ.createElement)(JW, {
            controller: QJ
          }), (0, xJ.createElement)(yn, {
            controller: QJ
          }), (0, xJ.createElement)(Ge, {
            controller: EJ
          }), (0, xJ.createElement)(an, {
            controller: HJ,
            nav: aJ
          }), (0, xJ.createElement)(Pn, {
            controller: HJ
          }), (0, xJ.createElement)(Ce, {
            controller: HJ
          }, (0, xJ.createElement)(mn, {
            controller: QJ,
            hud: HJ
          }), (0, xJ.createElement)(XJ, {
            sounds: qJ
          }), (0, xJ.createElement)(Jn, {
            controller: aJ,
            onOpen: vJ.open
          }), (0, xJ.createElement)(Bc, {
            controller: GJ
          }), (0, xJ.createElement)(de, {
            controller: EJ
          }), (0, xJ.createElement)(cc, {
            controller: VJ
          })), (0, xJ.createElement)(Fn, {
            controller: HJ
          })), {
            content: (0, xJ.createElement)(xJ.Fragment, null, (0, xJ.createElement)(Fc, {
              controller: LJ
            }), (0, xJ.createElement)(LZ, {
              controller: AJ
            }), (0, xJ.createElement)(vZ, {
              controller: bJ
            }), (0, xJ.createElement)(Zc, {
              controller: VJ
            }), (0, xJ.createElement)(yc, {
              controller: GJ
            }), (0, xJ.createElement)(pn, {
              controller: dJ
            }), (0, xJ.createElement)(Xs, {
              controller: vJ,
              nav: aJ
            })),
            onClose: () => {
              for (const JJ of jJ) JJ.onMenuClosed()
            }
          }), YJ = (0, RJ.I)(vJ.open), uJ = (0, SJ.v)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: vJ.open
          })
        },
        onClose: () => {
          MJ(), YJ(), uJ(), aJ.dispose(), LJ.dropPresses(), AJ.dropPresses(), bJ.dropPresses(), zJ.waypoints.dispose(), VJ.dropPresses(), GJ.dropPresses(), QJ.dispose(), dJ.dropPresses(), wJ.dispose()
        },
        onAfterRender: (JJ, ZJ) => {
          const cJ = nJ.getPositionView(WJ);
          zJ.frame(ZJ, cJ), QJ.frame(ZJ, cJ), aJ.frame(ZJ, cJ, nJ.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          "greenvilleBackpack" === JJ ? PJ.yh(ZJ) : "greenvilleOreBuyer" === JJ ? LJ.yh(ZJ) : "greenvilleLumberMill" === JJ ? VJ.yh(ZJ) : "greenvilleDemolition" === JJ ? AJ.yh(ZJ) : "greenvilleGarage" === JJ ? bJ.yh(ZJ) : "greenvilleFarmBoard" === JJ ? GJ.yh(ZJ) : "greenvilleSmuggler" === JJ ? dJ.yh(ZJ) : "greenvilleMarket" === JJ ? EJ.yh(ZJ) : "greenvilleHud" === JJ ? HJ.yh(ZJ) : "greenvilleLevelUp" === JJ ? pJ.yh(ZJ) : "greenvillePlots" === JJ ? aJ.yh(ZJ) : "greenvilleMapMarkers" === JJ ? aJ.receiveMarkers(ZJ) : "greenvilleTutorial" === JJ && QJ.yh(ZJ)
        }
      }
    }
  },
  41127: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      c: () => WJ
    });
    var eJ = cJ(5835);
    const sJ = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      nJ = [150, 150, 150],
      WJ = -2147483648;
    class PJ {
      constructor(JJ) {
        this.averages = JJ, this.byId = new Map
      }
      get(JJ) {
        var ZJ, cJ, WJ, PJ, xJ;
        const FJ = this.byId.get(JJ);
        if (void 0 !== FJ) return FJ;
        const iJ = null !== (ZJ = null === (cJ = eJ.k[JJ]) || void 0 === cJ ? void 0 : cJ.name) && void 0 !== ZJ ? ZJ : "",
          hJ = iJ.split("|")[0],
          SJ = null !== (WJ = this.averages[iJ]) && void 0 !== WJ ? WJ : this.averages[hJ],
          RJ = null !== (PJ = null !== (xJ = null === SJ || void 0 === SJ ? void 0 : SJ[0]) && void 0 !== xJ ? xJ : sJ[hJ]) && void 0 !== PJ ? PJ : 0 === (null === SJ || void 0 === SJ ? void 0 : SJ.length) ? null : nJ;
        return this.byId.set(JJ, RJ), RJ
      }
      getDrawnIds() {
        const JJ = new Uint8Array(65536);
        for (let ZJ = 1; ZJ < 65536; ZJ++) void 0 !== eJ.k[ZJ] && null !== this.get(ZJ) && (JJ[ZJ] = 1);
        return JJ
      }
      drawPixel(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const PJ = function(JJ, ZJ, cJ) {
            const eJ = JJ - ZJ + (JJ - cJ);
            return Math.max(.65, Math.min(1.2, .97 + .055 * eJ))
          }(eJ, sJ === WJ ? eJ : sJ, nJ === WJ ? eJ : nJ),
          xJ = this.get(cJ);
        JJ[ZJ] = xJ[0] * PJ, JJ[ZJ + 1] = xJ[1] * PJ, JJ[ZJ + 2] = xJ[2] * PJ, JJ[ZJ + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);