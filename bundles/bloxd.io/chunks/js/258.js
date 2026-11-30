export const id = 258;
export const ids = [258];
export const modules = {
  38388: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => ks
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(1685),
      Ks = fs(1158),
      ls = fs(869),
      Fs = fs(1260),
      vs = fs(1602),
      Us = fs(1672),
      Hs = fs(5112),
      as = fs(1500),
      Bs = fs(5021),
      Os = fs(3768),
      As = fs(1357);
    const Ms = 2;

    function ys(ss) {
      return "firstPartyGame" === ss.type ? {
        type: "game",
        gameNameWithVariation: ss.gameNameWithVariation
      } : {
        type: "preview",
        preview: ss.preview
      }
    }

    function es(ss) {
      let {
        game: Qs,
        disabled: fs,
        showPlaceholder: Ts
      } = ss;
      return null !== Qs ? (0, As.jsx)(Bs.d, {
        source: ys(Qs),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: fs,
        entrySource: "customGamePlace"
      }) : Ts ? (0, As.jsx)(Bs.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function ns(ss) {
      var Qs;
      let {
        category: fs,
        title: Ts,
        tintColour: ws,
        layout: Ds,
        gameCount: Ks,
        games: ls,
        landscape: Fs = !1
      } = ss;
      const {
        followsLeader: vs
      } = (0, Os.g)(), Hs = null !== (Qs = null === ls || void 0 === ls ? void 0 : ls.slice(0, Ks)) && void 0 !== Qs ? Qs : [], Bs = {
        "--custom-game-place-tint": ws
      }, ys = Ds.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", ns = Ds.bigTiles ? 1 : Ms;
      return (0, As.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Bs,
        children: [(0, As.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, As.jsxs)(Us.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(fs)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, As.jsx)("span", {
              children: Ts
            }), (0, As.jsx)(as.e, {
              name: "arrow-up"
            })]
          })
        }), (0, As.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Fs?Ds.columnCount:ns}, ${Fs?ys:"minmax(0, 1fr)"})`
          },
          children: Array.from({
            length: Ks
          }, ((ss, Qs) => {
            var fs;
            return (0, As.jsx)(es, {
              game: null !== (fs = Hs[Qs]) && void 0 !== fs ? fs : null,
              disabled: vs,
              showPlaceholder: !ls
            }, Qs)
          }))
        })]
      })
    }
    const Ns = {
      parkourPlace: ss => (0, As.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, As.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, As.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, As.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ss(0), ss(2)]
            }), ss(1)]
          }), ss(4)]
        }), (0, As.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(3), ss(5)]
        })]
      }),
      holidayPlace: ss => (0, As.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, As.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(0), ss(1)]
        })
      })
    };

    function cs(ss) {
      let {
        place: Qs,
        categories: fs
      } = ss;
      return Ns[Qs]((ss => {
        const Qs = fs[ss];
        return (0, As.jsx)(ns, {
          ...Qs,
          landscape: !0
        }, Qs.id)
      }))
    }
    const Gs = {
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
    var Cs = fs(1176);

    function ks() {
      var ss;
      const {
        t: Qs
      } = (0, Fs.D)(), fs = (0, Ds.B)(), Ts = (0, Cs.g)(), as = (0, Hs.e)({
        refresh: !0
      }), Bs = fs.customGamePlace;
      if (!(0, Ks.o)(Bs)) return (0, As.jsx)(Us.NavigatePreserveSearch, {
        to: "/"
      });
      const Os = ls.b[Bs],
        Ms = Ks.d[Bs],
        ys = null !== (ss = null === as || void 0 === as ? void 0 : as[Bs]) && void 0 !== ss ? ss : null,
        es = Gs[Bs],
        Ns = Ms.map(((ss, fs) => {
          var Ts;
          return {
            id: ss.id,
            category: ss.category,
            title: Qs(ss.displayTranslationKey),
            tintColour: ss.tintColour,
            layout: es[fs],
            gameCount: ss.maxGames,
            games: null !== (Ts = null === ys || void 0 === ys ? void 0 : ys[ss.id]) && void 0 !== Ts ? Ts : null
          }
        }));
      return (0, As.jsxs)("div", {
        className: ws()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === Bs
        }),
        children: [(0, As.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Bs}/${Os.largePicture}.png)`
          }
        }), (0, As.jsx)("h1", {
          className: "VisuallyHidden",
          children: Qs(Os.title)
        }), (0, As.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, As.jsx)(vs.e, {
            onClick: () => (0, Us.navigatePreserveSearch)("/"),
            children: Qs("homePage:backToGames")
          })
        }), !Ts && (0, As.jsx)(cs, {
          place: Bs,
          categories: Ns
        }), Ts && (0, As.jsx)("div", {
          className: ws()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Ns.map((ss => (0, As.jsx)(ns, {
            ...ss
          }, ss.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);