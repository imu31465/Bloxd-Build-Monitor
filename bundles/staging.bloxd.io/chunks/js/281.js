export const id = 281;
export const ids = [281];
export const modules = {
  39670: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => ox
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1855),
      bx = gx(1348),
      Fx = gx(135),
      fx = gx(1429),
      zx = gx(1770),
      kx = gx(1844),
      sx = gx(5638),
      ax = gx(1693),
      wx = gx(5580),
      Nx = gx(4167),
      lx = gx(1526);
    const Ix = 2;

    function cx(xx) {
      return "firstPartyGame" === xx.type ? {
        type: "game",
        gameNameWithVariation: xx.gameNameWithVariation
      } : {
        type: "preview",
        preview: xx.preview
      }
    }

    function vx(xx) {
      let {
        game: px,
        disabled: gx,
        showPlaceholder: Zx
      } = xx;
      return null !== px ? (0, lx.jsx)(wx.e, {
        source: cx(px),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: gx,
        entrySource: "customGamePlace"
      }) : Zx ? (0, lx.jsx)(wx.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function dx(xx) {
      var px;
      let {
        category: gx,
        title: Zx,
        tintColour: Px,
        layout: Ux,
        gameCount: bx,
        games: Fx,
        landscape: fx = !1
      } = xx;
      const {
        followsLeader: zx
      } = (0, Nx.d)(), sx = null !== (px = null === Fx || void 0 === Fx ? void 0 : Fx.slice(0, bx)) && void 0 !== px ? px : [], wx = {
        "--custom-game-place-tint": Px
      }, cx = Ux.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", dx = Ux.bigTiles ? 1 : Ix;
      return (0, lx.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: wx,
        children: [(0, lx.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, lx.jsxs)(kx.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(gx)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, lx.jsx)("span", {
              children: Zx
            }), (0, lx.jsx)(ax.b, {
              name: "arrow-up"
            })]
          })
        }), (0, lx.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${fx?Ux.columnCount:dx}, ${fx?cx:"minmax(0, 1fr)"})`,
            rowGap: fx && Ux.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: bx
          }, ((xx, px) => {
            var gx;
            return (0, lx.jsx)(vx, {
              game: null !== (gx = sx[px]) && void 0 !== gx ? gx : null,
              disabled: zx,
              showPlaceholder: !Fx
            }, px)
          }))
        })]
      })
    }
    const Yx = {
      parkourPlace: xx => (0, lx.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, lx.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, lx.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, lx.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [xx(0), xx(2)]
            }), xx(1)]
          }), xx(4)]
        }), (0, lx.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [xx(3), xx(5)]
        })]
      }),
      holidayPlace: xx => (0, lx.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, lx.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [xx(0), xx(1)]
        })
      })
    };

    function qx(xx) {
      let {
        place: px,
        categories: gx
      } = xx;
      return Yx[px]((xx => {
        const px = gx[xx];
        return (0, lx.jsx)(dx, {
          ...px,
          landscape: !0
        }, px.id)
      }))
    }
    const hx = {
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
    var nx = gx(1363);

    function ox() {
      var xx;
      const {
        t: px
      } = (0, fx.D)(), gx = (0, Ux.y)(), Zx = (0, nx.m)(), ax = (0, sx.c)({
        refresh: !0
      }), wx = gx.customGamePlace;
      if (!(0, bx.p)(wx)) return (0, lx.jsx)(kx.NavigatePreserveSearch, {
        to: "/"
      });
      const Nx = Fx.d[wx],
        Ix = bx.d[wx],
        cx = null !== (xx = null === ax || void 0 === ax ? void 0 : ax[wx]) && void 0 !== xx ? xx : null,
        vx = hx[wx],
        Yx = Ix.map(((xx, gx) => {
          var Zx;
          return {
            id: xx.id,
            category: xx.category,
            title: px(xx.displayTranslationKey),
            tintColour: xx.tintColour,
            layout: vx[gx],
            gameCount: xx.maxGames,
            games: null !== (Zx = null === cx || void 0 === cx ? void 0 : cx[xx.id]) && void 0 !== Zx ? Zx : null
          }
        }));
      return (0, lx.jsxs)("div", {
        className: Px()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === wx
        }),
        children: [(0, lx.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${wx}/${Nx.largePicture}.png)`
          }
        }), (0, lx.jsx)("h1", {
          className: "VisuallyHidden",
          children: px(Nx.title)
        }), (0, lx.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, lx.jsx)(zx.e, {
            onClick: () => (0, kx.navigatePreserveSearch)("/"),
            children: px("homePage:backToGames")
          })
        }), !Zx && (0, lx.jsx)(qx, {
          place: wx,
          categories: Yx
        }), Zx && (0, lx.jsx)("div", {
          className: Px()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Yx.map((xx => (0, lx.jsx)(dx, {
            ...xx
          }, xx.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);