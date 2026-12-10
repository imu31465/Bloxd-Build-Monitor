export const id = 280;
export const ids = [280];
export const modules = {
  39778: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => Es
    });
    var us = Gs(5632);
    let ns = null,
      cs = null;

    function Es() {
      return cs ??= Gs.e(276).then((() => Gs(39573))).then((ss => {
        let {
          ITEM_SPRITES: ws,
          ITEM_SPRITES_WITHOUT_FILE: Gs,
          ITEM_FILES_WITHOUT_SPRITE: cs
        } = ss;
        ns = function(ss, ws, Gs) {
          const ns = new Set,
            cs = (0, us.y)(ws);
          let Es = 0;
          for (const [us, Ks] of ss.entries()) us === cs[Es] ? Es++ : ns.add(Ks);
          if ("" !== Gs)
            for (const Ks of Gs.split(us.t)) ns.add(Ks);
          return ns
        }(ws.split(us.t), Gs, cs)
      }), (ss => {
        throw cs = null, ss
      })), cs
    }

    function Ks(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = ns) || void 0 === Gs ? void 0 : Gs.has(ss)) && void 0 !== ws && ws
    }
  },
  39644: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, ws).getContext("2d", Gs);
      const us = document.createElement("canvas");
      return us.width = ss, us.height = ws, us.getContext("2d", Gs)
    }

    function ns(ss, ws) {
      return ss.getContext("2d", ws)
    }
    Gs.d(ws, {
      e: () => ns,
      i: () => us
    })
  },
  39681: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => rs,
      f: () => Os,
      i: () => Is,
      j: () => es
    });
    var us = Gs(39683),
      ns = Gs(9173),
      cs = Gs(9266),
      Es = Gs(39690),
      Ks = Gs(39694),
      bs = Gs(39700),
      os = Gs(9616),
      Zs = Gs(9744),
      Us = Gs(39706),
      Ps = Gs(9967),
      xs = Gs(9030),
      qs = Gs(10224),
      ks = Gs(39710),
      Qs = Gs(39712),
      Ms = Gs(10241),
      ls = Gs(39716),
      Cs = Gs(39720),
      ms = Gs(418);
    const gs = {
        redTeam: cs.g,
        blueTeam: Qs.g,
        greenTeam: Cs.i,
        yellowTeam: Ms.d,
        cyanTeam: bs.e,
        whiteTeam: xs.faPlus,
        pinkTeam: Zs.d,
        grayTeam: Us.f,
        blackTeam: ks.c,
        orangeTeam: ls.h,
        lilacTeam: Es.e,
        purpleTeam: Ps.g,
        magentaTeam: Ks.e,
        brownTeam: us.h,
        limeTeam: ns.faBolt,
        lightGrayTeam: os.e,
        lightBlueTeam: qs.i
      },
      rs = Object.fromEntries(Object.values(gs).map((ss => [Ds(ss), ss])));

    function Ds(ss) {
      return `team-${ss.iconName}`
    }
    const ys = new Map;
    for (const [Bs, Hs] of Object.entries(gs)) {
      const ss = Ds(Hs),
        ws = ms.L[Bs];
      ws && ys.set(ws.toLowerCase(), {
        icon: ss,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Fs = !1;
    const zs = new Set;

    function Os(ss) {
      if (ss !== Fs) {
        Fs = ss;
        for (const ss of zs) ss()
      }
    }

    function Is(ss) {
      var ws;
      return "string" === typeof ss && Fs && null !== (ws = ys.get(ss.toLowerCase())) && void 0 !== ws ? ws : null
    }

    function es(ss) {
      return zs.add(ss), () => {
        zs.delete(ss)
      }
    }
  },
  39667: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      f: () => Es
    });
    var us = Gs(10334);

    function ns(ss) {
      const [ws, Gs, , , us] = ss.icon;
      return {
        width: ws,
        height: Gs,
        path: "string" === typeof us ? us : us.join(" ")
      }
    }
    const cs = new Map([
      ["trophy", ns(us.d)]
    ]);

    function Es(ss) {
      var ws;
      return null !== (ws = cs.get(ss)) && void 0 !== ws ? ws : null
    }
  },
  39744: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      g: () => bs,
      k: () => Ks,
      l: () => os
    });
    var us = Gs(2319);
    let ns = null,
      cs = 0;
    const Es = new Set;

    function Ks() {
      return ns
    }

    function bs() {
      return cs
    }

    function os(ss) {
      ns = ss, cs++, (0, us.e)();
      for (const ws of Es) ws()
    }

    function Zs(ss) {
      Es.add(ss)
    }
  },
  39771: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      c: () => Ks
    });
    var us = Gs(39778);
    let ns = null,
      cs = null;

    function Es() {
      return ns ??= Gs.e(83).then((() => Gs(45640))).catch((ss => {
        throw ns = null, ss
      })), ns
    }

    function Ks() {
      return cs ??= Promise.all([Es(), (0, us.e)()]).then((ss => {
        let [ws] = ss;
        return ws
      }), (ss => {
        throw cs = null, ss
      })), cs
    }
  },
  39672: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => gs
    });
    var us = Gs(6278),
      ns = Gs(1454),
      cs = Gs(674),
      Es = Gs(2375),
      Ks = Gs(39681),
      bs = Gs(39658);
    const os = 10,
      Zs = 3,
      Us = 3,
      Ps = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      xs = 64,
      qs = 69;

    function ks(ss) {
      return "object" !== typeof ss || null === ss || Array.isArray(ss) ? void 0 : ss
    }
    const Qs = new Set(us.e);

    function Ms(ss, ws) {
      return "string" === typeof ss ? (0, bs.o)(ss, ws) : ws
    }

    function ls(ss) {
      return Ms(ss.width, Zs)
    }

    function Cs(ss, ws) {
      var Gs;
      const us = null !== (Gs = ss.applyTo) && void 0 !== Gs ? Gs : "both";
      return "both" === us || us === ws
    }

    function ms(ss) {
      const ws = ls(ss);
      return "glow" === ss.style ? ws * Us : Math.ceil(ws / 2) + 1
    }

    function gs(ss, ws, Gs) {
      var us, Zs;
      const gs = null !== (us = ks(ss.info)) && void 0 !== us ? us : {},
        rs = "string" === typeof ss.name ? ss.name : "",
        Ds = gs.subtitle;
      if (Array.isArray(gs.content) && 0 === gs.content.length && !(Array.isArray(Ds) && Ds.length > 0)) return null;
      const ys = "number" === typeof ss.hideNameSeed ? ss.hideNameSeed : null,
        Fs = "" === rs || !0 === ss.mesh ? rs : (0, ns.c)(rs, !Gs.canSeeRealPlayerNames, ys);
      if (!Fs && !gs.content) return null;
      const zs = "string" === typeof ss.colour ? ss.colour : "default",
        Os = Object.hasOwn(cs.y, zs) ? cs.y[zs] : void 0,
        Is = gs.content ? (0, bs.g)(gs.content, bs.c.DEFAULT_FONT_SIZE, Gs, Os) : [{
          kind: "text",
          text: Fs,
          size: bs.c.DEFAULT_FONT_SIZE,
          colour: Os
        }],
        es = [],
        Bs = "boolean" === typeof ss.player ? ss.player : Array.isArray(ss.ranks),
        Hs = Bs ? (0, Ks.i)(gs.backgroundColor) : null;
      Hs && es.push({
        kind: "rank",
        rank: Hs
      });
      for (const ns of Array.isArray(ss.ranks) ? ss.ranks : []) {
        const ss = (0, bs.p)(ns);
        null !== ss && void 0 !== ss && ss.nameTag && ss.visible && es.push({
          kind: "rank",
          rank: ss
        })
      }
      es.push(...Is);
      const Ts = Bs && "" !== rs ? Gs.socialBadge(rs) : null;
      null !== Ts && es.push({
        kind: "rank",
        rank: Es.j[Ts]
      }), "number" === typeof ss.YE && es.push({
        kind: "text",
        text: ` ${ss.YE}m`,
        size: bs.c.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const hs = Ds ? (0, bs.g)(Ds, bs.c.DEFAULT_SUBTITLE_FONT_SIZE, Gs) : null,
        Ss = "string" === typeof gs.backgroundColor ? gs.backgroundColor : "#22283b",
        ts = "string" === typeof gs.subtitleBackgroundColor ? gs.subtitleBackgroundColor : "#1a1e2d",
        Rs = ks(gs.healthbar),
        Ws = ks(gs.border),
        Vs = Array.isArray(ss.effects) ? ss.effects.filter((ss => "string" === typeof ss && Qs.has(ss))) : [],
        Ls = "number" === typeof ss.health ? Math.max(0, Math.min(1, ss.health)) : null,
        ps = (0, bs.e)(es, ws, Gs),
        vs = (0, bs.e)(null !== hs && void 0 !== hs ? hs : [], ws, Gs),
        Ys = {
          width: bs.c.EFFECT_ICON_SIZE * Vs.length,
          height: Vs.length > 0 ? bs.c.EFFECT_ICON_SIZE : 0
        },
        as = Ws && Cs(Ws, "nametag") ? ms(Ws) : 0,
        fs = Ms(null === Rs || void 0 === Rs ? void 0 : Rs.height, os),
        Ns = Ws && Cs(Ws, "healthbar") ? ms(Ws) : 0,
        Xs = "never" === (null !== (Zs = null === Rs || void 0 === Rs ? void 0 : Rs.display) && void 0 !== Zs ? Zs : "onDamage") ? 0 : fs + Ns,
        As = Math.max(Ys.height, as),
        ds = Math.max(bs.c.VERTICAL_PADDING, Xs, as);
      let is = Math.max(ps.width, vs.width, Ys.width);
      if (Ws) {
        const ss = ms(Ws) + bs.c.HORIZONTAL_PADDING / 2;
        is = Math.max(is, Math.max(ps.width, vs.width) + bs.c.HORIZONTAL_PADDING + 2 * ss)
      }
      const sw = ps.height + vs.height + As + ds,
        ww = ps.width + bs.c.HORIZONTAL_PADDING,
        Gw = vs.width + bs.c.HORIZONTAL_PADDING,
        uw = Math.max(ww, Gw),
        nw = (is - uw) / 2,
        Ew = Math.max(Ys.height, as);
      return {
        width: is,
        height: sw,
        draw: ss => {
          const ws = [];
          if (ss.fillStyle = Ss, ss.fillRect(nw, Ew, uw, ps.height), (0, bs.n)(es, (is - ww) / 2 + bs.c.HORIZONTAL_PADDING / 2, Ew, ps.height, ss, Gs, ws), hs) {
            const us = Ew + ps.height;
            ss.fillStyle = ts, ss.fillRect(nw, us, uw, vs.height), (0, bs.n)(hs, (is - Gw) / 2 + bs.c.HORIZONTAL_PADDING / 2, us, vs.height, ss, Gs, ws)
          }
          let us = null;
          if (null !== Ls) {
            const ws = sw - fs - Ns;
            null !== Rs && void 0 !== Rs && Rs.backgroundColour && (ss.fillStyle = Rs.backgroundColour, ss.fillRect(nw, ws, uw, fs)), ss.fillStyle = function(ss, ws) {
              const Gs = null === ss || void 0 === ss ? void 0 : ss.foregroundColour;
              if ("string" === typeof Gs) return Gs;
              const us = [...Array.isArray(Gs) && Gs.length > 0 ? Gs : Ps].sort(((ss, ws) => ss.healthFraction - ws.healthFraction)),
                ns = us.find((ss => ws <= ss.healthFraction));
              return (null !== ns && void 0 !== ns ? ns : us[us.length - 1]).colour
            }(Rs, Ls), ss.fillRect(nw, ws, Math.round(uw * Ls), fs), us = {
              x: nw,
              y: ws,
              width: uw,
              height: fs
            }
          }
          if (Ws) {
            const ws = [];
            Cs(Ws, "nametag") && ws.push({
              x: nw,
              y: Ew,
              width: uw,
              height: ps.height + (hs ? vs.height : 0)
            }), us && Cs(Ws, "healthbar") && ws.push(us), ws.length > 0 && function(ss, ws, Gs) {
              const us = ls(ws),
                ns = us / 2,
                cs = ss => ss.width > 0 && ss.height > 0,
                Es = Gs.map((ss => ({
                  x: ss.x + ns,
                  y: ss.y + ns,
                  width: ss.width - us,
                  height: ss.height - us
                }))).filter(cs);
              if (0 === Es.length) return;
              const Ks = ws => {
                const Gs = ws.filter(cs);
                if (0 !== Gs.length) {
                  ss.beginPath();
                  for (const ws of Gs) ss.rect(ws.x, ws.y, ws.width, ws.height);
                  ss.stroke()
                }
              };
              if (ss.save(), ss.strokeStyle = ws.colour, ss.lineWidth = us, ss.lineJoin = "round", "glow" === ws.style) ss.shadowColor = ws.colour, ss.shadowBlur = us * Us, Ks(Es), Ks(Es);
              else if ("double" === ws.style) {
                Ks(Es);
                const ss = us + 2;
                Ks(Es.map((ws => ({
                  x: ws.x + ss,
                  y: ws.y + ss,
                  width: ws.width - 2 * ss,
                  height: ws.height - 2 * ss
                }))))
              } else Ks(Es);
              ss.restore()
            }(ss, Ws, ws)
          }(0, bs.i)(ws, ss);
          for (let ns = 0; ns < Vs.length; ns++) {
            const ws = Gs.effectImage(Vs[ns]);
            ws && (ss.imageSmoothingEnabled = !1, ss.drawImage(ws, 5 + qs * ns, 5, xs, xs))
          }
        }
      }
    }
  },
  39658: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => ms,
      g: () => ks,
      i: () => Ds,
      m: () => rs,
      n: () => gs,
      o: () => Us,
      p: () => xs
    });
    var us = Gs(674),
      ns = Gs(405),
      cs = Gs(2473),
      Es = Gs(39667);
    const Ks = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      bs = 41;

    function os(ss) {
      return `bolder ${ss}px 'Jetbrains Mono'`
    }

    function Zs(ss) {
      return "object" === typeof ss && null !== ss
    }

    function Us(ss, ws) {
      const Gs = "number" === typeof ss ? ss : "string" === typeof ss ? Number(ss.replace("px", "")) : NaN;
      return Number.isFinite(Gs) && Gs > 0 ? Gs : ws
    }

    function Ps(ss) {
      return Zs(ss) ? ss : void 0
    }

    function xs(ss) {
      const ws = "number" === typeof ss ? us.B[ss] : ss;
      return "string" === typeof ws && Object.hasOwn(us.i, ws) ? us.i[ws] : void 0
    }

    function qs(ss, ws) {
      return "string" === typeof ss ? ss : Zs(ss) ? "string" === typeof ss.translationKey ? ws.translate(ss.translationKey, ss.params).map((ss => "string" === typeof ss ? ss : ss.icon)).join("") : "string" === typeof ss.entityName ? ws.shownPlayerName(ss.entityName) : "" : void 0 === ss || null === ss ? "" : String(ss)
    }

    function ks(ss, ws, Gs, us) {
      if (!Array.isArray(ss)) return [];
      const cs = [];
      for (const os of ss) {
        var Es, bs;
        if (Zs(os) && "chatTag" in os) {
          cs.push({
            kind: "rank",
            rank: os
          });
          continue
        }
        if (Zs(os) && "icon" in os && !("mainRGB" in os)) {
          const ss = Ps(os.style);
          cs.push({
            kind: "icon",
            icon: String(os.icon),
            size: Us(null === ss || void 0 === ss ? void 0 : ss.fontSize, Ks.DEFAULT_FONT_SIZE),
            colour: (0, ns.$b)(ss)
          });
          continue
        }
        if (Zs(os) && (0, ns.xb)(os)) {
          cs.push({
            kind: "text",
            text: "",
            size: ws,
            colour: us
          });
          continue
        }
        let ss, xs;
        Zs(os) && (0, ns.vb)(os) ? (ss = Gs.keyBindingText(String(os.action)), xs = Ps(os.style)) : Zs(os) && "str" in os ? (ss = os.str, xs = Ps(os.style)) : ss = os;
        const ks = Us(null === (Es = xs) || void 0 === Es ? void 0 : Es.fontSize, ws),
          Qs = null !== (bs = (0, ns.$b)(xs)) && void 0 !== bs ? bs : us;
        if (Zs(ss) && "string" === typeof ss.translationKey) {
          const ws = Gs.translate(ss.translationKey, ss.params);
          if (ws.some((ss => "string" !== typeof ss))) {
            for (const ss of ws) cs.push("string" === typeof ss ? {
              kind: "text",
              text: ss,
              size: ks,
              colour: Qs
            } : {
              kind: "icon",
              icon: ss.icon,
              size: ks
            });
            continue
          }
        }
        cs.push({
          kind: "text",
          text: qs(ss, Gs),
          size: ks,
          colour: Qs
        })
      }
      return cs
    }

    function Qs(ss) {
      return void 0 !== ss && "rank" !== ss.kind
    }

    function Ms(ss, ws) {
      const Gs = Qs(ss),
        us = Qs(ws);
      return void 0 === ss && !us || !Gs && void 0 === ws ? 0 : Gs !== us ? .5 * Ks.HORIZONTAL_PADDING : 0
    }

    function ls(ss) {
      return "rank" === ss.kind ? Ks.DEFAULT_FONT_SIZE : ss.size
    }

    function Cs(ss, ws, Gs) {
      return "icon" === ss.kind ? ss.size : "rank" === ss.kind ? ss.rank.icon === us.o ? cs.d + Ks.HORIZONTAL_PADDING : function(ss, ws) {
        const Gs = ws.rankIcon(ss.rank.icon);
        return Gs ? bs * (Gs.width / Gs.height) : bs
      }(ss, Gs) + Ks.HORIZONTAL_PADDING : (Gs.glyphsShown(ss.text), ws.font = os(ss.size), ws.measureText(ss.text).width)
    }

    function ms(ss, ws, Gs) {
      if (0 === ss.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let us = 0;
      for (const Es of ss) us = Math.max(us, ls(Es));
      const ns = [];
      let cs = Ms(void 0, ss[0]);
      for (let Es = 0; Es < ss.length; Es++) {
        const us = cs;
        cs += Cs(ss[Es], ws, Gs), cs += Ms(ss[Es], ss[Es + 1]), ns.push({
          x: us,
          width: cs - us
        })
      }
      return {
        width: cs,
        height: us + Ks.VERTICAL_PADDING,
        sizes: ns
      }
    }

    function gs(ss, ws, Gs, us, ns, cs, Es) {
      ws += Ms(void 0, ss[0]);
      for (let Ks = 0; Ks < ss.length; Ks++) {
        const bs = rs(ss[Ks], ws, Gs, us, ns, cs, Es);
        ws += 0 === bs ? 0 : bs + Ms(ss[Ks], ss[Ks + 1])
      }
    }

    function rs(ss, ws, Gs, ns, Zs, Us, Ps, xs) {
      var qs;
      if ("icon" === ss.kind) {
        const us = (0, Es.f)(ss.icon);
        var ks;
        if (us) return function(ss, ws, Gs, us, ns, cs) {
          const Es = us / Math.max(ss.width, ss.height);
          ys(cs, new Path2D(ss.path), ws + (us - ss.width * Es) / 2, Gs + (us - ss.height * Es) / 2, Es, ns, "black")
        }(us, ws, Gs + Ks.VERTICAL_PADDING / 2, ss.size, null !== (ks = ss.colour) && void 0 !== ks ? ks : "white", Zs), ss.size;
        const ns = Us.iconImage(ss.icon);
        return ns && Ps.push({
          image: ns,
          x: ws,
          y: Gs + Ks.VERTICAL_PADDING / 2,
          size: ss.size
        }), ss.size
      }
      if ("rank" === ss.kind) {
        const Es = null !== xs && void 0 !== xs ? xs : Cs(ss, Zs, Us);
        return function(ss, ws, Gs, ns, Es, Ks, os) {
          var Zs, Us;
          const {
            rank: Ps
          } = ss;
          if (Ps.icon === us.o) return void(0, cs.j)(Ks, ws, Gs, ns, Es, ((ss, ws, Gs, us, ns, cs) => {
            ys(Ks, ss, ws, Gs, us, ns, cs)
          }));
          Ks.fillStyle = Ps.mainRGB, Ks.fillRect(ws, Gs, ns, Es);
          const xs = os.rankIcon(Ps.icon);
          if (!xs) return;
          const qs = bs / xs.height,
            ks = ws + (ns - xs.width * qs) / 2,
            Qs = Gs + (Es - bs) / 2;
          ys(Ks, new Path2D(xs.path), ks, Qs, qs, (null === (Zs = Ps.nameTag) || void 0 === Zs ? void 0 : Zs.iconRGB) || "white", (null === (Us = Ps.nameTag) || void 0 === Us ? void 0 : Us.iconShadowRGB) || "black")
        }(ss, ws, Gs, Es, ns, Zs, Us), Es
      }
      if (0 === ss.text.length) return 0;
      const Qs = os(ss.size);
      Zs.font = Qs;
      const Ms = null !== xs && void 0 !== xs ? xs : Zs.measureText(ss.text).width;
      return function(ss, ws, Gs, us, ns, cs) {
        const Es = Ks.TEXT_SHADOW_WIDTH;
        cs.font = us, cs.fillStyle = "black";
        for (const Ks of [-1, 1])
          for (const us of [-1, 1]) cs.fillText(ss, ws + Es * Ks, Gs + Es * us);
        cs.fillStyle = ns, cs.fillText(ss, ws, Gs)
      }(ss.text, ws, Gs + ns - Ks.VERTICAL_PADDING + 5, Qs, null !== (qs = ss.colour) && void 0 !== qs ? qs : "white", Zs), Ms
    }

    function Ds(ss, ws) {
      for (const {
          image: Gs,
          x: us,
          y: ns,
          size: cs
        }
        of ss) ws.imageSmoothingEnabled = !1, ws.drawImage(Gs, us, ns, cs, cs)
    }

    function ys(ss, ws, Gs, us, ns, cs, Es) {
      const bs = Ks.TEXT_SHADOW_WIDTH;
      for (const Ks of [-1, 1])
        for (const cs of [-1, 1]) Fs(ss, ws, Gs + bs * Ks, us + bs * cs, ns, Es);
      Fs(ss, ws, Gs, us, ns, cs)
    }

    function Fs(ss, ws, Gs, us, ns, cs) {
      ss.save(), ss.translate(Gs, us), ss.scale(ns, ns), ss.fillStyle = cs, ss.fill(ws), ss.restore()
    }
  },
  39735: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => uw,
      h: () => bw,
      l: () => ds,
      n: () => sw,
      p: () => ww,
      q: () => Gw,
      u: () => Uw,
      w: () => is,
      A: () => Xs
    });
    var us = Gs(6278),
      ns = Gs(6302),
      cs = Gs(37345),
      Es = Gs(5624),
      Ks = Gs(5616),
      bs = Gs(1667),
      os = Gs(39644),
      Zs = Gs(100),
      Us = Gs(1449),
      Ps = Gs(39681),
      xs = Gs(39744),
      qs = Gs(418),
      ks = Gs(39748);
    const Qs = "Jetbrains Mono",
      Ms = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      ls = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Cs(ss) {
      return ss.split(",").map((ss => {
        const [ws, Gs = ws] = ss.slice(2).split("-");
        return [parseInt(ws, 16), parseInt(Gs, 16)]
      }))
    }
    const ms = {
        latin: Cs(Ms),
        rest: Cs(ls)
      },
      gs = new RegExp(`[${ms.rest.map((ss=>{let[ws,Gs]=ss;return`\\u{${ws.toString(16)}}-\\u{${Gs.toString(16)}}`})).join("")}]`, "u");

    function rs(ss) {
      return ws => {
        console.warn(`[bloxd-wasm-client] the text font's ${ss} file did not load`, ws)
      }
    }
    const Ds = ["latin", "rest"];
    const ys = new Set,
      Fs = new Set;
    let zs = !1;
    var Os = Gs(39771),
      Is = Gs(10654),
      es = Gs(10062),
      Bs = Gs(10230),
      Hs = Gs(10362),
      Ts = Gs(10496),
      hs = Gs(10512),
      Ss = Gs(10528),
      ts = Gs(39667);
    const Rs = {
        youtube: Is.f,
        "person-military-pointing": es.e,
        sparkle: Bs.d,
        user: Hs.g,
        wifi: Ts.faWifi,
        wrench: hs.e,
        zap: Ss.c,
        ...Ps.e
      },
      Ws = new Map(Object.entries(Rs).map((ss => {
        let [ws, Gs] = ss;
        return [ws, (0, ts.b)(Gs)]
      })));
    let Vs = !1;
    const Ls = new Set;
    const ps = 397,
      vs = 1,
      Ys = {
        translate: ss => [ss],
        keyBindingText: ss => ss,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let as = null,
      fs = 0,
      Ns = "none";

    function Xs() {
      return fs
    }
    const As = new Set;

    function ds(ss) {
      return As.add(ss), () => {
        As.delete(ss)
      }
    }

    function is() {
      fs++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (ys.clear(), Fs.clear(), zs = !1, Ns = "all") : "none" === Ns && (Ns = "notBoards");
      for (const ss of As) ss()
    }(0, Ps.j)((() => {
      is(!1)
    })), (0, bs.s)((() => {
      (function() {
        const ss = Vs;
        return Vs = !1, ss
      })() && is(!1)
    }));
    const sw = new class {
      constructor(ss) {
        this.loaded = ss, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Qs, `url(${(0,ks.f)()}) format("woff2")`, {
            unicodeRange: Ms
          }).load().then((ss => {
            document.fonts.add(ss), this.land("latin")
          }), rs("Latin"));
          const ss = new FontFace(Qs, `url(${(0,ks.i)()}) format("woff2")`, {
            unicodeRange: ls,
            display: "swap"
          });
          document.fonts.add(ss), ss.loaded.then((() => {
            this.land("rest")
          }), rs("rest")), this.rest = ss, this.restWanted && ss.load()
        }
        return this.latin
      }
      land(ss) {
        this.landed.add(ss), this.loaded(ss)
      }
      drawsWithout(ss, ws) {
        return !this.landed.has(ss) && ("latin" === ss || gs.test(ws) || ws.includes("\\u"))
      }
      loadRest() {
        var ss;
        this.restWanted || (this.restWanted = !0, null === (ss = this.rest) || void 0 === ss || ss.load())
      }
      async untilLoadedFor(ss) {
        await this.load(), this.loadFor(ss), await document.fonts.load(`16px '${Qs}'`, ss).catch((ws => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ss, ws)
        }))
      }
      loadFor(ss) {
        !this.restWanted && gs.test(ss) && this.loadRest()
      }
    }((ss => {
      is(function(ss) {
        return ys.has(ss)
      }(ss))
    }));

    function ww(ss) {
      Object.assign(Ys, ss), Ys.loadsFontRest && sw.loadRest(), is(!1)
    }

    function Gw(ss) {
      if (ss === as) return;
      const ws = as;
      as = ss,
        function(ss) {
          if (zs) return !0;
          const ws = ss.flatMap((ss => null === ss ? [] : [(0, qs.xc)(ss)]));
          for (const Gs of Fs)
            for (const ss of ws)
              if (Gs.includes(ss)) return !0;
          return !1
        }([ws, ss]) && is()
    }

    function uw(ss) {
      if ("none" === Ns || null === ss) return;
      ss(ps, "all" === Ns ? 0 : vs, new Uint8Array(0)) && (Ns = "none")
    }
    const nw = new Map,
      Ew = new Map;

    function Jw(ss, ws, Gs) {
      var us;
      const ns = Gs ? `${ss}#${Gs.join(",")}` : ss,
        cs = nw.get(ns);
      if (cs) return cs.image;
      const Es = {
        image: null !== (us = Ew.get(ns)) && void 0 !== us ? us : null
      };
      return nw.set(ns, Es), ws().then((async ss => {
        if (null === ss) return null;
        const ws = new Image;
        ws.crossOrigin = "anonymous", ws.src = ss, await ws.decode();
        const us = await createImageBitmap(ws);
        if (!Gs) return us;
        try {
          return function(ss, ws) {
            let [Gs, us, ns] = ws;
            const cs = (0, os.i)(ss.width, ss.height),
              {
                canvas: Es
              } = cs;
            return cs.drawImage(ss, 0, 0), cs.globalCompositeOperation = "multiply", cs.fillStyle = `rgb(${Gs}, ${us}, ${ns})`, cs.fillRect(0, 0, Es.width, Es.height), cs.globalCompositeOperation = "destination-in", cs.drawImage(ss, 0, 0), Es
          }(us, Gs)
        } finally {
          us.close()
        }
      })).then((ss => {
        nw.get(ns) === Es && Ew.delete(ns), ss !== Es.image && (Es.image = ss, is(!1))
      }), (ws => {
        console.warn(`[bloxd-wasm-client] text icon ${ss} did not load`, ws), nw.get(ns) === Es && (nw.delete(ns), Ew.delete(ns), null !== Es.image && is(!1))
      })), Es.image
    }(0, xs.c)((() => {
      Ew.clear();
      for (const [ss, {
          image: ws
        }] of nw) null !== ws && Ew.set(ss, ws);
      nw.clear(), is(!1)
    }));
    const Kw = new Set(us.e),
      jw = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function bw() {
      (0, Os.c)().catch((() => {}))
    }

    function ow(ss) {
      return Kw.has(ss) ? Jw(`icon:${ss}`, (async () => {
        var ws, Gs;
        return null !== (ws = null === (Gs = (0, xs.k)()) || void 0 === Gs ? void 0 : Gs.textureUrl(ss)) && void 0 !== ws ? ws : (await (0, Os.b)()).ingameIconUrl(ss)
      })) : null
    }
    let Zw = "unasked";
    const Uw = {
      get canSeeRealPlayerNames() {
        return Zs.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Zs.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return as
      },
      shownPlayerName: ss => (0, Us.g)(ss, Ys.hiddenNames),
      translate: (ss, ws) => {
        const Gs = "object" === typeof ws && null !== ws ? ws : void 0;
        return Ys.translate(ss, (0, Us.k)(Gs, Ys.hiddenNames))
      },
      keyBindingText: ss => Ys.keyBindingText(ss),
      socialBadge: ss => Ys.socialBadge(ss, Ys.hiddenNames),
      iconImage: function(ss) {
        if (Kw.has(ss)) return ow(ss);
        if ("unasked" === Zw && (Zw = "loading", (0, Ks.c)().then((() => {
            Zw = "in", is(!1)
          }), (ss => {
            Zw = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ss)
          }))), "in" !== Zw) return null;
        const ws = (0, Es.c)(ss),
          Gs = void 0 === ws ? void 0 : (0, cs.itemTypeNameOf)(ws);
        if ("Gun" === Gs) return null;
        const us = (0, Ks.b)(ss),
          bs = void 0 !== Gs && jw.has(Gs);
        if (bs && void 0 === us) return null;
        const os = void 0 !== ws && "GrayscaleArmour" === (0, cs.itemTypeOf)(ws) || Object.hasOwn(ns.e, ss),
          Zs = null !== us && void 0 !== us ? us : ss;
        return Jw(bs ? `block:${Zs}` : `item:${Zs}`, (async () => {
          var ss, ws;
          const Gs = (0, xs.k)(),
            us = await (0, Os.c)();
          return null !== (ss = null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.textureUrl(Zs)) && void 0 !== ws ? ws : us.itemSpriteUrl(Zs)) && void 0 !== ss ? ss : bs ? null : us.notFoundUrl()
        }), os ? (0, ns.h)(ss) : void 0)
      },
      effectImage: ow,
      rankIcon: function(ss) {
        const ws = Ws.get(ss);
        if (ws) return ws;
        const Gs = (0, bs.h)(ss, (0, bs.k)(ss));
        if (!Gs) return (0, bs.i)("brands") && (0, bs.i)("solid") ? Ls.has(ss) || (Ls.add(ss), console.warn(`[bloxd-wasm-client] unknown rank icon "${ss}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Vs = !0, null;
        const us = (0, ts.b)(Gs);
        return Ws.set(ss, us), us
      },
      glyphsShown: ss => {
        sw.loadFor(ss)
      },
      boardDrawn: (ss, ws) => {
        ! function(ss, ws, Gs) {
          for (const us of Ds) Gs.drawsWithout(us, ss) && ys.add(us);
          !ws || zs || Fs.has(ss) || (Fs.add(ss), Fs.size > 64 && (Fs.clear(), zs = !0))
        }(ss, ws, sw)
      }
    }
  },
  39748: (ss, ws, Gs) => {
    function us() {
      return Gs(39755)
    }

    function ns() {
      return Gs(39764)
    }

    function cs(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    Gs.d(ws, {
      d: () => cs,
      f: () => us,
      i: () => ns
    })
  },
  39755: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39764: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);