export const id = 206;
export const ids = [206, 272];
export const modules = {
  40039: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => RT,
      e: () => WT,
      h: () => FT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(4253),
      xT = NT(40043),
      YT = NT(40062),
      GT = NT(1414),
      oT = NT(40041),
      VT = NT(40056),
      hT = NT(1513);

    function mT(TT) {
      let {
        achievementKey: wT,
        unlockedAt: NT
      } = TT;
      const {
        t: dT,
        selectedLanguage: yT
      } = (0, GT.G)(), YT = (0, rT.l)(wT), mT = xT.f.getDefinition(wT);
      if (!YT || !mT) return null;
      const WT = null === NT ? mT.title : `${mT.title}\n${dT("achievements:unlockedOn",{date:(0,VT.c)(yT.code,NT)})}`;
      return (0, hT.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: WT,
        children: (0, hT.jsx)(oT.d, {
          scope: YT.scope,
          id: YT.name,
          locked: !1
        })
      })
    }

    function WT(TT) {
      var wT;
      let {
        unlock: NT,
        onPick: dT
      } = TT;
      const {
        t: yT
      } = (0, GT.G)(), rT = null === NT.achKey ? null : xT.f.getDefinition(NT.achKey);
      if (null !== NT.achKey && !rT) return null;
      const YT = null !== NT.achKey ? (0, hT.jsx)(mT, {
        achievementKey: NT.achKey,
        unlockedAt: NT.achUnlockedAt
      }) : (0, hT.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: yT("achievements:secretTitle"),
        children: (0, hT.jsx)(BT, {
          scope: NT.achScope
        })
      });
      return dT ? (0, hT.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (wT = null === rT || void 0 === rT ? void 0 : rT.title) && void 0 !== wT ? wT : yT("achievements:secretTitle"),
        onClick: dT,
        children: YT
      }) : YT
    }

    function BT(TT) {
      let {
        scope: wT
      } = TT;
      return (0, hT.jsx)(oT.d, {
        scope: wT,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function FT(TT) {
      return xT.f.getKnownKeys(TT)
    }

    function RT(TT) {
      let {
        showcase: wT,
        compact: NT = !1,
        showsEmptySlots: dT = !1,
        onPick: rT
      } = TT;
      const GT = FT(wT);
      return (0, hT.jsx)("div", {
        className: yT()("AchievementShowcaseBanner", {
          Compact: NT
        }),
        children: Array.from({
          length: dT ? YT.f : GT.length
        }, ((TT, wT) => {
          const dT = wT < GT.length ? GT[wT] : null,
            YT = null === dT ? null : xT.f.getDefinition(dT),
            oT = (0, hT.jsxs)(hT.Fragment, {
              children: [null !== dT && (0, hT.jsx)(mT, {
                achievementKey: dT,
                unlockedAt: null
              }), !NT && YT && (0, hT.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: YT.title
              })]
            });
          return rT && null !== dT && YT ? (0, hT.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": YT.title,
            onClick: () => {
              rT(dT)
            },
            children: oT
          }, dT) : (0, hT.jsx)("div", {
            className: yT()("AchievementShowcaseSlot", {
              Empty: null === YT
            }),
            children: oT
          }, null !== dT && void 0 !== dT ? dT : `empty${wT}`)
        }))
      })
    }
  },
  53304: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      PlayerProfileAchievements: () => UT,
      default: () => XT
    });
    NT(40036);
    var dT = NT(78),
      yT = NT(40076),
      rT = NT(1414),
      xT = NT(42358),
      YT = NT(42368),
      GT = NT(42364),
      oT = NT(1720),
      VT = NT(42285),
      hT = NT(42288),
      mT = NT(1535),
      WT = NT(40071),
      BT = NT(1513);

    function FT(TT) {
      let {
        player: wT,
        own: NT,
        openOnKey: dT
      } = TT;
      const yT = (0, WT.f)({
        ...(0, WT.d)(wT),
        achAll: !0
      });
      return (0, BT.jsx)(RT, {
        name: wT.name,
        state: yT,
        own: NT,
        openOnKey: dT
      })
    }

    function RT(TT) {
      let {
        name: wT,
        state: NT,
        own: dT = null,
        openOnKey: yT = null
      } = TT;
      const {
        t: YT
      } = (0, rT.G)(), oT = (0, VT.b)(), WT = "loaded" === NT.status ? NT.response : null, FT = (0, GT.h)(WT, dT), {
        snapshot: RT
      } = FT, ST = {
        claims: FT.claims,
        saveShowcase: FT.saveShowcase,
        rarities: oT,
        friends: null
      };
      return (0, BT.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, BT.jsx)(mT.b, {
          children: YT("achievements:playerAchievements", {
            name: wT
          })
        }), RT && (0, BT.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, BT.jsx)(xT.e, {
            level: RT.level
          })
        }), "loading" === NT.status && (0, BT.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === NT.status || WT && !RT) && (0, BT.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: YT("achievements:loadFailed")
        }), RT && (0, BT.jsx)(hT.d, {
          snapshot: RT,
          context: ST,
          openOnKey: yT
        })]
      })
    }
    var ST = NT(42333),
      AT = NT(40039),
      DT = NT(40056),
      MT = NT(40074),
      uT = NT(1828),
      fT = NT(42312);

    function kT(TT) {
      let {
        claim: wT,
        onClaim: NT
      } = TT;
      const {
        t: dT,
        selectedLanguage: yT
      } = (0, rT.G)(), xT = yT.code, YT = (0, fT.j)(wT.keys.join()), GT = wT.keys.length, oT = GT > 0, VT = (0, DT.N)(dT, xT, wT.xp);
      let hT = null;
      if (wT.inGames > 0) {
        const TT = {
          count: wT.inGames.toLocaleString(xT)
        };
        hT = null === wT.inGameScope ? dT(oT ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", TT) : dT(oT ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...TT,
          game: (0, DT.u)(dT, wT.inGameScope)
        })
      }
      return (0, BT.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [GT > 0 && (0, BT.jsx)(uT.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: YT.claiming,
          onClick: () => {
            YT.send((() => NT(wT.keys)))
          },
          children: [1 === GT ? dT("achievements:profileClaimOne") : dT("achievements:profileClaimMany", {
            count: GT.toLocaleString(xT)
          }), ...null === VT ? [] : [VT]].join(" \xb7 ")
        }), YT.failed && (0, BT.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: dT("achievements:claimFailed")
        }), null !== hT && (0, BT.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: hT
        })]
      })
    }

    function XT(TT) {
      let {
        player: wT,
        isOwnProfile: NT
      } = TT;
      const dT = (0, WT.f)((0, WT.d)(wT));
      return (0, BT.jsx)(UT, {
        state: dT,
        isOwnProfile: NT,
        onClaim: YT.b,
        onSeeAll: TT => {
          ! function(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            oT.NotificationProvider.showCustomPopup({
              body: (0, BT.jsx)(FT, {
                player: TT,
                own: wT,
                openOnKey: NT
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(wT, NT ? GT.b : null, TT)
        }
      })
    }

    function UT(TT) {
      var wT;
      let {
        state: NT,
        isOwnProfile: dT,
        onClaim: yT,
        onSeeAll: xT
      } = TT;
      const {
        t: YT
      } = (0, rT.G)(), GT = "loaded" === NT.status ? NT.response.achView : void 0;
      if (null === GT || GT && !(0, MT.r)(GT, dT)) return null;
      const oT = "loaded" === NT.status && dT ? NT.response.achOwnClaimable : null;
      return (0, BT.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, BT.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: YT("achievements:tab")
        }), "loading" === NT.status && (0, BT.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === NT.status && (0, BT.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: YT("achievements:loadFailed")
        }), GT && ((null !== (wT = GT.achXp) && void 0 !== wT ? wT : 0) > 0 || (0, MT.q)(GT) ? (0, BT.jsx)(lT, {
          view: GT,
          isOwnProfile: dT,
          claim: oT && (0, MT.h)(oT),
          onClaim: yT,
          onSeeAll: xT
        }) : (0, BT.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: YT("achievements:noRecordYet")
        }))]
      })
    }

    function lT(TT) {
      var wT;
      let {
        view: NT,
        isOwnProfile: YT,
        claim: GT,
        onClaim: oT,
        onSeeAll: VT
      } = TT;
      const {
        t: hT,
        selectedLanguage: mT
      } = (0, rT.G)(), [WT, FT] = (0, dT.useState)(!1), RT = (0, AT.h)(NT.achShowcase), uT = (0, MT.m)(NT), fT = (0, MT.j)(uT.length), XT = (0, MT.d)(NT);
      return (0, BT.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [yT.b && (0, BT.jsx)(xT.e, {
          level: (0, yT.h)(null !== (wT = NT.achXp) && void 0 !== wT ? wT : 0),
          totalXp: YT ? NT.achXp : void 0
        }), GT && (0, BT.jsx)(kT, {
          claim: GT,
          onClaim: oT
        }), (RT.length > 0 || YT) && (0, BT.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, BT.jsx)(AT.b, {
            showcase: RT,
            showsEmptySlots: YT,
            onPick: VT
          }), YT && 0 === RT.length && (0, BT.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: hT("achievements:showcaseHint")
          })]
        }), uT.length > 0 && (0, BT.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (WT ? uT : uT.slice(0, fT)).map((TT => (0, BT.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, BT.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, DT.u)(hT, TT.achScope)
            }), (0, BT.jsx)(ST.e, {
              value: TT.achUnlocked,
              target: TT.achTotal,
              compact: !0
            })]
          }, TT.achScope)))
        }), fT < uT.length && (0, BT.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": WT,
          onClick: () => {
            FT(!WT)
          },
          children: WT ? hT("achievements:showLess") : hT("achievements:moreGames", {
            count: (uT.length - fT).toLocaleString(mT.code)
          })
        }), XT.length > 0 && (0, BT.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, BT.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: hT("achievements:latest")
          }), XT.map(((TT, wT) => {
            var NT;
            return (0, BT.jsx)(AT.e, {
              unlock: TT,
              onPick: () => {
                VT(TT.achKey)
              }
            }, null !== (NT = TT.achKey) && void 0 !== NT ? NT : `secret${wT}`)
          }))]
        }), (0, BT.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            VT(null)
          },
          children: hT("achievements:seeAll")
        })]
      })
    }
  },
  40074: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => mT,
      h: () => GT,
      j: () => hT,
      m: () => oT,
      q: () => xT,
      r: () => YT
    });
    var dT = NT(40043),
      yT = NT(4260),
      rT = NT(4253);

    function xT(TT) {
      return TT.achRecent.length > 0 || TT.achSets.some((TT => TT.achUnlocked > 0))
    }

    function YT(TT, wT) {
      var NT;
      return wT || (null !== (NT = TT.achXp) && void 0 !== NT ? NT : 0) > 0 || xT(TT)
    }

    function GT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.f;
      const NT = [],
        xT = [];
      let YT = 0;
      for (const dT of TT) {
        const TT = wT.getDefinition(dT);
        TT && (wT.isClaimableIn(dT, []) ? (NT.push(dT), YT += (0, yT.Y)(TT)) : xT.push((0, rT.l)(dT).scope))
      }
      if (0 === NT.length && 0 === xT.length) return null;
      const GT = new Set(xT);
      return {
        keys: NT,
        xp: YT,
        inGames: xT.length,
        inGameScope: 1 === GT.size ? [...GT][0] : null
      }
    }

    function oT(TT) {
      return TT.achSets.filter((TT => TT.achScope !== yT.cb && TT.achUnlocked > 0)).sort(((TT, wT) => wT.achUnlocked - TT.achUnlocked || wT.achUnlocked / wT.achTotal - TT.achUnlocked / TT.achTotal))
    }
    const VT = 4;

    function hT(TT) {
      return TT > VT + 1 ? VT : TT
    }

    function mT(TT) {
      return TT.achRecent.filter((wT => null === wT.achKey || !TT.achShowcase.includes(wT.achKey)))
    }
  },
  11603: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      g: () => GT
    });
    var dT = NT(26),
      yT = NT(1706),
      rT = NT(120);
    const xT = {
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

    function YT() {
      return (0, rT.isMobile)() && "function" === typeof navigator.vibrate
    }
    const GT = new class {
      constructor(TT) {
        this.deps = TT, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(TT, wT) {
        var NT;
        if (!this.deps.enabled()) return;
        const dT = xT[TT],
          yT = null !== wT && void 0 !== wT ? wT : dT.pattern;
        if (null === yT) return void console.warn("No vibration pattern for", TT);
        const rT = this.deps.now();
        rT - this.lastAnyAt < 40 && dT.priority < this.playingPriority || rT - (null !== (NT = this.lastAt.get(TT)) && void 0 !== NT ? NT : -1 / 0) < dT.minGapMs || rT < this.playingUntil && dT.priority < this.playingPriority || (this.lastAt.set(TT, rT), this.lastAnyAt = rT, this.playingUntil = rT + yT.reduce(((TT, wT) => TT + wT), 0), this.playingPriority = dT.priority, this.deps.vibrate(yT))
      }
    }({
      vibrate: TT => {
        navigator.vibrate([...TT])
      },
      now: () => performance.now(),
      enabled: () => YT() && dT.b.get("isTouchScreen") && dT.b.get("clientEscMenuOptions").vibration && !(0, yT.i)()
    })
  },
  37467: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = 10
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);