export const id = 296;
export const ids = [296];
export const modules = {
  40051: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => VT,
      e: () => mT,
      f: () => hT
    });
    var dT = NT(4260);

    function yT(TT) {
      return Number.isInteger(TT) && TT > 0 && TT <= dT.s
    }

    function rT(TT, wT, NT, rT) {
      const GT = (0, dT.ob)(wT);
      return void 0 === wT.reward || rT && yT(wT.reward) || GT.push(`reward must be an integer 1-${dT.s}, in a set with a reward`), (0, dT.ib)(TT) || GT.push(`id must match ${dT.h} and not be a prototype key`), wT.progress && (Object.hasOwn(NT, wT.progress.counter) || GT.push(`progress counter "${wT.progress.counter}" is not declared`), (0, dT.mb)(wT.progress.target, dT.D) || GT.push(`progress target must be an integer ${dT.D}-${dT.p}`)), void 0 === wT.xp || Number.isInteger(wT.xp) && wT.xp > 0 && wT.xp <= dT.w || GT.push(`xp must be an integer 1-${dT.w}`), void 0 === wT.category || dT.c.includes(wT.category) || GT.push(`category must be one of ${dT.c.join(", ")}`), void 0 !== wT.addedAt && Number.isNaN(Date.parse(wT.addedAt)) && GT.push("addedAt must be an ISO date"), YT(wT.retiresAt) || GT.push(xT), GT.map((wT => `${TT}: ${wT}`))
    }
    const xT = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function YT(TT) {
      return void 0 === TT || /(Z|[+-]\d\d:\d\d)$/.test(TT) && !Number.isNaN(Date.parse(TT))
    }

    function GT(TT, wT) {
      return void 0 === wT || void 0 !== TT.retiresAt && Date.parse(TT.retiresAt) <= Date.parse(wT) ? TT : {
        ...TT,
        retiresAt: wT
      }
    }
    const oT = function(TT) {
        var wT, NT, oT, VT, hT;
        const mT = null !== (wT = TT.counters) && void 0 !== wT ? wT : {},
          WT = function(TT) {
            const wT = [],
              NT = TT.scope === dT.cb;
            (0, dT.ib)(TT.scope) || wT.push(`scope must match ${dT.h} and not be a prototype key`), NT !== (TT.games === dT.x) ? wT.push(`games is "${dT.x}" exactly for the ${dT.cb} set`) : 0 === TT.games.length && wT.push("games must list at least one analytics id"), Number.isNaN(Date.parse(TT.launchedAt)) && wT.push("launchedAt must be an ISO date"), YT(TT.retiresAt) || wT.push(xT), void 0 === TT.killsPerVictim || Number.isInteger(TT.killsPerVictim) && TT.killsPerVictim > 0 || wT.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: yT = null
            } = TT;
            null === yT || Number.isInteger(yT) && yT > 0 || wT.push("seedVersion must be a positive integer");
            for (const rT in TT.counters) {
              (0, dT.ib)(rT) || wT.push(`counter ${rT} must match ${dT.h} and not be a prototype key`);
              const {
                kind: yT = "sum",
                mirrorsStat: xT,
                mirrorsMatch: YT,
                maxPerMinute: GT,
                counts: oT,
                skipsCreative: VT,
                showsMaxPerMinute: hT
              } = TT.counters[rT];
              VT && !NT && wT.push(`counter ${rT}: only the ${dT.cb} set's counters skip creative (achievementsPlugin)`), "derived" !== yT || NT && dT.A.includes(rT) || wT.push(`counter ${rT}: only the ${dT.cb} set has derived counters, named ${dT.A.join(", ")}`), void 0 === xT || !NT && "derived" !== yT && 0 !== xT.length || wT.push(`counter ${rT}: only a game set's stored counters mirror a stat`), void 0 === YT || !NT && "sum" === yT && "won" === YT === ("matchResults" === oT) || wT.push(`counter ${rT}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === GT ? NT && "sum" === yT : "sum" !== yT || !(Number.isInteger(GT) && GT > 0)) && wT.push(`counter ${rT}: the ${dT.cb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), hT && void 0 === GT && wT.push(`counter ${rT}: only a counter with a maxPerMinute shows it`), void 0 !== oT && "sum" !== yT && wT.push(`counter ${rT}: only a "sum" counter counts events`)
            }
            return wT
          }(TT),
          BT = null !== (NT = TT.reward) && void 0 !== NT ? NT : null,
          FT = BT && function(TT, wT) {
            return !wT && dT.v.includes(TT.currency) && dT.f.every((wT => {
              var NT;
              return yT(null === (NT = TT.byDifficulty) || void 0 === NT ? void 0 : NT[wT])
            }))
          }(BT, TT.scope === dT.cb) ? BT : null;
        null !== BT && null === FT && WT.push(`reward: only a game set pays one, in a known currency, an integer 1-${dT.s} for each difficulty`);
        const RT = YT(TT.retiresAt) ? TT.retiresAt : void 0,
          ST = {};
        for (const dT in TT.achievements) {
          const wT = rT(dT, TT.achievements[dT], mT, null !== BT);
          0 === wT.length && (ST[dT] = GT(TT.achievements[dT], RT)), WT.push(...wT)
        }
        if (WT.length > 0) {
          const wT = `Invalid achievement set "${TT.scope}":\n${WT.join("\n")}`;
          0, console.error(wT)
        }
        return {
          scope: TT.scope,
          games: TT.games,
          earnIn: null !== (oT = TT.earnIn) && void 0 !== oT ? oT : "publicLobbies",
          seedVersion: null !== (VT = TT.seedVersion) && void 0 !== VT ? VT : null,
          killsPerVictim: null !== (hT = TT.killsPerVictim) && void 0 !== hT ? hT : 3,
          reward: FT,
          launchedAt: TT.launchedAt,
          counters: mT,
          achievements: ST
        }
      }({
        scope: dT.cb,
        games: dT.x,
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
      VT = [{
        set: oT
      }],
      hT = VT.map((TT => {
        let {
          set: wT
        } = TT;
        return wT.scope
      }));

    function mT(TT, wT) {
      var NT;
      let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const yT = null === (NT = VT.find((wT => wT.set.scope === TT))) || void 0 === NT ? void 0 : NT.set;
      return void 0 !== yT && Object.hasOwn("achievement" === dT ? yT.achievements : yT.counters, wT)
    }
  },
  40076: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      d: () => BT,
      h: () => hT
    });
    var dT = NT(37467);
    const yT = !1,
      rT = 12e3,
      xT = 101,
      YT = dT.d,
      GT = (() => {
        const TT = (rT / 1e3) ** (1 / (xT - 2)),
          wT = 1e3 / YT,
          NT = [0, 0];
        for (let dT = 2; dT <= xT; dT++) NT.push(NT[dT - 1] + Math.round(wT * TT ** (dT - 2)) * YT);
        return NT
      })();

    function oT(TT) {
      return TT < xT ? GT[TT + 1] - GT[TT] : rT
    }

    function VT(TT) {
      return TT <= xT ? GT[Math.max(TT, 1)] : GT[xT] + (TT - xT) * rT
    }

    function hT(TT) {
      let wT;
      if (TT >= GT[xT]) wT = xT + Math.floor((TT - GT[xT]) / rT);
      else
        for (wT = 1; GT[wT + 1] <= TT;) wT++;
      return {
        level: wT,
        xpIntoLevel: TT - VT(wT),
        xpForNextLevel: oT(wT)
      }
    }
    const mT = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      WT = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function BT(TT) {
      return WT[function(TT) {
        var wT;
        return (null !== (wT = mT.findLast((wT => {
          let [, NT] = wT;
          return TT >= NT
        }))) && void 0 !== wT ? wT : mT[0])[0]
      }(TT)]
    }
  },
  40062: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      f: () => YT,
      h: () => mT,
      k: () => oT,
      n: () => WT
    });
    var dT = NT(147),
      yT = NT(4253),
      rT = NT(4260),
      xT = NT(4244);
    const YT = 3,
      GT = 64,
      oT = 20,
      VT = 64,
      hT = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function mT() {
      return {
        unlocks: (0, dT.g)(),
        claims: (0, dT.g)(),
        counters: (0, dT.g)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, dT.g)(),
        companions: (0, dT.g)(),
        announcedOutOfGame: [],
        schema: hT,
        unknownFields: (0, dT.g)()
      }
    }

    function WT(TT) {
      const wT = new Set(TT.filter((TT => {
          var wT;
          return "string" === typeof TT && (null === (wT = (0, yT.l)(TT)) || void 0 === wT ? void 0 : wT.scope) === rT.cb
        }))),
        NT = xT.c.filter((TT => wT.has(TT)));
      return [...new Set([...NT, ...wT])].slice(0, VT)
    }
  },
  40043: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      f: () => YT
    });
    var dT = NT(4253),
      yT = NT(4260),
      rT = NT(40051);
    class xT {
      constructor(TT) {
        this.sets = TT, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const wT = TT.filter((TT => TT.games === yT.x));
        if (1 !== wT.length) throw new Error(`Expected one global achievement set, got ${wT.length}`);
        this.globalSet = wT[0];
        for (const NT of TT) this.add(NT);
        for (const NT of this.setsByGame.values()) NT.sort(((TT, wT) => TT.games.length - wT.games.length))
      }
      add(TT) {
        if (this.setByScope.has(TT.scope) || (0, dT.h)(TT.scope)) throw new Error(`Achievement set scope ${TT.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(TT.scope, TT), TT.games !== yT.x)
          for (const NT of TT.games) {
            var wT;
            const dT = null !== (wT = this.setsByGame.get(NT)) && void 0 !== wT ? wT : [];
            dT.push(TT), this.setsByGame.set(NT, dT)
          }
      }
      getAchievementSet(TT) {
        var wT;
        return null !== (wT = this.setByScope.get(TT)) && void 0 !== wT ? wT : null
      }
      getAchievementSetsForGame(TT) {
        var wT;
        return null !== (wT = this.setsByGame.get(TT)) && void 0 !== wT ? wT : []
      }
      getModeKey(TT) {
        var wT, NT;
        return null !== (wT = null === (NT = this.getAchievementSetsForGame(TT)[0]) || void 0 === NT ? void 0 : NT.scope) && void 0 !== wT ? wT : TT
      }
      getDefinition(TT) {
        const wT = (0, dT.l)(TT),
          NT = wT && this.getAchievementSet(wT.scope);
        return NT && Object.hasOwn(NT.achievements, wT.name) ? NT.achievements[wT.name] : null
      }
      getReward(TT) {
        const wT = (0, dT.l)(TT),
          NT = wT && this.getAchievementSet(wT.scope);
        return NT ? (0, yT.S)(NT, wT.name) : null
      }
      isClaimableIn(TT, wT) {
        var NT;
        if (null === this.getReward(TT)) return !0;
        const yT = null === (NT = (0, dT.l)(TT)) || void 0 === NT ? void 0 : NT.scope;
        return void 0 !== yT && wT.includes(yT)
      }
      getKnownKeys(TT) {
        return TT.filter((TT => null !== this.getDefinition(TT)))
      }
    }
    const YT = new xT(rT.b.map((TT => {
      let {
        set: wT
      } = TT;
      return wT
    })).sort(((TT, wT) => Number(wT.games === yT.x) - Number(TT.games === yT.x) || (TT.scope < wT.scope ? -1 : TT.scope > wT.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);