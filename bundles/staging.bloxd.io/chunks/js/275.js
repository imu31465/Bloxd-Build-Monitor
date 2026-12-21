export const id = 275;
export const ids = [275];
export const modules = {
  38645: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Uk,
      e: () => Ck,
      g: () => Ak
    });
    var rk = jk(4490);

    function Yk(kk) {
      return Number.isInteger(kk) && kk > 0 && kk <= rk.n
    }

    function Qk(kk, Rk, jk, Qk) {
      const ck = (0, rk.cb)(Rk);
      return void 0 === Rk.reward || Qk && Yk(Rk.reward) || ck.push(`reward must be an integer 1-${rk.n}, in a set with a reward`), (0, rk.Z)(kk) || ck.push(`id must match ${rk.i} and not be a prototype key`), Rk.progress && (Object.hasOwn(jk, Rk.progress.counter) || ck.push(`progress counter "${Rk.progress.counter}" is not declared`), (0, rk.$)(Rk.progress.target, rk.v) || ck.push(`progress target must be an integer ${rk.v}-${rk.m}`)), void 0 === Rk.xp || Number.isInteger(Rk.xp) && Rk.xp > 0 && Rk.xp <= rk.p || ck.push(`xp must be an integer 1-${rk.p}`), void 0 === Rk.category || rk.e.includes(Rk.category) || ck.push(`category must be one of ${rk.e.join(", ")}`), void 0 !== Rk.addedAt && Number.isNaN(Date.parse(Rk.addedAt)) && ck.push("addedAt must be an ISO date"), Tk(Rk.retiresAt) || ck.push(wk), ck.map((Rk => `${kk}: ${Rk}`))
    }
    const wk = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Tk(kk) {
      return void 0 === kk || /(Z|[+-]\d\d:\d\d)$/.test(kk) && !Number.isNaN(Date.parse(kk))
    }

    function ck(kk, Rk) {
      return void 0 === Rk || void 0 !== kk.retiresAt && Date.parse(kk.retiresAt) <= Date.parse(Rk) ? kk : {
        ...kk,
        retiresAt: Rk
      }
    }
    const yk = function(kk) {
        var Rk, jk, yk, Uk, Ak;
        const Ck = null !== (Rk = kk.counters) && void 0 !== Rk ? Rk : {},
          Ek = function(kk) {
            const Rk = [],
              jk = kk.scope === rk.V;
            (0, rk.Z)(kk.scope) || Rk.push(`scope must match ${rk.i} and not be a prototype key`), jk !== (kk.games === rk.r) ? Rk.push(`games is "${rk.r}" exactly for the ${rk.V} set`) : 0 === kk.games.length && Rk.push("games must list at least one analytics id"), Number.isNaN(Date.parse(kk.launchedAt)) && Rk.push("launchedAt must be an ISO date"), Tk(kk.retiresAt) || Rk.push(wk), void 0 === kk.killsPerVictim || Number.isInteger(kk.killsPerVictim) && kk.killsPerVictim > 0 || Rk.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Yk = null
            } = kk;
            null === Yk || Number.isInteger(Yk) && Yk > 0 || Rk.push("seedVersion must be a positive integer");
            for (const Qk in kk.counters) {
              (0, rk.Z)(Qk) || Rk.push(`counter ${Qk} must match ${rk.i} and not be a prototype key`);
              const {
                kind: Yk = "sum",
                mirrorsStat: wk,
                mirrorsMatch: Tk,
                maxPerMinute: ck,
                counts: yk,
                skipsCreative: Uk,
                showsMaxPerMinute: Ak
              } = kk.counters[Qk];
              Uk && !jk && Rk.push(`counter ${Qk}: only the ${rk.V} set's counters skip creative (achievementsPlugin)`), "derived" !== Yk || jk && rk.s.includes(Qk) || Rk.push(`counter ${Qk}: only the ${rk.V} set has derived counters, named ${rk.s.join(", ")}`), void 0 === wk || !jk && "derived" !== Yk && 0 !== wk.length || Rk.push(`counter ${Qk}: only a game set's stored counters mirror a stat`), void 0 === Tk || !jk && "sum" === Yk && "won" === Tk === ("matchResults" === yk) || Rk.push(`counter ${Qk}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === ck ? jk && "sum" === Yk : "sum" !== Yk || !(Number.isInteger(ck) && ck > 0)) && Rk.push(`counter ${Qk}: the ${rk.V} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), Ak && void 0 === ck && Rk.push(`counter ${Qk}: only a counter with a maxPerMinute shows it`), void 0 !== yk && "sum" !== Yk && Rk.push(`counter ${Qk}: only a "sum" counter counts events`)
            }
            return Rk
          }(kk),
          Gk = null !== (jk = kk.reward) && void 0 !== jk ? jk : null,
          Lk = Gk && function(kk, Rk) {
            return !Rk && rk.o.includes(kk.currency) && rk.f.every((Rk => {
              var jk;
              return Yk(null === (jk = kk.byDifficulty) || void 0 === jk ? void 0 : jk[Rk])
            }))
          }(Gk, kk.scope === rk.V) ? Gk : null;
        null !== Gk && null === Lk && Ek.push(`reward: only a game set pays one, in a known currency, an integer 1-${rk.n} for each difficulty`);
        const Dk = Tk(kk.retiresAt) ? kk.retiresAt : void 0,
          bk = {};
        for (const rk in kk.achievements) {
          const Rk = Qk(rk, kk.achievements[rk], Ck, null !== Gk);
          0 === Rk.length && (bk[rk] = ck(kk.achievements[rk], Dk)), Ek.push(...Rk)
        }
        if (Ek.length > 0) {
          const Rk = `Invalid achievement set "${kk.scope}":\n${Ek.join("\n")}`;
          0, console.error(Rk)
        }
        return {
          scope: kk.scope,
          games: kk.games,
          earnIn: null !== (yk = kk.earnIn) && void 0 !== yk ? yk : "publicLobbies",
          seedVersion: null !== (Uk = kk.seedVersion) && void 0 !== Uk ? Uk : null,
          killsPerVictim: null !== (Ak = kk.killsPerVictim) && void 0 !== Ak ? Ak : 3,
          reward: Lk,
          launchedAt: kk.launchedAt,
          counters: Ck,
          achievements: bk
        }
      }({
        scope: rk.V,
        games: rk.r,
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
      Uk = [{
        set: yk
      }],
      Ak = Uk.map((kk => {
        let {
          set: Rk
        } = kk;
        return Rk.scope
      }));

    function Ck(kk, Rk) {
      var jk;
      let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Yk = null === (jk = Uk.find((Rk => Rk.set.scope === kk))) || void 0 === jk ? void 0 : jk.set;
      return void 0 !== Yk && Object.hasOwn("achievement" === rk ? Yk.achievements : Yk.counters, Rk)
    }
  },
  38647: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      f: () => wk,
      j: () => ck,
      n: () => Qk
    });
    var rk = jk(2097),
      Yk = jk(4490);

    function Qk(kk) {
      return null !== function(kk) {
        return (0, rk.e)(kk)
      }(kk)
    }

    function wk(kk, Rk) {
      return Qk(Rk) ? (0, Yk.S)(kk) : 0
    }

    function Tk(kk, Rk, jk) {
      return null !== Rk || wk(kk, jk) > 0
    }

    function ck(kk) {
      let Rk = null;
      for (const {
          startsAtMs: jk,
          endsAtMs: Yk
        }
        of rk.m)
        for (const rk of [jk, Yk]) rk > kk && (null === Rk || rk < Rk) && (Rk = rk);
      return Rk
    }
  },
  38636: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      f: () => ck
    });
    var rk = jk(4484),
      Yk = jk(4490),
      Qk = jk(38645),
      wk = jk(38647);
    class Tk {
      constructor(kk) {
        this.sets = kk, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Rk = kk.filter((kk => kk.games === Yk.r));
        if (1 !== Rk.length) throw new Error(`Expected one global achievement set, got ${Rk.length}`);
        this.globalSet = Rk[0];
        for (const jk of kk) this.add(jk);
        for (const jk of this.setsByGame.values()) jk.sort(((kk, Rk) => kk.games.length - Rk.games.length))
      }
      add(kk) {
        if (this.setByScope.has(kk.scope) || (0, rk.h)(kk.scope)) throw new Error(`Achievement set scope ${kk.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(kk.scope, kk), kk.games !== Yk.r)
          for (const jk of kk.games) {
            var Rk;
            const rk = null !== (Rk = this.setsByGame.get(jk)) && void 0 !== Rk ? Rk : [];
            rk.push(kk), this.setsByGame.set(jk, rk)
          }
      }
      getAchievementSet(kk) {
        var Rk;
        return null !== (Rk = this.setByScope.get(kk)) && void 0 !== Rk ? Rk : null
      }
      getAchievementSetsForGame(kk) {
        var Rk;
        return null !== (Rk = this.setsByGame.get(kk)) && void 0 !== Rk ? Rk : []
      }
      getModeKey(kk) {
        var Rk, jk;
        return null !== (Rk = null === (jk = this.getAchievementSetsForGame(kk)[0]) || void 0 === jk ? void 0 : jk.scope) && void 0 !== Rk ? Rk : kk
      }
      getDefinition(kk) {
        const Rk = (0, rk.i)(kk),
          jk = Rk && this.getAchievementSet(Rk.scope);
        return jk && Object.hasOwn(jk.achievements, Rk.name) ? jk.achievements[Rk.name] : null
      }
      getReward(kk) {
        const Rk = (0, rk.i)(kk),
          jk = Rk && this.getAchievementSet(Rk.scope);
        return jk ? (0, Yk.K)(jk, Rk.name) : null
      }
      givesClaimAt(kk, Rk) {
        const jk = this.getDefinition(kk);
        return null !== jk && (0, wk.e)(jk, this.getReward(kk), Rk)
      }
      isClaimableIn(kk, Rk) {
        var jk;
        if (null === this.getReward(kk)) return !0;
        const Yk = null === (jk = (0, rk.i)(kk)) || void 0 === jk ? void 0 : jk.scope;
        return void 0 !== Yk && Rk.includes(Yk)
      }
      getKnownKeys(kk) {
        return kk.filter((kk => null !== this.getDefinition(kk)))
      }
    }
    const ck = new Tk(Qk.d.map((kk => {
      let {
        set: Rk
      } = kk;
      return Rk
    })).sort(((kk, Rk) => Number(Rk.games === Yk.r) - Number(kk.games === Yk.r) || (kk.scope < Rk.scope ? -1 : kk.scope > Rk.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);