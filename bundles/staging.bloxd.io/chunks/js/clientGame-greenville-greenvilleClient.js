export const id = 23;
export const ids = [23];
export const modules = {
  42170: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    const kD = [{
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

    function sD(DD, JD, FD) {
      const sD = Math.abs(DD - JD),
        UD = Date.now() - FD;
      for (const xD of kD)
        if (DD < xD.maxDist) return sD >= xD.hardUpdateDist || UD > xD.timeBetweenSoftChecks && sD >= xD.softUpdateDist;
      return !1
    }
  },
  43077: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(43086);
    async function sD() {
      const {
        averageColors: DD
      } = await FD.e(10).then((() => FD(39111)));
      return new kD.d(DD)
    }
  },
  66678: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD
    });
    var kD = FD(42170),
      sD = FD(1447),
      UD = FD(1495),
      xD = FD(66439),
      dD = FD(66683);
    class uD {
      constructor(DD, JD) {
        var FD;
        this.classes = DD, this.distanceKey = JD, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.ue = !1, this.WG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.WG), null === (FD = window.visualViewport) || void 0 === FD || FD.addEventListener("resize", this.WG)
      }
      bindMarker(DD) {
        const JD = this.refs.get(DD);
        if (JD) return JD;
        const FD = JD => {
          var kD;
          null === (kD = this.markers.get(DD)) || void 0 === kD || kD.stopObserving(), this.markers.delete(DD), JD && !this.ue ? (this.markers.set(DD, this.mount(JD)), this.refs.set(DD, FD)) : this.refs.delete(DD)
        };
        return this.refs.set(DD, FD), FD
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(DD) {
        this.render = DD
      }
      update(DD, JD, FD, kD, sD) {
        const UD = this.markers.get(DD);
        UD && (UD.target ??= [0, 0, 0], UD.target[0] = JD, UD.target[1] = FD, UD.target[2] = kD, this.place(UD), this.ZD(UD, sD && Math.hypot(JD - sD[0], FD - sD[1], kD - sD[2])))
      }
      toggleClass(DD, JD, FD) {
        var kD;
        null === (kD = this.markers.get(DD)) || void 0 === kD || kD.root.classList.toggle(JD, FD)
      }
      dispose() {
        var DD;
        this.ue = !0, window.removeEventListener("resize", this.WG), null === (DD = window.visualViewport) || void 0 === DD || DD.removeEventListener("resize", this.WG);
        for (const JD of this.markers.values()) JD.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(DD) {
        const {
          render: JD,
          viewport: FD
        } = this;
        if (!JD || !DD.target) return;
        const kD = (50 - JD.screenBandPct.y) / 100 * FD.height,
          sD = {
            x: DD.halfSize.width + 8,
            top: DD.halfSize.height + 8,
            bottom: DD.halfSize.height + DD.labelsBelow + kD
          },
          UD = JD.projectWorldPosToViewport(DD.target),
          uD = null !== UD && void 0 !== UD ? UD : JD.projectWorldPosToScreenPos(DD.target),
          pD = (0, dD.e)({
            x: uD.x,
            y: uD.y,
            text: UD
          }, sD, FD);
        (0, xD.c)(DD.root, Math.round(100 * pD.x) / 100, Math.round(100 * pD.y) / 100)
      }
      ZD(DD, JD) {
        if (null === JD) return void(null !== DD.metres && (DD.metres = null, DD.distance.textContent = ""));
        const FD = Date.now();
        (null === DD.metres || (0, kD.d)(JD, DD.metres, DD.metresShownAt)) && (DD.metres = Math.round(JD), DD.metresShownAt = FD, DD.distance.textContent = (0, sD.B)(UD.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(DD.metres)
        }))
      }
      mount(DD) {
        const JD = {
            root: DD,
            distance: DD.querySelector(`.${this.classes.distance}`),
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
          FD = DD.querySelector(`.${this.classes.labels}`),
          kD = new ResizeObserver((() => {
            JD.halfSize = {
              width: Math.max(DD.offsetWidth, FD.offsetWidth) / 2,
              height: DD.offsetHeight / 2
            }, JD.labelsBelow = FD.offsetTop + FD.offsetHeight - DD.offsetHeight, this.place(JD)
          }));
        return kD.observe(DD, {
          box: "border-box"
        }), kD.observe(FD, {
          box: "border-box"
        }), JD.stopObserving = () => {
          kD.disconnect()
        }, JD
      }
    }
  },
  66286: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      h: () => xD,
      k: () => dD,
      o: () => pD,
      r: () => jD,
      s: () => tD,
      w: () => zD
    });
    const kD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sD = [0, 1, 2, 0, 2, 3],
      UD = [4, 5];

    function xD(DD, JD, FD, kD, sD) {
      for (let xD = 0; xD < 6; xD++) UD.includes(xD) === sD && eD(DD, JD, FD, kD, xD)
    }

    function dD(DD, JD, FD, kD) {
      for (let sD = 0; sD < 6; sD++) eD(DD, JD, FD, kD, sD)
    }

    function uD(DD, JD, FD, kD, sD) {
      for (let UD = 0; UD < 3; UD++) {
        const [xD, uD] = [(UD + 1) % 3, (UD + 2) % 3];
        for (const pD of [-1, 1])
          for (const zD of [-1, 1]) {
            const jD = [FD[0], FD[1], FD[2]];
            jD[xD] += pD * kD[xD] / 2, jD[uD] += zD * kD[uD] / 2;
            const tD = [sD, sD, sD];
            tD[UD] = kD[UD] + sD, dD(DD, JD, jD, tD)
          }
      }
    }

    function pD(DD, JD, FD, UD, xD) {
      for (let dD = 0; dD < 6; dD++)
        for (const uD of [0, 1]) {
          const [pD, zD, jD] = [uD + 2, uD + 1, (uD + 3) % 4], tD = DD.length / 3;
          for (const [JD, sD] of [
              [uD, zD],
              [pD, zD],
              [pD, jD],
              [uD, jD]
            ])
            for (let uD = 0; uD < 3; uD++) {
              const pD = kD[3 * (4 * dD + JD) + uD],
                zD = kD[3 * (4 * dD + sD) + uD];
              DD.push((pD + (zD - pD) * xD) * UD / 2 + FD[uD])
            }
          for (const DD of sD) JD.push(tD + DD)
        }
    }

    function zD(DD, JD, FD) {
      const kD = [JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2]],
        sD = [(DD[0] + JD[0]) / 2, (DD[1] + JD[1]) / 2, (DD[2] + JD[2]) / 2],
        UD = [];
      for (let xD = 0; xD < 3; xD++) {
        const dD = (xD + 1) % 3,
          uD = (xD + 2) % 3;
        for (const pD of [DD[dD], JD[dD]])
          for (const zD of [DD[uD], JD[uD]]) {
            const DD = [0, 0, 0],
              JD = [FD, FD, FD];
            DD[xD] = sD[xD], JD[xD] = kD[xD] + FD, DD[dD] = pD, DD[uD] = zD, UD.push([DD, JD])
          }
      }
      return UD
    }

    function jD(DD, JD, FD) {
      const kD = JD[0][0],
        sD = [],
        UD = [];
      for (const [xD, uD] of JD) dD(sD, UD, [xD[0] - kD[0], xD[1] - kD[1], xD[2] - kD[2]], uD);
      return DD.createGameMesh({
        positions: sD,
        indices: UD
      }, FD, kD)
    }

    function tD(DD, JD, FD, kD) {
      const sD = [],
        UD = [];
      for (const [xD, uD, pD, zD, jD, tD] of JD) dD(sD, UD, [zD + .5, jD + .5, tD + .5], [xD, uD, pD]);
      return DD.createGameMesh({
        positions: sD,
        indices: UD
      }, FD, kD)
    }

    function eD(DD, JD, FD, UD, xD) {
      let [dD, uD, pD] = FD, [zD, jD, tD] = UD;
      const eD = DD.length / 3;
      for (let sD = 4 * xD; sD < 4 * xD + 4; sD++) DD.push(kD[3 * sD] * zD / 2 + dD, kD[3 * sD + 1] * jD / 2 + uD, kD[3 * sD + 2] * tD / 2 + pD);
      for (const kD of sD) JD.push(eD + kD)
    }
  },
  66435: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      c: () => dD
    });
    var kD = FD(424),
      sD = FD(38742),
      UD = FD(6027);

    function xD(DD) {
      const JD = (0, UD.e)(DD);
      return (0, kD.ec)(DD, void 0 === JD ? void 0 : (0, sD.displayNameOf)(JD))
    }

    function dD(DD, JD) {
      return DD(xD(JD))
    }
  },
  66690: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => Wx
    });
    const kD = ["market", "demolition", "mining", "woodcutting", "farming"];
    var sD = FD(66),
      UD = FD(22),
      xD = FD(66699),
      dD = FD(4184),
      uD = FD(4181),
      pD = FD(66678),
      zD = FD(4575);
    const jD = "greenvilleBackpackView";
    class tD {
      constructor(DD, JD) {
        this.zj = DD, this.onCentredBurst = JD, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      mj(DD) {
        if ("hide" === DD[0]) this.view = null;
        else if ("show" === DD[0]) {
          var JD, FD;
          const [, kD, sD, UD, xD] = DD;
          this.view = {
            bag: kD,
            capacity: sD,
            shardsPerItem: UD,
            pile: xD.flatMap((DD => {
              let [JD, FD] = DD;
              return Array(FD).fill(JD)
            })),
            total: xD.reduce(((DD, JD) => {
              let [, FD] = JD;
              return DD + FD
            }), 0),
            contents: xD,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (JD = null === (FD = this.view) || void 0 === FD ? void 0 : FD.unload) && void 0 !== JD ? JD : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${DD[0]} with no backpack shown`);
          if ("unload" === DD[0]) {
            const JD = this.view.total >= this.view.capacity && !(0, zD.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: DD[1],
                bursting: JD
              }
            }, JD && this.startBurst()
          } else {
            var kD, sD;
            const JD = DD[1],
              FD = this.view.contents.find((DD => {
                let [FD] = DD;
                return FD === JD
              })),
              UD = this.view.contents.filter((DD => {
                let [FD] = DD;
                return FD !== JD
              })),
              xD = null !== (kD = null === FD || void 0 === FD ? void 0 : FD[1]) && void 0 !== kD ? kD : 0,
              dD = null !== (sD = null === FD || void 0 === FD ? void 0 : FD[2]) && void 0 !== sD ? sD : 0;
            "shard" === DD[0] ? this.view = {
              ...this.view,
              contents: [...UD, [JD, xD, dD + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...UD, [JD, xD + 1, 0]],
              pile: [...this.view.pile, JD],
              arrival: {
                item: JD,
                token: ++this.arrivalToken,
                fromShards: dD > 0
              }
            }
          }
        }
        this.zj(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var DD;
          this.burstTimer = null;
          const JD = null === (DD = this.view) || void 0 === DD ? void 0 : DD.unload;
          JD && (this.view = {
            ...this.view,
            unload: {
              ...JD,
              bursting: !1
            }
          }, this.zj(this.view))
        }), 900)
      }
    }
    var eD = FD(1319),
      yD = FD.n(eD),
      hD = FD(42121),
      rD = FD(2822),
      GD = FD(5163),
      BD = FD(1855);
    const LD = FD.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const SD = FD.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var fD = FD(1349);
    const nD = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: LD,
          front: SD
        }
      },
      qD = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      ID = (0, sD.forwardRef)((function(DD, JD) {
        let {
          bag: FD,
          contents: kD,
          pile: sD,
          capacity: UD,
          full: xD,
          children: dD
        } = DD;
        const uD = nD[FD];
        return (0, fD.jsxs)("div", {
          ref: JD,
          className: yD()("GreenvilleBackpackBag", uD.className, {
            Full: xD
          }),
          children: [dD, (0, fD.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: uD.back,
            alt: "",
            draggable: !1
          }), "rucksack" === FD && (0, fD.jsx)(CD, {
            contents: kD,
            capacity: UD
          }), "basket" === FD && (0, fD.jsx)(ZD, {
            pile: sD
          }), null !== uD.front && (0, fD.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: uD.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function cD() {
      for (const {
          back: DD,
          front: JD
        }
        of Object.values(nD))
        for (const FD of null === JD ? [DD] : [DD, JD]) {
          const DD = new Image;
          DD.src = FD, DD.decode().catch((DD => {
            console.error("[greenville] bag art failed to load", FD, DD)
          }))
        }
    }

    function CD(DD) {
      let {
        contents: JD,
        capacity: FD
      } = DD;
      const kD = [...JD].sort(((DD, JD) => {
        let [FD] = DD, [kD] = JD;
        return FD.localeCompare(kD)
      }));
      let sD = 0;
      return (0, fD.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: kD.map((DD => {
          let [JD, kD] = DD;
          const UD = Math.min(1 - sD, kD / FD),
            xD = (0, fD.jsx)(VD, {
              item: JD,
              below: sD,
              share: UD
            }, JD);
          return sD += UD, xD
        }))
      })
    }

    function ZD(DD) {
      let {
        pile: JD
      } = DD;
      return (0, fD.jsx)(fD.Fragment, {
        children: JD.map(((DD, JD) => {
          const [FD, kD, sD] = qD[JD];
          return (0, fD.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${FD}%`,
              top: `${kD}%`,
              rotate: `${sD}deg`
            },
            children: (0, fD.jsx)(rD.c, {
              itemName: DD,
              amount: 0
            })
          }, JD)
        }))
      })
    }
    const VD = (0, sD.memo)((function(DD) {
      let {
        item: JD,
        below: FD,
        share: kD
      } = DD;
      return (0, fD.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${FD})`,
          height: `calc(var(--rise) * ${kD} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((DD, FD) => (0, fD.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, fD.jsx)(rD.c, {
            itemName: JD,
            amount: 0
          })
        }, FD)))
      })
    }));
    var bD = FD(84),
      TD = FD(18),
      iD = FD(2679),
      mD = FD(1447);
    const KD = [{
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

    function ED(DD, JD) {
      const FD = DD.getBoundingClientRect(),
        kD = JD.left + JD.width / 2 - (FD.left + FD.width / 2);
      return DD.animate([{
        transform: `translate(${kD}px, ${JD.bottom-FD.bottom}px) scale(${JD.width/FD.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function YD(DD) {
      let {
        view: JD,
        bursting: FD,
        leaving: kD,
        bagRef: UD,
        cornerBag: xD,
        leftFrom: dD
      } = DD;
      const {
        t: uD
      } = (0, mD.I)(), {
        isTouchScreen: pD
      } = (0, TD.p)(["isTouchScreen"]), jD = (0, sD.useRef)(null), tD = (0, sD.useRef)(FD).current;
      return (0, sD.useLayoutEffect)((() => {
        const DD = jD.current,
          JD = tD || (0, zD.b)() ? null : ED(DD, xD.current.getBoundingClientRect());
        return () => {
          dD.current = DD.getBoundingClientRect(), null === JD || void 0 === JD || JD.cancel()
        }
      }), [tD, xD, dD]), (0, sD.useLayoutEffect)((() => {
        if (!FD || (0, zD.b)()) return;
        const DD = UD.current.animate(KD, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          DD.cancel()
        }
      }), [FD, UD]), (0, bD.createPortal)((0, fD.jsxs)("div", {
        className: yD()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === JD.bag,
          Bursting: FD,
          Leaving: kD
        }),
        role: "status",
        children: [(0, fD.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: uD("basket" === JD.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, fD.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, fD.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, fD.jsx)("div", {
            ref: jD,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, fD.jsx)(ID, {
              ref: UD,
              bag: JD.bag,
              contents: JD.contents,
              pile: JD.pile,
              capacity: JD.capacity,
              full: !FD
            })
          })]
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === JD.bag && uD("greenvilleGame:basketReturnClerk"), "rucksack" === JD.bag && pD && uD("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === JD.bag && !pD && (0, fD.jsxs)(fD.Fragment, {
            children: [(0, fD.jsx)(iD.c, {
              noaAction: "SpecialAction2"
            }), uD("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var MD = FD(2711),
      ND = FD(66702);
    const aD = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let RD = 1;

    function HD(DD) {
      let {
        x: JD,
        y: FD
      } = DD;
      return {
        x: Math.min(Math.max(JD, 32), window.innerWidth - 32),
        y: Math.min(Math.max(FD, 32), window.innerHeight - 32)
      }
    }

    function oD(DD) {
      let {
        unload: JD,
        from: FD
      } = DD;
      const kD = (0, GD.b)(),
        [UD, xD] = (0, sD.useState)([]),
        [dD, uD] = (0, sD.useState)([]),
        pD = (0, sD.useRef)(null),
        jD = (0, sD.useRef)(null === JD || void 0 === JD ? void 0 : JD.token);
      (0, sD.useLayoutEffect)((() => {
        if (null !== JD && JD.token !== jD.current && (jD.current = JD.token, !kD && !(0, zD.b)())) {
          const DD = function(DD, JD) {
            const FD = Math.max(1, Math.min(4, Math.floor(14 / DD.items.length))),
              kD = [];
            for (const [UD, xD] of DD.items) {
              const DD = Math.min(xD, FD);
              for (let JD = 0; JD < DD; JD++) kD.push({
                item: UD,
                gain: JD === DD - 1 ? xD : null
              })
            }
            const sD = {
              x: JD.left + JD.width / 2,
              y: JD.top + .55 * JD.height
            };
            return kD.map(((DD, FD) => {
              let {
                item: UD,
                gain: xD
              } = DD;
              const dD = (240 * (FD + .5) / kD.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                uD = JD.height * (.6 + .35 * Math.random());
              return {
                id: RD++,
                item: UD,
                order: FD,
                from: sD,
                burstTo: HD({
                  x: sD.x + Math.cos(dD) * uD,
                  y: sD.y + Math.sin(dD) * uD
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: xD
              }
            }))
          }(JD, FD.current.getBoundingClientRect());
          xD((JD => [...JD, ...DD]))
        }
      }), [JD]), (0, sD.useEffect)((() => () => {
        var DD;
        null === (DD = pD.current) || void 0 === DD || DD.cancel()
      }), []);
      const tD = (0, sD.useCallback)(((DD, JD) => {
          var FD;
          null !== JD && void 0 !== JD && JD.slot && (null === (FD = pD.current) || void 0 === FD || FD.cancel(), pD.current = JD.element.animate(aD, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== JD && null !== DD.gain) {
            const FD = JD.element.getBoundingClientRect(),
              kD = {
                id: DD.id,
                item: DD.item,
                count: DD.gain,
                at: {
                  x: FD.left + FD.width / 2,
                  y: FD.top
                }
              };
            uD((DD => [...DD, kD]))
          }
          xD((JD => JD.filter((JD => JD.id !== DD.id))))
        }), []),
        eD = (0, sD.useCallback)((DD => {
          uD((JD => JD.filter((JD => JD.id !== DD))))
        }), []);
      return (0, bD.createPortal)((0, fD.jsxs)(fD.Fragment, {
        children: [UD.map((DD => (0, fD.jsx)(vD, {
          flight: DD,
          onLanded: tD
        }, DD.id))), dD.map((DD => (0, fD.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: DD.at.x,
            top: DD.at.y
          },
          onAnimationEnd: () => {
            eD(DD.id)
          },
          children: ["+", DD.count, (0, fD.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, fD.jsx)(rD.c, {
              itemName: DD.item,
              amount: 0
            })
          })]
        }, DD.id)))]
      }), document.body)
    }

    function gD(DD, JD, FD) {
      let {
        x: kD,
        y: sD
      } = DD;
      return `translate(${kD}px, ${sD}px) scale(${JD}) rotate(${FD}deg)`
    }

    function vD(DD) {
      let {
        flight: JD,
        onLanded: FD
      } = DD;
      const kD = (0, sD.useRef)(null);
      return (0, sD.useEffect)((() => {
        const {
          from: DD,
          burstTo: sD,
          spinDeg: UD,
          order: xD
        } = JD, dD = kD.current, uD = dD.animate([{
          transform: gD(DD, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: gD(sD, 1.3, UD),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * xD,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let pD = null;
        return uD.onfinish = () => {
          const DD = function(DD) {
            const JD = MD.gameBridge.latest("hotbar").items.findIndex((JD => (null === JD || void 0 === JD ? void 0 : JD.name) === DD)),
              FD = -1 === JD ? null : (0, ND.b)(JD);
            if (null !== FD) return {
              element: FD,
              slot: !0
            };
            const kD = document.querySelector(".HotBar");
            return null === kD ? null : {
              element: kD,
              slot: !1
            }
          }(JD.item);
          if (null === DD) return void FD(JD, null);
          const kD = DD.element.getBoundingClientRect();
          pD = dD.animate([{
            transform: gD(sD, 1.3, UD),
            easing: "ease-out"
          }, {
            transform: gD({
              x: sD.x,
              y: sD.y - 24
            }, 1.4, 1.1 * UD),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: gD({
              x: kD.left + kD.width / 2,
              y: kD.top + kD.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * xD,
            fill: "both"
          }), pD.onfinish = () => {
            FD(JD, DD)
          }
        }, () => {
          uD.onfinish = null, uD.cancel(), null !== pD && (pD.onfinish = null, pD.cancel())
        }
      }), [JD, FD]), (0, fD.jsx)("div", {
        ref: kD,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, fD.jsx)(rD.c, {
          itemName: JD.item,
          amount: 0
        })
      })
    }
    const PD = 1800,
      lD = [{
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
      OD = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let QD = 1;

    function XD(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(jD, null), (0, sD.useEffect)(cD, []);
      const FD = JD.getView();
      return null === FD ? null : (0, fD.jsx)(hD.c, {
        placement: "bottomLeft",
        children: (0, fD.jsx)(wD, {
          view: FD
        })
      })
    }

    function wD(DD) {
      let {
        view: JD
      } = DD;
      const FD = (0, GD.b)(),
        [kD, UD] = (0, sD.useState)([]),
        xD = (0, sD.useRef)(null),
        dD = (0, sD.useRef)(null),
        uD = (0, sD.useRef)(null),
        pD = (0, sD.useRef)(null),
        jD = (0, sD.useRef)([]),
        tD = (0, sD.useRef)({
          arrival: JD.arrival,
          showToken: JD.showToken
        }),
        {
          arrival: eD,
          showToken: hD,
          unload: BD
        } = JD,
        LD = null !== BD && BD.bursting;
      (0, sD.useLayoutEffect)((() => {
        var DD;
        if (hD !== tD.current.showToken) UD([]);
        else if (null !== eD && eD.token !== (null === (DD = tD.current.arrival) || void 0 === DD ? void 0 : DD.token) && !(0, zD.b)()) {
          const DD = {
            id: QD++,
            item: eD.item,
            fromShards: eD.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          UD((JD => JD.length < 6 ? [...JD, DD] : JD))
        }
        tD.current = {
          arrival: eD,
          showToken: hD
        }
      }), [eD, hD]), (0, sD.useEffect)((() => () => {
        for (const DD of jD.current) DD.cancel()
      }), []);
      const SD = (0, sD.useCallback)((() => {
          for (const DD of jD.current) DD.cancel();
          jD.current = [xD.current.animate(lD, {
            duration: 300,
            easing: "ease-out"
          }), pD.current.animate(OD, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        nD = (0, sD.useCallback)((DD => {
          UD((JD => JD.filter((JD => JD.id !== DD)))), SD()
        }), [SD]),
        qD = JD.total - kD.length,
        cD = qD >= JD.capacity,
        CD = function(DD) {
          const [JD, FD] = (0, sD.useState)(null);
          return (0, sD.useLayoutEffect)((() => {
            if (!DD) return void FD(null);
            FD("shown");
            const JD = window.setTimeout((() => {
                FD("leaving")
              }), PD),
              kD = window.setTimeout((() => {
                FD(null)
              }), 2050);
            return () => {
              window.clearTimeout(JD), window.clearTimeout(kD)
            }
          }), [DD]), JD
        }("basket" === JD.bag && cD),
        ZD = !FD && ("basket" === JD.bag ? null !== CD : cD || LD);
      (0, sD.useLayoutEffect)((() => {
        const DD = uD.current;
        if (ZD || null === DD) return;
        if (uD.current = null, (0, zD.b)()) return;
        const JD = ED(xD.current, DD);
        return () => {
          JD.cancel()
        }
      }), [ZD]);
      const VD = JD.contents.map((DD => {
          let [FD, sD, UD] = DD;
          const xD = kD.filter((DD => DD.item === FD)),
            dD = xD.some((DD => DD.fromShards));
          return [FD, sD - xD.length, dD ? JD.shardsPerItem : UD]
        })),
        bD = VD.filter((DD => {
          let [, JD, FD] = DD;
          return JD > 0 || FD > 0
        })).reverse().slice(0, 4);
      return (0, fD.jsxs)("div", {
        className: yD()("GreenvilleBackpack", {
          Basket: "basket" === JD.bag,
          Away: ZD
        }),
        children: [(0, fD.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, fD.jsx)("span", {
            ref: pD,
            className: yD()("GreenvilleBackpackTotal", {
              Full: cD
            }),
            children: qD
          }), (0, fD.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", JD.capacity]
          })]
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, fD.jsx)(ID, {
            ref: xD,
            bag: JD.bag,
            contents: VD,
            pile: JD.pile.slice(0, JD.pile.length - kD.length),
            capacity: JD.capacity,
            full: cD,
            children: kD.map((DD => (0, fD.jsx)(AD, {
              drop: DD,
              onLanded: nD
            }, DD.id)))
          }), ZD && (0, fD.jsx)(YD, {
            view: JD,
            bursting: LD,
            leaving: "leaving" === CD,
            bagRef: dD,
            cornerBag: xD,
            leftFrom: uD
          }), (0, fD.jsx)(oD, {
            unload: BD,
            from: ZD ? dD : xD
          }), (0, fD.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: bD.length > 0 && (0, fD.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: bD.map((DD => {
                let [FD, kD, sD] = DD;
                return (0, fD.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, fD.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, fD.jsx)(rD.c, {
                      itemName: FD,
                      amount: 0
                    })
                  }), kD > 0 && (0, fD.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", kD]
                  }), sD > 0 && (0, fD.jsx)(WD, {
                    shards: sD,
                    shardsPerItem: JD.shardsPerItem
                  })]
                }, FD)
              }))
            })
          })]
        })]
      })
    }

    function WD(DD) {
      let {
        shards: JD,
        shardsPerItem: FD
      } = DD;
      return (0, fD.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: FD
        }, ((DD, FD) => (0, fD.jsx)("span", {
          className: yD()("GreenvilleBackpackShard", {
            Filled: FD < JD
          })
        }, FD)))
      })
    }

    function AD(DD) {
      let {
        drop: JD,
        onLanded: FD
      } = DD;
      const kD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => {
        const {
          driftEm: DD,
          spinDeg: sD
        } = JD, UD = kD.current.animate([{
          transform: `translate(${DD}em, -3.2em) rotate(${sD}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*DD}em, -2.4em) rotate(${.7*sD}deg) scale(1.1)`,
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
        return UD.onfinish = () => {
          FD(JD.id)
        }, () => {
          UD.onfinish = null, UD.cancel()
        }
      }), [JD, FD]), (0, fD.jsx)("div", {
        ref: kD,
        className: "GreenvilleBackpackFalling",
        children: (0, fD.jsx)(rD.c, {
          itemName: JD.item,
          amount: 0
        })
      })
    }
    var DJ = FD(38785),
      JJ = FD(4150),
      FJ = FD(1530),
      kJ = FD(2340);
    const sJ = "gold",
      UJ = "Gold Coin";

    function xJ() {
      var DD, JD;
      return null !== (DD = null === (JD = (0, JJ.n)("currencyAmounts")) || void 0 === JD ? void 0 : JD[sJ].amount) && void 0 !== DD ? DD : 0
    }
    const dJ = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      uJ = [{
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
    let pJ = 1;

    function zJ(DD) {
      var JD;
      let {
        sounds: FD
      } = DD;
      const kD = null === (JD = (0, JJ.n)("currencyAmounts")) || void 0 === JD ? void 0 : JD[sJ];
      return !kD || kD.hidden ? null : (0, fD.jsx)(jJ, {
        gold: kD.amount,
        sounds: FD
      })
    }

    function jJ(DD) {
      let {
        gold: JD,
        sounds: FD
      } = DD;
      const kD = (0, GD.b)(),
        [UD, xD] = (0, sD.useState)([]),
        dD = (0, sD.useRef)(null),
        uD = (0, sD.useRef)(null),
        pD = (0, sD.useRef)(null),
        jD = (0, sD.useRef)(null),
        tD = (0, sD.useRef)(JD);
      (0, sD.useLayoutEffect)((() => {
        const DD = JD - tD.current;
        if (tD.current = JD, !(DD <= 0) && (FD.onGain(), !kD && !(0, zD.b)())) {
          const JD = function(DD) {
            const JD = Math.max(1, Math.min(8, Math.floor(DD))),
              FD = Math.floor(DD / JD),
              kD = [];
            for (let sD = 0; sD < JD; sD++) {
              const UD = -Math.PI / 2 + (1 === JD ? 0 : 2.4 * (sD / (JD - 1) - .5)) + .3 * (Math.random() - .5),
                xD = 40 + 35 * Math.random();
              kD.push({
                id: pJ++,
                burst: {
                  x: Math.cos(UD) * xD,
                  y: Math.sin(UD) * xD
                },
                gold: sD === JD - 1 ? DD - FD * (JD - 1) : FD,
                delayMs: 45 * sD,
                step: sD,
                steps: JD
              })
            }
            return kD
          }(DD);
          xD((DD => [...DD, ...JD.slice(0, Math.max(0, 24 - DD.length))]))
        }
      }), [JD]), (0, sD.useEffect)((() => () => {
        var DD;
        null === (DD = pD.current) || void 0 === DD || DD.cancel()
      }), []), (0, sD.useLayoutEffect)((() => () => {
        kJ.f.setInFlight(sJ, 0)
      }), []);
      const eD = (0, sD.useCallback)(((DD, JD) => {
          jD.current = JD, FD.onCoinLanded(DD.step, DD.steps), xD((JD => JD.filter((JD => {
            let {
              id: FD
            } = JD;
            return FD !== DD.id
          }))))
        }), [FD]),
        yD = UD.length,
        hD = (0, sD.useRef)(yD);
      (0, sD.useEffect)((() => {
        var DD, JD;
        yD < hD.current && (null === (DD = pD.current) || void 0 === DD || DD.cancel(), pD.current = (null !== (JD = jD.current) && void 0 !== JD ? JD : dD.current).animate(0 === yD ? uJ : dJ, {
          duration: 0 === yD ? 380 : 160,
          easing: "ease-out"
        }));
        hD.current = yD
      }), [yD]);
      const BD = UD.reduce(((DD, JD) => DD + JD.gold), 0);
      return (0, sD.useLayoutEffect)((() => {
        kJ.f.setInFlight(sJ, BD)
      }), [BD]), (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)(FJ.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, fD.jsxs)("div", {
            ref: dD,
            className: "GreenvilleGoldPurseBody",
            children: [(0, fD.jsx)("span", {
              ref: uD,
              className: "GreenvilleGoldPurseIcon",
              children: (0, fD.jsx)(rD.c, {
                itemName: UJ,
                amount: 0
              })
            }), (0, fD.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, DJ.f)(Math.max(0, JD - BD))
            })]
          })
        }), (0, bD.createPortal)(UD.map((DD => (0, fD.jsx)(tJ, {
          coin: DD,
          target: uD,
          onLanded: eD
        }, DD.id))), document.body)]
      })
    }

    function tJ(DD) {
      let {
        coin: JD,
        target: FD,
        onLanded: kD
      } = DD;
      const UD = (0, sD.useRef)(null),
        [xD] = (0, sD.useState)((() => kJ.f.getLanding(sJ))),
        [dD, uD] = (0, sD.useState)(null !== xD);
      return (0, sD.useEffect)((() => {
        const DD = (null !== xD && void 0 !== xD ? xD : FD.current).getBoundingClientRect(),
          {
            burst: sD
          } = JD,
          dD = window.innerWidth / 2,
          pD = window.innerHeight / 2,
          zD = DD.left + DD.width / 2,
          jD = DD.top + DD.height / 2,
          tD = UD.current.animate([{
            transform: `translate(${dD}px, ${pD}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${dD+.7*sD.x}px, ${pD+.7*sD.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${dD+sD.x}px, ${pD+sD.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${dD+sD.x}px, ${pD+sD.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${zD}px, ${jD}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: JD.delayMs,
            fill: "both"
          });
        let eD = tD;
        eD.onfinish = () => {
          kD(JD, xD)
        };
        const yD = kJ.f.subscribe((() => {
          var DD;
          if (null === xD || eD !== tD || kJ.f.hasLanding(sJ, xD)) return;
          const sD = FD.current.getBoundingClientRect();
          tD.commitStyles(), eD = UD.current.animate([{
            transform: `translate(${sD.left+sD.width/2}px, ${sD.top+sD.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + JD.delayMs - Number(null !== (DD = tD.currentTime) && void 0 !== DD ? DD : 0)),
            easing: "ease-in",
            fill: "both"
          }), eD.onfinish = () => {
            kD(JD, null)
          }, tD.onfinish = null, tD.cancel(), uD(!1)
        }));
        return () => {
          yD(), eD.onfinish = null, eD.cancel()
        }
      }), [JD, FD, xD, kD]), (0, fD.jsx)("div", {
        ref: UD,
        className: yD()("GreenvilleGoldCoin", {
          IntoMenu: dD
        }),
        children: (0, fD.jsx)(rD.c, {
          itemName: UJ,
          amount: 0
        })
      })
    }
    var eJ = FD(46533);
    class yJ {
      constructor(DD) {
        this.onTimedOut = DD, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eJ.d;
        this.timer ??= setTimeout(this.onTimeout, DD)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class hJ {
      constructor(DD, JD) {
        this.send = DD, this.onAnswersTimedOut = JD, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const DD = performance.now();
          for (; this.unanswered.length > 0 && DD - this.unanswered[0].sentAtMs >= eJ.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new yJ(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((DD => {
          let {
            request: JD
          } = DD;
          return JD
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(DD) {
        const JD = this.nextId++;
        this.unanswered.push({
          request: DD,
          id: JD,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(DD, JD)
      }
      takeAnswer(DD) {
        const JD = this.unanswered.findIndex((JD => JD.id === DD));
        if (-1 === JD) return null;
        const {
          request: FD
        } = this.unanswered[JD];
        return this.unanswered.splice(0, JD + 1), this.waitForOldest(), FD
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + eJ.d - performance.now()))
      }
    }
    class rJ {
      constructor(DD, JD, FD) {
        this.confirmed = DD, this.send = JD, this.onAnswersTimedOut = FD, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new yJ(this.onAnswerTimeout)
      }
      confirm(DD) {
        this.confirmed = DD
      }
      getLastPending() {
        var DD, JD;
        return null !== (DD = this.held) && void 0 !== DD ? DD : null === (JD = this.sent) || void 0 === JD ? void 0 : JD.pe
      }
      getLatest() {
        var DD;
        return null !== (DD = this.getLastPending()) && void 0 !== DD ? DD : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(DD) {
        void 0 === this.sent ? this.sendPick(DD) : this.held = DD
      }
      takeAnswer(DD, JD) {
        var FD;
        this.confirmed = JD, DD === (null === (FD = this.sent) || void 0 === FD ? void 0 : FD.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(DD) {
        this.sent = {
          pe: DD,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(DD, this.sent.id)
      }
      sendHeld() {
        const DD = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== DD && DD !== this.confirmed && (this.sendPick(DD), !0)
      }
    }
    class GJ {
      constructor(DD, JD, FD) {
        this.closed = DD, this.zj = JD, this.menu = FD, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = DD
      }
      getView() {
        return this.view
      }
      show(DD) {
        this.set(DD), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(DD) {
        this.view = DD, this.zj(DD)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const BJ = "greenvilleDepotView",
      LJ = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class SJ extends GJ {
      constructor(DD, JD, FD) {
        super(LJ, DD, JD), this.picks = void 0, this.select = DD => {
          this.set({
            ...this.getView(),
            selected: DD
          })
        }, this.pe = DD => {
          const JD = this.getView();
          DD !== JD.picked && (this.picks.push(DD), this.set({
            ...JD,
            picked: DD,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const DD = this.getView();
          DD.open && this.set({
            ...DD,
            picked: this.picks.getLatest()
          })
        }, this.picks = new rJ(0, FD, this.onAnswersTimedOut)
      }
      mj(DD) {
        if ("openDepot" === DD[0]) {
          const JD = DD[4];
          null !== JD && this.picks.takeAnswer(JD, DD[2]);
          const FD = this.getView();
          if (null !== JD && !FD.open) return;
          this.picks.confirm(DD[2]);
          const kD = this.picks.getLatest(),
            sD = !FD.open;
          this.show({
            open: !0,
            explosives: DD[1],
            picked: kD,
            selected: sD ? kD : FD.selected,
            level: DD[3],
            line: sD ? "demolitionDepotIntro" : FD.line
          })
        } else "closeDepot" !== DD[0] && "hide" !== DD[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var fJ = FD(1788),
      nJ = FD(1862),
      qJ = FD(38742),
      IJ = FD(6027),
      cJ = FD(2677),
      CJ = FD(6738);

    function ZJ(DD) {
      var JD;
      let {
        item: FD,
        className: kD
      } = DD;
      return (0, fD.jsx)(cJ.d, {
        className: kD,
        text: null !== (JD = (0, qJ.displayNameOf)((0, IJ.e)(FD))) && void 0 !== JD ? JD : FD
      })
    }

    function VJ(DD) {
      let {
        item: JD
      } = DD;
      return (0, fD.jsx)(rD.c, {
        itemName: JD,
        amount: 0
      })
    }

    function bJ(DD) {
      let {
        open: JD,
        onDismiss: FD,
        title: kD,
        className: sD,
        headerExtra: UD,
        tabs: xD,
        status: dD,
        children: uD
      } = DD;
      const pD = `${sD}Title`;
      return (0, fD.jsx)(CJ.d, {
        show: JD,
        close: FD,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, fD.jsxs)("section", {
          className: yD()("GreenvilleBoard", sD),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": pD,
          children: [(0, fD.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, fD.jsx)("h2", {
              id: pD,
              className: "VisuallyHidden",
              children: kD
            }), UD, (0, fD.jsx)(nJ.m, {
              onClick: FD
            })]
          }), xD, (0, fD.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: uD
          }), dD && (0, fD.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: dD.speaker
            }), dD.line]
          })]
        })
      })
    }

    function TJ(DD) {
      let {
        tabs: JD,
        selected: FD,
        onSelect: kD
      } = DD;
      return (0, fD.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: JD.map((DD => {
          const JD = DD.id === FD;
          return (0, fD.jsxs)("button", {
            type: "button",
            className: yD()("GreenvilleBoardTab", {
              Selected: JD
            }),
            "aria-pressed": JD,
            "data-pad-tab": !0,
            "data-pad-selected": JD ? "true" : void 0,
            onClick: () => {
              kD(DD.id)
            },
            children: [DD.label, DD.badge]
          }, DD.id)
        }))
      })
    }

    function iJ(DD) {
      let {
        className: JD,
        roomy: FD = !1,
        children: kD
      } = DD;
      return (0, fD.jsx)("div", {
        className: yD()("GreenvilleBoardTiles", JD, {
          Roomy: FD
        }),
        style: FD ? {
          "--tile-columns": (UD = sD.Children.count(kD), UD <= 3 ? UD : Math.min(4, Math.ceil(UD / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: kD
      });
      var UD
    }

    function mJ(DD) {
      let {
        icon: JD,
        name: FD,
        selected: kD,
        locked: sD = !1,
        className: UD,
        onSelect: xD,
        children: dD
      } = DD;
      return (0, fD.jsxs)("button", {
        type: "button",
        className: yD()("GreenvilleBoardTile", UD, {
          Selected: kD,
          Locked: sD
        }),
        "aria-pressed": kD,
        "data-pad-default-focus": kD || void 0,
        onClick: xD,
        children: [(0, fD.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: JD
        }), (0, fD.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: FD
        }), dD]
      })
    }

    function KJ(DD) {
      let {
        icon: JD,
        name: FD,
        badges: kD,
        children: sD
      } = DD;
      return (0, fD.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, fD.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, fD.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, fD.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: JD
            })
          }), (0, fD.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, fD.jsx)("h3", {
              children: FD
            }), kD && (0, fD.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: kD
            })]
          })]
        }), sD]
      })
    }

    function EJ(DD) {
      let {
        level: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)();
      return (0, fD.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, fD.jsx)(fJ.e, {
          name: "lock"
        }), FD("greenvilleGame:boardLevelBadge", {
          level: JD
        })]
      })
    }

    function YJ() {
      const {
        t: DD
      } = (0, mD.I)();
      return (0, fD.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: DD("greenvilleGame:demolitionDepotPicked")
      })
    }

    function MJ(DD) {
      let {
        line: JD,
        picked: FD,
        level: kD
      } = DD;
      const sD = JD[3];
      return (0, fD.jsxs)(fD.Fragment, {
        children: [FD && (0, fD.jsx)(YJ, {}), sD > kD && (0, fD.jsx)(EJ, {
          level: sD
        })]
      })
    }

    function NJ(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), sD = JD.selected, UD = JD.explosives[sD], [xD, dD, uD, pD, zD] = UD, jD = sD === JD.picked, tD = pD > JD.level;
      return (0, fD.jsxs)(KJ, {
        icon: (0, fD.jsx)(VJ, {
          item: xD
        }),
        name: kD(`greenvilleGame:${dD}`),
        badges: tD && (0, fD.jsx)(EJ, {
          level: pD
        }),
        children: [(0, fD.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kD(`greenvilleGame:${uD}`)
        }), (0, fD.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: kD("greenvilleGame:demolitionDepotMaxLive", {
            count: zD
          })
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [jD && (0, fD.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: kD("greenvilleGame:demolitionDepotPicked")
          }), !jD && (0, fD.jsx)(nJ.h, {
            disabled: tD,
            onClick: () => {
              FD.pe(sD)
            },
            children: kD("greenvilleGame:demolitionDepotLoad")
          }), tD && (0, fD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kD("greenvilleGame:demolitionDepotLocked", {
              level: pD
            })
          })]
        })]
      })
    }

    function aJ(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, BD.i)(BJ, JD.getView()),
        {
          t: kD
        } = (0, mD.I)();
      return 0 === FD.explosives.length ? null : (0, fD.jsxs)(bJ, {
        open: FD.open,
        onDismiss: JD.dismiss,
        title: kD("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, fD.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: kD("greenvilleGame:demolitionDepotLevel", {
            level: FD.level
          })
        }),
        status: {
          speaker: kD("greenvilleGame:demolitionGrubnikName"),
          line: kD(`greenvilleGame:${FD.line}`)
        },
        children: [(0, fD.jsx)(iJ, {
          roomy: !0,
          children: FD.explosives.map(((DD, sD) => {
            const [UD, xD, dD, uD, pD] = DD;
            return (0, fD.jsxs)(mJ, {
              icon: (0, fD.jsx)(VJ, {
                item: UD
              }),
              name: kD(`greenvilleGame:${xD}`),
              selected: sD === FD.selected,
              locked: uD > FD.level,
              className: yD()("GreenvilleDepotCrate", {
                Picked: sD === FD.picked
              }),
              onSelect: () => {
                JD.select(sD)
              },
              children: [(0, fD.jsx)(MJ, {
                line: DD,
                picked: sD === FD.picked,
                level: FD.level
              }), (0, fD.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: kD("greenvilleGame:demolitionDepotMaxLive", {
                  count: pD
                })
              }), (0, fD.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: kD(`greenvilleGame:${dD}`)
              })]
            }, UD)
          }))
        }), (0, fD.jsx)(NJ, {
          view: FD,
          controller: JD
        })]
      })
    }
    const RJ = "greenvilleGarageView",
      HJ = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class oJ extends GJ {
      constructor(DD, JD, FD) {
        super(HJ, DD, JD), this.picks = void 0, this.select = DD => {
          this.set({
            ...this.getView(),
            selected: DD
          })
        }, this.pe = DD => {
          DD !== this.picks.getLastPending() && (this.picks.push(DD), this.set({
            ...this.getView(),
            out: DD,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const DD = this.getView();
          DD.open && this.set({
            ...DD,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new rJ(null, FD, this.onAnswersTimedOut)
      }
      mj(DD) {
        if ("open" === DD[0]) {
          var JD;
          const FD = DD[3];
          null !== FD && this.picks.takeAnswer(FD, DD[2]);
          const kD = this.getView();
          if (null !== FD && !kD.open) return;
          this.picks.confirm(DD[2]);
          const sD = DD[1],
            UD = this.picks.getLatest(),
            xD = !kD.open;
          this.show({
            open: !0,
            cars: sD,
            out: UD,
            awaiting: !this.picks.isEmpty(),
            selected: xD ? null !== (JD = null !== UD && void 0 !== UD ? UD : sD[0]) && void 0 !== JD ? JD : null : kD.selected,
            line: xD ? "dealershipGarageIntro" : kD.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function gJ() {
      const {
        t: DD
      } = (0, mD.I)();
      return (0, fD.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: DD("greenvilleGame:dealershipGarageOut")
      })
    }

    function vJ(DD) {
      let {
        car: JD,
        out: FD,
        awaiting: kD,
        controller: sD
      } = DD;
      const {
        t: UD
      } = (0, mD.I)();
      return (0, fD.jsx)(KJ, {
        icon: (0, fD.jsx)(VJ, {
          item: JD
        }),
        name: (0, fD.jsx)(ZJ, {
          item: JD
        }),
        children: (0, fD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [FD && (0, fD.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: UD("greenvilleGame:dealershipGarageOut")
          }), (0, fD.jsx)(nJ.h, {
            disabled: FD && kD,
            onClick: () => {
              sD.pe(JD)
            },
            children: UD(FD ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function PJ(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, BD.i)(RJ, JD.getView()),
        {
          t: kD
        } = (0, mD.I)(),
        sD = 0 === FD.cars.length;
      return (0, fD.jsxs)(bJ, {
        open: FD.open,
        onDismiss: JD.dismiss,
        title: kD("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: kD("greenvilleGame:dealershipDelName"),
          line: kD(sD ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${FD.line}`)
        },
        children: [!sD && (0, fD.jsx)(iJ, {
          roomy: !0,
          children: FD.cars.map((DD => {
            const kD = DD === FD.out;
            return (0, fD.jsx)(mJ, {
              icon: (0, fD.jsx)(VJ, {
                item: DD
              }),
              name: (0, fD.jsx)(ZJ, {
                item: DD
              }),
              selected: DD === FD.selected,
              className: yD()("GreenvilleGarageBay", {
                Out: kD
              }),
              onSelect: () => {
                JD.select(DD)
              },
              children: kD && (0, fD.jsx)(gJ, {})
            }, DD)
          }))
        }), null !== FD.selected && (0, fD.jsx)(vJ, {
          car: FD.selected,
          out: FD.selected === FD.out,
          awaiting: FD.awaiting,
          controller: JD
        })]
      })
    }
    const lJ = {
        kind: "intro"
      },
      OJ = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: lJ
      };

    function QJ(DD) {
      let [JD, FD, kD, sD, UD, xD] = DD;
      return {
        slot: JD,
        titleKey: FD,
        items: kD,
        exp: sD,
        gold: UD,
        Ix: xD,
        ready: kD.every((DD => {
          let [, JD, FD] = DD;
          return FD >= JD
        }))
      }
    }

    function XJ(DD, JD) {
      return "sell" === JD.action ? function(DD, JD) {
        const FD = DD.sellLines.map((DD => {
          const [FD, , kD] = DD;
          return null !== JD && JD !== FD ? DD : [FD, 0, kD]
        }));
        return {
          ...DD,
          sellLines: FD
        }
      }(DD, JD.item) : "accept" === JD.action ? function(DD, JD) {
        var FD;
        const kD = DD.orders[JD];
        return {
          ...DD,
          tracked: null !== (FD = DD.tracked) && void 0 !== FD ? FD : JD,
          orders: DD.orders.map((DD => DD === kD ? {
            ...DD,
            Ix: !0
          } : DD)),
          sellLines: DD.sellLines.map((DD => {
            const [JD, FD, sD] = DD, UD = kD.items.find((DD => {
              let [FD] = DD;
              return FD === JD
            }));
            return void 0 === UD ? DD : [JD, Math.max(0, FD - UD[1]), sD]
          }))
        }
      }(DD, JD.slot) : "track" === JD.action ? {
        ...DD,
        tracked: JD.slot
      } : {
        ...DD,
        delivering: [...DD.delivering, JD.slot]
      }
    }
    const wJ = "greenvilleLumberMillView",
      WJ = "greenvilleLumberTrackerView";
    class AJ extends GJ {
      constructor(DD, JD, FD, kD) {
        super(OJ, DD, FD), this.publishTracker = JD, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = lJ, this.selectTab = DD => {
          this.tab = DD, this.set({
            ...this.getView(),
            tab: DD
          })
        }, this.selectOrder = DD => {
          this.selectedSlot = DD, this.set({
            ...this.getView(),
            selectedSlot: DD
          })
        }, this.selectWood = DD => {
          this.selectedWood = DD, this.set({
            ...this.getView(),
            selectedWood: DD
          })
        }, this.accept = DD => {
          this.findOrder(DD).Ix || this.queue({
            action: "accept",
            slot: DD
          })
        }, this.track = DD => {
          this.getView().tracked !== DD && this.findOrder(DD).Ix && this.queue({
            action: "track",
            slot: DD
          })
        }, this.deliver = DD => {
          const JD = this.findOrder(DD);
          JD.Ix && JD.ready && !this.getView().delivering.includes(DD) && this.queue({
            action: "deliver",
            slot: DD
          })
        }, this.sell = DD => {
          this.getView().sellLines.some((JD => {
            let [FD, kD] = JD;
            return kD > 0 && (null === DD || DD === FD)
          })) && this.queue({
            action: "sell",
            item: DD
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new hJ(((DD, JD) => {
          kD(function(DD, JD) {
            return "sell" === DD.action ? {
              lumberAction: "sell",
              lumberSellItem: DD.item,
              greenvilleLumberRequestId: JD
            } : {
              lumberAction: DD.action,
              lumberSlot: DD.slot,
              greenvilleLumberRequestId: JD
            }
          }(DD, JD))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      mj(DD) {
        if ("open" === DD[0]) {
          const FD = DD[5],
            kD = null === FD ? null : this.commands.takeAnswer(FD),
            sD = !this.getView().open;
          if (null !== FD && sD) return;
          if (sD) this.onReopened(DD);
          else if (null !== kD) {
            var JD;
            this.line = null !== (JD = function(DD, JD, FD) {
              if ("deliver" === DD.action) {
                const [, kD] = JD[1][DD.slot];
                return FD[1][DD.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: kD
                }
              }
              if ("sell" !== DD.action) return null;
              let kD = 0;
              return JD[3].forEach(((JD, sD) => {
                let [UD, xD] = JD;
                null !== DD.item && DD.item !== UD || (kD += Math.max(0, xD - FD[3][sD][1]))
              })), kD > 0 ? {
                kind: "bought",
                count: kD
              } : null
            }(kD, this.board, DD)) && void 0 !== JD ? JD : this.line
          }
          this.board = DD, this.show(this.getBoardView())
        } else "close" === DD[0] ? this.close() : (this.tracker = null === DD[1] ? null : QJ(DD[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(DD) {
        return this.getView().orders.find((JD => JD.slot === DD))
      }
      onReopened(DD) {
        let [, JD, , FD] = DD;
        const kD = JD.map(QJ).find((DD => DD.Ix && DD.ready)),
          sD = FD.findIndex((DD => {
            let [, JD] = DD;
            return JD > 0
          }));
        void 0 === kD && -1 !== sD || (this.tab = "orders"), void 0 !== kD && (this.selectedSlot = kD.slot), -1 === sD || this.selectedWood < FD.length && FD[this.selectedWood][1] > 0 || (this.selectedWood = sD), this.line = lJ
      }
      getBoardView() {
        const [, DD, JD, FD, kD] = this.board;
        let sD = {
          open: !0,
          orders: DD.map(QJ),
          tracked: JD,
          sellLines: FD,
          level: kD,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const UD of this.commands.getPending()) sD = XJ(sD, UD);
        return sD
      }
      queue(DD) {
        this.commands.push(DD), this.set(this.getBoardView())
      }
    }
    var DF = FD(1761),
      JF = FD(2772);

    function FF(DD) {
      let {
        amount: JD,
        fullAmount: FD = JD,
        item: kD = UJ,
        held: sD,
        inTile: UD = !1,
        iconRef: xD
      } = DD;
      return (0, fD.jsx)(DF.f, {
        delayShow: 200,
        hoverOnly: UD,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, fD.jsx)(kF, {
          item: kD,
          amount: JD,
          held: sD
        }),
        children: (0, fD.jsxs)("span", {
          className: yD()("GreenvilleBoardChip", {
            Short: void 0 !== sD && sD < JD
          }),
          children: [(0, fD.jsx)("span", {
            ref: xD,
            className: "GreenvilleBoardChipIcon",
            children: (0, fD.jsx)(VJ, {
              item: kD
            })
          }), FD > JD && (0, fD.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: FD.toLocaleString()
          }), JD.toLocaleString()]
        })
      })
    }

    function kF(DD) {
      let {
        item: JD,
        amount: FD,
        held: kD
      } = DD;
      const {
        t: sD
      } = (0, mD.I)(), UD = (0, JF.h)("itemInfo", (DD => DD[JD]));
      return (0, fD.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, fD.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, fD.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, fD.jsx)(VJ, {
              item: JD
            })
          }), (0, fD.jsx)(ZJ, {
            item: JD,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === UD || void 0 === UD ? void 0 : UD.description) && (0, fD.jsx)(cJ.d, {
          text: UD.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== kD && (0, fD.jsxs)("div", {
          className: yD()("GreenvilleChipTooltipHeld", {
            Short: kD < FD
          }),
          children: [(0, fD.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: sD("greenvilleGame:boardYouHave")
          }), (0, fD.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: kD.toLocaleString()
            }), ` / ${FD.toLocaleString()}`]
          }), (0, fD.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, fD.jsx)("span", {
              style: {
                width: (FD > 0 ? 100 * Math.min(1, kD / FD) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function sF(DD) {
      let {
        children: JD
      } = DD;
      const FD = (0, sD.useRef)(null);
      (0, kJ.i)(sJ, FD);
      const kD = (0, kJ.l)(sJ, xJ());
      return (0, fD.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [JD, (0, fD.jsx)(FF, {
          amount: kD,
          iconRef: FD
        })]
      })
    }

    function UF(DD, JD, FD) {
      const kD = (0, sD.useRef)({
          slot: DD,
          Ix: JD
        }),
        UD = (0, sD.useRef)(-1 / 0);
      return (0, sD.useLayoutEffect)((() => {
        kD.current.slot === DD && kD.current.Ix && !JD && (UD.current = performance.now()), kD.current = {
          slot: DD,
          Ix: JD
        }
      }), [DD, JD]), () => {
        performance.now() - UD.current >= 500 && FD(DD)
      }
    }
    const xF = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function dF(DD, JD) {
      return DD.Ix ? DD.ready ? "Ready" : DD.slot === JD ? "Tracking" : "Accepted" : "New"
    }

    function uF(DD) {
      let {
        state: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)();
      return (0, fD.jsx)("span", {
        className: yD()("GreenvilleBoardBadge GreenvilleLumberState", JD, {
          Muted: "Accepted" === JD
        }),
        children: FD(`greenvilleGame:${xF[JD]}`)
      })
    }

    function pF(DD) {
      let {
        order: JD
      } = DD;
      return (0, fD.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: JD.items.map((DD => {
          let [JD, FD, kD] = DD;
          const sD = kD >= FD;
          return (0, fD.jsxs)("span", {
            className: yD()("GreenvilleLumberNeed", {
              Met: sD
            }),
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, fD.jsx)(VJ, {
                item: JD
              })
            }), (0, fD.jsx)(ZJ, {
              item: JD,
              className: "GreenvilleLumberNeedName"
            }), (0, fD.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(kD, FD).toLocaleString(), "/", FD.toLocaleString()]
            }), (0, fD.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: sD && "\u2713"
            })]
          }, JD)
        }))
      })
    }

    function zF(DD) {
      let {
        order: JD,
        inTile: FD = !1
      } = DD;
      const {
        t: kD
      } = (0, mD.I)();
      return (0, fD.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, fD.jsx)(FF, {
          amount: JD.gold,
          inTile: FD
        }), (0, fD.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: kD("greenvilleGame:boardExpGain", {
            exp: JD.exp
          })
        })]
      })
    }

    function jF(DD) {
      let {
        view: JD,
        order: FD,
        controller: kD
      } = DD;
      const {
        t: sD
      } = (0, mD.I)(), {
        slot: UD,
        items: xD,
        Ix: dD,
        ready: uD
      } = FD, pD = UF(UD, dD, kD.accept), zD = xD.reduce(((DD, JD) => {
        let [, FD, kD] = JD;
        return DD + Math.max(0, FD - kD)
      }), 0);
      return (0, fD.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!dD && (0, fD.jsx)(nJ.h, {
          onClick: pD,
          children: sD("greenvilleGame:lumberBoardAccept")
        }), dD && (0, fD.jsx)(nJ.q, {
          disabled: !uD,
          loading: JD.delivering.includes(UD),
          onClick: () => {
            kD.deliver(UD)
          },
          children: sD("greenvilleGame:lumberBoardDeliver")
        }), dD && !uD && (0, fD.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: sD("greenvilleGame:lumberBoardDeliverMissing", {
            count: zD
          })
        }), dD && UD !== JD.tracked && (0, fD.jsx)(nJ.X, {
          onClick: () => {
            kD.track(UD)
          },
          children: sD("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function tF(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), sD = JD.orders[JD.selectedSlot], UD = dF(sD, JD.tracked), xD = sD.Ix && sD.slot === JD.tracked;
      return (0, fD.jsxs)(KJ, {
        icon: (0, fD.jsx)(VJ, {
          item: sD.items[0][0]
        }),
        name: kD(`greenvilleGame:${sD.titleKey}`),
        badges: (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsx)(uF, {
            state: UD
          }), xD && "Ready" === UD && (0, fD.jsx)(uF, {
            state: "Tracking"
          })]
        }),
        children: [(0, fD.jsx)(pF, {
          order: sD
        }), (0, fD.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:lumberBoardReward")
            }), (0, fD.jsx)("dd", {
              children: (0, fD.jsx)(zF, {
                order: sD
              })
            })]
          })
        }), (0, fD.jsx)(jF, {
          view: JD,
          order: sD,
          controller: FD
        })]
      })
    }

    function eF(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)();
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)(iJ, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: JD.orders.map((DD => {
            const sD = dF(DD, JD.tracked);
            return (0, fD.jsxs)(mJ, {
              icon: (0, fD.jsx)(VJ, {
                item: DD.items[0][0]
              }),
              name: kD(`greenvilleGame:${DD.titleKey}`),
              selected: DD.slot === JD.selectedSlot,
              className: yD()("GreenvilleLumberTicket", sD),
              onSelect: () => {
                FD.selectOrder(DD.slot)
              },
              children: [(0, fD.jsx)(uF, {
                state: sD
              }), (0, fD.jsx)(pF, {
                order: DD
              }), (0, fD.jsx)(zF, {
                order: DD,
                inTile: !0
              })]
            }, DD.slot)
          }))
        }), (0, fD.jsx)(tF, {
          view: JD,
          controller: FD
        })]
      })
    }

    function yF(DD) {
      let {
        item: JD
      } = DD;
      return (0, fD.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, fD.jsx)(VJ, {
          item: JD
        })
      })
    }

    function hF(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), [sD, UD, xD] = JD.sellLines[JD.selectedWood], dD = function(DD, JD) {
        let FD = 0,
          kD = 0;
        for (const sD of DD.orders)
          if (sD.Ix)
            for (const [DD, UD, xD] of sD.items) DD === JD && (FD += UD, kD = xD);
        return Math.min(FD, kD)
      }(JD, sD), uD = JD.sellLines.some((DD => {
        let [, JD] = DD;
        return JD > 0
      }));
      return (0, fD.jsxs)(KJ, {
        icon: (0, fD.jsx)(yF, {
          item: sD
        }),
        name: (0, fD.jsx)(ZJ, {
          item: sD
        }),
        badges: UD > 0 && (0, fD.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kD("greenvilleGame:lumberBoardSellHeld", {
            count: UD
          })
        }),
        children: [(0, fD.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:boardYouHave")
            }), (0, fD.jsx)("dd", {
              children: (dD + UD).toLocaleString()
            })]
          }), (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:lumberBoardSellKept")
            }), (0, fD.jsx)("dd", {
              children: dD.toLocaleString()
            })]
          }), (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:lumberBoardSellSpare")
            }), (0, fD.jsx)("dd", {
              className: yD()("GreenvilleLumberSpare", {
                None: 0 === UD
              }),
              children: UD.toLocaleString()
            })]
          }), (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:lumberBoardSellEach")
            }), (0, fD.jsx)("dd", {
              children: (0, fD.jsx)(FF, {
                amount: xD
              })
            })]
          })]
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, fD.jsxs)(nJ.q, {
            disabled: 0 === UD,
            onClick: () => {
              FD.sell(sD)
            },
            children: [UD > 0 && kD("greenvilleGame:lumberBoardSell", {
              count: UD
            }), 0 === UD && kD(dD > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, fD.jsx)(nJ.h, {
            disabled: !uD,
            onClick: () => {
              FD.sell(null)
            },
            children: kD("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function rF(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)();
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)(iJ, {
          className: "GreenvilleLumberWoodPile",
          children: JD.sellLines.map(((DD, sD) => {
            let [UD, xD, dD] = DD;
            return (0, fD.jsxs)(mJ, {
              icon: (0, fD.jsx)(yF, {
                item: UD
              }),
              name: (0, fD.jsx)(ZJ, {
                item: UD
              }),
              selected: sD === JD.selectedWood,
              className: yD()("GreenvilleLumberWood", {
                Spare: xD > 0
              }),
              onSelect: () => {
                FD.selectWood(sD)
              },
              children: [xD > 0 && (0, fD.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: kD("greenvilleGame:lumberBoardSellHeld", {
                  count: xD
                })
              }), (0, fD.jsx)(FF, {
                amount: dD,
                inTile: !0
              })]
            }, UD)
          }))
        }), (0, fD.jsx)(hF, {
          view: JD,
          controller: FD
        })]
      })
    }

    function GF(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, BD.i)(wJ, JD.getView()),
        {
          t: kD
        } = (0, mD.I)(),
        sD = function(DD) {
          const {
            t: JD
          } = (0, mD.I)();
          return "delivered" === DD.kind ? JD("greenvilleGame:lumberTimbertoothThanks", {
            order: JD(`greenvilleGame:${DD.titleKey}`)
          }) : "bought" === DD.kind ? JD("greenvilleGame:lumberTimbertoothBought", {
            count: DD.count
          }) : JD("greenvilleGame:lumberBoardIntro")
        }(FD.line);
      if (0 === FD.orders.length) return null;
      const UD = FD.orders.filter((DD => DD.Ix && DD.ready)).length,
        xD = FD.sellLines.reduce(((DD, JD) => {
          let [, FD] = JD;
          return DD + FD
        }), 0);
      return (0, fD.jsxs)(bJ, {
        open: FD.open,
        onDismiss: JD.dismiss,
        title: kD("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, fD.jsx)(sF, {
          children: (0, fD.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kD("greenvilleGame:lumberBoardLevel", {
              level: FD.level
            })
          })
        }),
        tabs: (0, fD.jsx)(TJ, {
          tabs: [{
            id: "orders",
            label: kD("greenvilleGame:lumberBoardOrders"),
            badge: UD > 0 && (0, fD.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: kD("greenvilleGame:lumberBoardReadyCount", {
                count: UD
              })
            })
          }, {
            id: "sell",
            label: kD("greenvilleGame:lumberBoardSellHeading"),
            badge: xD > 0 && (0, fD.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: kD("greenvilleGame:lumberBoardSellHeld", {
                count: xD
              })
            })
          }],
          selected: FD.tab,
          onSelect: JD.selectTab
        }),
        status: {
          speaker: kD("greenvilleGame:lumberTimbertoothName"),
          line: sD
        },
        children: ["orders" === FD.tab && (0, fD.jsx)(eF, {
          view: FD,
          controller: JD
        }), "sell" === FD.tab && (0, fD.jsx)(rF, {
          view: FD,
          controller: JD
        })]
      })
    }

    function BF(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(WJ, null);
      const {
        t: FD
      } = (0, mD.I)(), kD = JD.getTracker();
      return null === kD ? null : (0, fD.jsxs)(FJ.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, fD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FD(`greenvilleGame:${kD.titleKey}`)
        }), (0, fD.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: kD.items.map((DD => {
            let [JD, FD, kD] = DD;
            return (0, fD.jsxs)("li", {
              className: yD()("GreenvilleTrackerRow", {
                Done: kD >= FD
              }),
              children: [(0, fD.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, fD.jsx)(rD.c, {
                  itemName: JD,
                  amount: 0
                })
              }), (0, fD.jsx)(ZJ, {
                item: JD,
                className: "GreenvilleTrackerLabel"
              }), (0, fD.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(kD, FD), "/", FD]
              })]
            }, JD)
          }))
        }), kD.ready && (0, fD.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FD("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const LF = "greenvilleOreBuyerView",
      SF = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class fF extends GJ {
      constructor(DD, JD, FD) {
        super(SF, DD, JD), this.sales = void 0, this.serverLines = [], this.select = DD => {
          this.set({
            ...this.getView(),
            selected: DD
          })
        }, this.sell = DD => {
          this.getView().lines.some((JD => {
            let [FD, , , kD] = JD;
            return kD > 0 && (null === DD || DD === FD)
          })) && (this.sales.push(DD), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const DD = this.getView();
          DD.open && this.set({
            ...DD,
            lines: this.getLines()
          })
        }, this.sales = new hJ(FD, this.onAnswersTimedOut)
      }
      mj(DD) {
        if ("close" !== DD[0]) {
          const [, JD, FD] = DD, kD = "open" === DD[0] ? DD[3] : null;
          null !== kD && this.sales.takeAnswer(kD);
          const sD = this.getView();
          if ((null !== kD || "refresh" === DD[0]) && !sD.open) return;
          this.serverLines = JD;
          const UD = JD.findIndex((DD => DD[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: sD.open ? sD.selected : Math.max(0, UD),
            level: FD
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const DD = this.sales.getPending();
        return this.serverLines.map((JD => {
          const [FD, kD, sD, , UD] = JD;
          return DD.some((DD => null === DD || DD === FD)) ? [FD, kD, sD, 0, UD] : JD
        }))
      }
    }

    function nF(DD) {
      let {
        line: JD,
        level: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), [, , sD, UD, xD] = JD;
      return (0, fD.jsxs)(fD.Fragment, {
        children: [UD > 0 && (0, fD.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kD("greenvilleGame:oreBuyerHeld", {
            count: UD
          })
        }), sD > FD && (0, fD.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, fD.jsx)(fJ.e, {
            name: "lock"
          }), kD("greenvilleGame:boardLevelBadge", {
            level: sD
          })]
        }), sD <= FD && xD && (0, fD.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: kD("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function qF(DD) {
      let {
        line: JD
      } = DD;
      return (0, fD.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, fD.jsx)(VJ, {
          item: JD[0]
        })
      })
    }

    function IF(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), sD = JD.lines[JD.selected], [UD, xD, dD, uD, pD] = sD, zD = dD > JD.level, jD = JD.lines.some((DD => DD[3] > 0));
      return (0, fD.jsxs)(KJ, {
        icon: (0, fD.jsx)(qF, {
          line: sD
        }),
        name: (0, fD.jsx)(ZJ, {
          item: UD
        }),
        badges: (0, fD.jsx)(nF, {
          line: sD,
          level: JD.level
        }),
        children: [(0, fD.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:boardYouHave")
            }), (0, fD.jsx)("dd", {
              className: yD()("GreenvilleOreHeld", {
                None: 0 === uD
              }),
              children: uD.toLocaleString()
            })]
          }), (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:oreBuyerPriceEach")
            }), (0, fD.jsx)("dd", {
              children: (0, fD.jsx)(FF, {
                amount: xD
              })
            })]
          })]
        }), pD && (0, fD.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kD("greenvilleGame:oreBuyerLegendary")
        }), zD && (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: kD("greenvilleGame:oreBuyerLocked", {
              level: dD
            })
          }), (0, fD.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: kD("greenvilleGame:oreBuyerTip")
          })]
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, fD.jsxs)(nJ.q, {
            disabled: 0 === uD,
            onClick: () => {
              FD.sell(UD)
            },
            children: [uD > 0 && kD("greenvilleGame:oreBuyerSell", {
              count: uD
            }), 0 === uD && kD("greenvilleGame:oreBuyerSellNone")]
          }), (0, fD.jsx)(nJ.h, {
            disabled: !jD,
            onClick: () => {
              FD.sell(null)
            },
            children: kD("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function cF(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, BD.i)(LF, JD.getView()),
        {
          t: kD
        } = (0, mD.I)();
      return 0 === FD.lines.length ? null : (0, fD.jsxs)(bJ, {
        open: FD.open,
        onDismiss: JD.dismiss,
        title: kD("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, fD.jsx)(sF, {
          children: (0, fD.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kD("greenvilleGame:oreBuyerLevel", {
              level: FD.level
            })
          })
        }),
        status: {
          speaker: kD("greenvilleGame:oreBuyerName"),
          line: kD("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, fD.jsx)(iJ, {
          roomy: !0,
          children: FD.lines.map(((DD, kD) => {
            const [sD, UD, xD, dD, uD] = DD;
            return (0, fD.jsxs)(mJ, {
              icon: (0, fD.jsx)(qF, {
                line: DD
              }),
              name: (0, fD.jsx)(ZJ, {
                item: sD
              }),
              selected: kD === FD.selected,
              locked: xD > FD.level && 0 === dD,
              className: yD()("GreenvilleOreTile", {
                Legendary: uD
              }),
              onSelect: () => {
                JD.select(kD)
              },
              children: [(0, fD.jsx)(nF, {
                line: DD,
                level: FD.level
              }), (0, fD.jsx)(FF, {
                amount: UD,
                inTile: !0
              })]
            }, sD)
          }))
        }), (0, fD.jsx)(IF, {
          view: FD,
          controller: JD
        })]
      })
    }
    const CF = {
      kind: "greet"
    };

    function ZF(DD) {
      return DD.every((DD => {
        let [, , JD, FD] = DD;
        return FD >= JD
      }))
    }

    function VF(DD) {
      let [JD, FD, kD, sD, UD, xD] = DD;
      return {
        slot: JD,
        nameKey: FD,
        needs: kD,
        exp: sD,
        gold: UD,
        Ix: xD,
        ready: ZF(kD)
      }
    }

    function bF(DD, JD) {
      let [, , FD, kD] = DD;
      return JD ? FD : FD - kD
    }

    function TF(DD, JD) {
      let [FD, kD] = DD;
      return FD === JD.item && null !== kD === JD.golden
    }

    function iF(DD, JD) {
      return (JD.golden ? DD.goldenLines : DD.sellLines).find((DD => TF(DD, JD)))
    }

    function mF(DD, JD) {
      return "sell" === JD.action ? YF(function(DD, JD, FD) {
        const kD = DD => {
          if (null !== JD && !TF(DD, JD)) return DD;
          const [kD, sD, UD, xD, dD] = DD;
          return [kD, sD, UD - bF(DD, FD), FD ? 0 : xD, dD]
        };
        return {
          ...DD,
          sellLines: DD.sellLines.map(kD),
          goldenLines: KF(DD.goldenLines.map(kD))
        }
      }(DD, JD.kind, JD.all)) : "accept" === JD.action ? function(DD, JD) {
        var FD;
        const {
          needs: kD
        } = DD.orders[JD], sD = DD => {
          const [JD, FD, sD, UD, xD] = DD, dD = EF(kD, DD);
          return dD ? [JD, FD, sD, Math.min(sD, UD + dD[2]), xD] : DD
        };
        return {
          ...DD,
          tracked: null !== (FD = DD.tracked) && void 0 !== FD ? FD : JD,
          orders: DD.orders.map((DD => DD.slot === JD ? {
            ...DD,
            Ix: !0
          } : DD)),
          sellLines: DD.sellLines.map(sD),
          goldenLines: DD.goldenLines.map(sD)
        }
      }(DD, JD.slot) : "track" === JD.action ? {
        ...DD,
        tracked: JD.slot
      } : YF(function(DD, JD) {
        const {
          needs: FD
        } = DD.orders[JD], kD = DD => {
          const [JD, kD, sD, UD, xD] = DD, dD = EF(FD, DD);
          return dD ? [JD, kD, sD - dD[2], UD - dD[2], xD] : DD
        };
        return {
          ...DD,
          sellLines: DD.sellLines.map(kD),
          goldenLines: KF(DD.goldenLines.map(kD)),
          delivering: [...DD.delivering, JD]
        }
      }(DD, JD.slot))
    }

    function KF(DD) {
      return DD.filter((DD => {
        let [, , JD] = DD;
        return JD > 0
      }))
    }

    function EF(DD, JD) {
      let [FD, kD] = JD;
      return DD.find((DD => {
        let [JD, sD] = DD;
        return JD === FD && sD === kD
      }))
    }

    function YF(DD) {
      const JD = (JD, FD) => {
          const kD = (null === FD ? DD.sellLines : DD.goldenLines).find((DD => {
            let [FD] = DD;
            return FD === JD
          }));
          return kD ? kD[2] : 0
        },
        FD = DD.orders.map((FD => {
          if (DD.delivering.includes(FD.slot)) return FD;
          const kD = FD.needs.map((DD => {
            let [FD, kD, sD] = DD;
            return [FD, kD, sD, JD(FD, kD)]
          }));
          return {
            ...FD,
            needs: kD,
            ready: ZF(kD)
          }
        }));
      return {
        ...DD,
        orders: FD
      }
    }

    function MF(DD) {
      let [, , , JD, FD] = DD;
      return [...JD, ...FD].reduce(((DD, JD) => {
        let [, , FD] = JD;
        return DD + FD
      }), 0)
    }
    const NF = "greenvilleFarmBoardView",
      aF = "greenvilleFarmTrackerView",
      RF = {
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
        line: CF
      };
    class HF extends GJ {
      constructor(DD, JD, FD, kD) {
        super(RF, DD, FD), this.publishTracker = JD, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = CF, this.selectTab = DD => {
          this.tab = DD, this.set(this.getBoardView())
        }, this.selectOrder = DD => {
          this.selectedOrder = DD, this.set(this.getBoardView())
        }, this.selectProduce = DD => {
          this.selectedProduce = DD, this.set(this.getBoardView())
        }, this.accept = DD => {
          this.getView().orders[DD].Ix || this.queue({
            action: "accept",
            slot: DD
          })
        }, this.track = DD => {
          const JD = this.getView();
          JD.tracked !== DD && JD.orders[DD].Ix && this.queue({
            action: "track",
            slot: DD
          })
        }, this.deliver = DD => {
          const JD = this.getView(),
            FD = JD.orders[DD];
          FD.Ix && FD.ready && !JD.delivering.includes(DD) && this.queue({
            action: "deliver",
            slot: DD
          })
        }, this.sell = (DD, JD) => {
          this.queueSale({
            item: DD,
            golden: JD
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new hJ(((DD, JD) => {
          kD(function(DD, JD) {
            return "sell" !== DD.action ? {
              farmAction: DD.action,
              farmSlot: DD.slot,
              greenvilleFarmRequestId: JD
            } : DD.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: JD
            } : null === DD.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: JD
            } : {
              farmAction: DD.kind.golden ? "sellGolden" : "sell",
              farmSellItem: DD.kind.item,
              greenvilleFarmRequestId: JD
            }
          }(DD, JD))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      mj(DD) {
        if ("open" === DD[0]) {
          const FD = DD[7],
            kD = null === FD ? null : this.commands.takeAnswer(FD),
            sD = !this.getView().open;
          if (null !== FD && sD) return;
          const UD = this.board;
          if (this.board = DD, sD) this.onReopened();
          else if (null !== kD) {
            var JD;
            this.line = null !== (JD = function(DD, JD, FD) {
              const kD = FD[6] - JD[6];
              if (kD <= 0) return null;
              if ("deliver" === DD.action) return {
                kind: "delivered",
                nameKey: JD[1][DD.slot][1],
                gold: kD
              };
              const sD = MF(JD) - MF(FD);
              return "sell" === DD.action && sD > 0 ? {
                kind: "sold",
                count: sD,
                gold: kD
              } : null
            }(kD, UD, DD)) && void 0 !== JD ? JD : this.line
          }
          this.show(this.settleView())
        } else "close" === DD[0] ? this.close() : (this.tracker = null === DD[1] ? null : VF(DD[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = CF;
        const DD = this.toView(this.board).orders.find((DD => DD.Ix && DD.ready));
        DD && (this.tab = "orders", this.selectedOrder = DD.slot)
      }
      queueSale(DD, JD) {
        const {
          sellLines: FD,
          goldenLines: kD
        } = this.getView();
        [...FD, ...kD].some((FD => bF(FD, JD) > 0 && (null === DD || TF(FD, DD)))) && this.queue({
          action: "sell",
          kind: DD,
          all: JD
        })
      }
      toView(DD) {
        let [, JD, FD, kD, sD, UD] = DD;
        return {
          open: !0,
          orders: JD.map(VF),
          tracked: FD,
          sellLines: kD,
          goldenLines: sD,
          level: UD,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let DD = this.toView(this.board);
        for (const JD of this.commands.getPending()) DD = mF(DD, JD);
        return {
          ...DD,
          selectedProduce: this.pickProduce(DD)
        }
      }
      settleView() {
        const DD = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = DD.selectedProduce), DD
      }
      pickProduce(DD) {
        var JD, FD;
        const kD = this.selectedProduce;
        if (kD && iF(DD, kD)) return kD;
        if (kD) return {
          item: kD.item,
          golden: !1
        };
        const [sD, UD] = null !== (JD = null !== (FD = DD.goldenLines[0]) && void 0 !== FD ? FD : DD.sellLines.find((DD => {
          let [, , JD] = DD;
          return JD > 0
        }))) && void 0 !== JD ? JD : DD.sellLines[0];
        return {
          item: sD,
          golden: null !== UD
        }
      }
      queue(DD) {
        this.commands.push(DD), this.set(this.getBoardView())
      }
    }
    var oF = FD(1884);

    function gF() {
      const DD = (0, sD.useRef)(null);
      return (0, oF.b)(DD), (0, fD.jsx)("span", {
        ref: DD,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function vF(DD) {
      let {
        item: JD,
        golden: FD
      } = DD;
      return (0, fD.jsx)("span", {
        className: yD()("GreenvilleFarmProduce", {
          Golden: FD
        }),
        children: (0, fD.jsx)(VJ, {
          item: JD
        })
      })
    }

    function PF(DD) {
      let {
        item: JD,
        goldenNameKey: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)();
      return null !== FD ? (0, fD.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: kD(FD)
      }) : (0, fD.jsx)(ZJ, {
        item: JD
      })
    }
    const lF = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function OF(DD, JD) {
      return DD.Ix ? DD.ready ? "Ready" : JD ? "Tracking" : "Accepted" : "New"
    }

    function QF(DD) {
      return DD.needs.some((DD => {
        let [, JD] = DD;
        return null !== JD
      }))
    }

    function XF(DD) {
      let {
        order: JD
      } = DD;
      const [FD, kD] = JD.needs[0];
      return (0, fD.jsx)(vF, {
        item: FD,
        golden: null !== kD
      })
    }

    function wF(DD) {
      let {
        state: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)();
      return (0, fD.jsx)("span", {
        className: yD()("GreenvilleBoardBadge GreenvilleFarmState", JD),
        children: FD(lF[JD])
      })
    }

    function WF(DD) {
      let {
        needs: JD
      } = DD;
      return (0, fD.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: JD.map((DD => {
          let [JD, FD, kD, sD] = DD;
          const UD = sD >= kD;
          return (0, fD.jsxs)("span", {
            className: yD()("GreenvilleFarmNeed", {
              Met: UD,
              Golden: null !== FD
            }),
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, fD.jsx)(vF, {
                item: JD,
                golden: null !== FD
              })
            }), (0, fD.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, fD.jsx)(PF, {
                item: JD,
                goldenNameKey: FD
              })
            }), (0, fD.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [UD && "\u2713 ", Math.min(sD, kD), "/", kD]
            })]
          }, `${JD}|${FD}`)
        }))
      })
    }

    function AF(DD) {
      let {
        order: JD,
        inTile: FD = !1
      } = DD;
      const {
        t: kD
      } = (0, mD.I)();
      return (0, fD.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, fD.jsx)(FF, {
          amount: JD.gold,
          inTile: FD
        }), (0, fD.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: kD("greenvilleGame:boardExpGain", {
            exp: JD.exp
          })
        })]
      })
    }

    function Dk(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), sD = JD.orders[JD.selectedOrder], {
        slot: UD,
        nameKey: xD,
        needs: dD,
        Ix: uD,
        ready: pD
      } = sD, zD = UD === JD.tracked, jD = UF(UD, uD, FD.accept), tD = dD.reduce(((DD, JD) => {
        let [, , FD, kD] = JD;
        return DD + Math.max(0, FD - kD)
      }), 0);
      return (0, fD.jsxs)(KJ, {
        icon: (0, fD.jsx)(XF, {
          order: sD
        }),
        name: kD(xD),
        badges: (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsx)(wF, {
            state: OF(sD, zD)
          }), QF(sD) && (0, fD.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: kD("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, fD.jsx)(WF, {
          needs: dD
        }), (0, fD.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:farmBoardReward")
            }), (0, fD.jsx)("dd", {
              children: (0, fD.jsx)(AF, {
                order: sD
              })
            })]
          })
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!uD && (0, fD.jsx)(nJ.h, {
            onClick: jD,
            children: kD("greenvilleGame:farmOrderAccept")
          }), uD && zD && (0, fD.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, fD.jsx)(fJ.e, {
              name: "crosshairs"
            }), kD("greenvilleGame:farmOrderTracking")]
          }), uD && !zD && (0, fD.jsx)(nJ.X, {
            onClick: () => {
              FD.track(UD)
            },
            children: kD("greenvilleGame:farmOrderTrack")
          }), uD && (0, fD.jsx)(nJ.q, {
            disabled: !pD,
            loading: JD.delivering.includes(UD),
            onClick: () => {
              FD.deliver(UD)
            },
            children: kD("greenvilleGame:farmOrderDeliver")
          }), uD && !pD && (0, fD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kD("greenvilleGame:farmBoardMissing", {
              count: tD
            })
          })]
        })]
      })
    }

    function Jk(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)();
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)(iJ, {
          roomy: !0,
          children: JD.orders.map((DD => (0, fD.jsxs)(mJ, {
            icon: (0, fD.jsx)(XF, {
              order: DD
            }),
            name: kD(DD.nameKey),
            selected: DD.slot === JD.selectedOrder,
            className: yD()("GreenvilleFarmBasket", {
              WantsGolden: QF(DD)
            }),
            onSelect: () => {
              FD.selectOrder(DD.slot)
            },
            children: [(0, fD.jsx)(wF, {
              state: OF(DD, DD.slot === JD.tracked)
            }), (0, fD.jsx)(WF, {
              needs: DD.needs
            }), (0, fD.jsx)(AF, {
              order: DD,
              inTile: !0
            })]
          }, DD.slot)))
        }), (0, fD.jsx)(Dk, {
          view: JD,
          controller: FD
        })]
      })
    }

    function Fk(DD) {
      let {
        line: JD,
        selected: FD,
        onSelect: kD
      } = DD;
      const [sD, UD, xD, , dD] = JD, uD = null !== UD;
      return (0, fD.jsxs)(mJ, {
        icon: (0, fD.jsx)(vF, {
          item: sD,
          golden: uD
        }),
        name: (0, fD.jsx)(PF, {
          item: sD,
          goldenNameKey: UD
        }),
        selected: FD,
        className: yD()("GreenvilleFarmCrate", {
          Golden: uD,
          Empty: 0 === xD
        }),
        onSelect: kD,
        children: [uD && (0, fD.jsx)(gF, {}), xD > 0 && (0, fD.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", xD]
        }), (0, fD.jsx)(FF, {
          amount: dD,
          inTile: !0
        })]
      })
    }

    function kk(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), sD = [...JD.sellLines, ...JD.goldenLines], UD = sD.some((DD => bF(DD, !1) > 0)), xD = sD.some((DD => bF(DD, !0) > 0));
      return (0, fD.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, fD.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: kD("greenvilleGame:farmBoardPrices")
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, fD.jsx)(nJ.h, {
            disabled: !UD,
            onClick: FD.sellSpare,
            children: kD("greenvilleGame:farmStallSellSurplus")
          }), (0, fD.jsx)(nJ.S, {
            disabled: !xD,
            onClick: FD.sellAll,
            children: kD("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function sk(DD) {
      let {
        line: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), [sD, UD, xD, dD, uD] = JD, pD = null !== UD, zD = bF(JD, !1);
      return (0, fD.jsxs)(KJ, {
        icon: (0, fD.jsx)(vF, {
          item: sD,
          golden: pD
        }),
        name: (0, fD.jsx)(PF, {
          item: sD,
          goldenNameKey: UD
        }),
        badges: pD && (0, fD.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: kD("greenvilleGame:farmBoardGolden")
        }),
        children: [pD && (0, fD.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kD("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, fD.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:boardYouHave")
            }), (0, fD.jsx)("dd", {
              children: xD
            })]
          }), dD > 0 && (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:farmBoardKept")
            }), (0, fD.jsx)("dd", {
              children: dD
            })]
          }), (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:farmBoardSpare")
            }), (0, fD.jsx)("dd", {
              children: zD
            })]
          }), (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: kD("greenvilleGame:farmBoardPriceEach")
            }), (0, fD.jsx)("dd", {
              children: (0, fD.jsx)(FF, {
                amount: uD
              })
            })]
          })]
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [zD > 0 && (0, fD.jsx)(nJ.q, {
            onClick: () => {
              FD.sell(sD, pD)
            },
            children: kD("greenvilleGame:farmBoardSell", {
              count: zD
            })
          }), 0 === xD && (0, fD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kD("greenvilleGame:farmStallNothing")
          }), xD > 0 && 0 === zD && (0, fD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kD("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Uk(DD) {
      let {
        view: JD,
        produce: FD,
        controller: kD
      } = DD;
      const {
        t: sD
      } = (0, mD.I)(), UD = DD => {
        const [JD, sD] = DD;
        return (0, fD.jsx)(Fk, {
          line: DD,
          selected: TF(DD, FD),
          onSelect: () => {
            kD.selectProduce({
              item: JD,
              golden: null !== sD
            })
          }
        }, `${JD}|${null!==sD}`)
      };
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsxs)(iJ, {
          children: [(0, fD.jsx)(kk, {
            view: JD,
            controller: kD
          }), JD.goldenLines.length > 0 && (0, fD.jsxs)(fD.Fragment, {
            children: [(0, fD.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: sD("greenvilleGame:farmBoardGoldenCrops")
            }), JD.goldenLines.map(UD), (0, fD.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), JD.sellLines.map(UD)]
        }), (0, fD.jsx)(sk, {
          line: iF(JD, FD),
          controller: kD
        })]
      })
    }

    function xk(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, BD.i)(NF, JD.getView()),
        {
          t: kD
        } = (0, mD.I)(),
        sD = function(DD) {
          const {
            t: JD
          } = (0, mD.I)();
          return "delivered" === DD.kind ? JD("greenvilleGame:tillieDelivered", {
            order: JD(DD.nameKey),
            gold: DD.gold
          }) : "sold" === DD.kind ? JD("greenvilleGame:tillieSold", {
            count: DD.count,
            gold: DD.gold
          }) : JD("greenvilleGame:tillieGreet")
        }(FD.line),
        UD = FD.selectedProduce;
      if (null === UD) return null;
      const xD = function(DD) {
        return DD.orders.filter((DD => DD.Ix && DD.ready)).length
      }(FD);
      return (0, fD.jsxs)(bJ, {
        open: FD.open,
        onDismiss: JD.dismiss,
        title: kD("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, fD.jsx)(sF, {
          children: (0, fD.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kD("greenvilleGame:farmBoardLevel", {
              level: FD.level
            })
          })
        }),
        tabs: (0, fD.jsx)(TJ, {
          tabs: [{
            id: "orders",
            label: kD("greenvilleGame:farmBoardOrdersTab"),
            badge: xD > 0 && (0, fD.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: kD("greenvilleGame:farmBoardReadyCount", {
                count: xD
              })
            })
          }, {
            id: "stall",
            label: kD("greenvilleGame:farmBoardStallTab")
          }],
          selected: FD.tab,
          onSelect: JD.selectTab
        }),
        status: {
          speaker: kD("greenvilleGame:farmTillieName"),
          line: sD
        },
        children: ["orders" === FD.tab && (0, fD.jsx)(Jk, {
          view: FD,
          controller: JD
        }), "stall" === FD.tab && (0, fD.jsx)(Uk, {
          view: FD,
          produce: UD,
          controller: JD
        })]
      })
    }
    var dk = FD(66435);

    function uk(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(aF, null);
      const {
        t: FD
      } = (0, mD.I)(), kD = JD.getTracker();
      return null === kD ? null : (0, fD.jsxs)(FJ.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, fD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FD(kD.nameKey)
        }), (0, fD.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: kD.needs.map((DD => {
            let [JD, kD, sD, UD] = DD;
            return (0, fD.jsxs)("li", {
              className: yD()("GreenvilleTrackerRow", {
                Done: UD >= sD,
                Golden: null !== kD
              }),
              children: [(0, fD.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, fD.jsx)(rD.c, {
                  itemName: JD,
                  amount: 0
                })
              }), (0, fD.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === kD ? (0, dk.c)(FD, JD) : FD(kD)
              }), (0, fD.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(UD, sD), "/", sD]
              })]
            }, `${JD}|${kD}`)
          }))
        }), kD.ready && (0, fD.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FD("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const pk = "greenvillePlaceView",
      zk = "greenvilleMoodView";
    class jk {
      constructor(DD, JD) {
        this.publishPlace = DD, this.publishMood = JD, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      mj(DD) {
        const JD = performance.now();
        switch (DD[0]) {
          case "hudMood": {
            const [, FD, kD, sD, UD, xD, dD] = DD;
            return this.mood = {
              energy: FD,
              earningsPercent: kD,
              breakEvenEnergy: sD,
              restedEndsAt: UD > 0 ? JD + UD : 0,
              adBoosted: xD,
              luckPercent: dD
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [JD, FD, kD] = DD;
            this.place = {
              kind: JD,
              place: FD,
              levels: kD
            };
            break
          }
          case "hudJob": {
            const [JD, FD, kD, sD, UD, xD, dD, uD, pD] = DD;
            this.place = {
              kind: JD,
              place: FD,
              job: kD,
              level: sD,
              expInto: UD,
              expNeeded: xD,
              status: null === dD ? null : tk(dD),
              next: null === uD ? null : {
                item: uD[0],
                nameKey: uD[1],
                level: uD[2]
              },
              stats: pD.map((DD => {
                let [JD, FD, kD, sD] = DD;
                return {
                  stat: JD,
                  value: FD,
                  max: kD,
                  boosted: sD
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [FD, kD, sD, UD, xD, dD, uD, pD, zD] = DD;
            this.place = {
              kind: FD,
              houseName: kD,
              ownerName: sD,
              isOwner: UD,
              visitorsAllowed: xD,
              pvp: dD,
              parkour: uD,
              runStartedAt: pD < 0 ? null : this.getRunStart(JD - pD),
              bestTimes: zD.map((DD => {
                let [JD, FD] = DD;
                return {
                  playerName: JD,
                  seconds: FD
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [JD, FD, kD] = DD;
            this.place = {
              kind: JD,
              eliminations: FD,
              wins: kD
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(DD) {
        var JD;
        const FD = "hudHome" === (null === (JD = this.place) || void 0 === JD ? void 0 : JD.kind) ? this.place.runStartedAt : null;
        return null !== FD && Math.abs(FD - DD) < 500 ? FD : DD
      }
    }

    function tk(DD) {
      switch (DD[0]) {
        case "hudTier":
          return {
            kind: DD[0], tierKey: DD[1], locked: DD[2]
          };
        case "hudBay":
          return {
            kind: DD[0], materialKey: DD[1], objectKey: DD[2], percent: DD[3]
          };
        case "hudBayEmpty":
          return {
            kind: DD[0]
          };
        case "hudFarmTier":
          return {
            kind: DD[0], goldenPercent: DD[1]
          }
      }
    }
    var ek = FD(6152),
      yk = FD(1377),
      hk = FD(1127),
      rk = FD(41707),
      Gk = FD(1508),
      Bk = FD(870);
    const Lk = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"d":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Sk = Bk.g.cj,
      fk = 1e3 * Sk,
      nk = Sk,
      qk = nk + 2 * Sk,
      Ik = 4 * qk + nk;

    function ck(DD, JD, FD) {
      return JD >= DD.x0 && JD <= DD.x1 && FD >= DD.z0 && FD <= DD.z1
    }
    const Ck = Lk.d,
      Zk = Object.fromEntries(Object.entries(Lk.b).map((DD => {
        let [JD, {
          name: FD
        }] = DD;
        return [JD, FD]
      })));

    function Vk(DD, JD) {
      return [fk + nk + DD * qk, fk + nk + JD * qk]
    }

    function bk() {
      const DD = [];
      Ck.forEach(((JD, FD) => {
        JD.forEach(((JD, kD) => {
          if ("residential" !== JD.kind) return;
          const [sD, UD] = Vk(kD, FD);
          for (const [FD, xD, dD] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) DD.push({
            chunk: [sD / Sk + FD, 0, UD / Sk + xD],
            facing: dD,
            neighbourhood: JD.name
          })
        }))
      }));
      const JD = fk + Ik / 2,
        FD = DD => {
          let {
            chunk: FD
          } = DD;
          return Math.hypot(FD[0] * Sk + Sk / 2 - JD, FD[2] * Sk + Sk / 2 - JD)
        };
      return DD.sort(((DD, JD) => FD(DD) - FD(JD)))
    }
    const Tk = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      ik = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function mk(DD, JD) {
      switch (JD) {
        case "quarry":
          return Zk.quarry;
        case "demolitionYard":
          return Zk.industry;
        case "marketStreet":
          return Zk.market;
        case "farm":
          return Zk.farm;
        case "lumberMill":
          return Zk.lumberMill;
        case "supermarket":
          return DD("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return DD(`greenvilleGame:${JD}`)
      }
    }

    function Kk(DD) {
      let {
        controller: JD,
        children: FD
      } = DD;
      (0, BD.i)(pk, null);
      const [kD, UD] = (0, sD.useState)(null), [xD, dD] = (0, sD.useState)(null);
      (0, ek.r)(xD, ".RightElements"),
      function(DD) {
        const JD = (0, rk.e)(hD.r),
          FD = (0, hk.n)(yk.i);
        (0, sD.useLayoutEffect)((() => {
          if (!DD || null === JD || !FD) return;
          const kD = new ResizeObserver((() => {
            DD.style.setProperty("--greenville-top-bar-below", `${Math.ceil(JD-DD.getBoundingClientRect().top)}px`)
          }));
          return kD.observe(DD, {
            box: "border-box"
          }), () => {
            kD.disconnect(), DD.style.removeProperty("--greenville-top-bar-below")
          }
        }), [DD, JD, FD])
      }(kD);
      const uD = JD.getPlace(),
        pD = "hudTown" === (null === uD || void 0 === uD ? void 0 : uD.kind) ? uD : null;
      return (0, fD.jsx)(hD.c, {
        placement: "topRight",
        children: (0, fD.jsx)("div", {
          ref: UD,
          className: "GreenvilleHudColumn",
          children: (0, fD.jsxs)("div", {
            ref: dD,
            className: "GreenvilleHudColumnStack",
            children: [FD, pD && (0, fD.jsx)(Yk, {
              levels: pD.levels
            }), "hudJob" === (null === uD || void 0 === uD ? void 0 : uD.kind) && (0, fD.jsx)(Mk, {
              job: uD
            }), "hudHome" === (null === uD || void 0 === uD ? void 0 : uD.kind) && uD.bestTimes.length > 0 && (0, fD.jsx)(Nk, {
              home: uD
            }), "hudSpleef" === (null === uD || void 0 === uD ? void 0 : uD.kind) && (0, fD.jsx)(FJ.e, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, fD.jsx)(Ek, {
                rows: [
                  ["greenvilleGame:spleefEliminations", uD.eliminations],
                  ["greenvilleGame:spleefWins", uD.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Ek(DD) {
      let {
        rows: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)();
      return (0, fD.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: JD.map((DD => {
          let [JD, kD] = DD;
          return (0, fD.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FD(JD)
            }), (0, fD.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, DJ.f)(kD)
            })]
          }, JD)
        }))
      })
    }

    function Yk(DD) {
      let {
        levels: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)();
      return (0, fD.jsxs)(FJ.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, fD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FD("greenvilleGame:jobs")
        }), (0, fD.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: kD.map(((DD, kD) => {
            const sD = JD[kD],
              UD = FD(`greenvilleGame:${DD}`);
            return (0, fD.jsxs)("li", {
              className: yD()("GreenvilleJobsStripJob", {
                Max: sD >= 50
              }),
              "aria-label": FD("greenvilleGame:jobLevel", {
                job: UD,
                level: sD
              }),
              children: [(0, fD.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, fD.jsx)(rD.c, {
                  itemName: Tk[DD],
                  amount: 0
                })
              }), (0, fD.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: UD
              }), (0, fD.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: FD("greenvilleGame:levelShort", {
                  level: sD
                })
              })]
            }, DD)
          }))
        })]
      })
    }

    function Mk(DD) {
      let {
        job: {
          stats: JD,
          next: FD
        }
      } = DD;
      const {
        t: kD
      } = (0, mD.I)();
      return (0, fD.jsxs)(fD.Fragment, {
        children: [JD.length > 0 && (0, fD.jsx)(FJ.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, fD.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: JD.map((DD => {
              let {
                stat: JD,
                value: FD,
                max: sD,
                boosted: UD
              } = DD;
              return (0, fD.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, fD.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: kD(ik[JD])
                }), (0, fD.jsxs)("span", {
                  className: yD()("GreenvilleTrackerValue", {
                    Boosted: UD
                  }),
                  children: [(0, DJ.f)(FD), null !== sD && `/${(0,DJ.f)(sD)}`]
                })]
              }, JD)
            }))
          })
        }), null !== FD && (0, fD.jsxs)(FJ.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, fD.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: kD("greenvilleGame:nextUnlock")
          }), (0, fD.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, fD.jsx)(rD.c, {
                itemName: FD.item,
                amount: 0
              })
            }), (0, fD.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, fD.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: kD(FD.nameKey)
              }), (0, fD.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: kD("greenvilleGame:unlockAtLevel", {
                  level: FD.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Nk(DD) {
      let {
        home: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, mD.I)(), sD = (0, JF.l)("hiddenPlayerNames");
      return (0, fD.jsxs)(FJ.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, fD.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, fD.jsx)(fJ.e, {
            name: "trophy"
          }), FD("greenvilleGame:parkourBestTimes")]
        }), (0, fD.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: JD.bestTimes.slice(0, 3).map(((DD, JD) => {
            let {
              playerName: UD,
              seconds: xD
            } = DD;
            return (0, fD.jsxs)("li", {
              className: yD()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === JD
              }),
              children: [(0, fD.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: JD + 1
              }), (0, fD.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Gk.f)(UD, sD)
              }), (0, fD.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: FD("greenvilleGame:parkourTime", {
                  seconds: xD.toLocaleString(kD.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${JD}|${UD}`)
          }))
        })]
      })
    }
    const ak = "greenvilleLevelUpsView";
    class Rk {
      constructor(DD) {
        this.publishReveals = DD, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = DD => {
          var JD, FD;
          this.dispose(), this.heldAfterToken = null !== (JD = null === (FD = this.reveals[0]) || void 0 === FD ? void 0 : FD.token) && void 0 !== JD ? JD : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), DD)
        }, this.celebrate = (DD, JD) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: DD,
            gold: JD,
            token: ++this.token
          }])
        }, this.revealed = DD => {
          this.setReveals(this.reveals.filter((JD => JD.token !== DD)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((DD => DD.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      mj(DD) {
        const [JD, FD, kD] = DD;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: JD,
          level: FD,
          unlocks: kD.map((DD => {
            let [JD, FD, kD] = DD;
            return {
              item: JD,
              nameKey: FD,
              level: kD
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(DD) {
        this.reveals = DD, this.publishReveals(this.getReveals())
      }
    }
    const Hk = [{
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
      gk = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      vk = Array.from({
        length: 16
      }, ((DD, JD) => ({
        "--angle": 360 * JD / 16 + JD % 3 * 7 + "deg",
        "--distance": 5 + JD % 4 * 1.2 + "rem",
        "--delay": JD % 5 * 30 + "ms"
      })));

    function Pk(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(ak, null);
      const FD = JD.getReveals();
      return 0 === FD.length ? null : (0, bD.createPortal)((0, fD.jsx)(lk, {
        reveal: FD[0],
        onDone: JD.revealed
      }, FD[0].token), document.body)
    }

    function lk(DD) {
      let {
        reveal: JD,
        onDone: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), UD = (0, sD.useRef)(null), xD = "levelUp" === JD.kind ? JD.unlocks : [], dD = 0 === xD.length ? 2600 : 4200;
      return (0, sD.useLayoutEffect)((() => {
        const DD = document.querySelector(".GreenvilleTopBar");
        DD && UD.current.style.setProperty("--top-bar-bottom", `${DD.getBoundingClientRect().bottom}px`)
      }), []), (0, sD.useEffect)((() => {
        const DD = UD.current.animate(Hk, {
          duration: dD,
          fill: "both"
        });
        return DD.onfinish = () => {
          FD(JD.token)
        }, () => {
          DD.onfinish = null, DD.cancel()
        }
      }), [JD, dD, FD]), (0, fD.jsxs)("div", {
        ref: UD,
        className: yD()("GreenvilleLevelUpReveal", {
          Plain: 0 === xD.length
        }),
        style: {
          "--reveal-ms": `${dD}ms`,
          "--unlock-count": xD.length
        },
        role: "status",
        children: [xD.length > 0 && (0, fD.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, fD.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, fD.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, fD.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, fD.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: vk.map(((DD, JD) => (0, fD.jsx)("span", {
                style: DD
              }, JD)))
            }), (0, fD.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: xD.map((DD => (0, fD.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, fD.jsx)(rD.c, {
                  itemName: DD.item,
                  amount: 0
                })
              }, `${DD.level}|${DD.nameKey}`)))
            })]
          })
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === JD.kind && (0, fD.jsx)(Ok, {
            levelUp: JD
          }), "celebration" === JD.kind && (0, fD.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: kD(gk[JD.celebration], {
              gold: (0, DJ.f)(JD.gold)
            })
          })]
        })]
      })
    }

    function Ok(DD) {
      let {
        levelUp: {
          job: JD,
          level: FD,
          unlocks: kD
        }
      } = DD;
      const {
        t: sD
      } = (0, mD.I)(), UD = sD(`greenvilleGame:${JD}`);
      return (0, fD.jsxs)(fD.Fragment, {
        children: [kD.length > 0 && (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sD("greenvilleGame:levelUpUnlockHeading", {
              job: UD,
              level: 1 === kD.length ? kD[0].level : FD
            })
          }), (0, fD.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: kD.map((DD => (0, fD.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: sD(DD.nameKey)
            }, `${DD.level}|${DD.nameKey}`)))
          })]
        }), 0 === kD.length && (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sD("greenvilleGame:levelUpHeading")
          }), (0, fD.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: sD("greenvilleGame:jobLevel", {
              job: UD,
              level: FD
            })
          })]
        })]
      })
    }
    const Qk = "greenvilleMarketView";

    function Xk(DD) {
      return DD.map((DD => {
        let [JD, FD, kD, sD, UD, xD] = DD;
        return {
          key: `${JD}|${FD}|${kD}|${sD}|${UD}`,
          icon: JD,
          target: [FD, kD, sD],
          item: UD,
          label: xD
        }
      }))
    }

    function wk(DD, JD) {
      return JD > 0 ? DD + JD : 0
    }
    class Wk {
      constructor(DD) {
        this.zj = DD, this.view = null
      }
      getView() {
        return this.view
      }
      mj(DD) {
        const JD = performance.now();
        switch (DD[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [FD, kD, sD, UD, xD, dD] = DD;
            this.view = {
              job: {
                kind: FD,
                goods: kD,
                shelves: UD,
                speedyEndsAt: wk(JD, xD),
                onTimeEndsAt: wk(JD, dD)
              },
              waypoints: Xk(sD)
            };
            break
          }
          case "marketStock": {
            const [FD, kD, sD, UD, xD] = DD;
            this.view = {
              job: {
                kind: FD,
                goods: kD,
                shelves: [],
                speedyEndsAt: wk(JD, UD),
                onTimeEndsAt: wk(JD, xD)
              },
              waypoints: Xk(sD)
            };
            break
          }
          case "marketDeliver": {
            const [FD, kD, sD, UD, xD, dD] = DD;
            this.view = {
              job: {
                kind: FD,
                parcelsLeft: kD,
                delivered: sD,
                gold: UD,
                endsAt: JD + dD
              },
              waypoints: Xk(xD)
            };
            break
          }
        }
        this.zj(this.view)
      }
    }
    var Ak = FD(42142);
    const Ds = [{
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

    function Fs(DD) {
      var JD;
      let {
        controller: FD
      } = DD;
      (0, BD.i)(Qk, null);
      const kD = null === (JD = FD.getView()) || void 0 === JD ? void 0 : JD.job;
      return "marketDeliver" !== (null === kD || void 0 === kD ? void 0 : kD.kind) ? null : (0, fD.jsx)(hD.c, {
        placement: "topCentre",
        children: (0, fD.jsx)(ks, {
          endsAt: kD.endsAt,
          delivered: kD.delivered
        })
      })
    }

    function ks(DD) {
      let {
        endsAt: JD,
        delivered: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), UD = (0, Ak.f)(JD), xD = (0, sD.useRef)(null), dD = (0, sD.useRef)(null), uD = (0, sD.useRef)({
        endsAt: JD,
        delivered: FD
      }), [pD, jD] = (0, sD.useState)(null);
      return (0, sD.useLayoutEffect)((() => {
        const DD = FD > uD.current.delivered ? Math.round((JD - uD.current.endsAt) / 1e3) : 0;
        var kD;
        (uD.current = {
          endsAt: JD,
          delivered: FD
        }, DD <= 0) || (jD((JD => {
          var FD;
          return {
            seconds: DD,
            token: (null !== (FD = null === JD || void 0 === JD ? void 0 : JD.token) && void 0 !== FD ? FD : 0) + 1
          }
        })), (0, zD.b)() || (null === (kD = dD.current) || void 0 === kD || kD.cancel(), dD.current = xD.current.animate(Ds, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [JD, FD]), (0, sD.useEffect)((() => () => {
        var DD;
        null === (DD = dD.current) || void 0 === DD || DD.cancel()
      }), []), (0, fD.jsxs)("div", {
        className: yD()("GreenvilleMarketCountdown Market", {
          Urgent: UD < 10
        }),
        role: "timer",
        children: [(0, fD.jsx)("div", {
          ref: xD,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, Ak.b)(UD)
        }), null !== pD && (0, fD.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            jD(null)
          },
          children: kD("greenvilleGame:marketCountdownAdded", {
            seconds: pD.seconds
          })
        }, pD.token)]
      })
    }

    function ss(DD) {
      var JD;
      let {
        controller: FD
      } = DD;
      (0, BD.i)(Qk, null);
      const kD = null === (JD = FD.getView()) || void 0 === JD ? void 0 : JD.job;
      return kD ? (0, fD.jsxs)(FJ.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === kD.kind && (0, fD.jsx)(ds, {
          shift: kD
        }), "marketDeliver" !== kD.kind && (0, fD.jsx)(Us, {
          task: kD
        })]
      }) : null
    }

    function Us(DD) {
      let {
        task: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)(), kD = "marketPick" === JD.kind && JD.goods.every((DD => {
        let [, JD] = DD;
        return 0 === JD
      }));
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FD("marketPick" === JD.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, fD.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: JD.goods.map((DD => {
            let [JD, kD, sD] = DD;
            return (0, fD.jsxs)("li", {
              className: yD()("GreenvilleTrackerRow", {
                Done: 0 === kD
              }),
              children: [(0, fD.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, fD.jsx)(rD.c, {
                  itemName: JD,
                  amount: 0
                })
              }), (0, fD.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, dk.c)(FD, JD)
              }), (0, fD.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [sD - kD, "/", sD]
              })]
            }, JD)
          }))
        }), kD && (0, fD.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FD("greenvilleGame:marketPanelReturn")
        }), (0, fD.jsx)(xs, {
          speedyEndsAt: JD.speedyEndsAt,
          onTimeEndsAt: JD.onTimeEndsAt
        })]
      })
    }

    function xs(DD) {
      let {
        speedyEndsAt: JD,
        onTimeEndsAt: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), sD = (0, Ak.f)(JD), UD = (0, Ak.f)(FD);
      return sD > 0 ? (0, fD.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: kD("greenvilleGame:marketPanelSpeedy", {
          seconds: sD
        })
      }) : UD > 0 ? (0, fD.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: kD("greenvilleGame:marketPanelOnTime", {
          seconds: UD
        })
      }) : null
    }

    function ds(DD) {
      let {
        shift: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)();
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FD("greenvilleGame:marketPanelDeliveries")
        }), (0, fD.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, fD.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FD("greenvilleGame:marketPanelParcels")
            }), (0, fD.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: JD.parcelsLeft
            })]
          }), (0, fD.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FD("greenvilleGame:marketPanelDelivered")
            }), (0, fD.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: JD.delivered
            })]
          }), (0, fD.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FD("greenvilleGame:marketPanelEarned")
            }), (0, fD.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, fD.jsx)(rD.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, fD.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, DJ.f)(JD.gold)
            })]
          })]
        }), 0 === JD.parcelsLeft && (0, fD.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FD("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var us = FD(66286);
    const ps = [1, .8, .2],
      zs = .02,
      ts = [];
    class es {
      constructor(DD, JD) {
        this.api = DD, this.market = JD, this.shelves = ts, this.goods = new Map
      }
      frame() {
        var DD;
        const JD = null === (DD = this.market.getView()) || void 0 === DD ? void 0 : DD.job,
          FD = "marketPick" === (null === JD || void 0 === JD ? void 0 : JD.kind) ? JD.shelves : ts;
        if (FD !== this.shelves) {
          this.shelves = FD;
          for (const [DD, JD] of this.goods) {
            FD.some((JD => {
              let [FD] = JD;
              return FD === DD
            })) || (this.disposeMeshes(JD), this.goods.delete(DD))
          }
          for (const [DD, JD] of FD) this.goods.has(DD) || this.goods.set(DD, [this.buildMesh(JD, !1), this.buildMesh(JD, !0)])
        }
      }
      dispose() {
        for (const DD of this.goods.values()) this.disposeMeshes(DD);
        this.goods.clear(), this.shelves = ts
      }
      buildMesh(DD, JD) {
        const FD = [DD[0], DD[1], DD[2]],
          kD = [],
          sD = [];
        for (let UD = 0; UD < DD.length; UD += 6) {
          const xD = [DD[UD] - FD[0] - zs, DD[UD + 1] - FD[1] - zs, DD[UD + 2] - FD[2] - zs],
            dD = [DD[UD + 3] - FD[0] + zs, DD[UD + 4] - FD[1] + zs, DD[UD + 5] - FD[2] + zs],
            uD = [dD[0] - xD[0], dD[1] - xD[1], dD[2] - xD[2]],
            pD = [(xD[0] + dD[0]) / 2, (xD[1] + dD[1]) / 2, (xD[2] + dD[2]) / 2];
          JD ? (0, us.e)(kD, sD, pD, uD, .06) : (0, us.k)(kD, sD, pD, uD)
        }
        return this.api.createGameMesh({
          positions: kD,
          indices: sD
        }, {
          rgb: ps,
          alpha: JD ? .85 : .14
        }, FD)
      }
      disposeMeshes(DD) {
        for (const JD of DD) this.api.disposeGameMesh(JD)
      }
    }
    const ys = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      hs = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function rs(DD) {
      let {
        market: JD,
        markers: FD
      } = DD;
      (0, BD.i)(Qk, null);
      const kD = JD.getView();
      if (null === kD || void 0 === kD || !kD.waypoints.length) return null;
      const {
        job: sD,
        waypoints: UD
      } = kD, xD = "marketDeliver" === sD.kind ? [] : sD.goods;
      return (0, fD.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: UD.map((DD => {
          var JD, kD;
          return (0, fD.jsx)(Gs, {
            waypoint: DD,
            left: null !== (JD = null === (kD = xD.find((JD => {
              let [FD] = JD;
              return FD === DD.item
            }))) || void 0 === kD ? void 0 : kD[1]) && void 0 !== JD ? JD : null,
            bind: FD.waypoints.bindMarker(DD.key)
          }, DD.key)
        }))
      })
    }

    function Gs(DD) {
      let {
        waypoint: {
          icon: JD,
          item: FD,
          label: kD
        },
        left: sD,
        bind: UD
      } = DD;
      return (0, fD.jsxs)(Bs, {
        bind: UD,
        look: hs[JD],
        label: kD,
        children: [null !== FD && (0, fD.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, fD.jsx)(rD.c, {
            itemName: FD,
            amount: 0
          })
        }), null !== sD && (0, fD.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", sD]
        }), null === FD && (0, fD.jsx)(fJ.e, {
          name: ys[JD]
        })]
      })
    }

    function Bs(DD) {
      let {
        bind: JD,
        look: FD,
        label: kD,
        extra: sD,
        children: UD
      } = DD;
      return (0, fD.jsxs)("div", {
        ref: JD,
        className: yD()("GreenvilleMarketWaypoint", {
          House: "house" === FD,
          Shelf: "shelf" === FD
        }),
        children: ["house" === FD && (0, fD.jsx)(Ls, {}), (0, fD.jsx)(FJ.e, {
          level: "plain" === FD ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: UD
        }), sD, (0, fD.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== kD && (0, fD.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: kD
          }), (0, fD.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Ls() {
      const DD = (0, sD.useRef)(null);
      return (0, oF.b)(DD), (0, fD.jsx)("span", {
        ref: DD,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Ss = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class fs {
      constructor(DD) {
        this.market = DD, this.waypoints = new pD.b(Ss, "greenvilleGame:marketDistance")
      }
      frame(DD, JD) {
        this.waypoints.setRender(DD);
        const FD = this.market.getView();
        if (FD && this.waypoints.hasMarkers())
          for (const {
              key: kD,
              icon: sD,
              target: UD
            }
            of FD.waypoints) {
            const [DD, xD, dD] = UD;
            if (this.waypoints.update(kD, DD, xD + 1, dD, JD), "marketShelf" === sD && "marketPick" === FD.job.kind) {
              const FD = null !== JD && Math.hypot(DD - JD[0], dD - JD[2]) < 6;
              this.waypoints.toggleClass(kD, "Near", FD)
            }
          }
      }
    }
    const ns = "greenvilleMapView",
      qs = {
        open: !1
      };
    class Is extends GJ {
      constructor(DD, JD, FD) {
        super(qs, DD, JD), this.nav = FD, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(DD) {
        super.set(DD), this.nav.setFullMapOpen(DD.open)
      }
    }
    var cs = FD(66711),
      Cs = FD(66723);
    const Zs = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Vs(DD, JD) {
      return JD.map(((JD, FD) => {
        const kD = JD.lastIndexOf(" "),
          sD = JD.slice(kD + 1);
        let UD = Zs[sD];
        return void 0 === UD && (console.warn(`Greenville street "${JD}" has no suffix abbreviation`), UD = sD), {
          axis: DD,
          line: FD,
          name: JD,
          shortName: JD.slice(0, kD),
          suffix: UD
        }
      }))
    }
    const bs = {
        eastWest: Vs("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Vs("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Ts = {
        kind: "outside"
      };

    function is(DD, JD, FD) {
      return 100 * (DD + 1) + JD + (FD ? 1 : 0)
    }

    function ms(DD, JD, FD, kD) {
      return {
        x0: fk + DD,
        z0: fk + JD,
        x1: fk + DD + FD - 1,
        z1: fk + JD + kD - 1
      }
    }
    let Ks = null;

    function Es(DD, JD, FD, kD) {
      if (kD && "outside" !== kD.kind) {
        const {
          box: FD
        } = kD;
        if (!ck(FD, DD, JD) && ck({
            x0: FD.x0 - 2,
            z0: FD.z0 - 2,
            x1: FD.x1 + 2,
            z1: FD.z1 + 2
          }, DD, JD)) return kD
      }
      return function(DD, JD, FD) {
        const {
          eastWest: kD,
          northSouth: sD
        } = bs;
        switch (DD.kind) {
          case "outside":
            return Ts;
          case "street": {
            const JD = DD.segment * qk + nk,
              FD = DD.line * qk;
            return {
              kind: "street",
              box: "eastWest" === DD.axis ? ms(JD, FD, qk - nk, nk) : ms(FD, JD, nk, qk - nk),
              street: bs[DD.axis][DD.line],
              block: 100 * (DD.segment + 1)
            }
          }
          case "junction": {
            const UD = ms(DD.column * qk, DD.row * qk, nk, nk),
              xD = [kD[DD.row], sD[DD.column]],
              dD = "street" === (null === FD || void 0 === FD ? void 0 : FD.kind) ? FD.street : "junction" === (null === FD || void 0 === FD ? void 0 : FD.kind) ? FD.along : null,
              uD = dD && xD.includes(dD) ? dD : Math.abs(Math.sin(JD)) > Math.abs(Math.cos(JD)) ? xD[0] : xD[1];
            return {
              kind: "junction",
              box: UD,
              along: uD,
              cross: uD === xD[0] ? xD[1] : xD[0]
            }
          }
          case "plot": {
            const JD = DD.column * qk + nk + DD.dx * nk,
              FD = DD.row * qk + nk + DD.dz * nk,
              sD = 0 === DD.dz;
            return {
              kind: "plot",
              box: ms(JD, FD, nk, nk),
              plotId: (UD = (fk + JD) / nk, xD = (fk + FD) / nk, Ks || (Ks = new Map(bk().map(((DD, JD) => {
                let {
                  chunk: FD
                } = DD;
                return [`${FD[0]},${FD[2]}`, JD + 1]
              })))), Ks.get(`${UD},${xD}`)),
              number: is(DD.column, 0 === DD.dx ? 30 : 70, sD),
              street: kD[sD ? DD.row : DD.row + 1],
              neighbourhood: DD.neighbourhood
            }
          }
          case "tile": {
            const {
              column: JD,
              row: FD,
              district: sD
            } = DD;
            return {
              kind: "tile",
              box: ms(JD * qk + nk, FD * qk + nk, qk - nk, qk - nk),
              district: sD,
              number: is(JD, 50, !0),
              street: kD[FD]
            }
          }
        }
        var UD, xD
      }(function(DD, JD) {
        const FD = DD - fk,
          kD = JD - fk;
        if (FD < 0 || kD < 0 || FD >= Ik || kD >= Ik) return {
          kind: "outside"
        };
        const sD = Math.floor(FD / qk),
          UD = Math.floor(kD / qk),
          xD = FD - sD * qk - nk,
          dD = kD - UD * qk - nk;
        if (xD < 0 && dD < 0) return {
          kind: "junction",
          column: sD,
          row: UD
        };
        if (dD < 0) return {
          kind: "street",
          axis: "eastWest",
          line: UD,
          segment: sD
        };
        if (xD < 0) return {
          kind: "street",
          axis: "northSouth",
          line: sD,
          segment: UD
        };
        const uD = Ck[UD][sD];
        return "residential" === uD.kind ? {
          kind: "plot",
          column: sD,
          row: UD,
          dx: Math.floor(xD / nk),
          dz: Math.floor(dD / nk),
          neighbourhood: uD.name
        } : {
          kind: "tile",
          column: sD,
          row: UD,
          district: uD.district
        }
      }(DD, JD), FD, kD)
    }

    function Ys(DD) {
      switch (DD.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${DD.along.name}|${DD.cross.name}`;
        case "plot":
        case "tile":
          return `${DD.kind}|${DD.number}|${DD.street.name}`;
        case "street":
          return `street|${DD.block}|${DD.street.name}`
      }
    }
    const Ms = Bk.g.cj,
      Ns = {
        origin: fk,
        size: Ik,
        gD: -2 * Ms,
        vD: 4 * Ms
      },
      as = new Set(["quarry", "industry"]);
    const Rs = {
        origin: 1562 * Ms,
        size: 13 * Ms,
        gD: 0,
        vD: 5 * Ms
      },
      Hs = FD.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var os = FD(66740),
      gs = FD(66714),
      vs = FD(43086),
      Ps = FD(43077),
      ls = FD(892);
    const Os = Bk.g.cj;
    class Qs {
      constructor(DD, JD, FD) {
        this.api = DD, this.map = JD, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Os, Os), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.ue = !1, this.ids = new Uint16Array(Os * Os), this.tops = new Int32Array(Os * Os), this.edgeIds = new Uint16Array(Os), this.edgeTops = new Int32Array(Os), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = DD => {
          this.cancelIdle = null;
          let JD = !1;
          const FD = performance.now();
          let kD = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const sD of this.order) {
              if (!this.readVersions(sD)) continue;
              const UD = !DD.didTimeout && DD.timeRemaining() < 2;
              if (!kD && (UD || performance.now() - FD > 6)) {
                JD = !0;
                break
              }
              kD = !1, this.versions.set(this.current, sD * this.layers), this.paint(sD % this.columns, Math.floor(sD / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(JD ? 0 : 500)
        };
        const {
          origin: kD,
          size: sD,
          gD: UD,
          vD: xD
        } = JD.area;
        this.columns = sD / Os, this.lowestLayer = UD / Os, this.layers = (xD - UD) / Os, this.plots = new Set(FD.map((DD => {
          let {
            chunkX: JD,
            chunkZ: FD
          } = DD;
          return FD * this.columns + JD
        }))), this.heights = new Int32Array(sD * sD).fill(vs.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = sD, this.canvas.height = sD, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== FD.length ? (this.focusOn(kD + sD / 2, kD + sD / 2), Promise.all([(0, Ps.c)(), this.drawBakedMap()]).then((DD => {
          let [JD] = DD;
          this.colours = {
            lookup: JD,
            drawn: JD.getDrawnIds()
          }
        }), (DD => {
          console.error("Greenville map: block colours failed to load", DD)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(DD) {
        this.host = DD, null === DD || void 0 === DD || DD.replaceChildren(this.canvas)
      }
      focusOn(DD, JD) {
        const {
          columns: FD
        } = this, {
          origin: kD
        } = this.map.area, sD = Math.min(FD - 1, Math.max(0, Math.floor((DD - kD) / Os))), UD = Math.min(FD - 1, Math.max(0, Math.floor((JD - kD) / Os)));
        sD === this.focus.column && UD === this.focus.row || (this.focus = {
          column: sD,
          row: UD
        }, this.order = [...this.plots].sort(((DD, JD) => Math.hypot(DD % FD - sD, Math.floor(DD / FD) - UD) - Math.hypot(JD % FD - sD, Math.floor(JD / FD) - UD))))
      }
      forget(DD, JD) {
        const FD = JD * this.columns + DD;
        this.stale[FD] = 1, this.versions.fill(NaN, FD * this.layers, (FD + 1) * this.layers)
      }
      dispose() {
        var DD, JD;
        null !== this.timer && clearTimeout(this.timer), null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.host = null, this.ue = !0, null === (JD = this.baked) || void 0 === JD || JD.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const DD = await fetch(this.map.imageUrl);
          if (!DD.ok) throw new Error(`HTTP ${DD.status}`);
          const JD = await createImageBitmap(await DD.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.ue) return void JD.close();
          this.baked = JD, this.context.drawImage(JD, 0, 0)
        } catch (DD) {
          console.error("Greenville map: the baked map failed to load", DD)
        }
      }
      schedule(DD) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, ls.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), DD)
      }
      readVersions(DD) {
        const {
          origin: JD
        } = this.map.area, FD = JD / Os + DD % this.columns, kD = JD / Os + Math.floor(DD / this.columns);
        let sD = !1;
        for (let xD = 0; xD < this.layers; xD++) {
          var UD;
          const JD = null !== (UD = this.api.getChunkVersion(FD, this.lowestLayer + xD, kD)) && void 0 !== UD ? UD : 0;
          this.current[xD] = JD, sD ||= JD !== this.versions[DD * this.layers + xD]
        }
        return sD
      }
      repaintIfPainted(DD, JD) {
        const FD = JD * this.columns + DD;
        DD < this.columns && JD < this.columns && 1 === this.painted[FD] && this.versions.fill(NaN, FD * this.layers, (FD + 1) * this.layers)
      }
      storeHeights(DD, JD) {
        const {
          size: FD
        } = this.map.area;
        let kD = !1,
          sD = !1;
        for (let UD = 0; UD < this.ids.length; UD++) {
          const xD = UD % Os,
            dD = Math.floor(UD / Os),
            uD = (JD * Os + dD) * FD + DD * Os + xD,
            pD = 0 === this.ids[UD] ? vs.f : this.tops[UD];
          this.heights[uD] !== pD && (kD ||= xD === Os - 1, sD ||= dD === Os - 1, this.heights[uD] = pD)
        }
        kD && this.repaintIfPainted(DD + 1, JD), sD && this.repaintIfPainted(DD, JD + 1)
      }
      readEdgeHeights(DD, JD, FD, kD, sD) {
        const {
          origin: UD,
          size: xD,
          gD: dD,
          vD: uD
        } = this.map.area;
        this.api.readColumnTops(DD, JD, FD, kD, dD, uD, sD, this.edgeIds, this.edgeTops);
        const pD = FD - DD;
        for (let zD = 0; zD < Os; zD++) {
          const FD = (JD - UD + Math.floor(zD / pD)) * xD + DD - UD + zD % pD;
          this.heights[FD] = 0 === this.edgeIds[zD] ? vs.f : this.edgeTops[zD]
        }
      }
      paint(DD, JD, FD, kD) {
        const {
          origin: sD,
          size: UD,
          gD: xD,
          vD: dD
        } = this.map.area, uD = JD * this.columns + DD, pD = 1 === this.stale[uD];
        this.stale[uD] = 0;
        const zD = sD + DD * Os,
          jD = sD + JD * Os,
          tD = UD - (DD + 1) * Os,
          {
            ids: eD,
            tops: yD,
            heights: hD
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(pD && (this.context.clearRect(tD, JD * Os, Os, Os), this.baked && this.context.drawImage(this.baked, tD, JD * Os, Os, Os, tD, JD * Os, Os, Os), eD.fill(0), this.storeHeights(DD, JD)));
        this.painted[uD] = 1, this.api.readColumnTops(zD, jD, zD + Os, jD + Os, xD, dD, kD, eD, yD), this.storeHeights(DD, JD), this.plots.has(uD - 1) || this.readEdgeHeights(zD - 1, jD, zD, jD + Os, kD), this.plots.has(uD - this.columns) || this.readEdgeHeights(zD, jD - 1, zD + Os, jD, kD);
        const rD = this.image.data;
        for (let GD = 0; GD < Os; GD++)
          for (let kD = 0; kD < Os; kD++) {
            const sD = 4 * (GD * Os + Os - 1 - kD),
              xD = eD[GD * Os + kD];
            if (0 === xD) {
              rD[sD + 3] = 0;
              continue
            }
            const dD = DD * Os + kD,
              uD = JD * Os + GD;
            FD.drawPixel(rD, sD, xD, yD[GD * Os + kD], hD[(uD - 1) * UD + dD], hD[uD * UD + dD - 1])
          }
        this.context.putImageData(this.image, tD, JD * Os)
      }
    }
    const Xs = 5 * Math.PI / 180,
      ws = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Ws {
      constructor(DD) {
        this.onTerrainHost = DD, this.terrainHost = null, this.Rj = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...ws
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = DD => {
          this.terrainHost = DD, this.onTerrainHost()
        }, this.mountWorld = DD => {
          var JD;
          this.Rj = DD, this.written = {
            ...ws
          }, null === (JD = this.worldResize) || void 0 === JD || JD.disconnect(), this.worldResize = null, DD && (this.worldResize = new ResizeObserver((DD => {
            let [JD] = DD;
            this.worldPx = {
              width: JD.contentRect.width,
              height: JD.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(DD))
        }, this.mountArrow = DD => {
          var JD;
          this.arrowTrack = DD, this.arrow = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".GreenvilleNavArrow")) && void 0 !== JD ? JD : null, this.written = {
            ...ws
          }
        }, this.mountGoal = DD => {
          this.goalTrack = DD, DD && (DD.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(DD) {
        this.goal = DD, this.goalTrack && (this.goalTrack.hidden = null === DD), this.written.left = NaN
      }
      write(DD, JD, FD, kD, sD, UD, xD) {
        const {
          Rj: dD,
          arrowTrack: uD,
          arrow: pD,
          written: zD
        } = this;
        if (!dD || !uD || !pD) return;
        const jD = Math.abs(Math.atan2(Math.sin(FD - zD.heading), Math.cos(FD - zD.heading))),
          tD = UD !== zD.scale,
          {
            width: eD,
            height: yD
          } = this.worldPx,
          hD = tD || !(Math.hypot((kD - zD.left) * eD, (sD - zD.top) * yD) < 1),
          rD = tD || !(Math.hypot(DD - zD.u, JD - zD.v) * Math.min(eD, yD) * UD < 1);
        hD && (this.written.left = kD, this.written.top = sD, dD.style.transform = `translate(${100*kD}%, ${100*sD}%) scale(${UD})`, this.writeGoal(kD, sD, UD)), rD && (this.written.u = DD, this.written.v = JD, uD.style.transform = `translate(${100*DD}%, ${100*JD}%)`), (tD || jD >= Xs) && (pD.style.transform = `translate(-50%, -50%) scale(${1/UD}) rotate(${180+180*FD/Math.PI}deg)`, this.written.heading = FD), tD && (dD.style.setProperty("--greenville-map-unzoom", String(1 / UD)), dD.style.setProperty("--greenville-map-fade", String(xD)), this.written.scale = UD)
      }
      writeGoal(DD, JD, FD) {
        const {
          goal: kD,
          goalTrack: sD
        } = this;
        if (!kD || !sD) return;
        const UD = DD + kD[0] * FD - .5,
          xD = JD + kD[1] * FD - .5,
          dD = Math.min(1, .4 / Math.max(Math.abs(UD), Math.abs(xD)));
        sD.style.transform = `translate(${100*(.5+UD*dD)}%, ${100*(.5+xD*dD)}%)`
      }
    }
    const As = "greenvilleNavAddress",
      DU = "greenvilleNavPlots",
      JU = "greenvilleNavMarkers",
      FU = {
        kind: "outside"
      };
    class kU {
      constructor(DD, JD, FD, kD) {
        this.map = DD, this.publishAddress = JD, this.publishPlots = FD, this.publishMarkers = kD, this.address = FU, this.addressKey = Ys(FU), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = gs.d, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Ws(this.placeTerrain), this.fullMap = new Ws(this.placeTerrain);
        const {
          origin: sD,
          size: UD
        } = DD.area;
        this.logLocalScale = Math.log(UD / 80), this.plots = {
          plots: (DD.city ? bk() : []).map(((DD, JD) => {
            let {
              chunk: FD,
              facing: kD
            } = DD;
            return {
              plotId: JD + 1,
              chunkX: FD[0] - sD / Bk.g.cj,
              chunkZ: FD[2] - sD / Bk.g.cj,
              facing: kD,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(DD) {
        this.terrain = new Qs(DD, this.map, this.plots.plots)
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
      setGoal(DD) {
        const {
          origin: JD,
          size: FD
        } = this.map.area;
        this.minimap.setGoal(DD && [(JD + FD - DD.x) / FD, (DD.z - JD) / FD])
      }
      mj(DD) {
        const JD = [...this.plots.plots];
        for (const [UD, xD, dD] of "plotsAll" === DD[0] ? DD[1] : [DD[1]]) {
          const DD = JD[UD - 1];
          var FD;
          if (DD.state === xD && DD.mine === dD || (JD[UD - 1] = {
              ...DD,
              state: xD,
              mine: dD
            }), DD.state !== xD) null === (FD = this.terrain) || void 0 === FD || FD.forget(DD.chunkX, DD.chunkZ)
        }
        this.plots = {
          plots: JD,
          animate: "plotsOne" === DD[0]
        };
        const kD = JD.find((DD => DD.mine)),
          sD = this.map.area.origin / Bk.g.cj;
        this.homeGate = kD ? function(DD, JD, FD) {
          const kD = DD[0] * Sk,
            sD = DD[2] * Sk,
            UD = Sk / 2 + .5;
          return "north" === JD ? [kD + UD, sD - FD] : [kD + Sk - UD, sD + Sk + FD]
        }([kD.chunkX + sD, 0, kD.chunkZ + sD], kD.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(DD) {
        this.markers = DD.map((DD => {
          const [JD, FD] = [this.toMapUnits(DD[2]), this.toMapUnits(DD[3])];
          return "mapPlace" === DD[0] ? {
            kind: "place",
            place: DD[1],
            x: JD,
            z: FD
          } : {
            kind: "npc",
            face: null === DD[1] ? "npc" : `npc_${DD[1]}`,
            x: JD,
            z: FD
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(DD) {
        DD !== this.fullMapOpen && (this.fullMapOpen = DD, this.fullMapZoom = gs.d, this.placeTerrain())
      }
      setFullMapZoom(DD) {
        this.fullMapZoom = DD
      }
      frame(DD, JD, FD) {
        if (!JD) return;
        const kD = Math.floor(JD[0]),
          sD = Math.floor(JD[1]),
          UD = Math.floor(JD[2]),
          {
            origin: xD,
            size: dD
          } = this.map.area;
        if (kD !== this.block.x || sD !== this.block.y || UD !== this.block.z) {
          kD === this.block.x && UD === this.block.z || (this.terrain.focusOn(kD, UD), this.address = Es(kD, UD, DD.cameraHeading, this.address)), this.block = {
            x: kD,
            y: sD,
            z: UD
          };
          const JD = this.map.city && (uD = this.address, pD = sD, zD = this.inSewers, !(pD >= (zD ? -1 : -3)) && ("street" === uD.kind || "junction" === uD.kind || "tile" === uD.kind && !as.has(uD.district))),
            FD = Ys(this.address);
          FD === this.addressKey && JD === this.inSewers || (this.addressKey = FD, this.inSewers = JD, this.publishAddress(this.address))
        }
        var uD, pD, zD;
        const jD = performance.now(),
          tD = function(DD, JD, FD, kD) {
            return !DD || kD || "tile" === JD.kind && "quarry" === JD.district ? 1 : FD || "plot" !== JD.kind && "tile" !== JD.kind ? 0 : 1
          }(this.map.city, this.address, FD, this.inSewers);
        if (this.zoom !== tD) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const DD = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(jD - this.lastFrameMs) / 150);
          this.zoom += (tD - this.zoom) * (Number.isNaN(DD) ? 1 : DD), Math.abs(tD - this.zoom) < .002 && (this.zoom = tD)
        }
        this.lastFrameMs = jD;
        const eD = (xD + dD - JD[0]) / dD,
          yD = (JD[2] - xD) / dD,
          hD = DD.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: DD,
            x: JD,
            y: FD
          } = this.fullMapZoom;
          this.fullMap.write(eD, yD, hD, JD, FD, DD, 0)
        } else if (this.isMapShown()) {
          const DD = Math.exp(this.zoom * this.logLocalScale),
            JD = eD + (.5 - eD) * this.zoom - eD * DD,
            FD = yD + (.5 - yD) * this.zoom - yD * DD;
          this.minimap.write(eD, yD, hD, JD, FD, DD, this.zoom)
        }
      }
      toMapUnits(DD) {
        return (DD - this.map.area.origin) / Bk.g.cj
      }
    }
    const sU = Ik / Bk.g.cj,
      UU = `matrix(-1 0 0 1 ${sU} 0)`,
      xU = .08,
      dU = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      uU = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      pU = {
        quarry: Tk.mining,
        industry: Tk.demolition,
        market: Tk.market,
        lumberMill: Tk.woodcutting,
        farm: Tk.farming,
        dealership: "Light Blue Car"
      },
      zU = {
        drillBay: Tk.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Tk.demolition,
        farmField: Tk.farming,
        woods: Tk.woodcutting
      },
      jU = Ck.flatMap(((DD, JD) => DD.map(((DD, FD) => ({
        tile: DD,
        x: 1 + 3 * FD,
        z: 1 + 3 * JD
      }))))),
      tU = jU.flatMap((DD => {
        let {
          tile: JD,
          x: FD,
          z: kD
        } = DD;
        return "residential" === JD.kind ? [] : [{
          tile: JD,
          x: FD,
          z: kD
        }]
      })),
      eU = jU.flatMap((DD => {
        let {
          tile: JD,
          x: FD,
          z: kD
        } = DD;
        return "residential" === JD.kind ? [{
          name: JD.name,
          x: FD,
          z: kD
        }] : []
      })),
      yU = [...bs.eastWest, ...bs.northSouth],
      hU = {
        "--greenville-sewers-fog": 32 / (2 * Ik) * 100 + "%"
      },
      rU = {
        "--greenville-map-tile": 2 / sU * 100 + "cqw"
      };

    function GU(DD, JD) {
      return {
        left: (sU - DD) / sU * 100 + "%",
        top: JD / sU * 100 + "%"
      }
    }

    function BU(DD) {
      let {
        axis: JD,
        line: FD
      } = DD;
      const kD = .3,
        sD = 3 * FD + kD,
        UD = sU - .6;
      return "eastWest" === JD ? {
        x: kD,
        y: sD,
        width: UD,
        height: .4
      } : {
        x: sD,
        y: kD,
        width: .4,
        height: UD
      }
    }

    function LU(DD) {
      let {
        controller: JD,
        full: FD = !1
      } = DD;
      const kD = FD ? JD.fullMap : JD.minimap;
      (0, BD.i)(DU, null), (0, BD.i)(As, null);
      const sD = JD.isInSewers(),
        {
          plots: UD,
          animate: xD
        } = JD.getPlots(),
        {
          city: dD
        } = JD.map;
      return (0, fD.jsxs)("div", {
        className: yD()("GreenvilleNavMap", {
          Full: FD,
          Sewers: sD
        }),
        style: FD ? rU : void 0,
        children: [(0, fD.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: kD.mountWorld,
          children: (0, fD.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [dD && (0, fD.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${sU} ${sU}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, fD.jsxs)("g", {
                transform: UU,
                children: [(0, fD.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: sU,
                  height: sU
                }), yU.map((DD => (0, fD.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...BU(DD)
                }, DD.name))), tU.map((DD => {
                  let {
                    tile: JD,
                    x: FD,
                    z: kD
                  } = DD;
                  return (0, fD.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": JD.district,
                    x: FD,
                    y: kD,
                    width: 2,
                    height: 2
                  }, JD.district)
                })), UD.map((DD => (0, fD.jsx)(nU, {
                  plot: DD,
                  animate: xD
                }, DD.plotId)))]
              })
            }), (0, fD.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: kD.mountTerrain
            }), dD && (0, fD.jsxs)(fD.Fragment, {
              children: [(0, fD.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${sU} ${sU}`,
                preserveAspectRatio: "none",
                children: (0, fD.jsx)("g", {
                  transform: UU,
                  children: UD.map((DD => (0, fD.jsx)("rect", {
                    className: yD()("GreenvilleNavLot", {
                      Vacant: "vacant" === DD.state,
                      Loading: "loading" === DD.state,
                      Mine: DD.mine
                    }),
                    x: DD.chunkX + xU,
                    y: DD.chunkZ + xU,
                    width: .84,
                    height: .84
                  }, DD.plotId)))
                })
              }), sD && (0, fD.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Hs,
                alt: "",
                draggable: !1
              }), tU.map((DD => {
                let {
                  tile: JD,
                  x: FD,
                  z: kD
                } = DD;
                const sD = pU[JD.district];
                return sD && (0, fD.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: GU(FD + 1, kD + 1),
                  children: (0, fD.jsx)(rD.c, {
                    itemName: sD,
                    amount: 0
                  })
                }, JD.district)
              })), FD && (0, fD.jsx)(SU, {}), (0, fD.jsx)(fU, {
                controller: JD
              })]
            }), (0, fD.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: kD.mountArrow,
              children: [sD && (0, fD.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: hU
              }), (0, fD.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, fD.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, fD.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), UD.map((DD => DD.mine && (0, fD.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: GU(DD.chunkX + .5, DD.chunkZ + ("north" === DD.facing ? 0 : 1)),
              children: (0, fD.jsx)(fJ.e, {
                name: "house"
              })
            }, DD.plotId)))]
          })
        }), !FD && (0, fD.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: JD.minimap.mountGoal,
          children: (0, fD.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, fD.jsx)(fJ.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function SU() {
      return (0, fD.jsxs)(fD.Fragment, {
        children: [tU.map((DD => {
          let {
            tile: JD,
            x: FD,
            z: kD
          } = DD;
          return (0, fD.jsx)("span", {
            className: yD()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: JD.district in pU
            }),
            style: GU(FD + 1, kD + 1),
            children: Zk[JD.district]
          }, JD.district)
        })), eU.map((DD => {
          let {
            name: JD,
            x: FD,
            z: kD
          } = DD;
          return (0, fD.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: GU(FD + 1, kD + 1),
            children: JD
          }, JD)
        }))]
      })
    }

    function fU(DD) {
      let {
        controller: JD
      } = DD;
      return (0, BD.i)(JU, null), (0, fD.jsx)(fD.Fragment, {
        children: JD.getMarkers().map(((DD, JD) => (0, fD.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: GU(DD.x, DD.z),
          children: ["npc" === DD.kind && (0, fD.jsx)(os.b, {
            icon: DD.face
          }), "place" === DD.kind && (0, fD.jsx)(rD.c, {
            itemName: zU[DD.place],
            amount: 0
          })]
        }, JD)))
      })
    }
    const nU = (0, sD.memo)((function(DD) {
      let {
        plot: JD,
        animate: FD
      } = DD;
      const kD = (0, sD.useRef)(null),
        UD = (0, sD.useRef)(JD.state),
        xD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => {
        var DD;
        const sD = UD.current;
        UD.current = JD.state, sD !== JD.state && (null === (DD = xD.current) || void 0 === DD || DD.cancel(), FD && !(0, zD.b)() && ("built" === JD.state ? xD.current = kD.current.animate(dU, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === JD.state && (xD.current = kD.current.animate(uU, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [JD.state]), (0, sD.useEffect)((() => () => {
        var DD;
        null === (DD = xD.current) || void 0 === DD || DD.cancel()
      }), []), (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: JD.chunkX + xU,
          y: JD.chunkZ + xU,
          width: .84,
          height: .84
        }), (0, fD.jsx)("rect", {
          ref: kD,
          className: yD()("GreenvilleNavPlotRoof", {
            Loading: "loading" === JD.state,
            Built: "built" === JD.state,
            Mine: JD.mine
          }),
          x: JD.chunkX + xU,
          y: JD.chunkZ + xU,
          width: .84,
          height: .84
        })]
      })
    }));

    function qU(DD) {
      let {
        controller: JD,
        nav: FD
      } = DD;
      const kD = (0, BD.i)(ns, JD.getView()),
        {
          t: UD
        } = (0, mD.I)(),
        xD = (0, sD.useRef)(null);
      return (0, fD.jsx)(bJ, {
        open: kD.open,
        onDismiss: JD.dismiss,
        title: UD("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, fD.jsxs)("div", {
          ref: xD,
          className: "GreenvilleMapFrame",
          children: [(0, fD.jsx)(LU, {
            controller: FD,
            full: !0
          }), (0, fD.jsx)(IU, {
            frame: xD,
            nav: FD
          })]
        })
      })
    }

    function IU(DD) {
      let {
        frame: JD,
        nav: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)(), UD = (0, Cs.e)(JD, !0, "", 1);
      return (0, sD.useEffect)((() => {
        FD.setFullMapZoom(UD.view)
      }), [FD, UD.view]), (0, fD.jsx)(cs.d, {
        zoom: UD,
        zoomInLabel: kD("greenvilleGame:mapZoomIn"),
        zoomOutLabel: kD("greenvilleGame:mapZoomOut")
      })
    }
    var cU = FD(1896);

    function CU(DD) {
      let {
        controller: JD,
        onOpen: FD
      } = DD;
      const [kD, UD] = (0, sD.useState)((() => JD.isMapShown()));
      (0, BD.f)(As, (() => {
        UD(JD.isMapShown())
      }));
      const xD = (0, GD.b)(),
        {
          isTouchScreen: dD
        } = (0, TD.p)(["isTouchScreen"]),
        {
          t: uD
        } = (0, mD.I)(),
        [pD, zD] = (0, sD.useState)(null);
      return function(DD) {
        (0, sD.useLayoutEffect)((() => {
          if (!DD) return;
          const JD = DD.closest(".GreenvilleHudColumnStack"),
            FD = new ResizeObserver((() => {
              DD.offsetWidth > 0 && JD.style.setProperty("--greenville-map-width", `${DD.offsetWidth}px`)
            }));
          return FD.observe(DD), () => {
            FD.disconnect()
          }
        }), [DD])
      }(pD), (0, fD.jsx)("div", {
        className: yD()("GreenvilleNavRoom", {
          Hidden: xD || !kD
        }),
        children: (0, fD.jsxs)(FJ.e, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: zD,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": uD("greenvilleGame:map"),
          ...(0, cU.g)(FD, "pointerup"),
          onMouseDown: DD => {
            DD.preventDefault()
          },
          children: [(0, fD.jsx)(LU, {
            controller: JD
          }), (0, fD.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [dD && (0, fD.jsx)(fJ.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !dD && (0, fD.jsx)(iD.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const ZU = FD.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      VU = FD.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      bU = {
        area: Ns,
        imageUrl: ZU,
        city: !0
      },
      TU = {
        area: Rs,
        imageUrl: VU,
        city: !1
      };

    function iU(DD) {
      return DD >= 75 ? "face-smile" : DD >= 50 ? "face-diagonal-mouth" : DD >= 25 ? "face-worried" : "face-dizzy"
    }

    function mU(DD) {
      const JD = Math.round(DD);
      return `${JD>0?"+":""}${JD}%`
    }

    function KU(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(zk, null);
      const FD = JD.getMood();
      return FD ? (0, fD.jsx)(hD.c, {
        placement: "statBars",
        children: (0, fD.jsx)(EU, {
          mood: FD
        })
      }) : null
    }

    function EU(DD) {
      let {
        mood: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)(), kD = function(DD) {
        const [, JD] = (0, sD.useState)(0);
        return (0, sD.useEffect)((() => {
          const FD = DD - performance.now();
          if (FD <= 0) return;
          const kD = window.setTimeout((() => {
            JD((DD => DD + 1))
          }), FD);
          return () => {
            window.clearTimeout(kD)
          }
        }), [DD]), DD > performance.now()
      }(JD.restedEndsAt), {
        energy: UD,
        breakEvenEnergy: xD,
        luckPercent: dD
      } = JD, uD = null !== dD && void 0 !== dD ? dD : JD.earningsPercent;
      return (0, fD.jsxs)("div", {
        className: yD()("GreenvilleMoodChip", {
          Exhausted: UD < 25,
          Rested: kD,
          Tired: !kD && UD < xD && UD >= 25,
          Drained: !kD && UD < 25
        }),
        role: "img",
        "aria-label": FD("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(UD)
        }),
        children: [(0, fD.jsx)(fJ.e, {
          name: iU(UD),
          className: "GreenvilleMoodChipFace"
        }), kD && (0, fD.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: FD("greenvilleGame:moodRestedGlyph")
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${xD}%`
          },
          children: [(0, fD.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, fD.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,UD))/100})`
              }
            })
          }), (0, fD.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === dD && (0, fD.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, fD.jsx)(rD.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, fD.jsxs)("span", {
          className: yD()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(uD) > 0,
            Negative: Math.round(uD) < 0
          }),
          children: [null !== dD && (0, fD.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: FD("greenvilleGame:luck")
          }), mU(uD)]
        }), JD.adBoosted && (0, fD.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, fD.jsx)(fJ.e, {
            name: "bolt"
          })
        })]
      })
    }

    function YU(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(pk, null);
      const FD = JD.getPlace();
      return "hudHome" !== (null === FD || void 0 === FD ? void 0 : FD.kind) || null === FD.runStartedAt ? null : (0, fD.jsx)(hD.c, {
        placement: "topCentre",
        children: (0, fD.jsx)(MU, {
          startedAt: FD.runStartedAt
        })
      })
    }

    function MU(DD) {
      let {
        startedAt: JD
      } = DD;
      const FD = Math.max(0, Math.floor(-(0, Ak.e)(JD)));
      return (0, fD.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, fD.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(FD / 60), ":", String(FD % 60).padStart(2, "0")]
        })
      })
    }
    const NU = "greenvilleSmugglerView",
      aU = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class RU extends GJ {
      constructor(DD, JD, FD, kD) {
        super(aU, DD, JD), this.onBought = kD, this.purchases = void 0, this.day = 0, this.select = DD => {
          this.set({
            ...this.getView(),
            selected: DD
          })
        }, this.buy = DD => {
          const JD = this.getView();
          JD.open && this.purchases.isEmpty() && !JD.soldOutSlots.includes(DD) && this.purchases.push([this.day, DD])
        }, this.purchases = new hJ(((DD, JD) => {
          let [kD, sD] = DD;
          FD(kD, sD, JD)
        }), (() => {}))
      }
      mj(DD) {
        if ("close" === DD[0]) return void this.close();
        const [JD, FD, kD, sD, UD, xD] = DD;
        null !== xD && this.purchases.takeAnswer(xD[0]);
        const dD = this.getView();
        if ("update" === JD && !dD.open) return;
        this.day = FD;
        const uD = kD.findIndex(((DD, JD) => !UD.includes(JD)));
        let pD = "update" === JD ? dD : aU;
        if (null !== xD) {
          const [, DD, JD] = xD;
          pD = {
            statusKey: null === DD ? JD : "greenvilleGame:smugglerBought",
            boughtSlot: DD
          }
        }
        const zD = {
          open: !0,
          deals: kD,
          soldOutSlots: UD,
          selected: dD.open ? dD.selected : Math.max(0, uD),
          rotatesAtMs: Date.now() + sD,
          statusKey: pD.statusKey,
          boughtSlot: pD.boughtSlot
        };
        "open" === JD ? this.show(zD) : this.set(zD), null !== xD && null !== xD[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var HU = FD(66781);
    const oU = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function gU(DD) {
      let {
        deal: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)(), [kD, sD] = JD;
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)(ZJ, {
          item: kD
        }), sD > 1 && ` ${FD("greenvilleGame:smugglerAmount",{amount:sD})}`]
      })
    }

    function vU(DD, JD) {
      return DD.boughtSlot === JD ? "bought" : DD.soldOutSlots.includes(JD) ? "soldOut" : "forSale"
    }

    function PU(DD) {
      let [, , JD, FD] = DD;
      return JD < FD
    }

    function lU(DD) {
      let {
        state: JD,
        deal: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)();
      return (0, fD.jsxs)(fD.Fragment, {
        children: ["bought" === JD && (0, fD.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kD("greenvilleGame:smugglerJustBought")
        }), "soldOut" === JD && (0, fD.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: kD("greenvilleGame:smugglerSoldOut")
        }), "forSale" === JD && PU(FD) && (0, fD.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, fD.jsx)(fJ.e, {
            name: "cloud-fog"
          }), kD("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const OU = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function QU(DD) {
      let {
        view: JD,
        gold: FD,
        controller: kD
      } = DD;
      const {
        t: sD
      } = (0, mD.I)(), UD = JD.selected, xD = JD.deals[UD], [dD, , uD, pD] = xD, zD = vU(JD, UD), jD = uD > FD;
      return (0, fD.jsxs)(KJ, {
        icon: (0, fD.jsx)(VJ, {
          item: dD
        }),
        name: (0, fD.jsx)(gU, {
          deal: xD
        }),
        badges: (0, fD.jsx)(lU, {
          state: zD,
          deal: xD
        }),
        children: [(0, fD.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, fD.jsxs)("div", {
            children: [(0, fD.jsx)("dt", {
              children: sD("greenvilleGame:smugglerPrice")
            }), (0, fD.jsx)("dd", {
              children: (0, fD.jsx)(FF, {
                amount: uD,
                fullAmount: "forSale" === zD ? pD : uD,
                held: "forSale" === zD ? FD : void 0
              })
            })]
          })
        }), (0, fD.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === zD && jD && (0, fD.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: sD("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, fD.jsx)(nJ.q, {
            disabled: "forSale" !== zD || jD,
            onClick: () => {
              kD.buy(UD)
            },
            children: sD(OU[zD])
          })]
        })]
      })
    }

    function XU(DD) {
      var JD;
      let {
        controller: FD
      } = DD;
      const kD = (0, BD.i)(NU, FD.getView()),
        sD = xJ(),
        {
          t: UD
        } = (0, mD.I)(),
        xD = (0, HU.c)(oU, kD.rotatesAtMs, kD.open);
      return 0 === kD.deals.length ? null : (0, fD.jsxs)(bJ, {
        open: kD.open,
        onDismiss: FD.dismiss,
        title: UD("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, fD.jsx)(sF, {
          children: (0, fD.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: xD
          })
        }),
        status: {
          speaker: UD("greenvilleGame:smugglerName"),
          line: UD(null !== (JD = kD.statusKey) && void 0 !== JD ? JD : "greenvilleGame:smugglerIntro")
        },
        children: [(0, fD.jsx)(iJ, {
          roomy: !0,
          children: kD.deals.map(((DD, JD) => {
            const [UD, , xD] = DD, dD = vU(kD, JD);
            return (0, fD.jsxs)(mJ, {
              icon: (0, fD.jsx)(VJ, {
                item: UD
              }),
              name: (0, fD.jsx)(gU, {
                deal: DD
              }),
              selected: JD === kD.selected,
              locked: "soldOut" === dD,
              className: yD()("GreenvilleSmugglerPocket", {
                Bought: "bought" === dD
              }),
              onSelect: () => {
                FD.select(JD)
              },
              children: [(0, fD.jsx)(lU, {
                state: dD,
                deal: DD
              }), (0, fD.jsx)(FF, {
                amount: xD,
                held: "forSale" === dD ? sD : void 0,
                inTile: !0
              })]
            }, JD)
          }))
        }), (0, fD.jsx)(QU, {
          view: kD,
          gold: sD,
          controller: FD
        })]
      })
    }
    var wU = FD(39071);
    const WU = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      AU = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Dx(DD) {
      return DD ? `${DD.number}|${DD.street.name}` : ""
    }

    function Jx(DD) {
      let {
        address: JD,
        large: FD,
        rootRef: kD
      } = DD;
      const UD = function(DD) {
          switch (DD.kind) {
            case "junction":
              return [{
                street: DD.along,
                number: null
              }, {
                street: DD.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: DD.street,
                number: DD.number
              }, null];
            case "street":
              return [{
                street: DD.street,
                number: DD.block
              }, null]
          }
        }(JD),
        xD = FD && "plot" === JD.kind ? JD.neighbourhood : null,
        dD = (0, sD.useRef)(null),
        uD = (0, sD.useRef)(null),
        pD = (0, sD.useRef)(UD),
        jD = (0, sD.useRef)({
          large: FD,
          top: 0,
          height: 0
        }),
        tD = (0, sD.useRef)([]),
        eD = (0, sD.useRef)(null);
      (0, sD.useLayoutEffect)((() => {
        const DD = pD.current;
        if (pD.current = UD, (0, zD.b)()) return;
        const JD = [];
        if (Dx(DD[0]) !== Dx(UD[0]) && JD.push(dD.current.animate(WU, {
            duration: 180,
            easing: "ease-out"
          })), UD[1] && !DD[1] && JD.push(uD.current.animate(AU, {
            duration: 220,
            easing: "ease-out"
          })), JD.length > 0) {
          for (const DD of tD.current) DD.cancel();
          tD.current = JD
        }
      }), [Dx(UD[0]), Dx(UD[1])]), (0, sD.useLayoutEffect)((() => {
        var DD;
        const JD = kD.current,
          sD = jD.current;
        jD.current = {
          large: FD,
          top: JD.offsetTop,
          height: JD.offsetHeight
        }, sD.large === FD || 0 === sD.height || 0 === JD.offsetHeight || (0, zD.b)() || (null === (DD = eD.current) || void 0 === DD || DD.cancel(), eD.current = JD.animate([{
          transform: `translateY(${sD.top-JD.offsetTop}px) scale(${sD.height/JD.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [FD, xD, Dx(UD[0]), Dx(UD[1])]), (0, sD.useEffect)((() => {
        const DD = kD.current,
          JD = new ResizeObserver((() => {
            jD.current = {
              ...jD.current,
              top: DD.offsetTop,
              height: DD.offsetHeight
            }
          }));
        return JD.observe(DD.parentElement), () => {
          var DD;
          JD.disconnect();
          for (const JD of tD.current) JD.cancel();
          null === (DD = eD.current) || void 0 === DD || DD.cancel()
        }
      }), [kD]);
      const [hD, rD] = UD;
      return (0, fD.jsxs)("div", {
        ref: kD,
        className: yD()("GreenvilleNavSign", {
          Large: FD
        }),
        children: [(0, fD.jsxs)(FJ.e, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== xD && (0, fD.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: xD
          }), (0, fD.jsx)(Fx, {
            blade: hD,
            textRef: dD
          })]
        }), rD && (0, fD.jsx)(FJ.e, {
          level: 3,
          ref: uD,
          className: "GreenvilleNavBlade",
          children: (0, fD.jsx)(Fx, {
            blade: rD
          })
        })]
      })
    }

    function Fx(DD) {
      let {
        blade: JD,
        textRef: FD
      } = DD;
      return (0, fD.jsxs)("span", {
        ref: FD,
        className: "GreenvilleNavBladeText",
        children: [null !== JD.number && (0, fD.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: JD.number
        }), (0, fD.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [JD.street.shortName, " ", (0, fD.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: JD.street.suffix
          })]
        })]
      })
    }
    const kx = "4rem",
      sx = `translateY(${kx}) scale(1.4)`,
      Ux = [{
        transform: sx,
        opacity: 0
      }, {
        transform: sx,
        opacity: 1,
        offset: .12
      }, {
        transform: sx,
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

    function dx(DD) {
      var JD;
      let {
        controller: FD,
        nav: kD
      } = DD;
      (0, BD.i)(pk, null), (0, BD.i)(As, null);
      const {
        t: UD
      } = (0, mD.I)(), xD = (0, GD.b)(), dD = (0, sD.useRef)(null), uD = (0, sD.useRef)(null), pD = (0, sD.useRef)(null), jD = (0, sD.useRef)(null), tD = (0, sD.useRef)(null), eD = (0, sD.useRef)(null), yD = (0, JF.l)("hiddenPlayerNames"), [rD, LD] = (0, sD.useState)(null), {
        top: SD,
        bottom: nD,
        belowToasts: qD
      } = (0, wU.G)(rD, rD, !1, !0), ID = FD.getPlace(), cD = kD.getAddress(), CD = kD.isInSewers(), ZD = ID && function(DD, JD, FD, kD, sD) {
        if (kD) return {
          key: "sewers",
          name: DD("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (JD.kind) {
          case "hudTown":
            return "city" !== JD.place ? {
              key: JD.place,
              name: DD(`greenvilleGame:${JD.place}`),
              eyebrow: null
            } : "tile" === FD.kind ? {
              key: `place|${Zk[FD.district]}`,
              name: Zk[FD.district],
              eyebrow: null
            } : "outside" === FD.kind ? {
              key: "city|outside",
              name: DD("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const FD = mk(DD, JD.place);
            return {
              key: `place|${FD}`,
              name: FD,
              eyebrow: null
            }
          }
          case "hudHome": {
            const FD = JD.isOwner ? DD("greenvilleGame:placeYourHouse") : DD("greenvilleGame:homePlayersHouse", {
                player: (0, Gk.f)(JD.ownerName, sD)
              }),
              kD = `home|${JD.ownerName}|${JD.houseName}`;
            return null === JD.houseName ? {
              key: kD,
              name: FD,
              eyebrow: null
            } : {
              key: kD,
              name: JD.houseName,
              eyebrow: FD
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: DD("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(UD, ID, cD, CD, yD), VD = ZD ? ZD.key : null;
      (0, sD.useLayoutEffect)((() => {
        var DD, JD, FD, kD;
        if (null === VD) return null === (FD = jD.current) || void 0 === FD || FD.cancel(), void(null === (kD = tD.current) || void 0 === kD || kD.cancel());
        if (dD.current === VD) return;
        if (dD.current = VD, xD) return;
        const sD = (0, zD.b)();
        null === (DD = jD.current) || void 0 === DD || DD.cancel(), jD.current = uD.current.animate(sD ? xx : Ux, {
          duration: sD ? 400 : 2200
        }), null === (JD = tD.current) || void 0 === JD || JD.cancel(), !sD && pD.current && (tD.current = pD.current.animate(function(DD) {
          const JD = `0 calc(${kx} + ${(1.4-1)*DD}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: JD,
            offset: .12
          }, {
            translate: JD,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(uD.current.offsetHeight), {
          duration: 2200
        }))
      }), [VD]), (0, sD.useLayoutEffect)((() => () => {
        var DD, JD;
        null === (DD = jD.current) || void 0 === DD || DD.cancel(), null === (JD = tD.current) || void 0 === JD || JD.cancel(), hD.r.set(null)
      }), []);
      const bD = rD && nD;
      if ((0, sD.useLayoutEffect)((() => {
          hD.r.set(bD)
        }), [bD]), !ID) return null;
      let TD = "outside" === cD.kind || CD ? null : cD;
      return !ZD || "plot" !== cD.kind && "tile" !== cD.kind ? ZD && TD && (null === (JD = eD.current) || void 0 === JD ? void 0 : JD.key) === ZD.key && (TD = eD.current.address) : eD.current = {
        key: ZD.key,
        address: cD
      }, (0, fD.jsxs)("div", {
        ref: LD,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === SD ? void 0 : `${SD}px`,
          "--greenville-toasts-clearance": null === qD ? void 0 : `${qD}px`
        },
        children: [ZD && (0, fD.jsx)(ux, {
          title: ZD,
          tagRef: uD,
          job: CD || "hudJob" !== ID.kind ? null : ID,
          home: CD || "hudHome" !== ID.kind ? null : ID,
          sewers: CD
        }), TD && (0, fD.jsx)(Jx, {
          address: TD,
          large: !ZD,
          rootRef: pD
        })]
      })
    }

    function ux(DD) {
      let {
        title: JD,
        tagRef: FD,
        job: kD,
        home: sD,
        sewers: UD
      } = DD;
      return (0, fD.jsxs)(FJ.e, {
        level: 3,
        surface: "hud",
        ref: FD,
        className: yD()("GreenvillePlaceTag", {
          Sewers: UD
        }),
        role: "status",
        children: [null !== JD.eyebrow && (0, fD.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: JD.eyebrow
        }), (0, fD.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: JD.name
        }), kD && (0, fD.jsx)(px, {
          job: kD
        }), sD && (0, fD.jsx)(jx, {
          home: sD
        })]
      })
    }

    function px(DD) {
      let {
        job: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)(), {
        level: kD,
        expInto: sD,
        expNeeded: UD
      } = JD, xD = 0 === UD;
      return (0, fD.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, fD.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, fD.jsx)(rD.c, {
            itemName: Tk[JD.job],
            amount: 0
          })
        }), (0, fD.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: FD("greenvilleGame:levelShort", {
            level: kD
          })
        }), (0, fD.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": xD ? 100 : Math.round(sD / UD * 100),
          children: (0, fD.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${xD?1:Math.min(1,sD/UD)})`
            }
          })
        }), !xD && (0, fD.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, DJ.f)(sD), "/", (0, DJ.f)(UD)]
        }), xD && (0, fD.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: FD("greenvilleGame:levelMax")
        }), null !== JD.status && (0, fD.jsx)(zx, {
          status: JD.status
        })]
      })
    }

    function zx(DD) {
      let {
        status: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)();
      switch (JD.kind) {
        case "hudTier":
          return (0, fD.jsxs)("span", {
            className: yD()("GreenvillePlaceChip", {
              Locked: JD.locked
            }),
            children: [JD.locked && (0, fD.jsx)(fJ.e, {
              name: "lock"
            }), FD(`greenvilleGame:${JD.tierKey}`)]
          });
        case "hudBay":
          return (0, fD.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [FD("greenvilleGame:demolitionBayObject", {
              material: FD(`greenvilleGame:${JD.materialKey}`),
              object: FD(`greenvilleGame:${JD.objectKey}`)
            }), (0, fD.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, fD.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${JD.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, fD.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: FD("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, fD.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: FD("greenvilleGame:farmGoldenChance", {
              percent: JD.goldenPercent
            })
          })
      }
    }

    function jx(DD) {
      let {
        home: JD
      } = DD;
      const {
        t: FD
      } = (0, mD.I)();
      return JD.pvp || JD.parkour || !JD.visitorsAllowed ? (0, fD.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [JD.pvp && (0, fD.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: FD("greenvilleGame:houseChipPvp")
        }), JD.parkour && (0, fD.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: FD("greenvilleGame:houseChipParkour")
        }), !JD.visitorsAllowed && (0, fD.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, fD.jsx)(fJ.e, {
            name: "lock"
          }), FD("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const tx = "greenvilleTutorialView",
      ex = "target",
      yx = "home",
      hx = eJ.d + 1e4,
      rx = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Gx(DD) {
      return null === DD ? "" : "jobs" === DD.kind ? DD.kind : `${DD.owner}|${DD.lineKey}|${DD.action}`
    }
    class Bx {
      constructor(DD, JD, FD, kD, sD) {
        this.markers = DD, this.zj = JD, this.send = FD, this.celebrate = kD, this.nav = sD, this.view = rx, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = DD => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: DD
          })
        }, this.skip = DD => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: DD
          })
        }, this.pe = DD => {
          const JD = this.view.picker;
          null === JD || JD.movingIn || DD === this.getLatestHouse() || (this.tries.push(DD), this.set({
            ...this.view,
            picker: {
              ...JD,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const DD = this.view.picker;
          null === DD || DD.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, hx), this.set({
            ...this.view,
            picker: {
              ...DD,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const DD = this.view.picker;
          null !== DD && this.set({
            ...this.view,
            picker: {
              ...DD,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const DD = this.view.picker;
          null !== DD && void 0 !== DD && DD.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...DD,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new hJ(((DD, JD) => {
          FD({
            tutorialAction: "try",
            tutorialHouse: DD,
            greenvilleHouseTryRequestId: JD
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      mj(DD) {
        switch (DD[0]) {
          case "tutCard": {
            const [, JD, FD, kD, sD, UD, xD, dD, uD] = DD;
            this.setCard({
              kind: "step",
              owner: JD,
              lineKey: FD,
              byDevice: kD,
              count: sD,
              goal: UD,
              action: xD,
              target: dD && {
                x: dD[0],
                y: dD[1],
                z: dD[2],
                labelKey: dD[3]
              },
              skippable: uD
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: DD[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var JD;
            const [, FD, kD, sD] = DD, UD = this.view.picker;
            null !== sD && this.tries.takeAnswer(sD), this.confirmedHouse = kD, this.set({
              ...this.view,
              picker: {
                houses: FD.map((DD => {
                  let [JD, FD, kD] = DD;
                  return {
                    schemName: JD,
                    icon: FD,
                    titleKey: kD
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (JD = null === UD || void 0 === UD ? void 0 : UD.movingIn) && void 0 !== JD && JD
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
            this.celebrate(DD[1], DD[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: DD[1]
            })
        }
      }
      getTarget() {
        const DD = this.view.card;
        return "step" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? DD.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const DD = this.nav.getHomeGate(),
          JD = this.getTarget();
        return null === DD || JD && Math.hypot(JD.x - DD[0], JD.z - DD[1]) < 12 ? null : DD
      }
      frame(DD, JD) {
        if (this.markers.setRender(DD), !this.markers.hasMarkers()) return;
        const FD = this.getTarget();
        FD && this.markers.update(ex, FD.x, FD.y + 1, FD.z, JD);
        const kD = JD && this.getShownHome();
        kD && this.markers.update(yx, kD[0], 2, kD[1], JD)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(DD) {
        Gx(DD) !== Gx(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: DD
        });
        const JD = this.getTarget();
        this.nav.setGoal(JD && {
          x: JD.x,
          z: JD.z
        })
      }
      set(DD) {
        this.view = DD, this.zj(DD)
      }
      press(DD) {
        const JD = JSON.stringify(DD);
        this.pressed.has(JD) || (this.pressed.set(JD, setTimeout((() => {
          this.pressed.delete(JD)
        }), 3e3)), this.send(DD))
      }
      forgetPresses() {
        for (const DD of this.pressed.values()) clearTimeout(DD);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var DD;
        return null !== (DD = this.tries.getPending().at(-1)) && void 0 !== DD ? DD : this.confirmedHouse
      }
    }
    const Lx = "GreenvilleHousePickerTitle";

    function Sx() {}

    function fx(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(tx, null);
      const FD = JD.getView().picker;
      return (0, fD.jsx)(CJ.d, {
        show: null !== FD,
        forcePointerUnlock: null !== FD,
        close: Sx,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== FD && (0, fD.jsx)(nx, {
          picker: FD,
          controller: JD
        })
      })
    }

    function nx(DD) {
      let {
        picker: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, mD.I)();
      return (0, fD.jsxs)(FJ.e, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Lx,
        children: [(0, fD.jsx)("h2", {
          id: Lx,
          className: "GreenvilleHousePickerTitle",
          children: kD("greenvilleGame:tutPickerTitle")
        }), (0, fD.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: JD.houses.map((DD => {
            let {
              schemName: sD,
              icon: UD,
              titleKey: xD
            } = DD;
            const dD = sD === JD.selected;
            return (0, fD.jsxs)("button", {
              type: "button",
              className: yD()("GreenvilleHousePickerHouse", {
                Selected: dD
              }),
              "aria-pressed": dD,
              disabled: JD.movingIn,
              "data-pad-default-focus": dD || void 0,
              onClick: () => {
                FD.pe(sD)
              },
              children: [(0, fD.jsx)("img", {
                src: `/textures/games/greenville/${UD}`,
                alt: "",
                draggable: !1
              }), (0, fD.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: kD(`greenvilleGame:${xD}`)
              })]
            }, sD)
          }))
        }), (0, fD.jsx)(nJ.q, {
          className: "GreenvilleHousePickerMoveIn",
          loading: JD.movingIn,
          onClick: FD.moveIn,
          children: kD("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var qx = FD(66437),
      Ix = FD(2088),
      cx = FD(3062),
      Cx = FD(6409);

    function Zx(DD, JD, FD, kD, UD) {
      const xD = UD ? null : kD,
        {
          isTouchScreen: dD
        } = (0, TD.p)(["isTouchScreen"]),
        uD = (0, GD.b)(),
        pD = (0, sD.useRef)(1 / 0),
        zD = JD => () => performance.now() >= pD.current && !(0, Ix.t)() && null === DD.getView().picker && (JD(), !0),
        jD = !dD && !uD && (null !== FD || null !== xD),
        tD = (0, Cx.g)("hudCard", jD ? {
          yes: FD && zD(FD),
          no: xD && zD(xD)
        } : null);
      return (0, sD.useLayoutEffect)((() => {
        pD.current = tD ? performance.now() + cx.t : 1 / 0
      }), [tD, JD]), tD
    }

    function Vx(DD) {
      let {
        keyCode: JD
      } = DD;
      return (0, fD.jsx)(iD.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: JD,
        padHidesKey: !0
      })
    }
    const bx = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      Tx = new rk.c;

    function ix() {
      const [DD, JD] = (0, sD.useState)(null);
      return (0, sD.useLayoutEffect)((() => DD ? Tx.claim(DD) : void 0), [DD]), (0, fD.jsx)("div", {
        ref: JD,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function mx(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(tx, null);
      const FD = (0, hk.n)(yk.i),
        kD = (0, hD.s)("topCentre"),
        UD = (0, rk.e)(Tx),
        xD = FD ? UD : kD,
        [dD] = (0, sD.useState)((() => {
          const DD = document.createElement("div");
          return DD.style.display = "contents", DD
        }));
      (0, sD.useLayoutEffect)((() => {
        if (xD) return xD.append(dD), () => {
          dD.remove()
        }
      }), [xD, dD]);
      const uD = JD.getView().card;
      return xD && (0, bD.createPortal)((0, fD.jsxs)(fD.Fragment, {
        children: ["step" === (null === uD || void 0 === uD ? void 0 : uD.kind) && (0, fD.jsx)(Kx, {
          card: uD,
          controller: JD,
          wide: !FD
        }), "jobs" === (null === uD || void 0 === uD ? void 0 : uD.kind) && (0, fD.jsx)(Ex, {
          card: uD,
          controller: JD,
          wide: !FD
        })]
      }), dD)
    }

    function Kx(DD) {
      let {
        card: JD,
        controller: FD,
        wide: kD
      } = DD;
      const {
        t: sD
      } = (0, mD.I)(), {
        isTouchScreen: UD
      } = (0, TD.p)(["isTouchScreen"]), xD = sD(`greenvilleGame:${JD.lineKey}${JD.byDevice&&UD?"Touch":""}`, {
        count: (0, DJ.f)(JD.count),
        goal: (0, DJ.f)(JD.goal),
        target: JD.target && sD(JD.target.labelKey)
      }), dD = JD.goal > 0, uD = JD.skippable ? () => {
        FD.skip(JD.owner)
      } : null, pD = Mx(), zD = Zx(FD, Gx(JD), "go" === JD.action ? FD.go : null, uD, pD.compact), jD = "go" === JD.action && (0, fD.jsxs)(nJ.q, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: FD.go,
        children: [sD("greenvilleGame:tutGo"), zD && (0, fD.jsx)(Vx, {
          keyCode: "KeyY"
        })]
      });
      return (0, fD.jsx)(Nx, {
        wide: kD,
        fold: pD,
        heading: (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: xD
          }), dD && (0, fD.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, DJ.f)(Math.min(JD.count, JD.goal)), "/", (0, DJ.f)(JD.goal)]
          })]
        }),
        compactAction: jD,
        body: dD && (0, fD.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, fD.jsx)("span", {
            style: {
              width: `${Math.min(100,100*JD.count/JD.goal)}%`
            }
          })
        }),
        actions: (jD || uD) && (0, fD.jsxs)(fD.Fragment, {
          children: [jD, uD && (0, fD.jsx)(Yx, {
            owner: JD.owner,
            skip: uD,
            showKey: zD
          })]
        })
      })
    }

    function Ex(DD) {
      let {
        card: JD,
        controller: FD,
        wide: kD
      } = DD;
      const {
        t: sD
      } = (0, mD.I)(), UD = () => {
        FD.skip("guide")
      }, xD = Mx(), dD = Zx(FD, Gx(JD), null, UD, xD.compact);
      return (0, fD.jsx)(Nx, {
        wide: kD,
        fold: xD,
        jobs: !0,
        heading: (0, fD.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: sD("greenvilleGame:tutJobsTitle")
        }),
        body: (0, fD.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: JD.places.map((DD => (0, fD.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, fD.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, fD.jsx)(rD.c, {
                itemName: Tk[bx[DD]],
                amount: 0
              })
            }), (0, fD.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: mk(sD, DD)
            }), (0, fD.jsx)(nJ.q, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                FD.goTo(DD)
              },
              children: sD("greenvilleGame:tutGo")
            })]
          }, DD)))
        }),
        actions: (0, fD.jsx)(Yx, {
          owner: "guide",
          skip: UD,
          showKey: dD
        })
      })
    }

    function Yx(DD) {
      let {
        owner: JD,
        skip: FD,
        showKey: kD
      } = DD;
      const {
        t: sD
      } = (0, mD.I)();
      return (0, fD.jsxs)(nJ.l, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: FD,
        children: [sD("guide" === JD ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), kD && (0, fD.jsx)(Vx, {
          keyCode: "KeyX"
        })]
      })
    }

    function Mx() {
      const DD = (0, qx.g)(),
        [JD, FD] = (0, sD.useState)(!1);
      return {
        phone: DD,
        expanded: JD,
        setExpanded: FD,
        compact: DD && !JD
      }
    }

    function Nx(DD) {
      let {
        wide: JD,
        fold: {
          phone: FD,
          expanded: kD,
          setExpanded: sD,
          compact: UD
        },
        jobs: xD = !1,
        heading: dD,
        compactAction: uD,
        body: pD,
        actions: zD
      } = DD;
      return (0, fD.jsxs)(FJ.e, {
        level: 3,
        surface: "hud",
        className: yD()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: JD,
          Jobs: xD,
          Compact: UD
        }),
        children: [(0, fD.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, fD.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [FD && (0, fD.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": kD,
              ...(0, cU.g)((() => {
                sD(!kD)
              }), "pointerup"),
              children: [dD, (0, fD.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: kD ? "\u25b4" : "\u25be"
              })]
            }), !FD && dD, UD && uD]
          }), !UD && pD]
        }), !UD && zD && (0, fD.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: zD
        })]
      })
    }

    function ax(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(tx, null), (0, BD.i)(DU, null);
      const {
        isTouchScreen: FD
      } = (0, TD.p)(["isTouchScreen"]), {
        t: kD
      } = (0, mD.I)(), sD = JD.getTarget(), UD = JD.getShownHome();
      return null === sD && null === UD ? null : (0, fD.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== sD && (0, fD.jsx)(Bs, {
          bind: JD.markers.bindMarker(ex),
          look: "house",
          label: kD(sD.labelKey),
          extra: FD && (0, fD.jsx)(fJ.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, fD.jsx)(fJ.e, {
            name: "flag"
          })
        }), null !== UD && (0, fD.jsx)(Bs, {
          bind: JD.markers.bindMarker(yx),
          look: "house",
          label: kD("greenvilleGame:tutMarkHome"),
          children: (0, fD.jsx)(fJ.e, {
            name: "house"
          })
        })]
      })
    }
    var Rx = FD(66785),
      Hx = FD(66792);
    class ox {
      constructor(DD, JD, FD) {
        this.api = DD, this.localPlayerId = JD, this.muffle = FD, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), DD.preloadSounds(["thunderRain"])
      }
      strike(DD, JD, FD) {
        const kD = this.api.getCameraPosition(),
          sD = Math.hypot(kD[0] - DD, kD[2] - JD);
        if (sD > 160) return;
        if ("underground" !== this.muffle()) {
          var UD;
          const DD = .55 * (1 - .6 * sD / 160) * (FD ? .35 : 1);
          null === (UD = this.flashAnimation) || void 0 === UD || UD.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: DD,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const xD = setTimeout((() => {
          this.thunders.delete(xD), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - sD / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), sD / 60 * 1e3);
        this.thunders.add(xD)
      }
      dispose() {
        var DD;
        null === (DD = this.flashAnimation) || void 0 === DD || DD.cancel(), this.flash.remove();
        for (const JD of this.thunders) clearTimeout(JD);
        this.thunders.clear()
      }
    }
    const gx = {
        rain: {
          style: Hx.e,
          rate: .6
        },
        storm: {
          style: Hx.e,
          rate: 1
        },
        snow: {
          style: {
            ...Hx.g,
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
    class Px {
      constructor(DD, JD, FD) {
        this.api = DD, this.localPlayerId = JD, this.name = FD, this.sound = null, DD.preloadSounds([FD])
      }
      set(DD, JD) {
        0 === DD ? this.stop() : this.sound ? this.sound.setRelativeVolume(DD).setMuffle(JD) : this.sound = this.api.playSound(this.localPlayerId, this.name, DD, 1, void 0, !0).setMuffle(JD)
      }
      stop() {
        var DD;
        null === (DD = this.sound) || void 0 === DD || DD.stop(), this.sound = null
      }
    }
    class lx {
      constructor(DD, JD, FD) {
        this.api = DD, this.localPlayerId = JD, this.publishWeather = FD, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new ox(DD, JD, (() => this.muffle())), this.rain = new Px(DD, JD, "rainLoop"), this.roofPatter = new Px(DD, JD, "rainOnRoofLoop"), DD.prepareSoundMuffle("underground")
      }
      mj(DD) {
        if ("weather" === DD[0]) this.weather = DD[1], this.publishWeather(this.weather);
        else if ("lightning" === DD[0]) {
          var JD, FD;
          this.lightning.strike(DD[1], DD[2], null !== (JD = null === (FD = this.precipitation) || void 0 === FD ? void 0 : FD.isRoofed()) && void 0 !== JD && JD)
        } else this.inCabin = DD[1]
      }
      getWeather() {
        return this.weather
      }
      frame(DD, JD) {
        this.inSewers = JD;
        const FD = performance.now(),
          kD = 0 === this.lastMs ? 0 : Math.min(FD - this.lastMs, 250);
        if (this.lastMs = FD, this.shown !== this.weather && 0 === this.strength) {
          var sD, UD;
          this.shown = this.weather;
          const DD = null === (sD = gx[this.shown]) || void 0 === sD ? void 0 : sD.style;
          var xD;
          if (DD && DD !== (null === (UD = this.precipitation) || void 0 === UD ? void 0 : UD.style)) null === (xD = this.precipitation) || void 0 === xD || xD.dispose(), this.precipitation = new Rx.d(this.api, DD)
        }
        const dD = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = dD > this.strength ? Math.min(dD, this.strength + kD / 2e4) : Math.max(dD, this.strength - kD / 2e4);
        const uD = gx[this.shown];
        uD && this.precipitation.onAfterRender(DD, this.strength * uD.rate);
        const pD = (null === uD || void 0 === uD ? void 0 : uD.style) === Hx.e ? this.strength * uD.rate : 0;
        this.rain.set(.35 * pD, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * pD : 0, null)
      }
      dispose() {
        var DD;
        null === (DD = this.precipitation) || void 0 === DD || DD.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Ox = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Qx = {
        clear: Ox,
        rain: {
          ...Ox,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Ox,
          deliveryGold: 1.5
        },
        snow: {
          ...Ox,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Ox,
          smugglerPrice: .75
        }
      },
      Xx = {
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

    function wx(DD) {
      let {
        controller: JD
      } = DD;
      (0, BD.i)(vx, null);
      const {
        t: FD
      } = (0, mD.I)(), kD = JD ? JD.getWeather() : "clear";
      if ("clear" === kD) return null;
      const {
        modifier: sD,
        icon: UD,
        nameKey: xD,
        perkKey: dD,
        perk: uD
      } = Xx[kD], pD = FD(dD, {
        percent: Math.round(100 * Math.abs(Qx[kD][uD] - 1))
      });
      return (0, fD.jsx)(hD.c, {
        placement: "statBars",
        children: (0, fD.jsxs)("div", {
          className: yD()("GreenvilleWeatherChip", sD),
          role: "img",
          "aria-label": `${FD(xD)}: ${pD}`,
          children: [(0, fD.jsx)(fJ.e, {
            name: UD,
            className: "GreenvilleWeatherChipIcon"
          }), (0, fD.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: pD
          })]
        })
      })
    }
    const Wx = function(DD, JD, FD, kD) {
      let zD, {
        localPlayerId: eD
      } = kD;
      const yD = new Rk((DD => {
          UD.h.zj(ak, DD)
        })),
        hD = new tD((DD => {
          UD.h.zj(jD, DD)
        }), yD.holdFor),
        rD = {
          onGain: () => {
            zD.playSound(eD, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (DD, JD) => {
            zD.playSound(eD, "pickUp", .3, 1 + .5 * DD / Math.max(1, JD - 1))
          }
        },
        GD = [],
        BD = {
          open: DD => {
            for (const JD of GD) JD !== DD && JD.onMenuClosed();
            (0, uD.B)()
          },
          close: uD.k,
          dismiss: uD.m
        },
        LD = new fF((DD => {
          UD.h.zj(LF, DD)
        }), BD, ((DD, JD) => {
          zD.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: DD,
            greenvilleOreSellRequestId: JD
          })
        })),
        SD = new SJ((DD => {
          UD.h.zj(BJ, DD)
        }), BD, ((DD, JD) => {
          zD.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: DD,
            greenvilleDemolitionPickRequestId: JD
          })
        })),
        fD = new oJ((DD => {
          UD.h.zj(RJ, DD)
        }), BD, ((DD, JD) => {
          zD.sendMessageToServer("greenvilleGaragePick", {
            garageCar: DD,
            greenvilleGaragePickRequestId: JD
          })
        })),
        nD = new Wk((DD => {
          UD.h.zj(Qk, DD)
        })),
        qD = new jk((DD => {
          UD.h.zj(pk, DD)
        }), (DD => {
          UD.h.zj(zk, DD)
        })),
        ID = new kU(function(DD) {
          return "profIsland" === DD ? TU : bU
        }(FD), (DD => {
          UD.h.zj(As, DD)
        }), (DD => {
          UD.h.zj(DU, DD)
        }), (DD => {
          UD.h.zj(JU, DD)
        })),
        cD = new Is((DD => {
          UD.h.zj(ns, DD)
        }), BD, ID);
      let CD = null,
        ZD = null,
        VD = null,
        bD = null;
      const TD = new AJ((DD => {
          UD.h.zj(wJ, DD)
        }), (DD => {
          UD.h.zj(WJ, DD)
        }), BD, (DD => {
          zD.sendMessageToServer("greenvilleLumberAction", DD)
        })),
        iD = new HF((DD => {
          UD.h.zj(NF, DD)
        }), (DD => {
          UD.h.zj(aF, DD)
        }), BD, (DD => {
          zD.sendMessageToServer("greenvilleFarmAction", DD)
        })),
        mD = new RU((DD => {
          UD.h.zj(NU, DD)
        }), BD, ((DD, JD, FD) => {
          zD.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: DD,
            smugglerSlot: JD,
            greenvilleSmuggleRequestId: FD
          })
        }), (() => {
          (0, xD.d)(zD, eD)
        }));
      GD.push(LD, SD, fD, TD, iD, mD, cD);
      let KD = null,
        ED = null,
        YD = null;
      return {
        onCreate: DD => {
          zD = DD, ID.start(DD), CD = new fs(nD), ZD = new es(DD, nD), bD = FD ? null : new lx(DD, eD, (DD => {
            UD.h.zj(vx, DD)
          })), VD = new Bx(new pD.b(Ss, "greenvilleGame:marketDistance"), (DD => {
            UD.h.zj(tx, DD)
          }), (JD => {
            DD.sendMessageToServer("greenvilleTutorialAction", JD)
          }), yD.celebrate, ID), KD = (0, uD.M)((0, sD.createElement)(sD.Fragment, null, (0, sD.createElement)(dx, {
            controller: qD,
            nav: ID
          }), (0, sD.createElement)(XD, {
            controller: hD
          }), (0, sD.createElement)(Pk, {
            controller: yD
          }), (0, sD.createElement)(rs, {
            market: nD,
            markers: CD
          }), (0, sD.createElement)(ax, {
            controller: VD
          }), (0, sD.createElement)(fx, {
            controller: VD
          }), (0, sD.createElement)(Fs, {
            controller: nD
          }), (0, sD.createElement)(mx, {
            controller: VD
          }), (0, sD.createElement)(KU, {
            controller: qD
          }), (0, sD.createElement)(wx, {
            controller: bD
          }), (0, sD.createElement)(Kk, {
            controller: qD
          }, (0, sD.createElement)(ix), (0, sD.createElement)(CU, {
            controller: ID,
            onOpen: cD.open
          }), (0, sD.createElement)(zJ, {
            sounds: rD
          }), (0, sD.createElement)(uk, {
            controller: iD
          }), (0, sD.createElement)(ss, {
            controller: nD
          }), (0, sD.createElement)(BF, {
            controller: TD
          })), (0, sD.createElement)(YU, {
            controller: qD
          })), {
            content: (0, sD.createElement)(sD.Fragment, null, (0, sD.createElement)(cF, {
              controller: LD
            }), (0, sD.createElement)(aJ, {
              controller: SD
            }), (0, sD.createElement)(PJ, {
              controller: fD
            }), (0, sD.createElement)(GF, {
              controller: TD
            }), (0, sD.createElement)(xk, {
              controller: iD
            }), (0, sD.createElement)(XU, {
              controller: mD
            }), (0, sD.createElement)(qU, {
              controller: cD,
              nav: ID
            })),
            onClose: () => {
              for (const DD of GD) DD.onMenuClosed()
            }
          }), ED = (0, uD.H)(cD.open), YD = (0, dD.v)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: cD.open
          })
        },
        onClose: () => {
          var DD;
          KD(), ED(), YD(), ID.dispose(), yD.dispose(), hD.dispose(), LD.dropPresses(), SD.dropPresses(), fD.dropPresses(), CD.waypoints.dispose(), ZD.dispose(), TD.dropPresses(), iD.dropPresses(), VD.dispose(), mD.dropPresses(), null === (DD = bD) || void 0 === DD || DD.dispose()
        },
        onAfterRender: (DD, JD) => {
          var FD;
          const kD = zD.getPositionView(eD);
          CD.frame(JD, kD), ZD.frame(), VD.frame(JD, kD), ID.frame(JD, kD, zD.isLocalPlayerInVehicle()), null === (FD = bD) || void 0 === FD || FD.frame(JD.cameraPosition, ID.isInSewers())
        },
        onReceivedMessageFromServer: (DD, JD) => {
          "greenvilleBackpack" === DD ? hD.mj(JD) : "greenvilleOreBuyer" === DD ? LD.mj(JD) : "greenvilleLumberMill" === DD ? TD.mj(JD) : "greenvilleDemolition" === DD ? SD.mj(JD) : "greenvilleGarage" === DD ? fD.mj(JD) : "greenvilleFarmBoard" === DD ? iD.mj(JD) : "greenvilleSmuggler" === DD ? mD.mj(JD) : "greenvilleMarket" === DD ? nD.mj(JD) : "greenvilleHud" === DD ? qD.mj(JD) : "greenvilleLevelUp" === DD ? yD.mj(JD) : "greenvillePlots" === DD ? ID.mj(JD) : "greenvilleMapMarkers" === DD ? ID.receiveMarkers(JD) : "greenvilleTutorial" === DD ? VD.mj(JD) : "greenvilleWeather" === DD && bD.mj(JD)
        }
      }
    }
  },
  66702: (DD, JD, FD) => {
    function kD(DD) {
      return document.querySelector(`.HotBar [data-inven-idx="${DD}"]`)
    }
    FD.d(JD, {
      b: () => kD
    })
  },
  66437: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      g: () => dD,
      k: () => xD
    });
    var kD = FD(1129);
    const sD = "(max-height: 420px), (max-width: 650px)";

    function UD() {
      return (0, kD.d)(sD)
    }

    function xD(DD) {
      return (0, kD.i)(sD, DD)
    }

    function dD() {
      return (0, kD.f)(sD)
    }
  },
  66439: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => UD
    });
    const kD = new WeakMap;

    function sD(DD) {
      let JD = kD.get(DD);
      return JD || (JD = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, kD.set(DD, JD)), JD
    }

    function UD(DD, JD) {
      const FD = sD(DD);
      FD.hidden !== JD && (FD.hidden = JD, DD.hidden = JD)
    }

    function xD(DD, JD, FD) {
      const kD = sD(DD);
      kD.x === JD && kD.y === FD || (kD.x = JD, kD.y = FD, DD.style.translate = `${JD}vw ${FD}vh`)
    }
  },
  43086: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => xD
    });
    var kD = FD(12684);
    const sD = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      UD = [150, 150, 150],
      xD = -2147483648;
    class dD {
      constructor(DD) {
        this.averages = DD, this.byId = new Map
      }
      get(DD) {
        var JD, FD, xD, dD, uD;
        const pD = this.byId.get(DD);
        if (void 0 !== pD) return pD;
        const zD = null !== (JD = null === (FD = kD.h[DD]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : "",
          jD = zD.split("|")[0],
          tD = null !== (xD = this.averages[zD]) && void 0 !== xD ? xD : this.averages[jD],
          eD = null !== (dD = null !== (uD = null === tD || void 0 === tD ? void 0 : tD[0]) && void 0 !== uD ? uD : sD[jD]) && void 0 !== dD ? dD : 0 === (null === tD || void 0 === tD ? void 0 : tD.length) ? null : UD;
        return this.byId.set(DD, eD), eD
      }
      getDrawnIds() {
        const DD = new Uint8Array(65536);
        for (let JD = 1; JD < 65536; JD++) void 0 !== kD.h[JD] && null !== this.get(JD) && (DD[JD] = 1);
        return DD
      }
      drawPixel(DD, JD, FD, kD, sD, UD) {
        const dD = function(DD, JD, FD) {
            const kD = DD - JD + (DD - FD);
            return Math.max(.65, Math.min(1.2, .97 + .055 * kD))
          }(kD, sD === xD ? kD : sD, UD === xD ? kD : UD),
          uD = this.get(FD);
        DD[JD] = uD[0] * dD, DD[JD + 1] = uD[1] * dD, DD[JD + 2] = uD[2] * dD, DD[JD + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);