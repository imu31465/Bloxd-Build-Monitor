export const id = 277;
export const ids = [277];
export const modules = {
  39160: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => zs,
      e: () => ds,
      h: () => Xs
    });
    var Ps = qs(39141);

    function as(ss) {
      return Number.isInteger(ss) && ss > 0 && ss <= Ps.n
    }

    function Ys(ss, Ms, qs, Ys) {
      const vs = (0, Ps.cb)(Ms);
      return void 0 === Ms.reward || Ys && as(Ms.reward) || vs.push(`reward must be an integer 1-${Ps.n}, in a set with a reward`), (0, Ps.Z)(ss) || vs.push(`id must match ${Ps.h} and not be a prototype key`), Ms.progress && (Object.hasOwn(qs, Ms.progress.counter) || vs.push(`progress counter "${Ms.progress.counter}" is not declared`), (0, Ps.bb)(Ms.progress.target, Ps.A) || vs.push(`progress target must be an integer ${Ps.A}-${Ps.m}`)), void 0 === Ms.xp || Number.isInteger(Ms.xp) && Ms.xp > 0 && Ms.xp <= Ps.s || vs.push(`xp must be an integer 1-${Ps.s}`), void 0 === Ms.category || Ps.c.includes(Ms.category) || vs.push(`category must be one of ${Ps.c.join(", ")}`), void 0 !== Ms.addedAt && Number.isNaN(Date.parse(Ms.addedAt)) && vs.push("addedAt must be an ISO date"), gs(Ms.retiresAt) || vs.push(bs), vs.map((Ms => `${ss}: ${Ms}`))
    }
    const bs = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function gs(ss) {
      return void 0 === ss || /(Z|[+-]\d\d:\d\d)$/.test(ss) && !Number.isNaN(Date.parse(ss))
    }

    function vs(ss, Ms) {
      return void 0 === Ms || void 0 !== ss.retiresAt && Date.parse(ss.retiresAt) <= Date.parse(Ms) ? ss : {
        ...ss,
        retiresAt: Ms
      }
    }
    const Fs = function(ss) {
        var Ms, qs, Fs, zs, Xs;
        const ds = null !== (Ms = ss.counters) && void 0 !== Ms ? Ms : {},
          os = function(ss) {
            const Ms = [],
              qs = ss.scope === Ps.V;
            (0, Ps.Z)(ss.scope) || Ms.push(`scope must match ${Ps.h} and not be a prototype key`), qs !== (ss.games === Ps.v) ? Ms.push(`games is "${Ps.v}" exactly for the ${Ps.V} set`) : 0 === ss.games.length && Ms.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ss.launchedAt)) && Ms.push("launchedAt must be an ISO date"), gs(ss.retiresAt) || Ms.push(bs), void 0 === ss.killsPerVictim || Number.isInteger(ss.killsPerVictim) && ss.killsPerVictim > 0 || Ms.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: as = null
            } = ss;
            null === as || Number.isInteger(as) && as > 0 || Ms.push("seedVersion must be a positive integer");
            for (const Ys in ss.counters) {
              (0, Ps.Z)(Ys) || Ms.push(`counter ${Ys} must match ${Ps.h} and not be a prototype key`);
              const {
                kind: as = "sum",
                mirrorsStat: bs,
                mirrorsMatch: gs,
                maxPerMinute: vs,
                counts: Fs,
                skipsCreative: zs
              } = ss.counters[Ys];
              zs && !qs && Ms.push(`counter ${Ys}: only the ${Ps.V} set's counters skip creative (achievementsPlugin)`), "derived" !== as || qs && Ps.w.includes(Ys) || Ms.push(`counter ${Ys}: only the ${Ps.V} set has derived counters, named ${Ps.w.join(", ")}`), void 0 === bs || !qs && "derived" !== as && 0 !== bs.length || Ms.push(`counter ${Ys}: only a game set's stored counters mirror a stat`), void 0 === gs || !qs && "sum" === as && "won" === gs === ("matchResults" === Fs) || Ms.push(`counter ${Ys}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === vs ? qs && "sum" === as : "sum" !== as || !(Number.isInteger(vs) && vs > 0)) && Ms.push(`counter ${Ys}: the ${Ps.V} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 !== Fs && "sum" !== as && Ms.push(`counter ${Ys}: only a "sum" counter counts events`)
            }
            return Ms
          }(ss),
          Bs = null !== (qs = ss.reward) && void 0 !== qs ? qs : null,
          Os = Bs && function(ss, Ms) {
            return !Ms && Ps.p.includes(ss.currency) && Ps.f.every((Ms => {
              var qs;
              return as(null === (qs = ss.byDifficulty) || void 0 === qs ? void 0 : qs[Ms])
            }))
          }(Bs, ss.scope === Ps.V) ? Bs : null;
        null !== Bs && null === Os && os.push(`reward: only a game set pays one, in a known currency, an integer 1-${Ps.n} for each difficulty`);
        const is = gs(ss.retiresAt) ? ss.retiresAt : void 0,
          Ds = {};
        for (const Ps in ss.achievements) {
          const Ms = Ys(Ps, ss.achievements[Ps], ds, null !== Bs);
          0 === Ms.length && (Ds[Ps] = vs(ss.achievements[Ps], is)), os.push(...Ms)
        }
        if (os.length > 0) {
          const Ms = `Invalid achievement set "${ss.scope}":\n${os.join("\n")}`;
          0, console.error(Ms)
        }
        return {
          scope: ss.scope,
          games: ss.games,
          earnIn: null !== (Fs = ss.earnIn) && void 0 !== Fs ? Fs : "publicLobbies",
          seedVersion: null !== (zs = ss.seedVersion) && void 0 !== zs ? zs : null,
          killsPerVictim: null !== (Xs = ss.killsPerVictim) && void 0 !== Xs ? Xs : 3,
          reward: Os,
          launchedAt: ss.launchedAt,
          counters: ds,
          achievements: Ds
        }
      }({
        scope: Ps.V,
        games: Ps.v,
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
            publicOnly: !0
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
            description: "Craft 50 items",
            category: "building",
            progress: {
              counter: "items_crafted",
              target: 50
            }
          },
          items_crafted_1000: {
            title: "Artisan",
            description: "Craft 1,000 items",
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
            description: "Craft 10,000 items",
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
            description: "Defeat Slushie, a Bloxd developer",
            category: "combat",
            difficulty: "medium",
            secret: !0,
            hint: "This week only: a frosty developer can be beaten",
            addedAt: "2026-12-04",
            retiresAt: "2026-12-11T17:00:00Z"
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
      zs = [{
        set: Fs
      }],
      Xs = zs.map((ss => {
        let {
          set: Ms
        } = ss;
        return Ms.scope
      }));

    function ds(ss, Ms) {
      var qs;
      let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const as = null === (qs = zs.find((Ms => Ms.set.scope === ss))) || void 0 === qs ? void 0 : qs.set;
      return void 0 !== as && Object.hasOwn("achievement" === Ps ? as.achievements : as.counters, Ms)
    }
  },
  39154: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      h: () => Ys,
      j: () => gs,
      k: () => vs
    });
    var Ps = qs(39141);
    const as = /^custom_[A-Za-z0-9_-]{21}$/;

    function Ys(ss, Ms) {
      return `${ss}/${Ms}`
    }
    const bs = Ys(Ps.V, Ps.i);

    function gs(ss) {
      return as.test(ss)
    }

    function vs(ss) {
      const Ms = ss.indexOf("/"),
        qs = ss.slice(0, Ms),
        as = ss.slice(Ms + 1);
      return Ms > 0 && ((0, Ps.Z)(qs) || gs(qs)) && (0, Ps.Z)(as) ? {
        scope: qs,
        name: as
      } : null
    }
  },
  39195: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      i: () => Bs,
      j: () => Xs
    });
    var Ps = qs(36531);
    const as = !1,
      Ys = 12e3,
      bs = 101,
      gs = Ps.d,
      vs = (() => {
        const ss = (Ys / 1e3) ** (1 / (bs - 2)),
          Ms = 1e3 / gs,
          qs = [0, 0];
        for (let Ps = 2; Ps <= bs; Ps++) qs.push(qs[Ps - 1] + Math.round(Ms * ss ** (Ps - 2)) * gs);
        return qs
      })();

    function Fs(ss) {
      return ss < bs ? vs[ss + 1] - vs[ss] : Ys
    }

    function zs(ss) {
      return ss <= bs ? vs[Math.max(ss, 1)] : vs[bs] + (ss - bs) * Ys
    }

    function Xs(ss) {
      let Ms;
      if (ss >= vs[bs]) Ms = bs + Math.floor((ss - vs[bs]) / Ys);
      else
        for (Ms = 1; vs[Ms + 1] <= ss;) Ms++;
      return {
        level: Ms,
        xpIntoLevel: ss - zs(Ms),
        xpForNextLevel: Fs(Ms)
      }
    }
    const ds = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      os = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Bs(ss) {
      return os[function(ss) {
        var Ms;
        return (null !== (Ms = ds.findLast((Ms => {
          let [, qs] = Ms;
          return ss >= qs
        }))) && void 0 !== Ms ? Ms : ds[0])[0]
      }(ss)]
    }
  },
  39172: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs,
      i: () => gs,
      l: () => ds,
      o: () => Fs,
      q: () => os
    });
    var Ps = qs(110),
      as = qs(39154),
      Ys = qs(39141),
      bs = qs(39181);
    const gs = 3,
      vs = 64,
      Fs = 20,
      zs = 64,
      Xs = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function ds() {
      return {
        unlocks: (0, Ps.i)(),
        claims: (0, Ps.i)(),
        counters: (0, Ps.i)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Ps.i)(),
        companions: (0, Ps.i)(),
        announcedOutOfGame: [],
        schema: Xs,
        unknownFields: (0, Ps.i)()
      }
    }

    function os(ss) {
      const Ms = new Set(ss.filter((ss => {
          var Ms;
          return "string" === typeof ss && (null === (Ms = (0, as.k)(ss)) || void 0 === Ms ? void 0 : Ms.scope) === Ys.V
        }))),
        qs = bs.e.filter((ss => Ms.has(ss)));
      return [...new Set([...qs, ...Ms])].slice(0, zs)
    }
  },
  39149: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => gs
    });
    var Ps = qs(39154),
      as = qs(39141),
      Ys = qs(39160);
    class bs {
      constructor(ss) {
        this.sets = ss, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Ms = ss.filter((ss => ss.games === as.v));
        if (1 !== Ms.length) throw new Error(`Expected one global achievement set, got ${Ms.length}`);
        this.globalSet = Ms[0];
        for (const qs of ss) this.add(qs);
        for (const qs of this.setsByGame.values()) qs.sort(((ss, Ms) => ss.games.length - Ms.games.length))
      }
      add(ss) {
        if (this.setByScope.has(ss.scope) || (0, Ps.j)(ss.scope)) throw new Error(`Achievement set scope ${ss.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ss.scope, ss), ss.games !== as.v)
          for (const qs of ss.games) {
            var Ms;
            const Ps = null !== (Ms = this.setsByGame.get(qs)) && void 0 !== Ms ? Ms : [];
            Ps.push(ss), this.setsByGame.set(qs, Ps)
          }
      }
      getAchievementSet(ss) {
        var Ms;
        return null !== (Ms = this.setByScope.get(ss)) && void 0 !== Ms ? Ms : null
      }
      getAchievementSetsForGame(ss) {
        var Ms;
        return null !== (Ms = this.setsByGame.get(ss)) && void 0 !== Ms ? Ms : []
      }
      getModeKey(ss) {
        var Ms, qs;
        return null !== (Ms = null === (qs = this.getAchievementSetsForGame(ss)[0]) || void 0 === qs ? void 0 : qs.scope) && void 0 !== Ms ? Ms : ss
      }
      getDefinition(ss) {
        const Ms = (0, Ps.k)(ss),
          qs = Ms && this.getAchievementSet(Ms.scope);
        return qs && Object.hasOwn(qs.achievements, Ms.name) ? qs.achievements[Ms.name] : null
      }
      getReward(ss) {
        const Ms = (0, Ps.k)(ss),
          qs = Ms && this.getAchievementSet(Ms.scope);
        return qs ? (0, as.I)(qs, Ms.name) : null
      }
      isClaimableIn(ss, Ms) {
        var qs;
        if (null === this.getReward(ss)) return !0;
        const as = null === (qs = (0, Ps.k)(ss)) || void 0 === qs ? void 0 : qs.scope;
        return void 0 !== as && Ms.includes(as)
      }
      getKnownKeys(ss) {
        return ss.filter((ss => null !== this.getDefinition(ss)))
      }
    }
    const gs = new bs(Ys.b.map((ss => {
      let {
        set: Ms
      } = ss;
      return Ms
    })).sort(((ss, Ms) => Number(Ms.games === as.v) - Number(ss.games === as.v) || (ss.scope < Ms.scope ? -1 : ss.scope > Ms.scope ? 1 : 0))))
  },
  39141: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => Gs,
      B: () => ps,
      C: () => Es,
      E: () => ns,
      H: () => Us,
      I: () => Ss,
      K: () => Is,
      M: () => ks,
      P: () => cs,
      T: () => Ks,
      V: () => Xs,
      X: () => Hs,
      Z: () => Os,
      bb: () => Ws,
      c: () => Fs,
      cb: () => Qs,
      f: () => as,
      h: () => Bs,
      i: () => ds,
      m: () => Zs,
      n: () => vs,
      p: () => gs,
      s: () => bs,
      v: () => zs,
      w: () => os
    });
    var Ps = qs(110);
    const as = ["easy", "medium", "hard"],
      Ys = {
        easy: 100,
        medium: 250,
        hard: 500
      },
      bs = 5e3,
      gs = ["coins", "diamonds"],
      vs = 1e3,
      Fs = ["general", "combat", "building", "exploration", "social", "mastery"],
      zs = "*",
      Xs = "account",
      ds = "play_minutes",
      os = ["modes_played", "achievements_unlocked", "achievement_xp", "games_mastered"],
      Bs = /^[a-z0-9_]{1,32}$/;

    function Os(ss) {
      return Bs.test(ss) && !(0, Ps.e)(ss)
    }
    const is = 32,
      Ds = 80,
      ts = 60,
      Gs = 1,
      Zs = 1e6;

    function Us(ss, Ms) {
      var qs;
      const Ps = null === (qs = Ms.progress) || void 0 === qs ? void 0 : qs.counter,
        as = void 0 !== Ps && Object.hasOwn(ss.counters, Ps) ? ss.counters[Ps] : void 0;
      return (ss.games === zs || "anyLobby" === ss.earnIn) && void 0 !== as && function(ss) {
        return !0 === ss.publicOnly || "matchResults" === ss.counts || void 0 !== ss.mirrorsMatch
      }(as) ? as.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
    }

    function Qs(ss) {
      const Ms = [];
      return (0 === ss.title.trim().length || ss.title.length > is) && Ms.push(`title must be 1-${is} characters`), (0 === ss.description.trim().length || ss.description.length > Ds) && Ms.push(`description must be 1-${Ds} characters`), void 0 !== ss.hint && (0 === ss.hint.trim().length || ss.hint.length > ts) && Ms.push(`hint must be 1-${ts} characters`), void 0 === ss.hint || ss.secret || Ms.push("only secret achievements have hints"), Ms
    }

    function Ws(ss, Ms) {
      return Number.isInteger(ss) && ss >= Ms && ss <= Zs
    }

    function Es(ss) {
      var Ms;
      return null !== (Ms = ss.difficulty) && void 0 !== Ms ? Ms : "easy"
    }

    function cs(ss) {
      var Ms;
      return null !== (Ms = ss.xp) && void 0 !== Ms ? Ms : Ys[Es(ss)]
    }

    function Ss(ss, Ms) {
      var qs;
      if (!ss.reward || !Object.hasOwn(ss.achievements, Ms)) return null;
      const Ps = ss.achievements[Ms];
      return {
        currency: ss.reward.currency,
        amount: null !== (qs = Ps.reward) && void 0 !== qs ? qs : ss.reward.byDifficulty[Es(Ps)]
      }
    }

    function ps(ss, Ms) {
      var qs;
      return null !== (qs = ss.counters[Ms].kind) && void 0 !== qs ? qs : "sum"
    }

    function Hs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return !0 === ss.retired || void 0 !== ss.retiresAt && Ms >= Date.parse(ss.retiresAt)
    }

    function Ks(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return Object.keys(ss.achievements).filter((qs => !Hs(ss.achievements[qs], Ms)))
    }

    function ns(ss, Ms) {
      return Object.keys(ss.achievements).filter((qs => {
        var Ps;
        return (null === (Ps = ss.achievements[qs].progress) || void 0 === Ps ? void 0 : Ps.counter) === Ms
      })).sort(((Ms, qs) => ss.achievements[Ms].progress.target - ss.achievements[qs].progress.target))
    }

    function Is(ss, Ms) {
      return ns(ss, Ms).filter((Ms => !Hs(ss.achievements[Ms])))
    }

    function ks(ss) {
      const Ms = [];
      for (const qs in ss.counters) {
        const Ps = Is(ss, qs);
        Ps.length >= 2 && Ms.push({
          counter: qs,
          ids: Ps
        })
      }
      return Ms
    }
  },
  39181: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(39154),
      as = qs(39141);
    const Ys = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((ss => (0, Ps.h)(as.V, ss)))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);