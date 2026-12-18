export const id = 275;
export const ids = [275];
export const modules = {
  38443: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      i: () => Re,
      k: () => xe
    });
    var Me = Ne(4456);

    function qe(ee) {
      return Number.isInteger(ee) && ee > 0 && ee <= Me.v
    }

    function ye(ee, Pe, Ne, ye) {
      const le = (0, Me.zb)(Pe);
      return void 0 === Pe.reward || ye && qe(Pe.reward) || le.push(`reward must be an integer 1-${Me.v}, in a set with a reward`), (0, Me.ub)(ee) || le.push(`id must match ${Me.k} and not be a prototype key`), Pe.progress && (Object.hasOwn(Ne, Pe.progress.counter) || le.push(`progress counter "${Pe.progress.counter}" is not declared`), (0, Me.wb)(Pe.progress.target, Me.H) || le.push(`progress target must be an integer ${Me.H}-${Me.r}`)), void 0 === Pe.xp || Number.isInteger(Pe.xp) && Pe.xp > 0 && Pe.xp <= Me.y || le.push(`xp must be an integer 1-${Me.y}`), void 0 === Pe.category || Me.c.includes(Pe.category) || le.push(`category must be one of ${Me.c.join(", ")}`), void 0 !== Pe.addedAt && Number.isNaN(Date.parse(Pe.addedAt)) && le.push("addedAt must be an ISO date"), te(Pe.retiresAt) || le.push(Ye), le.map((Pe => `${ee}: ${Pe}`))
    }
    const Ye = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function te(ee) {
      return void 0 === ee || /(Z|[+-]\d\d:\d\d)$/.test(ee) && !Number.isNaN(Date.parse(ee))
    }

    function le(ee, Pe) {
      return void 0 === Pe || void 0 !== ee.retiresAt && Date.parse(ee.retiresAt) <= Date.parse(Pe) ? ee : {
        ...ee,
        retiresAt: Pe
      }
    }
    const se = function(ee) {
        var Pe, Ne, se, Qe, xe;
        const Re = null !== (Pe = ee.counters) && void 0 !== Pe ? Pe : {},
          Le = function(ee) {
            const Pe = [],
              Ne = ee.scope === Me.ob;
            (0, Me.ub)(ee.scope) || Pe.push(`scope must match ${Me.k} and not be a prototype key`), Ne !== (ee.games === Me.B) ? Pe.push(`games is "${Me.B}" exactly for the ${Me.ob} set`) : 0 === ee.games.length && Pe.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ee.launchedAt)) && Pe.push("launchedAt must be an ISO date"), te(ee.retiresAt) || Pe.push(Ye), void 0 === ee.killsPerVictim || Number.isInteger(ee.killsPerVictim) && ee.killsPerVictim > 0 || Pe.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: qe = null
            } = ee;
            null === qe || Number.isInteger(qe) && qe > 0 || Pe.push("seedVersion must be a positive integer");
            for (const ye in ee.counters) {
              (0, Me.ub)(ye) || Pe.push(`counter ${ye} must match ${Me.k} and not be a prototype key`);
              const {
                kind: qe = "sum",
                mirrorsStat: Ye,
                mirrorsMatch: te,
                maxPerMinute: le,
                counts: se,
                skipsCreative: Qe,
                showsMaxPerMinute: xe
              } = ee.counters[ye];
              Qe && !Ne && Pe.push(`counter ${ye}: only the ${Me.ob} set's counters skip creative (achievementsPlugin)`), "derived" !== qe || Ne && Me.E.includes(ye) || Pe.push(`counter ${ye}: only the ${Me.ob} set has derived counters, named ${Me.E.join(", ")}`), void 0 === Ye || !Ne && "derived" !== qe && 0 !== Ye.length || Pe.push(`counter ${ye}: only a game set's stored counters mirror a stat`), void 0 === te || !Ne && "sum" === qe && "won" === te === ("matchResults" === se) || Pe.push(`counter ${ye}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === le ? Ne && "sum" === qe : "sum" !== qe || !(Number.isInteger(le) && le > 0)) && Pe.push(`counter ${ye}: the ${Me.ob} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), xe && void 0 === le && Pe.push(`counter ${ye}: only a counter with a maxPerMinute shows it`), void 0 !== se && "sum" !== qe && Pe.push(`counter ${ye}: only a "sum" counter counts events`)
            }
            return Pe
          }(ee),
          me = null !== (Ne = ee.reward) && void 0 !== Ne ? Ne : null,
          he = me && function(ee, Pe) {
            return !Pe && Me.x.includes(ee.currency) && Me.g.every((Pe => {
              var Ne;
              return qe(null === (Ne = ee.byDifficulty) || void 0 === Ne ? void 0 : Ne[Pe])
            }))
          }(me, ee.scope === Me.ob) ? me : null;
        null !== me && null === he && Le.push(`reward: only a game set pays one, in a known currency, an integer 1-${Me.v} for each difficulty`);
        const ue = te(ee.retiresAt) ? ee.retiresAt : void 0,
          He = {};
        for (const Me in ee.achievements) {
          const Pe = ye(Me, ee.achievements[Me], Re, null !== me);
          0 === Pe.length && (He[Me] = le(ee.achievements[Me], ue)), Le.push(...Pe)
        }
        if (Le.length > 0) {
          const Pe = `Invalid achievement set "${ee.scope}":\n${Le.join("\n")}`;
          0, console.error(Pe)
        }
        return {
          scope: ee.scope,
          games: ee.games,
          earnIn: null !== (se = ee.earnIn) && void 0 !== se ? se : "publicLobbies",
          seedVersion: null !== (Qe = ee.seedVersion) && void 0 !== Qe ? Qe : null,
          killsPerVictim: null !== (xe = ee.killsPerVictim) && void 0 !== xe ? xe : 3,
          reward: he,
          launchedAt: ee.launchedAt,
          counters: Re,
          achievements: He
        }
      }({
        scope: Me.ob,
        games: Me.B,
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
      Qe = [{
        set: se
      }],
      xe = Qe.map((ee => {
        let {
          set: Pe
        } = ee;
        return Pe.scope
      }));

    function Re(ee, Pe) {
      var Ne;
      let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const qe = null === (Ne = Qe.find((Pe => Pe.set.scope === ee))) || void 0 === Ne ? void 0 : Ne.set;
      return void 0 !== qe && Object.hasOwn("achievement" === Me ? qe.achievements : qe.counters, Pe)
    }
  },
  38452: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      h: () => Ye,
      l: () => le,
      p: () => ye
    });
    var Me = Ne(2091),
      qe = Ne(4456);

    function ye(ee) {
      return null !== function(ee) {
        return (0, Me.e)(ee)
      }(ee)
    }

    function Ye(ee, Pe) {
      return ye(Pe) ? (0, qe.jb)(ee) : 0
    }

    function te(ee, Pe, Ne) {
      return null !== Pe || Ye(ee, Ne) > 0
    }

    function le(ee) {
      let Pe = null;
      for (const {
          startsAtMs: Ne,
          endsAtMs: qe
        }
        of Me.m)
        for (const Me of [Ne, qe]) Me > ee && (null === Pe || Me < Pe) && (Pe = Me);
      return Pe
    }
  },
  38434: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      c: () => le
    });
    var Me = Ne(4450),
      qe = Ne(4456),
      ye = Ne(38443),
      Ye = Ne(38452);
    class te {
      constructor(ee) {
        this.sets = ee, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Pe = ee.filter((ee => ee.games === qe.B));
        if (1 !== Pe.length) throw new Error(`Expected one global achievement set, got ${Pe.length}`);
        this.globalSet = Pe[0];
        for (const Ne of ee) this.add(Ne);
        for (const Ne of this.setsByGame.values()) Ne.sort(((ee, Pe) => ee.games.length - Pe.games.length))
      }
      add(ee) {
        if (this.setByScope.has(ee.scope) || (0, Me.i)(ee.scope)) throw new Error(`Achievement set scope ${ee.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ee.scope, ee), ee.games !== qe.B)
          for (const Ne of ee.games) {
            var Pe;
            const Me = null !== (Pe = this.setsByGame.get(Ne)) && void 0 !== Pe ? Pe : [];
            Me.push(ee), this.setsByGame.set(Ne, Me)
          }
      }
      getAchievementSet(ee) {
        var Pe;
        return null !== (Pe = this.setByScope.get(ee)) && void 0 !== Pe ? Pe : null
      }
      getAchievementSetsForGame(ee) {
        var Pe;
        return null !== (Pe = this.setsByGame.get(ee)) && void 0 !== Pe ? Pe : []
      }
      getModeKey(ee) {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = this.getAchievementSetsForGame(ee)[0]) || void 0 === Ne ? void 0 : Ne.scope) && void 0 !== Pe ? Pe : ee
      }
      getDefinition(ee) {
        const Pe = (0, Me.j)(ee),
          Ne = Pe && this.getAchievementSet(Pe.scope);
        return Ne && Object.hasOwn(Ne.achievements, Pe.name) ? Ne.achievements[Pe.name] : null
      }
      getReward(ee) {
        const Pe = (0, Me.j)(ee),
          Ne = Pe && this.getAchievementSet(Pe.scope);
        return Ne ? (0, qe.bb)(Ne, Pe.name) : null
      }
      givesClaimAt(ee, Pe) {
        const Ne = this.getDefinition(ee);
        return null !== Ne && (0, Ye.e)(Ne, this.getReward(ee), Pe)
      }
      isClaimableIn(ee, Pe) {
        var Ne;
        if (null === this.getReward(ee)) return !0;
        const qe = null === (Ne = (0, Me.j)(ee)) || void 0 === Ne ? void 0 : Ne.scope;
        return void 0 !== qe && Pe.includes(qe)
      }
      getKnownKeys(ee) {
        return ee.filter((ee => null !== this.getDefinition(ee)))
      }
    }
    const le = new te(ye.e.map((ee => {
      let {
        set: Pe
      } = ee;
      return Pe
    })).sort(((ee, Pe) => Number(Pe.games === qe.B) - Number(ee.games === qe.B) || (ee.scope < Pe.scope ? -1 : ee.scope > Pe.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);