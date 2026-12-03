export const id = 276;
export const ids = [276];
export const modules = {
  39533: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => yU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(39548),
      nU = FU(39564),
      NU = FU(39566),
      dU = FU(39540);
    const AU = new Map;

    function oU(UU) {
      const uU = `${UU.palette.join(",")}|${UU.pixels}`;
      let FU = AU.get(uU);
      if (void 0 === FU) {
        const tU = document.createElement("canvas");
        tU.width = dU.g, tU.height = dU.g;
        const aU = tU.getContext("2d");
        (0, pU.d)(UU).forEach(((UU, uU) => {
          null !== UU && (aU.fillStyle = UU, aU.fillRect(uU % dU.g, Math.floor(uU / dU.g), 1, 1))
        })), FU = tU.toDataURL(), AU.set(uU, FU)
      }
      return FU
    }
    var WU = FU(39557);
    const KU = new Map(WU.b.map((UU => {
        let {
          set: uU,
          loadIcons: FU
        } = UU;
        return [uU.scope, FU]
      }))),
      xU = new Map;

    function LU(UU) {
      return KU.has(UU)
    }

    function eU(UU) {
      const uU = KU.get(UU);
      if (!uU) return Promise.resolve(null);
      let FU = xU.get(UU);
      return FU || (FU = uU().catch((uU => (console.error(`Failed to load achievement icons for ${UU}`, uU), xU.delete(UU), null))), xU.set(UU, FU)), FU
    }
    const bU = new Map([
      [dU.ab, () => FU.e(342).then((() => FU(54276))).then((UU => UU.default))]
    ]);

    function qU(UU) {
      return "svg" in UU
    }
    var CU = FU(1712),
      vU = FU(1548);
    const iU = (0, pU.e)({
        palette: {
          a: "#b9bdc8",
          b: "#8a8f9e",
          c: "#5d6272"
        },
        grid: ["..aa..", ".aabb.", "aabbbc", ".abbc.", "..bc..", "..cc.."]
      }),
      sU = new Map;

    function GU(UU) {
      var uU;
      const [FU, aU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        if (null === UU || sU.has(UU) || ! function(UU) {
            return LU(UU) || bU.has(UU)
          }(UU)) return;
        let uU = !0;
        return async function(UU) {
          const uU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bU).get(UU),
            [FU, tU] = await Promise.all([eU(UU), uU ? uU().catch((uU => (console.error(`Failed to load achievement art for ${UU}`, uU), null))) : null]);
          if (uU && !tU || LU(UU) && !FU) return null;
          if (!tU) return FU;
          const aU = {
            ...FU
          };
          for (const gU of Object.keys(tU)) aU[gU] = {
            svg: tU[gU]
          };
          return aU
        }(UU).then((FU => {
          null !== FU && (sU.set(UU, FU), uU && aU({
            scope: UU,
            art: FU
          }))
        })), () => {
          uU = !1
        }
      }), [UU]), null === UU ? null : (null === FU || void 0 === FU ? void 0 : FU.scope) === UU ? FU.art : null !== (uU = sU.get(UU)) && void 0 !== uU ? uU : null
    }
    const PU = 128;
    let hU = 0;

    function EU(UU) {
      let {
        src: uU,
        silhouette: FU
      } = UU;
      const [aU] = (0, tU.useState)((() => hU++)), gU = `AchievementArtOutline${aU}${FU?"Silhouette":""}`;
      return (0, vU.jsxs)("svg", {
        className: "AchievementIconArt AchievementIconVector",
        viewBox: "-8 -8 144 144",
        children: [(0, vU.jsxs)("filter", {
          id: gU,
          colorInterpolationFilters: "sRGB",
          children: [(0, vU.jsx)("feComponentTransfer", {
            in: FU ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, vU.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, vU.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), FU ? (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, vU.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, vU.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, vU.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, vU.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, gU), (0, vU.jsx)("image", {
          href: uU,
          width: PU,
          height: PU,
          filter: `url(#${gU})`
        })]
      })
    }
    const yU = (0, tU.memo)((function(UU) {
      var uU;
      let {
        scope: FU,
        id: tU,
        locked: aU,
        hidden: pU = !1,
        lockBadge: dU = !0,
        className: AU
      } = UU;
      const WU = GU(pU ? null : FU),
        KU = null !== (uU = WU && Object.hasOwn(WU, tU) ? WU[tU] : null) && void 0 !== uU ? uU : iU,
        xU = pU ? null : function(UU, uU) {
          var FU, tU;
          return null !== (FU = null === (tU = nU.h.getDefinition((0, NU.f)(UU, uU))) || void 0 === tU ? void 0 : tU.category) && void 0 !== FU ? FU : null
        }(FU, tU);
      return (0, vU.jsxs)("span", {
        className: gU()("AchievementIcon", xU && `AchievementTile-${xU}`, AU, {
          AchievementIconLocked: aU
        }),
        "aria-hidden": "true",
        children: [(0, vU.jsxs)("span", {
          className: "AchievementIconFace",
          children: [pU && (0, vU.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), !pU && (qU(KU) ? (0, vU.jsx)(EU, {
            src: KU.svg,
            silhouette: aU
          }) : (0, vU.jsx)("img", {
            className: "AchievementIconArt AchievementIconPixels",
            src: oU(KU),
            alt: "",
            draggable: !1
          }))]
        }), aU && dU && (0, vU.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, vU.jsx)(CU.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  39573: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => oU,
      E: () => dU,
      G: () => CU,
      e: () => qU,
      f: () => LU,
      g: () => WU,
      i: () => eU,
      k: () => bU,
      l: () => pU,
      n: () => xU,
      q: () => KU,
      u: () => nU,
      y: () => AU
    });
    var tU = FU(1916),
      aU = FU(39566),
      gU = FU(39540);

    function pU(UU, uU) {
      return UU(`achievements:set_${uU}`)
    }

    function nU(UU, uU, FU, tU) {
      const nU = tU.filter((UU => {
        var uU;
        return (null === (uU = (0, aU.i)(UU)) || void 0 === uU ? void 0 : uU.scope) === FU
      })).length;
      if (FU === gU.ab) return 1 === nU ? UU("achievements:toastBackfillAccountOne") : UU("achievements:toastBackfillAccountMany", {
        count: nU.toLocaleString(uU)
      });
      const NU = pU(UU, FU);
      return 1 === nU ? UU("achievements:toastBackfillOne", {
        game: NU
      }) : UU("achievements:toastBackfillMany", {
        count: nU.toLocaleString(uU),
        game: NU
      })
    }

    function NU(UU, uU, FU) {
      const tU = FU.amount.toLocaleString(uU);
      return 1 === FU.amount ? UU(`achievements:reward_${FU.currency}_one`, {
        count: tU
      }) : UU(`achievements:reward_${FU.currency}_many`, {
        count: tU
      })
    }

    function dU(UU, uU, FU) {
      let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return FU <= 0 || null === (0, tU.h)(aU) ? null : UU("achievements:seasonPassXp", {
        xp: FU.toLocaleString(uU)
      })
    }

    function AU(UU, uU, FU, tU) {
      const aU = dU(UU, uU, FU),
        gU = null === aU ? [] : [aU];
      for (const pU of tU) gU.push(NU(UU, uU, pU));
      return gU
    }

    function oU(UU, uU, FU, tU, aU) {
      const gU = AU(UU, uU, FU, tU);
      if (0 === gU.length) return null;
      const nU = 1 === gU.length ? gU[0] : UU("achievements:claimAnd", {
        first: gU.slice(0, -1).join(", "),
        last: gU.at(-1)
      });
      return null === aU ? nU : UU("achievements:toastClaimIn", {
        what: nU,
        game: pU(UU, aU)
      })
    }

    function WU(UU, uU) {
      return UU(`achievements:difficulty_${uU}`)
    }

    function KU(UU, uU) {
      return uU.hidden ? UU("achievements:secretTitle") : uU.definition.title
    }

    function xU(UU, uU) {
      return UU("achievements:tier", {
        tier: `${uU.index}/${uU.count}`
      })
    }

    function LU(UU, uU) {
      return uU.hidden ? uU.definition.hint ? UU("achievements:secretHint", {
        hint: uU.definition.hint
      }) : "" : uU.definition.description
    }

    function eU(UU, uU) {
      return null !== uU.unlockedAt || uU.hidden || null === uU.progressLimit ? null : UU(`achievements:progressLimit_${uU.progressLimit}`)
    }

    function bU(UU, uU, FU) {
      const tU = UU(`achievements:rarity_${FU.tier}`);
      if (FU.percent > 0 && FU.percent < .1) return UU("achievements:rarityUnderTenth", {
        tier: tU
      });
      const aU = FU.percent < 1 ? 1 : 0;
      return UU("achievements:rarityLine", {
        tier: tU,
        percent: (Math.floor(FU.percent * 10 ** aU) / 10 ** aU).toLocaleString(uU, {
          maximumFractionDigits: aU
        })
      })
    }

    function qU(UU, uU) {
      return new Date(1e3 * uU).toLocaleDateString(UU, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function CU(UU, uU, FU) {
      return UU("achievements:levelProgress", {
        value: FU.xpIntoLevel.toLocaleString(uU),
        target: FU.xpForNextLevel.toLocaleString(uU),
        next: (FU.level + 1).toLocaleString(uU)
      })
    }
  },
  39516: (UU, uU, FU) => {
    const tU = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public games only","progressLimit_publicGamesNotCreative":"Public games only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, FU(1424).d)(tU)
  },
  39548: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU,
      e: () => NU
    });
    var tU = FU(39540);
    const aU = ".",
      gU = "#000000",
      pU = tU.g - 2;

    function nU(UU, uU, FU) {
      const aU = (uU, FU) => uU >= 0 && uU < tU.g && FU >= 0 && FU < tU.g && UU(uU * tU.g + FU);
      return aU(uU - 1, FU) || aU(uU + 1, FU) || aU(uU, FU - 1) || aU(uU, FU + 1)
    }

    function NU(UU) {
      if (UU.grid.length !== pU || UU.grid.some((UU => UU.length !== pU))) throw new Error(`Item-style achievement icons are ${pU}\xd7${pU}`);
      const uU = [gU],
        FU = new Map;
      for (const tU in UU.palette) {
        const aU = UU.palette[tU].toLowerCase();
        if (aU === gU) throw new Error("Item art has no pure black fill; the outline is the only black");
        FU.set(tU, uU.length), uU.push(aU)
      }
      const NU = new Array(tU.g * tU.g).fill(-1);
      for (let gU = 0; gU < pU; gU++)
        for (let uU = 0; uU < pU; uU++) {
          const pU = UU.grid[gU][uU];
          if (pU === aU) continue;
          const nU = FU.get(pU);
          if (void 0 === nU) throw new Error(`Palette has no colour for "${pU}"`);
          NU[(gU + 1) * tU.g + uU + 1] = nU
        }
      const dU = UU => NU[UU] > 0;
      let AU = "";
      for (let gU = 0; gU < tU.g; gU++)
        for (let UU = 0; UU < tU.g; UU++) {
          const uU = NU[gU * tU.g + UU];
          uU > 0 ? AU += uU.toString(36) : nU(dU, gU, UU) ? AU += "0" : AU += aU
        }
      return {
        palette: uU,
        pixels: AU
      }
    }

    function dU(UU) {
      const uU = [];
      for (const FU of UU.pixels) uU.push(FU === aU ? null : UU.palette[parseInt(FU, 36)]);
      return uU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);