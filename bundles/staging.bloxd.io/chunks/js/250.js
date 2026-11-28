export const id = 250;
export const ids = [250];
export const modules = {
  37770: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Nt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(1616),
      Wt = bt(1112),
      Dt = bt(830),
      Qt = bt(1204),
      Ct = bt(1545),
      Jt = bt(1600),
      Vt = bt(4823),
      pt = bt(1434),
      It = bt(4743),
      Tt = bt(3672),
      nt = bt(1317);
    const ot = 2;

    function rt(tt) {
      return "firstPartyGame" === tt.type ? {
        type: "game",
        gameNameWithVariation: tt.gameNameWithVariation
      } : {
        type: "preview",
        preview: tt.preview
      }
    }

    function it(tt) {
      let {
        game: jt,
        disabled: bt,
        showPlaceholder: dt
      } = tt;
      return null !== jt ? (0, nt.jsx)(It.d, {
        source: rt(jt),
        gameWidth: "100%",
        useLongRatio: !0,
        disabled: bt,
        entrySource: "customGamePlace"
      }) : dt ? (0, nt.jsx)(It.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Rt(tt) {
      var jt;
      let {
        category: bt,
        title: dt,
        tintColour: qt,
        layout: Kt,
        games: Wt,
        landscape: Dt = !1
      } = tt;
      const {
        followsLeader: Qt
      } = (0, Tt.i)(), Ct = null !== (jt = null === Wt || void 0 === Wt ? void 0 : Wt.slice(0, Kt.gameCount)) && void 0 !== jt ? jt : [], Vt = {
        "--custom-game-place-tint": qt
      };
      return (0, nt.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Vt,
        children: [(0, nt.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, nt.jsxs)(Jt.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(bt)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, nt.jsx)("span", {
              children: dt
            }), (0, nt.jsx)(pt.d, {
              name: "arrow-up"
            })]
          })
        }), (0, nt.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Dt?Kt.columnCount:ot}, ${Dt?"var(--custom-game-place-tile-width)":"minmax(0, 1fr)"})`
          },
          children: Array.from({
            length: Kt.gameCount
          }, ((tt, jt) => {
            var bt;
            return (0, nt.jsx)(it, {
              game: null !== (bt = Ct[jt]) && void 0 !== bt ? bt : null,
              disabled: Qt,
              showPlaceholder: !Wt
            }, jt)
          }))
        })]
      })
    }

    function zt(tt) {
      let {
        categories: jt
      } = tt;

      function bt(tt) {
        const bt = jt[tt];
        return (0, nt.jsx)(Rt, {
          ...bt,
          landscape: !0
        }, bt.id)
      }
      return (0, nt.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, nt.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, nt.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, nt.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [bt(0), bt(2)]
            }), bt(1)]
          }), bt(4)]
        }), (0, nt.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [bt(3), bt(5)]
        })]
      })
    }
    const lt = ["section1", "section2", "section3", "section4", "section5", "section6"],
      Bt = {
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
    var Yt = bt(1122);

    function Nt() {
      var tt;
      const {
        t: jt
      } = (0, Qt.J)(), bt = (0, Kt.C)(), dt = (0, Yt.g)(), pt = (0, Vt.c)({
        refresh: !0
      }), It = bt.customGamePlace;
      if (!(0, Wt.i)(It)) return (0, nt.jsx)(Jt.NavigatePreserveSearch, {
        to: "/"
      });
      const Tt = Dt.d[It],
        ot = Wt.e[It],
        rt = null !== (tt = null === pt || void 0 === pt ? void 0 : pt[It]) && void 0 !== tt ? tt : null,
        it = [];
      for (let qt = 0; qt < ot.length; qt++) {
        var Nt;
        const tt = lt[qt];
        if (!tt) continue;
        const bt = ot[qt];
        it.push({
          id: bt.id,
          category: bt.category,
          title: jt(bt.displayTranslationKey),
          tintColour: bt.tintColour,
          layout: Bt[tt],
          games: null !== (Nt = null === rt || void 0 === rt ? void 0 : rt[bt.id]) && void 0 !== Nt ? Nt : null
        })
      }
      return (0, nt.jsxs)("div", {
        className: "CustomGamePlaceContainer AnimFadeIn",
        children: [(0, nt.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${It}/${Tt.largePicture}.png)`
          }
        }), (0, nt.jsx)("h1", {
          className: "VisuallyHidden",
          children: jt(Tt.title)
        }), (0, nt.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, nt.jsx)(Ct.d, {
            onClick: () => (0, Jt.navigatePreserveSearch)("/"),
            children: jt("homePage:backToGames")
          })
        }), !dt && (0, nt.jsx)(zt, {
          categories: it
        }), dt && (0, nt.jsx)("div", {
          className: qt()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: it.map((tt => (0, nt.jsx)(Rt, {
            category: tt.category,
            title: tt.title,
            tintColour: tt.tintColour,
            layout: tt.layout,
            games: tt.games
          }, tt.id)))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);