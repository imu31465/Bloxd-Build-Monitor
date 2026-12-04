export const id = 277;
export const ids = [277];
export const modules = {
  39387: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => qs,
      h: () => Ks,
      l: () => Ns
    });
    var fs = xs(39369);

    function Bs(ss) {
      return Number.isInteger(ss) && ss > 0 && ss <= fs.r
    }

    function Gs(ss, ds, xs, Gs) {
      const rs = (0, fs.lb)(ds);
      return void 0 === ds.reward || Gs && Bs(ds.reward) || rs.push(`reward must be an integer 1-${fs.r}, in a set with a reward`), (0, fs.eb)(ss) || rs.push(`id must match ${fs.i} and not be a prototype key`), ds.progress && (Object.hasOwn(xs, ds.progress.counter) || rs.push(`progress counter "${ds.progress.counter}" is not declared`), (0, fs.ib)(ds.progress.target, fs.D) || rs.push(`progress target must be an integer ${fs.D}-${fs.n}`)), void 0 === ds.xp || Number.isInteger(ds.xp) && ds.xp > 0 && ds.xp <= fs.x || rs.push(`xp must be an integer 1-${fs.x}`), void 0 === ds.category || fs.b.includes(ds.category) || rs.push(`category must be one of ${fs.b.join(", ")}`), void 0 !== ds.addedAt && Number.isNaN(Date.parse(ds.addedAt)) && rs.push("addedAt must be an ISO date"), Xs(ds.retiresAt) || rs.push(Ys), rs.map((ds => `${ss}: ${ds}`))
    }
    const Ys = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Xs(ss) {
      return void 0 === ss || /(Z|[+-]\d\d:\d\d)$/.test(ss) && !Number.isNaN(Date.parse(ss))
    }

    function rs(ss, ds) {
      return void 0 === ds || void 0 !== ss.retiresAt && Date.parse(ss.retiresAt) <= Date.parse(ds) ? ss : {
        ...ss,
        retiresAt: ds
      }
    }
    const Es = function(ss) {
        var ds, xs, Es, qs, Ns;
        const Ks = null !== (ds = ss.counters) && void 0 !== ds ? ds : {},
          ws = function(ss) {
            const ds = [],
              xs = ss.scope === fs._;
            (0, fs.eb)(ss.scope) || ds.push(`scope must match ${fs.i} and not be a prototype key`), xs !== (ss.games === fs.z) ? ds.push(`games is "${fs.z}" exactly for the ${fs._} set`) : 0 === ss.games.length && ds.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ss.launchedAt)) && ds.push("launchedAt must be an ISO date"), Xs(ss.retiresAt) || ds.push(Ys), void 0 === ss.killsPerVictim || Number.isInteger(ss.killsPerVictim) && ss.killsPerVictim > 0 || ds.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Bs = null
            } = ss;
            null === Bs || Number.isInteger(Bs) && Bs > 0 || ds.push("seedVersion must be a positive integer");
            for (const Gs in ss.counters) {
              (0, fs.eb)(Gs) || ds.push(`counter ${Gs} must match ${fs.i} and not be a prototype key`);
              const {
                kind: Bs = "sum",
                mirrorsStat: Ys,
                mirrorsMatch: Xs,
                maxPerMinute: rs,
                counts: Es,
                skipsCreative: qs
              } = ss.counters[Gs];
              qs && !xs && ds.push(`counter ${Gs}: only the ${fs._} set's counters skip creative (achievementsPlugin)`), "derived" !== Bs || xs && fs.A.includes(Gs) || ds.push(`counter ${Gs}: only the ${fs._} set has derived counters, named ${fs.A.join(", ")}`), void 0 === Ys || !xs && "derived" !== Bs && 0 !== Ys.length || ds.push(`counter ${Gs}: only a game set's stored counters mirror a stat`), void 0 === Xs || !xs && "sum" === Bs && "won" === Xs === ("matchResults" === Es) || ds.push(`counter ${Gs}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === rs ? xs && "sum" === Bs : "sum" !== Bs || !(Number.isInteger(rs) && rs > 0)) && ds.push(`counter ${Gs}: the ${fs._} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 !== Es && "sum" !== Bs && ds.push(`counter ${Gs}: only a "sum" counter counts events`)
            }
            return ds
          }(ss),
          Ls = null !== (xs = ss.reward) && void 0 !== xs ? xs : null,
          Vs = Ls && function(ss, ds) {
            return !ds && fs.t.includes(ss.currency) && fs.d.every((ds => {
              var xs;
              return Bs(null === (xs = ss.byDifficulty) || void 0 === xs ? void 0 : xs[ds])
            }))
          }(Ls, ss.scope === fs._) ? Ls : null;
        null !== Ls && null === Vs && ws.push(`reward: only a game set pays one, in a known currency, an integer 1-${fs.r} for each difficulty`);
        const Fs = Xs(ss.retiresAt) ? ss.retiresAt : void 0,
          is = {};
        for (const fs in ss.achievements) {
          const ds = Gs(fs, ss.achievements[fs], Ks, null !== Ls);
          0 === ds.length && (is[fs] = rs(ss.achievements[fs], Fs)), ws.push(...ds)
        }
        if (ws.length > 0) {
          const ds = `Invalid achievement set "${ss.scope}":\n${ws.join("\n")}`;
          0, console.error(ds)
        }
        return {
          scope: ss.scope,
          games: ss.games,
          earnIn: null !== (Es = ss.earnIn) && void 0 !== Es ? Es : "publicLobbies",
          seedVersion: null !== (qs = ss.seedVersion) && void 0 !== qs ? qs : null,
          killsPerVictim: null !== (Ns = ss.killsPerVictim) && void 0 !== Ns ? Ns : 3,
          reward: Vs,
          launchedAt: ss.launchedAt,
          counters: Ks,
          achievements: is
        }
      }({
        scope: fs._,
        games: fs.z,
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
      qs = [{
        set: Es,
        loadIcons: () => xs.e(278).then((() => xs(54266))).then((ss => ss.globalAchievementIcons))
      }],
      Ns = qs.map((ss => {
        let {
          set: ds
        } = ss;
        return ds.scope
      }));

    function Ks(ss, ds) {
      var xs;
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Bs = null === (xs = qs.find((ds => ds.set.scope === ss))) || void 0 === xs ? void 0 : xs.set;
      return void 0 !== Bs && Object.hasOwn("achievement" === fs ? Bs.achievements : Bs.counters, ds)
    }
  },
  39395: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      c: () => Gs,
      g: () => Xs,
      k: () => rs
    });
    var fs = xs(39369);
    const Bs = /^custom_[A-Za-z0-9_-]{21}$/;

    function Gs(ss, ds) {
      return `${ss}/${ds}`
    }
    const Ys = Gs(fs._, fs.j);

    function Xs(ss) {
      return Bs.test(ss)
    }

    function rs(ss) {
      const ds = ss.indexOf("/"),
        xs = ss.slice(0, ds),
        Bs = ss.slice(ds + 1);
      return ds > 0 && ((0, fs.eb)(xs) || Xs(xs)) && (0, fs.eb)(Bs) ? {
        scope: xs,
        name: Bs
      } : null
    }
  },
  39431: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      g: () => Ls,
      i: () => Ns
    });
    var fs = xs(36778);
    const Bs = !1,
      Gs = 12e3,
      Ys = 101,
      Xs = fs.e,
      rs = (() => {
        const ss = (Gs / 1e3) ** (1 / (Ys - 2)),
          ds = 1e3 / Xs,
          xs = [0, 0];
        for (let fs = 2; fs <= Ys; fs++) xs.push(xs[fs - 1] + Math.round(ds * ss ** (fs - 2)) * Xs);
        return xs
      })();

    function Es(ss) {
      return ss < Ys ? rs[ss + 1] - rs[ss] : Gs
    }

    function qs(ss) {
      return ss <= Ys ? rs[Math.max(ss, 1)] : rs[Ys] + (ss - Ys) * Gs
    }

    function Ns(ss) {
      let ds;
      if (ss >= rs[Ys]) ds = Ys + Math.floor((ss - rs[Ys]) / Gs);
      else
        for (ds = 1; rs[ds + 1] <= ss;) ds++;
      return {
        level: ds,
        xpIntoLevel: ss - qs(ds),
        xpForNextLevel: Es(ds)
      }
    }
    const Ks = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      ws = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Ls(ss) {
      return ws[function(ss) {
        var ds;
        return (null !== (ds = Ks.findLast((ds => {
          let [, xs] = ds;
          return ss >= xs
        }))) && void 0 !== ds ? ds : Ks[0])[0]
      }(ss)]
    }
  },
  39407: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs,
      g: () => Xs,
      k: () => Ks,
      m: () => Es,
      o: () => ws
    });
    var fs = xs(139),
      Bs = xs(39395),
      Gs = xs(39369),
      Ys = xs(39416);
    const Xs = 3,
      rs = 64,
      Es = 20,
      qs = 64,
      Ns = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Ks() {
      return {
        unlocks: (0, fs.f)(),
        claims: (0, fs.f)(),
        counters: (0, fs.f)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, fs.f)(),
        companions: (0, fs.f)(),
        announcedOutOfGame: [],
        schema: Ns,
        unknownFields: (0, fs.f)()
      }
    }

    function ws(ss) {
      const ds = new Set(ss.filter((ss => {
          var ds;
          return "string" === typeof ss && (null === (ds = (0, Bs.k)(ss)) || void 0 === ds ? void 0 : ds.scope) === Gs._
        }))),
        xs = Ys.b.filter((ss => ds.has(ss)));
      return [...new Set([...xs, ...ds])].slice(0, qs)
    }
  },
  39389: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      f: () => Xs
    });
    var fs = xs(39395),
      Bs = xs(39369),
      Gs = xs(39387);
    class Ys {
      constructor(ss) {
        this.sets = ss, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const ds = ss.filter((ss => ss.games === Bs.z));
        if (1 !== ds.length) throw new Error(`Expected one global achievement set, got ${ds.length}`);
        this.globalSet = ds[0];
        for (const xs of ss) this.add(xs);
        for (const xs of this.setsByGame.values()) xs.sort(((ss, ds) => ss.games.length - ds.games.length))
      }
      add(ss) {
        if (this.setByScope.has(ss.scope) || (0, fs.g)(ss.scope)) throw new Error(`Achievement set scope ${ss.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ss.scope, ss), ss.games !== Bs.z)
          for (const xs of ss.games) {
            var ds;
            const fs = null !== (ds = this.setsByGame.get(xs)) && void 0 !== ds ? ds : [];
            fs.push(ss), this.setsByGame.set(xs, fs)
          }
      }
      getAchievementSet(ss) {
        var ds;
        return null !== (ds = this.setByScope.get(ss)) && void 0 !== ds ? ds : null
      }
      getAchievementSetsForGame(ss) {
        var ds;
        return null !== (ds = this.setsByGame.get(ss)) && void 0 !== ds ? ds : []
      }
      getModeKey(ss) {
        var ds, xs;
        return null !== (ds = null === (xs = this.getAchievementSetsForGame(ss)[0]) || void 0 === xs ? void 0 : xs.scope) && void 0 !== ds ? ds : ss
      }
      getDefinition(ss) {
        const ds = (0, fs.k)(ss),
          xs = ds && this.getAchievementSet(ds.scope);
        return xs && Object.hasOwn(xs.achievements, ds.name) ? xs.achievements[ds.name] : null
      }
      getReward(ss) {
        const ds = (0, fs.k)(ss),
          xs = ds && this.getAchievementSet(ds.scope);
        return xs ? (0, Bs.N)(xs, ds.name) : null
      }
      isClaimableIn(ss, ds) {
        var xs;
        if (null === this.getReward(ss)) return !0;
        const Bs = null === (xs = (0, fs.k)(ss)) || void 0 === xs ? void 0 : xs.scope;
        return void 0 !== Bs && ds.includes(Bs)
      }
      getKnownKeys(ss) {
        return ss.filter((ss => null !== this.getDefinition(ss)))
      }
    }
    const Xs = new Ys(Gs.d.map((ss => {
      let {
        set: ds
      } = ss;
      return ds
    })).sort(((ss, ds) => Number(ds.games === Bs.z) - Number(ss.games === Bs.z) || (ss.scope < ds.scope ? -1 : ss.scope > ds.scope ? 1 : 0))))
  },
  39369: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => ws,
      D: () => us,
      E: () => Hs,
      F: () => bs,
      J: () => Ts,
      L: () => es,
      N: () => cs,
      O: () => ys,
      S: () => Zs,
      V: () => Ws,
      W: () => Us,
      _: () => Ns,
      b: () => Es,
      bb: () => vs,
      d: () => Bs,
      eb: () => Fs,
      g: () => Ls,
      i: () => Vs,
      ib: () => Ss,
      j: () => Ks,
      lb: () => Rs,
      n: () => gs,
      r: () => rs,
      t: () => Xs,
      x: () => Ys,
      z: () => qs
    });
    var fs = xs(139);
    const Bs = ["easy", "medium", "hard"],
      Gs = {
        easy: 100,
        medium: 250,
        hard: 500
      },
      Ys = 5e3,
      Xs = ["coins", "diamonds"],
      rs = 1e3,
      Es = ["general", "combat", "building", "exploration", "social", "mastery"],
      qs = "*",
      Ns = "account",
      Ks = "play_minutes",
      ws = ["modes_played", "achievements_unlocked", "achievement_xp", "games_mastered"],
      Ls = 8,
      Vs = /^[a-z0-9_]{1,32}$/;

    function Fs(ss) {
      return Vs.test(ss) && !(0, fs.d)(ss)
    }
    const is = 32,
      Os = 80,
      ps = 60,
      us = 1,
      gs = 1e6;

    function es(ss, ds) {
      var xs;
      const fs = null === (xs = ds.progress) || void 0 === xs ? void 0 : xs.counter,
        Bs = void 0 !== fs && Object.hasOwn(ss.counters, fs) ? ss.counters[fs] : void 0;
      return (ss.games === qs || "anyLobby" === ss.earnIn) && void 0 !== Bs && function(ss) {
        return !0 === ss.publicOnly || "matchResults" === ss.counts || void 0 !== ss.mirrorsMatch
      }(Bs) ? Bs.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
    }

    function Rs(ss) {
      const ds = [];
      return (0 === ss.title.trim().length || ss.title.length > is) && ds.push(`title must be 1-${is} characters`), (0 === ss.description.trim().length || ss.description.length > Os) && ds.push(`description must be 1-${Os} characters`), void 0 !== ss.hint && (0 === ss.hint.trim().length || ss.hint.length > ps) && ds.push(`hint must be 1-${ps} characters`), void 0 === ss.hint || ss.secret || ds.push("only secret achievements have hints"), ds
    }

    function Ss(ss, ds) {
      return Number.isInteger(ss) && ss >= ds && ss <= gs
    }

    function bs(ss) {
      var ds;
      return null !== (ds = ss.difficulty) && void 0 !== ds ? ds : "easy"
    }

    function Ws(ss) {
      var ds;
      return null !== (ds = ss.xp) && void 0 !== ds ? ds : Gs[bs(ss)]
    }

    function cs(ss, ds) {
      var xs;
      if (!ss.reward || !Object.hasOwn(ss.achievements, ds)) return null;
      const fs = ss.achievements[ds];
      return {
        currency: ss.reward.currency,
        amount: null !== (xs = fs.reward) && void 0 !== xs ? xs : ss.reward.byDifficulty[bs(fs)]
      }
    }

    function Hs(ss, ds) {
      var xs;
      return null !== (xs = ss.counters[ds].kind) && void 0 !== xs ? xs : "sum"
    }

    function vs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return !0 === ss.retired || void 0 !== ss.retiresAt && ds >= Date.parse(ss.retiresAt)
    }

    function Us(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return Object.keys(ss.achievements).filter((xs => !vs(ss.achievements[xs], ds)))
    }

    function Ts(ss, ds) {
      return Object.keys(ss.achievements).filter((xs => {
        var fs;
        return (null === (fs = ss.achievements[xs].progress) || void 0 === fs ? void 0 : fs.counter) === ds
      })).sort(((ds, xs) => ss.achievements[ds].progress.target - ss.achievements[xs].progress.target))
    }

    function ys(ss, ds) {
      return Ts(ss, ds).filter((ds => !vs(ss.achievements[ds])))
    }

    function Zs(ss) {
      const ds = [];
      for (const xs in ss.counters) {
        const fs = ys(ss, xs);
        fs.length >= 2 && ds.push({
          counter: xs,
          ids: fs
        })
      }
      return ds
    }
  },
  39416: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(39395),
      Bs = xs(39369);
    const Gs = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((ss => (0, fs.c)(Bs._, ss)))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);