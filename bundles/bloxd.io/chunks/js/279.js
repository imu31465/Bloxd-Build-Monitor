export const id = 279;
export const ids = [279];
export const modules = {
  39986: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => kf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1853),
      nf = If(1289),
      Ef = If(120),
      af = If(1379),
      df = If(1768),
      sf = If(1845),
      Df = If(5886),
      zf = If(1686),
      uf = If(5823),
      Xf = If(1474);
    const of = 2;

    function Cf(ff) {
      return "firstPartyGame" === ff.type ? {
        type: "game",
        gameNameWithVariation: ff.gameNameWithVariation
      } : {
        type: "preview",
        preview: ff.preview
      }
    }

    function wf(ff) {
      let {
        game: tf,
        showPlaceholder: If
      } = ff;
      return null !== tf ? (0, Xf.jsx)(uf.e, {
        source: Cf(tf),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : If ? (0, Xf.jsx)(uf.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Uf(ff) {
      var tf;
      let {
        category: If,
        title: bf,
        tintColour: ef,
        layout: Lf,
        gameCount: nf,
        games: Ef,
        landscape: af = !1
      } = ff;
      const df = null !== (tf = null === Ef || void 0 === Ef ? void 0 : Ef.slice(0, nf)) && void 0 !== tf ? tf : [],
        Df = {
          "--custom-game-place-tint": ef
        },
        uf = Lf.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Cf = Lf.bigTiles ? 1 : of;
      return (0, Xf.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Df,
        children: [(0, Xf.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Xf.jsxs)(sf.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(If)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Xf.jsx)("span", {
              children: bf
            }), (0, Xf.jsx)(zf.b, {
              name: "arrow-up"
            })]
          })
        }), (0, Xf.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${af?Lf.columnCount:Cf}, ${af?uf:"minmax(0, 1fr)"})`,
            rowGap: af && Lf.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: nf
          }, ((ff, tf) => {
            var If;
            return (0, Xf.jsx)(wf, {
              game: null !== (If = df[tf]) && void 0 !== If ? If : null,
              showPlaceholder: !Ef
            }, tf)
          }))
        })]
      })
    }
    const Jf = {
      parkourPlace: ff => (0, Xf.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Xf.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Xf.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Xf.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [ff(0), ff(2)]
            }), ff(1)]
          }), ff(4)]
        }), (0, Xf.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ff(3), ff(5)]
        })]
      }),
      holidayPlace: ff => (0, Xf.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Xf.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [ff(0), ff(1)]
        })
      })
    };

    function rf(ff) {
      let {
        place: tf,
        categories: If
      } = ff;
      return Jf[tf]((ff => {
        const tf = If[ff];
        return (0, Xf.jsx)(Uf, {
          ...tf,
          landscape: !0
        }, tf.id)
      }))
    }
    const Tf = {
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
    var Of = If(1297);

    function kf() {
      var ff;
      const {
        t: tf
      } = (0, af.B)(), If = (0, Lf.x)(), bf = (0, Of.p)(), zf = (0, Df.e)({
        refresh: !0
      }), uf = If.customGamePlace;
      if (!(0, nf.o)(uf)) return (0, Xf.jsx)(sf.NavigatePreserveSearch, {
        to: "/"
      });
      const of = Ef.e[uf], Cf = nf.e[uf], wf = null !== (ff = null === zf || void 0 === zf ? void 0 : zf[uf]) && void 0 !== ff ? ff : null, Jf = Tf[uf], kf = Cf.map(((ff, If) => {
        var bf;
        return {
          id: ff.id,
          category: ff.category,
          title: tf(ff.displayTranslationKey),
          tintColour: ff.tintColour,
          layout: Jf[If],
          gameCount: ff.maxGames,
          games: null !== (bf = null === wf || void 0 === wf ? void 0 : wf[ff.id]) && void 0 !== bf ? bf : null
        }
      }));
      return (0, Xf.jsxs)("div", {
        className: ef()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === uf
        }),
        children: [(0, Xf.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${uf}/${of.largePicture}.png)`
          }
        }), (0, Xf.jsx)("h1", {
          className: "VisuallyHidden",
          children: tf(of.title)
        }), (0, Xf.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Xf.jsx)(df.e, {
            onClick: () => (0, sf.navigatePreserveSearch)("/"),
            children: tf("homePage:backToGames")
          })
        }), !bf && (0, Xf.jsx)(rf, {
          place: uf,
          categories: kf
        }), bf && (0, Xf.jsx)("div", {
          className: ef()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: kf.map((ff => (0, Xf.jsx)(Uf, {
            ...ff
          }, ff.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);