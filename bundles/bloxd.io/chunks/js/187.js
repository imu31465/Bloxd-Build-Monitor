export const id = 187;
export const ids = [187, 250];
export const modules = {
  39525: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => eU,
      d: () => KU,
      f: () => LU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(39566),
      pU = FU(39564),
      nU = FU(39582),
      NU = FU(1424),
      dU = FU(39533),
      AU = FU(39573),
      oU = FU(1548);

    function WU(UU) {
      let {
        achievementKey: uU,
        unlockedAt: FU
      } = UU;
      const {
        t: tU,
        selectedLanguage: aU
      } = (0, NU.C)(), nU = (0, gU.i)(uU), WU = pU.h.getDefinition(uU);
      if (!nU || !WU) return null;
      const KU = null === FU ? WU.title : `${WU.title}\n${tU("achievements:unlockedOn",{date:(0,AU.e)(aU.code,FU)})}`;
      return (0, oU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: KU,
        children: (0, oU.jsx)(dU.c, {
          scope: nU.scope,
          id: nU.name,
          locked: !1
        })
      })
    }

    function KU(UU) {
      let {
        unlock: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)();
      return null !== uU.achKey ? (0, oU.jsx)(WU, {
        achievementKey: uU.achKey,
        unlockedAt: uU.achUnlockedAt
      }) : (0, oU.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: FU("achievements:secretTitle"),
        children: (0, oU.jsx)(xU, {
          scope: uU.achScope
        })
      })
    }

    function xU(UU) {
      let {
        scope: uU
      } = UU;
      return (0, oU.jsx)(dU.c, {
        scope: uU,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function LU(UU) {
      return pU.h.getKnownKeys(UU)
    }

    function eU(UU) {
      let {
        showcase: uU,
        compact: FU = !1,
        showsEmptySlots: tU = !1
      } = UU;
      const gU = LU(uU);
      return (0, oU.jsx)("div", {
        className: aU()("AchievementShowcaseBanner", {
          Compact: FU
        }),
        children: Array.from({
          length: tU ? nU.e : gU.length
        }, ((UU, uU) => {
          const tU = uU < gU.length ? gU[uU] : null,
            nU = null === tU ? null : pU.h.getDefinition(tU);
          return (0, oU.jsxs)("div", {
            className: aU()("AchievementShowcaseSlot", {
              Empty: null === nU
            }),
            children: [null !== tU && (0, oU.jsx)(WU, {
              achievementKey: tU,
              unlockedAt: null
            }), !FU && nU && (0, oU.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: nU.title
            })]
          }, null !== tU && void 0 !== tU ? tU : `empty${uU}`)
        }))
      })
    }
  },
  54477: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      PlayerProfileAchievements: () => PU,
      default: () => GU
    });
    FU(39516);
    var tU = FU(55),
      aU = FU(39610),
      gU = FU(1424),
      pU = FU(44793),
      nU = FU(44809),
      NU = FU(44801),
      dU = FU(1667),
      AU = FU(44732),
      oU = FU(44735),
      WU = FU(39595),
      KU = FU(1548);

    function xU(UU) {
      let {
        player: uU,
        own: FU
      } = UU;
      const tU = (0, WU.h)({
        ...(0, WU.e)(uU),
        achAll: !0
      });
      return (0, KU.jsx)(LU, {
        name: uU.name,
        state: tU,
        own: FU
      })
    }

    function LU(UU) {
      let {
        name: uU,
        state: FU,
        own: tU = null
      } = UU;
      const {
        t: aU
      } = (0, gU.C)(), nU = (0, AU.d)(), dU = "loaded" === FU.status ? FU.response : null, WU = (0, NU.e)(dU, tU), {
        snapshot: xU
      } = WU, LU = {
        claims: WU.claims,
        saveShowcase: WU.saveShowcase,
        rarities: nU,
        friends: null
      };
      return (0, KU.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, KU.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, KU.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: aU("achievements:playerAchievements", {
              name: uU
            })
          }), xU && (0, KU.jsx)(pU.e, {
            level: xU.level
          })]
        }), "loading" === FU.status && (0, KU.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === FU.status || dU && !xU) && (0, KU.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: aU("achievements:loadFailed")
        }), xU && (0, KU.jsx)(oU.b, {
          snapshot: xU,
          context: LU
        })]
      })
    }
    var eU = FU(44768),
      bU = FU(39525),
      qU = FU(39573),
      CU = FU(39601),
      vU = FU(1796),
      iU = FU(44753);

    function sU(UU) {
      let {
        claim: uU,
        onClaim: FU
      } = UU;
      const {
        t: tU,
        selectedLanguage: aU
      } = (0, gU.C)(), pU = aU.code, nU = (0, iU.f)(uU.keys.join()), NU = uU.keys.length, dU = NU > 0, AU = (0, qU.E)(tU, pU, uU.xp);
      let oU = null;
      if (uU.inGames > 0) {
        const UU = {
          count: uU.inGames.toLocaleString(pU)
        };
        oU = null === uU.inGameScope ? tU(dU ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", UU) : tU(dU ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...UU,
          game: (0, qU.l)(tU, uU.inGameScope)
        })
      }
      return (0, KU.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [NU > 0 && (0, KU.jsx)(vU.r, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: nU.claiming,
          onClick: () => {
            nU.send((() => FU(uU.keys)))
          },
          children: [1 === NU ? tU("achievements:profileClaimOne") : tU("achievements:profileClaimMany", {
            count: NU.toLocaleString(pU)
          }), ...null === AU ? [] : [AU]].join(" \xb7 ")
        }), nU.failed && (0, KU.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: tU("achievements:claimFailed")
        }), null !== oU && (0, KU.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: oU
        })]
      })
    }

    function GU(UU) {
      let {
        player: uU,
        isOwnProfile: FU
      } = UU;
      const tU = (0, WU.h)((0, WU.e)(uU));
      return (0, KU.jsx)(PU, {
        state: tU,
        isOwnProfile: FU,
        onClaim: nU.e,
        onSeeAll: () => {
          ! function(UU, uU) {
            dU.NotificationProvider.showCustomPopup({
              body: (0, KU.jsx)(xU, {
                player: UU,
                own: uU
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(uU, FU ? NU.b : null)
        }
      })
    }

    function PU(UU) {
      var uU;
      let {
        state: FU,
        isOwnProfile: tU,
        onClaim: aU,
        onSeeAll: pU
      } = UU;
      const {
        t: nU
      } = (0, gU.C)(), NU = "loaded" === FU.status ? FU.response.achView : void 0;
      if (null === NU || NU && !(0, CU.p)(NU, tU)) return null;
      const dU = "loaded" === FU.status && tU ? FU.response.achOwnClaimable : null;
      return (0, KU.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, KU.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: nU("achievements:tab")
        }), "loading" === FU.status && (0, KU.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === FU.status && (0, KU.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: nU("achievements:loadFailed")
        }), NU && ((null !== (uU = NU.achXp) && void 0 !== uU ? uU : 0) > 0 || (0, CU.m)(NU) ? (0, KU.jsx)(hU, {
          view: NU,
          isOwnProfile: tU,
          claim: dU && (0, CU.e)(dU),
          onClaim: aU,
          onSeeAll: pU
        }) : (0, KU.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: nU("achievements:noRecordYet")
        }))]
      })
    }

    function hU(UU) {
      var uU;
      let {
        view: FU,
        isOwnProfile: nU,
        claim: NU,
        onClaim: dU,
        onSeeAll: AU
      } = UU;
      const {
        t: oU,
        selectedLanguage: WU
      } = (0, gU.C)(), [xU, LU] = (0, tU.useState)(!1), vU = (0, bU.f)(FU.achShowcase), iU = (0, CU.k)(FU), GU = (0, CU.g)(iU.length), PU = (0, CU.d)(FU);
      return (0, KU.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [aU.b && (0, KU.jsx)(pU.e, {
          level: (0, aU.e)(null !== (uU = FU.achXp) && void 0 !== uU ? uU : 0),
          totalXp: nU ? FU.achXp : void 0
        }), NU && (0, KU.jsx)(sU, {
          claim: NU,
          onClaim: dU
        }), (vU.length > 0 || nU) && (0, KU.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, KU.jsx)(bU.b, {
            showcase: vU,
            showsEmptySlots: nU
          }), nU && 0 === vU.length && (0, KU.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: oU("achievements:showcaseHint")
          })]
        }), iU.length > 0 && (0, KU.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (xU ? iU : iU.slice(0, GU)).map((UU => (0, KU.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, KU.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, qU.l)(oU, UU.achScope)
            }), (0, KU.jsx)(eU.c, {
              value: UU.achUnlocked,
              target: UU.achTotal,
              compact: !0
            })]
          }, UU.achScope)))
        }), GU < iU.length && (0, KU.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": xU,
          onClick: () => {
            LU(!xU)
          },
          children: xU ? oU("achievements:showLess") : oU("achievements:moreGames", {
            count: (iU.length - GU).toLocaleString(WU.code)
          })
        }), PU.length > 0 && (0, KU.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, KU.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: oU("achievements:latest")
          }), PU.map(((UU, uU) => {
            var FU;
            return (0, KU.jsx)(bU.d, {
              unlock: UU
            }, null !== (FU = UU.achKey) && void 0 !== FU ? FU : `secret${uU}`)
          }))]
        }), (0, KU.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: AU,
          children: oU("achievements:seeAll")
        })]
      })
    }
  },
  39601: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU,
      e: () => NU,
      g: () => oU,
      k: () => dU,
      m: () => pU,
      p: () => nU
    });
    var tU = FU(39564),
      aU = FU(39540),
      gU = FU(39566);

    function pU(UU) {
      return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
    }

    function nU(UU, uU) {
      var FU;
      return uU || (null !== (FU = UU.achXp) && void 0 !== FU ? FU : 0) > 0 || pU(UU)
    }

    function NU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.h;
      const FU = [],
        pU = [];
      let nU = 0;
      for (const tU of UU) {
        const UU = uU.getDefinition(tU);
        UU && (uU.isClaimableIn(tU, []) ? (FU.push(tU), nU += (0, aU.U)(UU)) : pU.push((0, gU.i)(tU).scope))
      }
      if (0 === FU.length && 0 === pU.length) return null;
      const NU = new Set(pU);
      return {
        keys: FU,
        xp: nU,
        inGames: pU.length,
        inGameScope: 1 === NU.size ? [...NU][0] : null
      }
    }

    function dU(UU) {
      return UU.achSets.filter((UU => UU.achScope !== aU.ab && UU.achUnlocked > 0)).sort(((UU, uU) => uU.achUnlocked - UU.achUnlocked || uU.achUnlocked / uU.achTotal - UU.achUnlocked / UU.achTotal))
    }
    const AU = 4;

    function oU(UU) {
      return UU > AU + 1 ? AU : UU
    }

    function WU(UU) {
      return UU.achRecent.filter((uU => null === uU.achKey || !UU.achShowcase.includes(uU.achKey)))
    }
  },
  10877: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      g: () => NU
    });
    var tU = FU(22),
      aU = FU(1646),
      gU = FU(101);
    const pU = {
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

    function nU() {
      return (0, gU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const NU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, uU) {
        var FU;
        if (!this.deps.enabled()) return;
        const tU = pU[UU],
          aU = null !== uU && void 0 !== uU ? uU : tU.pattern;
        if (null === aU) return void console.warn("No vibration pattern for", UU);
        const gU = this.deps.now();
        gU - this.lastAnyAt < 40 && tU.priority < this.playingPriority || gU - (null !== (FU = this.lastAt.get(UU)) && void 0 !== FU ? FU : -1 / 0) < tU.minGapMs || gU < this.playingUntil && tU.priority < this.playingPriority || (this.lastAt.set(UU, gU), this.lastAnyAt = gU, this.playingUntil = gU + aU.reduce(((UU, uU) => UU + uU), 0), this.playingPriority = tU.priority, this.deps.vibrate(aU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => nU() && tU.d.get("isTouchScreen") && tU.d.get("clientEscMenuOptions").vibration && !(0, aU.g)()
    })
  },
  36838: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = 10
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);