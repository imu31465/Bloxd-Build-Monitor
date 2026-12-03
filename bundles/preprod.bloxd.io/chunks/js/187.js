export const id = 187;
export const ids = [187, 250];
export const modules = {
  39356: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => zI,
      f: () => qI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(39371),
      eI = sI(39369),
      gI = sI(39382),
      MI = sI(1468),
      OI = sI(39358),
      lI = sI(39373),
      AI = sI(1575);

    function cI(II) {
      let {
        achievementKey: RI,
        unlockedAt: sI
      } = II;
      const {
        t: WI,
        selectedLanguage: QI
      } = (0, MI.H)(), gI = (0, TI.m)(RI), cI = eI.i.getDefinition(RI);
      if (!gI || !cI) return null;
      const zI = null === sI ? cI.title : `${cI.title}\n${WI("achievements:unlockedOn",{date:(0,lI.b)(QI.code,sI)})}`;
      return (0, AI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: zI,
        children: (0, AI.jsx)(OI.c, {
          scope: gI.scope,
          id: gI.name,
          locked: !1
        })
      })
    }

    function zI(II) {
      let {
        unlock: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)();
      return null !== RI.achKey ? (0, AI.jsx)(cI, {
        achievementKey: RI.achKey,
        unlockedAt: RI.achUnlockedAt
      }) : (0, AI.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: sI("achievements:secretTitle"),
        children: (0, AI.jsx)(JI, {
          scope: RI.achScope
        })
      })
    }

    function JI(II) {
      let {
        scope: RI
      } = II;
      return (0, AI.jsx)(OI.c, {
        scope: RI,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function qI(II) {
      return eI.i.getKnownKeys(II)
    }

    function XI(II) {
      let {
        showcase: RI,
        compact: sI = !1,
        showsEmptySlots: WI = !1
      } = II;
      const TI = qI(RI);
      return (0, AI.jsx)("div", {
        className: QI()("AchievementShowcaseBanner", {
          Compact: sI
        }),
        children: Array.from({
          length: WI ? gI.e : TI.length
        }, ((II, RI) => {
          const WI = RI < TI.length ? TI[RI] : null,
            gI = null === WI ? null : eI.i.getDefinition(WI);
          return (0, AI.jsxs)("div", {
            className: QI()("AchievementShowcaseSlot", {
              Empty: null === gI
            }),
            children: [null !== WI && (0, AI.jsx)(cI, {
              achievementKey: WI,
              unlockedAt: null
            }), !sI && gI && (0, AI.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: gI.title
            })]
          }, null !== WI && void 0 !== WI ? WI : `empty${RI}`)
        }))
      })
    }
  },
  54247: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      PlayerProfileAchievements: () => pI,
      default: () => HI
    });
    sI(39347);
    var WI = sI(73),
      QI = sI(39407),
      TI = sI(1468),
      eI = sI(44628),
      gI = sI(44641),
      MI = sI(44637),
      OI = sI(1703),
      lI = sI(44549),
      AI = sI(44556),
      cI = sI(39398),
      zI = sI(1575);

    function JI(II) {
      let {
        player: RI,
        own: sI
      } = II;
      const WI = (0, cI.f)({
        ...(0, cI.b)(RI),
        achAll: !0
      });
      return (0, zI.jsx)(qI, {
        name: RI.name,
        state: WI,
        own: sI
      })
    }

    function qI(II) {
      let {
        name: RI,
        state: sI,
        own: WI = null
      } = II;
      const {
        t: QI
      } = (0, TI.H)(), gI = (0, lI.c)(), OI = "loaded" === sI.status ? sI.response : null, cI = (0, MI.f)(OI, WI), {
        snapshot: JI
      } = cI, qI = {
        claims: cI.claims,
        saveShowcase: cI.saveShowcase,
        rarities: gI,
        friends: null
      };
      return (0, zI.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, zI.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, zI.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: QI("achievements:playerAchievements", {
              name: RI
            })
          }), JI && (0, zI.jsx)(eI.b, {
            level: JI.level
          })]
        }), "loading" === sI.status && (0, zI.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === sI.status || OI && !JI) && (0, zI.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: QI("achievements:loadFailed")
        }), JI && (0, zI.jsx)(AI.c, {
          snapshot: JI,
          context: qI
        })]
      })
    }
    var XI = sI(44587),
      wI = sI(39356),
      EI = sI(39373),
      kI = sI(39401),
      bI = sI(1829),
      xI = sI(44571);

    function SI(II) {
      let {
        claim: RI,
        onClaim: sI
      } = II;
      const {
        t: WI,
        selectedLanguage: QI
      } = (0, TI.H)(), eI = QI.code, gI = (0, xI.j)(RI.keys.join()), MI = RI.keys.length, OI = MI > 0, lI = (0, EI.K)(WI, eI, RI.xp);
      let AI = null;
      if (RI.inGames > 0) {
        const II = {
          count: RI.inGames.toLocaleString(eI)
        };
        AI = null === RI.inGameScope ? WI(OI ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", II) : WI(OI ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...II,
          game: (0, EI.t)(WI, RI.inGameScope)
        })
      }
      return (0, zI.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [MI > 0 && (0, zI.jsx)(bI.s, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: gI.claiming,
          onClick: () => {
            gI.send((() => sI(RI.keys)))
          },
          children: [1 === MI ? WI("achievements:profileClaimOne") : WI("achievements:profileClaimMany", {
            count: MI.toLocaleString(eI)
          }), ...null === lI ? [] : [lI]].join(" \xb7 ")
        }), gI.failed && (0, zI.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: WI("achievements:claimFailed")
        }), null !== AI && (0, zI.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: AI
        })]
      })
    }

    function HI(II) {
      let {
        player: RI,
        isOwnProfile: sI
      } = II;
      const WI = (0, cI.f)((0, cI.b)(RI));
      return (0, zI.jsx)(pI, {
        state: WI,
        isOwnProfile: sI,
        onClaim: gI.e,
        onSeeAll: () => {
          ! function(II, RI) {
            OI.NotificationProvider.showCustomPopup({
              body: (0, zI.jsx)(JI, {
                player: II,
                own: RI
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(RI, sI ? MI.d : null)
        }
      })
    }

    function pI(II) {
      var RI;
      let {
        state: sI,
        isOwnProfile: WI,
        onClaim: QI,
        onSeeAll: eI
      } = II;
      const {
        t: gI
      } = (0, TI.H)(), MI = "loaded" === sI.status ? sI.response.achView : void 0;
      if (null === MI || MI && !(0, kI.n)(MI, WI)) return null;
      const OI = "loaded" === sI.status && WI ? sI.response.achOwnClaimable : null;
      return (0, zI.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, zI.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: gI("achievements:tab")
        }), "loading" === sI.status && (0, zI.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === sI.status && (0, zI.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gI("achievements:loadFailed")
        }), MI && ((null !== (RI = MI.achXp) && void 0 !== RI ? RI : 0) > 0 || (0, kI.j)(MI) ? (0, zI.jsx)(vI, {
          view: MI,
          isOwnProfile: WI,
          claim: OI && (0, kI.d)(OI),
          onClaim: QI,
          onSeeAll: eI
        }) : (0, zI.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gI("achievements:noRecordYet")
        }))]
      })
    }

    function vI(II) {
      var RI;
      let {
        view: sI,
        isOwnProfile: gI,
        claim: MI,
        onClaim: OI,
        onSeeAll: lI
      } = II;
      const {
        t: AI,
        selectedLanguage: cI
      } = (0, TI.H)(), [JI, qI] = (0, WI.useState)(!1), bI = (0, wI.f)(sI.achShowcase), xI = (0, kI.g)(sI), HI = (0, kI.f)(xI.length), pI = (0, kI.b)(sI);
      return (0, zI.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [QI.d && (0, zI.jsx)(eI.b, {
          level: (0, QI.k)(null !== (RI = sI.achXp) && void 0 !== RI ? RI : 0),
          totalXp: gI ? sI.achXp : void 0
        }), MI && (0, zI.jsx)(SI, {
          claim: MI,
          onClaim: OI
        }), (bI.length > 0 || gI) && (0, zI.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, zI.jsx)(wI.b, {
            showcase: bI,
            showsEmptySlots: gI
          }), gI && 0 === bI.length && (0, zI.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: AI("achievements:showcaseHint")
          })]
        }), xI.length > 0 && (0, zI.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (JI ? xI : xI.slice(0, HI)).map((II => (0, zI.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, zI.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, EI.t)(AI, II.achScope)
            }), (0, zI.jsx)(XI.e, {
              value: II.achUnlocked,
              target: II.achTotal,
              compact: !0
            })]
          }, II.achScope)))
        }), HI < xI.length && (0, zI.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": JI,
          onClick: () => {
            qI(!JI)
          },
          children: JI ? AI("achievements:showLess") : AI("achievements:moreGames", {
            count: (xI.length - HI).toLocaleString(cI.code)
          })
        }), pI.length > 0 && (0, zI.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, zI.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: AI("achievements:latest")
          }), pI.map(((II, RI) => {
            var sI;
            return (0, zI.jsx)(wI.d, {
              unlock: II
            }, null !== (sI = II.achKey) && void 0 !== sI ? sI : `secret${RI}`)
          }))]
        }), (0, zI.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: lI,
          children: AI("achievements:seeAll")
        })]
      })
    }
  },
  39401: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      d: () => MI,
      f: () => AI,
      g: () => OI,
      j: () => eI,
      n: () => gI
    });
    var WI = sI(39369),
      QI = sI(39360),
      TI = sI(39371);

    function eI(II) {
      return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
    }

    function gI(II, RI) {
      var sI;
      return RI || (null !== (sI = II.achXp) && void 0 !== sI ? sI : 0) > 0 || eI(II)
    }

    function MI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.i;
      const sI = [],
        eI = [];
      let gI = 0;
      for (const WI of II) {
        const II = RI.getDefinition(WI);
        II && (RI.isClaimableIn(WI, []) ? (sI.push(WI), gI += (0, QI.Z)(II)) : eI.push((0, TI.m)(WI).scope))
      }
      if (0 === sI.length && 0 === eI.length) return null;
      const MI = new Set(eI);
      return {
        keys: sI,
        xp: gI,
        inGames: eI.length,
        inGameScope: 1 === MI.size ? [...MI][0] : null
      }
    }

    function OI(II) {
      return II.achSets.filter((II => II.achScope !== QI.ab && II.achUnlocked > 0)).sort(((II, RI) => RI.achUnlocked - II.achUnlocked || RI.achUnlocked / RI.achTotal - II.achUnlocked / II.achTotal))
    }
    const lI = 4;

    function AI(II) {
      return II > lI + 1 ? lI : II
    }

    function cI(II) {
      return II.achRecent.filter((RI => null === RI.achKey || !II.achShowcase.includes(RI.achKey)))
    }
  },
  10886: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      d: () => MI
    });
    var WI = sI(30),
      QI = sI(1686),
      TI = sI(117);
    const eI = {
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
      return (0, TI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const MI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, RI) {
        var sI;
        if (!this.deps.enabled()) return;
        const WI = eI[II],
          QI = null !== RI && void 0 !== RI ? RI : WI.pattern;
        if (null === QI) return void console.warn("No vibration pattern for", II);
        const TI = this.deps.now();
        TI - this.lastAnyAt < 40 && WI.priority < this.playingPriority || TI - (null !== (sI = this.lastAt.get(II)) && void 0 !== sI ? sI : -1 / 0) < WI.minGapMs || TI < this.playingUntil && WI.priority < this.playingPriority || (this.lastAt.set(II, TI), this.lastAnyAt = TI, this.playingUntil = TI + QI.reduce(((II, RI) => II + RI), 0), this.playingPriority = WI.priority, this.deps.vibrate(QI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => gI() && WI.b.get("isTouchScreen") && WI.b.get("clientEscMenuOptions").vibration && !(0, QI.e)()
    })
  },
  36703: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = 10
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);