export const id = 23;
export const ids = [23];
export const modules = {
  41428: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    const kO = [{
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

    function LO(OO, yO, EO) {
      const LO = Math.abs(OO - yO),
        zO = Date.now() - EO;
      for (const nO of kO)
        if (OO < nO.maxDist) return LO >= nO.hardUpdateDist || zO > nO.timeBetweenSoftChecks && LO >= nO.softUpdateDist;
      return !1
    }
  },
  42026: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO
    });
    var kO = EO(42032);
    async function LO() {
      const {
        averageColors: OO
      } = await EO.e(10).then((() => EO(38471)));
      return new kO.e(OO)
    }
  },
  65550: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO
    });
    var kO = EO(41428),
      LO = EO(1358),
      zO = EO(1400),
      nO = EO(65316),
      dO = EO(65554);
    class BO {
      constructor(OO, yO) {
        var EO;
        this.classes = OO, this.distanceKey = yO, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.zt = !1, this.kR = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.kR), null === (EO = window.visualViewport) || void 0 === EO || EO.addEventListener("resize", this.kR)
      }
      bindMarker(OO) {
        const yO = this.refs.get(OO);
        if (yO) return yO;
        const EO = yO => {
          var kO;
          null === (kO = this.markers.get(OO)) || void 0 === kO || kO.stopObserving(), this.markers.delete(OO), yO && !this.zt ? (this.markers.set(OO, this.mount(yO)), this.refs.set(OO, EO)) : this.refs.delete(OO)
        };
        return this.refs.set(OO, EO), EO
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(OO) {
        this.render = OO
      }
      update(OO, yO, EO, kO, LO) {
        const zO = this.markers.get(OO);
        zO && (zO.target ??= [0, 0, 0], zO.target[0] = yO, zO.target[1] = EO, zO.target[2] = kO, this.place(zO), this.tO(zO, LO && Math.hypot(yO - LO[0], EO - LO[1], kO - LO[2])))
      }
      toggleClass(OO, yO, EO) {
        var kO;
        null === (kO = this.markers.get(OO)) || void 0 === kO || kO.root.classList.toggle(yO, EO)
      }
      dispose() {
        var OO;
        this.zt = !0, window.removeEventListener("resize", this.kR), null === (OO = window.visualViewport) || void 0 === OO || OO.removeEventListener("resize", this.kR);
        for (const yO of this.markers.values()) yO.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(OO) {
        const {
          render: yO,
          viewport: EO
        } = this;
        if (!yO || !OO.target) return;
        const kO = (50 - yO.screenBandPct.y) / 100 * EO.height,
          LO = {
            x: OO.halfSize.width + 8,
            top: OO.halfSize.height + 8,
            bottom: OO.halfSize.height + OO.labelsBelow + kO
          },
          zO = yO.projectWorldPosToViewport(OO.target),
          BO = null !== zO && void 0 !== zO ? zO : yO.projectWorldPosToScreenPos(OO.target),
          HO = (0, dO.c)({
            x: BO.x,
            y: BO.y,
            text: zO
          }, LO, EO);
        (0, nO.e)(OO.root, Math.round(100 * HO.x) / 100, Math.round(100 * HO.y) / 100)
      }
      tO(OO, yO) {
        if (null === yO) return void(null !== OO.metres && (OO.metres = null, OO.distance.textContent = ""));
        const EO = Date.now();
        (null === OO.metres || (0, kO.d)(yO, OO.metres, OO.metresShownAt)) && (OO.metres = Math.round(yO), OO.metresShownAt = EO, OO.distance.textContent = (0, LO.x)(zO.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(OO.metres)
        }))
      }
      mount(OO) {
        const yO = {
            root: OO,
            distance: OO.querySelector(`.${this.classes.distance}`),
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
          EO = OO.querySelector(`.${this.classes.labels}`),
          kO = new ResizeObserver((() => {
            yO.halfSize = {
              width: Math.max(OO.offsetWidth, EO.offsetWidth) / 2,
              height: OO.offsetHeight / 2
            }, yO.labelsBelow = EO.offsetTop + EO.offsetHeight - OO.offsetHeight, this.place(yO)
          }));
        return kO.observe(OO, {
          box: "border-box"
        }), kO.observe(EO, {
          box: "border-box"
        }), yO.stopObserving = () => {
          kO.disconnect()
        }, yO
      }
    }
  },
  65138: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      g: () => nO,
      k: () => dO,
      n: () => HO,
      r: () => hO,
      t: () => VO,
      x: () => QO
    });
    const kO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      LO = [0, 1, 2, 0, 2, 3],
      zO = [4, 5];

    function nO(OO, yO, EO, kO, LO) {
      for (let nO = 0; nO < 6; nO++) zO.includes(nO) === LO && tO(OO, yO, EO, kO, nO)
    }

    function dO(OO, yO, EO, kO) {
      for (let LO = 0; LO < 6; LO++) tO(OO, yO, EO, kO, LO)
    }

    function BO(OO, yO, EO, kO, LO) {
      for (let zO = 0; zO < 3; zO++) {
        const [nO, BO] = [(zO + 1) % 3, (zO + 2) % 3];
        for (const HO of [-1, 1])
          for (const QO of [-1, 1]) {
            const hO = [EO[0], EO[1], EO[2]];
            hO[nO] += HO * kO[nO] / 2, hO[BO] += QO * kO[BO] / 2;
            const VO = [LO, LO, LO];
            VO[zO] = kO[zO] + LO, dO(OO, yO, hO, VO)
          }
      }
    }

    function HO(OO, yO, EO, zO, nO) {
      for (let dO = 0; dO < 6; dO++)
        for (const BO of [0, 1]) {
          const [HO, QO, hO] = [BO + 2, BO + 1, (BO + 3) % 4], VO = OO.length / 3;
          for (const [yO, LO] of [
              [BO, QO],
              [HO, QO],
              [HO, hO],
              [BO, hO]
            ])
            for (let BO = 0; BO < 3; BO++) {
              const HO = kO[3 * (4 * dO + yO) + BO],
                QO = kO[3 * (4 * dO + LO) + BO];
              OO.push((HO + (QO - HO) * nO) * zO / 2 + EO[BO])
            }
          for (const OO of LO) yO.push(VO + OO)
        }
    }

    function QO(OO, yO, EO) {
      const kO = [yO[0] - OO[0], yO[1] - OO[1], yO[2] - OO[2]],
        LO = [(OO[0] + yO[0]) / 2, (OO[1] + yO[1]) / 2, (OO[2] + yO[2]) / 2],
        zO = [];
      for (let nO = 0; nO < 3; nO++) {
        const dO = (nO + 1) % 3,
          BO = (nO + 2) % 3;
        for (const HO of [OO[dO], yO[dO]])
          for (const QO of [OO[BO], yO[BO]]) {
            const OO = [0, 0, 0],
              yO = [EO, EO, EO];
            OO[nO] = LO[nO], yO[nO] = kO[nO] + EO, OO[dO] = HO, OO[BO] = QO, zO.push([OO, yO])
          }
      }
      return zO
    }

    function hO(OO, yO, EO) {
      const kO = yO[0][0],
        LO = [],
        zO = [];
      for (const [nO, BO] of yO) dO(LO, zO, [nO[0] - kO[0], nO[1] - kO[1], nO[2] - kO[2]], BO);
      return OO.createGameMesh({
        positions: LO,
        indices: zO
      }, EO, kO)
    }

    function VO(OO, yO, EO, kO) {
      const LO = [],
        zO = [];
      for (const [nO, BO, HO, QO, hO, VO] of yO) dO(LO, zO, [QO + .5, hO + .5, VO + .5], [nO, BO, HO]);
      return OO.createGameMesh({
        positions: LO,
        indices: zO
      }, EO, kO)
    }

    function tO(OO, yO, EO, zO, nO) {
      let [dO, BO, HO] = EO, [QO, hO, VO] = zO;
      const tO = OO.length / 3;
      for (let LO = 4 * nO; LO < 4 * nO + 4; LO++) OO.push(kO[3 * LO] * QO / 2 + dO, kO[3 * LO + 1] * hO / 2 + BO, kO[3 * LO + 2] * VO / 2 + HO);
      for (const kO of LO) yO.push(tO + kO)
    }
  },
  65306: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      h: () => dO
    });
    var kO = EO(404),
      LO = EO(38100),
      zO = EO(5807);

    function nO(OO) {
      const yO = (0, zO.b)(OO);
      return (0, kO.Db)(OO, void 0 === yO ? void 0 : (0, LO.displayNameOf)(yO))
    }

    function dO(OO, yO) {
      return OO(nO(yO))
    }
  },
  65565: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => Mn
    });
    const kO = ["market", "demolition", "mining", "woodcutting", "farming"];
    var LO = EO(58),
      zO = EO(24),
      nO = EO(65568),
      dO = EO(4119),
      BO = EO(4114),
      HO = EO(65550),
      QO = EO(4524);
    const hO = "greenvilleBackpackView";
    class VO {
      constructor(OO, yO) {
        this.Bh = OO, this.onCentredBurst = yO, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Th(OO) {
        if ("hide" === OO[0]) this.view = null;
        else if ("show" === OO[0]) {
          var yO, EO;
          const [, kO, LO, zO, nO] = OO;
          this.view = {
            bag: kO,
            capacity: LO,
            shardsPerItem: zO,
            pile: nO.flatMap((OO => {
              let [yO, EO] = OO;
              return Array(EO).fill(yO)
            })),
            total: nO.reduce(((OO, yO) => {
              let [, EO] = yO;
              return OO + EO
            }), 0),
            contents: nO,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (yO = null === (EO = this.view) || void 0 === EO ? void 0 : EO.unload) && void 0 !== yO ? yO : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${OO[0]} with no backpack shown`);
          if ("unload" === OO[0]) {
            const yO = this.view.total >= this.view.capacity && !(0, QO.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: OO[1],
                bursting: yO
              }
            }, yO && this.startBurst()
          } else {
            var kO, LO;
            const yO = OO[1],
              EO = this.view.contents.find((OO => {
                let [EO] = OO;
                return EO === yO
              })),
              zO = this.view.contents.filter((OO => {
                let [EO] = OO;
                return EO !== yO
              })),
              nO = null !== (kO = null === EO || void 0 === EO ? void 0 : EO[1]) && void 0 !== kO ? kO : 0,
              dO = null !== (LO = null === EO || void 0 === EO ? void 0 : EO[2]) && void 0 !== LO ? LO : 0;
            "shard" === OO[0] ? this.view = {
              ...this.view,
              contents: [...zO, [yO, nO, dO + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...zO, [yO, nO + 1, 0]],
              pile: [...this.view.pile, yO],
              arrival: {
                item: yO,
                token: ++this.arrivalToken,
                fromShards: dO > 0
              }
            }
          }
        }
        this.Bh(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var OO;
          this.burstTimer = null;
          const yO = null === (OO = this.view) || void 0 === OO ? void 0 : OO.unload;
          yO && (this.view = {
            ...this.view,
            unload: {
              ...yO,
              bursting: !1
            }
          }, this.Bh(this.view))
        }), 900)
      }
    }
    var tO = EO(1230),
      gO = EO.n(tO),
      wO = EO(41363),
      bO = EO(2574),
      DO = EO(4988),
      UO = EO(1759);
    const RO = EO.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const KO = EO.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var cO = EO(1265);
    const FO = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: RO,
          front: KO
        }
      },
      fO = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      GO = (0, LO.forwardRef)((function(OO, yO) {
        let {
          bag: EO,
          contents: kO,
          pile: LO,
          capacity: zO,
          full: nO,
          children: dO
        } = OO;
        const BO = FO[EO];
        return (0, cO.jsxs)("div", {
          ref: yO,
          className: gO()("GreenvilleBackpackBag", BO.className, {
            Full: nO
          }),
          children: [dO, (0, cO.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: BO.back,
            alt: "",
            draggable: !1
          }), "rucksack" === EO && (0, cO.jsx)(vO, {
            contents: kO,
            capacity: zO
          }), "basket" === EO && (0, cO.jsx)(JO, {
            pile: LO
          }), null !== BO.front && (0, cO.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: BO.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function ZO() {
      for (const {
          back: OO,
          front: yO
        }
        of Object.values(FO))
        for (const EO of null === yO ? [OO] : [OO, yO]) {
          const OO = new Image;
          OO.src = EO, OO.decode().catch((OO => {
            console.error("[greenville] bag art failed to load", EO, OO)
          }))
        }
    }

    function vO(OO) {
      let {
        contents: yO,
        capacity: EO
      } = OO;
      const kO = [...yO].sort(((OO, yO) => {
        let [EO] = OO, [kO] = yO;
        return EO.localeCompare(kO)
      }));
      let LO = 0;
      return (0, cO.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: kO.map((OO => {
          let [yO, kO] = OO;
          const zO = Math.min(1 - LO, kO / EO),
            nO = (0, cO.jsx)(pO, {
              item: yO,
              below: LO,
              share: zO
            }, yO);
          return LO += zO, nO
        }))
      })
    }

    function JO(OO) {
      let {
        pile: yO
      } = OO;
      return (0, cO.jsx)(cO.Fragment, {
        children: yO.map(((OO, yO) => {
          const [EO, kO, LO] = fO[yO];
          return (0, cO.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${EO}%`,
              top: `${kO}%`,
              rotate: `${LO}deg`
            },
            children: (0, cO.jsx)(bO.c, {
              itemName: OO,
              amount: 0
            })
          }, yO)
        }))
      })
    }
    const pO = (0, LO.memo)((function(OO) {
      let {
        item: yO,
        below: EO,
        share: kO
      } = OO;
      return (0, cO.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${EO})`,
          height: `calc(var(--rise) * ${kO} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((OO, EO) => (0, cO.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, cO.jsx)(bO.c, {
            itemName: yO,
            amount: 0
          })
        }, EO)))
      })
    }));
    var mO = EO(74),
      jO = EO(21),
      sO = EO(2400),
      oO = EO(1358);
    const iO = [{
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

    function lO(OO, yO) {
      const EO = OO.getBoundingClientRect(),
        kO = yO.left + yO.width / 2 - (EO.left + EO.width / 2);
      return OO.animate([{
        transform: `translate(${kO}px, ${yO.bottom-EO.bottom}px) scale(${yO.width/EO.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function TO(OO) {
      let {
        view: yO,
        bursting: EO,
        leaving: kO,
        bagRef: zO,
        cornerBag: nO,
        leftFrom: dO
      } = OO;
      const {
        t: BO
      } = (0, oO.B)(), {
        isTouchScreen: HO
      } = (0, jO.r)(["isTouchScreen"]), hO = (0, LO.useRef)(null), VO = (0, LO.useRef)(EO).current;
      return (0, LO.useLayoutEffect)((() => {
        const OO = hO.current,
          yO = VO || (0, QO.b)() ? null : lO(OO, nO.current.getBoundingClientRect());
        return () => {
          dO.current = OO.getBoundingClientRect(), null === yO || void 0 === yO || yO.cancel()
        }
      }), [VO, nO, dO]), (0, LO.useLayoutEffect)((() => {
        if (!EO || (0, QO.b)()) return;
        const OO = zO.current.animate(iO, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          OO.cancel()
        }
      }), [EO, zO]), (0, mO.createPortal)((0, cO.jsxs)("div", {
        className: gO()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === yO.bag,
          Bursting: EO,
          Leaving: kO
        }),
        role: "status",
        children: [(0, cO.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: BO("basket" === yO.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, cO.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, cO.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, cO.jsx)("div", {
            ref: hO,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, cO.jsx)(GO, {
              ref: zO,
              bag: yO.bag,
              contents: yO.contents,
              pile: yO.pile,
              capacity: yO.capacity,
              full: !EO
            })
          })]
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === yO.bag && BO("greenvilleGame:basketReturnClerk"), "rucksack" === yO.bag && HO && BO("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === yO.bag && !HO && (0, cO.jsxs)(cO.Fragment, {
            children: [(0, cO.jsx)(sO.c, {
              noaAction: "SpecialAction2"
            }), BO("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var uO = EO(2436),
      qO = EO(65576);
    const xO = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let NO = 1;

    function IO(OO) {
      let {
        x: yO,
        y: EO
      } = OO;
      return {
        x: Math.min(Math.max(yO, 32), window.innerWidth - 32),
        y: Math.min(Math.max(EO, 32), window.innerHeight - 32)
      }
    }

    function YO(OO) {
      let {
        unload: yO,
        from: EO
      } = OO;
      const kO = (0, DO.e)(),
        [zO, nO] = (0, LO.useState)([]),
        [dO, BO] = (0, LO.useState)([]),
        HO = (0, LO.useRef)(null),
        hO = (0, LO.useRef)(null === yO || void 0 === yO ? void 0 : yO.token);
      (0, LO.useLayoutEffect)((() => {
        if (null !== yO && yO.token !== hO.current && (hO.current = yO.token, !kO && !(0, QO.b)())) {
          const OO = function(OO, yO) {
            const EO = Math.max(1, Math.min(4, Math.floor(14 / OO.items.length))),
              kO = [];
            for (const [zO, nO] of OO.items) {
              const OO = Math.min(nO, EO);
              for (let yO = 0; yO < OO; yO++) kO.push({
                item: zO,
                gain: yO === OO - 1 ? nO : null
              })
            }
            const LO = {
              x: yO.left + yO.width / 2,
              y: yO.top + .55 * yO.height
            };
            return kO.map(((OO, EO) => {
              let {
                item: zO,
                gain: nO
              } = OO;
              const dO = (240 * (EO + .5) / kO.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                BO = yO.height * (.6 + .35 * Math.random());
              return {
                id: NO++,
                item: zO,
                order: EO,
                from: LO,
                burstTo: IO({
                  x: LO.x + Math.cos(dO) * BO,
                  y: LO.y + Math.sin(dO) * BO
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: nO
              }
            }))
          }(yO, EO.current.getBoundingClientRect());
          nO((yO => [...yO, ...OO]))
        }
      }), [yO]), (0, LO.useEffect)((() => () => {
        var OO;
        null === (OO = HO.current) || void 0 === OO || OO.cancel()
      }), []);
      const VO = (0, LO.useCallback)(((OO, yO) => {
          var EO;
          null !== yO && void 0 !== yO && yO.slot && (null === (EO = HO.current) || void 0 === EO || EO.cancel(), HO.current = yO.element.animate(xO, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== yO && null !== OO.gain) {
            const EO = yO.element.getBoundingClientRect(),
              kO = {
                id: OO.id,
                item: OO.item,
                count: OO.gain,
                at: {
                  x: EO.left + EO.width / 2,
                  y: EO.top
                }
              };
            BO((OO => [...OO, kO]))
          }
          nO((yO => yO.filter((yO => yO.id !== OO.id))))
        }), []),
        tO = (0, LO.useCallback)((OO => {
          BO((yO => yO.filter((yO => yO.id !== OO))))
        }), []);
      return (0, mO.createPortal)((0, cO.jsxs)(cO.Fragment, {
        children: [zO.map((OO => (0, cO.jsx)(aO, {
          flight: OO,
          onLanded: VO
        }, OO.id))), dO.map((OO => (0, cO.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: OO.at.x,
            top: OO.at.y
          },
          onAnimationEnd: () => {
            tO(OO.id)
          },
          children: ["+", OO.count, (0, cO.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, cO.jsx)(bO.c, {
              itemName: OO.item,
              amount: 0
            })
          })]
        }, OO.id)))]
      }), document.body)
    }

    function XO(OO, yO, EO) {
      let {
        x: kO,
        y: LO
      } = OO;
      return `translate(${kO}px, ${LO}px) scale(${yO}) rotate(${EO}deg)`
    }

    function aO(OO) {
      let {
        flight: yO,
        onLanded: EO
      } = OO;
      const kO = (0, LO.useRef)(null);
      return (0, LO.useEffect)((() => {
        const {
          from: OO,
          burstTo: LO,
          spinDeg: zO,
          order: nO
        } = yO, dO = kO.current, BO = dO.animate([{
          transform: XO(OO, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: XO(LO, 1.3, zO),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * nO,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let HO = null;
        return BO.onfinish = () => {
          const OO = function(OO) {
            const yO = uO.gameBridge.latest("hotbar").items.findIndex((yO => (null === yO || void 0 === yO ? void 0 : yO.name) === OO)),
              EO = -1 === yO ? null : (0, qO.d)(yO);
            if (null !== EO) return {
              element: EO,
              slot: !0
            };
            const kO = document.querySelector(".HotBar");
            return null === kO ? null : {
              element: kO,
              slot: !1
            }
          }(yO.item);
          if (null === OO) return void EO(yO, null);
          const kO = OO.element.getBoundingClientRect();
          HO = dO.animate([{
            transform: XO(LO, 1.3, zO),
            easing: "ease-out"
          }, {
            transform: XO({
              x: LO.x,
              y: LO.y - 24
            }, 1.4, 1.1 * zO),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: XO({
              x: kO.left + kO.width / 2,
              y: kO.top + kO.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * nO,
            fill: "both"
          }), HO.onfinish = () => {
            EO(yO, OO)
          }
        }, () => {
          BO.onfinish = null, BO.cancel(), null !== HO && (HO.onfinish = null, HO.cancel())
        }
      }), [yO, EO]), (0, cO.jsx)("div", {
        ref: kO,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, cO.jsx)(bO.c, {
          itemName: yO.item,
          amount: 0
        })
      })
    }
    const CO = 1800,
      PO = [{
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
      rO = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let WO = 1;

    function AO(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(hO, null), (0, LO.useEffect)(ZO, []);
      const EO = yO.getView();
      return null === EO ? null : (0, cO.jsx)(wO.d, {
        placement: "bottomLeft",
        children: (0, cO.jsx)(eO, {
          view: EO
        })
      })
    }

    function eO(OO) {
      let {
        view: yO
      } = OO;
      const EO = (0, DO.e)(),
        [kO, zO] = (0, LO.useState)([]),
        nO = (0, LO.useRef)(null),
        dO = (0, LO.useRef)(null),
        BO = (0, LO.useRef)(null),
        HO = (0, LO.useRef)(null),
        hO = (0, LO.useRef)([]),
        VO = (0, LO.useRef)({
          arrival: yO.arrival,
          showToken: yO.showToken
        }),
        {
          arrival: tO,
          showToken: wO,
          unload: UO
        } = yO,
        RO = null !== UO && UO.bursting;
      (0, LO.useLayoutEffect)((() => {
        var OO;
        if (wO !== VO.current.showToken) zO([]);
        else if (null !== tO && tO.token !== (null === (OO = VO.current.arrival) || void 0 === OO ? void 0 : OO.token) && !(0, QO.b)()) {
          const OO = {
            id: WO++,
            item: tO.item,
            fromShards: tO.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          zO((yO => yO.length < 6 ? [...yO, OO] : yO))
        }
        VO.current = {
          arrival: tO,
          showToken: wO
        }
      }), [tO, wO]), (0, LO.useEffect)((() => () => {
        for (const OO of hO.current) OO.cancel()
      }), []);
      const KO = (0, LO.useCallback)((() => {
          for (const OO of hO.current) OO.cancel();
          hO.current = [nO.current.animate(PO, {
            duration: 300,
            easing: "ease-out"
          }), HO.current.animate(rO, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        FO = (0, LO.useCallback)((OO => {
          zO((yO => yO.filter((yO => yO.id !== OO)))), KO()
        }), [KO]),
        fO = yO.total - kO.length,
        ZO = fO >= yO.capacity,
        vO = function(OO) {
          const [yO, EO] = (0, LO.useState)(null);
          return (0, LO.useLayoutEffect)((() => {
            if (!OO) return void EO(null);
            EO("shown");
            const yO = window.setTimeout((() => {
                EO("leaving")
              }), CO),
              kO = window.setTimeout((() => {
                EO(null)
              }), 2050);
            return () => {
              window.clearTimeout(yO), window.clearTimeout(kO)
            }
          }), [OO]), yO
        }("basket" === yO.bag && ZO),
        JO = !EO && ("basket" === yO.bag ? null !== vO : ZO || RO);
      (0, LO.useLayoutEffect)((() => {
        const OO = BO.current;
        if (JO || null === OO) return;
        if (BO.current = null, (0, QO.b)()) return;
        const yO = lO(nO.current, OO);
        return () => {
          yO.cancel()
        }
      }), [JO]);
      const pO = yO.contents.map((OO => {
          let [EO, LO, zO] = OO;
          const nO = kO.filter((OO => OO.item === EO)),
            dO = nO.some((OO => OO.fromShards));
          return [EO, LO - nO.length, dO ? yO.shardsPerItem : zO]
        })),
        mO = pO.filter((OO => {
          let [, yO, EO] = OO;
          return yO > 0 || EO > 0
        })).reverse().slice(0, 4);
      return (0, cO.jsxs)("div", {
        className: gO()("GreenvilleBackpack", {
          Basket: "basket" === yO.bag,
          Away: JO
        }),
        children: [(0, cO.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, cO.jsx)("span", {
            ref: HO,
            className: gO()("GreenvilleBackpackTotal", {
              Full: ZO
            }),
            children: fO
          }), (0, cO.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", yO.capacity]
          })]
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, cO.jsx)(GO, {
            ref: nO,
            bag: yO.bag,
            contents: pO,
            pile: yO.pile.slice(0, yO.pile.length - kO.length),
            capacity: yO.capacity,
            full: ZO,
            children: kO.map((OO => (0, cO.jsx)(MO, {
              drop: OO,
              onLanded: FO
            }, OO.id)))
          }), JO && (0, cO.jsx)(TO, {
            view: yO,
            bursting: RO,
            leaving: "leaving" === vO,
            bagRef: dO,
            cornerBag: nO,
            leftFrom: BO
          }), (0, cO.jsx)(YO, {
            unload: UO,
            from: JO ? dO : nO
          }), (0, cO.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: mO.length > 0 && (0, cO.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: mO.map((OO => {
                let [EO, kO, LO] = OO;
                return (0, cO.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, cO.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, cO.jsx)(bO.c, {
                      itemName: EO,
                      amount: 0
                    })
                  }), kO > 0 && (0, cO.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", kO]
                  }), LO > 0 && (0, cO.jsx)(SO, {
                    shards: LO,
                    shardsPerItem: yO.shardsPerItem
                  })]
                }, EO)
              }))
            })
          })]
        })]
      })
    }

    function SO(OO) {
      let {
        shards: yO,
        shardsPerItem: EO
      } = OO;
      return (0, cO.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: EO
        }, ((OO, EO) => (0, cO.jsx)("span", {
          className: gO()("GreenvilleBackpackShard", {
            Filled: EO < yO
          })
        }, EO)))
      })
    }

    function MO(OO) {
      let {
        drop: yO,
        onLanded: EO
      } = OO;
      const kO = (0, LO.useRef)(null);
      return (0, LO.useLayoutEffect)((() => {
        const {
          driftEm: OO,
          spinDeg: LO
        } = yO, zO = kO.current.animate([{
          transform: `translate(${OO}em, -3.2em) rotate(${LO}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*OO}em, -2.4em) rotate(${.7*LO}deg) scale(1.1)`,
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
        return zO.onfinish = () => {
          EO(yO.id)
        }, () => {
          zO.onfinish = null, zO.cancel()
        }
      }), [yO, EO]), (0, cO.jsx)("div", {
        ref: kO,
        className: "GreenvilleBackpackFalling",
        children: (0, cO.jsx)(bO.c, {
          itemName: yO.item,
          amount: 0
        })
      })
    }
    var Oy = EO(38142),
      yy = EO(4082),
      Ey = EO(1431),
      ky = EO(4380);
    const Ly = "gold",
      zy = "Gold Coin";

    function ny() {
      var OO, yO;
      return null !== (OO = null === (yO = (0, yy.k)("currencyAmounts")) || void 0 === yO ? void 0 : yO[Ly].amount) && void 0 !== OO ? OO : 0
    }
    const dy = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      By = [{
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
    let Hy = 1;

    function Qy(OO) {
      var yO;
      let {
        sounds: EO
      } = OO;
      const kO = null === (yO = (0, yy.k)("currencyAmounts")) || void 0 === yO ? void 0 : yO[Ly];
      return !kO || kO.hidden ? null : (0, cO.jsx)(hy, {
        gold: kO.amount,
        sounds: EO
      })
    }

    function hy(OO) {
      let {
        gold: yO,
        sounds: EO
      } = OO;
      const kO = (0, DO.e)(),
        [zO, nO] = (0, LO.useState)([]),
        dO = (0, LO.useRef)(null),
        BO = (0, LO.useRef)(null),
        HO = (0, LO.useRef)(null),
        hO = (0, LO.useRef)(null),
        VO = (0, LO.useRef)(yO);
      (0, LO.useLayoutEffect)((() => {
        const OO = yO - VO.current;
        if (VO.current = yO, !(OO <= 0) && (EO.onGain(), !kO && !(0, QO.b)())) {
          const yO = function(OO) {
            const yO = Math.max(1, Math.min(8, Math.floor(OO))),
              EO = Math.floor(OO / yO),
              kO = [];
            for (let LO = 0; LO < yO; LO++) {
              const zO = -Math.PI / 2 + (1 === yO ? 0 : 2.4 * (LO / (yO - 1) - .5)) + .3 * (Math.random() - .5),
                nO = 40 + 35 * Math.random();
              kO.push({
                id: Hy++,
                burst: {
                  x: Math.cos(zO) * nO,
                  y: Math.sin(zO) * nO
                },
                gold: LO === yO - 1 ? OO - EO * (yO - 1) : EO,
                delayMs: 45 * LO,
                step: LO,
                steps: yO
              })
            }
            return kO
          }(OO);
          nO((OO => [...OO, ...yO.slice(0, Math.max(0, 24 - OO.length))]))
        }
      }), [yO]), (0, LO.useEffect)((() => () => {
        var OO;
        null === (OO = HO.current) || void 0 === OO || OO.cancel()
      }), []), (0, LO.useLayoutEffect)((() => () => {
        ky.e.setInFlight(Ly, 0)
      }), []);
      const tO = (0, LO.useCallback)(((OO, yO) => {
          hO.current = yO, EO.onCoinLanded(OO.step, OO.steps), nO((yO => yO.filter((yO => {
            let {
              id: EO
            } = yO;
            return EO !== OO.id
          }))))
        }), [EO]),
        gO = zO.length,
        wO = (0, LO.useRef)(gO);
      (0, LO.useEffect)((() => {
        var OO, yO;
        gO < wO.current && (null === (OO = HO.current) || void 0 === OO || OO.cancel(), HO.current = (null !== (yO = hO.current) && void 0 !== yO ? yO : dO.current).animate(0 === gO ? By : dy, {
          duration: 0 === gO ? 380 : 160,
          easing: "ease-out"
        }));
        wO.current = gO
      }), [gO]);
      const UO = zO.reduce(((OO, yO) => OO + yO.gold), 0);
      return (0, LO.useLayoutEffect)((() => {
        ky.e.setInFlight(Ly, UO)
      }), [UO]), (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)(Ey.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, cO.jsxs)("div", {
            ref: dO,
            className: "GreenvilleGoldPurseBody",
            children: [(0, cO.jsx)("span", {
              ref: BO,
              className: "GreenvilleGoldPurseIcon",
              children: (0, cO.jsx)(bO.c, {
                itemName: zy,
                amount: 0
              })
            }), (0, cO.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Oy.c)(Math.max(0, yO - UO))
            })]
          })
        }), (0, mO.createPortal)(zO.map((OO => (0, cO.jsx)(Vy, {
          coin: OO,
          target: BO,
          onLanded: tO
        }, OO.id))), document.body)]
      })
    }

    function Vy(OO) {
      let {
        coin: yO,
        target: EO,
        onLanded: kO
      } = OO;
      const zO = (0, LO.useRef)(null),
        [nO] = (0, LO.useState)((() => ky.e.getLanding(Ly))),
        [dO, BO] = (0, LO.useState)(null !== nO);
      return (0, LO.useEffect)((() => {
        const OO = (null !== nO && void 0 !== nO ? nO : EO.current).getBoundingClientRect(),
          {
            burst: LO
          } = yO,
          dO = window.innerWidth / 2,
          HO = window.innerHeight / 2,
          QO = OO.left + OO.width / 2,
          hO = OO.top + OO.height / 2,
          VO = zO.current.animate([{
            transform: `translate(${dO}px, ${HO}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${dO+.7*LO.x}px, ${HO+.7*LO.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${dO+LO.x}px, ${HO+LO.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${dO+LO.x}px, ${HO+LO.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${QO}px, ${hO}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: yO.delayMs,
            fill: "both"
          });
        let tO = VO;
        tO.onfinish = () => {
          kO(yO, nO)
        };
        const gO = ky.e.subscribe((() => {
          var OO;
          if (null === nO || tO !== VO || ky.e.hasLanding(Ly, nO)) return;
          const LO = EO.current.getBoundingClientRect();
          VO.commitStyles(), tO = zO.current.animate([{
            transform: `translate(${LO.left+LO.width/2}px, ${LO.top+LO.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + yO.delayMs - Number(null !== (OO = VO.currentTime) && void 0 !== OO ? OO : 0)),
            easing: "ease-in",
            fill: "both"
          }), tO.onfinish = () => {
            kO(yO, null)
          }, VO.onfinish = null, VO.cancel(), BO(!1)
        }));
        return () => {
          gO(), tO.onfinish = null, tO.cancel()
        }
      }), [yO, EO, nO, kO]), (0, cO.jsx)("div", {
        ref: zO,
        className: gO()("GreenvilleGoldCoin", {
          IntoMenu: dO
        }),
        children: (0, cO.jsx)(bO.c, {
          itemName: zy,
          amount: 0
        })
      })
    }
    var ty = EO(45172);
    class gy {
      constructor(OO) {
        this.onTimedOut = OO, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ty.e;
        this.timer ??= setTimeout(this.onTimeout, OO)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class wy {
      constructor(OO, yO) {
        this.send = OO, this.onAnswersTimedOut = yO, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const OO = performance.now();
          for (; this.unanswered.length > 0 && OO - this.unanswered[0].sentAtMs >= ty.e;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new gy(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((OO => {
          let {
            request: yO
          } = OO;
          return yO
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(OO) {
        const yO = this.nextId++;
        this.unanswered.push({
          request: OO,
          id: yO,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(OO, yO)
      }
      takeAnswer(OO) {
        const yO = this.unanswered.findIndex((yO => yO.id === OO));
        if (-1 === yO) return null;
        const {
          request: EO
        } = this.unanswered[yO];
        return this.unanswered.splice(0, yO + 1), this.waitForOldest(), EO
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + ty.e - performance.now()))
      }
    }
    class by {
      constructor(OO, yO, EO) {
        this.confirmed = OO, this.send = yO, this.onAnswersTimedOut = EO, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new gy(this.onAnswerTimeout)
      }
      confirm(OO) {
        this.confirmed = OO
      }
      getLastPending() {
        var OO, yO;
        return null !== (OO = this.held) && void 0 !== OO ? OO : null === (yO = this.sent) || void 0 === yO ? void 0 : yO.nt
      }
      getLatest() {
        var OO;
        return null !== (OO = this.getLastPending()) && void 0 !== OO ? OO : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(OO) {
        void 0 === this.sent ? this.sendPick(OO) : this.held = OO
      }
      takeAnswer(OO, yO) {
        var EO;
        this.confirmed = yO, OO === (null === (EO = this.sent) || void 0 === EO ? void 0 : EO.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(OO) {
        this.sent = {
          nt: OO,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(OO, this.sent.id)
      }
      sendHeld() {
        const OO = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== OO && OO !== this.confirmed && (this.sendPick(OO), !0)
      }
    }
    class Dy {
      constructor(OO, yO, EO) {
        this.closed = OO, this.Bh = yO, this.menu = EO, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = OO
      }
      getView() {
        return this.view
      }
      show(OO) {
        this.set(OO), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(OO) {
        this.view = OO, this.Bh(OO)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const Uy = "greenvilleDepotView",
      Ry = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Ky extends Dy {
      constructor(OO, yO, EO) {
        super(Ry, OO, yO), this.picks = void 0, this.select = OO => {
          this.set({
            ...this.getView(),
            selected: OO
          })
        }, this.nt = OO => {
          const yO = this.getView();
          OO !== yO.picked && (this.picks.push(OO), this.set({
            ...yO,
            picked: OO,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const OO = this.getView();
          OO.open && this.set({
            ...OO,
            picked: this.picks.getLatest()
          })
        }, this.picks = new by(0, EO, this.onAnswersTimedOut)
      }
      Th(OO) {
        if ("openDepot" === OO[0]) {
          const yO = OO[4];
          null !== yO && this.picks.takeAnswer(yO, OO[2]);
          const EO = this.getView();
          if (null !== yO && !EO.open) return;
          this.picks.confirm(OO[2]);
          const kO = this.picks.getLatest(),
            LO = !EO.open;
          this.show({
            open: !0,
            explosives: OO[1],
            picked: kO,
            selected: LO ? kO : EO.selected,
            level: OO[3],
            line: LO ? "demolitionDepotIntro" : EO.line
          })
        } else "closeDepot" !== OO[0] && "hide" !== OO[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var cy = EO(1674),
      Fy = EO(1768),
      fy = EO(38100),
      Gy = EO(5807),
      Zy = EO(2391),
      vy = EO(6501);

    function Jy(OO) {
      var yO;
      let {
        item: EO,
        className: kO
      } = OO;
      return (0, cO.jsx)(Zy.b, {
        className: kO,
        text: null !== (yO = (0, fy.displayNameOf)((0, Gy.b)(EO))) && void 0 !== yO ? yO : EO
      })
    }

    function py(OO) {
      let {
        item: yO
      } = OO;
      return (0, cO.jsx)(bO.c, {
        itemName: yO,
        amount: 0
      })
    }

    function my(OO) {
      let {
        open: yO,
        onDismiss: EO,
        title: kO,
        className: LO,
        headerExtra: zO,
        tabs: nO,
        status: dO,
        children: BO
      } = OO;
      const HO = `${LO}Title`;
      return (0, cO.jsx)(vy.e, {
        show: yO,
        close: EO,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, cO.jsxs)("section", {
          className: gO()("GreenvilleBoard", LO),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": HO,
          children: [(0, cO.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, cO.jsx)("h2", {
              id: HO,
              className: "VisuallyHidden",
              children: kO
            }), zO, (0, cO.jsx)(Fy.h, {
              onClick: EO
            })]
          }), nO, (0, cO.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: BO
          }), dO && (0, cO.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: dO.speaker
            }), dO.line]
          })]
        })
      })
    }

    function jy(OO) {
      let {
        tabs: yO,
        selected: EO,
        onSelect: kO
      } = OO;
      return (0, cO.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: yO.map((OO => {
          const yO = OO.id === EO;
          return (0, cO.jsxs)("button", {
            type: "button",
            className: gO()("GreenvilleBoardTab", {
              Selected: yO
            }),
            "aria-pressed": yO,
            "data-pad-tab": !0,
            "data-pad-selected": yO ? "true" : void 0,
            onClick: () => {
              kO(OO.id)
            },
            children: [OO.label, OO.badge]
          }, OO.id)
        }))
      })
    }

    function sy(OO) {
      let {
        className: yO,
        roomy: EO = !1,
        children: kO
      } = OO;
      return (0, cO.jsx)("div", {
        className: gO()("GreenvilleBoardTiles", yO, {
          Roomy: EO
        }),
        style: EO ? {
          "--tile-columns": (zO = LO.Children.count(kO), zO <= 3 ? zO : Math.min(4, Math.ceil(zO / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: kO
      });
      var zO
    }

    function oy(OO) {
      let {
        icon: yO,
        name: EO,
        selected: kO,
        locked: LO = !1,
        className: zO,
        onSelect: nO,
        children: dO
      } = OO;
      return (0, cO.jsxs)("button", {
        type: "button",
        className: gO()("GreenvilleBoardTile", zO, {
          Selected: kO,
          Locked: LO
        }),
        "aria-pressed": kO,
        "data-pad-default-focus": kO || void 0,
        onClick: nO,
        children: [(0, cO.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: yO
        }), (0, cO.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: EO
        }), dO]
      })
    }

    function iy(OO) {
      let {
        icon: yO,
        name: EO,
        badges: kO,
        children: LO
      } = OO;
      return (0, cO.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, cO.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, cO.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, cO.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: yO
            })
          }), (0, cO.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, cO.jsx)("h3", {
              children: EO
            }), kO && (0, cO.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: kO
            })]
          })]
        }), LO]
      })
    }

    function ly(OO) {
      let {
        level: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)();
      return (0, cO.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, cO.jsx)(cy.c, {
          name: "lock"
        }), EO("greenvilleGame:boardLevelBadge", {
          level: yO
        })]
      })
    }

    function Ty() {
      const {
        t: OO
      } = (0, oO.B)();
      return (0, cO.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: OO("greenvilleGame:demolitionDepotPicked")
      })
    }

    function uy(OO) {
      let {
        line: yO,
        picked: EO,
        level: kO
      } = OO;
      const LO = yO[3];
      return (0, cO.jsxs)(cO.Fragment, {
        children: [EO && (0, cO.jsx)(Ty, {}), LO > kO && (0, cO.jsx)(ly, {
          level: LO
        })]
      })
    }

    function qy(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), LO = yO.selected, zO = yO.explosives[LO], [nO, dO, BO, HO, QO] = zO, hO = LO === yO.picked, VO = HO > yO.level;
      return (0, cO.jsxs)(iy, {
        icon: (0, cO.jsx)(py, {
          item: nO
        }),
        name: kO(`greenvilleGame:${dO}`),
        badges: VO && (0, cO.jsx)(ly, {
          level: HO
        }),
        children: [(0, cO.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kO(`greenvilleGame:${BO}`)
        }), (0, cO.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: kO("greenvilleGame:demolitionDepotMaxLive", {
            count: QO
          })
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [hO && (0, cO.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: kO("greenvilleGame:demolitionDepotPicked")
          }), !hO && (0, cO.jsx)(Fy.d, {
            disabled: VO,
            onClick: () => {
              EO.nt(LO)
            },
            children: kO("greenvilleGame:demolitionDepotLoad")
          }), VO && (0, cO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kO("greenvilleGame:demolitionDepotLocked", {
              level: HO
            })
          })]
        })]
      })
    }

    function xy(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, UO.k)(Uy, yO.getView()),
        {
          t: kO
        } = (0, oO.B)();
      return 0 === EO.explosives.length ? null : (0, cO.jsxs)(my, {
        open: EO.open,
        onDismiss: yO.dismiss,
        title: kO("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, cO.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: kO("greenvilleGame:demolitionDepotLevel", {
            level: EO.level
          })
        }),
        status: {
          speaker: kO("greenvilleGame:demolitionGrubnikName"),
          line: kO(`greenvilleGame:${EO.line}`)
        },
        children: [(0, cO.jsx)(sy, {
          roomy: !0,
          children: EO.explosives.map(((OO, LO) => {
            const [zO, nO, dO, BO, HO] = OO;
            return (0, cO.jsxs)(oy, {
              icon: (0, cO.jsx)(py, {
                item: zO
              }),
              name: kO(`greenvilleGame:${nO}`),
              selected: LO === EO.selected,
              locked: BO > EO.level,
              className: gO()("GreenvilleDepotCrate", {
                Picked: LO === EO.picked
              }),
              onSelect: () => {
                yO.select(LO)
              },
              children: [(0, cO.jsx)(uy, {
                line: OO,
                picked: LO === EO.picked,
                level: EO.level
              }), (0, cO.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: kO("greenvilleGame:demolitionDepotMaxLive", {
                  count: HO
                })
              }), (0, cO.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: kO(`greenvilleGame:${dO}`)
              })]
            }, zO)
          }))
        }), (0, cO.jsx)(qy, {
          view: EO,
          controller: yO
        })]
      })
    }
    const Ny = "greenvilleGarageView",
      Iy = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Yy extends Dy {
      constructor(OO, yO, EO) {
        super(Iy, OO, yO), this.picks = void 0, this.select = OO => {
          this.set({
            ...this.getView(),
            selected: OO
          })
        }, this.nt = OO => {
          OO !== this.picks.getLastPending() && (this.picks.push(OO), this.set({
            ...this.getView(),
            out: OO,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const OO = this.getView();
          OO.open && this.set({
            ...OO,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new by(null, EO, this.onAnswersTimedOut)
      }
      Th(OO) {
        if ("open" === OO[0]) {
          var yO;
          const EO = OO[3];
          null !== EO && this.picks.takeAnswer(EO, OO[2]);
          const kO = this.getView();
          if (null !== EO && !kO.open) return;
          this.picks.confirm(OO[2]);
          const LO = OO[1],
            zO = this.picks.getLatest(),
            nO = !kO.open;
          this.show({
            open: !0,
            cars: LO,
            out: zO,
            awaiting: !this.picks.isEmpty(),
            selected: nO ? null !== (yO = null !== zO && void 0 !== zO ? zO : LO[0]) && void 0 !== yO ? yO : null : kO.selected,
            line: nO ? "dealershipGarageIntro" : kO.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Xy() {
      const {
        t: OO
      } = (0, oO.B)();
      return (0, cO.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: OO("greenvilleGame:dealershipGarageOut")
      })
    }

    function ay(OO) {
      let {
        car: yO,
        out: EO,
        awaiting: kO,
        controller: LO
      } = OO;
      const {
        t: zO
      } = (0, oO.B)();
      return (0, cO.jsx)(iy, {
        icon: (0, cO.jsx)(py, {
          item: yO
        }),
        name: (0, cO.jsx)(Jy, {
          item: yO
        }),
        children: (0, cO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [EO && (0, cO.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: zO("greenvilleGame:dealershipGarageOut")
          }), (0, cO.jsx)(Fy.d, {
            disabled: EO && kO,
            onClick: () => {
              LO.nt(yO)
            },
            children: zO(EO ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Cy(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, UO.k)(Ny, yO.getView()),
        {
          t: kO
        } = (0, oO.B)(),
        LO = 0 === EO.cars.length;
      return (0, cO.jsxs)(my, {
        open: EO.open,
        onDismiss: yO.dismiss,
        title: kO("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: kO("greenvilleGame:dealershipDelName"),
          line: kO(LO ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${EO.line}`)
        },
        children: [!LO && (0, cO.jsx)(sy, {
          roomy: !0,
          children: EO.cars.map((OO => {
            const kO = OO === EO.out;
            return (0, cO.jsx)(oy, {
              icon: (0, cO.jsx)(py, {
                item: OO
              }),
              name: (0, cO.jsx)(Jy, {
                item: OO
              }),
              selected: OO === EO.selected,
              className: gO()("GreenvilleGarageBay", {
                Out: kO
              }),
              onSelect: () => {
                yO.select(OO)
              },
              children: kO && (0, cO.jsx)(Xy, {})
            }, OO)
          }))
        }), null !== EO.selected && (0, cO.jsx)(ay, {
          car: EO.selected,
          out: EO.selected === EO.out,
          awaiting: EO.awaiting,
          controller: yO
        })]
      })
    }
    const Py = {
        kind: "intro"
      },
      ry = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Py
      };

    function Wy(OO) {
      let [yO, EO, kO, LO, zO, nO] = OO;
      return {
        slot: yO,
        titleKey: EO,
        items: kO,
        exp: LO,
        gold: zO,
        eB: nO,
        ready: kO.every((OO => {
          let [, yO, EO] = OO;
          return EO >= yO
        }))
      }
    }

    function Ay(OO, yO) {
      return "sell" === yO.action ? function(OO, yO) {
        const EO = OO.sellLines.map((OO => {
          const [EO, , kO] = OO;
          return null !== yO && yO !== EO ? OO : [EO, 0, kO]
        }));
        return {
          ...OO,
          sellLines: EO
        }
      }(OO, yO.item) : "accept" === yO.action ? function(OO, yO) {
        var EO;
        const kO = OO.orders[yO];
        return {
          ...OO,
          tracked: null !== (EO = OO.tracked) && void 0 !== EO ? EO : yO,
          orders: OO.orders.map((OO => OO === kO ? {
            ...OO,
            eB: !0
          } : OO)),
          sellLines: OO.sellLines.map((OO => {
            const [yO, EO, LO] = OO, zO = kO.items.find((OO => {
              let [EO] = OO;
              return EO === yO
            }));
            return void 0 === zO ? OO : [yO, Math.max(0, EO - zO[1]), LO]
          }))
        }
      }(OO, yO.slot) : "track" === yO.action ? {
        ...OO,
        tracked: yO.slot
      } : {
        ...OO,
        delivering: [...OO.delivering, yO.slot]
      }
    }
    const ey = "greenvilleLumberMillView",
      Sy = "greenvilleLumberTrackerView";
    class My extends Dy {
      constructor(OO, yO, EO, kO) {
        super(ry, OO, EO), this.publishTracker = yO, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Py, this.selectTab = OO => {
          this.tab = OO, this.set({
            ...this.getView(),
            tab: OO
          })
        }, this.selectOrder = OO => {
          this.selectedSlot = OO, this.set({
            ...this.getView(),
            selectedSlot: OO
          })
        }, this.selectWood = OO => {
          this.selectedWood = OO, this.set({
            ...this.getView(),
            selectedWood: OO
          })
        }, this.accept = OO => {
          this.findOrder(OO).eB || this.queue({
            action: "accept",
            slot: OO
          })
        }, this.track = OO => {
          this.getView().tracked !== OO && this.findOrder(OO).eB && this.queue({
            action: "track",
            slot: OO
          })
        }, this.deliver = OO => {
          const yO = this.findOrder(OO);
          yO.eB && yO.ready && !this.getView().delivering.includes(OO) && this.queue({
            action: "deliver",
            slot: OO
          })
        }, this.sell = OO => {
          this.getView().sellLines.some((yO => {
            let [EO, kO] = yO;
            return kO > 0 && (null === OO || OO === EO)
          })) && this.queue({
            action: "sell",
            item: OO
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new wy(((OO, yO) => {
          kO(function(OO, yO) {
            return "sell" === OO.action ? {
              lumberAction: "sell",
              lumberSellItem: OO.item,
              greenvilleLumberRequestId: yO
            } : {
              lumberAction: OO.action,
              lumberSlot: OO.slot,
              greenvilleLumberRequestId: yO
            }
          }(OO, yO))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Th(OO) {
        if ("open" === OO[0]) {
          const EO = OO[5],
            kO = null === EO ? null : this.commands.takeAnswer(EO),
            LO = !this.getView().open;
          if (null !== EO && LO) return;
          if (LO) this.onReopened(OO);
          else if (null !== kO) {
            var yO;
            this.line = null !== (yO = function(OO, yO, EO) {
              if ("deliver" === OO.action) {
                const [, kO] = yO[1][OO.slot];
                return EO[1][OO.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: kO
                }
              }
              if ("sell" !== OO.action) return null;
              let kO = 0;
              return yO[3].forEach(((yO, LO) => {
                let [zO, nO] = yO;
                null !== OO.item && OO.item !== zO || (kO += Math.max(0, nO - EO[3][LO][1]))
              })), kO > 0 ? {
                kind: "bought",
                count: kO
              } : null
            }(kO, this.board, OO)) && void 0 !== yO ? yO : this.line
          }
          this.board = OO, this.show(this.getBoardView())
        } else "close" === OO[0] ? this.close() : (this.tracker = null === OO[1] ? null : Wy(OO[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(OO) {
        return this.getView().orders.find((yO => yO.slot === OO))
      }
      onReopened(OO) {
        let [, yO, , EO] = OO;
        const kO = yO.map(Wy).find((OO => OO.eB && OO.ready)),
          LO = EO.findIndex((OO => {
            let [, yO] = OO;
            return yO > 0
          }));
        void 0 === kO && -1 !== LO || (this.tab = "orders"), void 0 !== kO && (this.selectedSlot = kO.slot), -1 === LO || this.selectedWood < EO.length && EO[this.selectedWood][1] > 0 || (this.selectedWood = LO), this.line = Py
      }
      getBoardView() {
        const [, OO, yO, EO, kO] = this.board;
        let LO = {
          open: !0,
          orders: OO.map(Wy),
          tracked: yO,
          sellLines: EO,
          level: kO,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const zO of this.commands.getPending()) LO = Ay(LO, zO);
        return LO
      }
      queue(OO) {
        this.commands.push(OO), this.set(this.getBoardView())
      }
    }
    var OE = EO(1643),
      yE = EO(2498);

    function EE(OO) {
      let {
        amount: yO,
        fullAmount: EO = yO,
        item: kO = zy,
        held: LO,
        inTile: zO = !1,
        iconRef: nO
      } = OO;
      return (0, cO.jsx)(OE.g, {
        delayShow: 200,
        hoverOnly: zO,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, cO.jsx)(kE, {
          item: kO,
          amount: yO,
          held: LO
        }),
        children: (0, cO.jsxs)("span", {
          className: gO()("GreenvilleBoardChip", {
            Short: void 0 !== LO && LO < yO
          }),
          children: [(0, cO.jsx)("span", {
            ref: nO,
            className: "GreenvilleBoardChipIcon",
            children: (0, cO.jsx)(py, {
              item: kO
            })
          }), EO > yO && (0, cO.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: EO.toLocaleString()
          }), yO.toLocaleString()]
        })
      })
    }

    function kE(OO) {
      let {
        item: yO,
        amount: EO,
        held: kO
      } = OO;
      const {
        t: LO
      } = (0, oO.B)(), zO = (0, yE.h)("itemInfo", (OO => OO[yO]));
      return (0, cO.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, cO.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, cO.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, cO.jsx)(py, {
              item: yO
            })
          }), (0, cO.jsx)(Jy, {
            item: yO,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === zO || void 0 === zO ? void 0 : zO.description) && (0, cO.jsx)(Zy.b, {
          text: zO.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== kO && (0, cO.jsxs)("div", {
          className: gO()("GreenvilleChipTooltipHeld", {
            Short: kO < EO
          }),
          children: [(0, cO.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: LO("greenvilleGame:boardYouHave")
          }), (0, cO.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: kO.toLocaleString()
            }), ` / ${EO.toLocaleString()}`]
          }), (0, cO.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, cO.jsx)("span", {
              style: {
                width: (EO > 0 ? 100 * Math.min(1, kO / EO) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function LE(OO) {
      let {
        children: yO
      } = OO;
      const EO = (0, LO.useRef)(null);
      (0, ky.g)(Ly, EO);
      const kO = (0, ky.h)(Ly, ny());
      return (0, cO.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [yO, (0, cO.jsx)(EE, {
          amount: kO,
          iconRef: EO
        })]
      })
    }

    function zE(OO, yO, EO) {
      const kO = (0, LO.useRef)({
          slot: OO,
          eB: yO
        }),
        zO = (0, LO.useRef)(-1 / 0);
      return (0, LO.useLayoutEffect)((() => {
        kO.current.slot === OO && kO.current.eB && !yO && (zO.current = performance.now()), kO.current = {
          slot: OO,
          eB: yO
        }
      }), [OO, yO]), () => {
        performance.now() - zO.current >= 500 && EO(OO)
      }
    }
    const nE = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function dE(OO, yO) {
      return OO.eB ? OO.ready ? "Ready" : OO.slot === yO ? "Tracking" : "Accepted" : "New"
    }

    function BE(OO) {
      let {
        state: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)();
      return (0, cO.jsx)("span", {
        className: gO()("GreenvilleBoardBadge GreenvilleLumberState", yO, {
          Muted: "Accepted" === yO
        }),
        children: EO(`greenvilleGame:${nE[yO]}`)
      })
    }

    function HE(OO) {
      let {
        order: yO
      } = OO;
      return (0, cO.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: yO.items.map((OO => {
          let [yO, EO, kO] = OO;
          const LO = kO >= EO;
          return (0, cO.jsxs)("span", {
            className: gO()("GreenvilleLumberNeed", {
              Met: LO
            }),
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, cO.jsx)(py, {
                item: yO
              })
            }), (0, cO.jsx)(Jy, {
              item: yO,
              className: "GreenvilleLumberNeedName"
            }), (0, cO.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(kO, EO).toLocaleString(), "/", EO.toLocaleString()]
            }), (0, cO.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: LO && "\u2713"
            })]
          }, yO)
        }))
      })
    }

    function QE(OO) {
      let {
        order: yO,
        inTile: EO = !1
      } = OO;
      const {
        t: kO
      } = (0, oO.B)();
      return (0, cO.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, cO.jsx)(EE, {
          amount: yO.gold,
          inTile: EO
        }), (0, cO.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: kO("greenvilleGame:boardExpGain", {
            exp: yO.exp
          })
        })]
      })
    }

    function hE(OO) {
      let {
        view: yO,
        order: EO,
        controller: kO
      } = OO;
      const {
        t: LO
      } = (0, oO.B)(), {
        slot: zO,
        items: nO,
        eB: dO,
        ready: BO
      } = EO, HO = zE(zO, dO, kO.accept), QO = nO.reduce(((OO, yO) => {
        let [, EO, kO] = yO;
        return OO + Math.max(0, EO - kO)
      }), 0);
      return (0, cO.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!dO && (0, cO.jsx)(Fy.d, {
          onClick: HO,
          children: LO("greenvilleGame:lumberBoardAccept")
        }), dO && (0, cO.jsx)(Fy.j, {
          disabled: !BO,
          loading: yO.delivering.includes(zO),
          onClick: () => {
            kO.deliver(zO)
          },
          children: LO("greenvilleGame:lumberBoardDeliver")
        }), dO && !BO && (0, cO.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: LO("greenvilleGame:lumberBoardDeliverMissing", {
            count: QO
          })
        }), dO && zO !== yO.tracked && (0, cO.jsx)(Fy.X, {
          onClick: () => {
            kO.track(zO)
          },
          children: LO("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function VE(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), LO = yO.orders[yO.selectedSlot], zO = dE(LO, yO.tracked), nO = LO.eB && LO.slot === yO.tracked;
      return (0, cO.jsxs)(iy, {
        icon: (0, cO.jsx)(py, {
          item: LO.items[0][0]
        }),
        name: kO(`greenvilleGame:${LO.titleKey}`),
        badges: (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsx)(BE, {
            state: zO
          }), nO && "Ready" === zO && (0, cO.jsx)(BE, {
            state: "Tracking"
          })]
        }),
        children: [(0, cO.jsx)(HE, {
          order: LO
        }), (0, cO.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:lumberBoardReward")
            }), (0, cO.jsx)("dd", {
              children: (0, cO.jsx)(QE, {
                order: LO
              })
            })]
          })
        }), (0, cO.jsx)(hE, {
          view: yO,
          order: LO,
          controller: EO
        })]
      })
    }

    function tE(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)();
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)(sy, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: yO.orders.map((OO => {
            const LO = dE(OO, yO.tracked);
            return (0, cO.jsxs)(oy, {
              icon: (0, cO.jsx)(py, {
                item: OO.items[0][0]
              }),
              name: kO(`greenvilleGame:${OO.titleKey}`),
              selected: OO.slot === yO.selectedSlot,
              className: gO()("GreenvilleLumberTicket", LO),
              onSelect: () => {
                EO.selectOrder(OO.slot)
              },
              children: [(0, cO.jsx)(BE, {
                state: LO
              }), (0, cO.jsx)(HE, {
                order: OO
              }), (0, cO.jsx)(QE, {
                order: OO,
                inTile: !0
              })]
            }, OO.slot)
          }))
        }), (0, cO.jsx)(VE, {
          view: yO,
          controller: EO
        })]
      })
    }

    function gE(OO) {
      let {
        item: yO
      } = OO;
      return (0, cO.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, cO.jsx)(py, {
          item: yO
        })
      })
    }

    function wE(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), [LO, zO, nO] = yO.sellLines[yO.selectedWood], dO = function(OO, yO) {
        let EO = 0,
          kO = 0;
        for (const LO of OO.orders)
          if (LO.eB)
            for (const [OO, zO, nO] of LO.items) OO === yO && (EO += zO, kO = nO);
        return Math.min(EO, kO)
      }(yO, LO), BO = yO.sellLines.some((OO => {
        let [, yO] = OO;
        return yO > 0
      }));
      return (0, cO.jsxs)(iy, {
        icon: (0, cO.jsx)(gE, {
          item: LO
        }),
        name: (0, cO.jsx)(Jy, {
          item: LO
        }),
        badges: zO > 0 && (0, cO.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kO("greenvilleGame:lumberBoardSellHeld", {
            count: zO
          })
        }),
        children: [(0, cO.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:boardYouHave")
            }), (0, cO.jsx)("dd", {
              children: (dO + zO).toLocaleString()
            })]
          }), (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:lumberBoardSellKept")
            }), (0, cO.jsx)("dd", {
              children: dO.toLocaleString()
            })]
          }), (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:lumberBoardSellSpare")
            }), (0, cO.jsx)("dd", {
              className: gO()("GreenvilleLumberSpare", {
                None: 0 === zO
              }),
              children: zO.toLocaleString()
            })]
          }), (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:lumberBoardSellEach")
            }), (0, cO.jsx)("dd", {
              children: (0, cO.jsx)(EE, {
                amount: nO
              })
            })]
          })]
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, cO.jsxs)(Fy.j, {
            disabled: 0 === zO,
            onClick: () => {
              EO.sell(LO)
            },
            children: [zO > 0 && kO("greenvilleGame:lumberBoardSell", {
              count: zO
            }), 0 === zO && kO(dO > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, cO.jsx)(Fy.d, {
            disabled: !BO,
            onClick: () => {
              EO.sell(null)
            },
            children: kO("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function bE(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)();
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)(sy, {
          className: "GreenvilleLumberWoodPile",
          children: yO.sellLines.map(((OO, LO) => {
            let [zO, nO, dO] = OO;
            return (0, cO.jsxs)(oy, {
              icon: (0, cO.jsx)(gE, {
                item: zO
              }),
              name: (0, cO.jsx)(Jy, {
                item: zO
              }),
              selected: LO === yO.selectedWood,
              className: gO()("GreenvilleLumberWood", {
                Spare: nO > 0
              }),
              onSelect: () => {
                EO.selectWood(LO)
              },
              children: [nO > 0 && (0, cO.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: kO("greenvilleGame:lumberBoardSellHeld", {
                  count: nO
                })
              }), (0, cO.jsx)(EE, {
                amount: dO,
                inTile: !0
              })]
            }, zO)
          }))
        }), (0, cO.jsx)(wE, {
          view: yO,
          controller: EO
        })]
      })
    }

    function DE(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, UO.k)(ey, yO.getView()),
        {
          t: kO
        } = (0, oO.B)(),
        LO = function(OO) {
          const {
            t: yO
          } = (0, oO.B)();
          return "delivered" === OO.kind ? yO("greenvilleGame:lumberTimbertoothThanks", {
            order: yO(`greenvilleGame:${OO.titleKey}`)
          }) : "bought" === OO.kind ? yO("greenvilleGame:lumberTimbertoothBought", {
            count: OO.count
          }) : yO("greenvilleGame:lumberBoardIntro")
        }(EO.line);
      if (0 === EO.orders.length) return null;
      const zO = EO.orders.filter((OO => OO.eB && OO.ready)).length,
        nO = EO.sellLines.reduce(((OO, yO) => {
          let [, EO] = yO;
          return OO + EO
        }), 0);
      return (0, cO.jsxs)(my, {
        open: EO.open,
        onDismiss: yO.dismiss,
        title: kO("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, cO.jsx)(LE, {
          children: (0, cO.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kO("greenvilleGame:lumberBoardLevel", {
              level: EO.level
            })
          })
        }),
        tabs: (0, cO.jsx)(jy, {
          tabs: [{
            id: "orders",
            label: kO("greenvilleGame:lumberBoardOrders"),
            badge: zO > 0 && (0, cO.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: kO("greenvilleGame:lumberBoardReadyCount", {
                count: zO
              })
            })
          }, {
            id: "sell",
            label: kO("greenvilleGame:lumberBoardSellHeading"),
            badge: nO > 0 && (0, cO.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: kO("greenvilleGame:lumberBoardSellHeld", {
                count: nO
              })
            })
          }],
          selected: EO.tab,
          onSelect: yO.selectTab
        }),
        status: {
          speaker: kO("greenvilleGame:lumberTimbertoothName"),
          line: LO
        },
        children: ["orders" === EO.tab && (0, cO.jsx)(tE, {
          view: EO,
          controller: yO
        }), "sell" === EO.tab && (0, cO.jsx)(bE, {
          view: EO,
          controller: yO
        })]
      })
    }

    function UE(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(Sy, null);
      const {
        t: EO
      } = (0, oO.B)(), kO = yO.getTracker();
      return null === kO ? null : (0, cO.jsxs)(Ey.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, cO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: EO(`greenvilleGame:${kO.titleKey}`)
        }), (0, cO.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: kO.items.map((OO => {
            let [yO, EO, kO] = OO;
            return (0, cO.jsxs)("li", {
              className: gO()("GreenvilleTrackerRow", {
                Done: kO >= EO
              }),
              children: [(0, cO.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, cO.jsx)(bO.c, {
                  itemName: yO,
                  amount: 0
                })
              }), (0, cO.jsx)(Jy, {
                item: yO,
                className: "GreenvilleTrackerLabel"
              }), (0, cO.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(kO, EO), "/", EO]
              })]
            }, yO)
          }))
        }), kO.ready && (0, cO.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: EO("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const RE = "greenvilleOreBuyerView",
      KE = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class cE extends Dy {
      constructor(OO, yO, EO) {
        super(KE, OO, yO), this.sales = void 0, this.serverLines = [], this.select = OO => {
          this.set({
            ...this.getView(),
            selected: OO
          })
        }, this.sell = OO => {
          this.getView().lines.some((yO => {
            let [EO, , , kO] = yO;
            return kO > 0 && (null === OO || OO === EO)
          })) && (this.sales.push(OO), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const OO = this.getView();
          OO.open && this.set({
            ...OO,
            lines: this.getLines()
          })
        }, this.sales = new wy(EO, this.onAnswersTimedOut)
      }
      Th(OO) {
        if ("close" !== OO[0]) {
          const [, yO, EO] = OO, kO = "open" === OO[0] ? OO[3] : null;
          null !== kO && this.sales.takeAnswer(kO);
          const LO = this.getView();
          if ((null !== kO || "refresh" === OO[0]) && !LO.open) return;
          this.serverLines = yO;
          const zO = yO.findIndex((OO => OO[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: LO.open ? LO.selected : Math.max(0, zO),
            level: EO
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const OO = this.sales.getPending();
        return this.serverLines.map((yO => {
          const [EO, kO, LO, , zO] = yO;
          return OO.some((OO => null === OO || OO === EO)) ? [EO, kO, LO, 0, zO] : yO
        }))
      }
    }

    function FE(OO) {
      let {
        line: yO,
        level: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), [, , LO, zO, nO] = yO;
      return (0, cO.jsxs)(cO.Fragment, {
        children: [zO > 0 && (0, cO.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kO("greenvilleGame:oreBuyerHeld", {
            count: zO
          })
        }), LO > EO && (0, cO.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, cO.jsx)(cy.c, {
            name: "lock"
          }), kO("greenvilleGame:boardLevelBadge", {
            level: LO
          })]
        }), LO <= EO && nO && (0, cO.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: kO("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function fE(OO) {
      let {
        line: yO
      } = OO;
      return (0, cO.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, cO.jsx)(py, {
          item: yO[0]
        })
      })
    }

    function GE(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), LO = yO.lines[yO.selected], [zO, nO, dO, BO, HO] = LO, QO = dO > yO.level, hO = yO.lines.some((OO => OO[3] > 0));
      return (0, cO.jsxs)(iy, {
        icon: (0, cO.jsx)(fE, {
          line: LO
        }),
        name: (0, cO.jsx)(Jy, {
          item: zO
        }),
        badges: (0, cO.jsx)(FE, {
          line: LO,
          level: yO.level
        }),
        children: [(0, cO.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:boardYouHave")
            }), (0, cO.jsx)("dd", {
              className: gO()("GreenvilleOreHeld", {
                None: 0 === BO
              }),
              children: BO.toLocaleString()
            })]
          }), (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:oreBuyerPriceEach")
            }), (0, cO.jsx)("dd", {
              children: (0, cO.jsx)(EE, {
                amount: nO
              })
            })]
          })]
        }), HO && (0, cO.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kO("greenvilleGame:oreBuyerLegendary")
        }), QO && (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: kO("greenvilleGame:oreBuyerLocked", {
              level: dO
            })
          }), (0, cO.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: kO("greenvilleGame:oreBuyerTip")
          })]
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, cO.jsxs)(Fy.j, {
            disabled: 0 === BO,
            onClick: () => {
              EO.sell(zO)
            },
            children: [BO > 0 && kO("greenvilleGame:oreBuyerSell", {
              count: BO
            }), 0 === BO && kO("greenvilleGame:oreBuyerSellNone")]
          }), (0, cO.jsx)(Fy.d, {
            disabled: !hO,
            onClick: () => {
              EO.sell(null)
            },
            children: kO("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function ZE(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, UO.k)(RE, yO.getView()),
        {
          t: kO
        } = (0, oO.B)();
      return 0 === EO.lines.length ? null : (0, cO.jsxs)(my, {
        open: EO.open,
        onDismiss: yO.dismiss,
        title: kO("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, cO.jsx)(LE, {
          children: (0, cO.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kO("greenvilleGame:oreBuyerLevel", {
              level: EO.level
            })
          })
        }),
        status: {
          speaker: kO("greenvilleGame:oreBuyerName"),
          line: kO("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, cO.jsx)(sy, {
          roomy: !0,
          children: EO.lines.map(((OO, kO) => {
            const [LO, zO, nO, dO, BO] = OO;
            return (0, cO.jsxs)(oy, {
              icon: (0, cO.jsx)(fE, {
                line: OO
              }),
              name: (0, cO.jsx)(Jy, {
                item: LO
              }),
              selected: kO === EO.selected,
              locked: nO > EO.level && 0 === dO,
              className: gO()("GreenvilleOreTile", {
                Legendary: BO
              }),
              onSelect: () => {
                yO.select(kO)
              },
              children: [(0, cO.jsx)(FE, {
                line: OO,
                level: EO.level
              }), (0, cO.jsx)(EE, {
                amount: zO,
                inTile: !0
              })]
            }, LO)
          }))
        }), (0, cO.jsx)(GE, {
          view: EO,
          controller: yO
        })]
      })
    }
    const vE = {
      kind: "greet"
    };

    function JE(OO) {
      return OO.every((OO => {
        let [, , yO, EO] = OO;
        return EO >= yO
      }))
    }

    function pE(OO) {
      let [yO, EO, kO, LO, zO, nO] = OO;
      return {
        slot: yO,
        nameKey: EO,
        needs: kO,
        exp: LO,
        gold: zO,
        eB: nO,
        ready: JE(kO)
      }
    }

    function mE(OO, yO) {
      let [, , EO, kO] = OO;
      return yO ? EO : EO - kO
    }

    function jE(OO, yO) {
      let [EO, kO] = OO;
      return EO === yO.item && null !== kO === yO.golden
    }

    function sE(OO, yO) {
      return (yO.golden ? OO.goldenLines : OO.sellLines).find((OO => jE(OO, yO)))
    }

    function oE(OO, yO) {
      return "sell" === yO.action ? TE(function(OO, yO, EO) {
        const kO = OO => {
          if (null !== yO && !jE(OO, yO)) return OO;
          const [kO, LO, zO, nO, dO] = OO;
          return [kO, LO, zO - mE(OO, EO), EO ? 0 : nO, dO]
        };
        return {
          ...OO,
          sellLines: OO.sellLines.map(kO),
          goldenLines: iE(OO.goldenLines.map(kO))
        }
      }(OO, yO.kind, yO.all)) : "accept" === yO.action ? function(OO, yO) {
        var EO;
        const {
          needs: kO
        } = OO.orders[yO], LO = OO => {
          const [yO, EO, LO, zO, nO] = OO, dO = lE(kO, OO);
          return dO ? [yO, EO, LO, Math.min(LO, zO + dO[2]), nO] : OO
        };
        return {
          ...OO,
          tracked: null !== (EO = OO.tracked) && void 0 !== EO ? EO : yO,
          orders: OO.orders.map((OO => OO.slot === yO ? {
            ...OO,
            eB: !0
          } : OO)),
          sellLines: OO.sellLines.map(LO),
          goldenLines: OO.goldenLines.map(LO)
        }
      }(OO, yO.slot) : "track" === yO.action ? {
        ...OO,
        tracked: yO.slot
      } : TE(function(OO, yO) {
        const {
          needs: EO
        } = OO.orders[yO], kO = OO => {
          const [yO, kO, LO, zO, nO] = OO, dO = lE(EO, OO);
          return dO ? [yO, kO, LO - dO[2], zO - dO[2], nO] : OO
        };
        return {
          ...OO,
          sellLines: OO.sellLines.map(kO),
          goldenLines: iE(OO.goldenLines.map(kO)),
          delivering: [...OO.delivering, yO]
        }
      }(OO, yO.slot))
    }

    function iE(OO) {
      return OO.filter((OO => {
        let [, , yO] = OO;
        return yO > 0
      }))
    }

    function lE(OO, yO) {
      let [EO, kO] = yO;
      return OO.find((OO => {
        let [yO, LO] = OO;
        return yO === EO && LO === kO
      }))
    }

    function TE(OO) {
      const yO = (yO, EO) => {
          const kO = (null === EO ? OO.sellLines : OO.goldenLines).find((OO => {
            let [EO] = OO;
            return EO === yO
          }));
          return kO ? kO[2] : 0
        },
        EO = OO.orders.map((EO => {
          if (OO.delivering.includes(EO.slot)) return EO;
          const kO = EO.needs.map((OO => {
            let [EO, kO, LO] = OO;
            return [EO, kO, LO, yO(EO, kO)]
          }));
          return {
            ...EO,
            needs: kO,
            ready: JE(kO)
          }
        }));
      return {
        ...OO,
        orders: EO
      }
    }

    function uE(OO) {
      let [, , , yO, EO] = OO;
      return [...yO, ...EO].reduce(((OO, yO) => {
        let [, , EO] = yO;
        return OO + EO
      }), 0)
    }
    const qE = "greenvilleFarmBoardView",
      xE = "greenvilleFarmTrackerView",
      NE = {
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
        line: vE
      };
    class IE extends Dy {
      constructor(OO, yO, EO, kO) {
        super(NE, OO, EO), this.publishTracker = yO, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = vE, this.selectTab = OO => {
          this.tab = OO, this.set(this.getBoardView())
        }, this.selectOrder = OO => {
          this.selectedOrder = OO, this.set(this.getBoardView())
        }, this.selectProduce = OO => {
          this.selectedProduce = OO, this.set(this.getBoardView())
        }, this.accept = OO => {
          this.getView().orders[OO].eB || this.queue({
            action: "accept",
            slot: OO
          })
        }, this.track = OO => {
          const yO = this.getView();
          yO.tracked !== OO && yO.orders[OO].eB && this.queue({
            action: "track",
            slot: OO
          })
        }, this.deliver = OO => {
          const yO = this.getView(),
            EO = yO.orders[OO];
          EO.eB && EO.ready && !yO.delivering.includes(OO) && this.queue({
            action: "deliver",
            slot: OO
          })
        }, this.sell = (OO, yO) => {
          this.queueSale({
            item: OO,
            golden: yO
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new wy(((OO, yO) => {
          kO(function(OO, yO) {
            return "sell" !== OO.action ? {
              farmAction: OO.action,
              farmSlot: OO.slot,
              greenvilleFarmRequestId: yO
            } : OO.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: yO
            } : null === OO.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: yO
            } : {
              farmAction: OO.kind.golden ? "sellGolden" : "sell",
              farmSellItem: OO.kind.item,
              greenvilleFarmRequestId: yO
            }
          }(OO, yO))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Th(OO) {
        if ("open" === OO[0]) {
          const EO = OO[7],
            kO = null === EO ? null : this.commands.takeAnswer(EO),
            LO = !this.getView().open;
          if (null !== EO && LO) return;
          const zO = this.board;
          if (this.board = OO, LO) this.onReopened();
          else if (null !== kO) {
            var yO;
            this.line = null !== (yO = function(OO, yO, EO) {
              const kO = EO[6] - yO[6];
              if (kO <= 0) return null;
              if ("deliver" === OO.action) return {
                kind: "delivered",
                nameKey: yO[1][OO.slot][1],
                gold: kO
              };
              const LO = uE(yO) - uE(EO);
              return "sell" === OO.action && LO > 0 ? {
                kind: "sold",
                count: LO,
                gold: kO
              } : null
            }(kO, zO, OO)) && void 0 !== yO ? yO : this.line
          }
          this.show(this.settleView())
        } else "close" === OO[0] ? this.close() : (this.tracker = null === OO[1] ? null : pE(OO[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = vE;
        const OO = this.toView(this.board).orders.find((OO => OO.eB && OO.ready));
        OO && (this.tab = "orders", this.selectedOrder = OO.slot)
      }
      queueSale(OO, yO) {
        const {
          sellLines: EO,
          goldenLines: kO
        } = this.getView();
        [...EO, ...kO].some((EO => mE(EO, yO) > 0 && (null === OO || jE(EO, OO)))) && this.queue({
          action: "sell",
          kind: OO,
          all: yO
        })
      }
      toView(OO) {
        let [, yO, EO, kO, LO, zO] = OO;
        return {
          open: !0,
          orders: yO.map(pE),
          tracked: EO,
          sellLines: kO,
          goldenLines: LO,
          level: zO,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let OO = this.toView(this.board);
        for (const yO of this.commands.getPending()) OO = oE(OO, yO);
        return {
          ...OO,
          selectedProduce: this.pickProduce(OO)
        }
      }
      settleView() {
        const OO = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = OO.selectedProduce), OO
      }
      pickProduce(OO) {
        var yO, EO;
        const kO = this.selectedProduce;
        if (kO && sE(OO, kO)) return kO;
        if (kO) return {
          item: kO.item,
          golden: !1
        };
        const [LO, zO] = null !== (yO = null !== (EO = OO.goldenLines[0]) && void 0 !== EO ? EO : OO.sellLines.find((OO => {
          let [, , yO] = OO;
          return yO > 0
        }))) && void 0 !== yO ? yO : OO.sellLines[0];
        return {
          item: LO,
          golden: null !== zO
        }
      }
      queue(OO) {
        this.commands.push(OO), this.set(this.getBoardView())
      }
    }
    var YE = EO(1777);

    function XE() {
      const OO = (0, LO.useRef)(null);
      return (0, YE.b)(OO), (0, cO.jsx)("span", {
        ref: OO,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function aE(OO) {
      let {
        item: yO,
        golden: EO
      } = OO;
      return (0, cO.jsx)("span", {
        className: gO()("GreenvilleFarmProduce", {
          Golden: EO
        }),
        children: (0, cO.jsx)(py, {
          item: yO
        })
      })
    }

    function CE(OO) {
      let {
        item: yO,
        goldenNameKey: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)();
      return null !== EO ? (0, cO.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: kO(EO)
      }) : (0, cO.jsx)(Jy, {
        item: yO
      })
    }
    const PE = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function rE(OO, yO) {
      return OO.eB ? OO.ready ? "Ready" : yO ? "Tracking" : "Accepted" : "New"
    }

    function WE(OO) {
      return OO.needs.some((OO => {
        let [, yO] = OO;
        return null !== yO
      }))
    }

    function AE(OO) {
      let {
        order: yO
      } = OO;
      const [EO, kO] = yO.needs[0];
      return (0, cO.jsx)(aE, {
        item: EO,
        golden: null !== kO
      })
    }

    function eE(OO) {
      let {
        state: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)();
      return (0, cO.jsx)("span", {
        className: gO()("GreenvilleBoardBadge GreenvilleFarmState", yO),
        children: EO(PE[yO])
      })
    }

    function SE(OO) {
      let {
        needs: yO
      } = OO;
      return (0, cO.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: yO.map((OO => {
          let [yO, EO, kO, LO] = OO;
          const zO = LO >= kO;
          return (0, cO.jsxs)("span", {
            className: gO()("GreenvilleFarmNeed", {
              Met: zO,
              Golden: null !== EO
            }),
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, cO.jsx)(aE, {
                item: yO,
                golden: null !== EO
              })
            }), (0, cO.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, cO.jsx)(CE, {
                item: yO,
                goldenNameKey: EO
              })
            }), (0, cO.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [zO && "\u2713 ", Math.min(LO, kO), "/", kO]
            })]
          }, `${yO}|${EO}`)
        }))
      })
    }

    function ME(OO) {
      let {
        order: yO,
        inTile: EO = !1
      } = OO;
      const {
        t: kO
      } = (0, oO.B)();
      return (0, cO.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, cO.jsx)(EE, {
          amount: yO.gold,
          inTile: EO
        }), (0, cO.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: kO("greenvilleGame:boardExpGain", {
            exp: yO.exp
          })
        })]
      })
    }

    function Ok(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), LO = yO.orders[yO.selectedOrder], {
        slot: zO,
        nameKey: nO,
        needs: dO,
        eB: BO,
        ready: HO
      } = LO, QO = zO === yO.tracked, hO = zE(zO, BO, EO.accept), VO = dO.reduce(((OO, yO) => {
        let [, , EO, kO] = yO;
        return OO + Math.max(0, EO - kO)
      }), 0);
      return (0, cO.jsxs)(iy, {
        icon: (0, cO.jsx)(AE, {
          order: LO
        }),
        name: kO(nO),
        badges: (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsx)(eE, {
            state: rE(LO, QO)
          }), WE(LO) && (0, cO.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: kO("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, cO.jsx)(SE, {
          needs: dO
        }), (0, cO.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:farmBoardReward")
            }), (0, cO.jsx)("dd", {
              children: (0, cO.jsx)(ME, {
                order: LO
              })
            })]
          })
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!BO && (0, cO.jsx)(Fy.d, {
            onClick: hO,
            children: kO("greenvilleGame:farmOrderAccept")
          }), BO && QO && (0, cO.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, cO.jsx)(cy.c, {
              name: "crosshairs"
            }), kO("greenvilleGame:farmOrderTracking")]
          }), BO && !QO && (0, cO.jsx)(Fy.X, {
            onClick: () => {
              EO.track(zO)
            },
            children: kO("greenvilleGame:farmOrderTrack")
          }), BO && (0, cO.jsx)(Fy.j, {
            disabled: !HO,
            loading: yO.delivering.includes(zO),
            onClick: () => {
              EO.deliver(zO)
            },
            children: kO("greenvilleGame:farmOrderDeliver")
          }), BO && !HO && (0, cO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kO("greenvilleGame:farmBoardMissing", {
              count: VO
            })
          })]
        })]
      })
    }

    function yk(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)();
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)(sy, {
          roomy: !0,
          children: yO.orders.map((OO => (0, cO.jsxs)(oy, {
            icon: (0, cO.jsx)(AE, {
              order: OO
            }),
            name: kO(OO.nameKey),
            selected: OO.slot === yO.selectedOrder,
            className: gO()("GreenvilleFarmBasket", {
              WantsGolden: WE(OO)
            }),
            onSelect: () => {
              EO.selectOrder(OO.slot)
            },
            children: [(0, cO.jsx)(eE, {
              state: rE(OO, OO.slot === yO.tracked)
            }), (0, cO.jsx)(SE, {
              needs: OO.needs
            }), (0, cO.jsx)(ME, {
              order: OO,
              inTile: !0
            })]
          }, OO.slot)))
        }), (0, cO.jsx)(Ok, {
          view: yO,
          controller: EO
        })]
      })
    }

    function Ek(OO) {
      let {
        line: yO,
        selected: EO,
        onSelect: kO
      } = OO;
      const [LO, zO, nO, , dO] = yO, BO = null !== zO;
      return (0, cO.jsxs)(oy, {
        icon: (0, cO.jsx)(aE, {
          item: LO,
          golden: BO
        }),
        name: (0, cO.jsx)(CE, {
          item: LO,
          goldenNameKey: zO
        }),
        selected: EO,
        className: gO()("GreenvilleFarmCrate", {
          Golden: BO,
          Empty: 0 === nO
        }),
        onSelect: kO,
        children: [BO && (0, cO.jsx)(XE, {}), nO > 0 && (0, cO.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", nO]
        }), (0, cO.jsx)(EE, {
          amount: dO,
          inTile: !0
        })]
      })
    }

    function kk(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), LO = [...yO.sellLines, ...yO.goldenLines], zO = LO.some((OO => mE(OO, !1) > 0)), nO = LO.some((OO => mE(OO, !0) > 0));
      return (0, cO.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, cO.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: kO("greenvilleGame:farmBoardPrices")
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, cO.jsx)(Fy.d, {
            disabled: !zO,
            onClick: EO.sellSpare,
            children: kO("greenvilleGame:farmStallSellSurplus")
          }), (0, cO.jsx)(Fy.N, {
            disabled: !nO,
            onClick: EO.sellAll,
            children: kO("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Lk(OO) {
      let {
        line: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), [LO, zO, nO, dO, BO] = yO, HO = null !== zO, QO = mE(yO, !1);
      return (0, cO.jsxs)(iy, {
        icon: (0, cO.jsx)(aE, {
          item: LO,
          golden: HO
        }),
        name: (0, cO.jsx)(CE, {
          item: LO,
          goldenNameKey: zO
        }),
        badges: HO && (0, cO.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: kO("greenvilleGame:farmBoardGolden")
        }),
        children: [HO && (0, cO.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: kO("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, cO.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:boardYouHave")
            }), (0, cO.jsx)("dd", {
              children: nO
            })]
          }), dO > 0 && (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:farmBoardKept")
            }), (0, cO.jsx)("dd", {
              children: dO
            })]
          }), (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:farmBoardSpare")
            }), (0, cO.jsx)("dd", {
              children: QO
            })]
          }), (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: kO("greenvilleGame:farmBoardPriceEach")
            }), (0, cO.jsx)("dd", {
              children: (0, cO.jsx)(EE, {
                amount: BO
              })
            })]
          })]
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [QO > 0 && (0, cO.jsx)(Fy.j, {
            onClick: () => {
              EO.sell(LO, HO)
            },
            children: kO("greenvilleGame:farmBoardSell", {
              count: QO
            })
          }), 0 === nO && (0, cO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kO("greenvilleGame:farmStallNothing")
          }), nO > 0 && 0 === QO && (0, cO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: kO("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function zk(OO) {
      let {
        view: yO,
        produce: EO,
        controller: kO
      } = OO;
      const {
        t: LO
      } = (0, oO.B)(), zO = OO => {
        const [yO, LO] = OO;
        return (0, cO.jsx)(Ek, {
          line: OO,
          selected: jE(OO, EO),
          onSelect: () => {
            kO.selectProduce({
              item: yO,
              golden: null !== LO
            })
          }
        }, `${yO}|${null!==LO}`)
      };
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsxs)(sy, {
          children: [(0, cO.jsx)(kk, {
            view: yO,
            controller: kO
          }), yO.goldenLines.length > 0 && (0, cO.jsxs)(cO.Fragment, {
            children: [(0, cO.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: LO("greenvilleGame:farmBoardGoldenCrops")
            }), yO.goldenLines.map(zO), (0, cO.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), yO.sellLines.map(zO)]
        }), (0, cO.jsx)(Lk, {
          line: sE(yO, EO),
          controller: kO
        })]
      })
    }

    function nk(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, UO.k)(qE, yO.getView()),
        {
          t: kO
        } = (0, oO.B)(),
        LO = function(OO) {
          const {
            t: yO
          } = (0, oO.B)();
          return "delivered" === OO.kind ? yO("greenvilleGame:tillieDelivered", {
            order: yO(OO.nameKey),
            gold: OO.gold
          }) : "sold" === OO.kind ? yO("greenvilleGame:tillieSold", {
            count: OO.count,
            gold: OO.gold
          }) : yO("greenvilleGame:tillieGreet")
        }(EO.line),
        zO = EO.selectedProduce;
      if (null === zO) return null;
      const nO = function(OO) {
        return OO.orders.filter((OO => OO.eB && OO.ready)).length
      }(EO);
      return (0, cO.jsxs)(my, {
        open: EO.open,
        onDismiss: yO.dismiss,
        title: kO("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, cO.jsx)(LE, {
          children: (0, cO.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: kO("greenvilleGame:farmBoardLevel", {
              level: EO.level
            })
          })
        }),
        tabs: (0, cO.jsx)(jy, {
          tabs: [{
            id: "orders",
            label: kO("greenvilleGame:farmBoardOrdersTab"),
            badge: nO > 0 && (0, cO.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: kO("greenvilleGame:farmBoardReadyCount", {
                count: nO
              })
            })
          }, {
            id: "stall",
            label: kO("greenvilleGame:farmBoardStallTab")
          }],
          selected: EO.tab,
          onSelect: yO.selectTab
        }),
        status: {
          speaker: kO("greenvilleGame:farmTillieName"),
          line: LO
        },
        children: ["orders" === EO.tab && (0, cO.jsx)(yk, {
          view: EO,
          controller: yO
        }), "stall" === EO.tab && (0, cO.jsx)(zk, {
          view: EO,
          produce: zO,
          controller: yO
        })]
      })
    }
    var dk = EO(65306);

    function Bk(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(xE, null);
      const {
        t: EO
      } = (0, oO.B)(), kO = yO.getTracker();
      return null === kO ? null : (0, cO.jsxs)(Ey.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, cO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: EO(kO.nameKey)
        }), (0, cO.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: kO.needs.map((OO => {
            let [yO, kO, LO, zO] = OO;
            return (0, cO.jsxs)("li", {
              className: gO()("GreenvilleTrackerRow", {
                Done: zO >= LO,
                Golden: null !== kO
              }),
              children: [(0, cO.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, cO.jsx)(bO.c, {
                  itemName: yO,
                  amount: 0
                })
              }), (0, cO.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === kO ? (0, dk.h)(EO, yO) : EO(kO)
              }), (0, cO.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(zO, LO), "/", LO]
              })]
            }, `${yO}|${kO}`)
          }))
        }), kO.ready && (0, cO.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: EO("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Hk = "greenvillePlaceView",
      Qk = "greenvilleMoodView";
    class hk {
      constructor(OO, yO) {
        this.publishPlace = OO, this.publishMood = yO, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Th(OO) {
        const yO = performance.now();
        switch (OO[0]) {
          case "hudMood": {
            const [, EO, kO, LO, zO, nO, dO] = OO;
            return this.mood = {
              energy: EO,
              earningsPercent: kO,
              breakEvenEnergy: LO,
              restedEndsAt: zO > 0 ? yO + zO : 0,
              adBoosted: nO,
              luckPercent: dO
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [yO, EO, kO] = OO;
            this.place = {
              kind: yO,
              place: EO,
              levels: kO
            };
            break
          }
          case "hudJob": {
            const [yO, EO, kO, LO, zO, nO, dO, BO, HO] = OO;
            this.place = {
              kind: yO,
              place: EO,
              job: kO,
              level: LO,
              expInto: zO,
              expNeeded: nO,
              status: null === dO ? null : Vk(dO),
              next: null === BO ? null : {
                item: BO[0],
                nameKey: BO[1],
                level: BO[2]
              },
              stats: HO.map((OO => {
                let [yO, EO, kO, LO] = OO;
                return {
                  stat: yO,
                  value: EO,
                  max: kO,
                  boosted: LO
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [EO, kO, LO, zO, nO, dO, BO, HO, QO] = OO;
            this.place = {
              kind: EO,
              houseName: kO,
              ownerName: LO,
              isOwner: zO,
              visitorsAllowed: nO,
              pvp: dO,
              parkour: BO,
              runStartedAt: HO < 0 ? null : this.getRunStart(yO - HO),
              bestTimes: QO.map((OO => {
                let [yO, EO] = OO;
                return {
                  playerName: yO,
                  seconds: EO
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [yO, EO, kO] = OO;
            this.place = {
              kind: yO,
              eliminations: EO,
              wins: kO
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(OO) {
        var yO;
        const EO = "hudHome" === (null === (yO = this.place) || void 0 === yO ? void 0 : yO.kind) ? this.place.runStartedAt : null;
        return null !== EO && Math.abs(EO - OO) < 500 ? EO : OO
      }
    }

    function Vk(OO) {
      switch (OO[0]) {
        case "hudTier":
          return {
            kind: OO[0], tierKey: OO[1], locked: OO[2]
          };
        case "hudBay":
          return {
            kind: OO[0], materialKey: OO[1], objectKey: OO[2], percent: OO[3]
          };
        case "hudBayEmpty":
          return {
            kind: OO[0]
          };
        case "hudFarmTier":
          return {
            kind: OO[0], goldenPercent: OO[1]
          }
      }
    }
    var tk = EO(5910),
      gk = EO(1280),
      wk = EO(1077),
      bk = EO(40989),
      Dk = EO(1409),
      Uk = EO(809);
    const Rk = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"c":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Kk = Uk.i.Zh,
      ck = 1e3 * Kk,
      Fk = Kk,
      fk = Fk + 2 * Kk,
      Gk = 4 * fk + Fk;

    function Zk(OO, yO, EO) {
      return yO >= OO.x0 && yO <= OO.x1 && EO >= OO.z0 && EO <= OO.z1
    }
    const vk = Rk.c,
      Jk = Object.fromEntries(Object.entries(Rk.b).map((OO => {
        let [yO, {
          name: EO
        }] = OO;
        return [yO, EO]
      })));

    function pk(OO, yO) {
      return [ck + Fk + OO * fk, ck + Fk + yO * fk]
    }

    function mk() {
      const OO = [];
      vk.forEach(((yO, EO) => {
        yO.forEach(((yO, kO) => {
          if ("residential" !== yO.kind) return;
          const [LO, zO] = pk(kO, EO);
          for (const [EO, nO, dO] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) OO.push({
            chunk: [LO / Kk + EO, 0, zO / Kk + nO],
            facing: dO,
            neighbourhood: yO.name
          })
        }))
      }));
      const yO = ck + Gk / 2,
        EO = OO => {
          let {
            chunk: EO
          } = OO;
          return Math.hypot(EO[0] * Kk + Kk / 2 - yO, EO[2] * Kk + Kk / 2 - yO)
        };
      return OO.sort(((OO, yO) => EO(OO) - EO(yO)))
    }
    const jk = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      sk = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function ik(OO, yO) {
      switch (yO) {
        case "quarry":
          return Jk.quarry;
        case "demolitionYard":
          return Jk.industry;
        case "marketStreet":
          return Jk.market;
        case "farm":
          return Jk.farm;
        case "lumberMill":
          return Jk.lumberMill;
        case "supermarket":
          return OO("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return OO(`greenvilleGame:${yO}`)
      }
    }

    function lk(OO) {
      let {
        controller: yO,
        children: EO
      } = OO;
      (0, UO.k)(Hk, null);
      const [kO, zO] = (0, LO.useState)(null), [nO, dO] = (0, LO.useState)(null);
      (0, tk.q)(nO, ".RightElements"),
      function(OO) {
        const yO = (0, bk.f)(wO.o),
          EO = (0, wk.p)(gk.j);
        (0, LO.useLayoutEffect)((() => {
          if (!OO || null === yO || !EO) return;
          const kO = new ResizeObserver((() => {
            OO.style.setProperty("--greenville-top-bar-below", `${Math.ceil(yO-OO.getBoundingClientRect().top)}px`)
          }));
          return kO.observe(OO, {
            box: "border-box"
          }), () => {
            kO.disconnect(), OO.style.removeProperty("--greenville-top-bar-below")
          }
        }), [OO, yO, EO])
      }(kO);
      const BO = yO.getPlace(),
        HO = "hudTown" === (null === BO || void 0 === BO ? void 0 : BO.kind) ? BO : null;
      return (0, cO.jsx)(wO.d, {
        placement: "topRight",
        children: (0, cO.jsx)("div", {
          ref: zO,
          className: "GreenvilleHudColumn",
          children: (0, cO.jsxs)("div", {
            ref: dO,
            className: "GreenvilleHudColumnStack",
            children: [EO, HO && (0, cO.jsx)(uk, {
              levels: HO.levels
            }), "hudJob" === (null === BO || void 0 === BO ? void 0 : BO.kind) && (0, cO.jsx)(qk, {
              job: BO
            }), "hudHome" === (null === BO || void 0 === BO ? void 0 : BO.kind) && BO.bestTimes.length > 0 && (0, cO.jsx)(xk, {
              home: BO
            }), "hudSpleef" === (null === BO || void 0 === BO ? void 0 : BO.kind) && (0, cO.jsx)(Ey.b, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, cO.jsx)(Tk, {
                rows: [
                  ["greenvilleGame:spleefEliminations", BO.eliminations],
                  ["greenvilleGame:spleefWins", BO.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Tk(OO) {
      let {
        rows: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)();
      return (0, cO.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: yO.map((OO => {
          let [yO, kO] = OO;
          return (0, cO.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: EO(yO)
            }), (0, cO.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Oy.c)(kO)
            })]
          }, yO)
        }))
      })
    }

    function uk(OO) {
      let {
        levels: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)();
      return (0, cO.jsxs)(Ey.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, cO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: EO("greenvilleGame:jobs")
        }), (0, cO.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: kO.map(((OO, kO) => {
            const LO = yO[kO],
              zO = EO(`greenvilleGame:${OO}`);
            return (0, cO.jsxs)("li", {
              className: gO()("GreenvilleJobsStripJob", {
                Max: LO >= 50
              }),
              "aria-label": EO("greenvilleGame:jobLevel", {
                job: zO,
                level: LO
              }),
              children: [(0, cO.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, cO.jsx)(bO.c, {
                  itemName: jk[OO],
                  amount: 0
                })
              }), (0, cO.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: zO
              }), (0, cO.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: EO("greenvilleGame:levelShort", {
                  level: LO
                })
              })]
            }, OO)
          }))
        })]
      })
    }

    function qk(OO) {
      let {
        job: {
          stats: yO,
          next: EO
        }
      } = OO;
      const {
        t: kO
      } = (0, oO.B)();
      return (0, cO.jsxs)(cO.Fragment, {
        children: [yO.length > 0 && (0, cO.jsx)(Ey.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, cO.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: yO.map((OO => {
              let {
                stat: yO,
                value: EO,
                max: LO,
                boosted: zO
              } = OO;
              return (0, cO.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, cO.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: kO(sk[yO])
                }), (0, cO.jsxs)("span", {
                  className: gO()("GreenvilleTrackerValue", {
                    Boosted: zO
                  }),
                  children: [(0, Oy.c)(EO), null !== LO && `/${(0,Oy.c)(LO)}`]
                })]
              }, yO)
            }))
          })
        }), null !== EO && (0, cO.jsxs)(Ey.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, cO.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: kO("greenvilleGame:nextUnlock")
          }), (0, cO.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, cO.jsx)(bO.c, {
                itemName: EO.item,
                amount: 0
              })
            }), (0, cO.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, cO.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: kO(EO.nameKey)
              }), (0, cO.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: kO("greenvilleGame:unlockAtLevel", {
                  level: EO.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function xk(OO) {
      let {
        home: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, oO.B)(), LO = (0, yE.k)("hiddenPlayerNames");
      return (0, cO.jsxs)(Ey.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, cO.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, cO.jsx)(cy.c, {
            name: "trophy"
          }), EO("greenvilleGame:parkourBestTimes")]
        }), (0, cO.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: yO.bestTimes.slice(0, 3).map(((OO, yO) => {
            let {
              playerName: zO,
              seconds: nO
            } = OO;
            return (0, cO.jsxs)("li", {
              className: gO()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === yO
              }),
              children: [(0, cO.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: yO + 1
              }), (0, cO.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Dk.h)(zO, LO)
              }), (0, cO.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: EO("greenvilleGame:parkourTime", {
                  seconds: nO.toLocaleString(kO.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${yO}|${zO}`)
          }))
        })]
      })
    }
    const Nk = "greenvilleLevelUpsView";
    class Ik {
      constructor(OO) {
        this.publishReveals = OO, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = OO => {
          var yO, EO;
          this.dispose(), this.heldAfterToken = null !== (yO = null === (EO = this.reveals[0]) || void 0 === EO ? void 0 : EO.token) && void 0 !== yO ? yO : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), OO)
        }, this.celebrate = (OO, yO) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: OO,
            gold: yO,
            token: ++this.token
          }])
        }, this.revealed = OO => {
          this.setReveals(this.reveals.filter((yO => yO.token !== OO)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((OO => OO.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Th(OO) {
        const [yO, EO, kO] = OO;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: yO,
          level: EO,
          unlocks: kO.map((OO => {
            let [yO, EO, kO] = OO;
            return {
              item: yO,
              nameKey: EO,
              level: kO
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(OO) {
        this.reveals = OO, this.publishReveals(this.getReveals())
      }
    }
    const Yk = [{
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
      Xk = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      ak = Array.from({
        length: 16
      }, ((OO, yO) => ({
        "--angle": 360 * yO / 16 + yO % 3 * 7 + "deg",
        "--distance": 5 + yO % 4 * 1.2 + "rem",
        "--delay": yO % 5 * 30 + "ms"
      })));

    function Ck(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(Nk, null);
      const EO = yO.getReveals();
      return 0 === EO.length ? null : (0, mO.createPortal)((0, cO.jsx)(Pk, {
        reveal: EO[0],
        onDone: yO.revealed
      }, EO[0].token), document.body)
    }

    function Pk(OO) {
      let {
        reveal: yO,
        onDone: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), zO = (0, LO.useRef)(null), nO = "levelUp" === yO.kind ? yO.unlocks : [], dO = 0 === nO.length ? 2600 : 4200;
      return (0, LO.useLayoutEffect)((() => {
        const OO = document.querySelector(".GreenvilleTopBar");
        OO && zO.current.style.setProperty("--top-bar-bottom", `${OO.getBoundingClientRect().bottom}px`)
      }), []), (0, LO.useEffect)((() => {
        const OO = zO.current.animate(Yk, {
          duration: dO,
          fill: "both"
        });
        return OO.onfinish = () => {
          EO(yO.token)
        }, () => {
          OO.onfinish = null, OO.cancel()
        }
      }), [yO, dO, EO]), (0, cO.jsxs)("div", {
        ref: zO,
        className: gO()("GreenvilleLevelUpReveal", {
          Plain: 0 === nO.length
        }),
        style: {
          "--reveal-ms": `${dO}ms`,
          "--unlock-count": nO.length
        },
        role: "status",
        children: [nO.length > 0 && (0, cO.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, cO.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, cO.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, cO.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, cO.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: ak.map(((OO, yO) => (0, cO.jsx)("span", {
                style: OO
              }, yO)))
            }), (0, cO.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: nO.map((OO => (0, cO.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, cO.jsx)(bO.c, {
                  itemName: OO.item,
                  amount: 0
                })
              }, `${OO.level}|${OO.nameKey}`)))
            })]
          })
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === yO.kind && (0, cO.jsx)(rk, {
            levelUp: yO
          }), "celebration" === yO.kind && (0, cO.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: kO(Xk[yO.celebration], {
              gold: (0, Oy.c)(yO.gold)
            })
          })]
        })]
      })
    }

    function rk(OO) {
      let {
        levelUp: {
          job: yO,
          level: EO,
          unlocks: kO
        }
      } = OO;
      const {
        t: LO
      } = (0, oO.B)(), zO = LO(`greenvilleGame:${yO}`);
      return (0, cO.jsxs)(cO.Fragment, {
        children: [kO.length > 0 && (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: LO("greenvilleGame:levelUpUnlockHeading", {
              job: zO,
              level: 1 === kO.length ? kO[0].level : EO
            })
          }), (0, cO.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: kO.map((OO => (0, cO.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: LO(OO.nameKey)
            }, `${OO.level}|${OO.nameKey}`)))
          })]
        }), 0 === kO.length && (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: LO("greenvilleGame:levelUpHeading")
          }), (0, cO.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: LO("greenvilleGame:jobLevel", {
              job: zO,
              level: EO
            })
          })]
        })]
      })
    }
    const Wk = "greenvilleMarketView";

    function Ak(OO) {
      return OO.map((OO => {
        let [yO, EO, kO, LO, zO, nO] = OO;
        return {
          key: `${yO}|${EO}|${kO}|${LO}|${zO}`,
          icon: yO,
          target: [EO, kO, LO],
          item: zO,
          label: nO
        }
      }))
    }

    function ek(OO, yO) {
      return yO > 0 ? OO + yO : 0
    }
    class Sk {
      constructor(OO) {
        this.Bh = OO, this.view = null
      }
      getView() {
        return this.view
      }
      Th(OO) {
        const yO = performance.now();
        switch (OO[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [EO, kO, LO, zO, nO, dO] = OO;
            this.view = {
              job: {
                kind: EO,
                goods: kO,
                shelves: zO,
                speedyEndsAt: ek(yO, nO),
                onTimeEndsAt: ek(yO, dO)
              },
              waypoints: Ak(LO)
            };
            break
          }
          case "marketStock": {
            const [EO, kO, LO, zO, nO] = OO;
            this.view = {
              job: {
                kind: EO,
                goods: kO,
                shelves: [],
                speedyEndsAt: ek(yO, zO),
                onTimeEndsAt: ek(yO, nO)
              },
              waypoints: Ak(LO)
            };
            break
          }
          case "marketDeliver": {
            const [EO, kO, LO, zO, nO, dO] = OO;
            this.view = {
              job: {
                kind: EO,
                parcelsLeft: kO,
                delivered: LO,
                gold: zO,
                endsAt: yO + dO
              },
              waypoints: Ak(nO)
            };
            break
          }
        }
        this.Bh(this.view)
      }
    }
    var Mk = EO(41397);
    const OL = [{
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

    function yL(OO) {
      var yO;
      let {
        controller: EO
      } = OO;
      (0, UO.k)(Wk, null);
      const kO = null === (yO = EO.getView()) || void 0 === yO ? void 0 : yO.job;
      return "marketDeliver" !== (null === kO || void 0 === kO ? void 0 : kO.kind) ? null : (0, cO.jsx)(wO.d, {
        placement: "topCentre",
        children: (0, cO.jsx)(EL, {
          endsAt: kO.endsAt,
          delivered: kO.delivered
        })
      })
    }

    function EL(OO) {
      let {
        endsAt: yO,
        delivered: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), zO = (0, Mk.j)(yO), nO = (0, LO.useRef)(null), dO = (0, LO.useRef)(null), BO = (0, LO.useRef)({
        endsAt: yO,
        delivered: EO
      }), [HO, hO] = (0, LO.useState)(null);
      return (0, LO.useLayoutEffect)((() => {
        const OO = EO > BO.current.delivered ? Math.round((yO - BO.current.endsAt) / 1e3) : 0;
        var kO;
        (BO.current = {
          endsAt: yO,
          delivered: EO
        }, OO <= 0) || (hO((yO => {
          var EO;
          return {
            seconds: OO,
            token: (null !== (EO = null === yO || void 0 === yO ? void 0 : yO.token) && void 0 !== EO ? EO : 0) + 1
          }
        })), (0, QO.b)() || (null === (kO = dO.current) || void 0 === kO || kO.cancel(), dO.current = nO.current.animate(OL, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [yO, EO]), (0, LO.useEffect)((() => () => {
        var OO;
        null === (OO = dO.current) || void 0 === OO || OO.cancel()
      }), []), (0, cO.jsxs)("div", {
        className: gO()("GreenvilleMarketCountdown Market", {
          Urgent: zO < 10
        }),
        role: "timer",
        children: [(0, cO.jsx)("div", {
          ref: nO,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, Mk.e)(zO)
        }), null !== HO && (0, cO.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            hO(null)
          },
          children: kO("greenvilleGame:marketCountdownAdded", {
            seconds: HO.seconds
          })
        }, HO.token)]
      })
    }

    function kL(OO) {
      var yO;
      let {
        controller: EO
      } = OO;
      (0, UO.k)(Wk, null);
      const kO = null === (yO = EO.getView()) || void 0 === yO ? void 0 : yO.job;
      return kO ? (0, cO.jsxs)(Ey.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === kO.kind && (0, cO.jsx)(nL, {
          shift: kO
        }), "marketDeliver" !== kO.kind && (0, cO.jsx)(LL, {
          task: kO
        })]
      }) : null
    }

    function LL(OO) {
      let {
        task: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)(), kO = "marketPick" === yO.kind && yO.goods.every((OO => {
        let [, yO] = OO;
        return 0 === yO
      }));
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: EO("marketPick" === yO.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, cO.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: yO.goods.map((OO => {
            let [yO, kO, LO] = OO;
            return (0, cO.jsxs)("li", {
              className: gO()("GreenvilleTrackerRow", {
                Done: 0 === kO
              }),
              children: [(0, cO.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, cO.jsx)(bO.c, {
                  itemName: yO,
                  amount: 0
                })
              }), (0, cO.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, dk.h)(EO, yO)
              }), (0, cO.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [LO - kO, "/", LO]
              })]
            }, yO)
          }))
        }), kO && (0, cO.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: EO("greenvilleGame:marketPanelReturn")
        }), (0, cO.jsx)(zL, {
          speedyEndsAt: yO.speedyEndsAt,
          onTimeEndsAt: yO.onTimeEndsAt
        })]
      })
    }

    function zL(OO) {
      let {
        speedyEndsAt: yO,
        onTimeEndsAt: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), LO = (0, Mk.j)(yO), zO = (0, Mk.j)(EO);
      return LO > 0 ? (0, cO.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: kO("greenvilleGame:marketPanelSpeedy", {
          seconds: LO
        })
      }) : zO > 0 ? (0, cO.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: kO("greenvilleGame:marketPanelOnTime", {
          seconds: zO
        })
      }) : null
    }

    function nL(OO) {
      let {
        shift: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)();
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: EO("greenvilleGame:marketPanelDeliveries")
        }), (0, cO.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, cO.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: EO("greenvilleGame:marketPanelParcels")
            }), (0, cO.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: yO.parcelsLeft
            })]
          }), (0, cO.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: EO("greenvilleGame:marketPanelDelivered")
            }), (0, cO.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: yO.delivered
            })]
          }), (0, cO.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: EO("greenvilleGame:marketPanelEarned")
            }), (0, cO.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, cO.jsx)(bO.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, cO.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Oy.c)(yO.gold)
            })]
          })]
        }), 0 === yO.parcelsLeft && (0, cO.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: EO("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var dL = EO(65138);
    const BL = [1, .8, .2],
      HL = .02,
      QL = [];
    class hL {
      constructor(OO, yO) {
        this.api = OO, this.market = yO, this.shelves = QL, this.goods = new Map
      }
      frame() {
        var OO;
        const yO = null === (OO = this.market.getView()) || void 0 === OO ? void 0 : OO.job,
          EO = "marketPick" === (null === yO || void 0 === yO ? void 0 : yO.kind) ? yO.shelves : QL;
        if (EO !== this.shelves) {
          this.shelves = EO;
          for (const [OO, yO] of this.goods) {
            EO.some((yO => {
              let [EO] = yO;
              return EO === OO
            })) || (this.disposeMeshes(yO), this.goods.delete(OO))
          }
          for (const [OO, yO] of EO) this.goods.has(OO) || this.goods.set(OO, [this.buildMesh(yO, !1), this.buildMesh(yO, !0)])
        }
      }
      dispose() {
        for (const OO of this.goods.values()) this.disposeMeshes(OO);
        this.goods.clear(), this.shelves = QL
      }
      buildMesh(OO, yO) {
        const EO = [OO[0], OO[1], OO[2]],
          kO = [],
          LO = [];
        for (let zO = 0; zO < OO.length; zO += 6) {
          const nO = [OO[zO] - EO[0] - HL, OO[zO + 1] - EO[1] - HL, OO[zO + 2] - EO[2] - HL],
            dO = [OO[zO + 3] - EO[0] + HL, OO[zO + 4] - EO[1] + HL, OO[zO + 5] - EO[2] + HL],
            BO = [dO[0] - nO[0], dO[1] - nO[1], dO[2] - nO[2]],
            HO = [(nO[0] + dO[0]) / 2, (nO[1] + dO[1]) / 2, (nO[2] + dO[2]) / 2];
          yO ? (0, dL.c)(kO, LO, HO, BO, .06) : (0, dL.k)(kO, LO, HO, BO)
        }
        return this.api.createGameMesh({
          positions: kO,
          indices: LO
        }, {
          rgb: BL,
          alpha: yO ? .85 : .14
        }, EO)
      }
      disposeMeshes(OO) {
        for (const yO of OO) this.api.disposeGameMesh(yO)
      }
    }
    const VL = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      tL = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function gL(OO) {
      let {
        market: yO,
        markers: EO
      } = OO;
      (0, UO.k)(Wk, null);
      const kO = yO.getView();
      if (null === kO || void 0 === kO || !kO.waypoints.length) return null;
      const {
        job: LO,
        waypoints: zO
      } = kO, nO = "marketDeliver" === LO.kind ? [] : LO.goods;
      return (0, cO.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: zO.map((OO => {
          var yO, kO;
          return (0, cO.jsx)(wL, {
            waypoint: OO,
            left: null !== (yO = null === (kO = nO.find((yO => {
              let [EO] = yO;
              return EO === OO.item
            }))) || void 0 === kO ? void 0 : kO[1]) && void 0 !== yO ? yO : null,
            bind: EO.waypoints.bindMarker(OO.key)
          }, OO.key)
        }))
      })
    }

    function wL(OO) {
      let {
        waypoint: {
          icon: yO,
          item: EO,
          label: kO
        },
        left: LO,
        bind: zO
      } = OO;
      return (0, cO.jsxs)(bL, {
        bind: zO,
        look: tL[yO],
        label: kO,
        children: [null !== EO && (0, cO.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, cO.jsx)(bO.c, {
            itemName: EO,
            amount: 0
          })
        }), null !== LO && (0, cO.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", LO]
        }), null === EO && (0, cO.jsx)(cy.c, {
          name: VL[yO]
        })]
      })
    }

    function bL(OO) {
      let {
        bind: yO,
        look: EO,
        label: kO,
        extra: LO,
        children: zO
      } = OO;
      return (0, cO.jsxs)("div", {
        ref: yO,
        className: gO()("GreenvilleMarketWaypoint", {
          House: "house" === EO,
          Shelf: "shelf" === EO
        }),
        children: ["house" === EO && (0, cO.jsx)(DL, {}), (0, cO.jsx)(Ey.b, {
          level: "plain" === EO ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: zO
        }), LO, (0, cO.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== kO && (0, cO.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: kO
          }), (0, cO.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function DL() {
      const OO = (0, LO.useRef)(null);
      return (0, YE.b)(OO), (0, cO.jsx)("span", {
        ref: OO,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const UL = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class RL {
      constructor(OO) {
        this.market = OO, this.waypoints = new HO.c(UL, "greenvilleGame:marketDistance")
      }
      frame(OO, yO) {
        this.waypoints.setRender(OO);
        const EO = this.market.getView();
        if (EO && this.waypoints.hasMarkers())
          for (const {
              key: kO,
              icon: LO,
              target: zO
            }
            of EO.waypoints) {
            const [OO, nO, dO] = zO;
            if (this.waypoints.update(kO, OO, nO + 1, dO, yO), "marketShelf" === LO && "marketPick" === EO.job.kind) {
              const EO = null !== yO && Math.hypot(OO - yO[0], dO - yO[2]) < 6;
              this.waypoints.toggleClass(kO, "Near", EO)
            }
          }
      }
    }
    const KL = "greenvilleMapView",
      cL = {
        open: !1
      };
    class FL extends Dy {
      constructor(OO, yO, EO) {
        super(cL, OO, yO), this.nav = EO, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(OO) {
        super.set(OO), this.nav.setFullMapOpen(OO.open)
      }
    }
    var fL = EO(65585),
      GL = EO(65594);
    const ZL = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function vL(OO, yO) {
      return yO.map(((yO, EO) => {
        const kO = yO.lastIndexOf(" "),
          LO = yO.slice(kO + 1);
        let zO = ZL[LO];
        return void 0 === zO && (console.warn(`Greenville street "${yO}" has no suffix abbreviation`), zO = LO), {
          axis: OO,
          line: EO,
          name: yO,
          shortName: yO.slice(0, kO),
          suffix: zO
        }
      }))
    }
    const JL = {
        eastWest: vL("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: vL("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      pL = {
        kind: "outside"
      };

    function mL(OO, yO, EO) {
      return 100 * (OO + 1) + yO + (EO ? 1 : 0)
    }

    function jL(OO, yO, EO, kO) {
      return {
        x0: ck + OO,
        z0: ck + yO,
        x1: ck + OO + EO - 1,
        z1: ck + yO + kO - 1
      }
    }
    let sL = null;

    function oL(OO, yO, EO, kO) {
      if (kO && "outside" !== kO.kind) {
        const {
          box: EO
        } = kO;
        if (!Zk(EO, OO, yO) && Zk({
            x0: EO.x0 - 2,
            z0: EO.z0 - 2,
            x1: EO.x1 + 2,
            z1: EO.z1 + 2
          }, OO, yO)) return kO
      }
      return function(OO, yO, EO) {
        const {
          eastWest: kO,
          northSouth: LO
        } = JL;
        switch (OO.kind) {
          case "outside":
            return pL;
          case "street": {
            const yO = OO.segment * fk + Fk,
              EO = OO.line * fk;
            return {
              kind: "street",
              box: "eastWest" === OO.axis ? jL(yO, EO, fk - Fk, Fk) : jL(EO, yO, Fk, fk - Fk),
              street: JL[OO.axis][OO.line],
              block: 100 * (OO.segment + 1)
            }
          }
          case "junction": {
            const zO = jL(OO.column * fk, OO.row * fk, Fk, Fk),
              nO = [kO[OO.row], LO[OO.column]],
              dO = "street" === (null === EO || void 0 === EO ? void 0 : EO.kind) ? EO.street : "junction" === (null === EO || void 0 === EO ? void 0 : EO.kind) ? EO.along : null,
              BO = dO && nO.includes(dO) ? dO : Math.abs(Math.sin(yO)) > Math.abs(Math.cos(yO)) ? nO[0] : nO[1];
            return {
              kind: "junction",
              box: zO,
              along: BO,
              cross: BO === nO[0] ? nO[1] : nO[0]
            }
          }
          case "plot": {
            const yO = OO.column * fk + Fk + OO.dx * Fk,
              EO = OO.row * fk + Fk + OO.dz * Fk,
              LO = 0 === OO.dz;
            return {
              kind: "plot",
              box: jL(yO, EO, Fk, Fk),
              plotId: (zO = (ck + yO) / Fk, nO = (ck + EO) / Fk, sL || (sL = new Map(mk().map(((OO, yO) => {
                let {
                  chunk: EO
                } = OO;
                return [`${EO[0]},${EO[2]}`, yO + 1]
              })))), sL.get(`${zO},${nO}`)),
              number: mL(OO.column, 0 === OO.dx ? 30 : 70, LO),
              street: kO[LO ? OO.row : OO.row + 1],
              neighbourhood: OO.neighbourhood
            }
          }
          case "tile": {
            const {
              column: yO,
              row: EO,
              district: LO
            } = OO;
            return {
              kind: "tile",
              box: jL(yO * fk + Fk, EO * fk + Fk, fk - Fk, fk - Fk),
              district: LO,
              number: mL(yO, 50, !0),
              street: kO[EO]
            }
          }
        }
        var zO, nO
      }(function(OO, yO) {
        const EO = OO - ck,
          kO = yO - ck;
        if (EO < 0 || kO < 0 || EO >= Gk || kO >= Gk) return {
          kind: "outside"
        };
        const LO = Math.floor(EO / fk),
          zO = Math.floor(kO / fk),
          nO = EO - LO * fk - Fk,
          dO = kO - zO * fk - Fk;
        if (nO < 0 && dO < 0) return {
          kind: "junction",
          column: LO,
          row: zO
        };
        if (dO < 0) return {
          kind: "street",
          axis: "eastWest",
          line: zO,
          segment: LO
        };
        if (nO < 0) return {
          kind: "street",
          axis: "northSouth",
          line: LO,
          segment: zO
        };
        const BO = vk[zO][LO];
        return "residential" === BO.kind ? {
          kind: "plot",
          column: LO,
          row: zO,
          dx: Math.floor(nO / Fk),
          dz: Math.floor(dO / Fk),
          neighbourhood: BO.name
        } : {
          kind: "tile",
          column: LO,
          row: zO,
          district: BO.district
        }
      }(OO, yO), EO, kO)
    }

    function iL(OO) {
      switch (OO.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${OO.along.name}|${OO.cross.name}`;
        case "plot":
        case "tile":
          return `${OO.kind}|${OO.number}|${OO.street.name}`;
        case "street":
          return `street|${OO.block}|${OO.street.name}`
      }
    }
    const lL = Uk.i.Zh,
      TL = {
        origin: ck,
        size: Gk,
        Zk: -2 * lL,
        vk: 4 * lL
      },
      uL = new Set(["quarry", "industry"]);
    const qL = {
        origin: 1562 * lL,
        size: 13 * lL,
        Zk: 0,
        vk: 5 * lL
      },
      xL = EO.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var NL = EO(65604),
      IL = EO(65592),
      YL = EO(42032),
      XL = EO(42026),
      aL = EO(834);
    const CL = Uk.i.Zh;
    class PL {
      constructor(OO, yO, EO) {
        this.api = OO, this.map = yO, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(CL, CL), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.zt = !1, this.ids = new Uint16Array(CL * CL), this.tops = new Int32Array(CL * CL), this.edgeIds = new Uint16Array(CL), this.edgeTops = new Int32Array(CL), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = OO => {
          this.cancelIdle = null;
          let yO = !1;
          const EO = performance.now();
          let kO = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const LO of this.order) {
              if (!this.readVersions(LO)) continue;
              const zO = !OO.didTimeout && OO.timeRemaining() < 2;
              if (!kO && (zO || performance.now() - EO > 6)) {
                yO = !0;
                break
              }
              kO = !1, this.versions.set(this.current, LO * this.layers), this.paint(LO % this.columns, Math.floor(LO / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(yO ? 0 : 500)
        };
        const {
          origin: kO,
          size: LO,
          Zk: zO,
          vk: nO
        } = yO.area;
        this.columns = LO / CL, this.lowestLayer = zO / CL, this.layers = (nO - zO) / CL, this.plots = new Set(EO.map((OO => {
          let {
            chunkX: yO,
            chunkZ: EO
          } = OO;
          return EO * this.columns + yO
        }))), this.heights = new Int32Array(LO * LO).fill(YL.i), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = LO, this.canvas.height = LO, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== EO.length ? (this.focusOn(kO + LO / 2, kO + LO / 2), Promise.all([(0, XL.b)(), this.drawBakedMap()]).then((OO => {
          let [yO] = OO;
          this.colours = {
            lookup: yO,
            drawn: yO.getDrawnIds()
          }
        }), (OO => {
          console.error("Greenville map: block colours failed to load", OO)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(OO) {
        this.host = OO, null === OO || void 0 === OO || OO.replaceChildren(this.canvas)
      }
      focusOn(OO, yO) {
        const {
          columns: EO
        } = this, {
          origin: kO
        } = this.map.area, LO = Math.min(EO - 1, Math.max(0, Math.floor((OO - kO) / CL))), zO = Math.min(EO - 1, Math.max(0, Math.floor((yO - kO) / CL)));
        LO === this.focus.column && zO === this.focus.row || (this.focus = {
          column: LO,
          row: zO
        }, this.order = [...this.plots].sort(((OO, yO) => Math.hypot(OO % EO - LO, Math.floor(OO / EO) - zO) - Math.hypot(yO % EO - LO, Math.floor(yO / EO) - zO))))
      }
      forget(OO, yO) {
        const EO = yO * this.columns + OO;
        this.stale[EO] = 1, this.versions.fill(NaN, EO * this.layers, (EO + 1) * this.layers)
      }
      dispose() {
        var OO, yO;
        null !== this.timer && clearTimeout(this.timer), null === (OO = this.cancelIdle) || void 0 === OO || OO.call(this), this.host = null, this.zt = !0, null === (yO = this.baked) || void 0 === yO || yO.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const OO = await fetch(this.map.imageUrl);
          if (!OO.ok) throw new Error(`HTTP ${OO.status}`);
          const yO = await createImageBitmap(await OO.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.zt) return void yO.close();
          this.baked = yO, this.context.drawImage(yO, 0, 0)
        } catch (OO) {
          console.error("Greenville map: the baked map failed to load", OO)
        }
      }
      schedule(OO) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, aL.b)(this.pass, {
            timeoutMs: 1e3
          })
        }), OO)
      }
      readVersions(OO) {
        const {
          origin: yO
        } = this.map.area, EO = yO / CL + OO % this.columns, kO = yO / CL + Math.floor(OO / this.columns);
        let LO = !1;
        for (let nO = 0; nO < this.layers; nO++) {
          var zO;
          const yO = null !== (zO = this.api.getChunkVersion(EO, this.lowestLayer + nO, kO)) && void 0 !== zO ? zO : 0;
          this.current[nO] = yO, LO ||= yO !== this.versions[OO * this.layers + nO]
        }
        return LO
      }
      repaintIfPainted(OO, yO) {
        const EO = yO * this.columns + OO;
        OO < this.columns && yO < this.columns && 1 === this.painted[EO] && this.versions.fill(NaN, EO * this.layers, (EO + 1) * this.layers)
      }
      storeHeights(OO, yO) {
        const {
          size: EO
        } = this.map.area;
        let kO = !1,
          LO = !1;
        for (let zO = 0; zO < this.ids.length; zO++) {
          const nO = zO % CL,
            dO = Math.floor(zO / CL),
            BO = (yO * CL + dO) * EO + OO * CL + nO,
            HO = 0 === this.ids[zO] ? YL.i : this.tops[zO];
          this.heights[BO] !== HO && (kO ||= nO === CL - 1, LO ||= dO === CL - 1, this.heights[BO] = HO)
        }
        kO && this.repaintIfPainted(OO + 1, yO), LO && this.repaintIfPainted(OO, yO + 1)
      }
      readEdgeHeights(OO, yO, EO, kO, LO) {
        const {
          origin: zO,
          size: nO,
          Zk: dO,
          vk: BO
        } = this.map.area;
        this.api.readColumnTops(OO, yO, EO, kO, dO, BO, LO, this.edgeIds, this.edgeTops);
        const HO = EO - OO;
        for (let QO = 0; QO < CL; QO++) {
          const EO = (yO - zO + Math.floor(QO / HO)) * nO + OO - zO + QO % HO;
          this.heights[EO] = 0 === this.edgeIds[QO] ? YL.i : this.edgeTops[QO]
        }
      }
      paint(OO, yO, EO, kO) {
        const {
          origin: LO,
          size: zO,
          Zk: nO,
          vk: dO
        } = this.map.area, BO = yO * this.columns + OO, HO = 1 === this.stale[BO];
        this.stale[BO] = 0;
        const QO = LO + OO * CL,
          hO = LO + yO * CL,
          VO = zO - (OO + 1) * CL,
          {
            ids: tO,
            tops: gO,
            heights: wO
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(HO && (this.context.clearRect(VO, yO * CL, CL, CL), this.baked && this.context.drawImage(this.baked, VO, yO * CL, CL, CL, VO, yO * CL, CL, CL), tO.fill(0), this.storeHeights(OO, yO)));
        this.painted[BO] = 1, this.api.readColumnTops(QO, hO, QO + CL, hO + CL, nO, dO, kO, tO, gO), this.storeHeights(OO, yO), this.plots.has(BO - 1) || this.readEdgeHeights(QO - 1, hO, QO, hO + CL, kO), this.plots.has(BO - this.columns) || this.readEdgeHeights(QO, hO - 1, QO + CL, hO, kO);
        const bO = this.image.data;
        for (let DO = 0; DO < CL; DO++)
          for (let kO = 0; kO < CL; kO++) {
            const LO = 4 * (DO * CL + CL - 1 - kO),
              nO = tO[DO * CL + kO];
            if (0 === nO) {
              bO[LO + 3] = 0;
              continue
            }
            const dO = OO * CL + kO,
              BO = yO * CL + DO;
            EO.drawPixel(bO, LO, nO, gO[DO * CL + kO], wO[(BO - 1) * zO + dO], wO[BO * zO + dO - 1])
          }
        this.context.putImageData(this.image, VO, yO * CL)
      }
    }
    const rL = 5 * Math.PI / 180,
      WL = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class AL {
      constructor(OO) {
        this.onTerrainHost = OO, this.terrainHost = null, this.Xh = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...WL
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = OO => {
          this.terrainHost = OO, this.onTerrainHost()
        }, this.mountWorld = OO => {
          var yO;
          this.Xh = OO, this.written = {
            ...WL
          }, null === (yO = this.worldResize) || void 0 === yO || yO.disconnect(), this.worldResize = null, OO && (this.worldResize = new ResizeObserver((OO => {
            let [yO] = OO;
            this.worldPx = {
              width: yO.contentRect.width,
              height: yO.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(OO))
        }, this.mountArrow = OO => {
          var yO;
          this.arrowTrack = OO, this.arrow = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".GreenvilleNavArrow")) && void 0 !== yO ? yO : null, this.written = {
            ...WL
          }
        }, this.mountGoal = OO => {
          this.goalTrack = OO, OO && (OO.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(OO) {
        this.goal = OO, this.goalTrack && (this.goalTrack.hidden = null === OO), this.written.left = NaN
      }
      write(OO, yO, EO, kO, LO, zO, nO) {
        const {
          Xh: dO,
          arrowTrack: BO,
          arrow: HO,
          written: QO
        } = this;
        if (!dO || !BO || !HO) return;
        const hO = Math.abs(Math.atan2(Math.sin(EO - QO.heading), Math.cos(EO - QO.heading))),
          VO = zO !== QO.scale,
          {
            width: tO,
            height: gO
          } = this.worldPx,
          wO = VO || !(Math.hypot((kO - QO.left) * tO, (LO - QO.top) * gO) < 1),
          bO = VO || !(Math.hypot(OO - QO.u, yO - QO.v) * Math.min(tO, gO) * zO < 1);
        wO && (this.written.left = kO, this.written.top = LO, dO.style.transform = `translate(${100*kO}%, ${100*LO}%) scale(${zO})`, this.writeGoal(kO, LO, zO)), bO && (this.written.u = OO, this.written.v = yO, BO.style.transform = `translate(${100*OO}%, ${100*yO}%)`), (VO || hO >= rL) && (HO.style.transform = `translate(-50%, -50%) scale(${1/zO}) rotate(${180+180*EO/Math.PI}deg)`, this.written.heading = EO), VO && (dO.style.setProperty("--greenville-map-unzoom", String(1 / zO)), dO.style.setProperty("--greenville-map-fade", String(nO)), this.written.scale = zO)
      }
      writeGoal(OO, yO, EO) {
        const {
          goal: kO,
          goalTrack: LO
        } = this;
        if (!kO || !LO) return;
        const zO = OO + kO[0] * EO - .5,
          nO = yO + kO[1] * EO - .5,
          dO = Math.min(1, .4 / Math.max(Math.abs(zO), Math.abs(nO)));
        LO.style.transform = `translate(${100*(.5+zO*dO)}%, ${100*(.5+nO*dO)}%)`
      }
    }
    const eL = "greenvilleNavAddress",
      SL = "greenvilleNavPlots",
      ML = "greenvilleNavMarkers",
      Oz = {
        kind: "outside"
      };
    class yz {
      constructor(OO, yO, EO, kO) {
        this.map = OO, this.publishAddress = yO, this.publishPlots = EO, this.publishMarkers = kO, this.address = Oz, this.addressKey = iL(Oz), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = IL.c, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new AL(this.placeTerrain), this.fullMap = new AL(this.placeTerrain);
        const {
          origin: LO,
          size: zO
        } = OO.area;
        this.logLocalScale = Math.log(zO / 80), this.plots = {
          plots: (OO.city ? mk() : []).map(((OO, yO) => {
            let {
              chunk: EO,
              facing: kO
            } = OO;
            return {
              plotId: yO + 1,
              chunkX: EO[0] - LO / Uk.i.Zh,
              chunkZ: EO[2] - LO / Uk.i.Zh,
              facing: kO,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(OO) {
        this.terrain = new PL(OO, this.map, this.plots.plots)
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
      setGoal(OO) {
        const {
          origin: yO,
          size: EO
        } = this.map.area;
        this.minimap.setGoal(OO && [(yO + EO - OO.x) / EO, (OO.z - yO) / EO])
      }
      Th(OO) {
        const yO = [...this.plots.plots];
        for (const [zO, nO, dO] of "plotsAll" === OO[0] ? OO[1] : [OO[1]]) {
          const OO = yO[zO - 1];
          var EO;
          if (OO.state === nO && OO.mine === dO || (yO[zO - 1] = {
              ...OO,
              state: nO,
              mine: dO
            }), OO.state !== nO) null === (EO = this.terrain) || void 0 === EO || EO.forget(OO.chunkX, OO.chunkZ)
        }
        this.plots = {
          plots: yO,
          animate: "plotsOne" === OO[0]
        };
        const kO = yO.find((OO => OO.mine)),
          LO = this.map.area.origin / Uk.i.Zh;
        this.homeGate = kO ? function(OO, yO, EO) {
          const kO = OO[0] * Kk,
            LO = OO[2] * Kk,
            zO = Kk / 2 + .5;
          return "north" === yO ? [kO + zO, LO - EO] : [kO + Kk - zO, LO + Kk + EO]
        }([kO.chunkX + LO, 0, kO.chunkZ + LO], kO.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(OO) {
        this.markers = OO.map((OO => {
          const [yO, EO] = [this.toMapUnits(OO[2]), this.toMapUnits(OO[3])];
          return "mapPlace" === OO[0] ? {
            kind: "place",
            place: OO[1],
            x: yO,
            z: EO
          } : {
            kind: "npc",
            face: null === OO[1] ? "npc" : `npc_${OO[1]}`,
            x: yO,
            z: EO
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(OO) {
        OO !== this.fullMapOpen && (this.fullMapOpen = OO, this.fullMapZoom = IL.c, this.placeTerrain())
      }
      setFullMapZoom(OO) {
        this.fullMapZoom = OO
      }
      frame(OO, yO, EO) {
        if (!yO) return;
        const kO = Math.floor(yO[0]),
          LO = Math.floor(yO[1]),
          zO = Math.floor(yO[2]),
          {
            origin: nO,
            size: dO
          } = this.map.area;
        if (kO !== this.block.x || LO !== this.block.y || zO !== this.block.z) {
          kO === this.block.x && zO === this.block.z || (this.terrain.focusOn(kO, zO), this.address = oL(kO, zO, OO.cameraHeading, this.address)), this.block = {
            x: kO,
            y: LO,
            z: zO
          };
          const yO = this.map.city && (BO = this.address, HO = LO, QO = this.inSewers, !(HO >= (QO ? -1 : -3)) && ("street" === BO.kind || "junction" === BO.kind || "tile" === BO.kind && !uL.has(BO.district))),
            EO = iL(this.address);
          EO === this.addressKey && yO === this.inSewers || (this.addressKey = EO, this.inSewers = yO, this.publishAddress(this.address))
        }
        var BO, HO, QO;
        const hO = performance.now(),
          VO = function(OO, yO, EO, kO) {
            return !OO || kO || "tile" === yO.kind && "quarry" === yO.district ? 1 : EO || "plot" !== yO.kind && "tile" !== yO.kind ? 0 : 1
          }(this.map.city, this.address, EO, this.inSewers);
        if (this.zoom !== VO) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const OO = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(hO - this.lastFrameMs) / 150);
          this.zoom += (VO - this.zoom) * (Number.isNaN(OO) ? 1 : OO), Math.abs(VO - this.zoom) < .002 && (this.zoom = VO)
        }
        this.lastFrameMs = hO;
        const tO = (nO + dO - yO[0]) / dO,
          gO = (yO[2] - nO) / dO,
          wO = OO.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: OO,
            x: yO,
            y: EO
          } = this.fullMapZoom;
          this.fullMap.write(tO, gO, wO, yO, EO, OO, 0)
        } else if (this.isMapShown()) {
          const OO = Math.exp(this.zoom * this.logLocalScale),
            yO = tO + (.5 - tO) * this.zoom - tO * OO,
            EO = gO + (.5 - gO) * this.zoom - gO * OO;
          this.minimap.write(tO, gO, wO, yO, EO, OO, this.zoom)
        }
      }
      toMapUnits(OO) {
        return (OO - this.map.area.origin) / Uk.i.Zh
      }
    }
    const Ez = Gk / Uk.i.Zh,
      kz = `matrix(-1 0 0 1 ${Ez} 0)`,
      Lz = .08,
      zz = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      nz = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      dz = {
        quarry: jk.mining,
        industry: jk.demolition,
        market: jk.market,
        lumberMill: jk.woodcutting,
        farm: jk.farming,
        dealership: "Light Blue Car"
      },
      Bz = {
        drillBay: jk.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: jk.demolition,
        farmField: jk.farming,
        woods: jk.woodcutting
      },
      Hz = vk.flatMap(((OO, yO) => OO.map(((OO, EO) => ({
        tile: OO,
        x: 1 + 3 * EO,
        z: 1 + 3 * yO
      }))))),
      Qz = Hz.flatMap((OO => {
        let {
          tile: yO,
          x: EO,
          z: kO
        } = OO;
        return "residential" === yO.kind ? [] : [{
          tile: yO,
          x: EO,
          z: kO
        }]
      })),
      hz = Hz.flatMap((OO => {
        let {
          tile: yO,
          x: EO,
          z: kO
        } = OO;
        return "residential" === yO.kind ? [{
          name: yO.name,
          x: EO,
          z: kO
        }] : []
      })),
      Vz = [...JL.eastWest, ...JL.northSouth],
      tz = {
        "--greenville-sewers-fog": 32 / (2 * Gk) * 100 + "%"
      },
      gz = {
        "--greenville-map-tile": 2 / Ez * 100 + "cqw"
      };

    function wz(OO, yO) {
      return {
        left: (Ez - OO) / Ez * 100 + "%",
        top: yO / Ez * 100 + "%"
      }
    }

    function bz(OO) {
      let {
        axis: yO,
        line: EO
      } = OO;
      const kO = .3,
        LO = 3 * EO + kO,
        zO = Ez - .6;
      return "eastWest" === yO ? {
        x: kO,
        y: LO,
        width: zO,
        height: .4
      } : {
        x: LO,
        y: kO,
        width: .4,
        height: zO
      }
    }

    function Dz(OO) {
      let {
        controller: yO,
        full: EO = !1
      } = OO;
      const kO = EO ? yO.fullMap : yO.minimap;
      (0, UO.k)(SL, null), (0, UO.k)(eL, null);
      const LO = yO.isInSewers(),
        {
          plots: zO,
          animate: nO
        } = yO.getPlots(),
        {
          city: dO
        } = yO.map;
      return (0, cO.jsxs)("div", {
        className: gO()("GreenvilleNavMap", {
          Full: EO,
          Sewers: LO
        }),
        style: EO ? gz : void 0,
        children: [(0, cO.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: kO.mountWorld,
          children: (0, cO.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [dO && (0, cO.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Ez} ${Ez}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, cO.jsxs)("g", {
                transform: kz,
                children: [(0, cO.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Ez,
                  height: Ez
                }), Vz.map((OO => (0, cO.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...bz(OO)
                }, OO.name))), Qz.map((OO => {
                  let {
                    tile: yO,
                    x: EO,
                    z: kO
                  } = OO;
                  return (0, cO.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": yO.district,
                    x: EO,
                    y: kO,
                    width: 2,
                    height: 2
                  }, yO.district)
                })), zO.map((OO => (0, cO.jsx)(Kz, {
                  plot: OO,
                  animate: nO
                }, OO.plotId)))]
              })
            }), (0, cO.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: kO.mountTerrain
            }), dO && (0, cO.jsxs)(cO.Fragment, {
              children: [(0, cO.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Ez} ${Ez}`,
                preserveAspectRatio: "none",
                children: (0, cO.jsx)("g", {
                  transform: kz,
                  children: zO.map((OO => (0, cO.jsx)("rect", {
                    className: gO()("GreenvilleNavLot", {
                      Vacant: "vacant" === OO.state,
                      Loading: "loading" === OO.state,
                      Mine: OO.mine
                    }),
                    x: OO.chunkX + Lz,
                    y: OO.chunkZ + Lz,
                    width: .84,
                    height: .84
                  }, OO.plotId)))
                })
              }), LO && (0, cO.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: xL,
                alt: "",
                draggable: !1
              }), Qz.map((OO => {
                let {
                  tile: yO,
                  x: EO,
                  z: kO
                } = OO;
                const LO = dz[yO.district];
                return LO && (0, cO.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: wz(EO + 1, kO + 1),
                  children: (0, cO.jsx)(bO.c, {
                    itemName: LO,
                    amount: 0
                  })
                }, yO.district)
              })), EO && (0, cO.jsx)(Uz, {}), (0, cO.jsx)(Rz, {
                controller: yO
              })]
            }), (0, cO.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: kO.mountArrow,
              children: [LO && (0, cO.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: tz
              }), (0, cO.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, cO.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, cO.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), zO.map((OO => OO.mine && (0, cO.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: wz(OO.chunkX + .5, OO.chunkZ + ("north" === OO.facing ? 0 : 1)),
              children: (0, cO.jsx)(cy.c, {
                name: "house"
              })
            }, OO.plotId)))]
          })
        }), !EO && (0, cO.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: yO.minimap.mountGoal,
          children: (0, cO.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, cO.jsx)(cy.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Uz() {
      return (0, cO.jsxs)(cO.Fragment, {
        children: [Qz.map((OO => {
          let {
            tile: yO,
            x: EO,
            z: kO
          } = OO;
          return (0, cO.jsx)("span", {
            className: gO()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: yO.district in dz
            }),
            style: wz(EO + 1, kO + 1),
            children: Jk[yO.district]
          }, yO.district)
        })), hz.map((OO => {
          let {
            name: yO,
            x: EO,
            z: kO
          } = OO;
          return (0, cO.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: wz(EO + 1, kO + 1),
            children: yO
          }, yO)
        }))]
      })
    }

    function Rz(OO) {
      let {
        controller: yO
      } = OO;
      return (0, UO.k)(ML, null), (0, cO.jsx)(cO.Fragment, {
        children: yO.getMarkers().map(((OO, yO) => (0, cO.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: wz(OO.x, OO.z),
          children: ["npc" === OO.kind && (0, cO.jsx)(NL.c, {
            icon: OO.face
          }), "place" === OO.kind && (0, cO.jsx)(bO.c, {
            itemName: Bz[OO.place],
            amount: 0
          })]
        }, yO)))
      })
    }
    const Kz = (0, LO.memo)((function(OO) {
      let {
        plot: yO,
        animate: EO
      } = OO;
      const kO = (0, LO.useRef)(null),
        zO = (0, LO.useRef)(yO.state),
        nO = (0, LO.useRef)(null);
      return (0, LO.useLayoutEffect)((() => {
        var OO;
        const LO = zO.current;
        zO.current = yO.state, LO !== yO.state && (null === (OO = nO.current) || void 0 === OO || OO.cancel(), EO && !(0, QO.b)() && ("built" === yO.state ? nO.current = kO.current.animate(zz, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === yO.state && (nO.current = kO.current.animate(nz, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [yO.state]), (0, LO.useEffect)((() => () => {
        var OO;
        null === (OO = nO.current) || void 0 === OO || OO.cancel()
      }), []), (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: yO.chunkX + Lz,
          y: yO.chunkZ + Lz,
          width: .84,
          height: .84
        }), (0, cO.jsx)("rect", {
          ref: kO,
          className: gO()("GreenvilleNavPlotRoof", {
            Loading: "loading" === yO.state,
            Built: "built" === yO.state,
            Mine: yO.mine
          }),
          x: yO.chunkX + Lz,
          y: yO.chunkZ + Lz,
          width: .84,
          height: .84
        })]
      })
    }));

    function cz(OO) {
      let {
        controller: yO,
        nav: EO
      } = OO;
      const kO = (0, UO.k)(KL, yO.getView()),
        {
          t: zO
        } = (0, oO.B)(),
        nO = (0, LO.useRef)(null);
      return (0, cO.jsx)(my, {
        open: kO.open,
        onDismiss: yO.dismiss,
        title: zO("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, cO.jsxs)("div", {
          ref: nO,
          className: "GreenvilleMapFrame",
          children: [(0, cO.jsx)(Dz, {
            controller: EO,
            full: !0
          }), (0, cO.jsx)(Fz, {
            frame: nO,
            nav: EO
          })]
        })
      })
    }

    function Fz(OO) {
      let {
        frame: yO,
        nav: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)(), zO = (0, GL.e)(yO, !0, "", 1);
      return (0, LO.useEffect)((() => {
        EO.setFullMapZoom(zO.view)
      }), [EO, zO.view]), (0, cO.jsx)(fL.c, {
        zoom: zO,
        zoomInLabel: kO("greenvilleGame:mapZoomIn"),
        zoomOutLabel: kO("greenvilleGame:mapZoomOut")
      })
    }
    var fz = EO(1784);

    function Gz(OO) {
      let {
        controller: yO,
        onOpen: EO
      } = OO;
      const [kO, zO] = (0, LO.useState)((() => yO.isMapShown()));
      (0, UO.g)(eL, (() => {
        zO(yO.isMapShown())
      }));
      const nO = (0, DO.e)(),
        {
          isTouchScreen: dO
        } = (0, jO.r)(["isTouchScreen"]),
        {
          t: BO
        } = (0, oO.B)(),
        [HO, QO] = (0, LO.useState)(null);
      return function(OO) {
        (0, LO.useLayoutEffect)((() => {
          if (!OO) return;
          const yO = OO.closest(".GreenvilleHudColumnStack"),
            EO = new ResizeObserver((() => {
              OO.offsetWidth > 0 && yO.style.setProperty("--greenville-map-width", `${OO.offsetWidth}px`)
            }));
          return EO.observe(OO), () => {
            EO.disconnect()
          }
        }), [OO])
      }(HO), (0, cO.jsx)("div", {
        className: gO()("GreenvilleNavRoom", {
          Hidden: nO || !kO
        }),
        children: (0, cO.jsxs)(Ey.b, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: QO,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": BO("greenvilleGame:map"),
          ...(0, fz.h)(EO, "pointerup"),
          onMouseDown: OO => {
            OO.preventDefault()
          },
          children: [(0, cO.jsx)(Dz, {
            controller: yO
          }), (0, cO.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [dO && (0, cO.jsx)(cy.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !dO && (0, cO.jsx)(sO.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const Zz = EO.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      vz = EO.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Jz = {
        area: TL,
        imageUrl: Zz,
        city: !0
      },
      pz = {
        area: qL,
        imageUrl: vz,
        city: !1
      };

    function mz(OO) {
      return OO >= 75 ? "face-smile" : OO >= 50 ? "face-diagonal-mouth" : OO >= 25 ? "face-worried" : "face-dizzy"
    }

    function jz(OO) {
      const yO = Math.round(OO);
      return `${yO>0?"+":""}${yO}%`
    }

    function sz(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(Qk, null);
      const EO = yO.getMood();
      return EO ? (0, cO.jsx)(wO.d, {
        placement: "statBars",
        children: (0, cO.jsx)(oz, {
          mood: EO
        })
      }) : null
    }

    function oz(OO) {
      let {
        mood: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)(), kO = function(OO) {
        const [, yO] = (0, LO.useState)(0);
        return (0, LO.useEffect)((() => {
          const EO = OO - performance.now();
          if (EO <= 0) return;
          const kO = window.setTimeout((() => {
            yO((OO => OO + 1))
          }), EO);
          return () => {
            window.clearTimeout(kO)
          }
        }), [OO]), OO > performance.now()
      }(yO.restedEndsAt), {
        energy: zO,
        breakEvenEnergy: nO,
        luckPercent: dO
      } = yO, BO = null !== dO && void 0 !== dO ? dO : yO.earningsPercent;
      return (0, cO.jsxs)("div", {
        className: gO()("GreenvilleMoodChip", {
          Exhausted: zO < 25,
          Rested: kO,
          Tired: !kO && zO < nO && zO >= 25,
          Drained: !kO && zO < 25
        }),
        role: "img",
        "aria-label": EO("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(zO)
        }),
        children: [(0, cO.jsx)(cy.c, {
          name: mz(zO),
          className: "GreenvilleMoodChipFace"
        }), kO && (0, cO.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: EO("greenvilleGame:moodRestedGlyph")
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${nO}%`
          },
          children: [(0, cO.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, cO.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,zO))/100})`
              }
            })
          }), (0, cO.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === dO && (0, cO.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, cO.jsx)(bO.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, cO.jsxs)("span", {
          className: gO()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(BO) > 0,
            Negative: Math.round(BO) < 0
          }),
          children: [null !== dO && (0, cO.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: EO("greenvilleGame:luck")
          }), jz(BO)]
        }), yO.adBoosted && (0, cO.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, cO.jsx)(cy.c, {
            name: "bolt"
          })
        })]
      })
    }

    function iz(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(Hk, null);
      const EO = yO.getPlace();
      return "hudHome" !== (null === EO || void 0 === EO ? void 0 : EO.kind) || null === EO.runStartedAt ? null : (0, cO.jsx)(wO.d, {
        placement: "topCentre",
        children: (0, cO.jsx)(lz, {
          startedAt: EO.runStartedAt
        })
      })
    }

    function lz(OO) {
      let {
        startedAt: yO
      } = OO;
      const EO = Math.max(0, Math.floor(-(0, Mk.h)(yO)));
      return (0, cO.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, cO.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(EO / 60), ":", String(EO % 60).padStart(2, "0")]
        })
      })
    }
    const Tz = "greenvilleSmugglerView",
      uz = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class qz extends Dy {
      constructor(OO, yO, EO, kO) {
        super(uz, OO, yO), this.onBought = kO, this.purchases = void 0, this.day = 0, this.select = OO => {
          this.set({
            ...this.getView(),
            selected: OO
          })
        }, this.buy = OO => {
          const yO = this.getView();
          yO.open && this.purchases.isEmpty() && !yO.soldOutSlots.includes(OO) && this.purchases.push([this.day, OO])
        }, this.purchases = new wy(((OO, yO) => {
          let [kO, LO] = OO;
          EO(kO, LO, yO)
        }), (() => {}))
      }
      Th(OO) {
        if ("close" === OO[0]) return void this.close();
        const [yO, EO, kO, LO, zO, nO] = OO;
        null !== nO && this.purchases.takeAnswer(nO[0]);
        const dO = this.getView();
        if ("update" === yO && !dO.open) return;
        this.day = EO;
        const BO = kO.findIndex(((OO, yO) => !zO.includes(yO)));
        let HO = "update" === yO ? dO : uz;
        if (null !== nO) {
          const [, OO, yO] = nO;
          HO = {
            statusKey: null === OO ? yO : "greenvilleGame:smugglerBought",
            boughtSlot: OO
          }
        }
        const QO = {
          open: !0,
          deals: kO,
          soldOutSlots: zO,
          selected: dO.open ? dO.selected : Math.max(0, BO),
          rotatesAtMs: Date.now() + LO,
          statusKey: HO.statusKey,
          boughtSlot: HO.boughtSlot
        };
        "open" === yO ? this.show(QO) : this.set(QO), null !== nO && null !== nO[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var xz = EO(65641);
    const Nz = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Iz(OO) {
      let {
        deal: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)(), [kO, LO] = yO;
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)(Jy, {
          item: kO
        }), LO > 1 && ` ${EO("greenvilleGame:smugglerAmount",{amount:LO})}`]
      })
    }

    function Yz(OO, yO) {
      return OO.boughtSlot === yO ? "bought" : OO.soldOutSlots.includes(yO) ? "soldOut" : "forSale"
    }

    function Xz(OO) {
      let [, , yO, EO] = OO;
      return yO < EO
    }

    function az(OO) {
      let {
        state: yO,
        deal: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)();
      return (0, cO.jsxs)(cO.Fragment, {
        children: ["bought" === yO && (0, cO.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: kO("greenvilleGame:smugglerJustBought")
        }), "soldOut" === yO && (0, cO.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: kO("greenvilleGame:smugglerSoldOut")
        }), "forSale" === yO && Xz(EO) && (0, cO.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, cO.jsx)(cy.c, {
            name: "cloud-fog"
          }), kO("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const Cz = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Pz(OO) {
      let {
        view: yO,
        gold: EO,
        controller: kO
      } = OO;
      const {
        t: LO
      } = (0, oO.B)(), zO = yO.selected, nO = yO.deals[zO], [dO, , BO, HO] = nO, QO = Yz(yO, zO), hO = BO > EO;
      return (0, cO.jsxs)(iy, {
        icon: (0, cO.jsx)(py, {
          item: dO
        }),
        name: (0, cO.jsx)(Iz, {
          deal: nO
        }),
        badges: (0, cO.jsx)(az, {
          state: QO,
          deal: nO
        }),
        children: [(0, cO.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, cO.jsxs)("div", {
            children: [(0, cO.jsx)("dt", {
              children: LO("greenvilleGame:smugglerPrice")
            }), (0, cO.jsx)("dd", {
              children: (0, cO.jsx)(EE, {
                amount: BO,
                fullAmount: "forSale" === QO ? HO : BO,
                held: "forSale" === QO ? EO : void 0
              })
            })]
          })
        }), (0, cO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === QO && hO && (0, cO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: LO("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, cO.jsx)(Fy.j, {
            disabled: "forSale" !== QO || hO,
            onClick: () => {
              kO.buy(zO)
            },
            children: LO(Cz[QO])
          })]
        })]
      })
    }

    function rz(OO) {
      var yO;
      let {
        controller: EO
      } = OO;
      const kO = (0, UO.k)(Tz, EO.getView()),
        LO = ny(),
        {
          t: zO
        } = (0, oO.B)(),
        nO = (0, xz.c)(Nz, kO.rotatesAtMs, kO.open);
      return 0 === kO.deals.length ? null : (0, cO.jsxs)(my, {
        open: kO.open,
        onDismiss: EO.dismiss,
        title: zO("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, cO.jsx)(LE, {
          children: (0, cO.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: nO
          })
        }),
        status: {
          speaker: zO("greenvilleGame:smugglerName"),
          line: zO(null !== (yO = kO.statusKey) && void 0 !== yO ? yO : "greenvilleGame:smugglerIntro")
        },
        children: [(0, cO.jsx)(sy, {
          roomy: !0,
          children: kO.deals.map(((OO, yO) => {
            const [zO, , nO] = OO, dO = Yz(kO, yO);
            return (0, cO.jsxs)(oy, {
              icon: (0, cO.jsx)(py, {
                item: zO
              }),
              name: (0, cO.jsx)(Iz, {
                deal: OO
              }),
              selected: yO === kO.selected,
              locked: "soldOut" === dO,
              className: gO()("GreenvilleSmugglerPocket", {
                Bought: "bought" === dO
              }),
              onSelect: () => {
                EO.select(yO)
              },
              children: [(0, cO.jsx)(az, {
                state: dO,
                deal: OO
              }), (0, cO.jsx)(EE, {
                amount: nO,
                held: "forSale" === dO ? LO : void 0,
                inTile: !0
              })]
            }, yO)
          }))
        }), (0, cO.jsx)(Pz, {
          view: kO,
          gold: LO,
          controller: EO
        })]
      })
    }
    var Wz = EO(38415);
    const Az = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      ez = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Sz(OO) {
      return OO ? `${OO.number}|${OO.street.name}` : ""
    }

    function Mz(OO) {
      let {
        address: yO,
        large: EO,
        rootRef: kO
      } = OO;
      const zO = function(OO) {
          switch (OO.kind) {
            case "junction":
              return [{
                street: OO.along,
                number: null
              }, {
                street: OO.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: OO.street,
                number: OO.number
              }, null];
            case "street":
              return [{
                street: OO.street,
                number: OO.block
              }, null]
          }
        }(yO),
        nO = EO && "plot" === yO.kind ? yO.neighbourhood : null,
        dO = (0, LO.useRef)(null),
        BO = (0, LO.useRef)(null),
        HO = (0, LO.useRef)(zO),
        hO = (0, LO.useRef)({
          large: EO,
          top: 0,
          height: 0
        }),
        VO = (0, LO.useRef)([]),
        tO = (0, LO.useRef)(null);
      (0, LO.useLayoutEffect)((() => {
        const OO = HO.current;
        if (HO.current = zO, (0, QO.b)()) return;
        const yO = [];
        if (Sz(OO[0]) !== Sz(zO[0]) && yO.push(dO.current.animate(Az, {
            duration: 180,
            easing: "ease-out"
          })), zO[1] && !OO[1] && yO.push(BO.current.animate(ez, {
            duration: 220,
            easing: "ease-out"
          })), yO.length > 0) {
          for (const OO of VO.current) OO.cancel();
          VO.current = yO
        }
      }), [Sz(zO[0]), Sz(zO[1])]), (0, LO.useLayoutEffect)((() => {
        var OO;
        const yO = kO.current,
          LO = hO.current;
        hO.current = {
          large: EO,
          top: yO.offsetTop,
          height: yO.offsetHeight
        }, LO.large === EO || 0 === LO.height || 0 === yO.offsetHeight || (0, QO.b)() || (null === (OO = tO.current) || void 0 === OO || OO.cancel(), tO.current = yO.animate([{
          transform: `translateY(${LO.top-yO.offsetTop}px) scale(${LO.height/yO.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [EO, nO, Sz(zO[0]), Sz(zO[1])]), (0, LO.useEffect)((() => {
        const OO = kO.current,
          yO = new ResizeObserver((() => {
            hO.current = {
              ...hO.current,
              top: OO.offsetTop,
              height: OO.offsetHeight
            }
          }));
        return yO.observe(OO.parentElement), () => {
          var OO;
          yO.disconnect();
          for (const yO of VO.current) yO.cancel();
          null === (OO = tO.current) || void 0 === OO || OO.cancel()
        }
      }), [kO]);
      const [wO, bO] = zO;
      return (0, cO.jsxs)("div", {
        ref: kO,
        className: gO()("GreenvilleNavSign", {
          Large: EO
        }),
        children: [(0, cO.jsxs)(Ey.b, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== nO && (0, cO.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: nO
          }), (0, cO.jsx)(On, {
            blade: wO,
            textRef: dO
          })]
        }), bO && (0, cO.jsx)(Ey.b, {
          level: 3,
          ref: BO,
          className: "GreenvilleNavBlade",
          children: (0, cO.jsx)(On, {
            blade: bO
          })
        })]
      })
    }

    function On(OO) {
      let {
        blade: yO,
        textRef: EO
      } = OO;
      return (0, cO.jsxs)("span", {
        ref: EO,
        className: "GreenvilleNavBladeText",
        children: [null !== yO.number && (0, cO.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: yO.number
        }), (0, cO.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [yO.street.shortName, " ", (0, cO.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: yO.street.suffix
          })]
        })]
      })
    }
    const yn = "4rem",
      En = `translateY(${yn}) scale(1.4)`,
      kn = [{
        transform: En,
        opacity: 0
      }, {
        transform: En,
        opacity: 1,
        offset: .12
      }, {
        transform: En,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Ln = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function zn(OO) {
      var yO;
      let {
        controller: EO,
        nav: kO
      } = OO;
      (0, UO.k)(Hk, null), (0, UO.k)(eL, null);
      const {
        t: zO
      } = (0, oO.B)(), nO = (0, DO.e)(), dO = (0, LO.useRef)(null), BO = (0, LO.useRef)(null), HO = (0, LO.useRef)(null), hO = (0, LO.useRef)(null), VO = (0, LO.useRef)(null), tO = (0, LO.useRef)(null), gO = (0, yE.k)("hiddenPlayerNames"), [bO, RO] = (0, LO.useState)(null), {
        top: KO,
        bottom: FO,
        belowToasts: fO
      } = (0, Wz.F)(bO, bO, !1, !0), GO = EO.getPlace(), ZO = kO.getAddress(), vO = kO.isInSewers(), JO = GO && function(OO, yO, EO, kO, LO) {
        if (kO) return {
          key: "sewers",
          name: OO("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (yO.kind) {
          case "hudTown":
            return "city" !== yO.place ? {
              key: yO.place,
              name: OO(`greenvilleGame:${yO.place}`),
              eyebrow: null
            } : "tile" === EO.kind ? {
              key: `place|${Jk[EO.district]}`,
              name: Jk[EO.district],
              eyebrow: null
            } : "outside" === EO.kind ? {
              key: "city|outside",
              name: OO("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const EO = ik(OO, yO.place);
            return {
              key: `place|${EO}`,
              name: EO,
              eyebrow: null
            }
          }
          case "hudHome": {
            const EO = yO.isOwner ? OO("greenvilleGame:placeYourHouse") : OO("greenvilleGame:homePlayersHouse", {
                player: (0, Dk.h)(yO.ownerName, LO)
              }),
              kO = `home|${yO.ownerName}|${yO.houseName}`;
            return null === yO.houseName ? {
              key: kO,
              name: EO,
              eyebrow: null
            } : {
              key: kO,
              name: yO.houseName,
              eyebrow: EO
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: OO("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(zO, GO, ZO, vO, gO), pO = JO ? JO.key : null;
      (0, LO.useLayoutEffect)((() => {
        var OO, yO, EO, kO;
        if (null === pO) return null === (EO = hO.current) || void 0 === EO || EO.cancel(), void(null === (kO = VO.current) || void 0 === kO || kO.cancel());
        if (dO.current === pO) return;
        if (dO.current = pO, nO) return;
        const LO = (0, QO.b)();
        null === (OO = hO.current) || void 0 === OO || OO.cancel(), hO.current = BO.current.animate(LO ? Ln : kn, {
          duration: LO ? 400 : 2200
        }), null === (yO = VO.current) || void 0 === yO || yO.cancel(), !LO && HO.current && (VO.current = HO.current.animate(function(OO) {
          const yO = `0 calc(${yn} + ${(1.4-1)*OO}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: yO,
            offset: .12
          }, {
            translate: yO,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(BO.current.offsetHeight), {
          duration: 2200
        }))
      }), [pO]), (0, LO.useLayoutEffect)((() => () => {
        var OO, yO;
        null === (OO = hO.current) || void 0 === OO || OO.cancel(), null === (yO = VO.current) || void 0 === yO || yO.cancel(), wO.o.set(null)
      }), []);
      const mO = bO && FO;
      if ((0, LO.useLayoutEffect)((() => {
          wO.o.set(mO)
        }), [mO]), !GO) return null;
      let jO = "outside" === ZO.kind || vO ? null : ZO;
      return !JO || "plot" !== ZO.kind && "tile" !== ZO.kind ? JO && jO && (null === (yO = tO.current) || void 0 === yO ? void 0 : yO.key) === JO.key && (jO = tO.current.address) : tO.current = {
        key: JO.key,
        address: ZO
      }, (0, cO.jsxs)("div", {
        ref: RO,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === KO ? void 0 : `${KO}px`,
          "--greenville-toasts-clearance": null === fO ? void 0 : `${fO}px`
        },
        children: [JO && (0, cO.jsx)(nn, {
          title: JO,
          tagRef: BO,
          job: vO || "hudJob" !== GO.kind ? null : GO,
          home: vO || "hudHome" !== GO.kind ? null : GO,
          sewers: vO
        }), jO && (0, cO.jsx)(Mz, {
          address: jO,
          large: !JO,
          rootRef: HO
        })]
      })
    }

    function nn(OO) {
      let {
        title: yO,
        tagRef: EO,
        job: kO,
        home: LO,
        sewers: zO
      } = OO;
      return (0, cO.jsxs)(Ey.b, {
        level: 3,
        surface: "hud",
        ref: EO,
        className: gO()("GreenvillePlaceTag", {
          Sewers: zO
        }),
        role: "status",
        children: [null !== yO.eyebrow && (0, cO.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: yO.eyebrow
        }), (0, cO.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: yO.name
        }), kO && (0, cO.jsx)(dn, {
          job: kO
        }), LO && (0, cO.jsx)(Hn, {
          home: LO
        })]
      })
    }

    function dn(OO) {
      let {
        job: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)(), {
        level: kO,
        expInto: LO,
        expNeeded: zO
      } = yO, nO = 0 === zO;
      return (0, cO.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, cO.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, cO.jsx)(bO.c, {
            itemName: jk[yO.job],
            amount: 0
          })
        }), (0, cO.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: EO("greenvilleGame:levelShort", {
            level: kO
          })
        }), (0, cO.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": nO ? 100 : Math.round(LO / zO * 100),
          children: (0, cO.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${nO?1:Math.min(1,LO/zO)})`
            }
          })
        }), !nO && (0, cO.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Oy.c)(LO), "/", (0, Oy.c)(zO)]
        }), nO && (0, cO.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: EO("greenvilleGame:levelMax")
        }), null !== yO.status && (0, cO.jsx)(Bn, {
          status: yO.status
        })]
      })
    }

    function Bn(OO) {
      let {
        status: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)();
      switch (yO.kind) {
        case "hudTier":
          return (0, cO.jsxs)("span", {
            className: gO()("GreenvillePlaceChip", {
              Locked: yO.locked
            }),
            children: [yO.locked && (0, cO.jsx)(cy.c, {
              name: "lock"
            }), EO(`greenvilleGame:${yO.tierKey}`)]
          });
        case "hudBay":
          return (0, cO.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [EO("greenvilleGame:demolitionBayObject", {
              material: EO(`greenvilleGame:${yO.materialKey}`),
              object: EO(`greenvilleGame:${yO.objectKey}`)
            }), (0, cO.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, cO.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${yO.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, cO.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: EO("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, cO.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: EO("greenvilleGame:farmGoldenChance", {
              percent: yO.goldenPercent
            })
          })
      }
    }

    function Hn(OO) {
      let {
        home: yO
      } = OO;
      const {
        t: EO
      } = (0, oO.B)();
      return yO.pvp || yO.parkour || !yO.visitorsAllowed ? (0, cO.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [yO.pvp && (0, cO.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: EO("greenvilleGame:houseChipPvp")
        }), yO.parkour && (0, cO.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: EO("greenvilleGame:houseChipParkour")
        }), !yO.visitorsAllowed && (0, cO.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, cO.jsx)(cy.c, {
            name: "lock"
          }), EO("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Qn = "greenvilleTutorialView",
      hn = "target",
      Vn = "home",
      tn = ty.e + 1e4,
      gn = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function wn(OO) {
      return null === OO ? "" : "jobs" === OO.kind ? OO.kind : `${OO.owner}|${OO.lineKey}|${OO.action}`
    }
    class bn {
      constructor(OO, yO, EO, kO, LO) {
        this.markers = OO, this.Bh = yO, this.send = EO, this.celebrate = kO, this.nav = LO, this.view = gn, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = OO => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: OO
          })
        }, this.skip = OO => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: OO
          })
        }, this.nt = OO => {
          const yO = this.view.picker;
          null === yO || yO.movingIn || OO === this.getLatestHouse() || (this.tries.push(OO), this.set({
            ...this.view,
            picker: {
              ...yO,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const OO = this.view.picker;
          null === OO || OO.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, tn), this.set({
            ...this.view,
            picker: {
              ...OO,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const OO = this.view.picker;
          null !== OO && this.set({
            ...this.view,
            picker: {
              ...OO,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const OO = this.view.picker;
          null !== OO && void 0 !== OO && OO.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...OO,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new wy(((OO, yO) => {
          EO({
            tutorialAction: "try",
            tutorialHouse: OO,
            greenvilleHouseTryRequestId: yO
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Th(OO) {
        switch (OO[0]) {
          case "tutCard": {
            const [, yO, EO, kO, LO, zO, nO, dO, BO] = OO;
            this.setCard({
              kind: "step",
              owner: yO,
              lineKey: EO,
              byDevice: kO,
              count: LO,
              goal: zO,
              action: nO,
              target: dO && {
                x: dO[0],
                y: dO[1],
                z: dO[2],
                labelKey: dO[3]
              },
              skippable: BO
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: OO[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var yO;
            const [, EO, kO, LO] = OO, zO = this.view.picker;
            null !== LO && this.tries.takeAnswer(LO), this.confirmedHouse = kO, this.set({
              ...this.view,
              picker: {
                houses: EO.map((OO => {
                  let [yO, EO, kO] = OO;
                  return {
                    schemName: yO,
                    icon: EO,
                    titleKey: kO
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (yO = null === zO || void 0 === zO ? void 0 : zO.movingIn) && void 0 !== yO && yO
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
            this.celebrate(OO[1], OO[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: OO[1]
            })
        }
      }
      getTarget() {
        const OO = this.view.card;
        return "step" === (null === OO || void 0 === OO ? void 0 : OO.kind) ? OO.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const OO = this.nav.getHomeGate(),
          yO = this.getTarget();
        return null === OO || yO && Math.hypot(yO.x - OO[0], yO.z - OO[1]) < 12 ? null : OO
      }
      frame(OO, yO) {
        if (this.markers.setRender(OO), !this.markers.hasMarkers()) return;
        const EO = this.getTarget();
        EO && this.markers.update(hn, EO.x, EO.y + 1, EO.z, yO);
        const kO = yO && this.getShownHome();
        kO && this.markers.update(Vn, kO[0], 2, kO[1], yO)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(OO) {
        wn(OO) !== wn(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: OO
        });
        const yO = this.getTarget();
        this.nav.setGoal(yO && {
          x: yO.x,
          z: yO.z
        })
      }
      set(OO) {
        this.view = OO, this.Bh(OO)
      }
      press(OO) {
        const yO = JSON.stringify(OO);
        this.pressed.has(yO) || (this.pressed.set(yO, setTimeout((() => {
          this.pressed.delete(yO)
        }), 3e3)), this.send(OO))
      }
      forgetPresses() {
        for (const OO of this.pressed.values()) clearTimeout(OO);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var OO;
        return null !== (OO = this.tries.getPending().at(-1)) && void 0 !== OO ? OO : this.confirmedHouse
      }
    }
    const Dn = "GreenvilleHousePickerTitle";

    function Un() {}

    function Rn(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(Qn, null);
      const EO = yO.getView().picker;
      return (0, cO.jsx)(vy.e, {
        show: null !== EO,
        forcePointerUnlock: null !== EO,
        close: Un,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== EO && (0, cO.jsx)(Kn, {
          picker: EO,
          controller: yO
        })
      })
    }

    function Kn(OO) {
      let {
        picker: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, oO.B)();
      return (0, cO.jsxs)(Ey.b, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Dn,
        children: [(0, cO.jsx)("h2", {
          id: Dn,
          className: "GreenvilleHousePickerTitle",
          children: kO("greenvilleGame:tutPickerTitle")
        }), (0, cO.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: yO.houses.map((OO => {
            let {
              schemName: LO,
              icon: zO,
              titleKey: nO
            } = OO;
            const dO = LO === yO.selected;
            return (0, cO.jsxs)("button", {
              type: "button",
              className: gO()("GreenvilleHousePickerHouse", {
                Selected: dO
              }),
              "aria-pressed": dO,
              disabled: yO.movingIn,
              "data-pad-default-focus": dO || void 0,
              onClick: () => {
                EO.nt(LO)
              },
              children: [(0, cO.jsx)("img", {
                src: `/textures/games/greenville/${zO}`,
                alt: "",
                draggable: !1
              }), (0, cO.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: kO(`greenvilleGame:${nO}`)
              })]
            }, LO)
          }))
        }), (0, cO.jsx)(Fy.j, {
          className: "GreenvilleHousePickerMoveIn",
          loading: yO.movingIn,
          onClick: EO.moveIn,
          children: kO("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var cn = EO(65312),
      Fn = EO(1962),
      fn = EO(2817),
      Gn = EO(6158);

    function Zn(OO, yO, EO, kO, zO) {
      const nO = zO ? null : kO,
        {
          isTouchScreen: dO
        } = (0, jO.r)(["isTouchScreen"]),
        BO = (0, DO.e)(),
        HO = (0, LO.useRef)(1 / 0),
        QO = yO => () => performance.now() >= HO.current && !(0, Fn.o)() && null === OO.getView().picker && (yO(), !0),
        hO = !dO && !BO && (null !== EO || null !== nO),
        VO = (0, Gn.h)("hudCard", hO ? {
          yes: EO && QO(EO),
          no: nO && QO(nO)
        } : null);
      return (0, LO.useLayoutEffect)((() => {
        HO.current = VO ? performance.now() + fn.z : 1 / 0
      }), [VO, yO]), VO
    }

    function vn(OO) {
      let {
        keyCode: yO
      } = OO;
      return (0, cO.jsx)(sO.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: yO,
        padHidesKey: !0
      })
    }
    const Jn = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      pn = new bk.c;

    function mn() {
      const [OO, yO] = (0, LO.useState)(null);
      return (0, LO.useLayoutEffect)((() => OO ? pn.claim(OO) : void 0), [OO]), (0, cO.jsx)("div", {
        ref: yO,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function jn(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(Qn, null);
      const EO = (0, wk.p)(gk.j),
        kO = (0, wO.r)("topCentre"),
        zO = (0, bk.f)(pn),
        nO = EO ? zO : kO,
        [dO] = (0, LO.useState)((() => {
          const OO = document.createElement("div");
          return OO.style.display = "contents", OO
        }));
      (0, LO.useLayoutEffect)((() => {
        if (nO) return nO.append(dO), () => {
          dO.remove()
        }
      }), [nO, dO]);
      const BO = yO.getView().card;
      return nO && (0, mO.createPortal)((0, cO.jsxs)(cO.Fragment, {
        children: ["step" === (null === BO || void 0 === BO ? void 0 : BO.kind) && (0, cO.jsx)(sn, {
          card: BO,
          controller: yO,
          wide: !EO
        }), "jobs" === (null === BO || void 0 === BO ? void 0 : BO.kind) && (0, cO.jsx)(Tn, {
          card: BO,
          controller: yO,
          wide: !EO
        })]
      }), dO)
    }

    function sn(OO) {
      let {
        card: yO,
        controller: EO,
        wide: kO
      } = OO;
      const {
        t: LO
      } = (0, oO.B)(), {
        isTouchScreen: zO
      } = (0, jO.r)(["isTouchScreen"]), nO = LO(`greenvilleGame:${yO.lineKey}${yO.byDevice&&zO?"Touch":""}`, {
        count: (0, Oy.c)(yO.count),
        goal: (0, Oy.c)(yO.goal),
        target: yO.target && LO(yO.target.labelKey)
      }), dO = yO.goal > 0, BO = yO.skippable ? () => {
        EO.skip(yO.owner)
      } : null, HO = qn(), QO = Zn(EO, wn(yO), "go" === yO.action ? EO.go : null, BO, HO.compact), hO = "go" === yO.action && (0, cO.jsxs)(Fy.j, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: EO.go,
        children: [LO("greenvilleGame:tutGo"), QO && (0, cO.jsx)(vn, {
          keyCode: "KeyY"
        })]
      });
      return (0, cO.jsx)(xn, {
        wide: kO,
        fold: HO,
        heading: (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: nO
          }), dO && (0, cO.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Oy.c)(Math.min(yO.count, yO.goal)), "/", (0, Oy.c)(yO.goal)]
          })]
        }),
        compactAction: hO,
        body: dO && (0, cO.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, cO.jsx)("span", {
            style: {
              width: `${Math.min(100,100*yO.count/yO.goal)}%`
            }
          })
        }),
        actions: (hO || BO) && (0, cO.jsxs)(cO.Fragment, {
          children: [hO, BO && (0, cO.jsx)(un, {
            owner: yO.owner,
            skip: BO,
            showKey: QO
          })]
        })
      })
    }

    function Tn(OO) {
      let {
        card: yO,
        controller: EO,
        wide: kO
      } = OO;
      const {
        t: LO
      } = (0, oO.B)(), zO = () => {
        EO.skip("guide")
      }, nO = qn(), dO = Zn(EO, wn(yO), null, zO, nO.compact);
      return (0, cO.jsx)(xn, {
        wide: kO,
        fold: nO,
        jobs: !0,
        heading: (0, cO.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: LO("greenvilleGame:tutJobsTitle")
        }),
        body: (0, cO.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: yO.places.map((OO => (0, cO.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, cO.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, cO.jsx)(bO.c, {
                itemName: jk[Jn[OO]],
                amount: 0
              })
            }), (0, cO.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: ik(LO, OO)
            }), (0, cO.jsx)(Fy.j, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                EO.goTo(OO)
              },
              children: LO("greenvilleGame:tutGo")
            })]
          }, OO)))
        }),
        actions: (0, cO.jsx)(un, {
          owner: "guide",
          skip: zO,
          showKey: dO
        })
      })
    }

    function un(OO) {
      let {
        owner: yO,
        skip: EO,
        showKey: kO
      } = OO;
      const {
        t: LO
      } = (0, oO.B)();
      return (0, cO.jsxs)(Fy.g, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: EO,
        children: [LO("guide" === yO ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), kO && (0, cO.jsx)(vn, {
          keyCode: "KeyX"
        })]
      })
    }

    function qn() {
      const OO = (0, cn.f)(),
        [yO, EO] = (0, LO.useState)(!1);
      return {
        phone: OO,
        expanded: yO,
        setExpanded: EO,
        compact: OO && !yO
      }
    }

    function xn(OO) {
      let {
        wide: yO,
        fold: {
          phone: EO,
          expanded: kO,
          setExpanded: LO,
          compact: zO
        },
        jobs: nO = !1,
        heading: dO,
        compactAction: BO,
        body: HO,
        actions: QO
      } = OO;
      return (0, cO.jsxs)(Ey.b, {
        level: 3,
        surface: "hud",
        className: gO()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: yO,
          Jobs: nO,
          Compact: zO
        }),
        children: [(0, cO.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, cO.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [EO && (0, cO.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": kO,
              ...(0, fz.h)((() => {
                LO(!kO)
              }), "pointerup"),
              children: [dO, (0, cO.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: kO ? "\u25b4" : "\u25be"
              })]
            }), !EO && dO, zO && BO]
          }), !zO && HO]
        }), !zO && QO && (0, cO.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: QO
        })]
      })
    }

    function Nn(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(Qn, null), (0, UO.k)(SL, null);
      const {
        isTouchScreen: EO
      } = (0, jO.r)(["isTouchScreen"]), {
        t: kO
      } = (0, oO.B)(), LO = yO.getTarget(), zO = yO.getShownHome();
      return null === LO && null === zO ? null : (0, cO.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== LO && (0, cO.jsx)(bL, {
          bind: yO.markers.bindMarker(hn),
          look: "house",
          label: kO(LO.labelKey),
          extra: EO && (0, cO.jsx)(cy.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, cO.jsx)(cy.c, {
            name: "flag"
          })
        }), null !== zO && (0, cO.jsx)(bL, {
          bind: yO.markers.bindMarker(Vn),
          look: "house",
          label: kO("greenvilleGame:tutMarkHome"),
          children: (0, cO.jsx)(cy.c, {
            name: "house"
          })
        })]
      })
    }
    var In = EO(65646),
      Yn = EO(65648);
    class Xn {
      constructor(OO, yO, EO) {
        this.api = OO, this.localPlayerId = yO, this.muffle = EO, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), OO.preloadSounds(["thunderRain"])
      }
      strike(OO, yO, EO) {
        const kO = this.api.getCameraPosition(),
          LO = Math.hypot(kO[0] - OO, kO[2] - yO);
        if (LO > 160) return;
        if ("underground" !== this.muffle()) {
          var zO;
          const OO = .55 * (1 - .6 * LO / 160) * (EO ? .35 : 1);
          null === (zO = this.flashAnimation) || void 0 === zO || zO.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: OO,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const nO = setTimeout((() => {
          this.thunders.delete(nO), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - LO / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), LO / 60 * 1e3);
        this.thunders.add(nO)
      }
      dispose() {
        var OO;
        null === (OO = this.flashAnimation) || void 0 === OO || OO.cancel(), this.flash.remove();
        for (const yO of this.thunders) clearTimeout(yO);
        this.thunders.clear()
      }
    }
    const an = {
        rain: {
          style: Yn.b,
          rate: .6
        },
        storm: {
          style: Yn.b,
          rate: 1
        },
        snow: {
          style: {
            ...Yn.f,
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
      Cn = "greenvilleWeatherView";
    class Pn {
      constructor(OO, yO, EO) {
        this.api = OO, this.localPlayerId = yO, this.name = EO, this.sound = null, OO.preloadSounds([EO])
      }
      set(OO, yO) {
        0 === OO ? this.stop() : this.sound ? this.sound.setRelativeVolume(OO).setMuffle(yO) : this.sound = this.api.playSound(this.localPlayerId, this.name, OO, 1, void 0, !0).setMuffle(yO)
      }
      stop() {
        var OO;
        null === (OO = this.sound) || void 0 === OO || OO.stop(), this.sound = null
      }
    }
    class rn {
      constructor(OO, yO, EO) {
        this.api = OO, this.localPlayerId = yO, this.publishWeather = EO, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Xn(OO, yO, (() => this.muffle())), this.rain = new Pn(OO, yO, "rainLoop"), this.roofPatter = new Pn(OO, yO, "rainOnRoofLoop"), OO.prepareSoundMuffle("underground")
      }
      Th(OO) {
        if ("weather" === OO[0]) this.weather = OO[1], this.publishWeather(this.weather);
        else if ("lightning" === OO[0]) {
          var yO, EO;
          this.lightning.strike(OO[1], OO[2], null !== (yO = null === (EO = this.precipitation) || void 0 === EO ? void 0 : EO.isRoofed()) && void 0 !== yO && yO)
        } else this.inCabin = OO[1]
      }
      getWeather() {
        return this.weather
      }
      frame(OO, yO) {
        this.inSewers = yO;
        const EO = performance.now(),
          kO = 0 === this.lastMs ? 0 : Math.min(EO - this.lastMs, 250);
        if (this.lastMs = EO, this.shown !== this.weather && 0 === this.strength) {
          var LO, zO;
          this.shown = this.weather;
          const OO = null === (LO = an[this.shown]) || void 0 === LO ? void 0 : LO.style;
          var nO;
          if (OO && OO !== (null === (zO = this.precipitation) || void 0 === zO ? void 0 : zO.style)) null === (nO = this.precipitation) || void 0 === nO || nO.dispose(), this.precipitation = new In.d(this.api, OO)
        }
        const dO = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = dO > this.strength ? Math.min(dO, this.strength + kO / 2e4) : Math.max(dO, this.strength - kO / 2e4);
        const BO = an[this.shown];
        BO && this.precipitation.onAfterRender(OO, this.strength * BO.rate);
        const HO = (null === BO || void 0 === BO ? void 0 : BO.style) === Yn.b ? this.strength * BO.rate : 0;
        this.rain.set(.35 * HO, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * HO : 0, null)
      }
      dispose() {
        var OO;
        null === (OO = this.precipitation) || void 0 === OO || OO.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Wn = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      An = {
        clear: Wn,
        rain: {
          ...Wn,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Wn,
          deliveryGold: 1.5
        },
        snow: {
          ...Wn,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Wn,
          smugglerPrice: .75
        }
      },
      en = {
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

    function Sn(OO) {
      let {
        controller: yO
      } = OO;
      (0, UO.k)(Cn, null);
      const {
        t: EO
      } = (0, oO.B)(), kO = yO ? yO.getWeather() : "clear";
      if ("clear" === kO) return null;
      const {
        modifier: LO,
        icon: zO,
        nameKey: nO,
        perkKey: dO,
        perk: BO
      } = en[kO], HO = EO(dO, {
        percent: Math.round(100 * Math.abs(An[kO][BO] - 1))
      });
      return (0, cO.jsx)(wO.d, {
        placement: "statBars",
        children: (0, cO.jsxs)("div", {
          className: gO()("GreenvilleWeatherChip", LO),
          role: "img",
          "aria-label": `${EO(nO)}: ${HO}`,
          children: [(0, cO.jsx)(cy.c, {
            name: zO,
            className: "GreenvilleWeatherChipIcon"
          }), (0, cO.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: HO
          })]
        })
      })
    }
    const Mn = function(OO, yO, EO, kO) {
      let QO, {
        localPlayerId: tO
      } = kO;
      const gO = new Ik((OO => {
          zO.l.Bh(Nk, OO)
        })),
        wO = new VO((OO => {
          zO.l.Bh(hO, OO)
        }), gO.holdFor),
        bO = {
          onGain: () => {
            QO.playSound(tO, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (OO, yO) => {
            QO.playSound(tO, "pickUp", .3, 1 + .5 * OO / Math.max(1, yO - 1))
          }
        },
        DO = [],
        UO = {
          open: OO => {
            for (const yO of DO) yO !== OO && yO.onMenuClosed();
            (0, BO.D)()
          },
          close: BO.k,
          dismiss: BO.l
        },
        RO = new cE((OO => {
          zO.l.Bh(RE, OO)
        }), UO, ((OO, yO) => {
          QO.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: OO,
            greenvilleOreSellRequestId: yO
          })
        })),
        KO = new Ky((OO => {
          zO.l.Bh(Uy, OO)
        }), UO, ((OO, yO) => {
          QO.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: OO,
            greenvilleDemolitionPickRequestId: yO
          })
        })),
        cO = new Yy((OO => {
          zO.l.Bh(Ny, OO)
        }), UO, ((OO, yO) => {
          QO.sendMessageToServer("greenvilleGaragePick", {
            garageCar: OO,
            greenvilleGaragePickRequestId: yO
          })
        })),
        FO = new Sk((OO => {
          zO.l.Bh(Wk, OO)
        })),
        fO = new hk((OO => {
          zO.l.Bh(Hk, OO)
        }), (OO => {
          zO.l.Bh(Qk, OO)
        })),
        GO = new yz(function(OO) {
          return "profIsland" === OO ? pz : Jz
        }(EO), (OO => {
          zO.l.Bh(eL, OO)
        }), (OO => {
          zO.l.Bh(SL, OO)
        }), (OO => {
          zO.l.Bh(ML, OO)
        })),
        ZO = new FL((OO => {
          zO.l.Bh(KL, OO)
        }), UO, GO);
      let vO = null,
        JO = null,
        pO = null,
        mO = null;
      const jO = new My((OO => {
          zO.l.Bh(ey, OO)
        }), (OO => {
          zO.l.Bh(Sy, OO)
        }), UO, (OO => {
          QO.sendMessageToServer("greenvilleLumberAction", OO)
        })),
        sO = new IE((OO => {
          zO.l.Bh(qE, OO)
        }), (OO => {
          zO.l.Bh(xE, OO)
        }), UO, (OO => {
          QO.sendMessageToServer("greenvilleFarmAction", OO)
        })),
        oO = new qz((OO => {
          zO.l.Bh(Tz, OO)
        }), UO, ((OO, yO, EO) => {
          QO.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: OO,
            smugglerSlot: yO,
            greenvilleSmuggleRequestId: EO
          })
        }), (() => {
          (0, nO.b)(QO, tO)
        }));
      DO.push(RO, KO, cO, jO, sO, oO, ZO);
      let iO = null,
        lO = null,
        TO = null;
      return {
        onCreate: OO => {
          QO = OO, GO.start(OO), vO = new RL(FO), JO = new hL(OO, FO), mO = EO ? null : new rn(OO, tO, (OO => {
            zO.l.Bh(Cn, OO)
          })), pO = new bn(new HO.c(UL, "greenvilleGame:marketDistance"), (OO => {
            zO.l.Bh(Qn, OO)
          }), (yO => {
            OO.sendMessageToServer("greenvilleTutorialAction", yO)
          }), gO.celebrate, GO), iO = (0, BO.S)((0, LO.createElement)(LO.Fragment, null, (0, LO.createElement)(zn, {
            controller: fO,
            nav: GO
          }), (0, LO.createElement)(AO, {
            controller: wO
          }), (0, LO.createElement)(Ck, {
            controller: gO
          }), (0, LO.createElement)(gL, {
            market: FO,
            markers: vO
          }), (0, LO.createElement)(Nn, {
            controller: pO
          }), (0, LO.createElement)(Rn, {
            controller: pO
          }), (0, LO.createElement)(yL, {
            controller: FO
          }), (0, LO.createElement)(jn, {
            controller: pO
          }), (0, LO.createElement)(sz, {
            controller: fO
          }), (0, LO.createElement)(Sn, {
            controller: mO
          }), (0, LO.createElement)(lk, {
            controller: fO
          }, (0, LO.createElement)(mn), (0, LO.createElement)(Gz, {
            controller: GO,
            onOpen: ZO.open
          }), (0, LO.createElement)(Qy, {
            sounds: bO
          }), (0, LO.createElement)(Bk, {
            controller: sO
          }), (0, LO.createElement)(kL, {
            controller: FO
          }), (0, LO.createElement)(UE, {
            controller: jO
          })), (0, LO.createElement)(iz, {
            controller: fO
          })), {
            content: (0, LO.createElement)(LO.Fragment, null, (0, LO.createElement)(ZE, {
              controller: RO
            }), (0, LO.createElement)(xy, {
              controller: KO
            }), (0, LO.createElement)(Cy, {
              controller: cO
            }), (0, LO.createElement)(DE, {
              controller: jO
            }), (0, LO.createElement)(nk, {
              controller: sO
            }), (0, LO.createElement)(rz, {
              controller: oO
            }), (0, LO.createElement)(cz, {
              controller: ZO,
              nav: GO
            })),
            onClose: () => {
              for (const OO of DO) OO.onMenuClosed()
            }
          }), lO = (0, BO.K)(ZO.open), TO = (0, dO.o)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: ZO.open
          })
        },
        onClose: () => {
          var OO;
          iO(), lO(), TO(), GO.dispose(), gO.dispose(), wO.dispose(), RO.dropPresses(), KO.dropPresses(), cO.dropPresses(), vO.waypoints.dispose(), JO.dispose(), jO.dropPresses(), sO.dropPresses(), pO.dispose(), oO.dropPresses(), null === (OO = mO) || void 0 === OO || OO.dispose()
        },
        onAfterRender: (OO, yO) => {
          var EO;
          const kO = QO.getPositionView(tO);
          vO.frame(yO, kO), JO.frame(), pO.frame(yO, kO), GO.frame(yO, kO, QO.isLocalPlayerInVehicle()), null === (EO = mO) || void 0 === EO || EO.frame(yO.cameraPosition, GO.isInSewers())
        },
        onReceivedMessageFromServer: (OO, yO) => {
          "greenvilleBackpack" === OO ? wO.Th(yO) : "greenvilleOreBuyer" === OO ? RO.Th(yO) : "greenvilleLumberMill" === OO ? jO.Th(yO) : "greenvilleDemolition" === OO ? KO.Th(yO) : "greenvilleGarage" === OO ? cO.Th(yO) : "greenvilleFarmBoard" === OO ? sO.Th(yO) : "greenvilleSmuggler" === OO ? oO.Th(yO) : "greenvilleMarket" === OO ? FO.Th(yO) : "greenvilleHud" === OO ? fO.Th(yO) : "greenvilleLevelUp" === OO ? gO.Th(yO) : "greenvillePlots" === OO ? GO.Th(yO) : "greenvilleMapMarkers" === OO ? GO.receiveMarkers(yO) : "greenvilleTutorial" === OO ? pO.Th(yO) : "greenvilleWeather" === OO && mO.Th(yO)
        }
      }
    }
  },
  65576: (OO, yO, EO) => {
    function kO(OO) {
      return document.querySelector(`.HotBar [data-inven-idx="${OO}"]`)
    }
    EO.d(yO, {
      d: () => kO
    })
  },
  65312: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      f: () => dO,
      g: () => nO
    });
    var kO = EO(1079);
    const LO = "(max-height: 420px), (max-width: 650px)";

    function zO() {
      return (0, kO.e)(LO)
    }

    function nO(OO) {
      return (0, kO.j)(LO, OO)
    }

    function dO() {
      return (0, kO.i)(LO)
    }
  },
  65316: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO
    });
    const kO = new WeakMap;

    function LO(OO) {
      let yO = kO.get(OO);
      return yO || (yO = {
        hidden: OO.hidden,
        x: NaN,
        y: NaN
      }, kO.set(OO, yO)), yO
    }

    function zO(OO, yO) {
      const EO = LO(OO);
      EO.hidden !== yO && (EO.hidden = yO, OO.hidden = yO)
    }

    function nO(OO, yO, EO) {
      const kO = LO(OO);
      kO.x === yO && kO.y === EO || (kO.x = yO, kO.y = EO, OO.style.translate = `${yO}vw ${EO}vh`)
    }
  },
  42032: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      i: () => nO
    });
    var kO = EO(12305);
    const LO = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      zO = [150, 150, 150],
      nO = -2147483648;
    class dO {
      constructor(OO) {
        this.averages = OO, this.byId = new Map
      }
      get(OO) {
        var yO, EO, nO, dO, BO;
        const HO = this.byId.get(OO);
        if (void 0 !== HO) return HO;
        const QO = null !== (yO = null === (EO = kO.h[OO]) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : "",
          hO = QO.split("|")[0],
          VO = null !== (nO = this.averages[QO]) && void 0 !== nO ? nO : this.averages[hO],
          tO = null !== (dO = null !== (BO = null === VO || void 0 === VO ? void 0 : VO[0]) && void 0 !== BO ? BO : LO[hO]) && void 0 !== dO ? dO : 0 === (null === VO || void 0 === VO ? void 0 : VO.length) ? null : zO;
        return this.byId.set(OO, tO), tO
      }
      getDrawnIds() {
        const OO = new Uint8Array(65536);
        for (let yO = 1; yO < 65536; yO++) void 0 !== kO.h[yO] && null !== this.get(yO) && (OO[yO] = 1);
        return OO
      }
      drawPixel(OO, yO, EO, kO, LO, zO) {
        const dO = function(OO, yO, EO) {
            const kO = OO - yO + (OO - EO);
            return Math.max(.65, Math.min(1.2, .97 + .055 * kO))
          }(kO, LO === nO ? kO : LO, zO === nO ? kO : zO),
          BO = this.get(EO);
        OO[yO] = BO[0] * dO, OO[yO + 1] = BO[1] * dO, OO[yO + 2] = BO[2] * dO, OO[yO + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);