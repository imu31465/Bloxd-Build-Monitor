export const id = 249;
export const ids = [249];
export const modules = {
  12636: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => SD,
      h: () => hD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(12639),
      dD = FD(4316),
      uD = FD(4323);
    const pD = new Map([
      [uD.W, () => FD.e(348).then((() => FD(44235))).then((DD => DD.default))]
    ]);
    async function zD(DD) {
      const JD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pD).get(DD);
      return JD ? JD().catch((JD => (console.error(`Failed to load achievement art for ${DD}`, JD), null))) : null
    }
    var jD = FD(1788),
      tD = FD(2374),
      eD = FD(1349);
    const yD = new Map;

    function hD(DD) {
      return zD(DD).then((JD => {
        if (null !== JD) {
          yD.set(DD, JD);
          for (const DD of Object.values(JD))(0, tD.f)(DD)
        }
      }))
    }

    function rD(DD) {
      var JD;
      const [FD, sD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        if (null === DD || yD.has(DD) || ! function(DD) {
            return pD.has(DD)
          }(DD)) return;
        let JD = !0;
        return zD(DD).then((FD => {
          null !== FD && (yD.set(DD, FD), JD && sD({
            scope: DD,
            art: FD
          }))
        })), () => {
          JD = !1
        }
      }), [DD]), null === DD ? null : (null === FD || void 0 === FD ? void 0 : FD.scope) === DD ? FD.art : null !== (JD = yD.get(DD)) && void 0 !== JD ? JD : null
    }
    const GD = 128;
    let BD = 0;

    function LD(DD) {
      let {
        src: JD,
        silhouette: FD
      } = DD;
      const [sD] = (0, kD.useState)((() => BD++)), [UD, xD] = (0, kD.useState)(!1);
      if (UD) return null;
      const dD = `AchievementArtOutline${sD}${FD?"Silhouette":""}`;
      return (0, eD.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, eD.jsxs)("filter", {
          id: dD,
          colorInterpolationFilters: "sRGB",
          children: [(0, eD.jsx)("feComponentTransfer", {
            in: FD ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, eD.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, eD.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), FD ? (0, eD.jsxs)(eD.Fragment, {
            children: [(0, eD.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, eD.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, eD.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, eD.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, eD.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, dD), (0, eD.jsx)("image", {
          href: JD,
          width: GD,
          height: GD,
          filter: `url(#${dD})`,
          onError: () => {
            xD(!0)
          }
        })]
      })
    }
    const SD = (0, kD.memo)((function(DD) {
      let {
        scope: JD,
        id: FD,
        locked: kD,
        hidden: sD = !1,
        lockBadge: uD = !0,
        className: pD
      } = DD;
      const zD = rD(sD ? null : JD),
        tD = zD && Object.hasOwn(zD, FD) ? zD[FD] : null,
        yD = sD ? null : function(DD, JD) {
          var FD, kD;
          return null !== (FD = null === (kD = xD.f.getDefinition((0, dD.f)(DD, JD))) || void 0 === kD ? void 0 : kD.category) && void 0 !== FD ? FD : null
        }(JD, FD);
      return (0, eD.jsxs)("span", {
        className: UD()("AchievementIcon", yD && `AchievementTile-${yD}`, pD, {
          AchievementIconLocked: kD
        }),
        "aria-hidden": "true",
        children: [(0, eD.jsxs)("span", {
          className: "AchievementIconFace",
          children: [sD && (0, eD.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== tD && (0, eD.jsx)(LD, {
            src: tD,
            silhouette: kD
          }, tD)]
        }), kD && uD && (0, eD.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, eD.jsx)(jD.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41669: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => nD,
      E: () => hD,
      I: () => pD,
      M: () => tD,
      Q: () => eD,
      S: () => jD,
      W: () => ID,
      c: () => SD,
      f: () => fD,
      g: () => uD,
      k: () => GD,
      l: () => yD,
      n: () => qD,
      q: () => BD,
      t: () => LD,
      u: () => xD,
      x: () => rD
    });
    var kD = FD(4323),
      sD = FD(4316),
      UD = FD(4941);

    function xD(DD, JD) {
      return DD(`achievements:set_${JD}`)
    }
    const dD = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function uD(DD, JD, FD) {
      let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const UD = DD(dD[JD], {
        game: xD(DD, FD),
        minutes: kD.o
      });
      return null === sD ? UD : DD("achievements:countsInWithMaxPerMinute", {
        where: UD,
        max: sD
      })
    }

    function pD(DD, JD, FD, UD) {
      const dD = UD.filter((DD => {
        var JD;
        return (null === (JD = (0, sD.j)(DD)) || void 0 === JD ? void 0 : JD.scope) === FD
      })).length;
      if (FD === kD.W) return 1 === dD ? DD("achievements:toastBackfillAccountOne") : DD("achievements:toastBackfillAccountMany", {
        count: dD.toLocaleString(JD)
      });
      const uD = xD(DD, FD);
      return 1 === dD ? DD("achievements:toastBackfillOne", {
        game: uD
      }) : DD("achievements:toastBackfillMany", {
        count: dD.toLocaleString(JD),
        game: uD
      })
    }

    function zD(DD, JD, FD) {
      const kD = FD.amount.toLocaleString(JD);
      return 1 === FD.amount ? DD(`achievements:reward_${FD.currency}_one`, {
        count: kD
      }) : DD(`achievements:reward_${FD.currency}_many`, {
        count: kD
      })
    }

    function jD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return FD <= 0 || null === (0, UD.c)(kD) ? null : DD("achievements:seasonPassXp", {
        xp: FD.toLocaleString(JD)
      })
    }

    function tD(DD, JD, FD, kD) {
      const sD = jD(DD, JD, FD),
        UD = null === sD ? [] : [sD];
      for (const xD of kD) UD.push(zD(DD, JD, xD));
      return UD
    }

    function eD(DD, JD, FD, kD, sD) {
      const UD = tD(DD, JD, FD, kD);
      if (0 === UD.length) return null;
      const dD = 1 === UD.length ? UD[0] : DD("achievements:claimAnd", {
        first: UD.slice(0, -1).join(", "),
        last: UD.at(-1)
      });
      return null === sD ? dD : DD("achievements:toastClaimIn", {
        what: dD,
        game: xD(DD, sD)
      })
    }

    function yD(DD, JD) {
      return DD(`achievements:difficulty_${JD}`)
    }

    function hD(DD, JD) {
      return JD.hidden ? DD("achievements:secretTitle") : JD.definition.title
    }

    function rD(DD, JD) {
      return DD("achievements:tier", {
        tier: `${JD.index}/${JD.count}`
      })
    }

    function GD(DD, JD) {
      return JD.hidden ? JD.definition.hint ? DD("achievements:secretHint", {
        hint: JD.definition.hint
      }) : "" : JD.definition.description
    }

    function BD(DD, JD) {
      return null !== JD.unlockedAt || JD.hidden || null === JD.progressLimit ? null : DD(`achievements:progressLimit_${JD.progressLimit}`)
    }

    function LD(DD, JD, FD) {
      const kD = DD(`achievements:rarity_${FD.tier}`);
      if (FD.percent > 0 && FD.percent < .1) return DD("achievements:rarityUnderTenth", {
        tier: kD
      });
      const sD = FD.percent < 1 ? 1 : 0;
      return DD("achievements:rarityLine", {
        tier: kD,
        percent: (Math.floor(FD.percent * 10 ** sD) / 10 ** sD).toLocaleString(JD, {
          maximumFractionDigits: sD
        })
      })
    }

    function SD(DD, JD) {
      return new Date(1e3 * JD).toLocaleDateString(DD, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function fD(DD, JD) {
      return new Date(JD).toLocaleDateString(DD, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function nD(DD, JD, FD) {
      return DD(`achievements:timeLeft_${FD.unit}`, {
        count: FD.count.toLocaleString(JD)
      })
    }

    function qD(DD, JD, FD) {
      return DD("achievements:endsIn", {
        time: nD(DD, JD, FD)
      })
    }

    function ID(DD, JD, FD) {
      return DD("achievements:levelProgress", {
        value: FD.xpIntoLevel.toLocaleString(JD),
        target: FD.xpForNextLevel.toLocaleString(JD),
        next: (FD.level + 1).toLocaleString(JD)
      })
    }
  },
  41656: (DD, JD, FD) => {
    const kD = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, FD(1447).e)(kD)
  },
  41681: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => fD,
      h: () => hD,
      i: () => nD
    });
    var kD = FD(66),
      sD = FD(2149),
      UD = FD.n(sD),
      xD = FD(708),
      dD = FD(723),
      uD = FD(2522),
      pD = FD(1927),
      zD = FD(2165),
      jD = FD(2160),
      tD = FD(1385);
    const eD = new(UD())({
        ttl: 6e4,
        max: 100
      }),
      yD = new Set;

    function hD() {
      eD.clear();
      for (const DD of yD) DD()
    }

    function rD(DD) {
      var JD, FD, kD;
      return `${null!==(JD=DD.playerUrlId)&&void 0!==JD?JD:""}|${null!==(FD=DD.playerLowerCaseName)&&void 0!==FD?FD:""}|${null!==(kD=DD.achScope)&&void 0!==kD?kD:""}|${!0===DD.achAll}`
    }
    const GD = new Set([420, 435]),
      BD = new WeakSet;
    const LD = 1500;

    function SD(DD, JD) {
      const FD = rD(JD),
        kD = eD.get(FD);
      if ((null === kD || void 0 === kD ? void 0 : kD.userContext) === DD) return kD.response;
      const sD = async function(DD, JD) {
        try {
          return await DD()
        } catch (kD) {
          var FD;
          if (!(kD instanceof xD.c) || 429 !== kD.httpCode) throw kD;
          if (await (0, dD.I)((0, zD.e)(Math.max(LD, null !== (FD = kD.retryAfterMs) && void 0 !== FD ? FD : 0))), !JD()) throw BD.add(kD), kD;
          return DD()
        }
      }((() => pD.b.makeSocialApiRequest("/social/get-player-achievements", DD, JD)), (() => {
        var DD;
        return (null === (DD = eD.get(FD)) || void 0 === DD ? void 0 : DD.response) === sD
      })).then((DD => function(DD) {
        var JD, FD;
        return null === DD.achView ? DD : {
          ...DD,
          achReleasedScopes: null !== (JD = DD.achReleasedScopes) && void 0 !== JD ? JD : [],
          achOwnAll: null !== (FD = DD.achOwnAll) && void 0 !== FD ? FD : null
        }
      }(DD)));
      return eD.set(FD, {
        userContext: DD,
        response: sD
      }), sD.catch((DD => {
        var JD;
        ! function(DD) {
          DD instanceof xD.c && GD.has(DD.httpCode) || DD instanceof Error && BD.has(DD) || (0, uD.reportClientError)("uncaught", DD, `achievements_${(0,jD.j)(DD)}`)
        }(DD), (null === (JD = eD.get(FD)) || void 0 === JD ? void 0 : JD.response) === sD && eD.delete(FD)
      })), sD
    }

    function fD(DD) {
      return DD.urlId ? {
        playerUrlId: DD.urlId
      } : {
        playerLowerCaseName: DD.name.toLowerCase()
      }
    }

    function nD(DD) {
      const {
        userContext: JD,
        isUserContextUpdating: FD
      } = (0, tD.b)(), sD = null === DD || void 0 === DD ? void 0 : DD.playerUrlId, UD = null === DD || void 0 === DD ? void 0 : DD.playerLowerCaseName, xD = null === DD || void 0 === DD ? void 0 : DD.achScope, dD = null === DD || void 0 === DD ? void 0 : DD.achAll, uD = DD && rD(DD), [pD, zD] = (0, kD.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [jD, eD] = (0, kD.useState)(0);
      return (0, kD.useEffect)((() => {
        const DD = () => {
          eD((DD => DD + 1))
        };
        return yD.add(DD), () => {
          yD.delete(DD)
        }
      }), []), (0, kD.useEffect)((() => {
        if (null === uD || FD) return;
        let DD = !0;
        return zD((DD => DD.key === uD && DD.userContext === JD && "loaded" === DD.state.status ? DD : {
          key: uD,
          userContext: JD,
          state: {
            status: "loading"
          }
        })), SD(JD, {
          playerUrlId: sD,
          playerLowerCaseName: UD,
          achScope: xD,
          achAll: dD
        }).then((FD => {
          DD && zD({
            key: uD,
            userContext: JD,
            state: {
              status: "loaded",
              response: FD
            }
          })
        })).catch((FD => {
          console.error("Failed to load player achievements", FD), DD && zD({
            key: uD,
            userContext: JD,
            state: {
              status: "failed"
            }
          })
        })), () => {
          DD = !1
        }
      }), [uD, FD, JD, jD]), pD.key === uD ? pD.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);