export const id = 275;
export const ids = [275];
export const modules = {
  39111: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Es
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1867),
      bs = qs(1339),
      gs = qs(107),
      vs = qs(1467),
      Fs = qs(1785),
      zs = qs(1855),
      Xs = qs(5408),
      ds = qs(1713),
      os = qs(5344),
      Bs = qs(4061),
      Os = qs(1552);
    const is = 2;

    function Ds(ss) {
      return "firstPartyGame" === ss.type ? {
        type: "game",
        gameNameWithVariation: ss.gameNameWithVariation
      } : {
        type: "preview",
        preview: ss.preview
      }
    }

    function ts(ss) {
      let {
        game: Ms,
        disabled: qs,
        showPlaceholder: Ps
      } = ss;
      return null !== Ms ? (0, Os.jsx)(os.f, {
        source: Ds(Ms),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: qs,
        entrySource: "customGamePlace"
      }) : Ps ? (0, Os.jsx)(os.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Gs(ss) {
      var Ms;
      let {
        category: qs,
        title: Ps,
        tintColour: as,
        layout: Ys,
        gameCount: bs,
        games: gs,
        landscape: vs = !1
      } = ss;
      const {
        followsLeader: Fs
      } = (0, Bs.i)(), Xs = null !== (Ms = null === gs || void 0 === gs ? void 0 : gs.slice(0, bs)) && void 0 !== Ms ? Ms : [], os = {
        "--custom-game-place-tint": as
      }, Ds = Ys.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", Gs = Ys.bigTiles ? 1 : is;
      return (0, Os.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: os,
        children: [(0, Os.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Os.jsxs)(zs.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(qs)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Os.jsx)("span", {
              children: Ps
            }), (0, Os.jsx)(ds.c, {
              name: "arrow-up"
            })]
          })
        }), (0, Os.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${vs?Ys.columnCount:Gs}, ${vs?Ds:"minmax(0, 1fr)"})`,
            rowGap: vs && Ys.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: bs
          }, ((ss, Ms) => {
            var qs;
            return (0, Os.jsx)(ts, {
              game: null !== (qs = Xs[Ms]) && void 0 !== qs ? qs : null,
              disabled: Fs,
              showPlaceholder: !gs
            }, Ms)
          }))
        })]
      })
    }
    const Zs = {
      parkourPlace: ss => (0, Os.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Os.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Os.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Os.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ss(0), ss(2)]
            }), ss(1)]
          }), ss(4)]
        }), (0, Os.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(3), ss(5)]
        })]
      }),
      holidayPlace: ss => (0, Os.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Os.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(0), ss(1)]
        })
      })
    };

    function Us(ss) {
      let {
        place: Ms,
        categories: qs
      } = ss;
      return Zs[Ms]((ss => {
        const Ms = qs[ss];
        return (0, Os.jsx)(Gs, {
          ...Ms,
          landscape: !0
        }, Ms.id)
      }))
    }
    const Qs = {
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
    var Ws = qs(1359);

    function Es() {
      var ss;
      const {
        t: Ms
      } = (0, vs.H)(), qs = (0, Ys.G)(), Ps = (0, Ws.j)(), ds = (0, Xs.d)({
        refresh: !0
      }), os = qs.customGamePlace;
      if (!(0, bs.k)(os)) return (0, Os.jsx)(zs.NavigatePreserveSearch, {
        to: "/"
      });
      const Bs = gs.c[os],
        is = bs.b[os],
        Ds = null !== (ss = null === ds || void 0 === ds ? void 0 : ds[os]) && void 0 !== ss ? ss : null,
        ts = Qs[os],
        Zs = is.map(((ss, qs) => {
          var Ps;
          return {
            id: ss.id,
            category: ss.category,
            title: Ms(ss.displayTranslationKey),
            tintColour: ss.tintColour,
            layout: ts[qs],
            gameCount: ss.maxGames,
            games: null !== (Ps = null === Ds || void 0 === Ds ? void 0 : Ds[ss.id]) && void 0 !== Ps ? Ps : null
          }
        }));
      return (0, Os.jsxs)("div", {
        className: as()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === os
        }),
        children: [(0, Os.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${os}/${Bs.largePicture}.png)`
          }
        }), (0, Os.jsx)("h1", {
          className: "VisuallyHidden",
          children: Ms(Bs.title)
        }), (0, Os.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Os.jsx)(Fs.b, {
            onClick: () => (0, zs.navigatePreserveSearch)("/"),
            children: Ms("homePage:backToGames")
          })
        }), !Ps && (0, Os.jsx)(Us, {
          place: os,
          categories: Zs
        }), Ps && (0, Os.jsx)("div", {
          className: as()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Zs.map((ss => (0, Os.jsx)(Gs, {
            ...ss
          }, ss.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);