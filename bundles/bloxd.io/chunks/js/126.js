export const id = 126;
export const ids = [126];
export const modules = {
  7324: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => iO,
      h: () => oO
    });
    var kO = EO(7329),
      LO = EO(399);
    const zO = 120,
      nO = 260,
      dO = 1.15,
      BO = 1.2,
      HO = 2,
      QO = 1.08,
      hO = .8,
      VO = .95,
      tO = 8,
      gO = "[\"')\\]\u300d\u300f\uff09]*",
      wO = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${gO}$`),
      bO = new RegExp(`[?\uff1f]${gO}$`),
      DO = new RegExp(`[!\uff01]${gO}$`),
      UO = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      RO = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      KO = new RegExp(`[${RO}]`),
      cO = new RegExp(`[${RO}]|[^${RO}]+`, "g"),
      FO = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function fO(OO) {
      let yO = 2166136261;
      for (let EO = 0; EO < OO.length; EO++) yO ^= OO.charCodeAt(EO), yO = Math.imul(yO, 16777619);
      return (yO >>> 0) / 4294967295 * 2 - 1
    }

    function GO(OO) {
      var yO;
      if (KO.test(OO)) return 1;
      const EO = OO.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        kO = EO.replace(/[^0-9]/g, "");
      if (kO.length > 0 && !/\p{L}/u.test(EO)) return Math.min(kO.length, 4);
      const LO = null !== (yO = EO.match(FO)) && void 0 !== yO ? yO : [];
      if (0 === LO.length) {
        var zO, nO;
        const OO = null !== (zO = null === (nO = EO.match(/\p{L}/gu)) || void 0 === nO ? void 0 : nO.length) && void 0 !== zO ? zO : 0;
        return 0 === OO ? 0 : Math.min(Math.max(1, Math.round(OO / 2.5)), tO)
      }
      const dO = EO.replace(/[^\p{L}]/gu, ""),
        BO = LO.length > 1 && "e" === LO.at(-1) && dO.endsWith("e") && !dO.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(OO.replace(/[^\p{L}]/gu, ""));
      return Math.min(LO.length - (BO ? 1 : 0), tO)
    }

    function ZO(OO) {
      return OO.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function vO(OO) {
      const yO = OO.replace(/[^\p{L}]/gu, "");
      return yO.length >= 2 && yO === yO.toUpperCase() && yO !== yO.toLowerCase()
    }

    function JO(OO, yO) {
      var EO;
      const tO = yO && (0, kO.j)(yO),
        gO = null !== (EO = null === tO || void 0 === tO ? void 0 : tO.syllableMs) && void 0 !== EO ? EO : kO.d,
        RO = function(OO) {
          const yO = [];
          for (const kO of (0, LO.Rb)(OO))
            if ("string" === typeof kO)
              for (const OO of kO.split(/(\s+)/)) {
                if ("" === OO) continue;
                if (/^\s+$/.test(OO)) {
                  yO.push({
                    kind: "space",
                    text: OO
                  });
                  continue
                }
                if (!KO.test(OO)) {
                  yO.push({
                    kind: "word",
                    text: OO,
                    delayMs: 0
                  });
                  continue
                }
                let kO = !0;
                for (const LO of null !== (EO = OO.match(cO)) && void 0 !== EO ? EO : []) {
                  var EO;
                  const OO = yO.at(-1);
                  kO || "word" !== (null === OO || void 0 === OO ? void 0 : OO.kind) || KO.test(LO) || /[\p{L}\p{N}]/u.test(LO) ? (kO || yO.push({
                    kind: "space",
                    text: "\u200b"
                  }), yO.push({
                    kind: "word",
                    text: LO,
                    delayMs: 0
                  }), kO = !1) : OO.text += LO
                }
              } else yO.push({
                kind: "icon",
                text: kO.icon,
                delayMs: 0
              });
          return yO
        }(OO),
        FO = [];
      let JO = [];
      for (const kO of RO) "space" !== kO.kind && (JO.push(kO), wO.test(kO.text) && (FO.push(JO), JO = []));
      FO.push(JO);
      const pO = [];
      let mO = 0;
      for (const kO of FO) {
        var jO, sO;
        const OO = null !== (jO = null === (sO = kO.at(-1)) || void 0 === sO ? void 0 : sO.text) && void 0 !== jO ? jO : "",
          yO = bO.test(OO),
          EO = DO.test(OO),
          LO = kO.map((OO => "word" === OO.kind ? GO(OO.text) : 1)),
          RO = LO.findLastIndex((OO => OO > 0));
        for (const [bO, DO] of kO.entries()) {
          const OO = "word" === DO.kind,
            kO = LO[bO];
          DO.delayMs = mO;
          for (let LO = 0; tO && LO < kO; LO++) {
            const {
              intonation: zO
            } = tO;
            let nO = RO > 0 ? -zO.declineSemitones * (bO / RO) : 0;
            nO += fO(`${ZO(DO.text)}|${LO}`) * zO.variationSemitones;
            const wO = Math.min(1, zO.variationSemitones);
            let UO = tO.glideSemitones,
              KO = 1;
            EO && (nO += zO.exclaimLiftSemitones, KO *= dO), yO && bO === RO && (nO += zO.questionRiseSemitones * (kO > 1 ? .5 + .5 * LO / (kO - 1) : 1), LO === kO - 1 && (UO = Math.abs(UO) + zO.questionRiseSemitones / 2)), OO && vO(DO.text) && (nO += HO * wO, KO *= BO), kO > 1 && 0 === LO && (nO += hO * wO, KO *= QO), pO.push({
              atMs: mO + LO * gO,
              semitones: nO,
              glideSemitones: UO,
              durationMs: LO < kO - 1 ? Math.min(tO.durationMs, gO * VO) : tO.durationMs,
              level: KO
            })
          }
          mO += kO * gO + (wO.test(DO.text) ? nO : UO.test(DO.text) ? zO : 0)
        }
      }
      return {
        pieces: RO.map((OO => "space" === OO.kind ? OO : "icon" === OO.kind ? {
          kind: "icon",
          icon: OO.text,
          delayMs: OO.delayMs
        } : {
          kind: "word",
          text: OO.text,
          delayMs: OO.delayMs
        })),
        blips: pO
      }
    }
    var pO = EO(1358),
      mO = EO(1400),
      jO = EO(2441);

    function sO(OO) {
      if ("string" === typeof OO) return OO;
      const yO = mO.d.get().getCurrentLanguageCode();
      return (0, pO.s)(yO, OO.translationKey, (0, pO.r)(OO.params, jO.c.shown))
    }

    function oO(OO) {
      const yO = void 0 === OO.voice ? null : (0, kO.m)(OO.voice),
        EO = yO && (0, kO.j)(yO);
      return {
        plan: JO(sO(OO.line), EO),
        synth: EO
      }
    }

    function iO(OO) {
      const yO = [];
      let EO = [];
      for (const [LO, zO] of OO.entries()) {
        var kO;
        "space" === zO.kind && (" " !== zO.text || "icon" !== (null === (kO = OO[LO + 1]) || void 0 === kO ? void 0 : kO.kind)) ? (EO.length > 0 && yO.push(EO), yO.push([zO]), EO = []) : EO.push(zO)
      }
      return EO.length > 0 && yO.push(EO), yO
    }
  },
  65134: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => ny
    });
    var kO = EO(849),
      LO = EO(92),
      zO = EO(3784),
      nO = EO(44154),
      dO = EO(65130),
      BO = EO(12305),
      HO = EO(44172);
    const QO = 16,
      hO = Math.sqrt(16 / 24),
      VO = .05,
      tO = {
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
        blendMode: zO.f.Add,
        soft: !1,
        hold: .95
      },
      gO = {
        ...tO,
        life: [hO, hO],
        lift: -24,
        hold: .7
      };

    function wO(OO) {
      return Math.sqrt(2 * (OO / 4 - VO) / 24)
    }

    function bO(OO) {
      const yO = BO.h[OO];
      return 0 !== OO && !yO.model && !yO.kV && !yO.transTex
    }
    const DO = {
        ...tO,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      UO = [0, 0, 0];
    var RO = function(OO) {
      return OO[OO.Free = 0] = "Free", OO[OO.Hanging = 1] = "Hanging", OO[OO.Falling = 2] = "Falling", OO
    }(RO || {});

    function KO() {
      return {
        xs: new Int32Array(QO),
        ys: new Int32Array(QO),
        zs: new Int32Array(QO),
        ceilings: new Uint16Array(QO)
      }
    }
    class cO {
      constructor(OO, yO) {
        this.lava = OO, this.fluidColumn = yO, this.hang = new dO.f(tO, 4, UO), this.land = new dO.f(DO, 4, UO), this.falls = Array.from({
          length: 33
        }, ((OO, yO) => new dO.f(function(OO) {
          if (0 === OO) return gO;
          const yO = wO(OO) + .05;
          return {
            ...gO,
            life: [yO, yO],
            hold: .9
          }
        }(yO), 4, UO))), this.live = KO(), this.count = 0, this.next = KO(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: RO.Free,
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
      consider(OO, yO, EO, kO) {
        let LO = EO;
        for (; LO > EO - 2 + 1 && this.lava[OO.getBlockId(yO, LO - 1, kO)];) LO--;
        const zO = LO - 1,
          nO = OO.getBlockId(yO, zO, kO);
        if (!(0, HO.d)(nO) || !this.dripsUnder(OO, yO, zO, kO)) return;
        this.seen++;
        const dO = this.seen <= QO ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (dO < QO) {
          const OO = this.next;
          OO.xs[dO] = yO, OO.ys[dO] = zO, OO.zs[dO] = kO, OO.ceilings[dO] = nO
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, QO);
        const OO = this.next;
        this.next = this.live, this.live = OO
      }
      update(OO, yO, EO) {
        this.active > 0 && this.step(OO, yO, EO), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * yO, 1), this.budget >= 1 && this.active < 4 && this.start(OO, EO) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const OO of this.drips) OO.phase = RO.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const OO of this.falls) OO.dispose()
      }
      dripsUnder(OO, yO, EO, kO) {
        return 0 === OO.getBlockId(yO, EO - 1, kO) && OO.isBlockInLoadedChunk(yO, EO - 1, kO)
      }
      start(OO, yO) {
        const EO = Math.floor(Math.random() * this.count),
          kO = this.live,
          LO = kO.xs[EO],
          zO = kO.ys[EO],
          dO = kO.zs[EO];
        if (OO.getBlockId(LO, zO, dO) !== kO.ceilings[EO] || !this.lava[OO.getBlockId(LO, zO + 1, dO)] || !this.dripsUnder(OO, LO, zO, dO)) return !1;
        const QO = this.drips.find((OO => OO.phase === RO.Free)),
          hO = QO.at;
        if (hO[0] = LO + .5 + .35 * (2 * Math.random() - 1), hO[1] = zO - VO, hO[2] = dO + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(OO, hO, yO)) return !1;
        QO.phase = RO.Hanging, QO.timer = 2, QO.drop = 0, QO.speck = !1;
        let tO = 0;
        for (let VO = zO - 2; VO > zO - 1 - 8; VO--) {
          const yO = OO.getBlockId(LO, VO, dO);
          if (0 !== yO) {
            if (BO.h[yO].kV) {
              const EO = !bO(tO) && yO < this.fluidColumn.length && OO.drawsLoweredFluidTops() ? this.fluidColumn[yO] & nO.e : 0;
              QO.drop = Math.ceil((16 * (zO - VO - 1) + EO) / 4);
              break
            }
            if (OO.isSolidToPlayerBlockId(yO)) {
              QO.speck = (0, HO.d)(yO), QO.drop = 4 * (zO - VO - (QO.speck ? 1 : 0));
              break
            }
            tO = yO
          } else tO = yO
        }
        return this.active++, !0
      }
      step(OO, yO, EO) {
        for (const kO of this.drips) {
          if (kO.phase === RO.Free) continue;
          if (kO.timer -= yO, kO.timer > 0) continue;
          if (kO.phase === RO.Hanging) {
            this.falls[kO.drop].emit(OO, kO.at, EO) && (kO.phase = RO.Falling, kO.timer = kO.drop ? wO(kO.drop) + .05 : hO);
            continue
          }
          const LO = this.at;
          LO[0] = kO.at[0], LO[1] = kO.at[1] + VO - kO.drop / 4 + .03, LO[2] = kO.at[2], kO.speck && !this.land.emit(OO, LO, EO) || (kO.phase = RO.Free, this.active--)
        }
      }
    }
    var FO = EO(45175);
    class fO {
      constructor(OO, yO) {
        this.localPlayerId = OO, this.lava = yO, this.hold = new FO.b
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(OO, yO) {
        const EO = this.inLava(OO),
          kO = !EO && this.hold.isIn && OO.isAlive(this.localPlayerId) && this.bodyInLava(OO);
        return !!this.hold.update(EO, kO, yO) && (OO.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(OO) {
        this.hold.isIn && OO.setLavaMuffle(!1), this.hold.reset()
      }
      inLava(OO) {
        const yO = OO.getCameraPosition(),
          EO = Math.floor(yO[0]),
          kO = Math.floor(yO[1]),
          LO = Math.floor(yO[2]);
        return !!(Number.isFinite(EO) && Number.isFinite(kO) && Number.isFinite(LO)) && (0 !== this.lava[OO.getBlockId(EO, kO, LO)] && OO.isAlive(this.localPlayerId))
      }
      bodyInLava(OO) {
        const yO = OO.getPositionView(this.localPlayerId);
        if (!yO) return !1;
        const EO = Math.floor(yO[0]),
          kO = Math.floor(yO[1]),
          LO = Math.floor(yO[2]);
        return 0 !== this.lava[OO.getBlockId(EO, kO, LO)] || 0 !== this.lava[OO.getBlockId(EO, kO + 1, LO)]
      }
    }
    var GO = EO(809),
      ZO = EO(12277),
      vO = EO(24);
    const JO = [.5, .75],
      pO = [.9, 1.1],
      mO = GO.i.Ot * GO.i.playerEyeToHeightRatio;
    class jO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oO;
        this.localPlayerId = OO, this.ambientLoops = yO, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          qO: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var OO, yO;
          null === (OO = this.loops[0]) || void 0 === OO || OO.setRelativeVolume(this.levels[0]), null === (yO = this.loops[1]) || void 0 === yO || yO.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(OO, yO, EO) {
        TO(this.ear, OO[0], OO[1] + mO, OO[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - yO, .001)), this.upStretch = Math.max(1, 9 / Math.max(EO + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(OO, yO, EO, kO) {
        if (!this.loopsOn) return;
        const LO = this.earSq(OO + .5, yO + 1, EO + .5);
        LO < this.nearestSq && (this.nearestSq = LO, TO(this.nearest, OO + .5, yO + 1, EO + .5), TO(this.nearestCell, OO, yO, EO), this.nearestId = kO)
      }
      endSweep(OO, yO, EO, kO) {
        const LO = this.nearestSq < 81;
        this.loopsOn && (LO || kO) ? (LO || (TO(this.nearest, this.ear[0], this.ear[1] - mO, this.ear[2]), this.nearestId = -1), this.loops[1] && iO(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < iO(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), lO(this.secondCell, this.firstCell), this.secondId = this.firstId, lO(this.second, this.placed[1])), this.place(OO, 0, this.nearest, kO ? .6 : 0), lO(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(OO, yO, EO) ? this.place(OO, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(OO, yO) {
        var EO;
        if (iO(yO[0], yO[1], yO[2], this.ear) > 36) return;
        const kO = (0, ZO.g)("lavaPop");
        kO && (lO(this.popAt, yO), null === (EO = OO.playSound(this.localPlayerId, kO, uO(JO), uO(pO), this.popSettings)) || void 0 === EO || EO.setPannerAttr(sO))
      }
      loopAt(OO) {
        return this.loops[OO] ? this.placed[OO] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (vO.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (vO.l.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(OO, yO, EO) {
        let {
          xs: kO,
          ys: LO,
          zs: zO,
          blockIds: nO
        } = yO, dO = -1, BO = 81;
        for (let wO = 0; wO < EO; wO++) {
          const OO = kO[wO] + .5,
            yO = LO[wO] + 1,
            EO = zO[wO] + .5;
          if (iO(OO, yO, EO, this.nearest) < 25) continue;
          const nO = this.earSq(OO, yO, EO);
          nO < BO && (BO = nO, dO = wO)
        }
        const [HO, QO, hO] = this.secondCell, [VO, tO, gO] = this.second;
        return !!(this.loops[1] && OO.getBlockId(HO, QO, hO) === this.secondId && 0 === OO.getBlockId(HO, QO + 1, hO) && iO(VO, tO, gO, this.nearest) >= 25 && Math.sqrt(this.earSq(VO, tO, gO)) < Math.min(9, Math.sqrt(BO) + 2)) || !(dO < 0) && (TO(this.secondCell, kO[dO], LO[dO], zO[dO]), this.secondId = nO[dO], TO(this.second, kO[dO] + .5, LO[dO] + 1, zO[dO] + .5), !0)
      }
      place(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const LO = Math.sqrt(this.earSq(EO[0], EO[1], EO[2])),
          zO = Math.max(0, Math.min(1, (9 - LO) / 5)),
          nO = Math.sqrt(iO(EO[0], EO[1] + mO, EO[2], this.ear)),
          dO = Math.max(kO, .6 * zO * Math.min(1, 4 / nO));
        lO(this.placed[yO], EO);
        const BO = this.loops[yO];
        BO ? Math.abs(dO - this.levels[yO]) > .002 && (this.levels[yO] = dO, BO.setRelativeVolume(dO)) : (this.levels[yO] = dO, this.loops[yO] = OO.playSound(this.localPlayerId, "lavaNear", dO, 1, void 0, !0), this.volumeWatch ??= vO.l.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= vO.l.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(OO, yO, EO) {
        const kO = yO - this.ear[1];
        return (OO - this.ear[0]) ** 2 + (kO * (kO > 0 ? this.upStretch : this.downStretch)) ** 2 + (EO - this.ear[2]) ** 2
      }
      stopLoop(OO) {
        var yO;
        null === (yO = this.loops[OO]) || void 0 === yO || yO.stop(), this.loops[OO] = null
      }
    }
    const sO = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function oO() {
      return !0
    }

    function iO(OO, yO, EO, kO) {
      return (OO - kO[0]) ** 2 + (yO - kO[1]) ** 2 + (EO - kO[2]) ** 2
    }

    function lO(OO, yO) {
      OO[0] = yO[0], OO[1] = yO[1], OO[2] = yO[2]
    }

    function TO(OO, yO, EO, kO) {
      OO[0] = yO, OO[1] = EO, OO[2] = kO
    }

    function uO(OO) {
      let [yO, EO] = OO;
      return yO + Math.random() * (EO - yO)
    }
    const qO = 17,
      xO = Math.ceil(4.25),
      NO = 64,
      IO = 6 - .3 * Math.SQRT2,
      YO = {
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
        blendMode: zO.f.Add,
        soft: !1
      },
      XO = {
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
        blendMode: zO.f.Add,
        soft: !1
      },
      aO = {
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
        blendMode: zO.f.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      CO = {
        ...aO,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      PO = [.45, 0, .45],
      rO = [.04, 0, .04],
      WO = [.08, 0, .08],
      AO = [.35, 0, .35];

    function eO(OO, yO) {
      return Math.ceil((yO * OO.life[1] + 1) * OO.count)
    }
    const SO = eO(YO, 4),
      MO = eO(XO, .5),
      Oy = eO(aO, .5),
      yy = eO(CO, .6);

    function Ey(OO, yO, EO, kO, LO, zO, nO) {
      OO.xs[yO] = EO, OO.ys[yO] = kO, OO.zs[yO] = LO, OO.blockIds[yO] = zO, OO.surfaceYs[yO] = nO
    }

    function ky() {
      return {
        xs: new Int32Array(NO),
        ys: new Int32Array(NO),
        zs: new Int32Array(NO),
        blockIds: new Uint16Array(NO),
        surfaceYs: new Float32Array(NO)
      }
    }
    class Ly {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = OO, this.sounds = yO, this.lava = new Uint8Array(65536), this.fluidColumn = (0, nO.p)(), this.embers = new dO.f(YO, SO, PO), this.pops = new dO.f(XO, MO, rO), this.popSmoke = new dO.f(aO, Oy, WO), this.smoke = new dO.f(CO, yy, AO), this.drips = new cO(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = ky(), this.count = 0, this.next = ky(), this.seen = 0, this.nearLive = ky(), this.nearCount = 0, this.nearNext = ky(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(xO * qO), this.heights = new Int32Array(xO * qO), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const EO of (0, nO.i)("lava")) this.lava[EO] = 1;
        this.eye = yO ? new fO(OO, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(OO, yO) {
        this.frame++;
        const EO = OO.particlesEnabled();
        if (!EO && !this.sounds) return void this.reset(OO);
        const kO = this.eye;
        kO && (this.lavaNear || kO.busy) && kO.update(OO, performance.now()) && (this.lastSweepMs = -1 / 0);
        const LO = EO && this.drawsParticles;
        if (this.dripping && !LO && this.drips.reset(), this.dripping = LO, this.band < 4) this.sweepBand(OO);
        else {
          const yO = performance.now();
          if (yO - this.lastSweepMs >= 500) {
            const EO = OO.getPositionView(this.localPlayerId);
            if (!EO) return void this.reset(OO);
            this.lastSweepMs = yO, this.startSweep(EO), this.sweepBand(OO)
          }
        }
        const zO = Math.min(yO, 250) / 1e3;
        this.emit(OO, zO, EO), LO && this.drips.update(OO, zO, this.frame)
      }
      dispose(OO) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(OO)
      }
      reset(OO) {
        var yO, EO;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (yO = this.eye) || void 0 === yO || yO.reset(OO), null === (EO = this.sounds) || void 0 === EO || EO.stop()
      }
      startSweep(OO) {
        var yO;
        this.x0 = Math.floor(OO[0]) - 8, this.y0 = Math.floor(OO[1]) - 5, this.z0 = Math.floor(OO[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = OO[0], this.ear[1] = OO[1] + mO, this.ear[2] = OO[2], this.feetY = OO[1], this.band = 0, this.drips.beginSweep(), null === (yO = this.sounds) || void 0 === yO || yO.beginSweep(OO, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(OO) {
        const {
          ids: yO,
          heights: EO,
          next: kO,
          nearNext: LO,
          ear: zO,
          x0: dO,
          y0: BO
        } = this, HO = this.z0 + this.band * xO, QO = Math.min(HO + xO, this.z0 + qO), hO = (QO - HO) * qO;
        OO.readColumnTops(dO, HO, dO + qO, QO, BO, BO + 5 + 3 + 1, this.lava, yO, EO);
        const VO = OO.drawsLoweredFluidTops();
        for (let DO = 0; DO < hO; DO++) {
          var tO;
          const BO = yO[DO];
          if (0 === BO) continue;
          this.lavaSeen = !0;
          const QO = dO + DO % qO,
            hO = EO[DO],
            gO = HO + Math.floor(DO / qO);
          if (this.dripping && this.drips.consider(OO, QO, hO, gO), !OO.isBlockInLoadedChunk(QO, hO + 1, gO) || 0 !== OO.getBlockId(QO, hO + 1, gO)) continue;
          null === (tO = this.sounds) || void 0 === tO || tO.offer(QO, hO, gO, BO), this.seen++;
          const wO = this.seen <= NO ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            bO = hO + 1 - (VO ? (this.fluidColumn[BO] & nO.e) / 16 : 0);
          wO < NO && Ey(kO, wO, QO, hO, gO, BO, bO);
          const UO = QO + .5 - zO[0],
            RO = gO + .5 - zO[2],
            KO = Math.max(Math.abs(bO - zO[1]), Math.abs(bO - this.feetY));
          if (UO * UO + KO * KO + RO * RO <= IO * IO) {
            this.nearSeen++;
            const OO = this.nearSeen <= NO ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            OO < NO && Ey(LO, OO, QO, hO, gO, BO, bO)
          }
        }
        var gO, wO, bO;
        (this.band++, 4 === this.band) && (this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, NO), this.next = this.live, this.live = kO, this.nearCount = Math.min(this.nearSeen, NO), this.nearNext = this.nearLive, this.nearLive = LO, this.drips.endSweep(), null === (gO = this.sounds) || void 0 === gO || gO.endSweep(OO, kO, this.count, null !== (wO = null === (bO = this.eye) || void 0 === bO ? void 0 : bO.isInside) && void 0 !== wO && wO))
      }
      emit(OO, yO, EO) {
        const kO = this.count;
        if (0 === kO) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var LO;
        (this.emberBudget = zy(this.emberBudget, kO, 3, 4, yO), this.popBudget = zy(this.popBudget, this.nearCount, 14, .5, yO), this.smokeBudget = zy(this.smokeBudget, kO, 6, .6, yO), EO && this.emberBudget >= 1 && this.pickCell(OO, this.live, kO, 0) && this.embers.emit(OO, this.centre, this.frame) && this.emberBudget--, EO && this.smokeBudget >= 1 && this.pickCell(OO, this.live, kO, 0) && this.smoke.emit(OO, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(OO, this.nearLive, this.nearCount, .3) && (!EO || this.pops.emit(OO, this.centre, this.frame))) && (EO && this.popSmoke.emit(OO, this.centre, this.frame), null === (LO = this.sounds) || void 0 === LO || LO.pop(OO, this.centre), this.popBudget--)
      }
      pickCell(OO, yO, EO, kO) {
        const LO = Math.floor(Math.random() * EO),
          zO = yO.xs[LO],
          nO = yO.ys[LO],
          dO = yO.zs[LO];
        if (OO.getBlockId(zO, nO, dO) !== yO.blockIds[LO] || 0 !== OO.getBlockId(zO, nO + 1, dO)) return !1;
        const BO = this.centre;
        return BO[0] = zO + .5 + kO * (2 * Math.random() - 1), BO[1] = yO.surfaceYs[LO], BO[2] = dO + .5 + kO * (2 * Math.random() - 1), !0
      }
    }

    function zy(OO, yO, EO, kO, LO) {
      return Math.min(OO + Math.min(yO / EO, kO) * LO, 2)
    }

    function ny(OO, yO) {
      let EO;
      const zO = new Ly(OO, new jO(OO, yO));
      return {
        onCreate(OO) {
          EO = OO,
            function() {
              return "undefined" !== typeof window && (OO = (0, LO.isMobile)(), yO = (0, kO.b)(), OO && null !== yO && dy.has(yO));
              var OO, yO
            }() && zO.drawNoParticles()
        },
        onAfterRender(OO) {
          zO.onAfterRender(EO, OO)
        },
        onClose() {
          zO.dispose(EO)
        }
      }
    }
    const dy = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  65130: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => zO
    });
    const kO = 1 / .6,
      LO = {
        kind: "smokePuff"
      };
    class zO {
      constructor(OO, yO, EO) {
        this.style = OO, this.capacity = yO, this.half = EO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(OO, yO, EO) {
        var kO;
        let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (EO === this.lastFrame) return !1;
        if (this.lastFrame = EO, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const zO = null !== (kO = this.particles) && void 0 !== kO ? kO : this.make(OO, yO, EO);
        return zO && (zO.moveTo(yO, this.half), zO.emit(LO)), !0
      }
      make(OO, yO, EO) {
        if (EO - this.failedFrame < this.retryFrames && EO >= this.failedFrame) return null;
        const zO = OO.createParticles(function(OO, yO) {
          var EO;
          const [
            [zO, nO, dO],
            [BO, HO, QO]
          ] = OO.colours, [hO, VO] = "number" === typeof OO.alpha ? [OO.alpha, OO.alpha] : OO.alpha, tO = {
            minColor: [zO, nO, dO, hO],
            maxColor: [BO, HO, QO, VO]
          }, gO = [{
            timeFraction: 0,
            ...tO
          }];
          return OO.hold && gO.push({
            timeFraction: OO.hold,
            ...tO
          }), gO.push({
            timeFraction: 1,
            minColor: [zO, nO, dO, 0],
            maxColor: [BO, HO, QO, 0]
          }), {
            texture: null !== (EO = OO.texture) && void 0 !== EO ? EO : OO.soft ? LO : "square_particle",
            capacity: yO,
            minLifeTime: OO.life[0] / kO,
            maxLifeTime: OO.life[1] / kO,
            minEmitPower: OO.power[0] * kO,
            maxEmitPower: OO.power[1] * kO,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            emitRate: 0,
            gravity: [0, OO.lift * kO * kO, 0],
            dir1: [-OO.spread, 1, -OO.spread],
            dir2: [OO.spread, 1, OO.spread],
            colorGradients: gO,
            blendMode: OO.blendMode
          }
        }(this.style, this.capacity), {
          pos: yO,
          half: this.half
        });
        return zO.isLive() ? (this.retryFrames = 0, this.particles = zO, zO) : (zO.dispose(), this.failedFrame = EO, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44154: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => DO,
      i: () => tO,
      l: () => hO,
      n: () => dO,
      p: () => RO,
      q: () => BO,
      u: () => VO
    });
    var kO = EO(12400),
      LO = EO(12305);
    const zO = kO.v.map((OO => {
        const yO = (0, kO.o)(OO.source, OO.reach).map((OO => LO.h[OO].id)),
          EO = "water" === OO.family;
        return Object.freeze({
          name: OO.kind,
          family: OO.family,
          reach: OO.reach,
          stepTicks: EO ? 5 : 10,
          slopeDistance: EO ? 4 : 2,
          sourceId: LO.h[OO.source].id,
          fallingId: LO.h[(0, kO.k)(OO.source)].id,
          flowingIds: Object.freeze(yO),
          makesSources: EO,
          stillId: LO.h[OO.still].id
        })
      })),
      nO = new Map;
    for (const cO of zO) nO.set(cO.sourceId, Object.freeze({
      kind: cO,
      state: "source",
      distance: 0
    })), nO.set(cO.fallingId, Object.freeze({
      kind: cO,
      state: "falling",
      distance: 0
    })), cO.flowingIds.forEach(((OO, yO) => {
      nO.set(OO, Object.freeze({
        kind: cO,
        state: "flowing",
        distance: yO + 1
      }))
    }));

    function dO(OO) {
      return zO.find((yO => yO.name === OO))
    }

    function BO(OO) {
      return null === OO ? void 0 : nO.get(OO)
    }
    const HO = new Uint8Array(65536);
    for (const [cO, FO] of nO) HO[cO] = "source" === FO.state ? 1 : 2;
    const QO = new Map;
    for (const cO of zO) QO.set(cO.stillId, cO.family);

    function hO(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = BO(OO)) || void 0 === EO ? void 0 : EO.kind.family) && void 0 !== yO ? yO : VO(OO)
    }

    function VO(OO) {
      var yO;
      return null === OO ? null : null !== (yO = QO.get(OO)) && void 0 !== yO ? yO : null
    }
    LO.h.Obsidian.id, LO.h["Messy Stone"].id;

    function tO(OO) {
      return zO.filter((yO => yO.family === OO)).flatMap((OO => [OO.stillId, OO.sourceId, OO.fallingId, ...OO.flowingIds]))
    }
    const gO = 2;

    function wO(OO, yO) {
      return yO && "water" === OO ? gO : 0
    }
    const bO = 64,
      DO = 15,
      UO = 128;

    function RO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KO() + 1,
        yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO.g,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kO.c;
      const LO = new Uint8Array(OO);
      for (const kO of zO) {
        const zO = ("water" === kO.family ? 1 : 2) << 4,
          BO = yO && "water" === kO.family ? UO : 0,
          HO = zO | BO | wO(kO.family, yO);
        for (const yO of [kO.stillId, kO.sourceId]) yO < OO && (LO[yO] = HO);
        for (const yO of [kO.fallingId, ...kO.flowingIds]) yO < OO && (LO[yO] = EO ? zO | BO | bO | ("flowing" !== (dO = nO.get(yO)).state ? 0 : 2 + Math.round(12 * dO.distance / dO.kind.reach)) : HO)
      }
      var dO;
      return LO
    }

    function KO() {
      let OO = 0;
      for (const yO of zO) OO = Math.max(OO, yO.stillId, yO.sourceId, yO.fallingId, ...yO.flowingIds);
      return OO
    }
  },
  7329: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      g: () => kO,
      h: () => zO,
      j: () => BO,
      m: () => nO
    });
    const kO = ["sine", "triangle", "square", "sawtooth"],
      LO = 55,
      zO = {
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

    function nO(OO) {
      return "string" !== typeof OO ? OO : Object.hasOwn(zO, OO) ? zO[OO] : null
    }

    function dO(OO, yO, EO) {
      return Math.min(EO, Math.max(yO, OO))
    }

    function BO(OO) {
      const yO = dO(OO.durationMs, 10, 500),
        EO = dO(OO.attackMs, 0, yO),
        {
          intonation: LO
        } = OO;
      return {
        waveform: kO.includes(OO.waveform) ? OO.waveform : "sine",
        pitchHz: dO(OO.pitchHz, 20, 4e3),
        glideSemitones: dO(OO.glideSemitones, -24, 24),
        durationMs: yO,
        attackMs: EO,
        releaseMs: dO(OO.releaseMs, 0, yO - EO),
        lowpassHz: null === OO.lowpassHz ? null : dO(OO.lowpassHz, 20, 2e4),
        volume: dO(OO.volume, 0, 2),
        intonation: {
          variationSemitones: dO(LO.variationSemitones, 0, 6),
          declineSemitones: dO(LO.declineSemitones, 0, 12),
          questionRiseSemitones: dO(LO.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: dO(LO.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: dO(OO.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);