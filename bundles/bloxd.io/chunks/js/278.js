export const id = 278;
export const ids = [278];
export const modules = {
  39548: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU,
      e: () => NU
    });
    var tU = FU(39540);
    const aU = ".",
      gU = "#000000",
      pU = tU.g - 2;

    function nU(UU, uU, FU) {
      const aU = (uU, FU) => uU >= 0 && uU < tU.g && FU >= 0 && FU < tU.g && UU(uU * tU.g + FU);
      return aU(uU - 1, FU) || aU(uU + 1, FU) || aU(uU, FU - 1) || aU(uU, FU + 1)
    }

    function NU(UU) {
      if (UU.grid.length !== pU || UU.grid.some((UU => UU.length !== pU))) throw new Error(`Item-style achievement icons are ${pU}\xd7${pU}`);
      const uU = [gU],
        FU = new Map;
      for (const tU in UU.palette) {
        const aU = UU.palette[tU].toLowerCase();
        if (aU === gU) throw new Error("Item art has no pure black fill; the outline is the only black");
        FU.set(tU, uU.length), uU.push(aU)
      }
      const NU = new Array(tU.g * tU.g).fill(-1);
      for (let gU = 0; gU < pU; gU++)
        for (let uU = 0; uU < pU; uU++) {
          const pU = UU.grid[gU][uU];
          if (pU === aU) continue;
          const nU = FU.get(pU);
          if (void 0 === nU) throw new Error(`Palette has no colour for "${pU}"`);
          NU[(gU + 1) * tU.g + uU + 1] = nU
        }
      const dU = UU => NU[UU] > 0;
      let AU = "";
      for (let gU = 0; gU < tU.g; gU++)
        for (let UU = 0; UU < tU.g; UU++) {
          const uU = NU[gU * tU.g + UU];
          uU > 0 ? AU += uU.toString(36) : nU(dU, gU, UU) ? AU += "0" : AU += aU
        }
      return {
        palette: uU,
        pixels: AU
      }
    }

    function dU(UU) {
      const uU = [];
      for (const FU of UU.pixels) uU.push(FU === aU ? null : UU.palette[parseInt(FU, 36)]);
      return uU
    }
  },
  54473: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      globalAchievementIcons: () => KU
    });
    var tU = FU(39548);
    const aU = {
        light: "#eef1f4",
        mid: "#b9c2cc",
        dark: "#7a8594"
      },
      gU = {
        light: "#c4f6ff",
        mid: "#52d3ea",
        dark: "#2b7fb5"
      },
      pU = {
        light: "#fff3a6",
        mid: "#f2c230",
        dark: "#b47a16"
      };
    const nU = {
      g: "#6b4a2a",
      w: "#b07a45"
    };

    function NU(UU) {
      return (0, tU.e)({
        palette: {
          L: UU.light,
          M: UU.mid,
          D: UU.dark,
          b: "#3a3d41"
        },
        grid: ["LMLLML", "MDLLDM", "MDLLDM", ".DDDD.", "..DD..", ".bbbb."]
      })
    }

    function dU(UU) {
      return (0, tU.e)({
        palette: {
          L: UU.light,
          M: UU.mid,
          D: UU.dark,
          ...nU
        },
        grid: ["....LM", "...LMD", "g.LMD.", ".gMD..", ".wg...", "w..g.."]
      })
    }

    function AU(UU) {
      return (0, tU.e)({
        palette: {
          L: UU.light,
          M: UU.mid,
          D: UU.dark
        },
        grid: ["..LM..", "LLLMMD", ".LLMD.", ".LMMD.", "LM..MD", "......"]
      })
    }

    function oU(UU) {
      return (0, tU.e)({
        palette: {
          L: UU.light,
          M: UU.mid,
          D: UU.dark
        },
        grid: [".DDDD.", "DLLMLD", "DLLMLD", "DLLMMD", "DLLLLD", ".DDDD."]
      })
    }

    function WU(UU) {
      return (0, tU.e)({
        palette: {
          L: UU.light,
          M: UU.mid,
          ...nU
        },
        grid: [".LLLL.", "....ML", "...g.M", "..w..M", ".g...M", "w....."]
      })
    }
    const KU = {
      welcome: (0, tU.e)({
        palette: {
          d: "#6b4a38",
          Y: "#ffe27a",
          D: "#a87a45",
          g: "#6fa53c"
        },
        grid: [".dddd.", ".dYYDd", ".dYYDd", ".dYYDd", ".dYYDd", "gggggg"]
      }),
      games_10: AU(aU),
      games_100: AU(gU),
      games_1000: AU(pU),
      play_hour: oU(aU),
      play_10_hours: oU(gU),
      first_win: NU(aU),
      wins_25: NU(gU),
      wins_250: NU(pU),
      try_again: (0, tU.e)({
        palette: {
          r: "#c9343a",
          R: "#ff6b70",
          p: "#f2d3a2",
          P: "#d9a86c"
        },
        grid: [".rr.rr", "rRrrRr", "rppPpr", ".pPpp.", "..rr..", "......"]
      }),
      blocks_placed_100: (0, tU.e)({
        palette: {
          G: "#6fa53c",
          g: "#4f7f2a",
          d: "#85624d",
          D: "#6b4a38"
        },
        grid: ["GgGGgG", "gGgGGg", "dgdgdg", "ddDddd", "dDdddD", "ddddDd"]
      }),
      blocks_placed_10000: (0, tU.e)({
        palette: {
          R: "#d0473a",
          r: "#971e1e",
          w: "#c9975d",
          d: "#7c5a37"
        },
        grid: ["..Rr..", ".RRrr.", "RRRrrr", ".wwww.", ".wdww.", ".wdww."]
      }),
      blocks_broken_100: WU(aU),
      blocks_broken_10000: WU(gU),
      items_crafted_50: (0, tU.e)({
        palette: {
          W: "#c9975d",
          w: "#a87a45",
          d: "#6b4a2a",
          s: "#8a8f94"
        },
        grid: ["WWWWWW", "WdWWdW", "wwwwww", "wswwsw", "wwwwww", "d....d"]
      }),
      first_player_kill: dU(aU),
      player_kills_500: (xU = pU, (0, tU.e)({
        palette: {
          L: xU.light,
          M: xU.mid,
          ...nU
        },
        grid: ["L....M", ".L..M.", "..LM..", "..ML..", ".w..w.", "g....g"]
      })),
      mob_kills_100: dU(gU),
      fish_10: (0, tU.e)({
        palette: {
          0: "#c4e6e5",
          1: "#5b91ad",
          2: "#6fa2b1",
          3: "#1e3c4c"
        },
        grid: ["....00", "..1220", ".2221.", "23211.", "2221..", ".21..."]
      }),
      chests_100: (0, tU.e)({
        palette: {
          W: "#d39a45",
          w: "#b77d2d",
          d: "#7f5418",
          y: "#ffd34c"
        },
        grid: ["WWWWWW", "wwwwww", "ddyydd", "wwyyww", "wwwwww", "dddddd"]
      }),
      jumps_1000: function(UU) {
        return (0, tU.e)({
          palette: {
            L: UU.light,
            M: UU.mid,
            D: UU.dark
          },
          grid: ["..LM..", ".LLMM.", "LLLMMD", "..LM..", "..LM..", "..LD.."]
        })
      }({
        light: "#a8f08a",
        mid: "#4fc24a",
        dark: "#2f8f3a"
      }),
      first_emote: (0, tU.e)({
        palette: {
          w: "#c9ced6",
          W: "#f5f7fa",
          k: "#3a3d41"
        },
        grid: [".wwww.", "wWWWWw", "WkWWkW", "WWkkWW", "wWWWWw", ".w...."]
      }),
      explorer: (0, tU.e)({
        palette: {
          b: "#7c5a37",
          w: "#f5f7fa",
          r: "#db3030",
          g: "#8a8f94"
        },
        grid: [".bbbb.", "bwwrwb", "bwwrwb", "bwgwwb", "bwgwwb", ".bbbb."]
      }),
      globetrotter: (0, tU.e)({
        palette: {
          b: "#3d8fe0",
          B: "#8cc8ff",
          g: "#5d9e3a"
        },
        grid: [".bbbb.", "bBbbgb", "ggbggb", "bggbbb", "bbbggb", ".bbbb."]
      }),
      logged_in: (0, tU.e)({
        palette: {
          s: aU.mid,
          Y: pU.mid,
          y: pU.light,
          d: pU.dark
        },
        grid: ["..ss..", ".s..s.", ".s....", "YYYYYY", "YyddyY", "YYYYYd"]
      }),
      mobile_app: (0, tU.e)({
        palette: {
          g: "#4a4f57",
          B: gU.light,
          b: gU.mid,
          w: aU.light
        },
        grid: [".gggg.", ".gBbg.", ".gbbg.", ".gbBg.", ".gbbg.", ".gwwg."]
      }),
      own_world: (0, tU.e)({
        palette: {
          G: "#6fa53c",
          g: "#4f7f2a",
          d: "#85624d",
          D: "#6b4a38"
        },
        grid: [".GGGG.", "GgGGgG", "dDddDd", "dddDdd", ".dDdd.", "..dd.."]
      }),
      party_game: (0, tU.e)({
        palette: {
          p: "#f2d3a2",
          a: "#db3030",
          A: "#971e1e",
          b: "#3d8fe0",
          B: "#2b5fa0"
        },
        grid: [".p..p.", "aaabbb", "aAabBb", "aAabBb", ".a..b.", ".a..b."]
      }),
      met_developer: (0, tU.e)({
        palette: {
          L: aU.light,
          M: aU.mid,
          D: aU.dark
        },
        grid: ["...L.L", "...LLL", "..LMD.", ".LMD..", "LMD...", "MD...."]
      }),
      defeat_founder: (0, tU.e)({
        palette: {
          L: pU.light,
          M: pU.mid,
          D: pU.dark,
          r: "#db3030"
        },
        grid: ["L.LL.L", "M.MM.M", "MMMMMM", "MMMMMM", "DDrrDD", "......"]
      }),
      create_party: (0, tU.e)({
        palette: {
          r: "#db3030",
          R: "#ff6b70",
          b: "#3d8fe0",
          B: "#8cc8ff",
          w: aU.light
        },
        grid: [".rr.bb", "rRrbBb", "rrrbbb", ".r..b.", "..ww..", "..w..."]
      }),
      add_friend: (0, tU.e)({
        palette: {
          p: "#f2d3a2",
          b: "#3d8fe0",
          B: "#2b5fa0",
          g: "#6fa53c"
        },
        grid: [".pp...", ".pp.g.", "bbbggg", "bBb.g.", "bBb...", "b.b..."]
      }),
      publish_game: (0, tU.e)({
        palette: {
          w: aU.light,
          W: aU.mid,
          b: gU.mid,
          r: "#db3030",
          o: "#efa30c"
        },
        grid: ["..ww..", ".wWWw.", ".wbbw.", ".wWWw.", "rwWWwr", "..oo.."]
      }),
      youtube_visit: (0, tU.e)({
        palette: {
          r: "#ff0033",
          R: "#b30024",
          w: "#f5f7fa"
        },
        grid: ["......", ".rrrr.", "rrwrrr", "rrwwrr", "rrwrrR", ".RRRR."]
      }),
      discord_visit: (0, tU.e)({
        palette: {
          b: "#5865f2",
          B: "#3c45a5",
          w: "#f5f7fa"
        },
        grid: ["......", ".bbbb.", "bbbbbb", "bwbbwb", "bbbbbB", ".B..B."]
      })
    };
    var xU
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);