export const id = 101;
export const ids = [101];
export const modules = {
  6550: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      h: () => zs,
      k: () => Ds,
      l: () => Ps,
      o: () => qs,
      r: () => fs
    });
    var ks = ts(1619),
      os = ts(6558);
    const Es = "skyblock_hub";

    function Ps() {
      var ss;
      const Cs = (0, ks.b)();
      return Cs.gameNameWithVariation !== Es || null === Cs.websocketUrl ? null : `${Cs.websocketUrl} ${null!==(ss=Cs.lobbyName)&&void 0!==ss?ss:""}`
    }
    const Os = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      zs = "other",
      hs = new Map;
    let ps = null,
      xs = new Map;

    function Ds() {
      hs.clear(), ps = null
    }

    function qs(ss, Cs, ts, ks) {
      var Es, Ds;
      const qs = Ps();
      if (null === qs) return;
      qs !== ps && (hs.clear(), ps = qs);
      const fs = (0, os.j)(ss, {}),
        Hs = "string" === typeof fs.opts ? fs.opts : null,
        Ts = "string" === typeof fs.top ? fs.top : null,
        Ms = JSON.stringify(null !== (Es = fs.around) && void 0 !== Es ? Es : null),
        ws = function(ss) {
          var Cs;
          const ts = null === (Cs = (0, os.j)(ss, null)) || void 0 === Cs ? void 0 : Cs.leaderboard;
          return "string" === typeof ts ? ts : ""
        }(Hs),
        Xs = null !== (Ds = Os.get(ws)) && void 0 !== Ds ? Ds : zs;
      let As = xs.get(Xs);
      void 0 === As && (As = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, xs.set(Xs, As)), As.rasters++, As.pixels += Cs * ts, As.ms += ks;
      const Ss = hs.get(ws);
      void 0 === Ss ? As.first++ : Ss.text === ss ? As.same++ : Ss.top !== Ts ? As.top++ : Ss.around !== Ms ? As.around++ : As.opts++, hs.set(ws, {
        text: ss,
        top: Ts,
        around: Ms
      })
    }

    function fs() {
      const ss = xs;
      return xs = new Map, ss
    }
  },
  38888: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    const ks = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38896: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Zs,
      e: () => bs,
      i: () => Rs
    });
    var ks = ts(38996),
      os = ts(6550),
      Es = ts(4391),
      Ps = ts(38902),
      Os = ts(38907),
      zs = ts(38915);

    function hs(ss, Cs, ts) {
      const ks = "object" === typeof ss && null !== ss ? ss : {},
        os = function(ss, Cs, ts) {
          if (!Array.isArray(ss) || 0 === ss.length) return [];
          const ks = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Es of (0, zs.i)(ss, zs.d.DEFAULT_FONT_SIZE, ts)) {
            if ("text" !== Es.kind) {
              ks[ks.length - 1].items.push({
                content: Es,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Es.text.length) continue;
            const ss = ks[ks.length - 1].items.reduce(((ss, Cs) => ss + ("text" === Cs.content.kind ? (0, Os.d)(Cs.content.text) : Cs.chars)), 0);
            (0, Os.e)(Es.text, ss).forEach(((ss, Cs) => {
              Cs > 0 && ks.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ss.length > 0 && ks[ks.length - 1].items.push({
                content: {
                  ...Es,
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
          let os = zs.d.VERTICAL_PADDING / 2;
          for (const Es of ks) {
            if (0 === Es.items.length) continue;
            const {
              width: ss,
              height: ks,
              sizes: Ps
            } = (0, zs.h)(Es.items.map((ss => ss.content)), Cs, ts);
            Es.items.forEach(((ss, Cs) => {
              ss.size = Ps[Cs]
            })), Es.width = ss, Es.height = ks, Es.y = os, os += ks + zs.d.LINE_SPACING
          }
          return ks
        }(ks.content, Cs, ts);
      let Es = 0,
        Ps = zs.d.VERTICAL_PADDING,
        hs = 0;
      for (const Os of os) {
        Es = Math.max(Es, Os.width + 2 * zs.d.HORIZONTAL_PADDING), Ps += Os.height + zs.d.LINE_SPACING;
        for (const ss of Os.items) hs += ss.chars
      }
      const ps = "string" === typeof ks.backgroundColor ? ks.backgroundColor : "#22283b";
      return {
        width: Es,
        height: Ps,
        chars: hs,
        draw: (ss, Cs) => {
          const ks = [];
          if (ss.fillStyle = ps, ss.fillRect(0, 0, Es, Ps), null === Cs)
            for (const Es of os) Es.items.length > 0 && (0, zs.s)(Es.items.map((ss => ss.content)), 0, Es.y, Es.height, ss, ts, ks);
          else {
            let Es = 0;
            for (const Ps of os)
              for (const os of Ps.items) {
                if (Es >= Cs) break;
                const Os = "text" === os.content.kind ? {
                  ...os.content,
                  text: os.content.text.substring(0, Cs - Es)
                } : os.content;
                (0, zs.o)(Os, os.size.x, Ps.y, Ps.height, ss, ts, ks, os.size.width), Es += os.chars
              }
          }(0, zs.k)(ks, ss)
        }
      }
    }
    var ps = ts(38922),
      xs = ts(38992);
    const Ds = 256,
      qs = 1024,
      fs = {
        width: 1,
        height: 7 / 8
      };
    var Hs = ts(6558);
    const Ts = {
      leaderboard: ""
    };
    var Ms = ts(38998),
      ws = ts(38888);
    const Xs = 2048,
      As = 256,
      Ss = 10,
      us = 4,
      ns = 65536,
      vs = new TextDecoder;
    let ls = Ms.v,
      Vs = -1;
    const Gs = new Map,
      as = new Map;
    let Fs = 0;
    const Bs = new TextEncoder;

    function bs(ss, Cs) {
      const ts = Bs.encode(JSON.stringify(Cs)),
        ks = new Uint8Array(ts.length + 1);
      return ks[0] = ss, ks.set(ts, 1), ks
    }
    const cs = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        kx: null,
        hideNameSeed: null
      },
      Ks = [bs(ws.c.Nametag, cs), bs(ws.c.Nametag, {
        ...cs,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), bs(ws.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...ks.e.map(((ss, Cs) => bs(ws.c.Board, {
        shared: {
          text: "Ag",
          textSize: Cs
        },
        w: 0,
        h: 0
      })))];

    function Rs(ss) {
      Ms.k.load().then((() => {
        if (ss()) return;
        const Cs = (0, Ps.g)(1, 1, {
          willReadFrequently: !0
        });
        var ts;
        Cs && (ts = Cs.canvas, Ks.map((ss => Zs(ss, ts))))
      }))
    }
    let Ls = Ms.C;

    function gs() {
      Gs.clear(), as.clear()
    }

    function Us(ss, Cs) {
      const ts = ss.get(Cs);
      return void 0 !== ts && (ss.delete(Cs), ss.set(Cs, ts)), ts
    }

    function ys(ss, Cs, ts) {
      ss.set(Cs, ts), ss.size > As && ss.delete(ss.keys().next().value)
    }

    function Ws(ss, Cs, ts) {
      if (ss === ws.c.Nametag) {
        let ss = Us(Gs, Cs);
        return void 0 === ss && (ss = (0, ps.b)(JSON.parse(Cs), ts, ls), ys(Gs, Cs, ss)), ss
      }
      if (ss === ws.c.MultilineText) {
        var os;
        const ss = JSON.parse(Cs),
          ks = JSON.stringify(null !== (os = ss.box) && void 0 !== os ? os : null),
          Es = "number" === typeof ss.shown ? ss.shown : null;
        let Ps = Us(as, ks);
        void 0 === Ps && (Ps = hs(ss.box, ts, ls), ys(as, ks, Ps));
        const Os = null === Es ? null : Math.min(Math.max(0, Math.floor(Es)), Ps.chars),
          zs = Ps;
        return {
          width: zs.width,
          height: zs.height,
          draw: ss => {
            zs.draw(ss, Os)
          }
        }
      }
      if (ss === ws.c.Board) return function(ss, Cs) {
        var ts;
        if (!Cs.canSeePlayerWrittenText) return null;
        const {
          shared: os,
          w: Es = 0,
          h: Ps = 0
        } = ss, Os = !Es;
        let zs;
        if (Os) {
          var hs, ps;
          zs = null !== (hs = null === os || void 0 === os || null === (ps = os.text) || void 0 === ps ? void 0 : ps.toString()) && void 0 !== hs ? hs : ""
        } else {
          if ("string" !== typeof(null === os || void 0 === os ? void 0 : os.text)) return null;
          zs = os.text
        }
        if ("" === zs.trim()) return null;
        const Hs = null !== (ts = null === os || void 0 === os ? void 0 : os.textSize) && void 0 !== ts ? ts : 0,
          Ts = ks.e[Hs].ingameFontSize;
        let Ms = fs,
          ws = Ds;
        Os || (zs = (0, ks.q)(zs, Hs, Es, Ps), Ms = (0, ks.z)(Es, Ps), ws = Math.min(Ds, qs / Math.max(Ms.width, Ms.height)));
        const Xs = Math.round(ws * Ms.width),
          As = Math.round(ws * Ms.height),
          Ss = ws / Ds;
        return {
          width: Xs,
          height: As,
          draw: ss => {
            xs.b.fontSize = Ts * Ss, xs.b.fontWeight = "bold", xs.b.font = "'Jetbrains Mono', monospace", xs.b.drawText(ss, zs, 0, (-10 - 7 * Hs) * Ss, Xs, As)
          }
        }
      }(JSON.parse(Cs), ls);
      if (ss === ws.c.Leaderboard) return function(ss, Cs, ts) {
        var ks;
        const os = (0, Hs.j)(ss.opts, Ts),
          Es = (0, Hs.e)(os, ts),
          Ps = {
            top: (0, Hs.h)(os, (0, Hs.n)(ss.top)),
            around: null !== (ks = ss.around) && void 0 !== ks ? ks : null,
            showPlayerText: Cs.canSeePlayerWrittenText,
            localPlayerDbId: Cs.localPlayerDbId
          };
        return {
          width: Es.pixelWidth,
          height: Es.pixelHeight,
          draw: ss => {
            const {
              a: Cs,
              d: ts
            } = ss.getTransform();
            (0, Hs.c)(ss, Math.round(Es.pixelWidth * Cs), Math.round(Es.pixelHeight * ts), Es, os, Ps)
          }
        }
      }(JSON.parse(Cs), ls, Xs);
      throw new Error(`unknown text plane kind ${ss}`)
    }

    function is(ss, Cs) {
      Fs < Ss && (Fs++, console.warn(`[bloxd-wasm-client] ${ss}`, Cs))
    }
    const rs = 2 ** Math.floor(Math.log2(Xs));

    function Zs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ss.length < 2) return [0, 0];
        const zs = (0, Ps.d)(Cs);
        if (!zs) return [0, 0];
        const hs = Ls();
        hs !== Vs && (Vs = hs, gs());
        const [ps] = ss, xs = vs.decode(ss.subarray(1));
        ps !== ws.c.Board && ps !== ws.c.Leaderboard || (ls.boardDrawn(xs, ps === ws.c.Leaderboard), ls.canSeePlayerWrittenText && ls.glyphsShown(xs));
        const Ds = ps === ws.c.Leaderboard && (0, Es.p)("boards") ? performance.now() : null;
        let qs;
        zs.save();
        try {
          qs = Ws(ps, xs, zs)
        } finally {
          zs.restore()
        }
        if (null === qs || !(qs.width > 0 && qs.height > 0)) return [0, 0];
        const fs = Math.min(1, Xs / qs.width, Xs / qs.height),
          Hs = ss => ks ? function(ss) {
            const Cs = 2 ** Math.ceil(Math.log2(ss));
            return Math.min(rs, Cs - ss > ss - Cs / 2 ? Cs / 2 : Cs)
          }(ss) : Math.min(Xs, Math.ceil(ss * fs)),
          [Ts, Ms] = [Hs(qs.width), Hs(qs.height)];
        ! function(ss, Cs, ts, ks, os) {
          const Es = Math.max(ss.width, ts),
            Ps = Math.max(ss.height, ks),
            Os = os || Es * Ps > Math.max(us * ts * ks, ns),
            [zs, hs] = Os ? [ts, ks] : [Es, Ps];
          zs === ss.width && hs === ss.height ? Cs.clearRect(0, 0, zs, hs) : (ss.width = zs, ss.height = hs)
        }(Cs, zs, Ts, Ms, ts), zs.save();
        try {
          const [ss, Cs] = ks ? [Ts / qs.width, Ms / qs.height] : [fs, fs];
          1 === ss && 1 === Cs || zs.scale(ss, Cs), qs.draw(zs)
        } finally {
          zs.restore()
        }
        if (null !== Ds) try {
          (0, os.o)(xs, Ts, Ms, performance.now() - Ds)
        } catch (Os) {
          is("could not count a leaderboard raster", Os)
        }
        return [Ts, Ms]
      } catch (Os) {
        is("could not raster a text plane", Os);
        try {
          Cs.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);