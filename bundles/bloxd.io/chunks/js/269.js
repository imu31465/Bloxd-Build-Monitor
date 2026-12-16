export const id = 269;
export const ids = [269];
export const modules = {
  38350: (II, JI, iI) => {
    iI.d(JI, {
      b: () => XI,
      d: () => eI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(38357),
      gI = iI(4566),
      wI = iI(38354),
      MI = iI(1908),
      uI = iI(3302),
      xI = iI(1453);
    const kI = new Map;

    function eI(II) {
      return (0, wI.d)(II).then((JI => {
        if (null !== JI) {
          kI.set(II, JI);
          for (const II of Object.values(JI))(0, uI.l)(II)
        }
      }))
    }
    const PI = 128;
    let DI = 0;

    function LI(II) {
      let {
        src: JI,
        silhouette: iI
      } = II;
      const [rI] = (0, pI.useState)((() => DI++)), [mI, EI] = (0, pI.useState)(!1);
      if (mI) return null;
      const gI = `AchievementArtOutline${rI}${iI?"Silhouette":""}`;
      return (0, xI.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, xI.jsxs)("filter", {
          id: gI,
          colorInterpolationFilters: "sRGB",
          children: [(0, xI.jsx)("feComponentTransfer", {
            in: iI ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, xI.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, xI.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), iI ? (0, xI.jsxs)(xI.Fragment, {
            children: [(0, xI.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, xI.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, xI.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, xI.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, xI.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, gI), (0, xI.jsx)("image", {
          href: JI,
          width: PI,
          height: PI,
          filter: `url(#${gI})`,
          onError: () => {
            EI(!0)
          }
        })]
      })
    }
    const XI = (0, pI.memo)((function(II) {
      let {
        scope: JI,
        id: iI,
        locked: rI,
        hidden: uI = !1,
        lockBadge: eI = !0,
        className: PI
      } = II;
      const DI = function(II) {
          var JI;
          const [iI, rI] = (0, pI.useState)(null);
          return (0, pI.useEffect)((() => {
            if (null === II || kI.has(II) || !(0, wI.b)(II)) return;
            let JI = !0;
            return (0, wI.d)(II).then((iI => {
              null !== iI && (kI.set(II, iI), JI && rI({
                scope: II,
                art: iI
              }))
            })), () => {
              JI = !1
            }
          }), [II]), null === II ? null : (null === iI || void 0 === iI ? void 0 : iI.scope) === II ? iI.art : null !== (JI = kI.get(II)) && void 0 !== JI ? JI : null
        }(uI ? null : JI),
        XI = DI && Object.hasOwn(DI, iI) ? DI[iI] : null,
        HI = uI ? null : function(II, JI) {
          var iI, pI;
          return null !== (iI = null === (pI = EI.d.getDefinition((0, gI.e)(II, JI))) || void 0 === pI ? void 0 : pI.category) && void 0 !== iI ? iI : null
        }(JI, iI);
      return (0, xI.jsxs)("span", {
        className: mI()("AchievementIcon", HI && `AchievementTile-${HI}`, PI, {
          AchievementIconLocked: rI
        }),
        "aria-hidden": "true",
        children: [(0, xI.jsxs)("span", {
          className: "AchievementIconFace",
          children: [uI && (0, xI.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== XI && (0, xI.jsx)(LI, {
            src: XI,
            silhouette: rI
          }, XI)]
        }), rI && eI && (0, xI.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, xI.jsx)(MI.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38354: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => EI
    });
    var pI = iI(4572);
    const rI = new Map([
      [pI.mb, () => iI.e(354).then((() => iI(44617))).then((II => II.default))]
    ]);

    function mI(II) {
      return rI.has(II)
    }
    async function EI(II) {
      const JI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI).get(II);
      return JI ? JI().catch((JI => (console.error(`Failed to load achievement art for ${II}`, JI), null))) : null
    }
  },
  42071: (II, JI, iI) => {
    iI.d(JI, {
      A: () => gI,
      E: () => ZI,
      F: () => FI,
      G: () => hI,
      I: () => uI,
      J: () => LI,
      L: () => HI,
      M: () => eI,
      Q: () => XI,
      R: () => AI,
      S: () => kI,
      b: () => nI,
      f: () => CI,
      j: () => MI,
      l: () => KI,
      o: () => qI,
      r: () => NI,
      t: () => yI,
      x: () => cI
    });
    var pI = iI(4572),
      rI = iI(4566),
      mI = iI(38372),
      EI = iI(5231);

    function gI(II, JI) {
      return II(`achievements:set_${JI}`)
    }
    const wI = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function MI(II, JI, iI) {
      let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const mI = II(wI[JI], {
        game: gI(II, iI),
        minutes: pI.m
      });
      return null === rI ? mI : II("achievements:countsInWithMaxPerMinute", {
        where: mI,
        max: rI
      })
    }

    function uI(II, JI, iI, mI) {
      const EI = mI.filter((II => {
        var JI;
        return (null === (JI = (0, rI.j)(II)) || void 0 === JI ? void 0 : JI.scope) === iI
      })).length;
      if (iI === pI.mb) return 1 === EI ? II("achievements:toastBackfillAccountOne") : II("achievements:toastBackfillAccountMany", {
        count: EI.toLocaleString(JI)
      });
      const wI = gI(II, iI);
      return 1 === EI ? II("achievements:toastBackfillOne", {
        game: wI
      }) : II("achievements:toastBackfillMany", {
        count: EI.toLocaleString(JI),
        game: wI
      })
    }

    function xI(II, JI, iI) {
      const pI = iI.amount.toLocaleString(JI);
      return 1 === iI.amount ? II(`achievements:reward_${iI.currency}_one`, {
        count: pI
      }) : II(`achievements:reward_${iI.currency}_many`, {
        count: pI
      })
    }

    function kI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, mI.i)((0, EI.r)(II))
    }

    function eI(II, JI, iI) {
      return kI(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? PI(II, JI, iI) : null
    }

    function PI(II, JI, iI) {
      return iI > 0 ? II("achievements:seasonPassXp", {
        xp: iI.toLocaleString(JI)
      }) : null
    }

    function DI(II, JI, iI, pI) {
      const rI = null === iI ? [] : [iI];
      for (const mI of pI) rI.push(xI(II, JI, mI));
      return rI
    }

    function LI(II, JI, iI, pI) {
      return DI(II, JI, eI(II, JI, iI), pI)
    }

    function XI(II, JI, iI, pI) {
      return DI(II, JI, PI(II, JI, iI), pI)
    }

    function HI(II, JI, iI, pI, rI) {
      const mI = LI(II, JI, iI, pI);
      if (0 === mI.length) return null;
      const EI = 1 === mI.length ? mI[0] : II("achievements:claimAnd", {
        first: mI.slice(0, -1).join(", "),
        last: mI.at(-1)
      });
      return null === rI ? EI : II("achievements:toastClaimIn", {
        what: EI,
        game: gI(II, rI)
      })
    }

    function qI(II, JI) {
      return II(`achievements:difficulty_${JI}`)
    }

    function hI(II, JI) {
      return JI.hidden ? II("achievements:secretTitle") : JI.definition.title
    }

    function ZI(II, JI) {
      return II("achievements:tier", {
        tier: `${JI.index}/${JI.count}`
      })
    }

    function KI(II, JI) {
      return JI.hidden ? JI.definition.hint ? II("achievements:secretHint", {
        hint: JI.definition.hint
      }) : "" : JI.definition.description
    }

    function yI(II, JI) {
      return null !== JI.unlockedAt || JI.hidden || null === JI.progressLimit ? null : II(`achievements:progressLimit_${JI.progressLimit}`)
    }

    function cI(II, JI, iI) {
      const pI = II(`achievements:rarity_${iI.tier}`);
      if (iI.percent > 0 && iI.percent < .1) return II("achievements:rarityUnderTenth", {
        tier: pI
      });
      const rI = iI.percent < 1 ? 1 : 0;
      return II("achievements:rarityLine", {
        tier: pI,
        percent: (Math.floor(iI.percent * 10 ** rI) / 10 ** rI).toLocaleString(JI, {
          maximumFractionDigits: rI
        })
      })
    }

    function nI(II, JI) {
      return new Date(1e3 * JI).toLocaleDateString(II, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function CI(II, JI) {
      return new Date(JI).toLocaleDateString(II, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function FI(II, JI, iI) {
      return II(`achievements:timeLeft_${iI.unit}`, {
        count: iI.count.toLocaleString(JI)
      })
    }

    function NI(II, JI, iI) {
      return II("achievements:endsIn", {
        time: FI(II, JI, iI)
      })
    }

    function AI(II, JI, iI) {
      return II("achievements:levelProgress", {
        value: iI.xpIntoLevel.toLocaleString(JI),
        target: iI.xpForNextLevel.toLocaleString(JI),
        next: (iI.level + 1).toLocaleString(JI)
      })
    }
  },
  42060: (II, JI, iI) => {
    const pI = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, iI(1566).c)(pI)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);