export const id = 229;
export const ids = [229];
export const modules = {
  35860: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      f: () => AC,
      h: () => PC
    });
    var oC = lC(81);
    const aC = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(CC) {
        var DC;
        return null !== (DC = this.inFlight.get(CC)) && void 0 !== DC ? DC : 0
      }
      setInFlight(CC, DC) {
        this.getInFlight(CC) !== DC && (this.inFlight.set(CC, DC), this.notify())
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      getLanding(CC) {
        var DC, lC;
        return null !== (DC = null === (lC = this.landings.get(CC)) || void 0 === lC ? void 0 : lC.at(-1)) && void 0 !== DC ? DC : null
      }
      hasLanding(CC, DC) {
        var lC, oC;
        return null !== (lC = null === (oC = this.landings.get(CC)) || void 0 === oC ? void 0 : oC.includes(DC)) && void 0 !== lC && lC
      }
      addLanding(CC, DC) {
        var lC;
        const oC = null !== (lC = this.landings.get(CC)) && void 0 !== lC ? lC : [];
        return this.landings.set(CC, [...oC, DC]), this.notify(), () => {
          this.landings.set(CC, this.landings.get(CC).filter((CC => CC !== DC))), this.notify()
        }
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
    };

    function PC(CC, DC) {
      const [lC, PC] = (0, oC.useState)((() => aC.getInFlight(CC)));
      return (0, oC.useLayoutEffect)((() => {
        const DC = () => {
          PC(aC.getInFlight(CC))
        };
        return DC(), aC.subscribe(DC)
      }), [CC]), Math.max(0, DC - lC)
    }

    function AC(CC, DC) {
      let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, oC.useLayoutEffect)((() => {
        if (lC) return aC.addLanding(CC, DC.current)
      }), [CC, DC, lC])
    }
  },
  41663: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    var oC = lC(41672);
    async function aC() {
      const {
        averageColors: CC
      } = await lC.e(239).then((() => lC(36008)));
      return new oC.e(CC)
    }
  },
  41632: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC
    });
    var oC = lC(38808),
      aC = lC(1312),
      PC = lC(1386),
      AC = lC(40568),
      KC = lC(40619);
    class LC {
      constructor(CC, DC) {
        var lC;
        this.classes = CC, this.distanceKey = DC, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.uQ = !1, this.aE = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.aE), null === (lC = window.visualViewport) || void 0 === lC || lC.addEventListener("resize", this.aE)
      }
      bindMarker(CC) {
        const DC = this.refs.get(CC);
        if (DC) return DC;
        const lC = DC => {
          var oC;
          null === (oC = this.markers.get(CC)) || void 0 === oC || oC.stopObserving(), this.markers.delete(CC), DC && !this.uQ ? (this.markers.set(CC, this.mount(DC)), this.refs.set(CC, lC)) : this.refs.delete(CC)
        };
        return this.refs.set(CC, lC), lC
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(CC) {
        this.render = CC
      }
      update(CC, DC, lC, oC, aC) {
        const PC = this.markers.get(CC);
        PC && (PC.target ??= [0, 0, 0], PC.target[0] = DC, PC.target[1] = lC, PC.target[2] = oC, this.place(PC), this.TD(PC, aC && Math.hypot(DC - aC[0], lC - aC[1], oC - aC[2])))
      }
      dispose() {
        var CC;
        this.uQ = !0, window.removeEventListener("resize", this.aE), null === (CC = window.visualViewport) || void 0 === CC || CC.removeEventListener("resize", this.aE);
        for (const DC of this.markers.values()) DC.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(CC) {
        const {
          render: DC,
          viewport: lC
        } = this;
        if (!DC || !CC.target) return;
        const oC = (50 - DC.screenBandPct.y) / 100 * lC.height,
          aC = {
            x: CC.halfSize.width + 8,
            top: CC.halfSize.height + 8,
            bottom: CC.halfSize.height + CC.labelsBelow + oC
          },
          PC = DC.projectWorldPosToViewport(CC.target),
          LC = null !== PC && void 0 !== PC ? PC : DC.projectWorldPosToScreenPos(CC.target),
          vC = (0, KC.e)({
            x: LC.x,
            y: LC.y,
            text: PC
          }, aC, lC);
        (0, AC.e)(CC.root, Math.round(100 * vC.x) / 100, Math.round(100 * vC.y) / 100)
      }
      TD(CC, DC) {
        if (null === DC) return void(null !== CC.metres && (CC.metres = null, CC.distance.textContent = ""));
        const lC = Date.now();
        (null === CC.metres || (0, oC.c)(DC, CC.metres, CC.metresShownAt)) && (CC.metres = Math.round(DC), CC.metresShownAt = lC, CC.distance.textContent = (0, aC.A)(PC.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(CC.metres)
        }))
      }
      mount(CC) {
        const DC = {
            root: CC,
            distance: CC.querySelector(`.${this.classes.distance}`),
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
          lC = CC.querySelector(`.${this.classes.labels}`),
          oC = new ResizeObserver((() => {
            DC.halfSize = {
              width: Math.max(CC.offsetWidth, lC.offsetWidth) / 2,
              height: CC.offsetHeight / 2
            }, DC.labelsBelow = lC.offsetTop + lC.offsetHeight - CC.offsetHeight, this.place(DC)
          }));
        return oC.observe(CC, {
          box: "border-box"
        }), oC.observe(lC, {
          box: "border-box"
        }), DC.stopObserving = () => {
          oC.disconnect()
        }, DC
      }
    }
  },
  41646: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => NP
    });
    const oC = "ore sell",
      aC = "lumber ",
      PC = "farm ",
      AC = ["market", "demolition", "mining", "woodcutting", "farming"],
      KC = "tutorial ";
    var LC = lC(81),
      vC = lC(29),
      bC = lC(40654),
      cC = lC(40774),
      hC = lC(3603),
      kC = lC(3597),
      QC = lC(41632);
    const rC = "greenvilleBackpackView";
    class yC {
      constructor(CC) {
        this.zb = CC, this.view = null, this.arrivalToken = 0, this.showToken = 0
      }
      getView() {
        return this.view
      }
      nc(CC) {
        if ("hide" === CC[0]) this.view = null;
        else if ("show" === CC[0]) {
          const DC = CC[3];
          this.view = {
            mc: CC[1],
            shardsPerItem: CC[2],
            total: DC.reduce(((CC, DC) => {
              let [, lC] = DC;
              return CC + lC
            }), 0),
            contents: DC,
            arrival: null,
            showToken: ++this.showToken
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${CC[0]} with no backpack shown`);
          {
            var DC, lC;
            const oC = CC[1],
              aC = this.view.contents.find((CC => {
                let [DC] = CC;
                return DC === oC
              })),
              PC = this.view.contents.filter((CC => {
                let [DC] = CC;
                return DC !== oC
              })),
              AC = null !== (DC = null === aC || void 0 === aC ? void 0 : aC[1]) && void 0 !== DC ? DC : 0,
              KC = null !== (lC = null === aC || void 0 === aC ? void 0 : aC[2]) && void 0 !== lC ? lC : 0;
            "shard" === CC[0] ? this.view = {
              ...this.view,
              contents: [...PC, [oC, AC, KC + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...PC, [oC, AC + 1, 0]],
              arrival: {
                item: oC,
                token: ++this.arrivalToken,
                fromShards: KC > 0
              }
            }
          }
        }
        this.zb(this.view)
      }
    }
    var iC = lC(1214),
      XC = lC.n(iC),
      RC = lC(22),
      EC = lC(38756),
      xC = lC(2203),
      nC = lC(1692),
      wC = lC(2282),
      uC = lC(1312);
    const jC = "data:image/png;base64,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";
    var SC = lC(1431);
    const BC = (0, LC.forwardRef)((function(CC, DC) {
      let {
        contents: lC,
        mc: oC,
        full: aC,
        children: PC
      } = CC;
      const AC = [...lC].sort(((CC, DC) => {
        let [lC] = CC, [oC] = DC;
        return lC.localeCompare(oC)
      }));
      let KC = 0;
      return (0, SC.jsxs)("div", {
        ref: DC,
        className: "GreenvilleBackpackBag",
        children: [PC, (0, SC.jsx)("img", {
          className: XC()("GreenvilleBackpackArt", {
            Full: aC
          }),
          src: jC,
          alt: "",
          draggable: !1
        }), (0, SC.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: AC.map((CC => {
            let [DC, lC] = CC;
            const aC = Math.min(1 - KC, lC / oC),
              PC = (0, SC.jsx)(ZC, {
                item: DC,
                below: KC,
                share: aC
              }, DC);
            return KC += aC, PC
          }))
        })]
      })
    }));

    function sC() {
      const CC = new Image;
      CC.src = jC, CC.decode().catch((CC => {
        console.error("[greenville] backpack art failed to load", CC)
      }))
    }
    const ZC = (0, LC.memo)((function(CC) {
        let {
          item: DC,
          below: lC,
          share: oC
        } = CC;
        return (0, SC.jsx)("div", {
          className: "GreenvilleBackpackOre",
          style: {
            bottom: `calc(var(--rise) * ${lC})`,
            height: `calc(var(--rise) * ${oC} + var(--slant))`
          },
          children: Array.from({
            length: 18
          }, ((CC, lC) => (0, SC.jsx)("div", {
            className: "GreenvilleBackpackOreTile",
            children: (0, SC.jsx)(xC.c, {
              itemName: DC,
              amount: 0
            })
          }, lC)))
        })
      })),
      UC = [{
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
      TC = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let dC = 1;

    function MC(CC) {
      let {
        controller: DC
      } = CC;
      (0, nC.k)(rC, null), (0, LC.useEffect)(sC, []);
      const lC = DC.getView();
      return null === lC ? null : (0, SC.jsx)(EC.f, {
        placement: "bottomLeft",
        children: (0, SC.jsx)(IC, {
          view: lC
        })
      })
    }

    function IC(CC) {
      let {
        view: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)(), {
        isTouchScreen: oC
      } = (0, RC.n)(["isTouchScreen"]), [aC, PC] = (0, LC.useState)([]), AC = (0, LC.useRef)(null), KC = (0, LC.useRef)(null), vC = (0, LC.useRef)([]), bC = (0, LC.useRef)({
        arrival: DC.arrival,
        showToken: DC.showToken
      }), {
        arrival: cC,
        showToken: hC
      } = DC;
      (0, LC.useLayoutEffect)((() => {
        var CC;
        if (hC !== bC.current.showToken) PC([]);
        else if (null !== cC && cC.token !== (null === (CC = bC.current.arrival) || void 0 === CC ? void 0 : CC.token) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const CC = {
            id: dC++,
            item: cC.item,
            fromShards: cC.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          PC((DC => DC.length < 6 ? [...DC, CC] : DC))
        }
        bC.current = {
          arrival: cC,
          showToken: hC
        }
      }), [cC, hC]), (0, LC.useEffect)((() => () => {
        for (const CC of vC.current) CC.cancel()
      }), []);
      const kC = (0, LC.useCallback)((() => {
          for (const CC of vC.current) CC.cancel();
          vC.current = [AC.current.animate(UC, {
            duration: 300,
            easing: "ease-out"
          }), KC.current.animate(TC, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        QC = (0, LC.useCallback)((CC => {
          PC((DC => DC.filter((DC => DC.id !== CC)))), kC()
        }), [kC]),
        rC = DC.total - aC.length,
        yC = rC >= DC.mc,
        iC = DC.contents.map((CC => {
          let [lC, oC, PC] = CC;
          const AC = aC.filter((CC => CC.item === lC)),
            KC = AC.some((CC => CC.fromShards));
          return [lC, oC - AC.length, KC ? DC.shardsPerItem : PC]
        })),
        EC = iC.filter((CC => {
          let [, DC, lC] = CC;
          return DC > 0 || lC > 0
        })).reverse().slice(0, 4),
        nC = (0, wC.q)("SpecialAction2");
      return (0, SC.jsxs)("div", {
        className: "GreenvilleBackpack",
        children: [(0, SC.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, SC.jsx)("span", {
            ref: KC,
            className: XC()("GreenvilleBackpackTotal", {
              Full: yC
            }),
            children: rC
          }), (0, SC.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", DC.mc]
          })]
        }), (0, SC.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, SC.jsx)(BC, {
            ref: AC,
            contents: iC,
            mc: DC.mc,
            full: yC,
            children: aC.map((CC => (0, SC.jsx)(qC, {
              drop: CC,
              onLanded: QC
            }, CC.id)))
          }), (0, SC.jsxs)("div", {
            className: "GreenvilleBackpackInfo",
            children: [EC.length > 0 && (0, SC.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: EC.map((CC => {
                let [lC, oC, aC] = CC;
                return (0, SC.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, SC.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, SC.jsx)(xC.c, {
                      itemName: lC,
                      amount: 0
                    })
                  }), oC > 0 && (0, SC.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", oC]
                  }), aC > 0 && (0, SC.jsx)(eC, {
                    shards: aC,
                    shardsPerItem: DC.shardsPerItem
                  })]
                }, lC)
              }))
            }), yC && (0, SC.jsxs)("div", {
              className: "GreenvilleBackpackFullLine",
              role: "status",
              children: [(0, SC.jsx)("span", {
                className: "GreenvilleBackpackFullTitle SmallTextBold",
                children: lC("greenvilleGame:backpackFull")
              }), oC && (0, SC.jsx)("span", {
                className: "SmallTextLight",
                children: lC("greenvilleGame:backpackReturnTouch")
              }), !oC && null !== nC && (0, SC.jsx)("span", {
                className: "SmallTextLight",
                children: lC("greenvilleGame:backpackReturnDesktop", {
                  key: (0, wC.n)(nC)
                })
              })]
            })]
          })]
        })]
      })
    }

    function eC(CC) {
      let {
        shards: DC,
        shardsPerItem: lC
      } = CC;
      return (0, SC.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: lC
        }, ((CC, lC) => (0, SC.jsx)("span", {
          className: XC()("GreenvilleBackpackShard", {
            Filled: lC < DC
          })
        }, lC)))
      })
    }

    function qC(CC) {
      let {
        drop: DC,
        onLanded: lC
      } = CC;
      const oC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        const {
          driftEm: CC,
          spinDeg: aC
        } = DC, PC = oC.current.animate([{
          transform: `translate(${CC}em, -3.2em) rotate(${aC}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*CC}em, -2.4em) rotate(${.7*aC}deg) scale(1.1)`,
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
        return PC.onfinish = () => {
          lC(DC.id)
        }, () => {
          PC.onfinish = null, PC.cancel()
        }
      }), [DC, lC]), (0, SC.jsx)("div", {
        ref: oC,
        className: "GreenvilleBackpackFalling",
        children: (0, SC.jsx)(xC.c, {
          itemName: DC.item,
          amount: 0
        })
      })
    }
    var tC = lC(100),
      FC = lC(35868),
      JC = lC(3564),
      OC = lC(3875),
      VC = lC(35860);
    const HC = "gold",
      WC = "Gold Coin";

    function mC() {
      var CC, DC;
      return null !== (CC = null === (DC = (0, JC.h)("currencyAmounts")) || void 0 === DC ? void 0 : DC[HC].amount) && void 0 !== CC ? CC : 0
    }
    const fC = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      GC = [{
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
    let gC = 1;

    function zC(CC) {
      var DC;
      let {
        sounds: lC
      } = CC;
      const oC = null === (DC = (0, JC.h)("currencyAmounts")) || void 0 === DC ? void 0 : DC[HC];
      return !oC || oC.hidden ? null : (0, SC.jsx)(YC, {
        gold: oC.amount,
        sounds: lC
      })
    }

    function YC(CC) {
      let {
        gold: DC,
        sounds: lC
      } = CC;
      const oC = (0, OC.c)(),
        [aC, PC] = (0, LC.useState)([]),
        AC = (0, LC.useRef)(null),
        KC = (0, LC.useRef)(null),
        vC = (0, LC.useRef)(null),
        bC = (0, LC.useRef)(null),
        cC = (0, LC.useRef)(DC);
      (0, LC.useLayoutEffect)((() => {
        const CC = DC - cC.current;
        if (cC.current = DC, !(CC <= 0) && (lC.onGain(), !oC && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
          const DC = function(CC) {
            const DC = Math.max(1, Math.min(8, Math.floor(CC))),
              lC = Math.floor(CC / DC),
              oC = [];
            for (let aC = 0; aC < DC; aC++) {
              const PC = -Math.PI / 2 + (1 === DC ? 0 : 2.4 * (aC / (DC - 1) - .5)) + .3 * (Math.random() - .5),
                AC = 40 + 35 * Math.random();
              oC.push({
                id: gC++,
                burst: {
                  x: Math.cos(PC) * AC,
                  y: Math.sin(PC) * AC
                },
                gold: aC === DC - 1 ? CC - lC * (DC - 1) : lC,
                delayMs: 45 * aC,
                step: aC,
                steps: DC
              })
            }
            return oC
          }(CC);
          PC((CC => [...CC, ...DC.slice(0, Math.max(0, 24 - CC.length))]))
        }
      }), [DC]), (0, LC.useEffect)((() => () => {
        var CC;
        null === (CC = vC.current) || void 0 === CC || CC.cancel()
      }), []), (0, LC.useLayoutEffect)((() => () => {
        VC.d.setInFlight(HC, 0)
      }), []);
      const hC = (0, LC.useCallback)(((CC, DC) => {
          bC.current = DC, lC.onCoinLanded(CC.step, CC.steps), PC((DC => DC.filter((DC => {
            let {
              id: lC
            } = DC;
            return lC !== CC.id
          }))))
        }), [lC]),
        kC = aC.length,
        QC = (0, LC.useRef)(kC);
      (0, LC.useEffect)((() => {
        var CC, DC;
        kC < QC.current && (null === (CC = vC.current) || void 0 === CC || CC.cancel(), vC.current = (null !== (DC = bC.current) && void 0 !== DC ? DC : AC.current).animate(0 === kC ? GC : fC, {
          duration: 0 === kC ? 380 : 160,
          easing: "ease-out"
        }));
        QC.current = kC
      }), [kC]);
      const rC = aC.reduce(((CC, DC) => CC + DC.gold), 0);
      return (0, LC.useLayoutEffect)((() => {
        VC.d.setInFlight(HC, rC)
      }), [rC]), (0, SC.jsxs)(SC.Fragment, {
        children: [(0, SC.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, SC.jsxs)("div", {
            ref: AC,
            className: "GreenvilleGoldPurseBody",
            children: [(0, SC.jsx)("span", {
              ref: KC,
              className: "GreenvilleGoldPurseIcon",
              children: (0, SC.jsx)(xC.c, {
                itemName: WC,
                amount: 0
              })
            }), (0, SC.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, FC.f)(Math.max(0, DC - rC))
            })]
          })
        }), (0, tC.createPortal)(aC.map((CC => (0, SC.jsx)(NC, {
          coin: CC,
          target: KC,
          onLanded: hC
        }, CC.id))), document.body)]
      })
    }

    function NC(CC) {
      let {
        coin: DC,
        target: lC,
        onLanded: oC
      } = CC;
      const aC = (0, LC.useRef)(null),
        [PC] = (0, LC.useState)((() => VC.d.getLanding(HC))),
        [AC, KC] = (0, LC.useState)(null !== PC);
      return (0, LC.useEffect)((() => {
        const CC = (null !== PC && void 0 !== PC ? PC : lC.current).getBoundingClientRect(),
          {
            burst: AC
          } = DC,
          LC = window.innerWidth / 2,
          vC = window.innerHeight / 2,
          bC = CC.left + CC.width / 2,
          cC = CC.top + CC.height / 2,
          hC = aC.current.animate([{
            transform: `translate(${LC}px, ${vC}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${LC+.7*AC.x}px, ${vC+.7*AC.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${LC+AC.x}px, ${vC+AC.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${LC+AC.x}px, ${vC+AC.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${bC}px, ${cC}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: DC.delayMs,
            fill: "both"
          });
        let kC = hC;
        kC.onfinish = () => {
          oC(DC, PC)
        };
        const QC = VC.d.subscribe((() => {
          var CC;
          if (null === PC || kC !== hC || VC.d.hasLanding(HC, PC)) return;
          const AC = lC.current.getBoundingClientRect();
          hC.commitStyles(), kC = aC.current.animate([{
            transform: `translate(${AC.left+AC.width/2}px, ${AC.top+AC.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + DC.delayMs - Number(null !== (CC = hC.currentTime) && void 0 !== CC ? CC : 0)),
            easing: "ease-in",
            fill: "both"
          }), kC.onfinish = () => {
            oC(DC, null)
          }, hC.onfinish = null, hC.cancel(), KC(!1)
        }));
        return () => {
          QC(), kC.onfinish = null, kC.cancel()
        }
      }), [DC, lC, PC, oC]), (0, SC.jsx)("div", {
        ref: aC,
        className: XC()("GreenvilleGoldCoin", {
          IntoMenu: AC
        }),
        children: (0, SC.jsx)(xC.c, {
          itemName: WC,
          amount: 0
        })
      })
    }
    class pC {
      constructor(CC, DC, lC) {
        this.pacer = CC, this.send = DC, this.onAnswersTimedOut = lC, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
          if (!this.flushing) {
            this.flushing = !0;
            try {
              for (; this.queued.length > 0 && this.pacer.tryStart();) {
                const CC = this.queued.shift();
                this.unanswered.push(CC), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(CC)
              }
            } finally {
              this.flushing = !1
            }
          }
        }, this.onAnswerTimeout = () => {
          this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
        }, CC.subscribe(this.flush)
      }
      getPending() {
        return [...this.unanswered, ...this.queued]
      }
      yc() {
        return 0 === this.unanswered.length && 0 === this.queued.length
      }
      getLastSent() {
        return this.unanswered.at(-1)
      }
      getLastPending() {
        var CC;
        return null !== (CC = this.queued.at(-1)) && void 0 !== CC ? CC : this.unanswered.at(-1)
      }
      push(CC) {
        this.queued.push(CC), this.flush()
      }
      dropWaiting() {
        const CC = this.queued.length > 0;
        return this.queued = [], CC
      }
      takeAnswer() {
        var CC;
        const DC = null !== (CC = this.unanswered.shift()) && void 0 !== CC ? CC : null;
        return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), DC
      }
      clear() {
        this.queued = [], this.unanswered = [], this.stopAnswerTimer()
      }
      stopAnswerTimer() {
        null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
      }
    }
    class CD {
      constructor(CC, DC, lC, oC) {
        this.confirmed = CC, this.picks = void 0, this.picks = new pC(DC, lC, oC)
      }
      confirm(CC) {
        this.confirmed = CC
      }
      getLastPending() {
        return this.picks.getLastPending()
      }
      getLatest() {
        var CC;
        return null !== (CC = this.getLastPending()) && void 0 !== CC ? CC : this.confirmed
      }
      yc() {
        return this.picks.yc()
      }
      pushLatest(CC) {
        var DC;
        const lC = null !== (DC = this.picks.getLastSent()) && void 0 !== DC ? DC : this.confirmed;
        this.picks.dropWaiting() && CC === lC || this.picks.push(CC)
      }
      takeAnswer() {
        this.picks.takeAnswer()
      }
      clear() {
        this.picks.clear()
      }
    }
    class DD {
      constructor(CC, DC, lC) {
        this.closed = CC, this.zb = DC, this.menu = lC, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = CC
      }
      getView() {
        return this.view
      }
      show(CC) {
        this.set(CC), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(CC) {
        this.view = CC, this.zb(CC)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const lD = "greenvilleDepotView",
      oD = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class aD extends DD {
      constructor(CC, DC, lC, oC) {
        super(oD, CC, DC), this.picks = void 0, this.select = CC => {
          this.set({
            ...this.getView(),
            selected: CC
          })
        }, this.yk = CC => {
          const DC = this.getView();
          CC !== DC.picked && (this.picks.pushLatest(CC), this.set({
            ...DC,
            picked: CC,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const CC = this.getView();
          CC.open && this.set({
            ...CC,
            picked: this.picks.getLatest()
          })
        }, this.picks = new CD(0, oC, lC, this.onAnswersTimedOut)
      }
      nc(CC) {
        if ("openDepot" === CC[0]) {
          const DC = CC[4];
          DC && this.picks.takeAnswer();
          const lC = this.getView();
          if (DC && !lC.open) return;
          this.picks.confirm(CC[2]);
          const oC = this.picks.getLatest(),
            aC = !lC.open;
          this.show({
            open: !0,
            explosives: CC[1],
            picked: oC,
            selected: aC ? oC : lC.selected,
            level: CC[3],
            line: aC ? "demolitionDepotIntro" : lC.line
          })
        } else "closeDepot" !== CC[0] && "hide" !== CC[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var PD = lC(1581),
      AD = lC(1700),
      KD = lC(35846),
      LD = lC(4738),
      vD = lC(2186),
      bD = lC(5584);

    function cD(CC) {
      var DC;
      let {
        item: lC,
        className: oC
      } = CC;
      return (0, SC.jsx)(vD.b, {
        className: oC,
        text: null !== (DC = (0, KD.displayNameOf)((0, LD.c)(lC))) && void 0 !== DC ? DC : lC
      })
    }

    function hD(CC) {
      let {
        item: DC
      } = CC;
      return (0, SC.jsx)(xC.c, {
        itemName: DC,
        amount: 0
      })
    }

    function kD(CC) {
      let {
        open: DC,
        onDismiss: lC,
        title: oC,
        className: aC,
        headerExtra: PC,
        tabs: AC,
        status: KC,
        children: LC
      } = CC;
      const vC = `${aC}Title`;
      return (0, SC.jsx)(bD.e, {
        show: DC,
        close: lC,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, SC.jsxs)("section", {
          className: XC()("GreenvilleBoard", aC),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": vC,
          children: [(0, SC.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, SC.jsx)("h2", {
              id: vC,
              className: "VisuallyHidden",
              children: oC
            }), PC, (0, SC.jsx)(AD.i, {
              onClick: lC
            })]
          }), AC, (0, SC.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: LC
          }), KC && (0, SC.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: KC.speaker
            }), KC.line]
          })]
        })
      })
    }

    function QD(CC) {
      let {
        tabs: DC,
        selected: lC,
        onSelect: oC
      } = CC;
      return (0, SC.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: DC.map((CC => {
          const DC = CC.id === lC;
          return (0, SC.jsxs)("button", {
            type: "button",
            className: XC()("GreenvilleBoardTab", {
              Selected: DC
            }),
            "aria-pressed": DC,
            "data-pad-tab": !0,
            "data-pad-selected": DC ? "true" : void 0,
            onClick: () => {
              oC(CC.id)
            },
            children: [CC.label, CC.badge]
          }, CC.id)
        }))
      })
    }

    function rD(CC) {
      let {
        className: DC,
        roomy: lC = !1,
        children: oC
      } = CC;
      return (0, SC.jsx)("div", {
        className: XC()("GreenvilleBoardTiles", DC, {
          Roomy: lC
        }),
        style: lC ? {
          "--tile-columns": (aC = LC.Children.count(oC), aC <= 3 ? aC : Math.min(4, Math.ceil(aC / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: oC
      });
      var aC
    }

    function yD(CC) {
      let {
        icon: DC,
        name: lC,
        selected: oC,
        locked: aC = !1,
        className: PC,
        onSelect: AC,
        children: KC
      } = CC;
      return (0, SC.jsxs)("button", {
        type: "button",
        className: XC()("GreenvilleBoardTile", PC, {
          Selected: oC,
          Locked: aC
        }),
        "aria-pressed": oC,
        "data-pad-default-focus": oC || void 0,
        onClick: AC,
        children: [(0, SC.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: DC
        }), (0, SC.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: lC
        }), KC]
      })
    }

    function iD(CC) {
      let {
        icon: DC,
        name: lC,
        badges: oC,
        children: aC
      } = CC;
      return (0, SC.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, SC.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, SC.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, SC.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: DC
            })
          }), (0, SC.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, SC.jsx)("h3", {
              children: lC
            }), oC && (0, SC.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: oC
            })]
          })]
        }), aC]
      })
    }

    function XD(CC) {
      let {
        level: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)();
      return (0, SC.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, SC.jsx)(PD.b, {
          name: "lock"
        }), lC("greenvilleGame:boardLevelBadge", {
          level: DC
        })]
      })
    }

    function RD() {
      const {
        t: CC
      } = (0, uC.E)();
      return (0, SC.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: CC("greenvilleGame:demolitionDepotPicked")
      })
    }

    function ED(CC) {
      let {
        line: DC,
        picked: lC,
        level: oC
      } = CC;
      const aC = DC[3];
      return (0, SC.jsxs)(SC.Fragment, {
        children: [lC && (0, SC.jsx)(RD, {}), aC > oC && (0, SC.jsx)(XD, {
          level: aC
        })]
      })
    }

    function xD(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), aC = DC.selected, PC = DC.explosives[aC], [AC, KC, LC, vC, bC] = PC, cC = aC === DC.picked, hC = vC > DC.level;
      return (0, SC.jsxs)(iD, {
        icon: (0, SC.jsx)(hD, {
          item: AC
        }),
        name: oC(`greenvilleGame:${KC}`),
        badges: hC && (0, SC.jsx)(XD, {
          level: vC
        }),
        children: [(0, SC.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: oC(`greenvilleGame:${LC}`)
        }), (0, SC.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: oC("greenvilleGame:demolitionDepotMaxLive", {
            count: bC
          })
        }), (0, SC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [cC && (0, SC.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: oC("greenvilleGame:demolitionDepotPicked")
          }), !cC && (0, SC.jsx)(AD.f, {
            disabled: hC,
            onClick: () => {
              lC.yk(aC)
            },
            children: oC("greenvilleGame:demolitionDepotLoad")
          }), hC && (0, SC.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: oC("greenvilleGame:demolitionDepotLocked", {
              level: vC
            })
          })]
        })]
      })
    }

    function nD(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, nC.k)(lD, DC.getView()),
        {
          t: oC
        } = (0, uC.E)();
      return 0 === lC.explosives.length ? null : (0, SC.jsxs)(kD, {
        open: lC.open,
        onDismiss: DC.dismiss,
        title: oC("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, SC.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: oC("greenvilleGame:demolitionDepotLevel", {
            level: lC.level
          })
        }),
        status: {
          speaker: oC("greenvilleGame:demolitionGrubnikName"),
          line: oC(`greenvilleGame:${lC.line}`)
        },
        children: [(0, SC.jsx)(rD, {
          roomy: !0,
          children: lC.explosives.map(((CC, aC) => {
            const [PC, AC, KC, LC, vC] = CC;
            return (0, SC.jsxs)(yD, {
              icon: (0, SC.jsx)(hD, {
                item: PC
              }),
              name: oC(`greenvilleGame:${AC}`),
              selected: aC === lC.selected,
              locked: LC > lC.level,
              className: XC()("GreenvilleDepotCrate", {
                Picked: aC === lC.picked
              }),
              onSelect: () => {
                DC.select(aC)
              },
              children: [(0, SC.jsx)(ED, {
                line: CC,
                picked: aC === lC.picked,
                level: lC.level
              }), (0, SC.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: oC("greenvilleGame:demolitionDepotMaxLive", {
                  count: vC
                })
              }), (0, SC.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: oC(`greenvilleGame:${KC}`)
              })]
            }, PC)
          }))
        }), (0, SC.jsx)(xD, {
          view: lC,
          controller: DC
        })]
      })
    }
    const wD = "greenvilleGarageView",
      uD = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class jD extends DD {
      constructor(CC, DC, lC, oC) {
        super(uD, CC, DC), this.picks = void 0, this.select = CC => {
          this.set({
            ...this.getView(),
            selected: CC
          })
        }, this.yk = CC => {
          CC !== this.picks.getLastPending() && (this.picks.pushLatest(CC), this.set({
            ...this.getView(),
            out: CC,
            awaiting: !this.picks.yc(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const CC = this.getView();
          CC.open && this.set({
            ...CC,
            out: this.picks.getLatest(),
            awaiting: !this.picks.yc()
          })
        }, this.picks = new CD(null, oC, lC, this.onAnswersTimedOut)
      }
      nc(CC) {
        if ("open" === CC[0]) {
          var DC;
          const lC = CC[3];
          lC && this.picks.takeAnswer();
          const oC = this.getView();
          if (lC && !oC.open) return;
          this.picks.confirm(CC[2]);
          const aC = CC[1],
            PC = this.picks.getLatest(),
            AC = !oC.open;
          this.show({
            open: !0,
            cars: aC,
            out: PC,
            awaiting: !this.picks.yc(),
            selected: AC ? null !== (DC = null !== PC && void 0 !== PC ? PC : aC[0]) && void 0 !== DC ? DC : null : oC.selected,
            line: AC ? "dealershipGarageIntro" : oC.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function SD() {
      const {
        t: CC
      } = (0, uC.E)();
      return (0, SC.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: CC("greenvilleGame:dealershipGarageOut")
      })
    }

    function BD(CC) {
      let {
        car: DC,
        out: lC,
        awaiting: oC,
        controller: aC
      } = CC;
      const {
        t: PC
      } = (0, uC.E)();
      return (0, SC.jsx)(iD, {
        icon: (0, SC.jsx)(hD, {
          item: DC
        }),
        name: (0, SC.jsx)(cD, {
          item: DC
        }),
        children: (0, SC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [lC && (0, SC.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: PC("greenvilleGame:dealershipGarageOut")
          }), (0, SC.jsx)(AD.f, {
            disabled: lC && oC,
            onClick: () => {
              aC.yk(DC)
            },
            children: PC(lC ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function sD(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, nC.k)(wD, DC.getView()),
        {
          t: oC
        } = (0, uC.E)(),
        aC = 0 === lC.cars.length;
      return (0, SC.jsxs)(kD, {
        open: lC.open,
        onDismiss: DC.dismiss,
        title: oC("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: oC("greenvilleGame:dealershipDelName"),
          line: oC(aC ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${lC.line}`)
        },
        children: [!aC && (0, SC.jsx)(rD, {
          roomy: !0,
          children: lC.cars.map((CC => {
            const oC = CC === lC.out;
            return (0, SC.jsx)(yD, {
              icon: (0, SC.jsx)(hD, {
                item: CC
              }),
              name: (0, SC.jsx)(cD, {
                item: CC
              }),
              selected: CC === lC.selected,
              className: XC()("GreenvilleGarageBay", {
                Out: oC
              }),
              onSelect: () => {
                DC.select(CC)
              },
              children: oC && (0, SC.jsx)(SD, {})
            }, CC)
          }))
        }), null !== lC.selected && (0, SC.jsx)(BD, {
          car: lC.selected,
          out: lC.selected === lC.out,
          awaiting: lC.awaiting,
          controller: DC
        })]
      })
    }
    const ZD = {
        kind: "intro"
      },
      UD = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: ZD
      };

    function TD(CC) {
      let [DC, lC, oC, aC, PC, AC] = CC;
      return {
        slot: DC,
        titleKey: lC,
        items: oC,
        exp: aC,
        gold: PC,
        PL: AC,
        ready: oC.every((CC => {
          let [, DC, lC] = CC;
          return lC >= DC
        }))
      }
    }

    function dD(CC, DC) {
      return "sell" === DC.action ? function(CC, DC) {
        const lC = CC.sellLines.map((CC => {
          const [lC, , oC] = CC;
          return null !== DC && DC !== lC ? CC : [lC, 0, oC]
        }));
        return {
          ...CC,
          sellLines: lC
        }
      }(CC, DC.item) : "accept" === DC.action ? function(CC, DC) {
        var lC;
        const oC = CC.orders[DC];
        return {
          ...CC,
          tracked: null !== (lC = CC.tracked) && void 0 !== lC ? lC : DC,
          orders: CC.orders.map((CC => CC === oC ? {
            ...CC,
            PL: !0
          } : CC)),
          sellLines: CC.sellLines.map((CC => {
            const [DC, lC, aC] = CC, PC = oC.items.find((CC => {
              let [lC] = CC;
              return lC === DC
            }));
            return void 0 === PC ? CC : [DC, Math.max(0, lC - PC[1]), aC]
          }))
        }
      }(CC, DC.slot) : "track" === DC.action ? {
        ...CC,
        tracked: DC.slot
      } : {
        ...CC,
        delivering: [...CC.delivering, DC.slot]
      }
    }
    const MD = "greenvilleLumberMillView",
      ID = "greenvilleLumberTrackerView";
    class eD extends DD {
      constructor(CC, DC, lC, oC, PC) {
        super(UD, CC, lC), this.publishTracker = DC, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = ZD, this.selectTab = CC => {
          this.tab = CC, this.set({
            ...this.getView(),
            tab: CC
          })
        }, this.selectOrder = CC => {
          this.selectedSlot = CC, this.set({
            ...this.getView(),
            selectedSlot: CC
          })
        }, this.selectWood = CC => {
          this.selectedWood = CC, this.set({
            ...this.getView(),
            selectedWood: CC
          })
        }, this.accept = CC => {
          this.findOrder(CC).PL || this.queue({
            action: "accept",
            slot: CC
          })
        }, this.track = CC => {
          this.getView().tracked !== CC && this.findOrder(CC).PL && this.queue({
            action: "track",
            slot: CC
          })
        }, this.deliver = CC => {
          const DC = this.findOrder(CC);
          DC.PL && DC.ready && !this.getView().delivering.includes(CC) && this.queue({
            action: "deliver",
            slot: CC
          })
        }, this.sell = CC => {
          this.getView().sellLines.some((DC => {
            let [lC, oC] = DC;
            return oC > 0 && (null === CC || CC === lC)
          })) && this.queue({
            action: "sell",
            item: CC
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new pC(PC, (CC => {
          oC(function(CC) {
            return "sell" === CC.action ? null === CC.item ? `${aC}sell` : `${aC}sell ${CC.item}` : `${aC}${CC.action} ${CC.slot}`
          }(CC))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      nc(CC) {
        if ("open" === CC[0]) {
          const lC = CC[5],
            oC = lC ? this.commands.takeAnswer() : null,
            aC = !this.getView().open;
          if (lC && aC) return;
          if (aC) this.onReopened(CC);
          else if (null !== oC) {
            var DC;
            this.line = null !== (DC = function(CC, DC, lC) {
              if ("deliver" === CC.action) {
                const [, oC] = DC[1][CC.slot];
                return lC[1][CC.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: oC
                }
              }
              if ("sell" !== CC.action) return null;
              let oC = 0;
              return DC[3].forEach(((DC, aC) => {
                let [PC, AC] = DC;
                null !== CC.item && CC.item !== PC || (oC += Math.max(0, AC - lC[3][aC][1]))
              })), oC > 0 ? {
                kind: "bought",
                count: oC
              } : null
            }(oC, this.board, CC)) && void 0 !== DC ? DC : this.line
          }
          this.board = CC, this.show(this.getBoardView())
        } else "close" === CC[0] ? this.close() : (this.tracker = null === CC[1] ? null : TD(CC[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(CC) {
        return this.getView().orders.find((DC => DC.slot === CC))
      }
      onReopened(CC) {
        let [, DC, , lC] = CC;
        const oC = DC.map(TD).find((CC => CC.PL && CC.ready)),
          aC = lC.findIndex((CC => {
            let [, DC] = CC;
            return DC > 0
          }));
        void 0 === oC && -1 !== aC || (this.tab = "orders"), void 0 !== oC && (this.selectedSlot = oC.slot), -1 === aC || this.selectedWood < lC.length && lC[this.selectedWood][1] > 0 || (this.selectedWood = aC), this.line = ZD
      }
      getBoardView() {
        const [, CC, DC, lC, oC] = this.board;
        let aC = {
          open: !0,
          orders: CC.map(TD),
          tracked: DC,
          sellLines: lC,
          level: oC,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const PC of this.commands.getPending()) aC = dD(aC, PC);
        return aC
      }
      queue(CC) {
        this.commands.push(CC), this.set(this.getBoardView())
      }
    }
    var qD = lC(1621),
      tD = lC(2256);

    function FD(CC) {
      let {
        amount: DC,
        item: lC = WC,
        eK: oC,
        inTile: aC = !1,
        iconRef: PC
      } = CC;
      return (0, SC.jsx)(qD.f, {
        delayShow: 200,
        hoverOnly: aC,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, SC.jsx)(JD, {
          item: lC,
          amount: DC,
          eK: oC
        }),
        children: (0, SC.jsxs)("span", {
          className: XC()("GreenvilleBoardChip", {
            Short: void 0 !== oC && oC < DC
          }),
          children: [(0, SC.jsx)("span", {
            ref: PC,
            className: "GreenvilleBoardChipIcon",
            children: (0, SC.jsx)(hD, {
              item: lC
            })
          }), DC.toLocaleString()]
        })
      })
    }

    function JD(CC) {
      let {
        item: DC,
        amount: lC,
        eK: oC
      } = CC;
      const {
        t: aC
      } = (0, uC.E)(), PC = (0, tD.e)("itemInfo", (CC => CC[DC]));
      return (0, SC.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, SC.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, SC.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, SC.jsx)(hD, {
              item: DC
            })
          }), (0, SC.jsx)(cD, {
            item: DC,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === PC || void 0 === PC ? void 0 : PC.description) && (0, SC.jsx)(vD.b, {
          text: PC.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== oC && (0, SC.jsxs)("div", {
          className: XC()("GreenvilleChipTooltipHeld", {
            Short: oC < lC
          }),
          children: [(0, SC.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: aC("greenvilleGame:boardYouHave")
          }), (0, SC.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: oC.toLocaleString()
            }), ` / ${lC.toLocaleString()}`]
          }), (0, SC.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, SC.jsx)("span", {
              style: {
                width: (lC > 0 ? 100 * Math.min(1, oC / lC) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function OD(CC) {
      let {
        children: DC
      } = CC;
      const lC = (0, LC.useRef)(null);
      (0, VC.f)(HC, lC);
      const oC = (0, VC.h)(HC, mC());
      return (0, SC.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [DC, (0, SC.jsx)(FD, {
          amount: oC,
          iconRef: lC
        })]
      })
    }

    function VD(CC, DC, lC) {
      const oC = (0, LC.useRef)({
          slot: CC,
          PL: DC
        }),
        aC = (0, LC.useRef)(-1 / 0);
      return (0, LC.useLayoutEffect)((() => {
        oC.current.slot === CC && oC.current.PL && !DC && (aC.current = performance.now()), oC.current = {
          slot: CC,
          PL: DC
        }
      }), [CC, DC]), () => {
        performance.now() - aC.current >= 500 && lC(CC)
      }
    }
    const HD = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function WD(CC, DC) {
      return CC.PL ? CC.ready ? "Ready" : CC.slot === DC ? "Tracking" : "Accepted" : "New"
    }

    function mD(CC) {
      let {
        state: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)();
      return (0, SC.jsx)("span", {
        className: XC()("GreenvilleBoardBadge GreenvilleLumberState", DC, {
          Muted: "Accepted" === DC
        }),
        children: lC(`greenvilleGame:${HD[DC]}`)
      })
    }

    function fD(CC) {
      let {
        order: DC
      } = CC;
      return (0, SC.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: DC.items.map((CC => {
          let [DC, lC, oC] = CC;
          const aC = oC >= lC;
          return (0, SC.jsxs)("span", {
            className: XC()("GreenvilleLumberNeed", {
              Met: aC
            }),
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, SC.jsx)(hD, {
                item: DC
              })
            }), (0, SC.jsx)(cD, {
              item: DC,
              className: "GreenvilleLumberNeedName"
            }), (0, SC.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(oC, lC).toLocaleString(), "/", lC.toLocaleString()]
            }), (0, SC.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: aC && "\u2713"
            })]
          }, DC)
        }))
      })
    }

    function GD(CC) {
      let {
        order: DC,
        inTile: lC = !1
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return (0, SC.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, SC.jsx)(FD, {
          amount: DC.gold,
          inTile: lC
        }), (0, SC.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: oC("greenvilleGame:boardExpGain", {
            exp: DC.exp
          })
        })]
      })
    }

    function gD(CC) {
      let {
        view: DC,
        order: lC,
        controller: oC
      } = CC;
      const {
        t: aC
      } = (0, uC.E)(), {
        slot: PC,
        items: AC,
        PL: KC,
        ready: LC
      } = lC, vC = VD(PC, KC, oC.accept), bC = AC.reduce(((CC, DC) => {
        let [, lC, oC] = DC;
        return CC + Math.max(0, lC - oC)
      }), 0);
      return (0, SC.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!KC && (0, SC.jsx)(AD.f, {
          onClick: vC,
          children: aC("greenvilleGame:lumberBoardAccept")
        }), KC && (0, SC.jsx)(AD.k, {
          disabled: !LC,
          loading: DC.delivering.includes(PC),
          onClick: () => {
            oC.deliver(PC)
          },
          children: aC("greenvilleGame:lumberBoardDeliver")
        }), KC && !LC && (0, SC.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: aC("greenvilleGame:lumberBoardDeliverMissing", {
            count: bC
          })
        }), KC && PC !== DC.tracked && (0, SC.jsx)(AD.P, {
          onClick: () => {
            oC.track(PC)
          },
          children: aC("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function zD(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), aC = DC.orders[DC.selectedSlot], PC = WD(aC, DC.tracked), AC = aC.PL && aC.slot === DC.tracked;
      return (0, SC.jsxs)(iD, {
        icon: (0, SC.jsx)(hD, {
          item: aC.items[0][0]
        }),
        name: oC(`greenvilleGame:${aC.titleKey}`),
        badges: (0, SC.jsxs)(SC.Fragment, {
          children: [(0, SC.jsx)(mD, {
            state: PC
          }), AC && "Ready" === PC && (0, SC.jsx)(mD, {
            state: "Tracking"
          })]
        }),
        children: [(0, SC.jsx)(fD, {
          order: aC
        }), (0, SC.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:lumberBoardReward")
            }), (0, SC.jsx)("dd", {
              children: (0, SC.jsx)(GD, {
                order: aC
              })
            })]
          })
        }), (0, SC.jsx)(gD, {
          view: DC,
          order: aC,
          controller: lC
        })]
      })
    }

    function YD(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return (0, SC.jsxs)(SC.Fragment, {
        children: [(0, SC.jsx)(rD, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: DC.orders.map((CC => {
            const aC = WD(CC, DC.tracked);
            return (0, SC.jsxs)(yD, {
              icon: (0, SC.jsx)(hD, {
                item: CC.items[0][0]
              }),
              name: oC(`greenvilleGame:${CC.titleKey}`),
              selected: CC.slot === DC.selectedSlot,
              className: XC()("GreenvilleLumberTicket", aC),
              onSelect: () => {
                lC.selectOrder(CC.slot)
              },
              children: [(0, SC.jsx)(mD, {
                state: aC
              }), (0, SC.jsx)(fD, {
                order: CC
              }), (0, SC.jsx)(GD, {
                order: CC,
                inTile: !0
              })]
            }, CC.slot)
          }))
        }), (0, SC.jsx)(zD, {
          view: DC,
          controller: lC
        })]
      })
    }

    function ND(CC) {
      let {
        item: DC
      } = CC;
      return (0, SC.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, SC.jsx)(hD, {
          item: DC
        })
      })
    }

    function pD(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), [aC, PC, AC] = DC.sellLines[DC.selectedWood], KC = function(CC, DC) {
        let lC = 0,
          oC = 0;
        for (const aC of CC.orders)
          if (aC.PL)
            for (const [CC, PC, AC] of aC.items) CC === DC && (lC += PC, oC = AC);
        return Math.min(lC, oC)
      }(DC, aC), LC = DC.sellLines.some((CC => {
        let [, DC] = CC;
        return DC > 0
      }));
      return (0, SC.jsxs)(iD, {
        icon: (0, SC.jsx)(ND, {
          item: aC
        }),
        name: (0, SC.jsx)(cD, {
          item: aC
        }),
        badges: PC > 0 && (0, SC.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: oC("greenvilleGame:lumberBoardSellHeld", {
            count: PC
          })
        }),
        children: [(0, SC.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:boardYouHave")
            }), (0, SC.jsx)("dd", {
              children: (KC + PC).toLocaleString()
            })]
          }), (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:lumberBoardSellKept")
            }), (0, SC.jsx)("dd", {
              children: KC.toLocaleString()
            })]
          }), (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:lumberBoardSellSpare")
            }), (0, SC.jsx)("dd", {
              className: XC()("GreenvilleLumberSpare", {
                None: 0 === PC
              }),
              children: PC.toLocaleString()
            })]
          }), (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:lumberBoardSellEach")
            }), (0, SC.jsx)("dd", {
              children: (0, SC.jsx)(FD, {
                amount: AC
              })
            })]
          })]
        }), (0, SC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, SC.jsxs)(AD.k, {
            disabled: 0 === PC,
            onClick: () => {
              lC.sell(aC)
            },
            children: [PC > 0 && oC("greenvilleGame:lumberBoardSell", {
              count: PC
            }), 0 === PC && oC(KC > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, SC.jsx)(AD.f, {
            disabled: !LC,
            onClick: () => {
              lC.sell(null)
            },
            children: oC("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Cl(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return (0, SC.jsxs)(SC.Fragment, {
        children: [(0, SC.jsx)(rD, {
          className: "GreenvilleLumberWoodPile",
          children: DC.sellLines.map(((CC, aC) => {
            let [PC, AC, KC] = CC;
            return (0, SC.jsxs)(yD, {
              icon: (0, SC.jsx)(ND, {
                item: PC
              }),
              name: (0, SC.jsx)(cD, {
                item: PC
              }),
              selected: aC === DC.selectedWood,
              className: XC()("GreenvilleLumberWood", {
                Spare: AC > 0
              }),
              onSelect: () => {
                lC.selectWood(aC)
              },
              children: [AC > 0 && (0, SC.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: oC("greenvilleGame:lumberBoardSellHeld", {
                  count: AC
                })
              }), (0, SC.jsx)(FD, {
                amount: KC,
                inTile: !0
              })]
            }, PC)
          }))
        }), (0, SC.jsx)(pD, {
          view: DC,
          controller: lC
        })]
      })
    }

    function Dl(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, nC.k)(MD, DC.getView()),
        {
          t: oC
        } = (0, uC.E)(),
        aC = function(CC) {
          const {
            t: DC
          } = (0, uC.E)();
          return "delivered" === CC.kind ? DC("greenvilleGame:lumberTimbertoothThanks", {
            order: DC(`greenvilleGame:${CC.titleKey}`)
          }) : "bought" === CC.kind ? DC("greenvilleGame:lumberTimbertoothBought", {
            count: CC.count
          }) : DC("greenvilleGame:lumberBoardIntro")
        }(lC.line);
      if (0 === lC.orders.length) return null;
      const PC = lC.orders.filter((CC => CC.PL && CC.ready)).length,
        AC = lC.sellLines.reduce(((CC, DC) => {
          let [, lC] = DC;
          return CC + lC
        }), 0);
      return (0, SC.jsxs)(kD, {
        open: lC.open,
        onDismiss: DC.dismiss,
        title: oC("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, SC.jsx)(OD, {
          children: (0, SC.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: oC("greenvilleGame:lumberBoardLevel", {
              level: lC.level
            })
          })
        }),
        tabs: (0, SC.jsx)(QD, {
          tabs: [{
            id: "orders",
            label: oC("greenvilleGame:lumberBoardOrders"),
            badge: PC > 0 && (0, SC.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: oC("greenvilleGame:lumberBoardReadyCount", {
                count: PC
              })
            })
          }, {
            id: "sell",
            label: oC("greenvilleGame:lumberBoardSellHeading"),
            badge: AC > 0 && (0, SC.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: oC("greenvilleGame:lumberBoardSellHeld", {
                count: AC
              })
            })
          }],
          selected: lC.tab,
          onSelect: DC.selectTab
        }),
        status: {
          speaker: oC("greenvilleGame:lumberTimbertoothName"),
          line: aC
        },
        children: ["orders" === lC.tab && (0, SC.jsx)(YD, {
          view: lC,
          controller: DC
        }), "sell" === lC.tab && (0, SC.jsx)(Cl, {
          view: lC,
          controller: DC
        })]
      })
    }

    function ll(CC) {
      let {
        controller: DC
      } = CC;
      (0, nC.k)(ID, null);
      const {
        t: lC
      } = (0, uC.E)(), oC = DC.getTracker();
      return null === oC ? null : (0, SC.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, SC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: lC(`greenvilleGame:${oC.titleKey}`)
        }), (0, SC.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: oC.items.map((CC => {
            let [DC, lC, oC] = CC;
            return (0, SC.jsxs)("li", {
              className: XC()("GreenvilleTrackerRow", {
                Done: oC >= lC
              }),
              children: [(0, SC.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, SC.jsx)(xC.c, {
                  itemName: DC,
                  amount: 0
                })
              }), (0, SC.jsx)(cD, {
                item: DC,
                className: "GreenvilleTrackerLabel"
              }), (0, SC.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(oC, lC), "/", lC]
              })]
            }, DC)
          }))
        }), oC.ready && (0, SC.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: lC("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const ol = "greenvilleOreBuyerView",
      al = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Pl extends DD {
      constructor(CC, DC, lC, oC) {
        super(al, CC, DC), this.sales = void 0, this.serverLines = [], this.select = CC => {
          this.set({
            ...this.getView(),
            selected: CC
          })
        }, this.sell = CC => {
          this.getView().lines.some((DC => {
            let [lC, , , , oC] = DC;
            return oC > 0 && (null === CC || CC === lC)
          })) && (this.sales.push(CC), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const CC = this.getView();
          CC.open && this.set({
            ...CC,
            lines: this.getLines()
          })
        }, this.sales = new pC(oC, lC, this.onAnswersTimedOut)
      }
      nc(CC) {
        if ("close" !== CC[0]) {
          const [, DC, lC] = CC, oC = "open" === CC[0] && CC[3];
          oC && this.sales.takeAnswer();
          const aC = this.getView();
          if ((oC || "refresh" === CC[0]) && !aC.open) return;
          this.serverLines = DC;
          const PC = DC.findIndex((CC => CC[4] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: aC.open ? aC.selected : Math.max(0, PC),
            level: lC
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const CC = this.sales.getPending();
        return this.serverLines.map((DC => {
          const [lC, oC, aC, PC, , AC] = DC;
          return CC.some((CC => null === CC || CC === lC)) ? [lC, oC, aC, PC, 0, AC] : DC
        }))
      }
    }

    function Al(CC) {
      let {
        line: DC,
        level: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), [, , , aC, PC, AC] = DC;
      return (0, SC.jsxs)(SC.Fragment, {
        children: [PC > 0 && (0, SC.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: oC("greenvilleGame:oreBuyerHeld", {
            count: PC
          })
        }), aC > lC && (0, SC.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, SC.jsx)(PD.b, {
            name: "lock"
          }), oC("greenvilleGame:boardLevelBadge", {
            level: aC
          })]
        }), aC <= lC && AC && (0, SC.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: oC("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Kl(CC) {
      let {
        line: DC
      } = CC;
      return (0, SC.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, SC.jsx)(hD, {
          item: DC[0]
        })
      })
    }

    function Ll(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), aC = DC.lines[DC.selected], [PC, AC, KC, LC, vC, bC] = aC, cC = LC > DC.level, hC = DC.lines.some((CC => CC[4] > 0));
      return (0, SC.jsxs)(iD, {
        icon: (0, SC.jsx)(Kl, {
          line: aC
        }),
        name: (0, SC.jsx)(cD, {
          item: PC
        }),
        badges: (0, SC.jsx)(Al, {
          line: aC,
          level: DC.level
        }),
        children: [(0, SC.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:boardYouHave")
            }), (0, SC.jsx)("dd", {
              className: XC()("GreenvilleOreHeld", {
                None: 0 === vC
              }),
              children: vC.toLocaleString()
            })]
          }), (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:oreBuyerPriceEach")
            }), (0, SC.jsx)("dd", {
              children: (0, SC.jsx)(FD, {
                amount: AC
              })
            })]
          }), (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:oreBuyerExpEach")
            }), (0, SC.jsxs)("dd", {
              className: "GreenvilleOreExp",
              children: ["+", KC]
            })]
          })]
        }), bC && (0, SC.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: oC("greenvilleGame:oreBuyerLegendary")
        }), cC && (0, SC.jsxs)(SC.Fragment, {
          children: [(0, SC.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: oC("greenvilleGame:oreBuyerLocked", {
              level: LC
            })
          }), (0, SC.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: oC("greenvilleGame:oreBuyerTip")
          })]
        }), (0, SC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, SC.jsxs)(AD.k, {
            disabled: 0 === vC,
            onClick: () => {
              lC.sell(PC)
            },
            children: [vC > 0 && oC("greenvilleGame:oreBuyerSell", {
              count: vC
            }), 0 === vC && oC("greenvilleGame:oreBuyerSellNone")]
          }), (0, SC.jsx)(AD.f, {
            disabled: !hC,
            onClick: () => {
              lC.sell(null)
            },
            children: oC("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function vl(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, nC.k)(ol, DC.getView()),
        {
          t: oC
        } = (0, uC.E)();
      return 0 === lC.lines.length ? null : (0, SC.jsxs)(kD, {
        open: lC.open,
        onDismiss: DC.dismiss,
        title: oC("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, SC.jsx)(OD, {
          children: (0, SC.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: oC("greenvilleGame:oreBuyerLevel", {
              level: lC.level
            })
          })
        }),
        status: {
          speaker: oC("greenvilleGame:oreBuyerName"),
          line: oC("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, SC.jsx)(rD, {
          roomy: !0,
          children: lC.lines.map(((CC, aC) => {
            const [PC, AC, KC, LC, vC, bC] = CC;
            return (0, SC.jsxs)(yD, {
              icon: (0, SC.jsx)(Kl, {
                line: CC
              }),
              name: (0, SC.jsx)(cD, {
                item: PC
              }),
              selected: aC === lC.selected,
              locked: LC > lC.level && 0 === vC,
              className: XC()("GreenvilleOreTile", {
                Legendary: bC
              }),
              onSelect: () => {
                DC.select(aC)
              },
              children: [(0, SC.jsx)(Al, {
                line: CC,
                level: lC.level
              }), (0, SC.jsxs)("span", {
                className: "GreenvilleOrePrice",
                children: [(0, SC.jsx)(FD, {
                  amount: AC,
                  inTile: !0
                }), (0, SC.jsx)("span", {
                  className: "GreenvilleOreExp",
                  children: oC("greenvilleGame:boardExpGain", {
                    exp: KC
                  })
                })]
              })]
            }, PC)
          }))
        }), (0, SC.jsx)(Ll, {
          view: lC,
          controller: DC
        })]
      })
    }
    const bl = {
      kind: "greet"
    };

    function cl(CC) {
      return CC.every((CC => {
        let [, , DC, lC] = CC;
        return lC >= DC
      }))
    }

    function hl(CC) {
      let [DC, lC, oC, aC, PC, AC] = CC;
      return {
        slot: DC,
        nameKey: lC,
        needs: oC,
        exp: aC,
        gold: PC,
        PL: AC,
        ready: cl(oC)
      }
    }

    function kl(CC, DC) {
      let [, , lC, oC] = CC;
      return DC ? lC : lC - oC
    }

    function Ql(CC, DC) {
      let [lC, oC] = CC;
      return lC === DC.item && null !== oC === DC.golden
    }

    function rl(CC, DC) {
      return (DC.golden ? CC.goldenLines : CC.sellLines).find((CC => Ql(CC, DC)))
    }

    function yl(CC, DC) {
      return "sell" === DC.action ? Rl(function(CC, DC, lC) {
        const oC = CC => {
          if (null !== DC && !Ql(CC, DC)) return CC;
          const [oC, aC, PC, AC, KC] = CC;
          return [oC, aC, PC - kl(CC, lC), lC ? 0 : AC, KC]
        };
        return {
          ...CC,
          sellLines: CC.sellLines.map(oC),
          goldenLines: il(CC.goldenLines.map(oC))
        }
      }(CC, DC.kind, DC.all)) : "accept" === DC.action ? function(CC, DC) {
        var lC;
        const {
          needs: oC
        } = CC.orders[DC], aC = CC => {
          const [DC, lC, aC, PC, AC] = CC, KC = Xl(oC, CC);
          return KC ? [DC, lC, aC, Math.min(aC, PC + KC[2]), AC] : CC
        };
        return {
          ...CC,
          tracked: null !== (lC = CC.tracked) && void 0 !== lC ? lC : DC,
          orders: CC.orders.map((CC => CC.slot === DC ? {
            ...CC,
            PL: !0
          } : CC)),
          sellLines: CC.sellLines.map(aC),
          goldenLines: CC.goldenLines.map(aC)
        }
      }(CC, DC.slot) : "track" === DC.action ? {
        ...CC,
        tracked: DC.slot
      } : Rl(function(CC, DC) {
        const {
          needs: lC
        } = CC.orders[DC], oC = CC => {
          const [DC, oC, aC, PC, AC] = CC, KC = Xl(lC, CC);
          return KC ? [DC, oC, aC - KC[2], PC - KC[2], AC] : CC
        };
        return {
          ...CC,
          sellLines: CC.sellLines.map(oC),
          goldenLines: il(CC.goldenLines.map(oC)),
          delivering: [...CC.delivering, DC]
        }
      }(CC, DC.slot))
    }

    function il(CC) {
      return CC.filter((CC => {
        let [, , DC] = CC;
        return DC > 0
      }))
    }

    function Xl(CC, DC) {
      let [lC, oC] = DC;
      return CC.find((CC => {
        let [DC, aC] = CC;
        return DC === lC && aC === oC
      }))
    }

    function Rl(CC) {
      const DC = (DC, lC) => {
          const oC = (null === lC ? CC.sellLines : CC.goldenLines).find((CC => {
            let [lC] = CC;
            return lC === DC
          }));
          return oC ? oC[2] : 0
        },
        lC = CC.orders.map((lC => {
          if (CC.delivering.includes(lC.slot)) return lC;
          const oC = lC.needs.map((CC => {
            let [lC, oC, aC] = CC;
            return [lC, oC, aC, DC(lC, oC)]
          }));
          return {
            ...lC,
            needs: oC,
            ready: cl(oC)
          }
        }));
      return {
        ...CC,
        orders: lC
      }
    }

    function El(CC) {
      let [, , , DC, lC] = CC;
      return [...DC, ...lC].reduce(((CC, DC) => {
        let [, , lC] = DC;
        return CC + lC
      }), 0)
    }
    const xl = "greenvilleFarmBoardView",
      nl = "greenvilleFarmTrackerView",
      wl = {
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
        line: bl
      };
    class ul extends DD {
      constructor(CC, DC, lC, oC, aC) {
        super(wl, CC, lC), this.publishTracker = DC, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = bl, this.selectTab = CC => {
          this.tab = CC, this.set(this.getBoardView())
        }, this.selectOrder = CC => {
          this.selectedOrder = CC, this.set(this.getBoardView())
        }, this.selectProduce = CC => {
          this.selectedProduce = CC, this.set(this.getBoardView())
        }, this.accept = CC => {
          this.getView().orders[CC].PL || this.queue({
            action: "accept",
            slot: CC
          })
        }, this.track = CC => {
          const DC = this.getView();
          DC.tracked !== CC && DC.orders[CC].PL && this.queue({
            action: "track",
            slot: CC
          })
        }, this.deliver = CC => {
          const DC = this.getView(),
            lC = DC.orders[CC];
          lC.PL && lC.ready && !DC.delivering.includes(CC) && this.queue({
            action: "deliver",
            slot: CC
          })
        }, this.sell = (CC, DC) => {
          this.queueSale({
            item: CC,
            golden: DC
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new pC(aC, (CC => {
          oC(function(CC) {
            return "sell" !== CC.action ? `${PC}${CC.action} ${CC.slot}` : CC.all ? `${PC}sellAll` : null === CC.kind ? `${PC}sell` : `${PC}${CC.kind.golden?"sellGolden":"sell"} ${CC.kind.item}`
          }(CC))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      nc(CC) {
        if ("open" === CC[0]) {
          const lC = CC[7],
            oC = lC ? this.commands.takeAnswer() : null,
            aC = !this.getView().open;
          if (lC && aC) return;
          const PC = this.board;
          if (this.board = CC, aC) this.onReopened();
          else if (null !== oC) {
            var DC;
            this.line = null !== (DC = function(CC, DC, lC) {
              const oC = lC[6] - DC[6];
              if (oC <= 0) return null;
              if ("deliver" === CC.action) return {
                kind: "delivered",
                nameKey: DC[1][CC.slot][1],
                gold: oC
              };
              const aC = El(DC) - El(lC);
              return "sell" === CC.action && aC > 0 ? {
                kind: "sold",
                count: aC,
                gold: oC
              } : null
            }(oC, PC, CC)) && void 0 !== DC ? DC : this.line
          }
          this.show(this.settleView())
        } else "close" === CC[0] ? this.close() : (this.tracker = null === CC[1] ? null : hl(CC[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = bl;
        const CC = this.toView(this.board).orders.find((CC => CC.PL && CC.ready));
        CC && (this.tab = "orders", this.selectedOrder = CC.slot)
      }
      queueSale(CC, DC) {
        const {
          sellLines: lC,
          goldenLines: oC
        } = this.getView();
        [...lC, ...oC].some((lC => kl(lC, DC) > 0 && (null === CC || Ql(lC, CC)))) && this.queue({
          action: "sell",
          kind: CC,
          all: DC
        })
      }
      toView(CC) {
        let [, DC, lC, oC, aC, PC] = CC;
        return {
          open: !0,
          orders: DC.map(hl),
          tracked: lC,
          sellLines: oC,
          goldenLines: aC,
          level: PC,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let CC = this.toView(this.board);
        for (const DC of this.commands.getPending()) CC = yl(CC, DC);
        return {
          ...CC,
          selectedProduce: this.pickProduce(CC)
        }
      }
      settleView() {
        const CC = this.getBoardView();
        return this.commands.yc() && (this.selectedProduce = CC.selectedProduce), CC
      }
      pickProduce(CC) {
        var DC, lC;
        const oC = this.selectedProduce;
        if (oC && rl(CC, oC)) return oC;
        if (oC) return {
          item: oC.item,
          golden: !1
        };
        const [aC, PC] = null !== (DC = null !== (lC = CC.goldenLines[0]) && void 0 !== lC ? lC : CC.sellLines.find((CC => {
          let [, , DC] = CC;
          return DC > 0
        }))) && void 0 !== DC ? DC : CC.sellLines[0];
        return {
          item: aC,
          golden: null !== PC
        }
      }
      queue(CC) {
        this.commands.push(CC), this.set(this.getBoardView())
      }
    }
    var jl = lC(1602);

    function Sl() {
      const CC = (0, LC.useRef)(null);
      return (0, jl.c)(CC), (0, SC.jsx)("span", {
        ref: CC,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Bl(CC) {
      let {
        item: DC,
        golden: lC
      } = CC;
      return (0, SC.jsx)("span", {
        className: XC()("GreenvilleFarmProduce", {
          Golden: lC
        }),
        children: (0, SC.jsx)(hD, {
          item: DC
        })
      })
    }

    function sl(CC) {
      let {
        item: DC,
        goldenNameKey: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return null !== lC ? (0, SC.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: oC(lC)
      }) : (0, SC.jsx)(cD, {
        item: DC
      })
    }
    const Zl = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function Ul(CC, DC) {
      return CC.PL ? CC.ready ? "Ready" : DC ? "Tracking" : "Accepted" : "New"
    }

    function Tl(CC) {
      return CC.needs.some((CC => {
        let [, DC] = CC;
        return null !== DC
      }))
    }

    function dl(CC) {
      let {
        order: DC
      } = CC;
      const [lC, oC] = DC.needs[0];
      return (0, SC.jsx)(Bl, {
        item: lC,
        golden: null !== oC
      })
    }

    function Ml(CC) {
      let {
        state: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)();
      return (0, SC.jsx)("span", {
        className: XC()("GreenvilleBoardBadge GreenvilleFarmState", DC),
        children: lC(Zl[DC])
      })
    }

    function Il(CC) {
      let {
        needs: DC
      } = CC;
      return (0, SC.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: DC.map((CC => {
          let [DC, lC, oC, aC] = CC;
          const PC = aC >= oC;
          return (0, SC.jsxs)("span", {
            className: XC()("GreenvilleFarmNeed", {
              Met: PC,
              Golden: null !== lC
            }),
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, SC.jsx)(Bl, {
                item: DC,
                golden: null !== lC
              })
            }), (0, SC.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, SC.jsx)(sl, {
                item: DC,
                goldenNameKey: lC
              })
            }), (0, SC.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [PC && "\u2713 ", Math.min(aC, oC), "/", oC]
            })]
          }, `${DC}|${lC}`)
        }))
      })
    }

    function el(CC) {
      let {
        order: DC,
        inTile: lC = !1
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return (0, SC.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, SC.jsx)(FD, {
          amount: DC.gold,
          inTile: lC
        }), (0, SC.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: oC("greenvilleGame:boardExpGain", {
            exp: DC.exp
          })
        })]
      })
    }

    function ql(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), aC = DC.orders[DC.selectedOrder], {
        slot: PC,
        nameKey: AC,
        needs: KC,
        PL: LC,
        ready: vC
      } = aC, bC = PC === DC.tracked, cC = VD(PC, LC, lC.accept), hC = KC.reduce(((CC, DC) => {
        let [, , lC, oC] = DC;
        return CC + Math.max(0, lC - oC)
      }), 0);
      return (0, SC.jsxs)(iD, {
        icon: (0, SC.jsx)(dl, {
          order: aC
        }),
        name: oC(AC),
        badges: (0, SC.jsxs)(SC.Fragment, {
          children: [(0, SC.jsx)(Ml, {
            state: Ul(aC, bC)
          }), Tl(aC) && (0, SC.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: oC("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, SC.jsx)(Il, {
          needs: KC
        }), (0, SC.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:farmBoardReward")
            }), (0, SC.jsx)("dd", {
              children: (0, SC.jsx)(el, {
                order: aC
              })
            })]
          })
        }), (0, SC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!LC && (0, SC.jsx)(AD.f, {
            onClick: cC,
            children: oC("greenvilleGame:farmOrderAccept")
          }), LC && bC && (0, SC.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, SC.jsx)(PD.b, {
              name: "crosshairs"
            }), oC("greenvilleGame:farmOrderTracking")]
          }), LC && !bC && (0, SC.jsx)(AD.P, {
            onClick: () => {
              lC.track(PC)
            },
            children: oC("greenvilleGame:farmOrderTrack")
          }), LC && (0, SC.jsx)(AD.k, {
            disabled: !vC,
            loading: DC.delivering.includes(PC),
            onClick: () => {
              lC.deliver(PC)
            },
            children: oC("greenvilleGame:farmOrderDeliver")
          }), LC && !vC && (0, SC.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: oC("greenvilleGame:farmBoardMissing", {
              count: hC
            })
          })]
        })]
      })
    }

    function tl(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return (0, SC.jsxs)(SC.Fragment, {
        children: [(0, SC.jsx)(rD, {
          roomy: !0,
          children: DC.orders.map((CC => (0, SC.jsxs)(yD, {
            icon: (0, SC.jsx)(dl, {
              order: CC
            }),
            name: oC(CC.nameKey),
            selected: CC.slot === DC.selectedOrder,
            className: XC()("GreenvilleFarmBasket", {
              WantsGolden: Tl(CC)
            }),
            onSelect: () => {
              lC.selectOrder(CC.slot)
            },
            children: [(0, SC.jsx)(Ml, {
              state: Ul(CC, CC.slot === DC.tracked)
            }), (0, SC.jsx)(Il, {
              needs: CC.needs
            }), (0, SC.jsx)(el, {
              order: CC,
              inTile: !0
            })]
          }, CC.slot)))
        }), (0, SC.jsx)(ql, {
          view: DC,
          controller: lC
        })]
      })
    }

    function Fl(CC) {
      let {
        line: DC,
        selected: lC,
        onSelect: oC
      } = CC;
      const [aC, PC, AC, , KC] = DC, LC = null !== PC;
      return (0, SC.jsxs)(yD, {
        icon: (0, SC.jsx)(Bl, {
          item: aC,
          golden: LC
        }),
        name: (0, SC.jsx)(sl, {
          item: aC,
          goldenNameKey: PC
        }),
        selected: lC,
        className: XC()("GreenvilleFarmCrate", {
          Golden: LC,
          Empty: 0 === AC
        }),
        onSelect: oC,
        children: [LC && (0, SC.jsx)(Sl, {}), AC > 0 && (0, SC.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", AC]
        }), (0, SC.jsx)(FD, {
          amount: KC,
          inTile: !0
        })]
      })
    }

    function Jl(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), aC = [...DC.sellLines, ...DC.goldenLines], PC = aC.some((CC => kl(CC, !1) > 0)), AC = aC.some((CC => kl(CC, !0) > 0));
      return (0, SC.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, SC.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: oC("greenvilleGame:farmBoardPrices")
        }), (0, SC.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, SC.jsx)(AD.f, {
            disabled: !PC,
            onClick: lC.sellSpare,
            children: oC("greenvilleGame:farmStallSellSurplus")
          }), (0, SC.jsx)(AD.J, {
            disabled: !AC,
            onClick: lC.sellAll,
            children: oC("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Ol(CC) {
      let {
        line: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), [aC, PC, AC, KC, LC] = DC, vC = null !== PC, bC = kl(DC, !1);
      return (0, SC.jsxs)(iD, {
        icon: (0, SC.jsx)(Bl, {
          item: aC,
          golden: vC
        }),
        name: (0, SC.jsx)(sl, {
          item: aC,
          goldenNameKey: PC
        }),
        badges: vC && (0, SC.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: oC("greenvilleGame:farmBoardGolden")
        }),
        children: [vC && (0, SC.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: oC("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, SC.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:boardYouHave")
            }), (0, SC.jsx)("dd", {
              children: AC
            })]
          }), KC > 0 && (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:farmBoardKept")
            }), (0, SC.jsx)("dd", {
              children: KC
            })]
          }), (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:farmBoardSpare")
            }), (0, SC.jsx)("dd", {
              children: bC
            })]
          }), (0, SC.jsxs)("div", {
            children: [(0, SC.jsx)("dt", {
              children: oC("greenvilleGame:farmBoardPriceEach")
            }), (0, SC.jsx)("dd", {
              children: (0, SC.jsx)(FD, {
                amount: LC
              })
            })]
          })]
        }), (0, SC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [bC > 0 && (0, SC.jsx)(AD.k, {
            onClick: () => {
              lC.sell(aC, vC)
            },
            children: oC("greenvilleGame:farmBoardSell", {
              count: bC
            })
          }), 0 === AC && (0, SC.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: oC("greenvilleGame:farmStallNothing")
          }), AC > 0 && 0 === bC && (0, SC.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: oC("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Vl(CC) {
      let {
        view: DC,
        produce: lC,
        controller: oC
      } = CC;
      const {
        t: aC
      } = (0, uC.E)(), PC = CC => {
        const [DC, aC] = CC;
        return (0, SC.jsx)(Fl, {
          line: CC,
          selected: Ql(CC, lC),
          onSelect: () => {
            oC.selectProduce({
              item: DC,
              golden: null !== aC
            })
          }
        }, `${DC}|${null!==aC}`)
      };
      return (0, SC.jsxs)(SC.Fragment, {
        children: [(0, SC.jsxs)(rD, {
          children: [(0, SC.jsx)(Jl, {
            view: DC,
            controller: oC
          }), DC.goldenLines.length > 0 && (0, SC.jsxs)(SC.Fragment, {
            children: [(0, SC.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: aC("greenvilleGame:farmBoardGoldenCrops")
            }), DC.goldenLines.map(PC), (0, SC.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), DC.sellLines.map(PC)]
        }), (0, SC.jsx)(Ol, {
          line: rl(DC, lC),
          controller: oC
        })]
      })
    }

    function Hl(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, nC.k)(xl, DC.getView()),
        {
          t: oC
        } = (0, uC.E)(),
        aC = function(CC) {
          const {
            t: DC
          } = (0, uC.E)();
          return "delivered" === CC.kind ? DC("greenvilleGame:tillieDelivered", {
            order: DC(CC.nameKey),
            gold: CC.gold
          }) : "sold" === CC.kind ? DC("greenvilleGame:tillieSold", {
            count: CC.count,
            gold: CC.gold
          }) : DC("greenvilleGame:tillieGreet")
        }(lC.line),
        PC = lC.selectedProduce;
      if (null === PC) return null;
      const AC = function(CC) {
        return CC.orders.filter((CC => CC.PL && CC.ready)).length
      }(lC);
      return (0, SC.jsxs)(kD, {
        open: lC.open,
        onDismiss: DC.dismiss,
        title: oC("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, SC.jsx)(OD, {
          children: (0, SC.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: oC("greenvilleGame:farmBoardLevel", {
              level: lC.level
            })
          })
        }),
        tabs: (0, SC.jsx)(QD, {
          tabs: [{
            id: "orders",
            label: oC("greenvilleGame:farmBoardOrdersTab"),
            badge: AC > 0 && (0, SC.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: oC("greenvilleGame:farmBoardReadyCount", {
                count: AC
              })
            })
          }, {
            id: "stall",
            label: oC("greenvilleGame:farmBoardStallTab")
          }],
          selected: lC.tab,
          onSelect: DC.selectTab
        }),
        status: {
          speaker: oC("greenvilleGame:farmTillieName"),
          line: aC
        },
        children: ["orders" === lC.tab && (0, SC.jsx)(tl, {
          view: lC,
          controller: DC
        }), "stall" === lC.tab && (0, SC.jsx)(Vl, {
          view: lC,
          produce: PC,
          controller: DC
        })]
      })
    }
    var Wl = lC(40557);

    function ml(CC) {
      let {
        controller: DC
      } = CC;
      (0, nC.k)(nl, null);
      const {
        t: lC
      } = (0, uC.E)(), oC = DC.getTracker();
      return null === oC ? null : (0, SC.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, SC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: lC(oC.nameKey)
        }), (0, SC.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: oC.needs.map((CC => {
            let [DC, oC, aC, PC] = CC;
            return (0, SC.jsxs)("li", {
              className: XC()("GreenvilleTrackerRow", {
                Done: PC >= aC,
                Golden: null !== oC
              }),
              children: [(0, SC.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, SC.jsx)(xC.c, {
                  itemName: DC,
                  amount: 0
                })
              }), (0, SC.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === oC ? (0, Wl.h)(lC, DC) : lC(oC)
              }), (0, SC.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(PC, aC), "/", aC]
              })]
            }, `${DC}|${oC}`)
          }))
        }), oC.ready && (0, SC.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: lC("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const fl = "greenvillePlaceView",
      Gl = "greenvilleMoodView";
    class gl {
      constructor(CC, DC) {
        this.publishPlace = CC, this.publishMood = DC, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      nc(CC) {
        const DC = performance.now();
        switch (CC[0]) {
          case "hudMood": {
            const [, lC, oC, aC, PC, AC, KC] = CC;
            return this.mood = {
              energy: lC,
              earningsPercent: oC,
              breakEvenEnergy: aC,
              restedEndsAt: PC > 0 ? DC + PC : 0,
              adBoosted: AC,
              luckPercent: KC
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [DC, lC, oC] = CC;
            this.place = {
              kind: DC,
              place: lC,
              levels: oC
            };
            break
          }
          case "hudJob": {
            const [DC, lC, oC, aC, PC, AC, KC, LC, vC] = CC;
            this.place = {
              kind: DC,
              place: lC,
              job: oC,
              level: aC,
              expInto: PC,
              expNeeded: AC,
              status: null === KC ? null : zl(KC),
              next: null === LC ? null : {
                item: LC[0],
                nameKey: LC[1],
                level: LC[2]
              },
              stats: vC.map((CC => {
                let [DC, lC, oC, aC] = CC;
                return {
                  stat: DC,
                  value: lC,
                  max: oC,
                  boosted: aC
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [lC, oC, aC, PC, AC, KC, LC, vC, bC] = CC;
            this.place = {
              kind: lC,
              houseName: oC,
              ownerName: aC,
              isOwner: PC,
              visitorsAllowed: AC,
              pvp: KC,
              parkour: LC,
              runStartedAt: vC < 0 ? null : this.getRunStart(DC - vC),
              bestTimes: bC.map((CC => {
                let [DC, lC] = CC;
                return {
                  playerName: DC,
                  seconds: lC
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [DC, lC, oC] = CC;
            this.place = {
              kind: DC,
              eliminations: lC,
              wins: oC
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(CC) {
        var DC;
        const lC = "hudHome" === (null === (DC = this.place) || void 0 === DC ? void 0 : DC.kind) ? this.place.runStartedAt : null;
        return null !== lC && Math.abs(lC - CC) < 500 ? lC : CC
      }
    }

    function zl(CC) {
      switch (CC[0]) {
        case "hudTier":
          return {
            kind: CC[0], tierKey: CC[1], locked: CC[2]
          };
        case "hudBay":
          return {
            kind: CC[0], materialKey: CC[1], objectKey: CC[2], percent: CC[3]
          };
        case "hudBayEmpty":
          return {
            kind: CC[0]
          };
        case "hudFarmTier":
          return {
            kind: CC[0], goldenPercent: CC[1]
          }
      }
    }
    var Yl = lC(4888),
      Nl = lC(1396),
      pl = lC(226);
    const Co = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"i":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Do = pl.c.kc,
      oo = 1e3 * Do,
      ao = Do,
      Po = ao + 2 * Do,
      Ao = 4 * Po + ao;

    function Ko(CC, DC, lC) {
      return DC >= CC.x0 && DC <= CC.x1 && lC >= CC.z0 && lC <= CC.z1
    }
    const Lo = Co.i,
      vo = Object.fromEntries(Object.entries(Co.e).map((CC => {
        let [DC, {
          name: lC
        }] = CC;
        return [DC, lC]
      })));

    function bo(CC, DC) {
      return [oo + ao + CC * Po, oo + ao + DC * Po]
    }

    function co() {
      const CC = [];
      Lo.forEach(((DC, lC) => {
        DC.forEach(((DC, oC) => {
          if ("residential" !== DC.kind) return;
          const [aC, PC] = bo(oC, lC);
          for (const [lC, AC, KC] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) CC.push({
            chunk: [aC / Do + lC, 0, PC / Do + AC],
            facing: KC,
            neighbourhood: DC.name
          })
        }))
      }));
      const DC = oo + Ao / 2,
        lC = CC => {
          let {
            chunk: lC
          } = CC;
          return Math.hypot(lC[0] * Do + Do / 2 - DC, lC[2] * Do + Do / 2 - DC)
        };
      return CC.sort(((CC, DC) => lC(CC) - lC(DC)))
    }
    const ho = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      ko = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Qo(CC, DC) {
      switch (DC) {
        case "quarry":
          return vo.quarry;
        case "demolitionYard":
          return vo.industry;
        case "marketStreet":
          return vo.market;
        case "farm":
          return vo.farm;
        case "lumberMill":
          return vo.lumberMill;
        case "supermarket":
          return CC("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return CC(`greenvilleGame:${DC}`)
      }
    }

    function ro(CC) {
      let {
        controller: DC,
        children: lC
      } = CC;
      (0, nC.k)(fl, null);
      const [oC, aC] = (0, LC.useState)(null);
      (0, Yl.l)(oC, ".RightElements");
      const PC = DC.getPlace();
      return (0, SC.jsx)(EC.f, {
        placement: "topRight",
        children: (0, SC.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, SC.jsxs)("div", {
            ref: aC,
            className: "GreenvilleHudColumnStack",
            children: [lC, "hudTown" === (null === PC || void 0 === PC ? void 0 : PC.kind) && (0, SC.jsx)(io, {
              levels: PC.levels
            }), "hudJob" === (null === PC || void 0 === PC ? void 0 : PC.kind) && (0, SC.jsx)(Xo, {
              job: PC
            }), "hudHome" === (null === PC || void 0 === PC ? void 0 : PC.kind) && PC.bestTimes.length > 0 && (0, SC.jsx)(Ro, {
              home: PC
            }), "hudSpleef" === (null === PC || void 0 === PC ? void 0 : PC.kind) && (0, SC.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, SC.jsx)(yo, {
                rows: [
                  ["greenvilleGame:spleefEliminations", PC.eliminations],
                  ["greenvilleGame:spleefWins", PC.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function yo(CC) {
      let {
        rows: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)();
      return (0, SC.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: DC.map((CC => {
          let [DC, oC] = CC;
          return (0, SC.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: lC(DC)
            }), (0, SC.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, FC.f)(oC)
            })]
          }, DC)
        }))
      })
    }

    function io(CC) {
      let {
        levels: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)();
      return (0, SC.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, SC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: lC("greenvilleGame:jobs")
        }), (0, SC.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: AC.map(((CC, oC) => {
            const aC = DC[oC];
            return (0, SC.jsxs)("li", {
              className: XC()("GreenvilleJobsStripJob", {
                Max: aC >= 50
              }),
              "aria-label": lC("greenvilleGame:jobLevel", {
                job: lC(`greenvilleGame:${CC}`),
                level: aC
              }),
              children: [(0, SC.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, SC.jsx)(xC.c, {
                  itemName: ho[CC],
                  amount: 0
                })
              }), (0, SC.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: lC("greenvilleGame:levelShort", {
                  level: aC
                })
              })]
            }, CC)
          }))
        })]
      })
    }

    function Xo(CC) {
      let {
        job: {
          stats: DC,
          next: lC
        }
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return (0, SC.jsxs)(SC.Fragment, {
        children: [DC.length > 0 && (0, SC.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, SC.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: DC.map((CC => {
              let {
                stat: DC,
                value: lC,
                max: aC,
                boosted: PC
              } = CC;
              return (0, SC.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, SC.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: oC(ko[DC])
                }), (0, SC.jsxs)("span", {
                  className: XC()("GreenvilleTrackerValue", {
                    Boosted: PC
                  }),
                  children: [(0, FC.f)(lC), null !== aC && `/${(0,FC.f)(aC)}`]
                })]
              }, DC)
            }))
          })
        }), null !== lC && (0, SC.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, SC.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: oC("greenvilleGame:nextUnlock")
          }), (0, SC.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, SC.jsx)(xC.c, {
                itemName: lC.item,
                amount: 0
              })
            }), (0, SC.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, SC.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: oC(lC.nameKey)
              }), (0, SC.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: oC("greenvilleGame:unlockAtLevel", {
                  level: lC.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Ro(CC) {
      let {
        home: DC
      } = CC;
      const {
        t: lC,
        selectedLanguage: oC
      } = (0, uC.E)(), aC = (0, tD.g)("hiddenPlayerNames");
      return (0, SC.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, SC.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, SC.jsx)(PD.b, {
            name: "trophy"
          }), lC("greenvilleGame:parkourBestTimes")]
        }), (0, SC.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: DC.bestTimes.slice(0, 3).map(((CC, DC) => {
            let {
              playerName: PC,
              seconds: AC
            } = CC;
            return (0, SC.jsxs)("li", {
              className: XC()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === DC
              }),
              children: [(0, SC.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: DC + 1
              }), (0, SC.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Nl.f)(PC, aC)
              }), (0, SC.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: lC("greenvilleGame:parkourTime", {
                  seconds: AC.toLocaleString(oC.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${DC}|${PC}`)
          }))
        })]
      })
    }
    const Eo = "greenvilleLevelUpsView";
    class xo {
      constructor(CC) {
        this.publishReveals = CC, this.reveals = [], this.token = 0, this.celebrate = (CC, DC) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: CC,
            gold: DC,
            token: ++this.token
          }])
        }, this.revealed = CC => {
          this.setReveals(this.reveals.filter((DC => DC.token !== CC)))
        }
      }
      getReveals() {
        return this.reveals
      }
      nc(CC) {
        const [DC, lC, oC] = CC;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: DC,
          level: lC,
          unlocks: oC.map((CC => {
            let [DC, lC, oC] = CC;
            return {
              item: DC,
              nameKey: lC,
              level: oC
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(CC) {
        this.reveals = CC, this.publishReveals(CC)
      }
    }
    const no = [{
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
      wo = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      uo = Array.from({
        length: 16
      }, ((CC, DC) => ({
        "--angle": 360 * DC / 16 + DC % 3 * 7 + "deg",
        "--distance": 5 + DC % 4 * 1.2 + "rem",
        "--delay": DC % 5 * 30 + "ms"
      })));

    function jo(CC) {
      let {
        controller: DC
      } = CC;
      (0, nC.k)(Eo, null);
      const lC = DC.getReveals();
      return 0 === lC.length ? null : (0, tC.createPortal)((0, SC.jsx)(So, {
        reveal: lC[0],
        onDone: DC.revealed
      }, lC[0].token), document.body)
    }

    function So(CC) {
      let {
        reveal: DC,
        onDone: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), aC = (0, LC.useRef)(null), PC = "levelUp" === DC.kind ? DC.unlocks : [], AC = 0 === PC.length ? 2600 : 4200;
      return (0, LC.useLayoutEffect)((() => {
        const CC = document.querySelector(".GreenvilleTopBar");
        CC && aC.current.style.setProperty("--top-bar-bottom", `${CC.getBoundingClientRect().bottom}px`)
      }), []), (0, LC.useEffect)((() => {
        const CC = aC.current.animate(no, {
          duration: AC,
          fill: "both"
        });
        return CC.onfinish = () => {
          lC(DC.token)
        }, () => {
          CC.onfinish = null, CC.cancel()
        }
      }), [DC, AC, lC]), (0, SC.jsxs)("div", {
        ref: aC,
        className: XC()("GreenvilleLevelUpReveal", {
          Plain: 0 === PC.length
        }),
        style: {
          "--reveal-ms": `${AC}ms`,
          "--unlock-count": PC.length
        },
        role: "status",
        children: [PC.length > 0 && (0, SC.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, SC.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, SC.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, SC.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, SC.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: uo.map(((CC, DC) => (0, SC.jsx)("span", {
                style: CC
              }, DC)))
            }), (0, SC.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: PC.map((CC => (0, SC.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, SC.jsx)(xC.c, {
                  itemName: CC.item,
                  amount: 0
                })
              }, `${CC.level}|${CC.nameKey}`)))
            })]
          })
        }), (0, SC.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === DC.kind && (0, SC.jsx)(Bo, {
            levelUp: DC
          }), "celebration" === DC.kind && (0, SC.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: oC(wo[DC.celebration], {
              gold: (0, FC.f)(DC.gold)
            })
          })]
        })]
      })
    }

    function Bo(CC) {
      let {
        levelUp: {
          job: DC,
          level: lC,
          unlocks: oC
        }
      } = CC;
      const {
        t: aC
      } = (0, uC.E)(), PC = aC(`greenvilleGame:${DC}`);
      return (0, SC.jsxs)(SC.Fragment, {
        children: [oC.length > 0 && (0, SC.jsxs)(SC.Fragment, {
          children: [(0, SC.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: aC("greenvilleGame:levelUpUnlockHeading", {
              job: PC,
              level: 1 === oC.length ? oC[0].level : lC
            })
          }), (0, SC.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: oC.map((CC => (0, SC.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: aC(CC.nameKey)
            }, `${CC.level}|${CC.nameKey}`)))
          })]
        }), 0 === oC.length && (0, SC.jsxs)(SC.Fragment, {
          children: [(0, SC.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: aC("greenvilleGame:levelUpHeading")
          }), (0, SC.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: aC("greenvilleGame:jobLevel", {
              job: PC,
              level: lC
            })
          })]
        })]
      })
    }
    const so = "greenvilleMarketView";

    function Zo(CC) {
      return CC.map((CC => {
        let [DC, lC, oC, aC, PC, AC] = CC;
        return {
          key: `${DC}|${lC}|${oC}|${aC}|${PC}`,
          icon: DC,
          target: [lC, oC, aC],
          item: PC,
          label: AC
        }
      }))
    }
    class Uo {
      constructor(CC) {
        this.zb = CC, this.view = null
      }
      getView() {
        return this.view
      }
      nc(CC) {
        const DC = performance.now();
        switch (CC[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: Zo(CC[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [lC, oC, aC, PC] = CC;
            this.view = {
              job: {
                kind: lC,
                goods: oC,
                tipEndsAt: PC > 0 ? DC + PC : 0
              },
              waypoints: Zo(aC)
            };
            break
          }
          case "marketDeliver": {
            const [lC, oC, aC, PC, AC, KC] = CC;
            this.view = {
              job: {
                kind: lC,
                parcelsLeft: oC,
                delivered: aC,
                gold: PC,
                endsAt: DC + KC
              },
              waypoints: Zo(AC)
            };
            break
          }
        }
        this.zb(this.view)
      }
    }
    var To = lC(38770);
    const Mo = [{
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

    function Io(CC) {
      var DC;
      let {
        controller: lC
      } = CC;
      (0, nC.k)(so, null);
      const oC = null === (DC = lC.getView()) || void 0 === DC ? void 0 : DC.job;
      return "marketDeliver" !== (null === oC || void 0 === oC ? void 0 : oC.kind) ? null : (0, SC.jsx)(eo, {
        endsAt: oC.endsAt,
        delivered: oC.delivered
      })
    }

    function eo(CC) {
      let {
        endsAt: DC,
        delivered: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), aC = Math.max(0, Math.ceil((0, To.e)(DC))), PC = (0, LC.useRef)(null), AC = (0, LC.useRef)(null), KC = (0, LC.useRef)({
        endsAt: DC,
        delivered: lC
      }), [vC, bC] = (0, LC.useState)(null);
      (0, LC.useLayoutEffect)((() => {
        const CC = lC > KC.current.delivered ? Math.round((DC - KC.current.endsAt) / 1e3) : 0;
        var oC;
        (KC.current = {
          endsAt: DC,
          delivered: lC
        }, CC <= 0) || (bC((DC => {
          var lC;
          return {
            seconds: CC,
            token: (null !== (lC = null === DC || void 0 === DC ? void 0 : DC.token) && void 0 !== lC ? lC : 0) + 1
          }
        })), window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (oC = AC.current) || void 0 === oC || oC.cancel(), AC.current = PC.current.animate(Mo, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [DC, lC]), (0, LC.useEffect)((() => () => {
        var CC;
        null === (CC = AC.current) || void 0 === CC || CC.cancel()
      }), []);
      const cC = Math.floor(aC / 60);
      return (0, SC.jsxs)("div", {
        className: XC()("GreenvilleMarketCountdown", {
          Urgent: aC < 10
        }),
        role: "timer",
        children: [(0, SC.jsxs)("div", {
          ref: PC,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [cC, ":", String(aC % 60).padStart(2, "0")]
        }), null !== vC && (0, SC.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            bC(null)
          },
          children: oC("greenvilleGame:marketCountdownAdded", {
            seconds: vC.seconds
          })
        }, vC.token)]
      })
    }

    function qo(CC) {
      var DC;
      let {
        controller: lC
      } = CC;
      (0, nC.k)(so, null);
      const oC = null === (DC = lC.getView()) || void 0 === DC ? void 0 : DC.job;
      return oC ? (0, SC.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === oC.kind && (0, SC.jsx)(Jo, {
          shift: oC
        }), "marketDeliver" !== oC.kind && (0, SC.jsx)(to, {
          task: oC
        })]
      }) : null
    }

    function to(CC) {
      let {
        task: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)(), oC = "marketPick" === DC.kind && DC.goods.every((CC => {
        let [, DC] = CC;
        return 0 === DC
      }));
      return (0, SC.jsxs)(SC.Fragment, {
        children: [(0, SC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: lC("marketPick" === DC.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, SC.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: DC.goods.map((CC => {
            let [DC, oC, aC] = CC;
            return (0, SC.jsxs)("li", {
              className: XC()("GreenvilleTrackerRow", {
                Done: 0 === oC
              }),
              children: [(0, SC.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, SC.jsx)(xC.c, {
                  itemName: DC,
                  amount: 0
                })
              }), (0, SC.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Wl.h)(lC, DC)
              }), (0, SC.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [aC - oC, "/", aC]
              })]
            }, DC)
          }))
        }), oC && (0, SC.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: lC("greenvilleGame:marketPanelReturn")
        }), !oC && 0 !== DC.tipEndsAt && (0, SC.jsx)(Fo, {
          endsAt: DC.tipEndsAt
        })]
      })
    }

    function Fo(CC) {
      let {
        endsAt: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)(), oC = Math.ceil((0, To.e)(DC));
      return oC <= 0 ? null : (0, SC.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: lC("greenvilleGame:marketPanelTip", {
          seconds: oC
        })
      })
    }

    function Jo(CC) {
      let {
        shift: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)();
      return (0, SC.jsxs)(SC.Fragment, {
        children: [(0, SC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: lC("greenvilleGame:marketPanelDeliveries")
        }), (0, SC.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, SC.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: lC("greenvilleGame:marketPanelParcels")
            }), (0, SC.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: DC.parcelsLeft
            })]
          }), (0, SC.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: lC("greenvilleGame:marketPanelDelivered")
            }), (0, SC.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: DC.delivered
            })]
          }), (0, SC.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: lC("greenvilleGame:marketPanelEarned")
            }), (0, SC.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, SC.jsx)(xC.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, SC.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, FC.f)(DC.gold)
            })]
          })]
        }), 0 === DC.parcelsLeft && (0, SC.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: lC("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const Oo = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function Vo(CC) {
      var DC;
      let {
        market: lC,
        markers: oC
      } = CC;
      (0, nC.k)(so, null);
      const aC = null === (DC = lC.getView()) || void 0 === DC ? void 0 : DC.waypoints;
      return null !== aC && void 0 !== aC && aC.length ? (0, SC.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: aC.map((CC => (0, SC.jsx)(Ho, {
          waypoint: CC,
          bind: oC.waypoints.bindMarker(CC.key)
        }, CC.key)))
      }) : null
    }

    function Ho(CC) {
      let {
        waypoint: {
          icon: DC,
          item: lC,
          label: oC
        },
        bind: aC
      } = CC;
      return (0, SC.jsxs)(Wo, {
        bind: aC,
        house: "marketHouse" === DC,
        label: oC,
        children: [null !== lC && (0, SC.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, SC.jsx)(xC.c, {
            itemName: lC,
            amount: 0
          })
        }), null === lC && (0, SC.jsx)(PD.b, {
          name: Oo[DC]
        })]
      })
    }

    function Wo(CC) {
      let {
        bind: DC,
        house: lC,
        label: oC,
        extra: aC,
        children: PC
      } = CC;
      return (0, SC.jsxs)("div", {
        ref: DC,
        className: XC()("GreenvilleMarketWaypoint", {
          House: lC
        }),
        children: [lC && (0, SC.jsx)(mo, {}), (0, SC.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: PC
        }), aC, (0, SC.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== oC && (0, SC.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: oC
          }), (0, SC.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function mo() {
      const CC = (0, LC.useRef)(null);
      return (0, jl.c)(CC), (0, SC.jsx)("span", {
        ref: CC,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const fo = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Go {
      constructor(CC) {
        this.market = CC, this.waypoints = new QC.b(fo, "greenvilleGame:marketDistance")
      }
      frame(CC, DC) {
        this.waypoints.setRender(CC);
        const lC = this.market.getView();
        if (lC && this.waypoints.hasMarkers())
          for (const {
              key: oC,
              target: aC
            }
            of lC.waypoints) this.waypoints.update(oC, aC[0], aC[1] + 1, aC[2], DC)
      }
    }
    const go = "greenvilleMapView",
      zo = {
        open: !1
      };
    class Yo extends DD {
      constructor(CC, DC, lC) {
        super(zo, CC, DC), this.nav = lC, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(CC) {
        super.set(CC), this.nav.setFullMapOpen(CC.open)
      }
    }
    var No = lC(40754),
      po = lC(40737);
    const Ca = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Da(CC, DC) {
      return DC.map(((DC, lC) => {
        const oC = DC.lastIndexOf(" "),
          aC = DC.slice(oC + 1);
        let PC = Ca[aC];
        return void 0 === PC && (console.warn(`Greenville street "${DC}" has no suffix abbreviation`), PC = aC), {
          axis: CC,
          line: lC,
          name: DC,
          shortName: DC.slice(0, oC),
          suffix: PC
        }
      }))
    }
    const la = {
        eastWest: Da("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Da("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      oa = {
        kind: "outside"
      };

    function aa(CC, DC, lC) {
      return 100 * (CC + 1) + DC + (lC ? 1 : 0)
    }

    function Pa(CC, DC, lC, oC) {
      return {
        x0: oo + CC,
        z0: oo + DC,
        x1: oo + CC + lC - 1,
        z1: oo + DC + oC - 1
      }
    }
    let Aa = null;

    function Ka(CC, DC, lC, oC) {
      if (oC && "outside" !== oC.kind) {
        const {
          box: lC
        } = oC;
        if (!Ko(lC, CC, DC) && Ko({
            x0: lC.x0 - 2,
            z0: lC.z0 - 2,
            x1: lC.x1 + 2,
            z1: lC.z1 + 2
          }, CC, DC)) return oC
      }
      return function(CC, DC, lC) {
        const {
          eastWest: oC,
          northSouth: aC
        } = la;
        switch (CC.kind) {
          case "outside":
            return oa;
          case "street": {
            const DC = CC.segment * Po + ao,
              lC = CC.line * Po;
            return {
              kind: "street",
              box: "eastWest" === CC.axis ? Pa(DC, lC, Po - ao, ao) : Pa(lC, DC, ao, Po - ao),
              street: la[CC.axis][CC.line],
              block: 100 * (CC.segment + 1)
            }
          }
          case "junction": {
            const PC = Pa(CC.column * Po, CC.row * Po, ao, ao),
              AC = [oC[CC.row], aC[CC.column]],
              KC = "street" === (null === lC || void 0 === lC ? void 0 : lC.kind) ? lC.street : "junction" === (null === lC || void 0 === lC ? void 0 : lC.kind) ? lC.along : null,
              LC = KC && AC.includes(KC) ? KC : Math.abs(Math.sin(DC)) > Math.abs(Math.cos(DC)) ? AC[0] : AC[1];
            return {
              kind: "junction",
              box: PC,
              along: LC,
              cross: LC === AC[0] ? AC[1] : AC[0]
            }
          }
          case "plot": {
            const DC = CC.column * Po + ao + CC.dx * ao,
              lC = CC.row * Po + ao + CC.dz * ao,
              aC = 0 === CC.dz;
            return {
              kind: "plot",
              box: Pa(DC, lC, ao, ao),
              plotId: (PC = (oo + DC) / ao, AC = (oo + lC) / ao, Aa || (Aa = new Map(co().map(((CC, DC) => {
                let {
                  chunk: lC
                } = CC;
                return [`${lC[0]},${lC[2]}`, DC + 1]
              })))), Aa.get(`${PC},${AC}`)),
              number: aa(CC.column, 0 === CC.dx ? 30 : 70, aC),
              street: oC[aC ? CC.row : CC.row + 1],
              neighbourhood: CC.neighbourhood
            }
          }
          case "tile": {
            const {
              column: DC,
              row: lC,
              district: aC
            } = CC;
            return {
              kind: "tile",
              box: Pa(DC * Po + ao, lC * Po + ao, Po - ao, Po - ao),
              district: aC,
              number: aa(DC, 50, !0),
              street: oC[lC]
            }
          }
        }
        var PC, AC
      }(function(CC, DC) {
        const lC = CC - oo,
          oC = DC - oo;
        if (lC < 0 || oC < 0 || lC >= Ao || oC >= Ao) return {
          kind: "outside"
        };
        const aC = Math.floor(lC / Po),
          PC = Math.floor(oC / Po),
          AC = lC - aC * Po - ao,
          KC = oC - PC * Po - ao;
        if (AC < 0 && KC < 0) return {
          kind: "junction",
          column: aC,
          row: PC
        };
        if (KC < 0) return {
          kind: "street",
          axis: "eastWest",
          line: PC,
          segment: aC
        };
        if (AC < 0) return {
          kind: "street",
          axis: "northSouth",
          line: aC,
          segment: PC
        };
        const LC = Lo[PC][aC];
        return "residential" === LC.kind ? {
          kind: "plot",
          column: aC,
          row: PC,
          dx: Math.floor(AC / ao),
          dz: Math.floor(KC / ao),
          neighbourhood: LC.name
        } : {
          kind: "tile",
          column: aC,
          row: PC,
          district: LC.district
        }
      }(CC, DC), lC, oC)
    }

    function La(CC) {
      switch (CC.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${CC.along.name}|${CC.cross.name}`;
        case "plot":
        case "tile":
          return `${CC.kind}|${CC.number}|${CC.street.name}`;
        case "street":
          return `street|${CC.block}|${CC.street.name}`
      }
    }
    const va = pl.c.kc,
      ba = {
        origin: oo,
        size: Ao,
        YD: -2 * va,
        ND: 4 * va
      },
      ca = new Set(["quarry", "industry"]);
    const ha = {
        origin: 1562 * va,
        size: 13 * va,
        YD: 0,
        ND: 5 * va
      },
      ka = lC.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Qa = lC(40662),
      ra = lC(40746),
      ya = lC(41672),
      ia = lC(41663),
      Xa = lC(284);
    const Ra = pl.c.kc;
    class Ea {
      constructor(CC, DC, lC) {
        this.api = CC, this.map = DC, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Ra, Ra), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.uQ = !1, this.ids = new Uint16Array(Ra * Ra), this.tops = new Int32Array(Ra * Ra), this.edgeIds = new Uint16Array(Ra), this.edgeTops = new Int32Array(Ra), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = CC => {
          this.cancelIdle = null;
          let DC = !1;
          const lC = performance.now();
          let oC = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const aC of this.order) {
              if (!this.readVersions(aC)) continue;
              const PC = !CC.didTimeout && CC.timeRemaining() < 2;
              if (!oC && (PC || performance.now() - lC > 6)) {
                DC = !0;
                break
              }
              oC = !1, this.versions.set(this.current, aC * this.layers), this.paint(aC % this.columns, Math.floor(aC / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(DC ? 0 : 500)
        };
        const {
          origin: oC,
          size: aC,
          YD: PC,
          ND: AC
        } = DC.area;
        this.columns = aC / Ra, this.lowestLayer = PC / Ra, this.layers = (AC - PC) / Ra, this.plots = new Set(lC.map((CC => {
          let {
            chunkX: DC,
            chunkZ: lC
          } = CC;
          return lC * this.columns + DC
        }))), this.heights = new Int32Array(aC * aC).fill(ya.h), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = aC, this.canvas.height = aC, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== lC.length ? (this.focusOn(oC + aC / 2, oC + aC / 2), Promise.all([(0, ia.e)(), this.drawBakedMap()]).then((CC => {
          let [DC] = CC;
          this.colours = {
            lookup: DC,
            drawn: DC.getDrawnIds()
          }
        }), (CC => {
          console.error("Greenville map: block colours failed to load", CC)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(CC) {
        this.host = CC, null === CC || void 0 === CC || CC.replaceChildren(this.canvas)
      }
      focusOn(CC, DC) {
        const {
          columns: lC
        } = this, {
          origin: oC
        } = this.map.area, aC = Math.min(lC - 1, Math.max(0, Math.floor((CC - oC) / Ra))), PC = Math.min(lC - 1, Math.max(0, Math.floor((DC - oC) / Ra)));
        aC === this.focus.column && PC === this.focus.row || (this.focus = {
          column: aC,
          row: PC
        }, this.order = [...this.plots].sort(((CC, DC) => Math.hypot(CC % lC - aC, Math.floor(CC / lC) - PC) - Math.hypot(DC % lC - aC, Math.floor(DC / lC) - PC))))
      }
      forget(CC, DC) {
        const lC = DC * this.columns + CC;
        this.stale[lC] = 1, this.versions.fill(NaN, lC * this.layers, (lC + 1) * this.layers)
      }
      dispose() {
        var CC, DC;
        null !== this.timer && clearTimeout(this.timer), null === (CC = this.cancelIdle) || void 0 === CC || CC.call(this), this.host = null, this.uQ = !0, null === (DC = this.baked) || void 0 === DC || DC.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const CC = await fetch(this.map.imageUrl);
          if (!CC.ok) throw new Error(`HTTP ${CC.status}`);
          const DC = await createImageBitmap(await CC.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.uQ) return void DC.close();
          this.baked = DC, this.context.drawImage(DC, 0, 0)
        } catch (CC) {
          console.error("Greenville map: the baked map failed to load", CC)
        }
      }
      schedule(CC) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Xa.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), CC)
      }
      readVersions(CC) {
        const {
          origin: DC
        } = this.map.area, lC = DC / Ra + CC % this.columns, oC = DC / Ra + Math.floor(CC / this.columns);
        let aC = !1;
        for (let AC = 0; AC < this.layers; AC++) {
          var PC;
          const DC = null !== (PC = this.api.getChunkVersion(lC, this.lowestLayer + AC, oC)) && void 0 !== PC ? PC : 0;
          this.current[AC] = DC, aC ||= DC !== this.versions[CC * this.layers + AC]
        }
        return aC
      }
      repaintIfPainted(CC, DC) {
        const lC = DC * this.columns + CC;
        CC < this.columns && DC < this.columns && 1 === this.painted[lC] && this.versions.fill(NaN, lC * this.layers, (lC + 1) * this.layers)
      }
      storeHeights(CC, DC) {
        const {
          size: lC
        } = this.map.area;
        let oC = !1,
          aC = !1;
        for (let PC = 0; PC < this.ids.length; PC++) {
          const AC = PC % Ra,
            KC = Math.floor(PC / Ra),
            LC = (DC * Ra + KC) * lC + CC * Ra + AC,
            vC = 0 === this.ids[PC] ? ya.h : this.tops[PC];
          this.heights[LC] !== vC && (oC ||= AC === Ra - 1, aC ||= KC === Ra - 1, this.heights[LC] = vC)
        }
        oC && this.repaintIfPainted(CC + 1, DC), aC && this.repaintIfPainted(CC, DC + 1)
      }
      readEdgeHeights(CC, DC, lC, oC, aC) {
        const {
          origin: PC,
          size: AC,
          YD: KC,
          ND: LC
        } = this.map.area;
        this.api.readColumnTops(CC, DC, lC, oC, KC, LC, aC, this.edgeIds, this.edgeTops);
        const vC = lC - CC;
        for (let bC = 0; bC < Ra; bC++) {
          const lC = (DC - PC + Math.floor(bC / vC)) * AC + CC - PC + bC % vC;
          this.heights[lC] = 0 === this.edgeIds[bC] ? ya.h : this.edgeTops[bC]
        }
      }
      paint(CC, DC, lC, oC) {
        const {
          origin: aC,
          size: PC,
          YD: AC,
          ND: KC
        } = this.map.area, LC = DC * this.columns + CC, vC = 1 === this.stale[LC];
        this.stale[LC] = 0;
        const bC = aC + CC * Ra,
          cC = aC + DC * Ra,
          hC = PC - (CC + 1) * Ra,
          {
            ids: kC,
            tops: QC,
            heights: rC
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(vC && (this.context.clearRect(hC, DC * Ra, Ra, Ra), this.baked && this.context.drawImage(this.baked, hC, DC * Ra, Ra, Ra, hC, DC * Ra, Ra, Ra), kC.fill(0), this.storeHeights(CC, DC)));
        this.painted[LC] = 1, this.api.readColumnTops(bC, cC, bC + Ra, cC + Ra, AC, KC, oC, kC, QC), this.storeHeights(CC, DC), this.plots.has(LC - 1) || this.readEdgeHeights(bC - 1, cC, bC, cC + Ra, oC), this.plots.has(LC - this.columns) || this.readEdgeHeights(bC, cC - 1, bC + Ra, cC, oC);
        const yC = this.image.data;
        for (let iC = 0; iC < Ra; iC++)
          for (let oC = 0; oC < Ra; oC++) {
            const aC = 4 * (iC * Ra + Ra - 1 - oC),
              AC = kC[iC * Ra + oC];
            if (0 === AC) {
              yC[aC + 3] = 0;
              continue
            }
            const KC = CC * Ra + oC,
              LC = DC * Ra + iC;
            lC.drawPixel(yC, aC, AC, QC[iC * Ra + oC], rC[(LC - 1) * PC + KC], rC[LC * PC + KC - 1])
          }
        this.context.putImageData(this.image, hC, DC * Ra)
      }
    }
    const xa = 5 * Math.PI / 180,
      na = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class wa {
      constructor(CC) {
        this.onTerrainHost = CC, this.terrainHost = null, this.Zc = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...na
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = CC => {
          this.terrainHost = CC, this.onTerrainHost()
        }, this.mountWorld = CC => {
          var DC;
          this.Zc = CC, this.written = {
            ...na
          }, null === (DC = this.worldResize) || void 0 === DC || DC.disconnect(), this.worldResize = null, CC && (this.worldResize = new ResizeObserver((CC => {
            let [DC] = CC;
            this.worldPx = {
              width: DC.contentRect.width,
              height: DC.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(CC))
        }, this.mountArrow = CC => {
          var DC;
          this.arrowTrack = CC, this.arrow = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".GreenvilleNavArrow")) && void 0 !== DC ? DC : null, this.written = {
            ...na
          }
        }, this.mountGoal = CC => {
          this.goalTrack = CC, CC && (CC.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(CC) {
        this.goal = CC, this.goalTrack && (this.goalTrack.hidden = null === CC), this.written.left = NaN
      }
      write(CC, DC, lC, oC, aC, PC, AC) {
        const {
          Zc: KC,
          arrowTrack: LC,
          arrow: vC,
          written: bC
        } = this;
        if (!KC || !LC || !vC) return;
        const cC = Math.abs(Math.atan2(Math.sin(lC - bC.heading), Math.cos(lC - bC.heading))),
          hC = PC !== bC.scale,
          {
            width: kC,
            height: QC
          } = this.worldPx,
          rC = hC || !(Math.hypot((oC - bC.left) * kC, (aC - bC.top) * QC) < 1),
          yC = hC || !(Math.hypot(CC - bC.u, DC - bC.v) * Math.min(kC, QC) * PC < 1);
        rC && (this.written.left = oC, this.written.top = aC, KC.style.transform = `translate(${100*oC}%, ${100*aC}%) scale(${PC})`, this.writeGoal(oC, aC, PC)), yC && (this.written.u = CC, this.written.v = DC, LC.style.transform = `translate(${100*CC}%, ${100*DC}%)`), (hC || cC >= xa) && (vC.style.transform = `translate(-50%, -50%) scale(${1/PC}) rotate(${180+180*lC/Math.PI}deg)`, this.written.heading = lC), hC && (KC.style.setProperty("--greenville-map-unzoom", String(1 / PC)), KC.style.setProperty("--greenville-map-fade", String(AC)), this.written.scale = PC)
      }
      writeGoal(CC, DC, lC) {
        const {
          goal: oC,
          goalTrack: aC
        } = this;
        if (!oC || !aC) return;
        const PC = CC + oC[0] * lC - .5,
          AC = DC + oC[1] * lC - .5,
          KC = Math.min(1, .4 / Math.max(Math.abs(PC), Math.abs(AC)));
        aC.style.transform = `translate(${100*(.5+PC*KC)}%, ${100*(.5+AC*KC)}%)`
      }
    }
    const ua = "greenvilleNavAddress",
      ja = "greenvilleNavPlots",
      Sa = "greenvilleNavMarkers",
      Ba = {
        kind: "outside"
      };
    class sa {
      constructor(CC, DC, lC, oC) {
        this.map = CC, this.publishAddress = DC, this.publishPlots = lC, this.publishMarkers = oC, this.address = Ba, this.addressKey = La(Ba), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = ra.d, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new wa(this.placeTerrain), this.fullMap = new wa(this.placeTerrain);
        const {
          origin: aC,
          size: PC
        } = CC.area;
        this.logLocalScale = Math.log(PC / 80), this.plots = {
          plots: (CC.city ? co() : []).map(((CC, DC) => {
            let {
              chunk: lC,
              facing: oC
            } = CC;
            return {
              plotId: DC + 1,
              chunkX: lC[0] - aC / pl.c.kc,
              chunkZ: lC[2] - aC / pl.c.kc,
              facing: oC,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(CC) {
        this.terrain = new Ea(CC, this.map, this.plots.plots)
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
      setGoal(CC) {
        const {
          origin: DC,
          size: lC
        } = this.map.area;
        this.minimap.setGoal(CC && [(DC + lC - CC.x) / lC, (CC.z - DC) / lC])
      }
      nc(CC) {
        const DC = [...this.plots.plots];
        for (const [PC, AC, KC] of "plotsAll" === CC[0] ? CC[1] : [CC[1]]) {
          const CC = DC[PC - 1];
          var lC;
          if (CC.state === AC && CC.mine === KC || (DC[PC - 1] = {
              ...CC,
              state: AC,
              mine: KC
            }), CC.state !== AC) null === (lC = this.terrain) || void 0 === lC || lC.forget(CC.chunkX, CC.chunkZ)
        }
        this.plots = {
          plots: DC,
          animate: "plotsOne" === CC[0]
        };
        const oC = DC.find((CC => CC.mine)),
          aC = this.map.area.origin / pl.c.kc;
        this.homeGate = oC ? function(CC, DC, lC) {
          const oC = CC[0] * Do,
            aC = CC[2] * Do,
            PC = Do / 2 + .5;
          return "north" === DC ? [oC + PC, aC - lC] : [oC + Do - PC, aC + Do + lC]
        }([oC.chunkX + aC, 0, oC.chunkZ + aC], oC.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(CC) {
        this.markers = CC.map((CC => {
          const [DC, lC] = [this.toMapUnits(CC[2]), this.toMapUnits(CC[3])];
          return "mapPlace" === CC[0] ? {
            kind: "place",
            place: CC[1],
            x: DC,
            z: lC
          } : {
            kind: "npc",
            face: null === CC[1] ? "npc" : `npc_${CC[1]}`,
            x: DC,
            z: lC
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(CC) {
        CC !== this.fullMapOpen && (this.fullMapOpen = CC, this.fullMapZoom = ra.d, this.placeTerrain())
      }
      setFullMapZoom(CC) {
        this.fullMapZoom = CC
      }
      frame(CC, DC, lC) {
        if (!DC) return;
        const oC = Math.floor(DC[0]),
          aC = Math.floor(DC[1]),
          PC = Math.floor(DC[2]),
          {
            origin: AC,
            size: KC
          } = this.map.area;
        if (oC !== this.block.x || aC !== this.block.y || PC !== this.block.z) {
          oC === this.block.x && PC === this.block.z || (this.terrain.focusOn(oC, PC), this.address = Ka(oC, PC, CC.cameraHeading, this.address)), this.block = {
            x: oC,
            y: aC,
            z: PC
          };
          const DC = this.map.city && (LC = this.address, vC = aC, bC = this.inSewers, !(vC >= (bC ? -1 : -3)) && ("street" === LC.kind || "junction" === LC.kind || "tile" === LC.kind && !ca.has(LC.district))),
            lC = La(this.address);
          lC === this.addressKey && DC === this.inSewers || (this.addressKey = lC, this.inSewers = DC, this.publishAddress(this.address))
        }
        var LC, vC, bC;
        const cC = performance.now(),
          hC = function(CC, DC, lC, oC) {
            return !CC || oC || "tile" === DC.kind && "quarry" === DC.district ? 1 : lC || "plot" !== DC.kind && "tile" !== DC.kind ? 0 : 1
          }(this.map.city, this.address, lC, this.inSewers);
        if (this.zoom !== hC) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const CC = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(cC - this.lastFrameMs) / 150);
          this.zoom += (hC - this.zoom) * (Number.isNaN(CC) ? 1 : CC), Math.abs(hC - this.zoom) < .002 && (this.zoom = hC)
        }
        this.lastFrameMs = cC;
        const kC = (AC + KC - DC[0]) / KC,
          QC = (DC[2] - AC) / KC,
          rC = CC.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: CC,
            x: DC,
            y: lC
          } = this.fullMapZoom;
          this.fullMap.write(kC, QC, rC, DC, lC, CC, 0)
        } else if (this.isMapShown()) {
          const CC = Math.exp(this.zoom * this.logLocalScale),
            DC = kC + (.5 - kC) * this.zoom - kC * CC,
            lC = QC + (.5 - QC) * this.zoom - QC * CC;
          this.minimap.write(kC, QC, rC, DC, lC, CC, this.zoom)
        }
      }
      toMapUnits(CC) {
        return (CC - this.map.area.origin) / pl.c.kc
      }
    }
    const Za = Ao / pl.c.kc,
      Ua = `matrix(-1 0 0 1 ${Za} 0)`,
      Ta = .08,
      da = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      Ma = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Ia = {
        quarry: ho.mining,
        industry: ho.demolition,
        market: ho.market,
        lumberMill: ho.woodcutting,
        farm: ho.farming,
        dealership: "Light Blue Car"
      },
      ea = {
        drillBay: ho.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: ho.demolition,
        farmField: ho.farming,
        woods: ho.woodcutting
      },
      qa = Lo.flatMap(((CC, DC) => CC.map(((CC, lC) => ({
        tile: CC,
        x: 1 + 3 * lC,
        z: 1 + 3 * DC
      }))))),
      ta = qa.flatMap((CC => {
        let {
          tile: DC,
          x: lC,
          z: oC
        } = CC;
        return "residential" === DC.kind ? [] : [{
          tile: DC,
          x: lC,
          z: oC
        }]
      })),
      Fa = qa.flatMap((CC => {
        let {
          tile: DC,
          x: lC,
          z: oC
        } = CC;
        return "residential" === DC.kind ? [{
          name: DC.name,
          x: lC,
          z: oC
        }] : []
      })),
      Ja = [...la.eastWest, ...la.northSouth],
      Oa = {
        "--greenville-sewers-fog": 32 / (2 * Ao) * 100 + "%"
      },
      Va = {
        "--greenville-map-tile": 2 / Za * 100 + "cqw"
      };

    function Ha(CC, DC) {
      return {
        left: (Za - CC) / Za * 100 + "%",
        top: DC / Za * 100 + "%"
      }
    }

    function Wa(CC) {
      let {
        axis: DC,
        line: lC
      } = CC;
      const oC = .3,
        aC = 3 * lC + oC,
        PC = Za - .6;
      return "eastWest" === DC ? {
        x: oC,
        y: aC,
        width: PC,
        height: .4
      } : {
        x: aC,
        y: oC,
        width: .4,
        height: PC
      }
    }

    function ma(CC) {
      let {
        controller: DC,
        full: lC = !1
      } = CC;
      const oC = lC ? DC.fullMap : DC.minimap;
      (0, nC.k)(ja, null), (0, nC.k)(ua, null);
      const aC = DC.isInSewers(),
        {
          plots: PC,
          animate: AC
        } = DC.getPlots(),
        {
          city: KC
        } = DC.map;
      return (0, SC.jsxs)("div", {
        className: XC()("GreenvilleNavMap", {
          Full: lC,
          Sewers: aC
        }),
        style: lC ? Va : void 0,
        children: [(0, SC.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: oC.mountWorld,
          children: (0, SC.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [KC && (0, SC.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Za} ${Za}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, SC.jsxs)("g", {
                transform: Ua,
                children: [(0, SC.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Za,
                  height: Za
                }), Ja.map((CC => (0, SC.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Wa(CC)
                }, CC.name))), ta.map((CC => {
                  let {
                    tile: DC,
                    x: lC,
                    z: oC
                  } = CC;
                  return (0, SC.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": DC.district,
                    x: lC,
                    y: oC,
                    width: 2,
                    height: 2
                  }, DC.district)
                })), PC.map((CC => (0, SC.jsx)(ga, {
                  plot: CC,
                  animate: AC
                }, CC.plotId)))]
              })
            }), (0, SC.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: oC.mountTerrain
            }), KC && (0, SC.jsxs)(SC.Fragment, {
              children: [(0, SC.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Za} ${Za}`,
                preserveAspectRatio: "none",
                children: (0, SC.jsx)("g", {
                  transform: Ua,
                  children: PC.map((CC => (0, SC.jsx)("rect", {
                    className: XC()("GreenvilleNavLot", {
                      Vacant: "vacant" === CC.state,
                      Loading: "loading" === CC.state,
                      Mine: CC.mine
                    }),
                    x: CC.chunkX + Ta,
                    y: CC.chunkZ + Ta,
                    width: .84,
                    height: .84
                  }, CC.plotId)))
                })
              }), aC && (0, SC.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: ka,
                alt: "",
                draggable: !1
              }), ta.map((CC => {
                let {
                  tile: DC,
                  x: lC,
                  z: oC
                } = CC;
                const aC = Ia[DC.district];
                return aC && (0, SC.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Ha(lC + 1, oC + 1),
                  children: (0, SC.jsx)(xC.c, {
                    itemName: aC,
                    amount: 0
                  })
                }, DC.district)
              })), lC && (0, SC.jsx)(fa, {}), (0, SC.jsx)(Ga, {
                controller: DC
              })]
            }), (0, SC.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: oC.mountArrow,
              children: [aC && (0, SC.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Oa
              }), (0, SC.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, SC.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, SC.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), PC.map((CC => CC.mine && (0, SC.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Ha(CC.chunkX + .5, CC.chunkZ + ("north" === CC.facing ? 0 : 1)),
              children: (0, SC.jsx)(PD.b, {
                name: "house"
              })
            }, CC.plotId)))]
          })
        }), !lC && (0, SC.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: DC.minimap.mountGoal,
          children: (0, SC.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, SC.jsx)(PD.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function fa() {
      return (0, SC.jsxs)(SC.Fragment, {
        children: [ta.map((CC => {
          let {
            tile: DC,
            x: lC,
            z: oC
          } = CC;
          return (0, SC.jsx)("span", {
            className: XC()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: DC.district in Ia
            }),
            style: Ha(lC + 1, oC + 1),
            children: vo[DC.district]
          }, DC.district)
        })), Fa.map((CC => {
          let {
            name: DC,
            x: lC,
            z: oC
          } = CC;
          return (0, SC.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Ha(lC + 1, oC + 1),
            children: DC
          }, DC)
        }))]
      })
    }

    function Ga(CC) {
      let {
        controller: DC
      } = CC;
      return (0, nC.k)(Sa, null), (0, SC.jsx)(SC.Fragment, {
        children: DC.getMarkers().map(((CC, DC) => (0, SC.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Ha(CC.x, CC.z),
          children: ["npc" === CC.kind && (0, SC.jsx)(Qa.b, {
            icon: CC.face
          }), "place" === CC.kind && (0, SC.jsx)(xC.c, {
            itemName: ea[CC.place],
            amount: 0
          })]
        }, DC)))
      })
    }
    const ga = (0, LC.memo)((function(CC) {
      let {
        plot: DC,
        animate: lC
      } = CC;
      const oC = (0, LC.useRef)(null),
        aC = (0, LC.useRef)(DC.state),
        PC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        var CC;
        const AC = aC.current;
        aC.current = DC.state, AC !== DC.state && (null === (CC = PC.current) || void 0 === CC || CC.cancel(), lC && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && ("built" === DC.state ? PC.current = oC.current.animate(da, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === DC.state && (PC.current = oC.current.animate(Ma, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [DC.state]), (0, LC.useEffect)((() => () => {
        var CC;
        null === (CC = PC.current) || void 0 === CC || CC.cancel()
      }), []), (0, SC.jsxs)(SC.Fragment, {
        children: [(0, SC.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: DC.chunkX + Ta,
          y: DC.chunkZ + Ta,
          width: .84,
          height: .84
        }), (0, SC.jsx)("rect", {
          ref: oC,
          className: XC()("GreenvilleNavPlotRoof", {
            Loading: "loading" === DC.state,
            Built: "built" === DC.state,
            Mine: DC.mine
          }),
          x: DC.chunkX + Ta,
          y: DC.chunkZ + Ta,
          width: .84,
          height: .84
        })]
      })
    }));

    function za(CC) {
      let {
        controller: DC,
        nav: lC
      } = CC;
      const oC = (0, nC.k)(go, DC.getView()),
        {
          t: aC
        } = (0, uC.E)(),
        PC = (0, LC.useRef)(null);
      return (0, SC.jsx)(kD, {
        open: oC.open,
        onDismiss: DC.dismiss,
        title: aC("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, SC.jsxs)("div", {
          ref: PC,
          className: "GreenvilleMapFrame",
          children: [(0, SC.jsx)(ma, {
            controller: lC,
            full: !0
          }), (0, SC.jsx)(Ya, {
            frame: PC,
            nav: lC
          })]
        })
      })
    }

    function Ya(CC) {
      let {
        frame: DC,
        nav: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)(), aC = (0, po.e)(DC, !0, "", 1);
      return (0, LC.useEffect)((() => {
        lC.setFullMapZoom(aC.view)
      }), [lC, aC.view]), (0, SC.jsx)(No.c, {
        zoom: aC,
        zoomInLabel: oC("greenvilleGame:mapZoomIn"),
        zoomOutLabel: oC("greenvilleGame:mapZoomOut")
      })
    }
    var Na = lC(2267),
      pa = lC(1721);

    function CP(CC) {
      let {
        controller: DC,
        onOpen: lC
      } = CC;
      const [oC, aC] = (0, LC.useState)((() => DC.isMapShown()));
      (0, nC.h)(ua, (() => {
        aC(DC.isMapShown())
      }));
      const PC = (0, OC.c)(),
        {
          isTouchScreen: AC
        } = (0, RC.n)(["isTouchScreen"]),
        {
          t: KC
        } = (0, uC.E)(),
        [vC, bC] = (0, LC.useState)(null);
      return function(CC) {
        (0, LC.useLayoutEffect)((() => {
          if (!CC) return;
          const DC = CC.closest(".GreenvilleHudColumnStack"),
            lC = new ResizeObserver((() => {
              CC.offsetWidth > 0 && DC.style.setProperty("--greenville-map-width", `${CC.offsetWidth}px`)
            }));
          return lC.observe(CC), () => {
            lC.disconnect()
          }
        }), [CC])
      }(vC), (0, SC.jsx)("div", {
        className: XC()("GreenvilleNavRoom", {
          Hidden: PC || !oC
        }),
        children: (0, SC.jsxs)("button", {
          ref: bC,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": KC("greenvilleGame:map"),
          ...(0, pa.f)(lC, "pointerup"),
          onMouseDown: CC => {
            CC.preventDefault()
          },
          children: [(0, SC.jsx)(ma, {
            controller: DC
          }), (0, SC.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [AC && (0, SC.jsx)(PD.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !AC && (0, SC.jsx)(Na.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const DP = lC.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      lP = lC.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      oP = {
        area: ba,
        imageUrl: DP,
        city: !0
      },
      aP = {
        area: ha,
        imageUrl: lP,
        city: !1
      };

    function PP(CC) {
      return CC >= 75 ? "face-smile" : CC >= 50 ? "face-diagonal-mouth" : CC >= 25 ? "face-worried" : "face-dizzy"
    }

    function AP(CC) {
      const DC = Math.round(CC);
      return `${DC>0?"+":""}${DC}%`
    }

    function KP(CC) {
      let {
        controller: DC
      } = CC;
      (0, nC.k)(Gl, null);
      const lC = DC.getMood();
      return lC ? (0, SC.jsx)(EC.f, {
        placement: "statBars",
        children: (0, SC.jsx)(LP, {
          mood: lC
        })
      }) : null
    }

    function LP(CC) {
      let {
        mood: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)(), oC = function(CC) {
        const [, DC] = (0, LC.useState)(0);
        return (0, LC.useEffect)((() => {
          const lC = CC - performance.now();
          if (lC <= 0) return;
          const oC = window.setTimeout((() => {
            DC((CC => CC + 1))
          }), lC);
          return () => {
            window.clearTimeout(oC)
          }
        }), [CC]), CC > performance.now()
      }(DC.restedEndsAt), {
        energy: aC,
        breakEvenEnergy: PC,
        luckPercent: AC
      } = DC, KC = null !== AC && void 0 !== AC ? AC : DC.earningsPercent;
      return (0, SC.jsxs)("div", {
        className: XC()("GreenvilleMoodChip", {
          Exhausted: aC < 25,
          Rested: oC,
          Tired: !oC && aC < PC && aC >= 25,
          Drained: !oC && aC < 25
        }),
        role: "img",
        "aria-label": lC("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(aC)
        }),
        children: [(0, SC.jsx)(PD.b, {
          name: PP(aC),
          className: "GreenvilleMoodChipFace"
        }), oC && (0, SC.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: lC("greenvilleGame:moodRestedGlyph")
        }), (0, SC.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${PC}%`
          },
          children: [(0, SC.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, SC.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,aC))/100})`
              }
            })
          }), (0, SC.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === AC && (0, SC.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, SC.jsx)(xC.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, SC.jsxs)("span", {
          className: XC()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(KC) > 0,
            Negative: Math.round(KC) < 0
          }),
          children: [null !== AC && (0, SC.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: lC("greenvilleGame:luck")
          }), AP(KC)]
        }), DC.adBoosted && (0, SC.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, SC.jsx)(PD.b, {
            name: "bolt"
          })
        })]
      })
    }

    function vP(CC) {
      let {
        controller: DC
      } = CC;
      (0, nC.k)(fl, null);
      const lC = DC.getPlace();
      return "hudHome" !== (null === lC || void 0 === lC ? void 0 : lC.kind) || null === lC.runStartedAt ? null : (0, SC.jsx)(bP, {
        startedAt: lC.runStartedAt
      })
    }

    function bP(CC) {
      let {
        startedAt: DC
      } = CC;
      const lC = Math.max(0, Math.floor(-(0, To.e)(DC)));
      return (0, SC.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, SC.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(lC / 60), ":", String(lC % 60).padStart(2, "0")]
        })
      })
    }
    const cP = "greenvilleSmugglerView",
      hP = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        rotatesAtMs: 0,
        pending: !1,
        status: null,
        boughtSlot: null,
        boughtCount: 0
      };
    class kP extends DD {
      constructor(CC, DC, lC, oC, aC) {
        super(hP, CC, DC), this.onBought = aC, this.purchases = void 0, this.day = 0, this.buy = CC => {
          const DC = this.getView();
          !DC.open || DC.pending || DC.soldOutSlots.includes(CC) || (this.purchases.push([this.day, CC]), this.set({
            ...DC,
            pending: !0
          }))
        }, this.syncPending = () => {
          const CC = this.getView();
          CC.open && this.set({
            ...CC,
            pending: !this.purchases.yc()
          })
        }, this.purchases = new pC(oC, (CC => {
          let [DC, oC] = CC;
          lC(DC, oC)
        }), this.syncPending)
      }
      nc(CC) {
        if ("close" === CC[0]) return void this.close();
        const [, DC, lC, oC, aC, PC] = CC;
        null !== PC && this.purchases.takeAnswer();
        const AC = this.getView();
        if (null !== PC && !AC.open) return;
        this.day = DC;
        const [KC, LC] = null !== PC && void 0 !== PC ? PC : [null, null], vC = {
          open: !0,
          deals: lC,
          soldOutSlots: aC,
          rotatesAtMs: Date.now() + oC,
          pending: !this.purchases.yc(),
          status: this.getStatus(KC, LC),
          boughtSlot: KC,
          boughtCount: AC.boughtCount + (null === KC ? 0 : 1)
        };
        null === PC ? this.show(vC) : this.set(vC), null !== KC && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
      getStatus(CC, DC) {
        return null !== CC ? {
          tone: "bought",
          key: "greenvilleGame:smugglerBought"
        } : null === DC ? null : {
          tone: "refused",
          key: DC
        }
      }
    }
    var QP = lC(40771);
    const rP = {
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

    function yP(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, nC.k)(cP, DC.getView()),
        oC = mC(),
        {
          t: aC
        } = (0, uC.E)();
      return (0, SC.jsx)(QP.b, {
        keys: rP,
        open: lC.open,
        onDismiss: DC.dismiss,
        wallet: [{
          itemName: WC,
          amount: oC
        }],
        deals: lC.deals.map(((CC, DC) => {
          let [aC, PC, AC] = CC;
          return {
            slot: DC,
            itemName: aC,
            displayName: (0, SC.jsx)(cD, {
              item: aC
            }),
            enchantmentTier: null,
            amount: PC,
            prices: [{
              itemName: WC,
              amount: AC,
              owned: oC
            }],
            soldOut: lC.soldOutSlots.includes(DC),
            justBought: lC.boughtSlot === DC
          }
        })),
        rotatesAtMs: lC.rotatesAtMs,
        status: null === lC.status ? null : {
          tone: lC.status.tone,
          text: aC(lC.status.key)
        },
        pending: lC.pending,
        boughtCount: lC.boughtCount,
        onBuy: DC.buy
      })
    }
    const iP = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      XP = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function RP(CC) {
      return CC ? `${CC.number}|${CC.street.name}` : ""
    }

    function EP(CC) {
      let {
        address: DC,
        large: lC,
        rootRef: oC
      } = CC;
      const aC = function(CC) {
          switch (CC.kind) {
            case "junction":
              return [{
                street: CC.along,
                number: null
              }, {
                street: CC.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: CC.street,
                number: CC.number
              }, null];
            case "street":
              return [{
                street: CC.street,
                number: CC.block
              }, null]
          }
        }(DC),
        PC = lC && "plot" === DC.kind ? DC.neighbourhood : null,
        AC = (0, LC.useRef)(null),
        KC = (0, LC.useRef)(null),
        vC = (0, LC.useRef)(aC),
        bC = (0, LC.useRef)({
          large: lC,
          top: 0,
          height: 0
        }),
        cC = (0, LC.useRef)([]),
        hC = (0, LC.useRef)(null);
      (0, LC.useLayoutEffect)((() => {
        const CC = vC.current;
        if (vC.current = aC, window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const DC = [];
        if (RP(CC[0]) !== RP(aC[0]) && DC.push(AC.current.animate(iP, {
            duration: 180,
            easing: "ease-out"
          })), aC[1] && !CC[1] && DC.push(KC.current.animate(XP, {
            duration: 220,
            easing: "ease-out"
          })), DC.length > 0) {
          for (const CC of cC.current) CC.cancel();
          cC.current = DC
        }
      }), [RP(aC[0]), RP(aC[1])]), (0, LC.useLayoutEffect)((() => {
        var CC;
        const DC = oC.current,
          aC = bC.current;
        bC.current = {
          large: lC,
          top: DC.offsetTop,
          height: DC.offsetHeight
        }, aC.large === lC || 0 === aC.height || 0 === DC.offsetHeight || window.matchMedia("(prefers-reduced-motion: reduce)").matches || (null === (CC = hC.current) || void 0 === CC || CC.cancel(), hC.current = DC.animate([{
          transform: `translateY(${aC.top-DC.offsetTop}px) scale(${aC.height/DC.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [lC, PC, RP(aC[0]), RP(aC[1])]), (0, LC.useEffect)((() => {
        const CC = oC.current,
          DC = new ResizeObserver((() => {
            bC.current = {
              ...bC.current,
              top: CC.offsetTop,
              height: CC.offsetHeight
            }
          }));
        return DC.observe(CC.parentElement), () => {
          var CC;
          DC.disconnect();
          for (const DC of cC.current) DC.cancel();
          null === (CC = hC.current) || void 0 === CC || CC.cancel()
        }
      }), [oC]);
      const [kC, QC] = aC;
      return (0, SC.jsxs)("div", {
        ref: oC,
        className: XC()("GreenvilleNavSign", {
          Large: lC
        }),
        children: [(0, SC.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== PC && (0, SC.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: PC
          }), (0, SC.jsx)(xP, {
            blade: kC,
            textRef: AC
          })]
        }), QC && (0, SC.jsx)("div", {
          ref: KC,
          className: "GreenvilleNavBlade",
          children: (0, SC.jsx)(xP, {
            blade: QC
          })
        })]
      })
    }

    function xP(CC) {
      let {
        blade: DC,
        textRef: lC
      } = CC;
      return (0, SC.jsxs)("span", {
        ref: lC,
        className: "GreenvilleNavBladeText",
        children: [null !== DC.number && (0, SC.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: DC.number
        }), (0, SC.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [DC.street.shortName, " ", (0, SC.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: DC.street.suffix
          })]
        })]
      })
    }
    const nP = "4rem",
      wP = `translateY(${nP}) scale(1.4)`,
      uP = [{
        transform: wP,
        opacity: 0
      }, {
        transform: wP,
        opacity: 1,
        offset: .12
      }, {
        transform: wP,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      jP = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function SP(CC) {
      var DC;
      let {
        controller: lC,
        nav: oC
      } = CC;
      (0, nC.k)(fl, null), (0, nC.k)(ua, null);
      const {
        t: aC
      } = (0, uC.E)(), PC = (0, OC.c)(), AC = (0, LC.useRef)(null), KC = (0, LC.useRef)(null), vC = (0, LC.useRef)(null), bC = (0, LC.useRef)(null), cC = (0, LC.useRef)(null), hC = (0, LC.useRef)(null), kC = (0, tD.g)("hiddenPlayerNames"), QC = lC.getPlace(), rC = oC.getAddress(), yC = oC.isInSewers(), iC = QC && function(CC, DC, lC, oC, aC) {
        if (oC) return {
          key: "sewers",
          name: CC("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (DC.kind) {
          case "hudTown":
            return "city" !== DC.place ? {
              key: DC.place,
              name: CC(`greenvilleGame:${DC.place}`),
              eyebrow: null
            } : "tile" === lC.kind ? {
              key: `place|${vo[lC.district]}`,
              name: vo[lC.district],
              eyebrow: null
            } : "outside" === lC.kind ? {
              key: "city|outside",
              name: CC("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const lC = Qo(CC, DC.place);
            return {
              key: `place|${lC}`,
              name: lC,
              eyebrow: null
            }
          }
          case "hudHome": {
            const lC = DC.isOwner ? CC("greenvilleGame:placeYourHouse") : CC("greenvilleGame:homePlayersHouse", {
                player: (0, Nl.f)(DC.ownerName, aC)
              }),
              oC = `home|${DC.ownerName}|${DC.houseName}`;
            return null === DC.houseName ? {
              key: oC,
              name: lC,
              eyebrow: null
            } : {
              key: oC,
              name: DC.houseName,
              eyebrow: lC
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: CC("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(aC, QC, rC, yC, kC), XC = iC ? iC.key : null;
      if ((0, LC.useLayoutEffect)((() => {
          var CC, DC, lC, oC;
          if (null === XC) return null === (lC = bC.current) || void 0 === lC || lC.cancel(), void(null === (oC = cC.current) || void 0 === oC || oC.cancel());
          if (AC.current === XC) return;
          if (AC.current = XC, PC) return;
          const aC = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          null === (CC = bC.current) || void 0 === CC || CC.cancel(), bC.current = KC.current.animate(aC ? jP : uP, {
            duration: aC ? 400 : 2200
          }), null === (DC = cC.current) || void 0 === DC || DC.cancel(), !aC && vC.current && (cC.current = vC.current.animate(function(CC) {
            const DC = `0 calc(${nP} + ${(1.4-1)*CC}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: DC,
              offset: .12
            }, {
              translate: DC,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(KC.current.offsetHeight), {
            duration: 2200
          }))
        }), [XC]), (0, LC.useEffect)((() => () => {
          var CC, DC;
          null === (CC = bC.current) || void 0 === CC || CC.cancel(), null === (DC = cC.current) || void 0 === DC || DC.cancel()
        }), []), !QC) return null;
      let RC = "outside" === rC.kind || yC ? null : rC;
      return !iC || "plot" !== rC.kind && "tile" !== rC.kind ? iC && RC && (null === (DC = hC.current) || void 0 === DC ? void 0 : DC.key) === iC.key && (RC = hC.current.address) : hC.current = {
        key: iC.key,
        address: rC
      }, (0, SC.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [iC && (0, SC.jsx)(BP, {
          title: iC,
          tagRef: KC,
          job: yC || "hudJob" !== QC.kind ? null : QC,
          home: yC || "hudHome" !== QC.kind ? null : QC,
          sewers: yC
        }), RC && (0, SC.jsx)(EP, {
          address: RC,
          large: !iC,
          rootRef: vC
        })]
      })
    }

    function BP(CC) {
      let {
        title: DC,
        tagRef: lC,
        job: oC,
        home: aC,
        sewers: PC
      } = CC;
      return (0, SC.jsxs)("div", {
        ref: lC,
        className: XC()("GreenvillePlaceTag", {
          Sewers: PC
        }),
        role: "status",
        children: [null !== DC.eyebrow && (0, SC.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: DC.eyebrow
        }), (0, SC.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: DC.name
        }), oC && (0, SC.jsx)(sP, {
          job: oC
        }), aC && (0, SC.jsx)(UP, {
          home: aC
        })]
      })
    }

    function sP(CC) {
      let {
        job: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)(), {
        level: oC,
        expInto: aC,
        expNeeded: PC
      } = DC, AC = 0 === PC;
      return (0, SC.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, SC.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, SC.jsx)(xC.c, {
            itemName: ho[DC.job],
            amount: 0
          })
        }), (0, SC.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: lC("greenvilleGame:levelShort", {
            level: oC
          })
        }), (0, SC.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": AC ? 100 : Math.round(aC / PC * 100),
          children: (0, SC.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${AC?1:Math.min(1,aC/PC)})`
            }
          })
        }), !AC && (0, SC.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, FC.f)(aC), "/", (0, FC.f)(PC)]
        }), AC && (0, SC.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: lC("greenvilleGame:levelMax")
        }), null !== DC.status && (0, SC.jsx)(ZP, {
          status: DC.status
        })]
      })
    }

    function ZP(CC) {
      let {
        status: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)();
      switch (DC.kind) {
        case "hudTier":
          return (0, SC.jsxs)("span", {
            className: XC()("GreenvillePlaceChip", {
              Locked: DC.locked
            }),
            children: [DC.locked && (0, SC.jsx)(PD.b, {
              name: "lock"
            }), lC(`greenvilleGame:${DC.tierKey}`)]
          });
        case "hudBay":
          return (0, SC.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [lC("greenvilleGame:demolitionBayObject", {
              material: lC(`greenvilleGame:${DC.materialKey}`),
              object: lC(`greenvilleGame:${DC.objectKey}`)
            }), (0, SC.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, SC.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${DC.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, SC.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: lC("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, SC.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: lC("greenvilleGame:farmGoldenChance", {
              percent: DC.goldenPercent
            })
          })
      }
    }

    function UP(CC) {
      let {
        home: DC
      } = CC;
      const {
        t: lC
      } = (0, uC.E)();
      return DC.pvp || DC.parkour || !DC.visitorsAllowed ? (0, SC.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [DC.pvp && (0, SC.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: lC("greenvilleGame:houseChipPvp")
        }), DC.parkour && (0, SC.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: lC("greenvilleGame:houseChipParkour")
        }), !DC.visitorsAllowed && (0, SC.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, SC.jsx)(PD.b, {
            name: "lock"
          }), lC("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const TP = "greenvilleTutorialView",
      dP = "target",
      MP = "home",
      IP = `${KC}go`,
      eP = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function qP(CC) {
      return null === CC ? "" : "jobs" === CC.kind ? CC.kind : `${CC.owner}|${CC.lineKey}|${CC.action}`
    }
    class tP {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.markers = CC, this.zb = DC, this.send = lC, this.pacer = oC, this.celebrate = aC, this.nav = PC, this.view = eP, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = () => {
          this.press(IP)
        }, this.goTo = CC => {
          this.waiting = this.waiting.filter((CC => {
            let {
              command: DC
            } = CC;
            return !DC.startsWith(`${IP} `)
          })), this.press(`${IP} ${CC}`)
        }, this.skip = CC => {
          this.press(`${KC}skip ${CC}`)
        }, this.yk = CC => {
          const DC = this.view.picker;
          null === DC || DC.movingIn || CC === this.picks.getLatest() || (this.picks.pushLatest(CC), this.set({
            ...this.view,
            picker: {
              ...DC,
              selected: this.picks.getLatest()
            }
          }))
        }, this.moveIn = () => {
          const CC = this.view.picker;
          null === CC || CC.movingIn || (this.queue({
            command: `${KC}movein`,
            picker: !0
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, 15e3), this.set({
            ...this.view,
            picker: {
              ...CC,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const CC = this.view.picker;
          null !== CC && this.set({
            ...this.view,
            picker: {
              ...CC,
              selected: this.picks.getLatest()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const CC = this.view.picker;
          null !== CC && void 0 !== CC && CC.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...CC,
              selected: this.picks.getLatest(),
              movingIn: !1
            }
          }))
        }, this.flush = () => {
          if (!this.flushing) {
            for (this.flushing = !0; this.waiting.length > 0 && this.pacer.tryStart();) this.send(this.waiting.shift().command);
            this.flushing = !1
          }
        }, this.picks = new CD("", oC, (CC => {
          lC(`${KC}try ${CC}`)
        }), this.showLatestPick), this.unsubscribePacer = oC.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      nc(CC) {
        switch (CC[0]) {
          case "tutCard": {
            const [, DC, lC, oC, aC, PC, AC, KC, LC] = CC;
            this.setCard({
              kind: "step",
              owner: DC,
              lineKey: lC,
              byDevice: oC,
              count: aC,
              goal: PC,
              action: AC,
              target: KC && {
                x: KC[0],
                y: KC[1],
                z: KC[2],
                labelKey: KC[3]
              },
              skippable: LC
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: CC[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var DC;
            const [, lC, oC, aC] = CC, PC = this.view.picker;
            aC && this.picks.takeAnswer(), this.picks.confirm(oC), this.set({
              ...this.view,
              picker: {
                houses: lC.map((CC => {
                  let [DC, lC, oC] = CC;
                  return {
                    schemName: DC,
                    icon: lC,
                    titleKey: oC
                  }
                })),
                selected: this.picks.getLatest(),
                movingIn: null !== (DC = null === PC || void 0 === PC ? void 0 : PC.movingIn) && void 0 !== DC && DC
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
            this.celebrate(CC[1], CC[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: CC[1]
            })
        }
      }
      getTarget() {
        const CC = this.view.card;
        return "step" === (null === CC || void 0 === CC ? void 0 : CC.kind) ? CC.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const CC = this.nav.getHomeGate(),
          DC = this.getTarget();
        return null === CC || DC && Math.hypot(DC.x - CC[0], DC.z - CC[1]) < 12 ? null : CC
      }
      frame(CC, DC) {
        if (this.markers.setRender(CC), !this.markers.hasMarkers()) return;
        const lC = this.getTarget();
        lC && this.markers.update(dP, lC.x, lC.y + 1, lC.z, DC);
        const oC = DC && this.getShownHome();
        oC && this.markers.update(MP, oC[0], 2, oC[1], DC)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
      }
      setCard(CC) {
        qP(CC) !== qP(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((CC => {
          let {
            picker: DC
          } = CC;
          return DC
        }))), this.set({
          ...this.view,
          card: CC
        });
        const DC = this.getTarget();
        this.nav.setGoal(DC && {
          x: DC.x,
          z: DC.z
        })
      }
      set(CC) {
        this.view = CC, this.zb(CC)
      }
      press(CC) {
        const DC = this.waiting.some((DC => DC.command === CC));
        this.pressed.has(CC) || DC || (this.pressed.set(CC, setTimeout((() => {
          this.pressed.delete(CC)
        }), 3e3)), this.queue({
          command: CC,
          picker: !1
        }))
      }
      forgetPresses() {
        for (const CC of this.pressed.values()) clearTimeout(CC);
        this.pressed.clear()
      }
      queue(CC) {
        this.waiting.push(CC), this.flush()
      }
      dropPickerPresses() {
        this.picks.clear(), this.waiting = this.waiting.filter((CC => {
          let {
            picker: DC
          } = CC;
          return !DC
        })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
    }
    const FP = "GreenvilleHousePickerTitle";

    function JP() {}

    function OP(CC) {
      let {
        controller: DC
      } = CC;
      (0, nC.k)(TP, null);
      const lC = DC.getView().picker;
      return (0, SC.jsx)(bD.e, {
        show: null !== lC,
        forcePointerUnlock: null !== lC,
        close: JP,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== lC && (0, SC.jsx)(VP, {
          picker: lC,
          controller: DC
        })
      })
    }

    function VP(CC) {
      let {
        picker: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return (0, SC.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": FP,
        children: [(0, SC.jsx)("h2", {
          id: FP,
          className: "GreenvilleHousePickerTitle",
          children: oC("greenvilleGame:tutPickerTitle")
        }), (0, SC.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: DC.houses.map((CC => {
            let {
              schemName: aC,
              icon: PC,
              titleKey: AC
            } = CC;
            const KC = aC === DC.selected;
            return (0, SC.jsxs)("button", {
              type: "button",
              className: XC()("GreenvilleHousePickerHouse", {
                Selected: KC
              }),
              "aria-pressed": KC,
              disabled: DC.movingIn,
              "data-pad-default-focus": KC || void 0,
              onClick: () => {
                lC.yk(aC)
              },
              children: [(0, SC.jsx)("img", {
                src: `/textures/games/greenville/${PC}`,
                alt: "",
                draggable: !1
              }), (0, SC.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: oC(`greenvilleGame:${AC}`)
              })]
            }, aC)
          }))
        }), (0, SC.jsx)(AD.k, {
          className: "GreenvilleHousePickerMoveIn",
          loading: DC.movingIn,
          onClick: lC.moveIn,
          children: oC("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var HP = lC(40566);
    const WP = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function mP(CC) {
      let {
        controller: DC,
        hud: lC
      } = CC;
      (0, nC.k)(TP, null);
      const oC = DC.getView().card;
      return (0, SC.jsxs)(SC.Fragment, {
        children: ["step" === (null === oC || void 0 === oC ? void 0 : oC.kind) && (0, SC.jsx)(fP, {
          card: oC,
          controller: DC,
          hud: lC
        }), "jobs" === (null === oC || void 0 === oC ? void 0 : oC.kind) && (0, SC.jsx)(GP, {
          card: oC,
          controller: DC
        })]
      })
    }

    function fP(CC) {
      let {
        card: DC,
        controller: lC,
        hud: oC
      } = CC;
      const {
        t: aC
      } = (0, uC.E)(), {
        isTouchScreen: PC
      } = (0, RC.n)(["isTouchScreen"]);
      (0, nC.k)(fl, null);
      const AC = oC.getPlace(),
        KC = "hudJob" === (null === AC || void 0 === AC ? void 0 : AC.kind) && "quarry" === AC.place,
        LC = aC(`greenvilleGame:${DC.lineKey}${DC.byDevice&&PC?"Touch":""}`, {
          count: (0, FC.f)(DC.count),
          goal: (0, FC.f)(DC.goal),
          target: DC.target && aC(DC.target.labelKey)
        }),
        vC = DC.goal > 0,
        bC = "go" === DC.action && (0, SC.jsxs)(AD.k, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: lC.go,
          children: [aC("greenvilleGame:tutGo"), !PC && !KC && (0, SC.jsx)(Na.d, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, SC.jsxs)(zP, {
        heading: (0, SC.jsxs)(SC.Fragment, {
          children: [(0, SC.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: LC
          }), vC && (0, SC.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, FC.f)(Math.min(DC.count, DC.goal)), "/", (0, FC.f)(DC.goal)]
          })]
        }),
        compactAction: bC,
        children: [vC && (0, SC.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, SC.jsx)("span", {
            style: {
              width: `${Math.min(100,100*DC.count/DC.goal)}%`
            }
          })
        }), (bC || DC.skippable) && (0, SC.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [bC, DC.skippable && (0, SC.jsx)(gP, {
            owner: DC.owner,
            controller: lC
          })]
        })]
      })
    }

    function GP(CC) {
      let {
        card: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return (0, SC.jsxs)(zP, {
        heading: (0, SC.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: oC("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, SC.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: DC.places.map((CC => (0, SC.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, SC.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, SC.jsx)(xC.c, {
                itemName: ho[WP[CC]],
                amount: 0
              })
            }), (0, SC.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Qo(oC, CC)
            }), (0, SC.jsx)(AD.k, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                lC.goTo(CC)
              },
              children: oC("greenvilleGame:tutGo")
            })]
          }, CC)))
        }), (0, SC.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, SC.jsx)(gP, {
            owner: "guide",
            controller: lC
          })
        })]
      })
    }

    function gP(CC) {
      let {
        owner: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, uC.E)();
      return (0, SC.jsx)(AD.h, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          lC.skip(DC)
        },
        children: oC("guide" === DC ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function zP(CC) {
      let {
        heading: DC,
        compactAction: lC,
        children: oC
      } = CC;
      const aC = (0, HP.h)(),
        [PC, AC] = (0, LC.useState)(!1),
        KC = aC && !PC;
      return (0, SC.jsxs)("div", {
        className: XC()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: KC
        }),
        children: [(0, SC.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [aC && (0, SC.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": PC,
            ...(0, pa.f)((() => {
              AC(!PC)
            }), "pointerup"),
            children: [DC, (0, SC.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: PC ? "\u25b4" : "\u25be"
            })]
          }), !aC && DC, KC && lC]
        }), !KC && oC]
      })
    }

    function YP(CC) {
      let {
        controller: DC
      } = CC;
      (0, nC.k)(TP, null), (0, nC.k)(ja, null);
      const {
        isTouchScreen: lC
      } = (0, RC.n)(["isTouchScreen"]), {
        t: oC
      } = (0, uC.E)(), aC = DC.getTarget(), PC = DC.getShownHome();
      return null === aC && null === PC ? null : (0, SC.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== aC && (0, SC.jsx)(Wo, {
          bind: DC.markers.bindMarker(dP),
          house: !0,
          label: oC(aC.labelKey),
          extra: lC && (0, SC.jsx)(PD.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, SC.jsx)(PD.b, {
            name: "flag"
          })
        }), null !== PC && (0, SC.jsx)(Wo, {
          bind: DC.markers.bindMarker(MP),
          house: !0,
          label: oC("greenvilleGame:tutMarkHome"),
          children: (0, SC.jsx)(PD.b, {
            name: "house"
          })
        })]
      })
    }
    const NP = function(CC, DC, lC, aC) {
      let PC, {
        localPlayerId: AC
      } = aC;
      const KC = new yC((CC => {
          vC.h.zb(rC, CC)
        })),
        iC = new xo((CC => {
          vC.h.zb(Eo, CC)
        })),
        XC = {
          onGain: () => {
            PC.playSound(AC, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (CC, DC) => {
            PC.playSound(AC, "pickUp", .3, 1 + .5 * CC / Math.max(1, DC - 1))
          }
        },
        RC = [],
        EC = {
          open: CC => {
            for (const DC of RC) DC !== CC && DC.onMenuClosed();
            (0, kC.x)()
          },
          close: kC.k,
          dismiss: kC.l
        },
        xC = new bC.b,
        nC = new Pl((CC => {
          vC.h.zb(ol, CC)
        }), EC, (CC => {
          PC.sendCommand(null === CC ? oC : `${oC} ${CC}`)
        }), xC),
        wC = new aD((CC => {
          vC.h.zb(lD, CC)
        }), EC, (CC => {
          PC.sendCommand(`demolition pick ${CC}`)
        }), xC),
        uC = new jD((CC => {
          vC.h.zb(wD, CC)
        }), EC, (CC => {
          PC.sendCommand(`garage pick ${CC}`)
        }), xC),
        jC = new Uo((CC => {
          vC.h.zb(so, CC)
        })),
        SC = new gl((CC => {
          vC.h.zb(fl, CC)
        }), (CC => {
          vC.h.zb(Gl, CC)
        })),
        BC = new sa(function(CC) {
          return "profIsland" === CC ? aP : oP
        }(lC), (CC => {
          vC.h.zb(ua, CC)
        }), (CC => {
          vC.h.zb(ja, CC)
        }), (CC => {
          vC.h.zb(Sa, CC)
        })),
        sC = new Yo((CC => {
          vC.h.zb(go, CC)
        }), EC, BC);
      let ZC = null,
        UC = null;
      const TC = new eD((CC => {
          vC.h.zb(MD, CC)
        }), (CC => {
          vC.h.zb(ID, CC)
        }), EC, (CC => {
          PC.sendCommand(CC)
        }), xC),
        dC = new ul((CC => {
          vC.h.zb(xl, CC)
        }), (CC => {
          vC.h.zb(nl, CC)
        }), EC, (CC => {
          PC.sendCommand(CC)
        }), xC),
        IC = new kP((CC => {
          vC.h.zb(cP, CC)
        }), EC, ((CC, DC) => {
          PC.sendCommand(`smuggle ${CC} ${DC}`)
        }), xC, (() => {
          (0, cC.b)(PC, AC)
        }));
      RC.push(nC, wC, uC, TC, dC, IC, sC);
      let eC = null,
        qC = null,
        tC = null;
      return {
        onCreate: CC => {
          PC = CC, BC.start(CC), ZC = new Go(jC), UC = new tP(new QC.b(fo, "greenvilleGame:marketDistance"), (CC => {
            vC.h.zb(TP, CC)
          }), (DC => {
            CC.sendCommand(DC)
          }), xC, iC.celebrate, BC), eC = (0, kC.I)((0, LC.createElement)(LC.Fragment, null, (0, LC.createElement)(MC, {
            controller: KC
          }), (0, LC.createElement)(jo, {
            controller: iC
          }), (0, LC.createElement)(Vo, {
            market: jC,
            markers: ZC
          }), (0, LC.createElement)(YP, {
            controller: UC
          }), (0, LC.createElement)(OP, {
            controller: UC
          }), (0, LC.createElement)(Io, {
            controller: jC
          }), (0, LC.createElement)(SP, {
            controller: SC,
            nav: BC
          }), (0, LC.createElement)(KP, {
            controller: SC
          }), (0, LC.createElement)(ro, {
            controller: SC
          }, (0, LC.createElement)(mP, {
            controller: UC,
            hud: SC
          }), (0, LC.createElement)(zC, {
            sounds: XC
          }), (0, LC.createElement)(CP, {
            controller: BC,
            onOpen: sC.open
          }), (0, LC.createElement)(ml, {
            controller: dC
          }), (0, LC.createElement)(qo, {
            controller: jC
          }), (0, LC.createElement)(ll, {
            controller: TC
          })), (0, LC.createElement)(vP, {
            controller: SC
          })), {
            content: (0, LC.createElement)(LC.Fragment, null, (0, LC.createElement)(vl, {
              controller: nC
            }), (0, LC.createElement)(nD, {
              controller: wC
            }), (0, LC.createElement)(sD, {
              controller: uC
            }), (0, LC.createElement)(Dl, {
              controller: TC
            }), (0, LC.createElement)(Hl, {
              controller: dC
            }), (0, LC.createElement)(yP, {
              controller: IC
            }), (0, LC.createElement)(za, {
              controller: sC,
              nav: BC
            })),
            onClose: () => {
              for (const CC of RC) CC.onMenuClosed()
            }
          }), qC = (0, kC.A)(sC.open), tC = (0, hC.x)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: sC.open
          })
        },
        onClose: () => {
          eC(), qC(), tC(), BC.dispose(), nC.dropPresses(), wC.dropPresses(), uC.dropPresses(), ZC.waypoints.dispose(), TC.dropPresses(), dC.dropPresses(), UC.dispose(), IC.dropPresses(), xC.dispose()
        },
        onAfterRender: (CC, DC) => {
          const lC = PC.getPositionView(AC);
          ZC.frame(DC, lC), UC.frame(DC, lC), BC.frame(DC, lC, PC.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (CC, DC) => {
          "greenvilleBackpack" === CC ? KC.nc(DC) : "greenvilleOreBuyer" === CC ? nC.nc(DC) : "greenvilleLumberMill" === CC ? TC.nc(DC) : "greenvilleDemolition" === CC ? wC.nc(DC) : "greenvilleGarage" === CC ? uC.nc(DC) : "greenvilleFarmBoard" === CC ? dC.nc(DC) : "greenvilleSmuggler" === CC ? IC.nc(DC) : "greenvilleMarket" === CC ? jC.nc(DC) : "greenvilleHud" === CC ? SC.nc(DC) : "greenvilleLevelUp" === CC ? iC.nc(DC) : "greenvillePlots" === CC ? BC.nc(DC) : "greenvilleMapMarkers" === CC ? BC.receiveMarkers(DC) : "greenvilleTutorial" === CC && UC.nc(DC)
        }
      }
    }
  },
  41672: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      h: () => AC
    });
    var oC = lC(10709);
    const aC = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      PC = [150, 150, 150],
      AC = -2147483648;
    class KC {
      constructor(CC) {
        this.averages = CC, this.byId = new Map
      }
      get(CC) {
        var DC, lC, AC, KC, LC;
        const vC = this.byId.get(CC);
        if (void 0 !== vC) return vC;
        const bC = null !== (DC = null === (lC = oC.j[CC]) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : "",
          cC = bC.split("|")[0],
          hC = null !== (AC = this.averages[bC]) && void 0 !== AC ? AC : this.averages[cC],
          kC = null !== (KC = null !== (LC = null === hC || void 0 === hC ? void 0 : hC[0]) && void 0 !== LC ? LC : aC[cC]) && void 0 !== KC ? KC : 0 === (null === hC || void 0 === hC ? void 0 : hC.length) ? null : PC;
        return this.byId.set(CC, kC), kC
      }
      getDrawnIds() {
        const CC = new Uint8Array(65536);
        for (let DC = 1; DC < 65536; DC++) void 0 !== oC.j[DC] && null !== this.get(DC) && (CC[DC] = 1);
        return CC
      }
      drawPixel(CC, DC, lC, oC, aC, PC) {
        const KC = function(CC, DC, lC) {
            const oC = CC - DC + (CC - lC);
            return Math.max(.65, Math.min(1.2, .97 + .055 * oC))
          }(oC, aC === AC ? oC : aC, PC === AC ? oC : PC),
          LC = this.get(lC);
        CC[DC] = LC[0] * KC, CC[DC + 1] = LC[1] * KC, CC[DC + 2] = LC[2] * KC, CC[DC + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);