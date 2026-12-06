export const id = 277;
export const ids = [277];
export const modules = {
  39309: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ps,
      d: () => Ds,
      g: () => xs
    });
    var ks = ts(39294);

    function os(ss) {
      return Number.isInteger(ss) && ss > 0 && ss <= ks.n
    }

    function Es(ss, Cs, ts, Es) {
      const zs = (0, ks.nb)(Cs);
      return void 0 === Cs.reward || Es && os(Cs.reward) || zs.push(`reward must be an integer 1-${ks.n}, in a set with a reward`), (0, ks.ib)(ss) || zs.push(`id must match ${ks.i} and not be a prototype key`), Cs.progress && (Object.hasOwn(ts, Cs.progress.counter) || zs.push(`progress counter "${Cs.progress.counter}" is not declared`), (0, ks.lb)(Cs.progress.target, ks.C) || zs.push(`progress target must be an integer ${ks.C}-${ks.m}`)), void 0 === Cs.xp || Number.isInteger(Cs.xp) && Cs.xp > 0 && Cs.xp <= ks.s || zs.push(`xp must be an integer 1-${ks.s}`), void 0 === Cs.category || ks.c.includes(Cs.category) || zs.push(`category must be one of ${ks.c.join(", ")}`), void 0 !== Cs.addedAt && Number.isNaN(Date.parse(Cs.addedAt)) && zs.push("addedAt must be an ISO date"), Os(Cs.retiresAt) || zs.push(Ps), zs.map((Cs => `${ss}: ${Cs}`))
    }
    const Ps = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Os(ss) {
      return void 0 === ss || /(Z|[+-]\d\d:\d\d)$/.test(ss) && !Number.isNaN(Date.parse(ss))
    }

    function zs(ss, Cs) {
      return void 0 === Cs || void 0 !== ss.retiresAt && Date.parse(ss.retiresAt) <= Date.parse(Cs) ? ss : {
        ...ss,
        retiresAt: Cs
      }
    }
    const hs = function(ss) {
        var Cs, ts, hs, ps, xs;
        const Ds = null !== (Cs = ss.counters) && void 0 !== Cs ? Cs : {},
          qs = function(ss) {
            const Cs = [],
              ts = ss.scope === ks.cb;
            (0, ks.ib)(ss.scope) || Cs.push(`scope must match ${ks.i} and not be a prototype key`), ts !== (ss.games === ks.u) ? Cs.push(`games is "${ks.u}" exactly for the ${ks.cb} set`) : 0 === ss.games.length && Cs.push("games must list at least one analytics id"), Number.isNaN(Date.parse(ss.launchedAt)) && Cs.push("launchedAt must be an ISO date"), Os(ss.retiresAt) || Cs.push(Ps), void 0 === ss.killsPerVictim || Number.isInteger(ss.killsPerVictim) && ss.killsPerVictim > 0 || Cs.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: os = null
            } = ss;
            null === os || Number.isInteger(os) && os > 0 || Cs.push("seedVersion must be a positive integer");
            for (const Es in ss.counters) {
              (0, ks.ib)(Es) || Cs.push(`counter ${Es} must match ${ks.i} and not be a prototype key`);
              const {
                kind: os = "sum",
                mirrorsStat: Ps,
                mirrorsMatch: Os,
                maxPerMinute: zs,
                counts: hs,
                skipsCreative: ps
              } = ss.counters[Es];
              ps && !ts && Cs.push(`counter ${Es}: only the ${ks.cb} set's counters skip creative (achievementsPlugin)`), "derived" !== os || ts && ks.y.includes(Es) || Cs.push(`counter ${Es}: only the ${ks.cb} set has derived counters, named ${ks.y.join(", ")}`), void 0 === Ps || !ts && "derived" !== os && 0 !== Ps.length || Cs.push(`counter ${Es}: only a game set's stored counters mirror a stat`), void 0 === Os || !ts && "sum" === os && "won" === Os === ("matchResults" === hs) || Cs.push(`counter ${Es}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === zs ? ts && "sum" === os : "sum" !== os || !(Number.isInteger(zs) && zs > 0)) && Cs.push(`counter ${Es}: the ${ks.cb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), void 0 !== hs && "sum" !== os && Cs.push(`counter ${Es}: only a "sum" counter counts events`)
            }
            return Cs
          }(ss),
          fs = null !== (ts = ss.reward) && void 0 !== ts ? ts : null,
          Hs = fs && function(ss, Cs) {
            return !Cs && ks.r.includes(ss.currency) && ks.e.every((Cs => {
              var ts;
              return os(null === (ts = ss.byDifficulty) || void 0 === ts ? void 0 : ts[Cs])
            }))
          }(fs, ss.scope === ks.cb) ? fs : null;
        null !== fs && null === Hs && qs.push(`reward: only a game set pays one, in a known currency, an integer 1-${ks.n} for each difficulty`);
        const Ts = Os(ss.retiresAt) ? ss.retiresAt : void 0,
          Ms = {};
        for (const ks in ss.achievements) {
          const Cs = Es(ks, ss.achievements[ks], Ds, null !== fs);
          0 === Cs.length && (Ms[ks] = zs(ss.achievements[ks], Ts)), qs.push(...Cs)
        }
        if (qs.length > 0) {
          const Cs = `Invalid achievement set "${ss.scope}":\n${qs.join("\n")}`;
          0, console.error(Cs)
        }
        return {
          scope: ss.scope,
          games: ss.games,
          earnIn: null !== (hs = ss.earnIn) && void 0 !== hs ? hs : "publicLobbies",
          seedVersion: null !== (ps = ss.seedVersion) && void 0 !== ps ? ps : null,
          killsPerVictim: null !== (xs = ss.killsPerVictim) && void 0 !== xs ? xs : 3,
          reward: Hs,
          launchedAt: ss.launchedAt,
          counters: Ds,
          achievements: Ms
        }
      }({
        scope: ks.cb,
        games: ks.u,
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
      ps = [{
        set: hs
      }],
      xs = ps.map((ss => {
        let {
          set: Cs
        } = ss;
        return Cs.scope
      }));

    function Ds(ss, Cs) {
      var ts;
      let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const os = null === (ts = ps.find((Cs => Cs.set.scope === ss))) || void 0 === ts ? void 0 : ts.set;
      return void 0 !== os && Object.hasOwn("achievement" === ks ? os.achievements : os.counters, Cs)
    }
  },
  39305: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      e: () => Es,
      h: () => Os,
      j: () => zs
    });
    var ks = ts(39294);
    const os = /^custom_[A-Za-z0-9_-]{21}$/;

    function Es(ss, Cs) {
      return `${ss}/${Cs}`
    }
    const Ps = Es(ks.cb, ks.k);

    function Os(ss) {
      return os.test(ss)
    }

    function zs(ss) {
      const Cs = ss.indexOf("/"),
        ts = ss.slice(0, Cs),
        os = ss.slice(Cs + 1);
      return Cs > 0 && ((0, ks.ib)(ts) || Os(ts)) && (0, ks.ib)(os) ? {
        scope: ts,
        name: os
      } : null
    }
  },
  39333: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      g: () => fs,
      k: () => xs
    });
    var ks = ts(36629);
    const os = !1,
      Es = 12e3,
      Ps = 101,
      Os = ks.e,
      zs = (() => {
        const ss = (Es / 1e3) ** (1 / (Ps - 2)),
          Cs = 1e3 / Os,
          ts = [0, 0];
        for (let ks = 2; ks <= Ps; ks++) ts.push(ts[ks - 1] + Math.round(Cs * ss ** (ks - 2)) * Os);
        return ts
      })();

    function hs(ss) {
      return ss < Ps ? zs[ss + 1] - zs[ss] : Es
    }

    function ps(ss) {
      return ss <= Ps ? zs[Math.max(ss, 1)] : zs[Ps] + (ss - Ps) * Es
    }

    function xs(ss) {
      let Cs;
      if (ss >= zs[Ps]) Cs = Ps + Math.floor((ss - zs[Ps]) / Es);
      else
        for (Cs = 1; zs[Cs + 1] <= ss;) Cs++;
      return {
        level: Cs,
        xpIntoLevel: ss - ps(Cs),
        xpForNextLevel: hs(Cs)
      }
    }
    const Ds = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      qs = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function fs(ss) {
      return qs[function(ss) {
        var Cs;
        return (null !== (Cs = Ds.findLast((Cs => {
          let [, ts] = Cs;
          return ss >= ts
        }))) && void 0 !== Cs ? Cs : Ds[0])[0]
      }(ss)]
    }
  },
  39316: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => zs,
      h: () => Os,
      i: () => Ds,
      m: () => hs,
      o: () => qs
    });
    var ks = ts(110),
      os = ts(39305),
      Es = ts(39294),
      Ps = ts(39324);
    const Os = 3,
      zs = 64,
      hs = 20,
      ps = 64,
      xs = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Ds() {
      return {
        unlocks: (0, ks.g)(),
        claims: (0, ks.g)(),
        counters: (0, ks.g)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, ks.g)(),
        companions: (0, ks.g)(),
        announcedOutOfGame: [],
        schema: xs,
        unknownFields: (0, ks.g)()
      }
    }

    function qs(ss) {
      const Cs = new Set(ss.filter((ss => {
          var Cs;
          return "string" === typeof ss && (null === (Cs = (0, os.j)(ss)) || void 0 === Cs ? void 0 : Cs.scope) === Es.cb
        }))),
        ts = Ps.c.filter((ss => Cs.has(ss)));
      return [...new Set([...ts, ...Cs])].slice(0, ps)
    }
  },
  39297: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      c: () => Os
    });
    var ks = ts(39305),
      os = ts(39294),
      Es = ts(39309);
    class Ps {
      constructor(ss) {
        this.sets = ss, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const Cs = ss.filter((ss => ss.games === os.u));
        if (1 !== Cs.length) throw new Error(`Expected one global achievement set, got ${Cs.length}`);
        this.globalSet = Cs[0];
        for (const ts of ss) this.add(ts);
        for (const ts of this.setsByGame.values()) ts.sort(((ss, Cs) => ss.games.length - Cs.games.length))
      }
      add(ss) {
        if (this.setByScope.has(ss.scope) || (0, ks.h)(ss.scope)) throw new Error(`Achievement set scope ${ss.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(ss.scope, ss), ss.games !== os.u)
          for (const ts of ss.games) {
            var Cs;
            const ks = null !== (Cs = this.setsByGame.get(ts)) && void 0 !== Cs ? Cs : [];
            ks.push(ss), this.setsByGame.set(ts, ks)
          }
      }
      getAchievementSet(ss) {
        var Cs;
        return null !== (Cs = this.setByScope.get(ss)) && void 0 !== Cs ? Cs : null
      }
      getAchievementSetsForGame(ss) {
        var Cs;
        return null !== (Cs = this.setsByGame.get(ss)) && void 0 !== Cs ? Cs : []
      }
      getModeKey(ss) {
        var Cs, ts;
        return null !== (Cs = null === (ts = this.getAchievementSetsForGame(ss)[0]) || void 0 === ts ? void 0 : ts.scope) && void 0 !== Cs ? Cs : ss
      }
      getDefinition(ss) {
        const Cs = (0, ks.j)(ss),
          ts = Cs && this.getAchievementSet(Cs.scope);
        return ts && Object.hasOwn(ts.achievements, Cs.name) ? ts.achievements[Cs.name] : null
      }
      getReward(ss) {
        const Cs = (0, ks.j)(ss),
          ts = Cs && this.getAchievementSet(Cs.scope);
        return ts ? (0, os.O)(ts, Cs.name) : null
      }
      isClaimableIn(ss, Cs) {
        var ts;
        if (null === this.getReward(ss)) return !0;
        const os = null === (ts = (0, ks.j)(ss)) || void 0 === ts ? void 0 : ts.scope;
        return void 0 !== os && Cs.includes(os)
      }
      getKnownKeys(ss) {
        return ss.filter((ss => null !== this.getDefinition(ss)))
      }
    }
    const Os = new Ps(Es.c.map((ss => {
      let {
        set: Cs
      } = ss;
      return Cs
    })).sort(((ss, Cs) => Number(Cs.games === os.u) - Number(ss.games === os.u) || (ss.scope < Cs.scope ? -1 : ss.scope > Cs.scope ? 1 : 0))))
  },
  39294: (ss, Cs, ts) => {
    ts.d(Cs, {
      $: () => Fs,
      C: () => Xs,
      F: () => Gs,
      H: () => vs,
      J: () => Bs,
      N: () => Ss,
      O: () => Vs,
      R: () => bs,
      U: () => cs,
      Y: () => ls,
      c: () => hs,
      cb: () => xs,
      e: () => os,
      fb: () => as,
      i: () => fs,
      ib: () => Hs,
      k: () => Ds,
      lb: () => ns,
      m: () => As,
      n: () => zs,
      nb: () => us,
      r: () => Os,
      s: () => Ps,
      u: () => ps,
      y: () => qs
    });
    var ks = ts(110);
    const os = ["easy", "medium", "hard"],
      Es = {
        easy: 100,
        medium: 250,
        hard: 500
      },
      Ps = 5e3,
      Os = ["coins", "diamonds"],
      zs = 1e3,
      hs = ["general", "combat", "building", "exploration", "social", "mastery"],
      ps = "*",
      xs = "account",
      Ds = "play_minutes",
      qs = ["modes_played", "achievements_unlocked", "achievement_xp", "games_mastered"],
      fs = /^[a-z0-9_]{1,32}$/;

    function Hs(ss) {
      return fs.test(ss) && !(0, ks.f)(ss)
    }
    const Ts = 32,
      Ms = 80,
      ws = 60,
      Xs = 1,
      As = 1e6;

    function Ss(ss, Cs) {
      var ts;
      const ks = null === (ts = Cs.progress) || void 0 === ts ? void 0 : ts.counter,
        os = void 0 !== ks && Object.hasOwn(ss.counters, ks) ? ss.counters[ks] : void 0;
      return (ss.games === ps || "anyLobby" === ss.earnIn) && void 0 !== os && function(ss) {
        return !0 === ss.publicOnly || "matchResults" === ss.counts || void 0 !== ss.mirrorsMatch
      }(os) ? os.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
    }

    function us(ss) {
      const Cs = [];
      return (0 === ss.title.trim().length || ss.title.length > Ts) && Cs.push(`title must be 1-${Ts} characters`), (0 === ss.description.trim().length || ss.description.length > Ms) && Cs.push(`description must be 1-${Ms} characters`), void 0 !== ss.hint && (0 === ss.hint.trim().length || ss.hint.length > ws) && Cs.push(`hint must be 1-${ws} characters`), void 0 === ss.hint || ss.secret || Cs.push("only secret achievements have hints"), Cs
    }

    function ns(ss, Cs) {
      return Number.isInteger(ss) && ss >= Cs && ss <= As
    }

    function vs(ss) {
      var Cs;
      return null !== (Cs = ss.difficulty) && void 0 !== Cs ? Cs : "easy"
    }

    function ls(ss) {
      var Cs;
      return null !== (Cs = ss.xp) && void 0 !== Cs ? Cs : Es[vs(ss)]
    }

    function Vs(ss, Cs) {
      var ts;
      if (!ss.reward || !Object.hasOwn(ss.achievements, Cs)) return null;
      const ks = ss.achievements[Cs];
      return {
        currency: ss.reward.currency,
        amount: null !== (ts = ks.reward) && void 0 !== ts ? ts : ss.reward.byDifficulty[vs(ks)]
      }
    }

    function Gs(ss, Cs) {
      var ts;
      return null !== (ts = ss.counters[Cs].kind) && void 0 !== ts ? ts : "sum"
    }

    function as(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return !0 === ss.retired || void 0 !== ss.retiresAt && Cs >= Date.parse(ss.retiresAt)
    }

    function Fs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      return Object.keys(ss.achievements).filter((ts => !as(ss.achievements[ts], Cs)))
    }

    function Bs(ss, Cs) {
      return Object.keys(ss.achievements).filter((ts => {
        var ks;
        return (null === (ks = ss.achievements[ts].progress) || void 0 === ks ? void 0 : ks.counter) === Cs
      })).sort(((Cs, ts) => ss.achievements[Cs].progress.target - ss.achievements[ts].progress.target))
    }

    function bs(ss, Cs) {
      return Bs(ss, Cs).filter((Cs => !as(ss.achievements[Cs])))
    }

    function cs(ss) {
      const Cs = [];
      for (const ts in ss.counters) {
        const ks = bs(ss, ts);
        ks.length >= 2 && Cs.push({
          counter: ts,
          ids: ks
        })
      }
      return Cs
    }
  },
  39324: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(39305),
      os = ts(39294);
    const Es = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((ss => (0, ks.e)(os.cb, ss)))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);