export const id = 275;
export const ids = [275];
export const modules = {
  39352: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Ss
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1861),
      Ys = xs(1304),
      Xs = xs(136),
      rs = xs(1418),
      Es = xs(1774),
      qs = xs(1852),
      Ns = xs(5454),
      Ks = xs(1676),
      ws = xs(5382),
      Ls = xs(4077),
      Vs = xs(1518);
    const Fs = 2;

    function is(ss) {
      return "firstPartyGame" === ss.type ? {
        type: "game",
        gameNameWithVariation: ss.gameNameWithVariation
      } : {
        type: "preview",
        preview: ss.preview
      }
    }

    function Os(ss) {
      let {
        game: ds,
        disabled: xs,
        showPlaceholder: fs
      } = ss;
      return null !== ds ? (0, Vs.jsx)(ws.f, {
        source: is(ds),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: xs,
        entrySource: "customGamePlace"
      }) : fs ? (0, Vs.jsx)(ws.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function ps(ss) {
      var ds;
      let {
        category: xs,
        title: fs,
        tintColour: Bs,
        layout: Gs,
        gameCount: Ys,
        games: Xs,
        landscape: rs = !1
      } = ss;
      const {
        followsLeader: Es
      } = (0, Ls.h)(), Ns = null !== (ds = null === Xs || void 0 === Xs ? void 0 : Xs.slice(0, Ys)) && void 0 !== ds ? ds : [], ws = {
        "--custom-game-place-tint": Bs
      }, is = Gs.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", ps = Gs.bigTiles ? 1 : Fs;
      return (0, Vs.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: ws,
        children: [(0, Vs.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Vs.jsxs)(qs.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(xs)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Vs.jsx)("span", {
              children: fs
            }), (0, Vs.jsx)(Ks.e, {
              name: "arrow-up"
            })]
          })
        }), (0, Vs.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${rs?Gs.columnCount:ps}, ${rs?is:"minmax(0, 1fr)"})`,
            rowGap: rs && Gs.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Ys
          }, ((ss, ds) => {
            var xs;
            return (0, Vs.jsx)(Os, {
              game: null !== (xs = Ns[ds]) && void 0 !== xs ? xs : null,
              disabled: Es,
              showPlaceholder: !Xs
            }, ds)
          }))
        })]
      })
    }
    const us = {
      parkourPlace: ss => (0, Vs.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Vs.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Vs.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Vs.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ss(0), ss(2)]
            }), ss(1)]
          }), ss(4)]
        }), (0, Vs.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(3), ss(5)]
        })]
      }),
      holidayPlace: ss => (0, Vs.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Vs.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(0), ss(1)]
        })
      })
    };

    function gs(ss) {
      let {
        place: ds,
        categories: xs
      } = ss;
      return us[ds]((ss => {
        const ds = xs[ss];
        return (0, Vs.jsx)(ps, {
          ...ds,
          landscape: !0
        }, ds.id)
      }))
    }
    const es = {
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
    var Rs = xs(1325);

    function Ss() {
      var ss;
      const {
        t: ds
      } = (0, rs.I)(), xs = (0, Gs.G)(), fs = (0, Rs.i)(), Ks = (0, Ns.b)({
        refresh: !0
      }), ws = xs.customGamePlace;
      if (!(0, Ys.q)(ws)) return (0, Vs.jsx)(qs.NavigatePreserveSearch, {
        to: "/"
      });
      const Ls = Xs.d[ws],
        Fs = Ys.e[ws],
        is = null !== (ss = null === Ks || void 0 === Ks ? void 0 : Ks[ws]) && void 0 !== ss ? ss : null,
        Os = es[ws],
        us = Fs.map(((ss, xs) => {
          var fs;
          return {
            id: ss.id,
            category: ss.category,
            title: ds(ss.displayTranslationKey),
            tintColour: ss.tintColour,
            layout: Os[xs],
            gameCount: ss.maxGames,
            games: null !== (fs = null === is || void 0 === is ? void 0 : is[ss.id]) && void 0 !== fs ? fs : null
          }
        }));
      return (0, Vs.jsxs)("div", {
        className: Bs()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === ws
        }),
        children: [(0, Vs.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${ws}/${Ls.largePicture}.png)`
          }
        }), (0, Vs.jsx)("h1", {
          className: "VisuallyHidden",
          children: ds(Ls.title)
        }), (0, Vs.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Vs.jsx)(Es.d, {
            onClick: () => (0, qs.navigatePreserveSearch)("/"),
            children: ds("homePage:backToGames")
          })
        }), !fs && (0, Vs.jsx)(gs, {
          place: ws,
          categories: us
        }), fs && (0, Vs.jsx)("div", {
          className: Bs()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: us.map((ss => (0, Vs.jsx)(ps, {
            ...ss
          }, ss.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);