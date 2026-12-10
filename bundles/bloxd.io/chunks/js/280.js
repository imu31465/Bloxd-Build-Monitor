export const id = 280;
export const ids = [280];
export const modules = {
  40014: (ff, tf, If) => {
    If.d(tf, {
      e: () => wf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(40019),
      Ef = If(4145),
      af = If(4147);
    const df = new Map([
      [af.bb, () => If.e(320).then((() => If(52859))).then((ff => ff.default))]
    ]);
    var sf = If(1686),
      Df = If(1474);
    const zf = new Map;

    function uf(ff) {
      var tf;
      const [If, ef] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        if (null === ff || zf.has(ff) || ! function(ff) {
            return df.has(ff)
          }(ff)) return;
        let tf = !0;
        return async function(ff) {
          const tf = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df).get(ff);
          return tf ? tf().catch((tf => (console.error(`Failed to load achievement art for ${ff}`, tf), null))) : null
        }(ff).then((If => {
          null !== If && (zf.set(ff, If), tf && ef({
            scope: ff,
            art: If
          }))
        })), () => {
          tf = !1
        }
      }), [ff]), null === ff ? null : (null === If || void 0 === If ? void 0 : If.scope) === ff ? If.art : null !== (tf = zf.get(ff)) && void 0 !== tf ? tf : null
    }
    const Xf = 128;
    let of = 0;

    function Cf(ff) {
      let {
        src: tf,
        silhouette: If
      } = ff;
      const [ef] = (0, bf.useState)((() => of ++)), [Lf, nf] = (0, bf.useState)(!1);
      if (Lf) return null;
      const Ef = `AchievementArtOutline${ef}${If?"Silhouette":""}`;
      return (0, Df.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Df.jsxs)("filter", {
          id: Ef,
          colorInterpolationFilters: "sRGB",
          children: [(0, Df.jsx)("feComponentTransfer", {
            in: If ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Df.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Df.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), If ? (0, Df.jsxs)(Df.Fragment, {
            children: [(0, Df.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Df.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Df.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Df.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Df.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Ef), (0, Df.jsx)("image", {
          href: tf,
          width: Xf,
          height: Xf,
          filter: `url(#${Ef})`,
          onError: () => {
            nf(!0)
          }
        })]
      })
    }
    const wf = (0, bf.memo)((function(ff) {
      let {
        scope: tf,
        id: If,
        locked: bf,
        hidden: ef = !1,
        lockBadge: af = !0,
        className: df
      } = ff;
      const zf = uf(ef ? null : tf),
        Xf = zf && Object.hasOwn(zf, If) ? zf[If] : null,
        of = ef ? null : function(ff, tf) {
          var If, bf;
          return null !== (If = null === (bf = nf.g.getDefinition((0, Ef.i)(ff, tf))) || void 0 === bf ? void 0 : bf.category) && void 0 !== If ? If : null
        }(tf, If);
      return (0, Df.jsxs)("span", {
        className: Lf()("AchievementIcon", of && `AchievementTile-${of}`, df, {
          AchievementIconLocked: bf
        }),
        "aria-hidden": "true",
        children: [(0, Df.jsxs)("span", {
          className: "AchievementIconFace",
          children: [ef && (0, Df.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Xf && (0, Df.jsx)(Cf, {
            src: Xf,
            silhouette: bf
          }, Xf)]
        }), bf && af && (0, Df.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Df.jsx)(sf.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  40035: (ff, tf, If) => {
    If.d(tf, {
      B: () => of,
      C: () => df,
      G: () => zf,
      I: () => uf,
      M: () => Df,
      O: () => Kf,
      c: () => rf,
      d: () => Tf,
      e: () => af,
      h: () => wf,
      j: () => Xf,
      n: () => kf,
      r: () => Uf,
      s: () => Jf,
      u: () => nf,
      x: () => Cf,
      y: () => Of
    });
    var bf = If(4147),
      ef = If(4145),
      Lf = If(4657);

    function nf(ff, tf) {
      return ff(`achievements:set_${tf}`)
    }
    const Ef = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function af(ff, tf, If) {
      let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Lf = ff(Ef[tf], {
        game: nf(ff, If),
        minutes: bf.l
      });
      return null === ef ? Lf : ff("achievements:countsInWithMaxPerMinute", {
        where: Lf,
        max: ef
      })
    }

    function df(ff, tf, If, Lf) {
      const Ef = Lf.filter((ff => {
        var tf;
        return (null === (tf = (0, ef.o)(ff)) || void 0 === tf ? void 0 : tf.scope) === If
      })).length;
      if (If === bf.bb) return 1 === Ef ? ff("achievements:toastBackfillAccountOne") : ff("achievements:toastBackfillAccountMany", {
        count: Ef.toLocaleString(tf)
      });
      const af = nf(ff, If);
      return 1 === Ef ? ff("achievements:toastBackfillOne", {
        game: af
      }) : ff("achievements:toastBackfillMany", {
        count: Ef.toLocaleString(tf),
        game: af
      })
    }

    function sf(ff, tf, If) {
      const bf = If.amount.toLocaleString(tf);
      return 1 === If.amount ? ff(`achievements:reward_${If.currency}_one`, {
        count: bf
      }) : ff(`achievements:reward_${If.currency}_many`, {
        count: bf
      })
    }

    function Df(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return If <= 0 || null === (0, Lf.d)(bf) ? null : ff("achievements:seasonPassXp", {
        xp: If.toLocaleString(tf)
      })
    }

    function zf(ff, tf, If, bf) {
      const ef = Df(ff, tf, If),
        Lf = null === ef ? [] : [ef];
      for (const nf of bf) Lf.push(sf(ff, tf, nf));
      return Lf
    }

    function uf(ff, tf, If, bf, ef) {
      const Lf = zf(ff, tf, If, bf);
      if (0 === Lf.length) return null;
      const Ef = 1 === Lf.length ? Lf[0] : ff("achievements:claimAnd", {
        first: Lf.slice(0, -1).join(", "),
        last: Lf.at(-1)
      });
      return null === ef ? Ef : ff("achievements:toastClaimIn", {
        what: Ef,
        game: nf(ff, ef)
      })
    }

    function Xf(ff, tf) {
      return ff(`achievements:difficulty_${tf}`)
    }

    function of(ff, tf) {
      return tf.hidden ? ff("achievements:secretTitle") : tf.definition.title
    }

    function Cf(ff, tf) {
      return ff("achievements:tier", {
        tier: `${tf.index}/${tf.count}`
      })
    }

    function wf(ff, tf) {
      return tf.hidden ? tf.definition.hint ? ff("achievements:secretHint", {
        hint: tf.definition.hint
      }) : "" : tf.definition.description
    }

    function Uf(ff, tf) {
      return null !== tf.unlockedAt || tf.hidden || null === tf.progressLimit ? null : ff(`achievements:progressLimit_${tf.progressLimit}`)
    }

    function Jf(ff, tf, If) {
      const bf = ff(`achievements:rarity_${If.tier}`);
      if (If.percent > 0 && If.percent < .1) return ff("achievements:rarityUnderTenth", {
        tier: bf
      });
      const ef = If.percent < 1 ? 1 : 0;
      return ff("achievements:rarityLine", {
        tier: bf,
        percent: (Math.floor(If.percent * 10 ** ef) / 10 ** ef).toLocaleString(tf, {
          maximumFractionDigits: ef
        })
      })
    }

    function rf(ff, tf) {
      return new Date(1e3 * tf).toLocaleDateString(ff, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Tf(ff, tf) {
      return new Date(tf).toLocaleDateString(ff, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Of(ff, tf, If) {
      return ff(`achievements:timeLeft_${If.unit}`, {
        count: If.count.toLocaleString(tf)
      })
    }

    function kf(ff, tf, If) {
      return ff("achievements:endsIn", {
        time: Of(ff, tf, If)
      })
    }

    function Kf(ff, tf, If) {
      return ff("achievements:levelProgress", {
        value: If.xpIntoLevel.toLocaleString(tf),
        target: If.xpForNextLevel.toLocaleString(tf),
        next: (If.level + 1).toLocaleString(tf)
      })
    }
  },
  40001: (ff, tf, If) => {
    const bf = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, If(1379).b)(bf)
  },
  40050: (ff, tf, If) => {
    If.d(tf, {
      e: () => Tf,
      g: () => of,
      i: () => Of
    });
    var bf = If(77),
      ef = If(2013),
      Lf = If.n(ef),
      nf = If(723),
      Ef = If(730),
      af = If(2200),
      df = If(1827),
      sf = If(2025),
      Df = If(2020),
      zf = If(1299);
    const uf = new(Lf())({
        ttl: 6e4,
        max: 100
      }),
      Xf = new Set;

    function of() {
      uf.clear();
      for (const ff of Xf) ff()
    }

    function Cf(ff) {
      var tf, If, bf;
      return `${null!==(tf=ff.playerUrlId)&&void 0!==tf?tf:""}|${null!==(If=ff.playerLowerCaseName)&&void 0!==If?If:""}|${null!==(bf=ff.achScope)&&void 0!==bf?bf:""}|${!0===ff.achAll}`
    }
    const wf = new Set([420, 435]),
      Uf = new WeakSet;
    const Jf = 1500;

    function rf(ff, tf) {
      const If = Cf(tf),
        bf = uf.get(If);
      if ((null === bf || void 0 === bf ? void 0 : bf.userContext) === ff) return bf.response;
      const ef = async function(ff, tf) {
        try {
          return await ff()
        } catch (bf) {
          var If;
          if (!(bf instanceof nf.d) || 429 !== bf.httpCode) throw bf;
          if (await (0, Ef.J)((0, sf.j)(Math.max(Jf, null !== (If = bf.retryAfterMs) && void 0 !== If ? If : 0))), !tf()) throw Uf.add(bf), bf;
          return ff()
        }
      }((() => df.d.makeSocialApiRequest("/social/get-player-achievements", ff, tf)), (() => {
        var ff;
        return (null === (ff = uf.get(If)) || void 0 === ff ? void 0 : ff.response) === ef
      })).then((ff => function(ff) {
        var tf, If;
        return null === ff.achView ? ff : {
          ...ff,
          achReleasedScopes: null !== (tf = ff.achReleasedScopes) && void 0 !== tf ? tf : [],
          achOwnAll: null !== (If = ff.achOwnAll) && void 0 !== If ? If : null
        }
      }(ff)));
      return uf.set(If, {
        userContext: ff,
        response: ef
      }), ef.catch((ff => {
        var tf;
        ! function(ff) {
          ff instanceof nf.d && wf.has(ff.httpCode) || ff instanceof Error && Uf.has(ff) || (0, af.reportClientError)("uncaught", ff, `achievements_${(0,Df.e)(ff)}`)
        }(ff), (null === (tf = uf.get(If)) || void 0 === tf ? void 0 : tf.response) === ef && uf.delete(If)
      })), ef
    }

    function Tf(ff) {
      return ff.urlId ? {
        playerUrlId: ff.urlId
      } : {
        playerLowerCaseName: ff.name.toLowerCase()
      }
    }

    function Of(ff) {
      const {
        userContext: tf,
        isUserContextUpdating: If
      } = (0, zf.c)(), ef = null === ff || void 0 === ff ? void 0 : ff.playerUrlId, Lf = null === ff || void 0 === ff ? void 0 : ff.playerLowerCaseName, nf = null === ff || void 0 === ff ? void 0 : ff.achScope, Ef = null === ff || void 0 === ff ? void 0 : ff.achAll, af = ff && Cf(ff), [df, sf] = (0, bf.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Df, uf] = (0, bf.useState)(0);
      return (0, bf.useEffect)((() => {
        const ff = () => {
          uf((ff => ff + 1))
        };
        return Xf.add(ff), () => {
          Xf.delete(ff)
        }
      }), []), (0, bf.useEffect)((() => {
        if (null === af || If) return;
        let ff = !0;
        return sf((ff => ff.key === af && ff.userContext === tf && "loaded" === ff.state.status ? ff : {
          key: af,
          userContext: tf,
          state: {
            status: "loading"
          }
        })), rf(tf, {
          playerUrlId: ef,
          playerLowerCaseName: Lf,
          achScope: nf,
          achAll: Ef
        }).then((If => {
          ff && sf({
            key: af,
            userContext: tf,
            state: {
              status: "loaded",
              response: If
            }
          })
        })).catch((If => {
          console.error("Failed to load player achievements", If), ff && sf({
            key: af,
            userContext: tf,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ff = !1
        }
      }), [af, If, tf, Df]), df.key === af ? df.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);