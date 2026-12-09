export const id = 283;
export const ids = [283];
export const modules = {
  39885: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Pe
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(39888),
      ne = je(4056),
      Ye = je(4058);
    const re = new Map([
      [Ye.cb, () => je.e(351).then((() => je(54910))).then((ee => ee.default))]
    ]);
    var oe = je(1676),
      Ke = je(1515);
    const ie = new Map;

    function Ae(ee) {
      var Qe;
      const [je, Me] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        if (null === ee || ie.has(ee) || ! function(ee) {
            return re.has(ee)
          }(ee)) return;
        let Qe = !0;
        return async function(ee) {
          const Qe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : re).get(ee);
          return Qe ? Qe().catch((Qe => (console.error(`Failed to load achievement art for ${ee}`, Qe), null))) : null
        }(ee).then((je => {
          null !== je && (ie.set(ee, je), Qe && Me({
            scope: ee,
            art: je
          }))
        })), () => {
          Qe = !1
        }
      }), [ee]), null === ee ? null : (null === je || void 0 === je ? void 0 : je.scope) === ee ? je.art : null !== (Qe = ie.get(ee)) && void 0 !== Qe ? Qe : null
    }
    const we = 128;
    let fe = 0;

    function Ne(ee) {
      let {
        src: Qe,
        silhouette: je
      } = ee;
      const [Me] = (0, le.useState)((() => fe++)), [ae, Re] = (0, le.useState)(!1);
      if (ae) return null;
      const ne = `AchievementArtOutline${Me}${je?"Silhouette":""}`;
      return (0, Ke.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Ke.jsxs)("filter", {
          id: ne,
          colorInterpolationFilters: "sRGB",
          children: [(0, Ke.jsx)("feComponentTransfer", {
            in: je ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Ke.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Ke.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), je ? (0, Ke.jsxs)(Ke.Fragment, {
            children: [(0, Ke.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Ke.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Ke.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Ke.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Ke.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, ne), (0, Ke.jsx)("image", {
          href: Qe,
          width: we,
          height: we,
          filter: `url(#${ne})`,
          onError: () => {
            Re(!0)
          }
        })]
      })
    }
    const Pe = (0, le.memo)((function(ee) {
      let {
        scope: Qe,
        id: je,
        locked: le,
        hidden: Me = !1,
        lockBadge: Ye = !0,
        className: re
      } = ee;
      const ie = Ae(Me ? null : Qe),
        we = ie && Object.hasOwn(ie, je) ? ie[je] : null,
        fe = Me ? null : function(ee, Qe) {
          var je, le;
          return null !== (je = null === (le = Re.d.getDefinition((0, ne.g)(ee, Qe))) || void 0 === le ? void 0 : le.category) && void 0 !== je ? je : null
        }(Qe, je);
      return (0, Ke.jsxs)("span", {
        className: ae()("AchievementIcon", fe && `AchievementTile-${fe}`, re, {
          AchievementIconLocked: le
        }),
        "aria-hidden": "true",
        children: [(0, Ke.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Me && (0, Ke.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== we && (0, Ke.jsx)(Ne, {
            src: we,
            silhouette: le
          }, we)]
        }), le && Ye && (0, Ke.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Ke.jsx)(oe.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  39898: (ee, Qe, je) => {
    je.d(Qe, {
      C: () => Se,
      G: () => fe,
      K: () => re,
      M: () => ie,
      O: () => Ae,
      R: () => Ke,
      S: () => Ge,
      d: () => ce,
      g: () => ve,
      i: () => Ye,
      k: () => Pe,
      m: () => we,
      n: () => he,
      r: () => me,
      u: () => pe,
      v: () => Re,
      y: () => Ne
    });
    var le = je(1910),
      Me = je(4058),
      ae = je(4056);

    function Re(ee, Qe) {
      return ee(`achievements:set_${Qe}`)
    }
    const ne = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Ye(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ae = ee(ne[Qe], {
        game: Re(ee, je),
        minutes: Me.o
      });
      return null === le ? ae : ee("achievements:countsInWithMaxPerMinute", {
        where: ae,
        max: le
      })
    }

    function re(ee, Qe, je, le) {
      const ne = le.filter((ee => {
        var Qe;
        return (null === (Qe = (0, ae.j)(ee)) || void 0 === Qe ? void 0 : Qe.scope) === je
      })).length;
      if (je === Me.cb) return 1 === ne ? ee("achievements:toastBackfillAccountOne") : ee("achievements:toastBackfillAccountMany", {
        count: ne.toLocaleString(Qe)
      });
      const Ye = Re(ee, je);
      return 1 === ne ? ee("achievements:toastBackfillOne", {
        game: Ye
      }) : ee("achievements:toastBackfillMany", {
        count: ne.toLocaleString(Qe),
        game: Ye
      })
    }

    function oe(ee, Qe, je) {
      const le = je.amount.toLocaleString(Qe);
      return 1 === je.amount ? ee(`achievements:reward_${je.currency}_one`, {
        count: le
      }) : ee(`achievements:reward_${je.currency}_many`, {
        count: le
      })
    }

    function Ke(ee, Qe, je) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return je <= 0 || null === (0, le.g)(Me) ? null : ee("achievements:seasonPassXp", {
        xp: je.toLocaleString(Qe)
      })
    }

    function ie(ee, Qe, je, le) {
      const Me = Ke(ee, Qe, je),
        ae = null === Me ? [] : [Me];
      for (const Re of le) ae.push(oe(ee, Qe, Re));
      return ae
    }

    function Ae(ee, Qe, je, le, Me) {
      const ae = ie(ee, Qe, je, le);
      if (0 === ae.length) return null;
      const ne = 1 === ae.length ? ae[0] : ee("achievements:claimAnd", {
        first: ae.slice(0, -1).join(", "),
        last: ae.at(-1)
      });
      return null === Me ? ne : ee("achievements:toastClaimIn", {
        what: ne,
        game: Re(ee, Me)
      })
    }

    function we(ee, Qe) {
      return ee(`achievements:difficulty_${Qe}`)
    }

    function fe(ee, Qe) {
      return Qe.hidden ? ee("achievements:secretTitle") : Qe.definition.title
    }

    function Ne(ee, Qe) {
      return ee("achievements:tier", {
        tier: `${Qe.index}/${Qe.count}`
      })
    }

    function Pe(ee, Qe) {
      return Qe.hidden ? Qe.definition.hint ? ee("achievements:secretHint", {
        hint: Qe.definition.hint
      }) : "" : Qe.definition.description
    }

    function me(ee, Qe) {
      return null !== Qe.unlockedAt || Qe.hidden || null === Qe.progressLimit ? null : ee(`achievements:progressLimit_${Qe.progressLimit}`)
    }

    function pe(ee, Qe, je) {
      const le = ee(`achievements:rarity_${je.tier}`);
      if (je.percent > 0 && je.percent < .1) return ee("achievements:rarityUnderTenth", {
        tier: le
      });
      const Me = je.percent < 1 ? 1 : 0;
      return ee("achievements:rarityLine", {
        tier: le,
        percent: (Math.floor(je.percent * 10 ** Me) / 10 ** Me).toLocaleString(Qe, {
          maximumFractionDigits: Me
        })
      })
    }

    function ce(ee, Qe) {
      return new Date(1e3 * Qe).toLocaleDateString(ee, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function ve(ee, Qe) {
      return new Date(Qe).toLocaleDateString(ee, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Se(ee, Qe, je) {
      return ee(`achievements:timeLeft_${je.unit}`, {
        count: je.count.toLocaleString(Qe)
      })
    }

    function he(ee, Qe, je) {
      return ee("achievements:endsIn", {
        time: Se(ee, Qe, je)
      })
    }

    function Ge(ee, Qe, je) {
      return ee("achievements:levelProgress", {
        value: je.xpIntoLevel.toLocaleString(Qe),
        target: je.xpForNextLevel.toLocaleString(Qe),
        next: (je.level + 1).toLocaleString(Qe)
      })
    }
  },
  39875: (ee, Qe, je) => {
    const le = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, je(1412).c)(le)
  },
  39909: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ve,
      d: () => fe,
      h: () => Se
    });
    var le = je(69),
      Me = je(2009),
      ae = je.n(Me),
      Re = je(713),
      ne = je(735),
      Ye = je(2174),
      re = je(1837),
      oe = je(2021),
      Ke = je(2019),
      ie = je(1333);
    const Ae = new(ae())({
        ttl: 6e4,
        max: 100
      }),
      we = new Set;

    function fe() {
      Ae.clear();
      for (const ee of we) ee()
    }

    function Ne(ee) {
      var Qe, je, le;
      return `${null!==(Qe=ee.playerUrlId)&&void 0!==Qe?Qe:""}|${null!==(je=ee.playerLowerCaseName)&&void 0!==je?je:""}|${null!==(le=ee.achScope)&&void 0!==le?le:""}|${!0===ee.achAll}`
    }
    const Pe = new Set([420, 435]),
      me = new WeakSet;
    const pe = 1500;

    function ce(ee, Qe) {
      const je = Ne(Qe),
        le = Ae.get(je);
      if ((null === le || void 0 === le ? void 0 : le.userContext) === ee) return le.response;
      const Me = async function(ee, Qe) {
        try {
          return await ee()
        } catch (le) {
          var je;
          if (!(le instanceof Re.c) || 429 !== le.httpCode) throw le;
          if (await (0, ne.P)((0, oe.h)(Math.max(pe, null !== (je = le.retryAfterMs) && void 0 !== je ? je : 0))), !Qe()) throw me.add(le), le;
          return ee()
        }
      }((() => re.b.makeSocialApiRequest("/social/get-player-achievements", ee, Qe)), (() => {
        var ee;
        return (null === (ee = Ae.get(je)) || void 0 === ee ? void 0 : ee.response) === Me
      })).then((ee => function(ee) {
        var Qe, je;
        return null === ee.achView ? ee : {
          ...ee,
          achReleasedScopes: null !== (Qe = ee.achReleasedScopes) && void 0 !== Qe ? Qe : [],
          achOwnAll: null !== (je = ee.achOwnAll) && void 0 !== je ? je : null
        }
      }(ee)));
      return Ae.set(je, {
        userContext: ee,
        response: Me
      }), Me.catch((ee => {
        var Qe;
        ! function(ee) {
          ee instanceof Re.c && Pe.has(ee.httpCode) || ee instanceof Error && me.has(ee) || (0, Ye.reportClientError)("uncaught", ee, `achievements_${(0,Ke.f)(ee)}`)
        }(ee), (null === (Qe = Ae.get(je)) || void 0 === Qe ? void 0 : Qe.response) === Me && Ae.delete(je)
      })), Me
    }

    function ve(ee) {
      return ee.urlId ? {
        playerUrlId: ee.urlId
      } : {
        playerLowerCaseName: ee.name.toLowerCase()
      }
    }

    function Se(ee) {
      const {
        userContext: Qe,
        isUserContextUpdating: je
      } = (0, ie.c)(), Me = null === ee || void 0 === ee ? void 0 : ee.playerUrlId, ae = null === ee || void 0 === ee ? void 0 : ee.playerLowerCaseName, Re = null === ee || void 0 === ee ? void 0 : ee.achScope, ne = null === ee || void 0 === ee ? void 0 : ee.achAll, Ye = ee && Ne(ee), [re, oe] = (0, le.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Ke, Ae] = (0, le.useState)(0);
      return (0, le.useEffect)((() => {
        const ee = () => {
          Ae((ee => ee + 1))
        };
        return we.add(ee), () => {
          we.delete(ee)
        }
      }), []), (0, le.useEffect)((() => {
        if (null === Ye || je) return;
        let ee = !0;
        return oe((ee => ee.key === Ye && ee.userContext === Qe && "loaded" === ee.state.status ? ee : {
          key: Ye,
          userContext: Qe,
          state: {
            status: "loading"
          }
        })), ce(Qe, {
          playerUrlId: Me,
          playerLowerCaseName: ae,
          achScope: Re,
          achAll: ne
        }).then((je => {
          ee && oe({
            key: Ye,
            userContext: Qe,
            state: {
              status: "loaded",
              response: je
            }
          })
        })).catch((je => {
          console.error("Failed to load player achievements", je), ee && oe({
            key: Ye,
            userContext: Qe,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ee = !1
        }
      }), [Ye, je, Qe, Ke]), re.key === Ye ? re.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);