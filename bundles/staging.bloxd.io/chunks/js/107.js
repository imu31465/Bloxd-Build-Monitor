export const id = 107;
export const ids = [107];
export const modules = {
  6874: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      d: () => af,
      f: () => zf,
      g: () => nf,
      i: () => uf,
      l: () => Xf
    });
    var bf = If(1628),
      ef = If(6878);
    const Lf = "skyblock_hub";

    function nf() {
      var ff;
      const tf = (0, bf.c)();
      return tf.gameNameWithVariation !== Lf || null === tf.websocketUrl ? null : `${tf.websocketUrl} ${null!==(ff=tf.lobbyName)&&void 0!==ff?ff:""}`
    }
    const Ef = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      af = "other",
      df = new Map;
    let sf = null,
      Df = new Map;

    function zf() {
      df.clear(), sf = null
    }

    function uf(ff, tf, If, bf) {
      var Lf, zf;
      const uf = nf();
      if (null === uf) return;
      uf !== sf && (df.clear(), sf = uf);
      const Xf = (0, ef.o)(ff, {}),
        of = "string" === typeof Xf.opts ? Xf.opts : null,
        Cf = "string" === typeof Xf.top ? Xf.top : null,
        wf = JSON.stringify(null !== (Lf = Xf.around) && void 0 !== Lf ? Lf : null),
        Uf = function(ff) {
          var tf;
          const If = null === (tf = (0, ef.o)(ff, null)) || void 0 === tf ? void 0 : tf.leaderboard;
          return "string" === typeof If ? If : ""
        }(of),
        Jf = null !== (zf = Ef.get(Uf)) && void 0 !== zf ? zf : af;
      let rf = Df.get(Jf);
      void 0 === rf && (rf = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Df.set(Jf, rf)), rf.rasters++, rf.pixels += tf * If, rf.ms += bf;
      const Tf = df.get(Uf);
      void 0 === Tf ? rf.first++ : Tf.text === ff ? rf.same++ : Tf.top !== Cf ? rf.top++ : Tf.around !== wf ? rf.around++ : rf.opts++, df.set(Uf, {
        text: ff,
        top: Cf,
        around: wf
      })
    }

    function Xf() {
      const ff = Df;
      return Df = new Map, ff
    }
  },
  6878: (ff, tf, If) => {
    If.d(tf, {
      e: () => of,
      h: () => Xf,
      k: () => zf,
      o: () => sf,
      q: () => Df
    });
    var bf = If(3658),
      ef = If(452);
    const Lf = 1024,
      nf = 1536,
      Ef = 2 * bf.l + 1,
      af = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      df = 1.5;

    function sf(ff, tf, If) {
      if ("string" !== typeof ff) return tf;
      try {
        const If = JSON.parse(ff);
        return If && "object" === typeof If ? If : tf
      } catch (bf) {
        return void 0 !== If && console.error(`Couldn't parse ${If}`, bf), tf
      }
    }

    function Df(ff) {
      return sf(ff, null, "a leaderboard's rows")
    }

    function zf(ff, tf) {
      var If, bf;
      return null !== tf && void 0 !== tf ? tf : {
        status: null !== (If = ff.status) && void 0 !== If ? If : "loading",
        entries: null !== (bf = ff.entries) && void 0 !== bf ? bf : []
      }
    }

    function uf(ff, tf) {
      return "number" === typeof ff && Number.isFinite(ff) && ff > 0 ? ff : tf
    }

    function Xf(ff, tf) {
      const If = uf(ff.size, 1);
      let bf = uf(ff.width, uf(2.5 * If, 2.5)),
        ef = uf(ff.height, uf(3.75 * If, 3.75));
      Number.isFinite(Lf * ef / bf) && Number.isFinite(nf * bf / ef) || (bf = 2.5, ef = 3.75);
      const Ef = ef / bf,
        af = Math.max(1, Math.min(Lf, tf / Ef));
      return {
        width: bf,
        height: ef,
        layoutWidth: Math.max(Lf, nf / Ef),
        layoutHeight: Math.max(nf, Lf * Ef),
        pixelWidth: Math.round(af),
        pixelHeight: Math.round(Math.max(1, Math.min(tf, af * Ef)))
      }
    }

    function of(ff, tf, If, nf, sf, Df) {
      ff.setTransform(1, 0, 0, 1, 0, 0), ff.fillStyle = ef.z.defaultNameTagBackground, ff.fillRect(0, 0, tf, If), ff.scale(tf / nf.layoutWidth, If / nf.layoutHeight), ff.translate((nf.layoutWidth - Lf) / 2, 0),
        function(ff, tf, If, Lf) {
          var nf, sf, Df, zf;
          const {
            top: uf,
            around: Xf,
            showPlayerText: of,
            localPlayerDbId: Uf
          } = If, {
            whiteUiText: Jf,
            grayUiText: rf,
            yellowUiText: Tf
          } = ef.z;
          ff.textBaseline = "middle";
          const Of = function(tf, If, bf, ef, Lf, nf) {
              let Ef = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ff.font = `bold ${ef}px 'Jetbrains Mono', monospace`, ff.fillStyle = Lf, ff.textAlign = Ef;
              let af = tf.replace(/[\r\n\t]/g, " ");
              if (ff.measureText(af).width > nf) {
                for (; af.length > 0 && ff.measureText(`${af}\u2026`).width > nf;) af = af.slice(0, -1);
                af += "\u2026"
              }
              ff.fillText(af, If, bf)
            },
            kf = tf => {
              ff.fillStyle = Jf, ff.globalAlpha = .15, ff.fillRect(24, tf, 976, 2), ff.globalAlpha = 1
            },
            Kf = null === Uf ? null : (0, ef.rc)(Uf),
            lf = ff => null !== Kf && ff.playerHash === Kf,
            Bf = Cf(uf.entries, bf.o),
            Qf = "ready" === uf.status && Bf.length > 0,
            Yf = null === Xf ? [] : Cf(Xf.entries, Ef),
            Af = Bf.some(lf),
            Sf = null === Xf ? null : function(ff) {
              const tf = ff;
              if (!tf || !Number.isFinite(tf.rank) || !Number.isFinite(tf.tied) || !Number.isFinite(tf.total)) return null;
              return tf
            }(Xf.standing),
            Vf = Yf.find(lf),
            jf = Bf.find(lf),
            Rf = null === Sf || void 0 === Vf ? null : {
              value: Vf.value,
              rank: Sf.rank
            },
            Pf = wf(Bf, void 0 === jf || jf.value === (null === Rf || void 0 === Rf ? void 0 : Rf.value) ? Rf : null),
            yf = wf(Yf, Rf),
            mf = (ff, tf) => {
              const If = ff.findIndex(lf);
              return If >= 0 ? tf[If] : null
            },
            hf = null !== (nf = null !== (sf = null === Sf || void 0 === Sf ? void 0 : Sf.rank) && void 0 !== sf ? sf : mf(Yf, yf)) && void 0 !== nf ? nf : mf(Bf, Pf);
          ff.font = "bold 34px 'Jetbrains Mono', monospace";
          const vf = [...Qf ? Pf : [], ...Af ? [] : yf],
            Nf = Math.min(280, Math.max(0, ...vf.map((tf => ff.measureText(af.format(tf)).width)))),
            Gf = Nf <= 80,
            Zf = Gf ? 80 : 32 + Nf,
            xf = Gf ? 148 : Zf + 28,
            Mf = 660 - xf;
          Of(`TOP ${bf.o}  /  ALL TIME`, 24, 52, 28, rf, 976), Of(of ? String(null !== (Df = tf.title) && void 0 !== Df ? Df : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Jf, 976), Of("RANK", 32, 174, 28, rf, xf - 40), Of("PLAYER", xf, 174, 28, rf, Mf), Of(of ? String(null !== (zf = tf.scoreLabel) && void 0 !== zf ? zf : "Score").slice(0, 24) : "Score", 992, 174, 28, rf, 304, "right"), kf(202);
          const Wf = (Lf - 232) / (bf.o + df + Ef),
            qf = 208 + bf.o * Wf,
            gf = qf + df * Wf,
            pf = (tf, If, bf, ef) => {
              const Lf = lf(tf);
              ff.fillStyle = Lf ? Tf : Jf, ff.globalAlpha = Lf ? .15 : ef ? .035 : 0, ff.fillRect(24, bf - Wf / 2 + 1, 976, Wf - 2), ff.globalAlpha = 1;
              const nf = Lf ? Tf : Jf;
              Of(af.format(If), Zf, bf, 34, nf, Gf ? 80 : Nf, Gf ? "center" : "right"), Of(of ? String(tf.name).slice(0, 64) : "Player", xf, bf, 34, nf, Mf);
              const Ef = af.format(tf.value);
              Of(ff.measureText(Ef).width > 304 ? tf.value.toExponential(6) : Ef, 992, bf, 34, nf, 304, "right")
            };
          if (Qf)
            for (const [bf, ef] of Bf.entries()) pf(ef, Pf[bf], 208 + (bf + .5) * Wf, bf % 2 === 0);
          else {
            const ff = "error" === uf.status,
              tf = ff ? "Couldn't load leaderboard" : "ready" === uf.status ? "No scores yet" : "Loading leaderboard\u2026",
              If = ff ? "Trying again shortly" : "ready" === uf.status ? "Be the first on the board!" : "Fetching the top players",
              bf = (208 + qf) / 2;
            Of(tf, 512, bf - 28, 40, ff ? ef.z.redUiText : Jf, 960, "center"), Of(If, 512, bf + 27, 30, rf, 960, "center")
          }
          const Ff = qf + df * Wf / 2;
          if (null === hf) kf(Ff);
          else {
            const tf = null === Sf ? 0 : Sf.tied - 1,
              If = `YOUR RANK #${af.format(hf)}${null===Sf?"":` of ${af.format(Sf.total)}`}`;
            ff.font = "bold 36px 'Jetbrains Mono', monospace";
            const bf = Math.max(20, Math.min(36, Math.floor(34560 / ff.measureText(If).width)));
            Of(If, 512, Ff - (tf > 0 ? 15 : 0), bf, Tf, 960, "center"), tf > 0 && Of(`Tied with ${af.format(tf)} other${1===tf?"":"s"}`, 512, Ff + 24, 24, rf, 960, "center")
          }
          if (null === Xf) return;
          const Hf = gf + Ef * Wf / 2;
          if (Af) Of(`You're in the top ${bf.o}!`, 512, Hf, 40, Tf, 960, "center");
          else if (0 === Yf.length) Of("You're not on this board yet", 512, Hf, 34, rf, 960, "center");
          else
            for (const [bf, ef] of Yf.entries()) pf(ef, yf[bf], gf + (bf + .5) * Wf, bf % 2 === 0)
        }(ff, sf, Df, nf.layoutHeight)
    }

    function Cf(ff, tf) {
      return Array.isArray(ff) ? ff.slice(0, tf).filter((ff => ff && Number.isFinite(ff.rank) && Number.isFinite(ff.value))) : []
    }

    function wf(ff, tf) {
      const If = [];
      let bf = !1;
      return ff.forEach(((ef, Lf) => {
        if (null !== tf && ef.value === tf.value) return void If.push(tf.rank);
        const nf = Lf > 0 && ef.value === ff[Lf - 1].value;
        nf || (bf = 0 === Lf && 1 !== ef.rank), If.push(nf && !bf ? If[Lf - 1] : ef.rank)
      })), If
    }
  },
  39622: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39625: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ff,
      d: () => hf,
      h: () => Gf
    });
    var bf = If(39695),
      ef = If(6874),
      Lf = If(2847),
      nf = If(39628);
    const Ef = 32;

    function af(ff) {
      return Array.from(ff).length
    }

    function df(ff) {
      const tf = [""];
      let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bf = "";
      const ef = () => {
        tf.push(""), If = 0, bf = ""
      };
      for (const Lf of ff.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Lf)) ef();
        else if (/^\s+$/.test(Lf)) bf += Lf;
      else if (Lf.length > 0) {
        const ff = Array.from(Lf);
        If > 0 && If + bf.length + ff.length > Ef && ef(), tf[tf.length - 1] += bf, If += bf.length, bf = "";
        for (const bf of ff) If >= Ef && ef(), tf[tf.length - 1] += bf, If++
      }
      return tf[tf.length - 1] += bf, tf
    }
    var sf = If(39634);

    function Df(ff, tf, If) {
      const bf = "object" === typeof ff && null !== ff ? ff : {},
        ef = function(ff, tf, If) {
          if (!Array.isArray(ff) || 0 === ff.length) return [];
          const bf = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Lf of (0, sf.l)(ff, sf.d.DEFAULT_FONT_SIZE, If)) {
            if ("text" !== Lf.kind) {
              bf[bf.length - 1].items.push({
                content: Lf,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Lf.text.length) continue;
            const ff = bf[bf.length - 1].items.reduce(((ff, tf) => ff + ("text" === tf.content.kind ? af(tf.content.text) : tf.chars)), 0);
            df(Lf.text, ff).forEach(((ff, tf) => {
              tf > 0 && bf.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ff.length > 0 && bf[bf.length - 1].items.push({
                content: {
                  ...Lf,
                  text: ff
                },
                chars: ff.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let ef = sf.d.VERTICAL_PADDING / 2;
          for (const Lf of bf) {
            if (0 === Lf.items.length) continue;
            const {
              width: ff,
              height: bf,
              sizes: nf
            } = (0, sf.h)(Lf.items.map((ff => ff.content)), tf, If);
            Lf.items.forEach(((ff, tf) => {
              ff.size = nf[tf]
            })), Lf.width = ff, Lf.height = bf, Lf.y = ef, ef += bf + sf.d.LINE_SPACING
          }
          return bf
        }(bf.content, tf, If);
      let Lf = 0,
        nf = sf.d.VERTICAL_PADDING,
        Ef = 0;
      for (const af of ef) {
        Lf = Math.max(Lf, af.width + 2 * sf.d.HORIZONTAL_PADDING), nf += af.height + sf.d.LINE_SPACING;
        for (const ff of af.items) Ef += ff.chars
      }
      const Df = "string" === typeof bf.backgroundColor ? bf.backgroundColor : "#22283b";
      return {
        width: Lf,
        height: nf,
        chars: Ef,
        draw: (ff, tf) => {
          const bf = [];
          if (ff.fillStyle = Df, ff.fillRect(0, 0, Lf, nf), null === tf)
            for (const Lf of ef) Lf.items.length > 0 && (0, sf.s)(Lf.items.map((ff => ff.content)), 0, Lf.y, Lf.height, ff, If, bf);
          else {
            let Lf = 0;
            for (const nf of ef)
              for (const ef of nf.items) {
                if (Lf >= tf) break;
                const Ef = "text" === ef.content.kind ? {
                  ...ef.content,
                  text: ef.content.text.substring(0, tf - Lf)
                } : ef.content;
                (0, sf.q)(Ef, ef.size.x, nf.y, nf.height, ff, If, bf, ef.size.width), Lf += ef.chars
              }
          }(0, sf.n)(bf, ff)
        }
      }
    }
    var zf = If(39646),
      uf = If(429);

    function Xf(ff) {
      const tf = /(\d*\.?\d+)px/.exec(ff);
      return tf ? Number(tf[1]) : null
    }

    function of(ff) {
      return ff.split(/[\s,]+/).pop()
    }
    let Cf = !1;
    const wf = {
        debug: !1,
        align: "center",
        vAlign: "middle",
        fontSize: 14,
        fontWeight: "",
        fontStyle: "",
        fontVariant: "",
        font: "Arial",
        lineHeight: null,
        justify: !1,
        drawText: function(ff, tf, bf, ef, Lf, nf) {
          if (Lf <= 0 || nf <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: Ef,
            fontVariant: af,
            fontWeight: df,
            fontSize: sf,
            font: Df
          } = this, zf = [Ef, af, df, `${sf}px`, Df].filter(Boolean).join(" "), uf = [
            [df, `${sf}px`, of(Df)].filter(Boolean).join(" "), `${sf}px sans-serif`
          ], wf = ff.font, Uf = function(ff, tf, If) {
            for (const bf of tf) {
              ff.font = bf;
              const tf = Xf(ff.font),
                ef = of(bf);
              if (null !== tf && Math.abs(tf - If) <= .5 && ff.font.toLowerCase().includes(ef.toLowerCase())) return bf
            }
            return null
          }(ff, [zf, ...uf], sf);
          Uf !== zf && function(ff, tf, bf) {
            Cf || (Cf = !0, Promise.resolve().then((() => If(1494))).then((If => {
              let {
                mw: ef
              } = If;
              ef(new Error("A canvas didn't take canvasTxt's font"), {
                font: ff,
                ls: tf,
                drawnWith: null !== bf && void 0 !== bf ? bf : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(zf, wf, Uf);
          const Jf = Xf(ff.font);
          if (null === Uf && null !== Jf && Jf > 0) {
            const If = sf / Jf;
            ff.save();
            try {
              return ff.scale(If, If), {
                height: this.drawLines(ff, tf, bf / If, ef / If, Lf / If, nf / If, Jf).height * If
              }
            } finally {
              ff.restore()
            }
          }
          return this.drawLines(ff, tf, bf, ef, Lf, nf, sf)
        },
        drawLines: function(ff, tf, If, bf, ef, Lf, nf) {
          const Ef = If + ef,
            af = bf + Lf;
          let df, sf = bf + Lf / 2 + nf / 2;
          "right" === this.align ? (df = Ef, ff.textAlign = "right") : "left" === this.align ? (df = If, ff.textAlign = "left") : (df = If + ef / 2, ff.textAlign = "center");
          for (const uf of tf) {
            ff.measureText(uf).width >= ef && (tf = tf.replace(uf, ""))
          }
          tf = (0, uf.H)(tf);
          const Df = [],
            zf = tf.split("\n"),
            Xf = this.justify ? ff.measureText("\u200a").width : 0;
          zf.forEach((tf => {
            let If = ff.measureText(tf).width;
            if (If <= ef) Df.push(tf);
            else {
              let bf = tf;
              const Lf = ef;
              let nf, Ef, af;
              for (If = ff.measureText(bf).width; If > Lf;) {
                for (nf = 0, Ef = 0, af = ""; Ef < Lf;) nf++, af = bf.substr(0, nf), Ef = ff.measureText(af).width;
                nf--, af = af.substr(0, nf);
                const tf = nf;
                if (" " !== bf.substr(nf, 1)) {
                  for (;
                    " " !== bf.substr(nf, 1) && 0 !== nf;) nf--;
                  0 === nf && (nf = tf), af = bf.substr(0, nf)
                }
                af = this.justify ? this.justifyLine(ff, af, Xf, "\u200a", ef) : af, bf = bf.substr(nf), If = ff.measureText(bf).width, Df.push(af)
              }
              If > 0 && Df.push(bf)
            }
          }));
          const of = this.lineHeight ? this.lineHeight : this.getTextHeight(ff, tf), Cf = of * (Df.length - 1), wf = Cf / 2;
          let Uf = bf;
          "top" === this.vAlign ? sf = bf + nf : "bottom" === this.vAlign ? (sf = af - Cf, Uf = af) : (Uf = bf + Lf / 2, sf -= wf), Df.forEach((tf => {
            tf = tf.trim(), ff.fillText(tf, df, sf), sf += of
          })), this.debug && (ff.lineWidth = 3, ff.strokeStyle = "#00909e", ff.strokeRect(If, bf, ef, Lf), ff.lineWidth = 2, ff.strokeStyle = "#f6d743", ff.beginPath(), ff.moveTo(df, bf), ff.lineTo(df, af), ff.stroke(), ff.strokeStyle = "#ff6363", ff.beginPath(), ff.moveTo(If, Uf), ff.lineTo(Ef, Uf), ff.stroke());
          return {
            height: Cf + of
          }
        },
        getTextHeight: function(ff, tf) {
          const If = ff.textBaseline;
          ff.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: bf
          } = ff.measureText(tf);
          return ff.textBaseline = If, bf
        },
        justifyLine: function(ff, tf, If, bf, ef) {
          const Lf = tf.trim(),
            nf = ff.measureText(Lf).width,
            Ef = Lf.split(/\s+/).length - 1,
            af = Math.floor((ef - nf) / If);
          if (Ef <= 0 || af <= 0) return Lf;
          const df = Math.floor(af / Ef);
          let sf = af - Ef * df,
            Df = [];
          for (let zf = 0; zf < df; zf++) Df.push(bf);
          Df = Df.join("");
          return Lf.replace(/\s+/g, (ff => {
            const tf = sf > 0 ? Df + bf : Df;
            return sf--, ff + tf
          }))
        }
      },
      Uf = 256,
      Jf = 1024,
      rf = {
        width: 1,
        height: 7 / 8
      };
    var Tf = If(6878);
    const Of = {
      leaderboard: ""
    };
    var kf = If(39697),
      Kf = If(39622);
    const lf = 2048,
      Bf = 256,
      Qf = 10,
      Yf = 4,
      Af = 65536,
      Sf = new TextDecoder;
    let Vf = kf.p,
      jf = -1;
    const Rf = new Map,
      Pf = new Map;
    let yf = 0;
    const mf = new TextEncoder;

    function hf(ff, tf) {
      const If = mf.encode(JSON.stringify(tf)),
        bf = new Uint8Array(If.length + 1);
      return bf[0] = ff, bf.set(If, 1), bf
    }
    const vf = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Od: null,
        hideNameSeed: null
      },
      Nf = [hf(Kf.e.Nametag, vf), hf(Kf.e.Nametag, {
        ...vf,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), hf(Kf.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...bf.e.map(((ff, tf) => hf(Kf.e.Board, {
        shared: {
          text: "Ag",
          textSize: tf
        },
        w: 0,
        h: 0
      })))];

    function Gf(ff) {
      kf.j.load().then((() => {
        if (ff()) return;
        const tf = "undefined" === typeof document ? (0, nf.f)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var If;
        tf && (If = tf.canvas, Nf.map((ff => Ff(ff, If))))
      }))
    }
    let Zf = kf.v;

    function xf() {
      Rf.clear(), Pf.clear()
    }

    function Mf(ff, tf) {
      const If = ff.get(tf);
      return void 0 !== If && (ff.delete(tf), ff.set(tf, If)), If
    }

    function Wf(ff, tf, If) {
      ff.set(tf, If), ff.size > Bf && ff.delete(ff.keys().next().value)
    }

    function qf(ff, tf, If) {
      if (ff === Kf.e.Nametag) {
        let ff = Mf(Rf, tf);
        return void 0 === ff && (ff = (0, zf.d)(JSON.parse(tf), If, Vf), Wf(Rf, tf, ff)), ff
      }
      if (ff === Kf.e.MultilineText) {
        var ef;
        const ff = JSON.parse(tf),
          bf = JSON.stringify(null !== (ef = ff.box) && void 0 !== ef ? ef : null),
          Lf = "number" === typeof ff.shown ? ff.shown : null;
        let nf = Mf(Pf, bf);
        void 0 === nf && (nf = Df(ff.box, If, Vf), Wf(Pf, bf, nf));
        const Ef = null === Lf ? null : Math.min(Math.max(0, Math.floor(Lf)), nf.chars),
          af = nf;
        return {
          width: af.width,
          height: af.height,
          draw: ff => {
            af.draw(ff, Ef)
          }
        }
      }
      if (ff === Kf.e.Board) return function(ff, tf) {
        var If;
        if (!tf.canSeePlayerWrittenText) return null;
        const {
          shared: ef,
          w: Lf = 0,
          h: nf = 0
        } = ff, Ef = !Lf;
        let af;
        if (Ef) {
          var df, sf;
          af = null !== (df = null === ef || void 0 === ef || null === (sf = ef.text) || void 0 === sf ? void 0 : sf.toString()) && void 0 !== df ? df : ""
        } else {
          if ("string" !== typeof(null === ef || void 0 === ef ? void 0 : ef.text)) return null;
          af = ef.text
        }
        if ("" === af.trim()) return null;
        const Df = null !== (If = null === ef || void 0 === ef ? void 0 : ef.textSize) && void 0 !== If ? If : 0,
          zf = bf.e[Df].ingameFontSize;
        let uf = rf,
          Xf = Uf;
        Ef || (af = (0, bf.q)(af, Df, Lf, nf), uf = (0, bf.v)(Lf, nf), Xf = Math.min(Uf, Jf / Math.max(uf.width, uf.height)));
        const of = Math.round(Xf * uf.width), Cf = Math.round(Xf * uf.height), Tf = Xf / Uf;
        return {
          width: of,
          height: Cf,
          draw: ff => {
            wf.fontSize = zf * Tf, wf.fontWeight = "bold", wf.font = "'Jetbrains Mono', monospace", wf.drawText(ff, af, 0, (-10 - 7 * Df) * Tf, of, Cf)
          }
        }
      }(JSON.parse(tf), Vf);
      if (ff === Kf.e.Leaderboard) return function(ff, tf, If) {
        var bf;
        const ef = (0, Tf.o)(ff.opts, Of),
          Lf = (0, Tf.h)(ef, If),
          nf = {
            top: (0, Tf.k)(ef, (0, Tf.q)(ff.top)),
            around: null !== (bf = ff.around) && void 0 !== bf ? bf : null,
            showPlayerText: tf.canSeePlayerWrittenText,
            localPlayerDbId: tf.localPlayerDbId
          };
        return {
          width: Lf.pixelWidth,
          height: Lf.pixelHeight,
          draw: ff => {
            const {
              a: tf,
              d: If
            } = ff.getTransform();
            (0, Tf.e)(ff, Math.round(Lf.pixelWidth * tf), Math.round(Lf.pixelHeight * If), Lf, ef, nf)
          }
        }
      }(JSON.parse(tf), Vf, lf);
      throw new Error(`unknown text plane kind ${ff}`)
    }

    function gf(ff, tf) {
      yf < Qf && (yf++, console.warn(`[bloxd-wasm-client] ${ff}`, tf))
    }
    const pf = 2 ** Math.floor(Math.log2(lf));

    function Ff(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ff.length < 2) return [0, 0];
        const af = (0, nf.d)(tf);
        if (!af) return [0, 0];
        const df = Zf();
        df !== jf && (jf = df, xf());
        const [sf] = ff, Df = Sf.decode(ff.subarray(1));
        sf !== Kf.e.Board && sf !== Kf.e.Leaderboard || (Vf.boardDrawn(Df, sf === Kf.e.Leaderboard), Vf.canSeePlayerWrittenText && Vf.glyphsShown(Df));
        const zf = sf === Kf.e.Leaderboard && (0, Lf.n)("boards") ? performance.now() : null;
        let uf;
        af.save();
        try {
          uf = qf(sf, Df, af)
        } finally {
          af.restore()
        }
        if (null === uf || !(uf.width > 0 && uf.height > 0)) return [0, 0];
        const Xf = Math.min(1, lf / uf.width, lf / uf.height),
          of = ff => bf ? function(ff) {
            const tf = 2 ** Math.ceil(Math.log2(ff));
            return Math.min(pf, tf - ff > ff - tf / 2 ? tf / 2 : tf)
          }(ff) : Math.min(lf, Math.ceil(ff * Xf)),
          [Cf, wf] = [of(uf.width), of(uf.height)];
        ! function(ff, tf, If, bf, ef) {
          const Lf = Math.max(ff.width, If),
            nf = Math.max(ff.height, bf),
            Ef = ef || Lf * nf > Math.max(Yf * If * bf, Af),
            [af, df] = Ef ? [If, bf] : [Lf, nf];
          af === ff.width && df === ff.height ? tf.clearRect(0, 0, af, df) : (ff.width = af, ff.height = df)
        }(tf, af, Cf, wf, If), af.save();
        try {
          const [ff, tf] = bf ? [Cf / uf.width, wf / uf.height] : [Xf, Xf];
          1 === ff && 1 === tf || af.scale(ff, tf), uf.draw(af)
        } finally {
          af.restore()
        }
        if (null !== zf) try {
          (0, ef.i)(Df, Cf, wf, performance.now() - zf)
        } catch (Ef) {
          gf("could not count a leaderboard raster", Ef)
        }
        return [Cf, wf]
      } catch (Ef) {
        gf("could not raster a text plane", Ef);
        try {
          tf.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  39695: (ff, tf, If) => {
    If.d(tf, {
      A: () => of,
      C: () => Cf,
      D: () => wf,
      G: () => Jf,
      e: () => ef,
      h: () => uf,
      j: () => nf,
      k: () => Xf,
      m: () => Uf,
      q: () => zf,
      r: () => rf,
      t: () => Lf,
      v: () => sf,
      y: () => Df
    });
    var bf = If(2364);
    const ef = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function Lf(ff) {
      return (0, bf.k)(ff.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function nf(ff, tf) {
      const {
        numLines: If,
        charsPerLine: bf
      } = ef[tf];
      return Tf(ff, If, bf, !1)
    }
    const Ef = 7 / 8,
      af = .25,
      df = 8;

    function sf(ff, tf) {
      return {
        width: Math.min(ff, df) - 2 * af,
        height: Math.min(tf, df) - 2 * af
      }
    }

    function Df(ff, tf, If) {
      const bf = sf(ff, tf),
        {
          numLines: Lf,
          charsPerLine: nf
        } = ef[If];
      return {
        numLines: Math.max(1, Math.floor(Lf / Ef * bf.height)),
        charsPerLine: Math.max(1, Math.floor(nf * bf.width))
      }
    }

    function zf(ff, tf, If, bf) {
      const {
        numLines: ef,
        charsPerLine: Lf
      } = Df(If, bf, tf);
      return Tf(ff, ef, Lf, !1)
    }
    const uf = 32e3;

    function Xf(ff) {
      return ff.slice(0, uf)
    }
    const of = 512e3, Cf = 64, wf = of;

    function Uf(ff, tf) {
      const If = Math.max(0, wf - tf),
        bf = Math.min(of, If);
      return ff.slice(0, bf)
    }
    const Jf = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      bs: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function rf(ff, tf) {
      const {
        numLines: If,
        charsPerLine: bf
      } = Jf[tf];
      return Tf(ff, If, bf, !1)
    }

    function Tf(ff, tf, If, bf, ef) {
      (ef || bf) && (ff = ff.slice(0, null !== ef && void 0 !== ef ? ef : tf * If));
      const Lf = ff.split("\n");
      if (Lf.length > tf && Lf.splice(tf, Lf.length - tf), !bf)
        for (let nf = 0; nf < Lf.length; nf++) {
          const ff = Lf[nf];
          ff.length > If && (Lf[nf] = ff.substring(0, If), Lf.length < tf && Lf.splice(nf + 1, 0, ff.substring(If)))
        }
      return Lf.join("\n")
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);