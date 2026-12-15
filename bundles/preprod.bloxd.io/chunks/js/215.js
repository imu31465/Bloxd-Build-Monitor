export const id = 215;
export const ids = [215, 293];
export const modules = {
  41665: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => rD,
      i: () => eD,
      l: () => hD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(4316),
      xD = FD(12639),
      dD = FD(41676),
      uD = FD(1447),
      pD = FD(12636),
      zD = FD(41669),
      jD = FD(1349);

    function tD(DD) {
      let {
        achievementKey: JD,
        unlockedAt: FD
      } = DD;
      const {
        t: kD,
        selectedLanguage: sD
      } = (0, uD.I)(), dD = (0, UD.j)(JD), tD = xD.f.getDefinition(JD);
      if (!dD || !tD) return null;
      const eD = null === FD ? tD.title : `${tD.title}\n${kD("achievements:unlockedOn",{date:(0,zD.c)(sD.code,FD)})}`;
      return (0, jD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: eD,
        children: (0, jD.jsx)(pD.d, {
          scope: dD.scope,
          id: dD.name,
          locked: !1
        })
      })
    }

    function eD(DD) {
      var JD;
      let {
        unlock: FD,
        onPick: kD
      } = DD;
      const {
        t: sD
      } = (0, uD.I)(), UD = null === FD.achKey ? null : xD.f.getDefinition(FD.achKey);
      if (null !== FD.achKey && !UD) return null;
      const dD = null !== FD.achKey ? (0, jD.jsx)(tD, {
        achievementKey: FD.achKey,
        unlockedAt: FD.achUnlockedAt
      }) : (0, jD.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: sD("achievements:secretTitle"),
        children: (0, jD.jsx)(yD, {
          scope: FD.achScope
        })
      });
      return kD ? (0, jD.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (JD = null === UD || void 0 === UD ? void 0 : UD.title) && void 0 !== JD ? JD : sD("achievements:secretTitle"),
        onClick: kD,
        children: dD
      }) : dD
    }

    function yD(DD) {
      let {
        scope: JD
      } = DD;
      return (0, jD.jsx)(pD.d, {
        scope: JD,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function hD(DD) {
      return xD.f.getKnownKeys(DD)
    }

    function rD(DD) {
      let {
        showcase: JD,
        compact: FD = !1,
        showsEmptySlots: kD = !1,
        onPick: UD
      } = DD;
      const uD = hD(JD);
      return (0, jD.jsx)("div", {
        className: sD()("AchievementShowcaseBanner", {
          Compact: FD
        }),
        children: Array.from({
          length: kD ? dD.h : uD.length
        }, ((DD, JD) => {
          const kD = JD < uD.length ? uD[JD] : null,
            dD = null === kD ? null : xD.f.getDefinition(kD),
            pD = (0, jD.jsxs)(jD.Fragment, {
              children: [null !== kD && (0, jD.jsx)(tD, {
                achievementKey: kD,
                unlockedAt: null
              }), !FD && dD && (0, jD.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: dD.title
              })]
            });
          return UD && null !== kD && dD ? (0, jD.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": dD.title,
            onClick: () => {
              UD(kD)
            },
            children: pD
          }, kD) : (0, jD.jsx)("div", {
            className: sD()("AchievementShowcaseSlot", {
              Empty: null === dD
            }),
            children: pD
          }, null !== kD && void 0 !== kD ? kD : `empty${JD}`)
        }))
      })
    }
  },
  55369: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD
    });
    var kD = FD(1447),
      sD = FD(1862),
      UD = FD(44632),
      xD = FD(41669),
      dD = FD(1349);

    function uD(DD) {
      let {
        claim: JD,
        onClaim: FD
      } = DD;
      const {
        t: uD,
        selectedLanguage: pD
      } = (0, kD.I)(), zD = pD.code, jD = (0, UD.f)(JD.keys.join()), tD = JD.keys.length, eD = tD > 0, yD = (0, xD.S)(uD, zD, JD.xp);
      let hD = null;
      if (JD.inGames > 0) {
        const DD = {
          count: JD.inGames.toLocaleString(zD)
        };
        hD = null === JD.inGameScope ? uD(eD ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", DD) : uD(eD ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...DD,
          game: (0, xD.u)(uD, JD.inGameScope)
        })
      }
      return (0, dD.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [tD > 0 && (0, dD.jsx)(sD.q, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: jD.claiming,
          onClick: () => {
            jD.send((() => FD(JD.keys)))
          },
          children: [1 === tD ? uD("achievements:profileClaimOne") : uD("achievements:profileClaimMany", {
            count: tD.toLocaleString(zD)
          }), ...null === yD ? [] : [yD]].join(" \xb7 ")
        }), jD.failed && (0, dD.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: uD("achievements:claimFailed")
        }), null !== hD && (0, dD.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: hD
        })]
      })
    }
  },
  41687: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      e: () => uD,
      g: () => jD,
      j: () => pD,
      m: () => xD,
      n: () => dD
    });
    var kD = FD(12639),
      sD = FD(4323),
      UD = FD(4316);

    function xD(DD) {
      return DD.achRecent.length > 0 || DD.achSets.some((DD => DD.achUnlocked > 0))
    }

    function dD(DD, JD) {
      var FD;
      return JD || (null !== (FD = DD.achXp) && void 0 !== FD ? FD : 0) > 0 || xD(DD)
    }

    function uD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.f;
      const FD = [],
        xD = [];
      let dD = 0;
      for (const kD of DD) {
        const DD = JD.getDefinition(kD);
        DD && (JD.isClaimableIn(kD, []) ? (FD.push(kD), dD += (0, sD.Q)(DD)) : xD.push((0, UD.j)(kD).scope))
      }
      if (0 === FD.length && 0 === xD.length) return null;
      const uD = new Set(xD);
      return {
        keys: FD,
        xp: dD,
        inGames: xD.length,
        inGameScope: 1 === uD.size ? [...uD][0] : null
      }
    }

    function pD(DD) {
      return DD.achSets.filter((DD => DD.achScope !== sD.W && DD.achUnlocked > 0)).sort(((DD, JD) => JD.achUnlocked - DD.achUnlocked || JD.achUnlocked / JD.achTotal - DD.achUnlocked / DD.achTotal))
    }
    const zD = 4;

    function jD(DD) {
      return DD > zD + 1 ? zD : DD
    }

    function tD(DD) {
      return DD.achRecent.filter((JD => null === JD.achKey || !DD.achShowcase.includes(JD.achKey)))
    }
  },
  55371: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      LegacyPlayerProfileAchievements: () => qD,
      default: () => nD
    });
    FD(55361), FD(41656);
    var kD = FD(66),
      sD = FD(41696),
      UD = FD(1447),
      xD = FD(44692),
      dD = FD(44710),
      uD = FD(44701),
      pD = (FD(55364), FD(1748)),
      zD = FD(44600),
      jD = FD(45791),
      tD = FD(1558),
      eD = FD(41681),
      yD = FD(1349);

    function hD(DD) {
      let {
        player: JD,
        own: FD,
        openOnKey: kD
      } = DD;
      const sD = (0, eD.i)({
        ...(0, eD.d)(JD),
        achAll: !0
      });
      return (0, yD.jsx)(rD, {
        name: JD.name,
        state: sD,
        own: FD,
        openOnKey: kD
      })
    }

    function rD(DD) {
      let {
        name: JD,
        state: FD,
        own: kD = null,
        openOnKey: sD = null
      } = DD;
      const {
        t: dD
      } = (0, UD.I)(), pD = (0, zD.b)(), eD = "loaded" === FD.status ? FD.response : null, hD = (0, uD.l)(eD, kD), {
        snapshot: rD
      } = hD, GD = {
        claims: hD.claims,
        saveShowcase: hD.saveShowcase,
        rarities: pD,
        friends: null
      };
      return (0, yD.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, yD.jsx)(tD.c, {
          children: dD("achievements:playerAchievements", {
            name: JD
          })
        }), rD && (0, yD.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, yD.jsx)(xD.e, {
            level: rD.level
          })
        }), "loading" === FD.status && (0, yD.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === FD.status || eD && !rD) && (0, yD.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: dD("achievements:loadFailed")
        }), rD && (0, yD.jsx)(jD.d, {
          snapshot: rD,
          context: GD,
          openOnKey: sD
        })]
      })
    }
    var GD = FD(44657),
      BD = FD(41665),
      LD = FD(41669),
      SD = FD(41687),
      fD = FD(55369);

    function nD(DD) {
      let {
        player: JD,
        isOwnProfile: FD
      } = DD;
      const kD = (0, eD.i)((0, eD.d)(JD));
      return (0, yD.jsx)(qD, {
        state: kD,
        isOwnProfile: FD,
        onClaim: dD.c,
        onSeeAll: DD => {
          ! function(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            pD.NotificationProvider.showCustomPopup({
              body: (0, yD.jsx)(hD, {
                player: DD,
                own: JD,
                openOnKey: FD
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(JD, FD ? uD.e : null, DD)
        }
      })
    }

    function qD(DD) {
      var JD;
      let {
        state: FD,
        isOwnProfile: kD,
        onClaim: sD,
        onSeeAll: xD
      } = DD;
      const {
        t: dD
      } = (0, UD.I)(), uD = "loaded" === FD.status ? FD.response.achView : void 0;
      if (null === uD || uD && !(0, SD.n)(uD, kD)) return null;
      const pD = "loaded" === FD.status && kD ? FD.response.achOwnClaimable : null;
      return (0, yD.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, yD.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: dD("achievements:tab")
        }), "loading" === FD.status && (0, yD.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === FD.status && (0, yD.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: dD("achievements:loadFailed")
        }), uD && ((null !== (JD = uD.achXp) && void 0 !== JD ? JD : 0) > 0 || (0, SD.m)(uD) ? (0, yD.jsx)(ID, {
          view: uD,
          isOwnProfile: kD,
          claim: pD && (0, SD.e)(pD),
          onClaim: sD,
          onSeeAll: xD
        }) : (0, yD.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: dD("achievements:noRecordYet")
        }))]
      })
    }

    function ID(DD) {
      var JD;
      let {
        view: FD,
        isOwnProfile: dD,
        claim: uD,
        onClaim: pD,
        onSeeAll: zD
      } = DD;
      const {
        t: jD,
        selectedLanguage: tD
      } = (0, UD.I)(), [eD, hD] = (0, kD.useState)(!1), rD = (0, BD.l)(FD.achShowcase), nD = (0, SD.j)(FD), qD = (0, SD.g)(nD.length), ID = (0, SD.d)(FD);
      return (0, yD.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [sD.c && (0, yD.jsx)(xD.e, {
          level: (0, sD.j)(null !== (JD = FD.achXp) && void 0 !== JD ? JD : 0),
          totalXp: dD ? FD.achXp : void 0
        }), uD && (0, yD.jsx)(fD.b, {
          claim: uD,
          onClaim: pD
        }), (rD.length > 0 || dD) && (0, yD.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, yD.jsx)(BD.e, {
            showcase: rD,
            showsEmptySlots: dD,
            onPick: zD
          }), dD && 0 === rD.length && (0, yD.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: jD("achievements:showcaseHint")
          })]
        }), nD.length > 0 && (0, yD.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (eD ? nD : nD.slice(0, qD)).map((DD => (0, yD.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, yD.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, LD.u)(jD, DD.achScope)
            }), (0, yD.jsx)(GD.c, {
              value: DD.achUnlocked,
              target: DD.achTotal,
              compact: !0
            })]
          }, DD.achScope)))
        }), qD < nD.length && (0, yD.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": eD,
          onClick: () => {
            hD(!eD)
          },
          children: eD ? jD("achievements:showLess") : jD("achievements:moreGames", {
            count: (nD.length - qD).toLocaleString(tD.code)
          })
        }), ID.length > 0 && (0, yD.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, yD.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: jD("achievements:latest")
          }), ID.map(((DD, JD) => {
            var FD;
            return (0, yD.jsx)(BD.i, {
              unlock: DD,
              onPick: () => {
                zD(DD.achKey)
              }
            }, null !== (FD = DD.achKey) && void 0 !== FD ? FD : `secret${JD}`)
          }))]
        }), (0, yD.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            zD(null)
          },
          children: jD("achievements:seeAll")
        })]
      })
    }
  },
  12164: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => uD
    });
    var kD = FD(18),
      sD = FD(1725),
      UD = FD(105);
    const xD = {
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

    function dD() {
      return (0, UD.isMobile)() && "function" === typeof navigator.vibrate
    }
    const uD = new class {
      constructor(DD) {
        this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(DD, JD) {
        var FD;
        if (!this.deps.enabled()) return;
        const kD = xD[DD],
          sD = null !== JD && void 0 !== JD ? JD : kD.pattern;
        if (null === sD) return void console.warn("No vibration pattern for", DD);
        const UD = this.deps.now();
        UD - this.lastAnyAt < 40 && kD.priority < this.playingPriority || UD - (null !== (FD = this.lastAt.get(DD)) && void 0 !== FD ? FD : -1 / 0) < kD.minGapMs || UD < this.playingUntil && kD.priority < this.playingPriority || (this.lastAt.set(DD, UD), this.lastAnyAt = UD, this.playingUntil = UD + sD.reduce(((DD, JD) => DD + JD), 0), this.playingPriority = kD.priority, this.deps.vibrate(sD))
      }
    }({
      vibrate: DD => {
        navigator.vibrate([...DD])
      },
      now: () => performance.now(),
      enabled: () => dD() && kD.e.get("isTouchScreen") && kD.e.get("clientEscMenuOptions").vibration && !(0, sD.h)()
    })
  },
  38950: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = 10
  },
  55364: () => {},
  55361: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);