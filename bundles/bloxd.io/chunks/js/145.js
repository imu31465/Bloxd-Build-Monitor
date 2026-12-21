export const id = 145;
export const ids = [145];
export const modules = {
  7901: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Gk,
      e: () => Ck,
      f: () => yk,
      g: () => Ek,
      h: () => Uk,
      i: () => Ak
    });
    var rk = jk(76),
      Yk = jk(2015),
      Qk = jk(4844),
      wk = jk(1454);
    const Tk = {
        kind: "loading"
      },
      ck = "own";
    const yk = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      load(kk, Rk, jk) {
        kk !== this.userContext && (this.userContext = kk, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const rk = this.states.get(Rk);
        if (this.fetching.has(Rk) || "loaded" === (null === rk || void 0 === rk ? void 0 : rk.kind) && !jk) return;
        this.fetching.add(Rk), "loaded" !== (null === rk || void 0 === rk ? void 0 : rk.kind) && this.set(Rk, Tk);
        const Qk = Rk === ck ? {} : {
            dbId: Rk
          },
          wk = this.generations.get(Rk),
          yk = jk => {
            var rk;
            kk === this.userContext && (this.fetching.delete(Rk), wk === this.generations.get(Rk) && ("loaded" !== jk.kind && "loaded" === (null === (rk = this.states.get(Rk)) || void 0 === rk ? void 0 : rk.kind) || this.set(Rk, jk)))
          };
        Yk.d.makeSocialApiRequest("/social/creator-monetisation/status", kk, Qk, {
          retries: 2
        }).then((kk => {
          yk("ok" === kk.outcome ? {
            kind: "loaded",
            status: kk.status
          } : {
            kind: "error"
          })
        })).catch((kk => {
          console.error("Failed to load creator monetisation status", kk), yk({
            kind: "error"
          })
        }))
      }
      answered(kk, Rk) {
        kk === this.userContext && (this.setAnswer(Rk.dbId, Rk), this.setAnswer(ck, Rk))
      }
      setAnswer(kk, Rk) {
        var jk;
        this.generations.set(kk, (null !== (jk = this.generations.get(kk)) && void 0 !== jk ? jk : 0) + 1), this.set(kk, {
          kind: "loaded",
          status: Rk
        })
      }
      set(kk, Rk) {
        this.states = new Map(this.states).set(kk, Rk);
        for (const jk of this.listeners) jk()
      }
    };

    function Uk(kk) {
      var Rk;
      let {
        refresh: jk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Yk,
        isUserContextUpdating: Uk
      } = (0, wk.d)(), Ak = null !== kk && void 0 !== kk ? kk : ck, Ck = (0, Qk.b)(yk);
      return (0, rk.useEffect)((() => {
        Uk || yk.load(Yk, Ak, jk)
      }), [Yk, Uk, Ak, jk]), null !== (Rk = Ck.get(Ak)) && void 0 !== Rk ? Rk : Tk
    }

    function Ak(kk, Rk) {
      const jk = Uk();
      return Rk || !kk ? Rk : "loaded" === jk.kind ? null !== jk.status.tab : null
    }
    const Ck = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(kk) {
        const Rk = {
          userContext: kk,
          response: this.fetch(kk)
        };
        this.prefetched = Rk;
        const jk = () => {
          this.prefetched === Rk && (this.prefetched = null)
        };
        return Rk.response.then((kk => {
          "ok" !== kk.outcome && jk()
        }), jk), jk
      }
      load(kk) {
        const Rk = this.prefetched;
        return this.prefetched = null, (null === Rk || void 0 === Rk ? void 0 : Rk.userContext) === kk ? Rk.response : this.fetch(kk)
      }
      fetch(kk) {
        const Rk = Yk.d.makeSocialApiRequest("/social/creator-monetisation/agreement", kk, {}, {
          retries: 2
        });
        return Rk.catch((kk => {
          console.error("Failed to load the creator agreement", kk)
        })), Rk
      }
    };

    function Ek(kk, Rk) {
      var jk;
      return kk("creatorMonetise:creatorTitle", {
        name: null !== (jk = Rk.name) && void 0 !== jk ? jk : Rk.dbId
      })
    }
    async function Gk(kk, Rk) {
      return await Yk.d.makeSocialApiRequest("/social/creator-monetisation/accept", kk, {
        agreementVersion: Rk
      }, {
        retries: 1
      })
    }
  },
  7896: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => ak
    });
    var rk = jk(2044),
      Yk = jk(76),
      Qk = jk(1528),
      wk = jk(1454),
      Tk = jk(1445),
      ck = jk(2864),
      yk = jk(2034),
      Uk = jk(1982),
      Ak = jk(1436),
      Ck = jk(1386),
      Ek = jk(6591),
      Gk = jk(4553),
      Lk = jk(5327),
      Dk = jk(2061),
      bk = jk(1970),
      Bk = jk(1867),
      Ik = jk(1413);

    function dk(kk) {
      let {
        tab: Rk,
        icon: jk,
        active: rk,
        rainbow: Yk = !1,
        className: Qk,
        children: wk
      } = kk;
      const Tk = (0, yk.useNavigatePreserveSearch)(),
        ck = Yk ? bk.P : bk._;
      return (0, Ik.jsxs)(ck, {
        className: Qk,
        active: rk,
        href: Dk.q[Rk],
        onClick: () => {
          Tk(Dk.q[Rk])
        },
        children: [(0, Ik.jsx)(Bk.e, {
          name: jk
        }), wk]
      })
    }
    var lk = jk(1383),
      Sk = jk.n(lk),
      qk = jk(7901);

    function nk(kk) {
      var Rk;
      let {
        active: jk,
        isPortrait: rk
      } = kk;
      const {
        t: Yk
      } = (0, Qk.D)(), wk = (0, qk.h)(), Tk = "loaded" === wk.kind ? wk.status : null, ck = null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.tab) && void 0 !== Rk ? Rk : null;
      if (null === ck && !0 !== (null === Tk || void 0 === Tk ? void 0 : Tk.viewerIsDeveloper)) return null;
      const yk = "monetiseOnboarding" === ck;
      return (0, Ik.jsxs)(dk, {
        tab: "monetise",
        icon: "sparkle",
        active: jk,
        rainbow: yk,
        className: Sk()({
          StudioMonetiseTab: yk
        }),
        children: [yk && (0, Ik.jsx)("span", {
          className: Sk()("StudioMonetiseTabLabel", {
            StudioMonetiseTabLabelShimmer: !jk
          }),
          children: Yk("creatorMonetise:tab")
        }), !yk && !rk && Yk("creatorMonetise:tab")]
      })
    }
    const Kk = [{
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

    function ak() {
      var kk;
      const {
        t: Rk
      } = (0, Qk.D)(), jk = (0, yk.useNavigatePreserveSearch)(), bk = (0, rk.v)(), {
        isUserContextUpdating: Bk
      } = (0, wk.d)(), lk = (0, ck.g)("studio"), Sk = (0, Tk.u)(), qk = (ak = bk.pathname).startsWith(Dk.p) ? null : ak.startsWith(Dk.q.docs) ? "docs" : ak.startsWith(Dk.q.leaderboard) ? "leaderboard" : ak.startsWith(Dk.q.monetise) ? "monetise" : "myGames";
      var ak;
      const pk = null === (kk = (0, Gk.n)()) || void 0 === kk ? void 0 : kk.pageNav,
        zk = function(kk) {
          return kk.startsWith(Dk.p) ? {
            title: "studio:backToStudio",
            icon: "arrow-left",
            to: Dk.q.myGames
          } : {
            title: "studio:leaveStudio",
            icon: "left-from-bracket",
            to: "/"
          }
        }(bk.pathname),
        Fk = (0, Gk.d)();
      return (0, Yk.useEffect)((() => {
        Ck.g.close({
          gameState: "studio"
        })
      }), []), (0, Ik.jsxs)("div", {
        className: "StudioLayout AnimFadeIn",
        children: [lk && void 0 === pk && (0, Ik.jsx)("aside", {
          className: "StudioLayoutLeft",
          children: (0, Ik.jsx)(Lk.d, {})
        }), (0, Ik.jsxs)("div", {
          className: "StudioLayoutRight",
          children: [(0, Ik.jsxs)("div", {
            className: "StudioTop",
            children: [void 0 === pk && (0, Ik.jsx)(Ak.c, {
              show: !0,
              socialBarIsDocked: lk
            }), (0, Ik.jsxs)("nav", {
              className: "StudioNav",
              children: [Fk && (0, Ik.jsx)(Ek.e, {
                fallback: () => {
                  jk(zk.to, {
                    replace: !0
                  })
                }
              }), !Fk && (0, Ik.jsx)(Ek.b, {
                icon: zk.icon,
                onClick: () => {
                  jk(zk.to)
                },
                children: Rk(zk.title)
              }), (0, Ik.jsxs)("div", {
                className: "StudioNavTabs",
                children: [Kk.map((kk => (0, Ik.jsx)(dk, {
                  tab: kk.id,
                  icon: kk.icon,
                  active: qk === kk.id,
                  children: !Sk && Rk(kk.title)
                }, kk.id))), (0, Ik.jsx)(nk, {
                  active: "monetise" === qk,
                  isPortrait: Sk
                })]
              })]
            })]
          }), (0, Ik.jsxs)("main", {
            className: "StudioBottom",
            children: [Bk && (0, Ik.jsx)("div", {
              className: "StudioCentredMessage",
              children: (0, Ik.jsx)(Uk.c, {})
            }), !Bk && (0, Ik.jsx)("div", {
              className: "StudioContent",
              children: (0, Ik.jsx)(rk.f, {})
            })]
          })]
        }), void 0 !== pk && (0, Ik.jsx)(pk, {})]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);