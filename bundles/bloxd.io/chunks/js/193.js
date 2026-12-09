export const id = 193;
export const ids = [193, 259];
export const modules = {
  40213: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Kt,
      e: () => Ot,
      g: () => ft
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(4129),
      bt = ht(40227),
      Ut = ht(40247),
      Gt = ht(1418),
      et = ht(40222),
      kt = ht(40239),
      mt = ht(1504);

    function Tt(tt) {
      let {
        achievementKey: pt,
        unlockedAt: ht
      } = tt;
      const {
        t: Lt,
        selectedLanguage: Rt
      } = (0, Gt.A)(), Ut = (0, At.k)(pt), Tt = bt.g.getDefinition(pt);
      if (!Ut || !Tt) return null;
      const Ot = null === ht ? Tt.title : `${Tt.title}\n${Lt("achievements:unlockedOn",{date:(0,kt.d)(Rt.code,ht)})}`;
      return (0, mt.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Ot,
        children: (0, mt.jsx)(et.e, {
          scope: Ut.scope,
          id: Ut.name,
          locked: !1
        })
      })
    }

    function Ot(tt) {
      var pt;
      let {
        unlock: ht,
        onPick: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = null === ht.achKey ? null : bt.g.getDefinition(ht.achKey);
      if (null !== ht.achKey && !At) return null;
      const Ut = null !== ht.achKey ? (0, mt.jsx)(Tt, {
        achievementKey: ht.achKey,
        unlockedAt: ht.achUnlockedAt
      }) : (0, mt.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Rt("achievements:secretTitle"),
        children: (0, mt.jsx)(rt, {
          scope: ht.achScope
        })
      });
      return Lt ? (0, mt.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (pt = null === At || void 0 === At ? void 0 : At.title) && void 0 !== pt ? pt : Rt("achievements:secretTitle"),
        onClick: Lt,
        children: Ut
      }) : Ut
    }

    function rt(tt) {
      let {
        scope: pt
      } = tt;
      return (0, mt.jsx)(et.e, {
        scope: pt,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function ft(tt) {
      return bt.g.getKnownKeys(tt)
    }

    function Kt(tt) {
      let {
        showcase: pt,
        compact: ht = !1,
        showsEmptySlots: Lt = !1,
        onPick: At
      } = tt;
      const Gt = ft(pt);
      return (0, mt.jsx)("div", {
        className: Rt()("AchievementShowcaseBanner", {
          Compact: ht
        }),
        children: Array.from({
          length: Lt ? Ut.e : Gt.length
        }, ((tt, pt) => {
          const Lt = pt < Gt.length ? Gt[pt] : null,
            Ut = null === Lt ? null : bt.g.getDefinition(Lt),
            et = (0, mt.jsxs)(mt.Fragment, {
              children: [null !== Lt && (0, mt.jsx)(Tt, {
                achievementKey: Lt,
                unlockedAt: null
              }), !ht && Ut && (0, mt.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Ut.title
              })]
            });
          return At && null !== Lt && Ut ? (0, mt.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Ut.title,
            onClick: () => {
              At(Lt)
            },
            children: et
          }, Lt) : (0, mt.jsx)("div", {
            className: Rt()("AchievementShowcaseSlot", {
              Empty: null === Ut
            }),
            children: et
          }, null !== Lt && void 0 !== Lt ? Lt : `empty${pt}`)
        }))
      })
    }
  },
  55666: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      PlayerProfileAchievements: () => Dt,
      default: () => Bt
    });
    ht(40208);
    var Lt = ht(64),
      Rt = ht(40255),
      At = ht(1418),
      bt = ht(45820),
      Ut = ht(45830),
      Gt = ht(45824),
      et = ht(1631),
      kt = ht(45745),
      mt = ht(45747),
      Tt = ht(40250),
      Ot = ht(1504);

    function rt(tt) {
      let {
        player: pt,
        own: ht,
        openOnKey: Lt
      } = tt;
      const Rt = (0, Tt.d)({
        ...(0, Tt.b)(pt),
        achAll: !0
      });
      return (0, Ot.jsx)(ft, {
        name: pt.name,
        state: Rt,
        own: ht,
        openOnKey: Lt
      })
    }

    function ft(tt) {
      let {
        name: pt,
        state: ht,
        own: Lt = null,
        openOnKey: Rt = null
      } = tt;
      const {
        t: Ut
      } = (0, At.A)(), et = (0, kt.d)(), Tt = "loaded" === ht.status ? ht.response : null, rt = (0, Gt.h)(Tt, Lt), {
        snapshot: ft
      } = rt, Kt = {
        claims: rt.claims,
        saveShowcase: rt.saveShowcase,
        rarities: et,
        friends: null
      };
      return (0, Ot.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Ot.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, Ot.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: Ut("achievements:playerAchievements", {
              name: pt
            })
          }), ft && (0, Ot.jsx)(bt.b, {
            level: ft.level
          })]
        }), "loading" === ht.status && (0, Ot.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === ht.status || Tt && !ft) && (0, Ot.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Ut("achievements:loadFailed")
        }), ft && (0, Ot.jsx)(mt.c, {
          snapshot: ft,
          context: Kt,
          openOnKey: Rt
        })]
      })
    }
    var Kt = ht(45788),
      it = ht(40213),
      qt = ht(40239),
      ot = ht(40252),
      It = ht(1762),
      Qt = ht(45765);

    function Yt(tt) {
      let {
        claim: pt,
        onClaim: ht
      } = tt;
      const {
        t: Lt,
        selectedLanguage: Rt
      } = (0, At.A)(), bt = Rt.code, Ut = (0, Qt.i)(pt.keys.join()), Gt = pt.keys.length, et = Gt > 0, kt = (0, qt.L)(Lt, bt, pt.xp);
      let mt = null;
      if (pt.inGames > 0) {
        const tt = {
          count: pt.inGames.toLocaleString(bt)
        };
        mt = null === pt.inGameScope ? Lt(et ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", tt) : Lt(et ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...tt,
          game: (0, qt.t)(Lt, pt.inGameScope)
        })
      }
      return (0, Ot.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Gt > 0 && (0, Ot.jsx)(It.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Ut.claiming,
          onClick: () => {
            Ut.send((() => ht(pt.keys)))
          },
          children: [1 === Gt ? Lt("achievements:profileClaimOne") : Lt("achievements:profileClaimMany", {
            count: Gt.toLocaleString(bt)
          }), ...null === kt ? [] : [kt]].join(" \xb7 ")
        }), Ut.failed && (0, Ot.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Lt("achievements:claimFailed")
        }), null !== mt && (0, Ot.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: mt
        })]
      })
    }

    function Bt(tt) {
      let {
        player: pt,
        isOwnProfile: ht
      } = tt;
      const Lt = (0, Tt.d)((0, Tt.b)(pt));
      return (0, Ot.jsx)(Dt, {
        state: Lt,
        isOwnProfile: ht,
        onClaim: Ut.e,
        onSeeAll: tt => {
          ! function(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            et.NotificationProvider.showCustomPopup({
              body: (0, Ot.jsx)(rt, {
                player: tt,
                own: pt,
                openOnKey: ht
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(pt, ht ? Gt.b : null, tt)
        }
      })
    }

    function Dt(tt) {
      var pt;
      let {
        state: ht,
        isOwnProfile: Lt,
        onClaim: Rt,
        onSeeAll: bt
      } = tt;
      const {
        t: Ut
      } = (0, At.A)(), Gt = "loaded" === ht.status ? ht.response.achView : void 0;
      if (null === Gt || Gt && !(0, ot.n)(Gt, Lt)) return null;
      const et = "loaded" === ht.status && Lt ? ht.response.achOwnClaimable : null;
      return (0, Ot.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Ot.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Ut("achievements:tab")
        }), "loading" === ht.status && (0, Ot.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === ht.status && (0, Ot.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Ut("achievements:loadFailed")
        }), Gt && ((null !== (pt = Gt.achXp) && void 0 !== pt ? pt : 0) > 0 || (0, ot.k)(Gt) ? (0, Ot.jsx)(Mt, {
          view: Gt,
          isOwnProfile: Lt,
          claim: et && (0, ot.c)(et),
          onClaim: Rt,
          onSeeAll: bt
        }) : (0, Ot.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Ut("achievements:noRecordYet")
        }))]
      })
    }

    function Mt(tt) {
      var pt;
      let {
        view: ht,
        isOwnProfile: Ut,
        claim: Gt,
        onClaim: et,
        onSeeAll: kt
      } = tt;
      const {
        t: mt,
        selectedLanguage: Tt
      } = (0, At.A)(), [rt, ft] = (0, Lt.useState)(!1), It = (0, it.g)(ht.achShowcase), Qt = (0, ot.i)(ht), Bt = (0, ot.e)(Qt.length), Dt = (0, ot.b)(ht);
      return (0, Ot.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Rt.c && (0, Ot.jsx)(bt.b, {
          level: (0, Rt.g)(null !== (pt = ht.achXp) && void 0 !== pt ? pt : 0),
          totalXp: Ut ? ht.achXp : void 0
        }), Gt && (0, Ot.jsx)(Yt, {
          claim: Gt,
          onClaim: et
        }), (It.length > 0 || Ut) && (0, Ot.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Ot.jsx)(it.b, {
            showcase: It,
            showsEmptySlots: Ut,
            onPick: kt
          }), Ut && 0 === It.length && (0, Ot.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: mt("achievements:showcaseHint")
          })]
        }), Qt.length > 0 && (0, Ot.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (rt ? Qt : Qt.slice(0, Bt)).map((tt => (0, Ot.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Ot.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, qt.t)(mt, tt.achScope)
            }), (0, Ot.jsx)(Kt.b, {
              value: tt.achUnlocked,
              target: tt.achTotal,
              compact: !0
            })]
          }, tt.achScope)))
        }), Bt < Qt.length && (0, Ot.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": rt,
          onClick: () => {
            ft(!rt)
          },
          children: rt ? mt("achievements:showLess") : mt("achievements:moreGames", {
            count: (Qt.length - Bt).toLocaleString(Tt.code)
          })
        }), Dt.length > 0 && (0, Ot.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Ot.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: mt("achievements:latest")
          }), Dt.map(((tt, pt) => {
            var ht;
            return (0, Ot.jsx)(it.e, {
              unlock: tt,
              onPick: () => {
                kt(tt.achKey)
              }
            }, null !== (ht = tt.achKey) && void 0 !== ht ? ht : `secret${pt}`)
          }))]
        }), (0, Ot.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            kt(null)
          },
          children: mt("achievements:seeAll")
        })]
      })
    }
  },
  40252: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      c: () => Gt,
      e: () => mt,
      i: () => et,
      k: () => bt,
      n: () => Ut
    });
    var Lt = ht(40227),
      Rt = ht(4137),
      At = ht(4129);

    function bt(tt) {
      return tt.achRecent.length > 0 || tt.achSets.some((tt => tt.achUnlocked > 0))
    }

    function Ut(tt, pt) {
      var ht;
      return pt || (null !== (ht = tt.achXp) && void 0 !== ht ? ht : 0) > 0 || bt(tt)
    }

    function Gt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.g;
      const ht = [],
        bt = [];
      let Ut = 0;
      for (const Lt of tt) {
        const tt = pt.getDefinition(Lt);
        tt && (pt.isClaimableIn(Lt, []) ? (ht.push(Lt), Ut += (0, Rt.ab)(tt)) : bt.push((0, At.k)(Lt).scope))
      }
      if (0 === ht.length && 0 === bt.length) return null;
      const Gt = new Set(bt);
      return {
        keys: ht,
        xp: Ut,
        inGames: bt.length,
        inGameScope: 1 === Gt.size ? [...Gt][0] : null
      }
    }

    function et(tt) {
      return tt.achSets.filter((tt => tt.achScope !== Rt.db && tt.achUnlocked > 0)).sort(((tt, pt) => pt.achUnlocked - tt.achUnlocked || pt.achUnlocked / pt.achTotal - tt.achUnlocked / tt.achTotal))
    }
    const kt = 4;

    function mt(tt) {
      return tt > kt + 1 ? kt : tt
    }

    function Tt(tt) {
      return tt.achRecent.filter((pt => null === pt.achKey || !tt.achShowcase.includes(pt.achKey)))
    }
  },
  11528: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      g: () => Gt
    });
    var Lt = ht(22),
      Rt = ht(1613),
      At = ht(97);
    const bt = {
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

    function Ut() {
      return (0, At.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Gt = new class {
      constructor(tt) {
        this.deps = tt, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(tt, pt) {
        var ht;
        if (!this.deps.enabled()) return;
        const Lt = bt[tt],
          Rt = null !== pt && void 0 !== pt ? pt : Lt.pattern;
        if (null === Rt) return void console.warn("No vibration pattern for", tt);
        const At = this.deps.now();
        At - this.lastAnyAt < 40 && Lt.priority < this.playingPriority || At - (null !== (ht = this.lastAt.get(tt)) && void 0 !== ht ? ht : -1 / 0) < Lt.minGapMs || At < this.playingUntil && Lt.priority < this.playingPriority || (this.lastAt.set(tt, At), this.lastAnyAt = At, this.playingUntil = At + Rt.reduce(((tt, pt) => tt + pt), 0), this.playingPriority = Lt.priority, this.deps.vibrate(Rt))
      }
    }({
      vibrate: tt => {
        navigator.vibrate([...tt])
      },
      now: () => performance.now(),
      enabled: () => Ut() && Lt.b.get("isTouchScreen") && Lt.b.get("clientEscMenuOptions").vibration && !(0, Rt.e)()
    })
  },
  37529: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = 10
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);