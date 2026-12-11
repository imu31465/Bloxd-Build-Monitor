export const id = 287;
export const ids = [287];
export const modules = {
  40215: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Sx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(40217),
      ox = Hx(4199),
      fx = Hx(4202);
    const cx = new Map([
      [fx.eb, () => Hx.e(325).then((() => Hx(53031))).then((xx => xx.default))]
    ]);
    var Tx = Hx(1700),
      px = Hx(1482);
    const hx = new Map;

    function Px(xx) {
      var Ex;
      const [Hx, rx] = (0, Kx.useState)(null);
      return (0, Kx.useEffect)((() => {
        if (null === xx || hx.has(xx) || ! function(xx) {
            return cx.has(xx)
          }(xx)) return;
        let Ex = !0;
        return async function(xx) {
          const Ex = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx).get(xx);
          return Ex ? Ex().catch((Ex => (console.error(`Failed to load achievement art for ${xx}`, Ex), null))) : null
        }(xx).then((Hx => {
          null !== Hx && (hx.set(xx, Hx), Ex && rx({
            scope: xx,
            art: Hx
          }))
        })), () => {
          Ex = !1
        }
      }), [xx]), null === xx ? null : (null === Hx || void 0 === Hx ? void 0 : Hx.scope) === xx ? Hx.art : null !== (Ex = hx.get(xx)) && void 0 !== Ex ? Ex : null
    }
    const Zx = 128;
    let jx = 0;

    function Yx(xx) {
      let {
        src: Ex,
        silhouette: Hx
      } = xx;
      const [rx] = (0, Kx.useState)((() => jx++)), [vx, Bx] = (0, Kx.useState)(!1);
      if (vx) return null;
      const ox = `AchievementArtOutline${rx}${Hx?"Silhouette":""}`;
      return (0, px.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, px.jsxs)("filter", {
          id: ox,
          colorInterpolationFilters: "sRGB",
          children: [(0, px.jsx)("feComponentTransfer", {
            in: Hx ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, px.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, px.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Hx ? (0, px.jsxs)(px.Fragment, {
            children: [(0, px.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, px.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, px.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, px.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, px.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, ox), (0, px.jsx)("image", {
          href: Ex,
          width: Zx,
          height: Zx,
          filter: `url(#${ox})`,
          onError: () => {
            Bx(!0)
          }
        })]
      })
    }
    const Sx = (0, Kx.memo)((function(xx) {
      let {
        scope: Ex,
        id: Hx,
        locked: Kx,
        hidden: rx = !1,
        lockBadge: fx = !0,
        className: cx
      } = xx;
      const hx = Px(rx ? null : Ex),
        Zx = hx && Object.hasOwn(hx, Hx) ? hx[Hx] : null,
        jx = rx ? null : function(xx, Ex) {
          var Hx, Kx;
          return null !== (Hx = null === (Kx = Bx.c.getDefinition((0, ox.f)(xx, Ex))) || void 0 === Kx ? void 0 : Kx.category) && void 0 !== Hx ? Hx : null
        }(Ex, Hx);
      return (0, px.jsxs)("span", {
        className: vx()("AchievementIcon", jx && `AchievementTile-${jx}`, cx, {
          AchievementIconLocked: Kx
        }),
        "aria-hidden": "true",
        children: [(0, px.jsxs)("span", {
          className: "AchievementIconFace",
          children: [rx && (0, px.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Zx && (0, px.jsx)(Yx, {
            src: Zx,
            silhouette: Kx
          }, Zx)]
        }), Kx && fx && (0, px.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, px.jsx)(Tx.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  40225: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => jx,
      D: () => cx,
      G: () => hx,
      H: () => Px,
      I: () => px,
      K: () => Ax,
      c: () => ux,
      d: () => ax,
      e: () => fx,
      g: () => Sx,
      i: () => Zx,
      m: () => tx,
      o: () => dx,
      p: () => Gx,
      t: () => Bx,
      v: () => Yx,
      z: () => Rx
    });
    var Kx = Hx(4202),
      rx = Hx(4199),
      vx = Hx(4727);

    function Bx(xx, Ex) {
      return xx(`achievements:set_${Ex}`)
    }
    const ox = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function fx(xx, Ex, Hx) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const vx = xx(ox[Ex], {
        game: Bx(xx, Hx),
        minutes: Kx.m
      });
      return null === rx ? vx : xx("achievements:countsInWithMaxPerMinute", {
        where: vx,
        max: rx
      })
    }

    function cx(xx, Ex, Hx, vx) {
      const ox = vx.filter((xx => {
        var Ex;
        return (null === (Ex = (0, rx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope) === Hx
      })).length;
      if (Hx === Kx.eb) return 1 === ox ? xx("achievements:toastBackfillAccountOne") : xx("achievements:toastBackfillAccountMany", {
        count: ox.toLocaleString(Ex)
      });
      const fx = Bx(xx, Hx);
      return 1 === ox ? xx("achievements:toastBackfillOne", {
        game: fx
      }) : xx("achievements:toastBackfillMany", {
        count: ox.toLocaleString(Ex),
        game: fx
      })
    }

    function Tx(xx, Ex, Hx) {
      const Kx = Hx.amount.toLocaleString(Ex);
      return 1 === Hx.amount ? xx(`achievements:reward_${Hx.currency}_one`, {
        count: Kx
      }) : xx(`achievements:reward_${Hx.currency}_many`, {
        count: Kx
      })
    }

    function px(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return Hx <= 0 || null === (0, vx.c)(Kx) ? null : xx("achievements:seasonPassXp", {
        xp: Hx.toLocaleString(Ex)
      })
    }

    function hx(xx, Ex, Hx, Kx) {
      const rx = px(xx, Ex, Hx),
        vx = null === rx ? [] : [rx];
      for (const Bx of Kx) vx.push(Tx(xx, Ex, Bx));
      return vx
    }

    function Px(xx, Ex, Hx, Kx, rx) {
      const vx = hx(xx, Ex, Hx, Kx);
      if (0 === vx.length) return null;
      const ox = 1 === vx.length ? vx[0] : xx("achievements:claimAnd", {
        first: vx.slice(0, -1).join(", "),
        last: vx.at(-1)
      });
      return null === rx ? ox : xx("achievements:toastClaimIn", {
        what: ox,
        game: Bx(xx, rx)
      })
    }

    function Zx(xx, Ex) {
      return xx(`achievements:difficulty_${Ex}`)
    }

    function jx(xx, Ex) {
      return Ex.hidden ? xx("achievements:secretTitle") : Ex.definition.title
    }

    function Yx(xx, Ex) {
      return xx("achievements:tier", {
        tier: `${Ex.index}/${Ex.count}`
      })
    }

    function Sx(xx, Ex) {
      return Ex.hidden ? Ex.definition.hint ? xx("achievements:secretHint", {
        hint: Ex.definition.hint
      }) : "" : Ex.definition.description
    }

    function dx(xx, Ex) {
      return null !== Ex.unlockedAt || Ex.hidden || null === Ex.progressLimit ? null : xx(`achievements:progressLimit_${Ex.progressLimit}`)
    }

    function Gx(xx, Ex, Hx) {
      const Kx = xx(`achievements:rarity_${Hx.tier}`);
      if (Hx.percent > 0 && Hx.percent < .1) return xx("achievements:rarityUnderTenth", {
        tier: Kx
      });
      const rx = Hx.percent < 1 ? 1 : 0;
      return xx("achievements:rarityLine", {
        tier: Kx,
        percent: (Math.floor(Hx.percent * 10 ** rx) / 10 ** rx).toLocaleString(Ex, {
          maximumFractionDigits: rx
        })
      })
    }

    function ux(xx, Ex) {
      return new Date(1e3 * Ex).toLocaleDateString(xx, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function ax(xx, Ex) {
      return new Date(Ex).toLocaleDateString(xx, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Rx(xx, Ex, Hx) {
      return xx(`achievements:timeLeft_${Hx.unit}`, {
        count: Hx.count.toLocaleString(Ex)
      })
    }

    function tx(xx, Ex, Hx) {
      return xx("achievements:endsIn", {
        time: Rx(xx, Ex, Hx)
      })
    }

    function Ax(xx, Ex, Hx) {
      return xx("achievements:levelProgress", {
        value: Hx.xpIntoLevel.toLocaleString(Ex),
        target: Hx.xpForNextLevel.toLocaleString(Ex),
        next: (Hx.level + 1).toLocaleString(Ex)
      })
    }
  },
  40204: (xx, Ex, Hx) => {
    const Kx = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Hx(1391).d)(Kx)
  },
  40234: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ax,
      f: () => jx,
      h: () => Rx
    });
    var Kx = Hx(76),
      rx = Hx(2037),
      vx = Hx.n(rx),
      Bx = Hx(727),
      ox = Hx(735),
      fx = Hx(2225),
      cx = Hx(1834),
      Tx = Hx(2056),
      px = Hx(2047),
      hx = Hx(1326);
    const Px = new(vx())({
        ttl: 6e4,
        max: 100
      }),
      Zx = new Set;

    function jx() {
      Px.clear();
      for (const xx of Zx) xx()
    }

    function Yx(xx) {
      var Ex, Hx, Kx;
      return `${null!==(Ex=xx.playerUrlId)&&void 0!==Ex?Ex:""}|${null!==(Hx=xx.playerLowerCaseName)&&void 0!==Hx?Hx:""}|${null!==(Kx=xx.achScope)&&void 0!==Kx?Kx:""}|${!0===xx.achAll}`
    }
    const Sx = new Set([420, 435]),
      dx = new WeakSet;
    const Gx = 1500;

    function ux(xx, Ex) {
      const Hx = Yx(Ex),
        Kx = Px.get(Hx);
      if ((null === Kx || void 0 === Kx ? void 0 : Kx.userContext) === xx) return Kx.response;
      const rx = async function(xx, Ex) {
        try {
          return await xx()
        } catch (Kx) {
          var Hx;
          if (!(Kx instanceof Bx.c) || 429 !== Kx.httpCode) throw Kx;
          if (await (0, ox.J)((0, Tx.k)(Math.max(Gx, null !== (Hx = Kx.retryAfterMs) && void 0 !== Hx ? Hx : 0))), !Ex()) throw dx.add(Kx), Kx;
          return xx()
        }
      }((() => cx.d.makeSocialApiRequest("/social/get-player-achievements", xx, Ex)), (() => {
        var xx;
        return (null === (xx = Px.get(Hx)) || void 0 === xx ? void 0 : xx.response) === rx
      })).then((xx => function(xx) {
        var Ex, Hx;
        return null === xx.achView ? xx : {
          ...xx,
          achReleasedScopes: null !== (Ex = xx.achReleasedScopes) && void 0 !== Ex ? Ex : [],
          achOwnAll: null !== (Hx = xx.achOwnAll) && void 0 !== Hx ? Hx : null
        }
      }(xx)));
      return Px.set(Hx, {
        userContext: xx,
        response: rx
      }), rx.catch((xx => {
        var Ex;
        ! function(xx) {
          xx instanceof Bx.c && Sx.has(xx.httpCode) || xx instanceof Error && dx.has(xx) || (0, fx.reportClientError)("uncaught", xx, `achievements_${(0,px.e)(xx)}`)
        }(xx), (null === (Ex = Px.get(Hx)) || void 0 === Ex ? void 0 : Ex.response) === rx && Px.delete(Hx)
      })), rx
    }

    function ax(xx) {
      return xx.urlId ? {
        playerUrlId: xx.urlId
      } : {
        playerLowerCaseName: xx.name.toLowerCase()
      }
    }

    function Rx(xx) {
      const {
        userContext: Ex,
        isUserContextUpdating: Hx
      } = (0, hx.c)(), rx = null === xx || void 0 === xx ? void 0 : xx.playerUrlId, vx = null === xx || void 0 === xx ? void 0 : xx.playerLowerCaseName, Bx = null === xx || void 0 === xx ? void 0 : xx.achScope, ox = null === xx || void 0 === xx ? void 0 : xx.achAll, fx = xx && Yx(xx), [cx, Tx] = (0, Kx.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [px, Px] = (0, Kx.useState)(0);
      return (0, Kx.useEffect)((() => {
        const xx = () => {
          Px((xx => xx + 1))
        };
        return Zx.add(xx), () => {
          Zx.delete(xx)
        }
      }), []), (0, Kx.useEffect)((() => {
        if (null === fx || Hx) return;
        let xx = !0;
        return Tx((xx => xx.key === fx && xx.userContext === Ex && "loaded" === xx.state.status ? xx : {
          key: fx,
          userContext: Ex,
          state: {
            status: "loading"
          }
        })), ux(Ex, {
          playerUrlId: rx,
          playerLowerCaseName: vx,
          achScope: Bx,
          achAll: ox
        }).then((Hx => {
          xx && Tx({
            key: fx,
            userContext: Ex,
            state: {
              status: "loaded",
              response: Hx
            }
          })
        })).catch((Hx => {
          console.error("Failed to load player achievements", Hx), xx && Tx({
            key: fx,
            userContext: Ex,
            state: {
              status: "failed"
            }
          })
        })), () => {
          xx = !1
        }
      }), [fx, Hx, Ex, px]), cx.key === fx ? cx.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);