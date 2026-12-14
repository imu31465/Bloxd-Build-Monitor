export const id = 303;
export const ids = [303];
export const modules = {
  41272: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => pY,
      c: () => fY,
      f: () => ZY
    });
    var lY = bY(4343);

    function HY(YY) {
      return Number.isInteger(YY) && YY > 0 && YY <= lY.t
    }

    function vY(YY, QY, bY, vY) {
      const VY = (0, lY.mb)(QY);
      return void 0 === QY.reward || vY && HY(QY.reward) || VY.push(`reward must be an integer 1-${lY.t}, in a set with a reward`), (0, lY.gb)(YY) || VY.push(`id must match ${lY.h} and not be a prototype key`), QY.progress && (Object.hasOwn(bY, QY.progress.counter) || VY.push(`progress counter "${QY.progress.counter}" is not declared`), (0, lY.ib)(QY.progress.target, lY.C) || VY.push(`progress target must be an integer ${lY.C}-${lY.r}`)), void 0 === QY.xp || Number.isInteger(QY.xp) && QY.xp > 0 && QY.xp <= lY.w || VY.push(`xp must be an integer 1-${lY.w}`), void 0 === QY.category || lY.c.includes(QY.category) || VY.push(`category must be one of ${lY.c.join(", ")}`), void 0 !== QY.addedAt && Number.isNaN(Date.parse(QY.addedAt)) && VY.push("addedAt must be an ISO date"), BY(QY.retiresAt) || VY.push(qY), VY.map((QY => `${YY}: ${QY}`))
    }
    const qY = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function BY(YY) {
      return void 0 === YY || /(Z|[+-]\d\d:\d\d)$/.test(YY) && !Number.isNaN(Date.parse(YY))
    }

    function VY(YY, QY) {
      return void 0 === QY || void 0 !== YY.retiresAt && Date.parse(YY.retiresAt) <= Date.parse(QY) ? YY : {
        ...YY,
        retiresAt: QY
      }
    }
    const yY = function(YY) {
        var QY, bY, yY, pY, ZY;
        const fY = null !== (QY = YY.counters) && void 0 !== QY ? QY : {},
          CY = function(YY) {
            const QY = [],
              bY = YY.scope === lY.bb;
            (0, lY.gb)(YY.scope) || QY.push(`scope must match ${lY.h} and not be a prototype key`), bY !== (YY.games === lY.z) ? QY.push(`games is "${lY.z}" exactly for the ${lY.bb} set`) : 0 === YY.games.length && QY.push("games must list at least one analytics id"), Number.isNaN(Date.parse(YY.launchedAt)) && QY.push("launchedAt must be an ISO date"), BY(YY.retiresAt) || QY.push(qY), void 0 === YY.killsPerVictim || Number.isInteger(YY.killsPerVictim) && YY.killsPerVictim > 0 || QY.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: HY = null
            } = YY;
            null === HY || Number.isInteger(HY) && HY > 0 || QY.push("seedVersion must be a positive integer");
            for (const vY in YY.counters) {
              (0, lY.gb)(vY) || QY.push(`counter ${vY} must match ${lY.h} and not be a prototype key`);
              const {
                kind: HY = "sum",
                mirrorsStat: qY,
                mirrorsMatch: BY,
                maxPerMinute: VY,
                counts: yY,
                skipsCreative: pY,
                showsMaxPerMinute: ZY
              } = YY.counters[vY];
              pY && !bY && QY.push(`counter ${vY}: only the ${lY.bb} set's counters skip creative (achievementsPlugin)`), "derived" !== HY || bY && lY.B.includes(vY) || QY.push(`counter ${vY}: only the ${lY.bb} set has derived counters, named ${lY.B.join(", ")}`), void 0 === qY || !bY && "derived" !== HY && 0 !== qY.length || QY.push(`counter ${vY}: only a game set's stored counters mirror a stat`), void 0 === BY || !bY && "sum" === HY && "won" === BY === ("matchResults" === yY) || QY.push(`counter ${vY}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === VY ? bY && "sum" === HY : "sum" !== HY || !(Number.isInteger(VY) && VY > 0)) && QY.push(`counter ${vY}: the ${lY.bb} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), ZY && void 0 === VY && QY.push(`counter ${vY}: only a counter with a maxPerMinute shows it`), void 0 !== yY && "sum" !== HY && QY.push(`counter ${vY}: only a "sum" counter counts events`)
            }
            return QY
          }(YY),
          oY = null !== (bY = YY.reward) && void 0 !== bY ? bY : null,
          FY = oY && function(YY, QY) {
            return !QY && lY.u.includes(YY.currency) && lY.g.every((QY => {
              var bY;
              return HY(null === (bY = YY.byDifficulty) || void 0 === bY ? void 0 : bY[QY])
            }))
          }(oY, YY.scope === lY.bb) ? oY : null;
        null !== oY && null === FY && CY.push(`reward: only a game set pays one, in a known currency, an integer 1-${lY.t} for each difficulty`);
        const xY = BY(YY.retiresAt) ? YY.retiresAt : void 0,
          KY = {};
        for (const lY in YY.achievements) {
          const QY = vY(lY, YY.achievements[lY], fY, null !== oY);
          0 === QY.length && (KY[lY] = VY(YY.achievements[lY], xY)), CY.push(...QY)
        }
        if (CY.length > 0) {
          const QY = `Invalid achievement set "${YY.scope}":\n${CY.join("\n")}`;
          0, console.error(QY)
        }
        return {
          scope: YY.scope,
          games: YY.games,
          earnIn: null !== (yY = YY.earnIn) && void 0 !== yY ? yY : "publicLobbies",
          seedVersion: null !== (pY = YY.seedVersion) && void 0 !== pY ? pY : null,
          killsPerVictim: null !== (ZY = YY.killsPerVictim) && void 0 !== ZY ? ZY : 3,
          reward: FY,
          launchedAt: YY.launchedAt,
          counters: fY,
          achievements: KY
        }
      }({
        scope: lY.bb,
        games: lY.z,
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
      pY = [{
        set: yY
      }],
      ZY = pY.map((YY => {
        let {
          set: QY
        } = YY;
        return QY.scope
      }));

    function fY(YY, QY) {
      var bY;
      let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const HY = null === (bY = pY.find((QY => QY.set.scope === YY))) || void 0 === bY ? void 0 : bY.set;
      return void 0 !== HY && Object.hasOwn("achievement" === lY ? HY.achievements : HY.counters, QY)
    }
  },
  41301: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => oY,
      f: () => ZY
    });
    var lY = bY(38588);
    const HY = !1,
      vY = 12e3,
      qY = 101,
      BY = lY.b,
      VY = (() => {
        const YY = (vY / 1e3) ** (1 / (qY - 2)),
          QY = 1e3 / BY,
          bY = [0, 0];
        for (let lY = 2; lY <= qY; lY++) bY.push(bY[lY - 1] + Math.round(QY * YY ** (lY - 2)) * BY);
        return bY
      })();

    function yY(YY) {
      return YY < qY ? VY[YY + 1] - VY[YY] : vY
    }

    function pY(YY) {
      return YY <= qY ? VY[Math.max(YY, 1)] : VY[qY] + (YY - qY) * vY
    }

    function ZY(YY) {
      let QY;
      if (YY >= VY[qY]) QY = qY + Math.floor((YY - VY[qY]) / vY);
      else
        for (QY = 1; VY[QY + 1] <= YY;) QY++;
      return {
        level: QY,
        xpIntoLevel: YY - pY(QY),
        xpForNextLevel: yY(QY)
      }
    }
    const fY = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      CY = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function oY(YY) {
      return CY[function(YY) {
        var QY;
        return (null !== (QY = fY.findLast((QY => {
          let [, bY] = QY;
          return YY >= bY
        }))) && void 0 !== QY ? QY : fY[0])[0]
      }(YY)]
    }
  },
  41285: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      f: () => BY,
      i: () => fY,
      j: () => yY,
      m: () => CY
    });
    var lY = bY(139),
      HY = bY(4334),
      vY = bY(4343),
      qY = bY(4326);
    const BY = 3,
      VY = 64,
      yY = 20,
      pY = 64,
      ZY = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function fY() {
      return {
        unlocks: (0, lY.h)(),
        claims: (0, lY.h)(),
        counters: (0, lY.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, lY.h)(),
        companions: (0, lY.h)(),
        announcedOutOfGame: [],
        schema: ZY,
        unknownFields: (0, lY.h)()
      }
    }

    function CY(YY) {
      const QY = new Set(YY.filter((YY => {
          var QY;
          return "string" === typeof YY && (null === (QY = (0, HY.l)(YY)) || void 0 === QY ? void 0 : QY.scope) === vY.bb
        }))),
        bY = qY.f.filter((YY => QY.has(YY)));
      return [...new Set([...bY, ...QY])].slice(0, pY)
    }
  },
  41265: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      f: () => BY
    });
    var lY = bY(4334),
      HY = bY(4343),
      vY = bY(41272);
    class qY {
      constructor(YY) {
        this.sets = YY, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const QY = YY.filter((YY => YY.games === HY.z));
        if (1 !== QY.length) throw new Error(`Expected one global achievement set, got ${QY.length}`);
        this.globalSet = QY[0];
        for (const bY of YY) this.add(bY);
        for (const bY of this.setsByGame.values()) bY.sort(((YY, QY) => YY.games.length - QY.games.length))
      }
      add(YY) {
        if (this.setByScope.has(YY.scope) || (0, lY.i)(YY.scope)) throw new Error(`Achievement set scope ${YY.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(YY.scope, YY), YY.games !== HY.z)
          for (const bY of YY.games) {
            var QY;
            const lY = null !== (QY = this.setsByGame.get(bY)) && void 0 !== QY ? QY : [];
            lY.push(YY), this.setsByGame.set(bY, lY)
          }
      }
      getAchievementSet(YY) {
        var QY;
        return null !== (QY = this.setByScope.get(YY)) && void 0 !== QY ? QY : null
      }
      getAchievementSetsForGame(YY) {
        var QY;
        return null !== (QY = this.setsByGame.get(YY)) && void 0 !== QY ? QY : []
      }
      getModeKey(YY) {
        var QY, bY;
        return null !== (QY = null === (bY = this.getAchievementSetsForGame(YY)[0]) || void 0 === bY ? void 0 : bY.scope) && void 0 !== QY ? QY : YY
      }
      getDefinition(YY) {
        const QY = (0, lY.l)(YY),
          bY = QY && this.getAchievementSet(QY.scope);
        return bY && Object.hasOwn(bY.achievements, QY.name) ? bY.achievements[QY.name] : null
      }
      getReward(YY) {
        const QY = (0, lY.l)(YY),
          bY = QY && this.getAchievementSet(QY.scope);
        return bY ? (0, HY.R)(bY, QY.name) : null
      }
      isClaimableIn(YY, QY) {
        var bY;
        if (null === this.getReward(YY)) return !0;
        const HY = null === (bY = (0, lY.l)(YY)) || void 0 === bY ? void 0 : bY.scope;
        return void 0 !== HY && QY.includes(HY)
      }
      getKnownKeys(YY) {
        return YY.filter((YY => null !== this.getDefinition(YY)))
      }
    }
    const BY = new qY(vY.b.map((YY => {
      let {
        set: QY
      } = YY;
      return QY
    })).sort(((YY, QY) => Number(QY.games === HY.z) - Number(YY.games === HY.z) || (YY.scope < QY.scope ? -1 : YY.scope > QY.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);