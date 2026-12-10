export const id = 126;
export const ids = [126];
export const modules = {
  7015: (ff, tf, If) => {
    If.d(tf, {
      e: () => Rf,
      f: () => jf
    });
    var bf = If(7019),
      ef = If(440);
    const Lf = 120,
      nf = 260,
      Ef = 1.15,
      af = 1.2,
      df = 2,
      sf = 1.08,
      Df = .8,
      zf = .95,
      uf = 8,
      Xf = "[\"')\\]\u300d\u300f\uff09]*",
      of = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Xf}$`),
      Cf = new RegExp(`[?\uff1f]${Xf}$`),
      wf = new RegExp(`[!\uff01]${Xf}$`),
      Uf = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Jf = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      rf = new RegExp(`[${Jf}]`),
      Tf = new RegExp(`[${Jf}]|[^${Jf}]+`, "g"),
      Of = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function kf(ff) {
      let tf = 2166136261;
      for (let If = 0; If < ff.length; If++) tf ^= ff.charCodeAt(If), tf = Math.imul(tf, 16777619);
      return (tf >>> 0) / 4294967295 * 2 - 1
    }

    function Kf(ff) {
      var tf;
      if (rf.test(ff)) return 1;
      const If = ff.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        bf = If.replace(/[^0-9]/g, "");
      if (bf.length > 0 && !/\p{L}/u.test(If)) return Math.min(bf.length, 4);
      const ef = null !== (tf = If.match(Of)) && void 0 !== tf ? tf : [];
      if (0 === ef.length) {
        var Lf, nf;
        const ff = null !== (Lf = null === (nf = If.match(/\p{L}/gu)) || void 0 === nf ? void 0 : nf.length) && void 0 !== Lf ? Lf : 0;
        return 0 === ff ? 0 : Math.min(Math.max(1, Math.round(ff / 2.5)), uf)
      }
      const Ef = If.replace(/[^\p{L}]/gu, ""),
        af = ef.length > 1 && "e" === ef.at(-1) && Ef.endsWith("e") && !Ef.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ff.replace(/[^\p{L}]/gu, ""));
      return Math.min(ef.length - (af ? 1 : 0), uf)
    }

    function lf(ff) {
      return ff.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Bf(ff) {
      const tf = ff.replace(/[^\p{L}]/gu, "");
      return tf.length >= 2 && tf === tf.toUpperCase() && tf !== tf.toLowerCase()
    }

    function Qf(ff, tf) {
      var If;
      const uf = tf && (0, bf.h)(tf),
        Xf = null !== (If = null === uf || void 0 === uf ? void 0 : uf.syllableMs) && void 0 !== If ? If : bf.b,
        Jf = function(ff) {
          const tf = [];
          for (const bf of (0, ef.rc)(ff))
            if ("string" === typeof bf)
              for (const ff of bf.split(/(\s+)/)) {
                if ("" === ff) continue;
                if (/^\s+$/.test(ff)) {
                  tf.push({
                    kind: "space",
                    text: ff
                  });
                  continue
                }
                if (!rf.test(ff)) {
                  tf.push({
                    kind: "word",
                    text: ff,
                    delayMs: 0
                  });
                  continue
                }
                let bf = !0;
                for (const ef of null !== (If = ff.match(Tf)) && void 0 !== If ? If : []) {
                  var If;
                  const ff = tf.at(-1);
                  bf || "word" !== (null === ff || void 0 === ff ? void 0 : ff.kind) || rf.test(ef) || /[\p{L}\p{N}]/u.test(ef) ? (bf || tf.push({
                    kind: "space",
                    text: "\u200b"
                  }), tf.push({
                    kind: "word",
                    text: ef,
                    delayMs: 0
                  }), bf = !1) : ff.text += ef
                }
              } else tf.push({
                kind: "icon",
                text: bf.icon,
                delayMs: 0
              });
          return tf
        }(ff),
        Of = [];
      let Qf = [];
      for (const bf of Jf) "space" !== bf.kind && (Qf.push(bf), of.test(bf.text) && (Of.push(Qf), Qf = []));
      Of.push(Qf);
      const Yf = [];
      let Af = 0;
      for (const bf of Of) {
        var Sf, Vf;
        const ff = null !== (Sf = null === (Vf = bf.at(-1)) || void 0 === Vf ? void 0 : Vf.text) && void 0 !== Sf ? Sf : "",
          tf = Cf.test(ff),
          If = wf.test(ff),
          ef = bf.map((ff => "word" === ff.kind ? Kf(ff.text) : 1)),
          Jf = ef.findLastIndex((ff => ff > 0));
        for (const [Cf, wf] of bf.entries()) {
          const ff = "word" === wf.kind,
            bf = ef[Cf];
          wf.delayMs = Af;
          for (let ef = 0; uf && ef < bf; ef++) {
            const {
              intonation: Lf
            } = uf;
            let nf = Jf > 0 ? -Lf.declineSemitones * (Cf / Jf) : 0;
            nf += kf(`${lf(wf.text)}|${ef}`) * Lf.variationSemitones;
            const of = Math.min(1, Lf.variationSemitones);
            let Uf = uf.glideSemitones,
              rf = 1;
            If && (nf += Lf.exclaimLiftSemitones, rf *= Ef), tf && Cf === Jf && (nf += Lf.questionRiseSemitones * (bf > 1 ? .5 + .5 * ef / (bf - 1) : 1), ef === bf - 1 && (Uf = Math.abs(Uf) + Lf.questionRiseSemitones / 2)), ff && Bf(wf.text) && (nf += df * of, rf *= af), bf > 1 && 0 === ef && (nf += Df * of, rf *= sf), Yf.push({
              atMs: Af + ef * Xf,
              semitones: nf,
              glideSemitones: Uf,
              durationMs: ef < bf - 1 ? Math.min(uf.durationMs, Xf * zf) : uf.durationMs,
              level: rf
            })
          }
          Af += bf * Xf + (of.test(wf.text) ? nf : Uf.test(wf.text) ? Lf : 0)
        }
      }
      return {
        pieces: Jf.map((ff => "space" === ff.kind ? ff : "icon" === ff.kind ? {
          kind: "icon",
          icon: ff.text,
          delayMs: ff.delayMs
        } : {
          kind: "word",
          text: ff.text,
          delayMs: ff.delayMs
        })),
        blips: Yf
      }
    }
    var Yf = If(1379),
      Af = If(1431),
      Sf = If(2421);

    function Vf(ff) {
      if ("string" === typeof ff) return ff;
      const tf = Af.f.get().getCurrentLanguageCode();
      return (0, Yf.s)(tf, ff.translationKey, (0, Yf.r)(ff.params, Sf.c.shown))
    }

    function jf(ff) {
      const tf = void 0 === ff.voice ? null : (0, bf.i)(ff.voice),
        If = tf && (0, bf.h)(tf);
      return {
        plan: Qf(Vf(ff.line), If),
        synth: If
      }
    }

    function Rf(ff) {
      const tf = [];
      let If = [];
      for (const [ef, Lf] of ff.entries()) {
        var bf;
        "space" === Lf.kind && (" " !== Lf.text || "icon" !== (null === (bf = ff[ef + 1]) || void 0 === bf ? void 0 : bf.kind)) ? (If.length > 0 && tf.push(If), tf.push([Lf]), If = []) : If.push(Lf)
      }
      return If.length > 0 && tf.push(If), tf
    }
  },
  64098: (ff, tf, If) => {
    If.d(tf, {
      d: () => xf
    });
    var bf = If(929),
      ef = If(99),
      Lf = If(3658),
      nf = If(43123),
      Ef = If(64095),
      af = If(876),
      df = If(40113),
      sf = If(28);
    const Df = [.5, .75],
      zf = [.9, 1.1],
      uf = af.d.Dz * af.d.playerEyeToHeightRatio;
    class Xf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cf;
        this.localPlayerId = ff, this.ambientLoops = tf, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          cL: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var ff, tf;
          null === (ff = this.loops[0]) || void 0 === ff || ff.setRelativeVolume(this.levels[0]), null === (tf = this.loops[1]) || void 0 === tf || tf.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(ff, tf, If) {
        Jf(this.ear, ff[0], ff[1] + uf, ff[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - tf, .001)), this.upStretch = Math.max(1, 9 / Math.max(If + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(ff, tf, If, bf) {
        if (!this.loopsOn) return;
        const ef = this.earSq(ff + .5, tf + 1, If + .5);
        ef < this.nearestSq && (this.nearestSq = ef, Jf(this.nearest, ff + .5, tf + 1, If + .5), Jf(this.nearestCell, ff, tf, If), this.nearestId = bf)
      }
      endSweep(ff, tf, If) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && wf(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < wf(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), Uf(this.secondCell, this.firstCell), this.secondId = this.firstId, Uf(this.second, this.placed[1])), this.place(ff, 0, this.nearest), Uf(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ff, tf, If) ? this.place(ff, 1, this.second) : this.stopLoop(1))
      }
      pop(ff, tf) {
        var If;
        if (wf(tf[0], tf[1], tf[2], this.ear) > 36) return;
        const bf = (0, df.i)("lavaPop");
        bf && (Uf(this.popAt, tf), null === (If = ff.playSound(this.localPlayerId, bf, rf(Df), rf(zf), this.popSettings)) || void 0 === If || If.setPannerAttr(of))
      }
      loopAt(ff) {
        return this.loops[ff] ? this.placed[ff] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (sf.f.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (sf.f.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(ff, tf, If) {
        let {
          xs: bf,
          ys: ef,
          zs: Lf,
          blockIds: nf
        } = tf, Ef = -1, af = 81;
        for (let of = 0; of < If; of ++) {
          const ff = bf[of] + .5,
            tf = ef[of] + 1,
            If = Lf[of] + .5;
          if (wf(ff, tf, If, this.nearest) < 25) continue;
          const nf = this.earSq(ff, tf, If);
          nf < af && (af = nf, Ef = of)
        }
        const [df, sf, Df] = this.secondCell, [zf, uf, Xf] = this.second;
        return !!(this.loops[1] && ff.getBlockId(df, sf, Df) === this.secondId && 0 === ff.getBlockId(df, sf + 1, Df) && wf(zf, uf, Xf, this.nearest) >= 25 && Math.sqrt(this.earSq(zf, uf, Xf)) < Math.min(9, Math.sqrt(af) + 2)) || !(Ef < 0) && (Jf(this.secondCell, bf[Ef], ef[Ef], Lf[Ef]), this.secondId = nf[Ef], Jf(this.second, bf[Ef] + .5, ef[Ef] + 1, Lf[Ef] + .5), !0)
      }
      place(ff, tf, If) {
        const bf = Math.sqrt(this.earSq(If[0], If[1], If[2])),
          ef = Math.max(0, Math.min(1, (9 - bf) / 5)),
          Lf = Math.sqrt(wf(If[0], If[1] + uf, If[2], this.ear)),
          nf = .6 * ef * Math.min(1, 4 / Lf);
        Uf(this.placed[tf], If);
        const Ef = this.loops[tf];
        Ef ? Math.abs(nf - this.levels[tf]) > .002 && (this.levels[tf] = nf, Ef.setRelativeVolume(nf)) : (this.levels[tf] = nf, this.loops[tf] = ff.playSound(this.localPlayerId, "lavaNear", nf, 1, void 0, !0), this.volumeWatch ??= sf.f.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= sf.f.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(ff, tf, If) {
        const bf = tf - this.ear[1];
        return (ff - this.ear[0]) ** 2 + (bf * (bf > 0 ? this.upStretch : this.downStretch)) ** 2 + (If - this.ear[2]) ** 2
      }
      stopLoop(ff) {
        var tf;
        null === (tf = this.loops[ff]) || void 0 === tf || tf.stop(), this.loops[ff] = null
      }
    }
    const of = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Cf() {
      return !0
    }

    function wf(ff, tf, If, bf) {
      return (ff - bf[0]) ** 2 + (tf - bf[1]) ** 2 + (If - bf[2]) ** 2
    }

    function Uf(ff, tf) {
      ff[0] = tf[0], ff[1] = tf[1], ff[2] = tf[2]
    }

    function Jf(ff, tf, If, bf) {
      ff[0] = tf, ff[1] = If, ff[2] = bf
    }

    function rf(ff) {
      let [tf, If] = ff;
      return tf + Math.random() * (If - tf)
    }
    const Tf = 17,
      Of = Math.ceil(4.25),
      kf = 64,
      Kf = 6 - .3 * Math.SQRT2,
      lf = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: Lf.f.Add,
        soft: !1
      },
      Bf = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: Lf.f.Add,
        soft: !1
      },
      Qf = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: [.35, .5],
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: Lf.f.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Yf = {
        ...Qf,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Af = [.45, 0, .45],
      Sf = [.04, 0, .04],
      Vf = [.08, 0, .08],
      jf = [.35, 0, .35];

    function Rf(ff, tf) {
      return Math.ceil((tf * ff.life[1] + 1) * ff.count)
    }
    const Pf = Rf(lf, 4),
      yf = Rf(Bf, .5),
      mf = Rf(Qf, .5),
      hf = Rf(Yf, .6);

    function vf(ff, tf, If, bf, ef, Lf, nf) {
      ff.xs[tf] = If, ff.ys[tf] = bf, ff.zs[tf] = ef, ff.blockIds[tf] = Lf, ff.surfaceYs[tf] = nf
    }

    function Nf() {
      return {
        xs: new Int32Array(kf),
        ys: new Int32Array(kf),
        zs: new Int32Array(kf),
        blockIds: new Uint16Array(kf),
        surfaceYs: new Float32Array(kf)
      }
    }
    class Gf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ff, this.sounds = tf, this.lava = new Uint8Array(65536), this.fluidColumn = (0, nf.o)(), this.embers = new Ef.h(lf, Pf, Af), this.pops = new Ef.h(Bf, yf, Sf), this.popSmoke = new Ef.h(Qf, mf, Vf), this.smoke = new Ef.h(Yf, hf, jf), this.live = Nf(), this.count = 0, this.next = Nf(), this.seen = 0, this.nearLive = Nf(), this.nearCount = 0, this.nearNext = Nf(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Of * Tf), this.heights = new Int32Array(Of * Tf), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const If of (0, nf.f)("lava")) this.lava[If] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(ff, tf) {
        this.frame++;
        const If = ff.particlesEnabled();
        if (If || this.sounds) {
          if (this.band < 4) this.sweepBand(ff);
          else {
            const tf = performance.now();
            if (tf - this.lastSweepMs >= 500) {
              const If = ff.getPositionView(this.localPlayerId);
              if (!If) return void this.reset();
              this.lastSweepMs = tf, this.startSweep(If), this.sweepBand(ff)
            }
          }
          this.emit(ff, Math.min(tf, 250) / 1e3, If)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var ff;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (ff = this.sounds) || void 0 === ff || ff.stop()
      }
      startSweep(ff) {
        var tf;
        this.x0 = Math.floor(ff[0]) - 8, this.y0 = Math.floor(ff[1]) - 5, this.z0 = Math.floor(ff[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = ff[0], this.ear[1] = ff[1] + uf, this.ear[2] = ff[2], this.feetY = ff[1], this.band = 0, null === (tf = this.sounds) || void 0 === tf || tf.beginSweep(ff, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(ff) {
        const {
          ids: tf,
          heights: If,
          next: bf,
          nearNext: ef,
          ear: Lf,
          x0: Ef,
          y0: af
        } = this, df = this.z0 + this.band * Of, sf = Math.min(df + Of, this.z0 + Tf), Df = (sf - df) * Tf;
        ff.readColumnTops(Ef, df, Ef + Tf, sf, af, af + 5 + 3 + 1, this.lava, tf, If);
        const zf = ff.drawsLoweredFluidTops();
        for (let of = 0; of < Df; of ++) {
          var uf;
          const af = tf[of];
          if (0 === af) continue;
          const sf = Ef + of % Tf,
            Df = If[of],
            Xf = df + Math.floor(of / Tf);
          if (!ff.isBlockInLoadedChunk(sf, Df + 1, Xf) || 0 !== ff.getBlockId(sf, Df + 1, Xf)) continue;
          null === (uf = this.sounds) || void 0 === uf || uf.offer(sf, Df, Xf, af), this.seen++;
          const Cf = this.seen <= kf ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            wf = Df + 1 - (zf ? (this.fluidColumn[af] & nf.c) / 16 : 0);
          Cf < kf && vf(bf, Cf, sf, Df, Xf, af, wf);
          const Uf = sf + .5 - Lf[0],
            Jf = Xf + .5 - Lf[2],
            rf = Math.max(Math.abs(wf - Lf[1]), Math.abs(wf - this.feetY));
          if (Uf * Uf + rf * rf + Jf * Jf <= Kf * Kf) {
            this.nearSeen++;
            const ff = this.nearSeen <= kf ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ff < kf && vf(ef, ff, sf, Df, Xf, af, wf)
          }
        }
        var Xf;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, kf), this.next = this.live, this.live = bf, this.nearCount = Math.min(this.nearSeen, kf), this.nearNext = this.nearLive, this.nearLive = ef, null === (Xf = this.sounds) || void 0 === Xf || Xf.endSweep(ff, bf, this.count))
      }
      emit(ff, tf, If) {
        const bf = this.count;
        if (0 === bf) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var ef;
        (this.emberBudget = Zf(this.emberBudget, bf, 3, 4, tf), this.popBudget = Zf(this.popBudget, this.nearCount, 14, .5, tf), this.smokeBudget = Zf(this.smokeBudget, bf, 6, .6, tf), If && this.emberBudget >= 1 && this.pickCell(ff, this.live, bf, 0) && this.embers.emit(ff, this.centre, this.frame) && this.emberBudget--, If && this.smokeBudget >= 1 && this.pickCell(ff, this.live, bf, 0) && this.smoke.emit(ff, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ff, this.nearLive, this.nearCount, .3) && (!If || this.pops.emit(ff, this.centre, this.frame))) && (If && this.popSmoke.emit(ff, this.centre, this.frame), null === (ef = this.sounds) || void 0 === ef || ef.pop(ff, this.centre), this.popBudget--)
      }
      pickCell(ff, tf, If, bf) {
        const ef = Math.floor(Math.random() * If),
          Lf = tf.xs[ef],
          nf = tf.ys[ef],
          Ef = tf.zs[ef];
        if (ff.getBlockId(Lf, nf, Ef) !== tf.blockIds[ef] || 0 !== ff.getBlockId(Lf, nf + 1, Ef)) return !1;
        const af = this.centre;
        return af[0] = Lf + .5 + bf * (2 * Math.random() - 1), af[1] = tf.surfaceYs[ef], af[2] = Ef + .5 + bf * (2 * Math.random() - 1), !0
      }
    }

    function Zf(ff, tf, If, bf, ef) {
      return Math.min(ff + Math.min(tf / If, bf) * ef, 2)
    }

    function xf(ff, tf) {
      let If;
      const Lf = new Gf(ff, new Xf(ff, tf));
      return {
        onCreate(ff) {
          If = ff,
            function() {
              return "undefined" !== typeof window && (ff = (0, ef.isMobile)(), tf = (0, bf.c)(), ff && null !== tf && Mf.has(tf));
              var ff, tf
            }() && Lf.drawNoParticles()
        },
        onAfterRender(ff) {
          Lf.onAfterRender(If, ff)
        },
        onClose() {
          Lf.dispose()
        }
      }
    }
    const Mf = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  64095: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf,
      h: () => Lf
    });
    const bf = 1 / .6,
      ef = {
        kind: "smokePuff"
      };
    class Lf {
      constructor(ff, tf, If) {
        this.style = ff, this.capacity = tf, this.half = If, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ff, tf, If) {
        var bf;
        let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (If === this.lastFrame) return !1;
        if (this.lastFrame = If, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Lf = null !== (bf = this.particles) && void 0 !== bf ? bf : this.make(ff, tf, If);
        return Lf && (Lf.moveTo(tf, this.half), Lf.emit(ef)), !0
      }
      make(ff, tf, If) {
        if (If - this.failedFrame < this.retryFrames && If >= this.failedFrame) return null;
        const Lf = ff.createParticles(function(ff, tf) {
          var If;
          const [
            [Lf, nf, Ef],
            [af, df, sf]
          ] = ff.colours, [Df, zf] = "number" === typeof ff.alpha ? [ff.alpha, ff.alpha] : ff.alpha;
          return {
            texture: null !== (If = ff.texture) && void 0 !== If ? If : ff.soft ? ef : "square_particle",
            capacity: tf,
            minLifeTime: ff.life[0] / bf,
            maxLifeTime: ff.life[1] / bf,
            minEmitPower: ff.power[0] * bf,
            maxEmitPower: ff.power[1] * bf,
            minSize: ff.size[0],
            maxSize: ff.size[1],
            emitRate: 0,
            gravity: [0, ff.lift * bf * bf, 0],
            dir1: [-ff.spread, 1, -ff.spread],
            dir2: [ff.spread, 1, ff.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Lf, nf, Ef, Df],
              maxColor: [af, df, sf, zf]
            }, {
              timeFraction: 1,
              minColor: [Lf, nf, Ef, 0],
              maxColor: [af, df, sf, 0]
            }],
            blendMode: ff.blendMode
          }
        }(this.style, this.capacity), {
          pos: tf,
          half: this.half
        });
        return Lf.isLive() ? (this.retryFrames = 0, this.particles = Lf, Lf) : (Lf.dispose(), this.failedFrame = If, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ff;
        null === (ff = this.particles) || void 0 === ff || ff.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43123: (ff, tf, If) => {
    If.d(tf, {
      c: () => of,
      f: () => uf,
      i: () => Df,
      m: () => Ef,
      o: () => Cf,
      r: () => af,
      s: () => zf
    });
    var bf = If(11937),
      ef = If(11847);
    const Lf = bf.k.map((ff => {
        const tf = (0, bf.g)(ff.source, ff.reach).map((ff => ef.i[ff].id)),
          If = "water" === ff.family;
        return Object.freeze({
          name: ff.kind,
          family: ff.family,
          reach: ff.reach,
          stepTicks: If ? 5 : 10,
          slopeDistance: If ? 4 : 2,
          sourceId: ef.i[ff.source].id,
          fallingId: ef.i[(0, bf.e)(ff.source)].id,
          flowingIds: Object.freeze(tf),
          makesSources: If,
          stillId: ef.i[ff.still].id
        })
      })),
      nf = new Map;
    for (const wf of Lf) nf.set(wf.sourceId, Object.freeze({
      kind: wf,
      state: "source",
      UD: 0
    })), nf.set(wf.fallingId, Object.freeze({
      kind: wf,
      state: "falling",
      UD: 0
    })), wf.flowingIds.forEach(((ff, tf) => {
      nf.set(ff, Object.freeze({
        kind: wf,
        state: "flowing",
        UD: tf + 1
      }))
    }));

    function Ef(ff) {
      return Lf.find((tf => tf.name === ff))
    }

    function af(ff) {
      return null === ff ? void 0 : nf.get(ff)
    }
    const df = new Uint8Array(65536);
    for (const [wf, Uf] of nf) df[wf] = "source" === Uf.state ? 1 : 2;
    const sf = new Map;
    for (const wf of Lf) sf.set(wf.stillId, wf.family);

    function Df(ff) {
      var tf, If;
      return null !== (tf = null === (If = af(ff)) || void 0 === If ? void 0 : If.kind.family) && void 0 !== tf ? tf : zf(ff)
    }

    function zf(ff) {
      var tf;
      return null === ff ? null : null !== (tf = sf.get(ff)) && void 0 !== tf ? tf : null
    }
    ef.i.Obsidian.id, ef.i["Messy Stone"].id;

    function uf(ff) {
      return Lf.filter((tf => tf.family === ff)).flatMap((ff => [ff.stillId, ff.sourceId, ff.fallingId, ...ff.flowingIds]))
    }
    const Xf = 64,
      of = 15;

    function Cf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let ff = 0;
        for (const tf of Lf) ff = Math.max(ff, tf.stillId, tf.sourceId, tf.fallingId, ...tf.flowingIds);
        return ff
      }() + 1;
      const tf = new Uint8Array(ff);
      for (const bf of Lf) {
        const ef = ("water" === bf.family ? 1 : 2) << 4;
        for (const If of [bf.stillId, bf.sourceId]) If < ff && (tf[If] = ef);
        for (const Lf of [bf.fallingId, ...bf.flowingIds]) Lf < ff && (tf[Lf] = ef | Xf | ("flowing" !== (If = nf.get(Lf)).state ? 0 : 2 + Math.round(12 * If.UD / If.kind.reach)))
      }
      var If;
      return tf
    }
  },
  7019: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      d: () => bf,
      f: () => Lf,
      h: () => af,
      i: () => nf
    });
    const bf = ["sine", "triangle", "square", "sawtooth"],
      ef = 55,
      Lf = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function nf(ff) {
      return "string" !== typeof ff ? ff : Object.hasOwn(Lf, ff) ? Lf[ff] : null
    }

    function Ef(ff, tf, If) {
      return Math.min(If, Math.max(tf, ff))
    }

    function af(ff) {
      const tf = Ef(ff.durationMs, 10, 500),
        If = Ef(ff.attackMs, 0, tf),
        {
          intonation: ef
        } = ff;
      return {
        waveform: bf.includes(ff.waveform) ? ff.waveform : "sine",
        pitchHz: Ef(ff.pitchHz, 20, 4e3),
        glideSemitones: Ef(ff.glideSemitones, -24, 24),
        durationMs: tf,
        attackMs: If,
        releaseMs: Ef(ff.releaseMs, 0, tf - If),
        lowpassHz: null === ff.lowpassHz ? null : Ef(ff.lowpassHz, 20, 2e4),
        volume: Ef(ff.volume, 0, 2),
        intonation: {
          variationSemitones: Ef(ef.variationSemitones, 0, 6),
          declineSemitones: Ef(ef.declineSemitones, 0, 12),
          questionRiseSemitones: Ef(ef.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Ef(ef.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Ef(ff.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);