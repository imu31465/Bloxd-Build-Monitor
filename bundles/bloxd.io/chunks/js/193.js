export const id = 193;
export const ids = [193, 259];
export const modules = {
  40213: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => TN,
      i: () => LN,
      k: () => jN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(4177),
      uN = eN(40229),
      KN = eN(40249),
      HN = eN(1441),
      FN = eN(40221),
      fN = eN(40242),
      rN = eN(1521);

    function dN(NN) {
      let {
        achievementKey: nN,
        unlockedAt: eN
      } = NN;
      const {
        t: tN,
        selectedLanguage: ON
      } = (0, HN.D)(), KN = (0, VN.l)(nN), dN = uN.c.getDefinition(nN);
      if (!KN || !dN) return null;
      const LN = null === eN ? dN.title : `${dN.title}\n${tN("achievements:unlockedOn",{date:(0,fN.d)(ON.code,eN)})}`;
      return (0, rN.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: LN,
        children: (0, rN.jsx)(FN.d, {
          scope: KN.scope,
          id: KN.name,
          locked: !1
        })
      })
    }

    function LN(NN) {
      var nN;
      let {
        unlock: eN,
        onPick: tN
      } = NN;
      const {
        t: ON
      } = (0, HN.D)(), VN = null === eN.achKey ? null : uN.c.getDefinition(eN.achKey);
      if (null !== eN.achKey && !VN) return null;
      const KN = null !== eN.achKey ? (0, rN.jsx)(dN, {
        achievementKey: eN.achKey,
        unlockedAt: eN.achUnlockedAt
      }) : (0, rN.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ON("achievements:secretTitle"),
        children: (0, rN.jsx)(BN, {
          scope: eN.achScope
        })
      });
      return tN ? (0, rN.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (nN = null === VN || void 0 === VN ? void 0 : VN.title) && void 0 !== nN ? nN : ON("achievements:secretTitle"),
        onClick: tN,
        children: KN
      }) : KN
    }

    function BN(NN) {
      let {
        scope: nN
      } = NN;
      return (0, rN.jsx)(FN.d, {
        scope: nN,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function jN(NN) {
      return uN.c.getKnownKeys(NN)
    }

    function TN(NN) {
      let {
        showcase: nN,
        compact: eN = !1,
        showsEmptySlots: tN = !1,
        onPick: VN
      } = NN;
      const HN = jN(nN);
      return (0, rN.jsx)("div", {
        className: ON()("AchievementShowcaseBanner", {
          Compact: eN
        }),
        children: Array.from({
          length: tN ? KN.h : HN.length
        }, ((NN, nN) => {
          const tN = nN < HN.length ? HN[nN] : null,
            KN = null === tN ? null : uN.c.getDefinition(tN),
            FN = (0, rN.jsxs)(rN.Fragment, {
              children: [null !== tN && (0, rN.jsx)(dN, {
                achievementKey: tN,
                unlockedAt: null
              }), !eN && KN && (0, rN.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: KN.title
              })]
            });
          return VN && null !== tN && KN ? (0, rN.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": KN.title,
            onClick: () => {
              VN(tN)
            },
            children: FN
          }, tN) : (0, rN.jsx)("div", {
            className: ON()("AchievementShowcaseSlot", {
              Empty: null === KN
            }),
            children: FN
          }, null !== tN && void 0 !== tN ? tN : `empty${nN}`)
        }))
      })
    }
  },
  55650: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      PlayerProfileAchievements: () => wN,
      default: () => iN
    });
    eN(40208);
    var tN = eN(77),
      ON = eN(40266),
      VN = eN(1441),
      uN = eN(45745),
      KN = eN(45753),
      HN = eN(45750),
      FN = eN(1666),
      fN = eN(45674),
      rN = eN(45677),
      dN = eN(40255),
      LN = eN(1521);

    function BN(NN) {
      let {
        player: nN,
        own: eN,
        openOnKey: tN
      } = NN;
      const ON = (0, dN.l)({
        ...(0, dN.e)(nN),
        achAll: !0
      });
      return (0, LN.jsx)(jN, {
        name: nN.name,
        state: ON,
        own: eN,
        openOnKey: tN
      })
    }

    function jN(NN) {
      let {
        name: nN,
        state: eN,
        own: tN = null,
        openOnKey: ON = null
      } = NN;
      const {
        t: KN
      } = (0, VN.D)(), FN = (0, fN.d)(), dN = "loaded" === eN.status ? eN.response : null, BN = (0, HN.e)(dN, tN), {
        snapshot: jN
      } = BN, TN = {
        claims: BN.claims,
        saveShowcase: BN.saveShowcase,
        rarities: FN,
        friends: null
      };
      return (0, LN.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, LN.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, LN.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: KN("achievements:playerAchievements", {
              name: nN
            })
          }), jN && (0, LN.jsx)(uN.d, {
            level: jN.level
          })]
        }), "loading" === eN.status && (0, LN.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === eN.status || dN && !jN) && (0, LN.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: KN("achievements:loadFailed")
        }), jN && (0, LN.jsx)(rN.d, {
          snapshot: jN,
          context: TN,
          openOnKey: ON
        })]
      })
    }
    var TN = eN(45717),
      hN = eN(40213),
      RN = eN(40242),
      XN = eN(40259),
      YN = eN(1797),
      gN = eN(45691);

    function JN(NN) {
      let {
        claim: nN,
        onClaim: eN
      } = NN;
      const {
        t: tN,
        selectedLanguage: ON
      } = (0, VN.D)(), uN = ON.code, KN = (0, gN.l)(nN.keys.join()), HN = nN.keys.length, FN = HN > 0, fN = (0, RN.S)(tN, uN, nN.xp);
      let rN = null;
      if (nN.inGames > 0) {
        const NN = {
          count: nN.inGames.toLocaleString(uN)
        };
        rN = null === nN.inGameScope ? tN(FN ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", NN) : tN(FN ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...NN,
          game: (0, RN.w)(tN, nN.inGameScope)
        })
      }
      return (0, LN.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [HN > 0 && (0, LN.jsx)(YN.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: KN.claiming,
          onClick: () => {
            KN.send((() => eN(nN.keys)))
          },
          children: [1 === HN ? tN("achievements:profileClaimOne") : tN("achievements:profileClaimMany", {
            count: HN.toLocaleString(uN)
          }), ...null === fN ? [] : [fN]].join(" \xb7 ")
        }), KN.failed && (0, LN.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: tN("achievements:claimFailed")
        }), null !== rN && (0, LN.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: rN
        })]
      })
    }

    function iN(NN) {
      let {
        player: nN,
        isOwnProfile: eN
      } = NN;
      const tN = (0, dN.l)((0, dN.e)(nN));
      return (0, LN.jsx)(wN, {
        state: tN,
        isOwnProfile: eN,
        onClaim: KN.d,
        onSeeAll: NN => {
          ! function(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            FN.NotificationProvider.showCustomPopup({
              body: (0, LN.jsx)(BN, {
                player: NN,
                own: nN,
                openOnKey: eN
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(nN, eN ? HN.b : null, NN)
        }
      })
    }

    function wN(NN) {
      var nN;
      let {
        state: eN,
        isOwnProfile: tN,
        onClaim: ON,
        onSeeAll: uN
      } = NN;
      const {
        t: KN
      } = (0, VN.D)(), HN = "loaded" === eN.status ? eN.response.achView : void 0;
      if (null === HN || HN && !(0, XN.p)(HN, tN)) return null;
      const FN = "loaded" === eN.status && tN ? eN.response.achOwnClaimable : null;
      return (0, LN.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, LN.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: KN("achievements:tab")
        }), "loading" === eN.status && (0, LN.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === eN.status && (0, LN.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: KN("achievements:loadFailed")
        }), HN && ((null !== (nN = HN.achXp) && void 0 !== nN ? nN : 0) > 0 || (0, XN.m)(HN) ? (0, LN.jsx)(ZN, {
          view: HN,
          isOwnProfile: tN,
          claim: FN && (0, XN.g)(FN),
          onClaim: ON,
          onSeeAll: uN
        }) : (0, LN.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: KN("achievements:noRecordYet")
        }))]
      })
    }

    function ZN(NN) {
      var nN;
      let {
        view: eN,
        isOwnProfile: KN,
        claim: HN,
        onClaim: FN,
        onSeeAll: fN
      } = NN;
      const {
        t: rN,
        selectedLanguage: dN
      } = (0, VN.D)(), [BN, jN] = (0, tN.useState)(!1), YN = (0, hN.k)(eN.achShowcase), gN = (0, XN.j)(eN), iN = (0, XN.h)(gN.length), wN = (0, XN.e)(eN);
      return (0, LN.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [ON.e && (0, LN.jsx)(uN.d, {
          level: (0, ON.j)(null !== (nN = eN.achXp) && void 0 !== nN ? nN : 0),
          totalXp: KN ? eN.achXp : void 0
        }), HN && (0, LN.jsx)(JN, {
          claim: HN,
          onClaim: FN
        }), (YN.length > 0 || KN) && (0, LN.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, LN.jsx)(hN.e, {
            showcase: YN,
            showsEmptySlots: KN,
            onPick: fN
          }), KN && 0 === YN.length && (0, LN.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: rN("achievements:showcaseHint")
          })]
        }), gN.length > 0 && (0, LN.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (BN ? gN : gN.slice(0, iN)).map((NN => (0, LN.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, LN.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, RN.w)(rN, NN.achScope)
            }), (0, LN.jsx)(TN.d, {
              value: NN.achUnlocked,
              target: NN.achTotal,
              compact: !0
            })]
          }, NN.achScope)))
        }), iN < gN.length && (0, LN.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": BN,
          onClick: () => {
            jN(!BN)
          },
          children: BN ? rN("achievements:showLess") : rN("achievements:moreGames", {
            count: (gN.length - iN).toLocaleString(dN.code)
          })
        }), wN.length > 0 && (0, LN.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, LN.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: rN("achievements:latest")
          }), wN.map(((NN, nN) => {
            var eN;
            return (0, LN.jsx)(hN.i, {
              unlock: NN,
              onPick: () => {
                fN(NN.achKey)
              }
            }, null !== (eN = NN.achKey) && void 0 !== eN ? eN : `secret${nN}`)
          }))]
        }), (0, LN.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            fN(null)
          },
          children: rN("achievements:seeAll")
        })]
      })
    }
  },
  40259: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      g: () => HN,
      h: () => rN,
      j: () => FN,
      m: () => uN,
      p: () => KN
    });
    var tN = eN(40229),
      ON = eN(4183),
      VN = eN(4177);

    function uN(NN) {
      return NN.achRecent.length > 0 || NN.achSets.some((NN => NN.achUnlocked > 0))
    }

    function KN(NN, nN) {
      var eN;
      return nN || (null !== (eN = NN.achXp) && void 0 !== eN ? eN : 0) > 0 || uN(NN)
    }

    function HN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.c;
      const eN = [],
        uN = [];
      let KN = 0;
      for (const tN of NN) {
        const NN = nN.getDefinition(tN);
        NN && (nN.isClaimableIn(tN, []) ? (eN.push(tN), KN += (0, ON.$)(NN)) : uN.push((0, VN.l)(tN).scope))
      }
      if (0 === eN.length && 0 === uN.length) return null;
      const HN = new Set(uN);
      return {
        keys: eN,
        xp: KN,
        inGames: uN.length,
        inGameScope: 1 === HN.size ? [...HN][0] : null
      }
    }

    function FN(NN) {
      return NN.achSets.filter((NN => NN.achScope !== ON.bb && NN.achUnlocked > 0)).sort(((NN, nN) => nN.achUnlocked - NN.achUnlocked || nN.achUnlocked / nN.achTotal - NN.achUnlocked / NN.achTotal))
    }
    const fN = 4;

    function rN(NN) {
      return NN > fN + 1 ? fN : NN
    }

    function dN(NN) {
      return NN.achRecent.filter((nN => null === nN.achKey || !NN.achShowcase.includes(nN.achKey)))
    }
  },
  11707: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      g: () => HN
    });
    var tN = eN(21),
      ON = eN(1650),
      VN = eN(125);
    const uN = {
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

    function KN() {
      return (0, VN.isMobile)() && "function" === typeof navigator.vibrate
    }
    const HN = new class {
      constructor(NN) {
        this.deps = NN, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(NN, nN) {
        var eN;
        if (!this.deps.enabled()) return;
        const tN = uN[NN],
          ON = null !== nN && void 0 !== nN ? nN : tN.pattern;
        if (null === ON) return void console.warn("No vibration pattern for", NN);
        const VN = this.deps.now();
        VN - this.lastAnyAt < 40 && tN.priority < this.playingPriority || VN - (null !== (eN = this.lastAt.get(NN)) && void 0 !== eN ? eN : -1 / 0) < tN.minGapMs || VN < this.playingUntil && tN.priority < this.playingPriority || (this.lastAt.set(NN, VN), this.lastAnyAt = VN, this.playingUntil = VN + ON.reduce(((NN, nN) => NN + nN), 0), this.playingPriority = tN.priority, this.deps.vibrate(ON))
      }
    }({
      vibrate: NN => {
        navigator.vibrate([...NN])
      },
      now: () => performance.now(),
      enabled: () => KN() && tN.d.get("isTouchScreen") && tN.d.get("clientEscMenuOptions").vibration && !(0, ON.c)()
    })
  },
  37522: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = 10
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);