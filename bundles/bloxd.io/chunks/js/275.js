export const id = 275;
export const ids = [275];
export const modules = {
  38899: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      e: () => AU,
      h: () => uU
    });
    var nU = eU(4538);

    function FU(UU) {
      return Number.isInteger(UU) && UU > 0 && UU <= nU.x
    }

    function OU(UU, jU, eU, OU) {
      const TU = (0, nU.yb)(jU);
      return void 0 === jU.reward || OU && FU(jU.reward) || TU.push(`reward must be an integer 1-${nU.x}, in a set with a reward`), (0, nU.ub)(UU) || TU.push(`id must match ${nU.l} and not be a prototype key`), jU.progress && (Object.hasOwn(eU, jU.progress.counter) || TU.push(`progress counter "${jU.progress.counter}" is not declared`), (0, nU.wb)(jU.progress.target, nU.I) || TU.push(`progress target must be an integer ${nU.I}-${nU.u}`)), void 0 === jU.xp || Number.isInteger(jU.xp) && jU.xp > 0 && jU.xp <= nU.B || TU.push(`xp must be an integer 1-${nU.B}`), void 0 === jU.category || nU.d.includes(jU.category) || TU.push(`category must be one of ${nU.d.join(", ")}`), void 0 !== jU.addedAt && Number.isNaN(Date.parse(jU.addedAt)) && TU.push("addedAt must be an ISO date"), KU(jU.retiresAt) || TU.push(pU), TU.map((jU => `${UU}: ${jU}`))
    }
    const pU = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function KU(UU) {
      return void 0 === UU || /(Z|[+-]\d\d:\d\d)$/.test(UU) && !Number.isNaN(Date.parse(UU))
    }

    function TU(UU, jU) {
      return void 0 === jU || void 0 !== UU.retiresAt && Date.parse(UU.retiresAt) <= Date.parse(jU) ? UU : {
        ...UU,
        retiresAt: jU
      }
    }
    const wU = function(UU) {
        var jU, eU, wU, qU, uU;
        const AU = null !== (jU = UU.counters) && void 0 !== jU ? jU : {},
          lU = function(UU) {
            const jU = [],
              eU = UU.scope === nU.nb;
            (0, nU.ub)(UU.scope) || jU.push(`scope must match ${nU.l} and not be a prototype key`), eU !== (UU.games === nU.D) ? jU.push(`games is "${nU.D}" exactly for the ${nU.nb} set`) : 0 === UU.games.length && jU.push("games must list at least one analytics id"), Number.isNaN(Date.parse(UU.launchedAt)) && jU.push("launchedAt must be an ISO date"), KU(UU.retiresAt) || jU.push(pU), void 0 === UU.killsPerVictim || Number.isInteger(UU.killsPerVictim) && UU.killsPerVictim > 0 || jU.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: FU = null
            } = UU;
            null === FU || Number.isInteger(FU) && FU > 0 || jU.push("seedVersion must be a positive integer");
            for (const OU in UU.counters) {
              (0, nU.ub)(OU) || jU.push(`counter ${OU} must match ${nU.l} and not be a prototype key`);
              const {
                kind: FU = "sum",
                mirrorsStat: pU,
                mirrorsMatch: KU,
                maxPerMinute: TU,
                counts: wU,
                skipsCreative: qU,
                showsMaxPerMinute: uU
              } = UU.counters[OU];
              qU && !eU && jU.push(`counter ${OU}: only the ${nU.nb} set's counters skip creative (achievementsPlugin)`), "derived" !== FU || eU && nU.E.includes(OU) || jU.push(`counter ${OU}: only the ${nU.nb} set has derived counters, named ${nU.E.join(", ")}`), void 0 === pU || !eU && "derived" !== FU && 0 !== pU.length || jU.push(`counter ${OU}: only a game set's stored counters mirror a stat`), void 0 === KU || !eU && "sum" === FU && "won" === KU === ("matchResults" === wU) || jU.push(`counter ${OU}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === TU ? eU && "sum" === FU : "sum" !== FU || !(Number.isInteger(TU) && TU > 0)) && jU.push(`counter ${OU}: the ${nU.nb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), uU && void 0 === TU && jU.push(`counter ${OU}: only a counter with a maxPerMinute shows it`), void 0 !== wU && "sum" !== FU && jU.push(`counter ${OU}: only a "sum" counter counts events`)
            }
            return jU
          }(UU),
          JU = null !== (eU = UU.reward) && void 0 !== eU ? eU : null,
          WU = JU && function(UU, jU) {
            return !jU && nU.z.includes(UU.currency) && nU.h.every((jU => {
              var eU;
              return FU(null === (eU = UU.byDifficulty) || void 0 === eU ? void 0 : eU[jU])
            }))
          }(JU, UU.scope === nU.nb) ? JU : null;
        null !== JU && null === WU && lU.push(`reward: only a game set pays one, in a known currency, an integer 1-${nU.x} for each difficulty`);
        const aU = KU(UU.retiresAt) ? UU.retiresAt : void 0,
          zU = {};
        for (const nU in UU.achievements) {
          const jU = OU(nU, UU.achievements[nU], AU, null !== JU);
          0 === jU.length && (zU[nU] = TU(UU.achievements[nU], aU)), lU.push(...jU)
        }
        if (lU.length > 0) {
          const jU = `Invalid achievement set "${UU.scope}":\n${lU.join("\n")}`;
          0, console.error(jU)
        }
        return {
          scope: UU.scope,
          games: UU.games,
          earnIn: null !== (wU = UU.earnIn) && void 0 !== wU ? wU : "publicLobbies",
          seedVersion: null !== (qU = UU.seedVersion) && void 0 !== qU ? qU : null,
          killsPerVictim: null !== (uU = UU.killsPerVictim) && void 0 !== uU ? uU : 3,
          reward: WU,
          launchedAt: UU.launchedAt,
          counters: AU,
          achievements: zU
        }
      }({
        scope: nU.nb,
        games: nU.D,
        launchedAt: "2026-11-12",
        seedVersion: 3,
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
            maxPerMinute: 100,
            publicOnly: !0,
            showsMaxPerMinute: !0
          },
          fish_caught: {
            maxPerMinute: 20,
            publicOnly: !0
          },
          chests_opened: {
            maxPerMinute: 20,
            publicOnly: !0
          },
          emotes_played: {
            maxPerMinute: 6,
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
          games_25: {
            title: "Back for More",
            description: "Play 25 games",
            category: "general",
            progress: {
              counter: "games_played",
              target: 25
            },
            addedAt: "2026-12-04"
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
          play_3_hours: {
            title: "Getting Comfy",
            description: "Play for 3 hours in total",
            category: "general",
            progress: {
              counter: "play_minutes",
              target: 180
            },
            addedAt: "2026-12-04"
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
          losses_100: {
            title: "Never Give Up",
            description: "Play on through 100 lost matches",
            category: "general",
            progress: {
              counter: "losses",
              target: 100
            },
            difficulty: "medium",
            secret: !0,
            hint: "Get back up, again and again",
            addedAt: "2026-12-04"
          },
          losses_1000: {
            title: "Unbreakable",
            description: "Play on through 1,000 lost matches",
            category: "general",
            progress: {
              counter: "losses",
              target: 1e3
            },
            difficulty: "hard",
            secret: !0,
            hint: "Nothing keeps you down for long",
            addedAt: "2026-12-04"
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
          blocks_placed_100000: {
            title: "Grand Architect",
            description: "Place 100,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_placed",
              target: 1e5
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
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
          blocks_broken_100000: {
            title: "Wrecking Ball",
            description: "Break 100,000 blocks",
            category: "building",
            progress: {
              counter: "blocks_broken",
              target: 1e5
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          items_crafted_50: {
            title: "Crafty",
            description: "Craft 50 times",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 50
            }
          },
          items_crafted_1000: {
            title: "Artisan",
            description: "Craft 1,000 times",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 1e3
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          items_crafted_10000: {
            title: "Crafting Legend",
            description: "Craft 10,000 times",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 1e4
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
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
          player_kills_50: {
            title: "Contender",
            description: "Defeat 50 players",
            category: "combat",
            progress: {
              counter: "player_kills",
              target: 50
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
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
          mob_kills_10: {
            title: "Mob Swatter",
            description: "Defeat 10 mobs",
            category: "combat",
            progress: {
              counter: "mob_kills",
              target: 10
            },
            addedAt: "2026-12-04"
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
          mob_kills_1000: {
            title: "Monster Slayer",
            description: "Defeat 1,000 mobs",
            category: "combat",
            progress: {
              counter: "mob_kills",
              target: 1e3
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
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
          fish_100: {
            title: "Catch of the Day",
            description: "Catch 100 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 100
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          fish_1000: {
            title: "Master Angler",
            description: "Catch 1,000 fish",
            category: "exploration",
            progress: {
              counter: "fish_caught",
              target: 1e3
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
          },
          chests_10: {
            title: "Sneak Peek",
            description: "Open 10 chests",
            category: "exploration",
            progress: {
              counter: "chests_opened",
              target: 10
            },
            secret: !0,
            hint: "Some boxes are worth a look",
            addedAt: "2026-12-04"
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
          chests_1000: {
            title: "Treasure Hoarder",
            description: "Open 1,000 chests",
            category: "exploration",
            progress: {
              counter: "chests_opened",
              target: 1e3
            },
            difficulty: "hard",
            secret: !0,
            hint: "Leave no lid unlifted",
            addedAt: "2026-12-04"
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
          jumps_25000: {
            title: "Spring Loaded",
            description: "Jump 25,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 25e3
            },
            difficulty: "medium",
            addedAt: "2026-12-04"
          },
          jumps_250000: {
            title: "Defying Gravity",
            description: "Jump 250,000 times",
            category: "exploration",
            progress: {
              counter: "jumps",
              target: 25e4
            },
            difficulty: "hard",
            addedAt: "2026-12-04"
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
          emotes_100: {
            title: "Showstopper",
            description: "Play 100 emotes",
            category: "social",
            progress: {
              counter: "emotes_played",
              target: 100
            },
            difficulty: "medium",
            secret: !0,
            hint: "Keep the show going",
            addedAt: "2026-12-04"
          },
          modes_2: {
            title: "Day Tripper",
            description: "Play 2 different games",
            category: "exploration",
            progress: {
              counter: "modes_played",
              target: 2
            },
            addedAt: "2026-12-04"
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
            addedAt: "2026-11-17",
            retired: !0,
            retiresAt: "2026-12-04T12:00:00Z"
          },
          defeat_slushie: {
            title: "Brain Freeze",
            description: "Defeat slushiegoose, a Bloxd developer",
            category: "combat",
            difficulty: "medium",
            addedAt: "2026-12-04",
            retiresAt: "2026-12-11T17:00:00Z",
            hidesCountdown: !0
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
      qU = [{
        set: wU
      }],
      uU = qU.map((UU => {
        let {
          set: jU
        } = UU;
        return jU.scope
      }));

    function AU(UU, jU) {
      var eU;
      let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const FU = null === (eU = qU.find((jU => jU.set.scope === UU))) || void 0 === eU ? void 0 : eU.set;
      return void 0 !== FU && Object.hasOwn("achievement" === nU ? FU.achievements : FU.counters, jU)
    }
  },
  38905: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      f: () => pU,
      j: () => TU,
      k: () => OU
    });
    var nU = eU(2113),
      FU = eU(4538);

    function OU(UU) {
      return null !== function(UU) {
        return (0, nU.f)(UU)
      }(UU)
    }

    function pU(UU, jU) {
      return OU(jU) ? (0, FU.gb)(UU) : 0
    }

    function KU(UU, jU, eU) {
      return null !== jU || pU(UU, eU) > 0
    }

    function TU(UU) {
      let jU = null;
      for (const {
          startsAtMs: eU,
          endsAtMs: FU
        }
        of nU.o)
        for (const nU of [eU, FU]) nU > UU && (null === jU || nU < jU) && (jU = nU);
      return jU
    }
  },
  38894: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      h: () => TU
    });
    var nU = eU(4534),
      FU = eU(4538),
      OU = eU(38899),
      pU = eU(38905);
    class KU {
      constructor(UU) {
        this.sets = UU, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const jU = UU.filter((UU => UU.games === FU.D));
        if (1 !== jU.length) throw new Error(`Expected one global achievement set, got ${jU.length}`);
        this.globalSet = jU[0];
        for (const eU of UU) this.add(eU);
        for (const eU of this.setsByGame.values()) eU.sort(((UU, jU) => UU.games.length - jU.games.length))
      }
      add(UU) {
        if (this.setByScope.has(UU.scope) || (0, nU.g)(UU.scope)) throw new Error(`Achievement set scope ${UU.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(UU.scope, UU), UU.games !== FU.D)
          for (const eU of UU.games) {
            var jU;
            const nU = null !== (jU = this.setsByGame.get(eU)) && void 0 !== jU ? jU : [];
            nU.push(UU), this.setsByGame.set(eU, nU)
          }
      }
      getAchievementSet(UU) {
        var jU;
        return null !== (jU = this.setByScope.get(UU)) && void 0 !== jU ? jU : null
      }
      getAchievementSetsForGame(UU) {
        var jU;
        return null !== (jU = this.setsByGame.get(UU)) && void 0 !== jU ? jU : []
      }
      getModeKey(UU) {
        var jU, eU;
        return null !== (jU = null === (eU = this.getAchievementSetsForGame(UU)[0]) || void 0 === eU ? void 0 : eU.scope) && void 0 !== jU ? jU : UU
      }
      getDefinition(UU) {
        const jU = (0, nU.h)(UU),
          eU = jU && this.getAchievementSet(jU.scope);
        return eU && Object.hasOwn(eU.achievements, jU.name) ? eU.achievements[jU.name] : null
      }
      getReward(UU) {
        const jU = (0, nU.h)(UU),
          eU = jU && this.getAchievementSet(jU.scope);
        return eU ? (0, FU.bb)(eU, jU.name) : null
      }
      givesClaimAt(UU, jU) {
        const eU = this.getDefinition(UU);
        return null !== eU && (0, pU.d)(eU, this.getReward(UU), jU)
      }
      isClaimableIn(UU, jU) {
        var eU;
        if (null === this.getReward(UU)) return !0;
        const FU = null === (eU = (0, nU.h)(UU)) || void 0 === eU ? void 0 : eU.scope;
        return void 0 !== FU && jU.includes(FU)
      }
      getKnownKeys(UU) {
        return UU.filter((UU => null !== this.getDefinition(UU)))
      }
    }
    const TU = new KU(OU.c.map((UU => {
      let {
        set: jU
      } = UU;
      return jU
    })).sort(((UU, jU) => Number(jU.games === FU.D) - Number(UU.games === FU.D) || (UU.scope < jU.scope ? -1 : UU.scope > jU.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);