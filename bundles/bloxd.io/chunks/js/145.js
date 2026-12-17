export const id = 145;
export const ids = [145];
export const modules = {
  8093: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => JU,
      e: () => AU,
      f: () => wU,
      g: () => lU,
      h: () => qU,
      l: () => uU
    });
    var nU = eU(70),
      FU = eU(2020),
      OU = eU(4899),
      pU = eU(1468);
    const KU = {
        kind: "loading"
      },
      TU = "own";
    const wU = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      load(UU, jU, eU) {
        UU !== this.userContext && (this.userContext = UU, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const nU = this.states.get(jU);
        if (this.fetching.has(jU) || "loaded" === (null === nU || void 0 === nU ? void 0 : nU.kind) && !eU) return;
        this.fetching.add(jU), "loaded" !== (null === nU || void 0 === nU ? void 0 : nU.kind) && this.set(jU, KU);
        const OU = jU === TU ? {} : {
            dbId: jU
          },
          pU = this.generations.get(jU),
          wU = eU => {
            var nU;
            UU === this.userContext && (this.fetching.delete(jU), pU === this.generations.get(jU) && ("loaded" !== eU.kind && "loaded" === (null === (nU = this.states.get(jU)) || void 0 === nU ? void 0 : nU.kind) || this.set(jU, eU)))
          };
        FU.e.makeSocialApiRequest("/social/creator-monetisation/status", UU, OU, {
          retries: 2
        }).then((UU => {
          wU("ok" === UU.outcome ? {
            kind: "loaded",
            status: UU.status
          } : {
            kind: "error"
          })
        })).catch((UU => {
          console.error("Failed to load creator monetisation status", UU), wU({
            kind: "error"
          })
        }))
      }
      answered(UU, jU) {
        UU === this.userContext && (this.setAnswer(jU.dbId, jU), this.setAnswer(TU, jU))
      }
      setAnswer(UU, jU) {
        var eU;
        this.generations.set(UU, (null !== (eU = this.generations.get(UU)) && void 0 !== eU ? eU : 0) + 1), this.set(UU, {
          kind: "loaded",
          status: jU
        })
      }
      set(UU, jU) {
        this.states = new Map(this.states).set(UU, jU);
        for (const eU of this.listeners) eU()
      }
    };

    function qU(UU) {
      var jU;
      let {
        refresh: eU = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: FU,
        isUserContextUpdating: qU
      } = (0, pU.b)(), uU = null !== UU && void 0 !== UU ? UU : TU, AU = (0, OU.b)(wU);
      return (0, nU.useEffect)((() => {
        qU || wU.load(FU, uU, eU)
      }), [FU, qU, uU, eU]), null !== (jU = AU.get(uU)) && void 0 !== jU ? jU : KU
    }

    function uU(UU, jU) {
      const eU = qU();
      return jU || !UU ? jU : "loaded" === eU.kind ? null !== eU.status.tab : null
    }
    const AU = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(UU) {
        const jU = {
          userContext: UU,
          response: this.fetch(UU)
        };
        this.prefetched = jU;
        const eU = () => {
          this.prefetched === jU && (this.prefetched = null)
        };
        return jU.response.then((UU => {
          "ok" !== UU.outcome && eU()
        }), eU), eU
      }
      load(UU) {
        const jU = this.prefetched;
        return this.prefetched = null, (null === jU || void 0 === jU ? void 0 : jU.userContext) === UU ? jU.response : this.fetch(UU)
      }
      fetch(UU) {
        const jU = FU.e.makeSocialApiRequest("/social/creator-monetisation/agreement", UU, {}, {
          retries: 2
        });
        return jU.catch((UU => {
          console.error("Failed to load the creator agreement", UU)
        })), jU
      }
    };

    function lU(UU, jU) {
      var eU;
      return UU("creatorMonetise:creatorTitle", {
        name: null !== (eU = jU.name) && void 0 !== eU ? eU : jU.dbId
      })
    }
    async function JU(UU, jU) {
      return await FU.e.makeSocialApiRequest("/social/creator-monetisation/accept", UU, {
        agreementVersion: jU
      }, {
        retries: 1
      })
    }
  },
  8088: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => NU
    });
    var nU = eU(2051),
      FU = eU(70),
      OU = eU(1527),
      pU = eU(1468),
      KU = eU(1466),
      TU = eU(2955),
      wU = eU(2037),
      qU = eU(1985),
      uU = eU(1459),
      AU = eU(1414),
      lU = eU(6735),
      JU = eU(4599),
      WU = eU(5430),
      aU = eU(2069),
      zU = eU(1979),
      fU = eU(1899),
      tU = eU(1435);

    function HU(UU) {
      let {
        tab: jU,
        icon: eU,
        active: nU,
        rainbow: FU = !1,
        className: OU,
        children: pU
      } = UU;
      const KU = (0, wU.useNavigatePreserveSearch)(),
        TU = FU ? zU.S : zU.Z;
      return (0, tU.jsxs)(TU, {
        className: OU,
        active: nU,
        href: aU.v[jU],
        onClick: () => {
          KU(aU.v[jU])
        },
        children: [(0, tU.jsx)(fU.c, {
          name: eU
        }), pU]
      })
    }
    var DU = eU(1406),
      RU = eU.n(DU),
      LU = eU(8093);

    function SU(UU) {
      var jU;
      let {
        active: eU,
        isPortrait: nU
      } = UU;
      const {
        t: FU
      } = (0, OU.P)(), pU = (0, LU.h)(), KU = "loaded" === pU.kind ? pU.status : null, TU = null !== (jU = null === KU || void 0 === KU ? void 0 : KU.tab) && void 0 !== jU ? jU : null;
      if (null === TU && !0 !== (null === KU || void 0 === KU ? void 0 : KU.viewerIsDeveloper)) return null;
      const wU = "monetiseOnboarding" === TU;
      return (0, tU.jsxs)(HU, {
        tab: "monetise",
        icon: "sparkle",
        active: eU,
        rainbow: wU,
        className: RU()({
          StudioMonetiseTab: wU
        }),
        children: [wU && (0, tU.jsx)("span", {
          className: RU()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !eU
          }),
          children: FU("creatorMonetise:tab")
        }), !wU && !nU && FU("creatorMonetise:tab")]
      })
    }
    const cU = [{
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

    function NU() {
      var UU;
      const {
        t: jU
      } = (0, OU.P)(), eU = (0, wU.useNavigatePreserveSearch)(), zU = (0, nU.u)(), {
        isUserContextUpdating: fU
      } = (0, pU.b)(), DU = (0, TU.g)("studio"), RU = (0, KU.t)(), LU = (NU = zU.pathname).startsWith(aU.r) ? null : NU.startsWith(aU.v.docs) ? "docs" : NU.startsWith(aU.v.leaderboard) ? "leaderboard" : NU.startsWith(aU.v.monetise) ? "monetise" : "myGames";
      var NU;
      const XU = null === (UU = (0, JU.n)()) || void 0 === UU ? void 0 : UU.pageNav,
        oU = function(UU) {
          return UU.startsWith(aU.r) ? {
            title: "studio:backToStudio",
            icon: "arrow-left",
            to: aU.v.myGames
          } : {
            title: "studio:leaveStudio",
            icon: "left-from-bracket",
            to: "/"
          }
        }(zU.pathname),
        EU = (0, JU.d)();
      return (0, FU.useEffect)((() => {
        AU.d.close({
          gameState: "studio"
        })
      }), []), (0, tU.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [DU && void 0 === XU && (0, tU.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, tU.jsx)(WU.d, {})
        }), (0, tU.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, tU.jsxs)("div", {
            className: "StudioTop",
            children: [void 0 === XU && (0, tU.jsx)(uU.e, {
              show: !0,
              socialBarIsDocked: DU
            }), (0, tU.jsxs)("nav", {
              className: "StudioNav",
              children: [EU && (0, tU.jsx)(lU.g, {
                fallback: () => {
                  eU(oU.to, {
                    replace: !0
                  })
                }
              }), !EU && (0, tU.jsx)(lU.d, {
                icon: oU.icon,
                onClick: () => {
                  eU(oU.to)
                },
                children: jU(oU.title)
              }), (0, tU.jsxs)("div", {
                className: "StudioNavTabs",
                children: [cU.map((UU => (0, tU.jsx)(HU, {
                  tab: UU.id,
                  icon: UU.icon,
                  active: LU === UU.id,
                  children: !RU && jU(UU.title)
                }, UU.id))), (0, tU.jsx)(SU, {
                  active: "monetise" === LU,
                  isPortrait: RU
                })]
              })]
            })]
          }), (0, tU.jsxs)("main", {
            className: "StudioBottom",
            children: [fU && (0, tU.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, tU.jsx)(qU.e, {})
            }), !fU && (0, tU.jsx)("div", {
              className: "StudioContent",
              children: (0, tU.jsx)(nU.g, {})
            })]
          })]
        }), void 0 !== XU && (0, tU.jsx)(XU, {})]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);