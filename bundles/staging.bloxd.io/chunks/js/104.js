export const id = 104;
export const ids = [104];
export const modules = {
  6967: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      f: () => bs,
      j: () => Ps,
      l: () => Es,
      o: () => xs,
      s: () => qs
    });
    var us = Gs(1593),
      ns = Gs(6974);
    const cs = "skyblock_hub";

    function Es() {
      var ss;
      const ws = (0, us.b)();
      return ws.gameNameWithVariation !== cs || null === ws.websocketUrl ? null : `${ws.websocketUrl} ${null!==(ss=ws.lobbyName)&&void 0!==ss?ss:""}`
    }
    const Ks = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      bs = "other",
      os = new Map;
    let Zs = null,
      Us = new Map;

    function Ps() {
      os.clear(), Zs = null
    }

    function xs(ss, ws, Gs, us) {
      var cs, Ps;
      const xs = Es();
      if (null === xs) return;
      xs !== Zs && (os.clear(), Zs = xs);
      const qs = (0, ns.n)(ss, {}),
        ks = "string" === typeof qs.opts ? qs.opts : null,
        Qs = "string" === typeof qs.top ? qs.top : null,
        Ms = JSON.stringify(null !== (cs = qs.around) && void 0 !== cs ? cs : null),
        ls = function(ss) {
          var ws;
          const Gs = null === (ws = (0, ns.n)(ss, null)) || void 0 === ws ? void 0 : ws.leaderboard;
          return "string" === typeof Gs ? Gs : ""
        }(ks),
        Cs = null !== (Ps = Ks.get(ls)) && void 0 !== Ps ? Ps : bs;
      let ms = Us.get(Cs);
      void 0 === ms && (ms = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Us.set(Cs, ms)), ms.rasters++, ms.pixels += ws * Gs, ms.ms += us;
      const gs = os.get(ls);
      void 0 === gs ? ms.first++ : gs.text === ss ? ms.same++ : gs.top !== Qs ? ms.top++ : gs.around !== Ms ? ms.around++ : ms.opts++, os.set(ls, {
        text: ss,
        top: Qs,
        around: Ms
      })
    }

    function qs() {
      const ss = Us;
      return Us = new Map, ss
    }
  },
  39631: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    const us = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39638: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ys,
      e: () => Hs,
      f: () => Ss
    });
    var us = Gs(39731),
      ns = Gs(6967),
      cs = Gs(2745),
      Es = Gs(39644),
      Ks = Gs(39652),
      bs = Gs(39658);

    function os(ss, ws, Gs) {
      const us = "object" === typeof ss && null !== ss ? ss : {},
        ns = function(ss, ws, Gs) {
          if (!Array.isArray(ss) || 0 === ss.length) return [];
          const us = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const cs of (0, bs.g)(ss, bs.c.DEFAULT_FONT_SIZE, Gs)) {
            if ("text" !== cs.kind) {
              us[us.length - 1].items.push({
                content: cs,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === cs.text.length) continue;
            const ss = us[us.length - 1].items.reduce(((ss, ws) => ss + ("text" === ws.content.kind ? (0, Ks.b)(ws.content.text) : ws.chars)), 0);
            (0, Ks.f)(cs.text, ss).forEach(((ss, ws) => {
              ws > 0 && us.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ss.length > 0 && us[us.length - 1].items.push({
                content: {
                  ...cs,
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
          let ns = bs.c.VERTICAL_PADDING / 2;
          for (const cs of us) {
            if (0 === cs.items.length) continue;
            const {
              width: ss,
              height: us,
              sizes: Es
            } = (0, bs.e)(cs.items.map((ss => ss.content)), ws, Gs);
            cs.items.forEach(((ss, ws) => {
              ss.size = Es[ws]
            })), cs.width = ss, cs.height = us, cs.y = ns, ns += us + bs.c.LINE_SPACING
          }
          return us
        }(us.content, ws, Gs);
      let cs = 0,
        Es = bs.c.VERTICAL_PADDING,
        os = 0;
      for (const Ks of ns) {
        cs = Math.max(cs, Ks.width + 2 * bs.c.HORIZONTAL_PADDING), Es += Ks.height + bs.c.LINE_SPACING;
        for (const ss of Ks.items) os += ss.chars
      }
      const Zs = "string" === typeof us.backgroundColor ? us.backgroundColor : "#22283b";
      return {
        width: cs,
        height: Es,
        chars: os,
        draw: (ss, ws) => {
          const us = [];
          if (ss.fillStyle = Zs, ss.fillRect(0, 0, cs, Es), null === ws)
            for (const cs of ns) cs.items.length > 0 && (0, bs.n)(cs.items.map((ss => ss.content)), 0, cs.y, cs.height, ss, Gs, us);
          else {
            let cs = 0;
            for (const Es of ns)
              for (const ns of Es.items) {
                if (cs >= ws) break;
                const Ks = "text" === ns.content.kind ? {
                  ...ns.content,
                  text: ns.content.text.substring(0, ws - cs)
                } : ns.content;
                (0, bs.m)(Ks, ns.size.x, Es.y, Es.height, ss, Gs, us, ns.size.width), cs += ns.chars
              }
          }(0, bs.i)(us, ss)
        }
      }
    }
    var Zs = Gs(39672),
      Us = Gs(39726);
    const Ps = 256,
      xs = 1024,
      qs = {
        width: 1,
        height: 7 / 8
      };
    var ks = Gs(6974);
    const Qs = {
      leaderboard: ""
    };
    var Ms = Gs(39735),
      ls = Gs(39631);
    const Cs = 2048,
      ms = 256,
      gs = 10,
      rs = 4,
      Ds = 65536,
      ys = new TextDecoder;
    let Fs = Ms.u,
      zs = -1;
    const Os = new Map,
      Is = new Map;
    let es = 0;
    const Bs = new TextEncoder;

    function Hs(ss, ws) {
      const Gs = Bs.encode(JSON.stringify(ws)),
        us = new Uint8Array(Gs.length + 1);
      return us[0] = ss, us.set(Gs, 1), us
    }
    const Ts = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        YE: null,
        hideNameSeed: null
      },
      hs = [Hs(ls.c.Nametag, Ts), Hs(ls.c.Nametag, {
        ...Ts,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Hs(ls.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...us.c.map(((ss, ws) => Hs(ls.c.Board, {
        shared: {
          text: "Ag",
          textSize: ws
        },
        w: 0,
        h: 0
      })))];

    function Ss(ss) {
      Ms.n.load().then((() => {
        if (ss()) return;
        const ws = "undefined" === typeof document ? (0, Es.i)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var Gs;
        ws && (Gs = ws.canvas, hs.map((ss => Ys(ss, Gs))))
      }))
    }
    let ts = Ms.A;

    function Rs() {
      Os.clear(), Is.clear()
    }

    function Ws(ss, ws) {
      const Gs = ss.get(ws);
      return void 0 !== Gs && (ss.delete(ws), ss.set(ws, Gs)), Gs
    }

    function Vs(ss, ws, Gs) {
      ss.set(ws, Gs), ss.size > ms && ss.delete(ss.keys().next().value)
    }

    function Ls(ss, ws, Gs) {
      if (ss === ls.c.Nametag) {
        let ss = Ws(Os, ws);
        return void 0 === ss && (ss = (0, Zs.e)(JSON.parse(ws), Gs, Fs), Vs(Os, ws, ss)), ss
      }
      if (ss === ls.c.MultilineText) {
        var ns;
        const ss = JSON.parse(ws),
          us = JSON.stringify(null !== (ns = ss.box) && void 0 !== ns ? ns : null),
          cs = "number" === typeof ss.shown ? ss.shown : null;
        let Es = Ws(Is, us);
        void 0 === Es && (Es = os(ss.box, Gs, Fs), Vs(Is, us, Es));
        const Ks = null === cs ? null : Math.min(Math.max(0, Math.floor(cs)), Es.chars),
          bs = Es;
        return {
          width: bs.width,
          height: bs.height,
          draw: ss => {
            bs.draw(ss, Ks)
          }
        }
      }
      if (ss === ls.c.Board) return function(ss, ws) {
        var Gs;
        if (!ws.canSeePlayerWrittenText) return null;
        const {
          shared: ns,
          w: cs = 0,
          h: Es = 0
        } = ss, Ks = !cs;
        let bs;
        if (Ks) {
          var os, Zs;
          bs = null !== (os = null === ns || void 0 === ns || null === (Zs = ns.text) || void 0 === Zs ? void 0 : Zs.toString()) && void 0 !== os ? os : ""
        } else {
          if ("string" !== typeof(null === ns || void 0 === ns ? void 0 : ns.text)) return null;
          bs = ns.text
        }
        if ("" === bs.trim()) return null;
        const ks = null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.textSize) && void 0 !== Gs ? Gs : 0,
          Qs = us.c[ks].ingameFontSize;
        let Ms = qs,
          ls = Ps;
        Ks || (bs = (0, us.k)(bs, ks, cs, Es), Ms = (0, us.s)(cs, Es), ls = Math.min(Ps, xs / Math.max(Ms.width, Ms.height)));
        const Cs = Math.round(ls * Ms.width),
          ms = Math.round(ls * Ms.height),
          gs = ls / Ps;
        return {
          width: Cs,
          height: ms,
          draw: ss => {
            Us.c.fontSize = Qs * gs, Us.c.fontWeight = "bold", Us.c.font = "'Jetbrains Mono', monospace", Us.c.drawText(ss, bs, 0, (-10 - 7 * ks) * gs, Cs, ms)
          }
        }
      }(JSON.parse(ws), Fs);
      if (ss === ls.c.Leaderboard) return function(ss, ws, Gs) {
        var us;
        const ns = (0, ks.n)(ss.opts, Qs),
          cs = (0, ks.h)(ns, Gs),
          Es = {
            top: (0, ks.l)(ns, (0, ks.o)(ss.top)),
            around: null !== (us = ss.around) && void 0 !== us ? us : null,
            showPlayerText: ws.canSeePlayerWrittenText,
            localPlayerDbId: ws.localPlayerDbId
          };
        return {
          width: cs.pixelWidth,
          height: cs.pixelHeight,
          draw: ss => {
            const {
              a: ws,
              d: Gs
            } = ss.getTransform();
            (0, ks.d)(ss, Math.round(cs.pixelWidth * ws), Math.round(cs.pixelHeight * Gs), cs, ns, Es)
          }
        }
      }(JSON.parse(ws), Fs, Cs);
      throw new Error(`unknown text plane kind ${ss}`)
    }

    function ps(ss, ws) {
      es < gs && (es++, console.warn(`[bloxd-wasm-client] ${ss}`, ws))
    }
    const vs = 2 ** Math.floor(Math.log2(Cs));

    function Ys(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ss.length < 2) return [0, 0];
        const bs = (0, Es.e)(ws);
        if (!bs) return [0, 0];
        const os = ts();
        os !== zs && (zs = os, Rs());
        const [Zs] = ss, Us = ys.decode(ss.subarray(1));
        Zs !== ls.c.Board && Zs !== ls.c.Leaderboard || (Fs.boardDrawn(Us, Zs === ls.c.Leaderboard), Fs.canSeePlayerWrittenText && Fs.glyphsShown(Us));
        const Ps = Zs === ls.c.Leaderboard && (0, cs.p)("boards") ? performance.now() : null;
        let xs;
        bs.save();
        try {
          xs = Ls(Zs, Us, bs)
        } finally {
          bs.restore()
        }
        if (null === xs || !(xs.width > 0 && xs.height > 0)) return [0, 0];
        const qs = Math.min(1, Cs / xs.width, Cs / xs.height),
          ks = ss => us ? function(ss) {
            const ws = 2 ** Math.ceil(Math.log2(ss));
            return Math.min(vs, ws - ss > ss - ws / 2 ? ws / 2 : ws)
          }(ss) : Math.min(Cs, Math.ceil(ss * qs)),
          [Qs, Ms] = [ks(xs.width), ks(xs.height)];
        ! function(ss, ws, Gs, us, ns) {
          const cs = Math.max(ss.width, Gs),
            Es = Math.max(ss.height, us),
            Ks = ns || cs * Es > Math.max(rs * Gs * us, Ds),
            [bs, os] = Ks ? [Gs, us] : [cs, Es];
          bs === ss.width && os === ss.height ? ws.clearRect(0, 0, bs, os) : (ss.width = bs, ss.height = os)
        }(ws, bs, Qs, Ms, Gs), bs.save();
        try {
          const [ss, ws] = us ? [Qs / xs.width, Ms / xs.height] : [qs, qs];
          1 === ss && 1 === ws || bs.scale(ss, ws), xs.draw(bs)
        } finally {
          bs.restore()
        }
        if (null !== Ps) try {
          (0, ns.o)(Us, Qs, Ms, performance.now() - Ps)
        } catch (Ks) {
          ps("could not count a leaderboard raster", Ks)
        }
        return [Qs, Ms]
      } catch (Ks) {
        ps("could not raster a text plane", Ks);
        try {
          ws.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);