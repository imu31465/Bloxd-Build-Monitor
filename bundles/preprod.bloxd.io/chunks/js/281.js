export const id = 281;
export const ids = [281];
export const modules = {
  39623: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Pb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1905),
      Sb = Qb(1378),
      rb = Qb(127),
      fb = Qb(1477),
      mb = Qb(1811),
      Ab = Qb(1889),
      Fb = Qb(5643),
      wb = Qb(1729),
      Xb = Qb(5576),
      Gb = Qb(4129),
      Tb = Qb(1569);
    const kb = 2;

    function ib(bb) {
      return "firstPartyGame" === bb.type ? {
        type: "game",
        gameNameWithVariation: bb.gameNameWithVariation
      } : {
        type: "preview",
        preview: bb.preview
      }
    }

    function ab(bb) {
      let {
        game: Lb,
        disabled: Qb,
        showPlaceholder: Yb
      } = bb;
      return null !== Lb ? (0, Tb.jsx)(Xb.f, {
        source: ib(Lb),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: Qb,
        entrySource: "customGamePlace"
      }) : Yb ? (0, Tb.jsx)(Xb.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function lb(bb) {
      var Lb;
      let {
        category: Qb,
        title: Yb,
        tintColour: Vb,
        layout: Hb,
        gameCount: Sb,
        games: rb,
        landscape: fb = !1
      } = bb;
      const {
        followsLeader: mb
      } = (0, Gb.g)(), Fb = null !== (Lb = null === rb || void 0 === rb ? void 0 : rb.slice(0, Sb)) && void 0 !== Lb ? Lb : [], Xb = {
        "--custom-game-place-tint": Vb
      }, ib = Hb.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", lb = Hb.bigTiles ? 1 : kb;
      return (0, Tb.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Xb,
        children: [(0, Tb.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Tb.jsxs)(Ab.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Qb)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Tb.jsx)("span", {
              children: Yb
            }), (0, Tb.jsx)(wb.b, {
              name: "arrow-up"
            })]
          })
        }), (0, Tb.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${fb?Hb.columnCount:lb}, ${fb?ib:"minmax(0, 1fr)"})`,
            rowGap: fb && Hb.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Sb
          }, ((bb, Lb) => {
            var Qb;
            return (0, Tb.jsx)(ab, {
              game: null !== (Qb = Fb[Lb]) && void 0 !== Qb ? Qb : null,
              disabled: mb,
              showPlaceholder: !rb
            }, Lb)
          }))
        })]
      })
    }
    const Nb = {
      parkourPlace: bb => (0, Tb.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Tb.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Tb.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Tb.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [bb(0), bb(2)]
            }), bb(1)]
          }), bb(4)]
        }), (0, Tb.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [bb(3), bb(5)]
        })]
      }),
      holidayPlace: bb => (0, Tb.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Tb.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [bb(0), bb(1)]
        })
      })
    };

    function sb(bb) {
      let {
        place: Lb,
        categories: Qb
      } = bb;
      return Nb[Lb]((bb => {
        const Lb = Qb[bb];
        return (0, Tb.jsx)(lb, {
          ...Lb,
          landscape: !0
        }, Lb.id)
      }))
    }
    const xb = {
      parkourPlace: [{
        columnCount: 2
      }, {
        columnCount: 6
      }, {
        columnCount: 4
      }, {
        columnCount: 3
      }, {
        columnCount: 1
      }, {
        columnCount: 4
      }],
      holidayPlace: [{
        columnCount: 1,
        bigTiles: !0
      }, {
        columnCount: 5
      }]
    };
    var zb = Qb(1395);

    function Pb() {
      var bb;
      const {
        t: Lb
      } = (0, fb.F)(), Qb = (0, Hb.B)(), Yb = (0, zb.k)(), wb = (0, Fb.e)({
        refresh: !0
      }), Xb = Qb.customGamePlace;
      if (!(0, Sb.o)(Xb)) return (0, Tb.jsx)(Ab.NavigatePreserveSearch, {
        to: "/"
      });
      const Gb = rb.d[Xb],
        kb = Sb.d[Xb],
        ib = null !== (bb = null === wb || void 0 === wb ? void 0 : wb[Xb]) && void 0 !== bb ? bb : null,
        ab = xb[Xb],
        Nb = kb.map(((bb, Qb) => {
          var Yb;
          return {
            id: bb.id,
            category: bb.category,
            title: Lb(bb.displayTranslationKey),
            tintColour: bb.tintColour,
            layout: ab[Qb],
            gameCount: bb.maxGames,
            games: null !== (Yb = null === ib || void 0 === ib ? void 0 : ib[bb.id]) && void 0 !== Yb ? Yb : null
          }
        }));
      return (0, Tb.jsxs)("div", {
        className: Vb()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === Xb
        }),
        children: [(0, Tb.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Xb}/${Gb.largePicture}.png)`
          }
        }), (0, Tb.jsx)("h1", {
          className: "VisuallyHidden",
          children: Lb(Gb.title)
        }), (0, Tb.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Tb.jsx)(mb.c, {
            onClick: () => (0, Ab.navigatePreserveSearch)("/"),
            children: Lb("homePage:backToGames")
          })
        }), !Yb && (0, Tb.jsx)(sb, {
          place: Xb,
          categories: Nb
        }), Yb && (0, Tb.jsx)("div", {
          className: Vb()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Nb.map((bb => (0, Tb.jsx)(lb, {
            ...bb
          }, bb.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);