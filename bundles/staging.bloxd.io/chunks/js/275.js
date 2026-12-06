export const id = 275;
export const ids = [275];
export const modules = {
  39274: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => vs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1853),
      Ps = ts(1321),
      Os = ts(108),
      zs = ts(1428),
      hs = ts(1766),
      ps = ts(1839),
      xs = ts(5497),
      Ds = ts(1679),
      qs = ts(5434),
      fs = ts(4099),
      Hs = ts(1516);
    const Ts = 2;

    function Ms(ss) {
      return "firstPartyGame" === ss.type ? {
        type: "game",
        gameNameWithVariation: ss.gameNameWithVariation
      } : {
        type: "preview",
        preview: ss.preview
      }
    }

    function ws(ss) {
      let {
        game: Cs,
        disabled: ts,
        showPlaceholder: ks
      } = ss;
      return null !== Cs ? (0, Hs.jsx)(qs.h, {
        source: Ms(Cs),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: ts,
        entrySource: "customGamePlace"
      }) : ks ? (0, Hs.jsx)(qs.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Xs(ss) {
      var Cs;
      let {
        category: ts,
        title: ks,
        tintColour: os,
        layout: Es,
        gameCount: Ps,
        games: Os,
        landscape: zs = !1
      } = ss;
      const {
        followsLeader: hs
      } = (0, fs.d)(), xs = null !== (Cs = null === Os || void 0 === Os ? void 0 : Os.slice(0, Ps)) && void 0 !== Cs ? Cs : [], qs = {
        "--custom-game-place-tint": os
      }, Ms = Es.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", Xs = Es.bigTiles ? 1 : Ts;
      return (0, Hs.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: qs,
        children: [(0, Hs.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Hs.jsxs)(ps.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(ts)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Hs.jsx)("span", {
              children: ks
            }), (0, Hs.jsx)(Ds.c, {
              name: "arrow-up"
            })]
          })
        }), (0, Hs.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${zs?Es.columnCount:Xs}, ${zs?Ms:"minmax(0, 1fr)"})`,
            rowGap: zs && Es.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Ps
          }, ((ss, Cs) => {
            var ts;
            return (0, Hs.jsx)(ws, {
              game: null !== (ts = xs[Cs]) && void 0 !== ts ? ts : null,
              disabled: hs,
              showPlaceholder: !Os
            }, Cs)
          }))
        })]
      })
    }
    const As = {
      parkourPlace: ss => (0, Hs.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Hs.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Hs.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Hs.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ss(0), ss(2)]
            }), ss(1)]
          }), ss(4)]
        }), (0, Hs.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(3), ss(5)]
        })]
      }),
      holidayPlace: ss => (0, Hs.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Hs.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ss(0), ss(1)]
        })
      })
    };

    function Ss(ss) {
      let {
        place: Cs,
        categories: ts
      } = ss;
      return As[Cs]((ss => {
        const Cs = ts[ss];
        return (0, Hs.jsx)(Xs, {
          ...Cs,
          landscape: !0
        }, Cs.id)
      }))
    }
    const us = {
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
    var ns = ts(1334);

    function vs() {
      var ss;
      const {
        t: Cs
      } = (0, zs.F)(), ts = (0, Es.z)(), ks = (0, ns.k)(), Ds = (0, xs.e)({
        refresh: !0
      }), qs = ts.customGamePlace;
      if (!(0, Ps.r)(qs)) return (0, Hs.jsx)(ps.NavigatePreserveSearch, {
        to: "/"
      });
      const fs = Os.d[qs],
        Ts = Ps.d[qs],
        Ms = null !== (ss = null === Ds || void 0 === Ds ? void 0 : Ds[qs]) && void 0 !== ss ? ss : null,
        ws = us[qs],
        As = Ts.map(((ss, ts) => {
          var ks;
          return {
            id: ss.id,
            category: ss.category,
            title: Cs(ss.displayTranslationKey),
            tintColour: ss.tintColour,
            layout: ws[ts],
            gameCount: ss.maxGames,
            games: null !== (ks = null === Ms || void 0 === Ms ? void 0 : Ms[ss.id]) && void 0 !== ks ? ks : null
          }
        }));
      return (0, Hs.jsxs)("div", {
        className: os()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === qs
        }),
        children: [(0, Hs.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${qs}/${fs.largePicture}.png)`
          }
        }), (0, Hs.jsx)("h1", {
          className: "VisuallyHidden",
          children: Cs(fs.title)
        }), (0, Hs.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Hs.jsx)(hs.b, {
            onClick: () => (0, ps.navigatePreserveSearch)("/"),
            children: Cs("homePage:backToGames")
          })
        }), !ks && (0, Hs.jsx)(Ss, {
          place: qs,
          categories: As
        }), ks && (0, Hs.jsx)("div", {
          className: os()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: As.map((ss => (0, Hs.jsx)(Xs, {
            ...ss
          }, ss.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);