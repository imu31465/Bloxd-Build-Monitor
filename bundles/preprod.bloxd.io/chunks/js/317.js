export const id = 317;
export const ids = [317];
export const modules = {
  42737: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(42752),
      ik = Ck(4974),
      Gk = Ck(42745),
      Vk = Ck(1917),
      Yk = Ck(1402);
    const dk = new Map;
    const uk = 128;
    let Kk = 0;

    function Qk(kk) {
      let {
        src: ek,
        silhouette: Ck
      } = kk;
      const [Sk] = (0, Xk.useState)((() => Kk++)), [Tk, wk] = (0, Xk.useState)(!1);
      if (Tk) return null;
      const ik = `AchievementArtOutline${Sk}${Ck?"Silhouette":""}`;
      return (0, Yk.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Yk.jsxs)("filter", {
          id: ik,
          colorInterpolationFilters: "sRGB",
          children: [(0, Yk.jsx)("feComponentTransfer", {
            in: Ck ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Yk.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Yk.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Ck ? (0, Yk.jsxs)(Yk.Fragment, {
            children: [(0, Yk.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Yk.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Yk.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Yk.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Yk.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, ik), (0, Yk.jsx)("image", {
          href: ek,
          width: uk,
          height: uk,
          filter: `url(#${ik})`,
          onError: () => {
            wk(!0)
          }
        })]
      })
    }
    const Jk = (0, Xk.memo)((function(kk) {
      let {
        scope: ek,
        id: Ck,
        locked: Sk,
        hidden: uk = !1,
        lockBadge: Kk = !0,
        className: Jk
      } = kk;
      const Pk = function(kk) {
          var ek;
          const [Ck, Sk] = (0, Xk.useState)(null);
          return (0, Xk.useEffect)((() => {
            if (null === kk || dk.has(kk) || !(0, Gk.d)(kk)) return;
            let ek = !0;
            return (0, Gk.e)(kk).then((Ck => {
              null !== Ck && (dk.set(kk, Ck), ek && Sk({
                scope: kk,
                art: Ck
              }))
            })), () => {
              ek = !1
            }
          }), [kk]), null === kk ? null : (null === Ck || void 0 === Ck ? void 0 : Ck.scope) === kk ? Ck.art : null !== (ek = dk.get(kk)) && void 0 !== ek ? ek : null
        }(uk ? null : ek),
        xk = Pk && Object.hasOwn(Pk, Ck) ? Pk[Ck] : null,
        ck = uk ? null : function(kk, ek) {
          var Ck, Xk;
          return null !== (Ck = null === (Xk = wk.g.getDefinition((0, ik.h)(kk, ek))) || void 0 === Xk ? void 0 : Xk.category) && void 0 !== Ck ? Ck : null
        }(ek, Ck);
      return (0, Yk.jsxs)("span", {
        className: Tk()("AchievementIcon", ck && `AchievementTile-${ck}`, Jk, {
          AchievementIconLocked: Sk
        }),
        "aria-hidden": "true",
        children: [(0, Yk.jsxs)("span", {
          className: "AchievementIconFace",
          children: [uk && (0, Yk.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== xk && (0, Yk.jsx)(Qk, {
            src: xk,
            silhouette: Sk
          }, xk)]
        }), Sk && Kk && (0, Yk.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Yk.jsx)(Vk.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42745: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      e: () => wk
    });
    var Xk = Ck(4981);
    const Sk = new Map([
      [Xk.ib, () => Ck.e(358).then((() => Ck(54953))).then((kk => kk.default))]
    ]);

    function Tk(kk) {
      return Sk.has(kk)
    }
    async function wk(kk) {
      const ek = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk).get(kk);
      return ek ? ek().catch((ek => (console.error(`Failed to load achievement art for ${kk}`, ek), null))) : null
    }
  },
  42769: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Uk,
      B: () => Zk,
      C: () => yk,
      G: () => Yk,
      I: () => Pk,
      L: () => ck,
      M: () => Kk,
      N: () => xk,
      R: () => qk,
      S: () => uk,
      d: () => nk,
      h: () => fk,
      j: () => Vk,
      n: () => Rk,
      o: () => Ak,
      p: () => ak,
      s: () => lk,
      t: () => pk,
      x: () => ik
    });
    var Xk = Ck(4981),
      Sk = Ck(4974),
      Tk = Ck(42762),
      wk = Ck(5091);

    function ik(kk, ek) {
      return kk(`achievements:set_${ek}`)
    }
    const Gk = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Vk(kk, ek, Ck) {
      let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Tk = kk(Gk[ek], {
        game: ik(kk, Ck),
        minutes: Xk.m
      });
      return null === Sk ? Tk : kk("achievements:countsInWithMaxPerMinute", {
        where: Tk,
        max: Sk
      })
    }

    function Yk(kk, ek, Ck, Tk) {
      const wk = Tk.filter((kk => {
        var ek;
        return (null === (ek = (0, Sk.m)(kk)) || void 0 === ek ? void 0 : ek.scope) === Ck
      })).length;
      if (Ck === Xk.ib) return 1 === wk ? kk("achievements:toastBackfillAccountOne") : kk("achievements:toastBackfillAccountMany", {
        count: wk.toLocaleString(ek)
      });
      const Gk = ik(kk, Ck);
      return 1 === wk ? kk("achievements:toastBackfillOne", {
        game: Gk
      }) : kk("achievements:toastBackfillMany", {
        count: wk.toLocaleString(ek),
        game: Gk
      })
    }

    function dk(kk, ek, Ck) {
      const Xk = Ck.amount.toLocaleString(ek);
      return 1 === Ck.amount ? kk(`achievements:reward_${Ck.currency}_one`, {
        count: Xk
      }) : kk(`achievements:reward_${Ck.currency}_many`, {
        count: Xk
      })
    }

    function uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, Tk.i)((0, wk.B)(kk))
    }

    function Kk(kk, ek, Ck) {
      return uk(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Qk(kk, ek, Ck) : null
    }

    function Qk(kk, ek, Ck) {
      return Ck > 0 ? kk("achievements:seasonPassXp", {
        xp: Ck.toLocaleString(ek)
      }) : null
    }

    function Jk(kk, ek, Ck, Xk) {
      const Sk = null === Ck ? [] : [Ck];
      for (const Tk of Xk) Sk.push(dk(kk, ek, Tk));
      return Sk
    }

    function Pk(kk, ek, Ck, Xk) {
      return Jk(kk, ek, Kk(kk, ek, Ck), Xk)
    }

    function xk(kk, ek, Ck, Xk) {
      return Jk(kk, ek, Qk(kk, ek, Ck), Xk)
    }

    function ck(kk, ek, Ck, Xk, Sk) {
      const Tk = Pk(kk, ek, Ck, Xk);
      if (0 === Tk.length) return null;
      const wk = 1 === Tk.length ? Tk[0] : kk("achievements:claimAnd", {
        first: Tk.slice(0, -1).join(", "),
        last: Tk.at(-1)
      });
      return null === Sk ? wk : kk("achievements:toastClaimIn", {
        what: wk,
        game: ik(kk, Sk)
      })
    }

    function Ak(kk, ek) {
      return kk(`achievements:difficulty_${ek}`)
    }

    function yk(kk, ek) {
      return ek.hidden ? kk("achievements:secretTitle") : ek.definition.title
    }

    function Uk(kk, ek) {
      return kk("achievements:tier", {
        tier: `${ek.index}/${ek.count}`
      })
    }

    function Rk(kk, ek) {
      return ek.hidden ? ek.definition.hint ? kk("achievements:secretHint", {
        hint: ek.definition.hint
      }) : "" : ek.definition.description
    }

    function lk(kk, ek) {
      return null !== ek.unlockedAt || ek.hidden || null === ek.progressLimit ? null : kk(`achievements:progressLimit_${ek.progressLimit}`)
    }

    function pk(kk, ek, Ck) {
      const Xk = kk(`achievements:rarity_${Ck.tier}`);
      if (Ck.percent > 0 && Ck.percent < .1) return kk("achievements:rarityUnderTenth", {
        tier: Xk
      });
      const Sk = Ck.percent < 1 ? 1 : 0;
      return kk("achievements:rarityLine", {
        tier: Xk,
        percent: (Math.floor(Ck.percent * 10 ** Sk) / 10 ** Sk).toLocaleString(ek, {
          maximumFractionDigits: Sk
        })
      })
    }

    function nk(kk, ek) {
      return new Date(1e3 * ek).toLocaleDateString(kk, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function fk(kk, ek) {
      return new Date(ek).toLocaleDateString(kk, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Zk(kk, ek, Ck) {
      return kk(`achievements:timeLeft_${Ck.unit}`, {
        count: Ck.count.toLocaleString(ek)
      })
    }

    function ak(kk, ek, Ck) {
      return kk("achievements:endsIn", {
        time: Zk(kk, ek, Ck)
      })
    }

    function qk(kk, ek, Ck) {
      return kk("achievements:levelProgress", {
        value: Ck.xpIntoLevel.toLocaleString(ek),
        target: Ck.xpForNextLevel.toLocaleString(ek),
        next: (Ck.level + 1).toLocaleString(ek)
      })
    }
  },
  42730: (kk, ek, Ck) => {
    const Xk = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute over time","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Ck(1510).c)(Xk)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);