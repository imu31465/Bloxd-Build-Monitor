export const id = 269;
export const ids = [269];
export const modules = {
  39032: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => Ps
    });
    var ks = ts(5219);
    let os = null,
      Es = null;

    function Ps() {
      return Es ??= ts.e(267).then((() => ts(38868))).then((ss => {
        let {
          ITEM_SPRITES: Cs,
          ITEM_SPRITES_WITHOUT_FILE: ts,
          ITEM_FILES_WITHOUT_SPRITE: Es
        } = ss;
        os = function(ss, Cs, ts) {
          const os = new Set,
            Es = (0, ks.E)(Cs);
          let Ps = 0;
          for (const [ks, Os] of ss.entries()) ks === Es[Ps] ? Ps++ : os.add(Os);
          if ("" !== ts)
            for (const Os of ts.split(ks.w)) os.add(Os);
          return os
        }(Cs.split(ks.w), ts, Es)
      }), (ss => {
        throw Es = null, ss
      })), Es
    }

    function Os(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = os) || void 0 === ts ? void 0 : ts.has(ss)) && void 0 !== Cs && Cs
    }
  },
  38924: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => us,
      e: () => Gs,
      h: () => as,
      j: () => Fs
    });
    var ks = ts(38928),
      os = ts(8860),
      Es = ts(8952),
      Ps = ts(38936),
      Os = ts(38940),
      zs = ts(38949),
      hs = ts(9305),
      ps = ts(9428),
      xs = ts(38956),
      Ds = ts(9657),
      qs = ts(8712),
      fs = ts(9920),
      Hs = ts(38964),
      Ts = ts(38972),
      Ms = ts(9941),
      ws = ts(38981),
      Xs = ts(38987),
      As = ts(404);
    const Ss = {
        redTeam: Es.f,
        blueTeam: Ts.f,
        greenTeam: Xs.f,
        yellowTeam: Ms.f,
        cyanTeam: zs.f,
        whiteTeam: qs.faPlus,
        pinkTeam: ps.e,
        grayTeam: xs.e,
        blackTeam: Hs.f,
        orangeTeam: ws.f,
        lilacTeam: Ps.c,
        purpleTeam: Ds.g,
        magentaTeam: Os.c,
        brownTeam: ks.d,
        limeTeam: os.faBolt,
        lightGrayTeam: hs.g,
        lightBlueTeam: fs.d
      },
      us = Object.fromEntries(Object.values(Ss).map((ss => [ns(ss), ss])));

    function ns(ss) {
      return `team-${ss.iconName}`
    }
    const vs = new Map;
    for (const [Bs, bs] of Object.entries(Ss)) {
      const ss = ns(bs),
        Cs = As.I[Bs];
      Cs && vs.set(Cs.toLowerCase(), {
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
    let ls = !1;
    const Vs = new Set;

    function Gs(ss) {
      if (ss !== ls) {
        ls = ss;
        for (const ss of Vs) ss()
      }
    }

    function as(ss) {
      var Cs;
      return "string" === typeof ss && ls && null !== (Cs = vs.get(ss.toLowerCase())) && void 0 !== Cs ? Cs : null
    }

    function Fs(ss) {
      return Vs.add(ss), () => {
        Vs.delete(ss)
      }
    }
  },
  38918: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      d: () => Ps
    });
    var ks = ts(10026);

    function os(ss) {
      const [Cs, ts, , , ks] = ss.icon;
      return {
        width: Cs,
        height: ts,
        path: "string" === typeof ks ? ks : ks.join(" ")
      }
    }
    const Es = new Map([
      ["trophy", os(ks.d)]
    ]);

    function Ps(ss) {
      var Cs;
      return null !== (Cs = Es.get(ss)) && void 0 !== Cs ? Cs : null
    }
  },
  39006: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      g: () => zs,
      j: () => Os,
      n: () => hs
    });
    var ks = ts(2360);
    let os = null,
      Es = 0;
    const Ps = new Set;

    function Os() {
      return os
    }

    function zs() {
      return Es
    }

    function hs(ss) {
      os = ss, Es++, (0, ks.d)();
      for (const Cs of Ps) Cs()
    }

    function ps(ss) {
      Ps.add(ss)
    }
  },
  39024: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      g: () => Os
    });
    var ks = ts(39032);
    let os = null,
      Es = null;

    function Ps() {
      return os ??= ts.e(81).then((() => ts(44733))).catch((ss => {
        throw os = null, ss
      })), os
    }

    function Os() {
      return Es ??= Promise.all([Ps(), (0, ks.e)()]).then((ss => {
        let [Cs] = ss;
        return Cs
      }), (ss => {
        throw Es = null, ss
      })), Es
    }
  },
  38922: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ss
    });
    var ks = ts(5910),
      os = ts(1478),
      Es = ts(685),
      Ps = ts(2425),
      Os = ts(38924),
      zs = ts(38915);
    const hs = 10,
      ps = 3,
      xs = 3,
      Ds = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      qs = 64,
      fs = 69;

    function Hs(ss) {
      return "object" !== typeof ss || null === ss || Array.isArray(ss) ? void 0 : ss
    }
    const Ts = new Set(ks.b);

    function Ms(ss, Cs) {
      return "string" === typeof ss ? (0, zs.v)(ss, Cs) : Cs
    }

    function ws(ss) {
      return Ms(ss.width, ps)
    }

    function Xs(ss, Cs) {
      var ts;
      const ks = null !== (ts = ss.applyTo) && void 0 !== ts ? ts : "both";
      return "both" === ks || ks === Cs
    }

    function As(ss) {
      const Cs = ws(ss);
      return "glow" === ss.style ? Cs * xs : Math.ceil(Cs / 2) + 1
    }

    function Ss(ss, Cs, ts) {
      var ks, ps;
      const Ss = null !== (ks = Hs(ss.info)) && void 0 !== ks ? ks : {},
        us = "string" === typeof ss.name ? ss.name : "",
        ns = Ss.subtitle;
      if (Array.isArray(Ss.content) && 0 === Ss.content.length && !(Array.isArray(ns) && ns.length > 0)) return null;
      const vs = "number" === typeof ss.hideNameSeed ? ss.hideNameSeed : null,
        ls = "" === us || !0 === ss.mesh ? us : (0, os.d)(us, !ts.canSeeRealPlayerNames, vs);
      if (!ls && !Ss.content) return null;
      const Vs = "string" === typeof ss.colour ? ss.colour : "default",
        Gs = Object.hasOwn(Es.B, Vs) ? Es.B[Vs] : void 0,
        as = Ss.content ? (0, zs.i)(Ss.content, zs.d.DEFAULT_FONT_SIZE, ts, Gs) : [{
          kind: "text",
          text: ls,
          size: zs.d.DEFAULT_FONT_SIZE,
          colour: Gs
        }],
        Fs = [],
        Bs = "boolean" === typeof ss.player ? ss.player : Array.isArray(ss.ranks),
        bs = Bs ? (0, Os.h)(Ss.backgroundColor) : null;
      bs && Fs.push({
        kind: "rank",
        rank: bs
      });
      for (const os of Array.isArray(ss.ranks) ? ss.ranks : []) {
        const ss = (0, zs.z)(os);
        null !== ss && void 0 !== ss && ss.nameTag && ss.visible && Fs.push({
          kind: "rank",
          rank: ss
        })
      }
      Fs.push(...as);
      const cs = Bs && "" !== us ? ts.socialBadge(us) : null;
      null !== cs && Fs.push({
        kind: "rank",
        rank: Ps.j[cs]
      }), "number" === typeof ss.kx && Fs.push({
        kind: "text",
        text: ` ${ss.kx}m`,
        size: zs.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Ks = ns ? (0, zs.i)(ns, zs.d.DEFAULT_SUBTITLE_FONT_SIZE, ts) : null,
        Rs = "string" === typeof Ss.backgroundColor ? Ss.backgroundColor : "#22283b",
        Ls = "string" === typeof Ss.subtitleBackgroundColor ? Ss.subtitleBackgroundColor : "#1a1e2d",
        gs = Hs(Ss.healthbar),
        Us = Hs(Ss.border),
        ys = Array.isArray(ss.effects) ? ss.effects.filter((ss => "string" === typeof ss && Ts.has(ss))) : [],
        Ws = "number" === typeof ss.health ? Math.max(0, Math.min(1, ss.health)) : null,
        is = (0, zs.h)(Fs, Cs, ts),
        rs = (0, zs.h)(null !== Ks && void 0 !== Ks ? Ks : [], Cs, ts),
        Zs = {
          width: zs.d.EFFECT_ICON_SIZE * ys.length,
          height: ys.length > 0 ? zs.d.EFFECT_ICON_SIZE : 0
        },
        Qs = Us && Xs(Us, "nametag") ? As(Us) : 0,
        Is = Ms(null === gs || void 0 === gs ? void 0 : gs.height, hs),
        Ys = Us && Xs(Us, "healthbar") ? As(Us) : 0,
        ds = "never" === (null !== (ps = null === gs || void 0 === gs ? void 0 : gs.display) && void 0 !== ps ? ps : "onDamage") ? 0 : Is + Ys,
        es = Math.max(Zs.height, Qs),
        Ns = Math.max(zs.d.VERTICAL_PADDING, ds, Qs);
      let ms = Math.max(is.width, rs.width, Zs.width);
      if (Us) {
        const ss = As(Us) + zs.d.HORIZONTAL_PADDING / 2;
        ms = Math.max(ms, Math.max(is.width, rs.width) + zs.d.HORIZONTAL_PADDING + 2 * ss)
      }
      const sC = is.height + rs.height + es + Ns,
        CC = is.width + zs.d.HORIZONTAL_PADDING,
        tC = rs.width + zs.d.HORIZONTAL_PADDING,
        kC = Math.max(CC, tC),
        oC = (ms - kC) / 2,
        EC = Math.max(Zs.height, Qs);
      return {
        width: ms,
        height: sC,
        draw: ss => {
          const Cs = [];
          if (ss.fillStyle = Rs, ss.fillRect(oC, EC, kC, is.height), (0, zs.s)(Fs, (ms - CC) / 2 + zs.d.HORIZONTAL_PADDING / 2, EC, is.height, ss, ts, Cs), Ks) {
            const ks = EC + is.height;
            ss.fillStyle = Ls, ss.fillRect(oC, ks, kC, rs.height), (0, zs.s)(Ks, (ms - tC) / 2 + zs.d.HORIZONTAL_PADDING / 2, ks, rs.height, ss, ts, Cs)
          }
          let ks = null;
          if (null !== Ws) {
            const Cs = sC - Is - Ys;
            null !== gs && void 0 !== gs && gs.backgroundColour && (ss.fillStyle = gs.backgroundColour, ss.fillRect(oC, Cs, kC, Is)), ss.fillStyle = function(ss, Cs) {
              const ts = null === ss || void 0 === ss ? void 0 : ss.foregroundColour;
              if ("string" === typeof ts) return ts;
              const ks = [...Array.isArray(ts) && ts.length > 0 ? ts : Ds].sort(((ss, Cs) => ss.healthFraction - Cs.healthFraction)),
                os = ks.find((ss => Cs <= ss.healthFraction));
              return (null !== os && void 0 !== os ? os : ks[ks.length - 1]).colour
            }(gs, Ws), ss.fillRect(oC, Cs, Math.round(kC * Ws), Is), ks = {
              x: oC,
              y: Cs,
              width: kC,
              height: Is
            }
          }
          if (Us) {
            const Cs = [];
            Xs(Us, "nametag") && Cs.push({
              x: oC,
              y: EC,
              width: kC,
              height: is.height + (Ks ? rs.height : 0)
            }), ks && Xs(Us, "healthbar") && Cs.push(ks), Cs.length > 0 && function(ss, Cs, ts) {
              const ks = ws(Cs),
                os = ks / 2,
                Es = ss => ss.width > 0 && ss.height > 0,
                Ps = ts.map((ss => ({
                  x: ss.x + os,
                  y: ss.y + os,
                  width: ss.width - ks,
                  height: ss.height - ks
                }))).filter(Es);
              if (0 === Ps.length) return;
              const Os = Cs => {
                const ts = Cs.filter(Es);
                if (0 !== ts.length) {
                  ss.beginPath();
                  for (const Cs of ts) ss.rect(Cs.x, Cs.y, Cs.width, Cs.height);
                  ss.stroke()
                }
              };
              if (ss.save(), ss.strokeStyle = Cs.colour, ss.lineWidth = ks, ss.lineJoin = "round", "glow" === Cs.style) ss.shadowColor = Cs.colour, ss.shadowBlur = ks * xs, Os(Ps), Os(Ps);
              else if ("double" === Cs.style) {
                Os(Ps);
                const ss = ks + 2;
                Os(Ps.map((Cs => ({
                  x: Cs.x + ss,
                  y: Cs.y + ss,
                  width: Cs.width - 2 * ss,
                  height: Cs.height - 2 * ss
                }))))
              } else Os(Ps);
              ss.restore()
            }(ss, Us, Cs)
          }(0, zs.k)(Cs, ss);
          for (let os = 0; os < ys.length; os++) {
            const Cs = ts.effectImage(ys[os]);
            Cs && (ss.imageSmoothingEnabled = !1, ss.drawImage(Cs, 5 + fs * os, 5, qs, qs))
          }
        }
      }
    }
  },
  38915: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      h: () => As,
      i: () => Hs,
      k: () => ns,
      o: () => us,
      s: () => Ss,
      v: () => xs,
      z: () => qs
    });
    var ks = ts(685),
      os = ts(392),
      Es = ts(2509),
      Ps = ts(38918);
    const Os = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      zs = 41;

    function hs(ss) {
      return `bolder ${ss}px 'Jetbrains Mono'`
    }

    function ps(ss) {
      return "object" === typeof ss && null !== ss
    }

    function xs(ss, Cs) {
      const ts = "number" === typeof ss ? ss : "string" === typeof ss ? Number(ss.replace("px", "")) : NaN;
      return Number.isFinite(ts) && ts > 0 ? ts : Cs
    }

    function Ds(ss) {
      return ps(ss) ? ss : void 0
    }

    function qs(ss) {
      const Cs = "number" === typeof ss ? ks.F[ss] : ss;
      return "string" === typeof Cs && Object.hasOwn(ks.k, Cs) ? ks.k[Cs] : void 0
    }

    function fs(ss, Cs) {
      return "string" === typeof ss ? ss : ps(ss) ? "string" === typeof ss.translationKey ? Cs.translate(ss.translationKey, ss.params).map((ss => "string" === typeof ss ? ss : ss.icon)).join("") : "string" === typeof ss.entityName ? Cs.shownPlayerName(ss.entityName) : "" : void 0 === ss || null === ss ? "" : String(ss)
    }

    function Hs(ss, Cs, ts, ks) {
      if (!Array.isArray(ss)) return [];
      const Es = [];
      for (const hs of ss) {
        var Ps, zs;
        if (ps(hs) && "chatTag" in hs) {
          Es.push({
            kind: "rank",
            rank: hs
          });
          continue
        }
        if (ps(hs) && "icon" in hs && !("mainRGB" in hs)) {
          const ss = Ds(hs.style);
          Es.push({
            kind: "icon",
            icon: String(hs.icon),
            size: xs(null === ss || void 0 === ss ? void 0 : ss.fontSize, Os.DEFAULT_FONT_SIZE),
            colour: (0, os.jc)(ss)
          });
          continue
        }
        if (ps(hs) && (0, os.Bb)(hs)) {
          Es.push({
            kind: "text",
            text: "",
            size: Cs,
            colour: ks
          });
          continue
        }
        let ss, qs;
        ps(hs) && (0, os.yb)(hs) ? (ss = ts.keyBindingText(String(hs.action)), qs = Ds(hs.style)) : ps(hs) && "str" in hs ? (ss = hs.str, qs = Ds(hs.style)) : ss = hs;
        const Hs = xs(null === (Ps = qs) || void 0 === Ps ? void 0 : Ps.fontSize, Cs),
          Ts = null !== (zs = (0, os.jc)(qs)) && void 0 !== zs ? zs : ks;
        if (ps(ss) && "string" === typeof ss.translationKey) {
          const Cs = ts.translate(ss.translationKey, ss.params);
          if (Cs.some((ss => "string" !== typeof ss))) {
            for (const ss of Cs) Es.push("string" === typeof ss ? {
              kind: "text",
              text: ss,
              size: Hs,
              colour: Ts
            } : {
              kind: "icon",
              icon: ss.icon,
              size: Hs
            });
            continue
          }
        }
        Es.push({
          kind: "text",
          text: fs(ss, ts),
          size: Hs,
          colour: Ts
        })
      }
      return Es
    }

    function Ts(ss) {
      return void 0 !== ss && "rank" !== ss.kind
    }

    function Ms(ss, Cs) {
      const ts = Ts(ss),
        ks = Ts(Cs);
      return void 0 === ss && !ks || !ts && void 0 === Cs ? 0 : ts !== ks ? .5 * Os.HORIZONTAL_PADDING : 0
    }

    function ws(ss) {
      return "rank" === ss.kind ? Os.DEFAULT_FONT_SIZE : ss.size
    }

    function Xs(ss, Cs, ts) {
      return "icon" === ss.kind ? ss.size : "rank" === ss.kind ? ss.rank.icon === ks.r ? Es.d + Os.HORIZONTAL_PADDING : function(ss, Cs) {
        const ts = Cs.rankIcon(ss.rank.icon);
        return ts ? zs * (ts.width / ts.height) : zs
      }(ss, ts) + Os.HORIZONTAL_PADDING : (ts.glyphsShown(ss.text), Cs.font = hs(ss.size), Cs.measureText(ss.text).width)
    }

    function As(ss, Cs, ts) {
      if (0 === ss.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let ks = 0;
      for (const Ps of ss) ks = Math.max(ks, ws(Ps));
      const os = [];
      let Es = Ms(void 0, ss[0]);
      for (let Ps = 0; Ps < ss.length; Ps++) {
        const ks = Es;
        Es += Xs(ss[Ps], Cs, ts), Es += Ms(ss[Ps], ss[Ps + 1]), os.push({
          x: ks,
          width: Es - ks
        })
      }
      return {
        width: Es,
        height: ks + Os.VERTICAL_PADDING,
        sizes: os
      }
    }

    function Ss(ss, Cs, ts, ks, os, Es, Ps) {
      Cs += Ms(void 0, ss[0]);
      for (let Os = 0; Os < ss.length; Os++) {
        const zs = us(ss[Os], Cs, ts, ks, os, Es, Ps);
        Cs += 0 === zs ? 0 : zs + Ms(ss[Os], ss[Os + 1])
      }
    }

    function us(ss, Cs, ts, os, ps, xs, Ds, qs) {
      var fs;
      if ("icon" === ss.kind) {
        const ks = (0, Ps.d)(ss.icon);
        var Hs;
        if (ks) return function(ss, Cs, ts, ks, os, Es) {
          const Ps = ks / Math.max(ss.width, ss.height);
          vs(Es, new Path2D(ss.path), Cs + (ks - ss.width * Ps) / 2, ts + (ks - ss.height * Ps) / 2, Ps, os, "black")
        }(ks, Cs, ts + Os.VERTICAL_PADDING / 2, ss.size, null !== (Hs = ss.colour) && void 0 !== Hs ? Hs : "white", ps), ss.size;
        const os = xs.iconImage(ss.icon);
        return os && Ds.push({
          image: os,
          x: Cs,
          y: ts + Os.VERTICAL_PADDING / 2,
          size: ss.size
        }), ss.size
      }
      if ("rank" === ss.kind) {
        const Ps = null !== qs && void 0 !== qs ? qs : Xs(ss, ps, xs);
        return function(ss, Cs, ts, os, Ps, Os, hs) {
          var ps, xs;
          const {
            rank: Ds
          } = ss;
          if (Ds.icon === ks.r) return void(0, Es.g)(Os, Cs, ts, os, Ps, ((ss, Cs, ts, ks, os, Es) => {
            vs(Os, ss, Cs, ts, ks, os, Es)
          }));
          Os.fillStyle = Ds.mainRGB, Os.fillRect(Cs, ts, os, Ps);
          const qs = hs.rankIcon(Ds.icon);
          if (!qs) return;
          const fs = zs / qs.height,
            Hs = Cs + (os - qs.width * fs) / 2,
            Ts = ts + (Ps - zs) / 2;
          vs(Os, new Path2D(qs.path), Hs, Ts, fs, (null === (ps = Ds.nameTag) || void 0 === ps ? void 0 : ps.iconRGB) || "white", (null === (xs = Ds.nameTag) || void 0 === xs ? void 0 : xs.iconShadowRGB) || "black")
        }(ss, Cs, ts, Ps, os, ps, xs), Ps
      }
      if (0 === ss.text.length) return 0;
      const Ts = hs(ss.size);
      ps.font = Ts;
      const Ms = null !== qs && void 0 !== qs ? qs : ps.measureText(ss.text).width;
      return function(ss, Cs, ts, ks, os, Es) {
        const Ps = Os.TEXT_SHADOW_WIDTH;
        Es.font = ks, Es.fillStyle = "black";
        for (const Os of [-1, 1])
          for (const ks of [-1, 1]) Es.fillText(ss, Cs + Ps * Os, ts + Ps * ks);
        Es.fillStyle = os, Es.fillText(ss, Cs, ts)
      }(ss.text, Cs, ts + os - Os.VERTICAL_PADDING + 5, Ts, null !== (fs = ss.colour) && void 0 !== fs ? fs : "white", ps), Ms
    }

    function ns(ss, Cs) {
      for (const {
          image: ts,
          x: ks,
          y: os,
          size: Es
        }
        of ss) Cs.imageSmoothingEnabled = !1, Cs.drawImage(ts, ks, os, Es, Es)
    }

    function vs(ss, Cs, ts, ks, os, Es, Ps) {
      const zs = Os.TEXT_SHADOW_WIDTH;
      for (const Os of [-1, 1])
        for (const Es of [-1, 1]) ls(ss, Cs, ts + zs * Os, ks + zs * Es, os, Ps);
      ls(ss, Cs, ts, ks, os, Es)
    }

    function ls(ss, Cs, ts, ks, os, Es) {
      ss.save(), ss.translate(ts, ks), ss.scale(os, os), ss.fillStyle = Es, ss.fill(Cs), ss.restore()
    }
  },
  38998: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => kC,
      f: () => hC,
      g: () => Ns,
      k: () => sC,
      o: () => CC,
      r: () => tC,
      v: () => DC,
      z: () => ms,
      C: () => ds
    });
    var ks = ts(5910),
      os = ts(5930),
      Es = ts(36541),
      Ps = ts(5215),
      Os = ts(5213),
      zs = ts(1702),
      hs = ts(38902),
      ps = ts(91),
      xs = ts(1469),
      Ds = ts(38924),
      qs = ts(39006),
      fs = ts(404),
      Hs = ts(39015);
    const Ts = "Jetbrains Mono",
      Ms = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      ws = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Xs(ss) {
      return ss.split(",").map((ss => {
        const [Cs, ts = Cs] = ss.slice(2).split("-");
        return [parseInt(Cs, 16), parseInt(ts, 16)]
      }))
    }
    const As = {
        latin: Xs(Ms),
        rest: Xs(ws)
      },
      Ss = new RegExp(`[${As.rest.map((ss=>{let[Cs,ts]=ss;return`\\u{${Cs.toString(16)}}-\\u{${ts.toString(16)}}`})).join("")}]`, "u");

    function us(ss) {
      return Cs => {
        console.warn(`[bloxd-wasm-client] the text font's ${ss} file did not load`, Cs)
      }
    }
    const ns = ["latin", "rest"];
    const vs = new Set,
      ls = new Set;
    let Vs = !1;
    var Gs = ts(39024),
      as = ts(10318),
      Fs = ts(9748),
      Bs = ts(9924),
      bs = ts(10048),
      cs = ts(10165),
      Ks = ts(10181),
      Rs = ts(10197),
      Ls = ts(38918);
    const gs = {
        youtube: as.g,
        "person-military-pointing": Fs.g,
        sparkle: Bs.e,
        user: bs.f,
        wifi: cs.faWifi,
        wrench: Ks.g,
        zap: Rs.f,
        ...Ds.d
      },
      Us = new Map(Object.entries(gs).map((ss => {
        let [Cs, ts] = ss;
        return [Cs, (0, Ls.b)(ts)]
      })));
    let ys = !1;
    const Ws = new Set;
    const is = 397,
      rs = 1,
      Zs = {
        translate: ss => [ss],
        keyBindingText: ss => ss,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Qs = null,
      Is = 0,
      Ys = "none";

    function ds() {
      return Is
    }
    const es = new Set;

    function Ns(ss) {
      return es.add(ss), () => {
        es.delete(ss)
      }
    }

    function ms() {
      Is++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (vs.clear(), ls.clear(), Vs = !1, Ys = "all") : "none" === Ys && (Ys = "notBoards");
      for (const ss of es) ss()
    }(0, Ds.j)((() => {
      ms(!1)
    })), (0, zs.p)((() => {
      (function() {
        const ss = ys;
        return ys = !1, ss
      })() && ms(!1)
    }));
    const sC = new class {
      constructor(ss) {
        this.loaded = ss, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Ts, `url(${(0,Hs.i)()}) format("woff2")`, {
            unicodeRange: Ms
          }).load().then((ss => {
            document.fonts.add(ss), this.land("latin")
          }), us("Latin"));
          const ss = new FontFace(Ts, `url(${(0,Hs.k)()}) format("woff2")`, {
            unicodeRange: ws,
            display: "swap"
          });
          document.fonts.add(ss), ss.loaded.then((() => {
            this.land("rest")
          }), us("rest")), this.rest = ss, this.restWanted && ss.load()
        }
        return this.latin
      }
      land(ss) {
        this.landed.add(ss), this.loaded(ss)
      }
      drawsWithout(ss, Cs) {
        return !this.landed.has(ss) && ("latin" === ss || Ss.test(Cs) || Cs.includes("\\u"))
      }
      loadRest() {
        var ss;
        this.restWanted || (this.restWanted = !0, null === (ss = this.rest) || void 0 === ss || ss.load())
      }
      async untilLoadedFor(ss) {
        await this.load(), this.loadFor(ss), await document.fonts.load(`16px '${Ts}'`, ss).catch((Cs => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ss, Cs)
        }))
      }
      loadFor(ss) {
        !this.restWanted && Ss.test(ss) && this.loadRest()
      }
    }((ss => {
      ms(function(ss) {
        return vs.has(ss)
      }(ss))
    }));

    function CC(ss) {
      Object.assign(Zs, ss), Zs.loadsFontRest && sC.loadRest(), ms(!1)
    }

    function tC(ss) {
      if (ss === Qs) return;
      const Cs = Qs;
      Qs = ss,
        function(ss) {
          if (Vs) return !0;
          const Cs = ss.flatMap((ss => null === ss ? [] : [(0, fs.Qc)(ss)]));
          for (const ts of ls)
            for (const ss of Cs)
              if (ts.includes(ss)) return !0;
          return !1
        }([Cs, ss]) && ms()
    }

    function kC(ss) {
      if ("none" === Ys || null === ss) return;
      ss(is, "all" === Ys ? 0 : rs, new Uint8Array(0)) && (Ys = "none")
    }
    const oC = new Map,
      EC = new Map;

    function PC(ss, Cs, ts) {
      var ks;
      const os = ts ? `${ss}#${ts.join(",")}` : ss,
        Es = oC.get(os);
      if (Es) return Es.image;
      const Ps = {
        image: null !== (ks = EC.get(os)) && void 0 !== ks ? ks : null
      };
      return oC.set(os, Ps), Cs().then((async ss => {
        if (null === ss) return null;
        const Cs = new Image;
        Cs.crossOrigin = "anonymous", Cs.src = ss, await Cs.decode();
        const ks = await createImageBitmap(Cs);
        if (!ts) return ks;
        try {
          return function(ss, Cs) {
            let [ts, ks, os] = Cs;
            const Es = (0, hs.g)(ss.width, ss.height),
              {
                canvas: Ps
              } = Es;
            return Es.drawImage(ss, 0, 0), Es.globalCompositeOperation = "multiply", Es.fillStyle = `rgb(${ts}, ${ks}, ${os})`, Es.fillRect(0, 0, Ps.width, Ps.height), Es.globalCompositeOperation = "destination-in", Es.drawImage(ss, 0, 0), Ps
          }(ks, ts)
        } finally {
          ks.close()
        }
      })).then((ss => {
        oC.get(os) === Ps && EC.delete(os), ss !== Ps.image && (Ps.image = ss, ms(!1))
      }), (Cs => {
        console.warn(`[bloxd-wasm-client] text icon ${ss} did not load`, Cs), oC.get(os) === Ps && (oC.delete(os), EC.delete(os), null !== Ps.image && ms(!1))
      })), Ps.image
    }(0, qs.e)((() => {
      EC.clear();
      for (const [ss, {
          image: Cs
        }] of oC) null !== Cs && EC.set(ss, Cs);
      oC.clear(), ms(!1)
    }));
    const OC = new Set(ks.b),
      zC = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function hC() {
      (0, Gs.g)().catch((() => {}))
    }

    function pC(ss) {
      return OC.has(ss) ? PC(`icon:${ss}`, (async () => {
        var Cs, ts;
        return null !== (Cs = null === (ts = (0, qs.j)()) || void 0 === ts ? void 0 : ts.textureUrl(ss)) && void 0 !== Cs ? Cs : (await (0, Gs.c)()).ingameIconUrl(ss)
      })) : null
    }
    let xC = "unasked";
    const DC = {
      get canSeeRealPlayerNames() {
        return ps.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return ps.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Qs
      },
      shownPlayerName: ss => (0, xs.e)(ss, Zs.hiddenNames),
      translate: (ss, Cs) => {
        const ts = "object" === typeof Cs && null !== Cs ? Cs : void 0;
        return Zs.translate(ss, (0, xs.f)(ts, Zs.hiddenNames))
      },
      keyBindingText: ss => Zs.keyBindingText(ss),
      socialBadge: ss => Zs.socialBadge(ss, Zs.hiddenNames),
      iconImage: function(ss) {
        if (OC.has(ss)) return pC(ss);
        if ("unasked" === xC && (xC = "loading", (0, Os.e)().then((() => {
            xC = "in", ms(!1)
          }), (ss => {
            xC = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ss)
          }))), "in" !== xC) return null;
        const Cs = (0, Ps.b)(ss),
          ts = void 0 === Cs ? void 0 : (0, Es.itemTypeNameOf)(Cs);
        if ("Gun" === ts) return null;
        const ks = (0, Os.d)(ss),
          zs = void 0 !== ts && zC.has(ts);
        if (zs && void 0 === ks) return null;
        const hs = void 0 !== Cs && "GrayscaleArmour" === (0, Es.itemTypeOf)(Cs) || Object.hasOwn(os.b, ss),
          ps = null !== ks && void 0 !== ks ? ks : ss;
        return PC(zs ? `block:${ps}` : `item:${ps}`, (async () => {
          var ss, Cs;
          const ts = (0, qs.j)(),
            ks = await (0, Gs.g)();
          return null !== (ss = null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.textureUrl(ps)) && void 0 !== Cs ? Cs : ks.itemSpriteUrl(ps)) && void 0 !== ss ? ss : zs ? null : ks.notFoundUrl()
        }), hs ? (0, os.e)(ss) : void 0)
      },
      effectImage: pC,
      rankIcon: function(ss) {
        const Cs = Us.get(ss);
        if (Cs) return Cs;
        const ts = (0, zs.d)(ss, (0, zs.g)(ss));
        if (!ts) return (0, zs.f)("brands") && (0, zs.f)("solid") ? Ws.has(ss) || (Ws.add(ss), console.warn(`[bloxd-wasm-client] unknown rank icon "${ss}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : ys = !0, null;
        const ks = (0, Ls.b)(ts);
        return Us.set(ss, ks), ks
      },
      glyphsShown: ss => {
        sC.loadFor(ss)
      },
      boardDrawn: (ss, Cs) => {
        ! function(ss, Cs, ts) {
          for (const ks of ns) ts.drawsWithout(ks, ss) && vs.add(ks);
          !Cs || Vs || ls.has(ss) || (ls.add(ss), ls.size > 64 && (ls.clear(), Vs = !0))
        }(ss, Cs, sC)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);