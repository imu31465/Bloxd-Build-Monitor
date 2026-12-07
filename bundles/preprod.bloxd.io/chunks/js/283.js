export const id = 283;
export const ids = [283];
export const modules = {
  39667: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab,
      e: () => wb,
      g: () => Fb
    });
    var Yb = Qb(39650);

    function Vb(bb) {
      return Number.isInteger(bb) && bb > 0 && bb <= Yb.q
    }

    function Hb(bb, Lb, Qb, Hb) {
      const fb = (0, Yb.lb)(Lb);
      return void 0 === Lb.reward || Hb && Vb(Lb.reward) || fb.push(`reward must be an integer 1-${Yb.q}, in a set with a reward`), (0, Yb.jb)(bb) || fb.push(`id must match ${Yb.f} and not be a prototype key`), Lb.progress && (Object.hasOwn(Qb, Lb.progress.counter) || fb.push(`progress counter "${Lb.progress.counter}" is not declared`), (0, Yb.kb)(Lb.progress.target, Yb.E) || fb.push(`progress target must be an integer ${Yb.E}-${Yb.n}`)), void 0 === Lb.xp || Number.isInteger(Lb.xp) && Lb.xp > 0 && Lb.xp <= Yb.w || fb.push(`xp must be an integer 1-${Yb.w}`), void 0 === Lb.category || Yb.c.includes(Lb.category) || fb.push(`category must be one of ${Yb.c.join(", ")}`), void 0 !== Lb.addedAt && Number.isNaN(Date.parse(Lb.addedAt)) && fb.push("addedAt must be an ISO date"), rb(Lb.retiresAt) || fb.push(Sb), fb.map((Lb => `${bb}: ${Lb}`))
    }
    const Sb = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function rb(bb) {
      return void 0 === bb || /(Z|[+-]\d\d:\d\d)$/.test(bb) && !Number.isNaN(Date.parse(bb))
    }

    function fb(bb, Lb) {
      return void 0 === Lb || void 0 !== bb.retiresAt && Date.parse(bb.retiresAt) <= Date.parse(Lb) ? bb : {
        ...bb,
        retiresAt: Lb
      }
    }
    const mb = function(bb) {
        var Lb, Qb, mb, Ab, Fb;
        const wb = null !== (Lb = bb.counters) && void 0 !== Lb ? Lb : {},
          Xb = function(bb) {
            const Lb = [],
              Qb = bb.scope === Yb.db;
            (0, Yb.jb)(bb.scope) || Lb.push(`scope must match ${Yb.f} and not be a prototype key`), Qb !== (bb.games === Yb.z) ? Lb.push(`games is "${Yb.z}" exactly for the ${Yb.db} set`) : 0 === bb.games.length && Lb.push("games must list at least one analytics id"), Number.isNaN(Date.parse(bb.launchedAt)) && Lb.push("launchedAt must be an ISO date"), rb(bb.retiresAt) || Lb.push(Sb), void 0 === bb.killsPerVictim || Number.isInteger(bb.killsPerVictim) && bb.killsPerVictim > 0 || Lb.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Vb = null
            } = bb;
            null === Vb || Number.isInteger(Vb) && Vb > 0 || Lb.push("seedVersion must be a positive integer");
            for (const Hb in bb.counters) {
              (0, Yb.jb)(Hb) || Lb.push(`counter ${Hb} must match ${Yb.f} and not be a prototype key`);
              const {
                kind: Vb = "sum",
                mirrorsStat: Sb,
                mirrorsMatch: rb,
                maxPerMinute: fb,
                counts: mb,
                skipsCreative: Ab,
                showsMaxPerMinute: Fb
              } = bb.counters[Hb];
              Ab && !Qb && Lb.push(`counter ${Hb}: only the ${Yb.db} set's counters skip creative (achievementsPlugin)`), "derived" !== Vb || Qb && Yb.C.includes(Hb) || Lb.push(`counter ${Hb}: only the ${Yb.db} set has derived counters, named ${Yb.C.join(", ")}`), void 0 === Sb || !Qb && "derived" !== Vb && 0 !== Sb.length || Lb.push(`counter ${Hb}: only a game set's stored counters mirror a stat`), void 0 === rb || !Qb && "sum" === Vb && "won" === rb === ("matchResults" === mb) || Lb.push(`counter ${Hb}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === fb ? Qb && "sum" === Vb : "sum" !== Vb || !(Number.isInteger(fb) && fb > 0)) && Lb.push(`counter ${Hb}: the ${Yb.db} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), Fb && void 0 === fb && Lb.push(`counter ${Hb}: only a counter with a maxPerMinute shows it`), void 0 !== mb && "sum" !== Vb && Lb.push(`counter ${Hb}: only a "sum" counter counts events`)
            }
            return Lb
          }(bb),
          Gb = null !== (Qb = bb.reward) && void 0 !== Qb ? Qb : null,
          Tb = Gb && function(bb, Lb) {
            return !Lb && Yb.u.includes(bb.currency) && Yb.e.every((Lb => {
              var Qb;
              return Vb(null === (Qb = bb.byDifficulty) || void 0 === Qb ? void 0 : Qb[Lb])
            }))
          }(Gb, bb.scope === Yb.db) ? Gb : null;
        null !== Gb && null === Tb && Xb.push(`reward: only a game set pays one, in a known currency, an integer 1-${Yb.q} for each difficulty`);
        const kb = rb(bb.retiresAt) ? bb.retiresAt : void 0,
          ib = {};
        for (const Yb in bb.achievements) {
          const Lb = Hb(Yb, bb.achievements[Yb], wb, null !== Gb);
          0 === Lb.length && (ib[Yb] = fb(bb.achievements[Yb], kb)), Xb.push(...Lb)
        }
        if (Xb.length > 0) {
          const Lb = `Invalid achievement set "${bb.scope}":\n${Xb.join("\n")}`;
          0, console.error(Lb)
        }
        return {
          scope: bb.scope,
          games: bb.games,
          earnIn: null !== (mb = bb.earnIn) && void 0 !== mb ? mb : "publicLobbies",
          seedVersion: null !== (Ab = bb.seedVersion) && void 0 !== Ab ? Ab : null,
          killsPerVictim: null !== (Fb = bb.killsPerVictim) && void 0 !== Fb ? Fb : 3,
          reward: Tb,
          launchedAt: bb.launchedAt,
          counters: wb,
          achievements: ib
        }
      }({
        scope: Yb.db,
        games: Yb.z,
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
            retiresUnannounced: !0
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
      Ab = [{
        set: mb
      }],
      Fb = Ab.map((bb => {
        let {
          set: Lb
        } = bb;
        return Lb.scope
      }));

    function wb(bb, Lb) {
      var Qb;
      let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Vb = null === (Qb = Ab.find((Lb => Lb.set.scope === bb))) || void 0 === Qb ? void 0 : Qb.set;
      return void 0 !== Vb && Object.hasOwn("achievement" === Yb ? Vb.achievements : Vb.counters, Lb)
    }
  },
  39660: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      g: () => Hb,
      j: () => rb,
      n: () => fb
    });
    var Yb = Qb(39650);
    const Vb = /^custom_[A-Za-z0-9_-]{21}$/;

    function Hb(bb, Lb) {
      return `${bb}/${Lb}`
    }
    const Sb = Hb(Yb.db, Yb.j);

    function rb(bb) {
      return Vb.test(bb)
    }

    function fb(bb) {
      const Lb = bb.indexOf("/"),
        Qb = bb.slice(0, Lb),
        Vb = bb.slice(Lb + 1);
      return Lb > 0 && ((0, Yb.jb)(Qb) || rb(Qb)) && (0, Yb.jb)(Vb) ? {
        scope: Qb,
        name: Vb
      } : null
    }
  },
  39705: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb,
      d: () => Gb,
      g: () => Fb
    });
    var Yb = Qb(36931);
    const Vb = !1,
      Hb = 12e3,
      Sb = 101,
      rb = Yb.d,
      fb = (() => {
        const bb = (Hb / 1e3) ** (1 / (Sb - 2)),
          Lb = 1e3 / rb,
          Qb = [0, 0];
        for (let Yb = 2; Yb <= Sb; Yb++) Qb.push(Qb[Yb - 1] + Math.round(Lb * bb ** (Yb - 2)) * rb);
        return Qb
      })();

    function mb(bb) {
      return bb < Sb ? fb[bb + 1] - fb[bb] : Hb
    }

    function Ab(bb) {
      return bb <= Sb ? fb[Math.max(bb, 1)] : fb[Sb] + (bb - Sb) * Hb
    }

    function Fb(bb) {
      let Lb;
      if (bb >= fb[Sb]) Lb = Sb + Math.floor((bb - fb[Sb]) / Hb);
      else
        for (Lb = 1; fb[Lb + 1] <= bb;) Lb++;
      return {
        level: Lb,
        xpIntoLevel: bb - Ab(Lb),
        xpForNextLevel: mb(Lb)
      }
    }
    const wb = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Xb = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Gb(bb) {
      return Xb[function(bb) {
        var Lb;
        return (null !== (Lb = wb.findLast((Lb => {
          let [, Qb] = Lb;
          return bb >= Qb
        }))) && void 0 !== Lb ? Lb : wb[0])[0]
      }(bb)]
    }
  },
  39673: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      f: () => rb,
      i: () => wb,
      l: () => mb,
      o: () => Xb
    });
    var Yb = Qb(134),
      Vb = Qb(39660),
      Hb = Qb(39650),
      Sb = Qb(39681);
    const rb = 3,
      fb = 64,
      mb = 20,
      Ab = 64,
      Fb = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function wb() {
      return {
        unlocks: (0, Yb.j)(),
        claims: (0, Yb.j)(),
        counters: (0, Yb.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Yb.j)(),
        companions: (0, Yb.j)(),
        announcedOutOfGame: [],
        schema: Fb,
        unknownFields: (0, Yb.j)()
      }
    }

    function Xb(bb) {
      const Lb = new Set(bb.filter((bb => {
          var Lb;
          return "string" === typeof bb && (null === (Lb = (0, Vb.n)(bb)) || void 0 === Lb ? void 0 : Lb.scope) === Hb.db
        }))),
        Qb = Sb.b.filter((bb => Lb.has(bb)));
      return [...new Set([...Qb, ...Lb])].slice(0, Ab)
    }
  },
  39652: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      e: () => rb
    });
    var Yb = Qb(39660),
      Vb = Qb(39650),
      Hb = Qb(39667);
    class Sb {
      constructor(bb) {
        this.sets = bb, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Lb = bb.filter((bb => bb.games === Vb.z));
        if (1 !== Lb.length) throw new Error(`Expected one global achievement set, got ${Lb.length}`);
        this.globalSet = Lb[0];
        for (const Qb of bb) this.add(Qb);
        for (const Qb of this.setsByGame.values()) Qb.sort(((bb, Lb) => bb.games.length - Lb.games.length))
      }
      add(bb) {
        if (this.setByScope.has(bb.scope) || (0, Yb.j)(bb.scope)) throw new Error(`Achievement set scope ${bb.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(bb.scope, bb), bb.games !== Vb.z)
          for (const Qb of bb.games) {
            var Lb;
            const Yb = null !== (Lb = this.setsByGame.get(Qb)) && void 0 !== Lb ? Lb : [];
            Yb.push(bb), this.setsByGame.set(Qb, Yb)
          }
      }
      getAchievementSet(bb) {
        var Lb;
        return null !== (Lb = this.setByScope.get(bb)) && void 0 !== Lb ? Lb : null
      }
      getAchievementSetsForGame(bb) {
        var Lb;
        return null !== (Lb = this.setsByGame.get(bb)) && void 0 !== Lb ? Lb : []
      }
      getModeKey(bb) {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = this.getAchievementSetsForGame(bb)[0]) || void 0 === Qb ? void 0 : Qb.scope) && void 0 !== Lb ? Lb : bb
      }
      getDefinition(bb) {
        const Lb = (0, Yb.n)(bb),
          Qb = Lb && this.getAchievementSet(Lb.scope);
        return Qb && Object.hasOwn(Qb.achievements, Lb.name) ? Qb.achievements[Lb.name] : null
      }
      getReward(bb) {
        const Lb = (0, Yb.n)(bb),
          Qb = Lb && this.getAchievementSet(Lb.scope);
        return Qb ? (0, Vb.S)(Qb, Lb.name) : null
      }
      isClaimableIn(bb, Lb) {
        var Qb;
        if (null === this.getReward(bb)) return !0;
        const Vb = null === (Qb = (0, Yb.n)(bb)) || void 0 === Qb ? void 0 : Qb.scope;
        return void 0 !== Vb && Lb.includes(Vb)
      }
      getKnownKeys(bb) {
        return bb.filter((bb => null !== this.getDefinition(bb)))
      }
    }
    const rb = new Sb(Hb.c.map((bb => {
      let {
        set: Lb
      } = bb;
      return Lb
    })).sort(((bb, Lb) => Number(Lb.games === Vb.z) - Number(bb.games === Vb.z) || (bb.scope < Lb.scope ? -1 : bb.scope > Lb.scope ? 1 : 0))))
  },
  39650: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => kb,
      E: () => xb,
      F: () => jb,
      J: () => Ib,
      K: () => pb,
      N: () => Bb,
      P: () => gb,
      R: () => Jb,
      S: () => ob,
      U: () => hb,
      W: () => tb,
      _: () => Mb,
      ab: () => Ob,
      c: () => mb,
      db: () => Fb,
      e: () => Vb,
      f: () => ib,
      hb: () => Eb,
      j: () => wb,
      jb: () => ab,
      kb: () => Kb,
      lb: () => eb,
      m: () => Tb,
      n: () => zb,
      q: () => fb,
      u: () => rb,
      w: () => Sb,
      z: () => Ab
    });
    var Yb = Qb(134);
    const Vb = ["easy", "medium", "hard"],
      Hb = {
        easy: 100,
        medium: 250,
        hard: 500
      },
      Sb = 5e3,
      rb = ["coins", "diamonds"],
      fb = 1e3,
      mb = ["general", "combat", "building", "exploration", "social", "mastery"],
      Ab = "*",
      Fb = "account",
      wb = "play_minutes",
      Xb = "games_played",
      Gb = "modes_played",
      Tb = 2,
      kb = [Gb, "achievements_unlocked", "achievement_xp", "games_mastered"],
      ib = /^[a-z0-9_]{1,32}$/;

    function ab(bb) {
      return ib.test(bb) && !(0, Yb.f)(bb)
    }
    const lb = 32,
      Nb = 80,
      sb = 60,
      xb = 1,
      zb = 1e6;

    function Pb(bb) {
      return !0 === bb.publicOnly || "matchResults" === bb.counts || void 0 !== bb.mirrorsMatch
    }

    function gb(bb, Lb) {
      var Qb;
      const Yb = null === (Qb = Lb.progress) || void 0 === Qb ? void 0 : Qb.counter,
        Vb = void 0 !== Yb && Object.hasOwn(bb.counters, Yb) ? bb.counters[Yb] : void 0;
      return (bb.games === Ab || "anyLobby" === bb.earnIn) && void 0 !== Vb && Pb(Vb) ? Vb.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
    }

    function Jb(bb, Lb) {
      var Qb, Yb;
      const Vb = null === (Qb = Lb.progress) || void 0 === Qb ? void 0 : Qb.counter,
        Hb = void 0 !== Vb && Object.hasOwn(bb.counters, Vb) ? bb.counters[Vb] : void 0;
      return null !== Hb && void 0 !== Hb && Hb.showsMaxPerMinute && null !== (Yb = Hb.maxPerMinute) && void 0 !== Yb ? Yb : null
    }

    function eb(bb) {
      const Lb = [];
      return (0 === bb.title.trim().length || bb.title.length > lb) && Lb.push(`title must be 1-${lb} characters`), (0 === bb.description.trim().length || bb.description.length > Nb) && Lb.push(`description must be 1-${Nb} characters`), void 0 !== bb.hint && (0 === bb.hint.trim().length || bb.hint.length > sb) && Lb.push(`hint must be 1-${sb} characters`), void 0 === bb.hint || bb.secret || Lb.push("only secret achievements have hints"), Lb
    }

    function Kb(bb, Lb) {
      return Number.isInteger(bb) && bb >= Lb && bb <= zb
    }

    function pb(bb) {
      var Lb;
      return null !== (Lb = bb.difficulty) && void 0 !== Lb ? Lb : "easy"
    }

    function Mb(bb) {
      var Lb;
      return null !== (Lb = bb.xp) && void 0 !== Lb ? Lb : Hb[pb(bb)]
    }

    function ob(bb, Lb) {
      var Qb;
      if (!bb.reward || !Object.hasOwn(bb.achievements, Lb)) return null;
      const Yb = bb.achievements[Lb];
      return {
        currency: bb.reward.currency,
        amount: null !== (Qb = Yb.reward) && void 0 !== Qb ? Qb : bb.reward.byDifficulty[pb(Yb)]
      }
    }

    function jb(bb, Lb) {
      var Qb;
      return null !== (Qb = bb.counters[Lb].kind) && void 0 !== Qb ? Qb : "sum"
    }

    function Ib(bb, Lb) {
      var Qb;
      const Yb = null === (Qb = bb.achievements[Lb].progress) || void 0 === Qb ? void 0 : Qb.counter;
      if (bb.scope !== Fb) {
        return "publicLobbies" === bb.earnIn || void 0 !== Yb && Pb(bb.counters[Yb]) ? "publicLobbies" : "anyLobby"
      }
      if (void 0 === Yb) return null;
      if (Yb === wb) return "everywhere";
      if (Yb === Gb) return "publicGameVisits";
      if (Yb === Xb) return "publicGamesPlayed";
      const Vb = bb.counters[Yb];
      return Pb(Vb) || "publicLobbies" === bb.earnIn && "derived" !== Vb.kind ? !0 === Vb.skipsCreative ? "publicNonCreativeGames" : "publicGames" : null
    }

    function Eb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return !0 === bb.retired || void 0 !== bb.retiresAt && Lb >= Date.parse(bb.retiresAt)
    }

    function Ob(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return Object.keys(bb.achievements).filter((Qb => !Eb(bb.achievements[Qb], Lb)))
    }

    function Bb(bb, Lb) {
      return Object.keys(bb.achievements).filter((Qb => {
        var Yb;
        return (null === (Yb = bb.achievements[Qb].progress) || void 0 === Yb ? void 0 : Yb.counter) === Lb
      })).sort(((Lb, Qb) => bb.achievements[Lb].progress.target - bb.achievements[Qb].progress.target))
    }

    function hb(bb, Lb) {
      return Bb(bb, Lb).filter((Lb => !Eb(bb.achievements[Lb])))
    }

    function tb(bb) {
      const Lb = [];
      for (const Qb in bb.counters) {
        const Yb = hb(bb, Qb);
        Yb.length >= 2 && Lb.push({
          counter: Qb,
          ids: Yb
        })
      }
      return Lb
    }
  },
  39681: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    var Yb = Qb(39660),
      Vb = Qb(39650);
    const Hb = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((bb => (0, Yb.g)(Vb.db, bb)))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);