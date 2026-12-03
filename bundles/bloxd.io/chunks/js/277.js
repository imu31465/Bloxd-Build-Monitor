export const id = 277;
export const ids = [277];
export const modules = {
  39557: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      c: () => dU,
      e: () => NU
    });
    var tU = FU(39540);

    function aU(UU) {
      return Number.isInteger(UU) && UU > 0 && UU <= tU.q
    }

    function gU(UU, uU, FU, gU) {
      const pU = (0, tU.eb)(uU);
      return void 0 === uU.reward || gU && aU(uU.reward) || pU.push(`reward must be an integer 1-${tU.q}, in a set with a reward`), (0, tU.bb)(UU) || pU.push(`id must match ${tU.j} and not be a prototype key`), uU.progress && (Object.hasOwn(FU, uU.progress.counter) || pU.push(`progress counter "${uU.progress.counter}" is not declared`), (0, tU.db)(uU.progress.target, tU.D) || pU.push(`progress target must be an integer ${tU.D}-${tU.n}`)), void 0 === uU.xp || Number.isInteger(uU.xp) && uU.xp > 0 && uU.xp <= tU.w || pU.push(`xp must be an integer 1-${tU.w}`), void 0 === uU.category || tU.b.includes(uU.category) || pU.push(`category must be one of ${tU.b.join(", ")}`), void 0 !== uU.addedAt && Number.isNaN(Date.parse(uU.addedAt)) && pU.push("addedAt must be an ISO date"), pU.map((uU => `${UU}: ${uU}`))
    }
    const pU = function(UU) {
        var uU, FU, pU, nU, NU;
        const dU = null !== (uU = UU.counters) && void 0 !== uU ? uU : {},
          AU = function(UU) {
            const uU = [],
              FU = UU.scope === tU.ab;
            (0, tU.bb)(UU.scope) || uU.push(`scope must match ${tU.j} and not be a prototype key`), FU !== (UU.games === tU.x) ? uU.push(`games is "${tU.x}" exactly for the ${tU.ab} set`) : 0 === UU.games.length && uU.push("games must list at least one analytics id"), Number.isNaN(Date.parse(UU.launchedAt)) && uU.push("launchedAt must be an ISO date"), void 0 === UU.killsPerVictim || Number.isInteger(UU.killsPerVictim) && UU.killsPerVictim > 0 || uU.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: aU = null
            } = UU;
            null === aU || Number.isInteger(aU) && aU > 0 || uU.push("seedVersion must be a positive integer");
            for (const gU in UU.counters) {
              (0, tU.bb)(gU) || uU.push(`counter ${gU} must match ${tU.j} and not be a prototype key`);
              const {
                kind: aU = "sum",
                mirrorsStat: pU,
                mirrorsMatch: nU,
                maxPerMinute: NU,
                counts: dU,
                skipsCreative: AU
              } = UU.counters[gU];
              AU && !FU && uU.push(`counter ${gU}: only the ${tU.ab} set's counters skip creative (achievementsPlugin)`), "derived" !== aU || FU && tU.A.includes(gU) || uU.push(`counter ${gU}: only the ${tU.ab} set has derived counters, named ${tU.A.join(", ")}`), void 0 === pU || !FU && "derived" !== aU && 0 !== pU.length || uU.push(`counter ${gU}: only a game set's stored counters mirror a stat`), void 0 === nU || !FU && "sum" === aU && "won" === nU === ("matchResults" === dU) || uU.push(`counter ${gU}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === NU ? FU && "sum" === aU : "sum" !== aU || !(Number.isInteger(NU) && NU > 0)) && uU.push(`counter ${gU}: the ${tU.ab} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 !== dU && "sum" !== aU && uU.push(`counter ${gU}: only a "sum" counter counts events`)
            }
            return uU
          }(UU),
          oU = null !== (FU = UU.reward) && void 0 !== FU ? FU : null,
          WU = oU && function(UU, uU) {
            return !uU && tU.u.includes(UU.currency) && tU.d.every((uU => {
              var FU;
              return aU(null === (FU = UU.byDifficulty) || void 0 === FU ? void 0 : FU[uU])
            }))
          }(oU, UU.scope === tU.ab) ? oU : null;
        null !== oU && null === WU && AU.push(`reward: only a game set pays one, in a known currency, an integer 1-${tU.q} for each difficulty`);
        const KU = {};
        for (const tU in UU.achievements) {
          const uU = gU(tU, UU.achievements[tU], dU, null !== oU);
          0 === uU.length && (KU[tU] = UU.achievements[tU]), AU.push(...uU)
        }
        if (AU.length > 0) {
          const uU = `Invalid achievement set "${UU.scope}":\n${AU.join("\n")}`;
          0, console.error(uU)
        }
        return {
          scope: UU.scope,
          games: UU.games,
          earnIn: null !== (pU = UU.earnIn) && void 0 !== pU ? pU : "publicLobbies",
          seedVersion: null !== (nU = UU.seedVersion) && void 0 !== nU ? nU : null,
          killsPerVictim: null !== (NU = UU.killsPerVictim) && void 0 !== NU ? NU : 3,
          reward: WU,
          launchedAt: UU.launchedAt,
          counters: dU,
          achievements: KU
        }
      }({
        scope: tU.ab,
        games: tU.x,
        launchedAt: "2026-11-12",
        seedVersion: 2,
        counters: {
          games_played: {
            maxPerMinute: 5,
            publicOnly: !0
          },
          wins: {
            maxPerMinute: 5,
            counts: "matchResults"
          },
          losses: {
            maxPerMinute: 5,
            counts: "matchResults"
          },
          play_minutes: {
            maxPerMinute: 5
          },
          blocks_placed: {
            maxPerMinute: 600,
            publicOnly: !0,
            skipsCreative: !0
          },
          blocks_broken: {
            maxPerMinute: 600,
            publicOnly: !0,
            skipsCreative: !0
          },
          player_kills: {
            maxPerMinute: 30,
            counts: "playerKills",
            publicOnly: !0
          },
          mob_kills: {
            maxPerMinute: 120,
            publicOnly: !0
          },
          items_crafted: {
            maxPerMinute: 600,
            publicOnly: !0
          },
          fish_caught: {
            maxPerMinute: 20,
            publicOnly: !0
          },
          chests_opened: {
            maxPerMinute: 60,
            publicOnly: !0
          },
          emotes_played: {
            maxPerMinute: 30,
            publicOnly: !0
          },
          jumps: {
            maxPerMinute: 400,
            publicOnly: !0
          },
          modes_played: {
            kind: "derived",
            publicOnly: !0
          }
        },
        achievements: {
          welcome: {
            title: "Welcome to Bloxd",
            description: "Join your first game",
            category: "general"
          },
          games_10: {
            title: "Regular",
            description: "Play 10 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 10
            }
          },
          games_100: {
            title: "Seasoned Player",
            description: "Play 100 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 100
            },
            difficulty: "medium"
          },
          games_1000: {
            title: "Bloxd Veteran",
            description: "Play 1,000 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 1e3
            },
            difficulty: "hard"
          },
          play_hour: {
            title: "Settling In",
            description: "Play for an hour in total",
            category: "general",
            progress: {
              counter: "play_minutes",
              target: 60
            }
          },
          play_10_hours: {
            title: "Time Flies",
            description: "Play for 10 hours in total",
            category: "general",
            progress: {
              counter: "play_minutes",
              target: 600
            },
            difficulty: "hard"
          },
          first_win: {
            title: "Winner Winner",
            description: "Win a game",
            category: "mastery",
            progress: {
              counter: "wins",
              target: 1
            }
          },
          wins_25: {
            title: "On a Roll",
            description: "Win 25 games",
            category: "mastery",
            progress: {
              counter: "wins",
              target: 25
            },
            difficulty: "medium"
          },
          wins_250: {
            title: "Champion",
            description: "Win 250 games",
            category: "mastery",
            progress: {
              counter: "wins",
              target: 250
            },
            difficulty: "hard"
          },
          try_again: {
            title: "Try, Try Again",
            description: "Play on through 10 lost matches. Every loss is practice!",
            category: "general",
            progress: {
              counter: "losses",
              target: 10
            },
            secret: !0,
            hint: "Keep going, even when it doesn't go your way",
            addedAt: "2026-11-12"
          },
          blocks_placed_100: {
            title: "Builder",
            description: "Place 100 blocks",
            category: "building",
            progress: {
              counter: "blocks_placed",
              target: 100
            }
          },
          blocks_placed_10000: {
            title: "Master Builder",
            description: "Place 10,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_placed",
              target: 1e4
            },
            difficulty: "medium"
          },
          blocks_broken_100: {
            title: "Breaking Ground",
            description: "Break 100 blocks",
            category: "building",
            progress: {
              counter: "blocks_broken",
              target: 100
            }
          },
          blocks_broken_10000: {
            title: "Demolition Expert",
            description: "Break 10,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_broken",
              target: 1e4
            },
            difficulty: "medium"
          },
          items_crafted_50: {
            title: "Crafty",
            description: "Craft 50 items",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 50
            }
          },
          first_player_kill: {
            title: "Worthy Opponent",
            description: "Defeat another player",
            category: "combat",
            progress: {
              counter: "player_kills",
              target: 1
            }
          },
          player_kills_500: {
            title: "Battle Hardened",
            description: "Defeat 500 players",
            category: "combat",
            progress: {
              counter: "player_kills",
              target: 500
            },
            difficulty: "hard"
          },
          mob_kills_100: {
            title: "Monster Hunter",
            description: "Defeat 100 mobs",
            category: "combat",
            progress: {
              counter: "mob_kills",
              target: 100
            },
            difficulty: "medium"
          },
          fish_10: {
            title: "Gone Fishing",
            description: "Catch 10 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 10
            }
          },
          chests_100: {
            title: "Treasure Seeker",
            description: "Open 100 chests",
            category: "exploration",
            progress: {
              counter: "chests_opened",
              target: 100
            },
            difficulty: "medium",
            secret: !0,
            hint: "What could be inside all those boxes?"
          },
          jumps_1000: {
            title: "Bouncy",
            description: "Jump 1,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 1e3
            }
          },
          first_emote: {
            title: "Express Yourself",
            description: "Play an emote",
            category: "social",
            progress: {
              counter: "emotes_played",
              target: 1
            },
            secret: !0,
            hint: "Show everyone how you feel"
          },
          explorer: {
            title: "Explorer",
            description: "Play 5 different games",
            category: "exploration",
            progress: {
              counter: "modes_played",
              target: 5
            },
            difficulty: "medium"
          },
          globetrotter: {
            title: "Globetrotter",
            description: "Play 15 different games",
            category: "exploration",
            progress: {
              counter: "modes_played",
              target: 15
            },
            difficulty: "hard"
          },
          logged_in: {
            title: "Making It Official",
            description: "Log in to your Bloxd account",
            category: "general",
            addedAt: "2026-11-17"
          },
          mobile_app: {
            title: "On the Go",
            description: "Play on the Bloxd mobile app",
            category: "general",
            addedAt: "2026-11-17"
          },
          own_world: {
            title: "Worldbuilder",
            description: "Create a world of your own",
            category: "building",
            addedAt: "2026-11-17"
          },
          create_party: {
            title: "Party Starter",
            description: "Create a party",
            category: "social",
            addedAt: "2026-11-17"
          },
          party_game: {
            title: "Better Together",
            description: "Join a game with a member of your party",
            category: "social",
            addedAt: "2026-11-17"
          },
          met_developer: {
            title: "Meet the Makers",
            description: "Play in the same game as a Bloxd developer",
            category: "social",
            secret: !0,
            hint: "Keep an eye out for someone with a wrench",
            addedAt: "2026-11-17"
          },
          defeat_founder: {
            title: "Kingslayer",
            description: "Defeat Arthur, the founder of Bloxd",
            category: "combat",
            difficulty: "medium",
            secret: !0,
            hint: "Even the one who built Bloxd can be beaten",
            addedAt: "2026-11-17"
          },
          add_friend: {
            title: "Friendly Face",
            description: "Become friends with another player",
            category: "social",
            addedAt: "2026-11-17"
          },
          publish_game: {
            title: "Game Maker",
            description: "Publish a custom game",
            category: "building",
            difficulty: "medium",
            addedAt: "2026-11-17"
          },
          youtube_visit: {
            title: "Tuned In",
            description: "Open our YouTube link from the Bloxd home page",
            category: "social",
            xp: 50,
            addedAt: "2026-11-17"
          },
          discord_visit: {
            title: "Come Say Hi",
            description: "Open our Discord link from the Bloxd home page",
            category: "social",
            xp: 50,
            addedAt: "2026-11-17"
          }
        }
      }),
      nU = [{
        set: pU,
        loadIcons: () => FU.e(278).then((() => FU(54473))).then((UU => UU.globalAchievementIcons))
      }],
      NU = nU.map((UU => {
        let {
          set: uU
        } = UU;
        return uU.scope
      }));

    function dU(UU, uU) {
      var FU;
      let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const aU = null === (FU = nU.find((uU => uU.set.scope === UU))) || void 0 === FU ? void 0 : FU.set;
      return void 0 !== aU && Object.hasOwn("achievement" === tU ? aU.achievements : aU.counters, uU)
    }
  },
  39566: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      f: () => gU,
      h: () => nU,
      i: () => NU
    });
    var tU = FU(39540);
    const aU = /^custom_[A-Za-z0-9_-]{21}$/;

    function gU(UU, uU) {
      return `${UU}/${uU}`
    }
    const pU = gU(tU.ab, tU.m);

    function nU(UU) {
      return aU.test(UU)
    }

    function NU(UU) {
      const uU = UU.indexOf("/"),
        FU = UU.slice(0, uU),
        aU = UU.slice(uU + 1);
      return uU > 0 && ((0, tU.bb)(FU) || nU(FU)) && (0, tU.bb)(aU) ? {
        scope: FU,
        name: aU
      } : null
    }
  },
  39610: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      c: () => xU,
      e: () => oU
    });
    var tU = FU(36838);
    const aU = !1,
      gU = 12e3,
      pU = 101,
      nU = tU.c,
      NU = (() => {
        const UU = (gU / 1e3) ** (1 / (pU - 2)),
          uU = 1e3 / nU,
          FU = [0, 0];
        for (let tU = 2; tU <= pU; tU++) FU.push(FU[tU - 1] + Math.round(uU * UU ** (tU - 2)) * nU);
        return FU
      })();

    function dU(UU) {
      return UU < pU ? NU[UU + 1] - NU[UU] : gU
    }

    function AU(UU) {
      return UU <= pU ? NU[Math.max(UU, 1)] : NU[pU] + (UU - pU) * gU
    }

    function oU(UU) {
      let uU;
      if (UU >= NU[pU]) uU = pU + Math.floor((UU - NU[pU]) / gU);
      else
        for (uU = 1; NU[uU + 1] <= UU;) uU++;
      return {
        level: uU,
        xpIntoLevel: UU - AU(uU),
        xpForNextLevel: dU(uU)
      }
    }
    const WU = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      KU = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function xU(UU) {
      return KU[function(UU) {
        var uU;
        return (null !== (uU = WU.findLast((uU => {
          let [, FU] = uU;
          return UU >= FU
        }))) && void 0 !== uU ? uU : WU[0])[0]
      }(UU)]
    }
  },
  39582: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      e: () => nU,
      g: () => WU,
      k: () => dU,
      m: () => KU
    });
    var tU = FU(229),
      aU = FU(39566),
      gU = FU(39540),
      pU = FU(39591);
    const nU = 3,
      NU = 64,
      dU = 20,
      AU = 64,
      oU = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function WU() {
      return {
        unlocks: (0, tU.f)(),
        claims: (0, tU.f)(),
        counters: (0, tU.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, tU.f)(),
        companions: (0, tU.f)(),
        announcedOutOfGame: [],
        schema: oU,
        unknownFields: (0, tU.f)()
      }
    }

    function KU(UU) {
      const uU = new Set(UU.filter((UU => {
          var uU;
          return "string" === typeof UU && (null === (uU = (0, aU.i)(UU)) || void 0 === uU ? void 0 : uU.scope) === gU.ab
        }))),
        FU = pU.b.filter((UU => uU.has(UU)));
      return [...new Set([...FU, ...uU])].slice(0, AU)
    }
  },
  39564: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      h: () => nU
    });
    var tU = FU(39566),
      aU = FU(39540),
      gU = FU(39557);
    class pU {
      constructor(UU) {
        this.sets = UU, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const uU = UU.filter((UU => UU.games === aU.x));
        if (1 !== uU.length) throw new Error(`Expected one global achievement set, got ${uU.length}`);
        this.globalSet = uU[0];
        for (const FU of UU) this.add(FU);
        for (const FU of this.setsByGame.values()) FU.sort(((UU, uU) => UU.games.length - uU.games.length))
      }
      add(UU) {
        if (this.setByScope.has(UU.scope) || (0, tU.h)(UU.scope)) throw new Error(`Achievement set scope ${UU.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(UU.scope, UU), UU.games !== aU.x)
          for (const FU of UU.games) {
            var uU;
            const tU = null !== (uU = this.setsByGame.get(FU)) && void 0 !== uU ? uU : [];
            tU.push(UU), this.setsByGame.set(FU, tU)
          }
      }
      getAchievementSet(UU) {
        var uU;
        return null !== (uU = this.setByScope.get(UU)) && void 0 !== uU ? uU : null
      }
      getAchievementSetsForGame(UU) {
        var uU;
        return null !== (uU = this.setsByGame.get(UU)) && void 0 !== uU ? uU : []
      }
      getModeKey(UU) {
        var uU, FU;
        return null !== (uU = null === (FU = this.getAchievementSetsForGame(UU)[0]) || void 0 === FU ? void 0 : FU.scope) && void 0 !== uU ? uU : UU
      }
      getDefinition(UU) {
        const uU = (0, tU.i)(UU),
          FU = uU && this.getAchievementSet(uU.scope);
        return FU && Object.hasOwn(FU.achievements, uU.name) ? FU.achievements[uU.name] : null
      }
      getReward(UU) {
        const uU = (0, tU.i)(UU),
          FU = uU && this.getAchievementSet(uU.scope);
        return FU ? (0, aU.N)(FU, uU.name) : null
      }
      isClaimableIn(UU, uU) {
        var FU;
        if (null === this.getReward(UU)) return !0;
        const aU = null === (FU = (0, tU.i)(UU)) || void 0 === FU ? void 0 : FU.scope;
        return void 0 !== aU && uU.includes(aU)
      }
      getKnownKeys(UU) {
        return UU.filter((UU => null !== this.getDefinition(UU)))
      }
    }
    const nU = new pU(gU.b.map((UU => {
      let {
        set: uU
      } = UU;
      return uU
    })).sort(((UU, uU) => Number(uU.games === aU.x) - Number(UU.games === aU.x) || (UU.scope < uU.scope ? -1 : UU.scope > uU.scope ? 1 : 0))))
  },
  39540: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => KU,
      D: () => vU,
      F: () => cU,
      G: () => hU,
      K: () => JU,
      L: () => sU,
      N: () => yU,
      P: () => SU,
      S: () => ZU,
      U: () => EU,
      Y: () => zU,
      ab: () => oU,
      b: () => dU,
      bb: () => eU,
      d: () => aU,
      db: () => PU,
      eb: () => GU,
      g: () => xU,
      j: () => LU,
      m: () => WU,
      n: () => iU,
      q: () => NU,
      u: () => nU,
      w: () => pU,
      x: () => AU
    });
    var tU = FU(229);
    const aU = ["easy", "medium", "hard"],
      gU = {
        easy: 100,
        medium: 250,
        hard: 500
      },
      pU = 5e3,
      nU = ["coins", "diamonds"],
      NU = 1e3,
      dU = ["general", "combat", "building", "exploration", "social", "mastery"],
      AU = "*",
      oU = "account",
      WU = "play_minutes",
      KU = ["modes_played", "achievements_unlocked", "achievement_xp", "games_mastered"],
      xU = 8,
      LU = /^[a-z0-9_]{1,32}$/;

    function eU(UU) {
      return LU.test(UU) && !(0, tU.e)(UU)
    }
    const bU = 32,
      qU = 80,
      CU = 60,
      vU = 1,
      iU = 1e6;

    function sU(UU, uU) {
      var FU;
      const tU = null === (FU = uU.progress) || void 0 === FU ? void 0 : FU.counter,
        aU = void 0 !== tU && Object.hasOwn(UU.counters, tU) ? UU.counters[tU] : void 0;
      return (UU.games === AU || "anyLobby" === UU.earnIn) && void 0 !== aU && function(UU) {
        return !0 === UU.publicOnly || "matchResults" === UU.counts || void 0 !== UU.mirrorsMatch
      }(aU) ? aU.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
    }

    function GU(UU) {
      const uU = [];
      return (0 === UU.title.trim().length || UU.title.length > bU) && uU.push(`title must be 1-${bU} characters`), (0 === UU.description.trim().length || UU.description.length > qU) && uU.push(`description must be 1-${qU} characters`), void 0 !== UU.hint && (0 === UU.hint.trim().length || UU.hint.length > CU) && uU.push(`hint must be 1-${CU} characters`), void 0 === UU.hint || UU.secret || uU.push("only secret achievements have hints"), uU
    }

    function PU(UU, uU) {
      return Number.isInteger(UU) && UU >= uU && UU <= iU
    }

    function hU(UU) {
      var uU;
      return null !== (uU = UU.difficulty) && void 0 !== uU ? uU : "easy"
    }

    function EU(UU) {
      var uU;
      return null !== (uU = UU.xp) && void 0 !== uU ? uU : gU[hU(UU)]
    }

    function yU(UU, uU) {
      var FU;
      if (!UU.reward || !Object.hasOwn(UU.achievements, uU)) return null;
      const tU = UU.achievements[uU];
      return {
        currency: UU.reward.currency,
        amount: null !== (FU = tU.reward) && void 0 !== FU ? FU : UU.reward.byDifficulty[hU(tU)]
      }
    }

    function cU(UU, uU) {
      var FU;
      return null !== (FU = UU.counters[uU].kind) && void 0 !== FU ? FU : "sum"
    }

    function zU(UU) {
      return Object.keys(UU.achievements).filter((uU => !UU.achievements[uU].retired))
    }

    function JU(UU, uU) {
      return Object.keys(UU.achievements).filter((FU => {
        var tU;
        return (null === (tU = UU.achievements[FU].progress) || void 0 === tU ? void 0 : tU.counter) === uU
      })).sort(((uU, FU) => UU.achievements[uU].progress.target - UU.achievements[FU].progress.target))
    }

    function SU(UU, uU) {
      return JU(UU, uU).filter((uU => !UU.achievements[uU].retired))
    }

    function ZU(UU) {
      const uU = [];
      for (const FU in UU.counters) {
        const tU = SU(UU, FU);
        tU.length >= 2 && uU.push({
          counter: FU,
          ids: tU
        })
      }
      return uU
    }
  },
  39591: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(39566),
      aU = FU(39540);
    const gU = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((UU => (0, tU.f)(aU.ab, UU)))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);