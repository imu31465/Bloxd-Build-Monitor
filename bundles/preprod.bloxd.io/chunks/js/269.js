export const id = 269;
export const ids = [269];
export const modules = {
  39091: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => Ys
    });
    var fs = xs(5169);
    let Bs = null,
      Gs = null;

    function Ys() {
      return Gs ??= xs.e(267).then((() => xs(38923))).then((ss => {
        let {
          ITEM_SPRITES: ds,
          ITEM_SPRITES_WITHOUT_FILE: xs,
          ITEM_FILES_WITHOUT_SPRITE: Gs
        } = ss;
        Bs = function(ss, ds, xs) {
          const Bs = new Set,
            Gs = (0, fs.u)(ds);
          let Ys = 0;
          for (const [fs, Xs] of ss.entries()) fs === Gs[Ys] ? Ys++ : Bs.add(Xs);
          if ("" !== xs)
            for (const Xs of xs.split(fs.r)) Bs.add(Xs);
          return Bs
        }(ds.split(fs.r), xs, Gs)
      }), (ss => {
        throw Gs = null, ss
      })), Gs
    }

    function Xs(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = Bs) || void 0 === xs ? void 0 : xs.has(ss)) && void 0 !== ds && ds
    }
  },
  38990: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => es,
      f: () => cs,
      i: () => Hs,
      k: () => vs
    });
    var fs = xs(38998),
      Bs = xs(8712),
      Gs = xs(8806),
      Ys = xs(39002),
      Xs = xs(39010),
      rs = xs(39015),
      Es = xs(9147),
      qs = xs(9277),
      Ns = xs(39024),
      Ks = xs(9495),
      ws = xs(8559),
      Ls = xs(9772),
      Vs = xs(39026),
      Fs = xs(39033),
      is = xs(9800),
      Os = xs(39040),
      ps = xs(39043),
      us = xs(456);
    const gs = {
        redTeam: Gs.d,
        blueTeam: Fs.f,
        greenTeam: ps.g,
        yellowTeam: is.i,
        cyanTeam: rs.d,
        whiteTeam: ws.faPlus,
        pinkTeam: qs.g,
        grayTeam: Ns.i,
        blackTeam: Vs.i,
        orangeTeam: Os.f,
        lilacTeam: Ys.e,
        purpleTeam: Ks.d,
        magentaTeam: Xs.d,
        brownTeam: fs.g,
        limeTeam: Bs.faBolt,
        lightGrayTeam: Es.d,
        lightBlueTeam: Ls.f
      },
      es = Object.fromEntries(Object.values(gs).map((ss => [Rs(ss), ss])));

    function Rs(ss) {
      return `team-${ss.iconName}`
    }
    const Ss = new Map;
    for (const [Us, Ts] of Object.entries(gs)) {
      const ss = Rs(Ts),
        ds = us.M[Us];
      ds && Ss.set(ds.toLowerCase(), {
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
    let bs = !1;
    const Ws = new Set;

    function cs(ss) {
      if (ss !== bs) {
        bs = ss;
        for (const ss of Ws) ss()
      }
    }

    function Hs(ss) {
      var ds;
      return "string" === typeof ss && bs && null !== (ds = Ss.get(ss.toLowerCase())) && void 0 !== ds ? ds : null
    }

    function vs(ss) {
      return Ws.add(ss), () => {
        Ws.delete(ss)
      }
    }
  },
  38980: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      h: () => Ys
    });
    var fs = xs(9890);

    function Bs(ss) {
      const [ds, xs, , , fs] = ss.icon;
      return {
        width: ds,
        height: xs,
        path: "string" === typeof fs ? fs : fs.join(" ")
      }
    }
    const Gs = new Map([
      ["trophy", Bs(fs.f)]
    ]);

    function Ys(ss) {
      var ds;
      return null !== (ds = Gs.get(ss)) && void 0 !== ds ? ds : null
    }
  },
  39062: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      f: () => rs,
      g: () => Xs,
      h: () => Es
    });
    var fs = xs(2379);
    let Bs = null,
      Gs = 0;
    const Ys = new Set;

    function Xs() {
      return Bs
    }

    function rs() {
      return Gs
    }

    function Es(ss) {
      Bs = ss, Gs++, (0, fs.b)();
      for (const ds of Ys) ds()
    }

    function qs(ss) {
      Ys.add(ss)
    }
  },
  39085: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      i: () => Xs
    });
    var fs = xs(39091);
    let Bs = null,
      Gs = null;

    function Ys() {
      return Bs ??= xs.e(81).then((() => xs(44936))).catch((ss => {
        throw Bs = null, ss
      })), Bs
    }

    function Xs() {
      return Gs ??= Promise.all([Ys(), (0, fs.d)()]).then((ss => {
        let [ds] = ss;
        return ds
      }), (ss => {
        throw Gs = null, ss
      })), Gs
    }
  },
  38987: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => gs
    });
    var fs = xs(5875),
      Bs = xs(1495),
      Gs = xs(721),
      Ys = xs(2432),
      Xs = xs(38990),
      rs = xs(38971);
    const Es = 10,
      qs = 3,
      Ns = 3,
      Ks = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      ws = 64,
      Ls = 69;

    function Vs(ss) {
      return "object" !== typeof ss || null === ss || Array.isArray(ss) ? void 0 : ss
    }
    const Fs = new Set(fs.b);

    function is(ss, ds) {
      return "string" === typeof ss ? (0, rs.w)(ss, ds) : ds
    }

    function Os(ss) {
      return is(ss.width, qs)
    }

    function ps(ss, ds) {
      var xs;
      const fs = null !== (xs = ss.applyTo) && void 0 !== xs ? xs : "both";
      return "both" === fs || fs === ds
    }

    function us(ss) {
      const ds = Os(ss);
      return "glow" === ss.style ? ds * Ns : Math.ceil(ds / 2) + 1
    }

    function gs(ss, ds, xs) {
      var fs, qs;
      const gs = null !== (fs = Vs(ss.info)) && void 0 !== fs ? fs : {},
        es = "string" === typeof ss.name ? ss.name : "",
        Rs = gs.subtitle;
      if (Array.isArray(gs.content) && 0 === gs.content.length && !(Array.isArray(Rs) && Rs.length > 0)) return null;
      const Ss = "number" === typeof ss.hideNameSeed ? ss.hideNameSeed : null,
        bs = "" === es || !0 === ss.mesh ? es : (0, Bs.c)(es, !xs.canSeeRealPlayerNames, Ss);
      if (!bs && !gs.content) return null;
      const Ws = "string" === typeof ss.colour ? ss.colour : "default",
        cs = Object.hasOwn(Gs.x, Ws) ? Gs.x[Ws] : void 0,
        Hs = gs.content ? (0, rs.l)(gs.content, rs.d.DEFAULT_FONT_SIZE, xs, cs) : [{
          kind: "text",
          text: bs,
          size: rs.d.DEFAULT_FONT_SIZE,
          colour: cs
        }],
        vs = [],
        Us = "boolean" === typeof ss.player ? ss.player : Array.isArray(ss.ranks),
        Ts = Us ? (0, Xs.i)(gs.backgroundColor) : null;
      Ts && vs.push({
        kind: "rank",
        rank: Ts
      });
      for (const Bs of Array.isArray(ss.ranks) ? ss.ranks : []) {
        const ss = (0, rs.x)(Bs);
        null !== ss && void 0 !== ss && ss.nameTag && ss.visible && vs.push({
          kind: "rank",
          rank: ss
        })
      }
      vs.push(...Hs);
      const ys = Us && "" !== es ? xs.socialBadge(es) : null;
      null !== ys && vs.push({
        kind: "rank",
        rank: Ys.j[ys]
      }), "number" === typeof ss.FX && vs.push({
        kind: "text",
        text: ` ${ss.FX}m`,
        size: rs.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Zs = Rs ? (0, rs.l)(Rs, rs.d.DEFAULT_SUBTITLE_FONT_SIZE, xs) : null,
        Cs = "string" === typeof gs.backgroundColor ? gs.backgroundColor : "#22283b",
        As = "string" === typeof gs.subtitleBackgroundColor ? gs.subtitleBackgroundColor : "#1a1e2d",
        zs = Vs(gs.healthbar),
        as = Vs(gs.border),
        ls = Array.isArray(ss.effects) ? ss.effects.filter((ss => "string" === typeof ss && Fs.has(ss))) : [],
        os = "number" === typeof ss.health ? Math.max(0, Math.min(1, ss.health)) : null,
        ms = (0, rs.h)(vs, ds, xs),
        Is = (0, rs.h)(null !== Zs && void 0 !== Zs ? Zs : [], ds, xs),
        Qs = {
          width: rs.d.EFFECT_ICON_SIZE * ls.length,
          height: ls.length > 0 ? rs.d.EFFECT_ICON_SIZE : 0
        },
        ks = as && ps(as, "nametag") ? us(as) : 0,
        Ps = is(null === zs || void 0 === zs ? void 0 : zs.height, Es),
        ns = as && ps(as, "healthbar") ? us(as) : 0,
        Ms = "never" === (null !== (qs = null === zs || void 0 === zs ? void 0 : zs.display) && void 0 !== qs ? qs : "onDamage") ? 0 : Ps + ns,
        ts = Math.max(Qs.height, ks),
        hs = Math.max(rs.d.VERTICAL_PADDING, Ms, ks);
      let Ds = Math.max(ms.width, Is.width, Qs.width);
      if (as) {
        const ss = us(as) + rs.d.HORIZONTAL_PADDING / 2;
        Ds = Math.max(Ds, Math.max(ms.width, Is.width) + rs.d.HORIZONTAL_PADDING + 2 * ss)
      }
      const sj = ms.height + Is.height + ts + hs,
        jj = ms.width + rs.d.HORIZONTAL_PADDING,
        dj = Is.width + rs.d.HORIZONTAL_PADDING,
        xj = Math.max(jj, dj),
        fj = (Ds - xj) / 2,
        Jj = Math.max(Qs.height, ks);
      return {
        width: Ds,
        height: sj,
        draw: ss => {
          const ds = [];
          if (ss.fillStyle = Cs, ss.fillRect(fj, Jj, xj, ms.height), (0, rs.t)(vs, (Ds - jj) / 2 + rs.d.HORIZONTAL_PADDING / 2, Jj, ms.height, ss, xs, ds), Zs) {
            const fs = Jj + ms.height;
            ss.fillStyle = As, ss.fillRect(fj, fs, xj, Is.height), (0, rs.t)(Zs, (Ds - dj) / 2 + rs.d.HORIZONTAL_PADDING / 2, fs, Is.height, ss, xs, ds)
          }
          let fs = null;
          if (null !== os) {
            const ds = sj - Ps - ns;
            null !== zs && void 0 !== zs && zs.backgroundColour && (ss.fillStyle = zs.backgroundColour, ss.fillRect(fj, ds, xj, Ps)), ss.fillStyle = function(ss, ds) {
              const xs = null === ss || void 0 === ss ? void 0 : ss.foregroundColour;
              if ("string" === typeof xs) return xs;
              const fs = [...Array.isArray(xs) && xs.length > 0 ? xs : Ks].sort(((ss, ds) => ss.healthFraction - ds.healthFraction)),
                Bs = fs.find((ss => ds <= ss.healthFraction));
              return (null !== Bs && void 0 !== Bs ? Bs : fs[fs.length - 1]).colour
            }(zs, os), ss.fillRect(fj, ds, Math.round(xj * os), Ps), fs = {
              x: fj,
              y: ds,
              width: xj,
              height: Ps
            }
          }
          if (as) {
            const ds = [];
            ps(as, "nametag") && ds.push({
              x: fj,
              y: Jj,
              width: xj,
              height: ms.height + (Zs ? Is.height : 0)
            }), fs && ps(as, "healthbar") && ds.push(fs), ds.length > 0 && function(ss, ds, xs) {
              const fs = Os(ds),
                Bs = fs / 2,
                Gs = ss => ss.width > 0 && ss.height > 0,
                Ys = xs.map((ss => ({
                  x: ss.x + Bs,
                  y: ss.y + Bs,
                  width: ss.width - fs,
                  height: ss.height - fs
                }))).filter(Gs);
              if (0 === Ys.length) return;
              const Xs = ds => {
                const xs = ds.filter(Gs);
                if (0 !== xs.length) {
                  ss.beginPath();
                  for (const ds of xs) ss.rect(ds.x, ds.y, ds.width, ds.height);
                  ss.stroke()
                }
              };
              if (ss.save(), ss.strokeStyle = ds.colour, ss.lineWidth = fs, ss.lineJoin = "round", "glow" === ds.style) ss.shadowColor = ds.colour, ss.shadowBlur = fs * Ns, Xs(Ys), Xs(Ys);
              else if ("double" === ds.style) {
                Xs(Ys);
                const ss = fs + 2;
                Xs(Ys.map((ds => ({
                  x: ds.x + ss,
                  y: ds.y + ss,
                  width: ds.width - 2 * ss,
                  height: ds.height - 2 * ss
                }))))
              } else Xs(Ys);
              ss.restore()
            }(ss, as, ds)
          }(0, rs.o)(ds, ss);
          for (let Bs = 0; Bs < ls.length; Bs++) {
            const ds = xs.effectImage(ls[Bs]);
            ds && (ss.imageSmoothingEnabled = !1, ss.drawImage(ds, 5 + Ls * Bs, 5, ws, ws))
          }
        }
      }
    }
  },
  38971: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      h: () => us,
      l: () => Vs,
      o: () => Rs,
      r: () => es,
      t: () => gs,
      w: () => Ns,
      x: () => ws
    });
    var fs = xs(721),
      Bs = xs(447),
      Gs = xs(2524),
      Ys = xs(38980);
    const Xs = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      rs = 41;

    function Es(ss) {
      return `bolder ${ss}px 'Jetbrains Mono'`
    }

    function qs(ss) {
      return "object" === typeof ss && null !== ss
    }

    function Ns(ss, ds) {
      const xs = "number" === typeof ss ? ss : "string" === typeof ss ? Number(ss.replace("px", "")) : NaN;
      return Number.isFinite(xs) && xs > 0 ? xs : ds
    }

    function Ks(ss) {
      return qs(ss) ? ss : void 0
    }

    function ws(ss) {
      const ds = "number" === typeof ss ? fs.A[ss] : ss;
      return "string" === typeof ds && Object.hasOwn(fs.m, ds) ? fs.m[ds] : void 0
    }

    function Ls(ss, ds) {
      return "string" === typeof ss ? ss : qs(ss) ? "string" === typeof ss.translationKey ? ds.translate(ss.translationKey, ss.params).map((ss => "string" === typeof ss ? ss : ss.icon)).join("") : "string" === typeof ss.entityName ? ds.shownPlayerName(ss.entityName) : "" : void 0 === ss || null === ss ? "" : String(ss)
    }

    function Vs(ss, ds, xs, fs) {
      if (!Array.isArray(ss)) return [];
      const Gs = [];
      for (const Es of ss) {
        var Ys, rs;
        if (qs(Es) && "chatTag" in Es) {
          Gs.push({
            kind: "rank",
            rank: Es
          });
          continue
        }
        if (qs(Es) && "icon" in Es && !("mainRGB" in Es)) {
          const ss = Ks(Es.style);
          Gs.push({
            kind: "icon",
            icon: String(Es.icon),
            size: Ns(null === ss || void 0 === ss ? void 0 : ss.fontSize, Xs.DEFAULT_FONT_SIZE),
            colour: (0, Bs.zc)(ss)
          });
          continue
        }
        if (qs(Es) && (0, Bs.Qb)(Es)) {
          Gs.push({
            kind: "text",
            text: "",
            size: ds,
            colour: fs
          });
          continue
        }
        let ss, ws;
        qs(Es) && (0, Bs.Nb)(Es) ? (ss = xs.keyBindingText(String(Es.action)), ws = Ks(Es.style)) : qs(Es) && "str" in Es ? (ss = Es.str, ws = Ks(Es.style)) : ss = Es;
        const Vs = Ns(null === (Ys = ws) || void 0 === Ys ? void 0 : Ys.fontSize, ds),
          Fs = null !== (rs = (0, Bs.zc)(ws)) && void 0 !== rs ? rs : fs;
        if (qs(ss) && "string" === typeof ss.translationKey) {
          const ds = xs.translate(ss.translationKey, ss.params);
          if (ds.some((ss => "string" !== typeof ss))) {
            for (const ss of ds) Gs.push("string" === typeof ss ? {
              kind: "text",
              text: ss,
              size: Vs,
              colour: Fs
            } : {
              kind: "icon",
              icon: ss.icon,
              size: Vs
            });
            continue
          }
        }
        Gs.push({
          kind: "text",
          text: Ls(ss, xs),
          size: Vs,
          colour: Fs
        })
      }
      return Gs
    }

    function Fs(ss) {
      return void 0 !== ss && "rank" !== ss.kind
    }

    function is(ss, ds) {
      const xs = Fs(ss),
        fs = Fs(ds);
      return void 0 === ss && !fs || !xs && void 0 === ds ? 0 : xs !== fs ? .5 * Xs.HORIZONTAL_PADDING : 0
    }

    function Os(ss) {
      return "rank" === ss.kind ? Xs.DEFAULT_FONT_SIZE : ss.size
    }

    function ps(ss, ds, xs) {
      return "icon" === ss.kind ? ss.size : "rank" === ss.kind ? ss.rank.icon === fs.t ? Gs.e + Xs.HORIZONTAL_PADDING : function(ss, ds) {
        const xs = ds.rankIcon(ss.rank.icon);
        return xs ? rs * (xs.width / xs.height) : rs
      }(ss, xs) + Xs.HORIZONTAL_PADDING : (xs.glyphsShown(ss.text), ds.font = Es(ss.size), ds.measureText(ss.text).width)
    }

    function us(ss, ds, xs) {
      if (0 === ss.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let fs = 0;
      for (const Ys of ss) fs = Math.max(fs, Os(Ys));
      const Bs = [];
      let Gs = is(void 0, ss[0]);
      for (let Ys = 0; Ys < ss.length; Ys++) {
        const fs = Gs;
        Gs += ps(ss[Ys], ds, xs), Gs += is(ss[Ys], ss[Ys + 1]), Bs.push({
          x: fs,
          width: Gs - fs
        })
      }
      return {
        width: Gs,
        height: fs + Xs.VERTICAL_PADDING,
        sizes: Bs
      }
    }

    function gs(ss, ds, xs, fs, Bs, Gs, Ys) {
      ds += is(void 0, ss[0]);
      for (let Xs = 0; Xs < ss.length; Xs++) {
        const rs = es(ss[Xs], ds, xs, fs, Bs, Gs, Ys);
        ds += 0 === rs ? 0 : rs + is(ss[Xs], ss[Xs + 1])
      }
    }

    function es(ss, ds, xs, Bs, qs, Ns, Ks, ws) {
      var Ls;
      if ("icon" === ss.kind) {
        const fs = (0, Ys.h)(ss.icon);
        var Vs;
        if (fs) return function(ss, ds, xs, fs, Bs, Gs) {
          const Ys = fs / Math.max(ss.width, ss.height);
          Ss(Gs, new Path2D(ss.path), ds + (fs - ss.width * Ys) / 2, xs + (fs - ss.height * Ys) / 2, Ys, Bs, "black")
        }(fs, ds, xs + Xs.VERTICAL_PADDING / 2, ss.size, null !== (Vs = ss.colour) && void 0 !== Vs ? Vs : "white", qs), ss.size;
        const Bs = Ns.iconImage(ss.icon);
        return Bs && Ks.push({
          image: Bs,
          x: ds,
          y: xs + Xs.VERTICAL_PADDING / 2,
          size: ss.size
        }), ss.size
      }
      if ("rank" === ss.kind) {
        const Ys = null !== ws && void 0 !== ws ? ws : ps(ss, qs, Ns);
        return function(ss, ds, xs, Bs, Ys, Xs, Es) {
          var qs, Ns;
          const {
            rank: Ks
          } = ss;
          if (Ks.icon === fs.t) return void(0, Gs.j)(Xs, ds, xs, Bs, Ys, ((ss, ds, xs, fs, Bs, Gs) => {
            Ss(Xs, ss, ds, xs, fs, Bs, Gs)
          }));
          Xs.fillStyle = Ks.mainRGB, Xs.fillRect(ds, xs, Bs, Ys);
          const ws = Es.rankIcon(Ks.icon);
          if (!ws) return;
          const Ls = rs / ws.height,
            Vs = ds + (Bs - ws.width * Ls) / 2,
            Fs = xs + (Ys - rs) / 2;
          Ss(Xs, new Path2D(ws.path), Vs, Fs, Ls, (null === (qs = Ks.nameTag) || void 0 === qs ? void 0 : qs.iconRGB) || "white", (null === (Ns = Ks.nameTag) || void 0 === Ns ? void 0 : Ns.iconShadowRGB) || "black")
        }(ss, ds, xs, Ys, Bs, qs, Ns), Ys
      }
      if (0 === ss.text.length) return 0;
      const Fs = Es(ss.size);
      qs.font = Fs;
      const is = null !== ws && void 0 !== ws ? ws : qs.measureText(ss.text).width;
      return function(ss, ds, xs, fs, Bs, Gs) {
        const Ys = Xs.TEXT_SHADOW_WIDTH;
        Gs.font = fs, Gs.fillStyle = "black";
        for (const Xs of [-1, 1])
          for (const fs of [-1, 1]) Gs.fillText(ss, ds + Ys * Xs, xs + Ys * fs);
        Gs.fillStyle = Bs, Gs.fillText(ss, ds, xs)
      }(ss.text, ds, xs + Bs - Xs.VERTICAL_PADDING + 5, Fs, null !== (Ls = ss.colour) && void 0 !== Ls ? Ls : "white", qs), is
    }

    function Rs(ss, ds) {
      for (const {
          image: xs,
          x: fs,
          y: Bs,
          size: Gs
        }
        of ss) ds.imageSmoothingEnabled = !1, ds.drawImage(xs, fs, Bs, Gs, Gs)
    }

    function Ss(ss, ds, xs, fs, Bs, Gs, Ys) {
      const rs = Xs.TEXT_SHADOW_WIDTH;
      for (const Xs of [-1, 1])
        for (const Gs of [-1, 1]) bs(ss, ds, xs + rs * Xs, fs + rs * Gs, Bs, Ys);
      bs(ss, ds, xs, fs, Bs, Gs)
    }

    function bs(ss, ds, xs, fs, Bs, Gs) {
      ss.save(), ss.translate(xs, fs), ss.scale(Bs, Bs), ss.fillStyle = Gs, ss.fill(ds), ss.restore()
    }
  },
  39059: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => xj,
      e: () => Xj,
      f: () => hs,
      h: () => sj,
      k: () => jj,
      m: () => dj,
      p: () => qj,
      r: () => Ds,
      u: () => Ms
    });
    var fs = xs(5875),
      Bs = xs(5900),
      Gs = xs(36692),
      Ys = xs(5161),
      Xs = xs(5154),
      rs = xs(1698),
      Es = xs(38959),
      qs = xs(117),
      Ns = xs(1492),
      Ks = xs(38990),
      ws = xs(39062),
      Ls = xs(456),
      Vs = xs(39070);
    const Fs = "Jetbrains Mono",
      is = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Os = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function ps(ss) {
      return ss.split(",").map((ss => {
        const [ds, xs = ds] = ss.slice(2).split("-");
        return [parseInt(ds, 16), parseInt(xs, 16)]
      }))
    }
    const us = {
        latin: ps(is),
        rest: ps(Os)
      },
      gs = new RegExp(`[${us.rest.map((ss=>{let[ds,xs]=ss;return`\\u{${ds.toString(16)}}-\\u{${xs.toString(16)}}`})).join("")}]`, "u");

    function es(ss) {
      return ds => {
        console.warn(`[bloxd-wasm-client] the text font's ${ss} file did not load`, ds)
      }
    }
    const Rs = ["latin", "rest"];
    const Ss = new Set,
      bs = new Set;
    let Ws = !1;
    var cs = xs(39085),
      Hs = xs(10180),
      vs = xs(9578),
      Us = xs(9780),
      Ts = xs(9912),
      ys = xs(10044),
      Zs = xs(10060),
      Cs = xs(10080),
      As = xs(38980);
    const zs = {
        youtube: Hs.f,
        "person-military-pointing": vs.d,
        sparkle: Us.e,
        user: Ts.i,
        wifi: ys.faWifi,
        wrench: Zs.f,
        zap: Cs.e,
        ...Ks.e
      },
      as = new Map(Object.entries(zs).map((ss => {
        let [ds, xs] = ss;
        return [ds, (0, As.d)(xs)]
      })));
    let ls = !1;
    const os = new Set;
    const ms = 397,
      Is = 1,
      Qs = {
        translate: ss => [ss],
        keyBindingText: ss => ss,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let ks = null,
      Ps = 0,
      ns = "none";

    function Ms() {
      return Ps
    }
    const ts = new Set;

    function hs(ss) {
      return ts.add(ss), () => {
        ts.delete(ss)
      }
    }

    function Ds() {
      Ps++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Ss.clear(), bs.clear(), Ws = !1, ns = "all") : "none" === ns && (ns = "notBoards");
      for (const ss of ts) ss()
    }(0, Ks.k)((() => {
      Ds(!1)
    })), (0, rs.r)((() => {
      (function() {
        const ss = ls;
        return ls = !1, ss
      })() && Ds(!1)
    }));
    const sj = new class {
      constructor(ss) {
        this.loaded = ss, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Fs, `url(${(0,Vs.f)()}) format("woff2")`, {
            unicodeRange: is
          }).load().then((ss => {
            document.fonts.add(ss), this.land("latin")
          }), es("Latin"));
          const ss = new FontFace(Fs, `url(${(0,Vs.h)()}) format("woff2")`, {
            unicodeRange: Os,
            display: "swap"
          });
          document.fonts.add(ss), ss.loaded.then((() => {
            this.land("rest")
          }), es("rest")), this.rest = ss, this.restWanted && ss.load()
        }
        return this.latin
      }
      land(ss) {
        this.landed.add(ss), this.loaded(ss)
      }
      drawsWithout(ss, ds) {
        return !this.landed.has(ss) && ("latin" === ss || gs.test(ds) || ds.includes("\\u"))
      }
      loadRest() {
        var ss;
        this.restWanted || (this.restWanted = !0, null === (ss = this.rest) || void 0 === ss || ss.load())
      }
      async untilLoadedFor(ss) {
        await this.load(), this.loadFor(ss), await document.fonts.load(`16px '${Fs}'`, ss).catch((ds => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ss, ds)
        }))
      }
      loadFor(ss) {
        !this.restWanted && gs.test(ss) && this.loadRest()
      }
    }((ss => {
      Ds(function(ss) {
        return Ss.has(ss)
      }(ss))
    }));

    function jj(ss) {
      Object.assign(Qs, ss), Qs.loadsFontRest && sj.loadRest(), Ds(!1)
    }

    function dj(ss) {
      if (ss === ks) return;
      const ds = ks;
      ks = ss,
        function(ss) {
          if (Ws) return !0;
          const ds = ss.flatMap((ss => null === ss ? [] : [(0, Ls.Wc)(ss)]));
          for (const xs of bs)
            for (const ss of ds)
              if (xs.includes(ss)) return !0;
          return !1
        }([ds, ss]) && Ds()
    }

    function xj(ss) {
      if ("none" === ns || null === ss) return;
      ss(ms, "all" === ns ? 0 : Is, new Uint8Array(0)) && (ns = "none")
    }
    const fj = new Map,
      Jj = new Map;

    function Bj(ss, ds, xs) {
      var fs;
      const Bs = xs ? `${ss}#${xs.join(",")}` : ss,
        Gs = fj.get(Bs);
      if (Gs) return Gs.image;
      const Ys = {
        image: null !== (fs = Jj.get(Bs)) && void 0 !== fs ? fs : null
      };
      return fj.set(Bs, Ys), ds().then((async ss => {
        if (null === ss) return null;
        const ds = new Image;
        ds.crossOrigin = "anonymous", ds.src = ss, await ds.decode();
        const fs = await createImageBitmap(ds);
        if (!xs) return fs;
        try {
          return function(ss, ds) {
            let [xs, fs, Bs] = ds;
            const Gs = (0, Es.f)(ss.width, ss.height),
              {
                canvas: Ys
              } = Gs;
            return Gs.drawImage(ss, 0, 0), Gs.globalCompositeOperation = "multiply", Gs.fillStyle = `rgb(${xs}, ${fs}, ${Bs})`, Gs.fillRect(0, 0, Ys.width, Ys.height), Gs.globalCompositeOperation = "destination-in", Gs.drawImage(ss, 0, 0), Ys
          }(fs, xs)
        } finally {
          fs.close()
        }
      })).then((ss => {
        fj.get(Bs) === Ys && Jj.delete(Bs), ss !== Ys.image && (Ys.image = ss, Ds(!1))
      }), (ds => {
        console.warn(`[bloxd-wasm-client] text icon ${ss} did not load`, ds), fj.get(Bs) === Ys && (fj.delete(Bs), Jj.delete(Bs), null !== Ys.image && Ds(!1))
      })), Ys.image
    }(0, ws.b)((() => {
      Jj.clear();
      for (const [ss, {
          image: ds
        }] of fj) null !== ds && Jj.set(ss, ds);
      fj.clear(), Ds(!1)
    }));
    const Gj = new Set(fs.b),
      Yj = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Xj() {
      (0, cs.i)().catch((() => {}))
    }

    function rj(ss) {
      return Gj.has(ss) ? Bj(`icon:${ss}`, (async () => {
        var ds, xs;
        return null !== (ds = null === (xs = (0, ws.g)()) || void 0 === xs ? void 0 : xs.textureUrl(ss)) && void 0 !== ds ? ds : (await (0, cs.e)()).ingameIconUrl(ss)
      })) : null
    }
    let Ej = "unasked";
    const qj = {
      get canSeeRealPlayerNames() {
        return qs.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return qs.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return ks
      },
      shownPlayerName: ss => (0, Ns.e)(ss, Qs.hiddenNames),
      translate: (ss, ds) => {
        const xs = "object" === typeof ds && null !== ds ? ds : void 0;
        return Qs.translate(ss, (0, Ns.i)(xs, Qs.hiddenNames))
      },
      keyBindingText: ss => Qs.keyBindingText(ss),
      socialBadge: ss => Qs.socialBadge(ss, Qs.hiddenNames),
      iconImage: function(ss) {
        if (Gj.has(ss)) return rj(ss);
        if ("unasked" === Ej && (Ej = "loading", (0, Xs.e)().then((() => {
            Ej = "in", Ds(!1)
          }), (ss => {
            Ej = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ss)
          }))), "in" !== Ej) return null;
        const ds = (0, Ys.b)(ss),
          xs = void 0 === ds ? void 0 : (0, Gs.itemTypeNameOf)(ds);
        if ("Gun" === xs) return null;
        const fs = (0, Xs.b)(ss),
          rs = void 0 !== xs && Yj.has(xs);
        if (rs && void 0 === fs) return null;
        const Es = void 0 !== ds && "GrayscaleArmour" === (0, Gs.itemTypeOf)(ds) || Object.hasOwn(Bs.d, ss),
          qs = null !== fs && void 0 !== fs ? fs : ss;
        return Bj(rs ? `block:${qs}` : `item:${qs}`, (async () => {
          var ss, ds;
          const xs = (0, ws.g)(),
            fs = await (0, cs.i)();
          return null !== (ss = null !== (ds = null === xs || void 0 === xs ? void 0 : xs.textureUrl(qs)) && void 0 !== ds ? ds : fs.itemSpriteUrl(qs)) && void 0 !== ss ? ss : rs ? null : fs.notFoundUrl()
        }), Es ? (0, Bs.g)(ss) : void 0)
      },
      effectImage: rj,
      rankIcon: function(ss) {
        const ds = as.get(ss);
        if (ds) return ds;
        const xs = (0, rs.e)(ss, (0, rs.g)(ss));
        if (!xs) return (0, rs.f)("brands") && (0, rs.f)("solid") ? os.has(ss) || (os.add(ss), console.warn(`[bloxd-wasm-client] unknown rank icon "${ss}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : ls = !0, null;
        const fs = (0, As.d)(xs);
        return as.set(ss, fs), fs
      },
      glyphsShown: ss => {
        sj.loadFor(ss)
      },
      boardDrawn: (ss, ds) => {
        ! function(ss, ds, xs) {
          for (const fs of Rs) xs.drawsWithout(fs, ss) && Ss.add(fs);
          !ds || Ws || bs.has(ss) || (bs.add(ss), bs.size > 64 && (bs.clear(), Ws = !0))
        }(ss, ds, sj)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);