export const id = 273;
export const ids = [273];
export const modules = {
  38421: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => He,
      g: () => Le
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(38434),
      te = Ne(4450),
      le = Ne(38426),
      se = Ne(1874),
      Qe = Ne(3258),
      xe = Ne(1411);
    const Re = new Map;

    function Le(ee) {
      return (0, le.g)(ee).then((Pe => {
        if (null !== Pe) {
          Re.set(ee, Pe);
          for (const ee of Object.values(Pe))(0, Qe.j)(ee)
        }
      }))
    }
    const me = 128;
    let he = 0;

    function ue(ee) {
      let {
        src: Pe,
        silhouette: Ne
      } = ee;
      const [qe] = (0, Me.useState)((() => he++)), [ye, Ye] = (0, Me.useState)(!1);
      if (ye) return null;
      const te = `AchievementArtOutline${qe}${Ne?"Silhouette":""}`;
      return (0, xe.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, xe.jsxs)("filter", {
          id: te,
          colorInterpolationFilters: "sRGB",
          children: [(0, xe.jsx)("feComponentTransfer", {
            in: Ne ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, xe.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, xe.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Ne ? (0, xe.jsxs)(xe.Fragment, {
            children: [(0, xe.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, xe.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, xe.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, xe.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, xe.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, te), (0, xe.jsx)("image", {
          href: Pe,
          width: me,
          height: me,
          filter: `url(#${te})`,
          onError: () => {
            Ye(!0)
          }
        })]
      })
    }
    const He = (0, Me.memo)((function(ee) {
      let {
        scope: Pe,
        id: Ne,
        locked: qe,
        hidden: Qe = !1,
        lockBadge: Le = !0,
        className: me
      } = ee;
      const he = function(ee) {
          var Pe;
          const [Ne, qe] = (0, Me.useState)(null);
          return (0, Me.useEffect)((() => {
            if (null === ee || Re.has(ee) || !(0, le.d)(ee)) return;
            let Pe = !0;
            return (0, le.g)(ee).then((Ne => {
              null !== Ne && (Re.set(ee, Ne), Pe && qe({
                scope: ee,
                art: Ne
              }))
            })), () => {
              Pe = !1
            }
          }), [ee]), null === ee ? null : (null === Ne || void 0 === Ne ? void 0 : Ne.scope) === ee ? Ne.art : null !== (Pe = Re.get(ee)) && void 0 !== Pe ? Pe : null
        }(Qe ? null : Pe),
        He = he && Object.hasOwn(he, Ne) ? he[Ne] : null,
        Xe = Qe ? null : function(ee, Pe) {
          var Ne, Me;
          return null !== (Ne = null === (Me = Ye.c.getDefinition((0, te.h)(ee, Pe))) || void 0 === Me ? void 0 : Me.category) && void 0 !== Ne ? Ne : null
        }(Pe, Ne);
      return (0, xe.jsxs)("span", {
        className: ye()("AchievementIcon", Xe && `AchievementTile-${Xe}`, me, {
          AchievementIconLocked: qe
        }),
        "aria-hidden": "true",
        children: [(0, xe.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Qe && (0, xe.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== He && (0, xe.jsx)(ue, {
            src: He,
            silhouette: qe
          }, He)]
        }), qe && Le && (0, xe.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, xe.jsx)(se.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  38426: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      g: () => Ye
    });
    var Me = Ne(4456);
    const qe = new Map([
      [Me.ob, () => Ne.e(358).then((() => Ne(44201))).then((ee => ee.default))]
    ]);

    function ye(ee) {
      return qe.has(ee)
    }
    async function Ye(ee) {
      const Pe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe).get(ee);
      return Pe ? Pe().catch((Pe => (console.error(`Failed to load achievement art for ${ee}`, Pe), null))) : null
    }
  },
  41614: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Fe,
      D: () => We,
      H: () => Ve,
      I: () => Qe,
      K: () => ue,
      L: () => Xe,
      O: () => Le,
      P: () => He,
      Q: () => De,
      S: () => Re,
      d: () => Ke,
      f: () => ze,
      g: () => se,
      i: () => Se,
      j: () => de,
      n: () => ke,
      r: () => Ze,
      u: () => je,
      w: () => te
    });
    var Me = Ne(4456),
      qe = Ne(4450),
      ye = Ne(38452),
      Ye = Ne(5129);

    function te(ee, Pe) {
      return ee(`achievements:set_${Pe}`)
    }
    const le = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function se(ee, Pe, Ne) {
      let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ye = ee(le[Pe], {
        game: te(ee, Ne),
        minutes: Me.o
      });
      return null === qe ? ye : ee("achievements:countsInWithMaxPerMinute", {
        where: ye,
        max: qe
      })
    }

    function Qe(ee, Pe, Ne, ye) {
      const Ye = ye.filter((ee => {
        var Pe;
        return (null === (Pe = (0, qe.j)(ee)) || void 0 === Pe ? void 0 : Pe.scope) === Ne
      })).length;
      if (Ne === Me.ob) return 1 === Ye ? ee("achievements:toastBackfillAccountOne") : ee("achievements:toastBackfillAccountMany", {
        count: Ye.toLocaleString(Pe)
      });
      const le = te(ee, Ne);
      return 1 === Ye ? ee("achievements:toastBackfillOne", {
        game: le
      }) : ee("achievements:toastBackfillMany", {
        count: Ye.toLocaleString(Pe),
        game: le
      })
    }

    function xe(ee, Pe, Ne) {
      const Me = Ne.amount.toLocaleString(Pe);
      return 1 === Ne.amount ? ee(`achievements:reward_${Ne.currency}_one`, {
        count: Me
      }) : ee(`achievements:reward_${Ne.currency}_many`, {
        count: Me
      })
    }

    function Re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
      return (0, ye.p)((0, Ye.u)(ee))
    }

    function Le(ee, Pe, Ne) {
      return Re(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? me(ee, Pe, Ne) : null
    }

    function me(ee, Pe, Ne) {
      return Ne > 0 ? ee("achievements:seasonPassXp", {
        xp: Ne.toLocaleString(Pe)
      }) : null
    }

    function he(ee, Pe, Ne, Me) {
      const qe = null === Ne ? [] : [Ne];
      for (const ye of Me) qe.push(xe(ee, Pe, ye));
      return qe
    }

    function ue(ee, Pe, Ne, Me) {
      return he(ee, Pe, Le(ee, Pe, Ne), Me)
    }

    function He(ee, Pe, Ne, Me) {
      return he(ee, Pe, me(ee, Pe, Ne), Me)
    }

    function Xe(ee, Pe, Ne, Me, qe) {
      const ye = ue(ee, Pe, Ne, Me);
      if (0 === ye.length) return null;
      const Ye = 1 === ye.length ? ye[0] : ee("achievements:claimAnd", {
        first: ye.slice(0, -1).join(", "),
        last: ye.at(-1)
      });
      return null === qe ? Ye : ee("achievements:toastClaimIn", {
        what: Ye,
        game: te(ee, qe)
      })
    }

    function de(ee, Pe) {
      return ee(`achievements:difficulty_${Pe}`)
    }

    function Ve(ee, Pe) {
      return Pe.hidden ? ee("achievements:secretTitle") : Pe.definition.title
    }

    function Fe(ee, Pe) {
      return ee("achievements:tier", {
        tier: `${Pe.index}/${Pe.count}`
      })
    }

    function Se(ee, Pe) {
      return Pe.hidden ? Pe.definition.hint ? ee("achievements:secretHint", {
        hint: Pe.definition.hint
      }) : "" : Pe.definition.description
    }

    function Ze(ee, Pe) {
      return null !== Pe.unlockedAt || Pe.hidden || null === Pe.progressLimit ? null : ee(`achievements:progressLimit_${Pe.progressLimit}`)
    }

    function je(ee, Pe, Ne) {
      const Me = ee(`achievements:rarity_${Ne.tier}`);
      if (Ne.percent > 0 && Ne.percent < .1) return ee("achievements:rarityUnderTenth", {
        tier: Me
      });
      const qe = Ne.percent < 1 ? 1 : 0;
      return ee("achievements:rarityLine", {
        tier: Me,
        percent: (Math.floor(Ne.percent * 10 ** qe) / 10 ** qe).toLocaleString(Pe, {
          maximumFractionDigits: qe
        })
      })
    }

    function Ke(ee, Pe) {
      return new Date(1e3 * Pe).toLocaleDateString(ee, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function ze(ee, Pe) {
      return new Date(Pe).toLocaleDateString(ee, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function We(ee, Pe, Ne) {
      return ee(`achievements:timeLeft_${Ne.unit}`, {
        count: Ne.count.toLocaleString(Pe)
      })
    }

    function ke(ee, Pe, Ne) {
      return ee("achievements:endsIn", {
        time: We(ee, Pe, Ne)
      })
    }

    function De(ee, Pe, Ne) {
      return ee("achievements:levelProgress", {
        value: Ne.xpIntoLevel.toLocaleString(Pe),
        target: Ne.xpForNextLevel.toLocaleString(Pe),
        next: (Ne.level + 1).toLocaleString(Pe)
      })
    }
  },
  41603: (ee, Pe, Ne) => {
    const Me = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesNoticeNoXp":"Made by each game\'s creator. They aren\'t reviewed yet.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Ne(1535).d)(Me)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);