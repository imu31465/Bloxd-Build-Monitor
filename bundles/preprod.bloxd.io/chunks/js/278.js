export const id = 278;
export const ids = [278];
export const modules = {
  39378: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es,
      f: () => rs
    });
    var fs = xs(39369);
    const Bs = ".",
      Gs = "#000000",
      Ys = fs.g - 2;

    function Xs(ss, ds, xs) {
      const Bs = (ds, xs) => ds >= 0 && ds < fs.g && xs >= 0 && xs < fs.g && ss(ds * fs.g + xs);
      return Bs(ds - 1, xs) || Bs(ds + 1, xs) || Bs(ds, xs - 1) || Bs(ds, xs + 1)
    }

    function rs(ss) {
      if (ss.grid.length !== Ys || ss.grid.some((ss => ss.length !== Ys))) throw new Error(`Item-style achievement icons are ${Ys}\xd7${Ys}`);
      const ds = [Gs],
        xs = new Map;
      for (const fs in ss.palette) {
        const Bs = ss.palette[fs].toLowerCase();
        if (Bs === Gs) throw new Error("Item art has no pure black fill; the outline is the only black");
        xs.set(fs, ds.length), ds.push(Bs)
      }
      const rs = new Array(fs.g * fs.g).fill(-1);
      for (let Gs = 0; Gs < Ys; Gs++)
        for (let ds = 0; ds < Ys; ds++) {
          const Ys = ss.grid[Gs][ds];
          if (Ys === Bs) continue;
          const Xs = xs.get(Ys);
          if (void 0 === Xs) throw new Error(`Palette has no colour for "${Ys}"`);
          rs[(Gs + 1) * fs.g + ds + 1] = Xs
        }
      const Es = ss => rs[ss] > 0;
      let qs = "";
      for (let Gs = 0; Gs < fs.g; Gs++)
        for (let ss = 0; ss < fs.g; ss++) {
          const ds = rs[Gs * fs.g + ss];
          ds > 0 ? qs += ds.toString(36) : Xs(Es, Gs, ss) ? qs += "0" : qs += Bs
        }
      return {
        palette: ds,
        pixels: qs
      }
    }

    function Es(ss) {
      const ds = [];
      for (const xs of ss.pixels) ds.push(xs === Bs ? null : ss.palette[parseInt(xs, 36)]);
      return ds
    }
  },
  54266: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      globalAchievementIcons: () => Rs
    });
    var fs = xs(39378);
    const Bs = {
        light: "#eef1f4",
        mid: "#b9c2cc",
        dark: "#7a8594"
      },
      Gs = {
        light: "#c4f6ff",
        mid: "#52d3ea",
        dark: "#2b7fb5"
      },
      Ys = {
        light: "#fff3a6",
        mid: "#f2c230",
        dark: "#b47a16"
      };
    const Xs = {
      g: "#6b4a2a",
      w: "#b07a45"
    };

    function rs(ss) {
      return (0, fs.f)({
        palette: {
          L: ss.light,
          M: ss.mid,
          D: ss.dark,
          b: "#3a3d41"
        },
        grid: ["LMLLML", "MDLLDM", "MDLLDM", ".DDDD.", "..DD..", ".bbbb."]
      })
    }

    function Es(ss) {
      return (0, fs.f)({
        palette: {
          L: ss.light,
          M: ss.mid,
          D: ss.dark,
          ...Xs
        },
        grid: ["....LM", "...LMD", "g.LMD.", ".gMD..", ".wg...", "w..g.."]
      })
    }

    function qs(ss) {
      return (0, fs.f)({
        palette: {
          L: ss.light,
          M: ss.mid,
          ...Xs
        },
        grid: ["L....M", ".L..M.", "..LM..", "..ML..", ".w..w.", "g....g"]
      })
    }
    const Ns = {
      light: "#f3c9a0",
      mid: "#cd7f32",
      dark: "#8a5222"
    };

    function Ks(ss) {
      return (0, fs.f)({
        palette: {
          L: ss.light,
          M: ss.mid,
          D: ss.dark
        },
        grid: ["..LM..", "LLLMMD", ".LLMD.", ".LMMD.", "LM..MD", "......"]
      })
    }

    function ws(ss) {
      return (0, fs.f)({
        palette: {
          L: ss.light,
          M: ss.mid,
          D: ss.dark
        },
        grid: [".DDDD.", "DLLMLD", "DLLMLD", "DLLMMD", "DLLLLD", ".DDDD."]
      })
    }

    function Ls(ss) {
      return (0, fs.f)({
        palette: {
          L: ss.light,
          M: ss.mid,
          D: ss.dark
        },
        grid: ["..LM..", ".LLMM.", "LLLMMD", "..LM..", "..LM..", "..LD.."]
      })
    }

    function Vs(ss) {
      return (0, fs.f)({
        palette: {
          L: ss.light,
          M: ss.mid,
          ...Xs
        },
        grid: [".LLLL.", "....ML", "...g.M", "..w..M", ".g...M", "w....."]
      })
    }
    const Fs = (0, fs.f)({
        palette: {
          r: "#c9343a",
          R: "#ff6b70",
          p: "#f2d3a2",
          P: "#d9a86c"
        },
        grid: [".rr.rr", "rRrrRr", "rppPpr", ".pPpp.", "..rr..", "......"]
      }),
      is = (0, fs.f)({
        palette: {
          R: "#d0473a",
          r: "#971e1e",
          w: "#c9975d",
          d: "#7c5a37"
        },
        grid: ["..Rr..", ".RRrr.", "RRRrrr", ".wwww.", ".wdww.", ".wdww."]
      }),
      Os = (0, fs.f)({
        palette: {
          W: "#c9975d",
          w: "#a87a45",
          d: "#6b4a2a",
          s: "#8a8f94"
        },
        grid: ["WWWWWW", "WdWWdW", "wwwwww", "wswwsw", "wwwwww", "d....d"]
      }),
      ps = (0, fs.f)({
        palette: {
          0: "#c4e6e5",
          1: "#5b91ad",
          2: "#6fa2b1",
          3: "#1e3c4c"
        },
        grid: ["....00", "..1220", ".2221.", "23211.", "2221..", ".21..."]
      }),
      us = (0, fs.f)({
        palette: {
          W: "#d39a45",
          w: "#b77d2d",
          d: "#7f5418",
          y: "#ffd34c"
        },
        grid: ["WWWWWW", "wwwwww", "ddyydd", "wwyyww", "wwwwww", "dddddd"]
      }),
      gs = (0, fs.f)({
        palette: {
          w: "#c9ced6",
          W: "#f5f7fa",
          k: "#3a3d41"
        },
        grid: [".wwww.", "wWWWWw", "WkWWkW", "WWkkWW", "wWWWWw", ".w...."]
      }),
      es = (0, fs.f)({
        palette: {
          b: "#7c5a37",
          w: "#f5f7fa",
          r: "#db3030",
          g: "#8a8f94"
        },
        grid: [".bbbb.", "bwwrwb", "bwwrwb", "bwgwwb", "bwgwwb", ".bbbb."]
      }),
      Rs = {
        welcome: (0, fs.f)({
          palette: {
            d: "#6b4a38",
            Y: "#ffe27a",
            D: "#a87a45",
            g: "#6fa53c"
          },
          grid: [".dddd.", ".dYYDd", ".dYYDd", ".dYYDd", ".dYYDd", "gggggg"]
        }),
        games_10: Ks(Bs),
        games_25: Ks(Ns),
        games_100: Ks(Gs),
        games_1000: Ks(Ys),
        play_hour: ws(Bs),
        play_3_hours: ws(Ns),
        play_10_hours: ws(Gs),
        first_win: rs(Bs),
        wins_25: rs(Gs),
        wins_250: rs(Ys),
        try_again: Fs,
        losses_100: Fs,
        losses_1000: Fs,
        blocks_placed_100: (0, fs.f)({
          palette: {
            G: "#6fa53c",
            g: "#4f7f2a",
            d: "#85624d",
            D: "#6b4a38"
          },
          grid: ["GgGGgG", "gGgGGg", "dgdgdg", "ddDddd", "dDdddD", "ddddDd"]
        }),
        blocks_placed_10000: is,
        blocks_placed_100000: is,
        blocks_broken_100: Vs(Bs),
        blocks_broken_10000: Vs(Gs),
        blocks_broken_100000: Vs(Ys),
        items_crafted_50: Os,
        items_crafted_1000: Os,
        items_crafted_10000: Os,
        first_player_kill: Es(Bs),
        player_kills_50: qs(Gs),
        player_kills_500: qs(Ys),
        mob_kills_10: Es(Bs),
        mob_kills_100: Es(Gs),
        mob_kills_1000: Es(Ys),
        fish_10: ps,
        fish_100: ps,
        fish_1000: ps,
        chests_10: us,
        chests_100: us,
        chests_1000: us,
        jumps_1000: Ls({
          light: "#a8f08a",
          mid: "#4fc24a",
          dark: "#2f8f3a"
        }),
        jumps_25000: Ls(Gs),
        jumps_250000: Ls(Ys),
        first_emote: gs,
        emotes_100: gs,
        modes_2: es,
        explorer: es,
        globetrotter: (0, fs.f)({
          palette: {
            b: "#3d8fe0",
            B: "#8cc8ff",
            g: "#5d9e3a"
          },
          grid: [".bbbb.", "bBbbgb", "ggbggb", "bggbbb", "bbbggb", ".bbbb."]
        }),
        logged_in: (0, fs.f)({
          palette: {
            s: Bs.mid,
            Y: Ys.mid,
            y: Ys.light,
            d: Ys.dark
          },
          grid: ["..ss..", ".s..s.", ".s....", "YYYYYY", "YyddyY", "YYYYYd"]
        }),
        mobile_app: (0, fs.f)({
          palette: {
            g: "#4a4f57",
            B: Gs.light,
            b: Gs.mid,
            w: Bs.light
          },
          grid: [".gggg.", ".gBbg.", ".gbbg.", ".gbBg.", ".gbbg.", ".gwwg."]
        }),
        own_world: (0, fs.f)({
          palette: {
            G: "#6fa53c",
            g: "#4f7f2a",
            d: "#85624d",
            D: "#6b4a38"
          },
          grid: [".GGGG.", "GgGGgG", "dDddDd", "dddDdd", ".dDdd.", "..dd.."]
        }),
        party_game: (0, fs.f)({
          palette: {
            p: "#f2d3a2",
            a: "#db3030",
            A: "#971e1e",
            b: "#3d8fe0",
            B: "#2b5fa0"
          },
          grid: [".p..p.", "aaabbb", "aAabBb", "aAabBb", ".a..b.", ".a..b."]
        }),
        met_developer: (0, fs.f)({
          palette: {
            L: Bs.light,
            M: Bs.mid,
            D: Bs.dark
          },
          grid: ["...L.L", "...LLL", "..LMD.", ".LMD..", "LMD...", "MD...."]
        }),
        defeat_founder: (0, fs.f)({
          palette: {
            L: Ys.light,
            M: Ys.mid,
            D: Ys.dark,
            r: "#db3030"
          },
          grid: ["L.LL.L", "M.MM.M", "MMMMMM", "MMMMMM", "DDrrDD", "......"]
        }),
        defeat_slushie: (0, fs.f)({
          palette: {
            r: "#db3030",
            B: Gs.light,
            b: Gs.mid,
            w: Bs.light,
            W: Bs.mid
          },
          grid: ["....r.", "..BBr.", ".BbbBB", "wbbbbw", ".wbbw.", ".WwwW."]
        }),
        create_party: (0, fs.f)({
          palette: {
            r: "#db3030",
            R: "#ff6b70",
            b: "#3d8fe0",
            B: "#8cc8ff",
            w: Bs.light
          },
          grid: [".rr.bb", "rRrbBb", "rrrbbb", ".r..b.", "..ww..", "..w..."]
        }),
        add_friend: (0, fs.f)({
          palette: {
            p: "#f2d3a2",
            b: "#3d8fe0",
            B: "#2b5fa0",
            g: "#6fa53c"
          },
          grid: [".pp...", ".pp.g.", "bbbggg", "bBb.g.", "bBb...", "b.b..."]
        }),
        publish_game: (0, fs.f)({
          palette: {
            w: Bs.light,
            W: Bs.mid,
            b: Gs.mid,
            r: "#db3030",
            o: "#efa30c"
          },
          grid: ["..ww..", ".wWWw.", ".wbbw.", ".wWWw.", "rwWWwr", "..oo.."]
        }),
        youtube_visit: (0, fs.f)({
          palette: {
            r: "#ff0033",
            R: "#b30024",
            w: "#f5f7fa"
          },
          grid: ["......", ".rrrr.", "rrwrrr", "rrwwrr", "rrwrrR", ".RRRR."]
        }),
        discord_visit: (0, fs.f)({
          palette: {
            b: "#5865f2",
            B: "#3c45a5",
            w: "#f5f7fa"
          },
          grid: ["......", ".bbbb.", "bbbbbb", "bwbbwb", "bbbbbB", ".B..B."]
        })
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);