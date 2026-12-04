export const id = 251;
export const ids = [250, 251];
export const modules = {
  39237: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => JF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(39247),
      iF = IF(39251),
      bF = IF(39241);
    const oF = new Map([
      [bF.ab, () => IF.e(341).then((() => IF(53856))).then((FF => FF.default))]
    ]);
    var rF = IF(1625),
      GF = IF(1490);
    const kF = new Map;

    function QF(FF) {
      var cF;
      const [IF, sF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        if (null === FF || kF.has(FF) || ! function(FF) {
            return oF.has(FF)
          }(FF)) return;
        let cF = !0;
        return async function(FF) {
          const cF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF).get(FF);
          return cF ? cF().catch((cF => (console.error(`Failed to load achievement art for ${FF}`, cF), null))) : null
        }(FF).then((IF => {
          null !== IF && (kF.set(FF, IF), cF && sF({
            scope: FF,
            art: IF
          }))
        })), () => {
          cF = !1
        }
      }), [FF]), null === FF ? null : (null === IF || void 0 === IF ? void 0 : IF.scope) === FF ? IF.art : null !== (cF = kF.get(FF)) && void 0 !== cF ? cF : null
    }
    const YF = 128;
    let zF = 0;

    function BF(FF) {
      let {
        src: cF,
        silhouette: IF
      } = FF;
      const [sF] = (0, KF.useState)((() => zF++)), [AF, uF] = (0, KF.useState)(!1);
      if (AF) return null;
      const iF = `AchievementArtOutline${sF}${IF?"Silhouette":""}`;
      return (0, GF.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, GF.jsxs)("filter", {
          id: iF,
          colorInterpolationFilters: "sRGB",
          children: [(0, GF.jsx)("feComponentTransfer", {
            in: IF ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, GF.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, GF.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), IF ? (0, GF.jsxs)(GF.Fragment, {
            children: [(0, GF.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, GF.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, GF.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, GF.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, GF.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, iF), (0, GF.jsx)("image", {
          href: cF,
          width: YF,
          height: YF,
          filter: `url(#${iF})`,
          onError: () => {
            uF(!0)
          }
        })]
      })
    }
    const JF = (0, KF.memo)((function(FF) {
      let {
        scope: cF,
        id: IF,
        locked: KF,
        hidden: sF = !1,
        lockBadge: bF = !0,
        className: oF
      } = FF;
      const kF = QF(sF ? null : cF),
        YF = kF && Object.hasOwn(kF, IF) ? kF[IF] : null,
        zF = sF ? null : function(FF, cF) {
          var IF, KF;
          return null !== (IF = null === (KF = uF.e.getDefinition((0, iF.d)(FF, cF))) || void 0 === KF ? void 0 : KF.category) && void 0 !== IF ? IF : null
        }(cF, IF);
      return (0, GF.jsxs)("span", {
        className: AF()("AchievementIcon", zF && `AchievementTile-${zF}`, oF, {
          AchievementIconLocked: KF
        }),
        "aria-hidden": "true",
        children: [(0, GF.jsxs)("span", {
          className: "AchievementIconFace",
          children: [sF && (0, GF.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== YF && (0, GF.jsx)(BF, {
            src: YF,
            silhouette: KF
          }, YF)]
        }), KF && bF && (0, GF.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, GF.jsx)(rF.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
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
  39222: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      ProfileCardAchievements: () => kF,
      default: () => GF
    });
    IF(39227);
    var KF = IF(39293),
      sF = IF(1393),
      AF = IF(1625),
      uF = IF(39232),
      iF = IF(39262),
      bF = IF(39278),
      oF = IF(39287),
      rF = IF(1490);

    function GF(FF) {
      let {
        player: cF
      } = FF;
      const IF = (0, bF.k)((0, bF.e)(cF));
      return "loaded" === IF.status && null !== IF.response.achView && (0, oF.p)(IF.response.achView, !1) ? (0, rF.jsx)(kF, {
        view: IF.response.achView
      }) : null
    }

    function kF(FF) {
      var cF;
      let {
        view: IF
      } = FF;
      const {
        t: bF,
        selectedLanguage: oF
      } = (0, sF.F)();
      if (!KF.e && 0 === IF.achShowcase.length) return null;
      const GF = (0, KF.l)(null !== (cF = IF.achXp) && void 0 !== cF ? cF : 0);
      return (0, rF.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [KF.e && (0, rF.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, iF.J)(bF, oF.code, GF),
          style: {
            color: (0, KF.h)(GF.level)
          },
          children: [(0, rF.jsx)(AF.b, {
            name: "trophy"
          }), bF("achievements:accountLevel", {
            level: GF.level.toLocaleString(oF.code)
          })]
        }), (0, rF.jsx)(uF.d, {
          showcase: IF.achShowcase,
          compact: !0
        })]
      })
    }
  },
  39262: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => QF,
      D: () => iF,
      F: () => rF,
      G: () => GF,
      H: () => oF,
      J: () => pF,
      c: () => SF,
      d: () => VF,
      g: () => zF,
      j: () => kF,
      l: () => RF,
      o: () => BF,
      s: () => JF,
      t: () => uF,
      x: () => YF,
      z: () => tF
    });
    var KF = IF(1835),
      sF = IF(39251),
      AF = IF(39241);

    function uF(FF, cF) {
      return FF(`achievements:set_${cF}`)
    }

    function iF(FF, cF, IF, KF) {
      const iF = KF.filter((FF => {
        var cF;
        return (null === (cF = (0, sF.l)(FF)) || void 0 === cF ? void 0 : cF.scope) === IF
      })).length;
      if (IF === AF.ab) return 1 === iF ? FF("achievements:toastBackfillAccountOne") : FF("achievements:toastBackfillAccountMany", {
        count: iF.toLocaleString(cF)
      });
      const bF = uF(FF, IF);
      return 1 === iF ? FF("achievements:toastBackfillOne", {
        game: bF
      }) : FF("achievements:toastBackfillMany", {
        count: iF.toLocaleString(cF),
        game: bF
      })
    }

    function bF(FF, cF, IF) {
      const KF = IF.amount.toLocaleString(cF);
      return 1 === IF.amount ? FF(`achievements:reward_${IF.currency}_one`, {
        count: KF
      }) : FF(`achievements:reward_${IF.currency}_many`, {
        count: KF
      })
    }

    function oF(FF, cF, IF) {
      let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return IF <= 0 || null === (0, KF.f)(sF) ? null : FF("achievements:seasonPassXp", {
        xp: IF.toLocaleString(cF)
      })
    }

    function rF(FF, cF, IF, KF) {
      const sF = oF(FF, cF, IF),
        AF = null === sF ? [] : [sF];
      for (const uF of KF) AF.push(bF(FF, cF, uF));
      return AF
    }

    function GF(FF, cF, IF, KF, sF) {
      const AF = rF(FF, cF, IF, KF);
      if (0 === AF.length) return null;
      const iF = 1 === AF.length ? AF[0] : FF("achievements:claimAnd", {
        first: AF.slice(0, -1).join(", "),
        last: AF.at(-1)
      });
      return null === sF ? iF : FF("achievements:toastClaimIn", {
        what: iF,
        game: uF(FF, sF)
      })
    }

    function kF(FF, cF) {
      return FF(`achievements:difficulty_${cF}`)
    }

    function QF(FF, cF) {
      return cF.hidden ? FF("achievements:secretTitle") : cF.definition.title
    }

    function YF(FF, cF) {
      return FF("achievements:tier", {
        tier: `${cF.index}/${cF.count}`
      })
    }

    function zF(FF, cF) {
      return cF.hidden ? cF.definition.hint ? FF("achievements:secretHint", {
        hint: cF.definition.hint
      }) : "" : cF.definition.description
    }

    function BF(FF, cF) {
      return null !== cF.unlockedAt || cF.hidden || null === cF.progressLimit ? null : FF(`achievements:progressLimit_${cF.progressLimit}`)
    }

    function JF(FF, cF, IF) {
      const KF = FF(`achievements:rarity_${IF.tier}`);
      if (IF.percent > 0 && IF.percent < .1) return FF("achievements:rarityUnderTenth", {
        tier: KF
      });
      const sF = IF.percent < 1 ? 1 : 0;
      return FF("achievements:rarityLine", {
        tier: KF,
        percent: (Math.floor(IF.percent * 10 ** sF) / 10 ** sF).toLocaleString(cF, {
          maximumFractionDigits: sF
        })
      })
    }

    function SF(FF, cF) {
      return new Date(1e3 * cF).toLocaleDateString(FF, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function VF(FF, cF) {
      return new Date(cF).toLocaleDateString(FF, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function tF(FF, cF, IF) {
      return FF(`achievements:timeLeft_${IF.unit}`, {
        count: IF.count.toLocaleString(cF)
      })
    }

    function RF(FF, cF, IF) {
      return FF("achievements:endsIn", {
        time: tF(FF, cF, IF)
      })
    }

    function pF(FF, cF, IF) {
      return FF("achievements:levelProgress", {
        value: IF.xpIntoLevel.toLocaleString(cF),
        target: IF.xpForNextLevel.toLocaleString(cF),
        next: (IF.level + 1).toLocaleString(cF)
      })
    }
  },
  39227: (FF, cF, IF) => {
    const KF = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public games only","progressLimit_publicGamesNotCreative":"Public games only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, IF(1393).d)(KF)
  },
  39278: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => JF,
      g: () => QF,
      k: () => SF
    });
    var KF = IF(83),
      sF = IF(1914),
      AF = IF.n(sF),
      uF = IF(727),
      iF = IF(2065),
      bF = IF(1756),
      oF = IF(1923),
      rF = IF(1316);
    const GF = new(AF())({
        ttl: 6e4,
        max: 100
      }),
      kF = new Set;

    function QF() {
      GF.clear();
      for (const FF of kF) FF()
    }

    function YF(FF) {
      var cF, IF, KF;
      return `${null!==(cF=FF.playerUrlId)&&void 0!==cF?cF:""}|${null!==(IF=FF.playerLowerCaseName)&&void 0!==IF?IF:""}|${null!==(KF=FF.achScope)&&void 0!==KF?KF:""}|${!0===FF.achAll}`
    }
    const zF = new Set([420, 435]);

    function BF(FF, cF) {
      const IF = YF(cF),
        KF = GF.get(IF);
      if ((null === KF || void 0 === KF ? void 0 : KF.userContext) === FF) return KF.response;
      const sF = bF.d.makeSocialApiRequest("/social/get-player-achievements", FF, cF).then((FF => function(FF) {
        var cF, IF;
        return null === FF.achView ? FF : {
          ...FF,
          achReleasedScopes: null !== (cF = FF.achReleasedScopes) && void 0 !== cF ? cF : [],
          achOwnAll: null !== (IF = FF.achOwnAll) && void 0 !== IF ? IF : null
        }
      }(FF)));
      return GF.set(IF, {
        userContext: FF,
        response: sF
      }), sF.catch((FF => {
        var cF;
        ! function(FF) {
          FF instanceof uF.d && zF.has(FF.httpCode) || (0, iF.reportClientError)("uncaught", FF, `achievements_${(0,oF.h)(FF)}`)
        }(FF), (null === (cF = GF.get(IF)) || void 0 === cF ? void 0 : cF.response) === sF && GF.delete(IF)
      })), sF
    }

    function JF(FF) {
      return FF.urlId ? {
        playerUrlId: FF.urlId
      } : {
        playerLowerCaseName: FF.name.toLowerCase()
      }
    }

    function SF(FF) {
      const {
        userContext: cF,
        isUserContextUpdating: IF
      } = (0, rF.e)(), sF = null === FF || void 0 === FF ? void 0 : FF.playerUrlId, AF = null === FF || void 0 === FF ? void 0 : FF.playerLowerCaseName, uF = null === FF || void 0 === FF ? void 0 : FF.achScope, iF = null === FF || void 0 === FF ? void 0 : FF.achAll, bF = FF && YF(FF), [oF, GF] = (0, KF.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [QF, zF] = (0, KF.useState)(0);
      return (0, KF.useEffect)((() => {
        const FF = () => {
          zF((FF => FF + 1))
        };
        return kF.add(FF), () => {
          kF.delete(FF)
        }
      }), []), (0, KF.useEffect)((() => {
        if (null === bF || IF) return;
        let FF = !0;
        return GF((FF => FF.key === bF && FF.userContext === cF && "loaded" === FF.state.status ? FF : {
          key: bF,
          userContext: cF,
          state: {
            status: "loading"
          }
        })), BF(cF, {
          playerUrlId: sF,
          playerLowerCaseName: AF,
          achScope: uF,
          achAll: iF
        }).then((IF => {
          FF && GF({
            key: bF,
            userContext: cF,
            state: {
              status: "loaded",
              response: IF
            }
          })
        })).catch((IF => {
          console.error("Failed to load player achievements", IF), FF && GF({
            key: bF,
            userContext: cF,
            state: {
              status: "failed"
            }
          })
        })), () => {
          FF = !1
        }
      }), [bF, IF, cF, QF]), oF.key === bF ? oF.state : {
        status: "loading"
      }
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
  36578: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = 10
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);