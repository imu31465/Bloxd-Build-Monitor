export const id = 273;
export const ids = [273];
export const modules = {
  38888: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => zU,
      f: () => lU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(38894),
      KU = eU(4534),
      TU = eU(38892),
      wU = eU(1899),
      qU = eU(3332),
      uU = eU(1435);
    const AU = new Map;

    function lU(UU) {
      return (0, TU.h)(UU).then((jU => {
        if (null !== jU) {
          AU.set(UU, jU);
          for (const UU of Object.values(jU))(0, qU.k)(UU)
        }
      }))
    }
    const JU = 128;
    let WU = 0;

    function aU(UU) {
      let {
        src: jU,
        silhouette: eU
      } = UU;
      const [FU] = (0, nU.useState)((() => WU++)), [OU, pU] = (0, nU.useState)(!1);
      if (OU) return null;
      const KU = `AchievementArtOutline${FU}${eU?"Silhouette":""}`;
      return (0, uU.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, uU.jsxs)("filter", {
          id: KU,
          colorInterpolationFilters: "sRGB",
          children: [(0, uU.jsx)("feComponentTransfer", {
            in: eU ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, uU.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, uU.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), eU ? (0, uU.jsxs)(uU.Fragment, {
            children: [(0, uU.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, uU.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, uU.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, uU.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, uU.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, KU), (0, uU.jsx)("image", {
          href: jU,
          width: JU,
          height: JU,
          filter: `url(#${KU})`,
          onError: () => {
            pU(!0)
          }
        })]
      })
    }
    const zU = (0, nU.memo)((function(UU) {
      let {
        scope: jU,
        id: eU,
        locked: FU,
        hidden: qU = !1,
        lockBadge: lU = !0,
        className: JU
      } = UU;
      const WU = function(UU) {
          var jU;
          const [eU, FU] = (0, nU.useState)(null);
          return (0, nU.useEffect)((() => {
            if (null === UU || AU.has(UU) || !(0, TU.d)(UU)) return;
            let jU = !0;
            return (0, TU.h)(UU).then((eU => {
              null !== eU && (AU.set(UU, eU), jU && FU({
                scope: UU,
                art: eU
              }))
            })), () => {
              jU = !1
            }
          }), [UU]), null === UU ? null : (null === eU || void 0 === eU ? void 0 : eU.scope) === UU ? eU.art : null !== (jU = AU.get(UU)) && void 0 !== jU ? jU : null
        }(qU ? null : jU),
        zU = WU && Object.hasOwn(WU, eU) ? WU[eU] : null,
        fU = qU ? null : function(UU, jU) {
          var eU, nU;
          return null !== (eU = null === (nU = pU.h.getDefinition((0, KU.f)(UU, jU))) || void 0 === nU ? void 0 : nU.category) && void 0 !== eU ? eU : null
        }(jU, eU);
      return (0, uU.jsxs)("span", {
        className: OU()("AchievementIcon", fU && `AchievementTile-${fU}`, JU, {
          AchievementIconLocked: FU
        }),
        "aria-hidden": "true",
        children: [(0, uU.jsxs)("span", {
          className: "AchievementIconFace",
          children: [qU && (0, uU.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== zU && (0, uU.jsx)(aU, {
            src: zU,
            silhouette: FU
          }, zU)]
        }), FU && lU && (0, uU.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, uU.jsx)(wU.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38892: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      h: () => pU
    });
    var nU = eU(4538);
    const FU = new Map([
      [nU.nb, () => eU.e(356).then((() => eU(44618))).then((UU => UU.default))]
    ]);

    function OU(UU) {
      return FU.has(UU)
    }
    async function pU(UU) {
      const jU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU).get(UU);
      return jU ? jU().catch((jU => (console.error(`Failed to load achievement art for ${UU}`, jU), null))) : null
    }
  },
  42045: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => HU,
      E: () => qU,
      I: () => aU,
      M: () => fU,
      O: () => lU,
      P: () => zU,
      Q: () => EU,
      S: () => AU,
      b: () => cU,
      c: () => NU,
      e: () => wU,
      h: () => RU,
      k: () => tU,
      m: () => oU,
      n: () => LU,
      q: () => SU,
      t: () => KU,
      w: () => DU,
      z: () => XU
    });
    var nU = eU(4538),
      FU = eU(4534),
      OU = eU(38905),
      pU = eU(5249);

    function KU(UU, jU) {
      return UU(`achievements:set_${jU}`)
    }
    const TU = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function wU(UU, jU, eU) {
      let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const OU = UU(TU[jU], {
        game: KU(UU, eU),
        minutes: nU.s
      });
      return null === FU ? OU : UU("achievements:countsInWithMaxPerMinute", {
        where: OU,
        max: FU
      })
    }

    function qU(UU, jU, eU, OU) {
      const pU = OU.filter((UU => {
        var jU;
        return (null === (jU = (0, FU.h)(UU)) || void 0 === jU ? void 0 : jU.scope) === eU
      })).length;
      if (eU === nU.nb) return 1 === pU ? UU("achievements:toastBackfillAccountOne") : UU("achievements:toastBackfillAccountMany", {
        count: pU.toLocaleString(jU)
      });
      const TU = KU(UU, eU);
      return 1 === pU ? UU("achievements:toastBackfillOne", {
        game: TU
      }) : UU("achievements:toastBackfillMany", {
        count: pU.toLocaleString(jU),
        game: TU
      })
    }

    function uU(UU, jU, eU) {
      const nU = eU.amount.toLocaleString(jU);
      return 1 === eU.amount ? UU(`achievements:reward_${eU.currency}_one`, {
        count: nU
      }) : UU(`achievements:reward_${eU.currency}_many`, {
        count: nU
      })
    }

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, OU.k)((0, pU.A)(UU))
    }

    function lU(UU, jU, eU) {
      return AU(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? JU(UU, jU, eU) : null
    }

    function JU(UU, jU, eU) {
      return eU > 0 ? UU("achievements:seasonPassXp", {
        xp: eU.toLocaleString(jU)
      }) : null
    }

    function WU(UU, jU, eU, nU) {
      const FU = null === eU ? [] : [eU];
      for (const OU of nU) FU.push(uU(UU, jU, OU));
      return FU
    }

    function aU(UU, jU, eU, nU) {
      return WU(UU, jU, lU(UU, jU, eU), nU)
    }

    function zU(UU, jU, eU, nU) {
      return WU(UU, jU, JU(UU, jU, eU), nU)
    }

    function fU(UU, jU, eU, nU, FU) {
      const OU = aU(UU, jU, eU, nU);
      if (0 === OU.length) return null;
      const pU = 1 === OU.length ? OU[0] : UU("achievements:claimAnd", {
        first: OU.slice(0, -1).join(", "),
        last: OU.at(-1)
      });
      return null === FU ? pU : UU("achievements:toastClaimIn", {
        what: pU,
        game: KU(UU, FU)
      })
    }

    function tU(UU, jU) {
      return UU(`achievements:difficulty_${jU}`)
    }

    function HU(UU, jU) {
      return jU.hidden ? UU("achievements:secretTitle") : jU.definition.title
    }

    function DU(UU, jU) {
      return UU("achievements:tier", {
        tier: `${jU.index}/${jU.count}`
      })
    }

    function RU(UU, jU) {
      return jU.hidden ? jU.definition.hint ? UU("achievements:secretHint", {
        hint: jU.definition.hint
      }) : "" : jU.definition.description
    }

    function LU(UU, jU) {
      return null !== jU.unlockedAt || jU.hidden || null === jU.progressLimit ? null : UU(`achievements:progressLimit_${jU.progressLimit}`)
    }

    function SU(UU, jU, eU) {
      const nU = UU(`achievements:rarity_${eU.tier}`);
      if (eU.percent > 0 && eU.percent < .1) return UU("achievements:rarityUnderTenth", {
        tier: nU
      });
      const FU = eU.percent < 1 ? 1 : 0;
      return UU("achievements:rarityLine", {
        tier: nU,
        percent: (Math.floor(eU.percent * 10 ** FU) / 10 ** FU).toLocaleString(jU, {
          maximumFractionDigits: FU
        })
      })
    }

    function cU(UU, jU) {
      return new Date(1e3 * jU).toLocaleDateString(UU, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function NU(UU, jU) {
      return new Date(jU).toLocaleDateString(UU, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function XU(UU, jU, eU) {
      return UU(`achievements:timeLeft_${eU.unit}`, {
        count: eU.count.toLocaleString(jU)
      })
    }

    function oU(UU, jU, eU) {
      return UU("achievements:endsIn", {
        time: XU(UU, jU, eU)
      })
    }

    function EU(UU, jU, eU) {
      return UU("achievements:levelProgress", {
        value: eU.xpIntoLevel.toLocaleString(jU),
        target: eU.xpForNextLevel.toLocaleString(jU),
        next: (eU.level + 1).toLocaleString(jU)
      })
    }
  },
  42035: (UU, jU, eU) => {
    const nU = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, eU(1527).e)(nU)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);