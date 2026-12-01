export const id = 266;
export const ids = [266];
export const modules = {
  38523: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => lr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1746),
      Cr = tr(1212),
      br = tr(906),
      kr = tr(1317),
      Sr = tr(1678),
      Rr = tr(1735),
      Nr = tr(5157),
      yr = tr(1554),
      qr = tr(5076),
      Br = tr(3893),
      ar = tr(1423);
    const er = 2;

    function Zr(rr) {
      return "firstPartyGame" === rr.type ? {
        type: "game",
        gameNameWithVariation: rr.gameNameWithVariation
      } : {
        type: "preview",
        preview: rr.preview
      }
    }

    function vr(rr) {
      let {
        game: Lr,
        disabled: tr,
        showPlaceholder: pr
      } = rr;
      return null !== Lr ? (0, ar.jsx)(qr.d, {
        source: Zr(Lr),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: tr,
        entrySource: "customGamePlace"
      }) : pr ? (0, ar.jsx)(qr.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function wr(rr) {
      var Lr;
      let {
        category: tr,
        title: pr,
        tintColour: sr,
        layout: Kr,
        gameCount: Cr,
        games: br,
        landscape: kr = !1
      } = rr;
      const {
        followsLeader: Sr
      } = (0, Br.h)(), Nr = null !== (Lr = null === br || void 0 === br ? void 0 : br.slice(0, Cr)) && void 0 !== Lr ? Lr : [], qr = {
        "--custom-game-place-tint": sr
      }, Zr = Kr.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", wr = Kr.bigTiles ? 1 : er;
      return (0, ar.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: qr,
        children: [(0, ar.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, ar.jsxs)(Rr.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(tr)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, ar.jsx)("span", {
              children: pr
            }), (0, ar.jsx)(yr.d, {
              name: "arrow-up"
            })]
          })
        }), (0, ar.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${kr?Kr.columnCount:wr}, ${kr?Zr:"minmax(0, 1fr)"})`,
            rowGap: kr && Kr.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Cr
          }, ((rr, Lr) => {
            var tr;
            return (0, ar.jsx)(vr, {
              game: null !== (tr = Nr[Lr]) && void 0 !== tr ? tr : null,
              disabled: Sr,
              showPlaceholder: !br
            }, Lr)
          }))
        })]
      })
    }
    const xr = {
      parkourPlace: rr => (0, ar.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, ar.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, ar.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, ar.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [rr(0), rr(2)]
            }), rr(1)]
          }), rr(4)]
        }), (0, ar.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [rr(3), rr(5)]
        })]
      }),
      holidayPlace: rr => (0, ar.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, ar.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [rr(0), rr(1)]
        })
      })
    };

    function jr(rr) {
      let {
        place: Lr,
        categories: tr
      } = rr;
      return xr[Lr]((rr => {
        const Lr = tr[rr];
        return (0, ar.jsx)(wr, {
          ...Lr,
          landscape: !0
        }, Lr.id)
      }))
    }
    const gr = {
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
    var cr = tr(1231);

    function lr() {
      var rr;
      const {
        t: Lr
      } = (0, kr.z)(), tr = (0, Kr.x)(), pr = (0, cr.g)(), yr = (0, Nr.d)({
        refresh: !0
      }), qr = tr.customGamePlace;
      if (!(0, Cr.p)(qr)) return (0, ar.jsx)(Rr.NavigatePreserveSearch, {
        to: "/"
      });
      const Br = br.b[qr],
        er = Cr.b[qr],
        Zr = null !== (rr = null === yr || void 0 === yr ? void 0 : yr[qr]) && void 0 !== rr ? rr : null,
        vr = gr[qr],
        xr = er.map(((rr, tr) => {
          var pr;
          return {
            id: rr.id,
            category: rr.category,
            title: Lr(rr.displayTranslationKey),
            tintColour: rr.tintColour,
            layout: vr[tr],
            gameCount: rr.maxGames,
            games: null !== (pr = null === Zr || void 0 === Zr ? void 0 : Zr[rr.id]) && void 0 !== pr ? pr : null
          }
        }));
      return (0, ar.jsxs)("div", {
        className: sr()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === qr
        }),
        children: [(0, ar.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${qr}/${Br.largePicture}.png)`
          }
        }), (0, ar.jsx)("h1", {
          className: "VisuallyHidden",
          children: Lr(Br.title)
        }), (0, ar.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, ar.jsx)(Sr.b, {
            onClick: () => (0, Rr.navigatePreserveSearch)("/"),
            children: Lr("homePage:backToGames")
          })
        }), !pr && (0, ar.jsx)(jr, {
          place: qr,
          categories: xr
        }), pr && (0, ar.jsx)("div", {
          className: sr()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: xr.map((rr => (0, ar.jsx)(wr, {
            ...rr
          }, rr.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);