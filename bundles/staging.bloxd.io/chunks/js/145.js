export const id = 145;
export const ids = [145];
export const modules = {
  7958: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => me,
      h: () => Re,
      l: () => se,
      m: () => Le,
      p: () => Qe,
      t: () => xe
    });
    var Me = Ne(64),
      qe = Ne(2006),
      ye = Ne(4825),
      Ye = Ne(1458);
    const te = {
        kind: "loading"
      },
      le = "own";
    const se = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      load(ee, Pe, Ne) {
        ee !== this.userContext && (this.userContext = ee, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const Me = this.states.get(Pe);
        if (this.fetching.has(Pe) || "loaded" === (null === Me || void 0 === Me ? void 0 : Me.kind) && !Ne) return;
        this.fetching.add(Pe), "loaded" !== (null === Me || void 0 === Me ? void 0 : Me.kind) && this.set(Pe, te);
        const ye = Pe === le ? {} : {
            dbId: Pe
          },
          Ye = this.generations.get(Pe),
          se = Ne => {
            var Me;
            ee === this.userContext && (this.fetching.delete(Pe), Ye === this.generations.get(Pe) && ("loaded" !== Ne.kind && "loaded" === (null === (Me = this.states.get(Pe)) || void 0 === Me ? void 0 : Me.kind) || this.set(Pe, Ne)))
          };
        qe.c.makeSocialApiRequest("/social/creator-monetisation/status", ee, ye, {
          retries: 2
        }).then((ee => {
          se("ok" === ee.outcome ? {
            kind: "loaded",
            status: ee.status
          } : {
            kind: "error"
          })
        })).catch((ee => {
          console.error("Failed to load creator monetisation status", ee), se({
            kind: "error"
          })
        }))
      }
      answered(ee, Pe) {
        ee === this.userContext && (this.setAnswer(Pe.dbId, Pe), this.setAnswer(le, Pe))
      }
      setAnswer(ee, Pe) {
        var Ne;
        this.generations.set(ee, (null !== (Ne = this.generations.get(ee)) && void 0 !== Ne ? Ne : 0) + 1), this.set(ee, {
          kind: "loaded",
          status: Pe
        })
      }
      set(ee, Pe) {
        this.states = new Map(this.states).set(ee, Pe);
        for (const Ne of this.listeners) Ne()
      }
    };

    function Qe(ee) {
      var Pe;
      let {
        refresh: Ne = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: qe,
        isUserContextUpdating: Qe
      } = (0, Ye.d)(), xe = null !== ee && void 0 !== ee ? ee : le, Re = (0, ye.e)(se);
      return (0, Me.useEffect)((() => {
        Qe || se.load(qe, xe, Ne)
      }), [qe, Qe, xe, Ne]), null !== (Pe = Re.get(xe)) && void 0 !== Pe ? Pe : te
    }

    function xe(ee, Pe) {
      const Ne = Qe();
      return Pe || !ee ? Pe : "loaded" === Ne.kind ? null !== Ne.status.tab : null
    }
    const Re = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(ee) {
        const Pe = {
          userContext: ee,
          response: this.fetch(ee)
        };
        this.prefetched = Pe;
        const Ne = () => {
          this.prefetched === Pe && (this.prefetched = null)
        };
        return Pe.response.then((ee => {
          "ok" !== ee.outcome && Ne()
        }), Ne), Ne
      }
      load(ee) {
        const Pe = this.prefetched;
        return this.prefetched = null, (null === Pe || void 0 === Pe ? void 0 : Pe.userContext) === ee ? Pe.response : this.fetch(ee)
      }
      fetch(ee) {
        const Pe = qe.c.makeSocialApiRequest("/social/creator-monetisation/agreement", ee, {}, {
          retries: 2
        });
        return Pe.catch((ee => {
          console.error("Failed to load the creator agreement", ee)
        })), Pe
      }
    };

    function Le(ee, Pe) {
      var Ne;
      return ee("creatorMonetise:creatorTitle", {
        name: null !== (Ne = Pe.name) && void 0 !== Ne ? Ne : Pe.dbId
      })
    }
    async function me(ee, Pe) {
      return await qe.c.makeSocialApiRequest("/social/creator-monetisation/accept", ee, {
        agreementVersion: Pe
      }, {
        retries: 1
      })
    }
  },
  7950: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => ze
    });
    var Me = Ne(2034),
      qe = Ne(64),
      ye = Ne(1535),
      Ye = Ne(1458),
      te = Ne(1449),
      le = Ne(2914),
      se = Ne(2028),
      Qe = Ne(1982),
      xe = Ne(1445),
      Re = Ne(1381),
      Le = Ne(6617),
      me = Ne(4525),
      he = Ne(5347),
      ue = Ne(2058),
      He = Ne(1974),
      Xe = Ne(1874),
      de = Ne(1411);

    function Ve(ee) {
      let {
        tab: Pe,
        icon: Ne,
        active: Me,
        rainbow: qe = !1,
        className: ye,
        children: Ye
      } = ee;
      const te = (0, se.useNavigatePreserveSearch)(),
        le = qe ? He.Q : He.Z;
      return (0, de.jsxs)(le, {
        className: ye,
        active: Me,
        href: ue.w[Pe],
        onClick: () => {
          te(ue.w[Pe])
        },
        children: [(0, de.jsx)(Xe.b, {
          name: Ne
        }), Ye]
      })
    }
    var Fe = Ne(1373),
      Se = Ne.n(Fe),
      Ze = Ne(7958);

    function je(ee) {
      var Pe;
      let {
        active: Ne,
        isPortrait: Me
      } = ee;
      const {
        t: qe
      } = (0, ye.D)(), Ye = (0, Ze.p)(), te = "loaded" === Ye.kind ? Ye.status : null, le = null !== (Pe = null === te || void 0 === te ? void 0 : te.tab) && void 0 !== Pe ? Pe : null;
      if (null === le && !0 !== (null === te || void 0 === te ? void 0 : te.viewerIsDeveloper)) return null;
      const se = "monetiseOnboarding" === le;
      return (0, de.jsxs)(Ve, {
        tab: "monetise",
        icon: "sparkle",
        active: Ne,
        rainbow: se,
        className: Se()({
          StudioMonetiseTab: se
        }),
        children: [se && (0, de.jsx)("span", {
          className: Se()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !Ne
          }),
          children: qe("creatorMonetise:tab")
        }), !se && !Me && qe("creatorMonetise:tab")]
      })
    }
    const Ke = [{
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

    function ze() {
      var ee;
      const {
        t: Pe
      } = (0, ye.D)(), Ne = (0, se.useNavigatePreserveSearch)(), He = (0, Me.s)(), {
        isUserContextUpdating: Xe
      } = (0, Ye.d)(), Fe = (0, le.l)("studio"), Se = (0, te.q)(), Ze = (ze = He.pathname).startsWith(ue.v) ? null : ze.startsWith(ue.w.docs) ? "docs" : ze.startsWith(ue.w.leaderboard) ? "leaderboard" : ze.startsWith(ue.w.monetise) ? "monetise" : "myGames";
      var ze;
      const We = null === (ee = (0, me.p)()) || void 0 === ee ? void 0 : ee.pageNav,
        ke = function(ee) {
          return ee.startsWith(ue.v) ? {
            title: "studio:backToStudio",
            icon: "arrow-left",
            to: ue.w.myGames
          } : {
            title: "studio:leaveStudio",
            icon: "left-from-bracket",
            to: "/"
          }
        }(He.pathname),
        De = (0, me.c)();
      return (0, qe.useEffect)((() => {
        Re.h.close({
          gameState: "studio"
        })
      }), []), (0, de.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [Fe && void 0 === We && (0, de.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, de.jsx)(he.c, {})
        }), (0, de.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, de.jsxs)("div", {
            className: "StudioTop",
            children: [void 0 === We && (0, de.jsx)(xe.d, {
              show: !0,
              socialBarIsDocked: Fe
            }), (0, de.jsxs)("nav", {
              className: "StudioNav",
              children: [De && (0, de.jsx)(Le.d, {
                fallback: () => {
                  Ne(ke.to, {
                    replace: !0
                  })
                }
              }), !De && (0, de.jsx)(Le.b, {
                icon: ke.icon,
                onClick: () => {
                  Ne(ke.to)
                },
                children: Pe(ke.title)
              }), (0, de.jsxs)("div", {
                className: "StudioNavTabs",
                children: [Ke.map((ee => (0, de.jsx)(Ve, {
                  tab: ee.id,
                  icon: ee.icon,
                  active: Ze === ee.id,
                  children: !Se && Pe(ee.title)
                }, ee.id))), (0, de.jsx)(je, {
                  active: "monetise" === Ze,
                  isPortrait: Se
                })]
              })]
            })]
          }), (0, de.jsxs)("main", {
            className: "StudioBottom",
            children: [Xe && (0, de.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, de.jsx)(Qe.b, {})
            }), !Xe && (0, de.jsx)("div", {
              className: "StudioContent",
              children: (0, de.jsx)(Me.h, {})
            })]
          })]
        }), void 0 !== We && (0, de.jsx)(We, {})]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);