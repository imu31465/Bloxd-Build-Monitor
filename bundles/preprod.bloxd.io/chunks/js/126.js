export const id = 126;
export const ids = [126];
export const modules = {
  7290: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => cT,
      e: () => iT
    });
    var dT = NT(7299),
      yT = NT(425);
    const rT = 120,
      xT = 260,
      YT = 1.15,
      GT = 1.2,
      oT = 2,
      VT = 1.08,
      hT = .8,
      mT = .95,
      WT = 8,
      BT = "[\"')\\]\u300d\u300f\uff09]*",
      FT = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${BT}$`),
      RT = new RegExp(`[?\uff1f]${BT}$`),
      ST = new RegExp(`[!\uff01]${BT}$`),
      AT = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      DT = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      MT = new RegExp(`[${DT}]`),
      uT = new RegExp(`[${DT}]|[^${DT}]+`, "g"),
      fT = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function kT(TT) {
      let wT = 2166136261;
      for (let NT = 0; NT < TT.length; NT++) wT ^= TT.charCodeAt(NT), wT = Math.imul(wT, 16777619);
      return (wT >>> 0) / 4294967295 * 2 - 1
    }

    function XT(TT) {
      var wT;
      if (MT.test(TT)) return 1;
      const NT = TT.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        dT = NT.replace(/[^0-9]/g, "");
      if (dT.length > 0 && !/\p{L}/u.test(NT)) return Math.min(dT.length, 4);
      const yT = null !== (wT = NT.match(fT)) && void 0 !== wT ? wT : [];
      if (0 === yT.length) {
        var rT, xT;
        const TT = null !== (rT = null === (xT = NT.match(/\p{L}/gu)) || void 0 === xT ? void 0 : xT.length) && void 0 !== rT ? rT : 0;
        return 0 === TT ? 0 : Math.min(Math.max(1, Math.round(TT / 2.5)), WT)
      }
      const YT = NT.replace(/[^\p{L}]/gu, ""),
        GT = yT.length > 1 && "e" === yT.at(-1) && YT.endsWith("e") && !YT.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(TT.replace(/[^\p{L}]/gu, ""));
      return Math.min(yT.length - (GT ? 1 : 0), WT)
    }

    function UT(TT) {
      return TT.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function lT(TT) {
      const wT = TT.replace(/[^\p{L}]/gu, "");
      return wT.length >= 2 && wT === wT.toUpperCase() && wT !== wT.toLowerCase()
    }

    function bT(TT, wT) {
      var NT;
      const WT = wT && (0, dT.j)(wT),
        BT = null !== (NT = null === WT || void 0 === WT ? void 0 : WT.syllableMs) && void 0 !== NT ? NT : dT.b,
        DT = function(TT) {
          const wT = [];
          for (const dT of (0, yT.ec)(TT))
            if ("string" === typeof dT)
              for (const TT of dT.split(/(\s+)/)) {
                if ("" === TT) continue;
                if (/^\s+$/.test(TT)) {
                  wT.push({
                    kind: "space",
                    text: TT
                  });
                  continue
                }
                if (!MT.test(TT)) {
                  wT.push({
                    kind: "word",
                    text: TT,
                    delayMs: 0
                  });
                  continue
                }
                let dT = !0;
                for (const yT of null !== (NT = TT.match(uT)) && void 0 !== NT ? NT : []) {
                  var NT;
                  const TT = wT.at(-1);
                  dT || "word" !== (null === TT || void 0 === TT ? void 0 : TT.kind) || MT.test(yT) || /[\p{L}\p{N}]/u.test(yT) ? (dT || wT.push({
                    kind: "space",
                    text: "\u200b"
                  }), wT.push({
                    kind: "word",
                    text: yT,
                    delayMs: 0
                  }), dT = !1) : TT.text += yT
                }
              } else wT.push({
                kind: "icon",
                text: dT.icon,
                delayMs: 0
              });
          return wT
        }(TT),
        fT = [];
      let bT = [];
      for (const dT of DT) "space" !== dT.kind && (bT.push(dT), FT.test(dT.text) && (fT.push(bT), bT = []));
      fT.push(bT);
      const gT = [];
      let eT = 0;
      for (const dT of fT) {
        var LT, ET;
        const TT = null !== (LT = null === (ET = dT.at(-1)) || void 0 === ET ? void 0 : ET.text) && void 0 !== LT ? LT : "",
          wT = RT.test(TT),
          NT = ST.test(TT),
          yT = dT.map((TT => "word" === TT.kind ? XT(TT.text) : 1)),
          DT = yT.findLastIndex((TT => TT > 0));
        for (const [RT, ST] of dT.entries()) {
          const TT = "word" === ST.kind,
            dT = yT[RT];
          ST.delayMs = eT;
          for (let yT = 0; WT && yT < dT; yT++) {
            const {
              intonation: rT
            } = WT;
            let xT = DT > 0 ? -rT.declineSemitones * (RT / DT) : 0;
            xT += kT(`${UT(ST.text)}|${yT}`) * rT.variationSemitones;
            const FT = Math.min(1, rT.variationSemitones);
            let AT = WT.glideSemitones,
              MT = 1;
            NT && (xT += rT.exclaimLiftSemitones, MT *= YT), wT && RT === DT && (xT += rT.questionRiseSemitones * (dT > 1 ? .5 + .5 * yT / (dT - 1) : 1), yT === dT - 1 && (AT = Math.abs(AT) + rT.questionRiseSemitones / 2)), TT && lT(ST.text) && (xT += oT * FT, MT *= GT), dT > 1 && 0 === yT && (xT += hT * FT, MT *= VT), gT.push({
              atMs: eT + yT * BT,
              semitones: xT,
              glideSemitones: AT,
              durationMs: yT < dT - 1 ? Math.min(WT.durationMs, BT * mT) : WT.durationMs,
              level: MT
            })
          }
          eT += dT * BT + (FT.test(ST.text) ? xT : AT.test(ST.text) ? rT : 0)
        }
      }
      return {
        pieces: DT.map((TT => "space" === TT.kind ? TT : "icon" === TT.kind ? {
          kind: "icon",
          icon: TT.text,
          delayMs: TT.delayMs
        } : {
          kind: "word",
          text: TT.text,
          delayMs: TT.delayMs
        })),
        blips: gT
      }
    }
    var gT = NT(1414),
      eT = NT(1475),
      LT = NT(2499);

    function ET(TT) {
      if ("string" === typeof TT) return TT;
      const wT = eT.f.get().getCurrentLanguageCode();
      return (0, gT.u)(wT, TT.translationKey, (0, gT.s)(TT.params, LT.c.shown))
    }

    function iT(TT) {
      const wT = void 0 === TT.voice ? null : (0, dT.n)(TT.voice),
        NT = wT && (0, dT.j)(wT);
      return {
        plan: bT(ET(TT.line), NT),
        synth: NT
      }
    }

    function cT(TT) {
      const wT = [];
      let NT = [];
      for (const [yT, rT] of TT.entries()) {
        var dT;
        "space" === rT.kind && (" " !== rT.text || "icon" !== (null === (dT = TT[yT + 1]) || void 0 === dT ? void 0 : dT.kind)) ? (NT.length > 0 && wT.push(NT), wT.push([rT]), NT = []) : NT.push(rT)
      }
      return NT.length > 0 && wT.push(NT), wT
    }
  },
  64092: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xw
    });
    var dT = NT(918),
      yT = NT(120),
      rT = NT(3777),
      xT = NT(43044),
      YT = NT(64083),
      GT = NT(12068),
      oT = NT(43061);
    const VT = 16,
      hT = Math.sqrt(16 / 24),
      mT = .05,
      WT = {
        colours: [
          [255, 130, 35],
          [255, 95, 20]
        ],
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: rT.g.Add,
        soft: !1,
        hold: .95
      },
      BT = {
        ...WT,
        life: [hT, hT],
        lift: -24,
        hold: .7
      };

    function FT(TT) {
      return Math.sqrt(2 * (TT / 4 - mT) / 24)
    }

    function RT(TT) {
      const wT = GT.i[TT];
      return 0 !== TT && !wT.model && !wT.Rm && !wT.transTex
    }
    const ST = {
        ...WT,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      AT = [0, 0, 0];
    var DT = function(TT) {
      return TT[TT.Free = 0] = "Free", TT[TT.Hanging = 1] = "Hanging", TT[TT.Falling = 2] = "Falling", TT
    }(DT || {});

    function MT() {
      return {
        xs: new Int32Array(VT),
        ys: new Int32Array(VT),
        zs: new Int32Array(VT),
        ceilings: new Uint16Array(VT)
      }
    }
    class uT {
      constructor(TT, wT) {
        this.lava = TT, this.fluidColumn = wT, this.hang = new YT.e(WT, 4, AT), this.land = new YT.e(ST, 4, AT), this.falls = Array.from({
          length: 33
        }, ((TT, wT) => new YT.e(function(TT) {
          if (0 === TT) return BT;
          const wT = FT(TT) + .05;
          return {
            ...BT,
            life: [wT, wT],
            hold: .9
          }
        }(wT), 4, AT))), this.live = MT(), this.count = 0, this.next = MT(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: DT.Free,
          timer: 0,
          at: [0, 0, 0],
          drop: 0,
          speck: !1
        }))), this.active = 0, this.at = [0, 0, 0]
      }
      get spotCount() {
        return this.count
      }
      beginSweep() {
        this.seen = 0
      }
      consider(TT, wT, NT, dT) {
        let yT = NT;
        for (; yT > NT - 2 + 1 && this.lava[TT.getBlockId(wT, yT - 1, dT)];) yT--;
        const rT = yT - 1,
          xT = TT.getBlockId(wT, rT, dT);
        if (!(0, oT.f)(xT) || !this.dripsUnder(TT, wT, rT, dT)) return;
        this.seen++;
        const YT = this.seen <= VT ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (YT < VT) {
          const TT = this.next;
          TT.xs[YT] = wT, TT.ys[YT] = rT, TT.zs[YT] = dT, TT.ceilings[YT] = xT
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, VT);
        const TT = this.next;
        this.next = this.live, this.live = TT
      }
      update(TT, wT, NT) {
        this.active > 0 && this.step(TT, wT, NT), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * wT, 1), this.budget >= 1 && this.active < 4 && this.start(TT, NT) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const TT of this.drips) TT.phase = DT.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const TT of this.falls) TT.dispose()
      }
      dripsUnder(TT, wT, NT, dT) {
        return 0 === TT.getBlockId(wT, NT - 1, dT) && TT.isBlockInLoadedChunk(wT, NT - 1, dT)
      }
      start(TT, wT) {
        const NT = Math.floor(Math.random() * this.count),
          dT = this.live,
          yT = dT.xs[NT],
          rT = dT.ys[NT],
          YT = dT.zs[NT];
        if (TT.getBlockId(yT, rT, YT) !== dT.ceilings[NT] || !this.lava[TT.getBlockId(yT, rT + 1, YT)] || !this.dripsUnder(TT, yT, rT, YT)) return !1;
        const VT = this.drips.find((TT => TT.phase === DT.Free)),
          hT = VT.at;
        if (hT[0] = yT + .5 + .35 * (2 * Math.random() - 1), hT[1] = rT - mT, hT[2] = YT + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(TT, hT, wT)) return !1;
        VT.phase = DT.Hanging, VT.timer = 2, VT.drop = 0, VT.speck = !1;
        let WT = 0;
        for (let mT = rT - 2; mT > rT - 1 - 8; mT--) {
          const wT = TT.getBlockId(yT, mT, YT);
          if (0 !== wT) {
            if (GT.i[wT].Rm) {
              const NT = !RT(WT) && wT < this.fluidColumn.length && TT.drawsLoweredFluidTops() ? this.fluidColumn[wT] & xT.e : 0;
              VT.drop = Math.ceil((16 * (rT - mT - 1) + NT) / 4);
              break
            }
            if (TT.isSolidToPlayerBlockId(wT)) {
              VT.speck = (0, oT.f)(wT), VT.drop = 4 * (rT - mT - (VT.speck ? 1 : 0));
              break
            }
            WT = wT
          } else WT = wT
        }
        return this.active++, !0
      }
      step(TT, wT, NT) {
        for (const dT of this.drips) {
          if (dT.phase === DT.Free) continue;
          if (dT.timer -= wT, dT.timer > 0) continue;
          if (dT.phase === DT.Hanging) {
            this.falls[dT.drop].emit(TT, dT.at, NT) && (dT.phase = DT.Falling, dT.timer = dT.drop ? FT(dT.drop) + .05 : hT);
            continue
          }
          const yT = this.at;
          yT[0] = dT.at[0], yT[1] = dT.at[1] + mT - dT.drop / 4 + .03, yT[2] = dT.at[2], dT.speck && !this.land.emit(TT, yT, NT) || (dT.phase = DT.Free, this.active--)
        }
      }
    }
    var fT = NT(44066);
    class kT {
      constructor(TT, wT) {
        this.localPlayerId = TT, this.lava = wT, this.hold = new fT.b
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(TT, wT) {
        const NT = this.inLava(TT),
          dT = !NT && this.hold.isIn && TT.isAlive(this.localPlayerId) && this.bodyInLava(TT);
        return !!this.hold.update(NT, dT, wT) && (TT.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(TT) {
        this.hold.isIn && TT.setLavaMuffle(!1), this.hold.reset()
      }
      inLava(TT) {
        const wT = TT.getCameraPosition(),
          NT = Math.floor(wT[0]),
          dT = Math.floor(wT[1]),
          yT = Math.floor(wT[2]);
        return !!(Number.isFinite(NT) && Number.isFinite(dT) && Number.isFinite(yT)) && (0 !== this.lava[TT.getBlockId(NT, dT, yT)] && TT.isAlive(this.localPlayerId))
      }
      bodyInLava(TT) {
        const wT = TT.getPositionView(this.localPlayerId);
        if (!wT) return !1;
        const NT = Math.floor(wT[0]),
          dT = Math.floor(wT[1]),
          yT = Math.floor(wT[2]);
        return 0 !== this.lava[TT.getBlockId(NT, dT, yT)] || 0 !== this.lava[TT.getBlockId(NT, dT + 1, yT)]
      }
    }
    var XT = NT(884),
      UT = NT(12045),
      lT = NT(32);
    const bT = [.5, .75],
      gT = [.9, 1.1],
      eT = XT.e.FW * XT.e.playerEyeToHeightRatio;
    class LT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iT;
        this.localPlayerId = TT, this.ambientLoops = wT, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          vT: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var TT, wT;
          null === (TT = this.loops[0]) || void 0 === TT || TT.setRelativeVolume(this.levels[0]), null === (wT = this.loops[1]) || void 0 === wT || wT.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(TT, wT, NT) {
        jT(this.ear, TT[0], TT[1] + eT, TT[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - wT, .001)), this.upStretch = Math.max(1, 9 / Math.max(NT + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(TT, wT, NT, dT) {
        if (!this.loopsOn) return;
        const yT = this.earSq(TT + .5, wT + 1, NT + .5);
        yT < this.nearestSq && (this.nearestSq = yT, jT(this.nearest, TT + .5, wT + 1, NT + .5), jT(this.nearestCell, TT, wT, NT), this.nearestId = dT)
      }
      endSweep(TT, wT, NT, dT) {
        const yT = this.nearestSq < 81;
        this.loopsOn && (yT || dT) ? (yT || (jT(this.nearest, this.ear[0], this.ear[1] - eT, this.ear[2]), this.nearestId = -1), this.loops[1] && cT(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < cT(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), KT(this.secondCell, this.firstCell), this.secondId = this.firstId, KT(this.second, this.placed[1])), this.place(TT, 0, this.nearest, dT ? .6 : 0), KT(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(TT, wT, NT) ? this.place(TT, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(TT, wT) {
        var NT;
        if (cT(wT[0], wT[1], wT[2], this.ear) > 36) return;
        const dT = (0, UT.g)("lavaPop");
        dT && (KT(this.popAt, wT), null === (NT = TT.playSound(this.localPlayerId, dT, PT(bT), PT(gT), this.popSettings)) || void 0 === NT || NT.setPannerAttr(ET))
      }
      loopAt(TT) {
        return this.loops[TT] ? this.placed[TT] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (lT.h.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (lT.h.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(TT, wT, NT) {
        let {
          xs: dT,
          ys: yT,
          zs: rT,
          blockIds: xT
        } = wT, YT = -1, GT = 81;
        for (let FT = 0; FT < NT; FT++) {
          const TT = dT[FT] + .5,
            wT = yT[FT] + 1,
            NT = rT[FT] + .5;
          if (cT(TT, wT, NT, this.nearest) < 25) continue;
          const xT = this.earSq(TT, wT, NT);
          xT < GT && (GT = xT, YT = FT)
        }
        const [oT, VT, hT] = this.secondCell, [mT, WT, BT] = this.second;
        return !!(this.loops[1] && TT.getBlockId(oT, VT, hT) === this.secondId && 0 === TT.getBlockId(oT, VT + 1, hT) && cT(mT, WT, BT, this.nearest) >= 25 && Math.sqrt(this.earSq(mT, WT, BT)) < Math.min(9, Math.sqrt(GT) + 2)) || !(YT < 0) && (jT(this.secondCell, dT[YT], yT[YT], rT[YT]), this.secondId = xT[YT], jT(this.second, dT[YT] + .5, yT[YT] + 1, rT[YT] + .5), !0)
      }
      place(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const yT = Math.sqrt(this.earSq(NT[0], NT[1], NT[2])),
          rT = Math.max(0, Math.min(1, (9 - yT) / 5)),
          xT = Math.sqrt(cT(NT[0], NT[1] + eT, NT[2], this.ear)),
          YT = Math.max(dT, .6 * rT * Math.min(1, 4 / xT));
        KT(this.placed[wT], NT);
        const GT = this.loops[wT];
        GT ? Math.abs(YT - this.levels[wT]) > .002 && (this.levels[wT] = YT, GT.setRelativeVolume(YT)) : (this.levels[wT] = YT, this.loops[wT] = TT.playSound(this.localPlayerId, "lavaNear", YT, 1, void 0, !0), this.volumeWatch ??= lT.h.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= lT.h.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(TT, wT, NT) {
        const dT = wT - this.ear[1];
        return (TT - this.ear[0]) ** 2 + (dT * (dT > 0 ? this.upStretch : this.downStretch)) ** 2 + (NT - this.ear[2]) ** 2
      }
      stopLoop(TT) {
        var wT;
        null === (wT = this.loops[TT]) || void 0 === wT || wT.stop(), this.loops[TT] = null
      }
    }
    const ET = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function iT() {
      return !0
    }

    function cT(TT, wT, NT, dT) {
      return (TT - dT[0]) ** 2 + (wT - dT[1]) ** 2 + (NT - dT[2]) ** 2
    }

    function KT(TT, wT) {
      TT[0] = wT[0], TT[1] = wT[1], TT[2] = wT[2]
    }

    function jT(TT, wT, NT, dT) {
      TT[0] = wT, TT[1] = NT, TT[2] = dT
    }

    function PT(TT) {
      let [wT, NT] = TT;
      return wT + Math.random() * (NT - wT)
    }
    const qT = 17,
      zT = Math.ceil(4.25),
      sT = 64,
      aT = 6 - .3 * Math.SQRT2,
      pT = {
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
        blendMode: rT.g.Add,
        soft: !1
      },
      nT = {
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
        blendMode: rT.g.Add,
        soft: !1
      },
      vT = {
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
        blendMode: rT.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      JT = {
        ...vT,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      OT = [.45, 0, .45],
      CT = [.04, 0, .04],
      ZT = [.08, 0, .08],
      IT = [.35, 0, .35];

    function tT(TT, wT) {
      return Math.ceil((wT * TT.life[1] + 1) * TT.count)
    }
    const QT = tT(pT, 4),
      HT = tT(nT, .5),
      Tw = tT(vT, .5),
      ww = tT(JT, .6);

    function Nw(TT, wT, NT, dT, yT, rT, xT) {
      TT.xs[wT] = NT, TT.ys[wT] = dT, TT.zs[wT] = yT, TT.blockIds[wT] = rT, TT.surfaceYs[wT] = xT
    }

    function dw() {
      return {
        xs: new Int32Array(sT),
        ys: new Int32Array(sT),
        zs: new Int32Array(sT),
        blockIds: new Uint16Array(sT),
        surfaceYs: new Float32Array(sT)
      }
    }
    class yw {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = TT, this.sounds = wT, this.lava = new Uint8Array(65536), this.fluidColumn = (0, xT.p)(), this.embers = new YT.e(pT, QT, OT), this.pops = new YT.e(nT, HT, CT), this.popSmoke = new YT.e(vT, Tw, ZT), this.smoke = new YT.e(JT, ww, IT), this.drips = new uT(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = dw(), this.count = 0, this.next = dw(), this.seen = 0, this.nearLive = dw(), this.nearCount = 0, this.nearNext = dw(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(zT * qT), this.heights = new Int32Array(zT * qT), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const NT of (0, xT.i)("lava")) this.lava[NT] = 1;
        this.eye = wT ? new kT(TT, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(TT, wT) {
        this.frame++;
        const NT = TT.particlesEnabled();
        if (!NT && !this.sounds) return void this.reset(TT);
        const dT = this.eye;
        dT && (this.lavaNear || dT.busy) && dT.update(TT, performance.now()) && (this.lastSweepMs = -1 / 0);
        const yT = NT && this.drawsParticles;
        if (this.dripping && !yT && this.drips.reset(), this.dripping = yT, this.band < 4) this.sweepBand(TT);
        else {
          const wT = performance.now();
          if (wT - this.lastSweepMs >= 500) {
            const NT = TT.getPositionView(this.localPlayerId);
            if (!NT) return void this.reset(TT);
            this.lastSweepMs = wT, this.startSweep(NT), this.sweepBand(TT)
          }
        }
        const rT = Math.min(wT, 250) / 1e3;
        this.emit(TT, rT, NT), yT && this.drips.update(TT, rT, this.frame)
      }
      dispose(TT) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(TT)
      }
      reset(TT) {
        var wT, NT;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (wT = this.eye) || void 0 === wT || wT.reset(TT), null === (NT = this.sounds) || void 0 === NT || NT.stop()
      }
      startSweep(TT) {
        var wT;
        this.x0 = Math.floor(TT[0]) - 8, this.y0 = Math.floor(TT[1]) - 5, this.z0 = Math.floor(TT[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = TT[0], this.ear[1] = TT[1] + eT, this.ear[2] = TT[2], this.feetY = TT[1], this.band = 0, this.drips.beginSweep(), null === (wT = this.sounds) || void 0 === wT || wT.beginSweep(TT, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(TT) {
        const {
          ids: wT,
          heights: NT,
          next: dT,
          nearNext: yT,
          ear: rT,
          x0: YT,
          y0: GT
        } = this, oT = this.z0 + this.band * zT, VT = Math.min(oT + zT, this.z0 + qT), hT = (VT - oT) * qT;
        TT.readColumnTops(YT, oT, YT + qT, VT, GT, GT + 5 + 3 + 1, this.lava, wT, NT);
        const mT = TT.drawsLoweredFluidTops();
        for (let ST = 0; ST < hT; ST++) {
          var WT;
          const GT = wT[ST];
          if (0 === GT) continue;
          this.lavaSeen = !0;
          const VT = YT + ST % qT,
            hT = NT[ST],
            BT = oT + Math.floor(ST / qT);
          if (this.dripping && this.drips.consider(TT, VT, hT, BT), !TT.isBlockInLoadedChunk(VT, hT + 1, BT) || 0 !== TT.getBlockId(VT, hT + 1, BT)) continue;
          null === (WT = this.sounds) || void 0 === WT || WT.offer(VT, hT, BT, GT), this.seen++;
          const FT = this.seen <= sT ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            RT = hT + 1 - (mT ? (this.fluidColumn[GT] & xT.e) / 16 : 0);
          FT < sT && Nw(dT, FT, VT, hT, BT, GT, RT);
          const AT = VT + .5 - rT[0],
            DT = BT + .5 - rT[2],
            MT = Math.max(Math.abs(RT - rT[1]), Math.abs(RT - this.feetY));
          if (AT * AT + MT * MT + DT * DT <= aT * aT) {
            this.nearSeen++;
            const TT = this.nearSeen <= sT ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            TT < sT && Nw(yT, TT, VT, hT, BT, GT, RT)
          }
        }
        var BT, FT, RT;
        (this.band++, 4 === this.band) && (this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, sT), this.next = this.live, this.live = dT, this.nearCount = Math.min(this.nearSeen, sT), this.nearNext = this.nearLive, this.nearLive = yT, this.drips.endSweep(), null === (BT = this.sounds) || void 0 === BT || BT.endSweep(TT, dT, this.count, null !== (FT = null === (RT = this.eye) || void 0 === RT ? void 0 : RT.isInside) && void 0 !== FT && FT))
      }
      emit(TT, wT, NT) {
        const dT = this.count;
        if (0 === dT) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var yT;
        (this.emberBudget = rw(this.emberBudget, dT, 3, 4, wT), this.popBudget = rw(this.popBudget, this.nearCount, 14, .5, wT), this.smokeBudget = rw(this.smokeBudget, dT, 6, .6, wT), NT && this.emberBudget >= 1 && this.pickCell(TT, this.live, dT, 0) && this.embers.emit(TT, this.centre, this.frame) && this.emberBudget--, NT && this.smokeBudget >= 1 && this.pickCell(TT, this.live, dT, 0) && this.smoke.emit(TT, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(TT, this.nearLive, this.nearCount, .3) && (!NT || this.pops.emit(TT, this.centre, this.frame))) && (NT && this.popSmoke.emit(TT, this.centre, this.frame), null === (yT = this.sounds) || void 0 === yT || yT.pop(TT, this.centre), this.popBudget--)
      }
      pickCell(TT, wT, NT, dT) {
        const yT = Math.floor(Math.random() * NT),
          rT = wT.xs[yT],
          xT = wT.ys[yT],
          YT = wT.zs[yT];
        if (TT.getBlockId(rT, xT, YT) !== wT.blockIds[yT] || 0 !== TT.getBlockId(rT, xT + 1, YT)) return !1;
        const GT = this.centre;
        return GT[0] = rT + .5 + dT * (2 * Math.random() - 1), GT[1] = wT.surfaceYs[yT], GT[2] = YT + .5 + dT * (2 * Math.random() - 1), !0
      }
    }

    function rw(TT, wT, NT, dT, yT) {
      return Math.min(TT + Math.min(wT / NT, dT) * yT, 2)
    }

    function xw(TT, wT) {
      let NT;
      const rT = new yw(TT, new LT(TT, wT));
      return {
        onCreate(TT) {
          NT = TT,
            function() {
              return "undefined" !== typeof window && (TT = (0, yT.isMobile)(), wT = (0, dT.b)(), TT && null !== wT && Yw.has(wT));
              var TT, wT
            }() && rT.drawNoParticles()
        },
        onAfterRender(TT) {
          rT.onAfterRender(NT, TT)
        },
        onClose() {
          rT.dispose(NT)
        }
      }
    }
    const Yw = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  64083: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      e: () => rT
    });
    const dT = 1 / .6,
      yT = {
        kind: "smokePuff"
      };
    class rT {
      constructor(TT, wT, NT) {
        this.style = TT, this.capacity = wT, this.half = NT, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(TT, wT, NT) {
        var dT;
        let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (NT === this.lastFrame) return !1;
        if (this.lastFrame = NT, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const rT = null !== (dT = this.particles) && void 0 !== dT ? dT : this.make(TT, wT, NT);
        return rT && (rT.moveTo(wT, this.half), rT.emit(yT)), !0
      }
      make(TT, wT, NT) {
        if (NT - this.failedFrame < this.retryFrames && NT >= this.failedFrame) return null;
        const rT = TT.createParticles(function(TT, wT) {
          var NT;
          const [
            [rT, xT, YT],
            [GT, oT, VT]
          ] = TT.colours, [hT, mT] = "number" === typeof TT.alpha ? [TT.alpha, TT.alpha] : TT.alpha, WT = {
            minColor: [rT, xT, YT, hT],
            maxColor: [GT, oT, VT, mT]
          }, BT = [{
            timeFraction: 0,
            ...WT
          }];
          return TT.hold && BT.push({
            timeFraction: TT.hold,
            ...WT
          }), BT.push({
            timeFraction: 1,
            minColor: [rT, xT, YT, 0],
            maxColor: [GT, oT, VT, 0]
          }), {
            texture: null !== (NT = TT.texture) && void 0 !== NT ? NT : TT.soft ? yT : "square_particle",
            capacity: wT,
            minLifeTime: TT.life[0] / dT,
            maxLifeTime: TT.life[1] / dT,
            minEmitPower: TT.power[0] * dT,
            maxEmitPower: TT.power[1] * dT,
            minSize: TT.size[0],
            maxSize: TT.size[1],
            emitRate: 0,
            gravity: [0, TT.lift * dT * dT, 0],
            dir1: [-TT.spread, 1, -TT.spread],
            dir2: [TT.spread, 1, TT.spread],
            colorGradients: BT,
            blendMode: TT.blendMode
          }
        }(this.style, this.capacity), {
          pos: wT,
          half: this.half
        });
        return rT.isLive() ? (this.retryFrames = 0, this.particles = rT, rT) : (rT.dispose(), this.failedFrame = NT, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var TT;
        null === (TT = this.particles) || void 0 === TT || TT.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43044: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => ST,
      i: () => WT,
      j: () => hT,
      n: () => YT,
      p: () => DT,
      r: () => GT,
      v: () => mT
    });
    var dT = NT(12158),
      yT = NT(12068);
    const rT = dT.q.map((TT => {
        const wT = (0, dT.l)(TT.source, TT.reach).map((TT => yT.i[TT].id)),
          NT = "water" === TT.family;
        return Object.freeze({
          name: TT.kind,
          family: TT.family,
          reach: TT.reach,
          stepTicks: NT ? 5 : 10,
          slopeDistance: NT ? 4 : 2,
          sourceId: yT.i[TT.source].id,
          fallingId: yT.i[(0, dT.i)(TT.source)].id,
          flowingIds: Object.freeze(wT),
          makesSources: NT,
          stillId: yT.i[TT.still].id
        })
      })),
      xT = new Map;
    for (const uT of rT) xT.set(uT.sourceId, Object.freeze({
      kind: uT,
      state: "source",
      distance: 0
    })), xT.set(uT.fallingId, Object.freeze({
      kind: uT,
      state: "falling",
      distance: 0
    })), uT.flowingIds.forEach(((TT, wT) => {
      xT.set(TT, Object.freeze({
        kind: uT,
        state: "flowing",
        distance: wT + 1
      }))
    }));

    function YT(TT) {
      return rT.find((wT => wT.name === TT))
    }

    function GT(TT) {
      return null === TT ? void 0 : xT.get(TT)
    }
    const oT = new Uint8Array(65536);
    for (const [uT, fT] of xT) oT[uT] = "source" === fT.state ? 1 : 2;
    const VT = new Map;
    for (const uT of rT) VT.set(uT.stillId, uT.family);

    function hT(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = GT(TT)) || void 0 === NT ? void 0 : NT.kind.family) && void 0 !== wT ? wT : mT(TT)
    }

    function mT(TT) {
      var wT;
      return null === TT ? null : null !== (wT = VT.get(TT)) && void 0 !== wT ? wT : null
    }
    yT.i.Obsidian.id, yT.i["Messy Stone"].id;

    function WT(TT) {
      return rT.filter((wT => wT.family === TT)).flatMap((TT => [TT.stillId, TT.sourceId, TT.fallingId, ...TT.flowingIds]))
    }
    const BT = 2;

    function FT(TT, wT) {
      return wT && "water" === TT ? BT : 0
    }
    const RT = 64,
      ST = 15,
      AT = 128;

    function DT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MT() + 1,
        wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.g,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dT.e;
      const yT = new Uint8Array(TT);
      for (const dT of rT) {
        const rT = ("water" === dT.family ? 1 : 2) << 4,
          GT = wT && "water" === dT.family ? AT : 0,
          oT = rT | GT | FT(dT.family, wT);
        for (const wT of [dT.stillId, dT.sourceId]) wT < TT && (yT[wT] = oT);
        for (const wT of [dT.fallingId, ...dT.flowingIds]) wT < TT && (yT[wT] = NT ? rT | GT | RT | ("flowing" !== (YT = xT.get(wT)).state ? 0 : 2 + Math.round(12 * YT.distance / YT.kind.reach)) : oT)
      }
      var YT;
      return yT
    }

    function MT() {
      let TT = 0;
      for (const wT of rT) TT = Math.max(TT, wT.stillId, wT.sourceId, wT.fallingId, ...wT.flowingIds);
      return TT
    }
  },
  7299: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      f: () => dT,
      i: () => rT,
      j: () => GT,
      n: () => xT
    });
    const dT = ["sine", "triangle", "square", "sawtooth"],
      yT = 55,
      rT = {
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

    function xT(TT) {
      return "string" !== typeof TT ? TT : Object.hasOwn(rT, TT) ? rT[TT] : null
    }

    function YT(TT, wT, NT) {
      return Math.min(NT, Math.max(wT, TT))
    }

    function GT(TT) {
      const wT = YT(TT.durationMs, 10, 500),
        NT = YT(TT.attackMs, 0, wT),
        {
          intonation: yT
        } = TT;
      return {
        waveform: dT.includes(TT.waveform) ? TT.waveform : "sine",
        pitchHz: YT(TT.pitchHz, 20, 4e3),
        glideSemitones: YT(TT.glideSemitones, -24, 24),
        durationMs: wT,
        attackMs: NT,
        releaseMs: YT(TT.releaseMs, 0, wT - NT),
        lowpassHz: null === TT.lowpassHz ? null : YT(TT.lowpassHz, 20, 2e4),
        volume: YT(TT.volume, 0, 2),
        intonation: {
          variationSemitones: YT(yT.variationSemitones, 0, 6),
          declineSemitones: YT(yT.declineSemitones, 0, 12),
          questionRiseSemitones: YT(yT.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: YT(yT.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: YT(TT.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);