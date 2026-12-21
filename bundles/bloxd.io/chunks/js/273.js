export const id = 273;
export const ids = [273];
export const modules = {
  38625: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => bk,
      d: () => Ek
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(38636),
      Tk = jk(4484),
      ck = jk(38628),
      yk = jk(1867),
      Uk = jk(3242),
      Ak = jk(1413);
    const Ck = new Map;

    function Ek(kk) {
      return (0, ck.h)(kk).then((Rk => {
        if (null !== Rk) {
          Ck.set(kk, Rk);
          for (const kk of Object.values(Rk))(0, Uk.j)(kk)
        }
      }))
    }
    const Gk = 128;
    let Lk = 0;

    function Dk(kk) {
      let {
        src: Rk,
        silhouette: jk
      } = kk;
      const [Yk] = (0, rk.useState)((() => Lk++)), [Qk, wk] = (0, rk.useState)(!1);
      if (Qk) return null;
      const Tk = `AchievementArtOutline${Yk}${jk?"Silhouette":""}`;
      return (0, Ak.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Ak.jsxs)("filter", {
          id: Tk,
          colorInterpolationFilters: "sRGB",
          children: [(0, Ak.jsx)("feComponentTransfer", {
            in: jk ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Ak.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Ak.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), jk ? (0, Ak.jsxs)(Ak.Fragment, {
            children: [(0, Ak.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Ak.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Ak.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Ak.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Ak.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Tk), (0, Ak.jsx)("image", {
          href: Rk,
          width: Gk,
          height: Gk,
          filter: `url(#${Tk})`,
          onError: () => {
            wk(!0)
          }
        })]
      })
    }
    const bk = (0, rk.memo)((function(kk) {
      let {
        scope: Rk,
        id: jk,
        locked: Yk,
        hidden: Uk = !1,
        lockBadge: Ek = !0,
        className: Gk
      } = kk;
      const Lk = function(kk) {
          var Rk;
          const [jk, Yk] = (0, rk.useState)(null);
          return (0, rk.useEffect)((() => {
            if (null === kk || Ck.has(kk) || !(0, ck.e)(kk)) return;
            let Rk = !0;
            return (0, ck.h)(kk).then((jk => {
              null !== jk && (Ck.set(kk, jk), Rk && Yk({
                scope: kk,
                art: jk
              }))
            })), () => {
              Rk = !1
            }
          }), [kk]), null === kk ? null : (null === jk || void 0 === jk ? void 0 : jk.scope) === kk ? jk.art : null !== (Rk = Ck.get(kk)) && void 0 !== Rk ? Rk : null
        }(Uk ? null : Rk),
        bk = Lk && Object.hasOwn(Lk, jk) ? Lk[jk] : null,
        Bk = Uk ? null : function(kk, Rk) {
          var jk, rk;
          return null !== (jk = null === (rk = wk.f.getDefinition((0, Tk.g)(kk, Rk))) || void 0 === rk ? void 0 : rk.category) && void 0 !== jk ? jk : null
        }(Rk, jk);
      return (0, Ak.jsxs)("span", {
        className: Qk()("AchievementIcon", Bk && `AchievementTile-${Bk}`, Gk, {
          AchievementIconLocked: Yk
        }),
        "aria-hidden": "true",
        children: [(0, Ak.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Uk && (0, Ak.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== bk && (0, Ak.jsx)(Dk, {
            src: bk,
            silhouette: Yk
          }, bk)]
        }), Yk && Ek && (0, Ak.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Ak.jsx)(yk.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38628: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk
    });
    var rk = jk(4490);
    const Yk = new Map([
      [rk.V, () => jk.e(358).then((() => jk(44395))).then((kk => kk.default))]
    ]);

    function Qk(kk) {
      return Yk.has(kk)
    }
    async function wk(kk) {
      const Rk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk).get(kk);
      return Rk ? Rk().catch((Rk => (console.error(`Failed to load achievement art for ${kk}`, Rk), null))) : null
    }
  },
  41826: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => pk,
      C: () => dk,
      D: () => Uk,
      G: () => Dk,
      J: () => Bk,
      N: () => Ek,
      P: () => bk,
      R: () => Fk,
      V: () => Ck,
      e: () => Kk,
      h: () => ak,
      j: () => yk,
      n: () => Sk,
      o: () => Ik,
      q: () => zk,
      s: () => qk,
      u: () => nk,
      v: () => Tk,
      x: () => lk
    });
    var rk = jk(4490),
      Yk = jk(4484),
      Qk = jk(38647),
      wk = jk(5119);

    function Tk(kk, Rk) {
      return kk(`achievements:set_${Rk}`)
    }
    const ck = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function yk(kk, Rk, jk) {
      let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Qk = kk(ck[Rk], {
        game: Tk(kk, jk),
        minutes: rk.k
      });
      return null === Yk ? Qk : kk("achievements:countsInWithMaxPerMinute", {
        where: Qk,
        max: Yk
      })
    }

    function Uk(kk, Rk, jk, Qk) {
      const wk = Qk.filter((kk => {
        var Rk;
        return (null === (Rk = (0, Yk.i)(kk)) || void 0 === Rk ? void 0 : Rk.scope) === jk
      })).length;
      if (jk === rk.V) return 1 === wk ? kk("achievements:toastBackfillAccountOne") : kk("achievements:toastBackfillAccountMany", {
        count: wk.toLocaleString(Rk)
      });
      const ck = Tk(kk, jk);
      return 1 === wk ? kk("achievements:toastBackfillOne", {
        game: ck
      }) : kk("achievements:toastBackfillMany", {
        count: wk.toLocaleString(Rk),
        game: ck
      })
    }

    function Ak(kk, Rk, jk) {
      const rk = jk.amount.toLocaleString(Rk);
      return 1 === jk.amount ? kk(`achievements:reward_${jk.currency}_one`, {
        count: rk
      }) : kk(`achievements:reward_${jk.currency}_many`, {
        count: rk
      })
    }

    function Ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, Qk.n)((0, wk.s)(kk))
    }

    function Ek(kk, Rk, jk) {
      return Ck(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Gk(kk, Rk, jk) : null
    }

    function Gk(kk, Rk, jk) {
      return jk > 0 ? kk("achievements:seasonPassXp", {
        xp: jk.toLocaleString(Rk)
      }) : null
    }

    function Lk(kk, Rk, jk, rk) {
      const Yk = null === jk ? [] : [jk];
      for (const Qk of rk) Yk.push(Ak(kk, Rk, Qk));
      return Yk
    }

    function Dk(kk, Rk, jk, rk) {
      return Lk(kk, Rk, Ek(kk, Rk, jk), rk)
    }

    function bk(kk, Rk, jk, rk) {
      return Lk(kk, Rk, Gk(kk, Rk, jk), rk)
    }

    function Bk(kk, Rk, jk, rk, Yk) {
      const Qk = Dk(kk, Rk, jk, rk);
      if (0 === Qk.length) return null;
      const wk = 1 === Qk.length ? Qk[0] : kk("achievements:claimAnd", {
        first: Qk.slice(0, -1).join(", "),
        last: Qk.at(-1)
      });
      return null === Yk ? wk : kk("achievements:toastClaimIn", {
        what: wk,
        game: Tk(kk, Yk)
      })
    }

    function Ik(kk, Rk) {
      return kk(`achievements:difficulty_${Rk}`)
    }

    function dk(kk, Rk) {
      return Rk.hidden ? kk("achievements:secretTitle") : Rk.definition.title
    }

    function lk(kk, Rk) {
      return kk("achievements:tier", {
        tier: `${Rk.index}/${Rk.count}`
      })
    }

    function Sk(kk, Rk) {
      return Rk.hidden ? Rk.definition.hint ? kk("achievements:secretHint", {
        hint: Rk.definition.hint
      }) : "" : Rk.definition.description
    }

    function qk(kk, Rk) {
      return null !== Rk.unlockedAt || Rk.hidden || null === Rk.progressLimit ? null : kk(`achievements:progressLimit_${Rk.progressLimit}`)
    }

    function nk(kk, Rk, jk) {
      const rk = kk(`achievements:rarity_${jk.tier}`);
      if (jk.percent > 0 && jk.percent < .1) return kk("achievements:rarityUnderTenth", {
        tier: rk
      });
      const Yk = jk.percent < 1 ? 1 : 0;
      return kk("achievements:rarityLine", {
        tier: rk,
        percent: (Math.floor(jk.percent * 10 ** Yk) / 10 ** Yk).toLocaleString(Rk, {
          maximumFractionDigits: Yk
        })
      })
    }

    function Kk(kk, Rk) {
      return new Date(1e3 * Rk).toLocaleDateString(kk, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function ak(kk, Rk) {
      return new Date(Rk).toLocaleDateString(kk, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function pk(kk, Rk, jk) {
      return kk(`achievements:timeLeft_${jk.unit}`, {
        count: jk.count.toLocaleString(Rk)
      })
    }

    function zk(kk, Rk, jk) {
      return kk("achievements:endsIn", {
        time: pk(kk, Rk, jk)
      })
    }

    function Fk(kk, Rk, jk) {
      return kk("achievements:levelProgress", {
        value: jk.xpIntoLevel.toLocaleString(Rk),
        target: jk.xpForNextLevel.toLocaleString(Rk),
        next: (jk.level + 1).toLocaleString(Rk)
      })
    }
  },
  41814: (kk, Rk, jk) => {
    const rk = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, jk(1528).b)(rk)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);