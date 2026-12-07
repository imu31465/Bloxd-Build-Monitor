export const id = 103;
export const ids = [103];
export const modules = {
  6713: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      f: () => fb,
      i: () => wb,
      k: () => Sb,
      l: () => Xb,
      o: () => Gb
    });
    var Yb = Qb(1676),
      Vb = Qb(6720);
    const Hb = "skyblock_hub";

    function Sb() {
      var bb;
      const Lb = (0, Yb.e)();
      return Lb.gameNameWithVariation !== Hb || null === Lb.websocketUrl ? null : `${Lb.websocketUrl} ${null!==(bb=Lb.lobbyName)&&void 0!==bb?bb:""}`
    }
    const rb = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      fb = "other",
      mb = new Map;
    let Ab = null,
      Fb = new Map;

    function wb() {
      mb.clear(), Ab = null
    }

    function Xb(bb, Lb, Qb, Yb) {
      var Hb, wb;
      const Xb = Sb();
      if (null === Xb) return;
      Xb !== Ab && (mb.clear(), Ab = Xb);
      const Gb = (0, Vb.j)(bb, {}),
        Tb = "string" === typeof Gb.opts ? Gb.opts : null,
        kb = "string" === typeof Gb.top ? Gb.top : null,
        ib = JSON.stringify(null !== (Hb = Gb.around) && void 0 !== Hb ? Hb : null),
        ab = function(bb) {
          var Lb;
          const Qb = null === (Lb = (0, Vb.j)(bb, null)) || void 0 === Lb ? void 0 : Lb.leaderboard;
          return "string" === typeof Qb ? Qb : ""
        }(Tb),
        lb = null !== (wb = rb.get(ab)) && void 0 !== wb ? wb : fb;
      let Nb = Fb.get(lb);
      void 0 === Nb && (Nb = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Fb.set(lb, Nb)), Nb.rasters++, Nb.pixels += Lb * Qb, Nb.ms += Yb;
      const sb = mb.get(ab);
      void 0 === sb ? Nb.first++ : sb.text === bb ? Nb.same++ : sb.top !== kb ? Nb.top++ : sb.around !== ib ? Nb.around++ : Nb.opts++, mb.set(ab, {
        text: bb,
        top: kb,
        around: ib
      })
    }

    function Gb() {
      const bb = Fb;
      return Fb = new Map, bb
    }
  },
  39189: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb
    });
    const Yb = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39195: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => cb,
      h: () => ob,
      j: () => Eb
    });
    var Yb = Qb(39284),
      Vb = Qb(6713),
      Hb = Qb(4419),
      Sb = Qb(39200),
      rb = Qb(39202),
      fb = Qb(39208);

    function mb(bb, Lb, Qb) {
      const Yb = "object" === typeof bb && null !== bb ? bb : {},
        Vb = function(bb, Lb, Qb) {
          if (!Array.isArray(bb) || 0 === bb.length) return [];
          const Yb = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Hb of (0, fb.l)(bb, fb.e.DEFAULT_FONT_SIZE, Qb)) {
            if ("text" !== Hb.kind) {
              Yb[Yb.length - 1].items.push({
                content: Hb,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Hb.text.length) continue;
            const bb = Yb[Yb.length - 1].items.reduce(((bb, Lb) => bb + ("text" === Lb.content.kind ? (0, rb.e)(Lb.content.text) : Lb.chars)), 0);
            (0, rb.i)(Hb.text, bb).forEach(((bb, Lb) => {
              Lb > 0 && Yb.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), bb.length > 0 && Yb[Yb.length - 1].items.push({
                content: {
                  ...Hb,
                  text: bb
                },
                chars: bb.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Vb = fb.e.VERTICAL_PADDING / 2;
          for (const Hb of Yb) {
            if (0 === Hb.items.length) continue;
            const {
              width: bb,
              height: Yb,
              sizes: Sb
            } = (0, fb.i)(Hb.items.map((bb => bb.content)), Lb, Qb);
            Hb.items.forEach(((bb, Lb) => {
              bb.size = Sb[Lb]
            })), Hb.width = bb, Hb.height = Yb, Hb.y = Vb, Vb += Yb + fb.e.LINE_SPACING
          }
          return Yb
        }(Yb.content, Lb, Qb);
      let Hb = 0,
        Sb = fb.e.VERTICAL_PADDING,
        mb = 0;
      for (const rb of Vb) {
        Hb = Math.max(Hb, rb.width + 2 * fb.e.HORIZONTAL_PADDING), Sb += rb.height + fb.e.LINE_SPACING;
        for (const bb of rb.items) mb += bb.chars
      }
      const Ab = "string" === typeof Yb.backgroundColor ? Yb.backgroundColor : "#22283b";
      return {
        width: Hb,
        height: Sb,
        chars: mb,
        draw: (bb, Lb) => {
          const Yb = [];
          if (bb.fillStyle = Ab, bb.fillRect(0, 0, Hb, Sb), null === Lb)
            for (const Hb of Vb) Hb.items.length > 0 && (0, fb.u)(Hb.items.map((bb => bb.content)), 0, Hb.y, Hb.height, bb, Qb, Yb);
          else {
            let Hb = 0;
            for (const Sb of Vb)
              for (const Vb of Sb.items) {
                if (Hb >= Lb) break;
                const rb = "text" === Vb.content.kind ? {
                  ...Vb.content,
                  text: Vb.content.text.substring(0, Lb - Hb)
                } : Vb.content;
                (0, fb.q)(rb, Vb.size.x, Sb.y, Sb.height, bb, Qb, Yb, Vb.size.width), Hb += Vb.chars
              }
          }(0, fb.o)(Yb, bb)
        }
      }
    }
    var Ab = Qb(39215),
      Fb = Qb(39276);
    const wb = 256,
      Xb = 1024,
      Gb = {
        width: 1,
        height: 7 / 8
      };
    var Tb = Qb(6720);
    const kb = {
      leaderboard: ""
    };
    var ib = Qb(39291),
      ab = Qb(39189);
    const lb = 2048,
      Nb = 256,
      sb = 10,
      xb = 4,
      zb = 65536,
      Pb = new TextDecoder;
    let gb = ib.t,
      Jb = -1;
    const eb = new Map,
      Kb = new Map;
    let pb = 0;
    const Mb = new TextEncoder;

    function ob(bb, Lb) {
      const Qb = Mb.encode(JSON.stringify(Lb)),
        Yb = new Uint8Array(Qb.length + 1);
      return Yb[0] = bb, Yb.set(Qb, 1), Yb
    }
    const jb = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        CS: null,
        hideNameSeed: null
      },
      Ib = [ob(ab.b.Nametag, jb), ob(ab.b.Nametag, {
        ...jb,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), ob(ab.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Yb.e.map(((bb, Lb) => ob(ab.b.Board, {
        shared: {
          text: "Ag",
          textSize: Lb
        },
        w: 0,
        h: 0
      })))];

    function Eb(bb) {
      ib.n.load().then((() => {
        if (bb()) return;
        const Lb = (0, Sb.d)(1, 1, {
          willReadFrequently: !0
        });
        var Qb;
        Lb && (Qb = Lb.canvas, Ib.map((bb => cb(bb, Qb))))
      }))
    }
    let Ob = ib.A;

    function Bb() {
      eb.clear(), Kb.clear()
    }

    function hb(bb, Lb) {
      const Qb = bb.get(Lb);
      return void 0 !== Qb && (bb.delete(Lb), bb.set(Lb, Qb)), Qb
    }

    function tb(bb, Lb, Qb) {
      bb.set(Lb, Qb), bb.size > Nb && bb.delete(bb.keys().next().value)
    }

    function Cb(bb, Lb, Qb) {
      if (bb === ab.b.Nametag) {
        let bb = hb(eb, Lb);
        return void 0 === bb && (bb = (0, Ab.b)(JSON.parse(Lb), Qb, gb), tb(eb, Lb, bb)), bb
      }
      if (bb === ab.b.MultilineText) {
        var Vb;
        const bb = JSON.parse(Lb),
          Yb = JSON.stringify(null !== (Vb = bb.box) && void 0 !== Vb ? Vb : null),
          Hb = "number" === typeof bb.shown ? bb.shown : null;
        let Sb = hb(Kb, Yb);
        void 0 === Sb && (Sb = mb(bb.box, Qb, gb), tb(Kb, Yb, Sb));
        const rb = null === Hb ? null : Math.min(Math.max(0, Math.floor(Hb)), Sb.chars),
          fb = Sb;
        return {
          width: fb.width,
          height: fb.height,
          draw: bb => {
            fb.draw(bb, rb)
          }
        }
      }
      if (bb === ab.b.Board) return function(bb, Lb) {
        var Qb;
        if (!Lb.canSeePlayerWrittenText) return null;
        const {
          shared: Vb,
          w: Hb = 0,
          h: Sb = 0
        } = bb, rb = !Hb;
        let fb;
        if (rb) {
          var mb, Ab;
          fb = null !== (mb = null === Vb || void 0 === Vb || null === (Ab = Vb.text) || void 0 === Ab ? void 0 : Ab.toString()) && void 0 !== mb ? mb : ""
        } else {
          if ("string" !== typeof(null === Vb || void 0 === Vb ? void 0 : Vb.text)) return null;
          fb = Vb.text
        }
        if ("" === fb.trim()) return null;
        const Tb = null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.textSize) && void 0 !== Qb ? Qb : 0,
          kb = Yb.e[Tb].ingameFontSize;
        let ib = Gb,
          ab = wb;
        rb || (fb = (0, Yb.p)(fb, Tb, Hb, Sb), ib = (0, Yb.x)(Hb, Sb), ab = Math.min(wb, Xb / Math.max(ib.width, ib.height)));
        const lb = Math.round(ab * ib.width),
          Nb = Math.round(ab * ib.height),
          sb = ab / wb;
        return {
          width: lb,
          height: Nb,
          draw: bb => {
            Fb.d.fontSize = kb * sb, Fb.d.fontWeight = "bold", Fb.d.font = "'Jetbrains Mono', monospace", Fb.d.drawText(bb, fb, 0, (-10 - 7 * Tb) * sb, lb, Nb)
          }
        }
      }(JSON.parse(Lb), gb);
      if (bb === ab.b.Leaderboard) return function(bb, Lb, Qb) {
        var Yb;
        const Vb = (0, Tb.j)(bb.opts, kb),
          Hb = (0, Tb.e)(Vb, Qb),
          Sb = {
            top: (0, Tb.i)(Vb, (0, Tb.l)(bb.top)),
            around: null !== (Yb = bb.around) && void 0 !== Yb ? Yb : null,
            showPlayerText: Lb.canSeePlayerWrittenText,
            localPlayerDbId: Lb.localPlayerDbId
          };
        return {
          width: Hb.pixelWidth,
          height: Hb.pixelHeight,
          draw: bb => {
            const {
              a: Lb,
              d: Qb
            } = bb.getTransform();
            (0, Tb.b)(bb, Math.round(Hb.pixelWidth * Lb), Math.round(Hb.pixelHeight * Qb), Hb, Vb, Sb)
          }
        }
      }(JSON.parse(Lb), gb, lb);
      throw new Error(`unknown text plane kind ${bb}`)
    }

    function qb(bb, Lb) {
      pb < sb && (pb++, console.warn(`[bloxd-wasm-client] ${bb}`, Lb))
    }
    const ub = 2 ** Math.floor(Math.log2(lb));

    function cb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (bb.length < 2) return [0, 0];
        const fb = (0, Sb.b)(Lb);
        if (!fb) return [0, 0];
        const mb = Ob();
        mb !== Jb && (Jb = mb, Bb());
        const [Ab] = bb, Fb = Pb.decode(bb.subarray(1));
        Ab !== ab.b.Board && Ab !== ab.b.Leaderboard || (gb.boardDrawn(Fb, Ab === ab.b.Leaderboard), gb.canSeePlayerWrittenText && gb.glyphsShown(Fb));
        const wb = Ab === ab.b.Leaderboard && (0, Hb.p)("boards") ? performance.now() : null;
        let Xb;
        fb.save();
        try {
          Xb = Cb(Ab, Fb, fb)
        } finally {
          fb.restore()
        }
        if (null === Xb || !(Xb.width > 0 && Xb.height > 0)) return [0, 0];
        const Gb = Math.min(1, lb / Xb.width, lb / Xb.height),
          Tb = bb => Yb ? function(bb) {
            const Lb = 2 ** Math.ceil(Math.log2(bb));
            return Math.min(ub, Lb - bb > bb - Lb / 2 ? Lb / 2 : Lb)
          }(bb) : Math.min(lb, Math.ceil(bb * Gb)),
          [kb, ib] = [Tb(Xb.width), Tb(Xb.height)];
        ! function(bb, Lb, Qb, Yb, Vb) {
          const Hb = Math.max(bb.width, Qb),
            Sb = Math.max(bb.height, Yb),
            rb = Vb || Hb * Sb > Math.max(xb * Qb * Yb, zb),
            [fb, mb] = rb ? [Qb, Yb] : [Hb, Sb];
          fb === bb.width && mb === bb.height ? Lb.clearRect(0, 0, fb, mb) : (bb.width = fb, bb.height = mb)
        }(Lb, fb, kb, ib, Qb), fb.save();
        try {
          const [bb, Lb] = Yb ? [kb / Xb.width, ib / Xb.height] : [Gb, Gb];
          1 === bb && 1 === Lb || fb.scale(bb, Lb), Xb.draw(fb)
        } finally {
          fb.restore()
        }
        if (null !== wb) try {
          (0, Vb.l)(Fb, kb, ib, performance.now() - wb)
        } catch (rb) {
          qb("could not count a leaderboard raster", rb)
        }
        return [kb, ib]
      } catch (rb) {
        qb("could not raster a text plane", rb);
        try {
          Lb.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);