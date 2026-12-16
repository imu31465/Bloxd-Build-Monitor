export const id = 221;
export const ids = [221, 298];
export const modules = {
  42069: (II, JI, iI) => {
    iI.d(JI, {
      e: () => LI,
      g: () => eI,
      j: () => DI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(4566),
      EI = iI(38357),
      gI = iI(42073),
      wI = iI(1566),
      MI = iI(38350),
      uI = iI(42071),
      xI = iI(1453);

    function kI(II) {
      let {
        achievementKey: JI,
        unlockedAt: iI
      } = II;
      const {
        t: pI,
        selectedLanguage: rI
      } = (0, wI.D)(), gI = (0, mI.j)(JI), kI = EI.d.getDefinition(JI);
      if (!gI || !kI) return null;
      const eI = null === iI ? kI.title : `${kI.title}\n${pI("achievements:unlockedOn",{date:(0,uI.b)(rI.code,iI)})}`;
      return (0, xI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: eI,
        children: (0, xI.jsx)(MI.b, {
          scope: gI.scope,
          id: gI.name,
          locked: !1
        })
      })
    }

    function eI(II) {
      var JI;
      let {
        unlock: iI,
        onPick: pI
      } = II;
      const {
        t: rI
      } = (0, wI.D)(), mI = null === iI.achKey ? null : EI.d.getDefinition(iI.achKey);
      if (null !== iI.achKey && !mI) return null;
      const gI = null !== iI.achKey ? (0, xI.jsx)(kI, {
        achievementKey: iI.achKey,
        unlockedAt: iI.achUnlockedAt
      }) : (0, xI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: rI("achievements:secretTitle"),
        children: (0, xI.jsx)(PI, {
          scope: iI.achScope
        })
      });
      return pI ? (0, xI.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (JI = null === mI || void 0 === mI ? void 0 : mI.title) && void 0 !== JI ? JI : rI("achievements:secretTitle"),
        onClick: pI,
        children: gI
      }) : gI
    }

    function PI(II) {
      let {
        scope: JI
      } = II;
      return (0, xI.jsx)(MI.b, {
        scope: JI,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function DI(II) {
      return EI.d.getKnownKeys(II)
    }

    function LI(II) {
      let {
        showcase: JI,
        compact: iI = !1,
        showsEmptySlots: pI = !1,
        onPick: mI
      } = II;
      const wI = DI(JI);
      return (0, xI.jsx)("div", {
        className: rI()("AchievementShowcaseBanner", {
          Compact: iI
        }),
        children: Array.from({
          length: pI ? gI.e : wI.length
        }, ((II, JI) => {
          const pI = JI < wI.length ? wI[JI] : null,
            gI = null === pI ? null : EI.d.getDefinition(pI),
            MI = (0, xI.jsxs)(xI.Fragment, {
              children: [null !== pI && (0, xI.jsx)(kI, {
                achievementKey: pI,
                unlockedAt: null
              }), !iI && gI && (0, xI.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: gI.title
              })]
            });
          return mI && null !== pI && gI ? (0, xI.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": gI.title,
            onClick: () => {
              mI(pI)
            },
            children: MI
          }, pI) : (0, xI.jsx)("div", {
            className: rI()("AchievementShowcaseSlot", {
              Empty: null === gI
            }),
            children: MI
          }, null !== pI && void 0 !== pI ? pI : `empty${JI}`)
        }))
      })
    }
  },
  56073: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI
    });
    var pI = iI(1566),
      rI = iI(2008),
      mI = iI(45036),
      EI = iI(42071),
      gI = iI(1453);

    function wI(II) {
      let {
        claim: JI,
        onClaim: iI
      } = II;
      const {
        t: wI,
        selectedLanguage: MI
      } = (0, pI.D)(), uI = MI.code, xI = (0, mI.h)(JI.keys.join()), kI = JI.keys.length, eI = kI > 0, PI = (0, EI.M)(wI, uI, JI.xp);
      let DI = null;
      if (JI.inGames > 0) {
        const II = {
          count: JI.inGames.toLocaleString(uI)
        };
        DI = null === JI.inGameScope ? wI(eI ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", II) : wI(eI ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...II,
          game: (0, EI.A)(wI, JI.inGameScope)
        })
      }
      return (0, gI.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [kI > 0 && (0, gI.jsx)(rI.p, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: xI.claiming,
          onClick: () => {
            xI.send((() => iI(JI.keys)))
          },
          children: [1 === kI ? wI("achievements:profileClaimOne") : wI("achievements:profileClaimMany", {
            count: kI.toLocaleString(uI)
          }), ...null === PI ? [] : [PI]].join(" \xb7 ")
        }), xI.failed && (0, gI.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: wI("achievements:claimFailed")
        }), null !== DI && (0, gI.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: DI
        })]
      })
    }
  },
  42089: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI,
      f: () => wI,
      i: () => xI,
      k: () => MI,
      l: () => EI,
      o: () => gI
    });
    var pI = iI(38357),
      rI = iI(4572),
      mI = iI(4566);

    function EI(II) {
      return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
    }

    function gI(II, JI) {
      var iI;
      return JI || (null !== (iI = II.achXp) && void 0 !== iI ? iI : 0) > 0 || EI(II)
    }

    function wI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
      const EI = [],
        gI = [];
      let wI = 0;
      for (const pI of II) {
        const II = iI.getDefinition(pI);
        II && iI.givesClaimAt(pI, JI) && (iI.isClaimableIn(pI, []) ? (EI.push(pI), wI += (0, rI.ib)(II)) : gI.push((0, mI.j)(pI).scope))
      }
      if (0 === EI.length && 0 === gI.length) return null;
      const MI = new Set(gI);
      return {
        keys: EI,
        xp: wI,
        inGames: gI.length,
        inGameScope: 1 === MI.size ? [...MI][0] : null
      }
    }

    function MI(II) {
      return II.achSets.filter((II => II.achScope !== rI.mb && II.achUnlocked > 0)).sort(((II, JI) => JI.achUnlocked - II.achUnlocked || JI.achUnlocked / JI.achTotal - II.achUnlocked / II.achTotal))
    }
    const uI = 4;

    function xI(II) {
      return II > uI + 1 ? uI : II
    }

    function kI(II) {
      return II.achRecent.filter((JI => null === JI.achKey || !II.achShowcase.includes(JI.achKey)))
    }
  },
  56082: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      LegacyPlayerProfileAchievements: () => cI,
      default: () => yI
    });
    iI(56063), iI(42060);
    var pI = iI(66),
      rI = iI(41661),
      mI = iI(1566),
      EI = iI(45104),
      gI = iI(45119),
      wI = iI(45111),
      MI = (iI(56071), iI(1857)),
      uI = iI(45008),
      xI = iI(46264),
      kI = iI(1674),
      eI = iI(42082),
      PI = iI(1453);

    function DI(II) {
      let {
        player: JI,
        own: iI,
        openOnKey: pI
      } = II;
      const rI = (0, eI.g)({
        ...(0, eI.e)(JI),
        achAll: !0
      });
      return (0, PI.jsx)(LI, {
        name: JI.name,
        state: rI,
        own: iI,
        openOnKey: pI
      })
    }

    function LI(II) {
      let {
        name: JI,
        state: iI,
        own: pI = null,
        openOnKey: rI = null
      } = II;
      const {
        t: gI
      } = (0, mI.D)(), MI = (0, uI.b)(), eI = "loaded" === iI.status ? iI.response : null, DI = (0, wI.i)(eI, pI), {
        snapshot: LI
      } = DI, XI = {
        claims: DI.claims,
        saveShowcase: DI.saveShowcase,
        rarities: MI,
        friends: null
      };
      return (0, PI.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, PI.jsx)(kI.b, {
          children: gI("achievements:playerAchievements", {
            name: JI
          })
        }), LI && (0, PI.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, PI.jsx)(EI.d, {
            level: LI.level
          })
        }), "loading" === iI.status && (0, PI.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === iI.status || eI && !LI) && (0, PI.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: gI("achievements:loadFailed")
        }), LI && (0, PI.jsx)(xI.b, {
          snapshot: LI,
          context: XI,
          openOnKey: rI
        })]
      })
    }
    var XI = iI(45066),
      HI = iI(42069),
      qI = iI(42071),
      hI = iI(45126),
      ZI = iI(42089),
      KI = iI(56073);

    function yI(II) {
      let {
        player: JI,
        isOwnProfile: iI
      } = II;
      const pI = (0, eI.g)((0, eI.e)(JI));
      return (0, PI.jsx)(cI, {
        state: pI,
        isOwnProfile: iI,
        onClaim: gI.d,
        onSeeAll: II => {
          ! function(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            MI.NotificationProvider.showCustomPopup({
              body: (0, PI.jsx)(DI, {
                player: II,
                own: JI,
                openOnKey: iI
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(JI, iI ? wI.d : null, II)
        }
      })
    }

    function cI(II) {
      var JI;
      let {
        state: iI,
        isOwnProfile: pI,
        onClaim: rI,
        onSeeAll: EI
      } = II;
      const {
        t: gI
      } = (0, mI.D)(), wI = (0, hI.b)(), MI = "loaded" === iI.status ? iI.response.achView : void 0;
      if (null === MI || MI && !(0, ZI.o)(MI, pI)) return null;
      const uI = "loaded" === iI.status && pI ? iI.response.achOwnClaimable : null;
      return (0, PI.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, PI.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: gI("achievements:tab")
        }), "loading" === iI.status && (0, PI.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === iI.status && (0, PI.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gI("achievements:loadFailed")
        }), MI && ((null !== (JI = MI.achXp) && void 0 !== JI ? JI : 0) > 0 || (0, ZI.l)(MI) ? (0, PI.jsx)(nI, {
          view: MI,
          isOwnProfile: pI,
          claim: uI && (0, ZI.f)(uI, wI),
          onClaim: rI,
          onSeeAll: EI
        }) : (0, PI.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gI("achievements:noRecordYet")
        }))]
      })
    }

    function nI(II) {
      var JI;
      let {
        view: iI,
        isOwnProfile: gI,
        claim: wI,
        onClaim: MI,
        onSeeAll: uI
      } = II;
      const {
        t: xI,
        selectedLanguage: kI
      } = (0, mI.D)(), [eI, DI] = (0, pI.useState)(!1), LI = (0, HI.j)(iI.achShowcase), hI = (0, ZI.k)(iI), yI = (0, ZI.i)(hI.length), cI = (0, ZI.c)(iI);
      return (0, PI.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [rI.b && (0, PI.jsx)(EI.d, {
          level: (0, rI.g)(null !== (JI = iI.achXp) && void 0 !== JI ? JI : 0),
          totalXp: gI ? iI.achXp : void 0
        }), wI && (0, PI.jsx)(KI.d, {
          claim: wI,
          onClaim: MI
        }), (LI.length > 0 || gI) && (0, PI.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, PI.jsx)(HI.e, {
            showcase: LI,
            showsEmptySlots: gI,
            onPick: uI
          }), gI && 0 === LI.length && (0, PI.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: xI("achievements:showcaseHint")
          })]
        }), hI.length > 0 && (0, PI.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (eI ? hI : hI.slice(0, yI)).map((II => (0, PI.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, PI.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, qI.A)(xI, II.achScope)
            }), (0, PI.jsx)(XI.e, {
              value: II.achUnlocked,
              target: II.achTotal,
              compact: !0
            })]
          }, II.achScope)))
        }), yI < hI.length && (0, PI.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": eI,
          onClick: () => {
            DI(!eI)
          },
          children: eI ? xI("achievements:showLess") : xI("achievements:moreGames", {
            count: (hI.length - yI).toLocaleString(kI.code)
          })
        }), cI.length > 0 && (0, PI.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, PI.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: xI("achievements:latest")
          }), cI.map(((II, JI) => {
            var iI;
            return (0, PI.jsx)(HI.g, {
              unlock: II,
              onPick: () => {
                uI(II.achKey)
              }
            }, null !== (iI = II.achKey) && void 0 !== iI ? iI : `secret${JI}`)
          }))]
        }), (0, PI.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            uI(null)
          },
          children: xI("achievements:seeAll")
        })]
      })
    }
  },
  12527: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      e: () => wI
    });
    var pI = iI(12),
      rI = iI(1829),
      mI = iI(114);
    const EI = {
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

    function gI() {
      return (0, mI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const wI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, JI) {
        var iI;
        if (!this.deps.enabled()) return;
        const pI = EI[II],
          rI = null !== JI && void 0 !== JI ? JI : pI.pattern;
        if (null === rI) return void console.warn("No vibration pattern for", II);
        const mI = this.deps.now();
        mI - this.lastAnyAt < 40 && pI.priority < this.playingPriority || mI - (null !== (iI = this.lastAt.get(II)) && void 0 !== iI ? iI : -1 / 0) < pI.minGapMs || mI < this.playingUntil && pI.priority < this.playingPriority || (this.lastAt.set(II, mI), this.lastAnyAt = mI, this.playingUntil = mI + rI.reduce(((II, JI) => II + JI), 0), this.playingPriority = pI.priority, this.deps.vibrate(rI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => gI() && pI.d.get("isTouchScreen") && pI.d.get("clientEscMenuOptions").vibration && !(0, rI.f)()
    })
  },
  39331: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = 10
  },
  56071: () => {},
  56063: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);