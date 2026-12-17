export const id = 275;
export const ids = [275];
export const modules = {
  38500: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      h: () => gO,
      i: () => LO
    });
    var TO = MO(4412);

    function SO(OO) {
      return Number.isInteger(OO) && OO > 0 && OO <= TO.n
    }

    function HO(OO, DO, MO, HO) {
      const kO = (0, TO.lb)(DO);
      return void 0 === DO.reward || HO && SO(DO.reward) || kO.push(`reward must be an integer 1-${TO.n}, in a set with a reward`), (0, TO.gb)(OO) || kO.push(`id must match ${TO.f} and not be a prototype key`), DO.progress && (Object.hasOwn(MO, DO.progress.counter) || kO.push(`progress counter "${DO.progress.counter}" is not declared`), (0, TO.jb)(DO.progress.target, TO.B) || kO.push(`progress target must be an integer ${TO.B}-${TO.m}`)), void 0 === DO.xp || Number.isInteger(DO.xp) && DO.xp > 0 && DO.xp <= TO.r || kO.push(`xp must be an integer 1-${TO.r}`), void 0 === DO.category || TO.c.includes(DO.category) || kO.push(`category must be one of ${TO.c.join(", ")}`), void 0 !== DO.addedAt && Number.isNaN(Date.parse(DO.addedAt)) && kO.push("addedAt must be an ISO date"), uO(DO.retiresAt) || kO.push(IO), kO.map((DO => `${OO}: ${DO}`))
    }
    const IO = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function uO(OO) {
      return void 0 === OO || /(Z|[+-]\d\d:\d\d)$/.test(OO) && !Number.isNaN(Date.parse(OO))
    }

    function kO(OO, DO) {
      return void 0 === DO || void 0 !== OO.retiresAt && Date.parse(OO.retiresAt) <= Date.parse(DO) ? OO : {
        ...OO,
        retiresAt: DO
      }
    }
    const aO = function(OO) {
        var DO, MO, aO, QO, LO;
        const gO = null !== (DO = OO.counters) && void 0 !== DO ? DO : {},
          zO = function(OO) {
            const DO = [],
              MO = OO.scope === TO.ab;
            (0, TO.gb)(OO.scope) || DO.push(`scope must match ${TO.f} and not be a prototype key`), MO !== (OO.games === TO.v) ? DO.push(`games is "${TO.v}" exactly for the ${TO.ab} set`) : 0 === OO.games.length && DO.push("games must list at least one analytics id"), Number.isNaN(Date.parse(OO.launchedAt)) && DO.push("launchedAt must be an ISO date"), uO(OO.retiresAt) || DO.push(IO), void 0 === OO.killsPerVictim || Number.isInteger(OO.killsPerVictim) && OO.killsPerVictim > 0 || DO.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: SO = null
            } = OO;
            null === SO || Number.isInteger(SO) && SO > 0 || DO.push("seedVersion must be a positive integer");
            for (const HO in OO.counters) {
              (0, TO.gb)(HO) || DO.push(`counter ${HO} must match ${TO.f} and not be a prototype key`);
              const {
                kind: SO = "sum",
                mirrorsStat: IO,
                mirrorsMatch: uO,
                maxPerMinute: kO,
                counts: aO,
                skipsCreative: QO,
                showsMaxPerMinute: LO
              } = OO.counters[HO];
              QO && !MO && DO.push(`counter ${HO}: only the ${TO.ab} set's counters skip creative (achievementsPlugin)`), "derived" !== SO || MO && TO.z.includes(HO) || DO.push(`counter ${HO}: only the ${TO.ab} set has derived counters, named ${TO.z.join(", ")}`), void 0 === IO || !MO && "derived" !== SO && 0 !== IO.length || DO.push(`counter ${HO}: only a game set's stored counters mirror a stat`), void 0 === uO || !MO && "sum" === SO && "won" === uO === ("matchResults" === aO) || DO.push(`counter ${HO}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === kO ? MO && "sum" === SO : "sum" !== SO || !(Number.isInteger(kO) && kO > 0)) && DO.push(`counter ${HO}: the ${TO.ab} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), LO && void 0 === kO && DO.push(`counter ${HO}: only a counter with a maxPerMinute shows it`), void 0 !== aO && "sum" !== SO && DO.push(`counter ${HO}: only a "sum" counter counts events`)
            }
            return DO
          }(OO),
          EO = null !== (MO = OO.reward) && void 0 !== MO ? MO : null,
          PO = EO && function(OO, DO) {
            return !DO && TO.q.includes(OO.currency) && TO.e.every((DO => {
              var MO;
              return SO(null === (MO = OO.byDifficulty) || void 0 === MO ? void 0 : MO[DO])
            }))
          }(EO, OO.scope === TO.ab) ? EO : null;
        null !== EO && null === PO && zO.push(`reward: only a game set pays one, in a known currency, an integer 1-${TO.n} for each difficulty`);
        const xO = uO(OO.retiresAt) ? OO.retiresAt : void 0,
          XO = {};
        for (const TO in OO.achievements) {
          const DO = HO(TO, OO.achievements[TO], gO, null !== EO);
          0 === DO.length && (XO[TO] = kO(OO.achievements[TO], xO)), zO.push(...DO)
        }
        if (zO.length > 0) {
          const DO = `Invalid achievement set "${OO.scope}":\n${zO.join("\n")}`;
          0, console.error(DO)
        }
        return {
          scope: OO.scope,
          games: OO.games,
          earnIn: null !== (aO = OO.earnIn) && void 0 !== aO ? aO : "publicLobbies",
          seedVersion: null !== (QO = OO.seedVersion) && void 0 !== QO ? QO : null,
          killsPerVictim: null !== (LO = OO.killsPerVictim) && void 0 !== LO ? LO : 3,
          reward: PO,
          launchedAt: OO.launchedAt,
          counters: gO,
          achievements: XO
        }
      }({
        scope: TO.ab,
        games: TO.v,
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
      QO = [{
        set: aO
      }],
      LO = QO.map((OO => {
        let {
          set: DO
        } = OO;
        return DO.scope
      }));

    function gO(OO, DO) {
      var MO;
      let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const SO = null === (MO = QO.find((DO => DO.set.scope === OO))) || void 0 === MO ? void 0 : MO.set;
      return void 0 !== SO && Object.hasOwn("achievement" === TO ? SO.achievements : SO.counters, DO)
    }
  },
  38509: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      h: () => IO,
      i: () => kO,
      l: () => HO
    });
    var TO = MO(2061),
      SO = MO(4412);

    function HO(OO) {
      return null !== function(OO) {
        return (0, TO.e)(OO)
      }(OO)
    }

    function IO(OO, DO) {
      return HO(DO) ? (0, SO.Y)(OO) : 0
    }

    function uO(OO, DO, MO) {
      return null !== DO || IO(OO, MO) > 0
    }

    function kO(OO) {
      let DO = null;
      for (const {
          startsAtMs: MO,
          endsAtMs: SO
        }
        of TO.o)
        for (const TO of [MO, SO]) TO > OO && (null === DO || TO < DO) && (DO = TO);
      return DO
    }
  },
  38497: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      d: () => kO
    });
    var TO = MO(4406),
      SO = MO(4412),
      HO = MO(38500),
      IO = MO(38509);
    class uO {
      constructor(OO) {
        this.sets = OO, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const DO = OO.filter((OO => OO.games === SO.v));
        if (1 !== DO.length) throw new Error(`Expected one global achievement set, got ${DO.length}`);
        this.globalSet = DO[0];
        for (const MO of OO) this.add(MO);
        for (const MO of this.setsByGame.values()) MO.sort(((OO, DO) => OO.games.length - DO.games.length))
      }
      add(OO) {
        if (this.setByScope.has(OO.scope) || (0, TO.j)(OO.scope)) throw new Error(`Achievement set scope ${OO.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(OO.scope, OO), OO.games !== SO.v)
          for (const MO of OO.games) {
            var DO;
            const TO = null !== (DO = this.setsByGame.get(MO)) && void 0 !== DO ? DO : [];
            TO.push(OO), this.setsByGame.set(MO, TO)
          }
      }
      getAchievementSet(OO) {
        var DO;
        return null !== (DO = this.setByScope.get(OO)) && void 0 !== DO ? DO : null
      }
      getAchievementSetsForGame(OO) {
        var DO;
        return null !== (DO = this.setsByGame.get(OO)) && void 0 !== DO ? DO : []
      }
      getModeKey(OO) {
        var DO, MO;
        return null !== (DO = null === (MO = this.getAchievementSetsForGame(OO)[0]) || void 0 === MO ? void 0 : MO.scope) && void 0 !== DO ? DO : OO
      }
      getDefinition(OO) {
        const DO = (0, TO.m)(OO),
          MO = DO && this.getAchievementSet(DO.scope);
        return MO && Object.hasOwn(MO.achievements, DO.name) ? MO.achievements[DO.name] : null
      }
      getReward(OO) {
        const DO = (0, TO.m)(OO),
          MO = DO && this.getAchievementSet(DO.scope);
        return MO ? (0, SO.S)(MO, DO.name) : null
      }
      givesClaimAt(OO, DO) {
        const MO = this.getDefinition(OO);
        return null !== MO && (0, IO.d)(MO, this.getReward(OO), DO)
      }
      isClaimableIn(OO, DO) {
        var MO;
        if (null === this.getReward(OO)) return !0;
        const SO = null === (MO = (0, TO.m)(OO)) || void 0 === MO ? void 0 : MO.scope;
        return void 0 !== SO && DO.includes(SO)
      }
      getKnownKeys(OO) {
        return OO.filter((OO => null !== this.getDefinition(OO)))
      }
    }
    const kO = new uO(HO.e.map((OO => {
      let {
        set: DO
      } = OO;
      return DO
    })).sort(((OO, DO) => Number(DO.games === SO.v) - Number(OO.games === SO.v) || (OO.scope < DO.scope ? -1 : OO.scope > DO.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);