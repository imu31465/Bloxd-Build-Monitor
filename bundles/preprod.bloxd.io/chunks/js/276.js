export const id = 276;
export const ids = [276];
export const modules = {
  39366: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => cs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(39378),
      Xs = xs(39389),
      rs = xs(39395),
      Es = xs(39369);
    const qs = new Map;

    function Ns(ss) {
      const ds = `${ss.palette.join(",")}|${ss.pixels}`;
      let xs = qs.get(ds);
      if (void 0 === xs) {
        const fs = document.createElement("canvas");
        fs.width = Es.g, fs.height = Es.g;
        const Bs = fs.getContext("2d");
        (0, Ys.e)(ss).forEach(((ss, ds) => {
          null !== ss && (Bs.fillStyle = ss, Bs.fillRect(ds % Es.g, Math.floor(ds / Es.g), 1, 1))
        })), xs = fs.toDataURL(), qs.set(ds, xs)
      }
      return xs
    }
    var Ks = xs(39387);
    const ws = new Map(Ks.d.map((ss => {
        let {
          set: ds,
          loadIcons: xs
        } = ss;
        return [ds.scope, xs]
      }))),
      Ls = new Map;

    function Vs(ss) {
      return ws.has(ss)
    }

    function Fs(ss) {
      const ds = ws.get(ss);
      if (!ds) return Promise.resolve(null);
      let xs = Ls.get(ss);
      return xs || (xs = ds().catch((ds => (console.error(`Failed to load achievement icons for ${ss}`, ds), Ls.delete(ss), null))), Ls.set(ss, xs)), xs
    }
    const is = new Map([
      [Es._, () => xs.e(342).then((() => xs(53964))).then((ss => ss.default))]
    ]);

    function Os(ss) {
      return "svg" in ss
    }
    var ps = xs(1676),
      us = xs(1518);
    const gs = (0, Ys.f)({
        palette: {
          a: "#b9bdc8",
          b: "#8a8f9e",
          c: "#5d6272"
        },
        grid: ["..aa..", ".aabb.", "aabbbc", ".abbc.", "..bc..", "..cc.."]
      }),
      es = new Map;

    function Rs(ss) {
      var ds;
      const [xs, Bs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        if (null === ss || es.has(ss) || ! function(ss) {
            return Vs(ss) || is.has(ss)
          }(ss)) return;
        let ds = !0;
        return async function(ss) {
          const ds = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : is).get(ss),
            [xs, fs] = await Promise.all([Fs(ss), ds ? ds().catch((ds => (console.error(`Failed to load achievement art for ${ss}`, ds), null))) : null]);
          if (ds && !fs || Vs(ss) && !xs) return null;
          if (!fs) return xs;
          const Bs = {
            ...xs
          };
          for (const Gs of Object.keys(fs)) Bs[Gs] = {
            svg: fs[Gs]
          };
          return Bs
        }(ss).then((xs => {
          null !== xs && (es.set(ss, xs), ds && Bs({
            scope: ss,
            art: xs
          }))
        })), () => {
          ds = !1
        }
      }), [ss]), null === ss ? null : (null === xs || void 0 === xs ? void 0 : xs.scope) === ss ? xs.art : null !== (ds = es.get(ss)) && void 0 !== ds ? ds : null
    }
    const Ss = 128;
    let bs = 0;

    function Ws(ss) {
      let {
        src: ds,
        silhouette: xs
      } = ss;
      const [Bs] = (0, fs.useState)((() => bs++)), Gs = `AchievementArtOutline${Bs}${xs?"Silhouette":""}`;
      return (0, us.jsxs)("svg", {
        className: "AchievementIconArt AchievementIconVector",
        viewBox: "-8 -8 144 144",
        children: [(0, us.jsxs)("filter", {
          id: Gs,
          colorInterpolationFilters: "sRGB",
          children: [(0, us.jsx)("feComponentTransfer", {
            in: xs ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, us.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, us.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), xs ? (0, us.jsxs)(us.Fragment, {
            children: [(0, us.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, us.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, us.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, us.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, us.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Gs), (0, us.jsx)("image", {
          href: ds,
          width: Ss,
          height: Ss,
          filter: `url(#${Gs})`
        })]
      })
    }
    const cs = (0, fs.memo)((function(ss) {
      var ds;
      let {
        scope: xs,
        id: fs,
        locked: Bs,
        hidden: Ys = !1,
        lockBadge: Es = !0,
        className: qs
      } = ss;
      const Ks = Rs(Ys ? null : xs),
        ws = null !== (ds = Ks && Object.hasOwn(Ks, fs) ? Ks[fs] : null) && void 0 !== ds ? ds : gs,
        Ls = Ys ? null : function(ss, ds) {
          var xs, fs;
          return null !== (xs = null === (fs = Xs.f.getDefinition((0, rs.c)(ss, ds))) || void 0 === fs ? void 0 : fs.category) && void 0 !== xs ? xs : null
        }(xs, fs);
      return (0, us.jsxs)("span", {
        className: Gs()("AchievementIcon", Ls && `AchievementTile-${Ls}`, qs, {
          AchievementIconLocked: Bs
        }),
        "aria-hidden": "true",
        children: [(0, us.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Ys && (0, us.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), !Ys && (Os(ws) ? (0, us.jsx)(Ws, {
            src: ws.svg,
            silhouette: Bs
          }) : (0, us.jsx)("img", {
            className: "AchievementIconArt AchievementIconPixels",
            src: Ns(ws),
            alt: "",
            draggable: !1
          }))]
        }), Bs && Es && (0, us.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, us.jsx)(ps.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  39398: (ss, ds, xs) => {
    xs.d(ds, {
      C: () => ws,
      F: () => Xs,
      J: () => qs,
      K: () => Ns,
      N: () => Es,
      Q: () => es,
      b: () => Os,
      c: () => ps,
      g: () => Vs,
      j: () => Ks,
      n: () => gs,
      p: () => Fs,
      s: () => is,
      t: () => Ys,
      v: () => Ls,
      y: () => us
    });
    var fs = xs(1898),
      Bs = xs(39395),
      Gs = xs(39369);

    function Ys(ss, ds) {
      return ss(`achievements:set_${ds}`)
    }

    function Xs(ss, ds, xs, fs) {
      const Xs = fs.filter((ss => {
        var ds;
        return (null === (ds = (0, Bs.k)(ss)) || void 0 === ds ? void 0 : ds.scope) === xs
      })).length;
      if (xs === Gs._) return 1 === Xs ? ss("achievements:toastBackfillAccountOne") : ss("achievements:toastBackfillAccountMany", {
        count: Xs.toLocaleString(ds)
      });
      const rs = Ys(ss, xs);
      return 1 === Xs ? ss("achievements:toastBackfillOne", {
        game: rs
      }) : ss("achievements:toastBackfillMany", {
        count: Xs.toLocaleString(ds),
        game: rs
      })
    }

    function rs(ss, ds, xs) {
      const fs = xs.amount.toLocaleString(ds);
      return 1 === xs.amount ? ss(`achievements:reward_${xs.currency}_one`, {
        count: fs
      }) : ss(`achievements:reward_${xs.currency}_many`, {
        count: fs
      })
    }

    function Es(ss, ds, xs) {
      let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return xs <= 0 || null === (0, fs.c)(Bs) ? null : ss("achievements:seasonPassXp", {
        xp: xs.toLocaleString(ds)
      })
    }

    function qs(ss, ds, xs, fs) {
      const Bs = Es(ss, ds, xs),
        Gs = null === Bs ? [] : [Bs];
      for (const Ys of fs) Gs.push(rs(ss, ds, Ys));
      return Gs
    }

    function Ns(ss, ds, xs, fs, Bs) {
      const Gs = qs(ss, ds, xs, fs);
      if (0 === Gs.length) return null;
      const Xs = 1 === Gs.length ? Gs[0] : ss("achievements:claimAnd", {
        first: Gs.slice(0, -1).join(", "),
        last: Gs.at(-1)
      });
      return null === Bs ? Xs : ss("achievements:toastClaimIn", {
        what: Xs,
        game: Ys(ss, Bs)
      })
    }

    function Ks(ss, ds) {
      return ss(`achievements:difficulty_${ds}`)
    }

    function ws(ss, ds) {
      return ds.hidden ? ss("achievements:secretTitle") : ds.definition.title
    }

    function Ls(ss, ds) {
      return ss("achievements:tier", {
        tier: `${ds.index}/${ds.count}`
      })
    }

    function Vs(ss, ds) {
      return ds.hidden ? ds.definition.hint ? ss("achievements:secretHint", {
        hint: ds.definition.hint
      }) : "" : ds.definition.description
    }

    function Fs(ss, ds) {
      return null !== ds.unlockedAt || ds.hidden || null === ds.progressLimit ? null : ss(`achievements:progressLimit_${ds.progressLimit}`)
    }

    function is(ss, ds, xs) {
      const fs = ss(`achievements:rarity_${xs.tier}`);
      if (xs.percent > 0 && xs.percent < .1) return ss("achievements:rarityUnderTenth", {
        tier: fs
      });
      const Bs = xs.percent < 1 ? 1 : 0;
      return ss("achievements:rarityLine", {
        tier: fs,
        percent: (Math.floor(xs.percent * 10 ** Bs) / 10 ** Bs).toLocaleString(ds, {
          maximumFractionDigits: Bs
        })
      })
    }

    function Os(ss, ds) {
      return new Date(1e3 * ds).toLocaleDateString(ss, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function ps(ss, ds) {
      return new Date(ds).toLocaleDateString(ss, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function us(ss, ds, xs) {
      return ss(`achievements:timeLeft_${xs.unit}`, {
        count: xs.count.toLocaleString(ds)
      })
    }

    function gs(ss, ds, xs) {
      return ss("achievements:endsIn", {
        time: us(ss, ds, xs)
      })
    }

    function es(ss, ds, xs) {
      return ss("achievements:levelProgress", {
        value: xs.xpIntoLevel.toLocaleString(ds),
        target: xs.xpForNextLevel.toLocaleString(ds),
        next: (xs.level + 1).toLocaleString(ds)
      })
    }
  },
  39358: (ss, ds, xs) => {
    const fs = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public games only","progressLimit_publicGamesNotCreative":"Public games only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, xs(1418).b)(fs)
  },
  39378: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es,
      f: () => rs
    });
    var fs = xs(39369);
    const Bs = ".",
      Gs = "#000000",
      Ys = fs.g - 2;

    function Xs(ss, ds, xs) {
      const Bs = (ds, xs) => ds >= 0 && ds < fs.g && xs >= 0 && xs < fs.g && ss(ds * fs.g + xs);
      return Bs(ds - 1, xs) || Bs(ds + 1, xs) || Bs(ds, xs - 1) || Bs(ds, xs + 1)
    }

    function rs(ss) {
      if (ss.grid.length !== Ys || ss.grid.some((ss => ss.length !== Ys))) throw new Error(`Item-style achievement icons are ${Ys}\xd7${Ys}`);
      const ds = [Gs],
        xs = new Map;
      for (const fs in ss.palette) {
        const Bs = ss.palette[fs].toLowerCase();
        if (Bs === Gs) throw new Error("Item art has no pure black fill; the outline is the only black");
        xs.set(fs, ds.length), ds.push(Bs)
      }
      const rs = new Array(fs.g * fs.g).fill(-1);
      for (let Gs = 0; Gs < Ys; Gs++)
        for (let ds = 0; ds < Ys; ds++) {
          const Ys = ss.grid[Gs][ds];
          if (Ys === Bs) continue;
          const Xs = xs.get(Ys);
          if (void 0 === Xs) throw new Error(`Palette has no colour for "${Ys}"`);
          rs[(Gs + 1) * fs.g + ds + 1] = Xs
        }
      const Es = ss => rs[ss] > 0;
      let qs = "";
      for (let Gs = 0; Gs < fs.g; Gs++)
        for (let ss = 0; ss < fs.g; ss++) {
          const ds = rs[Gs * fs.g + ss];
          ds > 0 ? qs += ds.toString(36) : Xs(Es, Gs, ss) ? qs += "0" : qs += Bs
        }
      return {
        palette: ds,
        pixels: qs
      }
    }

    function Es(ss) {
      const ds = [];
      for (const xs of ss.pixels) ds.push(xs === Bs ? null : ss.palette[parseInt(xs, 36)]);
      return ds
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);