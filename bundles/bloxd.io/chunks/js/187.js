export const id = 187;
export const ids = [187, 250];
export const modules = {
  39232: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => BF,
      h: () => QF,
      i: () => zF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(39251),
      uF = IF(39247),
      iF = IF(39266),
      bF = IF(1393),
      oF = IF(39237),
      rF = IF(39262),
      GF = IF(1490);

    function kF(FF) {
      let {
        achievementKey: cF,
        unlockedAt: IF
      } = FF;
      const {
        t: KF,
        selectedLanguage: sF
      } = (0, bF.F)(), iF = (0, AF.l)(cF), kF = uF.e.getDefinition(cF);
      if (!iF || !kF) return null;
      const QF = null === IF ? kF.title : `${kF.title}\n${KF("achievements:unlockedOn",{date:(0,rF.c)(sF.code,IF)})}`;
      return (0, GF.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: QF,
        children: (0, GF.jsx)(oF.d, {
          scope: iF.scope,
          id: iF.name,
          locked: !1
        })
      })
    }

    function QF(FF) {
      let {
        unlock: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)();
      return null !== cF.achKey ? (0, GF.jsx)(kF, {
        achievementKey: cF.achKey,
        unlockedAt: cF.achUnlockedAt
      }) : (0, GF.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: IF("achievements:secretTitle"),
        children: (0, GF.jsx)(YF, {
          scope: cF.achScope
        })
      })
    }

    function YF(FF) {
      let {
        scope: cF
      } = FF;
      return (0, GF.jsx)(oF.d, {
        scope: cF,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function zF(FF) {
      return uF.e.getKnownKeys(FF)
    }

    function BF(FF) {
      let {
        showcase: cF,
        compact: IF = !1,
        showsEmptySlots: KF = !1
      } = FF;
      const AF = zF(cF);
      return (0, GF.jsx)("div", {
        className: sF()("AchievementShowcaseBanner", {
          Compact: IF
        }),
        children: Array.from({
          length: KF ? iF.g : AF.length
        }, ((FF, cF) => {
          const KF = cF < AF.length ? AF[cF] : null,
            iF = null === KF ? null : uF.e.getDefinition(KF);
          return (0, GF.jsxs)("div", {
            className: sF()("AchievementShowcaseSlot", {
              Empty: null === iF
            }),
            children: [null !== KF && (0, GF.jsx)(kF, {
              achievementKey: KF,
              unlockedAt: null
            }), !IF && iF && (0, GF.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: iF.title
            })]
          }, null !== KF && void 0 !== KF ? KF : `empty${cF}`)
        }))
      })
    }
  },
  54147: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      PlayerProfileAchievements: () => MF,
      default: () => fF
    });
    IF(39227);
    var KF = IF(83),
      sF = IF(39293),
      AF = IF(1393),
      uF = IF(44396),
      iF = IF(44405),
      bF = IF(44400),
      oF = IF(1590),
      rF = IF(44323),
      GF = IF(44331),
      kF = IF(39278),
      QF = IF(1490);

    function YF(FF) {
      let {
        player: cF,
        own: IF
      } = FF;
      const KF = (0, kF.k)({
        ...(0, kF.e)(cF),
        achAll: !0
      });
      return (0, QF.jsx)(zF, {
        name: cF.name,
        state: KF,
        own: IF
      })
    }

    function zF(FF) {
      let {
        name: cF,
        state: IF,
        own: KF = null
      } = FF;
      const {
        t: sF
      } = (0, AF.F)(), iF = (0, rF.e)(), oF = "loaded" === IF.status ? IF.response : null, kF = (0, bF.k)(oF, KF), {
        snapshot: YF
      } = kF, zF = {
        claims: kF.claims,
        saveShowcase: kF.saveShowcase,
        rarities: iF,
        friends: null
      };
      return (0, QF.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, QF.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, QF.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: sF("achievements:playerAchievements", {
              name: cF
            })
          }), YF && (0, QF.jsx)(uF.d, {
            level: YF.level
          })]
        }), "loading" === IF.status && (0, QF.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === IF.status || oF && !YF) && (0, QF.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: sF("achievements:loadFailed")
        }), YF && (0, QF.jsx)(GF.d, {
          snapshot: YF,
          context: zF
        })]
      })
    }
    var BF = IF(44372),
      JF = IF(39232),
      SF = IF(39262),
      VF = IF(39287),
      tF = IF(1714),
      RF = IF(44345);

    function pF(FF) {
      let {
        claim: cF,
        onClaim: IF
      } = FF;
      const {
        t: KF,
        selectedLanguage: sF
      } = (0, AF.F)(), uF = sF.code, iF = (0, RF.h)(cF.keys.join()), bF = cF.keys.length, oF = bF > 0, rF = (0, SF.H)(KF, uF, cF.xp);
      let GF = null;
      if (cF.inGames > 0) {
        const FF = {
          count: cF.inGames.toLocaleString(uF)
        };
        GF = null === cF.inGameScope ? KF(oF ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", FF) : KF(oF ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...FF,
          game: (0, SF.t)(KF, cF.inGameScope)
        })
      }
      return (0, QF.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [bF > 0 && (0, QF.jsx)(tF.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: iF.claiming,
          onClick: () => {
            iF.send((() => IF(cF.keys)))
          },
          children: [1 === bF ? KF("achievements:profileClaimOne") : KF("achievements:profileClaimMany", {
            count: bF.toLocaleString(uF)
          }), ...null === rF ? [] : [rF]].join(" \xb7 ")
        }), iF.failed && (0, QF.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: KF("achievements:claimFailed")
        }), null !== GF && (0, QF.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: GF
        })]
      })
    }

    function fF(FF) {
      let {
        player: cF,
        isOwnProfile: IF
      } = FF;
      const KF = (0, kF.k)((0, kF.e)(cF));
      return (0, QF.jsx)(MF, {
        state: KF,
        isOwnProfile: IF,
        onClaim: iF.c,
        onSeeAll: () => {
          ! function(FF, cF) {
            oF.NotificationProvider.showCustomPopup({
              body: (0, QF.jsx)(YF, {
                player: FF,
                own: cF
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(cF, IF ? bF.e : null)
        }
      })
    }

    function MF(FF) {
      var cF;
      let {
        state: IF,
        isOwnProfile: KF,
        onClaim: sF,
        onSeeAll: uF
      } = FF;
      const {
        t: iF
      } = (0, AF.F)(), bF = "loaded" === IF.status ? IF.response.achView : void 0;
      if (null === bF || bF && !(0, VF.p)(bF, KF)) return null;
      const oF = "loaded" === IF.status && KF ? IF.response.achOwnClaimable : null;
      return (0, QF.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, QF.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: iF("achievements:tab")
        }), "loading" === IF.status && (0, QF.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === IF.status && (0, QF.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: iF("achievements:loadFailed")
        }), bF && ((null !== (cF = bF.achXp) && void 0 !== cF ? cF : 0) > 0 || (0, VF.o)(bF) ? (0, QF.jsx)(eF, {
          view: bF,
          isOwnProfile: KF,
          claim: oF && (0, VF.h)(oF),
          onClaim: sF,
          onSeeAll: uF
        }) : (0, QF.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: iF("achievements:noRecordYet")
        }))]
      })
    }

    function eF(FF) {
      var cF;
      let {
        view: IF,
        isOwnProfile: iF,
        claim: bF,
        onClaim: oF,
        onSeeAll: rF
      } = FF;
      const {
        t: GF,
        selectedLanguage: kF
      } = (0, AF.F)(), [YF, zF] = (0, KF.useState)(!1), tF = (0, JF.i)(IF.achShowcase), RF = (0, VF.l)(IF), fF = (0, VF.k)(RF.length), MF = (0, VF.e)(IF);
      return (0, QF.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [sF.e && (0, QF.jsx)(uF.d, {
          level: (0, sF.l)(null !== (cF = IF.achXp) && void 0 !== cF ? cF : 0),
          totalXp: iF ? IF.achXp : void 0
        }), bF && (0, QF.jsx)(pF, {
          claim: bF,
          onClaim: oF
        }), (tF.length > 0 || iF) && (0, QF.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, QF.jsx)(JF.d, {
            showcase: tF,
            showsEmptySlots: iF
          }), iF && 0 === tF.length && (0, QF.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: GF("achievements:showcaseHint")
          })]
        }), RF.length > 0 && (0, QF.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (YF ? RF : RF.slice(0, fF)).map((FF => (0, QF.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, QF.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, SF.t)(GF, FF.achScope)
            }), (0, QF.jsx)(BF.b, {
              value: FF.achUnlocked,
              target: FF.achTotal,
              compact: !0
            })]
          }, FF.achScope)))
        }), fF < RF.length && (0, QF.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": YF,
          onClick: () => {
            zF(!YF)
          },
          children: YF ? GF("achievements:showLess") : GF("achievements:moreGames", {
            count: (RF.length - fF).toLocaleString(kF.code)
          })
        }), MF.length > 0 && (0, QF.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, QF.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: GF("achievements:latest")
          }), MF.map(((FF, cF) => {
            var IF;
            return (0, QF.jsx)(JF.h, {
              unlock: FF
            }, null !== (IF = FF.achKey) && void 0 !== IF ? IF : `secret${cF}`)
          }))]
        }), (0, QF.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: rF,
          children: GF("achievements:seeAll")
        })]
      })
    }
  },
  39287: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      h: () => bF,
      k: () => GF,
      l: () => oF,
      o: () => uF,
      p: () => iF
    });
    var KF = IF(39247),
      sF = IF(39241),
      AF = IF(39251);

    function uF(FF) {
      return FF.achRecent.length > 0 || FF.achSets.some((FF => FF.achUnlocked > 0))
    }

    function iF(FF, cF) {
      var IF;
      return cF || (null !== (IF = FF.achXp) && void 0 !== IF ? IF : 0) > 0 || uF(FF)
    }

    function bF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.e;
      const IF = [],
        uF = [];
      let iF = 0;
      for (const KF of FF) {
        const FF = cF.getDefinition(KF);
        FF && (cF.isClaimableIn(KF, []) ? (IF.push(KF), iF += (0, sF.Z)(FF)) : uF.push((0, AF.l)(KF).scope))
      }
      if (0 === IF.length && 0 === uF.length) return null;
      const bF = new Set(uF);
      return {
        keys: IF,
        xp: iF,
        inGames: uF.length,
        inGameScope: 1 === bF.size ? [...bF][0] : null
      }
    }

    function oF(FF) {
      return FF.achSets.filter((FF => FF.achScope !== sF.ab && FF.achUnlocked > 0)).sort(((FF, cF) => cF.achUnlocked - FF.achUnlocked || cF.achUnlocked / cF.achTotal - FF.achUnlocked / FF.achTotal))
    }
    const rF = 4;

    function GF(FF) {
      return FF > rF + 1 ? rF : FF
    }

    function kF(FF) {
      return FF.achRecent.filter((cF => null === cF.achKey || !FF.achShowcase.includes(cF.achKey)))
    }
  },
  10880: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF
    });
    var KF = IF(26),
      sF = IF(1582),
      AF = IF(120);
    const uF = {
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

    function iF() {
      return (0, AF.isMobile)() && "function" === typeof navigator.vibrate
    }
    const bF = new class {
      constructor(FF) {
        this.deps = FF, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(FF, cF) {
        var IF;
        if (!this.deps.enabled()) return;
        const KF = uF[FF],
          sF = null !== cF && void 0 !== cF ? cF : KF.pattern;
        if (null === sF) return void console.warn("No vibration pattern for", FF);
        const AF = this.deps.now();
        AF - this.lastAnyAt < 40 && KF.priority < this.playingPriority || AF - (null !== (IF = this.lastAt.get(FF)) && void 0 !== IF ? IF : -1 / 0) < KF.minGapMs || AF < this.playingUntil && KF.priority < this.playingPriority || (this.lastAt.set(FF, AF), this.lastAnyAt = AF, this.playingUntil = AF + sF.reduce(((FF, cF) => FF + cF), 0), this.playingPriority = KF.priority, this.deps.vibrate(sF))
      }
    }({
      vibrate: FF => {
        navigator.vibrate([...FF])
      },
      now: () => performance.now(),
      enabled: () => iF() && KF.c.get("isTouchScreen") && KF.c.get("clientEscMenuOptions").vibration && !(0, sF.f)()
    })
  },
  36578: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = 10
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);