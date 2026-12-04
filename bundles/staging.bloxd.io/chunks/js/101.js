export const id = 101;
export const ids = [101];
export const modules = {
  6406: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      e: () => vs,
      h: () => ds,
      i: () => bs,
      l: () => os,
      p: () => Bs
    });
    var Ps = qs(1654),
      as = qs(6412);
    const Ys = "skyblock_hub";

    function bs() {
      var ss;
      const Ms = (0, Ps.e)();
      return Ms.gameNameWithVariation !== Ys || null === Ms.websocketUrl ? null : `${Ms.websocketUrl} ${null!==(ss=Ms.lobbyName)&&void 0!==ss?ss:""}`
    }
    const gs = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      vs = "other",
      Fs = new Map;
    let zs = null,
      Xs = new Map;

    function ds() {
      Fs.clear(), zs = null
    }

    function os(ss, Ms, qs, Ps) {
      var Ys, ds;
      const os = bs();
      if (null === os) return;
      os !== zs && (Fs.clear(), zs = os);
      const Bs = (0, as.k)(ss, {}),
        Os = "string" === typeof Bs.opts ? Bs.opts : null,
        is = "string" === typeof Bs.top ? Bs.top : null,
        Ds = JSON.stringify(null !== (Ys = Bs.around) && void 0 !== Ys ? Ys : null),
        ts = function(ss) {
          var Ms;
          const qs = null === (Ms = (0, as.k)(ss, null)) || void 0 === Ms ? void 0 : Ms.leaderboard;
          return "string" === typeof qs ? qs : ""
        }(Os),
        Gs = null !== (ds = gs.get(ts)) && void 0 !== ds ? ds : vs;
      let Zs = Xs.get(Gs);
      void 0 === Zs && (Zs = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Xs.set(Gs, Zs)), Zs.rasters++, Zs.pixels += Ms * qs, Zs.ms += Ps;
      const Us = Fs.get(ts);
      void 0 === Us ? Zs.first++ : Us.text === ss ? Zs.same++ : Us.top !== is ? Zs.top++ : Us.around !== Ds ? Zs.around++ : Zs.opts++, Fs.set(ts, {
        text: ss,
        top: is,
        around: Ds
      })
    }

    function Bs() {
      const ss = Xs;
      return Xs = new Map, ss
    }
  },
  38738: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    const Ps = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38740: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => es,
      h: () => Is,
      k: () => Ls
    });
    var Ps = qs(38838),
      as = qs(6406),
      Ys = qs(4321),
      bs = qs(38749),
      gs = qs(38755),
      vs = qs(38764);

    function Fs(ss, Ms, qs) {
      const Ps = "object" === typeof ss && null !== ss ? ss : {},
        as = function(ss, Ms, qs) {
          if (!Array.isArray(ss) || 0 === ss.length) return [];
          const Ps = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Ys of (0, vs.g)(ss, vs.b.DEFAULT_FONT_SIZE, qs)) {
            if ("text" !== Ys.kind) {
              Ps[Ps.length - 1].items.push({
                content: Ys,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Ys.text.length) continue;
            const ss = Ps[Ps.length - 1].items.reduce(((ss, Ms) => ss + ("text" === Ms.content.kind ? (0, gs.d)(Ms.content.text) : Ms.chars)), 0);
            (0, gs.h)(Ys.text, ss).forEach(((ss, Ms) => {
              Ms > 0 && Ps.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ss.length > 0 && Ps[Ps.length - 1].items.push({
                content: {
                  ...Ys,
                  text: ss
                },
                chars: ss.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let as = vs.b.VERTICAL_PADDING / 2;
          for (const Ys of Ps) {
            if (0 === Ys.items.length) continue;
            const {
              width: ss,
              height: Ps,
              sizes: bs
            } = (0, vs.c)(Ys.items.map((ss => ss.content)), Ms, qs);
            Ys.items.forEach(((ss, Ms) => {
              ss.size = bs[Ms]
            })), Ys.width = ss, Ys.height = Ps, Ys.y = as, as += Ps + vs.b.LINE_SPACING
          }
          return Ps
        }(Ps.content, Ms, qs);
      let Ys = 0,
        bs = vs.b.VERTICAL_PADDING,
        Fs = 0;
      for (const gs of as) {
        Ys = Math.max(Ys, gs.width + 2 * vs.b.HORIZONTAL_PADDING), bs += gs.height + vs.b.LINE_SPACING;
        for (const ss of gs.items) Fs += ss.chars
      }
      const zs = "string" === typeof Ps.backgroundColor ? Ps.backgroundColor : "#22283b";
      return {
        width: Ys,
        height: bs,
        chars: Fs,
        draw: (ss, Ms) => {
          const Ps = [];
          if (ss.fillStyle = zs, ss.fillRect(0, 0, Ys, bs), null === Ms)
            for (const Ys of as) Ys.items.length > 0 && (0, vs.r)(Ys.items.map((ss => ss.content)), 0, Ys.y, Ys.height, ss, qs, Ps);
          else {
            let Ys = 0;
            for (const bs of as)
              for (const as of bs.items) {
                if (Ys >= Ms) break;
                const gs = "text" === as.content.kind ? {
                  ...as.content,
                  text: as.content.text.substring(0, Ms - Ys)
                } : as.content;
                (0, vs.n)(gs, as.size.x, bs.y, bs.height, ss, qs, Ps, as.size.width), Ys += as.chars
              }
          }(0, vs.j)(Ps, ss)
        }
      }
    }
    var zs = qs(38774),
      Xs = qs(38832);
    const ds = 256,
      os = 1024,
      Bs = {
        width: 1,
        height: 7 / 8
      };
    var Os = qs(6412);
    const is = {
      leaderboard: ""
    };
    var Ds = qs(38841),
      ts = qs(38738);
    const Gs = 2048,
      Zs = 256,
      Us = 10,
      Qs = 4,
      Ws = 65536,
      Es = new TextDecoder;
    let cs = Ds.r,
      Ss = -1;
    const ps = new Map,
      Hs = new Map;
    let Ks = 0;
    const ns = new TextEncoder;

    function Is(ss, Ms) {
      const qs = ns.encode(JSON.stringify(Ms)),
        Ps = new Uint8Array(qs.length + 1);
      return Ps[0] = ss, Ps.set(qs, 1), Ps
    }
    const ks = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Qz: null,
        hideNameSeed: null
      },
      xs = [Is(ts.b.Nametag, ks), Is(ts.b.Nametag, {
        ...ks,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Is(ts.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Ps.e.map(((ss, Ms) => Is(ts.b.Board, {
        shared: {
          text: "Ag",
          textSize: Ms
        },
        w: 0,
        h: 0
      })))];

    function Ls(ss) {
      Ds.l.load().then((() => {
        if (ss()) return;
        const Ms = (0, bs.d)(1, 1, {
          willReadFrequently: !0
        });
        var qs;
        Ms && (qs = Ms.canvas, xs.map((ss => es(ss, qs))))
      }))
    }
    let Ts = Ds.w;

    function ls() {
      ps.clear(), Hs.clear()
    }

    function As(ss, Ms) {
      const qs = ss.get(Ms);
      return void 0 !== qs && (ss.delete(Ms), ss.set(Ms, qs)), qs
    }

    function fs(ss, Ms, qs) {
      ss.set(Ms, qs), ss.size > Zs && ss.delete(ss.keys().next().value)
    }

    function Rs(ss, Ms, qs) {
      if (ss === ts.b.Nametag) {
        let ss = As(ps, Ms);
        return void 0 === ss && (ss = (0, zs.d)(JSON.parse(Ms), qs, cs), fs(ps, Ms, ss)), ss
      }
      if (ss === ts.b.MultilineText) {
        var as;
        const ss = JSON.parse(Ms),
          Ps = JSON.stringify(null !== (as = ss.box) && void 0 !== as ? as : null),
          Ys = "number" === typeof ss.shown ? ss.shown : null;
        let bs = As(Hs, Ps);
        void 0 === bs && (bs = Fs(ss.box, qs, cs), fs(Hs, Ps, bs));
        const gs = null === Ys ? null : Math.min(Math.max(0, Math.floor(Ys)), bs.chars),
          vs = bs;
        return {
          width: vs.width,
          height: vs.height,
          draw: ss => {
            vs.draw(ss, gs)
          }
        }
      }
      if (ss === ts.b.Board) return function(ss, Ms) {
        var qs;
        if (!Ms.canSeePlayerWrittenText) return null;
        const {
          shared: as,
          w: Ys = 0,
          h: bs = 0
        } = ss, gs = !Ys;
        let vs;
        if (gs) {
          var Fs, zs;
          vs = null !== (Fs = null === as || void 0 === as || null === (zs = as.text) || void 0 === zs ? void 0 : zs.toString()) && void 0 !== Fs ? Fs : ""
        } else {
          if ("string" !== typeof(null === as || void 0 === as ? void 0 : as.text)) return null;
          vs = as.text
        }
        if ("" === vs.trim()) return null;
        const Os = null !== (qs = null === as || void 0 === as ? void 0 : as.textSize) && void 0 !== qs ? qs : 0,
          is = Ps.e[Os].ingameFontSize;
        let Ds = Bs,
          ts = ds;
        gs || (vs = (0, Ps.q)(vs, Os, Ys, bs), Ds = (0, Ps.C)(Ys, bs), ts = Math.min(ds, os / Math.max(Ds.width, Ds.height)));
        const Gs = Math.round(ts * Ds.width),
          Zs = Math.round(ts * Ds.height),
          Us = ts / ds;
        return {
          width: Gs,
          height: Zs,
          draw: ss => {
            Xs.c.fontSize = is * Us, Xs.c.fontWeight = "bold", Xs.c.font = "'Jetbrains Mono', monospace", Xs.c.drawText(ss, vs, 0, (-10 - 7 * Os) * Us, Gs, Zs)
          }
        }
      }(JSON.parse(Ms), cs);
      if (ss === ts.b.Leaderboard) return function(ss, Ms, qs) {
        var Ps;
        const as = (0, Os.k)(ss.opts, is),
          Ys = (0, Os.f)(as, qs),
          bs = {
            top: (0, Os.j)(as, (0, Os.l)(ss.top)),
            around: null !== (Ps = ss.around) && void 0 !== Ps ? Ps : null,
            showPlayerText: Ms.canSeePlayerWrittenText,
            localPlayerDbId: Ms.localPlayerDbId
          };
        return {
          width: Ys.pixelWidth,
          height: Ys.pixelHeight,
          draw: ss => {
            const {
              a: Ms,
              d: qs
            } = ss.getTransform();
            (0, Os.e)(ss, Math.round(Ys.pixelWidth * Ms), Math.round(Ys.pixelHeight * qs), Ys, as, bs)
          }
        }
      }(JSON.parse(Ms), cs, Gs);
      throw new Error(`unknown text plane kind ${ss}`)
    }

    function ys(ss, Ms) {
      Ks < Us && (Ks++, console.warn(`[bloxd-wasm-client] ${ss}`, Ms))
    }
    const Cs = 2 ** Math.floor(Math.log2(Gs));

    function es(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ss.length < 2) return [0, 0];
        const vs = (0, bs.c)(Ms);
        if (!vs) return [0, 0];
        const Fs = Ts();
        Fs !== Ss && (Ss = Fs, ls());
        const [zs] = ss, Xs = Es.decode(ss.subarray(1));
        zs !== ts.b.Board && zs !== ts.b.Leaderboard || (cs.boardDrawn(Xs, zs === ts.b.Leaderboard), cs.canSeePlayerWrittenText && cs.glyphsShown(Xs));
        const ds = zs === ts.b.Leaderboard && (0, Ys.r)("boards") ? performance.now() : null;
        let os;
        vs.save();
        try {
          os = Rs(zs, Xs, vs)
        } finally {
          vs.restore()
        }
        if (null === os || !(os.width > 0 && os.height > 0)) return [0, 0];
        const Bs = Math.min(1, Gs / os.width, Gs / os.height),
          Os = ss => Ps ? function(ss) {
            const Ms = 2 ** Math.ceil(Math.log2(ss));
            return Math.min(Cs, Ms - ss > ss - Ms / 2 ? Ms / 2 : Ms)
          }(ss) : Math.min(Gs, Math.ceil(ss * Bs)),
          [is, Ds] = [Os(os.width), Os(os.height)];
        ! function(ss, Ms, qs, Ps, as) {
          const Ys = Math.max(ss.width, qs),
            bs = Math.max(ss.height, Ps),
            gs = as || Ys * bs > Math.max(Qs * qs * Ps, Ws),
            [vs, Fs] = gs ? [qs, Ps] : [Ys, bs];
          vs === ss.width && Fs === ss.height ? Ms.clearRect(0, 0, vs, Fs) : (ss.width = vs, ss.height = Fs)
        }(Ms, vs, is, Ds, qs), vs.save();
        try {
          const [ss, Ms] = Ps ? [is / os.width, Ds / os.height] : [Bs, Bs];
          1 === ss && 1 === Ms || vs.scale(ss, Ms), os.draw(vs)
        } finally {
          vs.restore()
        }
        if (null !== ds) try {
          (0, as.l)(Xs, is, Ds, performance.now() - ds)
        } catch (gs) {
          ys("could not count a leaderboard raster", gs)
        }
        return [is, Ds]
      } catch (gs) {
        ys("could not raster a text plane", gs);
        try {
          Ms.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);