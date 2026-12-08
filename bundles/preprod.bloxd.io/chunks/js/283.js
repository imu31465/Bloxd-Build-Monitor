export const id = 283;
export const ids = [283];
export const modules = {
  39917: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => xP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(39921),
      GP = RP(4063),
      lP = RP(4067);
    const wP = new Map([
      [lP.nb, () => RP.e(351).then((() => RP(55260))).then((PP => PP.default))]
    ]);
    var IP = RP(1706),
      gP = RP(1536);
    const jP = new Map;

    function vP(PP) {
      var JP;
      const [RP, fP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (null === PP || jP.has(PP) || ! function(PP) {
            return wP.has(PP)
          }(PP)) return;
        let JP = !0;
        return async function(PP) {
          const JP = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wP).get(PP);
          return JP ? JP().catch((JP => (console.error(`Failed to load achievement art for ${PP}`, JP), null))) : null
        }(PP).then((RP => {
          null !== RP && (jP.set(PP, RP), JP && fP({
            scope: PP,
            art: RP
          }))
        })), () => {
          JP = !1
        }
      }), [PP]), null === PP ? null : (null === RP || void 0 === RP ? void 0 : RP.scope) === PP ? RP.art : null !== (JP = jP.get(PP)) && void 0 !== JP ? JP : null
    }
    const yP = 128;
    let zP = 0;

    function pP(PP) {
      let {
        src: JP,
        silhouette: RP
      } = PP;
      const [fP] = (0, AP.useState)((() => zP++)), [sP, SP] = (0, AP.useState)(!1);
      if (sP) return null;
      const GP = `AchievementArtOutline${fP}${RP?"Silhouette":""}`;
      return (0, gP.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, gP.jsxs)("filter", {
          id: GP,
          colorInterpolationFilters: "sRGB",
          children: [(0, gP.jsx)("feComponentTransfer", {
            in: RP ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, gP.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, gP.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), RP ? (0, gP.jsxs)(gP.Fragment, {
            children: [(0, gP.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, gP.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, gP.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, gP.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, gP.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, GP), (0, gP.jsx)("image", {
          href: JP,
          width: yP,
          height: yP,
          filter: `url(#${GP})`,
          onError: () => {
            SP(!0)
          }
        })]
      })
    }
    const xP = (0, AP.memo)((function(PP) {
      let {
        scope: JP,
        id: RP,
        locked: AP,
        hidden: fP = !1,
        lockBadge: lP = !0,
        className: wP
      } = PP;
      const jP = vP(fP ? null : JP),
        yP = jP && Object.hasOwn(jP, RP) ? jP[RP] : null,
        zP = fP ? null : function(PP, JP) {
          var RP, AP;
          return null !== (RP = null === (AP = SP.g.getDefinition((0, GP.d)(PP, JP))) || void 0 === AP ? void 0 : AP.category) && void 0 !== RP ? RP : null
        }(JP, RP);
      return (0, gP.jsxs)("span", {
        className: sP()("AchievementIcon", zP && `AchievementTile-${zP}`, wP, {
          AchievementIconLocked: AP
        }),
        "aria-hidden": "true",
        children: [(0, gP.jsxs)("span", {
          className: "AchievementIconFace",
          children: [fP && (0, gP.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== yP && (0, gP.jsx)(pP, {
            src: yP,
            silhouette: AP
          }, yP)]
        }), AP && lP && (0, gP.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, gP.jsx)(IP.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  39930: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => SP,
      E: () => pP,
      G: () => DP,
      J: () => zP,
      K: () => wP,
      M: () => jP,
      N: () => vP,
      P: () => gP,
      Q: () => hP,
      c: () => ZP,
      d: () => nP,
      h: () => lP,
      l: () => xP,
      m: () => yP,
      p: () => TP,
      s: () => LP,
      w: () => HP
    });
    var AP = RP(1930),
      fP = RP(4067),
      sP = RP(4063);

    function SP(PP, JP) {
      return PP(`achievements:set_${JP}`)
    }
    const GP = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function lP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const sP = PP(GP[JP], {
        game: SP(PP, RP),
        minutes: fP.n
      });
      return null === AP ? sP : PP("achievements:countsInWithMaxPerMinute", {
        where: sP,
        max: AP
      })
    }

    function wP(PP, JP, RP, AP) {
      const GP = AP.filter((PP => {
        var JP;
        return (null === (JP = (0, sP.i)(PP)) || void 0 === JP ? void 0 : JP.scope) === RP
      })).length;
      if (RP === fP.nb) return 1 === GP ? PP("achievements:toastBackfillAccountOne") : PP("achievements:toastBackfillAccountMany", {
        count: GP.toLocaleString(JP)
      });
      const lP = SP(PP, RP);
      return 1 === GP ? PP("achievements:toastBackfillOne", {
        game: lP
      }) : PP("achievements:toastBackfillMany", {
        count: GP.toLocaleString(JP),
        game: lP
      })
    }

    function IP(PP, JP, RP) {
      const AP = RP.amount.toLocaleString(JP);
      return 1 === RP.amount ? PP(`achievements:reward_${RP.currency}_one`, {
        count: AP
      }) : PP(`achievements:reward_${RP.currency}_many`, {
        count: AP
      })
    }

    function gP(PP, JP, RP) {
      let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return RP <= 0 || null === (0, AP.h)(fP) ? null : PP("achievements:seasonPassXp", {
        xp: RP.toLocaleString(JP)
      })
    }

    function jP(PP, JP, RP, AP) {
      const fP = gP(PP, JP, RP),
        sP = null === fP ? [] : [fP];
      for (const SP of AP) sP.push(IP(PP, JP, SP));
      return sP
    }

    function vP(PP, JP, RP, AP, fP) {
      const sP = jP(PP, JP, RP, AP);
      if (0 === sP.length) return null;
      const GP = 1 === sP.length ? sP[0] : PP("achievements:claimAnd", {
        first: sP.slice(0, -1).join(", "),
        last: sP.at(-1)
      });
      return null === fP ? GP : PP("achievements:toastClaimIn", {
        what: GP,
        game: SP(PP, fP)
      })
    }

    function yP(PP, JP) {
      return PP(`achievements:difficulty_${JP}`)
    }

    function zP(PP, JP) {
      return JP.hidden ? PP("achievements:secretTitle") : JP.definition.title
    }

    function pP(PP, JP) {
      return PP("achievements:tier", {
        tier: `${JP.index}/${JP.count}`
      })
    }

    function xP(PP, JP) {
      return JP.hidden ? JP.definition.hint ? PP("achievements:secretHint", {
        hint: JP.definition.hint
      }) : "" : JP.definition.description
    }

    function LP(PP, JP) {
      return null !== JP.unlockedAt || JP.hidden || null === JP.progressLimit ? null : PP(`achievements:progressLimit_${JP.progressLimit}`)
    }

    function HP(PP, JP, RP) {
      const AP = PP(`achievements:rarity_${RP.tier}`);
      if (RP.percent > 0 && RP.percent < .1) return PP("achievements:rarityUnderTenth", {
        tier: AP
      });
      const fP = RP.percent < 1 ? 1 : 0;
      return PP("achievements:rarityLine", {
        tier: AP,
        percent: (Math.floor(RP.percent * 10 ** fP) / 10 ** fP).toLocaleString(JP, {
          maximumFractionDigits: fP
        })
      })
    }

    function ZP(PP, JP) {
      return new Date(1e3 * JP).toLocaleDateString(PP, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function nP(PP, JP) {
      return new Date(JP).toLocaleDateString(PP, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function DP(PP, JP, RP) {
      return PP(`achievements:timeLeft_${RP.unit}`, {
        count: RP.count.toLocaleString(JP)
      })
    }

    function TP(PP, JP, RP) {
      return PP("achievements:endsIn", {
        time: DP(PP, JP, RP)
      })
    }

    function hP(PP, JP, RP) {
      return PP("achievements:levelProgress", {
        value: RP.xpIntoLevel.toLocaleString(JP),
        target: RP.xpForNextLevel.toLocaleString(JP),
        next: (RP.level + 1).toLocaleString(JP)
      })
    }
  },
  39906: (PP, JP, RP) => {
    const AP = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, RP(1442).b)(AP)
  },
  39941: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => nP,
      d: () => zP,
      f: () => DP
    });
    var AP = RP(71),
      fP = RP(2023),
      sP = RP.n(fP),
      SP = RP(756),
      GP = RP(766),
      lP = RP(2216),
      wP = RP(1843),
      IP = RP(2037),
      gP = RP(2029),
      jP = RP(1357);
    const vP = new(sP())({
        ttl: 6e4,
        max: 100
      }),
      yP = new Set;

    function zP() {
      vP.clear();
      for (const PP of yP) PP()
    }

    function pP(PP) {
      var JP, RP, AP;
      return `${null!==(JP=PP.playerUrlId)&&void 0!==JP?JP:""}|${null!==(RP=PP.playerLowerCaseName)&&void 0!==RP?RP:""}|${null!==(AP=PP.achScope)&&void 0!==AP?AP:""}|${!0===PP.achAll}`
    }
    const xP = new Set([420, 435]),
      LP = new WeakSet;
    const HP = 1500;

    function ZP(PP, JP) {
      const RP = pP(JP),
        AP = vP.get(RP);
      if ((null === AP || void 0 === AP ? void 0 : AP.userContext) === PP) return AP.response;
      const fP = async function(PP, JP) {
        try {
          return await PP()
        } catch (AP) {
          var RP;
          if (!(AP instanceof SP.d) || 429 !== AP.httpCode) throw AP;
          if (await (0, GP.P)((0, IP.i)(Math.max(HP, null !== (RP = AP.retryAfterMs) && void 0 !== RP ? RP : 0))), !JP()) throw LP.add(AP), AP;
          return PP()
        }
      }((() => wP.e.makeSocialApiRequest("/social/get-player-achievements", PP, JP)), (() => {
        var PP;
        return (null === (PP = vP.get(RP)) || void 0 === PP ? void 0 : PP.response) === fP
      })).then((PP => function(PP) {
        var JP, RP;
        return null === PP.achView ? PP : {
          ...PP,
          achReleasedScopes: null !== (JP = PP.achReleasedScopes) && void 0 !== JP ? JP : [],
          achOwnAll: null !== (RP = PP.achOwnAll) && void 0 !== RP ? RP : null
        }
      }(PP)));
      return vP.set(RP, {
        userContext: PP,
        response: fP
      }), fP.catch((PP => {
        var JP;
        ! function(PP) {
          PP instanceof SP.d && xP.has(PP.httpCode) || PP instanceof Error && LP.has(PP) || (0, lP.reportClientError)("uncaught", PP, `achievements_${(0,gP.f)(PP)}`)
        }(PP), (null === (JP = vP.get(RP)) || void 0 === JP ? void 0 : JP.response) === fP && vP.delete(RP)
      })), fP
    }

    function nP(PP) {
      return PP.urlId ? {
        playerUrlId: PP.urlId
      } : {
        playerLowerCaseName: PP.name.toLowerCase()
      }
    }

    function DP(PP) {
      const {
        userContext: JP,
        isUserContextUpdating: RP
      } = (0, jP.e)(), fP = null === PP || void 0 === PP ? void 0 : PP.playerUrlId, sP = null === PP || void 0 === PP ? void 0 : PP.playerLowerCaseName, SP = null === PP || void 0 === PP ? void 0 : PP.achScope, GP = null === PP || void 0 === PP ? void 0 : PP.achAll, lP = PP && pP(PP), [wP, IP] = (0, AP.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [gP, vP] = (0, AP.useState)(0);
      return (0, AP.useEffect)((() => {
        const PP = () => {
          vP((PP => PP + 1))
        };
        return yP.add(PP), () => {
          yP.delete(PP)
        }
      }), []), (0, AP.useEffect)((() => {
        if (null === lP || RP) return;
        let PP = !0;
        return IP((PP => PP.key === lP && PP.userContext === JP && "loaded" === PP.state.status ? PP : {
          key: lP,
          userContext: JP,
          state: {
            status: "loading"
          }
        })), ZP(JP, {
          playerUrlId: fP,
          playerLowerCaseName: sP,
          achScope: SP,
          achAll: GP
        }).then((RP => {
          PP && IP({
            key: lP,
            userContext: JP,
            state: {
              status: "loaded",
              response: RP
            }
          })
        })).catch((RP => {
          console.error("Failed to load player achievements", RP), PP && IP({
            key: lP,
            userContext: JP,
            state: {
              status: "failed"
            }
          })
        })), () => {
          PP = !1
        }
      }), [lP, RP, JP, gP]), wP.key === lP ? wP.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);