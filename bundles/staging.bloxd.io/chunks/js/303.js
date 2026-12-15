export const id = 303;
export const ids = [303];
export const modules = {
  40950: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      f: () => VO,
      i: () => hO
    });
    var kO = EO(4230);

    function LO(OO) {
      return Number.isInteger(OO) && OO > 0 && OO <= kO.o
    }

    function zO(OO, yO, EO, zO) {
      const BO = (0, kO.ob)(yO);
      return void 0 === yO.reward || zO && LO(yO.reward) || BO.push(`reward must be an integer 1-${kO.o}, in a set with a reward`), (0, kO.lb)(OO) || BO.push(`id must match ${kO.f} and not be a prototype key`), yO.progress && (Object.hasOwn(EO, yO.progress.counter) || BO.push(`progress counter "${yO.progress.counter}" is not declared`), (0, kO.nb)(yO.progress.target, kO.G) || BO.push(`progress target must be an integer ${kO.G}-${kO.n}`)), void 0 === yO.xp || Number.isInteger(yO.xp) && yO.xp > 0 && yO.xp <= kO.w || BO.push(`xp must be an integer 1-${kO.w}`), void 0 === yO.category || kO.c.includes(yO.category) || BO.push(`category must be one of ${kO.c.join(", ")}`), void 0 !== yO.addedAt && Number.isNaN(Date.parse(yO.addedAt)) && BO.push("addedAt must be an ISO date"), dO(yO.retiresAt) || BO.push(nO), BO.map((yO => `${OO}: ${yO}`))
    }
    const nO = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";

    function dO(OO) {
      return void 0 === OO || /(Z|[+-]\d\d:\d\d)$/.test(OO) && !Number.isNaN(Date.parse(OO))
    }

    function BO(OO, yO) {
      return void 0 === yO || void 0 !== OO.retiresAt && Date.parse(OO.retiresAt) <= Date.parse(yO) ? OO : {
        ...OO,
        retiresAt: yO
      }
    }
    const HO = function(OO) {
        var yO, EO, HO, QO, hO;
        const VO = null !== (yO = OO.counters) && void 0 !== yO ? yO : {},
          tO = function(OO) {
            const yO = [],
              EO = OO.scope === kO.ib;
            (0, kO.lb)(OO.scope) || yO.push(`scope must match ${kO.f} and not be a prototype key`), EO !== (OO.games === kO.A) ? yO.push(`games is "${kO.A}" exactly for the ${kO.ib} set`) : 0 === OO.games.length && yO.push("games must list at least one analytics id"), Number.isNaN(Date.parse(OO.launchedAt)) && yO.push("launchedAt must be an ISO date"), dO(OO.retiresAt) || yO.push(nO), void 0 === OO.killsPerVictim || Number.isInteger(OO.killsPerVictim) && OO.killsPerVictim > 0 || yO.push("killsPerVictim must be a positive integer");
            const {
              seedVersion: LO = null
            } = OO;
            null === LO || Number.isInteger(LO) && LO > 0 || yO.push("seedVersion must be a positive integer");
            for (const zO in OO.counters) {
              (0, kO.lb)(zO) || yO.push(`counter ${zO} must match ${kO.f} and not be a prototype key`);
              const {
                kind: LO = "sum",
                mirrorsStat: nO,
                mirrorsMatch: dO,
                maxPerMinute: BO,
                counts: HO,
                skipsCreative: QO,
                showsMaxPerMinute: hO
              } = OO.counters[zO];
              QO && !EO && yO.push(`counter ${zO}: only the ${kO.ib} set's counters skip creative (achievementsPlugin)`), "derived" !== LO || EO && kO.D.includes(zO) || yO.push(`counter ${zO}: only the ${kO.ib} set has derived counters, named ${kO.D.join(", ")}`), void 0 === nO || !EO && "derived" !== LO && 0 !== nO.length || yO.push(`counter ${zO}: only a game set's stored counters mirror a stat`), void 0 === dO || !EO && "sum" === LO && "won" === dO === ("matchResults" === HO) || yO.push(`counter ${zO}: only a game set's "sum" counters mirror matches, and "won" exactly with counts "matchResults"`), (void 0 === BO ? EO && "sum" === LO : "sum" !== LO || !(Number.isInteger(BO) && BO > 0)) && yO.push(`counter ${zO}: the ${kO.ib} set's "sum" counters, and only "sum" ones, have a positive integer maxPerMinute`), hO && void 0 === BO && yO.push(`counter ${zO}: only a counter with a maxPerMinute shows it`), void 0 !== HO && "sum" !== LO && yO.push(`counter ${zO}: only a "sum" counter counts events`)
            }
            return yO
          }(OO),
          gO = null !== (EO = OO.reward) && void 0 !== EO ? EO : null,
          wO = gO && function(OO, yO) {
            return !yO && kO.s.includes(OO.currency) && kO.e.every((yO => {
              var EO;
              return LO(null === (EO = OO.byDifficulty) || void 0 === EO ? void 0 : EO[yO])
            }))
          }(gO, OO.scope === kO.ib) ? gO : null;
        null !== gO && null === wO && tO.push(`reward: only a game set pays one, in a known currency, an integer 1-${kO.o} for each difficulty`);
        const bO = dO(OO.retiresAt) ? OO.retiresAt : void 0,
          DO = {};
        for (const kO in OO.achievements) {
          const yO = zO(kO, OO.achievements[kO], VO, null !== gO);
          0 === yO.length && (DO[kO] = BO(OO.achievements[kO], bO)), tO.push(...yO)
        }
        if (tO.length > 0) {
          const yO = `Invalid achievement set "${OO.scope}":\n${tO.join("\n")}`;
          0, console.error(yO)
        }
        return {
          scope: OO.scope,
          games: OO.games,
          earnIn: null !== (HO = OO.earnIn) && void 0 !== HO ? HO : "publicLobbies",
          seedVersion: null !== (QO = OO.seedVersion) && void 0 !== QO ? QO : null,
          killsPerVictim: null !== (hO = OO.killsPerVictim) && void 0 !== hO ? hO : 3,
          reward: wO,
          launchedAt: OO.launchedAt,
          counters: VO,
          achievements: DO
        }
      }({
        scope: kO.ib,
        games: kO.A,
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
        set: HO
      }],
      hO = QO.map((OO => {
        let {
          set: yO
        } = OO;
        return yO.scope
      }));

    function VO(OO, yO) {
      var EO;
      let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      const LO = null === (EO = QO.find((yO => yO.set.scope === OO))) || void 0 === EO ? void 0 : EO.set;
      return void 0 !== LO && Object.hasOwn("achievement" === kO ? LO.achievements : LO.counters, yO)
    }
  },
  40977: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      f: () => gO,
      j: () => hO
    });
    var kO = EO(38300);
    const LO = !1,
      zO = 12e3,
      nO = 101,
      dO = kO.d,
      BO = (() => {
        const OO = (zO / 1e3) ** (1 / (nO - 2)),
          yO = 1e3 / dO,
          EO = [0, 0];
        for (let kO = 2; kO <= nO; kO++) EO.push(EO[kO - 1] + Math.round(yO * OO ** (kO - 2)) * dO);
        return EO
      })();

    function HO(OO) {
      return OO < nO ? BO[OO + 1] - BO[OO] : zO
    }

    function QO(OO) {
      return OO <= nO ? BO[Math.max(OO, 1)] : BO[nO] + (OO - nO) * zO
    }

    function hO(OO) {
      let yO;
      if (OO >= BO[nO]) yO = nO + Math.floor((OO - BO[nO]) / zO);
      else
        for (yO = 1; BO[yO + 1] <= OO;) yO++;
      return {
        level: yO,
        xpIntoLevel: OO - QO(yO),
        xpForNextLevel: HO(yO)
      }
    }
    const VO = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      tO = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function gO(OO) {
      return tO[function(OO) {
        var yO;
        return (null !== (yO = VO.findLast((yO => {
          let [, EO] = yO;
          return OO >= EO
        }))) && void 0 !== yO ? yO : VO[0])[0]
      }(OO)]
    }
  },
  40964: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      d: () => dO,
      e: () => VO,
      g: () => HO,
      h: () => tO
    });
    var kO = EO(118),
      LO = EO(4226),
      zO = EO(4230),
      nO = EO(4221);
    const dO = 3,
      BO = 64,
      HO = 20,
      QO = 64,
      hO = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function VO() {
      return {
        unlocks: (0, kO.k)(),
        claims: (0, kO.k)(),
        counters: (0, kO.k)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, kO.k)(),
        companions: (0, kO.k)(),
        announcedOutOfGame: [],
        schema: hO,
        unknownFields: (0, kO.k)()
      }
    }

    function tO(OO) {
      const yO = new Set(OO.filter((OO => {
          var yO;
          return "string" === typeof OO && (null === (yO = (0, LO.e)(OO)) || void 0 === yO ? void 0 : yO.scope) === zO.ib
        }))),
        EO = nO.g.filter((OO => yO.has(OO)));
      return [...new Set([...EO, ...yO])].slice(0, QO)
    }
  },
  40942: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      f: () => dO
    });
    var kO = EO(4226),
      LO = EO(4230),
      zO = EO(40950);
    class nO {
      constructor(OO) {
        this.sets = OO, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
        const yO = OO.filter((OO => OO.games === LO.A));
        if (1 !== yO.length) throw new Error(`Expected one global achievement set, got ${yO.length}`);
        this.globalSet = yO[0];
        for (const EO of OO) this.add(EO);
        for (const EO of this.setsByGame.values()) EO.sort(((OO, yO) => OO.games.length - yO.games.length))
      }
      add(OO) {
        if (this.setByScope.has(OO.scope) || (0, kO.d)(OO.scope)) throw new Error(`Achievement set scope ${OO.scope} is taken by another set or reads as a custom game's`);
        if (this.setByScope.set(OO.scope, OO), OO.games !== LO.A)
          for (const EO of OO.games) {
            var yO;
            const kO = null !== (yO = this.setsByGame.get(EO)) && void 0 !== yO ? yO : [];
            kO.push(OO), this.setsByGame.set(EO, kO)
          }
      }
      getAchievementSet(OO) {
        var yO;
        return null !== (yO = this.setByScope.get(OO)) && void 0 !== yO ? yO : null
      }
      getAchievementSetsForGame(OO) {
        var yO;
        return null !== (yO = this.setsByGame.get(OO)) && void 0 !== yO ? yO : []
      }
      getModeKey(OO) {
        var yO, EO;
        return null !== (yO = null === (EO = this.getAchievementSetsForGame(OO)[0]) || void 0 === EO ? void 0 : EO.scope) && void 0 !== yO ? yO : OO
      }
      getDefinition(OO) {
        const yO = (0, kO.e)(OO),
          EO = yO && this.getAchievementSet(yO.scope);
        return EO && Object.hasOwn(EO.achievements, yO.name) ? EO.achievements[yO.name] : null
      }
      getReward(OO) {
        const yO = (0, kO.e)(OO),
          EO = yO && this.getAchievementSet(yO.scope);
        return EO ? (0, LO.X)(EO, yO.name) : null
      }
      isClaimableIn(OO, yO) {
        var EO;
        if (null === this.getReward(OO)) return !0;
        const LO = null === (EO = (0, kO.e)(OO)) || void 0 === EO ? void 0 : EO.scope;
        return void 0 !== LO && yO.includes(LO)
      }
      getKnownKeys(OO) {
        return OO.filter((OO => null !== this.getDefinition(OO)))
      }
    }
    const dO = new nO(zO.e.map((OO => {
      let {
        set: yO
      } = OO;
      return yO
    })).sort(((OO, yO) => Number(yO.games === LO.A) - Number(OO.games === LO.A) || (OO.scope < yO.scope ? -1 : OO.scope > yO.scope ? 1 : 0))))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);