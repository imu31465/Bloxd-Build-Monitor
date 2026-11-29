export const id = 250;
export const ids = [250];
export const modules = {
  37794: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => WX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(1676),
      AX = CX(1180),
      oX = CX(879),
      iX = CX(1275),
      LX = CX(1590),
      cX = CX(1665),
      dX = CX(4797),
      hX = CX(1482),
      PX = CX(4726),
      GX = CX(3695),
      NX = CX(1373);
    const eX = 2;

    function bX(XX) {
      return "firstPartyGame" === XX.type ? {
        type: "game",
        gameNameWithVariation: XX.gameNameWithVariation
      } : {
        type: "preview",
        preview: XX.preview
      }
    }

    function QX(XX) {
      let {
        game: RX,
        disabled: CX,
        showPlaceholder: fX
      } = XX;
      return null !== RX ? (0, NX.jsx)(PX.f, {
        source: bX(RX),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: CX,
        entrySource: "customGamePlace"
      }) : fX ? (0, NX.jsx)(PX.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function TX(XX) {
      var RX;
      let {
        category: CX,
        title: fX,
        tintColour: aX,
        layout: nX,
        games: AX,
        landscape: oX = !1
      } = XX;
      const {
        followsLeader: iX
      } = (0, GX.i)(), LX = null !== (RX = null === AX || void 0 === AX ? void 0 : AX.slice(0, nX.gameCount)) && void 0 !== RX ? RX : [], dX = {
        "--custom-game-place-tint": aX
      };
      return (0, NX.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: dX,
        children: [(0, NX.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, NX.jsxs)(cX.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(CX)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, NX.jsx)("span", {
              children: fX
            }), (0, NX.jsx)(hX.c, {
              name: "arrow-up"
            })]
          })
        }), (0, NX.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${oX?nX.columnCount:eX}, ${oX?"var(--custom-game-place-tile-width)":"minmax(0, 1fr)"})`
          },
          children: Array.from({
            length: nX.gameCount
          }, ((XX, RX) => {
            var CX;
            return (0, NX.jsx)(QX, {
              game: null !== (CX = LX[RX]) && void 0 !== CX ? CX : null,
              disabled: iX,
              showPlaceholder: !AX
            }, RX)
          }))
        })]
      })
    }

    function uX(XX) {
      let {
        categories: RX
      } = XX;

      function CX(XX) {
        const CX = RX[XX];
        return (0, NX.jsx)(TX, {
          ...CX,
          landscape: !0
        }, CX.id)
      }
      return (0, NX.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, NX.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, NX.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, NX.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [CX(0), CX(2)]
            }), CX(1)]
          }), CX(4)]
        }), (0, NX.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [CX(3), CX(5)]
        })]
      })
    }
    const jX = ["section1", "section2", "section3", "section4", "section5", "section6"],
      SX = {
        section1: {
          gameCount: 4,
          columnCount: 2
        },
        section2: {
          gameCount: 6,
          columnCount: 6
        },
        section3: {
          gameCount: 8,
          columnCount: 4
        },
        section4: {
          gameCount: 6,
          columnCount: 3
        },
        section5: {
          gameCount: 3,
          columnCount: 1
        },
        section6: {
          gameCount: 8,
          columnCount: 4
        }
      };
    var zX = CX(1200);

    function WX() {
      var XX;
      const {
        t: RX
      } = (0, iX.E)(), CX = (0, nX.x)(), fX = (0, zX.i)(), hX = (0, dX.e)({
        refresh: !0
      }), PX = CX.customGamePlace;
      if (!(0, AX.k)(PX)) return (0, NX.jsx)(cX.NavigatePreserveSearch, {
        to: "/"
      });
      const GX = oX.c[PX],
        eX = AX.d[PX],
        bX = null !== (XX = null === hX || void 0 === hX ? void 0 : hX[PX]) && void 0 !== XX ? XX : null,
        QX = [];
      for (let aX = 0; aX < eX.length; aX++) {
        var WX;
        const XX = jX[aX];
        if (!XX) continue;
        const CX = eX[aX];
        QX.push({
          id: CX.id,
          category: CX.category,
          title: RX(CX.displayTranslationKey),
          tintColour: CX.tintColour,
          layout: SX[XX],
          games: null !== (WX = null === bX || void 0 === bX ? void 0 : bX[CX.id]) && void 0 !== WX ? WX : null
        })
      }
      return (0, NX.jsxs)("div", {
        className: "CustomGamePlaceContainer AnimFadeIn",
        children: [(0, NX.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${PX}/${GX.largePicture}.png)`
          }
        }), (0, NX.jsx)("h1", {
          className: "VisuallyHidden",
          children: RX(GX.title)
        }), (0, NX.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, NX.jsx)(LX.b, {
            onClick: () => (0, cX.navigatePreserveSearch)("/"),
            children: RX("homePage:backToGames")
          })
        }), !fX && (0, NX.jsx)(uX, {
          categories: QX
        }), fX && (0, NX.jsx)("div", {
          className: aX()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: QX.map((XX => (0, NX.jsx)(TX, {
            category: XX.category,
            title: XX.title,
            tintColour: XX.tintColour,
            layout: XX.layout,
            games: XX.games
          }, XX.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);