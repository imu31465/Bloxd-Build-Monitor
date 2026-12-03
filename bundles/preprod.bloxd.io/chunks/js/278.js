export const id = 278;
export const ids = [278];
export const modules = {
  39363: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI,
      i: () => MI
    });
    var WI = sI(39360);
    const QI = ".",
      TI = "#000000",
      eI = WI.e - 2;

    function gI(II, RI, sI) {
      const QI = (RI, sI) => RI >= 0 && RI < WI.e && sI >= 0 && sI < WI.e && II(RI * WI.e + sI);
      return QI(RI - 1, sI) || QI(RI + 1, sI) || QI(RI, sI - 1) || QI(RI, sI + 1)
    }

    function MI(II) {
      if (II.grid.length !== eI || II.grid.some((II => II.length !== eI))) throw new Error(`Item-style achievement icons are ${eI}\xd7${eI}`);
      const RI = [TI],
        sI = new Map;
      for (const WI in II.palette) {
        const QI = II.palette[WI].toLowerCase();
        if (QI === TI) throw new Error("Item art has no pure black fill; the outline is the only black");
        sI.set(WI, RI.length), RI.push(QI)
      }
      const MI = new Array(WI.e * WI.e).fill(-1);
      for (let TI = 0; TI < eI; TI++)
        for (let RI = 0; RI < eI; RI++) {
          const eI = II.grid[TI][RI];
          if (eI === QI) continue;
          const gI = sI.get(eI);
          if (void 0 === gI) throw new Error(`Palette has no colour for "${eI}"`);
          MI[(TI + 1) * WI.e + RI + 1] = gI
        }
      const OI = II => MI[II] > 0;
      let lI = "";
      for (let TI = 0; TI < WI.e; TI++)
        for (let II = 0; II < WI.e; II++) {
          const RI = MI[TI * WI.e + II];
          RI > 0 ? lI += RI.toString(36) : gI(OI, TI, II) ? lI += "0" : lI += QI
        }
      return {
        palette: RI,
        pixels: lI
      }
    }

    function OI(II) {
      const RI = [];
      for (const sI of II.pixels) RI.push(sI === QI ? null : II.palette[parseInt(sI, 36)]);
      return RI
    }
  },
  54245: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      globalAchievementIcons: () => zI
    });
    var WI = sI(39363);
    const QI = {
        light: "#eef1f4",
        mid: "#b9c2cc",
        dark: "#7a8594"
      },
      TI = {
        light: "#c4f6ff",
        mid: "#52d3ea",
        dark: "#2b7fb5"
      },
      eI = {
        light: "#fff3a6",
        mid: "#f2c230",
        dark: "#b47a16"
      };
    const gI = {
      g: "#6b4a2a",
      w: "#b07a45"
    };

    function MI(II) {
      return (0, WI.i)({
        palette: {
          L: II.light,
          M: II.mid,
          D: II.dark,
          b: "#3a3d41"
        },
        grid: ["LMLLML", "MDLLDM", "MDLLDM", ".DDDD.", "..DD..", ".bbbb."]
      })
    }

    function OI(II) {
      return (0, WI.i)({
        palette: {
          L: II.light,
          M: II.mid,
          D: II.dark,
          ...gI
        },
        grid: ["....LM", "...LMD", "g.LMD.", ".gMD..", ".wg...", "w..g.."]
      })
    }

    function lI(II) {
      return (0, WI.i)({
        palette: {
          L: II.light,
          M: II.mid,
          D: II.dark
        },
        grid: ["..LM..", "LLLMMD", ".LLMD.", ".LMMD.", "LM..MD", "......"]
      })
    }

    function AI(II) {
      return (0, WI.i)({
        palette: {
          L: II.light,
          M: II.mid,
          D: II.dark
        },
        grid: [".DDDD.", "DLLMLD", "DLLMLD", "DLLMMD", "DLLLLD", ".DDDD."]
      })
    }

    function cI(II) {
      return (0, WI.i)({
        palette: {
          L: II.light,
          M: II.mid,
          ...gI
        },
        grid: [".LLLL.", "....ML", "...g.M", "..w..M", ".g...M", "w....."]
      })
    }
    const zI = {
      welcome: (0, WI.i)({
        palette: {
          d: "#6b4a38",
          Y: "#ffe27a",
          D: "#a87a45",
          g: "#6fa53c"
        },
        grid: [".dddd.", ".dYYDd", ".dYYDd", ".dYYDd", ".dYYDd", "gggggg"]
      }),
      games_10: lI(QI),
      games_100: lI(TI),
      games_1000: lI(eI),
      play_hour: AI(QI),
      play_10_hours: AI(TI),
      first_win: MI(QI),
      wins_25: MI(TI),
      wins_250: MI(eI),
      try_again: (0, WI.i)({
        palette: {
          r: "#c9343a",
          R: "#ff6b70",
          p: "#f2d3a2",
          P: "#d9a86c"
        },
        grid: [".rr.rr", "rRrrRr", "rppPpr", ".pPpp.", "..rr..", "......"]
      }),
      blocks_placed_100: (0, WI.i)({
        palette: {
          G: "#6fa53c",
          g: "#4f7f2a",
          d: "#85624d",
          D: "#6b4a38"
        },
        grid: ["GgGGgG", "gGgGGg", "dgdgdg", "ddDddd", "dDdddD", "ddddDd"]
      }),
      blocks_placed_10000: (0, WI.i)({
        palette: {
          R: "#d0473a",
          r: "#971e1e",
          w: "#c9975d",
          d: "#7c5a37"
        },
        grid: ["..Rr..", ".RRrr.", "RRRrrr", ".wwww.", ".wdww.", ".wdww."]
      }),
      blocks_broken_100: cI(QI),
      blocks_broken_10000: cI(TI),
      items_crafted_50: (0, WI.i)({
        palette: {
          W: "#c9975d",
          w: "#a87a45",
          d: "#6b4a2a",
          s: "#8a8f94"
        },
        grid: ["WWWWWW", "WdWWdW", "wwwwww", "wswwsw", "wwwwww", "d....d"]
      }),
      first_player_kill: OI(QI),
      player_kills_500: (JI = eI, (0, WI.i)({
        palette: {
          L: JI.light,
          M: JI.mid,
          ...gI
        },
        grid: ["L....M", ".L..M.", "..LM..", "..ML..", ".w..w.", "g....g"]
      })),
      mob_kills_100: OI(TI),
      fish_10: (0, WI.i)({
        palette: {
          0: "#c4e6e5",
          1: "#5b91ad",
          2: "#6fa2b1",
          3: "#1e3c4c"
        },
        grid: ["....00", "..1220", ".2221.", "23211.", "2221..", ".21..."]
      }),
      chests_100: (0, WI.i)({
        palette: {
          W: "#d39a45",
          w: "#b77d2d",
          d: "#7f5418",
          y: "#ffd34c"
        },
        grid: ["WWWWWW", "wwwwww", "ddyydd", "wwyyww", "wwwwww", "dddddd"]
      }),
      jumps_1000: function(II) {
        return (0, WI.i)({
          palette: {
            L: II.light,
            M: II.mid,
            D: II.dark
          },
          grid: ["..LM..", ".LLMM.", "LLLMMD", "..LM..", "..LM..", "..LD.."]
        })
      }({
        light: "#a8f08a",
        mid: "#4fc24a",
        dark: "#2f8f3a"
      }),
      first_emote: (0, WI.i)({
        palette: {
          w: "#c9ced6",
          W: "#f5f7fa",
          k: "#3a3d41"
        },
        grid: [".wwww.", "wWWWWw", "WkWWkW", "WWkkWW", "wWWWWw", ".w...."]
      }),
      explorer: (0, WI.i)({
        palette: {
          b: "#7c5a37",
          w: "#f5f7fa",
          r: "#db3030",
          g: "#8a8f94"
        },
        grid: [".bbbb.", "bwwrwb", "bwwrwb", "bwgwwb", "bwgwwb", ".bbbb."]
      }),
      globetrotter: (0, WI.i)({
        palette: {
          b: "#3d8fe0",
          B: "#8cc8ff",
          g: "#5d9e3a"
        },
        grid: [".bbbb.", "bBbbgb", "ggbggb", "bggbbb", "bbbggb", ".bbbb."]
      }),
      logged_in: (0, WI.i)({
        palette: {
          s: QI.mid,
          Y: eI.mid,
          y: eI.light,
          d: eI.dark
        },
        grid: ["..ss..", ".s..s.", ".s....", "YYYYYY", "YyddyY", "YYYYYd"]
      }),
      mobile_app: (0, WI.i)({
        palette: {
          g: "#4a4f57",
          B: TI.light,
          b: TI.mid,
          w: QI.light
        },
        grid: [".gggg.", ".gBbg.", ".gbbg.", ".gbBg.", ".gbbg.", ".gwwg."]
      }),
      own_world: (0, WI.i)({
        palette: {
          G: "#6fa53c",
          g: "#4f7f2a",
          d: "#85624d",
          D: "#6b4a38"
        },
        grid: [".GGGG.", "GgGGgG", "dDddDd", "dddDdd", ".dDdd.", "..dd.."]
      }),
      party_game: (0, WI.i)({
        palette: {
          p: "#f2d3a2",
          a: "#db3030",
          A: "#971e1e",
          b: "#3d8fe0",
          B: "#2b5fa0"
        },
        grid: [".p..p.", "aaabbb", "aAabBb", "aAabBb", ".a..b.", ".a..b."]
      }),
      met_developer: (0, WI.i)({
        palette: {
          L: QI.light,
          M: QI.mid,
          D: QI.dark
        },
        grid: ["...L.L", "...LLL", "..LMD.", ".LMD..", "LMD...", "MD...."]
      }),
      defeat_founder: (0, WI.i)({
        palette: {
          L: eI.light,
          M: eI.mid,
          D: eI.dark,
          r: "#db3030"
        },
        grid: ["L.LL.L", "M.MM.M", "MMMMMM", "MMMMMM", "DDrrDD", "......"]
      }),
      create_party: (0, WI.i)({
        palette: {
          r: "#db3030",
          R: "#ff6b70",
          b: "#3d8fe0",
          B: "#8cc8ff",
          w: QI.light
        },
        grid: [".rr.bb", "rRrbBb", "rrrbbb", ".r..b.", "..ww..", "..w..."]
      }),
      add_friend: (0, WI.i)({
        palette: {
          p: "#f2d3a2",
          b: "#3d8fe0",
          B: "#2b5fa0",
          g: "#6fa53c"
        },
        grid: [".pp...", ".pp.g.", "bbbggg", "bBb.g.", "bBb...", "b.b..."]
      }),
      publish_game: (0, WI.i)({
        palette: {
          w: QI.light,
          W: QI.mid,
          b: TI.mid,
          r: "#db3030",
          o: "#efa30c"
        },
        grid: ["..ww..", ".wWWw.", ".wbbw.", ".wWWw.", "rwWWwr", "..oo.."]
      }),
      youtube_visit: (0, WI.i)({
        palette: {
          r: "#ff0033",
          R: "#b30024",
          w: "#f5f7fa"
        },
        grid: ["......", ".rrrr.", "rrwrrr", "rrwwrr", "rrwrrR", ".RRRR."]
      }),
      discord_visit: (0, WI.i)({
        palette: {
          b: "#5865f2",
          B: "#3c45a5",
          w: "#f5f7fa"
        },
        grid: ["......", ".bbbb.", "bbbbbb", "bwbbwb", "bbbbbB", ".B..B."]
      })
    };
    var JI
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);