export const id = 23;
export const ids = [23];
export const modules = {
  42099: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => gO,
      C: () => AO,
      e: () => pO,
      i: () => XO,
      j: () => PO,
      k: () => xO,
      l: () => kO,
      n: () => aO,
      o: () => QO,
      q: () => LO,
      u: () => wO,
      y: () => CO,
      z: () => ZO
    });
    var TO = MO(63),
      SO = MO(4935),
      HO = MO(4370),
      IO = MO(18),
      uO = MO(6626);
    const kO = 8,
      aO = "InGameHeaderContainer",
      QO = "TopRightElements",
      LO = "TopRightAlerts";

    function gO(OO) {
      const [DO] = (0, SO.b)(), [MO, HO] = (0, TO.useState)(!1);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const DO = document.querySelector(`.${aO}`),
          MO = document.querySelector(`.${QO}`),
          TO = () => {
            const TO = OO.getBoundingClientRect(),
              SO = DO ? DO.getBoundingClientRect().right : 0,
              IO = MO ? MO.getBoundingClientRect().left : window.innerWidth,
              uO = TO.left < SO + kO,
              aO = TO.right > IO - kO;
            HO(uO || aO)
          };
        TO();
        const SO = new ResizeObserver(TO);
        return SO.observe(OO), DO && SO.observe(DO), MO && SO.observe(MO), () => {
          SO.disconnect()
        }
      }), [OO, DO]), MO
    }
    const zO = `.InGameUi .${aO}`,
      EO = [zO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PO = `.InGameUi .${QO}`,
      xO = `${PO} .${uO.e}`,
      XO = "cornerPushed",
      pO = 1e3;

    function wO(OO, DO, MO) {
      for (const TO of MO) DO.includes(TO) || OO.observe(TO);
      for (const TO of DO) MO.includes(TO) || OO.unobserve(TO);
      return MO
    }

    function CO(OO, DO) {
      return KO(OO).some((OO => UO(OO, DO)))
    }

    function ZO(OO, DO) {
      return KO(OO).some((OO => {
        var MO;
        return OO.getBoundingClientRect().bottom > DO.top && 0 !== (null === (MO = OO.closest(`.${uO.j}-exit`)) || void 0 === MO ? void 0 : MO.getBoundingClientRect().height) && UO(OO, DO)
      }))
    }

    function KO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${uO.j} .NotificationToast`))
    }

    function UO(OO, DO) {
      const MO = OO.getBoundingClientRect(),
        TO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return MO.width > 0 && DO.left < MO.right - TO + kO && DO.right > MO.left - TO - kO
    }
    const sO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function AO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [uO, aO] = (0, TO.useState)(sO), QO = (0, TO.useRef)(null);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const TO = new ResizeObserver((() => {
          KO()
        }));
        TO.observe(OO), DO && DO !== OO && TO.observe(DO);
        let uO = [],
          gO = null;

        function XO(OO, DO, MO) {
          aO((TO => TO.top === OO && TO.bottom === DO && TO.belowToasts === MO ? TO : {
            top: OO,
            bottom: DO,
            belowToasts: MO
          }))
        }

        function ZO(OO) {
          var MO, TO;
          const SO = null !== (MO = null === DO || void 0 === DO || null === (TO = DO.offsetParent) || void 0 === TO ? void 0 : TO.getBoundingClientRect().top) && void 0 !== MO ? MO : 0;
          return Math.ceil(OO + kO / 2) - Math.round(SO)
        }

        function KO() {
          var DO;
          const HO = OO.getBoundingClientRect(),
            IO = Math.ceil(HO.bottom),
            aO = function() {
              var OO, DO;
              const MO = EO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              gO = SO ? document.querySelector(xO) : null;
              const HO = null === (OO = gO) || void 0 === OO ? void 0 : OO.closest(PO),
                IO = null === (DO = gO) || void 0 === DO ? void 0 : DO.closest(`.${LO}`);
              return uO = wO(TO, uO, gO && HO && IO ? [...MO, gO, HO, IO] : MO), MO
            }(),
            QO = function(OO) {
              if (!gO) return null;
              const DO = gO.getBoundingClientRect();
              return DO.height <= 0 ? null : CO(gO, OO) ? ZO(DO.bottom) : null
            }(HO),
            pO = aO.filter((OO => {
              const DO = OO.getBoundingClientRect();
              return DO.width > 0 && DO.height > 0 && HO.left < DO.right + kO && HO.right > DO.left - kO
            }));
          if (0 === pO.length && !MO) return void XO(null, IO, QO);
          const KO = aO.find((OO => OO.matches(zO)));
          XO(ZO(Math.max(null !== (DO = null === KO || void 0 === KO ? void 0 : KO.getBoundingClientRect().bottom) && void 0 !== DO ? DO : 0, ...pO.map((OO => OO.getBoundingClientRect().bottom)))), IO, QO)
        }
        QO.current = KO;
        const UO = setInterval(KO, pO);
        KO(), window.addEventListener("resize", KO);
        const sO = (0, IO.o)(HO.f, KO);
        return () => {
          QO.current = null, TO.disconnect(), clearInterval(UO), window.removeEventListener("resize", KO), sO()
        }
      }), [OO, DO, MO, SO]), (0, TO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [uO.top, uO.belowToasts]), uO
    }
  },
  42081: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      f: () => SO,
      i: () => HO
    });
    var TO = MO(63);

    function SO(OO) {
      return uO(OO, kO)
    }

    function HO(OO) {
      return uO(OO, aO)
    }

    function IO(OO) {
      return `${Math.floor(OO/60)}:${String(OO%60).padStart(2,"0")}`
    }

    function uO(OO, DO) {
      const [, MO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        if (0 === OO) return;
        const TO = window.setInterval((() => {
          const TO = DO(OO);
          MO((DO => (null === DO || void 0 === DO ? void 0 : DO.endsAt) === OO && DO.value === TO ? DO : {
            endsAt: OO,
            value: TO
          }))
        }), 250);
        return () => {
          window.clearInterval(TO)
        }
      }), [OO, DO]), DO(OO)
    }

    function kO(OO) {
      return (OO - performance.now()) / 1e3
    }

    function aO(OO) {
      return Math.max(0, Math.ceil(kO(OO)))
    }
  },
  42115: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    const TO = [{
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

    function SO(OO, DO, MO) {
      const SO = Math.abs(OO - DO),
        HO = Date.now() - MO;
      for (const IO of TO)
        if (OO < IO.maxDist) return SO >= IO.hardUpdateDist || HO > IO.timeBetweenSoftChecks && SO >= IO.softUpdateDist;
      return !1
    }
  },
  42998: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(43007);
    async function SO() {
      const {
        averageColors: OO
      } = await MO.e(10).then((() => MO(39242)));
      return new TO.b(OO)
    }
  },
  66821: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO
    });
    var TO = MO(42115),
      SO = MO(1489),
      HO = MO(1540),
      IO = MO(66611),
      uO = MO(66825);
    class kO {
      constructor(OO, DO) {
        var MO;
        this.classes = OO, this.distanceKey = DO, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Vg = !1, this.Mw = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Mw), null === (MO = window.visualViewport) || void 0 === MO || MO.addEventListener("resize", this.Mw)
      }
      bindMarker(OO) {
        const DO = this.refs.get(OO);
        if (DO) return DO;
        const MO = DO => {
          var TO;
          null === (TO = this.markers.get(OO)) || void 0 === TO || TO.stopObserving(), this.markers.delete(OO), DO && !this.Vg ? (this.markers.set(OO, this.mount(DO)), this.refs.set(OO, MO)) : this.refs.delete(OO)
        };
        return this.refs.set(OO, MO), MO
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(OO) {
        this.render = OO
      }
      update(OO, DO, MO, TO, SO) {
        const HO = this.markers.get(OO);
        HO && (HO.target ??= [0, 0, 0], HO.target[0] = DO, HO.target[1] = MO, HO.target[2] = TO, this.place(HO), this.HI(HO, SO && Math.hypot(DO - SO[0], MO - SO[1], TO - SO[2])))
      }
      toggleClass(OO, DO, MO) {
        var TO;
        null === (TO = this.markers.get(OO)) || void 0 === TO || TO.root.classList.toggle(DO, MO)
      }
      dispose() {
        var OO;
        this.Vg = !0, window.removeEventListener("resize", this.Mw), null === (OO = window.visualViewport) || void 0 === OO || OO.removeEventListener("resize", this.Mw);
        for (const DO of this.markers.values()) DO.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(OO) {
        const {
          render: DO,
          viewport: MO
        } = this;
        if (!DO || !OO.target) return;
        const TO = (50 - DO.screenBandPct.y) / 100 * MO.height,
          SO = {
            x: OO.halfSize.width + 8,
            top: OO.halfSize.height + 8,
            bottom: OO.halfSize.height + OO.labelsBelow + TO
          },
          HO = DO.projectWorldPosToViewport(OO.target),
          kO = null !== HO && void 0 !== HO ? HO : DO.projectWorldPosToScreenPos(OO.target),
          aO = (0, uO.b)({
            x: kO.x,
            y: kO.y,
            text: HO
          }, SO, MO);
        (0, IO.d)(OO.root, Math.round(100 * aO.x) / 100, Math.round(100 * aO.y) / 100)
      }
      HI(OO, DO) {
        if (null === DO) return void(null !== OO.metres && (OO.metres = null, OO.distance.textContent = ""));
        const MO = Date.now();
        (null === OO.metres || (0, TO.e)(DO, OO.metres, OO.metresShownAt)) && (OO.metres = Math.round(DO), OO.metresShownAt = MO, OO.distance.textContent = (0, SO.z)(HO.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(OO.metres)
        }))
      }
      mount(OO) {
        const DO = {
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
          MO = OO.querySelector(`.${this.classes.labels}`),
          TO = new ResizeObserver((() => {
            DO.halfSize = {
              width: Math.max(OO.offsetWidth, MO.offsetWidth) / 2,
              height: OO.offsetHeight / 2
            }, DO.labelsBelow = MO.offsetTop + MO.offsetHeight - OO.offsetHeight, this.place(DO)
          }));
        return TO.observe(OO, {
          box: "border-box"
        }), TO.observe(MO, {
          box: "border-box"
        }), DO.stopObserving = () => {
          TO.disconnect()
        }, DO
      }
    }
  },
  66441: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      g: () => IO,
      i: () => uO,
      k: () => aO,
      m: () => LO,
      n: () => gO,
      p: () => QO
    });
    const TO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      SO = [0, 1, 2, 0, 2, 3],
      HO = [4, 5];

    function IO(OO, DO, MO, TO, SO) {
      for (let IO = 0; IO < 6; IO++) HO.includes(IO) === SO && zO(OO, DO, MO, TO, IO)
    }

    function uO(OO, DO, MO, TO) {
      for (let SO = 0; SO < 6; SO++) zO(OO, DO, MO, TO, SO)
    }

    function kO(OO, DO, MO, TO, SO) {
      for (let HO = 0; HO < 3; HO++) {
        const [IO, kO] = [(HO + 1) % 3, (HO + 2) % 3];
        for (const aO of [-1, 1])
          for (const QO of [-1, 1]) {
            const LO = [MO[0], MO[1], MO[2]];
            LO[IO] += aO * TO[IO] / 2, LO[kO] += QO * TO[kO] / 2;
            const gO = [SO, SO, SO];
            gO[HO] = TO[HO] + SO, uO(OO, DO, LO, gO)
          }
      }
    }

    function aO(OO, DO, MO, HO, IO) {
      for (let uO = 0; uO < 6; uO++)
        for (const kO of [0, 1]) {
          const [aO, QO, LO] = [kO + 2, kO + 1, (kO + 3) % 4], gO = OO.length / 3;
          for (const [DO, SO] of [
              [kO, QO],
              [aO, QO],
              [aO, LO],
              [kO, LO]
            ])
            for (let kO = 0; kO < 3; kO++) {
              const aO = TO[3 * (4 * uO + DO) + kO],
                QO = TO[3 * (4 * uO + SO) + kO];
              OO.push((aO + (QO - aO) * IO) * HO / 2 + MO[kO])
            }
          for (const OO of SO) DO.push(gO + OO)
        }
    }

    function QO(OO, DO, MO) {
      const TO = [DO[0] - OO[0], DO[1] - OO[1], DO[2] - OO[2]],
        SO = [(OO[0] + DO[0]) / 2, (OO[1] + DO[1]) / 2, (OO[2] + DO[2]) / 2],
        HO = [];
      for (let IO = 0; IO < 3; IO++) {
        const uO = (IO + 1) % 3,
          kO = (IO + 2) % 3;
        for (const aO of [OO[uO], DO[uO]])
          for (const QO of [OO[kO], DO[kO]]) {
            const OO = [0, 0, 0],
              DO = [MO, MO, MO];
            OO[IO] = SO[IO], DO[IO] = TO[IO] + MO, OO[uO] = aO, OO[kO] = QO, HO.push([OO, DO])
          }
      }
      return HO
    }

    function LO(OO, DO, MO) {
      const TO = DO[0][0],
        SO = [],
        HO = [];
      for (const [IO, kO] of DO) uO(SO, HO, [IO[0] - TO[0], IO[1] - TO[1], IO[2] - TO[2]], kO);
      return OO.createGameMesh({
        positions: SO,
        indices: HO
      }, MO, TO)
    }

    function gO(OO, DO, MO, TO) {
      const SO = [],
        HO = [];
      for (const [IO, kO, aO, QO, LO, gO] of DO) uO(SO, HO, [QO + .5, LO + .5, gO + .5], [IO, kO, aO]);
      return OO.createGameMesh({
        positions: SO,
        indices: HO
      }, MO, TO)
    }

    function zO(OO, DO, MO, HO, IO) {
      let [uO, kO, aO] = MO, [QO, LO, gO] = HO;
      const zO = OO.length / 3;
      for (let SO = 4 * IO; SO < 4 * IO + 4; SO++) OO.push(TO[3 * SO] * QO / 2 + uO, TO[3 * SO + 1] * LO / 2 + kO, TO[3 * SO + 2] * gO / 2 + aO);
      for (const TO of SO) DO.push(zO + TO)
    }
  },
  66599: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      f: () => uO
    });
    var TO = MO(390),
      SO = MO(38979),
      HO = MO(6199);

    function IO(OO) {
      const DO = (0, HO.e)(OO);
      return (0, TO.Yb)(OO, void 0 === DO ? void 0 : (0, SO.displayNameOf)(DO))
    }

    function uO(OO, DO) {
      return OO(IO(DO))
    }
  },
  66835: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => vI
    });
    const TO = ["market", "demolition", "mining", "woodcutting", "farming"];
    var SO = MO(63),
      HO = MO(18),
      IO = MO(66838),
      uO = MO(4269),
      kO = MO(4260),
      aO = MO(66821),
      QO = MO(4733);
    const LO = "greenvilleBackpackView";
    class gO {
      constructor(OO, DO) {
        this.kL = OO, this.onCentredBurst = DO, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      iL(OO) {
        if ("hide" === OO[0]) this.view = null;
        else if ("show" === OO[0]) {
          var DO, MO;
          const [, TO, SO, HO, IO] = OO;
          this.view = {
            bag: TO,
            capacity: SO,
            shardsPerItem: HO,
            pile: IO.flatMap((OO => {
              let [DO, MO] = OO;
              return Array(MO).fill(DO)
            })),
            total: IO.reduce(((OO, DO) => {
              let [, MO] = DO;
              return OO + MO
            }), 0),
            contents: IO,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (DO = null === (MO = this.view) || void 0 === MO ? void 0 : MO.unload) && void 0 !== DO ? DO : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${OO[0]} with no backpack shown`);
          if ("unload" === OO[0]) {
            const DO = this.view.total >= this.view.capacity && !(0, QO.c)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: OO[1],
                bursting: DO
              }
            }, DO && this.startBurst()
          } else {
            var TO, SO;
            const DO = OO[1],
              MO = this.view.contents.find((OO => {
                let [MO] = OO;
                return MO === DO
              })),
              HO = this.view.contents.filter((OO => {
                let [MO] = OO;
                return MO !== DO
              })),
              IO = null !== (TO = null === MO || void 0 === MO ? void 0 : MO[1]) && void 0 !== TO ? TO : 0,
              uO = null !== (SO = null === MO || void 0 === MO ? void 0 : MO[2]) && void 0 !== SO ? SO : 0;
            "shard" === OO[0] ? this.view = {
              ...this.view,
              contents: [...HO, [DO, IO, uO + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...HO, [DO, IO + 1, 0]],
              pile: [...this.view.pile, DO],
              arrival: {
                item: DO,
                token: ++this.arrivalToken,
                fromShards: uO > 0
              }
            }
          }
        }
        this.kL(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var OO;
          this.burstTimer = null;
          const DO = null === (OO = this.view) || void 0 === OO ? void 0 : OO.unload;
          DO && (this.view = {
            ...this.view,
            unload: {
              ...DO,
              bursting: !1
            }
          }, this.kL(this.view))
        }), 900)
      }
    }
    var zO = MO(1348),
      EO = MO.n(zO),
      PO = MO(42057),
      xO = MO(2743),
      XO = MO(5266),
      pO = MO(1926);
    const wO = MO.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const CO = MO.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var ZO = MO(1386);
    const KO = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: wO,
          front: CO
        }
      },
      UO = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      sO = (0, SO.forwardRef)((function(OO, DO) {
        let {
          bag: MO,
          contents: TO,
          pile: SO,
          capacity: HO,
          full: IO,
          children: uO
        } = OO;
        const kO = KO[MO];
        return (0, ZO.jsxs)("div", {
          ref: DO,
          className: EO()("GreenvilleBackpackBag", kO.className, {
            Full: IO
          }),
          children: [uO, (0, ZO.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: kO.back,
            alt: "",
            draggable: !1
          }), "rucksack" === MO && (0, ZO.jsx)(RO, {
            contents: TO,
            capacity: HO
          }), "basket" === MO && (0, ZO.jsx)(jO, {
            pile: SO
          }), null !== kO.front && (0, ZO.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: kO.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function AO() {
      for (const {
          back: OO,
          front: DO
        }
        of Object.values(KO))
        for (const MO of null === DO ? [OO] : [OO, DO]) {
          const OO = new Image;
          OO.src = MO, OO.decode().catch((OO => {
            console.error("[greenville] bag art failed to load", MO, OO)
          }))
        }
    }

    function RO(OO) {
      let {
        contents: DO,
        capacity: MO
      } = OO;
      const TO = [...DO].sort(((OO, DO) => {
        let [MO] = OO, [TO] = DO;
        return MO.localeCompare(TO)
      }));
      let SO = 0;
      return (0, ZO.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: TO.map((OO => {
          let [DO, TO] = OO;
          const HO = Math.min(1 - SO, TO / MO),
            IO = (0, ZO.jsx)(eO, {
              item: DO,
              below: SO,
              share: HO
            }, DO);
          return SO += HO, IO
        }))
      })
    }

    function jO(OO) {
      let {
        pile: DO
      } = OO;
      return (0, ZO.jsx)(ZO.Fragment, {
        children: DO.map(((OO, DO) => {
          const [MO, TO, SO] = UO[DO];
          return (0, ZO.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${MO}%`,
              top: `${TO}%`,
              rotate: `${SO}deg`
            },
            children: (0, ZO.jsx)(xO.e, {
              itemName: OO,
              amount: 0
            })
          }, DO)
        }))
      })
    }
    const eO = (0, SO.memo)((function(OO) {
      let {
        item: DO,
        below: MO,
        share: TO
      } = OO;
      return (0, ZO.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${MO})`,
          height: `calc(var(--rise) * ${TO} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((OO, MO) => (0, ZO.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, ZO.jsx)(xO.e, {
            itemName: DO,
            amount: 0
          })
        }, MO)))
      })
    }));
    var yO = MO(80),
      iO = MO(13),
      YO = MO(2564),
      WO = MO(1489);
    const fO = [{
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

    function NO(OO, DO) {
      const MO = OO.getBoundingClientRect(),
        TO = DO.left + DO.width / 2 - (MO.left + MO.width / 2);
      return OO.animate([{
        transform: `translate(${TO}px, ${DO.bottom-MO.bottom}px) scale(${DO.width/MO.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function lO(OO) {
      let {
        view: DO,
        bursting: MO,
        leaving: TO,
        bagRef: HO,
        cornerBag: IO,
        leftFrom: uO
      } = OO;
      const {
        t: kO
      } = (0, WO.E)(), {
        isTouchScreen: aO
      } = (0, iO.n)(["isTouchScreen"]), LO = (0, SO.useRef)(null), gO = (0, SO.useRef)(MO).current;
      return (0, SO.useLayoutEffect)((() => {
        const OO = LO.current,
          DO = gO || (0, QO.c)() ? null : NO(OO, IO.current.getBoundingClientRect());
        return () => {
          uO.current = OO.getBoundingClientRect(), null === DO || void 0 === DO || DO.cancel()
        }
      }), [gO, IO, uO]), (0, SO.useLayoutEffect)((() => {
        if (!MO || (0, QO.c)()) return;
        const OO = HO.current.animate(fO, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          OO.cancel()
        }
      }), [MO, HO]), (0, yO.createPortal)((0, ZO.jsxs)("div", {
        className: EO()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === DO.bag,
          Bursting: MO,
          Leaving: TO
        }),
        role: "status",
        children: [(0, ZO.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: kO("basket" === DO.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, ZO.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, ZO.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, ZO.jsx)("div", {
            ref: LO,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, ZO.jsx)(sO, {
              ref: HO,
              bag: DO.bag,
              contents: DO.contents,
              pile: DO.pile,
              capacity: DO.capacity,
              full: !MO
            })
          })]
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === DO.bag && kO("greenvilleGame:basketReturnClerk"), "rucksack" === DO.bag && aO && kO("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === DO.bag && !aO && (0, ZO.jsxs)(ZO.Fragment, {
            children: [(0, ZO.jsx)(YO.c, {
              noaAction: "SpecialAction2"
            }), kO("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var dO = MO(2601),
      qO = MO(66844);
    const hO = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let rO = 1;

    function cO(OO) {
      let {
        x: DO,
        y: MO
      } = OO;
      return {
        x: Math.min(Math.max(DO, 32), window.innerWidth - 32),
        y: Math.min(Math.max(MO, 32), window.innerHeight - 32)
      }
    }

    function JO(OO) {
      let {
        unload: DO,
        from: MO
      } = OO;
      const TO = (0, XO.c)(),
        [HO, IO] = (0, SO.useState)([]),
        [uO, kO] = (0, SO.useState)([]),
        aO = (0, SO.useRef)(null),
        LO = (0, SO.useRef)(null === DO || void 0 === DO ? void 0 : DO.token);
      (0, SO.useLayoutEffect)((() => {
        if (null !== DO && DO.token !== LO.current && (LO.current = DO.token, !TO && !(0, QO.c)())) {
          const OO = function(OO, DO) {
            const MO = Math.max(1, Math.min(4, Math.floor(14 / OO.items.length))),
              TO = [];
            for (const [HO, IO] of OO.items) {
              const OO = Math.min(IO, MO);
              for (let DO = 0; DO < OO; DO++) TO.push({
                item: HO,
                gain: DO === OO - 1 ? IO : null
              })
            }
            const SO = {
              x: DO.left + DO.width / 2,
              y: DO.top + .55 * DO.height
            };
            return TO.map(((OO, MO) => {
              let {
                item: HO,
                gain: IO
              } = OO;
              const uO = (240 * (MO + .5) / TO.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                kO = DO.height * (.6 + .35 * Math.random());
              return {
                id: rO++,
                item: HO,
                order: MO,
                from: SO,
                burstTo: cO({
                  x: SO.x + Math.cos(uO) * kO,
                  y: SO.y + Math.sin(uO) * kO
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: IO
              }
            }))
          }(DO, MO.current.getBoundingClientRect());
          IO((DO => [...DO, ...OO]))
        }
      }), [DO]), (0, SO.useEffect)((() => () => {
        var OO;
        null === (OO = aO.current) || void 0 === OO || OO.cancel()
      }), []);
      const gO = (0, SO.useCallback)(((OO, DO) => {
          var MO;
          null !== DO && void 0 !== DO && DO.slot && (null === (MO = aO.current) || void 0 === MO || MO.cancel(), aO.current = DO.element.animate(hO, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== DO && null !== OO.gain) {
            const MO = DO.element.getBoundingClientRect(),
              TO = {
                id: OO.id,
                item: OO.item,
                count: OO.gain,
                at: {
                  x: MO.left + MO.width / 2,
                  y: MO.top
                }
              };
            kO((OO => [...OO, TO]))
          }
          IO((DO => DO.filter((DO => DO.id !== OO.id))))
        }), []),
        zO = (0, SO.useCallback)((OO => {
          kO((DO => DO.filter((DO => DO.id !== OO))))
        }), []);
      return (0, yO.createPortal)((0, ZO.jsxs)(ZO.Fragment, {
        children: [HO.map((OO => (0, ZO.jsx)(mO, {
          flight: OO,
          onLanded: gO
        }, OO.id))), uO.map((OO => (0, ZO.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: OO.at.x,
            top: OO.at.y
          },
          onAnimationEnd: () => {
            zO(OO.id)
          },
          children: ["+", OO.count, (0, ZO.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, ZO.jsx)(xO.e, {
              itemName: OO.item,
              amount: 0
            })
          })]
        }, OO.id)))]
      }), document.body)
    }

    function BO(OO, DO, MO) {
      let {
        x: TO,
        y: SO
      } = OO;
      return `translate(${TO}px, ${SO}px) scale(${DO}) rotate(${MO}deg)`
    }

    function mO(OO) {
      let {
        flight: DO,
        onLanded: MO
      } = OO;
      const TO = (0, SO.useRef)(null);
      return (0, SO.useEffect)((() => {
        const {
          from: OO,
          burstTo: SO,
          spinDeg: HO,
          order: IO
        } = DO, uO = TO.current, kO = uO.animate([{
          transform: BO(OO, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: BO(SO, 1.3, HO),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * IO,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let aO = null;
        return kO.onfinish = () => {
          const OO = function(OO) {
            const DO = dO.gameBridge.latest("hotbar").items.findIndex((DO => (null === DO || void 0 === DO ? void 0 : DO.name) === OO)),
              MO = -1 === DO ? null : (0, qO.c)(DO);
            if (null !== MO) return {
              element: MO,
              slot: !0
            };
            const TO = document.querySelector(".HotBar");
            return null === TO ? null : {
              element: TO,
              slot: !1
            }
          }(DO.item);
          if (null === OO) return void MO(DO, null);
          const TO = OO.element.getBoundingClientRect();
          aO = uO.animate([{
            transform: BO(SO, 1.3, HO),
            easing: "ease-out"
          }, {
            transform: BO({
              x: SO.x,
              y: SO.y - 24
            }, 1.4, 1.1 * HO),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: BO({
              x: TO.left + TO.width / 2,
              y: TO.top + TO.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * IO,
            fill: "both"
          }), aO.onfinish = () => {
            MO(DO, OO)
          }
        }, () => {
          kO.onfinish = null, kO.cancel(), null !== aO && (aO.onfinish = null, aO.cancel())
        }
      }), [DO, MO]), (0, ZO.jsx)("div", {
        ref: TO,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, ZO.jsx)(xO.e, {
          itemName: DO.item,
          amount: 0
        })
      })
    }
    const FO = 1800,
      tO = [{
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
      oO = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let vO = 1;

    function VO(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(LO, null), (0, SO.useEffect)(AO, []);
      const MO = DO.getView();
      return null === MO ? null : (0, ZO.jsx)(PO.h, {
        placement: "bottomLeft",
        children: (0, ZO.jsx)(bO, {
          view: MO
        })
      })
    }

    function bO(OO) {
      let {
        view: DO
      } = OO;
      const MO = (0, XO.c)(),
        [TO, HO] = (0, SO.useState)([]),
        IO = (0, SO.useRef)(null),
        uO = (0, SO.useRef)(null),
        kO = (0, SO.useRef)(null),
        aO = (0, SO.useRef)(null),
        LO = (0, SO.useRef)([]),
        gO = (0, SO.useRef)({
          arrival: DO.arrival,
          showToken: DO.showToken
        }),
        {
          arrival: zO,
          showToken: PO,
          unload: pO
        } = DO,
        wO = null !== pO && pO.bursting;
      (0, SO.useLayoutEffect)((() => {
        var OO;
        if (PO !== gO.current.showToken) HO([]);
        else if (null !== zO && zO.token !== (null === (OO = gO.current.arrival) || void 0 === OO ? void 0 : OO.token) && !(0, QO.c)()) {
          const OO = {
            id: vO++,
            item: zO.item,
            fromShards: zO.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          HO((DO => DO.length < 6 ? [...DO, OO] : DO))
        }
        gO.current = {
          arrival: zO,
          showToken: PO
        }
      }), [zO, PO]), (0, SO.useEffect)((() => () => {
        for (const OO of LO.current) OO.cancel()
      }), []);
      const CO = (0, SO.useCallback)((() => {
          for (const OO of LO.current) OO.cancel();
          LO.current = [IO.current.animate(tO, {
            duration: 300,
            easing: "ease-out"
          }), aO.current.animate(oO, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        KO = (0, SO.useCallback)((OO => {
          HO((DO => DO.filter((DO => DO.id !== OO)))), CO()
        }), [CO]),
        UO = DO.total - TO.length,
        AO = UO >= DO.capacity,
        RO = function(OO) {
          const [DO, MO] = (0, SO.useState)(null);
          return (0, SO.useLayoutEffect)((() => {
            if (!OO) return void MO(null);
            MO("shown");
            const DO = window.setTimeout((() => {
                MO("leaving")
              }), FO),
              TO = window.setTimeout((() => {
                MO(null)
              }), 2050);
            return () => {
              window.clearTimeout(DO), window.clearTimeout(TO)
            }
          }), [OO]), DO
        }("basket" === DO.bag && AO),
        jO = !MO && ("basket" === DO.bag ? null !== RO : AO || wO);
      (0, SO.useLayoutEffect)((() => {
        const OO = kO.current;
        if (jO || null === OO) return;
        if (kO.current = null, (0, QO.c)()) return;
        const DO = NO(IO.current, OO);
        return () => {
          DO.cancel()
        }
      }), [jO]);
      const eO = DO.contents.map((OO => {
          let [MO, SO, HO] = OO;
          const IO = TO.filter((OO => OO.item === MO)),
            uO = IO.some((OO => OO.fromShards));
          return [MO, SO - IO.length, uO ? DO.shardsPerItem : HO]
        })),
        yO = eO.filter((OO => {
          let [, DO, MO] = OO;
          return DO > 0 || MO > 0
        })).reverse().slice(0, 4);
      return (0, ZO.jsxs)("div", {
        className: EO()("GreenvilleBackpack", {
          Basket: "basket" === DO.bag,
          Away: jO
        }),
        children: [(0, ZO.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, ZO.jsx)("span", {
            ref: aO,
            className: EO()("GreenvilleBackpackTotal", {
              Full: AO
            }),
            children: UO
          }), (0, ZO.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", DO.capacity]
          })]
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, ZO.jsx)(sO, {
            ref: IO,
            bag: DO.bag,
            contents: eO,
            pile: DO.pile.slice(0, DO.pile.length - TO.length),
            capacity: DO.capacity,
            full: AO,
            children: TO.map((OO => (0, ZO.jsx)(nO, {
              drop: OO,
              onLanded: KO
            }, OO.id)))
          }), jO && (0, ZO.jsx)(lO, {
            view: DO,
            bursting: wO,
            leaving: "leaving" === RO,
            bagRef: uO,
            cornerBag: IO,
            leftFrom: kO
          }), (0, ZO.jsx)(JO, {
            unload: pO,
            from: jO ? uO : IO
          }), (0, ZO.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: yO.length > 0 && (0, ZO.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: yO.map((OO => {
                let [MO, TO, SO] = OO;
                return (0, ZO.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, ZO.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, ZO.jsx)(xO.e, {
                      itemName: MO,
                      amount: 0
                    })
                  }), TO > 0 && (0, ZO.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", TO]
                  }), SO > 0 && (0, ZO.jsx)(GO, {
                    shards: SO,
                    shardsPerItem: DO.shardsPerItem
                  })]
                }, MO)
              }))
            })
          })]
        })]
      })
    }

    function GO(OO) {
      let {
        shards: DO,
        shardsPerItem: MO
      } = OO;
      return (0, ZO.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: MO
        }, ((OO, MO) => (0, ZO.jsx)("span", {
          className: EO()("GreenvilleBackpackShard", {
            Filled: MO < DO
          })
        }, MO)))
      })
    }

    function nO(OO) {
      let {
        drop: DO,
        onLanded: MO
      } = OO;
      const TO = (0, SO.useRef)(null);
      return (0, SO.useLayoutEffect)((() => {
        const {
          driftEm: OO,
          spinDeg: SO
        } = DO, HO = TO.current.animate([{
          transform: `translate(${OO}em, -3.2em) rotate(${SO}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*OO}em, -2.4em) rotate(${.7*SO}deg) scale(1.1)`,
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
        return HO.onfinish = () => {
          MO(DO.id)
        }, () => {
          HO.onfinish = null, HO.cancel()
        }
      }), [DO, MO]), (0, ZO.jsx)("div", {
        ref: TO,
        className: "GreenvilleBackpackFalling",
        children: (0, ZO.jsx)(xO.e, {
          itemName: DO.item,
          amount: 0
        })
      })
    }
    var OD = MO(39017),
      DD = MO(4238),
      MD = MO(1564),
      TD = MO(4584);
    const SD = "gold",
      HD = "Gold Coin";

    function ID() {
      var OO, DO;
      return null !== (OO = null === (DO = (0, DD.i)("currencyAmounts")) || void 0 === DO ? void 0 : DO[SD].amount) && void 0 !== OO ? OO : 0
    }
    const uD = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      kD = [{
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
    let aD = 1;

    function QD(OO) {
      var DO;
      let {
        sounds: MO
      } = OO;
      const TO = null === (DO = (0, DD.i)("currencyAmounts")) || void 0 === DO ? void 0 : DO[SD];
      return !TO || TO.hidden ? null : (0, ZO.jsx)(LD, {
        gold: TO.amount,
        sounds: MO
      })
    }

    function LD(OO) {
      let {
        gold: DO,
        sounds: MO
      } = OO;
      const TO = (0, XO.c)(),
        [HO, IO] = (0, SO.useState)([]),
        uO = (0, SO.useRef)(null),
        kO = (0, SO.useRef)(null),
        aO = (0, SO.useRef)(null),
        LO = (0, SO.useRef)(null),
        gO = (0, SO.useRef)(DO);
      (0, SO.useLayoutEffect)((() => {
        const OO = DO - gO.current;
        if (gO.current = DO, !(OO <= 0) && (MO.onGain(), !TO && !(0, QO.c)())) {
          const DO = function(OO) {
            const DO = Math.max(1, Math.min(8, Math.floor(OO))),
              MO = Math.floor(OO / DO),
              TO = [];
            for (let SO = 0; SO < DO; SO++) {
              const HO = -Math.PI / 2 + (1 === DO ? 0 : 2.4 * (SO / (DO - 1) - .5)) + .3 * (Math.random() - .5),
                IO = 40 + 35 * Math.random();
              TO.push({
                id: aD++,
                burst: {
                  x: Math.cos(HO) * IO,
                  y: Math.sin(HO) * IO
                },
                gold: SO === DO - 1 ? OO - MO * (DO - 1) : MO,
                delayMs: 45 * SO,
                step: SO,
                steps: DO
              })
            }
            return TO
          }(OO);
          IO((OO => [...OO, ...DO.slice(0, Math.max(0, 24 - OO.length))]))
        }
      }), [DO]), (0, SO.useEffect)((() => () => {
        var OO;
        null === (OO = aO.current) || void 0 === OO || OO.cancel()
      }), []), (0, SO.useLayoutEffect)((() => () => {
        TD.i.setInFlight(SD, 0)
      }), []);
      const zO = (0, SO.useCallback)(((OO, DO) => {
          LO.current = DO, MO.onCoinLanded(OO.step, OO.steps), IO((DO => DO.filter((DO => {
            let {
              id: MO
            } = DO;
            return MO !== OO.id
          }))))
        }), [MO]),
        EO = HO.length,
        PO = (0, SO.useRef)(EO);
      (0, SO.useEffect)((() => {
        var OO, DO;
        EO < PO.current && (null === (OO = aO.current) || void 0 === OO || OO.cancel(), aO.current = (null !== (DO = LO.current) && void 0 !== DO ? DO : uO.current).animate(0 === EO ? kD : uD, {
          duration: 0 === EO ? 380 : 160,
          easing: "ease-out"
        }));
        PO.current = EO
      }), [EO]);
      const pO = HO.reduce(((OO, DO) => OO + DO.gold), 0);
      return (0, SO.useLayoutEffect)((() => {
        TD.i.setInFlight(SD, pO)
      }), [pO]), (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(MD.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, ZO.jsxs)("div", {
            ref: uO,
            className: "GreenvilleGoldPurseBody",
            children: [(0, ZO.jsx)("span", {
              ref: kO,
              className: "GreenvilleGoldPurseIcon",
              children: (0, ZO.jsx)(xO.e, {
                itemName: HD,
                amount: 0
              })
            }), (0, ZO.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, OD.f)(Math.max(0, DO - pO))
            })]
          })
        }), (0, yO.createPortal)(HO.map((OO => (0, ZO.jsx)(gD, {
          coin: OO,
          target: kO,
          onLanded: zO
        }, OO.id))), document.body)]
      })
    }

    function gD(OO) {
      let {
        coin: DO,
        target: MO,
        onLanded: TO
      } = OO;
      const HO = (0, SO.useRef)(null),
        [IO] = (0, SO.useState)((() => TD.i.getLanding(SD))),
        [uO, kO] = (0, SO.useState)(null !== IO);
      return (0, SO.useEffect)((() => {
        const OO = (null !== IO && void 0 !== IO ? IO : MO.current).getBoundingClientRect(),
          {
            burst: SO
          } = DO,
          uO = window.innerWidth / 2,
          aO = window.innerHeight / 2,
          QO = OO.left + OO.width / 2,
          LO = OO.top + OO.height / 2,
          gO = HO.current.animate([{
            transform: `translate(${uO}px, ${aO}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${uO+.7*SO.x}px, ${aO+.7*SO.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${uO+SO.x}px, ${aO+SO.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${uO+SO.x}px, ${aO+SO.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${QO}px, ${LO}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: DO.delayMs,
            fill: "both"
          });
        let zO = gO;
        zO.onfinish = () => {
          TO(DO, IO)
        };
        const EO = TD.i.subscribe((() => {
          var OO;
          if (null === IO || zO !== gO || TD.i.hasLanding(SD, IO)) return;
          const SO = MO.current.getBoundingClientRect();
          gO.commitStyles(), zO = HO.current.animate([{
            transform: `translate(${SO.left+SO.width/2}px, ${SO.top+SO.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + DO.delayMs - Number(null !== (OO = gO.currentTime) && void 0 !== OO ? OO : 0)),
            easing: "ease-in",
            fill: "both"
          }), zO.onfinish = () => {
            TO(DO, null)
          }, gO.onfinish = null, gO.cancel(), kO(!1)
        }));
        return () => {
          EO(), zO.onfinish = null, zO.cancel()
        }
      }), [DO, MO, IO, TO]), (0, ZO.jsx)("div", {
        ref: HO,
        className: EO()("GreenvilleGoldCoin", {
          IntoMenu: uO
        }),
        children: (0, ZO.jsx)(xO.e, {
          itemName: HD,
          amount: 0
        })
      })
    }
    var zD = MO(46444);
    class ED {
      constructor(OO) {
        this.onTimedOut = OO, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zD.d;
        this.timer ??= setTimeout(this.onTimeout, OO)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class PD {
      constructor(OO, DO) {
        this.send = OO, this.onAnswersTimedOut = DO, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const OO = performance.now();
          for (; this.unanswered.length > 0 && OO - this.unanswered[0].sentAtMs >= zD.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new ED(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((OO => {
          let {
            request: DO
          } = OO;
          return DO
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(OO) {
        const DO = this.nextId++;
        this.unanswered.push({
          request: OO,
          id: DO,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(OO, DO)
      }
      takeAnswer(OO) {
        const DO = this.unanswered.findIndex((DO => DO.id === OO));
        if (-1 === DO) return null;
        const {
          request: MO
        } = this.unanswered[DO];
        return this.unanswered.splice(0, DO + 1), this.waitForOldest(), MO
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + zD.d - performance.now()))
      }
    }
    class xD {
      constructor(OO, DO, MO) {
        this.confirmed = OO, this.send = DO, this.onAnswersTimedOut = MO, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new ED(this.onAnswerTimeout)
      }
      confirm(OO) {
        this.confirmed = OO
      }
      getLastPending() {
        var OO, DO;
        return null !== (OO = this.held) && void 0 !== OO ? OO : null === (DO = this.sent) || void 0 === DO ? void 0 : DO.bg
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
      takeAnswer(OO, DO) {
        var MO;
        this.confirmed = DO, OO === (null === (MO = this.sent) || void 0 === MO ? void 0 : MO.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(OO) {
        this.sent = {
          bg: OO,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(OO, this.sent.id)
      }
      sendHeld() {
        const OO = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== OO && OO !== this.confirmed && (this.sendPick(OO), !0)
      }
    }
    class XD {
      constructor(OO, DO, MO) {
        this.closed = OO, this.kL = DO, this.menu = MO, this.view = void 0, this.dismiss = () => {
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
        this.view = OO, this.kL(OO)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const pD = "greenvilleDepotView",
      wD = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class CD extends XD {
      constructor(OO, DO, MO) {
        super(wD, OO, DO), this.picks = void 0, this.select = OO => {
          this.set({
            ...this.getView(),
            selected: OO
          })
        }, this.bg = OO => {
          const DO = this.getView();
          OO !== DO.picked && (this.picks.push(OO), this.set({
            ...DO,
            picked: OO,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const OO = this.getView();
          OO.open && this.set({
            ...OO,
            picked: this.picks.getLatest()
          })
        }, this.picks = new xD(0, MO, this.onAnswersTimedOut)
      }
      iL(OO) {
        if ("openDepot" === OO[0]) {
          const DO = OO[4];
          null !== DO && this.picks.takeAnswer(DO, OO[2]);
          const MO = this.getView();
          if (null !== DO && !MO.open) return;
          this.picks.confirm(OO[2]);
          const TO = this.picks.getLatest(),
            SO = !MO.open;
          this.show({
            open: !0,
            explosives: OO[1],
            picked: TO,
            selected: SO ? TO : MO.selected,
            level: OO[3],
            line: SO ? "demolitionDepotIntro" : MO.line
          })
        } else "closeDepot" !== OO[0] && "hide" !== OO[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var ZD = MO(1844),
      KD = MO(1940),
      UD = MO(38979),
      sD = MO(6199),
      AD = MO(2558),
      RD = MO(6974);

    function jD(OO) {
      var DO;
      let {
        item: MO,
        className: TO
      } = OO;
      return (0, ZO.jsx)(AD.d, {
        className: TO,
        text: null !== (DO = (0, UD.displayNameOf)((0, sD.e)(MO))) && void 0 !== DO ? DO : MO
      })
    }

    function eD(OO) {
      let {
        item: DO
      } = OO;
      return (0, ZO.jsx)(xO.e, {
        itemName: DO,
        amount: 0
      })
    }

    function yD(OO) {
      let {
        open: DO,
        onDismiss: MO,
        title: TO,
        className: SO,
        headerExtra: HO,
        tabs: IO,
        status: uO,
        children: kO
      } = OO;
      const aO = `${SO}Title`;
      return (0, ZO.jsx)(RD.b, {
        show: DO,
        close: MO,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, ZO.jsxs)("section", {
          className: EO()("GreenvilleBoard", SO),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": aO,
          children: [(0, ZO.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, ZO.jsx)("h2", {
              id: aO,
              className: "VisuallyHidden",
              children: TO
            }), HO, (0, ZO.jsx)(KD.k, {
              onClick: MO
            })]
          }), IO, (0, ZO.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: kO
          }), uO && (0, ZO.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: uO.speaker
            }), uO.line]
          })]
        })
      })
    }

    function iD(OO) {
      let {
        tabs: DO,
        selected: MO,
        onSelect: TO
      } = OO;
      return (0, ZO.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: DO.map((OO => {
          const DO = OO.id === MO;
          return (0, ZO.jsxs)("button", {
            type: "button",
            className: EO()("GreenvilleBoardTab", {
              Selected: DO
            }),
            "aria-pressed": DO,
            "data-pad-tab": !0,
            "data-pad-selected": DO ? "true" : void 0,
            onClick: () => {
              TO(OO.id)
            },
            children: [OO.label, OO.badge]
          }, OO.id)
        }))
      })
    }

    function YD(OO) {
      let {
        className: DO,
        roomy: MO = !1,
        children: TO
      } = OO;
      return (0, ZO.jsx)("div", {
        className: EO()("GreenvilleBoardTiles", DO, {
          Roomy: MO
        }),
        style: MO ? {
          "--tile-columns": (HO = SO.Children.count(TO), HO <= 3 ? HO : Math.min(4, Math.ceil(HO / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: TO
      });
      var HO
    }

    function WD(OO) {
      let {
        icon: DO,
        name: MO,
        selected: TO,
        locked: SO = !1,
        className: HO,
        onSelect: IO,
        children: uO
      } = OO;
      return (0, ZO.jsxs)("button", {
        type: "button",
        className: EO()("GreenvilleBoardTile", HO, {
          Selected: TO,
          Locked: SO
        }),
        "aria-pressed": TO,
        "data-pad-default-focus": TO || void 0,
        onClick: IO,
        children: [(0, ZO.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: DO
        }), (0, ZO.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: MO
        }), uO]
      })
    }

    function fD(OO) {
      let {
        icon: DO,
        name: MO,
        badges: TO,
        children: SO
      } = OO;
      return (0, ZO.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, ZO.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, ZO.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, ZO.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: DO
            })
          }), (0, ZO.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, ZO.jsx)("h3", {
              children: MO
            }), TO && (0, ZO.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: TO
            })]
          })]
        }), SO]
      })
    }

    function ND(OO) {
      let {
        level: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)();
      return (0, ZO.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, ZO.jsx)(ZD.b, {
          name: "lock"
        }), MO("greenvilleGame:boardLevelBadge", {
          level: DO
        })]
      })
    }

    function lD() {
      const {
        t: OO
      } = (0, WO.E)();
      return (0, ZO.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: OO("greenvilleGame:demolitionDepotPicked")
      })
    }

    function dD(OO) {
      let {
        line: DO,
        picked: MO,
        level: TO
      } = OO;
      const SO = DO[3];
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [MO && (0, ZO.jsx)(lD, {}), SO > TO && (0, ZO.jsx)(ND, {
          level: SO
        })]
      })
    }

    function qD(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), SO = DO.selected, HO = DO.explosives[SO], [IO, uO, kO, aO, QO] = HO, LO = SO === DO.picked, gO = aO > DO.level;
      return (0, ZO.jsxs)(fD, {
        icon: (0, ZO.jsx)(eD, {
          item: IO
        }),
        name: TO(`greenvilleGame:${uO}`),
        badges: gO && (0, ZO.jsx)(ND, {
          level: aO
        }),
        children: [(0, ZO.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: TO(`greenvilleGame:${kO}`)
        }), (0, ZO.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: TO("greenvilleGame:demolitionDepotMaxLive", {
            count: QO
          })
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [LO && (0, ZO.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: TO("greenvilleGame:demolitionDepotPicked")
          }), !LO && (0, ZO.jsx)(KD.f, {
            disabled: gO,
            onClick: () => {
              MO.bg(SO)
            },
            children: TO("greenvilleGame:demolitionDepotLoad")
          }), gO && (0, ZO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: TO("greenvilleGame:demolitionDepotLocked", {
              level: aO
            })
          })]
        })]
      })
    }

    function hD(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, pO.g)(pD, DO.getView()),
        {
          t: TO
        } = (0, WO.E)();
      return 0 === MO.explosives.length ? null : (0, ZO.jsxs)(yD, {
        open: MO.open,
        onDismiss: DO.dismiss,
        title: TO("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, ZO.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: TO("greenvilleGame:demolitionDepotLevel", {
            level: MO.level
          })
        }),
        status: {
          speaker: TO("greenvilleGame:demolitionGrubnikName"),
          line: TO(`greenvilleGame:${MO.line}`)
        },
        children: [(0, ZO.jsx)(YD, {
          roomy: !0,
          children: MO.explosives.map(((OO, SO) => {
            const [HO, IO, uO, kO, aO] = OO;
            return (0, ZO.jsxs)(WD, {
              icon: (0, ZO.jsx)(eD, {
                item: HO
              }),
              name: TO(`greenvilleGame:${IO}`),
              selected: SO === MO.selected,
              locked: kO > MO.level,
              className: EO()("GreenvilleDepotCrate", {
                Picked: SO === MO.picked
              }),
              onSelect: () => {
                DO.select(SO)
              },
              children: [(0, ZO.jsx)(dD, {
                line: OO,
                picked: SO === MO.picked,
                level: MO.level
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: TO("greenvilleGame:demolitionDepotMaxLive", {
                  count: aO
                })
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: TO(`greenvilleGame:${uO}`)
              })]
            }, HO)
          }))
        }), (0, ZO.jsx)(qD, {
          view: MO,
          controller: DO
        })]
      })
    }
    const rD = "greenvilleGarageView",
      cD = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class JD extends XD {
      constructor(OO, DO, MO) {
        super(cD, OO, DO), this.picks = void 0, this.select = OO => {
          this.set({
            ...this.getView(),
            selected: OO
          })
        }, this.bg = OO => {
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
        }, this.picks = new xD(null, MO, this.onAnswersTimedOut)
      }
      iL(OO) {
        if ("open" === OO[0]) {
          var DO;
          const MO = OO[3];
          null !== MO && this.picks.takeAnswer(MO, OO[2]);
          const TO = this.getView();
          if (null !== MO && !TO.open) return;
          this.picks.confirm(OO[2]);
          const SO = OO[1],
            HO = this.picks.getLatest(),
            IO = !TO.open;
          this.show({
            open: !0,
            cars: SO,
            out: HO,
            awaiting: !this.picks.isEmpty(),
            selected: IO ? null !== (DO = null !== HO && void 0 !== HO ? HO : SO[0]) && void 0 !== DO ? DO : null : TO.selected,
            line: IO ? "dealershipGarageIntro" : TO.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function BD() {
      const {
        t: OO
      } = (0, WO.E)();
      return (0, ZO.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: OO("greenvilleGame:dealershipGarageOut")
      })
    }

    function mD(OO) {
      let {
        car: DO,
        out: MO,
        awaiting: TO,
        controller: SO
      } = OO;
      const {
        t: HO
      } = (0, WO.E)();
      return (0, ZO.jsx)(fD, {
        icon: (0, ZO.jsx)(eD, {
          item: DO
        }),
        name: (0, ZO.jsx)(jD, {
          item: DO
        }),
        children: (0, ZO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [MO && (0, ZO.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: HO("greenvilleGame:dealershipGarageOut")
          }), (0, ZO.jsx)(KD.f, {
            disabled: MO && TO,
            onClick: () => {
              SO.bg(DO)
            },
            children: HO(MO ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function FD(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, pO.g)(rD, DO.getView()),
        {
          t: TO
        } = (0, WO.E)(),
        SO = 0 === MO.cars.length;
      return (0, ZO.jsxs)(yD, {
        open: MO.open,
        onDismiss: DO.dismiss,
        title: TO("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: TO("greenvilleGame:dealershipDelName"),
          line: TO(SO ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${MO.line}`)
        },
        children: [!SO && (0, ZO.jsx)(YD, {
          roomy: !0,
          children: MO.cars.map((OO => {
            const TO = OO === MO.out;
            return (0, ZO.jsx)(WD, {
              icon: (0, ZO.jsx)(eD, {
                item: OO
              }),
              name: (0, ZO.jsx)(jD, {
                item: OO
              }),
              selected: OO === MO.selected,
              className: EO()("GreenvilleGarageBay", {
                Out: TO
              }),
              onSelect: () => {
                DO.select(OO)
              },
              children: TO && (0, ZO.jsx)(BD, {})
            }, OO)
          }))
        }), null !== MO.selected && (0, ZO.jsx)(mD, {
          car: MO.selected,
          out: MO.selected === MO.out,
          awaiting: MO.awaiting,
          controller: DO
        })]
      })
    }
    const tD = {
        kind: "intro"
      },
      oD = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: tD
      };

    function vD(OO) {
      let [DO, MO, TO, SO, HO, IO] = OO;
      return {
        slot: DO,
        titleKey: MO,
        items: TO,
        exp: SO,
        gold: HO,
        accepted: IO,
        ready: TO.every((OO => {
          let [, DO, MO] = OO;
          return MO >= DO
        }))
      }
    }

    function VD(OO, DO) {
      return "sell" === DO.action ? function(OO, DO) {
        const MO = OO.sellLines.map((OO => {
          const [MO, , TO] = OO;
          return null !== DO && DO !== MO ? OO : [MO, 0, TO]
        }));
        return {
          ...OO,
          sellLines: MO
        }
      }(OO, DO.item) : "accept" === DO.action ? function(OO, DO) {
        var MO;
        const TO = OO.orders[DO];
        return {
          ...OO,
          tracked: null !== (MO = OO.tracked) && void 0 !== MO ? MO : DO,
          orders: OO.orders.map((OO => OO === TO ? {
            ...OO,
            accepted: !0
          } : OO)),
          sellLines: OO.sellLines.map((OO => {
            const [DO, MO, SO] = OO, HO = TO.items.find((OO => {
              let [MO] = OO;
              return MO === DO
            }));
            return void 0 === HO ? OO : [DO, Math.max(0, MO - HO[1]), SO]
          }))
        }
      }(OO, DO.slot) : "track" === DO.action ? {
        ...OO,
        tracked: DO.slot
      } : {
        ...OO,
        delivering: [...OO.delivering, DO.slot]
      }
    }
    const bD = "greenvilleLumberMillView",
      GD = "greenvilleLumberTrackerView";
    class nD extends XD {
      constructor(OO, DO, MO, TO) {
        super(oD, OO, MO), this.publishTracker = DO, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = tD, this.selectTab = OO => {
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
          this.findOrder(OO).accepted || this.queue({
            action: "accept",
            slot: OO
          })
        }, this.track = OO => {
          this.getView().tracked !== OO && this.findOrder(OO).accepted && this.queue({
            action: "track",
            slot: OO
          })
        }, this.deliver = OO => {
          const DO = this.findOrder(OO);
          DO.accepted && DO.ready && !this.getView().delivering.includes(OO) && this.queue({
            action: "deliver",
            slot: OO
          })
        }, this.sell = OO => {
          this.getView().sellLines.some((DO => {
            let [MO, TO] = DO;
            return TO > 0 && (null === OO || OO === MO)
          })) && this.queue({
            action: "sell",
            item: OO
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new PD(((OO, DO) => {
          TO(function(OO, DO) {
            return "sell" === OO.action ? {
              lumberAction: "sell",
              lumberSellItem: OO.item,
              greenvilleLumberRequestId: DO
            } : {
              lumberAction: OO.action,
              lumberSlot: OO.slot,
              greenvilleLumberRequestId: DO
            }
          }(OO, DO))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      iL(OO) {
        if ("open" === OO[0]) {
          const MO = OO[5],
            TO = null === MO ? null : this.commands.takeAnswer(MO),
            SO = !this.getView().open;
          if (null !== MO && SO) return;
          if (SO) this.onReopened(OO);
          else if (null !== TO) {
            var DO;
            this.line = null !== (DO = function(OO, DO, MO) {
              if ("deliver" === OO.action) {
                const [, TO] = DO[1][OO.slot];
                return MO[1][OO.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: TO
                }
              }
              if ("sell" !== OO.action) return null;
              let TO = 0;
              return DO[3].forEach(((DO, SO) => {
                let [HO, IO] = DO;
                null !== OO.item && OO.item !== HO || (TO += Math.max(0, IO - MO[3][SO][1]))
              })), TO > 0 ? {
                kind: "bought",
                count: TO
              } : null
            }(TO, this.board, OO)) && void 0 !== DO ? DO : this.line
          }
          this.board = OO, this.show(this.getBoardView())
        } else "close" === OO[0] ? this.close() : (this.tracker = null === OO[1] ? null : vD(OO[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(OO) {
        return this.getView().orders.find((DO => DO.slot === OO))
      }
      onReopened(OO) {
        let [, DO, , MO] = OO;
        const TO = DO.map(vD).find((OO => OO.accepted && OO.ready)),
          SO = MO.findIndex((OO => {
            let [, DO] = OO;
            return DO > 0
          }));
        void 0 === TO && -1 !== SO || (this.tab = "orders"), void 0 !== TO && (this.selectedSlot = TO.slot), -1 === SO || this.selectedWood < MO.length && MO[this.selectedWood][1] > 0 || (this.selectedWood = SO), this.line = tD
      }
      getBoardView() {
        const [, OO, DO, MO, TO] = this.board;
        let SO = {
          open: !0,
          orders: OO.map(vD),
          tracked: DO,
          sellLines: MO,
          level: TO,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const HO of this.commands.getPending()) SO = VD(SO, HO);
        return SO
      }
      queue(OO) {
        this.commands.push(OO), this.set(this.getBoardView())
      }
    }
    var OM = MO(1812),
      DM = MO(2654);

    function MM(OO) {
      let {
        amount: DO,
        fullAmount: MO = DO,
        item: TO = HD,
        held: SO,
        inTile: HO = !1,
        iconRef: IO
      } = OO;
      return (0, ZO.jsx)(OM.d, {
        delayShow: 200,
        hoverOnly: HO,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, ZO.jsx)(TM, {
          item: TO,
          amount: DO,
          held: SO
        }),
        children: (0, ZO.jsxs)("span", {
          className: EO()("GreenvilleBoardChip", {
            Short: void 0 !== SO && SO < DO
          }),
          children: [(0, ZO.jsx)("span", {
            ref: IO,
            className: "GreenvilleBoardChipIcon",
            children: (0, ZO.jsx)(eD, {
              item: TO
            })
          }), MO > DO && (0, ZO.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: MO.toLocaleString()
          }), DO.toLocaleString()]
        })
      })
    }

    function TM(OO) {
      let {
        item: DO,
        amount: MO,
        held: TO
      } = OO;
      const {
        t: SO
      } = (0, WO.E)(), HO = (0, DM.e)("itemInfo", (OO => OO[DO]));
      return (0, ZO.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, ZO.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, ZO.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, ZO.jsx)(eD, {
              item: DO
            })
          }), (0, ZO.jsx)(jD, {
            item: DO,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === HO || void 0 === HO ? void 0 : HO.description) && (0, ZO.jsx)(AD.d, {
          text: HO.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== TO && (0, ZO.jsxs)("div", {
          className: EO()("GreenvilleChipTooltipHeld", {
            Short: TO < MO
          }),
          children: [(0, ZO.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: SO("greenvilleGame:boardYouHave")
          }), (0, ZO.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: TO.toLocaleString()
            }), ` / ${MO.toLocaleString()}`]
          }), (0, ZO.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, ZO.jsx)("span", {
              style: {
                width: (MO > 0 ? 100 * Math.min(1, TO / MO) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function SM(OO) {
      let {
        children: DO
      } = OO;
      const MO = (0, SO.useRef)(null);
      (0, TD.k)(SD, MO);
      const TO = (0, TD.o)(SD, ID());
      return (0, ZO.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [DO, (0, ZO.jsx)(MM, {
          amount: TO,
          iconRef: MO
        })]
      })
    }

    function HM(OO, DO, MO) {
      const TO = (0, SO.useRef)({
          slot: OO,
          accepted: DO
        }),
        HO = (0, SO.useRef)(-1 / 0);
      return (0, SO.useLayoutEffect)((() => {
        TO.current.slot === OO && TO.current.accepted && !DO && (HO.current = performance.now()), TO.current = {
          slot: OO,
          accepted: DO
        }
      }), [OO, DO]), () => {
        performance.now() - HO.current >= 500 && MO(OO)
      }
    }
    const IM = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function uM(OO, DO) {
      return OO.accepted ? OO.ready ? "Ready" : OO.slot === DO ? "Tracking" : "Accepted" : "New"
    }

    function kM(OO) {
      let {
        state: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)();
      return (0, ZO.jsx)("span", {
        className: EO()("GreenvilleBoardBadge GreenvilleLumberState", DO, {
          Muted: "Accepted" === DO
        }),
        children: MO(`greenvilleGame:${IM[DO]}`)
      })
    }

    function aM(OO) {
      let {
        order: DO
      } = OO;
      return (0, ZO.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: DO.items.map((OO => {
          let [DO, MO, TO] = OO;
          const SO = TO >= MO;
          return (0, ZO.jsxs)("span", {
            className: EO()("GreenvilleLumberNeed", {
              Met: SO
            }),
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, ZO.jsx)(eD, {
                item: DO
              })
            }), (0, ZO.jsx)(jD, {
              item: DO,
              className: "GreenvilleLumberNeedName"
            }), (0, ZO.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(TO, MO).toLocaleString(), "/", MO.toLocaleString()]
            }), (0, ZO.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: SO && "\u2713"
            })]
          }, DO)
        }))
      })
    }

    function QM(OO) {
      let {
        order: DO,
        inTile: MO = !1
      } = OO;
      const {
        t: TO
      } = (0, WO.E)();
      return (0, ZO.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, ZO.jsx)(MM, {
          amount: DO.gold,
          inTile: MO
        }), (0, ZO.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: TO("greenvilleGame:boardExpGain", {
            exp: DO.exp
          })
        })]
      })
    }

    function LM(OO) {
      let {
        view: DO,
        order: MO,
        controller: TO
      } = OO;
      const {
        t: SO
      } = (0, WO.E)(), {
        slot: HO,
        items: IO,
        accepted: uO,
        ready: kO
      } = MO, aO = HM(HO, uO, TO.accept), QO = IO.reduce(((OO, DO) => {
        let [, MO, TO] = DO;
        return OO + Math.max(0, MO - TO)
      }), 0);
      return (0, ZO.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!uO && (0, ZO.jsx)(KD.f, {
          onClick: aO,
          children: SO("greenvilleGame:lumberBoardAccept")
        }), uO && (0, ZO.jsx)(KD.m, {
          disabled: !kO,
          loading: DO.delivering.includes(HO),
          onClick: () => {
            TO.deliver(HO)
          },
          children: SO("greenvilleGame:lumberBoardDeliver")
        }), uO && !kO && (0, ZO.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: SO("greenvilleGame:lumberBoardDeliverMissing", {
            count: QO
          })
        }), uO && HO !== DO.tracked && (0, ZO.jsx)(KD.X, {
          onClick: () => {
            TO.track(HO)
          },
          children: SO("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function gM(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), SO = DO.orders[DO.selectedSlot], HO = uM(SO, DO.tracked), IO = SO.accepted && SO.slot === DO.tracked;
      return (0, ZO.jsxs)(fD, {
        icon: (0, ZO.jsx)(eD, {
          item: SO.items[0][0]
        }),
        name: TO(`greenvilleGame:${SO.titleKey}`),
        badges: (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)(kM, {
            state: HO
          }), IO && "Ready" === HO && (0, ZO.jsx)(kM, {
            state: "Tracking"
          })]
        }),
        children: [(0, ZO.jsx)(aM, {
          order: SO
        }), (0, ZO.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:lumberBoardReward")
            }), (0, ZO.jsx)("dd", {
              children: (0, ZO.jsx)(QM, {
                order: SO
              })
            })]
          })
        }), (0, ZO.jsx)(LM, {
          view: DO,
          order: SO,
          controller: MO
        })]
      })
    }

    function zM(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)();
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(YD, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: DO.orders.map((OO => {
            const SO = uM(OO, DO.tracked);
            return (0, ZO.jsxs)(WD, {
              icon: (0, ZO.jsx)(eD, {
                item: OO.items[0][0]
              }),
              name: TO(`greenvilleGame:${OO.titleKey}`),
              selected: OO.slot === DO.selectedSlot,
              className: EO()("GreenvilleLumberTicket", SO),
              onSelect: () => {
                MO.selectOrder(OO.slot)
              },
              children: [(0, ZO.jsx)(kM, {
                state: SO
              }), (0, ZO.jsx)(aM, {
                order: OO
              }), (0, ZO.jsx)(QM, {
                order: OO,
                inTile: !0
              })]
            }, OO.slot)
          }))
        }), (0, ZO.jsx)(gM, {
          view: DO,
          controller: MO
        })]
      })
    }

    function EM(OO) {
      let {
        item: DO
      } = OO;
      return (0, ZO.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, ZO.jsx)(eD, {
          item: DO
        })
      })
    }

    function PM(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), [SO, HO, IO] = DO.sellLines[DO.selectedWood], uO = function(OO, DO) {
        let MO = 0,
          TO = 0;
        for (const SO of OO.orders)
          if (SO.accepted)
            for (const [OO, HO, IO] of SO.items) OO === DO && (MO += HO, TO = IO);
        return Math.min(MO, TO)
      }(DO, SO), kO = DO.sellLines.some((OO => {
        let [, DO] = OO;
        return DO > 0
      }));
      return (0, ZO.jsxs)(fD, {
        icon: (0, ZO.jsx)(EM, {
          item: SO
        }),
        name: (0, ZO.jsx)(jD, {
          item: SO
        }),
        badges: HO > 0 && (0, ZO.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: TO("greenvilleGame:lumberBoardSellHeld", {
            count: HO
          })
        }),
        children: [(0, ZO.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:boardYouHave")
            }), (0, ZO.jsx)("dd", {
              children: (uO + HO).toLocaleString()
            })]
          }), (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:lumberBoardSellKept")
            }), (0, ZO.jsx)("dd", {
              children: uO.toLocaleString()
            })]
          }), (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:lumberBoardSellSpare")
            }), (0, ZO.jsx)("dd", {
              className: EO()("GreenvilleLumberSpare", {
                None: 0 === HO
              }),
              children: HO.toLocaleString()
            })]
          }), (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:lumberBoardSellEach")
            }), (0, ZO.jsx)("dd", {
              children: (0, ZO.jsx)(MM, {
                amount: IO
              })
            })]
          })]
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ZO.jsxs)(KD.m, {
            disabled: 0 === HO,
            onClick: () => {
              MO.sell(SO)
            },
            children: [HO > 0 && TO("greenvilleGame:lumberBoardSell", {
              count: HO
            }), 0 === HO && TO(uO > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, ZO.jsx)(KD.f, {
            disabled: !kO,
            onClick: () => {
              MO.sell(null)
            },
            children: TO("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function xM(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)();
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(YD, {
          className: "GreenvilleLumberWoodPile",
          children: DO.sellLines.map(((OO, SO) => {
            let [HO, IO, uO] = OO;
            return (0, ZO.jsxs)(WD, {
              icon: (0, ZO.jsx)(EM, {
                item: HO
              }),
              name: (0, ZO.jsx)(jD, {
                item: HO
              }),
              selected: SO === DO.selectedWood,
              className: EO()("GreenvilleLumberWood", {
                Spare: IO > 0
              }),
              onSelect: () => {
                MO.selectWood(SO)
              },
              children: [IO > 0 && (0, ZO.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: TO("greenvilleGame:lumberBoardSellHeld", {
                  count: IO
                })
              }), (0, ZO.jsx)(MM, {
                amount: uO,
                inTile: !0
              })]
            }, HO)
          }))
        }), (0, ZO.jsx)(PM, {
          view: DO,
          controller: MO
        })]
      })
    }

    function XM(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, pO.g)(bD, DO.getView()),
        {
          t: TO
        } = (0, WO.E)(),
        SO = function(OO) {
          const {
            t: DO
          } = (0, WO.E)();
          return "delivered" === OO.kind ? DO("greenvilleGame:lumberTimbertoothThanks", {
            order: DO(`greenvilleGame:${OO.titleKey}`)
          }) : "bought" === OO.kind ? DO("greenvilleGame:lumberTimbertoothBought", {
            count: OO.count
          }) : DO("greenvilleGame:lumberBoardIntro")
        }(MO.line);
      if (0 === MO.orders.length) return null;
      const HO = MO.orders.filter((OO => OO.accepted && OO.ready)).length,
        IO = MO.sellLines.reduce(((OO, DO) => {
          let [, MO] = DO;
          return OO + MO
        }), 0);
      return (0, ZO.jsxs)(yD, {
        open: MO.open,
        onDismiss: DO.dismiss,
        title: TO("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, ZO.jsx)(SM, {
          children: (0, ZO.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: TO("greenvilleGame:lumberBoardLevel", {
              level: MO.level
            })
          })
        }),
        tabs: (0, ZO.jsx)(iD, {
          tabs: [{
            id: "orders",
            label: TO("greenvilleGame:lumberBoardOrders"),
            badge: HO > 0 && (0, ZO.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: TO("greenvilleGame:lumberBoardReadyCount", {
                count: HO
              })
            })
          }, {
            id: "sell",
            label: TO("greenvilleGame:lumberBoardSellHeading"),
            badge: IO > 0 && (0, ZO.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: TO("greenvilleGame:lumberBoardSellHeld", {
                count: IO
              })
            })
          }],
          selected: MO.tab,
          onSelect: DO.selectTab
        }),
        status: {
          speaker: TO("greenvilleGame:lumberTimbertoothName"),
          line: SO
        },
        children: ["orders" === MO.tab && (0, ZO.jsx)(zM, {
          view: MO,
          controller: DO
        }), "sell" === MO.tab && (0, ZO.jsx)(xM, {
          view: MO,
          controller: DO
        })]
      })
    }

    function pM(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(GD, null);
      const {
        t: MO
      } = (0, WO.E)(), TO = DO.getTracker();
      return null === TO ? null : (0, ZO.jsxs)(MD.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, ZO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: MO(`greenvilleGame:${TO.titleKey}`)
        }), (0, ZO.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: TO.items.map((OO => {
            let [DO, MO, TO] = OO;
            return (0, ZO.jsxs)("li", {
              className: EO()("GreenvilleTrackerRow", {
                Done: TO >= MO
              }),
              children: [(0, ZO.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ZO.jsx)(xO.e, {
                  itemName: DO,
                  amount: 0
                })
              }), (0, ZO.jsx)(jD, {
                item: DO,
                className: "GreenvilleTrackerLabel"
              }), (0, ZO.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(TO, MO), "/", MO]
              })]
            }, DO)
          }))
        }), TO.ready && (0, ZO.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: MO("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const wM = "greenvilleOreBuyerView",
      CM = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class ZM extends XD {
      constructor(OO, DO, MO) {
        super(CM, OO, DO), this.sales = void 0, this.serverLines = [], this.select = OO => {
          this.set({
            ...this.getView(),
            selected: OO
          })
        }, this.sell = OO => {
          this.getView().lines.some((DO => {
            let [MO, , , TO] = DO;
            return TO > 0 && (null === OO || OO === MO)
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
        }, this.sales = new PD(MO, this.onAnswersTimedOut)
      }
      iL(OO) {
        if ("close" !== OO[0]) {
          const [, DO, MO] = OO, TO = "open" === OO[0] ? OO[3] : null;
          null !== TO && this.sales.takeAnswer(TO);
          const SO = this.getView();
          if ((null !== TO || "refresh" === OO[0]) && !SO.open) return;
          this.serverLines = DO;
          const HO = DO.findIndex((OO => OO[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: SO.open ? SO.selected : Math.max(0, HO),
            level: MO
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const OO = this.sales.getPending();
        return this.serverLines.map((DO => {
          const [MO, TO, SO, , HO] = DO;
          return OO.some((OO => null === OO || OO === MO)) ? [MO, TO, SO, 0, HO] : DO
        }))
      }
    }

    function KM(OO) {
      let {
        line: DO,
        level: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), [, , SO, HO, IO] = DO;
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [HO > 0 && (0, ZO.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: TO("greenvilleGame:oreBuyerHeld", {
            count: HO
          })
        }), SO > MO && (0, ZO.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, ZO.jsx)(ZD.b, {
            name: "lock"
          }), TO("greenvilleGame:boardLevelBadge", {
            level: SO
          })]
        }), SO <= MO && IO && (0, ZO.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: TO("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function UM(OO) {
      let {
        line: DO
      } = OO;
      return (0, ZO.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, ZO.jsx)(eD, {
          item: DO[0]
        })
      })
    }

    function sM(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), SO = DO.lines[DO.selected], [HO, IO, uO, kO, aO] = SO, QO = uO > DO.level, LO = DO.lines.some((OO => OO[3] > 0));
      return (0, ZO.jsxs)(fD, {
        icon: (0, ZO.jsx)(UM, {
          line: SO
        }),
        name: (0, ZO.jsx)(jD, {
          item: HO
        }),
        badges: (0, ZO.jsx)(KM, {
          line: SO,
          level: DO.level
        }),
        children: [(0, ZO.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:boardYouHave")
            }), (0, ZO.jsx)("dd", {
              className: EO()("GreenvilleOreHeld", {
                None: 0 === kO
              }),
              children: kO.toLocaleString()
            })]
          }), (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:oreBuyerPriceEach")
            }), (0, ZO.jsx)("dd", {
              children: (0, ZO.jsx)(MM, {
                amount: IO
              })
            })]
          })]
        }), aO && (0, ZO.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: TO("greenvilleGame:oreBuyerLegendary")
        }), QO && (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: TO("greenvilleGame:oreBuyerLocked", {
              level: uO
            })
          }), (0, ZO.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: TO("greenvilleGame:oreBuyerTip")
          })]
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ZO.jsxs)(KD.m, {
            disabled: 0 === kO,
            onClick: () => {
              MO.sell(HO)
            },
            children: [kO > 0 && TO("greenvilleGame:oreBuyerSell", {
              count: kO
            }), 0 === kO && TO("greenvilleGame:oreBuyerSellNone")]
          }), (0, ZO.jsx)(KD.f, {
            disabled: !LO,
            onClick: () => {
              MO.sell(null)
            },
            children: TO("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function AM(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, pO.g)(wM, DO.getView()),
        {
          t: TO
        } = (0, WO.E)();
      return 0 === MO.lines.length ? null : (0, ZO.jsxs)(yD, {
        open: MO.open,
        onDismiss: DO.dismiss,
        title: TO("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, ZO.jsx)(SM, {
          children: (0, ZO.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: TO("greenvilleGame:oreBuyerLevel", {
              level: MO.level
            })
          })
        }),
        status: {
          speaker: TO("greenvilleGame:oreBuyerName"),
          line: TO("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, ZO.jsx)(YD, {
          roomy: !0,
          children: MO.lines.map(((OO, TO) => {
            const [SO, HO, IO, uO, kO] = OO;
            return (0, ZO.jsxs)(WD, {
              icon: (0, ZO.jsx)(UM, {
                line: OO
              }),
              name: (0, ZO.jsx)(jD, {
                item: SO
              }),
              selected: TO === MO.selected,
              locked: IO > MO.level && 0 === uO,
              className: EO()("GreenvilleOreTile", {
                Legendary: kO
              }),
              onSelect: () => {
                DO.select(TO)
              },
              children: [(0, ZO.jsx)(KM, {
                line: OO,
                level: MO.level
              }), (0, ZO.jsx)(MM, {
                amount: HO,
                inTile: !0
              })]
            }, SO)
          }))
        }), (0, ZO.jsx)(sM, {
          view: MO,
          controller: DO
        })]
      })
    }
    const RM = {
      kind: "greet"
    };

    function jM(OO) {
      return OO.every((OO => {
        let [, , DO, MO] = OO;
        return MO >= DO
      }))
    }

    function eM(OO) {
      let [DO, MO, TO, SO, HO, IO] = OO;
      return {
        slot: DO,
        nameKey: MO,
        needs: TO,
        exp: SO,
        gold: HO,
        accepted: IO,
        ready: jM(TO)
      }
    }

    function yM(OO, DO) {
      let [, , MO, TO] = OO;
      return DO ? MO : MO - TO
    }

    function iM(OO, DO) {
      let [MO, TO] = OO;
      return MO === DO.item && null !== TO === DO.golden
    }

    function YM(OO, DO) {
      return (DO.golden ? OO.goldenLines : OO.sellLines).find((OO => iM(OO, DO)))
    }

    function WM(OO, DO) {
      return "sell" === DO.action ? lM(function(OO, DO, MO) {
        const TO = OO => {
          if (null !== DO && !iM(OO, DO)) return OO;
          const [TO, SO, HO, IO, uO] = OO;
          return [TO, SO, HO - yM(OO, MO), MO ? 0 : IO, uO]
        };
        return {
          ...OO,
          sellLines: OO.sellLines.map(TO),
          goldenLines: fM(OO.goldenLines.map(TO))
        }
      }(OO, DO.kind, DO.all)) : "accept" === DO.action ? function(OO, DO) {
        var MO;
        const {
          needs: TO
        } = OO.orders[DO], SO = OO => {
          const [DO, MO, SO, HO, IO] = OO, uO = NM(TO, OO);
          return uO ? [DO, MO, SO, Math.min(SO, HO + uO[2]), IO] : OO
        };
        return {
          ...OO,
          tracked: null !== (MO = OO.tracked) && void 0 !== MO ? MO : DO,
          orders: OO.orders.map((OO => OO.slot === DO ? {
            ...OO,
            accepted: !0
          } : OO)),
          sellLines: OO.sellLines.map(SO),
          goldenLines: OO.goldenLines.map(SO)
        }
      }(OO, DO.slot) : "track" === DO.action ? {
        ...OO,
        tracked: DO.slot
      } : lM(function(OO, DO) {
        const {
          needs: MO
        } = OO.orders[DO], TO = OO => {
          const [DO, TO, SO, HO, IO] = OO, uO = NM(MO, OO);
          return uO ? [DO, TO, SO - uO[2], HO - uO[2], IO] : OO
        };
        return {
          ...OO,
          sellLines: OO.sellLines.map(TO),
          goldenLines: fM(OO.goldenLines.map(TO)),
          delivering: [...OO.delivering, DO]
        }
      }(OO, DO.slot))
    }

    function fM(OO) {
      return OO.filter((OO => {
        let [, , DO] = OO;
        return DO > 0
      }))
    }

    function NM(OO, DO) {
      let [MO, TO] = DO;
      return OO.find((OO => {
        let [DO, SO] = OO;
        return DO === MO && SO === TO
      }))
    }

    function lM(OO) {
      const DO = (DO, MO) => {
          const TO = (null === MO ? OO.sellLines : OO.goldenLines).find((OO => {
            let [MO] = OO;
            return MO === DO
          }));
          return TO ? TO[2] : 0
        },
        MO = OO.orders.map((MO => {
          if (OO.delivering.includes(MO.slot)) return MO;
          const TO = MO.needs.map((OO => {
            let [MO, TO, SO] = OO;
            return [MO, TO, SO, DO(MO, TO)]
          }));
          return {
            ...MO,
            needs: TO,
            ready: jM(TO)
          }
        }));
      return {
        ...OO,
        orders: MO
      }
    }

    function dM(OO) {
      let [, , , DO, MO] = OO;
      return [...DO, ...MO].reduce(((OO, DO) => {
        let [, , MO] = DO;
        return OO + MO
      }), 0)
    }
    const qM = "greenvilleFarmBoardView",
      hM = "greenvilleFarmTrackerView",
      rM = {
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
        line: RM
      };
    class cM extends XD {
      constructor(OO, DO, MO, TO) {
        super(rM, OO, MO), this.publishTracker = DO, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = RM, this.selectTab = OO => {
          this.tab = OO, this.set(this.getBoardView())
        }, this.selectOrder = OO => {
          this.selectedOrder = OO, this.set(this.getBoardView())
        }, this.selectProduce = OO => {
          this.selectedProduce = OO, this.set(this.getBoardView())
        }, this.accept = OO => {
          this.getView().orders[OO].accepted || this.queue({
            action: "accept",
            slot: OO
          })
        }, this.track = OO => {
          const DO = this.getView();
          DO.tracked !== OO && DO.orders[OO].accepted && this.queue({
            action: "track",
            slot: OO
          })
        }, this.deliver = OO => {
          const DO = this.getView(),
            MO = DO.orders[OO];
          MO.accepted && MO.ready && !DO.delivering.includes(OO) && this.queue({
            action: "deliver",
            slot: OO
          })
        }, this.sell = (OO, DO) => {
          this.queueSale({
            item: OO,
            golden: DO
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new PD(((OO, DO) => {
          TO(function(OO, DO) {
            return "sell" !== OO.action ? {
              farmAction: OO.action,
              farmSlot: OO.slot,
              greenvilleFarmRequestId: DO
            } : OO.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: DO
            } : null === OO.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: DO
            } : {
              farmAction: OO.kind.golden ? "sellGolden" : "sell",
              farmSellItem: OO.kind.item,
              greenvilleFarmRequestId: DO
            }
          }(OO, DO))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      iL(OO) {
        if ("open" === OO[0]) {
          const MO = OO[7],
            TO = null === MO ? null : this.commands.takeAnswer(MO),
            SO = !this.getView().open;
          if (null !== MO && SO) return;
          const HO = this.board;
          if (this.board = OO, SO) this.onReopened();
          else if (null !== TO) {
            var DO;
            this.line = null !== (DO = function(OO, DO, MO) {
              const TO = MO[6] - DO[6];
              if (TO <= 0) return null;
              if ("deliver" === OO.action) return {
                kind: "delivered",
                nameKey: DO[1][OO.slot][1],
                gold: TO
              };
              const SO = dM(DO) - dM(MO);
              return "sell" === OO.action && SO > 0 ? {
                kind: "sold",
                count: SO,
                gold: TO
              } : null
            }(TO, HO, OO)) && void 0 !== DO ? DO : this.line
          }
          this.show(this.settleView())
        } else "close" === OO[0] ? this.close() : (this.tracker = null === OO[1] ? null : eM(OO[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = RM;
        const OO = this.toView(this.board).orders.find((OO => OO.accepted && OO.ready));
        OO && (this.tab = "orders", this.selectedOrder = OO.slot)
      }
      queueSale(OO, DO) {
        const {
          sellLines: MO,
          goldenLines: TO
        } = this.getView();
        [...MO, ...TO].some((MO => yM(MO, DO) > 0 && (null === OO || iM(MO, OO)))) && this.queue({
          action: "sell",
          kind: OO,
          all: DO
        })
      }
      toView(OO) {
        let [, DO, MO, TO, SO, HO] = OO;
        return {
          open: !0,
          orders: DO.map(eM),
          tracked: MO,
          sellLines: TO,
          goldenLines: SO,
          level: HO,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let OO = this.toView(this.board);
        for (const DO of this.commands.getPending()) OO = WM(OO, DO);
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
        var DO, MO;
        const TO = this.selectedProduce;
        if (TO && YM(OO, TO)) return TO;
        if (TO) return {
          item: TO.item,
          golden: !1
        };
        const [SO, HO] = null !== (DO = null !== (MO = OO.goldenLines[0]) && void 0 !== MO ? MO : OO.sellLines.find((OO => {
          let [, , DO] = OO;
          return DO > 0
        }))) && void 0 !== DO ? DO : OO.sellLines[0];
        return {
          item: SO,
          golden: null !== HO
        }
      }
      queue(OO) {
        this.commands.push(OO), this.set(this.getBoardView())
      }
    }
    var JM = MO(1955);

    function BM() {
      const OO = (0, SO.useRef)(null);
      return (0, JM.b)(OO), (0, ZO.jsx)("span", {
        ref: OO,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function mM(OO) {
      let {
        item: DO,
        golden: MO
      } = OO;
      return (0, ZO.jsx)("span", {
        className: EO()("GreenvilleFarmProduce", {
          Golden: MO
        }),
        children: (0, ZO.jsx)(eD, {
          item: DO
        })
      })
    }

    function FM(OO) {
      let {
        item: DO,
        goldenNameKey: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)();
      return null !== MO ? (0, ZO.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: TO(MO)
      }) : (0, ZO.jsx)(jD, {
        item: DO
      })
    }
    const tM = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function oM(OO, DO) {
      return OO.accepted ? OO.ready ? "Ready" : DO ? "Tracking" : "Accepted" : "New"
    }

    function vM(OO) {
      return OO.needs.some((OO => {
        let [, DO] = OO;
        return null !== DO
      }))
    }

    function VM(OO) {
      let {
        order: DO
      } = OO;
      const [MO, TO] = DO.needs[0];
      return (0, ZO.jsx)(mM, {
        item: MO,
        golden: null !== TO
      })
    }

    function bM(OO) {
      let {
        state: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)();
      return (0, ZO.jsx)("span", {
        className: EO()("GreenvilleBoardBadge GreenvilleFarmState", DO),
        children: MO(tM[DO])
      })
    }

    function GM(OO) {
      let {
        needs: DO
      } = OO;
      return (0, ZO.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: DO.map((OO => {
          let [DO, MO, TO, SO] = OO;
          const HO = SO >= TO;
          return (0, ZO.jsxs)("span", {
            className: EO()("GreenvilleFarmNeed", {
              Met: HO,
              Golden: null !== MO
            }),
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, ZO.jsx)(mM, {
                item: DO,
                golden: null !== MO
              })
            }), (0, ZO.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, ZO.jsx)(FM, {
                item: DO,
                goldenNameKey: MO
              })
            }), (0, ZO.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [HO && "\u2713 ", Math.min(SO, TO), "/", TO]
            })]
          }, `${DO}|${MO}`)
        }))
      })
    }

    function nM(OO) {
      let {
        order: DO,
        inTile: MO = !1
      } = OO;
      const {
        t: TO
      } = (0, WO.E)();
      return (0, ZO.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, ZO.jsx)(MM, {
          amount: DO.gold,
          inTile: MO
        }), (0, ZO.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: TO("greenvilleGame:boardExpGain", {
            exp: DO.exp
          })
        })]
      })
    }

    function OT(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), SO = DO.orders[DO.selectedOrder], {
        slot: HO,
        nameKey: IO,
        needs: uO,
        accepted: kO,
        ready: aO
      } = SO, QO = HO === DO.tracked, LO = HM(HO, kO, MO.accept), gO = uO.reduce(((OO, DO) => {
        let [, , MO, TO] = DO;
        return OO + Math.max(0, MO - TO)
      }), 0);
      return (0, ZO.jsxs)(fD, {
        icon: (0, ZO.jsx)(VM, {
          order: SO
        }),
        name: TO(IO),
        badges: (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)(bM, {
            state: oM(SO, QO)
          }), vM(SO) && (0, ZO.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: TO("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, ZO.jsx)(GM, {
          needs: uO
        }), (0, ZO.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:farmBoardReward")
            }), (0, ZO.jsx)("dd", {
              children: (0, ZO.jsx)(nM, {
                order: SO
              })
            })]
          })
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!kO && (0, ZO.jsx)(KD.f, {
            onClick: LO,
            children: TO("greenvilleGame:farmOrderAccept")
          }), kO && QO && (0, ZO.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, ZO.jsx)(ZD.b, {
              name: "crosshairs"
            }), TO("greenvilleGame:farmOrderTracking")]
          }), kO && !QO && (0, ZO.jsx)(KD.X, {
            onClick: () => {
              MO.track(HO)
            },
            children: TO("greenvilleGame:farmOrderTrack")
          }), kO && (0, ZO.jsx)(KD.m, {
            disabled: !aO,
            loading: DO.delivering.includes(HO),
            onClick: () => {
              MO.deliver(HO)
            },
            children: TO("greenvilleGame:farmOrderDeliver")
          }), kO && !aO && (0, ZO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: TO("greenvilleGame:farmBoardMissing", {
              count: gO
            })
          })]
        })]
      })
    }

    function DT(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)();
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(YD, {
          roomy: !0,
          children: DO.orders.map((OO => (0, ZO.jsxs)(WD, {
            icon: (0, ZO.jsx)(VM, {
              order: OO
            }),
            name: TO(OO.nameKey),
            selected: OO.slot === DO.selectedOrder,
            className: EO()("GreenvilleFarmBasket", {
              WantsGolden: vM(OO)
            }),
            onSelect: () => {
              MO.selectOrder(OO.slot)
            },
            children: [(0, ZO.jsx)(bM, {
              state: oM(OO, OO.slot === DO.tracked)
            }), (0, ZO.jsx)(GM, {
              needs: OO.needs
            }), (0, ZO.jsx)(nM, {
              order: OO,
              inTile: !0
            })]
          }, OO.slot)))
        }), (0, ZO.jsx)(OT, {
          view: DO,
          controller: MO
        })]
      })
    }

    function MT(OO) {
      let {
        line: DO,
        selected: MO,
        onSelect: TO
      } = OO;
      const [SO, HO, IO, , uO] = DO, kO = null !== HO;
      return (0, ZO.jsxs)(WD, {
        icon: (0, ZO.jsx)(mM, {
          item: SO,
          golden: kO
        }),
        name: (0, ZO.jsx)(FM, {
          item: SO,
          goldenNameKey: HO
        }),
        selected: MO,
        className: EO()("GreenvilleFarmCrate", {
          Golden: kO,
          Empty: 0 === IO
        }),
        onSelect: TO,
        children: [kO && (0, ZO.jsx)(BM, {}), IO > 0 && (0, ZO.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", IO]
        }), (0, ZO.jsx)(MM, {
          amount: uO,
          inTile: !0
        })]
      })
    }

    function TT(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), SO = [...DO.sellLines, ...DO.goldenLines], HO = SO.some((OO => yM(OO, !1) > 0)), IO = SO.some((OO => yM(OO, !0) > 0));
      return (0, ZO.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, ZO.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: TO("greenvilleGame:farmBoardPrices")
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, ZO.jsx)(KD.f, {
            disabled: !HO,
            onClick: MO.sellSpare,
            children: TO("greenvilleGame:farmStallSellSurplus")
          }), (0, ZO.jsx)(KD.R, {
            disabled: !IO,
            onClick: MO.sellAll,
            children: TO("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function ST(OO) {
      let {
        line: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), [SO, HO, IO, uO, kO] = DO, aO = null !== HO, QO = yM(DO, !1);
      return (0, ZO.jsxs)(fD, {
        icon: (0, ZO.jsx)(mM, {
          item: SO,
          golden: aO
        }),
        name: (0, ZO.jsx)(FM, {
          item: SO,
          goldenNameKey: HO
        }),
        badges: aO && (0, ZO.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: TO("greenvilleGame:farmBoardGolden")
        }),
        children: [aO && (0, ZO.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: TO("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, ZO.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:boardYouHave")
            }), (0, ZO.jsx)("dd", {
              children: IO
            })]
          }), uO > 0 && (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:farmBoardKept")
            }), (0, ZO.jsx)("dd", {
              children: uO
            })]
          }), (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:farmBoardSpare")
            }), (0, ZO.jsx)("dd", {
              children: QO
            })]
          }), (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: TO("greenvilleGame:farmBoardPriceEach")
            }), (0, ZO.jsx)("dd", {
              children: (0, ZO.jsx)(MM, {
                amount: kO
              })
            })]
          })]
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [QO > 0 && (0, ZO.jsx)(KD.m, {
            onClick: () => {
              MO.sell(SO, aO)
            },
            children: TO("greenvilleGame:farmBoardSell", {
              count: QO
            })
          }), 0 === IO && (0, ZO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: TO("greenvilleGame:farmStallNothing")
          }), IO > 0 && 0 === QO && (0, ZO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: TO("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function HT(OO) {
      let {
        view: DO,
        produce: MO,
        controller: TO
      } = OO;
      const {
        t: SO
      } = (0, WO.E)(), HO = OO => {
        const [DO, SO] = OO;
        return (0, ZO.jsx)(MT, {
          line: OO,
          selected: iM(OO, MO),
          onSelect: () => {
            TO.selectProduce({
              item: DO,
              golden: null !== SO
            })
          }
        }, `${DO}|${null!==SO}`)
      };
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsxs)(YD, {
          children: [(0, ZO.jsx)(TT, {
            view: DO,
            controller: TO
          }), DO.goldenLines.length > 0 && (0, ZO.jsxs)(ZO.Fragment, {
            children: [(0, ZO.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: SO("greenvilleGame:farmBoardGoldenCrops")
            }), DO.goldenLines.map(HO), (0, ZO.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), DO.sellLines.map(HO)]
        }), (0, ZO.jsx)(ST, {
          line: YM(DO, MO),
          controller: TO
        })]
      })
    }

    function IT(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, pO.g)(qM, DO.getView()),
        {
          t: TO
        } = (0, WO.E)(),
        SO = function(OO) {
          const {
            t: DO
          } = (0, WO.E)();
          return "delivered" === OO.kind ? DO("greenvilleGame:tillieDelivered", {
            order: DO(OO.nameKey),
            gold: OO.gold
          }) : "sold" === OO.kind ? DO("greenvilleGame:tillieSold", {
            count: OO.count,
            gold: OO.gold
          }) : DO("greenvilleGame:tillieGreet")
        }(MO.line),
        HO = MO.selectedProduce;
      if (null === HO) return null;
      const IO = function(OO) {
        return OO.orders.filter((OO => OO.accepted && OO.ready)).length
      }(MO);
      return (0, ZO.jsxs)(yD, {
        open: MO.open,
        onDismiss: DO.dismiss,
        title: TO("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, ZO.jsx)(SM, {
          children: (0, ZO.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: TO("greenvilleGame:farmBoardLevel", {
              level: MO.level
            })
          })
        }),
        tabs: (0, ZO.jsx)(iD, {
          tabs: [{
            id: "orders",
            label: TO("greenvilleGame:farmBoardOrdersTab"),
            badge: IO > 0 && (0, ZO.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: TO("greenvilleGame:farmBoardReadyCount", {
                count: IO
              })
            })
          }, {
            id: "stall",
            label: TO("greenvilleGame:farmBoardStallTab")
          }],
          selected: MO.tab,
          onSelect: DO.selectTab
        }),
        status: {
          speaker: TO("greenvilleGame:farmTillieName"),
          line: SO
        },
        children: ["orders" === MO.tab && (0, ZO.jsx)(DT, {
          view: MO,
          controller: DO
        }), "stall" === MO.tab && (0, ZO.jsx)(HT, {
          view: MO,
          produce: HO,
          controller: DO
        })]
      })
    }
    var uT = MO(66599);

    function kT(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(hM, null);
      const {
        t: MO
      } = (0, WO.E)(), TO = DO.getTracker();
      return null === TO ? null : (0, ZO.jsxs)(MD.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, ZO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: MO(TO.nameKey)
        }), (0, ZO.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: TO.needs.map((OO => {
            let [DO, TO, SO, HO] = OO;
            return (0, ZO.jsxs)("li", {
              className: EO()("GreenvilleTrackerRow", {
                Done: HO >= SO,
                Golden: null !== TO
              }),
              children: [(0, ZO.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ZO.jsx)(xO.e, {
                  itemName: DO,
                  amount: 0
                })
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === TO ? (0, uT.f)(MO, DO) : MO(TO)
              }), (0, ZO.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(HO, SO), "/", SO]
              })]
            }, `${DO}|${TO}`)
          }))
        }), TO.ready && (0, ZO.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: MO("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const aT = "greenvillePlaceView",
      QT = "greenvilleMoodView";
    class LT {
      constructor(OO, DO) {
        this.publishPlace = OO, this.publishMood = DO, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      iL(OO) {
        const DO = performance.now();
        switch (OO[0]) {
          case "hudMood": {
            const [, MO, TO, SO, HO, IO, uO] = OO;
            return this.mood = {
              energy: MO,
              earningsPercent: TO,
              breakEvenEnergy: SO,
              restedEndsAt: HO > 0 ? DO + HO : 0,
              adBoosted: IO,
              luckPercent: uO
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [DO, MO, TO] = OO;
            this.place = {
              kind: DO,
              place: MO,
              levels: TO
            };
            break
          }
          case "hudJob": {
            const [DO, MO, TO, SO, HO, IO, uO, kO, aO] = OO;
            this.place = {
              kind: DO,
              place: MO,
              job: TO,
              level: SO,
              expInto: HO,
              expNeeded: IO,
              status: null === uO ? null : gT(uO),
              next: null === kO ? null : {
                item: kO[0],
                nameKey: kO[1],
                level: kO[2]
              },
              stats: aO.map((OO => {
                let [DO, MO, TO, SO] = OO;
                return {
                  stat: DO,
                  value: MO,
                  max: TO,
                  boosted: SO
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [MO, TO, SO, HO, IO, uO, kO, aO, QO] = OO;
            this.place = {
              kind: MO,
              houseName: TO,
              ownerName: SO,
              isOwner: HO,
              visitorsAllowed: IO,
              pvp: uO,
              parkour: kO,
              runStartedAt: aO < 0 ? null : this.getRunStart(DO - aO),
              bestTimes: QO.map((OO => {
                let [DO, MO] = OO;
                return {
                  playerName: DO,
                  seconds: MO
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [DO, MO, TO] = OO;
            this.place = {
              kind: DO,
              eliminations: MO,
              wins: TO
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(OO) {
        var DO;
        const MO = "hudHome" === (null === (DO = this.place) || void 0 === DO ? void 0 : DO.kind) ? this.place.runStartedAt : null;
        return null !== MO && Math.abs(MO - OO) < 500 ? MO : OO
      }
    }

    function gT(OO) {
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
    var zT = MO(6329),
      ET = MO(1407),
      PT = MO(1109),
      xT = MO(6643),
      XT = MO(1548),
      pT = MO(861);
    const wT = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"c":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      CT = pT.g.UL,
      ZT = 1e3 * CT,
      KT = CT,
      UT = KT + 2 * CT,
      sT = 4 * UT + KT;

    function AT(OO, DO, MO) {
      return DO >= OO.x0 && DO <= OO.x1 && MO >= OO.z0 && MO <= OO.z1
    }
    const RT = wT.c,
      jT = Object.fromEntries(Object.entries(wT.b).map((OO => {
        let [DO, {
          name: MO
        }] = OO;
        return [DO, MO]
      })));

    function eT(OO, DO) {
      return [ZT + KT + OO * UT, ZT + KT + DO * UT]
    }

    function yT() {
      const OO = [];
      RT.forEach(((DO, MO) => {
        DO.forEach(((DO, TO) => {
          if ("residential" !== DO.kind) return;
          const [SO, HO] = eT(TO, MO);
          for (const [MO, IO, uO] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) OO.push({
            chunk: [SO / CT + MO, 0, HO / CT + IO],
            facing: uO,
            neighbourhood: DO.name
          })
        }))
      }));
      const DO = ZT + sT / 2,
        MO = OO => {
          let {
            chunk: MO
          } = OO;
          return Math.hypot(MO[0] * CT + CT / 2 - DO, MO[2] * CT + CT / 2 - DO)
        };
      return OO.sort(((OO, DO) => MO(OO) - MO(DO)))
    }
    const iT = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      YT = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function WT(OO, DO) {
      switch (DO) {
        case "quarry":
          return jT.quarry;
        case "demolitionYard":
          return jT.industry;
        case "marketStreet":
          return jT.market;
        case "farm":
          return jT.farm;
        case "lumberMill":
          return jT.lumberMill;
        case "supermarket":
          return OO("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return OO(`greenvilleGame:${DO}`)
      }
    }

    function fT(OO) {
      let {
        controller: DO,
        children: MO
      } = OO;
      (0, pO.g)(aT, null);
      const [TO, HO] = (0, SO.useState)(null), [IO, uO] = (0, SO.useState)(null);
      (0, zT.r)(IO, ".RightElements"),
      function(OO) {
        const DO = (0, xT.i)(PO.o),
          MO = (0, PT.r)(ET.y);
        (0, SO.useLayoutEffect)((() => {
          if (!OO || null === DO || !MO) return;
          const TO = new ResizeObserver((() => {
            OO.style.setProperty("--greenville-top-bar-below", `${Math.ceil(DO-OO.getBoundingClientRect().top)}px`)
          }));
          return TO.observe(OO, {
            box: "border-box"
          }), () => {
            TO.disconnect(), OO.style.removeProperty("--greenville-top-bar-below")
          }
        }), [OO, DO, MO])
      }(TO);
      const kO = DO.getPlace(),
        aO = "hudTown" === (null === kO || void 0 === kO ? void 0 : kO.kind) ? kO : null;
      return (0, ZO.jsx)(PO.h, {
        placement: "topRight",
        children: (0, ZO.jsx)("div", {
          ref: HO,
          className: "GreenvilleHudColumn",
          children: (0, ZO.jsxs)("div", {
            ref: uO,
            className: "GreenvilleHudColumnStack",
            children: [MO, aO && (0, ZO.jsx)(lT, {
              levels: aO.levels
            }), "hudJob" === (null === kO || void 0 === kO ? void 0 : kO.kind) && (0, ZO.jsx)(dT, {
              job: kO
            }), "hudHome" === (null === kO || void 0 === kO ? void 0 : kO.kind) && kO.bestTimes.length > 0 && (0, ZO.jsx)(qT, {
              home: kO
            }), "hudSpleef" === (null === kO || void 0 === kO ? void 0 : kO.kind) && (0, ZO.jsx)(MD.b, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, ZO.jsx)(NT, {
                rows: [
                  ["greenvilleGame:spleefEliminations", kO.eliminations],
                  ["greenvilleGame:spleefWins", kO.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function NT(OO) {
      let {
        rows: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)();
      return (0, ZO.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: DO.map((OO => {
          let [DO, TO] = OO;
          return (0, ZO.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: MO(DO)
            }), (0, ZO.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, OD.f)(TO)
            })]
          }, DO)
        }))
      })
    }

    function lT(OO) {
      let {
        levels: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)();
      return (0, ZO.jsxs)(MD.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, ZO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: MO("greenvilleGame:jobs")
        }), (0, ZO.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: TO.map(((OO, TO) => {
            const SO = DO[TO],
              HO = MO(`greenvilleGame:${OO}`);
            return (0, ZO.jsxs)("li", {
              className: EO()("GreenvilleJobsStripJob", {
                Max: SO >= 50
              }),
              "aria-label": MO("greenvilleGame:jobLevel", {
                job: HO,
                level: SO
              }),
              children: [(0, ZO.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, ZO.jsx)(xO.e, {
                  itemName: iT[OO],
                  amount: 0
                })
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: HO
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: MO("greenvilleGame:levelShort", {
                  level: SO
                })
              })]
            }, OO)
          }))
        })]
      })
    }

    function dT(OO) {
      let {
        job: {
          stats: DO,
          next: MO
        }
      } = OO;
      const {
        t: TO
      } = (0, WO.E)();
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [DO.length > 0 && (0, ZO.jsx)(MD.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, ZO.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: DO.map((OO => {
              let {
                stat: DO,
                value: MO,
                max: SO,
                boosted: HO
              } = OO;
              return (0, ZO.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, ZO.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: TO(YT[DO])
                }), (0, ZO.jsxs)("span", {
                  className: EO()("GreenvilleTrackerValue", {
                    Boosted: HO
                  }),
                  children: [(0, OD.f)(MO), null !== SO && `/${(0,OD.f)(SO)}`]
                })]
              }, DO)
            }))
          })
        }), null !== MO && (0, ZO.jsxs)(MD.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, ZO.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: TO("greenvilleGame:nextUnlock")
          }), (0, ZO.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, ZO.jsx)(xO.e, {
                itemName: MO.item,
                amount: 0
              })
            }), (0, ZO.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, ZO.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: TO(MO.nameKey)
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: TO("greenvilleGame:unlockAtLevel", {
                  level: MO.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function qT(OO) {
      let {
        home: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, WO.E)(), SO = (0, DM.i)("hiddenPlayerNames");
      return (0, ZO.jsxs)(MD.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, ZO.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, ZO.jsx)(ZD.b, {
            name: "trophy"
          }), MO("greenvilleGame:parkourBestTimes")]
        }), (0, ZO.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: DO.bestTimes.slice(0, 3).map(((OO, DO) => {
            let {
              playerName: HO,
              seconds: IO
            } = OO;
            return (0, ZO.jsxs)("li", {
              className: EO()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === DO
              }),
              children: [(0, ZO.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: DO + 1
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, XT.h)(HO, SO)
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: MO("greenvilleGame:parkourTime", {
                  seconds: IO.toLocaleString(TO.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${DO}|${HO}`)
          }))
        })]
      })
    }
    const hT = "greenvilleLevelUpsView";
    class rT {
      constructor(OO) {
        this.publishReveals = OO, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = OO => {
          var DO, MO;
          this.dispose(), this.heldAfterToken = null !== (DO = null === (MO = this.reveals[0]) || void 0 === MO ? void 0 : MO.token) && void 0 !== DO ? DO : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), OO)
        }, this.celebrate = (OO, DO) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: OO,
            gold: DO,
            token: ++this.token
          }])
        }, this.revealed = OO => {
          this.setReveals(this.reveals.filter((DO => DO.token !== OO)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((OO => OO.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      iL(OO) {
        const [DO, MO, TO] = OO;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: DO,
          level: MO,
          unlocks: TO.map((OO => {
            let [DO, MO, TO] = OO;
            return {
              item: DO,
              nameKey: MO,
              level: TO
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(OO) {
        this.reveals = OO, this.publishReveals(this.getReveals())
      }
    }
    const cT = [{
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
      JT = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      BT = Array.from({
        length: 16
      }, ((OO, DO) => ({
        "--angle": 360 * DO / 16 + DO % 3 * 7 + "deg",
        "--distance": 5 + DO % 4 * 1.2 + "rem",
        "--delay": DO % 5 * 30 + "ms"
      })));

    function mT(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(hT, null);
      const MO = DO.getReveals();
      return 0 === MO.length ? null : (0, yO.createPortal)((0, ZO.jsx)(FT, {
        reveal: MO[0],
        onDone: DO.revealed
      }, MO[0].token), document.body)
    }

    function FT(OO) {
      let {
        reveal: DO,
        onDone: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), HO = (0, SO.useRef)(null), IO = "levelUp" === DO.kind ? DO.unlocks : [], uO = 0 === IO.length ? 2600 : 4200;
      return (0, SO.useLayoutEffect)((() => {
        const OO = document.querySelector(".GreenvilleTopBar");
        OO && HO.current.style.setProperty("--top-bar-bottom", `${OO.getBoundingClientRect().bottom}px`)
      }), []), (0, SO.useEffect)((() => {
        const OO = HO.current.animate(cT, {
          duration: uO,
          fill: "both"
        });
        return OO.onfinish = () => {
          MO(DO.token)
        }, () => {
          OO.onfinish = null, OO.cancel()
        }
      }), [DO, uO, MO]), (0, ZO.jsxs)("div", {
        ref: HO,
        className: EO()("GreenvilleLevelUpReveal", {
          Plain: 0 === IO.length
        }),
        style: {
          "--reveal-ms": `${uO}ms`,
          "--unlock-count": IO.length
        },
        role: "status",
        children: [IO.length > 0 && (0, ZO.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, ZO.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, ZO.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, ZO.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, ZO.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: BT.map(((OO, DO) => (0, ZO.jsx)("span", {
                style: OO
              }, DO)))
            }), (0, ZO.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: IO.map((OO => (0, ZO.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, ZO.jsx)(xO.e, {
                  itemName: OO.item,
                  amount: 0
                })
              }, `${OO.level}|${OO.nameKey}`)))
            })]
          })
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === DO.kind && (0, ZO.jsx)(tT, {
            levelUp: DO
          }), "celebration" === DO.kind && (0, ZO.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: TO(JT[DO.celebration], {
              gold: (0, OD.f)(DO.gold)
            })
          })]
        })]
      })
    }

    function tT(OO) {
      let {
        levelUp: {
          job: DO,
          level: MO,
          unlocks: TO
        }
      } = OO;
      const {
        t: SO
      } = (0, WO.E)(), HO = SO(`greenvilleGame:${DO}`);
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [TO.length > 0 && (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: SO("greenvilleGame:levelUpUnlockHeading", {
              job: HO,
              level: 1 === TO.length ? TO[0].level : MO
            })
          }), (0, ZO.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: TO.map((OO => (0, ZO.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: SO(OO.nameKey)
            }, `${OO.level}|${OO.nameKey}`)))
          })]
        }), 0 === TO.length && (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: SO("greenvilleGame:levelUpHeading")
          }), (0, ZO.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: SO("greenvilleGame:jobLevel", {
              job: HO,
              level: MO
            })
          })]
        })]
      })
    }
    const oT = "greenvilleMarketView";

    function vT(OO) {
      return OO.map((OO => {
        let [DO, MO, TO, SO, HO, IO] = OO;
        return {
          key: `${DO}|${MO}|${TO}|${SO}|${HO}`,
          icon: DO,
          target: [MO, TO, SO],
          item: HO,
          label: IO
        }
      }))
    }

    function VT(OO, DO) {
      return DO > 0 ? OO + DO : 0
    }
    class bT {
      constructor(OO) {
        this.kL = OO, this.view = null
      }
      getView() {
        return this.view
      }
      iL(OO) {
        const DO = performance.now();
        switch (OO[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [MO, TO, SO, HO, IO, uO] = OO;
            this.view = {
              job: {
                kind: MO,
                goods: TO,
                shelves: HO,
                speedyEndsAt: VT(DO, IO),
                onTimeEndsAt: VT(DO, uO)
              },
              waypoints: vT(SO)
            };
            break
          }
          case "marketStock": {
            const [MO, TO, SO, HO, IO] = OO;
            this.view = {
              job: {
                kind: MO,
                goods: TO,
                shelves: [],
                speedyEndsAt: VT(DO, HO),
                onTimeEndsAt: VT(DO, IO)
              },
              waypoints: vT(SO)
            };
            break
          }
          case "marketDeliver": {
            const [MO, TO, SO, HO, IO, uO] = OO;
            this.view = {
              job: {
                kind: MO,
                parcelsLeft: TO,
                delivered: SO,
                gold: HO,
                endsAt: DO + uO
              },
              waypoints: vT(IO)
            };
            break
          }
        }
        this.kL(this.view)
      }
    }
    var GT = MO(42081);
    const nT = [{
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

    function OS(OO) {
      var DO;
      let {
        controller: MO
      } = OO;
      (0, pO.g)(oT, null);
      const TO = null === (DO = MO.getView()) || void 0 === DO ? void 0 : DO.job;
      return "marketDeliver" !== (null === TO || void 0 === TO ? void 0 : TO.kind) ? null : (0, ZO.jsx)(PO.h, {
        placement: "topCentre",
        children: (0, ZO.jsx)(DS, {
          endsAt: TO.endsAt,
          delivered: TO.delivered
        })
      })
    }

    function DS(OO) {
      let {
        endsAt: DO,
        delivered: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), HO = (0, GT.i)(DO), IO = (0, SO.useRef)(null), uO = (0, SO.useRef)(null), kO = (0, SO.useRef)({
        endsAt: DO,
        delivered: MO
      }), [aO, LO] = (0, SO.useState)(null);
      return (0, SO.useLayoutEffect)((() => {
        const OO = MO > kO.current.delivered ? Math.round((DO - kO.current.endsAt) / 1e3) : 0;
        var TO;
        (kO.current = {
          endsAt: DO,
          delivered: MO
        }, OO <= 0) || (LO((DO => {
          var MO;
          return {
            seconds: OO,
            token: (null !== (MO = null === DO || void 0 === DO ? void 0 : DO.token) && void 0 !== MO ? MO : 0) + 1
          }
        })), (0, QO.c)() || (null === (TO = uO.current) || void 0 === TO || TO.cancel(), uO.current = IO.current.animate(nT, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [DO, MO]), (0, SO.useEffect)((() => () => {
        var OO;
        null === (OO = uO.current) || void 0 === OO || OO.cancel()
      }), []), (0, ZO.jsxs)("div", {
        className: EO()("GreenvilleMarketCountdown Market", {
          Urgent: HO < 10
        }),
        role: "timer",
        children: [(0, ZO.jsx)("div", {
          ref: IO,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, GT.d)(HO)
        }), null !== aO && (0, ZO.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            LO(null)
          },
          children: TO("greenvilleGame:marketCountdownAdded", {
            seconds: aO.seconds
          })
        }, aO.token)]
      })
    }

    function MS(OO) {
      var DO;
      let {
        controller: MO
      } = OO;
      (0, pO.g)(oT, null);
      const TO = null === (DO = MO.getView()) || void 0 === DO ? void 0 : DO.job;
      return TO ? (0, ZO.jsxs)(MD.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === TO.kind && (0, ZO.jsx)(HS, {
          shift: TO
        }), "marketDeliver" !== TO.kind && (0, ZO.jsx)(TS, {
          task: TO
        })]
      }) : null
    }

    function TS(OO) {
      let {
        task: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)(), TO = "marketPick" === DO.kind && DO.goods.every((OO => {
        let [, DO] = OO;
        return 0 === DO
      }));
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: MO("marketPick" === DO.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, ZO.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: DO.goods.map((OO => {
            let [DO, TO, SO] = OO;
            return (0, ZO.jsxs)("li", {
              className: EO()("GreenvilleTrackerRow", {
                Done: 0 === TO
              }),
              children: [(0, ZO.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ZO.jsx)(xO.e, {
                  itemName: DO,
                  amount: 0
                })
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, uT.f)(MO, DO)
              }), (0, ZO.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [SO - TO, "/", SO]
              })]
            }, DO)
          }))
        }), TO && (0, ZO.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: MO("greenvilleGame:marketPanelReturn")
        }), (0, ZO.jsx)(SS, {
          speedyEndsAt: DO.speedyEndsAt,
          onTimeEndsAt: DO.onTimeEndsAt
        })]
      })
    }

    function SS(OO) {
      let {
        speedyEndsAt: DO,
        onTimeEndsAt: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), SO = (0, GT.i)(DO), HO = (0, GT.i)(MO);
      return SO > 0 ? (0, ZO.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: TO("greenvilleGame:marketPanelSpeedy", {
          seconds: SO
        })
      }) : HO > 0 ? (0, ZO.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: TO("greenvilleGame:marketPanelOnTime", {
          seconds: HO
        })
      }) : null
    }

    function HS(OO) {
      let {
        shift: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)();
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: MO("greenvilleGame:marketPanelDeliveries")
        }), (0, ZO.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, ZO.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: MO("greenvilleGame:marketPanelParcels")
            }), (0, ZO.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: DO.parcelsLeft
            })]
          }), (0, ZO.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: MO("greenvilleGame:marketPanelDelivered")
            }), (0, ZO.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: DO.delivered
            })]
          }), (0, ZO.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: MO("greenvilleGame:marketPanelEarned")
            }), (0, ZO.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, ZO.jsx)(xO.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, ZO.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, OD.f)(DO.gold)
            })]
          })]
        }), 0 === DO.parcelsLeft && (0, ZO.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: MO("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var IS = MO(66441);
    const uS = [1, .8, .2],
      kS = .02,
      aS = [];
    class QS {
      constructor(OO, DO) {
        this.api = OO, this.market = DO, this.shelves = aS, this.goods = new Map
      }
      frame() {
        var OO;
        const DO = null === (OO = this.market.getView()) || void 0 === OO ? void 0 : OO.job,
          MO = "marketPick" === (null === DO || void 0 === DO ? void 0 : DO.kind) ? DO.shelves : aS;
        if (MO !== this.shelves) {
          this.shelves = MO;
          for (const [OO, DO] of this.goods) {
            MO.some((DO => {
              let [MO] = DO;
              return MO === OO
            })) || (this.disposeMeshes(DO), this.goods.delete(OO))
          }
          for (const [OO, DO] of MO) this.goods.has(OO) || this.goods.set(OO, [this.buildMesh(DO, !1), this.buildMesh(DO, !0)])
        }
      }
      dispose() {
        for (const OO of this.goods.values()) this.disposeMeshes(OO);
        this.goods.clear(), this.shelves = aS
      }
      buildMesh(OO, DO) {
        const MO = [OO[0], OO[1], OO[2]],
          TO = [],
          SO = [];
        for (let HO = 0; HO < OO.length; HO += 6) {
          const IO = [OO[HO] - MO[0] - kS, OO[HO + 1] - MO[1] - kS, OO[HO + 2] - MO[2] - kS],
            uO = [OO[HO + 3] - MO[0] + kS, OO[HO + 4] - MO[1] + kS, OO[HO + 5] - MO[2] + kS],
            kO = [uO[0] - IO[0], uO[1] - IO[1], uO[2] - IO[2]],
            aO = [(IO[0] + uO[0]) / 2, (IO[1] + uO[1]) / 2, (IO[2] + uO[2]) / 2];
          DO ? (0, IS.c)(TO, SO, aO, kO, .06) : (0, IS.i)(TO, SO, aO, kO)
        }
        return this.api.createGameMesh({
          positions: TO,
          indices: SO
        }, {
          rgb: uS,
          alpha: DO ? .85 : .14
        }, MO)
      }
      disposeMeshes(OO) {
        for (const DO of OO) this.api.disposeGameMesh(DO)
      }
    }
    const LS = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      gS = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function zS(OO) {
      let {
        market: DO,
        markers: MO
      } = OO;
      (0, pO.g)(oT, null);
      const TO = DO.getView();
      if (null === TO || void 0 === TO || !TO.waypoints.length) return null;
      const {
        job: SO,
        waypoints: HO
      } = TO, IO = "marketDeliver" === SO.kind ? [] : SO.goods;
      return (0, ZO.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: HO.map((OO => {
          var DO, TO;
          return (0, ZO.jsx)(ES, {
            waypoint: OO,
            left: null !== (DO = null === (TO = IO.find((DO => {
              let [MO] = DO;
              return MO === OO.item
            }))) || void 0 === TO ? void 0 : TO[1]) && void 0 !== DO ? DO : null,
            bind: MO.waypoints.bindMarker(OO.key)
          }, OO.key)
        }))
      })
    }

    function ES(OO) {
      let {
        waypoint: {
          icon: DO,
          item: MO,
          label: TO
        },
        left: SO,
        bind: HO
      } = OO;
      return (0, ZO.jsxs)(PS, {
        bind: HO,
        look: gS[DO],
        label: TO,
        children: [null !== MO && (0, ZO.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, ZO.jsx)(xO.e, {
            itemName: MO,
            amount: 0
          })
        }), null !== SO && (0, ZO.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", SO]
        }), null === MO && (0, ZO.jsx)(ZD.b, {
          name: LS[DO]
        })]
      })
    }

    function PS(OO) {
      let {
        bind: DO,
        look: MO,
        label: TO,
        extra: SO,
        children: HO
      } = OO;
      return (0, ZO.jsxs)("div", {
        ref: DO,
        className: EO()("GreenvilleMarketWaypoint", {
          House: "house" === MO,
          Shelf: "shelf" === MO
        }),
        children: ["house" === MO && (0, ZO.jsx)(xS, {}), (0, ZO.jsx)(MD.b, {
          level: "plain" === MO ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: HO
        }), SO, (0, ZO.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== TO && (0, ZO.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: TO
          }), (0, ZO.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function xS() {
      const OO = (0, SO.useRef)(null);
      return (0, JM.b)(OO), (0, ZO.jsx)("span", {
        ref: OO,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const XS = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class pS {
      constructor(OO) {
        this.market = OO, this.waypoints = new aO.b(XS, "greenvilleGame:marketDistance")
      }
      frame(OO, DO) {
        this.waypoints.setRender(OO);
        const MO = this.market.getView();
        if (MO && this.waypoints.hasMarkers())
          for (const {
              key: TO,
              icon: SO,
              target: HO
            }
            of MO.waypoints) {
            const [OO, IO, uO] = HO;
            if (this.waypoints.update(TO, OO, IO + 1, uO, DO), "marketShelf" === SO && "marketPick" === MO.job.kind) {
              const MO = null !== DO && Math.hypot(OO - DO[0], uO - DO[2]) < 6;
              this.waypoints.toggleClass(TO, "Near", MO)
            }
          }
      }
    }
    const wS = "greenvilleMapView",
      CS = {
        open: !1
      };
    class ZS extends XD {
      constructor(OO, DO, MO) {
        super(CS, OO, DO), this.nav = MO, this.open = () => {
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
    var KS = MO(66852),
      US = MO(66865);
    const sS = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function AS(OO, DO) {
      return DO.map(((DO, MO) => {
        const TO = DO.lastIndexOf(" "),
          SO = DO.slice(TO + 1);
        let HO = sS[SO];
        return void 0 === HO && (console.warn(`Greenville street "${DO}" has no suffix abbreviation`), HO = SO), {
          axis: OO,
          line: MO,
          name: DO,
          shortName: DO.slice(0, TO),
          suffix: HO
        }
      }))
    }
    const RS = {
        eastWest: AS("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: AS("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      jS = {
        kind: "outside"
      };

    function eS(OO, DO, MO) {
      return 100 * (OO + 1) + DO + (MO ? 1 : 0)
    }

    function yS(OO, DO, MO, TO) {
      return {
        x0: ZT + OO,
        z0: ZT + DO,
        x1: ZT + OO + MO - 1,
        z1: ZT + DO + TO - 1
      }
    }
    let iS = null;

    function YS(OO, DO, MO, TO) {
      if (TO && "outside" !== TO.kind) {
        const {
          box: MO
        } = TO;
        if (!AT(MO, OO, DO) && AT({
            x0: MO.x0 - 2,
            z0: MO.z0 - 2,
            x1: MO.x1 + 2,
            z1: MO.z1 + 2
          }, OO, DO)) return TO
      }
      return function(OO, DO, MO) {
        const {
          eastWest: TO,
          northSouth: SO
        } = RS;
        switch (OO.kind) {
          case "outside":
            return jS;
          case "street": {
            const DO = OO.segment * UT + KT,
              MO = OO.line * UT;
            return {
              kind: "street",
              box: "eastWest" === OO.axis ? yS(DO, MO, UT - KT, KT) : yS(MO, DO, KT, UT - KT),
              street: RS[OO.axis][OO.line],
              block: 100 * (OO.segment + 1)
            }
          }
          case "junction": {
            const HO = yS(OO.column * UT, OO.row * UT, KT, KT),
              IO = [TO[OO.row], SO[OO.column]],
              uO = "street" === (null === MO || void 0 === MO ? void 0 : MO.kind) ? MO.street : "junction" === (null === MO || void 0 === MO ? void 0 : MO.kind) ? MO.along : null,
              kO = uO && IO.includes(uO) ? uO : Math.abs(Math.sin(DO)) > Math.abs(Math.cos(DO)) ? IO[0] : IO[1];
            return {
              kind: "junction",
              box: HO,
              along: kO,
              cross: kO === IO[0] ? IO[1] : IO[0]
            }
          }
          case "plot": {
            const DO = OO.column * UT + KT + OO.dx * KT,
              MO = OO.row * UT + KT + OO.dz * KT,
              SO = 0 === OO.dz;
            return {
              kind: "plot",
              box: yS(DO, MO, KT, KT),
              plotId: (HO = (ZT + DO) / KT, IO = (ZT + MO) / KT, iS || (iS = new Map(yT().map(((OO, DO) => {
                let {
                  chunk: MO
                } = OO;
                return [`${MO[0]},${MO[2]}`, DO + 1]
              })))), iS.get(`${HO},${IO}`)),
              number: eS(OO.column, 0 === OO.dx ? 30 : 70, SO),
              street: TO[SO ? OO.row : OO.row + 1],
              neighbourhood: OO.neighbourhood
            }
          }
          case "tile": {
            const {
              column: DO,
              row: MO,
              district: SO
            } = OO;
            return {
              kind: "tile",
              box: yS(DO * UT + KT, MO * UT + KT, UT - KT, UT - KT),
              district: SO,
              number: eS(DO, 50, !0),
              street: TO[MO]
            }
          }
        }
        var HO, IO
      }(function(OO, DO) {
        const MO = OO - ZT,
          TO = DO - ZT;
        if (MO < 0 || TO < 0 || MO >= sT || TO >= sT) return {
          kind: "outside"
        };
        const SO = Math.floor(MO / UT),
          HO = Math.floor(TO / UT),
          IO = MO - SO * UT - KT,
          uO = TO - HO * UT - KT;
        if (IO < 0 && uO < 0) return {
          kind: "junction",
          column: SO,
          row: HO
        };
        if (uO < 0) return {
          kind: "street",
          axis: "eastWest",
          line: HO,
          segment: SO
        };
        if (IO < 0) return {
          kind: "street",
          axis: "northSouth",
          line: SO,
          segment: HO
        };
        const kO = RT[HO][SO];
        return "residential" === kO.kind ? {
          kind: "plot",
          column: SO,
          row: HO,
          dx: Math.floor(IO / KT),
          dz: Math.floor(uO / KT),
          neighbourhood: kO.name
        } : {
          kind: "tile",
          column: SO,
          row: HO,
          district: kO.district
        }
      }(OO, DO), MO, TO)
    }

    function WS(OO) {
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
    const fS = pT.g.UL,
      NS = {
        origin: ZT,
        size: sT,
        wS: -2 * fS,
        CS: 4 * fS
      },
      lS = new Set(["quarry", "industry"]);
    const dS = {
        origin: 1562 * fS,
        size: 13 * fS,
        wS: 0,
        CS: 5 * fS
      },
      qS = MO.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var hS = MO(66878),
      rS = MO(66859),
      cS = MO(43007),
      JS = MO(42998),
      BS = MO(888);
    const mS = pT.g.UL;
    class FS {
      constructor(OO, DO, MO) {
        this.api = OO, this.map = DO, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(mS, mS), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Vg = !1, this.ids = new Uint16Array(mS * mS), this.tops = new Int32Array(mS * mS), this.edgeIds = new Uint16Array(mS), this.edgeTops = new Int32Array(mS), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = OO => {
          this.cancelIdle = null;
          let DO = !1;
          const MO = performance.now();
          let TO = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const SO of this.order) {
              if (!this.readVersions(SO)) continue;
              const HO = !OO.didTimeout && OO.timeRemaining() < 2;
              if (!TO && (HO || performance.now() - MO > 6)) {
                DO = !0;
                break
              }
              TO = !1, this.versions.set(this.current, SO * this.layers), this.paint(SO % this.columns, Math.floor(SO / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(DO ? 0 : 500)
        };
        const {
          origin: TO,
          size: SO,
          wS: HO,
          CS: IO
        } = DO.area;
        this.columns = SO / mS, this.lowestLayer = HO / mS, this.layers = (IO - HO) / mS, this.plots = new Set(MO.map((OO => {
          let {
            chunkX: DO,
            chunkZ: MO
          } = OO;
          return MO * this.columns + DO
        }))), this.heights = new Int32Array(SO * SO).fill(cS.d), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = SO, this.canvas.height = SO, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== MO.length ? (this.focusOn(TO + SO / 2, TO + SO / 2), Promise.all([(0, JS.c)(), this.drawBakedMap()]).then((OO => {
          let [DO] = OO;
          this.colours = {
            lookup: DO,
            drawn: DO.getDrawnIds()
          }
        }), (OO => {
          console.error("Greenville map: block colours failed to load", OO)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(OO) {
        this.host = OO, null === OO || void 0 === OO || OO.replaceChildren(this.canvas)
      }
      focusOn(OO, DO) {
        const {
          columns: MO
        } = this, {
          origin: TO
        } = this.map.area, SO = Math.min(MO - 1, Math.max(0, Math.floor((OO - TO) / mS))), HO = Math.min(MO - 1, Math.max(0, Math.floor((DO - TO) / mS)));
        SO === this.focus.column && HO === this.focus.row || (this.focus = {
          column: SO,
          row: HO
        }, this.order = [...this.plots].sort(((OO, DO) => Math.hypot(OO % MO - SO, Math.floor(OO / MO) - HO) - Math.hypot(DO % MO - SO, Math.floor(DO / MO) - HO))))
      }
      forget(OO, DO) {
        const MO = DO * this.columns + OO;
        this.stale[MO] = 1, this.versions.fill(NaN, MO * this.layers, (MO + 1) * this.layers)
      }
      dispose() {
        var OO, DO;
        null !== this.timer && clearTimeout(this.timer), null === (OO = this.cancelIdle) || void 0 === OO || OO.call(this), this.host = null, this.Vg = !0, null === (DO = this.baked) || void 0 === DO || DO.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const OO = await fetch(this.map.imageUrl);
          if (!OO.ok) throw new Error(`HTTP ${OO.status}`);
          const DO = await createImageBitmap(await OO.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Vg) return void DO.close();
          this.baked = DO, this.context.drawImage(DO, 0, 0)
        } catch (OO) {
          console.error("Greenville map: the baked map failed to load", OO)
        }
      }
      schedule(OO) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, BS.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), OO)
      }
      readVersions(OO) {
        const {
          origin: DO
        } = this.map.area, MO = DO / mS + OO % this.columns, TO = DO / mS + Math.floor(OO / this.columns);
        let SO = !1;
        for (let IO = 0; IO < this.layers; IO++) {
          var HO;
          const DO = null !== (HO = this.api.getChunkVersion(MO, this.lowestLayer + IO, TO)) && void 0 !== HO ? HO : 0;
          this.current[IO] = DO, SO ||= DO !== this.versions[OO * this.layers + IO]
        }
        return SO
      }
      repaintIfPainted(OO, DO) {
        const MO = DO * this.columns + OO;
        OO < this.columns && DO < this.columns && 1 === this.painted[MO] && this.versions.fill(NaN, MO * this.layers, (MO + 1) * this.layers)
      }
      storeHeights(OO, DO) {
        const {
          size: MO
        } = this.map.area;
        let TO = !1,
          SO = !1;
        for (let HO = 0; HO < this.ids.length; HO++) {
          const IO = HO % mS,
            uO = Math.floor(HO / mS),
            kO = (DO * mS + uO) * MO + OO * mS + IO,
            aO = 0 === this.ids[HO] ? cS.d : this.tops[HO];
          this.heights[kO] !== aO && (TO ||= IO === mS - 1, SO ||= uO === mS - 1, this.heights[kO] = aO)
        }
        TO && this.repaintIfPainted(OO + 1, DO), SO && this.repaintIfPainted(OO, DO + 1)
      }
      readEdgeHeights(OO, DO, MO, TO, SO) {
        const {
          origin: HO,
          size: IO,
          wS: uO,
          CS: kO
        } = this.map.area;
        this.api.readColumnTops(OO, DO, MO, TO, uO, kO, SO, this.edgeIds, this.edgeTops);
        const aO = MO - OO;
        for (let QO = 0; QO < mS; QO++) {
          const MO = (DO - HO + Math.floor(QO / aO)) * IO + OO - HO + QO % aO;
          this.heights[MO] = 0 === this.edgeIds[QO] ? cS.d : this.edgeTops[QO]
        }
      }
      paint(OO, DO, MO, TO) {
        const {
          origin: SO,
          size: HO,
          wS: IO,
          CS: uO
        } = this.map.area, kO = DO * this.columns + OO, aO = 1 === this.stale[kO];
        this.stale[kO] = 0;
        const QO = SO + OO * mS,
          LO = SO + DO * mS,
          gO = HO - (OO + 1) * mS,
          {
            ids: zO,
            tops: EO,
            heights: PO
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(aO && (this.context.clearRect(gO, DO * mS, mS, mS), this.baked && this.context.drawImage(this.baked, gO, DO * mS, mS, mS, gO, DO * mS, mS, mS), zO.fill(0), this.storeHeights(OO, DO)));
        this.painted[kO] = 1, this.api.readColumnTops(QO, LO, QO + mS, LO + mS, IO, uO, TO, zO, EO), this.storeHeights(OO, DO), this.plots.has(kO - 1) || this.readEdgeHeights(QO - 1, LO, QO, LO + mS, TO), this.plots.has(kO - this.columns) || this.readEdgeHeights(QO, LO - 1, QO + mS, LO, TO);
        const xO = this.image.data;
        for (let XO = 0; XO < mS; XO++)
          for (let TO = 0; TO < mS; TO++) {
            const SO = 4 * (XO * mS + mS - 1 - TO),
              IO = zO[XO * mS + TO];
            if (0 === IO) {
              xO[SO + 3] = 0;
              continue
            }
            const uO = OO * mS + TO,
              kO = DO * mS + XO;
            MO.drawPixel(xO, SO, IO, EO[XO * mS + TO], PO[(kO - 1) * HO + uO], PO[kO * HO + uO - 1])
          }
        this.context.putImageData(this.image, gO, DO * mS)
      }
    }
    const tS = 5 * Math.PI / 180,
      oS = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class vS {
      constructor(OO) {
        this.onTerrainHost = OO, this.terrainHost = null, this.qL = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...oS
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = OO => {
          this.terrainHost = OO, this.onTerrainHost()
        }, this.mountWorld = OO => {
          var DO;
          this.qL = OO, this.written = {
            ...oS
          }, null === (DO = this.worldResize) || void 0 === DO || DO.disconnect(), this.worldResize = null, OO && (this.worldResize = new ResizeObserver((OO => {
            let [DO] = OO;
            this.worldPx = {
              width: DO.contentRect.width,
              height: DO.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(OO))
        }, this.mountArrow = OO => {
          var DO;
          this.arrowTrack = OO, this.arrow = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".GreenvilleNavArrow")) && void 0 !== DO ? DO : null, this.written = {
            ...oS
          }
        }, this.mountGoal = OO => {
          this.goalTrack = OO, OO && (OO.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(OO) {
        this.goal = OO, this.goalTrack && (this.goalTrack.hidden = null === OO), this.written.left = NaN
      }
      write(OO, DO, MO, TO, SO, HO, IO) {
        const {
          qL: uO,
          arrowTrack: kO,
          arrow: aO,
          written: QO
        } = this;
        if (!uO || !kO || !aO) return;
        const LO = Math.abs(Math.atan2(Math.sin(MO - QO.heading), Math.cos(MO - QO.heading))),
          gO = HO !== QO.scale,
          {
            width: zO,
            height: EO
          } = this.worldPx,
          PO = gO || !(Math.hypot((TO - QO.left) * zO, (SO - QO.top) * EO) < 1),
          xO = gO || !(Math.hypot(OO - QO.u, DO - QO.v) * Math.min(zO, EO) * HO < 1);
        PO && (this.written.left = TO, this.written.top = SO, uO.style.transform = `translate(${100*TO}%, ${100*SO}%) scale(${HO})`, this.writeGoal(TO, SO, HO)), xO && (this.written.u = OO, this.written.v = DO, kO.style.transform = `translate(${100*OO}%, ${100*DO}%)`), (gO || LO >= tS) && (aO.style.transform = `translate(-50%, -50%) scale(${1/HO}) rotate(${180+180*MO/Math.PI}deg)`, this.written.heading = MO), gO && (uO.style.setProperty("--greenville-map-unzoom", String(1 / HO)), uO.style.setProperty("--greenville-map-fade", String(IO)), this.written.scale = HO)
      }
      writeGoal(OO, DO, MO) {
        const {
          goal: TO,
          goalTrack: SO
        } = this;
        if (!TO || !SO) return;
        const HO = OO + TO[0] * MO - .5,
          IO = DO + TO[1] * MO - .5,
          uO = Math.min(1, .4 / Math.max(Math.abs(HO), Math.abs(IO)));
        SO.style.transform = `translate(${100*(.5+HO*uO)}%, ${100*(.5+IO*uO)}%)`
      }
    }
    const VS = "greenvilleNavAddress",
      bS = "greenvilleNavPlots",
      GS = "greenvilleNavMarkers",
      nS = {
        kind: "outside"
      };
    class OH {
      constructor(OO, DO, MO, TO) {
        this.map = OO, this.publishAddress = DO, this.publishPlots = MO, this.publishMarkers = TO, this.address = nS, this.addressKey = WS(nS), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = rS.i, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new vS(this.placeTerrain), this.fullMap = new vS(this.placeTerrain);
        const {
          origin: SO,
          size: HO
        } = OO.area;
        this.logLocalScale = Math.log(HO / 80), this.plots = {
          plots: (OO.city ? yT() : []).map(((OO, DO) => {
            let {
              chunk: MO,
              facing: TO
            } = OO;
            return {
              plotId: DO + 1,
              chunkX: MO[0] - SO / pT.g.UL,
              chunkZ: MO[2] - SO / pT.g.UL,
              facing: TO,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(OO) {
        this.terrain = new FS(OO, this.map, this.plots.plots)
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
          origin: DO,
          size: MO
        } = this.map.area;
        this.minimap.setGoal(OO && [(DO + MO - OO.x) / MO, (OO.z - DO) / MO])
      }
      iL(OO) {
        const DO = [...this.plots.plots];
        for (const [HO, IO, uO] of "plotsAll" === OO[0] ? OO[1] : [OO[1]]) {
          const OO = DO[HO - 1];
          var MO;
          if (OO.state === IO && OO.mine === uO || (DO[HO - 1] = {
              ...OO,
              state: IO,
              mine: uO
            }), OO.state !== IO) null === (MO = this.terrain) || void 0 === MO || MO.forget(OO.chunkX, OO.chunkZ)
        }
        this.plots = {
          plots: DO,
          animate: "plotsOne" === OO[0]
        };
        const TO = DO.find((OO => OO.mine)),
          SO = this.map.area.origin / pT.g.UL;
        this.homeGate = TO ? function(OO, DO, MO) {
          const TO = OO[0] * CT,
            SO = OO[2] * CT,
            HO = CT / 2 + .5;
          return "north" === DO ? [TO + HO, SO - MO] : [TO + CT - HO, SO + CT + MO]
        }([TO.chunkX + SO, 0, TO.chunkZ + SO], TO.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(OO) {
        this.markers = OO.map((OO => {
          const [DO, MO] = [this.toMapUnits(OO[2]), this.toMapUnits(OO[3])];
          return "mapPlace" === OO[0] ? {
            kind: "place",
            place: OO[1],
            x: DO,
            z: MO
          } : {
            kind: "npc",
            face: null === OO[1] ? "npc" : `npc_${OO[1]}`,
            x: DO,
            z: MO
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(OO) {
        OO !== this.fullMapOpen && (this.fullMapOpen = OO, this.fullMapZoom = rS.i, this.placeTerrain())
      }
      setFullMapZoom(OO) {
        this.fullMapZoom = OO
      }
      frame(OO, DO, MO) {
        if (!DO) return;
        const TO = Math.floor(DO[0]),
          SO = Math.floor(DO[1]),
          HO = Math.floor(DO[2]),
          {
            origin: IO,
            size: uO
          } = this.map.area;
        if (TO !== this.block.x || SO !== this.block.y || HO !== this.block.z) {
          TO === this.block.x && HO === this.block.z || (this.terrain.focusOn(TO, HO), this.address = YS(TO, HO, OO.cameraHeading, this.address)), this.block = {
            x: TO,
            y: SO,
            z: HO
          };
          const DO = this.map.city && (kO = this.address, aO = SO, QO = this.inSewers, !(aO >= (QO ? -1 : -3)) && ("street" === kO.kind || "junction" === kO.kind || "tile" === kO.kind && !lS.has(kO.district))),
            MO = WS(this.address);
          MO === this.addressKey && DO === this.inSewers || (this.addressKey = MO, this.inSewers = DO, this.publishAddress(this.address))
        }
        var kO, aO, QO;
        const LO = performance.now(),
          gO = function(OO, DO, MO, TO) {
            return !OO || TO || "tile" === DO.kind && "quarry" === DO.district ? 1 : MO || "plot" !== DO.kind && "tile" !== DO.kind ? 0 : 1
          }(this.map.city, this.address, MO, this.inSewers);
        if (this.zoom !== gO) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const OO = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(LO - this.lastFrameMs) / 150);
          this.zoom += (gO - this.zoom) * (Number.isNaN(OO) ? 1 : OO), Math.abs(gO - this.zoom) < .002 && (this.zoom = gO)
        }
        this.lastFrameMs = LO;
        const zO = (IO + uO - DO[0]) / uO,
          EO = (DO[2] - IO) / uO,
          PO = OO.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: OO,
            x: DO,
            y: MO
          } = this.fullMapZoom;
          this.fullMap.write(zO, EO, PO, DO, MO, OO, 0)
        } else if (this.isMapShown()) {
          const OO = Math.exp(this.zoom * this.logLocalScale),
            DO = zO + (.5 - zO) * this.zoom - zO * OO,
            MO = EO + (.5 - EO) * this.zoom - EO * OO;
          this.minimap.write(zO, EO, PO, DO, MO, OO, this.zoom)
        }
      }
      toMapUnits(OO) {
        return (OO - this.map.area.origin) / pT.g.UL
      }
    }
    const DH = sT / pT.g.UL,
      MH = `matrix(-1 0 0 1 ${DH} 0)`,
      TH = .08,
      SH = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      HH = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      IH = {
        quarry: iT.mining,
        industry: iT.demolition,
        market: iT.market,
        lumberMill: iT.woodcutting,
        farm: iT.farming,
        dealership: "Light Blue Car"
      },
      uH = {
        drillBay: iT.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: iT.demolition,
        farmField: iT.farming,
        woods: iT.woodcutting
      },
      kH = RT.flatMap(((OO, DO) => OO.map(((OO, MO) => ({
        tile: OO,
        x: 1 + 3 * MO,
        z: 1 + 3 * DO
      }))))),
      aH = kH.flatMap((OO => {
        let {
          tile: DO,
          x: MO,
          z: TO
        } = OO;
        return "residential" === DO.kind ? [] : [{
          tile: DO,
          x: MO,
          z: TO
        }]
      })),
      QH = kH.flatMap((OO => {
        let {
          tile: DO,
          x: MO,
          z: TO
        } = OO;
        return "residential" === DO.kind ? [{
          name: DO.name,
          x: MO,
          z: TO
        }] : []
      })),
      LH = [...RS.eastWest, ...RS.northSouth],
      gH = {
        "--greenville-sewers-fog": 32 / (2 * sT) * 100 + "%"
      },
      zH = {
        "--greenville-map-tile": 2 / DH * 100 + "cqw"
      };

    function EH(OO, DO) {
      return {
        left: (DH - OO) / DH * 100 + "%",
        top: DO / DH * 100 + "%"
      }
    }

    function PH(OO) {
      let {
        axis: DO,
        line: MO
      } = OO;
      const TO = .3,
        SO = 3 * MO + TO,
        HO = DH - .6;
      return "eastWest" === DO ? {
        x: TO,
        y: SO,
        width: HO,
        height: .4
      } : {
        x: SO,
        y: TO,
        width: .4,
        height: HO
      }
    }

    function xH(OO) {
      let {
        controller: DO,
        full: MO = !1
      } = OO;
      const TO = MO ? DO.fullMap : DO.minimap;
      (0, pO.g)(bS, null), (0, pO.g)(VS, null);
      const SO = DO.isInSewers(),
        {
          plots: HO,
          animate: IO
        } = DO.getPlots(),
        {
          city: uO
        } = DO.map;
      return (0, ZO.jsxs)("div", {
        className: EO()("GreenvilleNavMap", {
          Full: MO,
          Sewers: SO
        }),
        style: MO ? zH : void 0,
        children: [(0, ZO.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: TO.mountWorld,
          children: (0, ZO.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [uO && (0, ZO.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${DH} ${DH}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, ZO.jsxs)("g", {
                transform: MH,
                children: [(0, ZO.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: DH,
                  height: DH
                }), LH.map((OO => (0, ZO.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...PH(OO)
                }, OO.name))), aH.map((OO => {
                  let {
                    tile: DO,
                    x: MO,
                    z: TO
                  } = OO;
                  return (0, ZO.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": DO.district,
                    x: MO,
                    y: TO,
                    width: 2,
                    height: 2
                  }, DO.district)
                })), HO.map((OO => (0, ZO.jsx)(wH, {
                  plot: OO,
                  animate: IO
                }, OO.plotId)))]
              })
            }), (0, ZO.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: TO.mountTerrain
            }), uO && (0, ZO.jsxs)(ZO.Fragment, {
              children: [(0, ZO.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${DH} ${DH}`,
                preserveAspectRatio: "none",
                children: (0, ZO.jsx)("g", {
                  transform: MH,
                  children: HO.map((OO => (0, ZO.jsx)("rect", {
                    className: EO()("GreenvilleNavLot", {
                      Vacant: "vacant" === OO.state,
                      Loading: "loading" === OO.state,
                      Mine: OO.mine
                    }),
                    x: OO.chunkX + TH,
                    y: OO.chunkZ + TH,
                    width: .84,
                    height: .84
                  }, OO.plotId)))
                })
              }), SO && (0, ZO.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: qS,
                alt: "",
                draggable: !1
              }), aH.map((OO => {
                let {
                  tile: DO,
                  x: MO,
                  z: TO
                } = OO;
                const SO = IH[DO.district];
                return SO && (0, ZO.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: EH(MO + 1, TO + 1),
                  children: (0, ZO.jsx)(xO.e, {
                    itemName: SO,
                    amount: 0
                  })
                }, DO.district)
              })), MO && (0, ZO.jsx)(XH, {}), (0, ZO.jsx)(pH, {
                controller: DO
              })]
            }), (0, ZO.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: TO.mountArrow,
              children: [SO && (0, ZO.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: gH
              }), (0, ZO.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, ZO.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, ZO.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), HO.map((OO => OO.mine && (0, ZO.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: EH(OO.chunkX + .5, OO.chunkZ + ("north" === OO.facing ? 0 : 1)),
              children: (0, ZO.jsx)(ZD.b, {
                name: "house"
              })
            }, OO.plotId)))]
          })
        }), !MO && (0, ZO.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: DO.minimap.mountGoal,
          children: (0, ZO.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, ZO.jsx)(ZD.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function XH() {
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [aH.map((OO => {
          let {
            tile: DO,
            x: MO,
            z: TO
          } = OO;
          return (0, ZO.jsx)("span", {
            className: EO()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: DO.district in IH
            }),
            style: EH(MO + 1, TO + 1),
            children: jT[DO.district]
          }, DO.district)
        })), QH.map((OO => {
          let {
            name: DO,
            x: MO,
            z: TO
          } = OO;
          return (0, ZO.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: EH(MO + 1, TO + 1),
            children: DO
          }, DO)
        }))]
      })
    }

    function pH(OO) {
      let {
        controller: DO
      } = OO;
      return (0, pO.g)(GS, null), (0, ZO.jsx)(ZO.Fragment, {
        children: DO.getMarkers().map(((OO, DO) => (0, ZO.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: EH(OO.x, OO.z),
          children: ["npc" === OO.kind && (0, ZO.jsx)(hS.d, {
            icon: OO.face
          }), "place" === OO.kind && (0, ZO.jsx)(xO.e, {
            itemName: uH[OO.place],
            amount: 0
          })]
        }, DO)))
      })
    }
    const wH = (0, SO.memo)((function(OO) {
      let {
        plot: DO,
        animate: MO
      } = OO;
      const TO = (0, SO.useRef)(null),
        HO = (0, SO.useRef)(DO.state),
        IO = (0, SO.useRef)(null);
      return (0, SO.useLayoutEffect)((() => {
        var OO;
        const SO = HO.current;
        HO.current = DO.state, SO !== DO.state && (null === (OO = IO.current) || void 0 === OO || OO.cancel(), MO && !(0, QO.c)() && ("built" === DO.state ? IO.current = TO.current.animate(SH, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === DO.state && (IO.current = TO.current.animate(HH, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [DO.state]), (0, SO.useEffect)((() => () => {
        var OO;
        null === (OO = IO.current) || void 0 === OO || OO.cancel()
      }), []), (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: DO.chunkX + TH,
          y: DO.chunkZ + TH,
          width: .84,
          height: .84
        }), (0, ZO.jsx)("rect", {
          ref: TO,
          className: EO()("GreenvilleNavPlotRoof", {
            Loading: "loading" === DO.state,
            Built: "built" === DO.state,
            Mine: DO.mine
          }),
          x: DO.chunkX + TH,
          y: DO.chunkZ + TH,
          width: .84,
          height: .84
        })]
      })
    }));

    function CH(OO) {
      let {
        controller: DO,
        nav: MO
      } = OO;
      const TO = (0, pO.g)(wS, DO.getView()),
        {
          t: HO
        } = (0, WO.E)(),
        IO = (0, SO.useRef)(null);
      return (0, ZO.jsx)(yD, {
        open: TO.open,
        onDismiss: DO.dismiss,
        title: HO("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, ZO.jsxs)("div", {
          ref: IO,
          className: "GreenvilleMapFrame",
          children: [(0, ZO.jsx)(xH, {
            controller: MO,
            full: !0
          }), (0, ZO.jsx)(ZH, {
            frame: IO,
            nav: MO
          })]
        })
      })
    }

    function ZH(OO) {
      let {
        frame: DO,
        nav: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)(), HO = (0, US.b)(DO, !0, "", 1);
      return (0, SO.useEffect)((() => {
        MO.setFullMapZoom(HO.view)
      }), [MO, HO.view]), (0, ZO.jsx)(KS.b, {
        zoom: HO,
        zoomInLabel: TO("greenvilleGame:mapZoomIn"),
        zoomOutLabel: TO("greenvilleGame:mapZoomOut")
      })
    }
    var KH = MO(1957);

    function UH(OO) {
      let {
        controller: DO,
        onOpen: MO
      } = OO;
      const [TO, HO] = (0, SO.useState)((() => DO.isMapShown()));
      (0, pO.f)(VS, (() => {
        HO(DO.isMapShown())
      }));
      const IO = (0, XO.c)(),
        {
          isTouchScreen: uO
        } = (0, iO.n)(["isTouchScreen"]),
        {
          t: kO
        } = (0, WO.E)(),
        [aO, QO] = (0, SO.useState)(null);
      return function(OO) {
        (0, SO.useLayoutEffect)((() => {
          if (!OO) return;
          const DO = OO.closest(".GreenvilleHudColumnStack"),
            MO = new ResizeObserver((() => {
              OO.offsetWidth > 0 && DO.style.setProperty("--greenville-map-width", `${OO.offsetWidth}px`)
            }));
          return MO.observe(OO), () => {
            MO.disconnect()
          }
        }), [OO])
      }(aO), (0, ZO.jsx)("div", {
        className: EO()("GreenvilleNavRoom", {
          Hidden: IO || !TO
        }),
        children: (0, ZO.jsxs)(MD.b, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: QO,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": kO("greenvilleGame:map"),
          ...(0, KH.d)(MO, "pointerup"),
          onMouseDown: OO => {
            OO.preventDefault()
          },
          children: [(0, ZO.jsx)(xH, {
            controller: DO
          }), (0, ZO.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [uO && (0, ZO.jsx)(ZD.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !uO && (0, ZO.jsx)(YO.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const sH = MO.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      AH = MO.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      RH = {
        area: NS,
        imageUrl: sH,
        city: !0
      },
      jH = {
        area: dS,
        imageUrl: AH,
        city: !1
      };

    function eH(OO) {
      return OO >= 75 ? "face-smile" : OO >= 50 ? "face-diagonal-mouth" : OO >= 25 ? "face-worried" : "face-dizzy"
    }

    function yH(OO) {
      const DO = Math.round(OO);
      return `${DO>0?"+":""}${DO}%`
    }

    function iH(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(QT, null);
      const MO = DO.getMood();
      return MO ? (0, ZO.jsx)(PO.h, {
        placement: "statBars",
        children: (0, ZO.jsx)(YH, {
          mood: MO
        })
      }) : null
    }

    function YH(OO) {
      let {
        mood: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)(), TO = function(OO) {
        const [, DO] = (0, SO.useState)(0);
        return (0, SO.useEffect)((() => {
          const MO = OO - performance.now();
          if (MO <= 0) return;
          const TO = window.setTimeout((() => {
            DO((OO => OO + 1))
          }), MO);
          return () => {
            window.clearTimeout(TO)
          }
        }), [OO]), OO > performance.now()
      }(DO.restedEndsAt), {
        energy: HO,
        breakEvenEnergy: IO,
        luckPercent: uO
      } = DO, kO = null !== uO && void 0 !== uO ? uO : DO.earningsPercent;
      return (0, ZO.jsxs)("div", {
        className: EO()("GreenvilleMoodChip", {
          Exhausted: HO < 25,
          Rested: TO,
          Tired: !TO && HO < IO && HO >= 25,
          Drained: !TO && HO < 25
        }),
        role: "img",
        "aria-label": MO("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(HO)
        }),
        children: [(0, ZO.jsx)(ZD.b, {
          name: eH(HO),
          className: "GreenvilleMoodChipFace"
        }), TO && (0, ZO.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: MO("greenvilleGame:moodRestedGlyph")
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${IO}%`
          },
          children: [(0, ZO.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, ZO.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,HO))/100})`
              }
            })
          }), (0, ZO.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === uO && (0, ZO.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, ZO.jsx)(xO.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, ZO.jsxs)("span", {
          className: EO()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(kO) > 0,
            Negative: Math.round(kO) < 0
          }),
          children: [null !== uO && (0, ZO.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: MO("greenvilleGame:luck")
          }), yH(kO)]
        }), DO.adBoosted && (0, ZO.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, ZO.jsx)(ZD.b, {
            name: "bolt"
          })
        })]
      })
    }

    function WH(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(aT, null);
      const MO = DO.getPlace();
      return "hudHome" !== (null === MO || void 0 === MO ? void 0 : MO.kind) || null === MO.runStartedAt ? null : (0, ZO.jsx)(PO.h, {
        placement: "topCentre",
        children: (0, ZO.jsx)(fH, {
          startedAt: MO.runStartedAt
        })
      })
    }

    function fH(OO) {
      let {
        startedAt: DO
      } = OO;
      const MO = Math.max(0, Math.floor(-(0, GT.f)(DO)));
      return (0, ZO.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, ZO.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(MO / 60), ":", String(MO % 60).padStart(2, "0")]
        })
      })
    }
    const NH = "greenvilleSmugglerView",
      lH = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class dH extends XD {
      constructor(OO, DO, MO, TO) {
        super(lH, OO, DO), this.onBought = TO, this.purchases = void 0, this.day = 0, this.select = OO => {
          this.set({
            ...this.getView(),
            selected: OO
          })
        }, this.buy = OO => {
          const DO = this.getView();
          DO.open && this.purchases.isEmpty() && !DO.soldOutSlots.includes(OO) && this.purchases.push([this.day, OO])
        }, this.purchases = new PD(((OO, DO) => {
          let [TO, SO] = OO;
          MO(TO, SO, DO)
        }), (() => {}))
      }
      iL(OO) {
        if ("close" === OO[0]) return void this.close();
        const [DO, MO, TO, SO, HO, IO] = OO;
        null !== IO && this.purchases.takeAnswer(IO[0]);
        const uO = this.getView();
        if ("update" === DO && !uO.open) return;
        this.day = MO;
        const kO = TO.findIndex(((OO, DO) => !HO.includes(DO)));
        let aO = "update" === DO ? uO : lH;
        if (null !== IO) {
          const [, OO, DO] = IO;
          aO = {
            statusKey: null === OO ? DO : "greenvilleGame:smugglerBought",
            boughtSlot: OO
          }
        }
        const QO = {
          open: !0,
          deals: TO,
          soldOutSlots: HO,
          selected: uO.open ? uO.selected : Math.max(0, kO),
          rotatesAtMs: Date.now() + SO,
          statusKey: aO.statusKey,
          boughtSlot: aO.boughtSlot
        };
        "open" === DO ? this.show(QO) : this.set(QO), null !== IO && null !== IO[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var qH = MO(66923);
    const hH = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function rH(OO) {
      let {
        deal: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)(), [TO, SO] = DO;
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsx)(jD, {
          item: TO
        }), SO > 1 && ` ${MO("greenvilleGame:smugglerAmount",{amount:SO})}`]
      })
    }

    function cH(OO, DO) {
      return OO.boughtSlot === DO ? "bought" : OO.soldOutSlots.includes(DO) ? "soldOut" : "forSale"
    }

    function JH(OO) {
      let [, , DO, MO] = OO;
      return DO < MO
    }

    function BH(OO) {
      let {
        state: DO,
        deal: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)();
      return (0, ZO.jsxs)(ZO.Fragment, {
        children: ["bought" === DO && (0, ZO.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: TO("greenvilleGame:smugglerJustBought")
        }), "soldOut" === DO && (0, ZO.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: TO("greenvilleGame:smugglerSoldOut")
        }), "forSale" === DO && JH(MO) && (0, ZO.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, ZO.jsx)(ZD.b, {
            name: "cloud-fog"
          }), TO("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const mH = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function FH(OO) {
      let {
        view: DO,
        gold: MO,
        controller: TO
      } = OO;
      const {
        t: SO
      } = (0, WO.E)(), HO = DO.selected, IO = DO.deals[HO], [uO, , kO, aO] = IO, QO = cH(DO, HO), LO = kO > MO;
      return (0, ZO.jsxs)(fD, {
        icon: (0, ZO.jsx)(eD, {
          item: uO
        }),
        name: (0, ZO.jsx)(rH, {
          deal: IO
        }),
        badges: (0, ZO.jsx)(BH, {
          state: QO,
          deal: IO
        }),
        children: [(0, ZO.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ZO.jsxs)("div", {
            children: [(0, ZO.jsx)("dt", {
              children: SO("greenvilleGame:smugglerPrice")
            }), (0, ZO.jsx)("dd", {
              children: (0, ZO.jsx)(MM, {
                amount: kO,
                fullAmount: "forSale" === QO ? aO : kO,
                held: "forSale" === QO ? MO : void 0
              })
            })]
          })
        }), (0, ZO.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === QO && LO && (0, ZO.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: SO("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, ZO.jsx)(KD.m, {
            disabled: "forSale" !== QO || LO,
            onClick: () => {
              TO.buy(HO)
            },
            children: SO(mH[QO])
          })]
        })]
      })
    }

    function tH(OO) {
      var DO;
      let {
        controller: MO
      } = OO;
      const TO = (0, pO.g)(NH, MO.getView()),
        SO = ID(),
        {
          t: HO
        } = (0, WO.E)(),
        IO = (0, qH.e)(hH, TO.rotatesAtMs, TO.open);
      return 0 === TO.deals.length ? null : (0, ZO.jsxs)(yD, {
        open: TO.open,
        onDismiss: MO.dismiss,
        title: HO("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, ZO.jsx)(SM, {
          children: (0, ZO.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: IO
          })
        }),
        status: {
          speaker: HO("greenvilleGame:smugglerName"),
          line: HO(null !== (DO = TO.statusKey) && void 0 !== DO ? DO : "greenvilleGame:smugglerIntro")
        },
        children: [(0, ZO.jsx)(YD, {
          roomy: !0,
          children: TO.deals.map(((OO, DO) => {
            const [HO, , IO] = OO, uO = cH(TO, DO);
            return (0, ZO.jsxs)(WD, {
              icon: (0, ZO.jsx)(eD, {
                item: HO
              }),
              name: (0, ZO.jsx)(rH, {
                deal: OO
              }),
              selected: DO === TO.selected,
              locked: "soldOut" === uO,
              className: EO()("GreenvilleSmugglerPocket", {
                Bought: "bought" === uO
              }),
              onSelect: () => {
                MO.select(DO)
              },
              children: [(0, ZO.jsx)(BH, {
                state: uO,
                deal: OO
              }), (0, ZO.jsx)(MM, {
                amount: IO,
                held: "forSale" === uO ? SO : void 0,
                inTile: !0
              })]
            }, DO)
          }))
        }), (0, ZO.jsx)(FH, {
          view: TO,
          gold: SO,
          controller: MO
        })]
      })
    }
    var oH = MO(42099);
    const vH = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      VH = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function bH(OO) {
      return OO ? `${OO.number}|${OO.street.name}` : ""
    }

    function GH(OO) {
      let {
        address: DO,
        large: MO,
        rootRef: TO
      } = OO;
      const HO = function(OO) {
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
        }(DO),
        IO = MO && "plot" === DO.kind ? DO.neighbourhood : null,
        uO = (0, SO.useRef)(null),
        kO = (0, SO.useRef)(null),
        aO = (0, SO.useRef)(HO),
        LO = (0, SO.useRef)({
          large: MO,
          top: 0,
          height: 0
        }),
        gO = (0, SO.useRef)([]),
        zO = (0, SO.useRef)(null);
      (0, SO.useLayoutEffect)((() => {
        const OO = aO.current;
        if (aO.current = HO, (0, QO.c)()) return;
        const DO = [];
        if (bH(OO[0]) !== bH(HO[0]) && DO.push(uO.current.animate(vH, {
            duration: 180,
            easing: "ease-out"
          })), HO[1] && !OO[1] && DO.push(kO.current.animate(VH, {
            duration: 220,
            easing: "ease-out"
          })), DO.length > 0) {
          for (const OO of gO.current) OO.cancel();
          gO.current = DO
        }
      }), [bH(HO[0]), bH(HO[1])]), (0, SO.useLayoutEffect)((() => {
        var OO;
        const DO = TO.current,
          SO = LO.current;
        LO.current = {
          large: MO,
          top: DO.offsetTop,
          height: DO.offsetHeight
        }, SO.large === MO || 0 === SO.height || 0 === DO.offsetHeight || (0, QO.c)() || (null === (OO = zO.current) || void 0 === OO || OO.cancel(), zO.current = DO.animate([{
          transform: `translateY(${SO.top-DO.offsetTop}px) scale(${SO.height/DO.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [MO, IO, bH(HO[0]), bH(HO[1])]), (0, SO.useEffect)((() => {
        const OO = TO.current,
          DO = new ResizeObserver((() => {
            LO.current = {
              ...LO.current,
              top: OO.offsetTop,
              height: OO.offsetHeight
            }
          }));
        return DO.observe(OO.parentElement), () => {
          var OO;
          DO.disconnect();
          for (const DO of gO.current) DO.cancel();
          null === (OO = zO.current) || void 0 === OO || OO.cancel()
        }
      }), [TO]);
      const [PO, xO] = HO;
      return (0, ZO.jsxs)("div", {
        ref: TO,
        className: EO()("GreenvilleNavSign", {
          Large: MO
        }),
        children: [(0, ZO.jsxs)(MD.b, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== IO && (0, ZO.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: IO
          }), (0, ZO.jsx)(nH, {
            blade: PO,
            textRef: uO
          })]
        }), xO && (0, ZO.jsx)(MD.b, {
          level: 3,
          ref: kO,
          className: "GreenvilleNavBlade",
          children: (0, ZO.jsx)(nH, {
            blade: xO
          })
        })]
      })
    }

    function nH(OO) {
      let {
        blade: DO,
        textRef: MO
      } = OO;
      return (0, ZO.jsxs)("span", {
        ref: MO,
        className: "GreenvilleNavBladeText",
        children: [null !== DO.number && (0, ZO.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: DO.number
        }), (0, ZO.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [DO.street.shortName, " ", (0, ZO.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: DO.street.suffix
          })]
        })]
      })
    }
    const OI = "4rem",
      DI = `translateY(${OI}) scale(1.4)`,
      MI = [{
        transform: DI,
        opacity: 0
      }, {
        transform: DI,
        opacity: 1,
        offset: .12
      }, {
        transform: DI,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      TI = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function SI(OO) {
      var DO;
      let {
        controller: MO,
        nav: TO
      } = OO;
      (0, pO.g)(aT, null), (0, pO.g)(VS, null);
      const {
        t: HO
      } = (0, WO.E)(), IO = (0, XO.c)(), uO = (0, SO.useRef)(null), kO = (0, SO.useRef)(null), aO = (0, SO.useRef)(null), LO = (0, SO.useRef)(null), gO = (0, SO.useRef)(null), zO = (0, SO.useRef)(null), EO = (0, DM.i)("hiddenPlayerNames"), [xO, wO] = (0, SO.useState)(null), {
        top: CO,
        bottom: KO,
        belowToasts: UO
      } = (0, oH.C)(xO, xO, !1, !0), sO = MO.getPlace(), AO = TO.getAddress(), RO = TO.isInSewers(), jO = sO && function(OO, DO, MO, TO, SO) {
        if (TO) return {
          key: "sewers",
          name: OO("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (DO.kind) {
          case "hudTown":
            return "city" !== DO.place ? {
              key: DO.place,
              name: OO(`greenvilleGame:${DO.place}`),
              eyebrow: null
            } : "tile" === MO.kind ? {
              key: `place|${jT[MO.district]}`,
              name: jT[MO.district],
              eyebrow: null
            } : "outside" === MO.kind ? {
              key: "city|outside",
              name: OO("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const MO = WT(OO, DO.place);
            return {
              key: `place|${MO}`,
              name: MO,
              eyebrow: null
            }
          }
          case "hudHome": {
            const MO = DO.isOwner ? OO("greenvilleGame:placeYourHouse") : OO("greenvilleGame:homePlayersHouse", {
                player: (0, XT.h)(DO.ownerName, SO)
              }),
              TO = `home|${DO.ownerName}|${DO.houseName}`;
            return null === DO.houseName ? {
              key: TO,
              name: MO,
              eyebrow: null
            } : {
              key: TO,
              name: DO.houseName,
              eyebrow: MO
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: OO("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(HO, sO, AO, RO, EO), eO = jO ? jO.key : null;
      (0, SO.useLayoutEffect)((() => {
        var OO, DO, MO, TO;
        if (null === eO) return null === (MO = LO.current) || void 0 === MO || MO.cancel(), void(null === (TO = gO.current) || void 0 === TO || TO.cancel());
        if (uO.current === eO) return;
        if (uO.current = eO, IO) return;
        const SO = (0, QO.c)();
        null === (OO = LO.current) || void 0 === OO || OO.cancel(), LO.current = kO.current.animate(SO ? TI : MI, {
          duration: SO ? 400 : 2200
        }), null === (DO = gO.current) || void 0 === DO || DO.cancel(), !SO && aO.current && (gO.current = aO.current.animate(function(OO) {
          const DO = `0 calc(${OI} + ${(1.4-1)*OO}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: DO,
            offset: .12
          }, {
            translate: DO,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(kO.current.offsetHeight), {
          duration: 2200
        }))
      }), [eO]), (0, SO.useLayoutEffect)((() => () => {
        var OO, DO;
        null === (OO = LO.current) || void 0 === OO || OO.cancel(), null === (DO = gO.current) || void 0 === DO || DO.cancel(), PO.o.set(null)
      }), []);
      const yO = xO && KO;
      if ((0, SO.useLayoutEffect)((() => {
          PO.o.set(yO)
        }), [yO]), !sO) return null;
      let iO = "outside" === AO.kind || RO ? null : AO;
      return !jO || "plot" !== AO.kind && "tile" !== AO.kind ? jO && iO && (null === (DO = zO.current) || void 0 === DO ? void 0 : DO.key) === jO.key && (iO = zO.current.address) : zO.current = {
        key: jO.key,
        address: AO
      }, (0, ZO.jsxs)("div", {
        ref: wO,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === CO ? void 0 : `${CO}px`,
          "--greenville-toasts-clearance": null === UO ? void 0 : `${UO}px`
        },
        children: [jO && (0, ZO.jsx)(HI, {
          title: jO,
          tagRef: kO,
          job: RO || "hudJob" !== sO.kind ? null : sO,
          home: RO || "hudHome" !== sO.kind ? null : sO,
          sewers: RO
        }), iO && (0, ZO.jsx)(GH, {
          address: iO,
          large: !jO,
          rootRef: aO
        })]
      })
    }

    function HI(OO) {
      let {
        title: DO,
        tagRef: MO,
        job: TO,
        home: SO,
        sewers: HO
      } = OO;
      return (0, ZO.jsxs)(MD.b, {
        level: 3,
        surface: "hud",
        ref: MO,
        className: EO()("GreenvillePlaceTag", {
          Sewers: HO
        }),
        role: "status",
        children: [null !== DO.eyebrow && (0, ZO.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: DO.eyebrow
        }), (0, ZO.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: DO.name
        }), TO && (0, ZO.jsx)(II, {
          job: TO
        }), SO && (0, ZO.jsx)(kI, {
          home: SO
        })]
      })
    }

    function II(OO) {
      let {
        job: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)(), {
        level: TO,
        expInto: SO,
        expNeeded: HO
      } = DO, IO = 0 === HO;
      return (0, ZO.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, ZO.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, ZO.jsx)(xO.e, {
            itemName: iT[DO.job],
            amount: 0
          })
        }), (0, ZO.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: MO("greenvilleGame:levelShort", {
            level: TO
          })
        }), (0, ZO.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": IO ? 100 : Math.round(SO / HO * 100),
          children: (0, ZO.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${IO?1:Math.min(1,SO/HO)})`
            }
          })
        }), !IO && (0, ZO.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, OD.f)(SO), "/", (0, OD.f)(HO)]
        }), IO && (0, ZO.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: MO("greenvilleGame:levelMax")
        }), null !== DO.status && (0, ZO.jsx)(uI, {
          status: DO.status
        })]
      })
    }

    function uI(OO) {
      let {
        status: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)();
      switch (DO.kind) {
        case "hudTier":
          return (0, ZO.jsxs)("span", {
            className: EO()("GreenvillePlaceChip", {
              Locked: DO.locked
            }),
            children: [DO.locked && (0, ZO.jsx)(ZD.b, {
              name: "lock"
            }), MO(`greenvilleGame:${DO.tierKey}`)]
          });
        case "hudBay":
          return (0, ZO.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [MO("greenvilleGame:demolitionBayObject", {
              material: MO(`greenvilleGame:${DO.materialKey}`),
              object: MO(`greenvilleGame:${DO.objectKey}`)
            }), (0, ZO.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, ZO.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${DO.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, ZO.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: MO("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, ZO.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: MO("greenvilleGame:farmGoldenChance", {
              percent: DO.goldenPercent
            })
          })
      }
    }

    function kI(OO) {
      let {
        home: DO
      } = OO;
      const {
        t: MO
      } = (0, WO.E)();
      return DO.pvp || DO.parkour || !DO.visitorsAllowed ? (0, ZO.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [DO.pvp && (0, ZO.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: MO("greenvilleGame:houseChipPvp")
        }), DO.parkour && (0, ZO.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: MO("greenvilleGame:houseChipParkour")
        }), !DO.visitorsAllowed && (0, ZO.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, ZO.jsx)(ZD.b, {
            name: "lock"
          }), MO("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const aI = "greenvilleTutorialView",
      QI = "target",
      LI = "home",
      gI = zD.d + 1e4,
      zI = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function EI(OO) {
      return null === OO ? "" : "jobs" === OO.kind ? OO.kind : `${OO.owner}|${OO.lineKey}|${OO.action}`
    }
    class PI {
      constructor(OO, DO, MO, TO, SO) {
        this.markers = OO, this.kL = DO, this.send = MO, this.celebrate = TO, this.nav = SO, this.view = zI, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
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
        }, this.bg = OO => {
          const DO = this.view.picker;
          null === DO || DO.movingIn || OO === this.getLatestHouse() || (this.tries.push(OO), this.set({
            ...this.view,
            picker: {
              ...DO,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const OO = this.view.picker;
          null === OO || OO.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, gI), this.set({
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
        }, this.tries = new PD(((OO, DO) => {
          MO({
            tutorialAction: "try",
            tutorialHouse: OO,
            greenvilleHouseTryRequestId: DO
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      iL(OO) {
        switch (OO[0]) {
          case "tutCard": {
            const [, DO, MO, TO, SO, HO, IO, uO, kO] = OO;
            this.setCard({
              kind: "step",
              owner: DO,
              lineKey: MO,
              byDevice: TO,
              count: SO,
              goal: HO,
              action: IO,
              target: uO && {
                x: uO[0],
                y: uO[1],
                z: uO[2],
                labelKey: uO[3]
              },
              skippable: kO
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
            var DO;
            const [, MO, TO, SO] = OO, HO = this.view.picker;
            null !== SO && this.tries.takeAnswer(SO), this.confirmedHouse = TO, this.set({
              ...this.view,
              picker: {
                houses: MO.map((OO => {
                  let [DO, MO, TO] = OO;
                  return {
                    schemName: DO,
                    icon: MO,
                    titleKey: TO
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (DO = null === HO || void 0 === HO ? void 0 : HO.movingIn) && void 0 !== DO && DO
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
          DO = this.getTarget();
        return null === OO || DO && Math.hypot(DO.x - OO[0], DO.z - OO[1]) < 12 ? null : OO
      }
      frame(OO, DO) {
        if (this.markers.setRender(OO), !this.markers.hasMarkers()) return;
        const MO = this.getTarget();
        MO && this.markers.update(QI, MO.x, MO.y + 1, MO.z, DO);
        const TO = DO && this.getShownHome();
        TO && this.markers.update(LI, TO[0], 2, TO[1], DO)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(OO) {
        EI(OO) !== EI(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: OO
        });
        const DO = this.getTarget();
        this.nav.setGoal(DO && {
          x: DO.x,
          z: DO.z
        })
      }
      set(OO) {
        this.view = OO, this.kL(OO)
      }
      press(OO) {
        const DO = JSON.stringify(OO);
        this.pressed.has(DO) || (this.pressed.set(DO, setTimeout((() => {
          this.pressed.delete(DO)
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
    const xI = "GreenvilleHousePickerTitle";

    function XI() {}

    function pI(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(aI, null);
      const MO = DO.getView().picker;
      return (0, ZO.jsx)(RD.b, {
        show: null !== MO,
        forcePointerUnlock: null !== MO,
        close: XI,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== MO && (0, ZO.jsx)(wI, {
          picker: MO,
          controller: DO
        })
      })
    }

    function wI(OO) {
      let {
        picker: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, WO.E)();
      return (0, ZO.jsxs)(MD.b, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": xI,
        children: [(0, ZO.jsx)("h2", {
          id: xI,
          className: "GreenvilleHousePickerTitle",
          children: TO("greenvilleGame:tutPickerTitle")
        }), (0, ZO.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: DO.houses.map((OO => {
            let {
              schemName: SO,
              icon: HO,
              titleKey: IO
            } = OO;
            const uO = SO === DO.selected;
            return (0, ZO.jsxs)("button", {
              type: "button",
              className: EO()("GreenvilleHousePickerHouse", {
                Selected: uO
              }),
              "aria-pressed": uO,
              disabled: DO.movingIn,
              "data-pad-default-focus": uO || void 0,
              onClick: () => {
                MO.bg(SO)
              },
              children: [(0, ZO.jsx)("img", {
                src: `/textures/games/greenville/${HO}`,
                alt: "",
                draggable: !1
              }), (0, ZO.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: TO(`greenvilleGame:${IO}`)
              })]
            }, SO)
          }))
        }), (0, ZO.jsx)(KD.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: DO.movingIn,
          onClick: MO.moveIn,
          children: TO("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var CI = MO(66602),
      ZI = MO(2146),
      KI = MO(3013),
      UI = MO(6613);

    function sI(OO, DO, MO, TO, HO) {
      const IO = HO ? null : TO,
        {
          isTouchScreen: uO
        } = (0, iO.n)(["isTouchScreen"]),
        kO = (0, XO.c)(),
        aO = (0, SO.useRef)(1 / 0),
        QO = DO => () => performance.now() >= aO.current && !(0, ZI.v)() && null === OO.getView().picker && (DO(), !0),
        LO = !uO && !kO && (null !== MO || null !== IO),
        gO = (0, UI.c)("hudCard", LO ? {
          yes: MO && QO(MO),
          no: IO && QO(IO)
        } : null);
      return (0, SO.useLayoutEffect)((() => {
        aO.current = gO ? performance.now() + KI.n : 1 / 0
      }), [gO, DO]), gO
    }

    function AI(OO) {
      let {
        keyCode: DO
      } = OO;
      return (0, ZO.jsx)(YO.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: DO,
        padHidesKey: !0
      })
    }
    const RI = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      jI = new xT.e;

    function eI() {
      const [OO, DO] = (0, SO.useState)(null);
      return (0, SO.useLayoutEffect)((() => OO ? jI.claim(OO) : void 0), [OO]), (0, ZO.jsx)("div", {
        ref: DO,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function yI(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(aI, null);
      const MO = (0, PT.r)(ET.y),
        TO = (0, PO.p)("topCentre"),
        HO = (0, xT.i)(jI),
        IO = MO ? HO : TO,
        [uO] = (0, SO.useState)((() => {
          const OO = document.createElement("div");
          return OO.style.display = "contents", OO
        }));
      (0, SO.useLayoutEffect)((() => {
        if (IO) return IO.append(uO), () => {
          uO.remove()
        }
      }), [IO, uO]);
      const kO = DO.getView().card;
      return IO && (0, yO.createPortal)((0, ZO.jsxs)(ZO.Fragment, {
        children: ["step" === (null === kO || void 0 === kO ? void 0 : kO.kind) && (0, ZO.jsx)(iI, {
          card: kO,
          controller: DO,
          wide: !MO
        }), "jobs" === (null === kO || void 0 === kO ? void 0 : kO.kind) && (0, ZO.jsx)(YI, {
          card: kO,
          controller: DO,
          wide: !MO
        })]
      }), uO)
    }

    function iI(OO) {
      let {
        card: DO,
        controller: MO,
        wide: TO
      } = OO;
      const {
        t: SO
      } = (0, WO.E)(), {
        isTouchScreen: HO
      } = (0, iO.n)(["isTouchScreen"]), IO = SO(`greenvilleGame:${DO.lineKey}${DO.byDevice&&HO?"Touch":""}`, {
        count: (0, OD.f)(DO.count),
        goal: (0, OD.f)(DO.goal),
        target: DO.target && SO(DO.target.labelKey)
      }), uO = DO.goal > 0, kO = DO.skippable ? () => {
        MO.skip(DO.owner)
      } : null, aO = fI(), QO = sI(MO, EI(DO), "go" === DO.action ? MO.go : null, kO, aO.compact), LO = "go" === DO.action && (0, ZO.jsxs)(KD.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: MO.go,
        children: [SO("greenvilleGame:tutGo"), QO && (0, ZO.jsx)(AI, {
          keyCode: "KeyY"
        })]
      });
      return (0, ZO.jsx)(NI, {
        wide: TO,
        fold: aO,
        heading: (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: IO
          }), uO && (0, ZO.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, OD.f)(Math.min(DO.count, DO.goal)), "/", (0, OD.f)(DO.goal)]
          })]
        }),
        compactAction: LO,
        body: uO && (0, ZO.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, ZO.jsx)("span", {
            style: {
              width: `${Math.min(100,100*DO.count/DO.goal)}%`
            }
          })
        }),
        actions: (LO || kO) && (0, ZO.jsxs)(ZO.Fragment, {
          children: [LO, kO && (0, ZO.jsx)(WI, {
            owner: DO.owner,
            skip: kO,
            showKey: QO
          })]
        })
      })
    }

    function YI(OO) {
      let {
        card: DO,
        controller: MO,
        wide: TO
      } = OO;
      const {
        t: SO
      } = (0, WO.E)(), HO = () => {
        MO.skip("guide")
      }, IO = fI(), uO = sI(MO, EI(DO), null, HO, IO.compact);
      return (0, ZO.jsx)(NI, {
        wide: TO,
        fold: IO,
        jobs: !0,
        heading: (0, ZO.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: SO("greenvilleGame:tutJobsTitle")
        }),
        body: (0, ZO.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: DO.places.map((OO => (0, ZO.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, ZO.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, ZO.jsx)(xO.e, {
                itemName: iT[RI[OO]],
                amount: 0
              })
            }), (0, ZO.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: WT(SO, OO)
            }), (0, ZO.jsx)(KD.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                MO.goTo(OO)
              },
              children: SO("greenvilleGame:tutGo")
            })]
          }, OO)))
        }),
        actions: (0, ZO.jsx)(WI, {
          owner: "guide",
          skip: HO,
          showKey: uO
        })
      })
    }

    function WI(OO) {
      let {
        owner: DO,
        skip: MO,
        showKey: TO
      } = OO;
      const {
        t: SO
      } = (0, WO.E)();
      return (0, ZO.jsxs)(KD.i, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: MO,
        children: [SO("guide" === DO ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), TO && (0, ZO.jsx)(AI, {
          keyCode: "KeyX"
        })]
      })
    }

    function fI() {
      const OO = (0, CI.f)(),
        [DO, MO] = (0, SO.useState)(!1);
      return {
        phone: OO,
        expanded: DO,
        setExpanded: MO,
        compact: OO && !DO
      }
    }

    function NI(OO) {
      let {
        wide: DO,
        fold: {
          phone: MO,
          expanded: TO,
          setExpanded: SO,
          compact: HO
        },
        jobs: IO = !1,
        heading: uO,
        compactAction: kO,
        body: aO,
        actions: QO
      } = OO;
      return (0, ZO.jsxs)(MD.b, {
        level: 3,
        surface: "hud",
        className: EO()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: DO,
          Jobs: IO,
          Compact: HO
        }),
        children: [(0, ZO.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, ZO.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [MO && (0, ZO.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": TO,
              ...(0, KH.d)((() => {
                SO(!TO)
              }), "pointerup"),
              children: [uO, (0, ZO.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: TO ? "\u25b4" : "\u25be"
              })]
            }), !MO && uO, HO && kO]
          }), !HO && aO]
        }), !HO && QO && (0, ZO.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: QO
        })]
      })
    }

    function lI(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(aI, null), (0, pO.g)(bS, null);
      const {
        isTouchScreen: MO
      } = (0, iO.n)(["isTouchScreen"]), {
        t: TO
      } = (0, WO.E)(), SO = DO.getTarget(), HO = DO.getShownHome();
      return null === SO && null === HO ? null : (0, ZO.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== SO && (0, ZO.jsx)(PS, {
          bind: DO.markers.bindMarker(QI),
          look: "house",
          label: TO(SO.labelKey),
          extra: MO && (0, ZO.jsx)(ZD.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, ZO.jsx)(ZD.b, {
            name: "flag"
          })
        }), null !== HO && (0, ZO.jsx)(PS, {
          bind: DO.markers.bindMarker(LI),
          look: "house",
          label: TO("greenvilleGame:tutMarkHome"),
          children: (0, ZO.jsx)(ZD.b, {
            name: "house"
          })
        })]
      })
    }
    var dI = MO(66928),
      qI = MO(66937);
    class hI {
      constructor(OO, DO, MO) {
        this.api = OO, this.localPlayerId = DO, this.muffle = MO, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), OO.preloadSounds(["thunderRain"])
      }
      strike(OO, DO, MO) {
        const TO = this.api.getCameraPosition(),
          SO = Math.hypot(TO[0] - OO, TO[2] - DO);
        if (SO > 160) return;
        if ("underground" !== this.muffle()) {
          var HO;
          const OO = .55 * (1 - .6 * SO / 160) * (MO ? .35 : 1);
          null === (HO = this.flashAnimation) || void 0 === HO || HO.cancel(), this.flashAnimation = this.flash.animate([{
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
        const IO = setTimeout((() => {
          this.thunders.delete(IO), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - SO / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), SO / 60 * 1e3);
        this.thunders.add(IO)
      }
      dispose() {
        var OO;
        null === (OO = this.flashAnimation) || void 0 === OO || OO.cancel(), this.flash.remove();
        for (const DO of this.thunders) clearTimeout(DO);
        this.thunders.clear()
      }
    }
    const rI = {
        rain: {
          style: qI.e,
          rate: .6
        },
        storm: {
          style: qI.e,
          rate: 1
        },
        snow: {
          style: {
            ...qI.f,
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
      cI = "greenvilleWeatherView";
    class JI {
      constructor(OO, DO, MO) {
        this.api = OO, this.localPlayerId = DO, this.name = MO, this.sound = null, OO.preloadSounds([MO])
      }
      set(OO, DO) {
        0 === OO ? this.stop() : this.sound ? this.sound.setRelativeVolume(OO).setMuffle(DO) : this.sound = this.api.playSound(this.localPlayerId, this.name, OO, 1, void 0, !0).setMuffle(DO)
      }
      stop() {
        var OO;
        null === (OO = this.sound) || void 0 === OO || OO.stop(), this.sound = null
      }
    }
    class BI {
      constructor(OO, DO, MO) {
        this.api = OO, this.localPlayerId = DO, this.publishWeather = MO, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new hI(OO, DO, (() => this.muffle())), this.rain = new JI(OO, DO, "rainLoop"), this.roofPatter = new JI(OO, DO, "rainOnRoofLoop"), OO.prepareSoundMuffle("underground")
      }
      iL(OO) {
        if ("weather" === OO[0]) this.weather = OO[1], this.publishWeather(this.weather);
        else if ("lightning" === OO[0]) {
          var DO, MO;
          this.lightning.strike(OO[1], OO[2], null !== (DO = null === (MO = this.precipitation) || void 0 === MO ? void 0 : MO.isRoofed()) && void 0 !== DO && DO)
        } else this.inCabin = OO[1]
      }
      getWeather() {
        return this.weather
      }
      frame(OO, DO) {
        this.inSewers = DO;
        const MO = performance.now(),
          TO = 0 === this.lastMs ? 0 : Math.min(MO - this.lastMs, 250);
        if (this.lastMs = MO, this.shown !== this.weather && 0 === this.strength) {
          var SO, HO;
          this.shown = this.weather;
          const OO = null === (SO = rI[this.shown]) || void 0 === SO ? void 0 : SO.style;
          var IO;
          if (OO && OO !== (null === (HO = this.precipitation) || void 0 === HO ? void 0 : HO.style)) null === (IO = this.precipitation) || void 0 === IO || IO.dispose(), this.precipitation = new dI.b(this.api, OO)
        }
        const uO = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = uO > this.strength ? Math.min(uO, this.strength + TO / 2e4) : Math.max(uO, this.strength - TO / 2e4);
        const kO = rI[this.shown];
        kO && this.precipitation.onAfterRender(OO, this.strength * kO.rate);
        const aO = (null === kO || void 0 === kO ? void 0 : kO.style) === qI.e ? this.strength * kO.rate : 0;
        this.rain.set(.35 * aO, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * aO : 0, null)
      }
      dispose() {
        var OO;
        null === (OO = this.precipitation) || void 0 === OO || OO.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const mI = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      FI = {
        clear: mI,
        rain: {
          ...mI,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...mI,
          deliveryGold: 1.5
        },
        snow: {
          ...mI,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...mI,
          smugglerPrice: .75
        }
      },
      tI = {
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

    function oI(OO) {
      let {
        controller: DO
      } = OO;
      (0, pO.g)(cI, null);
      const {
        t: MO
      } = (0, WO.E)(), TO = DO ? DO.getWeather() : "clear";
      if ("clear" === TO) return null;
      const {
        modifier: SO,
        icon: HO,
        nameKey: IO,
        perkKey: uO,
        perk: kO
      } = tI[TO], aO = MO(uO, {
        percent: Math.round(100 * Math.abs(FI[TO][kO] - 1))
      });
      return (0, ZO.jsx)(PO.h, {
        placement: "statBars",
        children: (0, ZO.jsxs)("div", {
          className: EO()("GreenvilleWeatherChip", SO),
          role: "img",
          "aria-label": `${MO(IO)}: ${aO}`,
          children: [(0, ZO.jsx)(ZD.b, {
            name: HO,
            className: "GreenvilleWeatherChipIcon"
          }), (0, ZO.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: aO
          })]
        })
      })
    }
    const vI = function(OO, DO, MO, TO) {
      let QO, {
        localPlayerId: zO
      } = TO;
      const EO = new rT((OO => {
          HO.k.kL(hT, OO)
        })),
        PO = new gO((OO => {
          HO.k.kL(LO, OO)
        }), EO.holdFor),
        xO = {
          onGain: () => {
            QO.playSound(zO, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (OO, DO) => {
            QO.playSound(zO, "pickUp", .3, 1 + .5 * OO / Math.max(1, DO - 1))
          }
        },
        XO = [],
        pO = {
          open: OO => {
            for (const DO of XO) DO !== OO && DO.onMenuClosed();
            (0, kO.D)()
          },
          close: kO.l,
          dismiss: kO.o
        },
        wO = new ZM((OO => {
          HO.k.kL(wM, OO)
        }), pO, ((OO, DO) => {
          QO.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: OO,
            greenvilleOreSellRequestId: DO
          })
        })),
        CO = new CD((OO => {
          HO.k.kL(pD, OO)
        }), pO, ((OO, DO) => {
          QO.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: OO,
            greenvilleDemolitionPickRequestId: DO
          })
        })),
        ZO = new JD((OO => {
          HO.k.kL(rD, OO)
        }), pO, ((OO, DO) => {
          QO.sendMessageToServer("greenvilleGaragePick", {
            garageCar: OO,
            greenvilleGaragePickRequestId: DO
          })
        })),
        KO = new bT((OO => {
          HO.k.kL(oT, OO)
        })),
        UO = new LT((OO => {
          HO.k.kL(aT, OO)
        }), (OO => {
          HO.k.kL(QT, OO)
        })),
        sO = new OH(function(OO) {
          return "profIsland" === OO ? jH : RH
        }(MO), (OO => {
          HO.k.kL(VS, OO)
        }), (OO => {
          HO.k.kL(bS, OO)
        }), (OO => {
          HO.k.kL(GS, OO)
        })),
        AO = new ZS((OO => {
          HO.k.kL(wS, OO)
        }), pO, sO);
      let RO = null,
        jO = null,
        eO = null,
        yO = null;
      const iO = new nD((OO => {
          HO.k.kL(bD, OO)
        }), (OO => {
          HO.k.kL(GD, OO)
        }), pO, (OO => {
          QO.sendMessageToServer("greenvilleLumberAction", OO)
        })),
        YO = new cM((OO => {
          HO.k.kL(qM, OO)
        }), (OO => {
          HO.k.kL(hM, OO)
        }), pO, (OO => {
          QO.sendMessageToServer("greenvilleFarmAction", OO)
        })),
        WO = new dH((OO => {
          HO.k.kL(NH, OO)
        }), pO, ((OO, DO, MO) => {
          QO.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: OO,
            smugglerSlot: DO,
            greenvilleSmuggleRequestId: MO
          })
        }), (() => {
          (0, IO.e)(QO, zO)
        }));
      XO.push(wO, CO, ZO, iO, YO, WO, AO);
      let fO = null,
        NO = null,
        lO = null;
      return {
        onCreate: OO => {
          QO = OO, sO.start(OO), RO = new pS(KO), jO = new QS(OO, KO), yO = MO ? null : new BI(OO, zO, (OO => {
            HO.k.kL(cI, OO)
          })), eO = new PI(new aO.b(XS, "greenvilleGame:marketDistance"), (OO => {
            HO.k.kL(aI, OO)
          }), (DO => {
            OO.sendMessageToServer("greenvilleTutorialAction", DO)
          }), EO.celebrate, sO), fO = (0, kO.P)((0, SO.createElement)(SO.Fragment, null, (0, SO.createElement)(SI, {
            controller: UO,
            nav: sO
          }), (0, SO.createElement)(VO, {
            controller: PO
          }), (0, SO.createElement)(mT, {
            controller: EO
          }), (0, SO.createElement)(zS, {
            market: KO,
            markers: RO
          }), (0, SO.createElement)(lI, {
            controller: eO
          }), (0, SO.createElement)(pI, {
            controller: eO
          }), (0, SO.createElement)(OS, {
            controller: KO
          }), (0, SO.createElement)(yI, {
            controller: eO
          }), (0, SO.createElement)(iH, {
            controller: UO
          }), (0, SO.createElement)(oI, {
            controller: yO
          }), (0, SO.createElement)(fT, {
            controller: UO
          }, (0, SO.createElement)(eI), (0, SO.createElement)(UH, {
            controller: sO,
            onOpen: AO.open
          }), (0, SO.createElement)(QD, {
            sounds: xO
          }), (0, SO.createElement)(kT, {
            controller: YO
          }), (0, SO.createElement)(MS, {
            controller: KO
          }), (0, SO.createElement)(pM, {
            controller: iO
          })), (0, SO.createElement)(WH, {
            controller: UO
          })), {
            content: (0, SO.createElement)(SO.Fragment, null, (0, SO.createElement)(AM, {
              controller: wO
            }), (0, SO.createElement)(hD, {
              controller: CO
            }), (0, SO.createElement)(FD, {
              controller: ZO
            }), (0, SO.createElement)(XM, {
              controller: iO
            }), (0, SO.createElement)(IT, {
              controller: YO
            }), (0, SO.createElement)(tH, {
              controller: WO
            }), (0, SO.createElement)(CH, {
              controller: AO,
              nav: sO
            })),
            onClose: () => {
              for (const OO of XO) OO.onMenuClosed()
            }
          }), NO = (0, kO.K)(AO.open), lO = (0, uO.t)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: AO.open
          })
        },
        onClose: () => {
          var OO;
          fO(), NO(), lO(), sO.dispose(), EO.dispose(), PO.dispose(), wO.dropPresses(), CO.dropPresses(), ZO.dropPresses(), RO.waypoints.dispose(), jO.dispose(), iO.dropPresses(), YO.dropPresses(), eO.dispose(), WO.dropPresses(), null === (OO = yO) || void 0 === OO || OO.dispose()
        },
        onAfterRender: (OO, DO) => {
          var MO;
          const TO = QO.getPositionView(zO);
          RO.frame(DO, TO), jO.frame(), eO.frame(DO, TO), sO.frame(DO, TO, QO.isLocalPlayerInVehicle()), null === (MO = yO) || void 0 === MO || MO.frame(DO.cameraPosition, sO.isInSewers())
        },
        onReceivedMessageFromServer: (OO, DO) => {
          "greenvilleBackpack" === OO ? PO.iL(DO) : "greenvilleOreBuyer" === OO ? wO.iL(DO) : "greenvilleLumberMill" === OO ? iO.iL(DO) : "greenvilleDemolition" === OO ? CO.iL(DO) : "greenvilleGarage" === OO ? ZO.iL(DO) : "greenvilleFarmBoard" === OO ? YO.iL(DO) : "greenvilleSmuggler" === OO ? WO.iL(DO) : "greenvilleMarket" === OO ? KO.iL(DO) : "greenvilleHud" === OO ? UO.iL(DO) : "greenvilleLevelUp" === OO ? EO.iL(DO) : "greenvillePlots" === OO ? sO.iL(DO) : "greenvilleMapMarkers" === OO ? sO.receiveMarkers(DO) : "greenvilleTutorial" === OO ? eO.iL(DO) : "greenvilleWeather" === OO && yO.iL(DO)
        }
      }
    }
  },
  66430: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => HO
    });
    const TO = 1 / .6,
      SO = {
        kind: "smokePuff"
      };
    class HO {
      constructor(OO, DO, MO) {
        this.style = OO, this.capacity = DO, this.half = MO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(OO, DO, MO) {
        var TO;
        let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (MO === this.lastFrame) return !1;
        if (this.lastFrame = MO, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const HO = null !== (TO = this.particles) && void 0 !== TO ? TO : this.make(OO, DO, MO);
        return HO && (HO.moveTo(DO, this.half), HO.emit(SO)), !0
      }
      make(OO, DO, MO) {
        if (MO - this.failedFrame < this.retryFrames && MO >= this.failedFrame) return null;
        const HO = OO.createParticles(function(OO, DO) {
          var MO;
          const [
            [HO, IO, uO],
            [kO, aO, QO]
          ] = OO.colours, [LO, gO] = "number" === typeof OO.alpha ? [OO.alpha, OO.alpha] : OO.alpha, zO = {
            minColor: [HO, IO, uO, LO],
            maxColor: [kO, aO, QO, gO]
          }, EO = [{
            timeFraction: 0,
            ...zO
          }];
          return OO.hold && EO.push({
            timeFraction: OO.hold,
            ...zO
          }), EO.push({
            timeFraction: 1,
            minColor: [HO, IO, uO, 0],
            maxColor: [kO, aO, QO, 0]
          }), {
            texture: null !== (MO = OO.texture) && void 0 !== MO ? MO : OO.soft ? SO : "square_particle",
            capacity: DO,
            minLifeTime: OO.life[0] / TO,
            maxLifeTime: OO.life[1] / TO,
            minEmitPower: OO.power[0] * TO,
            maxEmitPower: OO.power[1] * TO,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            emitRate: 0,
            gravity: [0, OO.lift * TO * TO, 0],
            dir1: [-OO.spread, 1, -OO.spread],
            dir2: [OO.spread, 1, OO.spread],
            colorGradients: EO,
            blendMode: OO.blendMode
          }
        }(this.style, this.capacity), {
          pos: DO,
          half: this.half
        });
        return HO.isLive() ? (this.retryFrames = 0, this.particles = HO, HO) : (HO.dispose(), this.failedFrame = MO, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66928: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    var TO = MO(96);
    class SO {
      constructor(OO, DO) {
        this.api = OO, this.style = DO, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, TO.isMobile)() ? DO.touch : DO.desktop;
        const {
          half: MO,
          low: SO,
          high: HO
        } = DO.box;
        this.boxHalfExtents = [MO, (HO - SO) / 2, MO]
      }
      onAfterRender(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const MO = performance.now(),
          TO = 0 === this.lastMs ? 0 : Math.min(MO - this.lastMs, 250) / 1e3;
        this.lastMs = MO;
        const {
          half: SO,
          low: HO,
          high: IO
        } = this.style.box, uO = Math.hypot(OO[0] - this.last[0], OO[1] - this.last[1], OO[2] - this.last[2]) > SO;
        if (this.last[0] = OO[0], this.last[1] = OO[1], this.last[2] = OO[2], uO && this.dispose(), (uO || MO >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = MO + 250, this.roofed = this.hasRoof(OO)), !this.api.particlesEnabled()) return void this.dispose();
        const kO = this.tier.perS * DO;
        if (this.roofed || kO <= 0) return void(this.budget = 0);
        const aO = this.at;
        let QO;
        aO[0] = OO[0], aO[1] = OO[1] + (HO + IO) / 2, aO[2] = OO[2], this.system ? (this.budget = Math.min(this.budget + kO * TO, kO / 4), QO = Math.floor(this.budget), this.budget -= QO) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: aO,
          half: this.boxHalfExtents
        }), QO = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), QO > 0 && (this.system.moveTo(aO, this.boxHalfExtents), this.system.emit(QO))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var OO;
        null === (OO = this.system) || void 0 === OO || OO.dispose(), this.system = null
      }
      hasRoof(OO) {
        let [DO, MO, TO] = OO;
        const SO = Math.floor(DO),
          HO = Math.floor(TO);
        let IO = 0;
        for (let uO = Math.floor(MO) + 1; uO <= Math.floor(MO) + this.style.box.high; uO++)
          if (IO = this.api.isSolidToPlayerBlockId(this.api.getBlockId(SO, uO, HO)) ? IO + 1 : 0, IO >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66844: (OO, DO, MO) => {
    function TO(OO) {
      return document.querySelector(`.HotBar [data-inven-idx="${OO}"]`)
    }
    MO.d(DO, {
      c: () => TO
    })
  },
  66937: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      f: () => kO
    });
    var TO = MO(3911),
      SO = MO(66430);

    function HO(OO, DO, MO, TO) {
      let [SO, HO, IO] = OO;
      return [{
        timeFraction: 0,
        minColor: [SO, HO, IO, 0]
      }, {
        timeFraction: MO,
        minColor: [SO, HO, IO, DO]
      }, {
        timeFraction: TO,
        minColor: [SO, HO, IO, DO]
      }, {
        timeFraction: 1,
        minColor: [SO, HO, IO, 0]
      }]
    }
    const IO = [8, 12],
      uO = .3,
      kO = {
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
          minLifeTime: IO[0] / SO.c,
          maxLifeTime: IO[1] / SO.c,
          minEmitPower: 1.1 * SO.c * .8,
          maxEmitPower: 1.1 * SO.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [uO, -1, uO],
          colorGradients: HO([245, 250, 255], .9, .12, .85),
          blendMode: TO.h.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      aO = [.9, 1.2],
      QO = [.04, .1],
      LO = {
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
          minLifeTime: aO[0] / SO.c,
          maxLifeTime: aO[1] / SO.c,
          minEmitPower: 14 * SO.c * .9,
          maxEmitPower: 14 * SO.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [QO[0], -1, QO[0]],
          dir2: [QO[1], -1, QO[1]],
          colorGradients: HO([190, 210, 235], .6, .08, .9),
          blendMode: TO.h.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66602: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      f: () => uO,
      i: () => IO
    });
    var TO = MO(1116);
    const SO = "(max-height: 420px), (max-width: 650px)";

    function HO() {
      return (0, TO.c)(SO)
    }

    function IO(OO) {
      return (0, TO.g)(SO, OO)
    }

    function uO() {
      return (0, TO.e)(SO)
    }
  },
  66611: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => HO
    });
    const TO = new WeakMap;

    function SO(OO) {
      let DO = TO.get(OO);
      return DO || (DO = {
        hidden: OO.hidden,
        x: NaN,
        y: NaN
      }, TO.set(OO, DO)), DO
    }

    function HO(OO, DO) {
      const MO = SO(OO);
      MO.hidden !== DO && (MO.hidden = DO, OO.hidden = DO)
    }

    function IO(OO, DO, MO) {
      const TO = SO(OO);
      TO.x === DO && TO.y === MO || (TO.x = DO, TO.y = MO, OO.style.translate = `${DO}vw ${MO}vh`)
    }
  },
  43007: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      d: () => IO
    });
    var TO = MO(9579);
    const SO = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      HO = [150, 150, 150],
      IO = -2147483648;
    class uO {
      constructor(OO) {
        this.averages = OO, this.byId = new Map
      }
      get(OO) {
        var DO, MO, IO, uO, kO;
        const aO = this.byId.get(OO);
        if (void 0 !== aO) return aO;
        const QO = null !== (DO = null === (MO = TO.j[OO]) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : "",
          LO = QO.split("|")[0],
          gO = null !== (IO = this.averages[QO]) && void 0 !== IO ? IO : this.averages[LO],
          zO = null !== (uO = null !== (kO = null === gO || void 0 === gO ? void 0 : gO[0]) && void 0 !== kO ? kO : SO[LO]) && void 0 !== uO ? uO : 0 === (null === gO || void 0 === gO ? void 0 : gO.length) ? null : HO;
        return this.byId.set(OO, zO), zO
      }
      getDrawnIds() {
        const OO = new Uint8Array(65536);
        for (let DO = 1; DO < 65536; DO++) void 0 !== TO.j[DO] && null !== this.get(DO) && (OO[DO] = 1);
        return OO
      }
      drawPixel(OO, DO, MO, TO, SO, HO) {
        const uO = function(OO, DO, MO) {
            const TO = OO - DO + (OO - MO);
            return Math.max(.65, Math.min(1.2, .97 + .055 * TO))
          }(TO, SO === IO ? TO : SO, HO === IO ? TO : HO),
          kO = this.get(MO);
        OO[DO] = kO[0] * uO, OO[DO + 1] = kO[1] * uO, OO[DO + 2] = kO[2] * uO, OO[DO + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);