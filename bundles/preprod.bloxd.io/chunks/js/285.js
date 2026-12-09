export const id = 285;
export const ids = [285];
export const modules = {
  40201: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Bt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1857),
      bt = ht(1324),
      Ut = ht(123),
      Gt = ht(1418),
      et = ht(1762),
      kt = ht(1847),
      mt = ht(5976),
      Tt = ht(1679),
      Ot = ht(5911),
      rt = ht(1504);
    const ft = 2;

    function Kt(tt) {
      return "firstPartyGame" === tt.type ? {
        type: "game",
        gameNameWithVariation: tt.gameNameWithVariation
      } : {
        type: "preview",
        preview: tt.preview
      }
    }

    function it(tt) {
      let {
        game: pt,
        showPlaceholder: ht
      } = tt;
      return null !== pt ? (0, rt.jsx)(Ot.g, {
        source: Kt(pt),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : ht ? (0, rt.jsx)(Ot.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function qt(tt) {
      var pt;
      let {
        category: ht,
        title: Lt,
        tintColour: Rt,
        layout: At,
        gameCount: bt,
        games: Ut,
        landscape: Gt = !1
      } = tt;
      const et = null !== (pt = null === Ut || void 0 === Ut ? void 0 : Ut.slice(0, bt)) && void 0 !== pt ? pt : [],
        mt = {
          "--custom-game-place-tint": Rt
        },
        Ot = At.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Kt = At.bigTiles ? 1 : ft;
      return (0, rt.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: mt,
        children: [(0, rt.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, rt.jsxs)(kt.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(ht)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, rt.jsx)("span", {
              children: Lt
            }), (0, rt.jsx)(Tt.e, {
              name: "arrow-up"
            })]
          })
        }), (0, rt.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Gt?At.columnCount:Kt}, ${Gt?Ot:"minmax(0, 1fr)"})`,
            rowGap: Gt && At.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: bt
          }, ((tt, pt) => {
            var ht;
            return (0, rt.jsx)(it, {
              game: null !== (ht = et[pt]) && void 0 !== ht ? ht : null,
              showPlaceholder: !Ut
            }, pt)
          }))
        })]
      })
    }
    const ot = {
      parkourPlace: tt => (0, rt.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, rt.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, rt.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, rt.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [tt(0), tt(2)]
            }), tt(1)]
          }), tt(4)]
        }), (0, rt.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [tt(3), tt(5)]
        })]
      }),
      holidayPlace: tt => (0, rt.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, rt.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [tt(0), tt(1)]
        })
      })
    };

    function It(tt) {
      let {
        place: pt,
        categories: ht
      } = tt;
      return ot[pt]((tt => {
        const pt = ht[tt];
        return (0, rt.jsx)(qt, {
          ...pt,
          landscape: !0
        }, pt.id)
      }))
    }
    const Qt = {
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
    var Yt = ht(1339);

    function Bt() {
      var tt;
      const {
        t: pt
      } = (0, Gt.A)(), ht = (0, At.w)(), Lt = (0, Yt.t)(), Tt = (0, mt.c)({
        refresh: !0
      }), Ot = ht.customGamePlace;
      if (!(0, bt.j)(Ot)) return (0, rt.jsx)(kt.NavigatePreserveSearch, {
        to: "/"
      });
      const ft = Ut.d[Ot],
        Kt = bt.c[Ot],
        it = null !== (tt = null === Tt || void 0 === Tt ? void 0 : Tt[Ot]) && void 0 !== tt ? tt : null,
        ot = Qt[Ot],
        Bt = Kt.map(((tt, ht) => {
          var Lt;
          return {
            id: tt.id,
            category: tt.category,
            title: pt(tt.displayTranslationKey),
            tintColour: tt.tintColour,
            layout: ot[ht],
            gameCount: tt.maxGames,
            games: null !== (Lt = null === it || void 0 === it ? void 0 : it[tt.id]) && void 0 !== Lt ? Lt : null
          }
        }));
      return (0, rt.jsxs)("div", {
        className: Rt()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === Ot
        }),
        children: [(0, rt.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Ot}/${ft.largePicture}.png)`
          }
        }), (0, rt.jsx)("h1", {
          className: "VisuallyHidden",
          children: pt(ft.title)
        }), (0, rt.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, rt.jsx)(et.c, {
            onClick: () => (0, kt.navigatePreserveSearch)("/"),
            children: pt("homePage:backToGames")
          })
        }), !Lt && (0, rt.jsx)(It, {
          place: Ot,
          categories: Bt
        }), Lt && (0, rt.jsx)("div", {
          className: Rt()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Bt.map((tt => (0, rt.jsx)(qt, {
            ...tt
          }, tt.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);