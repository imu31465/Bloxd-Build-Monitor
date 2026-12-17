export const id = 273;
export const ids = [273];
export const modules = {
  38485: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => XO,
      g: () => zO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(38497),
      uO = MO(4406),
      kO = MO(38490),
      aO = MO(1844),
      QO = MO(3223),
      LO = MO(1386);
    const gO = new Map;

    function zO(OO) {
      return (0, kO.f)(OO).then((DO => {
        if (null !== DO) {
          gO.set(OO, DO);
          for (const OO of Object.values(DO))(0, QO.g)(OO)
        }
      }))
    }
    const EO = 128;
    let PO = 0;

    function xO(OO) {
      let {
        src: DO,
        silhouette: MO
      } = OO;
      const [SO] = (0, TO.useState)((() => PO++)), [HO, IO] = (0, TO.useState)(!1);
      if (HO) return null;
      const uO = `AchievementArtOutline${SO}${MO?"Silhouette":""}`;
      return (0, LO.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, LO.jsxs)("filter", {
          id: uO,
          colorInterpolationFilters: "sRGB",
          children: [(0, LO.jsx)("feComponentTransfer", {
            in: MO ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, LO.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, LO.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), MO ? (0, LO.jsxs)(LO.Fragment, {
            children: [(0, LO.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, LO.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, LO.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, LO.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, LO.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, uO), (0, LO.jsx)("image", {
          href: DO,
          width: EO,
          height: EO,
          filter: `url(#${uO})`,
          onError: () => {
            IO(!0)
          }
        })]
      })
    }
    const XO = (0, TO.memo)((function(OO) {
      let {
        scope: DO,
        id: MO,
        locked: SO,
        hidden: QO = !1,
        lockBadge: zO = !0,
        className: EO
      } = OO;
      const PO = function(OO) {
          var DO;
          const [MO, SO] = (0, TO.useState)(null);
          return (0, TO.useEffect)((() => {
            if (null === OO || gO.has(OO) || !(0, kO.b)(OO)) return;
            let DO = !0;
            return (0, kO.f)(OO).then((MO => {
              null !== MO && (gO.set(OO, MO), DO && SO({
                scope: OO,
                art: MO
              }))
            })), () => {
              DO = !1
            }
          }), [OO]), null === OO ? null : (null === MO || void 0 === MO ? void 0 : MO.scope) === OO ? MO.art : null !== (DO = gO.get(OO)) && void 0 !== DO ? DO : null
        }(QO ? null : DO),
        XO = PO && Object.hasOwn(PO, MO) ? PO[MO] : null,
        pO = QO ? null : function(OO, DO) {
          var MO, TO;
          return null !== (MO = null === (TO = IO.d.getDefinition((0, uO.g)(OO, DO))) || void 0 === TO ? void 0 : TO.category) && void 0 !== MO ? MO : null
        }(DO, MO);
      return (0, LO.jsxs)("span", {
        className: HO()("AchievementIcon", pO && `AchievementTile-${pO}`, EO, {
          AchievementIconLocked: SO
        }),
        "aria-hidden": "true",
        children: [(0, LO.jsxs)("span", {
          className: "AchievementIconFace",
          children: [QO && (0, LO.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== XO && (0, LO.jsx)(xO, {
            src: XO,
            silhouette: SO
          }, XO)]
        }), SO && zO && (0, LO.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, LO.jsx)(aO.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38490: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      f: () => IO
    });
    var TO = MO(4412);
    const SO = new Map([
      [TO.ab, () => MO.e(356).then((() => MO(44318))).then((OO => OO.default))]
    ]);

    function HO(OO) {
      return SO.has(OO)
    }
    async function IO(OO) {
      const DO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO).get(OO);
      return DO ? DO().catch((DO => (console.error(`Failed to load achievement art for ${OO}`, DO), null))) : null
    }
  },
  41655: (OO, DO, MO) => {
    MO.d(DO, {
      $: () => gO,
      C: () => ZO,
      F: () => jO,
      I: () => CO,
      K: () => QO,
      O: () => xO,
      S: () => pO,
      W: () => zO,
      Y: () => XO,
      Z: () => yO,
      e: () => AO,
      f: () => RO,
      j: () => aO,
      m: () => KO,
      p: () => wO,
      s: () => eO,
      v: () => UO,
      x: () => sO,
      z: () => uO
    });
    var TO = MO(4412),
      SO = MO(4406),
      HO = MO(38509),
      IO = MO(5044);

    function uO(OO, DO) {
      return OO(`achievements:set_${DO}`)
    }
    const kO = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function aO(OO, DO, MO) {
      let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const HO = OO(kO[DO], {
        game: uO(OO, MO),
        minutes: TO.l
      });
      return null === SO ? HO : OO("achievements:countsInWithMaxPerMinute", {
        where: HO,
        max: SO
      })
    }

    function QO(OO, DO, MO, HO) {
      const IO = HO.filter((OO => {
        var DO;
        return (null === (DO = (0, SO.m)(OO)) || void 0 === DO ? void 0 : DO.scope) === MO
      })).length;
      if (MO === TO.ab) return 1 === IO ? OO("achievements:toastBackfillAccountOne") : OO("achievements:toastBackfillAccountMany", {
        count: IO.toLocaleString(DO)
      });
      const kO = uO(OO, MO);
      return 1 === IO ? OO("achievements:toastBackfillOne", {
        game: kO
      }) : OO("achievements:toastBackfillMany", {
        count: IO.toLocaleString(DO),
        game: kO
      })
    }

    function LO(OO, DO, MO) {
      const TO = MO.amount.toLocaleString(DO);
      return 1 === MO.amount ? OO(`achievements:reward_${MO.currency}_one`, {
        count: TO
      }) : OO(`achievements:reward_${MO.currency}_many`, {
        count: TO
      })
    }

    function gO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, HO.l)((0, IO.t)(OO))
    }

    function zO(OO, DO, MO) {
      return gO(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? EO(OO, DO, MO) : null
    }

    function EO(OO, DO, MO) {
      return MO > 0 ? OO("achievements:seasonPassXp", {
        xp: MO.toLocaleString(DO)
      }) : null
    }

    function PO(OO, DO, MO, TO) {
      const SO = null === MO ? [] : [MO];
      for (const HO of TO) SO.push(LO(OO, DO, HO));
      return SO
    }

    function xO(OO, DO, MO, TO) {
      return PO(OO, DO, zO(OO, DO, MO), TO)
    }

    function XO(OO, DO, MO, TO) {
      return PO(OO, DO, EO(OO, DO, MO), TO)
    }

    function pO(OO, DO, MO, TO, SO) {
      const HO = xO(OO, DO, MO, TO);
      if (0 === HO.length) return null;
      const IO = 1 === HO.length ? HO[0] : OO("achievements:claimAnd", {
        first: HO.slice(0, -1).join(", "),
        last: HO.at(-1)
      });
      return null === SO ? IO : OO("achievements:toastClaimIn", {
        what: IO,
        game: uO(OO, SO)
      })
    }

    function wO(OO, DO) {
      return OO(`achievements:difficulty_${DO}`)
    }

    function CO(OO, DO) {
      return DO.hidden ? OO("achievements:secretTitle") : DO.definition.title
    }

    function ZO(OO, DO) {
      return OO("achievements:tier", {
        tier: `${DO.index}/${DO.count}`
      })
    }

    function KO(OO, DO) {
      return DO.hidden ? DO.definition.hint ? OO("achievements:secretHint", {
        hint: DO.definition.hint
      }) : "" : DO.definition.description
    }

    function UO(OO, DO) {
      return null !== DO.unlockedAt || DO.hidden || null === DO.progressLimit ? null : OO(`achievements:progressLimit_${DO.progressLimit}`)
    }

    function sO(OO, DO, MO) {
      const TO = OO(`achievements:rarity_${MO.tier}`);
      if (MO.percent > 0 && MO.percent < .1) return OO("achievements:rarityUnderTenth", {
        tier: TO
      });
      const SO = MO.percent < 1 ? 1 : 0;
      return OO("achievements:rarityLine", {
        tier: TO,
        percent: (Math.floor(MO.percent * 10 ** SO) / 10 ** SO).toLocaleString(DO, {
          maximumFractionDigits: SO
        })
      })
    }

    function AO(OO, DO) {
      return new Date(1e3 * DO).toLocaleDateString(OO, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function RO(OO, DO) {
      return new Date(DO).toLocaleDateString(OO, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function jO(OO, DO, MO) {
      return OO(`achievements:timeLeft_${MO.unit}`, {
        count: MO.count.toLocaleString(DO)
      })
    }

    function eO(OO, DO, MO) {
      return OO("achievements:endsIn", {
        time: jO(OO, DO, MO)
      })
    }

    function yO(OO, DO, MO) {
      return OO("achievements:levelProgress", {
        value: MO.xpIntoLevel.toLocaleString(DO),
        target: MO.xpForNextLevel.toLocaleString(DO),
        next: (MO.level + 1).toLocaleString(DO)
      })
    }
  },
  41639: (OO, DO, MO) => {
    const TO = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, MO(1489).e)(TO)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);