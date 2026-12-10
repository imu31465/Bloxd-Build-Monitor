export const id = 285;
export const ids = [285];
export const modules = {
  40074: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Ds
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1826),
      Es = Gs(1292),
      Ks = Gs(123),
      bs = Gs(1389),
      os = Gs(1733),
      Zs = Gs(1817),
      Us = Gs(5907),
      Ps = Gs(1656),
      xs = Gs(5850),
      qs = Gs(1481);
    const ks = 2;

    function Qs(ss) {
      return "firstPartyGame" === ss.type ? {
        type: "game",
        gameNameWithVariation: ss.gameNameWithVariation
      } : {
        type: "preview",
        preview: ss.preview
      }
    }

    function Ms(ss) {
      let {
        game: ws,
        showPlaceholder: Gs
      } = ss;
      return null !== ws ? (0, qs.jsx)(xs.h, {
        source: Qs(ws),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Gs ? (0, qs.jsx)(xs.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function ls(ss) {
      var ws;
      let {
        category: Gs,
        title: us,
        tintColour: ns,
        layout: cs,
        gameCount: Es,
        games: Ks,
        landscape: bs = !1
      } = ss;
      const os = null !== (ws = null === Ks || void 0 === Ks ? void 0 : Ks.slice(0, Es)) && void 0 !== ws ? ws : [],
        Us = {
          "--custom-game-place-tint": ns
        },
        xs = cs.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Qs = cs.bigTiles ? 1 : ks;
      return (0, qs.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Us,
        children: [(0, qs.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, qs.jsxs)(Zs.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Gs)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, qs.jsx)("span", {
              children: us
            }), (0, qs.jsx)(Ps.e, {
              name: "arrow-up"
            })]
          })
        }), (0, qs.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${bs?cs.columnCount:Qs}, ${bs?xs:"minmax(0, 1fr)"})`,
            rowGap: bs && cs.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Es
          }, ((ss, ws) => {
            var Gs;
            return (0, qs.jsx)(Ms, {
              game: null !== (Gs = os[ws]) && void 0 !== Gs ? Gs : null,
              showPlaceholder: !Ks
            }, ws)
          }))
        })]
      })
    }
    const Cs = {
      parkourPlace: ss => (0, qs.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, qs.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, qs.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, qs.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ss(0), ss(2)]
            }), ss(1)]
          }), ss(4)]
        }), (0, qs.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(3), ss(5)]
        })]
      }),
      holidayPlace: ss => (0, qs.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, qs.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(0), ss(1)]
        })
      })
    };

    function ms(ss) {
      let {
        place: ws,
        categories: Gs
      } = ss;
      return Cs[ws]((ss => {
        const ws = Gs[ss];
        return (0, qs.jsx)(ls, {
          ...ws,
          landscape: !0
        }, ws.id)
      }))
    }
    const gs = {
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
    var rs = Gs(1307);

    function Ds() {
      var ss;
      const {
        t: ws
      } = (0, bs.B)(), Gs = (0, cs.y)(), us = (0, rs.m)(), Ps = (0, Us.b)({
        refresh: !0
      }), xs = Gs.customGamePlace;
      if (!(0, Es.m)(xs)) return (0, qs.jsx)(Zs.NavigatePreserveSearch, {
        to: "/"
      });
      const ks = Ks.d[xs],
        Qs = Es.d[xs],
        Ms = null !== (ss = null === Ps || void 0 === Ps ? void 0 : Ps[xs]) && void 0 !== ss ? ss : null,
        Cs = gs[xs],
        Ds = Qs.map(((ss, Gs) => {
          var us;
          return {
            id: ss.id,
            category: ss.category,
            title: ws(ss.displayTranslationKey),
            tintColour: ss.tintColour,
            layout: Cs[Gs],
            gameCount: ss.maxGames,
            games: null !== (us = null === Ms || void 0 === Ms ? void 0 : Ms[ss.id]) && void 0 !== us ? us : null
          }
        }));
      return (0, qs.jsxs)("div", {
        className: ns()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === xs
        }),
        children: [(0, qs.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${xs}/${ks.largePicture}.png)`
          }
        }), (0, qs.jsx)("h1", {
          className: "VisuallyHidden",
          children: ws(ks.title)
        }), (0, qs.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, qs.jsx)(os.d, {
            onClick: () => (0, Zs.navigatePreserveSearch)("/"),
            children: ws("homePage:backToGames")
          })
        }), !us && (0, qs.jsx)(ms, {
          place: xs,
          categories: Ds
        }), us && (0, qs.jsx)("div", {
          className: ns()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Ds.map((ss => (0, qs.jsx)(ls, {
            ...ss
          }, ss.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);