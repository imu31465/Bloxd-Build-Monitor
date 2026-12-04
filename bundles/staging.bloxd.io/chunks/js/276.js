export const id = 276;
export const ids = [276];
export const modules = {
  44466: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs,
      g: () => gs
    });
    var Ps = qs(39141),
      as = qs(1467),
      Ys = qs(39166),
      bs = qs(1552);

    function gs(ss) {
      return `AchievementDifficulty-${ss}`
    }

    function vs(ss) {
      let {
        difficulty: Ms,
        labelShown: qs = !0
      } = ss;
      const {
        t: vs
      } = (0, as.H)(), Fs = Ps.f.indexOf(Ms) + 1;
      return (0, bs.jsxs)("span", {
        className: `AchievementDifficultyPips ${gs(Ms)}`,
        children: [(0, bs.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Ps.f.map(((ss, Ms) => (0, bs.jsx)("span", {
            className: Ms < Fs ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ss)))
        }), (0, bs.jsx)("span", {
          className: qs ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Ys.i)(vs, Ms)
        })]
      })
    }
  },
  39136: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ds
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(39149),
      gs = qs(39154),
      vs = qs(39141);
    const Fs = new Map([
      [vs.V, () => qs.e(341).then((() => qs(53998))).then((ss => ss.default))]
    ]);
    var zs = qs(1713),
      Xs = qs(1552);
    const ds = new Map;

    function os(ss) {
      var Ms;
      const [qs, as] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        if (null === ss || ds.has(ss) || ! function(ss) {
            return Fs.has(ss)
          }(ss)) return;
        let Ms = !0;
        return async function(ss) {
          const Ms = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fs).get(ss);
          return Ms ? Ms().catch((Ms => (console.error(`Failed to load achievement art for ${ss}`, Ms), null))) : null
        }(ss).then((qs => {
          null !== qs && (ds.set(ss, qs), Ms && as({
            scope: ss,
            art: qs
          }))
        })), () => {
          Ms = !1
        }
      }), [ss]), null === ss ? null : (null === qs || void 0 === qs ? void 0 : qs.scope) === ss ? qs.art : null !== (Ms = ds.get(ss)) && void 0 !== Ms ? Ms : null
    }
    const Bs = 128;
    let Os = 0;

    function is(ss) {
      let {
        src: Ms,
        silhouette: qs
      } = ss;
      const [as] = (0, Ps.useState)((() => Os++)), [Ys, bs] = (0, Ps.useState)(!1);
      if (Ys) return null;
      const gs = `AchievementArtOutline${as}${qs?"Silhouette":""}`;
      return (0, Xs.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Xs.jsxs)("filter", {
          id: gs,
          colorInterpolationFilters: "sRGB",
          children: [(0, Xs.jsx)("feComponentTransfer", {
            in: qs ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Xs.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Xs.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), qs ? (0, Xs.jsxs)(Xs.Fragment, {
            children: [(0, Xs.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Xs.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Xs.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Xs.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Xs.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, gs), (0, Xs.jsx)("image", {
          href: Ms,
          width: Bs,
          height: Bs,
          filter: `url(#${gs})`,
          onError: () => {
            bs(!0)
          }
        })]
      })
    }
    const Ds = (0, Ps.memo)((function(ss) {
      let {
        scope: Ms,
        id: qs,
        locked: Ps,
        hidden: as = !1,
        lockBadge: vs = !0,
        className: Fs
      } = ss;
      const ds = os(as ? null : Ms),
        Bs = ds && Object.hasOwn(ds, qs) ? ds[qs] : null,
        Os = as ? null : function(ss, Ms) {
          var qs, Ps;
          return null !== (qs = null === (Ps = bs.g.getDefinition((0, gs.h)(ss, Ms))) || void 0 === Ps ? void 0 : Ps.category) && void 0 !== qs ? qs : null
        }(Ms, qs);
      return (0, Xs.jsxs)("span", {
        className: Ys()("AchievementIcon", Os && `AchievementTile-${Os}`, Fs, {
          AchievementIconLocked: Ps
        }),
        "aria-hidden": "true",
        children: [(0, Xs.jsxs)("span", {
          className: "AchievementIconFace",
          children: [as && (0, Xs.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Bs && (0, Xs.jsx)(is, {
            src: Bs,
            silhouette: Ps
          }, Bs)]
        }), Ps && vs && (0, Xs.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Xs.jsx)(zs.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  44483: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(1552);

    function gs(ss) {
      let {
        value: Ms,
        target: qs,
        compact: Ps = !1
      } = ss;
      const {
        t: gs,
        selectedLanguage: vs
      } = (0, Ys.H)(), Fs = gs("achievements:progress", {
        value: Ms.toLocaleString(vs.code),
        target: qs.toLocaleString(vs.code)
      });
      return (0, bs.jsxs)("div", {
        className: as()("AchievementProgress", {
          Compact: Ps
        }),
        children: [(0, bs.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": qs,
          "aria-valuenow": Ms,
          "aria-valuetext": Fs,
          children: (0, bs.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Ms/qs)}%`
            }
          })
        }), (0, bs.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Fs
        })]
      })
    }
  },
  44436: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs,
      h: () => Fs,
      i: () => os
    });
    var Ps = qs(60),
      as = qs(44400);

    function Ys(ss) {
      let {
        achRarities: Ms
      } = ss;
      return new Map(Object.entries(Ms).map((ss => {
        let [Ms, {
          achPercent: qs,
          achTier: Ps
        }] = ss;
        return [Ms, {
          percent: qs,
          tier: Ps
        }]
      })))
    }
    var bs = qs(1831),
      gs = qs(1377),
      vs = qs(25);

    function Fs() {
      const [ss, Ms] = (0, Ps.useState)((() => as.achievementClientState.getSnapshot()));
      return (0, Ps.useEffect)((() => (Ms(as.achievementClientState.getSnapshot()), as.achievementClientState.subscribe((() => {
        Ms(as.achievementClientState.getSnapshot())
      })))), []), ss
    }
    const zs = new class {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ss, this.now = Ms, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      load() {
        const ss = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ss - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ss, this.fetchRarities().then((ss => {
          this.mocked || this.set(Ys(ss))
        }), (ss => {
          console.error("Failed to load achievement rarities", ss)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ss) {
        this.mocked = !0, this.set(Ys(ss))
      }
      set(ss) {
        this.rarities = ss;
        for (const Ms of this.listeners) Ms()
      }
    }((async () => bs.e.makeSocialApiRequest("/social/get-achievement-rarity", await gs.userContextManager.getCurrentUserContext())));

    function Xs() {
      const [ss, Ms] = (0, Ps.useState)((() => zs.get()));
      return (0, Ps.useEffect)((() => (zs.load(), Ms(zs.get()), zs.subscribe((() => {
        Ms(zs.get())
      })))), []), ss
    }
    const ds = (0, Ps.createContext)(null);

    function os() {
      const ss = (0, Ps.useContext)(ds),
        {
          gameState: Ms
        } = (0, vs.p)(["gameState"]),
        {
          hasRecord: qs
        } = Fs();
      return null !== ss && void 0 !== ss ? ss : "inGame" === Ms && qs
    }
  },
  39166: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => Zs,
      B: () => os,
      C: () => gs,
      D: () => zs,
      G: () => Xs,
      K: () => Fs,
      N: () => Qs,
      b: () => ts,
      f: () => Gs,
      g: () => Os,
      i: () => ds,
      l: () => Us,
      p: () => is,
      r: () => Ds,
      u: () => bs,
      w: () => Bs
    });
    var Ps = qs(1917),
      as = qs(39154),
      Ys = qs(39141);

    function bs(ss, Ms) {
      return ss(`achievements:set_${Ms}`)
    }

    function gs(ss, Ms, qs, Ps) {
      const gs = Ps.filter((ss => {
        var Ms;
        return (null === (Ms = (0, as.k)(ss)) || void 0 === Ms ? void 0 : Ms.scope) === qs
      })).length;
      if (qs === Ys.V) return 1 === gs ? ss("achievements:toastBackfillAccountOne") : ss("achievements:toastBackfillAccountMany", {
        count: gs.toLocaleString(Ms)
      });
      const vs = bs(ss, qs);
      return 1 === gs ? ss("achievements:toastBackfillOne", {
        game: vs
      }) : ss("achievements:toastBackfillMany", {
        count: gs.toLocaleString(Ms),
        game: vs
      })
    }

    function vs(ss, Ms, qs) {
      const Ps = qs.amount.toLocaleString(Ms);
      return 1 === qs.amount ? ss(`achievements:reward_${qs.currency}_one`, {
        count: Ps
      }) : ss(`achievements:reward_${qs.currency}_many`, {
        count: Ps
      })
    }

    function Fs(ss, Ms, qs) {
      let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return qs <= 0 || null === (0, Ps.f)(as) ? null : ss("achievements:seasonPassXp", {
        xp: qs.toLocaleString(Ms)
      })
    }

    function zs(ss, Ms, qs, Ps) {
      const as = Fs(ss, Ms, qs),
        Ys = null === as ? [] : [as];
      for (const bs of Ps) Ys.push(vs(ss, Ms, bs));
      return Ys
    }

    function Xs(ss, Ms, qs, Ps, as) {
      const Ys = zs(ss, Ms, qs, Ps);
      if (0 === Ys.length) return null;
      const gs = 1 === Ys.length ? Ys[0] : ss("achievements:claimAnd", {
        first: Ys.slice(0, -1).join(", "),
        last: Ys.at(-1)
      });
      return null === as ? gs : ss("achievements:toastClaimIn", {
        what: gs,
        game: bs(ss, as)
      })
    }

    function ds(ss, Ms) {
      return ss(`achievements:difficulty_${Ms}`)
    }

    function os(ss, Ms) {
      return Ms.hidden ? ss("achievements:secretTitle") : Ms.definition.title
    }

    function Bs(ss, Ms) {
      return ss("achievements:tier", {
        tier: `${Ms.index}/${Ms.count}`
      })
    }

    function Os(ss, Ms) {
      return Ms.hidden ? Ms.definition.hint ? ss("achievements:secretHint", {
        hint: Ms.definition.hint
      }) : "" : Ms.definition.description
    }

    function is(ss, Ms) {
      return null !== Ms.unlockedAt || Ms.hidden || null === Ms.progressLimit ? null : ss(`achievements:progressLimit_${Ms.progressLimit}`)
    }

    function Ds(ss, Ms, qs) {
      const Ps = ss(`achievements:rarity_${qs.tier}`);
      if (qs.percent > 0 && qs.percent < .1) return ss("achievements:rarityUnderTenth", {
        tier: Ps
      });
      const as = qs.percent < 1 ? 1 : 0;
      return ss("achievements:rarityLine", {
        tier: Ps,
        percent: (Math.floor(qs.percent * 10 ** as) / 10 ** as).toLocaleString(Ms, {
          maximumFractionDigits: as
        })
      })
    }

    function ts(ss, Ms) {
      return new Date(1e3 * Ms).toLocaleDateString(ss, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Gs(ss, Ms) {
      return new Date(Ms).toLocaleDateString(ss, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Zs(ss, Ms, qs) {
      return ss(`achievements:timeLeft_${qs.unit}`, {
        count: qs.count.toLocaleString(Ms)
      })
    }

    function Us(ss, Ms, qs) {
      return ss("achievements:endsIn", {
        time: Zs(ss, Ms, qs)
      })
    }

    function Qs(ss, Ms, qs) {
      return ss("achievements:levelProgress", {
        value: qs.xpIntoLevel.toLocaleString(Ms),
        target: qs.xpForNextLevel.toLocaleString(Ms),
        next: (qs.level + 1).toLocaleString(Ms)
      })
    }
  },
  39122: (ss, Ms, qs) => {
    const Ps = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public games only","progressLimit_publicGamesNotCreative":"Public games only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, qs(1467).d)(Ps)
  },
  44502: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);