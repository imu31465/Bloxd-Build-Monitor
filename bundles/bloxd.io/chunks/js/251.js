export const id = 251;
export const ids = [250, 251];
export const modules = {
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
  39289: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ts,
      g: () => qs,
      k: () => Hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(39305),
      Ps = ts(39297),
      Os = ts(39316),
      zs = ts(1428),
      hs = ts(39292),
      ps = ts(39314),
      xs = ts(1516);

    function Ds(ss) {
      let {
        achievementKey: Cs,
        unlockedAt: ts
      } = ss;
      const {
        t: ks,
        selectedLanguage: os
      } = (0, zs.F)(), Os = (0, Es.j)(Cs), Ds = Ps.c.getDefinition(Cs);
      if (!Os || !Ds) return null;
      const qs = null === ts ? Ds.title : `${Ds.title}\n${ks("achievements:unlockedOn",{date:(0,ps.d)(os.code,ts)})}`;
      return (0, xs.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: qs,
        children: (0, xs.jsx)(hs.e, {
          scope: Os.scope,
          id: Os.name,
          locked: !1
        })
      })
    }

    function qs(ss) {
      let {
        unlock: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)();
      return null !== Cs.achKey ? (0, xs.jsx)(Ds, {
        achievementKey: Cs.achKey,
        unlockedAt: Cs.achUnlockedAt
      }) : (0, xs.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ts("achievements:secretTitle"),
        children: (0, xs.jsx)(fs, {
          scope: Cs.achScope
        })
      })
    }

    function fs(ss) {
      let {
        scope: Cs
      } = ss;
      return (0, xs.jsx)(hs.e, {
        scope: Cs,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Hs(ss) {
      return Ps.c.getKnownKeys(ss)
    }

    function Ts(ss) {
      let {
        showcase: Cs,
        compact: ts = !1,
        showsEmptySlots: ks = !1
      } = ss;
      const Es = Hs(Cs);
      return (0, xs.jsx)("div", {
        className: os()("AchievementShowcaseBanner", {
          Compact: ts
        }),
        children: Array.from({
          length: ks ? Os.h : Es.length
        }, ((ss, Cs) => {
          const ks = Cs < Es.length ? Es[Cs] : null,
            Os = null === ks ? null : Ps.c.getDefinition(ks);
          return (0, xs.jsxs)("div", {
            className: os()("AchievementShowcaseSlot", {
              Empty: null === Os
            }),
            children: [null !== ks && (0, xs.jsx)(Ds, {
              achievementKey: ks,
              unlockedAt: null
            }), !ts && Os && (0, xs.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: Os.title
            })]
          }, null !== ks && void 0 !== ks ? ks : `empty${Cs}`)
        }))
      })
    }
  },
  39276: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      ProfileCardAchievements: () => Ds,
      default: () => xs
    });
    ts(39280);
    var ks = ts(39333),
      os = ts(1428),
      Es = ts(1679),
      Ps = ts(39289),
      Os = ts(39314),
      zs = ts(39328),
      hs = ts(39331),
      ps = ts(1516);

    function xs(ss) {
      let {
        player: Cs
      } = ss;
      const ts = (0, zs.i)((0, zs.e)(Cs));
      return "loaded" === ts.status && null !== ts.response.achView && (0, hs.q)(ts.response.achView, !1) ? (0, ps.jsx)(Ds, {
        view: ts.response.achView
      }) : null
    }

    function Ds(ss) {
      var Cs;
      let {
        view: ts
      } = ss;
      const {
        t: zs,
        selectedLanguage: hs
      } = (0, os.F)();
      if (!ks.e && 0 === ts.achShowcase.length) return null;
      const xs = (0, ks.k)(null !== (Cs = ts.achXp) && void 0 !== Cs ? Cs : 0);
      return (0, ps.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [ks.e && (0, ps.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, Os.R)(zs, hs.code, xs),
          style: {
            color: (0, ks.g)(xs.level)
          },
          children: [(0, ps.jsx)(Es.c, {
            name: "trophy"
          }), zs("achievements:accountLevel", {
            level: xs.level.toLocaleString(hs.code)
          })]
        }), (0, ps.jsx)(Ps.d, {
          showcase: ts.achShowcase,
          compact: !0
        })]
      })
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
  39328: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ms,
      g: () => qs,
      i: () => ws
    });
    var ks = ts(49),
      os = ts(1985),
      Es = ts.n(os),
      Ps = ts(692),
      Os = ts(2126),
      zs = ts(1824),
      hs = ts(1994),
      ps = ts(1343);
    const xs = new(Es())({
        ttl: 6e4,
        max: 100
      }),
      Ds = new Set;

    function qs() {
      xs.clear();
      for (const ss of Ds) ss()
    }

    function fs(ss) {
      var Cs, ts, ks;
      return `${null!==(Cs=ss.playerUrlId)&&void 0!==Cs?Cs:""}|${null!==(ts=ss.playerLowerCaseName)&&void 0!==ts?ts:""}|${null!==(ks=ss.achScope)&&void 0!==ks?ks:""}|${!0===ss.achAll}`
    }
    const Hs = new Set([420, 435]);

    function Ts(ss, Cs) {
      const ts = fs(Cs),
        ks = xs.get(ts);
      if ((null === ks || void 0 === ks ? void 0 : ks.userContext) === ss) return ks.response;
      const os = zs.e.makeSocialApiRequest("/social/get-player-achievements", ss, Cs).then((ss => function(ss) {
        var Cs, ts;
        return null === ss.achView ? ss : {
          ...ss,
          achReleasedScopes: null !== (Cs = ss.achReleasedScopes) && void 0 !== Cs ? Cs : [],
          achOwnAll: null !== (ts = ss.achOwnAll) && void 0 !== ts ? ts : null
        }
      }(ss)));
      return xs.set(ts, {
        userContext: ss,
        response: os
      }), os.catch((ss => {
        var Cs;
        ! function(ss) {
          ss instanceof Ps.b && Hs.has(ss.httpCode) || (0, Os.reportClientError)("uncaught", ss, `achievements_${(0,hs.d)(ss)}`)
        }(ss), (null === (Cs = xs.get(ts)) || void 0 === Cs ? void 0 : Cs.response) === os && xs.delete(ts)
      })), os
    }

    function Ms(ss) {
      return ss.urlId ? {
        playerUrlId: ss.urlId
      } : {
        playerLowerCaseName: ss.name.toLowerCase()
      }
    }

    function ws(ss) {
      const {
        userContext: Cs,
        isUserContextUpdating: ts
      } = (0, ps.b)(), os = null === ss || void 0 === ss ? void 0 : ss.playerUrlId, Es = null === ss || void 0 === ss ? void 0 : ss.playerLowerCaseName, Ps = null === ss || void 0 === ss ? void 0 : ss.achScope, Os = null === ss || void 0 === ss ? void 0 : ss.achAll, zs = ss && fs(ss), [hs, xs] = (0, ks.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [qs, Hs] = (0, ks.useState)(0);
      return (0, ks.useEffect)((() => {
        const ss = () => {
          Hs((ss => ss + 1))
        };
        return Ds.add(ss), () => {
          Ds.delete(ss)
        }
      }), []), (0, ks.useEffect)((() => {
        if (null === zs || ts) return;
        let ss = !0;
        return xs((ss => ss.key === zs && ss.userContext === Cs && "loaded" === ss.state.status ? ss : {
          key: zs,
          userContext: Cs,
          state: {
            status: "loading"
          }
        })), Ts(Cs, {
          playerUrlId: os,
          playerLowerCaseName: Es,
          achScope: Ps,
          achAll: Os
        }).then((ts => {
          ss && xs({
            key: zs,
            userContext: Cs,
            state: {
              status: "loaded",
              response: ts
            }
          })
        })).catch((ts => {
          console.error("Failed to load player achievements", ts), ss && xs({
            key: zs,
            userContext: Cs,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ss = !1
        }
      }), [zs, ts, Cs, qs]), hs.key === zs ? hs.state : {
        status: "loading"
      }
    }
  },
  39331: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ds,
      g: () => zs,
      k: () => xs,
      l: () => hs,
      p: () => Ps,
      q: () => Os
    });
    var ks = ts(39297),
      os = ts(39294),
      Es = ts(39305);

    function Ps(ss) {
      return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
    }

    function Os(ss, Cs) {
      var ts;
      return Cs || (null !== (ts = ss.achXp) && void 0 !== ts ? ts : 0) > 0 || Ps(ss)
    }

    function zs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.c;
      const ts = [],
        Ps = [];
      let Os = 0;
      for (const ks of ss) {
        const ss = Cs.getDefinition(ks);
        ss && (Cs.isClaimableIn(ks, []) ? (ts.push(ks), Os += (0, os.Y)(ss)) : Ps.push((0, Es.j)(ks).scope))
      }
      if (0 === ts.length && 0 === Ps.length) return null;
      const zs = new Set(Ps);
      return {
        keys: ts,
        xp: Os,
        inGames: Ps.length,
        inGameScope: 1 === zs.size ? [...zs][0] : null
      }
    }

    function hs(ss) {
      return ss.achSets.filter((ss => ss.achScope !== os.cb && ss.achUnlocked > 0)).sort(((ss, Cs) => Cs.achUnlocked - ss.achUnlocked || Cs.achUnlocked / Cs.achTotal - ss.achUnlocked / ss.achTotal))
    }
    const ps = 4;

    function xs(ss) {
      return ss > ps + 1 ? ps : ss
    }

    function Ds(ss) {
      return ss.achRecent.filter((Cs => null === Cs.achKey || !ss.achShowcase.includes(Cs.achKey)))
    }
  },
  36629: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    const ks = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);