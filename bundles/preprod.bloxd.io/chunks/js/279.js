export const id = 279;
export const ids = [279];
export const modules = {
  39988: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Qr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1820),
      Zr = or(1240),
      dr = or(125),
      Rr = or(1329),
      gr = or(1733),
      Xr = or(1806),
      nr = or(5892),
      Sr = or(1644),
      Er = or(5832),
      Br = or(1425);
    const Nr = 2;

    function Ur(rr) {
      return "firstPartyGame" === rr.type ? {
        type: "game",
        gameNameWithVariation: rr.gameNameWithVariation
      } : {
        type: "preview",
        preview: rr.preview
      }
    }

    function zr(rr) {
      let {
        game: Wr,
        showPlaceholder: or
      } = rr;
      return null !== Wr ? (0, Br.jsx)(Er.e, {
        source: Ur(Wr),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : or ? (0, Br.jsx)(Er.c, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Dr(rr) {
      var Wr;
      let {
        category: or,
        title: mr,
        tintColour: xr,
        layout: Vr,
        gameCount: Zr,
        games: dr,
        landscape: Rr = !1
      } = rr;
      const gr = null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.slice(0, Zr)) && void 0 !== Wr ? Wr : [],
        nr = {
          "--custom-game-place-tint": xr
        },
        Er = Vr.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Ur = Vr.bigTiles ? 1 : Nr;
      return (0, Br.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: nr,
        children: [(0, Br.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Br.jsxs)(Xr.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(or)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Br.jsx)("span", {
              children: mr
            }), (0, Br.jsx)(Sr.e, {
              name: "arrow-up"
            })]
          })
        }), (0, Br.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Rr?Vr.columnCount:Ur}, ${Rr?Er:"minmax(0, 1fr)"})`,
            rowGap: Rr && Vr.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Zr
          }, ((rr, Wr) => {
            var or;
            return (0, Br.jsx)(zr, {
              game: null !== (or = gr[Wr]) && void 0 !== or ? or : null,
              showPlaceholder: !dr
            }, Wr)
          }))
        })]
      })
    }
    const pr = {
      parkourPlace: rr => (0, Br.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Br.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Br.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Br.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [rr(0), rr(2)]
            }), rr(1)]
          }), rr(4)]
        }), (0, Br.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [rr(3), rr(5)]
        })]
      }),
      holidayPlace: rr => (0, Br.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Br.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [rr(0), rr(1)]
        })
      })
    };

    function Kr(rr) {
      let {
        place: Wr,
        categories: or
      } = rr;
      return pr[Wr]((rr => {
        const Wr = or[rr];
        return (0, Br.jsx)(Dr, {
          ...Wr,
          landscape: !0
        }, Wr.id)
      }))
    }
    const Lr = {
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
    var lr = or(1259);

    function Qr() {
      var rr;
      const {
        t: Wr
      } = (0, Rr.v)(), or = (0, Vr.q)(), mr = (0, lr.h)(), Sr = (0, nr.e)({
        refresh: !0
      }), Er = or.customGamePlace;
      if (!(0, Zr.i)(Er)) return (0, Br.jsx)(Xr.NavigatePreserveSearch, {
        to: "/"
      });
      const Nr = dr.c[Er],
        Ur = Zr.b[Er],
        zr = null !== (rr = null === Sr || void 0 === Sr ? void 0 : Sr[Er]) && void 0 !== rr ? rr : null,
        pr = Lr[Er],
        Qr = Ur.map(((rr, or) => {
          var mr;
          return {
            id: rr.id,
            category: rr.category,
            title: Wr(rr.displayTranslationKey),
            tintColour: rr.tintColour,
            layout: pr[or],
            gameCount: rr.maxGames,
            games: null !== (mr = null === zr || void 0 === zr ? void 0 : zr[rr.id]) && void 0 !== mr ? mr : null
          }
        }));
      return (0, Br.jsxs)("div", {
        className: xr()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === Er
        }),
        children: [(0, Br.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Er}/${Nr.largePicture}.png)`
          }
        }), (0, Br.jsx)("h1", {
          className: "VisuallyHidden",
          children: Wr(Nr.title)
        }), (0, Br.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Br.jsx)(gr.b, {
            onClick: () => (0, Xr.navigatePreserveSearch)("/"),
            children: Wr("homePage:backToGames")
          })
        }), !mr && (0, Br.jsx)(Kr, {
          place: Er,
          categories: Qr
        }), mr && (0, Br.jsx)("div", {
          className: xr()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Qr.map((rr => (0, Br.jsx)(Dr, {
            ...rr
          }, rr.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);