export const id = 287;
export const ids = [287];
export const modules = {
  40231: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => kt,
      f: () => Tt,
      i: () => mt
    });
    var Lt = ht(4137);

    function Rt(tt) {
      return Number.isInteger(tt) && tt > 0 && tt <= Lt.s
    }

    function At(tt, pt, ht, At) {
      const Gt = (0, Lt.rb)(pt);
      return void 0 === pt.reward || At && Rt(pt.reward) || Gt.push(`reward must be an integer 1-${Lt.s}, in a set with a reward`), (0, Lt.kb)(tt) || Gt.push(`id must match ${Lt.k} and not be a prototype key`), pt.progress && (Object.hasOwn(ht, pt.progress.counter) || Gt.push(`progress counter "${pt.progress.counter}" is not declared`), (0, Lt.nb)(pt.progress.target, Lt.D) || Gt.push(`progress target must be an integer ${Lt.D}-${Lt.o}`)), void 0 === pt.xp || Number.isInteger(pt.xp) && pt.xp > 0 && pt.xp <= Lt.w || Gt.push(`xp must be an integer 1-${Lt.w}`), void 0 === pt.category || Lt.e.includes(pt.category) || Gt.push(`category must be one of ${Lt.e.join(", ")}`), void 0 !== pt.addedAt && Number.isNaN(Date.parse(pt.addedAt)) && Gt.push("addedAt must be an ISO date"), Ut(pt.retiresAt) || Gt.push(bt), Gt.map((pt => `${tt}: ${pt}`))
    }
    const bt = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function Ut(tt) {
      return void 0 === tt || /(Z|[+-]\d\d:\d\d)$/.test(tt) && !Number.isNaN(Date.parse(tt))
    }

    function Gt(tt, pt) {
      return void 0 === pt || void 0 !== tt.retiresAt && Date.parse(tt.retiresAt) <= Date.parse(pt) ? tt : {
        ...tt,
        retiresAt: pt
      }
    }
    const et = function(tt) {
        var pt, ht, et, kt, mt;
        const Tt = null !== (pt = tt.counters) && void 0 !== pt ? pt : {},
          Ot = function(tt) {
            const pt = [],
              ht = tt.scope === Lt.db;
            (0, Lt.kb)(tt.scope) || pt.push(`scope must match ${Lt.k} and not be a prototype key`), ht !== (tt.games === Lt.y) ? pt.push(`games is "${Lt.y}" exactly for the ${Lt.db} set`) : 0 === tt.games.length && pt.push("games must list at least one analytics id"), Number.isNaN(Date.parse(tt.launchedAt)) && pt.push("launchedAt must be an ISO date"), Ut(tt.retiresAt) || pt.push(bt), void 0 === tt.killsPerVictim || Number.isInteger(tt.killsPerVictim) && tt.killsPerVictim > 0 || pt.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: Rt = null
            } = tt;
            null === Rt || Number.isInteger(Rt) && Rt > 0 || pt.push("seedVersion must be a positive integer");
            for (const At in tt.counters) {
              (0, Lt.kb)(At) || pt.push(`counter ${At} must match ${Lt.k} and not be a prototype key`);
              const {
                kind: Rt = "sum",
                mirrorsStat: bt,
                mirrorsMatch: Ut,
                maxPerMinute: Gt,
                counts: et,
                skipsCreative: kt,
                showsMaxPerMinute: mt
              } = tt.counters[At];
              kt && !ht && pt.push(`counter ${At}: only the ${Lt.db} set's counters skip creative (achievementsPlugin)`), "derived" !== Rt || ht && Lt.z.includes(At) || pt.push(`counter ${At}: only the ${Lt.db} set has derived counters, named ${Lt.z.join(", ")}`), void 0 === bt || !ht && "derived" !== Rt && 0 !== bt.length || pt.push(`counter ${At}: only a game set's stored counters mirror a stat`), void 0 === Ut || !ht && "sum" === Rt && "won" === Ut === ("matchResults" === et) || pt.push(`counter ${At}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === Gt ? ht && "sum" === Rt : "sum" !== Rt || !(Number.isInteger(Gt) && Gt > 0)) && pt.push(`counter ${At}: the ${Lt.db} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), mt && void 0 === Gt && pt.push(`counter ${At}: only a counter with a maxPerMinute shows it`), void 0 !== et && "sum" !== Rt && pt.push(`counter ${At}: only a "sum" counter counts events`)
            }
            return pt
          }(tt),
          rt = null !== (ht = tt.reward) && void 0 !== ht ? ht : null,
          ft = rt && function(tt, pt) {
            return !pt && Lt.u.includes(tt.currency) && Lt.g.every((pt => {
              var ht;
              return Rt(null === (ht = tt.byDifficulty) || void 0 === ht ? void 0 : ht[pt])
            }))
          }(rt, tt.scope === Lt.db) ? rt : null;
        null !== rt && null === ft && Ot.push(`reward: only a game set pays one, in a known currency, an integer 1-${Lt.s} for each difficulty`);
        const Kt = Ut(tt.retiresAt) ? tt.retiresAt : void 0,
          it = {};
        for (const Lt in tt.achievements) {
          const pt = At(Lt, tt.achievements[Lt], Tt, null !== rt);
          0 === pt.length && (it[Lt] = Gt(tt.achievements[Lt], Kt)), Ot.push(...pt)
        }
        if (Ot.length > 0) {
          const pt = `Invalid achievement set "${tt.scope}":\n${Ot.join("\n")}`;
          0, console.error(pt)
        }
        return {
          scope: tt.scope,
          games: tt.games,
          earnIn: null !== (et = tt.earnIn) && void 0 !== et ? et : "publicLobbies",
          seedVersion: null !== (kt = tt.seedVersion) && void 0 !== kt ? kt : null,
          killsPerVictim: null !== (mt = tt.killsPerVictim) && void 0 !== mt ? mt : 3,
          reward: ft,
          launchedAt: tt.launchedAt,
          counters: Tt,
          achievements: it
        }
      }({
        scope: Lt.db,
        games: Lt.y,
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
      kt = [{
        set: et
      }],
      mt = kt.map((tt => {
        let {
          set: pt
        } = tt;
        return pt.scope
      }));

    function Tt(tt, pt) {
      var ht;
      let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const Rt = null === (ht = kt.find((pt => pt.set.scope === tt))) || void 0 === ht ? void 0 : ht.set;
      return void 0 !== Rt && Object.hasOwn("achievement" === Lt ? Rt.achievements : Rt.counters, pt)
    }
  },
  40255: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      d: () => rt,
      g: () => mt
    });
    var Lt = ht(37529);
    const Rt = !1,
      At = 12e3,
      bt = 101,
      Ut = Lt.d,
      Gt = (() => {
        const tt = (At / 1e3) ** (1 / (bt - 2)),
          pt = 1e3 / Ut,
          ht = [0, 0];
        for (let Lt = 2; Lt <= bt; Lt++) ht.push(ht[Lt - 1] + Math.round(pt * tt ** (Lt - 2)) * Ut);
        return ht
      })();

    function et(tt) {
      return tt < bt ? Gt[tt + 1] - Gt[tt] : At
    }

    function kt(tt) {
      return tt <= bt ? Gt[Math.max(tt, 1)] : Gt[bt] + (tt - bt) * At
    }

    function mt(tt) {
      let pt;
      if (tt >= Gt[bt]) pt = bt + Math.floor((tt - Gt[bt]) / At);
      else
        for (pt = 1; Gt[pt + 1] <= tt;) pt++;
      return {
        level: pt,
        xpIntoLevel: tt - kt(pt),
        xpForNextLevel: et(pt)
      }
    }
    const Tt = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Ot = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function rt(tt) {
      return Ot[function(tt) {
        var pt;
        return (null !== (pt = Tt.findLast((pt => {
          let [, ht] = pt;
          return tt >= ht
        }))) && void 0 !== pt ? pt : Tt[0])[0]
      }(tt)]
    }
  },
  40247: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      e: () => Ut,
      f: () => Tt,
      h: () => et,
      j: () => Ot
    });
    var Lt = ht(131),
      Rt = ht(4129),
      At = ht(4137),
      bt = ht(4120);
    const Ut = 3,
      Gt = 64,
      et = 20,
      kt = 64,
      mt = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Tt() {
      return {
        unlocks: (0, Lt.g)(),
        claims: (0, Lt.g)(),
        counters: (0, Lt.g)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Lt.g)(),
        companions: (0, Lt.g)(),
        announcedOutOfGame: [],
        schema: mt,
        unknownFields: (0, Lt.g)()
      }
    }

    function Ot(tt) {
      const pt = new Set(tt.filter((tt => {
          var pt;
          return "string" === typeof tt && (null === (pt = (0, Rt.k)(tt)) || void 0 === pt ? void 0 : pt.scope) === At.db
        }))),
        ht = bt.h.filter((tt => pt.has(tt)));
      return [...new Set([...ht, ...pt])].slice(0, kt)
    }
  },
  40227: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      g: () => Ut
    });
    var Lt = ht(4129),
      Rt = ht(4137),
      At = ht(40231);
    class bt {
      constructor(tt) {
        this.sets = tt, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const pt = tt.filter((tt => tt.games === Rt.y));
        if (1 !== pt.length) throw new Error(`Expected one global achievement set, got ${pt.length}`);
        this.globalSet = pt[0];
        for (const ht of tt) this.add(ht);
        for (const ht of this.setsByGame.values()) ht.sort(((tt, pt) => tt.games.length - pt.games.length))
      }
      add(tt) {
        if (this.setByScope.has(tt.scope) || (0, Lt.j)(tt.scope)) throw new Error(`Achievement set scope ${tt.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(tt.scope, tt), tt.games !== Rt.y)
          for (const ht of tt.games) {
            var pt;
            const Lt = null !== (pt = this.setsByGame.get(ht)) && void 0 !== pt ? pt : [];
            Lt.push(tt), this.setsByGame.set(ht, Lt)
          }
      }
      getAchievementSet(tt) {
        var pt;
        return null !== (pt = this.setByScope.get(tt)) && void 0 !== pt ? pt : null
      }
      getAchievementSetsForGame(tt) {
        var pt;
        return null !== (pt = this.setsByGame.get(tt)) && void 0 !== pt ? pt : []
      }
      getModeKey(tt) {
        var pt, ht;
        return null !== (pt = null === (ht = this.getAchievementSetsForGame(tt)[0]) || void 0 === ht ? void 0 : ht.scope) && void 0 !== pt ? pt : tt
      }
      getDefinition(tt) {
        const pt = (0, Lt.k)(tt),
          ht = pt && this.getAchievementSet(pt.scope);
        return ht && Object.hasOwn(ht.achievements, pt.name) ? ht.achievements[pt.name] : null
      }
      getReward(tt) {
        const pt = (0, Lt.k)(tt),
          ht = pt && this.getAchievementSet(pt.scope);
        return ht ? (0, Rt.U)(ht, pt.name) : null
      }
      isClaimableIn(tt, pt) {
        var ht;
        if (null === this.getReward(tt)) return !0;
        const Rt = null === (ht = (0, Lt.k)(tt)) || void 0 === ht ? void 0 : ht.scope;
        return void 0 !== Rt && pt.includes(Rt)
      }
      getKnownKeys(tt) {
        return tt.filter((tt => null !== this.getDefinition(tt)))
      }
    }
    const Ut = new bt(At.e.map((tt => {
      let {
        set: pt
      } = tt;
      return pt
    })).sort(((tt, pt) => Number(pt.games === Rt.y) - Number(tt.games === Rt.y) || (tt.scope < pt.scope ? -1 : tt.scope > pt.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);