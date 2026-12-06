export const id = 276;
export const ids = [276];
export const modules = {
  44512: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      d: () => Os
    });
    var ks = ts(39294),
      os = ts(1428),
      Es = ts(39314),
      Ps = ts(1516);

    function Os(ss) {
      return `AchievementDifficulty-${ss}`
    }

    function zs(ss) {
      let {
        difficulty: Cs,
        labelShown: ts = !0
      } = ss;
      const {
        t: zs
      } = (0, os.F)(), hs = ks.e.indexOf(Cs) + 1;
      return (0, Ps.jsxs)("span", {
        className: `AchievementDifficultyPips ${Os(Cs)}`,
        children: [(0, Ps.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: ks.e.map(((ss, Cs) => (0, Ps.jsx)("span", {
            className: Cs < hs ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ss)))
        }), (0, Ps.jsx)("span", {
          className: ts ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Es.m)(zs, Cs)
        })]
      })
    }
  },
  39292: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ms
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(39297),
      Os = ts(39305),
      zs = ts(39294);
    const hs = new Map([
      [zs.cb, () => ts.e(341).then((() => ts(53963))).then((ss => ss.default))]
    ]);
    var ps = ts(1679),
      xs = ts(1516);
    const Ds = new Map;

    function qs(ss) {
      var Cs;
      const [ts, os] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        if (null === ss || Ds.has(ss) || ! function(ss) {
            return hs.has(ss)
          }(ss)) return;
        let Cs = !0;
        return async function(ss) {
          const Cs = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hs).get(ss);
          return Cs ? Cs().catch((Cs => (console.error(`Failed to load achievement art for ${ss}`, Cs), null))) : null
        }(ss).then((ts => {
          null !== ts && (Ds.set(ss, ts), Cs && os({
            scope: ss,
            art: ts
          }))
        })), () => {
          Cs = !1
        }
      }), [ss]), null === ss ? null : (null === ts || void 0 === ts ? void 0 : ts.scope) === ss ? ts.art : null !== (Cs = Ds.get(ss)) && void 0 !== Cs ? Cs : null
    }
    const fs = 128;
    let Hs = 0;

    function Ts(ss) {
      let {
        src: Cs,
        silhouette: ts
      } = ss;
      const [os] = (0, ks.useState)((() => Hs++)), [Es, Ps] = (0, ks.useState)(!1);
      if (Es) return null;
      const Os = `AchievementArtOutline${os}${ts?"Silhouette":""}`;
      return (0, xs.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, xs.jsxs)("filter", {
          id: Os,
          colorInterpolationFilters: "sRGB",
          children: [(0, xs.jsx)("feComponentTransfer", {
            in: ts ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, xs.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, xs.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), ts ? (0, xs.jsxs)(xs.Fragment, {
            children: [(0, xs.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, xs.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, xs.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, xs.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, xs.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Os), (0, xs.jsx)("image", {
          href: Cs,
          width: fs,
          height: fs,
          filter: `url(#${Os})`,
          onError: () => {
            Ps(!0)
          }
        })]
      })
    }
    const Ms = (0, ks.memo)((function(ss) {
      let {
        scope: Cs,
        id: ts,
        locked: ks,
        hidden: os = !1,
        lockBadge: zs = !0,
        className: hs
      } = ss;
      const Ds = qs(os ? null : Cs),
        fs = Ds && Object.hasOwn(Ds, ts) ? Ds[ts] : null,
        Hs = os ? null : function(ss, Cs) {
          var ts, ks;
          return null !== (ts = null === (ks = Ps.c.getDefinition((0, Os.e)(ss, Cs))) || void 0 === ks ? void 0 : ks.category) && void 0 !== ts ? ts : null
        }(Cs, ts);
      return (0, xs.jsxs)("span", {
        className: Es()("AchievementIcon", Hs && `AchievementTile-${Hs}`, hs, {
          AchievementIconLocked: ks
        }),
        "aria-hidden": "true",
        children: [(0, xs.jsxs)("span", {
          className: "AchievementIconFace",
          children: [os && (0, xs.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== fs && (0, xs.jsx)(Ts, {
            src: fs,
            silhouette: ks
          }, fs)]
        }), ks && zs && (0, xs.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, xs.jsx)(ps.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  44529: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(1516);

    function Os(ss) {
      let {
        value: Cs,
        target: ts,
        compact: ks = !1
      } = ss;
      const {
        t: Os,
        selectedLanguage: zs
      } = (0, Es.F)(), hs = Os("achievements:progress", {
        value: Cs.toLocaleString(zs.code),
        target: ts.toLocaleString(zs.code)
      });
      return (0, Ps.jsxs)("div", {
        className: os()("AchievementProgress", {
          Compact: ks
        }),
        children: [(0, Ps.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": ts,
          "aria-valuenow": Cs,
          "aria-valuetext": hs,
          children: (0, Ps.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Cs/ts)}%`
            }
          })
        }), (0, Ps.jsx)("span", {
          className: "AchievementProgressLabel",
          children: hs
        })]
      })
    }
  },
  44485: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => xs,
      g: () => hs,
      j: () => qs
    });
    var ks = ts(49),
      os = ts(44456);

    function Es(ss) {
      let {
        achRarities: Cs
      } = ss;
      return new Map(Object.entries(Cs).map((ss => {
        let [Cs, {
          achPercent: ts,
          achTier: ks
        }] = ss;
        return [Cs, {
          percent: ts,
          tier: ks
        }]
      })))
    }
    var Ps = ts(1824),
      Os = ts(1350),
      zs = ts(12);

    function hs() {
      const [ss, Cs] = (0, ks.useState)((() => os.achievementClientState.getSnapshot()));
      return (0, ks.useEffect)((() => (Cs(os.achievementClientState.getSnapshot()), os.achievementClientState.subscribe((() => {
        Cs(os.achievementClientState.getSnapshot())
      })))), []), ss
    }
    const ps = new class {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ss, this.now = Cs, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(Es(ss))
        }), (ss => {
          console.error("Failed to load achievement rarities", ss)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ss) {
        this.mocked = !0, this.set(Es(ss))
      }
      set(ss) {
        this.rarities = ss;
        for (const Cs of this.listeners) Cs()
      }
    }((async () => Ps.e.makeSocialApiRequest("/social/get-achievement-rarity", await Os.userContextManager.getCurrentUserContext())));

    function xs() {
      const [ss, Cs] = (0, ks.useState)((() => ps.get()));
      return (0, ks.useEffect)((() => (ps.load(), Cs(ps.get()), ps.subscribe((() => {
        Cs(ps.get())
      })))), []), ss
    }
    const Ds = (0, ks.createContext)(null);

    function qs() {
      const ss = (0, ks.useContext)(Ds),
        {
          gameState: Cs
        } = (0, zs.j)(["gameState"]),
        {
          hasRecord: ts
        } = hs();
      return null !== ss && void 0 !== ss ? ss : "inGame" === Cs && ts
    }
  },
  39314: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => Ps,
      C: () => fs,
      F: () => As,
      H: () => qs,
      I: () => Os,
      M: () => ps,
      N: () => xs,
      O: () => hs,
      R: () => us,
      d: () => ws,
      g: () => Xs,
      i: () => Hs,
      m: () => Ds,
      q: () => Ss,
      t: () => Ts,
      w: () => Ms
    });
    var ks = ts(1914),
      os = ts(39305),
      Es = ts(39294);

    function Ps(ss, Cs) {
      return ss(`achievements:set_${Cs}`)
    }

    function Os(ss, Cs, ts, ks) {
      const Os = ks.filter((ss => {
        var Cs;
        return (null === (Cs = (0, os.j)(ss)) || void 0 === Cs ? void 0 : Cs.scope) === ts
      })).length;
      if (ts === Es.cb) return 1 === Os ? ss("achievements:toastBackfillAccountOne") : ss("achievements:toastBackfillAccountMany", {
        count: Os.toLocaleString(Cs)
      });
      const zs = Ps(ss, ts);
      return 1 === Os ? ss("achievements:toastBackfillOne", {
        game: zs
      }) : ss("achievements:toastBackfillMany", {
        count: Os.toLocaleString(Cs),
        game: zs
      })
    }

    function zs(ss, Cs, ts) {
      const ks = ts.amount.toLocaleString(Cs);
      return 1 === ts.amount ? ss(`achievements:reward_${ts.currency}_one`, {
        count: ks
      }) : ss(`achievements:reward_${ts.currency}_many`, {
        count: ks
      })
    }

    function hs(ss, Cs, ts) {
      let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return ts <= 0 || null === (0, ks.h)(os) ? null : ss("achievements:seasonPassXp", {
        xp: ts.toLocaleString(Cs)
      })
    }

    function ps(ss, Cs, ts, ks) {
      const os = hs(ss, Cs, ts),
        Es = null === os ? [] : [os];
      for (const Ps of ks) Es.push(zs(ss, Cs, Ps));
      return Es
    }

    function xs(ss, Cs, ts, ks, os) {
      const Es = ps(ss, Cs, ts, ks);
      if (0 === Es.length) return null;
      const Os = 1 === Es.length ? Es[0] : ss("achievements:claimAnd", {
        first: Es.slice(0, -1).join(", "),
        last: Es.at(-1)
      });
      return null === os ? Os : ss("achievements:toastClaimIn", {
        what: Os,
        game: Ps(ss, os)
      })
    }

    function Ds(ss, Cs) {
      return ss(`achievements:difficulty_${Cs}`)
    }

    function qs(ss, Cs) {
      return Cs.hidden ? ss("achievements:secretTitle") : Cs.definition.title
    }

    function fs(ss, Cs) {
      return ss("achievements:tier", {
        tier: `${Cs.index}/${Cs.count}`
      })
    }

    function Hs(ss, Cs) {
      return Cs.hidden ? Cs.definition.hint ? ss("achievements:secretHint", {
        hint: Cs.definition.hint
      }) : "" : Cs.definition.description
    }

    function Ts(ss, Cs) {
      return null !== Cs.unlockedAt || Cs.hidden || null === Cs.progressLimit ? null : ss(`achievements:progressLimit_${Cs.progressLimit}`)
    }

    function Ms(ss, Cs, ts) {
      const ks = ss(`achievements:rarity_${ts.tier}`);
      if (ts.percent > 0 && ts.percent < .1) return ss("achievements:rarityUnderTenth", {
        tier: ks
      });
      const os = ts.percent < 1 ? 1 : 0;
      return ss("achievements:rarityLine", {
        tier: ks,
        percent: (Math.floor(ts.percent * 10 ** os) / 10 ** os).toLocaleString(Cs, {
          maximumFractionDigits: os
        })
      })
    }

    function ws(ss, Cs) {
      return new Date(1e3 * Cs).toLocaleDateString(ss, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Xs(ss, Cs) {
      return new Date(Cs).toLocaleDateString(ss, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function As(ss, Cs, ts) {
      return ss(`achievements:timeLeft_${ts.unit}`, {
        count: ts.count.toLocaleString(Cs)
      })
    }

    function Ss(ss, Cs, ts) {
      return ss("achievements:endsIn", {
        time: As(ss, Cs, ts)
      })
    }

    function us(ss, Cs, ts) {
      return ss("achievements:levelProgress", {
        value: ts.xpIntoLevel.toLocaleString(Cs),
        target: ts.xpForNextLevel.toLocaleString(Cs),
        next: (ts.level + 1).toLocaleString(Cs)
      })
    }
  },
  39280: (ss, Cs, ts) => {
    const ks = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public games only","progressLimit_publicGamesNotCreative":"Public games only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, ts(1428).c)(ks)
  },
  44553: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);