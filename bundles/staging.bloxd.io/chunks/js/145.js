export const id = 145;
export const ids = [145];
export const modules = {
  7836: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => EO,
      f: () => gO,
      h: () => aO,
      i: () => zO,
      l: () => QO,
      p: () => LO
    });
    var TO = MO(63),
      SO = MO(1989),
      HO = MO(4750),
      IO = MO(1410);
    const uO = {
        kind: "loading"
      },
      kO = "own";
    const aO = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      load(OO, DO, MO) {
        OO !== this.userContext && (this.userContext = OO, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const TO = this.states.get(DO);
        if (this.fetching.has(DO) || "loaded" === (null === TO || void 0 === TO ? void 0 : TO.kind) && !MO) return;
        this.fetching.add(DO), "loaded" !== (null === TO || void 0 === TO ? void 0 : TO.kind) && this.set(DO, uO);
        const HO = DO === kO ? {} : {
            dbId: DO
          },
          IO = this.generations.get(DO),
          aO = MO => {
            var TO;
            OO === this.userContext && (this.fetching.delete(DO), IO === this.generations.get(DO) && ("loaded" !== MO.kind && "loaded" === (null === (TO = this.states.get(DO)) || void 0 === TO ? void 0 : TO.kind) || this.set(DO, MO)))
          };
        SO.d.makeSocialApiRequest("/social/creator-monetisation/status", OO, HO, {
          retries: 2
        }).then((OO => {
          aO("ok" === OO.outcome ? {
            kind: "loaded",
            status: OO.status
          } : {
            kind: "error"
          })
        })).catch((OO => {
          console.error("Failed to load creator monetisation status", OO), aO({
            kind: "error"
          })
        }))
      }
      answered(OO, DO) {
        OO === this.userContext && (this.setAnswer(DO.dbId, DO), this.setAnswer(kO, DO))
      }
      setAnswer(OO, DO) {
        var MO;
        this.generations.set(OO, (null !== (MO = this.generations.get(OO)) && void 0 !== MO ? MO : 0) + 1), this.set(OO, {
          kind: "loaded",
          status: DO
        })
      }
      set(OO, DO) {
        this.states = new Map(this.states).set(OO, DO);
        for (const MO of this.listeners) MO()
      }
    };

    function QO(OO) {
      var DO;
      let {
        refresh: MO = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: SO,
        isUserContextUpdating: QO
      } = (0, IO.d)(), LO = null !== OO && void 0 !== OO ? OO : kO, gO = (0, HO.b)(aO);
      return (0, TO.useEffect)((() => {
        QO || aO.load(SO, LO, MO)
      }), [SO, QO, LO, MO]), null !== (DO = gO.get(LO)) && void 0 !== DO ? DO : uO
    }

    function LO(OO, DO) {
      const MO = QO();
      return DO || !OO ? DO : "loaded" === MO.kind ? null !== MO.status.tab : null
    }
    const gO = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(OO) {
        const DO = {
          userContext: OO,
          response: this.fetch(OO)
        };
        this.prefetched = DO;
        const MO = () => {
          this.prefetched === DO && (this.prefetched = null)
        };
        return DO.response.then((OO => {
          "ok" !== OO.outcome && MO()
        }), MO), MO
      }
      load(OO) {
        const DO = this.prefetched;
        return this.prefetched = null, (null === DO || void 0 === DO ? void 0 : DO.userContext) === OO ? DO.response : this.fetch(OO)
      }
      fetch(OO) {
        const DO = SO.d.makeSocialApiRequest("/social/creator-monetisation/agreement", OO, {}, {
          retries: 2
        });
        return DO.catch((OO => {
          console.error("Failed to load the creator agreement", OO)
        })), DO
      }
    };

    function zO(OO, DO) {
      var MO;
      return OO("creatorMonetise:creatorTitle", {
        name: null !== (MO = DO.name) && void 0 !== MO ? MO : DO.dbId
      })
    }
    async function EO(OO, DO) {
      return await SO.d.makeSocialApiRequest("/social/creator-monetisation/accept", OO, {
        agreementVersion: DO
      }, {
        retries: 1
      })
    }
  },
  7831: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => RO
    });
    var TO = MO(2014),
      SO = MO(63),
      HO = MO(1489),
      IO = MO(1410),
      uO = MO(1407),
      kO = MO(2839),
      aO = MO(2005),
      QO = MO(1951),
      LO = MO(1403),
      gO = MO(1357),
      zO = MO(6557),
      EO = MO(4464),
      PO = MO(5263),
      xO = MO(2028),
      XO = MO(1940),
      pO = MO(1844),
      wO = MO(1386);

    function CO(OO) {
      let {
        tab: DO,
        icon: MO,
        active: TO,
        rainbow: SO = !1,
        className: HO,
        children: IO
      } = OO;
      const uO = (0, aO.useNavigatePreserveSearch)(),
        kO = SO ? XO.N : XO.X;
      return (0, wO.jsxs)(kO, {
        className: HO,
        active: TO,
        href: xO.v[DO],
        onClick: () => {
          uO(xO.v[DO])
        },
        children: [(0, wO.jsx)(pO.b, {
          name: MO
        }), IO]
      })
    }
    var ZO = MO(1348),
      KO = MO.n(ZO),
      UO = MO(7836);

    function sO(OO) {
      var DO;
      let {
        active: MO,
        isPortrait: TO
      } = OO;
      const {
        t: SO
      } = (0, HO.E)(), IO = (0, UO.l)(), uO = "loaded" === IO.kind ? IO.status : null, kO = null !== (DO = null === uO || void 0 === uO ? void 0 : uO.tab) && void 0 !== DO ? DO : null;
      if (null === kO && !0 !== (null === uO || void 0 === uO ? void 0 : uO.viewerIsDeveloper)) return null;
      const aO = "monetiseOnboarding" === kO;
      return (0, wO.jsxs)(CO, {
        tab: "monetise",
        icon: "sparkle",
        active: MO,
        rainbow: aO,
        className: KO()({
          StudioMonetiseTab: aO
        }),
        children: [aO && (0, wO.jsx)("span", {
          className: KO()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !MO
          }),
          children: SO("creatorMonetise:tab")
        }), !aO && !TO && SO("creatorMonetise:tab")]
      })
    }
    const AO = [{
      id: "myGames",
      icon: "joystick",
      title: "studio:myGames"
    }, {
      id: "leaderboard",
      icon: "trophy",
      title: "studio:leaderboard"
    }, {
      id: "docs",
      icon: "file-lines",
      title: "general:docs"
    }];

    function RO() {
      var OO;
      const {
        t: DO
      } = (0, HO.E)(), MO = (0, aO.useNavigatePreserveSearch)(), XO = (0, TO.s)(), {
        isUserContextUpdating: pO
      } = (0, IO.d)(), ZO = (0, kO.e)("studio"), KO = (0, uO.z)(), UO = (RO = XO.pathname).startsWith(xO.s) ? null : RO.startsWith(xO.v.docs) ? "docs" : RO.startsWith(xO.v.leaderboard) ? "leaderboard" : RO.startsWith(xO.v.monetise) ? "monetise" : "myGames";
      var RO;
      const jO = null === (OO = (0, EO.n)()) || void 0 === OO ? void 0 : OO.pageNav,
        eO = function(OO) {
          return OO.startsWith(xO.s) ? {
            title: "studio:backToStudio",
            icon: "arrow-left",
            to: xO.v.myGames
          } : {
            title: "studio:leaveStudio",
            icon: "left-from-bracket",
            to: "/"
          }
        }(XO.pathname),
        yO = (0, EO.b)();
      return (0, SO.useEffect)((() => {
        gO.i.close({
          gameState: "studio"
        })
      }), []), (0, wO.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [ZO && void 0 === jO && (0, wO.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, wO.jsx)(PO.c, {})
        }), (0, wO.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, wO.jsxs)("div", {
            className: "StudioTop",
            children: [void 0 === jO && (0, wO.jsx)(LO.d, {
              show: !0,
              socialBarIsDocked: ZO
            }), (0, wO.jsxs)("nav", {
              className: "StudioNav",
              children: [yO && (0, wO.jsx)(zO.e, {
                fallback: () => {
                  MO(eO.to, {
                    replace: !0
                  })
                }
              }), !yO && (0, wO.jsx)(zO.d, {
                icon: eO.icon,
                onClick: () => {
                  MO(eO.to)
                },
                children: DO(eO.title)
              }), (0, wO.jsxs)("div", {
                className: "StudioNavTabs",
                children: [AO.map((OO => (0, wO.jsx)(CO, {
                  tab: OO.id,
                  icon: OO.icon,
                  active: UO === OO.id,
                  children: !KO && DO(OO.title)
                }, OO.id))), (0, wO.jsx)(sO, {
                  active: "monetise" === UO,
                  isPortrait: KO
                })]
              })]
            })]
          }), (0, wO.jsxs)("main", {
            className: "StudioBottom",
            children: [pO && (0, wO.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, wO.jsx)(QO.c, {})
            }), !pO && (0, wO.jsx)("div", {
              className: "StudioContent",
              children: (0, wO.jsx)(TO.g, {})
            })]
          })]
        }), void 0 !== jO && (0, wO.jsx)(jO, {})]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);