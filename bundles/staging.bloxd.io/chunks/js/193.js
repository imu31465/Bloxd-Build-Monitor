export const id = 193;
export const ids = [193, 254];
export const modules = {
  39909: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      g: () => vP,
      h: () => zP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(4063),
      SP = RP(39921),
      GP = RP(39937),
      lP = RP(1442),
      wP = RP(39917),
      IP = RP(39930),
      gP = RP(1536);

    function jP(PP) {
      let {
        achievementKey: JP,
        unlockedAt: RP
      } = PP;
      const {
        t: AP,
        selectedLanguage: fP
      } = (0, lP.A)(), GP = (0, sP.i)(JP), jP = SP.g.getDefinition(JP);
      if (!GP || !jP) return null;
      const vP = null === RP ? jP.title : `${jP.title}\n${AP("achievements:unlockedOn",{date:(0,IP.c)(fP.code,RP)})}`;
      return (0, gP.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: vP,
        children: (0, gP.jsx)(wP.b, {
          scope: GP.scope,
          id: GP.name,
          locked: !1
        })
      })
    }

    function vP(PP) {
      var JP;
      let {
        unlock: RP,
        onPick: AP
      } = PP;
      const {
        t: fP
      } = (0, lP.A)(), sP = null === RP.achKey ? null : SP.g.getDefinition(RP.achKey);
      if (null !== RP.achKey && !sP) return null;
      const GP = null !== RP.achKey ? (0, gP.jsx)(jP, {
        achievementKey: RP.achKey,
        unlockedAt: RP.achUnlockedAt
      }) : (0, gP.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: fP("achievements:secretTitle"),
        children: (0, gP.jsx)(yP, {
          scope: RP.achScope
        })
      });
      return AP ? (0, gP.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (JP = null === sP || void 0 === sP ? void 0 : sP.title) && void 0 !== JP ? JP : fP("achievements:secretTitle"),
        onClick: AP,
        children: GP
      }) : GP
    }

    function yP(PP) {
      let {
        scope: JP
      } = PP;
      return (0, gP.jsx)(wP.b, {
        scope: JP,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function zP(PP) {
      return SP.g.getKnownKeys(PP)
    }

    function pP(PP) {
      let {
        showcase: JP,
        compact: RP = !1,
        showsEmptySlots: AP = !1,
        onPick: sP
      } = PP;
      const lP = zP(JP);
      return (0, gP.jsx)("div", {
        className: fP()("AchievementShowcaseBanner", {
          Compact: RP
        }),
        children: Array.from({
          length: AP ? GP.d : lP.length
        }, ((PP, JP) => {
          const AP = JP < lP.length ? lP[JP] : null,
            GP = null === AP ? null : SP.g.getDefinition(AP),
            wP = (0, gP.jsxs)(gP.Fragment, {
              children: [null !== AP && (0, gP.jsx)(jP, {
                achievementKey: AP,
                unlockedAt: null
              }), !RP && GP && (0, gP.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: GP.title
              })]
            });
          return sP && null !== AP && GP ? (0, gP.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": GP.title,
            onClick: () => {
              sP(AP)
            },
            children: wP
          }, AP) : (0, gP.jsx)("div", {
            className: fP()("AchievementShowcaseSlot", {
              Empty: null === GP
            }),
            children: wP
          }, null !== AP && void 0 !== AP ? AP : `empty${JP}`)
        }))
      })
    }
  },
  55571: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      PlayerProfileAchievements: () => hP,
      default: () => TP
    });
    RP(39906);
    var AP = RP(71),
      fP = RP(39953),
      sP = RP(1442),
      SP = RP(45547),
      GP = RP(45555),
      lP = RP(45553),
      wP = RP(1658),
      IP = RP(45476),
      gP = RP(45480),
      jP = RP(39941),
      vP = RP(1536);

    function yP(PP) {
      let {
        player: JP,
        own: RP,
        openOnKey: AP
      } = PP;
      const fP = (0, jP.f)({
        ...(0, jP.b)(JP),
        achAll: !0
      });
      return (0, vP.jsx)(zP, {
        name: JP.name,
        state: fP,
        own: RP,
        openOnKey: AP
      })
    }

    function zP(PP) {
      let {
        name: JP,
        state: RP,
        own: AP = null,
        openOnKey: fP = null
      } = PP;
      const {
        t: GP
      } = (0, sP.A)(), wP = (0, IP.c)(), jP = "loaded" === RP.status ? RP.response : null, yP = (0, lP.h)(jP, AP), {
        snapshot: zP
      } = yP, pP = {
        claims: yP.claims,
        saveShowcase: yP.saveShowcase,
        rarities: wP,
        friends: null
      };
      return (0, vP.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, vP.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, vP.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: GP("achievements:playerAchievements", {
              name: JP
            })
          }), zP && (0, vP.jsx)(SP.d, {
            level: zP.level
          })]
        }), "loading" === RP.status && (0, vP.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === RP.status || jP && !zP) && (0, vP.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: GP("achievements:loadFailed")
        }), zP && (0, vP.jsx)(gP.b, {
          snapshot: zP,
          context: pP,
          openOnKey: fP
        })]
      })
    }
    var pP = RP(45524),
      xP = RP(39909),
      LP = RP(39930),
      HP = RP(39945),
      ZP = RP(1784),
      nP = RP(45495);

    function DP(PP) {
      let {
        claim: JP,
        onClaim: RP
      } = PP;
      const {
        t: AP,
        selectedLanguage: fP
      } = (0, sP.A)(), SP = fP.code, GP = (0, nP.m)(JP.keys.join()), lP = JP.keys.length, wP = lP > 0, IP = (0, LP.P)(AP, SP, JP.xp);
      let gP = null;
      if (JP.inGames > 0) {
        const PP = {
          count: JP.inGames.toLocaleString(SP)
        };
        gP = null === JP.inGameScope ? AP(wP ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", PP) : AP(wP ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...PP,
          game: (0, LP.A)(AP, JP.inGameScope)
        })
      }
      return (0, vP.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [lP > 0 && (0, vP.jsx)(ZP.j, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: GP.claiming,
          onClick: () => {
            GP.send((() => RP(JP.keys)))
          },
          children: [1 === lP ? AP("achievements:profileClaimOne") : AP("achievements:profileClaimMany", {
            count: lP.toLocaleString(SP)
          }), ...null === IP ? [] : [IP]].join(" \xb7 ")
        }), GP.failed && (0, vP.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: AP("achievements:claimFailed")
        }), null !== gP && (0, vP.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: gP
        })]
      })
    }

    function TP(PP) {
      let {
        player: JP,
        isOwnProfile: RP
      } = PP;
      const AP = (0, jP.f)((0, jP.b)(JP));
      return (0, vP.jsx)(hP, {
        state: AP,
        isOwnProfile: RP,
        onClaim: GP.e,
        onSeeAll: PP => {
          ! function(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            wP.NotificationProvider.showCustomPopup({
              body: (0, vP.jsx)(yP, {
                player: PP,
                own: JP,
                openOnKey: RP
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(JP, RP ? lP.d : null, PP)
        }
      })
    }

    function hP(PP) {
      var JP;
      let {
        state: RP,
        isOwnProfile: AP,
        onClaim: fP,
        onSeeAll: SP
      } = PP;
      const {
        t: GP
      } = (0, sP.A)(), lP = "loaded" === RP.status ? RP.response.achView : void 0;
      if (null === lP || lP && !(0, HP.l)(lP, AP)) return null;
      const wP = "loaded" === RP.status && AP ? RP.response.achOwnClaimable : null;
      return (0, vP.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, vP.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: GP("achievements:tab")
        }), "loading" === RP.status && (0, vP.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === RP.status && (0, vP.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: GP("achievements:loadFailed")
        }), lP && ((null !== (JP = lP.achXp) && void 0 !== JP ? JP : 0) > 0 || (0, HP.k)(lP) ? (0, vP.jsx)(aP, {
          view: lP,
          isOwnProfile: AP,
          claim: wP && (0, HP.e)(wP),
          onClaim: fP,
          onSeeAll: SP
        }) : (0, vP.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: GP("achievements:noRecordYet")
        }))]
      })
    }

    function aP(PP) {
      var JP;
      let {
        view: RP,
        isOwnProfile: GP,
        claim: lP,
        onClaim: wP,
        onSeeAll: IP
      } = PP;
      const {
        t: gP,
        selectedLanguage: jP
      } = (0, sP.A)(), [yP, zP] = (0, AP.useState)(!1), ZP = (0, xP.h)(RP.achShowcase), nP = (0, HP.h)(RP), TP = (0, HP.f)(nP.length), hP = (0, HP.c)(RP);
      return (0, vP.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [fP.d && (0, vP.jsx)(SP.d, {
          level: (0, fP.l)(null !== (JP = RP.achXp) && void 0 !== JP ? JP : 0),
          totalXp: GP ? RP.achXp : void 0
        }), lP && (0, vP.jsx)(DP, {
          claim: lP,
          onClaim: wP
        }), (ZP.length > 0 || GP) && (0, vP.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, vP.jsx)(xP.e, {
            showcase: ZP,
            showsEmptySlots: GP,
            onPick: IP
          }), GP && 0 === ZP.length && (0, vP.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: gP("achievements:showcaseHint")
          })]
        }), nP.length > 0 && (0, vP.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (yP ? nP : nP.slice(0, TP)).map((PP => (0, vP.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, vP.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, LP.A)(gP, PP.achScope)
            }), (0, vP.jsx)(pP.b, {
              value: PP.achUnlocked,
              target: PP.achTotal,
              compact: !0
            })]
          }, PP.achScope)))
        }), TP < nP.length && (0, vP.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": yP,
          onClick: () => {
            zP(!yP)
          },
          children: yP ? gP("achievements:showLess") : gP("achievements:moreGames", {
            count: (nP.length - TP).toLocaleString(jP.code)
          })
        }), hP.length > 0 && (0, vP.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, vP.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: gP("achievements:latest")
          }), hP.map(((PP, JP) => {
            var RP;
            return (0, vP.jsx)(xP.g, {
              unlock: PP,
              onPick: () => {
                IP(PP.achKey)
              }
            }, null !== (RP = PP.achKey) && void 0 !== RP ? RP : `secret${JP}`)
          }))]
        }), (0, vP.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            IP(null)
          },
          children: gP("achievements:seeAll")
        })]
      })
    }
  },
  39945: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => jP,
      e: () => lP,
      f: () => gP,
      h: () => wP,
      k: () => SP,
      l: () => GP
    });
    var AP = RP(39921),
      fP = RP(4067),
      sP = RP(4063);

    function SP(PP) {
      return PP.achRecent.length > 0 || PP.achSets.some((PP => PP.achUnlocked > 0))
    }

    function GP(PP, JP) {
      var RP;
      return JP || (null !== (RP = PP.achXp) && void 0 !== RP ? RP : 0) > 0 || SP(PP)
    }

    function lP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.g;
      const RP = [],
        SP = [];
      let GP = 0;
      for (const AP of PP) {
        const PP = JP.getDefinition(AP);
        PP && (JP.isClaimableIn(AP, []) ? (RP.push(AP), GP += (0, fP.hb)(PP)) : SP.push((0, sP.i)(AP).scope))
      }
      if (0 === RP.length && 0 === SP.length) return null;
      const lP = new Set(SP);
      return {
        keys: RP,
        xp: GP,
        inGames: SP.length,
        inGameScope: 1 === lP.size ? [...lP][0] : null
      }
    }

    function wP(PP) {
      return PP.achSets.filter((PP => PP.achScope !== fP.nb && PP.achUnlocked > 0)).sort(((PP, JP) => JP.achUnlocked - PP.achUnlocked || JP.achUnlocked / JP.achTotal - PP.achUnlocked / PP.achTotal))
    }
    const IP = 4;

    function gP(PP) {
      return PP > IP + 1 ? IP : PP
    }

    function jP(PP) {
      return PP.achRecent.filter((JP => null === JP.achKey || !PP.achShowcase.includes(JP.achKey)))
    }
  },
  11235: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      h: () => lP
    });
    var AP = RP(16),
      fP = RP(1637),
      sP = RP(115);
    const SP = {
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

    function GP() {
      return (0, sP.isMobile)() && "function" === typeof navigator.vibrate
    }
    const lP = new class {
      constructor(PP) {
        this.deps = PP, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(PP, JP) {
        var RP;
        if (!this.deps.enabled()) return;
        const AP = SP[PP],
          fP = null !== JP && void 0 !== JP ? JP : AP.pattern;
        if (null === fP) return void console.warn("No vibration pattern for", PP);
        const sP = this.deps.now();
        sP - this.lastAnyAt < 40 && AP.priority < this.playingPriority || sP - (null !== (RP = this.lastAt.get(PP)) && void 0 !== RP ? RP : -1 / 0) < AP.minGapMs || sP < this.playingUntil && AP.priority < this.playingPriority || (this.lastAt.set(PP, sP), this.lastAnyAt = sP, this.playingUntil = sP + fP.reduce(((PP, JP) => PP + JP), 0), this.playingPriority = AP.priority, this.deps.vibrate(fP))
      }
    }({
      vibrate: PP => {
        navigator.vibrate([...PP])
      },
      now: () => performance.now(),
      enabled: () => GP() && AP.e.get("isTouchScreen") && AP.e.get("clientEscMenuOptions").vibration && !(0, fP.d)()
    })
  },
  37218: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = 10
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);