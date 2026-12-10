export const id = 9;
export const ids = [9];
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
  6867: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      startBoardRasterDebug: () => of
    });
    var bf = If(6874);
    const ef = 6e4,
      Lf = 5,
      nf = [...bf.c.values(), bf.d];
    var Ef = If(2847);
    const af = 1e3,
      df = [];
    let sf = 0,
      Df = 0,
      zf = 0,
      uf = 0,
      Xf = !1;

    function of() {
      (0, Ef.r)() && (0, Ef.z)((() => {
        wf(), Uf()
      })), uf = Date.now(), document.addEventListener("visibilitychange", (() => {
        Xf ||= document.hidden
      })), setInterval(Cf, af)
    }

    function Cf() {
      const ff = Date.now(),
        tf = Math.max(0, ff - uf);
      uf = ff;
      const If = Xf || document.hidden;
      if (Xf = document.hidden, null === (0, bf.g)()) return wf(), void(0, bf.f)();
      Df += tf, If && (zf += tf), Df >= ef && wf()
    }

    function wf() {
      const ff = (0, bf.l)();
      if (0 === ff.size && (0 === Df || zf >= Df)) return Df = 0, void(zf = 0);
      const tf = function(ff) {
        let {
          minute: tf,
          hubMs: If,
          hiddenMs: bf,
          counts: ef
        } = ff;
        const Lf = [`boards v1 min=${tf} hubS=${Math.round(If/1e3)} hidS=${Math.round(bf/1e3)}`];
        for (const Ef of nf) {
          const ff = ef.get(Ef);
          if (void 0 === ff || 0 === ff.rasters) continue;
          const tf = (ff.pixels / 1e6).toFixed(1);
          Lf.push(`${Ef}=${ff.rasters}/${ff.first}/${ff.same}/${ff.top}/${ff.around}/${ff.opts}/${tf}/${Math.round(ff.ms)}`)
        }
        return 1 === Lf.length && Lf.push("none"), Lf.join(" ")
      }({
        minute: sf,
        hubMs: Df,
        hiddenMs: zf,
        counts: ff
      });
      sf++, Df = 0, zf = 0, (0, Ef.r)() ? (df.push(tf), df.length >= Lf && Uf()) : (0, Ef.i)("boards", tf)
    }

    function Uf() {
      for (const ff of df.splice(0))(0, Ef.i)("boards", ff)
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
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);