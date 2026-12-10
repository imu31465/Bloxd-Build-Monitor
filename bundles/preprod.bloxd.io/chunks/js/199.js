export const id = 199;
export const ids = [199, 260];
export const modules = {
  40007: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ur,
      e: () => Er,
      h: () => Nr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(4122),
      Zr = or(40019),
      dr = or(40032),
      Rr = or(1329),
      gr = or(40013),
      Xr = or(40026),
      nr = or(1425);

    function Sr(rr) {
      let {
        achievementKey: Wr,
        unlockedAt: or
      } = rr;
      const {
        t: mr,
        selectedLanguage: xr
      } = (0, Rr.v)(), dr = (0, Vr.k)(Wr), Sr = Zr.h.getDefinition(Wr);
      if (!dr || !Sr) return null;
      const Er = null === or ? Sr.title : `${Sr.title}\n${mr("achievements:unlockedOn",{date:(0,Xr.d)(xr.code,or)})}`;
      return (0, nr.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Er,
        children: (0, nr.jsx)(gr.c, {
          scope: dr.scope,
          id: dr.name,
          locked: !1
        })
      })
    }

    function Er(rr) {
      var Wr;
      let {
        unlock: or,
        onPick: mr
      } = rr;
      const {
        t: xr
      } = (0, Rr.v)(), Vr = null === or.achKey ? null : Zr.h.getDefinition(or.achKey);
      if (null !== or.achKey && !Vr) return null;
      const dr = null !== or.achKey ? (0, nr.jsx)(Sr, {
        achievementKey: or.achKey,
        unlockedAt: or.achUnlockedAt
      }) : (0, nr.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: xr("achievements:secretTitle"),
        children: (0, nr.jsx)(Br, {
          scope: or.achScope
        })
      });
      return mr ? (0, nr.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.title) && void 0 !== Wr ? Wr : xr("achievements:secretTitle"),
        onClick: mr,
        children: dr
      }) : dr
    }

    function Br(rr) {
      let {
        scope: Wr
      } = rr;
      return (0, nr.jsx)(gr.c, {
        scope: Wr,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Nr(rr) {
      return Zr.h.getKnownKeys(rr)
    }

    function Ur(rr) {
      let {
        showcase: Wr,
        compact: or = !1,
        showsEmptySlots: mr = !1,
        onPick: Vr
      } = rr;
      const Rr = Nr(Wr);
      return (0, nr.jsx)("div", {
        className: xr()("AchievementShowcaseBanner", {
          Compact: or
        }),
        children: Array.from({
          length: mr ? dr.f : Rr.length
        }, ((rr, Wr) => {
          const mr = Wr < Rr.length ? Rr[Wr] : null,
            dr = null === mr ? null : Zr.h.getDefinition(mr),
            gr = (0, nr.jsxs)(nr.Fragment, {
              children: [null !== mr && (0, nr.jsx)(Sr, {
                achievementKey: mr,
                unlockedAt: null
              }), !or && dr && (0, nr.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: dr.title
              })]
            });
          return Vr && null !== mr && dr ? (0, nr.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": dr.title,
            onClick: () => {
              Vr(mr)
            },
            children: gr
          }, mr) : (0, nr.jsx)("div", {
            className: xr()("AchievementShowcaseSlot", {
              Empty: null === dr
            }),
            children: gr
          }, null !== mr && void 0 !== mr ? mr : `empty${Wr}`)
        }))
      })
    }
  },
  53181: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      PlayerProfileAchievements: () => Fr,
      default: () => Qr
    });
    or(39999);
    var mr = or(68),
      xr = or(40043),
      Vr = or(1329),
      Zr = or(42425),
      dr = or(42433),
      Rr = or(42427),
      gr = or(1604),
      Xr = or(42345),
      nr = or(42351),
      Sr = or(40036),
      Er = or(1425);

    function Br(rr) {
      let {
        player: Wr,
        own: or,
        openOnKey: mr
      } = rr;
      const xr = (0, Sr.h)({
        ...(0, Sr.c)(Wr),
        achAll: !0
      });
      return (0, Er.jsx)(Nr, {
        name: Wr.name,
        state: xr,
        own: or,
        openOnKey: mr
      })
    }

    function Nr(rr) {
      let {
        name: Wr,
        state: or,
        own: mr = null,
        openOnKey: xr = null
      } = rr;
      const {
        t: dr
      } = (0, Vr.v)(), gr = (0, Xr.c)(), Sr = "loaded" === or.status ? or.response : null, Br = (0, Rr.j)(Sr, mr), {
        snapshot: Nr
      } = Br, Ur = {
        claims: Br.claims,
        saveShowcase: Br.saveShowcase,
        rarities: gr,
        friends: null
      };
      return (0, Er.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Er.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, Er.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: dr("achievements:playerAchievements", {
              name: Wr
            })
          }), Nr && (0, Er.jsx)(Zr.e, {
            level: Nr.level
          })]
        }), "loading" === or.status && (0, Er.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === or.status || Sr && !Nr) && (0, Er.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: dr("achievements:loadFailed")
        }), Nr && (0, Er.jsx)(nr.e, {
          snapshot: Nr,
          context: Ur,
          openOnKey: xr
        })]
      })
    }
    var Ur = or(42388),
      zr = or(40007),
      Dr = or(40026),
      pr = or(40040),
      Kr = or(1733),
      Lr = or(42370);

    function lr(rr) {
      let {
        claim: Wr,
        onClaim: or
      } = rr;
      const {
        t: mr,
        selectedLanguage: xr
      } = (0, Vr.v)(), Zr = xr.code, dr = (0, Lr.e)(Wr.keys.join()), Rr = Wr.keys.length, gr = Rr > 0, Xr = (0, Dr.P)(mr, Zr, Wr.xp);
      let nr = null;
      if (Wr.inGames > 0) {
        const rr = {
          count: Wr.inGames.toLocaleString(Zr)
        };
        nr = null === Wr.inGameScope ? mr(gr ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", rr) : mr(gr ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...rr,
          game: (0, Dr.r)(mr, Wr.inGameScope)
        })
      }
      return (0, Er.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Rr > 0 && (0, Er.jsx)(Kr.n, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: dr.claiming,
          onClick: () => {
            dr.send((() => or(Wr.keys)))
          },
          children: [1 === Rr ? mr("achievements:profileClaimOne") : mr("achievements:profileClaimMany", {
            count: Rr.toLocaleString(Zr)
          }), ...null === Xr ? [] : [Xr]].join(" \xb7 ")
        }), dr.failed && (0, Er.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: mr("achievements:claimFailed")
        }), null !== nr && (0, Er.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: nr
        })]
      })
    }

    function Qr(rr) {
      let {
        player: Wr,
        isOwnProfile: or
      } = rr;
      const mr = (0, Sr.h)((0, Sr.c)(Wr));
      return (0, Er.jsx)(Fr, {
        state: mr,
        isOwnProfile: or,
        onClaim: dr.b,
        onSeeAll: rr => {
          ! function(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            gr.NotificationProvider.showCustomPopup({
              body: (0, Er.jsx)(Br, {
                player: rr,
                own: Wr,
                openOnKey: or
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Wr, or ? Rr.e : null, rr)
        }
      })
    }

    function Fr(rr) {
      var Wr;
      let {
        state: or,
        isOwnProfile: mr,
        onClaim: xr,
        onSeeAll: Zr
      } = rr;
      const {
        t: dr
      } = (0, Vr.v)(), Rr = "loaded" === or.status ? or.response.achView : void 0;
      if (null === Rr || Rr && !(0, pr.p)(Rr, mr)) return null;
      const gr = "loaded" === or.status && mr ? or.response.achOwnClaimable : null;
      return (0, Er.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Er.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: dr("achievements:tab")
        }), "loading" === or.status && (0, Er.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === or.status && (0, Er.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: dr("achievements:loadFailed")
        }), Rr && ((null !== (Wr = Rr.achXp) && void 0 !== Wr ? Wr : 0) > 0 || (0, pr.n)(Rr) ? (0, Er.jsx)(ar, {
          view: Rr,
          isOwnProfile: mr,
          claim: gr && (0, pr.g)(gr),
          onClaim: xr,
          onSeeAll: Zr
        }) : (0, Er.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: dr("achievements:noRecordYet")
        }))]
      })
    }

    function ar(rr) {
      var Wr;
      let {
        view: or,
        isOwnProfile: dr,
        claim: Rr,
        onClaim: gr,
        onSeeAll: Xr
      } = rr;
      const {
        t: nr,
        selectedLanguage: Sr
      } = (0, Vr.v)(), [Br, Nr] = (0, mr.useState)(!1), Kr = (0, zr.h)(or.achShowcase), Lr = (0, pr.m)(or), Qr = (0, pr.i)(Lr.length), Fr = (0, pr.e)(or);
      return (0, Er.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [xr.d && (0, Er.jsx)(Zr.e, {
          level: (0, xr.g)(null !== (Wr = or.achXp) && void 0 !== Wr ? Wr : 0),
          totalXp: dr ? or.achXp : void 0
        }), Rr && (0, Er.jsx)(lr, {
          claim: Rr,
          onClaim: gr
        }), (Kr.length > 0 || dr) && (0, Er.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Er.jsx)(zr.b, {
            showcase: Kr,
            showsEmptySlots: dr,
            onPick: Xr
          }), dr && 0 === Kr.length && (0, Er.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: nr("achievements:showcaseHint")
          })]
        }), Lr.length > 0 && (0, Er.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Br ? Lr : Lr.slice(0, Qr)).map((rr => (0, Er.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Er.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, Dr.r)(nr, rr.achScope)
            }), (0, Er.jsx)(Ur.b, {
              value: rr.achUnlocked,
              target: rr.achTotal,
              compact: !0
            })]
          }, rr.achScope)))
        }), Qr < Lr.length && (0, Er.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Br,
          onClick: () => {
            Nr(!Br)
          },
          children: Br ? nr("achievements:showLess") : nr("achievements:moreGames", {
            count: (Lr.length - Qr).toLocaleString(Sr.code)
          })
        }), Fr.length > 0 && (0, Er.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Er.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: nr("achievements:latest")
          }), Fr.map(((rr, Wr) => {
            var or;
            return (0, Er.jsx)(zr.e, {
              unlock: rr,
              onPick: () => {
                Xr(rr.achKey)
              }
            }, null !== (or = rr.achKey) && void 0 !== or ? or : `secret${Wr}`)
          }))]
        }), (0, Er.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Xr(null)
          },
          children: nr("achievements:seeAll")
        })]
      })
    }
  },
  40040: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      g: () => Rr,
      i: () => nr,
      m: () => gr,
      n: () => Zr,
      p: () => dr
    });
    var mr = or(40019),
      xr = or(4129),
      Vr = or(4122);

    function Zr(rr) {
      return rr.achRecent.length > 0 || rr.achSets.some((rr => rr.achUnlocked > 0))
    }

    function dr(rr, Wr) {
      var or;
      return Wr || (null !== (or = rr.achXp) && void 0 !== or ? or : 0) > 0 || Zr(rr)
    }

    function Rr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr.h;
      const or = [],
        Zr = [];
      let dr = 0;
      for (const mr of rr) {
        const rr = Wr.getDefinition(mr);
        rr && (Wr.isClaimableIn(mr, []) ? (or.push(mr), dr += (0, xr.ib)(rr)) : Zr.push((0, Vr.k)(mr).scope))
      }
      if (0 === or.length && 0 === Zr.length) return null;
      const Rr = new Set(Zr);
      return {
        keys: or,
        xp: dr,
        inGames: Zr.length,
        inGameScope: 1 === Rr.size ? [...Rr][0] : null
      }
    }

    function gr(rr) {
      return rr.achSets.filter((rr => rr.achScope !== xr.lb && rr.achUnlocked > 0)).sort(((rr, Wr) => Wr.achUnlocked - rr.achUnlocked || Wr.achUnlocked / Wr.achTotal - rr.achUnlocked / rr.achTotal))
    }
    const Xr = 4;

    function nr(rr) {
      return rr > Xr + 1 ? Xr : rr
    }

    function Sr(rr) {
      return rr.achRecent.filter((Wr => null === Wr.achKey || !rr.achShowcase.includes(Wr.achKey)))
    }
  },
  11425: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      f: () => Rr
    });
    var mr = or(20),
      xr = or(1587),
      Vr = or(103);
    const Zr = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function dr() {
      return (0, Vr.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Rr = new class {
      constructor(rr) {
        this.deps = rr, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(rr, Wr) {
        var or;
        if (!this.deps.enabled()) return;
        const mr = Zr[rr],
          xr = null !== Wr && void 0 !== Wr ? Wr : mr.pattern;
        if (null === xr) return void console.warn("No vibration pattern for", rr);
        const Vr = this.deps.now();
        Vr - this.lastAnyAt < 40 && mr.priority < this.playingPriority || Vr - (null !== (or = this.lastAt.get(rr)) && void 0 !== or ? or : -1 / 0) < mr.minGapMs || Vr < this.playingUntil && mr.priority < this.playingPriority || (this.lastAt.set(rr, Vr), this.lastAnyAt = Vr, this.playingUntil = Vr + xr.reduce(((rr, Wr) => rr + Wr), 0), this.playingPriority = mr.priority, this.deps.vibrate(xr))
      }
    }({
      vibrate: rr => {
        navigator.vibrate([...rr])
      },
      now: () => performance.now(),
      enabled: () => dr() && mr.d.get("isTouchScreen") && mr.d.get("clientEscMenuOptions").vibration && !(0, xr.f)()
    })
  },
  37512: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr
    });
    const mr = 10
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);