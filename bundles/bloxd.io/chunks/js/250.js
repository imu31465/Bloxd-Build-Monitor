export const id = 250;
export const ids = [250];
export const modules = {
  38108: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => Ks
    });
    var Ts = fs(4746);
    let ws = null,
      Ds = null;

    function Ks() {
      return Ds ??= fs.e(248).then((() => fs(37962))).then((ss => {
        let {
          ITEM_SPRITES: Qs,
          ITEM_SPRITES_WITHOUT_FILE: fs,
          ITEM_FILES_WITHOUT_SPRITE: Ds
        } = ss;
        ws = function(ss, Qs, fs) {
          const ws = new Set,
            Ds = (0, Ts.x)(Qs);
          let Ks = 0;
          for (const [Ts, ls] of ss.entries()) Ts === Ds[Ks] ? Ks++ : ws.add(ls);
          if ("" !== fs)
            for (const ls of fs.split(Ts.s)) ws.add(ls);
          return ws
        }(Qs.split(Ts.s), fs, Ds)
      }), (ss => {
        throw Ds = null, ss
      })), Ds
    }

    function ls(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = ws) || void 0 === fs ? void 0 : fs.has(ss)) && void 0 !== Qs && Qs
    }
  },
  38090: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      g: () => Fs,
      h: () => ls,
      l: () => vs
    });
    var Ts = fs(2156);
    let ws = null,
      Ds = 0;
    const Ks = new Set;

    function ls() {
      return ws
    }

    function Fs() {
      return Ds
    }

    function vs(ss) {
      ws = ss, Ds++, (0, Ts.c)();
      for (const Qs of Ks) Qs()
    }

    function Us(ss) {
      Ks.add(ss)
    }
  },
  38099: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      e: () => ls
    });
    var Ts = fs(38108);
    let ws = null,
      Ds = null;

    function Ks() {
      return ws ??= fs.e(75).then((() => fs(43409))).catch((ss => {
        throw ws = null, ss
      })), ws
    }

    function ls() {
      return Ds ??= Promise.all([Ks(), (0, Ts.g)()]).then((ss => {
        let [Qs] = ss;
        return Qs
      }), (ss => {
        throw Ds = null, ss
      })), Ds
    }
  },
  38005: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Gs
    });
    var Ts = fs(5513),
      ws = fs(1338),
      Ds = fs(629),
      Ks = fs(2265),
      ls = fs(38009),
      Fs = fs(37996);
    const vs = 10,
      Us = 3,
      Hs = 3,
      as = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Bs = 64,
      Os = 69,
      As = {
        icon: Ks.d,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function Ms(ss) {
      return "object" !== typeof ss || null === ss || Array.isArray(ss) ? void 0 : ss
    }
    const ys = new Set(Ts.e);

    function es(ss, Qs) {
      return "string" === typeof ss ? (0, Fs.u)(ss, Qs) : Qs
    }

    function ns(ss) {
      return es(ss.width, Us)
    }

    function Ns(ss, Qs) {
      var fs;
      const Ts = null !== (fs = ss.applyTo) && void 0 !== fs ? fs : "both";
      return "both" === Ts || Ts === Qs
    }

    function cs(ss) {
      const Qs = ns(ss);
      return "glow" === ss.style ? Qs * Hs : Math.ceil(Qs / 2) + 1
    }

    function Gs(ss, Qs, fs) {
      var Ts, Ks;
      const Us = null !== (Ts = Ms(ss.info)) && void 0 !== Ts ? Ts : {},
        Gs = "string" === typeof ss.name ? ss.name : "",
        Cs = Us.subtitle;
      if (Array.isArray(Us.content) && 0 === Us.content.length && !(Array.isArray(Cs) && Cs.length > 0)) return null;
      const ks = "number" === typeof ss.hideNameSeed ? ss.hideNameSeed : null,
        hs = "" === Gs || !0 === ss.mesh ? Gs : (0, ws.d)(Gs, !fs.canSeeRealPlayerNames, ks);
      if (!hs && !Us.content) return null;
      const Zs = "string" === typeof ss.colour ? ss.colour : "default",
        Ls = Object.hasOwn(Ds.q, Zs) ? Ds.q[Zs] : void 0,
        ds = Us.content ? (0, Fs.h)(Us.content, Fs.b.DEFAULT_FONT_SIZE, fs, Ls) : [{
          kind: "text",
          text: hs,
          size: Fs.b.DEFAULT_FONT_SIZE,
          colour: Ls
        }],
        ts = [],
        rs = "boolean" === typeof ss.player ? ss.player : Array.isArray(ss.ranks),
        us = rs ? (0, ls.j)(Us.backgroundColor) : null;
      us && ts.push({
        kind: "rank",
        rank: us
      });
      for (const ws of Array.isArray(ss.ranks) ? ss.ranks : []) {
        const ss = (0, Fs.w)(ws);
        null !== ss && void 0 !== ss && ss.nameTag && ss.visible && ts.push({
          kind: "rank",
          rank: ss
        })
      }
      ts.push(...ds), rs && "" !== Gs && fs.isFriend(Gs) && ts.push({
        kind: "rank",
        rank: As
      }), "number" === typeof ss.NF && ts.push({
        kind: "text",
        text: ` ${ss.NF}m`,
        size: Fs.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Is = Cs ? (0, Fs.h)(Cs, Fs.b.DEFAULT_SUBTITLE_FONT_SIZE, fs) : null,
        ps = "string" === typeof Us.backgroundColor ? Us.backgroundColor : "#22283b",
        xs = "string" === typeof Us.subtitleBackgroundColor ? Us.subtitleBackgroundColor : "#1a1e2d",
        qs = Ms(Us.healthbar),
        ms = Ms(Us.border),
        is = Array.isArray(ss.effects) ? ss.effects.filter((ss => "string" === typeof ss && ys.has(ss))) : [],
        Vs = "number" === typeof ss.health ? Math.max(0, Math.min(1, ss.health)) : null,
        Es = (0, Fs.d)(ts, Qs, fs),
        zs = (0, Fs.d)(null !== Is && void 0 !== Is ? Is : [], Qs, fs),
        Ys = {
          width: Fs.b.EFFECT_ICON_SIZE * is.length,
          height: is.length > 0 ? Fs.b.EFFECT_ICON_SIZE : 0
        },
        gs = ms && Ns(ms, "nametag") ? cs(ms) : 0,
        bs = es(null === qs || void 0 === qs ? void 0 : qs.height, vs),
        Ws = ms && Ns(ms, "healthbar") ? cs(ms) : 0,
        Xs = "never" === (null !== (Ks = null === qs || void 0 === qs ? void 0 : qs.display) && void 0 !== Ks ? Ks : "onDamage") ? 0 : bs + Ws,
        Rs = Math.max(Ys.height, gs),
        Ps = Math.max(Fs.b.VERTICAL_PADDING, Xs, gs);
      let os = Math.max(Es.width, zs.width, Ys.width);
      if (ms) {
        const ss = cs(ms) + Fs.b.HORIZONTAL_PADDING / 2;
        os = Math.max(os, Math.max(Es.width, zs.width) + Fs.b.HORIZONTAL_PADDING + 2 * ss)
      }
      const Ss = Es.height + zs.height + Rs + Ps,
        sQ = Es.width + Fs.b.HORIZONTAL_PADDING,
        QQ = zs.width + Fs.b.HORIZONTAL_PADDING,
        fQ = Math.max(sQ, QQ),
        TQ = (os - fQ) / 2,
        wQ = Math.max(Ys.height, gs);
      return {
        width: os,
        height: Ss,
        draw: ss => {
          const Qs = [];
          if (ss.fillStyle = ps, ss.fillRect(TQ, wQ, fQ, Es.height), (0, Fs.q)(ts, (os - sQ) / 2 + Fs.b.HORIZONTAL_PADDING / 2, wQ, Es.height, ss, fs, Qs), Is) {
            const Ts = wQ + Es.height;
            ss.fillStyle = xs, ss.fillRect(TQ, Ts, fQ, zs.height), (0, Fs.q)(Is, (os - QQ) / 2 + Fs.b.HORIZONTAL_PADDING / 2, Ts, zs.height, ss, fs, Qs)
          }
          let Ts = null;
          if (null !== Vs) {
            const Qs = Ss - bs - Ws;
            null !== qs && void 0 !== qs && qs.backgroundColour && (ss.fillStyle = qs.backgroundColour, ss.fillRect(TQ, Qs, fQ, bs)), ss.fillStyle = function(ss, Qs) {
              const fs = null === ss || void 0 === ss ? void 0 : ss.foregroundColour;
              if ("string" === typeof fs) return fs;
              const Ts = [...Array.isArray(fs) && fs.length > 0 ? fs : as].sort(((ss, Qs) => ss.healthFraction - Qs.healthFraction)),
                ws = Ts.find((ss => Qs <= ss.healthFraction));
              return (null !== ws && void 0 !== ws ? ws : Ts[Ts.length - 1]).colour
            }(qs, Vs), ss.fillRect(TQ, Qs, Math.round(fQ * Vs), bs), Ts = {
              x: TQ,
              y: Qs,
              width: fQ,
              height: bs
            }
          }
          if (ms) {
            const Qs = [];
            Ns(ms, "nametag") && Qs.push({
              x: TQ,
              y: wQ,
              width: fQ,
              height: Es.height + (Is ? zs.height : 0)
            }), Ts && Ns(ms, "healthbar") && Qs.push(Ts), Qs.length > 0 && function(ss, Qs, fs) {
              const Ts = ns(Qs),
                ws = Ts / 2,
                Ds = ss => ss.width > 0 && ss.height > 0,
                Ks = fs.map((ss => ({
                  x: ss.x + ws,
                  y: ss.y + ws,
                  width: ss.width - Ts,
                  height: ss.height - Ts
                }))).filter(Ds);
              if (0 === Ks.length) return;
              const ls = Qs => {
                const fs = Qs.filter(Ds);
                if (0 !== fs.length) {
                  ss.beginPath();
                  for (const Qs of fs) ss.rect(Qs.x, Qs.y, Qs.width, Qs.height);
                  ss.stroke()
                }
              };
              if (ss.save(), ss.strokeStyle = Qs.colour, ss.lineWidth = Ts, ss.lineJoin = "round", "glow" === Qs.style) ss.shadowColor = Qs.colour, ss.shadowBlur = Ts * Hs, ls(Ks), ls(Ks);
              else if ("double" === Qs.style) {
                ls(Ks);
                const ss = Ts + 2;
                ls(Ks.map((Qs => ({
                  x: Qs.x + ss,
                  y: Qs.y + ss,
                  width: Qs.width - 2 * ss,
                  height: Qs.height - 2 * ss
                }))))
              } else ls(Ks);
              ss.restore()
            }(ss, ms, Qs)
          }(0, Fs.l)(Qs, ss);
          for (let ws = 0; ws < is.length; ws++) {
            const Qs = fs.effectImage(is[ws]);
            Qs && (ss.imageSmoothingEnabled = !1, ss.drawImage(Qs, 5 + Os * ws, 5, Bs, Bs))
          }
        }
      }
    }
  },
  37996: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      d: () => es,
      h: () => Bs,
      l: () => cs,
      n: () => Ns,
      q: () => ns,
      u: () => vs,
      w: () => Hs
    });
    var Ts = fs(629),
      ws = fs(340);
    const Ds = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Ks = 41;

    function ls(ss) {
      return `bolder ${ss}px 'Jetbrains Mono'`
    }

    function Fs(ss) {
      return "object" === typeof ss && null !== ss
    }

    function vs(ss, Qs) {
      const fs = "number" === typeof ss ? ss : "string" === typeof ss ? Number(ss.replace("px", "")) : NaN;
      return Number.isFinite(fs) && fs > 0 ? fs : Qs
    }

    function Us(ss) {
      return Fs(ss) ? ss : void 0
    }

    function Hs(ss) {
      const Qs = "number" === typeof ss ? Ts.t[ss] : ss;
      return "string" === typeof Qs && Object.hasOwn(Ts.g, Qs) ? Ts.g[Qs] : void 0
    }

    function as(ss, Qs) {
      return "string" === typeof ss ? ss : Fs(ss) ? "string" === typeof ss.translationKey ? Qs.translate(ss.translationKey, ss.params).map((ss => "string" === typeof ss ? ss : ss.icon)).join("") : "string" === typeof ss.entityName ? Qs.shownPlayerName(ss.entityName) : "" : void 0 === ss || null === ss ? "" : String(ss)
    }

    function Bs(ss, Qs, fs, Ts) {
      if (!Array.isArray(ss)) return [];
      const Ks = [];
      for (const Os of ss) {
        var ls, Hs;
        if (Fs(Os) && "chatTag" in Os) {
          Ks.push({
            kind: "rank",
            rank: Os
          });
          continue
        }
        if (Fs(Os) && "icon" in Os && !("mainRGB" in Os)) {
          var Bs;
          Ks.push({
            kind: "icon",
            icon: String(Os.icon),
            size: vs(null === (Bs = Us(Os.style)) || void 0 === Bs ? void 0 : Bs.fontSize, Ds.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (Fs(Os) && (0, ws.Pb)(Os)) {
          Ks.push({
            kind: "text",
            text: "",
            size: Qs,
            colour: Ts
          });
          continue
        }
        let ss, As;
        Fs(Os) && (0, ws.Nb)(Os) ? (ss = fs.keyBindingText(String(Os.action)), As = Us(Os.style)) : Fs(Os) && "str" in Os ? (ss = Os.str, As = Us(Os.style)) : ss = Os;
        const Ms = vs(null === (ls = As) || void 0 === ls ? void 0 : ls.fontSize, Qs),
          ys = null !== (Hs = (0, ws.nc)(As)) && void 0 !== Hs ? Hs : Ts;
        if (Fs(ss) && "string" === typeof ss.translationKey) {
          const Qs = fs.translate(ss.translationKey, ss.params);
          if (Qs.some((ss => "string" !== typeof ss))) {
            for (const ss of Qs) Ks.push("string" === typeof ss ? {
              kind: "text",
              text: ss,
              size: Ms,
              colour: ys
            } : {
              kind: "icon",
              icon: ss.icon,
              size: Ms
            });
            continue
          }
        }
        Ks.push({
          kind: "text",
          text: as(ss, fs),
          size: Ms,
          colour: ys
        })
      }
      return Ks
    }

    function Os(ss) {
      return void 0 !== ss && "rank" !== ss.kind
    }

    function As(ss, Qs) {
      const fs = Os(ss),
        Ts = Os(Qs);
      return void 0 === ss && !Ts || !fs && void 0 === Qs ? 0 : fs !== Ts ? .5 * Ds.HORIZONTAL_PADDING : 0
    }

    function Ms(ss) {
      return "rank" === ss.kind ? Ds.DEFAULT_FONT_SIZE : ss.size
    }

    function ys(ss, Qs, fs) {
      return "icon" === ss.kind ? ss.size : "rank" === ss.kind ? function(ss, Qs) {
        const fs = Qs.rankIcon(ss.rank.icon);
        return fs ? Ks * (fs.width / fs.height) : Ks
      }(ss, fs) + Ds.HORIZONTAL_PADDING : (fs.glyphsShown(ss.text), Qs.font = ls(ss.size), Qs.measureText(ss.text).width)
    }

    function es(ss, Qs, fs) {
      if (0 === ss.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Ts = 0;
      for (const Ds of ss) Ts = Math.max(Ts, Ms(Ds));
      const ws = [];
      let Ks = As(void 0, ss[0]);
      for (let Ds = 0; Ds < ss.length; Ds++) {
        const Ts = Ks;
        Ks += ys(ss[Ds], Qs, fs), Ks += As(ss[Ds], ss[Ds + 1]), ws.push({
          x: Ts,
          width: Ks - Ts
        })
      }
      return {
        width: Ks,
        height: Ts + Ds.VERTICAL_PADDING,
        sizes: ws
      }
    }

    function ns(ss, Qs, fs, Ts, ws, Ds, Ks) {
      Qs += As(void 0, ss[0]);
      for (let ls = 0; ls < ss.length; ls++) {
        const Fs = Ns(ss[ls], Qs, fs, Ts, ws, Ds, Ks);
        Qs += 0 === Fs ? 0 : Fs + As(ss[ls], ss[ls + 1])
      }
    }

    function Ns(ss, Qs, fs, Ts, ws, Fs, vs, Us) {
      var Hs;
      if ("icon" === ss.kind) {
        const Ts = Fs.iconImage(ss.icon);
        return Ts && vs.push({
          image: Ts,
          x: Qs,
          y: fs + Ds.VERTICAL_PADDING / 2,
          size: ss.size
        }), ss.size
      }
      if ("rank" === ss.kind) {
        const ls = null !== Us && void 0 !== Us ? Us : ys(ss, ws, Fs);
        return function(ss, Qs, fs, Ts, ws, ls, Fs) {
          var vs, Us;
          const {
            rank: Hs
          } = ss;
          ls.fillStyle = Hs.mainRGB, ls.fillRect(Qs, fs, Ts, ws);
          const as = Fs.rankIcon(Hs.icon);
          if (!as) return;
          const Bs = Ks / as.height,
            Os = Qs + (Ts - as.width * Bs) / 2,
            As = fs + (ws - Ks) / 2,
            Ms = new Path2D(as.path),
            ys = Ds.TEXT_SHADOW_WIDTH,
            es = (null === (vs = Hs.nameTag) || void 0 === vs ? void 0 : vs.iconShadowRGB) || "black";
          for (const Ds of [-1, 1])
            for (const ss of [-1, 1]) Gs(ls, Ms, Os + ys * Ds, As + ys * ss, Bs, es);
          Gs(ls, Ms, Os, As, Bs, (null === (Us = Hs.nameTag) || void 0 === Us ? void 0 : Us.iconRGB) || "white")
        }(ss, Qs, fs, ls, Ts, ws, Fs), ls
      }
      if (0 === ss.text.length) return 0;
      const as = ls(ss.size);
      ws.font = as;
      const Bs = null !== Us && void 0 !== Us ? Us : ws.measureText(ss.text).width;
      return function(ss, Qs, fs, Ts, ws, Ks) {
        const ls = Ds.TEXT_SHADOW_WIDTH;
        Ks.font = Ts, Ks.fillStyle = "black";
        for (const Ds of [-1, 1])
          for (const Ts of [-1, 1]) Ks.fillText(ss, Qs + ls * Ds, fs + ls * Ts);
        Ks.fillStyle = ws, Ks.fillText(ss, Qs, fs)
      }(ss.text, Qs, fs + Ts - Ds.VERTICAL_PADDING + 5, as, null !== (Hs = ss.colour) && void 0 !== Hs ? Hs : "white", ws), Bs
    }

    function cs(ss, Qs) {
      for (const {
          image: fs,
          x: Ts,
          y: ws,
          size: Ds
        }
        of ss) Qs.imageSmoothingEnabled = !1, Qs.drawImage(fs, Ts, ws, Ds, Ds)
    }

    function Gs(ss, Qs, fs, Ts, ws, Ds) {
      ss.save(), ss.translate(fs, Ts), ss.scale(ws, ws), ss.fillStyle = Ds, ss.fill(Qs), ss.restore()
    }
  },
  38085: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ps,
      e: () => TQ,
      g: () => gs,
      h: () => Ws,
      i: () => Xs,
      k: () => Rs,
      m: () => KQ,
      q: () => bs,
      u: () => zs
    });
    var Ts = fs(5513),
      ws = fs(5542),
      Ds = fs(35737),
      Ks = fs(4740),
      ls = fs(4736),
      Fs = fs(1510),
      vs = fs(37989),
      Us = fs(101),
      Hs = fs(1335),
      as = fs(38009),
      Bs = fs(38090),
      Os = fs(38099),
      As = fs(9476),
      Ms = fs(8890),
      ys = fs(9048),
      es = fs(9188),
      ns = fs(9340),
      Ns = fs(9348);
    const cs = {
      youtube: As.f,
      "person-military-pointing": Ms.h,
      sparkle: ys.g,
      user: es.g,
      wrench: ns.f,
      zap: Ns.d,
      ...as.c
    };

    function Gs(ss) {
      const [Qs, fs, , , Ts] = ss.icon;
      return {
        width: Qs,
        height: fs,
        path: "string" === typeof Ts ? Ts : Ts.join(" ")
      }
    }
    const Cs = new Map(Object.entries(cs).map((ss => {
      let [Qs, fs] = ss;
      return [Qs, Gs(fs)]
    })));
    let ks = !1;
    const hs = new Set;
    var Zs = fs(38112);
    const Ls = "Jetbrains Mono",
      ds = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      ts = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function rs(ss) {
      return ss.split(",").map((ss => {
        const [Qs, fs = Qs] = ss.slice(2).split("-");
        return [parseInt(Qs, 16), parseInt(fs, 16)]
      }))
    }
    const us = {
        latin: rs(ds),
        rest: rs(ts)
      },
      Is = new RegExp(`[${us.rest.map((ss=>{let[Qs,fs]=ss;return`\\u{${Qs.toString(16)}}-\\u{${fs.toString(16)}}`})).join("")}]`, "u");

    function ps(ss) {
      return Qs => {
        console.warn(`[bloxd-wasm-client] the text font's ${ss} file did not load`, Qs)
      }
    }
    const xs = 397,
      qs = 1,
      ms = {
        translate: ss => [ss],
        keyBindingText: ss => ss,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let is = null,
      Vs = 0,
      Es = "none";

    function zs() {
      return Vs
    }
    const Ys = new Set;

    function gs(ss) {
      return Ys.add(ss), () => {
        Ys.delete(ss)
      }
    }

    function bs() {
      Vs++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Es = "all" : "none" === Es && (Es = "notBoards");
      for (const ss of Ys) ss()
    }(0, as.m)((() => {
      bs(!1)
    })), (0, Fs.t)((() => {
      (function() {
        const ss = ks;
        return ks = !1, ss
      })() && bs(!1)
    }));
    const Ws = new class {
      constructor(ss) {
        this.loaded = ss, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Ls, `url(${(0,Zs.f)()}) format("woff2")`, {
            unicodeRange: ds
          }).load().then((ss => {
            document.fonts.add(ss), this.loaded()
          }), ps("Latin"));
          const ss = new FontFace(Ls, `url(${(0,Zs.i)()}) format("woff2")`, {
            unicodeRange: ts,
            display: "swap"
          });
          document.fonts.add(ss), ss.loaded.then((() => {
            this.loaded()
          }), ps("rest")), this.rest = ss, this.restWanted && ss.load()
        }
        return this.latin
      }
      loadRest() {
        var ss;
        this.restWanted || (this.restWanted = !0, null === (ss = this.rest) || void 0 === ss || ss.load())
      }
      async untilLoadedFor(ss) {
        await this.load(), this.loadFor(ss), await document.fonts.load(`16px '${Ls}'`, ss).catch((Qs => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ss, Qs)
        }))
      }
      loadFor(ss) {
        !this.restWanted && Is.test(ss) && this.loadRest()
      }
    }(bs);

    function Xs(ss) {
      Object.assign(ms, ss), ms.loadsFontRest && Ws.loadRest(), bs(!1)
    }

    function Rs(ss) {
      ss !== is && (is = ss, bs())
    }

    function Ps(ss) {
      if ("none" === Es || null === ss) return;
      ss(xs, "all" === Es ? 0 : qs, new Uint8Array(0)) && (Es = "none")
    }
    const os = new Map,
      Ss = new Map;

    function sQ(ss, Qs, fs) {
      var Ts;
      const ws = fs ? `${ss}#${fs.join(",")}` : ss,
        Ds = os.get(ws);
      if (Ds) return Ds.image;
      const Ks = {
        image: null !== (Ts = Ss.get(ws)) && void 0 !== Ts ? Ts : null
      };
      return os.set(ws, Ks), Qs().then((async ss => {
        if (null === ss) return null;
        const Qs = new Image;
        Qs.crossOrigin = "anonymous", Qs.src = ss, await Qs.decode();
        const Ts = await createImageBitmap(Qs);
        if (!fs) return Ts;
        try {
          return function(ss, Qs) {
            let [fs, Ts, ws] = Qs;
            const Ds = (0, vs.d)(ss.width, ss.height),
              {
                canvas: Ks
              } = Ds;
            return Ds.drawImage(ss, 0, 0), Ds.globalCompositeOperation = "multiply", Ds.fillStyle = `rgb(${fs}, ${Ts}, ${ws})`, Ds.fillRect(0, 0, Ks.width, Ks.height), Ds.globalCompositeOperation = "destination-in", Ds.drawImage(ss, 0, 0), Ks
          }(Ts, fs)
        } finally {
          Ts.close()
        }
      })).then((ss => {
        os.get(ws) === Ks && Ss.delete(ws), ss !== Ks.image && (Ks.image = ss, bs(!1))
      }), (Qs => {
        console.warn(`[bloxd-wasm-client] text icon ${ss} did not load`, Qs), os.get(ws) === Ks && (os.delete(ws), Ss.delete(ws), null !== Ks.image && bs(!1))
      })), Ks.image
    }(0, Bs.d)((() => {
      Ss.clear();
      for (const [ss, {
          image: Qs
        }] of os) null !== Qs && Ss.set(ss, Qs);
      os.clear(), bs(!1)
    }));
    const QQ = new Set(Ts.e),
      fQ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function TQ() {
      (0, Os.e)().catch((() => {}))
    }

    function wQ(ss) {
      return QQ.has(ss) ? sQ(`icon:${ss}`, (async () => {
        var Qs, fs;
        return null !== (Qs = null === (fs = (0, Bs.h)()) || void 0 === fs ? void 0 : fs.textureUrl(ss)) && void 0 !== Qs ? Qs : (await (0, Os.c)()).ingameIconUrl(ss)
      })) : null
    }
    let DQ = "unasked";
    const KQ = {
      get canSeeRealPlayerNames() {
        return Us.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Us.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return is
      },
      shownPlayerName: ss => (0, Hs.g)(ss, ms.hiddenNames),
      translate: (ss, Qs) => {
        const fs = "object" === typeof Qs && null !== Qs ? Qs : void 0;
        return ms.translate(ss, (0, Hs.i)(fs, ms.hiddenNames))
      },
      keyBindingText: ss => ms.keyBindingText(ss),
      isFriend: ss => ms.isFriend(ss, ms.hiddenNames),
      iconImage: function(ss) {
        if (QQ.has(ss)) return wQ(ss);
        if ("unasked" === DQ && (DQ = "loading", (0, ls.f)().then((() => {
            DQ = "in", bs(!1)
          }), (ss => {
            DQ = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ss)
          }))), "in" !== DQ) return null;
        const Qs = (0, Ks.e)(ss),
          fs = void 0 === Qs ? void 0 : (0, Ds.itemTypeNameOf)(Qs);
        if ("Gun" === fs) return null;
        const Ts = (0, ls.e)(ss),
          Fs = void 0 !== fs && fQ.has(fs);
        if (Fs && void 0 === Ts) return null;
        const vs = void 0 !== Qs && "GrayscaleArmour" === (0, Ds.itemTypeOf)(Qs) || Object.hasOwn(ws.d, ss),
          Us = null !== Ts && void 0 !== Ts ? Ts : ss;
        return sQ(Fs ? `block:${Us}` : `item:${Us}`, (async () => {
          var ss, Qs;
          const fs = (0, Bs.h)(),
            Ts = await (0, Os.e)();
          return null !== (ss = null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.textureUrl(Us)) && void 0 !== Qs ? Qs : Ts.itemSpriteUrl(Us)) && void 0 !== ss ? ss : Fs ? null : Ts.notFoundUrl()
        }), vs ? (0, ws.g)(ss) : void 0)
      },
      effectImage: wQ,
      rankIcon: function(ss) {
        const Qs = Cs.get(ss);
        if (Qs) return Qs;
        const fs = (0, Fs.f)(ss, (0, Fs.j)(ss));
        if (!fs) return (0, Fs.i)("brands") && (0, Fs.i)("solid") ? hs.has(ss) || (hs.add(ss), console.warn(`[bloxd-wasm-client] unknown rank icon "${ss}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : ks = !0, null;
        const Ts = Gs(fs);
        return Cs.set(ss, Ts), Ts
      },
      glyphsShown: ss => {
        Ws.loadFor(ss)
      }
    }
  },
  37984: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ms,
      g: () => Es,
      h: () => ts,
      i: () => Is
    });
    var Ts = fs(38073),
      ws = fs(37989),
      Ds = fs(37993),
      Ks = fs(37996);

    function ls(ss, Qs, fs) {
      const Ts = "object" === typeof ss && null !== ss ? ss : {},
        ws = function(ss, Qs, fs) {
          if (!Array.isArray(ss) || 0 === ss.length) return [];
          const Ts = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const ls of (0, Ks.h)(ss, Ks.b.DEFAULT_FONT_SIZE, fs)) {
            if ("text" !== ls.kind) {
              Ts[Ts.length - 1].items.push({
                content: ls,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === ls.text.length) continue;
            const ss = Ts[Ts.length - 1].items.reduce(((ss, Qs) => ss + ("text" === Qs.content.kind ? (0, Ds.d)(Qs.content.text) : Qs.chars)), 0);
            (0, Ds.f)(ls.text, ss).forEach(((ss, Qs) => {
              Qs > 0 && Ts.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ss.length > 0 && Ts[Ts.length - 1].items.push({
                content: {
                  ...ls,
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
          let ws = Ks.b.VERTICAL_PADDING / 2;
          for (const Ds of Ts) {
            if (0 === Ds.items.length) continue;
            const {
              width: ss,
              height: Ts,
              sizes: ls
            } = (0, Ks.d)(Ds.items.map((ss => ss.content)), Qs, fs);
            Ds.items.forEach(((ss, Qs) => {
              ss.size = ls[Qs]
            })), Ds.width = ss, Ds.height = Ts, Ds.y = ws, ws += Ts + Ks.b.LINE_SPACING
          }
          return Ts
        }(Ts.content, Qs, fs);
      let ls = 0,
        Fs = Ks.b.VERTICAL_PADDING,
        vs = 0;
      for (const Ds of ws) {
        ls = Math.max(ls, Ds.width + 2 * Ks.b.HORIZONTAL_PADDING), Fs += Ds.height + Ks.b.LINE_SPACING;
        for (const ss of Ds.items) vs += ss.chars
      }
      const Us = "string" === typeof Ts.backgroundColor ? Ts.backgroundColor : "#22283b";
      return {
        width: ls,
        height: Fs,
        chars: vs,
        draw: (ss, Qs) => {
          const Ts = [];
          if (ss.fillStyle = Us, ss.fillRect(0, 0, ls, Fs), null === Qs)
            for (const Ds of ws) Ds.items.length > 0 && (0, Ks.q)(Ds.items.map((ss => ss.content)), 0, Ds.y, Ds.height, ss, fs, Ts);
          else {
            let Ds = 0;
            for (const ls of ws)
              for (const ws of ls.items) {
                if (Ds >= Qs) break;
                const Fs = "text" === ws.content.kind ? {
                  ...ws.content,
                  text: ws.content.text.substring(0, Qs - Ds)
                } : ws.content;
                (0, Ks.n)(Fs, ws.size.x, ls.y, ls.height, ss, fs, Ts, ws.size.width), Ds += ws.chars
              }
          }(0, Ks.l)(Ts, ss)
        }
      }
    }
    var Fs = fs(38005),
      vs = fs(38068);
    const Us = 256,
      Hs = 1024,
      as = {
        width: 1,
        height: 7 / 8
      };
    var Bs = fs(38079);
    const Os = {
      leaderboard: ""
    };
    var As = fs(38085);
    const Ms = {
        Nametag: 1,
        MultilineText: 2,
        Board: 3,
        Leaderboard: 4
      },
      ys = 2048,
      es = 256,
      ns = 10,
      Ns = 4,
      cs = 65536,
      Gs = new TextDecoder;
    let Cs = As.m,
      ks = -1;
    const hs = new Map,
      Zs = new Map;
    let Ls = 0;
    const ds = new TextEncoder;

    function ts(ss, Qs) {
      const fs = ds.encode(JSON.stringify(Qs)),
        Ts = new Uint8Array(fs.length + 1);
      return Ts[0] = ss, Ts.set(fs, 1), Ts
    }
    const rs = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        NF: null,
        hideNameSeed: null
      },
      us = [ts(Ms.Nametag, rs), ts(Ms.Nametag, {
        ...rs,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), ts(Ms.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Ts.e.map(((ss, Qs) => ts(Ms.Board, {
        shared: {
          text: "Ag",
          textSize: Qs
        },
        w: 0,
        h: 0
      })))];

    function Is(ss) {
      As.h.load().then((() => {
        if (ss()) return;
        const Qs = (0, ws.d)(1, 1, {
          willReadFrequently: !0
        });
        var fs;
        Qs && (fs = Qs.canvas, us.map((ss => Es(ss, fs))))
      }))
    }
    let ps = As.u;

    function xs() {
      hs.clear(), Zs.clear()
    }

    function qs(ss, Qs) {
      const fs = ss.get(Qs);
      return void 0 !== fs && (ss.delete(Qs), ss.set(Qs, fs)), fs
    }

    function ms(ss, Qs, fs) {
      ss.set(Qs, fs), ss.size > es && ss.delete(ss.keys().next().value)
    }

    function is(ss, Qs, fs) {
      if (ss === Ms.Nametag) {
        let ss = qs(hs, Qs);
        return void 0 === ss && (ss = (0, Fs.b)(JSON.parse(Qs), fs, Cs), ms(hs, Qs, ss)), ss
      }
      if (ss === Ms.MultilineText) {
        var ws;
        const ss = JSON.parse(Qs),
          Ts = JSON.stringify(null !== (ws = ss.box) && void 0 !== ws ? ws : null),
          Ds = "number" === typeof ss.shown ? ss.shown : null;
        let Ks = qs(Zs, Ts);
        void 0 === Ks && (Ks = ls(ss.box, fs, Cs), ms(Zs, Ts, Ks));
        const Fs = null === Ds ? null : Math.min(Math.max(0, Math.floor(Ds)), Ks.chars),
          vs = Ks;
        return {
          width: vs.width,
          height: vs.height,
          draw: ss => {
            vs.draw(ss, Fs)
          }
        }
      }
      if (ss === Ms.Board) return function(ss, Qs) {
        var fs;
        if (!Qs.canSeePlayerWrittenText) return null;
        const {
          shared: ws,
          w: Ds = 0,
          h: Ks = 0
        } = ss, ls = !Ds;
        let Fs;
        if (ls) {
          var Bs, Os;
          Fs = null !== (Bs = null === ws || void 0 === ws || null === (Os = ws.text) || void 0 === Os ? void 0 : Os.toString()) && void 0 !== Bs ? Bs : ""
        } else {
          if ("string" !== typeof(null === ws || void 0 === ws ? void 0 : ws.text)) return null;
          Fs = ws.text
        }
        if ("" === Fs.trim()) return null;
        const As = null !== (fs = null === ws || void 0 === ws ? void 0 : ws.textSize) && void 0 !== fs ? fs : 0,
          Ms = Ts.e[As].ingameFontSize;
        let ys = as,
          es = Us;
        ls || (Fs = (0, Ts.v)(Fs, As, Ds, Ks), ys = (0, Ts.C)(Ds, Ks), es = Math.min(Us, Hs / Math.max(ys.width, ys.height)));
        const ns = Math.round(es * ys.width),
          Ns = Math.round(es * ys.height),
          cs = es / Us;
        return {
          width: ns,
          height: Ns,
          draw: ss => {
            vs.c.fontSize = Ms * cs, vs.c.fontWeight = "bold", vs.c.font = "'Jetbrains Mono', monospace", vs.c.drawText(ss, Fs, 0, (-10 - 7 * As) * cs, ns, Ns)
          }
        }
      }(JSON.parse(Qs), Cs);
      if (ss === Ms.Leaderboard) return function(ss, Qs, fs) {
        var Ts;
        const ws = (0, Bs.l)(ss.opts, Os),
          Ds = (0, Bs.g)(ws, fs),
          Ks = {
            top: (0, Bs.i)(ws, (0, Bs.n)(ss.top)),
            around: null !== (Ts = ss.around) && void 0 !== Ts ? Ts : null,
            showPlayerText: Qs.canSeePlayerWrittenText,
            localPlayerDbId: Qs.localPlayerDbId
          };
        return {
          width: Ds.pixelWidth,
          height: Ds.pixelHeight,
          draw: ss => {
            const {
              a: Qs,
              d: fs
            } = ss.getTransform();
            (0, Bs.c)(ss, Math.round(Ds.pixelWidth * Qs), Math.round(Ds.pixelHeight * fs), Ds, ws, Ks)
          }
        }
      }(JSON.parse(Qs), Cs, ys);
      throw new Error(`unknown text plane kind ${ss}`)
    }
    const Vs = 2 ** Math.floor(Math.log2(ys));

    function Es(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ss.length < 2) return [0, 0];
        const Ds = (0, ws.b)(Qs);
        if (!Ds) return [0, 0];
        const Ks = ps();
        Ks !== ks && (ks = Ks, xs());
        const [ls] = ss, Fs = Gs.decode(ss.subarray(1));
        let vs;
        ls !== Ms.Board && ls !== Ms.Leaderboard || !Cs.canSeePlayerWrittenText || Cs.glyphsShown(Fs), Ds.save();
        try {
          vs = is(ls, Fs, Ds)
        } finally {
          Ds.restore()
        }
        if (null === vs || !(vs.width > 0 && vs.height > 0)) return [0, 0];
        const Us = Math.min(1, ys / vs.width, ys / vs.height),
          Hs = ss => Ts ? function(ss) {
            const Qs = 2 ** Math.ceil(Math.log2(ss));
            return Math.min(Vs, Qs - ss > ss - Qs / 2 ? Qs / 2 : Qs)
          }(ss) : Math.min(ys, Math.ceil(ss * Us)),
          [as, Bs] = [Hs(vs.width), Hs(vs.height)];
        ! function(ss, Qs, fs, Ts, ws) {
          const Ds = Math.max(ss.width, fs),
            Ks = Math.max(ss.height, Ts),
            ls = ws || Ds * Ks > Math.max(Ns * fs * Ts, cs),
            [Fs, vs] = ls ? [fs, Ts] : [Ds, Ks];
          Fs === ss.width && vs === ss.height ? Qs.clearRect(0, 0, Fs, vs) : (ss.width = Fs, ss.height = vs)
        }(Qs, Ds, as, Bs, fs), Ds.save();
        try {
          const [ss, Qs] = Ts ? [as / vs.width, Bs / vs.height] : [Us, Us];
          1 === ss && 1 === Qs || Ds.scale(ss, Qs), vs.draw(Ds)
        } finally {
          Ds.restore()
        }
        return [as, Bs]
      } catch (Ds) {
        ! function(ss, Qs) {
          Ls < ns && (Ls++, console.warn(`[bloxd-wasm-client] ${ss}`, Qs))
        }("could not raster a text plane", Ds);
        try {
          Qs.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);