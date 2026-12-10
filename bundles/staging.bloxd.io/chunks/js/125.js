export const id = 125;
export const ids = [125];
export const modules = {
  39730: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => nf
    });
    var bf = If(5573);
    let ef = null,
      Lf = null;

    function nf() {
      return Lf ??= If.e(273).then((() => If(39568))).then((ff => {
        let {
          ITEM_SPRITES: tf,
          ITEM_SPRITES_WITHOUT_FILE: If,
          ITEM_FILES_WITHOUT_SPRITE: Lf
        } = ff;
        ef = function(ff, tf, If) {
          const ef = new Set,
            Lf = (0, bf.C)(tf);
          let nf = 0;
          for (const [bf, Ef] of ff.entries()) bf === Lf[nf] ? nf++ : ef.add(Ef);
          if ("" !== If)
            for (const Ef of If.split(bf.x)) ef.add(Ef);
          return ef
        }(tf.split(bf.x), If, Lf)
      }), (ff => {
        throw Lf = null, ff
      })), Lf
    }

    function Ef(ff) {
      var tf, If;
      return null !== (tf = null === (If = ef) || void 0 === If ? void 0 : If.has(ff)) && void 0 !== tf && tf
    }
  },
  39649: (ff, tf, If) => {
    If.d(tf, {
      d: () => Of,
      f: () => Qf,
      j: () => Yf,
      n: () => Af
    });
    var bf = If(39651),
      ef = If(9109),
      Lf = If(9205),
      nf = If(39657),
      Ef = If(39665),
      af = If(39668),
      df = If(9558),
      sf = If(9701),
      Df = If(39671),
      zf = If(9934),
      uf = If(8953),
      Xf = If(10216),
      of = If(39675),
      Cf = If(39677),
      wf = If(10241),
      Uf = If(39685),
      Jf = If(39687),
      rf = If(452);
    const Tf = {
        redTeam: Lf.f,
        blueTeam: Cf.c,
        greenTeam: Jf.g,
        yellowTeam: wf.f,
        cyanTeam: af.e,
        whiteTeam: uf.faPlus,
        pinkTeam: sf.e,
        grayTeam: Df.g,
        blackTeam: of.f,
        orangeTeam: Uf.g,
        lilacTeam: nf.i,
        purpleTeam: zf.h,
        magentaTeam: Ef.f,
        brownTeam: bf.f,
        limeTeam: ef.faBolt,
        lightGrayTeam: df.g,
        lightBlueTeam: Xf.i
      },
      Of = Object.fromEntries(Object.values(Tf).map((ff => [kf(ff), ff])));

    function kf(ff) {
      return `team-${ff.iconName}`
    }
    const Kf = new Map;
    for (const [Sf, Vf] of Object.entries(Tf)) {
      const ff = kf(Vf),
        tf = rf.z[Sf];
      tf && Kf.set(tf.toLowerCase(), {
        icon: ff,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let lf = !1;
    const Bf = new Set;

    function Qf(ff) {
      if (ff !== lf) {
        lf = ff;
        for (const ff of Bf) ff()
      }
    }

    function Yf(ff) {
      var tf;
      return "string" === typeof ff && lf && null !== (tf = Kf.get(ff.toLowerCase())) && void 0 !== tf ? tf : null
    }

    function Af(ff) {
      return Bf.add(ff), () => {
        Bf.delete(ff)
      }
    }
  },
  39640: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      i: () => nf
    });
    var bf = If(10332);

    function ef(ff) {
      const [tf, If, , , bf] = ff.icon;
      return {
        width: tf,
        height: If,
        path: "string" === typeof bf ? bf : bf.join(" ")
      }
    }
    const Lf = new Map([
      ["trophy", ef(bf.f)]
    ]);

    function nf(ff) {
      var tf;
      return null !== (tf = Lf.get(ff)) && void 0 !== tf ? tf : null
    }
  },
  39699: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      e: () => af,
      g: () => Ef,
      h: () => df
    });
    var bf = If(2426);
    let ef = null,
      Lf = 0;
    const nf = new Set;

    function Ef() {
      return ef
    }

    function af() {
      return Lf
    }

    function df(ff) {
      ef = ff, Lf++, (0, bf.c)();
      for (const tf of nf) tf()
    }

    function sf(ff) {
      nf.add(ff)
    }
  },
  39725: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      f: () => Ef
    });
    var bf = If(39730);
    let ef = null,
      Lf = null;

    function nf() {
      return ef ??= If.e(84).then((() => If(43502))).catch((ff => {
        throw ef = null, ff
      })), ef
    }

    function Ef() {
      return Lf ??= Promise.all([nf(), (0, bf.i)()]).then((ff => {
        let [tf] = ff;
        return tf
      }), (ff => {
        throw Lf = null, ff
      })), Lf
    }
  },
  39646: (ff, tf, If) => {
    If.d(tf, {
      d: () => Tf
    });
    var bf = If(6993),
      ef = If(1447),
      Lf = If(716),
      nf = If(2472),
      Ef = If(39649),
      af = If(39634);
    const df = 10,
      sf = 3,
      Df = 3,
      zf = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      uf = 64,
      Xf = 69;

    function of(ff) {
      return "object" !== typeof ff || null === ff || Array.isArray(ff) ? void 0 : ff
    }
    const Cf = new Set(bf.b);

    function wf(ff, tf) {
      return "string" === typeof ff ? (0, af.u)(ff, tf) : tf
    }

    function Uf(ff) {
      return wf(ff.width, sf)
    }

    function Jf(ff, tf) {
      var If;
      const bf = null !== (If = ff.applyTo) && void 0 !== If ? If : "both";
      return "both" === bf || bf === tf
    }

    function rf(ff) {
      const tf = Uf(ff);
      return "glow" === ff.style ? tf * Df : Math.ceil(tf / 2) + 1
    }

    function Tf(ff, tf, If) {
      var bf, sf;
      const Tf = null !== (bf = of(ff.info)) && void 0 !== bf ? bf : {},
        Of = "string" === typeof ff.name ? ff.name : "",
        kf = Tf.subtitle;
      if (Array.isArray(Tf.content) && 0 === Tf.content.length && !(Array.isArray(kf) && kf.length > 0)) return null;
      const Kf = "number" === typeof ff.hideNameSeed ? ff.hideNameSeed : null,
        lf = "" === Of || !0 === ff.mesh ? Of : (0, ef.c)(Of, !If.canSeeRealPlayerNames, Kf);
      if (!lf && !Tf.content) return null;
      const Bf = "string" === typeof ff.colour ? ff.colour : "default",
        Qf = Object.hasOwn(Lf.x, Bf) ? Lf.x[Bf] : void 0,
        Yf = Tf.content ? (0, af.l)(Tf.content, af.d.DEFAULT_FONT_SIZE, If, Qf) : [{
          kind: "text",
          text: lf,
          size: af.d.DEFAULT_FONT_SIZE,
          colour: Qf
        }],
        Af = [],
        Sf = "boolean" === typeof ff.player ? ff.player : Array.isArray(ff.ranks),
        Vf = Sf ? (0, Ef.j)(Tf.backgroundColor) : null;
      Vf && Af.push({
        kind: "rank",
        rank: Vf
      });
      for (const ef of Array.isArray(ff.ranks) ? ff.ranks : []) {
        const ff = (0, af.x)(ef);
        null !== ff && void 0 !== ff && ff.nameTag && ff.visible && Af.push({
          kind: "rank",
          rank: ff
        })
      }
      Af.push(...Yf);
      const jf = Sf && "" !== Of ? If.socialBadge(Of) : null;
      null !== jf && Af.push({
        kind: "rank",
        rank: nf.g[jf]
      }), "number" === typeof ff.Od && Af.push({
        kind: "text",
        text: ` ${ff.Od}m`,
        size: af.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Rf = kf ? (0, af.l)(kf, af.d.DEFAULT_SUBTITLE_FONT_SIZE, If) : null,
        Pf = "string" === typeof Tf.backgroundColor ? Tf.backgroundColor : "#22283b",
        yf = "string" === typeof Tf.subtitleBackgroundColor ? Tf.subtitleBackgroundColor : "#1a1e2d",
        mf = of(Tf.healthbar),
        hf = of(Tf.border),
        vf = Array.isArray(ff.effects) ? ff.effects.filter((ff => "string" === typeof ff && Cf.has(ff))) : [],
        Nf = "number" === typeof ff.health ? Math.max(0, Math.min(1, ff.health)) : null,
        Gf = (0, af.h)(Af, tf, If),
        Zf = (0, af.h)(null !== Rf && void 0 !== Rf ? Rf : [], tf, If),
        xf = {
          width: af.d.EFFECT_ICON_SIZE * vf.length,
          height: vf.length > 0 ? af.d.EFFECT_ICON_SIZE : 0
        },
        Mf = hf && Jf(hf, "nametag") ? rf(hf) : 0,
        Wf = wf(null === mf || void 0 === mf ? void 0 : mf.height, df),
        qf = hf && Jf(hf, "healthbar") ? rf(hf) : 0,
        gf = "never" === (null !== (sf = null === mf || void 0 === mf ? void 0 : mf.display) && void 0 !== sf ? sf : "onDamage") ? 0 : Wf + qf,
        pf = Math.max(xf.height, Mf),
        Ff = Math.max(af.d.VERTICAL_PADDING, gf, Mf);
      let Hf = Math.max(Gf.width, Zf.width, xf.width);
      if (hf) {
        const ff = rf(hf) + af.d.HORIZONTAL_PADDING / 2;
        Hf = Math.max(Hf, Math.max(Gf.width, Zf.width) + af.d.HORIZONTAL_PADDING + 2 * ff)
      }
      const ft = Gf.height + Zf.height + pf + Ff,
        tt = Gf.width + af.d.HORIZONTAL_PADDING,
        It = Zf.width + af.d.HORIZONTAL_PADDING,
        bt = Math.max(tt, It),
        et = (Hf - bt) / 2,
        Lt = Math.max(xf.height, Mf);
      return {
        width: Hf,
        height: ft,
        draw: ff => {
          const tf = [];
          if (ff.fillStyle = Pf, ff.fillRect(et, Lt, bt, Gf.height), (0, af.s)(Af, (Hf - tt) / 2 + af.d.HORIZONTAL_PADDING / 2, Lt, Gf.height, ff, If, tf), Rf) {
            const bf = Lt + Gf.height;
            ff.fillStyle = yf, ff.fillRect(et, bf, bt, Zf.height), (0, af.s)(Rf, (Hf - It) / 2 + af.d.HORIZONTAL_PADDING / 2, bf, Zf.height, ff, If, tf)
          }
          let bf = null;
          if (null !== Nf) {
            const tf = ft - Wf - qf;
            null !== mf && void 0 !== mf && mf.backgroundColour && (ff.fillStyle = mf.backgroundColour, ff.fillRect(et, tf, bt, Wf)), ff.fillStyle = function(ff, tf) {
              const If = null === ff || void 0 === ff ? void 0 : ff.foregroundColour;
              if ("string" === typeof If) return If;
              const bf = [...Array.isArray(If) && If.length > 0 ? If : zf].sort(((ff, tf) => ff.healthFraction - tf.healthFraction)),
                ef = bf.find((ff => tf <= ff.healthFraction));
              return (null !== ef && void 0 !== ef ? ef : bf[bf.length - 1]).colour
            }(mf, Nf), ff.fillRect(et, tf, Math.round(bt * Nf), Wf), bf = {
              x: et,
              y: tf,
              width: bt,
              height: Wf
            }
          }
          if (hf) {
            const tf = [];
            Jf(hf, "nametag") && tf.push({
              x: et,
              y: Lt,
              width: bt,
              height: Gf.height + (Rf ? Zf.height : 0)
            }), bf && Jf(hf, "healthbar") && tf.push(bf), tf.length > 0 && function(ff, tf, If) {
              const bf = Uf(tf),
                ef = bf / 2,
                Lf = ff => ff.width > 0 && ff.height > 0,
                nf = If.map((ff => ({
                  x: ff.x + ef,
                  y: ff.y + ef,
                  width: ff.width - bf,
                  height: ff.height - bf
                }))).filter(Lf);
              if (0 === nf.length) return;
              const Ef = tf => {
                const If = tf.filter(Lf);
                if (0 !== If.length) {
                  ff.beginPath();
                  for (const tf of If) ff.rect(tf.x, tf.y, tf.width, tf.height);
                  ff.stroke()
                }
              };
              if (ff.save(), ff.strokeStyle = tf.colour, ff.lineWidth = bf, ff.lineJoin = "round", "glow" === tf.style) ff.shadowColor = tf.colour, ff.shadowBlur = bf * Df, Ef(nf), Ef(nf);
              else if ("double" === tf.style) {
                Ef(nf);
                const ff = bf + 2;
                Ef(nf.map((tf => ({
                  x: tf.x + ff,
                  y: tf.y + ff,
                  width: tf.width - 2 * ff,
                  height: tf.height - 2 * ff
                }))))
              } else Ef(nf);
              ff.restore()
            }(ff, hf, tf)
          }(0, af.n)(tf, ff);
          for (let ef = 0; ef < vf.length; ef++) {
            const tf = If.effectImage(vf[ef]);
            tf && (ff.imageSmoothingEnabled = !1, ff.drawImage(tf, 5 + Xf * ef, 5, uf, uf))
          }
        }
      }
    }
  },
  39634: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      h: () => rf,
      l: () => of,
      n: () => kf,
      q: () => Of,
      s: () => Tf,
      u: () => Df,
      x: () => uf
    });
    var bf = If(716),
      ef = If(440),
      Lf = If(2560),
      nf = If(39640);
    const Ef = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      af = 41;

    function df(ff) {
      return `bolder ${ff}px 'Jetbrains Mono'`
    }

    function sf(ff) {
      return "object" === typeof ff && null !== ff
    }

    function Df(ff, tf) {
      const If = "number" === typeof ff ? ff : "string" === typeof ff ? Number(ff.replace("px", "")) : NaN;
      return Number.isFinite(If) && If > 0 ? If : tf
    }

    function zf(ff) {
      return sf(ff) ? ff : void 0
    }

    function uf(ff) {
      const tf = "number" === typeof ff ? bf.B[ff] : ff;
      return "string" === typeof tf && Object.hasOwn(bf.l, tf) ? bf.l[tf] : void 0
    }

    function Xf(ff, tf) {
      return "string" === typeof ff ? ff : sf(ff) ? "string" === typeof ff.translationKey ? tf.translate(ff.translationKey, ff.params).map((ff => "string" === typeof ff ? ff : ff.icon)).join("") : "string" === typeof ff.entityName ? tf.shownPlayerName(ff.entityName) : "" : void 0 === ff || null === ff ? "" : String(ff)
    }

    function of(ff, tf, If, bf) {
      if (!Array.isArray(ff)) return [];
      const Lf = [];
      for (const df of ff) {
        var nf, af;
        if (sf(df) && "chatTag" in df) {
          Lf.push({
            kind: "rank",
            rank: df
          });
          continue
        }
        if (sf(df) && "icon" in df && !("mainRGB" in df)) {
          const ff = zf(df.style);
          Lf.push({
            kind: "icon",
            icon: String(df.icon),
            size: Df(null === ff || void 0 === ff ? void 0 : ff.fontSize, Ef.DEFAULT_FONT_SIZE),
            colour: (0, ef.ic)(ff)
          });
          continue
        }
        if (sf(df) && (0, ef.Fb)(df)) {
          Lf.push({
            kind: "text",
            text: "",
            size: tf,
            colour: bf
          });
          continue
        }
        let ff, uf;
        sf(df) && (0, ef.Cb)(df) ? (ff = If.keyBindingText(String(df.action)), uf = zf(df.style)) : sf(df) && "str" in df ? (ff = df.str, uf = zf(df.style)) : ff = df;
        const of = Df(null === (nf = uf) || void 0 === nf ? void 0 : nf.fontSize, tf), Cf = null !== (af = (0, ef.ic)(uf)) && void 0 !== af ? af : bf;
        if (sf(ff) && "string" === typeof ff.translationKey) {
          const tf = If.translate(ff.translationKey, ff.params);
          if (tf.some((ff => "string" !== typeof ff))) {
            for (const ff of tf) Lf.push("string" === typeof ff ? {
              kind: "text",
              text: ff,
              size: of,
              colour: Cf
            } : {
              kind: "icon",
              icon: ff.icon,
              size: of
            });
            continue
          }
        }
        Lf.push({
          kind: "text",
          text: Xf(ff, If),
          size: of,
          colour: Cf
        })
      }
      return Lf
    }

    function Cf(ff) {
      return void 0 !== ff && "rank" !== ff.kind
    }

    function wf(ff, tf) {
      const If = Cf(ff),
        bf = Cf(tf);
      return void 0 === ff && !bf || !If && void 0 === tf ? 0 : If !== bf ? .5 * Ef.HORIZONTAL_PADDING : 0
    }

    function Uf(ff) {
      return "rank" === ff.kind ? Ef.DEFAULT_FONT_SIZE : ff.size
    }

    function Jf(ff, tf, If) {
      return "icon" === ff.kind ? ff.size : "rank" === ff.kind ? ff.rank.icon === bf.p ? Lf.d + Ef.HORIZONTAL_PADDING : function(ff, tf) {
        const If = tf.rankIcon(ff.rank.icon);
        return If ? af * (If.width / If.height) : af
      }(ff, If) + Ef.HORIZONTAL_PADDING : (If.glyphsShown(ff.text), tf.font = df(ff.size), tf.measureText(ff.text).width)
    }

    function rf(ff, tf, If) {
      if (0 === ff.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let bf = 0;
      for (const nf of ff) bf = Math.max(bf, Uf(nf));
      const ef = [];
      let Lf = wf(void 0, ff[0]);
      for (let nf = 0; nf < ff.length; nf++) {
        const bf = Lf;
        Lf += Jf(ff[nf], tf, If), Lf += wf(ff[nf], ff[nf + 1]), ef.push({
          x: bf,
          width: Lf - bf
        })
      }
      return {
        width: Lf,
        height: bf + Ef.VERTICAL_PADDING,
        sizes: ef
      }
    }

    function Tf(ff, tf, If, bf, ef, Lf, nf) {
      tf += wf(void 0, ff[0]);
      for (let Ef = 0; Ef < ff.length; Ef++) {
        const af = Of(ff[Ef], tf, If, bf, ef, Lf, nf);
        tf += 0 === af ? 0 : af + wf(ff[Ef], ff[Ef + 1])
      }
    }

    function Of(ff, tf, If, ef, sf, Df, zf, uf) {
      var Xf;
      if ("icon" === ff.kind) {
        const bf = (0, nf.i)(ff.icon);
        var of;
        if (bf) return function(ff, tf, If, bf, ef, Lf) {
          const nf = bf / Math.max(ff.width, ff.height);
          Kf(Lf, new Path2D(ff.path), tf + (bf - ff.width * nf) / 2, If + (bf - ff.height * nf) / 2, nf, ef, "black")
        }(bf, tf, If + Ef.VERTICAL_PADDING / 2, ff.size, null !== (of = ff.colour) && void 0 !== of ? of : "white", sf), ff.size;
        const ef = Df.iconImage(ff.icon);
        return ef && zf.push({
          image: ef,
          x: tf,
          y: If + Ef.VERTICAL_PADDING / 2,
          size: ff.size
        }), ff.size
      }
      if ("rank" === ff.kind) {
        const nf = null !== uf && void 0 !== uf ? uf : Jf(ff, sf, Df);
        return function(ff, tf, If, ef, nf, Ef, df) {
          var sf, Df;
          const {
            rank: zf
          } = ff;
          if (zf.icon === bf.p) return void(0, Lf.h)(Ef, tf, If, ef, nf, ((ff, tf, If, bf, ef, Lf) => {
            Kf(Ef, ff, tf, If, bf, ef, Lf)
          }));
          Ef.fillStyle = zf.mainRGB, Ef.fillRect(tf, If, ef, nf);
          const uf = df.rankIcon(zf.icon);
          if (!uf) return;
          const Xf = af / uf.height,
            of = tf + (ef - uf.width * Xf) / 2,
            Cf = If + (nf - af) / 2;
          Kf(Ef, new Path2D(uf.path), of, Cf, Xf, (null === (sf = zf.nameTag) || void 0 === sf ? void 0 : sf.iconRGB) || "white", (null === (Df = zf.nameTag) || void 0 === Df ? void 0 : Df.iconShadowRGB) || "black")
        }(ff, tf, If, nf, ef, sf, Df), nf
      }
      if (0 === ff.text.length) return 0;
      const Cf = df(ff.size);
      sf.font = Cf;
      const wf = null !== uf && void 0 !== uf ? uf : sf.measureText(ff.text).width;
      return function(ff, tf, If, bf, ef, Lf) {
        const nf = Ef.TEXT_SHADOW_WIDTH;
        Lf.font = bf, Lf.fillStyle = "black";
        for (const Ef of [-1, 1])
          for (const bf of [-1, 1]) Lf.fillText(ff, tf + nf * Ef, If + nf * bf);
        Lf.fillStyle = ef, Lf.fillText(ff, tf, If)
      }(ff.text, tf, If + ef - Ef.VERTICAL_PADDING + 5, Cf, null !== (Xf = ff.colour) && void 0 !== Xf ? Xf : "white", sf), wf
    }

    function kf(ff, tf) {
      for (const {
          image: If,
          x: bf,
          y: ef,
          size: Lf
        }
        of ff) tf.imageSmoothingEnabled = !1, tf.drawImage(If, bf, ef, Lf, Lf)
    }

    function Kf(ff, tf, If, bf, ef, Lf, nf) {
      const af = Ef.TEXT_SHADOW_WIDTH;
      for (const Ef of [-1, 1])
        for (const Lf of [-1, 1]) lf(ff, tf, If + af * Ef, bf + af * Lf, ef, nf);
      lf(ff, tf, If, bf, ef, Lf)
    }

    function lf(ff, tf, If, bf, ef, Lf) {
      ff.save(), ff.translate(If, bf), ff.scale(ef, ef), ff.fillStyle = Lf, ff.fill(tf), ff.restore()
    }
  },
  39697: (ff, tf, If) => {
    If.d(tf, {
      b: () => bt,
      e: () => ct,
      f: () => Ff,
      j: () => ft,
      l: () => tt,
      n: () => It,
      p: () => zt,
      r: () => Hf,
      v: () => gf
    });
    var bf = If(6993),
      ef = If(39732),
      Lf = If(37411),
      nf = If(5567),
      Ef = If(5561),
      af = If(1704),
      df = If(39628),
      sf = If(99),
      Df = If(1440),
      zf = If(39649),
      uf = If(39699),
      Xf = If(452),
      of = If(39705);
    const Cf = "Jetbrains Mono",
      wf = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Uf = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Jf(ff) {
      return ff.split(",").map((ff => {
        const [tf, If = tf] = ff.slice(2).split("-");
        return [parseInt(tf, 16), parseInt(If, 16)]
      }))
    }
    const rf = {
        latin: Jf(wf),
        rest: Jf(Uf)
      },
      Tf = new RegExp(`[${rf.rest.map((ff=>{let[tf,If]=ff;return`\\u{${tf.toString(16)}}-\\u{${If.toString(16)}}`})).join("")}]`, "u");

    function Of(ff) {
      return tf => {
        console.warn(`[bloxd-wasm-client] the text font's ${ff} file did not load`, tf)
      }
    }
    const kf = ["latin", "rest"];
    const Kf = new Set,
      lf = new Set;
    let Bf = !1;
    var Qf = If(39725),
      Yf = If(10631),
      Af = If(10030),
      Sf = If(10228),
      Vf = If(10356),
      jf = If(10475),
      Rf = If(10484),
      Pf = If(10507),
      yf = If(39640);
    const mf = {
        youtube: Yf.d,
        "person-military-pointing": Af.d,
        sparkle: Sf.g,
        user: Vf.f,
        wifi: jf.faWifi,
        wrench: Rf.i,
        zap: Pf.i,
        ...zf.d
      },
      hf = new Map(Object.entries(mf).map((ff => {
        let [tf, If] = ff;
        return [tf, (0, yf.e)(If)]
      })));
    let vf = !1;
    const Nf = new Set;
    const Gf = 397,
      Zf = 1,
      xf = {
        translate: ff => [ff],
        keyBindingText: ff => ff,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Mf = null,
      Wf = 0,
      qf = "none";

    function gf() {
      return Wf
    }
    const pf = new Set;

    function Ff(ff) {
      return pf.add(ff), () => {
        pf.delete(ff)
      }
    }

    function Hf() {
      Wf++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Kf.clear(), lf.clear(), Bf = !1, qf = "all") : "none" === qf && (qf = "notBoards");
      for (const ff of pf) ff()
    }(0, zf.n)((() => {
      Hf(!1)
    })), (0, af.q)((() => {
      (function() {
        const ff = vf;
        return vf = !1, ff
      })() && Hf(!1)
    }));
    const ft = new class {
      constructor(ff) {
        this.loaded = ff, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Cf, `url(${(0,of.h)()}) format("woff2")`, {
            unicodeRange: wf
          }).load().then((ff => {
            document.fonts.add(ff), this.land("latin")
          }), Of("Latin"));
          const ff = new FontFace(Cf, `url(${(0,of.l)()}) format("woff2")`, {
            unicodeRange: Uf,
            display: "swap"
          });
          document.fonts.add(ff), ff.loaded.then((() => {
            this.land("rest")
          }), Of("rest")), this.rest = ff, this.restWanted && ff.load()
        }
        return this.latin
      }
      land(ff) {
        this.landed.add(ff), this.loaded(ff)
      }
      drawsWithout(ff, tf) {
        return !this.landed.has(ff) && ("latin" === ff || Tf.test(tf) || tf.includes("\\u"))
      }
      loadRest() {
        var ff;
        this.restWanted || (this.restWanted = !0, null === (ff = this.rest) || void 0 === ff || ff.load())
      }
      async untilLoadedFor(ff) {
        await this.load(), this.loadFor(ff), await document.fonts.load(`16px '${Cf}'`, ff).catch((tf => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ff, tf)
        }))
      }
      loadFor(ff) {
        !this.restWanted && Tf.test(ff) && this.loadRest()
      }
    }((ff => {
      Hf(function(ff) {
        return Kf.has(ff)
      }(ff))
    }));

    function tt(ff) {
      Object.assign(xf, ff), xf.loadsFontRest && ft.loadRest(), Hf(!1)
    }

    function It(ff) {
      if (ff === Mf) return;
      const tf = Mf;
      Mf = ff,
        function(ff) {
          if (Bf) return !0;
          const tf = ff.flatMap((ff => null === ff ? [] : [(0, Xf.rc)(ff)]));
          for (const If of lf)
            for (const ff of tf)
              if (If.includes(ff)) return !0;
          return !1
        }([tf, ff]) && Hf()
    }

    function bt(ff) {
      if ("none" === qf || null === ff) return;
      ff(Gf, "all" === qf ? 0 : Zf, new Uint8Array(0)) && (qf = "none")
    }
    const et = new Map,
      Lt = new Map;

    function nt(ff, tf, If) {
      var bf;
      const ef = If ? `${ff}#${If.join(",")}` : ff,
        Lf = et.get(ef);
      if (Lf) return Lf.image;
      const nf = {
        image: null !== (bf = Lt.get(ef)) && void 0 !== bf ? bf : null
      };
      return et.set(ef, nf), tf().then((async ff => {
        if (null === ff) return null;
        const tf = new Image;
        tf.crossOrigin = "anonymous", tf.src = ff, await tf.decode();
        const bf = await createImageBitmap(tf);
        if (!If) return bf;
        try {
          return function(ff, tf) {
            let [If, bf, ef] = tf;
            const Lf = (0, df.f)(ff.width, ff.height),
              {
                canvas: nf
              } = Lf;
            return Lf.drawImage(ff, 0, 0), Lf.globalCompositeOperation = "multiply", Lf.fillStyle = `rgb(${If}, ${bf}, ${ef})`, Lf.fillRect(0, 0, nf.width, nf.height), Lf.globalCompositeOperation = "destination-in", Lf.drawImage(ff, 0, 0), nf
          }(bf, If)
        } finally {
          bf.close()
        }
      })).then((ff => {
        et.get(ef) === nf && Lt.delete(ef), ff !== nf.image && (nf.image = ff, Hf(!1))
      }), (tf => {
        console.warn(`[bloxd-wasm-client] text icon ${ff} did not load`, tf), et.get(ef) === nf && (et.delete(ef), Lt.delete(ef), null !== nf.image && Hf(!1))
      })), nf.image
    }(0, uf.b)((() => {
      Lt.clear();
      for (const [ff, {
          image: tf
        }] of et) null !== tf && Lt.set(ff, tf);
      et.clear(), Hf(!1)
    }));
    const Et = new Set(bf.b),
      dt = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function ct() {
      (0, Qf.f)().catch((() => {}))
    }

    function st(ff) {
      return Et.has(ff) ? nt(`icon:${ff}`, (async () => {
        var tf, If;
        return null !== (tf = null === (If = (0, uf.g)()) || void 0 === If ? void 0 : If.textureUrl(ff)) && void 0 !== tf ? tf : (await (0, Qf.d)()).ingameIconUrl(ff)
      })) : null
    }
    let Dt = "unasked";
    const zt = {
      get canSeeRealPlayerNames() {
        return sf.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return sf.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Mf
      },
      shownPlayerName: ff => (0, Df.f)(ff, xf.hiddenNames),
      translate: (ff, tf) => {
        const If = "object" === typeof tf && null !== tf ? tf : void 0;
        return xf.translate(ff, (0, Df.g)(If, xf.hiddenNames))
      },
      keyBindingText: ff => xf.keyBindingText(ff),
      socialBadge: ff => xf.socialBadge(ff, xf.hiddenNames),
      iconImage: function(ff) {
        if (Et.has(ff)) return st(ff);
        if ("unasked" === Dt && (Dt = "loading", (0, Ef.e)().then((() => {
            Dt = "in", Hf(!1)
          }), (ff => {
            Dt = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ff)
          }))), "in" !== Dt) return null;
        const tf = (0, nf.e)(ff),
          If = void 0 === tf ? void 0 : (0, Lf.itemTypeNameOf)(tf);
        if ("Gun" === If) return null;
        const bf = (0, Ef.b)(ff),
          af = void 0 !== If && dt.has(If);
        if (af && void 0 === bf) return null;
        const df = void 0 !== tf && "GrayscaleArmour" === (0, Lf.itemTypeOf)(tf) || Object.hasOwn(ef.d, ff),
          sf = null !== bf && void 0 !== bf ? bf : ff;
        return nt(af ? `block:${sf}` : `item:${sf}`, (async () => {
          var ff, tf;
          const If = (0, uf.g)(),
            bf = await (0, Qf.f)();
          return null !== (ff = null !== (tf = null === If || void 0 === If ? void 0 : If.textureUrl(sf)) && void 0 !== tf ? tf : bf.itemSpriteUrl(sf)) && void 0 !== ff ? ff : af ? null : bf.notFoundUrl()
        }), df ? (0, ef.f)(ff) : void 0)
      },
      effectImage: st,
      rankIcon: function(ff) {
        const tf = hf.get(ff);
        if (tf) return tf;
        const If = (0, af.e)(ff, (0, af.l)(ff));
        if (!If) return (0, af.h)("brands") && (0, af.h)("solid") ? Nf.has(ff) || (Nf.add(ff), console.warn(`[bloxd-wasm-client] unknown rank icon "${ff}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : vf = !0, null;
        const bf = (0, yf.e)(If);
        return hf.set(ff, bf), bf
      },
      glyphsShown: ff => {
        ft.loadFor(ff)
      },
      boardDrawn: (ff, tf) => {
        ! function(ff, tf, If) {
          for (const bf of kf) If.drawsWithout(bf, ff) && Kf.add(bf);
          !tf || Bf || lf.has(ff) || (lf.add(ff), lf.size > 64 && (lf.clear(), Bf = !0))
        }(ff, tf, ft)
      }
    }
  },
  39732: (ff, tf, If) => {
    function bf(ff) {
      let tf = Lf[ff];
      const If = ff.split(" ");
      if (If.splice(If.length - 2, 2), If.length > 0) {
        const ff = If.join(" "),
          bf = ef[ff];
        bf && (tf = bf)
      }
      return tf
    }
    If.d(tf, {
      d: () => Lf,
      f: () => bf
    });
    const ef = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      Lf = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  6993: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf
    });
    const bf = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);