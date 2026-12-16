export const id = 269;
export const ids = [269];
export const modules = {
  38027: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => gw,
      f: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(38034),
      pw = Uw(4498),
      ow = Uw(38029),
      Lw = Uw(1853),
      Kw = Uw(3264),
      tw = Uw(1428);
    const ew = new Map;

    function Qw(ww) {
      return (0, ow.g)(ww).then((Pw => {
        if (null !== Pw) {
          ew.set(ww, Pw);
          for (const ww of Object.values(Pw))(0, Kw.j)(ww)
        }
      }))
    }
    const hw = 128;
    let Ew = 0;

    function Zw(ww) {
      let {
        src: Pw,
        silhouette: Uw
      } = ww;
      const [Dw] = (0, Fw.useState)((() => Ew++)), [uw, jw] = (0, Fw.useState)(!1);
      if (uw) return null;
      const pw = `AchievementArtOutline${Dw}${Uw?"Silhouette":""}`;
      return (0, tw.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, tw.jsxs)("filter", {
          id: pw,
          colorInterpolationFilters: "sRGB",
          children: [(0, tw.jsx)("feComponentTransfer", {
            in: Uw ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, tw.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, tw.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Uw ? (0, tw.jsxs)(tw.Fragment, {
            children: [(0, tw.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, tw.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, tw.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, tw.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, tw.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, pw), (0, tw.jsx)("image", {
          href: Pw,
          width: hw,
          height: hw,
          filter: `url(#${pw})`,
          onError: () => {
            jw(!0)
          }
        })]
      })
    }
    const gw = (0, Fw.memo)((function(ww) {
      let {
        scope: Pw,
        id: Uw,
        locked: Dw,
        hidden: Kw = !1,
        lockBadge: Qw = !0,
        className: hw
      } = ww;
      const Ew = function(ww) {
          var Pw;
          const [Uw, Dw] = (0, Fw.useState)(null);
          return (0, Fw.useEffect)((() => {
            if (null === ww || ew.has(ww) || !(0, ow.c)(ww)) return;
            let Pw = !0;
            return (0, ow.g)(ww).then((Uw => {
              null !== Uw && (ew.set(ww, Uw), Pw && Dw({
                scope: ww,
                art: Uw
              }))
            })), () => {
              Pw = !1
            }
          }), [ww]), null === ww ? null : (null === Uw || void 0 === Uw ? void 0 : Uw.scope) === ww ? Uw.art : null !== (Pw = ew.get(ww)) && void 0 !== Pw ? Pw : null
        }(Kw ? null : Pw),
        gw = Ew && Object.hasOwn(Ew, Uw) ? Ew[Uw] : null,
        Ww = Kw ? null : function(ww, Pw) {
          var Uw, Fw;
          return null !== (Uw = null === (Fw = jw.f.getDefinition((0, pw.f)(ww, Pw))) || void 0 === Fw ? void 0 : Fw.category) && void 0 !== Uw ? Uw : null
        }(Pw, Uw);
      return (0, tw.jsxs)("span", {
        className: uw()("AchievementIcon", Ww && `AchievementTile-${Ww}`, hw, {
          AchievementIconLocked: Dw
        }),
        "aria-hidden": "true",
        children: [(0, tw.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Kw && (0, tw.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== gw && (0, tw.jsx)(Zw, {
            src: gw,
            silhouette: Dw
          }, gw)]
        }), Dw && Qw && (0, tw.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, tw.jsx)(Lw.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38029: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      g: () => jw
    });
    var Fw = Uw(4506);
    const Dw = new Map([
      [Fw.cb, () => Uw.e(354).then((() => Uw(44105))).then((ww => ww.default))]
    ]);

    function uw(ww) {
      return Dw.has(ww)
    }
    async function jw(ww) {
      const Pw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw).get(ww);
      return Pw ? Pw().catch((Pw => (console.error(`Failed to load achievement art for ${ww}`, Pw), null))) : null
    }
  },
  41606: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      $: () => fw,
      C: () => aw,
      G: () => Mw,
      H: () => sw,
      J: () => Kw,
      N: () => Zw,
      Q: () => Ww,
      U: () => Qw,
      X: () => gw,
      bb: () => ew,
      e: () => Hw,
      f: () => qw,
      j: () => Lw,
      k: () => Aw,
      l: () => nw,
      n: () => mw,
      q: () => lw,
      u: () => dw,
      y: () => pw
    });
    var Fw = Uw(4506),
      Dw = Uw(4498),
      uw = Uw(38047),
      jw = Uw(5144);

    function pw(ww, Pw) {
      return ww(`achievements:set_${Pw}`)
    }
    const ow = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Lw(ww, Pw, Uw) {
      let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const uw = ww(ow[Pw], {
        game: pw(ww, Uw),
        minutes: Fw.n
      });
      return null === Dw ? uw : ww("achievements:countsInWithMaxPerMinute", {
        where: uw,
        max: Dw
      })
    }

    function Kw(ww, Pw, Uw, uw) {
      const jw = uw.filter((ww => {
        var Pw;
        return (null === (Pw = (0, Dw.l)(ww)) || void 0 === Pw ? void 0 : Pw.scope) === Uw
      })).length;
      if (Uw === Fw.cb) return 1 === jw ? ww("achievements:toastBackfillAccountOne") : ww("achievements:toastBackfillAccountMany", {
        count: jw.toLocaleString(Pw)
      });
      const ow = pw(ww, Uw);
      return 1 === jw ? ww("achievements:toastBackfillOne", {
        game: ow
      }) : ww("achievements:toastBackfillMany", {
        count: jw.toLocaleString(Pw),
        game: ow
      })
    }

    function tw(ww, Pw, Uw) {
      const Fw = Uw.amount.toLocaleString(Pw);
      return 1 === Uw.amount ? ww(`achievements:reward_${Uw.currency}_one`, {
        count: Fw
      }) : ww(`achievements:reward_${Uw.currency}_many`, {
        count: Fw
      })
    }

    function ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, uw.j)((0, jw.A)(ww))
    }

    function Qw(ww, Pw, Uw) {
      return ew(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? hw(ww, Pw, Uw) : null
    }

    function hw(ww, Pw, Uw) {
      return Uw > 0 ? ww("achievements:seasonPassXp", {
        xp: Uw.toLocaleString(Pw)
      }) : null
    }

    function Ew(ww, Pw, Uw, Fw) {
      const Dw = null === Uw ? [] : [Uw];
      for (const uw of Fw) Dw.push(tw(ww, Pw, uw));
      return Dw
    }

    function Zw(ww, Pw, Uw, Fw) {
      return Ew(ww, Pw, Qw(ww, Pw, Uw), Fw)
    }

    function gw(ww, Pw, Uw, Fw) {
      return Ew(ww, Pw, hw(ww, Pw, Uw), Fw)
    }

    function Ww(ww, Pw, Uw, Fw, Dw) {
      const uw = Zw(ww, Pw, Uw, Fw);
      if (0 === uw.length) return null;
      const jw = 1 === uw.length ? uw[0] : ww("achievements:claimAnd", {
        first: uw.slice(0, -1).join(", "),
        last: uw.at(-1)
      });
      return null === Dw ? jw : ww("achievements:toastClaimIn", {
        what: jw,
        game: pw(ww, Dw)
      })
    }

    function nw(ww, Pw) {
      return ww(`achievements:difficulty_${Pw}`)
    }

    function sw(ww, Pw) {
      return Pw.hidden ? ww("achievements:secretTitle") : Pw.definition.title
    }

    function aw(ww, Pw) {
      return ww("achievements:tier", {
        tier: `${Pw.index}/${Pw.count}`
      })
    }

    function Aw(ww, Pw) {
      return Pw.hidden ? Pw.definition.hint ? ww("achievements:secretHint", {
        hint: Pw.definition.hint
      }) : "" : Pw.definition.description
    }

    function lw(ww, Pw) {
      return null !== Pw.unlockedAt || Pw.hidden || null === Pw.progressLimit ? null : ww(`achievements:progressLimit_${Pw.progressLimit}`)
    }

    function dw(ww, Pw, Uw) {
      const Fw = ww(`achievements:rarity_${Uw.tier}`);
      if (Uw.percent > 0 && Uw.percent < .1) return ww("achievements:rarityUnderTenth", {
        tier: Fw
      });
      const Dw = Uw.percent < 1 ? 1 : 0;
      return ww("achievements:rarityLine", {
        tier: Fw,
        percent: (Math.floor(Uw.percent * 10 ** Dw) / 10 ** Dw).toLocaleString(Pw, {
          maximumFractionDigits: Dw
        })
      })
    }

    function Hw(ww, Pw) {
      return new Date(1e3 * Pw).toLocaleDateString(ww, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function qw(ww, Pw) {
      return new Date(Pw).toLocaleDateString(ww, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Mw(ww, Pw, Uw) {
      return ww(`achievements:timeLeft_${Uw.unit}`, {
        count: Uw.count.toLocaleString(Pw)
      })
    }

    function mw(ww, Pw, Uw) {
      return ww("achievements:endsIn", {
        time: Mw(ww, Pw, Uw)
      })
    }

    function fw(ww, Pw, Uw) {
      return ww("achievements:levelProgress", {
        value: Uw.xpIntoLevel.toLocaleString(Pw),
        target: Uw.xpForNextLevel.toLocaleString(Pw),
        next: (Uw.level + 1).toLocaleString(Pw)
      })
    }
  },
  41600: (ww, Pw, Uw) => {
    const Fw = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Uw(1527).d)(Fw)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);