export const id = 258;
export const ids = [258];
export const modules = {
  38720: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Yx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(1857),
      cx = Ox(1263),
      Jx = Ox(941),
      tx = Ox(1360),
      Sx = Ox(1778),
      Dx = Ox(1844),
      ox = Ox(5152),
      ix = Ox(1641),
      Xx = Ox(5064),
      Ix = Ox(3850),
      jx = Ox(1484);
    const Nx = 2;

    function Ax(xx) {
      return "firstPartyGame" === xx.type ? {
        type: "game",
        gameNameWithVariation: xx.gameNameWithVariation
      } : {
        type: "preview",
        preview: xx.preview
      }
    }

    function fx(xx) {
      let {
        game: Hx,
        disabled: Ox,
        showPlaceholder: rx
      } = xx;
      return null !== Hx ? (0, jx.jsx)(Xx.f, {
        source: Ax(Hx),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: Ox,
        entrySource: "customGamePlace"
      }) : rx ? (0, jx.jsx)(Xx.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Tx(xx) {
      var Hx;
      let {
        category: Ox,
        title: rx,
        tintColour: Kx,
        layout: hx,
        gameCount: cx,
        games: Jx,
        landscape: tx = !1
      } = xx;
      const {
        followsLeader: Sx
      } = (0, Ix.g)(), ox = null !== (Hx = null === Jx || void 0 === Jx ? void 0 : Jx.slice(0, cx)) && void 0 !== Hx ? Hx : [], Xx = {
        "--custom-game-place-tint": Kx
      }, Ax = hx.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", Tx = hx.bigTiles ? 1 : Nx;
      return (0, jx.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Xx,
        children: [(0, jx.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, jx.jsxs)(Dx.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Ox)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, jx.jsx)("span", {
              children: rx
            }), (0, jx.jsx)(ix.e, {
              name: "arrow-up"
            })]
          })
        }), (0, jx.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${tx?hx.columnCount:Tx}, ${tx?Ax:"minmax(0, 1fr)"})`
          },
          children: Array.from({
            length: cx
          }, ((xx, Hx) => {
            var Ox;
            return (0, jx.jsx)(fx, {
              game: null !== (Ox = ox[Hx]) && void 0 !== Ox ? Ox : null,
              disabled: Sx,
              showPlaceholder: !Jx
            }, Hx)
          }))
        })]
      })
    }
    const ax = {
      parkourPlace: xx => (0, jx.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, jx.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, jx.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, jx.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [xx(0), xx(2)]
            }), xx(1)]
          }), xx(4)]
        }), (0, jx.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [xx(3), xx(5)]
        })]
      }),
      holidayPlace: xx => (0, jx.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, jx.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [xx(0), xx(1)]
        })
      })
    };

    function Px(xx) {
      let {
        place: Hx,
        categories: Ox
      } = xx;
      return ax[Hx]((xx => {
        const Hx = Ox[xx];
        return (0, jx.jsx)(Tx, {
          ...Hx,
          landscape: !0
        }, Hx.id)
      }))
    }
    const zx = {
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
    var Wx = Ox(1281);

    function Yx() {
      var xx;
      const {
        t: Hx
      } = (0, tx.D)(), Ox = (0, hx.C)(), rx = (0, Wx.i)(), ix = (0, ox.b)({
        refresh: !0
      }), Xx = Ox.customGamePlace;
      if (!(0, cx.m)(Xx)) return (0, jx.jsx)(Dx.NavigatePreserveSearch, {
        to: "/"
      });
      const Ix = Jx.e[Xx],
        Nx = cx.c[Xx],
        Ax = null !== (xx = null === ix || void 0 === ix ? void 0 : ix[Xx]) && void 0 !== xx ? xx : null,
        fx = zx[Xx],
        ax = Nx.map(((xx, Ox) => {
          var rx;
          return {
            id: xx.id,
            category: xx.category,
            title: Hx(xx.displayTranslationKey),
            tintColour: xx.tintColour,
            layout: fx[Ox],
            gameCount: xx.maxGames,
            games: null !== (rx = null === Ax || void 0 === Ax ? void 0 : Ax[xx.id]) && void 0 !== rx ? rx : null
          }
        }));
      return (0, jx.jsxs)("div", {
        className: Kx()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === Xx
        }),
        children: [(0, jx.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${Xx}/${Ix.largePicture}.png)`
          }
        }), (0, jx.jsx)("h1", {
          className: "VisuallyHidden",
          children: Hx(Ix.title)
        }), (0, jx.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, jx.jsx)(Sx.e, {
            onClick: () => (0, Dx.navigatePreserveSearch)("/"),
            children: Hx("homePage:backToGames")
          })
        }), !rx && (0, jx.jsx)(Px, {
          place: Xx,
          categories: ax
        }), rx && (0, jx.jsx)("div", {
          className: Kx()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: ax.map((xx => (0, jx.jsx)(Tx, {
            ...xx
          }, xx.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);