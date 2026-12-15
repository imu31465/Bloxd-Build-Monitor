export const id = 250;
export const ids = [250];
export const modules = {
  12642: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      e: () => tD,
      i: () => jD
    });
    var kD = FD(4323);

    function sD(DD) {
      return Number.isInteger(DD) && DD > 0 && DD <= kD.s
    }

    function UD(DD, JD, FD, UD) {
      const uD = (0, kD.cb)(JD);
      return void 0 === JD.reward || UD && sD(JD.reward) || uD.push(`reward must be an integer 1-${kD.s}, in a set with a reward`), (0, kD.$)(DD) || uD.push(`id must match ${kD.j} and not be a prototype key`), JD.progress && (Object.hasOwn(FD, JD.progress.counter) || uD.push(`progress counter "${JD.progress.counter}" is not declared`), (0, kD.ab)(JD.progress.target, kD.B) || uD.push(`progress target must be an integer ${kD.B}-${kD.r}`)), void 0 === JD.xp || Number.isInteger(JD.xp) && JD.xp > 0 && JD.xp <= kD.y || uD.push(`xp must be an integer 1-${kD.y}`), void 0 === JD.category || kD.e.includes(JD.category) || uD.push(`category must be one of ${kD.e.join(", ")}`), void 0 !== JD.addedAt && Number.isNaN(Date.parse(JD.addedAt)) && uD.push("addedAt must be an ISO date"), dD(JD.retiresAt) || uD.push(xD), uD.map((JD => `${DD}: ${JD}`))
    }
    const xD = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function dD(DD) {
      return void 0 === DD || /(Z|[+-]\d\d:\d\d)$/.test(DD) && !Number.isNaN(Date.parse(DD))
    }

    function uD(DD, JD) {
      return void 0 === JD || void 0 !== DD.retiresAt && Date.parse(DD.retiresAt) <= Date.parse(JD) ? DD : {
        ...DD,
        retiresAt: JD
      }
    }
    const pD = function(DD) {
        var JD, FD, pD, zD, jD;
        const tD = null !== (JD = DD.counters) && void 0 !== JD ? JD : {},
          eD = function(DD) {
            const JD = [],
              FD = DD.scope === kD.W;
            (0, kD.$)(DD.scope) || JD.push(`scope must match ${kD.j} and not be a prototype key`), FD !== (DD.games === kD.z) ? JD.push(`games is "${kD.z}" exactly for the ${kD.W} set`) : 0 === DD.games.length && JD.push("games must list at least one analytics id"), Number.isNaN(Date.parse(DD.launchedAt)) && JD.push("launchedAt must be an ISO date"), dD(DD.retiresAt) || JD.push(xD), void 0 === DD.killsPerVictim || Number.isInteger(DD.killsPerVictim) && DD.killsPerVictim > 0 || JD.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: sD = null
            } = DD;
            null === sD || Number.isInteger(sD) && sD > 0 || JD.push("seedVersion must be a positive integer");
            for (const UD in DD.counters) {
              (0, kD.$)(UD) || JD.push(`counter ${UD} must match ${kD.j} and not be a prototype key`);
              const {
                kind: sD = "sum",
                mirrorsStat: xD,
                mirrorsMatch: dD,
                maxPerMinute: uD,
                counts: pD,
                skipsCreative: zD,
                showsMaxPerMinute: jD
              } = DD.counters[UD];
              zD && !FD && JD.push(`counter ${UD}: only the ${kD.W} set's counters skip creative (achievementsPlugin)`), "derived" !== sD || FD && kD.A.includes(UD) || JD.push(`counter ${UD}: only the ${kD.W} set has derived counters, named ${kD.A.join(", ")}`), void 0 === xD || !FD && "derived" !== sD && 0 !== xD.length || JD.push(`counter ${UD}: only a game set's stored counters mirror a stat`), void 0 === dD || !FD && "sum" === sD && "won" === dD === ("matchResults" === pD) || JD.push(`counter ${UD}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === uD ? FD && "sum" === sD : "sum" !== sD || !(Number.isInteger(uD) && uD > 0)) && JD.push(`counter ${UD}: the ${kD.W} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), jD && void 0 === uD && JD.push(`counter ${UD}: only a counter with a maxPerMinute shows it`), void 0 !== pD && "sum" !== sD && JD.push(`counter ${UD}: only a "sum" counter counts events`)
            }
            return JD
          }(DD),
          yD = null !== (FD = DD.reward) && void 0 !== FD ? FD : null,
          hD = yD && function(DD, JD) {
            return !JD && kD.u.includes(DD.currency) && kD.h.every((JD => {
              var FD;
              return sD(null === (FD = DD.byDifficulty) || void 0 === FD ? void 0 : FD[JD])
            }))
          }(yD, DD.scope === kD.W) ? yD : null;
        null !== yD && null === hD && eD.push(`reward: only a game set pays one, in a known currency, an integer 1-${kD.s} for each difficulty`);
        const rD = dD(DD.retiresAt) ? DD.retiresAt : void 0,
          GD = {};
        for (const kD in DD.achievements) {
          const JD = UD(kD, DD.achievements[kD], tD, null !== yD);
          0 === JD.length && (GD[kD] = uD(DD.achievements[kD], rD)), eD.push(...JD)
        }
        if (eD.length > 0) {
          const JD = `Invalid achievement set "${DD.scope}":\n${eD.join("\n")}`;
          0, console.error(JD)
        }
        return {
          scope: DD.scope,
          games: DD.games,
          earnIn: null !== (pD = DD.earnIn) && void 0 !== pD ? pD : "publicLobbies",
          seedVersion: null !== (zD = DD.seedVersion) && void 0 !== zD ? zD : null,
          killsPerVictim: null !== (jD = DD.killsPerVictim) && void 0 !== jD ? jD : 3,
          reward: hD,
          launchedAt: DD.launchedAt,
          counters: tD,
          achievements: GD
        }
      }({
        scope: kD.W,
        games: kD.z,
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
      zD = [{
        set: pD
      }],
      jD = zD.map((DD => {
        let {
          set: JD
        } = DD;
        return JD.scope
      }));

    function tD(DD, JD) {
      var FD;
      let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const sD = null === (FD = zD.find((JD => JD.set.scope === DD))) || void 0 === FD ? void 0 : FD.set;
      return void 0 !== sD && Object.hasOwn("achievement" === kD ? sD.achievements : sD.counters, JD)
    }
  },
  12639: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      f: () => dD
    });
    var kD = FD(4316),
      sD = FD(4323),
      UD = FD(12642);
    class xD {
      constructor(DD) {
        this.sets = DD, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const JD = DD.filter((DD => DD.games === sD.z));
        if (1 !== JD.length) throw new Error(`Expected one global achievement set, got ${JD.length}`);
        this.globalSet = JD[0];
        for (const FD of DD) this.add(FD);
        for (const FD of this.setsByGame.values()) FD.sort(((DD, JD) => DD.games.length - JD.games.length))
      }
      add(DD) {
        if (this.setByScope.has(DD.scope) || (0, kD.g)(DD.scope)) throw new Error(`Achievement set scope ${DD.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(DD.scope, DD), DD.games !== sD.z)
          for (const FD of DD.games) {
            var JD;
            const kD = null !== (JD = this.setsByGame.get(FD)) && void 0 !== JD ? JD : [];
            kD.push(DD), this.setsByGame.set(FD, kD)
          }
      }
      getAchievementSet(DD) {
        var JD;
        return null !== (JD = this.setByScope.get(DD)) && void 0 !== JD ? JD : null
      }
      getAchievementSetsForGame(DD) {
        var JD;
        return null !== (JD = this.setsByGame.get(DD)) && void 0 !== JD ? JD : []
      }
      getModeKey(DD) {
        var JD, FD;
        return null !== (JD = null === (FD = this.getAchievementSetsForGame(DD)[0]) || void 0 === FD ? void 0 : FD.scope) && void 0 !== JD ? JD : DD
      }
      getDefinition(DD) {
        const JD = (0, kD.j)(DD),
          FD = JD && this.getAchievementSet(JD.scope);
        return FD && Object.hasOwn(FD.achievements, JD.name) ? FD.achievements[JD.name] : null
      }
      getReward(DD) {
        const JD = (0, kD.j)(DD),
          FD = JD && this.getAchievementSet(JD.scope);
        return FD ? (0, sD.N)(FD, JD.name) : null
      }
      isClaimableIn(DD, JD) {
        var FD;
        if (null === this.getReward(DD)) return !0;
        const sD = null === (FD = (0, kD.j)(DD)) || void 0 === FD ? void 0 : FD.scope;
        return void 0 !== sD && JD.includes(sD)
      }
      getKnownKeys(DD) {
        return DD.filter((DD => null !== this.getDefinition(DD)))
      }
    }
    const dD = new xD(UD.b.map((DD => {
      let {
        set: JD
      } = DD;
      return JD
    })).sort(((DD, JD) => Number(JD.games === sD.z) - Number(DD.games === sD.z) || (DD.scope < JD.scope ? -1 : DD.scope > JD.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);