export const id = 250;
export const ids = [250];
export const modules = {
  37842: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => bJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(1623),
      WJ = cJ(1109),
      PJ = cJ(829),
      xJ = cJ(1201),
      FJ = cJ(1536),
      iJ = cJ(1610),
      hJ = cJ(4888),
      SJ = cJ(1409),
      RJ = cJ(4820),
      CJ = cJ(3751),
      tJ = cJ(1317);
    const gJ = 2;

    function pJ(JJ) {
      return "firstPartyGame" === JJ.type ? {
        type: "game",
        gameNameWithVariation: JJ.gameNameWithVariation
      } : {
        type: "preview",
        preview: JJ.preview
      }
    }

    function qJ(JJ) {
      let {
        game: ZJ,
        disabled: cJ,
        showPlaceholder: eJ
      } = JJ;
      return null !== ZJ ? (0, tJ.jsx)(RJ.h, {
        source: pJ(ZJ),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: cJ,
        entrySource: "customGamePlace"
      }) : eJ ? (0, tJ.jsx)(RJ.d, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function jJ(JJ) {
      var ZJ;
      let {
        category: cJ,
        title: eJ,
        tintColour: sJ,
        layout: nJ,
        games: WJ,
        landscape: PJ = !1
      } = JJ;
      const {
        followsLeader: xJ
      } = (0, CJ.h)(), FJ = null !== (ZJ = null === WJ || void 0 === WJ ? void 0 : WJ.slice(0, nJ.gameCount)) && void 0 !== ZJ ? ZJ : [], hJ = {
        "--custom-game-place-tint": sJ
      };
      return (0, tJ.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: hJ,
        children: [(0, tJ.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, tJ.jsxs)(iJ.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(cJ)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, tJ.jsx)("span", {
              children: eJ
            }), (0, tJ.jsx)(SJ.e, {
              name: "arrow-up"
            })]
          })
        }), (0, tJ.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${PJ?nJ.columnCount:gJ}, ${PJ?"var(--custom-game-place-tile-width)":"minmax(0, 1fr)"})`
          },
          children: Array.from({
            length: nJ.gameCount
          }, ((JJ, ZJ) => {
            var cJ;
            return (0, tJ.jsx)(qJ, {
              game: null !== (cJ = FJ[ZJ]) && void 0 !== cJ ? cJ : null,
              disabled: xJ,
              showPlaceholder: !WJ
            }, ZJ)
          }))
        })]
      })
    }

    function IJ(JJ) {
      let {
        categories: ZJ
      } = JJ;

      function cJ(JJ) {
        const cJ = ZJ[JJ];
        return (0, tJ.jsx)(jJ, {
          ...cJ,
          landscape: !0
        }, cJ.id)
      }
      return (0, tJ.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, tJ.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, tJ.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, tJ.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [cJ(0), cJ(2)]
            }), cJ(1)]
          }), cJ(4)]
        }), (0, tJ.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [cJ(3), cJ(5)]
        })]
      })
    }
    const wJ = ["section1", "section2", "section3", "section4", "section5", "section6"],
      LJ = {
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
    var AJ = cJ(1125);

    function bJ() {
      var JJ;
      const {
        t: ZJ
      } = (0, xJ.y)(), cJ = (0, nJ.y)(), eJ = (0, AJ.i)(), SJ = (0, hJ.c)({
        refresh: !0
      }), RJ = cJ.customGamePlace;
      if (!(0, WJ.l)(RJ)) return (0, tJ.jsx)(iJ.NavigatePreserveSearch, {
        to: "/"
      });
      const CJ = PJ.d[RJ],
        gJ = WJ.d[RJ],
        pJ = null !== (JJ = null === SJ || void 0 === SJ ? void 0 : SJ[RJ]) && void 0 !== JJ ? JJ : null,
        qJ = [];
      for (let sJ = 0; sJ < gJ.length; sJ++) {
        var bJ;
        const JJ = wJ[sJ];
        if (!JJ) continue;
        const cJ = gJ[sJ];
        qJ.push({
          id: cJ.id,
          category: cJ.category,
          title: ZJ(cJ.displayTranslationKey),
          tintColour: cJ.tintColour,
          layout: LJ[JJ],
          games: null !== (bJ = null === pJ || void 0 === pJ ? void 0 : pJ[cJ.id]) && void 0 !== bJ ? bJ : null
        })
      }
      return (0, tJ.jsxs)("div", {
        className: "CustomGamePlaceContainer AnimFadeIn",
        children: [(0, tJ.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${RJ}/${CJ.largePicture}.png)`
          }
        }), (0, tJ.jsx)("h1", {
          className: "VisuallyHidden",
          children: ZJ(CJ.title)
        }), (0, tJ.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, tJ.jsx)(FJ.c, {
            onClick: () => (0, iJ.navigatePreserveSearch)("/"),
            children: ZJ("homePage:backToGames")
          })
        }), !eJ && (0, tJ.jsx)(IJ, {
          categories: qJ
        }), eJ && (0, tJ.jsx)("div", {
          className: sJ()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: qJ.map((JJ => (0, tJ.jsx)(jJ, {
            category: JJ.category,
            title: JJ.title,
            tintColour: JJ.tintColour,
            layout: JJ.layout,
            games: JJ.games
          }, JJ.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);