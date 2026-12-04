export const id = 269;
export const ids = [269];
export const modules = {
  38873: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      f: () => bs
    });
    var Ps = qs(5128);
    let as = null,
      Ys = null;

    function bs() {
      return Ys ??= qs.e(267).then((() => qs(38713))).then((ss => {
        let {
          ITEM_SPRITES: Ms,
          ITEM_SPRITES_WITHOUT_FILE: qs,
          ITEM_FILES_WITHOUT_SPRITE: Ys
        } = ss;
        as = function(ss, Ms, qs) {
          const as = new Set,
            Ys = (0, Ps.u)(Ms);
          let bs = 0;
          for (const [Ps, gs] of ss.entries()) Ps === Ys[bs] ? bs++ : as.add(gs);
          if ("" !== qs)
            for (const gs of qs.split(Ps.p)) as.add(gs);
          return as
        }(Ms.split(Ps.p), qs, Ys)
      }), (ss => {
        throw Ys = null, ss
      })), Ys
    }

    function gs(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = as) || void 0 === qs ? void 0 : qs.has(ss)) && void 0 !== Ms && Ms
    }
  },
  38782: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Qs,
      e: () => ps,
      f: () => Hs,
      g: () => Ks
    });
    var Ps = qs(38785),
      as = qs(8650),
      Ys = qs(8736),
      bs = qs(38793),
      gs = qs(38798),
      vs = qs(38801),
      Fs = qs(9057),
      zs = qs(9183),
      Xs = qs(38807),
      ds = qs(9383),
      os = qs(8491),
      Bs = qs(9619),
      Os = qs(38813),
      is = qs(38815),
      Ds = qs(9645),
      ts = qs(38824),
      Gs = qs(38830),
      Zs = qs(450);
    const Us = {
        redTeam: Ys.e,
        blueTeam: is.h,
        greenTeam: Gs.d,
        yellowTeam: Ds.g,
        cyanTeam: vs.f,
        whiteTeam: os.faPlus,
        pinkTeam: zs.g,
        grayTeam: Xs.h,
        blackTeam: Os.g,
        orangeTeam: ts.f,
        lilacTeam: bs.f,
        purpleTeam: ds.h,
        magentaTeam: gs.e,
        brownTeam: Ps.h,
        limeTeam: as.faBolt,
        lightGrayTeam: Fs.g,
        lightBlueTeam: Bs.i
      },
      Qs = Object.fromEntries(Object.values(Us).map((ss => [Ws(ss), ss])));

    function Ws(ss) {
      return `team-${ss.iconName}`
    }
    const Es = new Map;
    for (const [ns, Is] of Object.entries(Us)) {
      const ss = Ws(Is),
        Ms = Zs.G[ns];
      Ms && Es.set(Ms.toLowerCase(), {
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
    let cs = !1;
    const Ss = new Set;

    function ps(ss) {
      if (ss !== cs) {
        cs = ss;
        for (const ss of Ss) ss()
      }
    }

    function Hs(ss) {
      var Ms;
      return "string" === typeof ss && cs && null !== (Ms = Es.get(ss.toLowerCase())) && void 0 !== Ms ? Ms : null
    }

    function Ks(ss) {
      return Ss.add(ss), () => {
        Ss.delete(ss)
      }
    }
  },
  38767: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      i: () => bs
    });
    var Ps = qs(9728);

    function as(ss) {
      const [Ms, qs, , , Ps] = ss.icon;
      return {
        width: Ms,
        height: qs,
        path: "string" === typeof Ps ? Ps : Ps.join(" ")
      }
    }
    const Ys = new Map([
      ["trophy", as(Ps.f)]
    ]);

    function bs(ss) {
      var Ms;
      return null !== (Ms = Ys.get(ss)) && void 0 !== Ms ? Ms : null
    }
  },
  38846: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      f: () => vs,
      h: () => gs,
      i: () => Fs
    });
    var Ps = qs(2389);
    let as = null,
      Ys = 0;
    const bs = new Set;

    function gs() {
      return as
    }

    function vs() {
      return Ys
    }

    function Fs(ss) {
      as = ss, Ys++, (0, Ps.c)();
      for (const Ms of bs) Ms()
    }

    function zs(ss) {
      bs.add(ss)
    }
  },
  38867: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      c: () => gs
    });
    var Ps = qs(38873);
    let as = null,
      Ys = null;

    function bs() {
      return as ??= qs.e(81).then((() => qs(44670))).catch((ss => {
        throw as = null, ss
      })), as
    }

    function gs() {
      return Ys ??= Promise.all([bs(), (0, Ps.f)()]).then((ss => {
        let [Ms] = ss;
        return Ms
      }), (ss => {
        throw Ys = null, ss
      })), Ys
    }
  },
  38774: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Us
    });
    var Ps = qs(5823),
      as = qs(1528),
      Ys = qs(747),
      bs = qs(2443),
      gs = qs(38782),
      vs = qs(38764);
    const Fs = 10,
      zs = 3,
      Xs = 3,
      ds = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      os = 64,
      Bs = 69;

    function Os(ss) {
      return "object" !== typeof ss || null === ss || Array.isArray(ss) ? void 0 : ss
    }
    const is = new Set(Ps.b);

    function Ds(ss, Ms) {
      return "string" === typeof ss ? (0, vs.v)(ss, Ms) : Ms
    }

    function ts(ss) {
      return Ds(ss.width, zs)
    }

    function Gs(ss, Ms) {
      var qs;
      const Ps = null !== (qs = ss.applyTo) && void 0 !== qs ? qs : "both";
      return "both" === Ps || Ps === Ms
    }

    function Zs(ss) {
      const Ms = ts(ss);
      return "glow" === ss.style ? Ms * Xs : Math.ceil(Ms / 2) + 1
    }

    function Us(ss, Ms, qs) {
      var Ps, zs;
      const Us = null !== (Ps = Os(ss.info)) && void 0 !== Ps ? Ps : {},
        Qs = "string" === typeof ss.name ? ss.name : "",
        Ws = Us.subtitle;
      if (Array.isArray(Us.content) && 0 === Us.content.length && !(Array.isArray(Ws) && Ws.length > 0)) return null;
      const Es = "number" === typeof ss.hideNameSeed ? ss.hideNameSeed : null,
        cs = "" === Qs || !0 === ss.mesh ? Qs : (0, as.e)(Qs, !qs.canSeeRealPlayerNames, Es);
      if (!cs && !Us.content) return null;
      const Ss = "string" === typeof ss.colour ? ss.colour : "default",
        ps = Object.hasOwn(Ys.B, Ss) ? Ys.B[Ss] : void 0,
        Hs = Us.content ? (0, vs.g)(Us.content, vs.b.DEFAULT_FONT_SIZE, qs, ps) : [{
          kind: "text",
          text: cs,
          size: vs.b.DEFAULT_FONT_SIZE,
          colour: ps
        }],
        Ks = [],
        ns = "boolean" === typeof ss.player ? ss.player : Array.isArray(ss.ranks),
        Is = ns ? (0, gs.f)(Us.backgroundColor) : null;
      Is && Ks.push({
        kind: "rank",
        rank: Is
      });
      for (const as of Array.isArray(ss.ranks) ? ss.ranks : []) {
        const ss = (0, vs.x)(as);
        null !== ss && void 0 !== ss && ss.nameTag && ss.visible && Ks.push({
          kind: "rank",
          rank: ss
        })
      }
      Ks.push(...Hs);
      const ks = ns && "" !== Qs ? qs.socialBadge(Qs) : null;
      null !== ks && Ks.push({
        kind: "rank",
        rank: bs.l[ks]
      }), "number" === typeof ss.Qz && Ks.push({
        kind: "text",
        text: ` ${ss.Qz}m`,
        size: vs.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const xs = Ws ? (0, vs.g)(Ws, vs.b.DEFAULT_SUBTITLE_FONT_SIZE, qs) : null,
        Ls = "string" === typeof Us.backgroundColor ? Us.backgroundColor : "#22283b",
        Ts = "string" === typeof Us.subtitleBackgroundColor ? Us.subtitleBackgroundColor : "#1a1e2d",
        ls = Os(Us.healthbar),
        As = Os(Us.border),
        fs = Array.isArray(ss.effects) ? ss.effects.filter((ss => "string" === typeof ss && is.has(ss))) : [],
        Rs = "number" === typeof ss.health ? Math.max(0, Math.min(1, ss.health)) : null,
        ys = (0, vs.c)(Ks, Ms, qs),
        Cs = (0, vs.c)(null !== xs && void 0 !== xs ? xs : [], Ms, qs),
        es = {
          width: vs.b.EFFECT_ICON_SIZE * fs.length,
          height: fs.length > 0 ? vs.b.EFFECT_ICON_SIZE : 0
        },
        hs = As && Gs(As, "nametag") ? Zs(As) : 0,
        Ns = Ds(null === ls || void 0 === ls ? void 0 : ls.height, Fs),
        us = As && Gs(As, "healthbar") ? Zs(As) : 0,
        Vs = "never" === (null !== (zs = null === ls || void 0 === ls ? void 0 : ls.display) && void 0 !== zs ? zs : "onDamage") ? 0 : Ns + us,
        ws = Math.max(es.height, hs),
        rs = Math.max(vs.b.VERTICAL_PADDING, Vs, hs);
      let ms = Math.max(ys.width, Cs.width, es.width);
      if (As) {
        const ss = Zs(As) + vs.b.HORIZONTAL_PADDING / 2;
        ms = Math.max(ms, Math.max(ys.width, Cs.width) + vs.b.HORIZONTAL_PADDING + 2 * ss)
      }
      const sM = ys.height + Cs.height + ws + rs,
        MM = ys.width + vs.b.HORIZONTAL_PADDING,
        qM = Cs.width + vs.b.HORIZONTAL_PADDING,
        PM = Math.max(MM, qM),
        aM = (ms - PM) / 2,
        YM = Math.max(es.height, hs);
      return {
        width: ms,
        height: sM,
        draw: ss => {
          const Ms = [];
          if (ss.fillStyle = Ls, ss.fillRect(aM, YM, PM, ys.height), (0, vs.r)(Ks, (ms - MM) / 2 + vs.b.HORIZONTAL_PADDING / 2, YM, ys.height, ss, qs, Ms), xs) {
            const Ps = YM + ys.height;
            ss.fillStyle = Ts, ss.fillRect(aM, Ps, PM, Cs.height), (0, vs.r)(xs, (ms - qM) / 2 + vs.b.HORIZONTAL_PADDING / 2, Ps, Cs.height, ss, qs, Ms)
          }
          let Ps = null;
          if (null !== Rs) {
            const Ms = sM - Ns - us;
            null !== ls && void 0 !== ls && ls.backgroundColour && (ss.fillStyle = ls.backgroundColour, ss.fillRect(aM, Ms, PM, Ns)), ss.fillStyle = function(ss, Ms) {
              const qs = null === ss || void 0 === ss ? void 0 : ss.foregroundColour;
              if ("string" === typeof qs) return qs;
              const Ps = [...Array.isArray(qs) && qs.length > 0 ? qs : ds].sort(((ss, Ms) => ss.healthFraction - Ms.healthFraction)),
                as = Ps.find((ss => Ms <= ss.healthFraction));
              return (null !== as && void 0 !== as ? as : Ps[Ps.length - 1]).colour
            }(ls, Rs), ss.fillRect(aM, Ms, Math.round(PM * Rs), Ns), Ps = {
              x: aM,
              y: Ms,
              width: PM,
              height: Ns
            }
          }
          if (As) {
            const Ms = [];
            Gs(As, "nametag") && Ms.push({
              x: aM,
              y: YM,
              width: PM,
              height: ys.height + (xs ? Cs.height : 0)
            }), Ps && Gs(As, "healthbar") && Ms.push(Ps), Ms.length > 0 && function(ss, Ms, qs) {
              const Ps = ts(Ms),
                as = Ps / 2,
                Ys = ss => ss.width > 0 && ss.height > 0,
                bs = qs.map((ss => ({
                  x: ss.x + as,
                  y: ss.y + as,
                  width: ss.width - Ps,
                  height: ss.height - Ps
                }))).filter(Ys);
              if (0 === bs.length) return;
              const gs = Ms => {
                const qs = Ms.filter(Ys);
                if (0 !== qs.length) {
                  ss.beginPath();
                  for (const Ms of qs) ss.rect(Ms.x, Ms.y, Ms.width, Ms.height);
                  ss.stroke()
                }
              };
              if (ss.save(), ss.strokeStyle = Ms.colour, ss.lineWidth = Ps, ss.lineJoin = "round", "glow" === Ms.style) ss.shadowColor = Ms.colour, ss.shadowBlur = Ps * Xs, gs(bs), gs(bs);
              else if ("double" === Ms.style) {
                gs(bs);
                const ss = Ps + 2;
                gs(bs.map((Ms => ({
                  x: Ms.x + ss,
                  y: Ms.y + ss,
                  width: Ms.width - 2 * ss,
                  height: Ms.height - 2 * ss
                }))))
              } else gs(bs);
              ss.restore()
            }(ss, As, Ms)
          }(0, vs.j)(Ms, ss);
          for (let as = 0; as < fs.length; as++) {
            const Ms = qs.effectImage(fs[as]);
            Ms && (ss.imageSmoothingEnabled = !1, ss.drawImage(Ms, 5 + Bs * as, 5, os, os))
          }
        }
      }
    }
  },
  38764: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      c: () => Zs,
      g: () => Os,
      j: () => Ws,
      n: () => Qs,
      r: () => Us,
      v: () => Xs,
      x: () => os
    });
    var Ps = qs(747),
      as = qs(436),
      Ys = qs(2524),
      bs = qs(38767);
    const gs = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      vs = 41;

    function Fs(ss) {
      return `bolder ${ss}px 'Jetbrains Mono'`
    }

    function zs(ss) {
      return "object" === typeof ss && null !== ss
    }

    function Xs(ss, Ms) {
      const qs = "number" === typeof ss ? ss : "string" === typeof ss ? Number(ss.replace("px", "")) : NaN;
      return Number.isFinite(qs) && qs > 0 ? qs : Ms
    }

    function ds(ss) {
      return zs(ss) ? ss : void 0
    }

    function os(ss) {
      const Ms = "number" === typeof ss ? Ps.F[ss] : ss;
      return "string" === typeof Ms && Object.hasOwn(Ps.m, Ms) ? Ps.m[Ms] : void 0
    }

    function Bs(ss, Ms) {
      return "string" === typeof ss ? ss : zs(ss) ? "string" === typeof ss.translationKey ? Ms.translate(ss.translationKey, ss.params).map((ss => "string" === typeof ss ? ss : ss.icon)).join("") : "string" === typeof ss.entityName ? Ms.shownPlayerName(ss.entityName) : "" : void 0 === ss || null === ss ? "" : String(ss)
    }

    function Os(ss, Ms, qs, Ps) {
      if (!Array.isArray(ss)) return [];
      const Ys = [];
      for (const Fs of ss) {
        var bs, vs;
        if (zs(Fs) && "chatTag" in Fs) {
          Ys.push({
            kind: "rank",
            rank: Fs
          });
          continue
        }
        if (zs(Fs) && "icon" in Fs && !("mainRGB" in Fs)) {
          const ss = ds(Fs.style);
          Ys.push({
            kind: "icon",
            icon: String(Fs.icon),
            size: Xs(null === ss || void 0 === ss ? void 0 : ss.fontSize, gs.DEFAULT_FONT_SIZE),
            colour: (0, as.hc)(ss)
          });
          continue
        }
        if (zs(Fs) && (0, as.Db)(Fs)) {
          Ys.push({
            kind: "text",
            text: "",
            size: Ms,
            colour: Ps
          });
          continue
        }
        let ss, os;
        zs(Fs) && (0, as.Bb)(Fs) ? (ss = qs.keyBindingText(String(Fs.action)), os = ds(Fs.style)) : zs(Fs) && "str" in Fs ? (ss = Fs.str, os = ds(Fs.style)) : ss = Fs;
        const Os = Xs(null === (bs = os) || void 0 === bs ? void 0 : bs.fontSize, Ms),
          is = null !== (vs = (0, as.hc)(os)) && void 0 !== vs ? vs : Ps;
        if (zs(ss) && "string" === typeof ss.translationKey) {
          const Ms = qs.translate(ss.translationKey, ss.params);
          if (Ms.some((ss => "string" !== typeof ss))) {
            for (const ss of Ms) Ys.push("string" === typeof ss ? {
              kind: "text",
              text: ss,
              size: Os,
              colour: is
            } : {
              kind: "icon",
              icon: ss.icon,
              size: Os
            });
            continue
          }
        }
        Ys.push({
          kind: "text",
          text: Bs(ss, qs),
          size: Os,
          colour: is
        })
      }
      return Ys
    }

    function is(ss) {
      return void 0 !== ss && "rank" !== ss.kind
    }

    function Ds(ss, Ms) {
      const qs = is(ss),
        Ps = is(Ms);
      return void 0 === ss && !Ps || !qs && void 0 === Ms ? 0 : qs !== Ps ? .5 * gs.HORIZONTAL_PADDING : 0
    }

    function ts(ss) {
      return "rank" === ss.kind ? gs.DEFAULT_FONT_SIZE : ss.size
    }

    function Gs(ss, Ms, qs) {
      return "icon" === ss.kind ? ss.size : "rank" === ss.kind ? ss.rank.icon === Ps.p ? Ys.c + gs.HORIZONTAL_PADDING : function(ss, Ms) {
        const qs = Ms.rankIcon(ss.rank.icon);
        return qs ? vs * (qs.width / qs.height) : vs
      }(ss, qs) + gs.HORIZONTAL_PADDING : (qs.glyphsShown(ss.text), Ms.font = Fs(ss.size), Ms.measureText(ss.text).width)
    }

    function Zs(ss, Ms, qs) {
      if (0 === ss.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Ps = 0;
      for (const bs of ss) Ps = Math.max(Ps, ts(bs));
      const as = [];
      let Ys = Ds(void 0, ss[0]);
      for (let bs = 0; bs < ss.length; bs++) {
        const Ps = Ys;
        Ys += Gs(ss[bs], Ms, qs), Ys += Ds(ss[bs], ss[bs + 1]), as.push({
          x: Ps,
          width: Ys - Ps
        })
      }
      return {
        width: Ys,
        height: Ps + gs.VERTICAL_PADDING,
        sizes: as
      }
    }

    function Us(ss, Ms, qs, Ps, as, Ys, bs) {
      Ms += Ds(void 0, ss[0]);
      for (let gs = 0; gs < ss.length; gs++) {
        const vs = Qs(ss[gs], Ms, qs, Ps, as, Ys, bs);
        Ms += 0 === vs ? 0 : vs + Ds(ss[gs], ss[gs + 1])
      }
    }

    function Qs(ss, Ms, qs, as, zs, Xs, ds, os) {
      var Bs;
      if ("icon" === ss.kind) {
        const Ps = (0, bs.i)(ss.icon);
        var Os;
        if (Ps) return function(ss, Ms, qs, Ps, as, Ys) {
          const bs = Ps / Math.max(ss.width, ss.height);
          Es(Ys, new Path2D(ss.path), Ms + (Ps - ss.width * bs) / 2, qs + (Ps - ss.height * bs) / 2, bs, as, "black")
        }(Ps, Ms, qs + gs.VERTICAL_PADDING / 2, ss.size, null !== (Os = ss.colour) && void 0 !== Os ? Os : "white", zs), ss.size;
        const as = Xs.iconImage(ss.icon);
        return as && ds.push({
          image: as,
          x: Ms,
          y: qs + gs.VERTICAL_PADDING / 2,
          size: ss.size
        }), ss.size
      }
      if ("rank" === ss.kind) {
        const bs = null !== os && void 0 !== os ? os : Gs(ss, zs, Xs);
        return function(ss, Ms, qs, as, bs, gs, Fs) {
          var zs, Xs;
          const {
            rank: ds
          } = ss;
          if (ds.icon === Ps.p) return void(0, Ys.i)(gs, Ms, qs, as, bs, ((ss, Ms, qs, Ps, as, Ys) => {
            Es(gs, ss, Ms, qs, Ps, as, Ys)
          }));
          gs.fillStyle = ds.mainRGB, gs.fillRect(Ms, qs, as, bs);
          const os = Fs.rankIcon(ds.icon);
          if (!os) return;
          const Bs = vs / os.height,
            Os = Ms + (as - os.width * Bs) / 2,
            is = qs + (bs - vs) / 2;
          Es(gs, new Path2D(os.path), Os, is, Bs, (null === (zs = ds.nameTag) || void 0 === zs ? void 0 : zs.iconRGB) || "white", (null === (Xs = ds.nameTag) || void 0 === Xs ? void 0 : Xs.iconShadowRGB) || "black")
        }(ss, Ms, qs, bs, as, zs, Xs), bs
      }
      if (0 === ss.text.length) return 0;
      const is = Fs(ss.size);
      zs.font = is;
      const Ds = null !== os && void 0 !== os ? os : zs.measureText(ss.text).width;
      return function(ss, Ms, qs, Ps, as, Ys) {
        const bs = gs.TEXT_SHADOW_WIDTH;
        Ys.font = Ps, Ys.fillStyle = "black";
        for (const gs of [-1, 1])
          for (const Ps of [-1, 1]) Ys.fillText(ss, Ms + bs * gs, qs + bs * Ps);
        Ys.fillStyle = as, Ys.fillText(ss, Ms, qs)
      }(ss.text, Ms, qs + as - gs.VERTICAL_PADDING + 5, is, null !== (Bs = ss.colour) && void 0 !== Bs ? Bs : "white", zs), Ds
    }

    function Ws(ss, Ms) {
      for (const {
          image: qs,
          x: Ps,
          y: as,
          size: Ys
        }
        of ss) Ms.imageSmoothingEnabled = !1, Ms.drawImage(qs, Ps, as, Ys, Ys)
    }

    function Es(ss, Ms, qs, Ps, as, Ys, bs) {
      const vs = gs.TEXT_SHADOW_WIDTH;
      for (const gs of [-1, 1])
        for (const Ys of [-1, 1]) cs(ss, Ms, qs + vs * gs, Ps + vs * Ys, as, bs);
      cs(ss, Ms, qs, Ps, as, Ys)
    }

    function cs(ss, Ms, qs, Ps, as, Ys) {
      ss.save(), ss.translate(qs, Ps), ss.scale(as, as), ss.fillStyle = Ys, ss.fill(Ms), ss.restore()
    }
  },
  38841: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => PM,
      d: () => FM,
      h: () => rs,
      l: () => sM,
      m: () => MM,
      q: () => qM,
      r: () => dM,
      t: () => ms,
      w: () => Vs
    });
    var Ps = qs(5823),
      as = qs(5843),
      Ys = qs(36453),
      bs = qs(5124),
      gs = qs(5115),
      vs = qs(1731),
      Fs = qs(38749),
      zs = qs(90),
      Xs = qs(1519),
      ds = qs(38782),
      os = qs(38846),
      Bs = qs(450),
      Os = qs(38852);
    const is = "Jetbrains Mono",
      Ds = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      ts = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Gs(ss) {
      return ss.split(",").map((ss => {
        const [Ms, qs = Ms] = ss.slice(2).split("-");
        return [parseInt(Ms, 16), parseInt(qs, 16)]
      }))
    }
    const Zs = {
        latin: Gs(Ds),
        rest: Gs(ts)
      },
      Us = new RegExp(`[${Zs.rest.map((ss=>{let[Ms,qs]=ss;return`\\u{${Ms.toString(16)}}-\\u{${qs.toString(16)}}`})).join("")}]`, "u");

    function Qs(ss) {
      return Ms => {
        console.warn(`[bloxd-wasm-client] the text font's ${ss} file did not load`, Ms)
      }
    }
    const Ws = ["latin", "rest"];
    const Es = new Set,
      cs = new Set;
    let Ss = !1;
    var ps = qs(38867),
      Hs = qs(10036),
      Ks = qs(9464),
      ns = qs(9632),
      Is = qs(9753),
      ks = qs(9882),
      xs = qs(9898),
      Ls = qs(9916),
      Ts = qs(38767);
    const ls = {
        youtube: Hs.f,
        "person-military-pointing": Ks.g,
        sparkle: ns.f,
        user: Is.e,
        wifi: ks.faWifi,
        wrench: xs.h,
        zap: Ls.d,
        ...ds.d
      },
      As = new Map(Object.entries(ls).map((ss => {
        let [Ms, qs] = ss;
        return [Ms, (0, Ts.e)(qs)]
      })));
    let fs = !1;
    const Rs = new Set;
    const ys = 397,
      Cs = 1,
      es = {
        translate: ss => [ss],
        keyBindingText: ss => ss,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let hs = null,
      Ns = 0,
      us = "none";

    function Vs() {
      return Ns
    }
    const ws = new Set;

    function rs(ss) {
      return ws.add(ss), () => {
        ws.delete(ss)
      }
    }

    function ms() {
      Ns++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Es.clear(), cs.clear(), Ss = !1, us = "all") : "none" === us && (us = "notBoards");
      for (const ss of ws) ss()
    }(0, ds.g)((() => {
      ms(!1)
    })), (0, vs.q)((() => {
      (function() {
        const ss = fs;
        return fs = !1, ss
      })() && ms(!1)
    }));
    const sM = new class {
      constructor(ss) {
        this.loaded = ss, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(is, `url(${(0,Os.d)()}) format("woff2")`, {
            unicodeRange: Ds
          }).load().then((ss => {
            document.fonts.add(ss), this.land("latin")
          }), Qs("Latin"));
          const ss = new FontFace(is, `url(${(0,Os.f)()}) format("woff2")`, {
            unicodeRange: ts,
            display: "swap"
          });
          document.fonts.add(ss), ss.loaded.then((() => {
            this.land("rest")
          }), Qs("rest")), this.rest = ss, this.restWanted && ss.load()
        }
        return this.latin
      }
      land(ss) {
        this.landed.add(ss), this.loaded(ss)
      }
      drawsWithout(ss, Ms) {
        return !this.landed.has(ss) && ("latin" === ss || Us.test(Ms) || Ms.includes("\\u"))
      }
      loadRest() {
        var ss;
        this.restWanted || (this.restWanted = !0, null === (ss = this.rest) || void 0 === ss || ss.load())
      }
      async untilLoadedFor(ss) {
        await this.load(), this.loadFor(ss), await document.fonts.load(`16px '${is}'`, ss).catch((Ms => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ss, Ms)
        }))
      }
      loadFor(ss) {
        !this.restWanted && Us.test(ss) && this.loadRest()
      }
    }((ss => {
      ms(function(ss) {
        return Es.has(ss)
      }(ss))
    }));

    function MM(ss) {
      Object.assign(es, ss), es.loadsFontRest && sM.loadRest(), ms(!1)
    }

    function qM(ss) {
      if (ss === hs) return;
      const Ms = hs;
      hs = ss,
        function(ss) {
          if (Ss) return !0;
          const Ms = ss.flatMap((ss => null === ss ? [] : [(0, Bs.Mc)(ss)]));
          for (const qs of cs)
            for (const ss of Ms)
              if (qs.includes(ss)) return !0;
          return !1
        }([Ms, ss]) && ms()
    }

    function PM(ss) {
      if ("none" === us || null === ss) return;
      ss(ys, "all" === us ? 0 : Cs, new Uint8Array(0)) && (us = "none")
    }
    const aM = new Map,
      YM = new Map;

    function bM(ss, Ms, qs) {
      var Ps;
      const as = qs ? `${ss}#${qs.join(",")}` : ss,
        Ys = aM.get(as);
      if (Ys) return Ys.image;
      const bs = {
        image: null !== (Ps = YM.get(as)) && void 0 !== Ps ? Ps : null
      };
      return aM.set(as, bs), Ms().then((async ss => {
        if (null === ss) return null;
        const Ms = new Image;
        Ms.crossOrigin = "anonymous", Ms.src = ss, await Ms.decode();
        const Ps = await createImageBitmap(Ms);
        if (!qs) return Ps;
        try {
          return function(ss, Ms) {
            let [qs, Ps, as] = Ms;
            const Ys = (0, Fs.d)(ss.width, ss.height),
              {
                canvas: bs
              } = Ys;
            return Ys.drawImage(ss, 0, 0), Ys.globalCompositeOperation = "multiply", Ys.fillStyle = `rgb(${qs}, ${Ps}, ${as})`, Ys.fillRect(0, 0, bs.width, bs.height), Ys.globalCompositeOperation = "destination-in", Ys.drawImage(ss, 0, 0), bs
          }(Ps, qs)
        } finally {
          Ps.close()
        }
      })).then((ss => {
        aM.get(as) === bs && YM.delete(as), ss !== bs.image && (bs.image = ss, ms(!1))
      }), (Ms => {
        console.warn(`[bloxd-wasm-client] text icon ${ss} did not load`, Ms), aM.get(as) === bs && (aM.delete(as), YM.delete(as), null !== bs.image && ms(!1))
      })), bs.image
    }(0, os.d)((() => {
      YM.clear();
      for (const [ss, {
          image: Ms
        }] of aM) null !== Ms && YM.set(ss, Ms);
      aM.clear(), ms(!1)
    }));
    const gM = new Set(Ps.b),
      vM = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function FM() {
      (0, ps.c)().catch((() => {}))
    }

    function zM(ss) {
      return gM.has(ss) ? bM(`icon:${ss}`, (async () => {
        var Ms, qs;
        return null !== (Ms = null === (qs = (0, os.h)()) || void 0 === qs ? void 0 : qs.textureUrl(ss)) && void 0 !== Ms ? Ms : (await (0, ps.b)()).ingameIconUrl(ss)
      })) : null
    }
    let XM = "unasked";
    const dM = {
      get canSeeRealPlayerNames() {
        return zs.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return zs.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return hs
      },
      shownPlayerName: ss => (0, Xs.d)(ss, es.hiddenNames),
      translate: (ss, Ms) => {
        const qs = "object" === typeof Ms && null !== Ms ? Ms : void 0;
        return es.translate(ss, (0, Xs.h)(qs, es.hiddenNames))
      },
      keyBindingText: ss => es.keyBindingText(ss),
      socialBadge: ss => es.socialBadge(ss, es.hiddenNames),
      iconImage: function(ss) {
        if (gM.has(ss)) return zM(ss);
        if ("unasked" === XM && (XM = "loading", (0, gs.g)().then((() => {
            XM = "in", ms(!1)
          }), (ss => {
            XM = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ss)
          }))), "in" !== XM) return null;
        const Ms = (0, bs.e)(ss),
          qs = void 0 === Ms ? void 0 : (0, Ys.itemTypeNameOf)(Ms);
        if ("Gun" === qs) return null;
        const Ps = (0, gs.d)(ss),
          vs = void 0 !== qs && vM.has(qs);
        if (vs && void 0 === Ps) return null;
        const Fs = void 0 !== Ms && "GrayscaleArmour" === (0, Ys.itemTypeOf)(Ms) || Object.hasOwn(as.d, ss),
          zs = null !== Ps && void 0 !== Ps ? Ps : ss;
        return bM(vs ? `block:${zs}` : `item:${zs}`, (async () => {
          var ss, Ms;
          const qs = (0, os.h)(),
            Ps = await (0, ps.c)();
          return null !== (ss = null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.textureUrl(zs)) && void 0 !== Ms ? Ms : Ps.itemSpriteUrl(zs)) && void 0 !== ss ? ss : vs ? null : Ps.notFoundUrl()
        }), Fs ? (0, as.f)(ss) : void 0)
      },
      effectImage: zM,
      rankIcon: function(ss) {
        const Ms = As.get(ss);
        if (Ms) return Ms;
        const qs = (0, vs.g)(ss, (0, vs.i)(ss));
        if (!qs) return (0, vs.h)("brands") && (0, vs.h)("solid") ? Rs.has(ss) || (Rs.add(ss), console.warn(`[bloxd-wasm-client] unknown rank icon "${ss}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : fs = !0, null;
        const Ps = (0, Ts.e)(qs);
        return As.set(ss, Ps), Ps
      },
      glyphsShown: ss => {
        sM.loadFor(ss)
      },
      boardDrawn: (ss, Ms) => {
        ! function(ss, Ms, qs) {
          for (const Ps of Ws) qs.drawsWithout(Ps, ss) && Es.add(Ps);
          !Ms || Ss || cs.has(ss) || (cs.add(ss), cs.size > 64 && (cs.clear(), Ss = !0))
        }(ss, Ms, sM)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);