export const id = 101;
export const ids = [101];
export const modules = {
  6495: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => rs,
      e: () => Ks,
      g: () => Ys,
      k: () => ws,
      o: () => Ls
    });
    var fs = xs(1621),
      Bs = xs(6498);
    const Gs = "skyblock_hub";

    function Ys() {
      var ss;
      const ds = (0, fs.d)();
      return ds.gameNameWithVariation !== Gs || null === ds.websocketUrl ? null : `${ds.websocketUrl} ${null!==(ss=ds.lobbyName)&&void 0!==ss?ss:""}`
    }
    const Xs = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      rs = "other",
      Es = new Map;
    let qs = null,
      Ns = new Map;

    function Ks() {
      Es.clear(), qs = null
    }

    function ws(ss, ds, xs, fs) {
      var Gs, Ks;
      const ws = Ys();
      if (null === ws) return;
      ws !== qs && (Es.clear(), qs = ws);
      const Ls = (0, Bs.k)(ss, {}),
        Vs = "string" === typeof Ls.opts ? Ls.opts : null,
        Fs = "string" === typeof Ls.top ? Ls.top : null,
        is = JSON.stringify(null !== (Gs = Ls.around) && void 0 !== Gs ? Gs : null),
        Os = function(ss) {
          var ds;
          const xs = null === (ds = (0, Bs.k)(ss, null)) || void 0 === ds ? void 0 : ds.leaderboard;
          return "string" === typeof xs ? xs : ""
        }(Vs),
        ps = null !== (Ks = Xs.get(Os)) && void 0 !== Ks ? Ks : rs;
      let us = Ns.get(ps);
      void 0 === us && (us = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Ns.set(ps, us)), us.rasters++, us.pixels += ds * xs, us.ms += fs;
      const gs = Es.get(Os);
      void 0 === gs ? us.first++ : gs.text === ss ? us.same++ : gs.top !== Fs ? us.top++ : gs.around !== is ? us.around++ : us.opts++, Es.set(Os, {
        text: ss,
        top: Fs,
        around: is
      })
    }

    function Ls() {
      const ss = Ns;
      return Ns = new Map, ss
    }
  },
  38950: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    const fs = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38952: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Qs,
      f: () => Ts,
      g: () => Cs
    });
    var fs = xs(39055),
      Bs = xs(6495),
      Gs = xs(4348),
      Ys = xs(38959),
      Xs = xs(38963),
      rs = xs(38971);

    function Es(ss, ds, xs) {
      const fs = "object" === typeof ss && null !== ss ? ss : {},
        Bs = function(ss, ds, xs) {
          if (!Array.isArray(ss) || 0 === ss.length) return [];
          const fs = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Gs of (0, rs.l)(ss, rs.d.DEFAULT_FONT_SIZE, xs)) {
            if ("text" !== Gs.kind) {
              fs[fs.length - 1].items.push({
                content: Gs,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Gs.text.length) continue;
            const ss = fs[fs.length - 1].items.reduce(((ss, ds) => ss + ("text" === ds.content.kind ? (0, Xs.d)(ds.content.text) : ds.chars)), 0);
            (0, Xs.e)(Gs.text, ss).forEach(((ss, ds) => {
              ds > 0 && fs.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ss.length > 0 && fs[fs.length - 1].items.push({
                content: {
                  ...Gs,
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
          let Bs = rs.d.VERTICAL_PADDING / 2;
          for (const Gs of fs) {
            if (0 === Gs.items.length) continue;
            const {
              width: ss,
              height: fs,
              sizes: Ys
            } = (0, rs.h)(Gs.items.map((ss => ss.content)), ds, xs);
            Gs.items.forEach(((ss, ds) => {
              ss.size = Ys[ds]
            })), Gs.width = ss, Gs.height = fs, Gs.y = Bs, Bs += fs + rs.d.LINE_SPACING
          }
          return fs
        }(fs.content, ds, xs);
      let Gs = 0,
        Ys = rs.d.VERTICAL_PADDING,
        Es = 0;
      for (const Xs of Bs) {
        Gs = Math.max(Gs, Xs.width + 2 * rs.d.HORIZONTAL_PADDING), Ys += Xs.height + rs.d.LINE_SPACING;
        for (const ss of Xs.items) Es += ss.chars
      }
      const qs = "string" === typeof fs.backgroundColor ? fs.backgroundColor : "#22283b";
      return {
        width: Gs,
        height: Ys,
        chars: Es,
        draw: (ss, ds) => {
          const fs = [];
          if (ss.fillStyle = qs, ss.fillRect(0, 0, Gs, Ys), null === ds)
            for (const Gs of Bs) Gs.items.length > 0 && (0, rs.t)(Gs.items.map((ss => ss.content)), 0, Gs.y, Gs.height, ss, xs, fs);
          else {
            let Gs = 0;
            for (const Ys of Bs)
              for (const Bs of Ys.items) {
                if (Gs >= ds) break;
                const Xs = "text" === Bs.content.kind ? {
                  ...Bs.content,
                  text: Bs.content.text.substring(0, ds - Gs)
                } : Bs.content;
                (0, rs.r)(Xs, Bs.size.x, Ys.y, Ys.height, ss, xs, fs, Bs.size.width), Gs += Bs.chars
              }
          }(0, rs.o)(fs, ss)
        }
      }
    }
    var qs = xs(38987),
      Ns = xs(39051);
    const Ks = 256,
      ws = 1024,
      Ls = {
        width: 1,
        height: 7 / 8
      };
    var Vs = xs(6498);
    const Fs = {
      leaderboard: ""
    };
    var is = xs(39059),
      Os = xs(38950);
    const ps = 2048,
      us = 256,
      gs = 10,
      es = 4,
      Rs = 65536,
      Ss = new TextDecoder;
    let bs = is.p,
      Ws = -1;
    const cs = new Map,
      Hs = new Map;
    let vs = 0;
    const Us = new TextEncoder;

    function Ts(ss, ds) {
      const xs = Us.encode(JSON.stringify(ds)),
        fs = new Uint8Array(xs.length + 1);
      return fs[0] = ss, fs.set(xs, 1), fs
    }
    const ys = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        FX: null,
        hideNameSeed: null
      },
      Zs = [Ts(Os.c.Nametag, ys), Ts(Os.c.Nametag, {
        ...ys,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Ts(Os.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...fs.c.map(((ss, ds) => Ts(Os.c.Board, {
        shared: {
          text: "Ag",
          textSize: ds
        },
        w: 0,
        h: 0
      })))];

    function Cs(ss) {
      is.h.load().then((() => {
        if (ss()) return;
        const ds = (0, Ys.f)(1, 1, {
          willReadFrequently: !0
        });
        var xs;
        ds && (xs = ds.canvas, Zs.map((ss => Qs(ss, xs))))
      }))
    }
    let As = is.u;

    function zs() {
      cs.clear(), Hs.clear()
    }

    function as(ss, ds) {
      const xs = ss.get(ds);
      return void 0 !== xs && (ss.delete(ds), ss.set(ds, xs)), xs
    }

    function ls(ss, ds, xs) {
      ss.set(ds, xs), ss.size > us && ss.delete(ss.keys().next().value)
    }

    function os(ss, ds, xs) {
      if (ss === Os.c.Nametag) {
        let ss = as(cs, ds);
        return void 0 === ss && (ss = (0, qs.d)(JSON.parse(ds), xs, bs), ls(cs, ds, ss)), ss
      }
      if (ss === Os.c.MultilineText) {
        var Bs;
        const ss = JSON.parse(ds),
          fs = JSON.stringify(null !== (Bs = ss.box) && void 0 !== Bs ? Bs : null),
          Gs = "number" === typeof ss.shown ? ss.shown : null;
        let Ys = as(Hs, fs);
        void 0 === Ys && (Ys = Es(ss.box, xs, bs), ls(Hs, fs, Ys));
        const Xs = null === Gs ? null : Math.min(Math.max(0, Math.floor(Gs)), Ys.chars),
          rs = Ys;
        return {
          width: rs.width,
          height: rs.height,
          draw: ss => {
            rs.draw(ss, Xs)
          }
        }
      }
      if (ss === Os.c.Board) return function(ss, ds) {
        var xs;
        if (!ds.canSeePlayerWrittenText) return null;
        const {
          shared: Bs,
          w: Gs = 0,
          h: Ys = 0
        } = ss, Xs = !Gs;
        let rs;
        if (Xs) {
          var Es, qs;
          rs = null !== (Es = null === Bs || void 0 === Bs || null === (qs = Bs.text) || void 0 === qs ? void 0 : qs.toString()) && void 0 !== Es ? Es : ""
        } else {
          if ("string" !== typeof(null === Bs || void 0 === Bs ? void 0 : Bs.text)) return null;
          rs = Bs.text
        }
        if ("" === rs.trim()) return null;
        const Vs = null !== (xs = null === Bs || void 0 === Bs ? void 0 : Bs.textSize) && void 0 !== xs ? xs : 0,
          Fs = fs.c[Vs].ingameFontSize;
        let is = Ls,
          Os = Ks;
        Xs || (rs = (0, fs.o)(rs, Vs, Gs, Ys), is = (0, fs.w)(Gs, Ys), Os = Math.min(Ks, ws / Math.max(is.width, is.height)));
        const ps = Math.round(Os * is.width),
          us = Math.round(Os * is.height),
          gs = Os / Ks;
        return {
          width: ps,
          height: us,
          draw: ss => {
            Ns.d.fontSize = Fs * gs, Ns.d.fontWeight = "bold", Ns.d.font = "'Jetbrains Mono', monospace", Ns.d.drawText(ss, rs, 0, (-10 - 7 * Vs) * gs, ps, us)
          }
        }
      }(JSON.parse(ds), bs);
      if (ss === Os.c.Leaderboard) return function(ss, ds, xs) {
        var fs;
        const Bs = (0, Vs.k)(ss.opts, Fs),
          Gs = (0, Vs.f)(Bs, xs),
          Ys = {
            top: (0, Vs.j)(Bs, (0, Vs.m)(ss.top)),
            around: null !== (fs = ss.around) && void 0 !== fs ? fs : null,
            showPlayerText: ds.canSeePlayerWrittenText,
            localPlayerDbId: ds.localPlayerDbId
          };
        return {
          width: Gs.pixelWidth,
          height: Gs.pixelHeight,
          draw: ss => {
            const {
              a: ds,
              d: xs
            } = ss.getTransform();
            (0, Vs.e)(ss, Math.round(Gs.pixelWidth * ds), Math.round(Gs.pixelHeight * xs), Gs, Bs, Ys)
          }
        }
      }(JSON.parse(ds), bs, ps);
      throw new Error(`unknown text plane kind ${ss}`)
    }

    function ms(ss, ds) {
      vs < gs && (vs++, console.warn(`[bloxd-wasm-client] ${ss}`, ds))
    }
    const Is = 2 ** Math.floor(Math.log2(ps));

    function Qs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ss.length < 2) return [0, 0];
        const rs = (0, Ys.b)(ds);
        if (!rs) return [0, 0];
        const Es = As();
        Es !== Ws && (Ws = Es, zs());
        const [qs] = ss, Ns = Ss.decode(ss.subarray(1));
        qs !== Os.c.Board && qs !== Os.c.Leaderboard || (bs.boardDrawn(Ns, qs === Os.c.Leaderboard), bs.canSeePlayerWrittenText && bs.glyphsShown(Ns));
        const Ks = qs === Os.c.Leaderboard && (0, Gs.p)("boards") ? performance.now() : null;
        let ws;
        rs.save();
        try {
          ws = os(qs, Ns, rs)
        } finally {
          rs.restore()
        }
        if (null === ws || !(ws.width > 0 && ws.height > 0)) return [0, 0];
        const Ls = Math.min(1, ps / ws.width, ps / ws.height),
          Vs = ss => fs ? function(ss) {
            const ds = 2 ** Math.ceil(Math.log2(ss));
            return Math.min(Is, ds - ss > ss - ds / 2 ? ds / 2 : ds)
          }(ss) : Math.min(ps, Math.ceil(ss * Ls)),
          [Fs, is] = [Vs(ws.width), Vs(ws.height)];
        ! function(ss, ds, xs, fs, Bs) {
          const Gs = Math.max(ss.width, xs),
            Ys = Math.max(ss.height, fs),
            Xs = Bs || Gs * Ys > Math.max(es * xs * fs, Rs),
            [rs, Es] = Xs ? [xs, fs] : [Gs, Ys];
          rs === ss.width && Es === ss.height ? ds.clearRect(0, 0, rs, Es) : (ss.width = rs, ss.height = Es)
        }(ds, rs, Fs, is, xs), rs.save();
        try {
          const [ss, ds] = fs ? [Fs / ws.width, is / ws.height] : [Ls, Ls];
          1 === ss && 1 === ds || rs.scale(ss, ds), ws.draw(rs)
        } finally {
          rs.restore()
        }
        if (null !== Ks) try {
          (0, Bs.k)(Ns, Fs, is, performance.now() - Ks)
        } catch (Xs) {
          ms("could not count a leaderboard raster", Xs)
        }
        return [Fs, is]
      } catch (Xs) {
        ms("could not raster a text plane", Xs);
        try {
          ds.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);