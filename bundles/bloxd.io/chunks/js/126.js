export const id = 126;
export const ids = [126];
export const modules = {
  7058: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => cr,
      d: () => hr
    });
    var mr = or(7061),
      xr = or(412);
    const Vr = 120,
      Zr = 260,
      dr = 1.15,
      Rr = 1.2,
      gr = 2,
      Xr = 1.08,
      nr = .8,
      Sr = .95,
      Er = 8,
      Br = "[\"')\\]\u300d\u300f\uff09]*",
      Nr = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Br}$`),
      Ur = new RegExp(`[?\uff1f]${Br}$`),
      zr = new RegExp(`[!\uff01]${Br}$`),
      Dr = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      pr = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Kr = new RegExp(`[${pr}]`),
      Lr = new RegExp(`[${pr}]|[^${pr}]+`, "g"),
      lr = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Qr(rr) {
      let Wr = 2166136261;
      for (let or = 0; or < rr.length; or++) Wr ^= rr.charCodeAt(or), Wr = Math.imul(Wr, 16777619);
      return (Wr >>> 0) / 4294967295 * 2 - 1
    }

    function Fr(rr) {
      var Wr;
      if (Kr.test(rr)) return 1;
      const or = rr.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        mr = or.replace(/[^0-9]/g, "");
      if (mr.length > 0 && !/\p{L}/u.test(or)) return Math.min(mr.length, 4);
      const xr = null !== (Wr = or.match(lr)) && void 0 !== Wr ? Wr : [];
      if (0 === xr.length) {
        var Vr, Zr;
        const rr = null !== (Vr = null === (Zr = or.match(/\p{L}/gu)) || void 0 === Zr ? void 0 : Zr.length) && void 0 !== Vr ? Vr : 0;
        return 0 === rr ? 0 : Math.min(Math.max(1, Math.round(rr / 2.5)), Er)
      }
      const dr = or.replace(/[^\p{L}]/gu, ""),
        Rr = xr.length > 1 && "e" === xr.at(-1) && dr.endsWith("e") && !dr.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(rr.replace(/[^\p{L}]/gu, ""));
      return Math.min(xr.length - (Rr ? 1 : 0), Er)
    }

    function ar(rr) {
      return rr.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Cr(rr) {
      const Wr = rr.replace(/[^\p{L}]/gu, "");
      return Wr.length >= 2 && Wr === Wr.toUpperCase() && Wr !== Wr.toLowerCase()
    }

    function Ar(rr, Wr) {
      var or;
      const Er = Wr && (0, mr.m)(Wr),
        Br = null !== (or = null === Er || void 0 === Er ? void 0 : Er.syllableMs) && void 0 !== or ? or : mr.d,
        pr = function(rr) {
          const Wr = [];
          for (const mr of (0, xr._b)(rr))
            if ("string" === typeof mr)
              for (const rr of mr.split(/(\s+)/)) {
                if ("" === rr) continue;
                if (/^\s+$/.test(rr)) {
                  Wr.push({
                    kind: "space",
                    text: rr
                  });
                  continue
                }
                if (!Kr.test(rr)) {
                  Wr.push({
                    kind: "word",
                    text: rr,
                    delayMs: 0
                  });
                  continue
                }
                let mr = !0;
                for (const xr of null !== (or = rr.match(Lr)) && void 0 !== or ? or : []) {
                  var or;
                  const rr = Wr.at(-1);
                  mr || "word" !== (null === rr || void 0 === rr ? void 0 : rr.kind) || Kr.test(xr) || /[\p{L}\p{N}]/u.test(xr) ? (mr || Wr.push({
                    kind: "space",
                    text: "\u200b"
                  }), Wr.push({
                    kind: "word",
                    text: xr,
                    delayMs: 0
                  }), mr = !1) : rr.text += xr
                }
              } else Wr.push({
                kind: "icon",
                text: mr.icon,
                delayMs: 0
              });
          return Wr
        }(rr),
        lr = [];
      let Ar = [];
      for (const mr of pr) "space" !== mr.kind && (Ar.push(mr), Nr.test(mr.text) && (lr.push(Ar), Ar = []));
      lr.push(Ar);
      const fr = [];
      let wr = 0;
      for (const mr of lr) {
        var Or, kr;
        const rr = null !== (Or = null === (kr = mr.at(-1)) || void 0 === kr ? void 0 : kr.text) && void 0 !== Or ? Or : "",
          Wr = Ur.test(rr),
          or = zr.test(rr),
          xr = mr.map((rr => "word" === rr.kind ? Fr(rr.text) : 1)),
          pr = xr.findLastIndex((rr => rr > 0));
        for (const [Ur, zr] of mr.entries()) {
          const rr = "word" === zr.kind,
            mr = xr[Ur];
          zr.delayMs = wr;
          for (let xr = 0; Er && xr < mr; xr++) {
            const {
              intonation: Vr
            } = Er;
            let Zr = pr > 0 ? -Vr.declineSemitones * (Ur / pr) : 0;
            Zr += Qr(`${ar(zr.text)}|${xr}`) * Vr.variationSemitones;
            const Nr = Math.min(1, Vr.variationSemitones);
            let Dr = Er.glideSemitones,
              Kr = 1;
            or && (Zr += Vr.exclaimLiftSemitones, Kr *= dr), Wr && Ur === pr && (Zr += Vr.questionRiseSemitones * (mr > 1 ? .5 + .5 * xr / (mr - 1) : 1), xr === mr - 1 && (Dr = Math.abs(Dr) + Vr.questionRiseSemitones / 2)), rr && Cr(zr.text) && (Zr += gr * Nr, Kr *= Rr), mr > 1 && 0 === xr && (Zr += nr * Nr, Kr *= Xr), fr.push({
              atMs: wr + xr * Br,
              semitones: Zr,
              glideSemitones: Dr,
              durationMs: xr < mr - 1 ? Math.min(Er.durationMs, Br * Sr) : Er.durationMs,
              level: Kr
            })
          }
          wr += mr * Br + (Nr.test(zr.text) ? Zr : Dr.test(zr.text) ? Vr : 0)
        }
      }
      return {
        pieces: pr.map((rr => "space" === rr.kind ? rr : "icon" === rr.kind ? {
          kind: "icon",
          icon: rr.text,
          delayMs: rr.delayMs
        } : {
          kind: "word",
          text: rr.text,
          delayMs: rr.delayMs
        })),
        blips: fr
      }
    }
    var fr = or(1329),
      wr = or(1383),
      Or = or(2330);

    function kr(rr) {
      if ("string" === typeof rr) return rr;
      const Wr = wr.h.get().getCurrentLanguageCode();
      return (0, fr.p)(Wr, rr.translationKey, (0, fr.n)(rr.params, Or.c.shown))
    }

    function hr(rr) {
      const Wr = void 0 === rr.voice ? null : (0, mr.p)(rr.voice),
        or = Wr && (0, mr.m)(Wr);
      return {
        plan: Ar(kr(rr.line), or),
        synth: or
      }
    }

    function cr(rr) {
      const Wr = [];
      let or = [];
      for (const [xr, Vr] of rr.entries()) {
        var mr;
        "space" === Vr.kind && (" " !== Vr.text || "icon" !== (null === (mr = rr[xr + 1]) || void 0 === mr ? void 0 : mr.kind)) ? (or.length > 0 && Wr.push(or), Wr.push([Vr]), or = []) : or.push(Vr)
      }
      return or.length > 0 && Wr.push(or), Wr
    }
  },
  63893: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => qr
    });
    var mr = or(899),
      xr = or(103),
      Vr = or(3673),
      Zr = or(43118),
      dr = or(63884),
      Rr = or(860),
      gr = or(40094),
      Xr = or(25);
    const nr = [.5, .75],
      Sr = [.9, 1.1],
      Er = Rr.c.QE * Rr.c.playerEyeToHeightRatio;
    class Br {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ur;
        this.localPlayerId = rr, this.ambientLoops = Wr, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          KV: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var rr, Wr;
          null === (rr = this.loops[0]) || void 0 === rr || rr.setRelativeVolume(this.levels[0]), null === (Wr = this.loops[1]) || void 0 === Wr || Wr.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(rr, Wr, or) {
        pr(this.ear, rr[0], rr[1] + Er, rr[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Wr, .001)), this.upStretch = Math.max(1, 9 / Math.max(or + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(rr, Wr, or, mr) {
        if (!this.loopsOn) return;
        const xr = this.earSq(rr + .5, Wr + 1, or + .5);
        xr < this.nearestSq && (this.nearestSq = xr, pr(this.nearest, rr + .5, Wr + 1, or + .5), pr(this.nearestCell, rr, Wr, or), this.nearestId = mr)
      }
      endSweep(rr, Wr, or) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && zr(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < zr(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), Dr(this.secondCell, this.firstCell), this.secondId = this.firstId, Dr(this.second, this.placed[1])), this.place(rr, 0, this.nearest), Dr(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(rr, Wr, or) ? this.place(rr, 1, this.second) : this.stopLoop(1))
      }
      pop(rr, Wr) {
        var or;
        if (zr(Wr[0], Wr[1], Wr[2], this.ear) > 36) return;
        const mr = (0, gr.f)("lavaPop");
        mr && (Dr(this.popAt, Wr), null === (or = rr.playSound(this.localPlayerId, mr, Kr(nr), Kr(Sr), this.popSettings)) || void 0 === or || or.setPannerAttr(Nr))
      }
      loopAt(rr) {
        return this.loops[rr] ? this.placed[rr] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Xr.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Xr.l.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(rr, Wr, or) {
        let {
          xs: mr,
          ys: xr,
          zs: Vr,
          blockIds: Zr
        } = Wr, dr = -1, Rr = 81;
        for (let Nr = 0; Nr < or; Nr++) {
          const rr = mr[Nr] + .5,
            Wr = xr[Nr] + 1,
            or = Vr[Nr] + .5;
          if (zr(rr, Wr, or, this.nearest) < 25) continue;
          const Zr = this.earSq(rr, Wr, or);
          Zr < Rr && (Rr = Zr, dr = Nr)
        }
        const [gr, Xr, nr] = this.secondCell, [Sr, Er, Br] = this.second;
        return !!(this.loops[1] && rr.getBlockId(gr, Xr, nr) === this.secondId && 0 === rr.getBlockId(gr, Xr + 1, nr) && zr(Sr, Er, Br, this.nearest) >= 25 && Math.sqrt(this.earSq(Sr, Er, Br)) < Math.min(9, Math.sqrt(Rr) + 2)) || !(dr < 0) && (pr(this.secondCell, mr[dr], xr[dr], Vr[dr]), this.secondId = Zr[dr], pr(this.second, mr[dr] + .5, xr[dr] + 1, Vr[dr] + .5), !0)
      }
      place(rr, Wr, or) {
        const mr = Math.sqrt(this.earSq(or[0], or[1], or[2])),
          xr = Math.max(0, Math.min(1, (9 - mr) / 5)),
          Vr = Math.sqrt(zr(or[0], or[1] + Er, or[2], this.ear)),
          Zr = .6 * xr * Math.min(1, 4 / Vr);
        Dr(this.placed[Wr], or);
        const dr = this.loops[Wr];
        dr ? Math.abs(Zr - this.levels[Wr]) > .002 && (this.levels[Wr] = Zr, dr.setRelativeVolume(Zr)) : (this.levels[Wr] = Zr, this.loops[Wr] = rr.playSound(this.localPlayerId, "lavaNear", Zr, 1, void 0, !0), this.volumeWatch ??= Xr.l.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= Xr.l.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(rr, Wr, or) {
        const mr = Wr - this.ear[1];
        return (rr - this.ear[0]) ** 2 + (mr * (mr > 0 ? this.upStretch : this.downStretch)) ** 2 + (or - this.ear[2]) ** 2
      }
      stopLoop(rr) {
        var Wr;
        null === (Wr = this.loops[rr]) || void 0 === Wr || Wr.stop(), this.loops[rr] = null
      }
    }
    const Nr = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Ur() {
      return !0
    }

    function zr(rr, Wr, or, mr) {
      return (rr - mr[0]) ** 2 + (Wr - mr[1]) ** 2 + (or - mr[2]) ** 2
    }

    function Dr(rr, Wr) {
      rr[0] = Wr[0], rr[1] = Wr[1], rr[2] = Wr[2]
    }

    function pr(rr, Wr, or, mr) {
      rr[0] = Wr, rr[1] = or, rr[2] = mr
    }

    function Kr(rr) {
      let [Wr, or] = rr;
      return Wr + Math.random() * (or - Wr)
    }
    const Lr = 17,
      lr = Math.ceil(4.25),
      Qr = 64,
      Fr = 6 - .3 * Math.SQRT2,
      ar = {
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
        blendMode: Vr.e.Add,
        soft: !1
      },
      Cr = {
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
        blendMode: Vr.e.Add,
        soft: !1
      },
      Ar = {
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
        blendMode: Vr.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      fr = {
        ...Ar,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      wr = [.45, 0, .45],
      Or = [.04, 0, .04],
      kr = [.08, 0, .08],
      hr = [.35, 0, .35];

    function cr(rr, Wr) {
      return Math.ceil((Wr * rr.life[1] + 1) * rr.count)
    }
    const br = cr(ar, 4),
      Gr = cr(Cr, .5),
      tr = cr(Ar, .5),
      er = cr(fr, .6);

    function Ir(rr, Wr, or, mr, xr, Vr, Zr) {
      rr.xs[Wr] = or, rr.ys[Wr] = mr, rr.zs[Wr] = xr, rr.blockIds[Wr] = Vr, rr.surfaceYs[Wr] = Zr
    }

    function vr() {
      return {
        xs: new Int32Array(Qr),
        ys: new Int32Array(Qr),
        zs: new Int32Array(Qr),
        blockIds: new Uint16Array(Qr),
        surfaceYs: new Float32Array(Qr)
      }
    }
    class Mr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = rr, this.sounds = Wr, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Zr.m)(), this.embers = new dr.f(ar, br, wr), this.pops = new dr.f(Cr, Gr, Or), this.popSmoke = new dr.f(Ar, tr, kr), this.smoke = new dr.f(fr, er, hr), this.live = vr(), this.count = 0, this.next = vr(), this.seen = 0, this.nearLive = vr(), this.nearCount = 0, this.nearNext = vr(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(lr * Lr), this.heights = new Int32Array(lr * Lr), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const or of (0, Zr.f)("lava")) this.lava[or] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(rr, Wr) {
        this.frame++;
        const or = rr.particlesEnabled();
        if (or || this.sounds) {
          if (this.band < 4) this.sweepBand(rr);
          else {
            const Wr = performance.now();
            if (Wr - this.lastSweepMs >= 500) {
              const or = rr.getPositionView(this.localPlayerId);
              if (!or) return void this.reset();
              this.lastSweepMs = Wr, this.startSweep(or), this.sweepBand(rr)
            }
          }
          this.emit(rr, Math.min(Wr, 250) / 1e3, or)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var rr;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (rr = this.sounds) || void 0 === rr || rr.stop()
      }
      startSweep(rr) {
        var Wr;
        this.x0 = Math.floor(rr[0]) - 8, this.y0 = Math.floor(rr[1]) - 5, this.z0 = Math.floor(rr[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = rr[0], this.ear[1] = rr[1] + Er, this.ear[2] = rr[2], this.feetY = rr[1], this.band = 0, null === (Wr = this.sounds) || void 0 === Wr || Wr.beginSweep(rr, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(rr) {
        const {
          ids: Wr,
          heights: or,
          next: mr,
          nearNext: xr,
          ear: Vr,
          x0: dr,
          y0: Rr
        } = this, gr = this.z0 + this.band * lr, Xr = Math.min(gr + lr, this.z0 + Lr), nr = (Xr - gr) * Lr;
        rr.readColumnTops(dr, gr, dr + Lr, Xr, Rr, Rr + 5 + 3 + 1, this.lava, Wr, or);
        const Sr = rr.drawsLoweredFluidTops();
        for (let Nr = 0; Nr < nr; Nr++) {
          var Er;
          const Rr = Wr[Nr];
          if (0 === Rr) continue;
          const Xr = dr + Nr % Lr,
            nr = or[Nr],
            Br = gr + Math.floor(Nr / Lr);
          if (!rr.isBlockInLoadedChunk(Xr, nr + 1, Br) || 0 !== rr.getBlockId(Xr, nr + 1, Br)) continue;
          null === (Er = this.sounds) || void 0 === Er || Er.offer(Xr, nr, Br, Rr), this.seen++;
          const Ur = this.seen <= Qr ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            zr = nr + 1 - (Sr ? (this.fluidColumn[Rr] & Zr.c) / 16 : 0);
          Ur < Qr && Ir(mr, Ur, Xr, nr, Br, Rr, zr);
          const Dr = Xr + .5 - Vr[0],
            pr = Br + .5 - Vr[2],
            Kr = Math.max(Math.abs(zr - Vr[1]), Math.abs(zr - this.feetY));
          if (Dr * Dr + Kr * Kr + pr * pr <= Fr * Fr) {
            this.nearSeen++;
            const rr = this.nearSeen <= Qr ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            rr < Qr && Ir(xr, rr, Xr, nr, Br, Rr, zr)
          }
        }
        var Br;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, Qr), this.next = this.live, this.live = mr, this.nearCount = Math.min(this.nearSeen, Qr), this.nearNext = this.nearLive, this.nearLive = xr, null === (Br = this.sounds) || void 0 === Br || Br.endSweep(rr, mr, this.count))
      }
      emit(rr, Wr, or) {
        const mr = this.count;
        if (0 === mr) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var xr;
        (this.emberBudget = Jr(this.emberBudget, mr, 3, 4, Wr), this.popBudget = Jr(this.popBudget, this.nearCount, 14, .5, Wr), this.smokeBudget = Jr(this.smokeBudget, mr, 6, .6, Wr), or && this.emberBudget >= 1 && this.pickCell(rr, this.live, mr, 0) && this.embers.emit(rr, this.centre, this.frame) && this.emberBudget--, or && this.smokeBudget >= 1 && this.pickCell(rr, this.live, mr, 0) && this.smoke.emit(rr, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(rr, this.nearLive, this.nearCount, .3) && (!or || this.pops.emit(rr, this.centre, this.frame))) && (or && this.popSmoke.emit(rr, this.centre, this.frame), null === (xr = this.sounds) || void 0 === xr || xr.pop(rr, this.centre), this.popBudget--)
      }
      pickCell(rr, Wr, or, mr) {
        const xr = Math.floor(Math.random() * or),
          Vr = Wr.xs[xr],
          Zr = Wr.ys[xr],
          dr = Wr.zs[xr];
        if (rr.getBlockId(Vr, Zr, dr) !== Wr.blockIds[xr] || 0 !== rr.getBlockId(Vr, Zr + 1, dr)) return !1;
        const Rr = this.centre;
        return Rr[0] = Vr + .5 + mr * (2 * Math.random() - 1), Rr[1] = Wr.surfaceYs[xr], Rr[2] = dr + .5 + mr * (2 * Math.random() - 1), !0
      }
    }

    function Jr(rr, Wr, or, mr, xr) {
      return Math.min(rr + Math.min(Wr / or, mr) * xr, 2)
    }

    function qr(rr, Wr) {
      let or;
      const Vr = new Mr(rr, new Br(rr, Wr));
      return {
        onCreate(rr) {
          or = rr,
            function() {
              return "undefined" !== typeof window && (rr = (0, xr.isMobile)(), Wr = (0, mr.c)(), rr && null !== Wr && Hr.has(Wr));
              var rr, Wr
            }() && Vr.drawNoParticles()
        },
        onAfterRender(rr) {
          Vr.onAfterRender(or, rr)
        },
        onClose() {
          Vr.dispose()
        }
      }
    }
    const Hr = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  63884: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      f: () => Vr
    });
    const mr = 1 / .6,
      xr = {
        kind: "smokePuff"
      };
    class Vr {
      constructor(rr, Wr, or) {
        this.style = rr, this.capacity = Wr, this.half = or, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(rr, Wr, or) {
        var mr;
        let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (or === this.lastFrame) return !1;
        if (this.lastFrame = or, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Vr = null !== (mr = this.particles) && void 0 !== mr ? mr : this.make(rr, Wr, or);
        return Vr && (Vr.moveTo(Wr, this.half), Vr.emit(xr)), !0
      }
      make(rr, Wr, or) {
        if (or - this.failedFrame < this.retryFrames && or >= this.failedFrame) return null;
        const Vr = rr.createParticles(function(rr, Wr) {
          var or;
          const [
            [Vr, Zr, dr],
            [Rr, gr, Xr]
          ] = rr.colours, [nr, Sr] = "number" === typeof rr.alpha ? [rr.alpha, rr.alpha] : rr.alpha;
          return {
            texture: null !== (or = rr.texture) && void 0 !== or ? or : rr.soft ? xr : "square_particle",
            capacity: Wr,
            minLifeTime: rr.life[0] / mr,
            maxLifeTime: rr.life[1] / mr,
            minEmitPower: rr.power[0] * mr,
            maxEmitPower: rr.power[1] * mr,
            minSize: rr.size[0],
            maxSize: rr.size[1],
            emitRate: 0,
            gravity: [0, rr.lift * mr * mr, 0],
            dir1: [-rr.spread, 1, -rr.spread],
            dir2: [rr.spread, 1, rr.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Vr, Zr, dr, nr],
              maxColor: [Rr, gr, Xr, Sr]
            }, {
              timeFraction: 1,
              minColor: [Vr, Zr, dr, 0],
              maxColor: [Rr, gr, Xr, 0]
            }],
            blendMode: rr.blendMode
          }
        }(this.style, this.capacity), {
          pos: Wr,
          half: this.half
        });
        return Vr.isLive() ? (this.retryFrames = 0, this.particles = Vr, Vr) : (Vr.dispose(), this.failedFrame = or, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43118: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Nr,
      f: () => Er,
      i: () => nr,
      j: () => dr,
      m: () => Ur,
      n: () => Rr,
      p: () => Sr
    });
    var mr = or(11946),
      xr = or(11845);
    const Vr = mr.m.map((rr => {
        const Wr = (0, mr.g)(rr.source, rr.reach).map((rr => xr.g[rr].id)),
          or = "water" === rr.family;
        return Object.freeze({
          name: rr.kind,
          family: rr.family,
          reach: rr.reach,
          stepTicks: or ? 5 : 10,
          slopeDistance: or ? 4 : 2,
          sourceId: xr.g[rr.source].id,
          fallingId: xr.g[(0, mr.e)(rr.source)].id,
          flowingIds: Object.freeze(Wr),
          makesSources: or,
          stillId: xr.g[rr.still].id
        })
      })),
      Zr = new Map;
    for (const zr of Vr) Zr.set(zr.sourceId, Object.freeze({
      kind: zr,
      state: "source",
      QS: 0
    })), Zr.set(zr.fallingId, Object.freeze({
      kind: zr,
      state: "falling",
      QS: 0
    })), zr.flowingIds.forEach(((rr, Wr) => {
      Zr.set(rr, Object.freeze({
        kind: zr,
        state: "flowing",
        QS: Wr + 1
      }))
    }));

    function dr(rr) {
      return Vr.find((Wr => Wr.name === rr))
    }

    function Rr(rr) {
      return null === rr ? void 0 : Zr.get(rr)
    }
    const gr = new Uint8Array(65536);
    for (const [zr, Dr] of Zr) gr[zr] = "source" === Dr.state ? 1 : 2;
    const Xr = new Map;
    for (const zr of Vr) Xr.set(zr.stillId, zr.family);

    function nr(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = Rr(rr)) || void 0 === or ? void 0 : or.kind.family) && void 0 !== Wr ? Wr : Sr(rr)
    }

    function Sr(rr) {
      var Wr;
      return null === rr ? null : null !== (Wr = Xr.get(rr)) && void 0 !== Wr ? Wr : null
    }
    xr.g.Obsidian.id, xr.g["Messy Stone"].id;

    function Er(rr) {
      return Vr.filter((Wr => Wr.family === rr)).flatMap((rr => [rr.stillId, rr.sourceId, rr.fallingId, ...rr.flowingIds]))
    }
    const Br = 64,
      Nr = 15;

    function Ur() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let rr = 0;
        for (const Wr of Vr) rr = Math.max(rr, Wr.stillId, Wr.sourceId, Wr.fallingId, ...Wr.flowingIds);
        return rr
      }() + 1;
      const Wr = new Uint8Array(rr);
      for (const mr of Vr) {
        const xr = ("water" === mr.family ? 1 : 2) << 4;
        for (const or of [mr.stillId, mr.sourceId]) or < rr && (Wr[or] = xr);
        for (const Vr of [mr.fallingId, ...mr.flowingIds]) Vr < rr && (Wr[Vr] = xr | Br | ("flowing" !== (or = Zr.get(Vr)).state ? 0 : 2 + Math.round(12 * or.QS / or.kind.reach)))
      }
      var or;
      return Wr
    }
  },
  7061: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => mr,
      k: () => Vr,
      m: () => Rr,
      p: () => Zr
    });
    const mr = ["sine", "triangle", "square", "sawtooth"],
      xr = 55,
      Vr = {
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

    function Zr(rr) {
      return "string" !== typeof rr ? rr : Object.hasOwn(Vr, rr) ? Vr[rr] : null
    }

    function dr(rr, Wr, or) {
      return Math.min(or, Math.max(Wr, rr))
    }

    function Rr(rr) {
      const Wr = dr(rr.durationMs, 10, 500),
        or = dr(rr.attackMs, 0, Wr),
        {
          intonation: xr
        } = rr;
      return {
        waveform: mr.includes(rr.waveform) ? rr.waveform : "sine",
        pitchHz: dr(rr.pitchHz, 20, 4e3),
        glideSemitones: dr(rr.glideSemitones, -24, 24),
        durationMs: Wr,
        attackMs: or,
        releaseMs: dr(rr.releaseMs, 0, Wr - or),
        lowpassHz: null === rr.lowpassHz ? null : dr(rr.lowpassHz, 20, 2e4),
        volume: dr(rr.volume, 0, 2),
        intonation: {
          variationSemitones: dr(xr.variationSemitones, 0, 6),
          declineSemitones: dr(xr.declineSemitones, 0, 12),
          questionRiseSemitones: dr(xr.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: dr(xr.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: dr(rr.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);