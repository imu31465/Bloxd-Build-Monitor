export const id = 126;
export const ids = [126];
export const modules = {
  7523: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => iY,
      g: () => zY
    });
    var lY = bY(7531),
      HY = bY(438);
    const vY = 120,
      qY = 260,
      BY = 1.15,
      VY = 1.2,
      yY = 2,
      pY = 1.08,
      ZY = .8,
      fY = .95,
      CY = 8,
      oY = "[\"')\\]\u300d\u300f\uff09]*",
      FY = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${oY}$`),
      xY = new RegExp(`[?\uff1f]${oY}$`),
      KY = new RegExp(`[!\uff01]${oY}$`),
      eY = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      DY = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      GY = new RegExp(`[${DY}]`),
      AY = new RegExp(`[${DY}]|[^${DY}]+`, "g"),
      LY = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function mY(YY) {
      let QY = 2166136261;
      for (let bY = 0; bY < YY.length; bY++) QY ^= YY.charCodeAt(bY), QY = Math.imul(QY, 16777619);
      return (QY >>> 0) / 4294967295 * 2 - 1
    }

    function PY(YY) {
      var QY;
      if (GY.test(YY)) return 1;
      const bY = YY.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        lY = bY.replace(/[^0-9]/g, "");
      if (lY.length > 0 && !/\p{L}/u.test(bY)) return Math.min(lY.length, 4);
      const HY = null !== (QY = bY.match(LY)) && void 0 !== QY ? QY : [];
      if (0 === HY.length) {
        var vY, qY;
        const YY = null !== (vY = null === (qY = bY.match(/\p{L}/gu)) || void 0 === qY ? void 0 : qY.length) && void 0 !== vY ? vY : 0;
        return 0 === YY ? 0 : Math.min(Math.max(1, Math.round(YY / 2.5)), CY)
      }
      const BY = bY.replace(/[^\p{L}]/gu, ""),
        VY = HY.length > 1 && "e" === HY.at(-1) && BY.endsWith("e") && !BY.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(YY.replace(/[^\p{L}]/gu, ""));
      return Math.min(HY.length - (VY ? 1 : 0), CY)
    }

    function rY(YY) {
      return YY.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function jY(YY) {
      const QY = YY.replace(/[^\p{L}]/gu, "");
      return QY.length >= 2 && QY === QY.toUpperCase() && QY !== QY.toLowerCase()
    }

    function cY(YY, QY) {
      var bY;
      const CY = QY && (0, lY.h)(QY),
        oY = null !== (bY = null === CY || void 0 === CY ? void 0 : CY.syllableMs) && void 0 !== bY ? bY : lY.b,
        DY = function(YY) {
          const QY = [];
          for (const lY of (0, HY.pc)(YY))
            if ("string" === typeof lY)
              for (const YY of lY.split(/(\s+)/)) {
                if ("" === YY) continue;
                if (/^\s+$/.test(YY)) {
                  QY.push({
                    kind: "space",
                    text: YY
                  });
                  continue
                }
                if (!GY.test(YY)) {
                  QY.push({
                    kind: "word",
                    text: YY,
                    delayMs: 0
                  });
                  continue
                }
                let lY = !0;
                for (const HY of null !== (bY = YY.match(AY)) && void 0 !== bY ? bY : []) {
                  var bY;
                  const YY = QY.at(-1);
                  lY || "word" !== (null === YY || void 0 === YY ? void 0 : YY.kind) || GY.test(HY) || /[\p{L}\p{N}]/u.test(HY) ? (lY || QY.push({
                    kind: "space",
                    text: "\u200b"
                  }), QY.push({
                    kind: "word",
                    text: HY,
                    delayMs: 0
                  }), lY = !1) : YY.text += HY
                }
              } else QY.push({
                kind: "icon",
                text: lY.icon,
                delayMs: 0
              });
          return QY
        }(YY),
        LY = [];
      let cY = [];
      for (const lY of DY) "space" !== lY.kind && (cY.push(lY), FY.test(lY.text) && (LY.push(cY), cY = []));
      LY.push(cY);
      const hY = [];
      let wY = 0;
      for (const lY of LY) {
        var dY, gY;
        const YY = null !== (dY = null === (gY = lY.at(-1)) || void 0 === gY ? void 0 : gY.text) && void 0 !== dY ? dY : "",
          QY = xY.test(YY),
          bY = KY.test(YY),
          HY = lY.map((YY => "word" === YY.kind ? PY(YY.text) : 1)),
          DY = HY.findLastIndex((YY => YY > 0));
        for (const [xY, KY] of lY.entries()) {
          const YY = "word" === KY.kind,
            lY = HY[xY];
          KY.delayMs = wY;
          for (let HY = 0; CY && HY < lY; HY++) {
            const {
              intonation: vY
            } = CY;
            let qY = DY > 0 ? -vY.declineSemitones * (xY / DY) : 0;
            qY += mY(`${rY(KY.text)}|${HY}`) * vY.variationSemitones;
            const FY = Math.min(1, vY.variationSemitones);
            let eY = CY.glideSemitones,
              GY = 1;
            bY && (qY += vY.exclaimLiftSemitones, GY *= BY), QY && xY === DY && (qY += vY.questionRiseSemitones * (lY > 1 ? .5 + .5 * HY / (lY - 1) : 1), HY === lY - 1 && (eY = Math.abs(eY) + vY.questionRiseSemitones / 2)), YY && jY(KY.text) && (qY += yY * FY, GY *= VY), lY > 1 && 0 === HY && (qY += ZY * FY, GY *= pY), hY.push({
              atMs: wY + HY * oY,
              semitones: qY,
              glideSemitones: eY,
              durationMs: HY < lY - 1 ? Math.min(CY.durationMs, oY * fY) : CY.durationMs,
              level: GY
            })
          }
          wY += lY * oY + (FY.test(KY.text) ? qY : eY.test(KY.text) ? vY : 0)
        }
      }
      return {
        pieces: DY.map((YY => "space" === YY.kind ? YY : "icon" === YY.kind ? {
          kind: "icon",
          icon: YY.text,
          delayMs: YY.delayMs
        } : {
          kind: "word",
          text: YY.text,
          delayMs: YY.delayMs
        })),
        blips: hY
      }
    }
    var hY = bY(1517),
      wY = bY(1561),
      dY = bY(2553);

    function gY(YY) {
      if ("string" === typeof YY) return YY;
      const QY = wY.g.get().getCurrentLanguageCode();
      return (0, hY.r)(QY, YY.translationKey, (0, hY.q)(YY.params, dY.d.shown))
    }

    function zY(YY) {
      const QY = void 0 === YY.voice ? null : (0, lY.k)(YY.voice),
        bY = QY && (0, lY.h)(QY);
      return {
        plan: cY(gY(YY.line), bY),
        synth: bY
      }
    }

    function iY(YY) {
      const QY = [];
      let bY = [];
      for (const [HY, vY] of YY.entries()) {
        var lY;
        "space" === vY.kind && (" " !== vY.text || "icon" !== (null === (lY = YY[HY + 1]) || void 0 === lY ? void 0 : lY.kind)) ? (bY.length > 0 && QY.push(bY), QY.push([vY]), bY = []) : bY.push(vY)
      }
      return bY.length > 0 && QY.push(bY), QY
    }
  },
  65583: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qQ
    });
    var lY = bY(962),
      HY = bY(105),
      vY = bY(3848),
      qY = bY(44493),
      BY = bY(65576),
      VY = bY(12541),
      yY = bY(44512);
    const pY = 16,
      ZY = Math.sqrt(16 / 24),
      fY = .05,
      CY = {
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
        blendMode: vY.g.Add,
        soft: !1,
        hold: .95
      },
      oY = {
        ...CY,
        life: [ZY, ZY],
        lift: -24,
        hold: .7
      };

    function FY(YY) {
      return Math.sqrt(2 * (YY / 4 - fY) / 24)
    }

    function xY(YY) {
      const QY = VY.f[YY];
      return 0 !== YY && !QY.model && !QY.aZ && !QY.transTex
    }
    const KY = {
        ...CY,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      eY = [0, 0, 0];
    var DY = function(YY) {
      return YY[YY.Free = 0] = "Free", YY[YY.Hanging = 1] = "Hanging", YY[YY.Falling = 2] = "Falling", YY
    }(DY || {});

    function GY() {
      return {
        xs: new Int32Array(pY),
        ys: new Int32Array(pY),
        zs: new Int32Array(pY),
        ceilings: new Uint16Array(pY)
      }
    }
    class AY {
      constructor(YY, QY) {
        this.lava = YY, this.fluidColumn = QY, this.hang = new BY.f(CY, 4, eY), this.land = new BY.f(KY, 4, eY), this.falls = Array.from({
          length: 33
        }, ((YY, QY) => new BY.f(function(YY) {
          if (0 === YY) return oY;
          const QY = FY(YY) + .05;
          return {
            ...oY,
            life: [QY, QY],
            hold: .9
          }
        }(QY), 4, eY))), this.live = GY(), this.count = 0, this.next = GY(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: DY.Free,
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
      consider(YY, QY, bY, lY) {
        let HY = bY;
        for (; HY > bY - 2 + 1 && this.lava[YY.getBlockId(QY, HY - 1, lY)];) HY--;
        const vY = HY - 1,
          qY = YY.getBlockId(QY, vY, lY);
        if (!(0, yY.g)(qY) || !this.dripsUnder(YY, QY, vY, lY)) return;
        this.seen++;
        const BY = this.seen <= pY ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (BY < pY) {
          const YY = this.next;
          YY.xs[BY] = QY, YY.ys[BY] = vY, YY.zs[BY] = lY, YY.ceilings[BY] = qY
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, pY);
        const YY = this.next;
        this.next = this.live, this.live = YY
      }
      update(YY, QY, bY) {
        this.active > 0 && this.step(YY, QY, bY), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * QY, 1), this.budget >= 1 && this.active < 4 && this.start(YY, bY) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const YY of this.drips) YY.phase = DY.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const YY of this.falls) YY.dispose()
      }
      dripsUnder(YY, QY, bY, lY) {
        return 0 === YY.getBlockId(QY, bY - 1, lY) && YY.isBlockInLoadedChunk(QY, bY - 1, lY)
      }
      start(YY, QY) {
        const bY = Math.floor(Math.random() * this.count),
          lY = this.live,
          HY = lY.xs[bY],
          vY = lY.ys[bY],
          BY = lY.zs[bY];
        if (YY.getBlockId(HY, vY, BY) !== lY.ceilings[bY] || !this.lava[YY.getBlockId(HY, vY + 1, BY)] || !this.dripsUnder(YY, HY, vY, BY)) return !1;
        const pY = this.drips.find((YY => YY.phase === DY.Free)),
          ZY = pY.at;
        if (ZY[0] = HY + .5 + .35 * (2 * Math.random() - 1), ZY[1] = vY - fY, ZY[2] = BY + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(YY, ZY, QY)) return !1;
        pY.phase = DY.Hanging, pY.timer = 2, pY.drop = 0, pY.speck = !1;
        let CY = 0;
        for (let fY = vY - 2; fY > vY - 1 - 8; fY--) {
          const QY = YY.getBlockId(HY, fY, BY);
          if (0 !== QY) {
            if (VY.f[QY].aZ) {
              const bY = !xY(CY) && QY < this.fluidColumn.length && YY.drawsLoweredFluidTops() ? this.fluidColumn[QY] & qY.d : 0;
              pY.drop = Math.ceil((16 * (vY - fY - 1) + bY) / 4);
              break
            }
            if (YY.isSolidToPlayerBlockId(QY)) {
              pY.speck = (0, yY.g)(QY), pY.drop = 4 * (vY - fY - (pY.speck ? 1 : 0));
              break
            }
            CY = QY
          } else CY = QY
        }
        return this.active++, !0
      }
      step(YY, QY, bY) {
        for (const lY of this.drips) {
          if (lY.phase === DY.Free) continue;
          if (lY.timer -= QY, lY.timer > 0) continue;
          if (lY.phase === DY.Hanging) {
            this.falls[lY.drop].emit(YY, lY.at, bY) && (lY.phase = DY.Falling, lY.timer = lY.drop ? FY(lY.drop) + .05 : ZY);
            continue
          }
          const HY = this.at;
          HY[0] = lY.at[0], HY[1] = lY.at[1] + fY - lY.drop / 4 + .03, HY[2] = lY.at[2], lY.speck && !this.land.emit(YY, HY, bY) || (lY.phase = DY.Free, this.active--)
        }
      }
    }
    var LY = bY(45546);
    class mY {
      constructor(YY, QY) {
        this.localPlayerId = YY, this.lava = QY, this.hold = new LY.e
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(YY, QY) {
        const bY = this.inLava(YY),
          lY = !bY && this.hold.isIn && YY.isAlive(this.localPlayerId) && this.bodyInLava(YY);
        return !!this.hold.update(bY, lY, QY) && (YY.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(YY) {
        this.hold.isIn && YY.setLavaMuffle(!1), this.hold.reset()
      }
      inLava(YY) {
        const QY = YY.getCameraPosition(),
          bY = Math.floor(QY[0]),
          lY = Math.floor(QY[1]),
          HY = Math.floor(QY[2]);
        return !!(Number.isFinite(bY) && Number.isFinite(lY) && Number.isFinite(HY)) && (0 !== this.lava[YY.getBlockId(bY, lY, HY)] && YY.isAlive(this.localPlayerId))
      }
      bodyInLava(YY) {
        const QY = YY.getPositionView(this.localPlayerId);
        if (!QY) return !1;
        const bY = Math.floor(QY[0]),
          lY = Math.floor(QY[1]),
          HY = Math.floor(QY[2]);
        return 0 !== this.lava[YY.getBlockId(bY, lY, HY)] || 0 !== this.lava[YY.getBlockId(bY, lY + 1, HY)]
      }
    }
    var PY = bY(912),
      rY = bY(12515),
      jY = bY(18);
    const cY = [.5, .75],
      hY = [.9, 1.1],
      wY = PY.f.Mf * PY.f.playerEyeToHeightRatio;
    class dY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zY;
        this.localPlayerId = YY, this.ambientLoops = QY, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          WY: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var YY, QY;
          null === (YY = this.loops[0]) || void 0 === YY || YY.setRelativeVolume(this.levels[0]), null === (QY = this.loops[1]) || void 0 === QY || QY.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(YY, QY, bY) {
        OY(this.ear, YY[0], YY[1] + wY, YY[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - QY, .001)), this.upStretch = Math.max(1, 9 / Math.max(bY + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(YY, QY, bY, lY) {
        if (!this.loopsOn) return;
        const HY = this.earSq(YY + .5, QY + 1, bY + .5);
        HY < this.nearestSq && (this.nearestSq = HY, OY(this.nearest, YY + .5, QY + 1, bY + .5), OY(this.nearestCell, YY, QY, bY), this.nearestId = lY)
      }
      endSweep(YY, QY, bY, lY) {
        const HY = this.nearestSq < 81;
        this.loopsOn && (HY || lY) ? (HY || (OY(this.nearest, this.ear[0], this.ear[1] - wY, this.ear[2]), this.nearestId = -1), this.loops[1] && iY(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < iY(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), uY(this.secondCell, this.firstCell), this.secondId = this.firstId, uY(this.second, this.placed[1])), this.place(YY, 0, this.nearest, lY ? .6 : 0), uY(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(YY, QY, bY) ? this.place(YY, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(YY, QY) {
        var bY;
        if (iY(QY[0], QY[1], QY[2], this.ear) > 36) return;
        const lY = (0, rY.f)("lavaPop");
        lY && (uY(this.popAt, QY), null === (bY = YY.playSound(this.localPlayerId, lY, WY(cY), WY(hY), this.popSettings)) || void 0 === bY || bY.setPannerAttr(gY))
      }
      loopAt(YY) {
        return this.loops[YY] ? this.placed[YY] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (jY.n.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (jY.n.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(YY, QY, bY) {
        let {
          xs: lY,
          ys: HY,
          zs: vY,
          blockIds: qY
        } = QY, BY = -1, VY = 81;
        for (let FY = 0; FY < bY; FY++) {
          const YY = lY[FY] + .5,
            QY = HY[FY] + 1,
            bY = vY[FY] + .5;
          if (iY(YY, QY, bY, this.nearest) < 25) continue;
          const qY = this.earSq(YY, QY, bY);
          qY < VY && (VY = qY, BY = FY)
        }
        const [yY, pY, ZY] = this.secondCell, [fY, CY, oY] = this.second;
        return !!(this.loops[1] && YY.getBlockId(yY, pY, ZY) === this.secondId && 0 === YY.getBlockId(yY, pY + 1, ZY) && iY(fY, CY, oY, this.nearest) >= 25 && Math.sqrt(this.earSq(fY, CY, oY)) < Math.min(9, Math.sqrt(VY) + 2)) || !(BY < 0) && (OY(this.secondCell, lY[BY], HY[BY], vY[BY]), this.secondId = qY[BY], OY(this.second, lY[BY] + .5, HY[BY] + 1, vY[BY] + .5), !0)
      }
      place(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const HY = Math.sqrt(this.earSq(bY[0], bY[1], bY[2])),
          vY = Math.max(0, Math.min(1, (9 - HY) / 5)),
          qY = Math.sqrt(iY(bY[0], bY[1] + wY, bY[2], this.ear)),
          BY = Math.max(lY, .6 * vY * Math.min(1, 4 / qY));
        uY(this.placed[QY], bY);
        const VY = this.loops[QY];
        VY ? Math.abs(BY - this.levels[QY]) > .002 && (this.levels[QY] = BY, VY.setRelativeVolume(BY)) : (this.levels[QY] = BY, this.loops[QY] = YY.playSound(this.localPlayerId, "lavaNear", BY, 1, void 0, !0), this.volumeWatch ??= jY.n.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= jY.n.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(YY, QY, bY) {
        const lY = QY - this.ear[1];
        return (YY - this.ear[0]) ** 2 + (lY * (lY > 0 ? this.upStretch : this.downStretch)) ** 2 + (bY - this.ear[2]) ** 2
      }
      stopLoop(YY) {
        var QY;
        null === (QY = this.loops[YY]) || void 0 === QY || QY.stop(), this.loops[YY] = null
      }
    }
    const gY = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function zY() {
      return !0
    }

    function iY(YY, QY, bY, lY) {
      return (YY - lY[0]) ** 2 + (QY - lY[1]) ** 2 + (bY - lY[2]) ** 2
    }

    function uY(YY, QY) {
      YY[0] = QY[0], YY[1] = QY[1], YY[2] = QY[2]
    }

    function OY(YY, QY, bY, lY) {
      YY[0] = QY, YY[1] = bY, YY[2] = lY
    }

    function WY(YY) {
      let [QY, bY] = YY;
      return QY + Math.random() * (bY - QY)
    }
    const tY = 17,
      EY = Math.ceil(4.25),
      UY = 64,
      NY = 6 - .3 * Math.SQRT2,
      IY = {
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
        blendMode: vY.g.Add,
        soft: !1
      },
      sY = {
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
        blendMode: vY.g.Add,
        soft: !1
      },
      nY = {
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
        blendMode: vY.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      MY = {
        ...nY,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      aY = [.45, 0, .45],
      XY = [.04, 0, .04],
      TY = [.08, 0, .08],
      RY = [.35, 0, .35];

    function SY(YY, QY) {
      return Math.ceil((QY * YY.life[1] + 1) * YY.count)
    }
    const JY = SY(IY, 4),
      kY = SY(sY, .5),
      YQ = SY(nY, .5),
      QQ = SY(MY, .6);

    function bQ(YY, QY, bY, lY, HY, vY, qY) {
      YY.xs[QY] = bY, YY.ys[QY] = lY, YY.zs[QY] = HY, YY.blockIds[QY] = vY, YY.surfaceYs[QY] = qY
    }

    function lQ() {
      return {
        xs: new Int32Array(UY),
        ys: new Int32Array(UY),
        zs: new Int32Array(UY),
        blockIds: new Uint16Array(UY),
        surfaceYs: new Float32Array(UY)
      }
    }
    class HQ {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = YY, this.sounds = QY, this.lava = new Uint8Array(65536), this.fluidColumn = (0, qY.m)(), this.embers = new BY.f(IY, JY, aY), this.pops = new BY.f(sY, kY, XY), this.popSmoke = new BY.f(nY, YQ, TY), this.smoke = new BY.f(MY, QQ, RY), this.drips = new AY(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = lQ(), this.count = 0, this.next = lQ(), this.seen = 0, this.nearLive = lQ(), this.nearCount = 0, this.nearNext = lQ(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(EY * tY), this.heights = new Int32Array(EY * tY), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const bY of (0, qY.g)("lava")) this.lava[bY] = 1;
        this.eye = QY ? new mY(YY, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(YY, QY) {
        this.frame++;
        const bY = YY.particlesEnabled();
        if (!bY && !this.sounds) return void this.reset(YY);
        const lY = this.eye;
        lY && (this.lavaNear || lY.busy) && lY.update(YY, performance.now()) && (this.lastSweepMs = -1 / 0);
        const HY = bY && this.drawsParticles;
        if (this.dripping && !HY && this.drips.reset(), this.dripping = HY, this.band < 4) this.sweepBand(YY);
        else {
          const QY = performance.now();
          if (QY - this.lastSweepMs >= 500) {
            const bY = YY.getPositionView(this.localPlayerId);
            if (!bY) return void this.reset(YY);
            this.lastSweepMs = QY, this.startSweep(bY), this.sweepBand(YY)
          }
        }
        const vY = Math.min(QY, 250) / 1e3;
        this.emit(YY, vY, bY), HY && this.drips.update(YY, vY, this.frame)
      }
      dispose(YY) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(YY)
      }
      reset(YY) {
        var QY, bY;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (QY = this.eye) || void 0 === QY || QY.reset(YY), null === (bY = this.sounds) || void 0 === bY || bY.stop()
      }
      startSweep(YY) {
        var QY;
        this.x0 = Math.floor(YY[0]) - 8, this.y0 = Math.floor(YY[1]) - 5, this.z0 = Math.floor(YY[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = YY[0], this.ear[1] = YY[1] + wY, this.ear[2] = YY[2], this.feetY = YY[1], this.band = 0, this.drips.beginSweep(), null === (QY = this.sounds) || void 0 === QY || QY.beginSweep(YY, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(YY) {
        const {
          ids: QY,
          heights: bY,
          next: lY,
          nearNext: HY,
          ear: vY,
          x0: BY,
          y0: VY
        } = this, yY = this.z0 + this.band * EY, pY = Math.min(yY + EY, this.z0 + tY), ZY = (pY - yY) * tY;
        YY.readColumnTops(BY, yY, BY + tY, pY, VY, VY + 5 + 3 + 1, this.lava, QY, bY);
        const fY = YY.drawsLoweredFluidTops();
        for (let KY = 0; KY < ZY; KY++) {
          var CY;
          const VY = QY[KY];
          if (0 === VY) continue;
          this.lavaSeen = !0;
          const pY = BY + KY % tY,
            ZY = bY[KY],
            oY = yY + Math.floor(KY / tY);
          if (this.dripping && this.drips.consider(YY, pY, ZY, oY), !YY.isBlockInLoadedChunk(pY, ZY + 1, oY) || 0 !== YY.getBlockId(pY, ZY + 1, oY)) continue;
          null === (CY = this.sounds) || void 0 === CY || CY.offer(pY, ZY, oY, VY), this.seen++;
          const FY = this.seen <= UY ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            xY = ZY + 1 - (fY ? (this.fluidColumn[VY] & qY.d) / 16 : 0);
          FY < UY && bQ(lY, FY, pY, ZY, oY, VY, xY);
          const eY = pY + .5 - vY[0],
            DY = oY + .5 - vY[2],
            GY = Math.max(Math.abs(xY - vY[1]), Math.abs(xY - this.feetY));
          if (eY * eY + GY * GY + DY * DY <= NY * NY) {
            this.nearSeen++;
            const YY = this.nearSeen <= UY ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            YY < UY && bQ(HY, YY, pY, ZY, oY, VY, xY)
          }
        }
        var oY, FY, xY;
        (this.band++, 4 === this.band) && (this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, UY), this.next = this.live, this.live = lY, this.nearCount = Math.min(this.nearSeen, UY), this.nearNext = this.nearLive, this.nearLive = HY, this.drips.endSweep(), null === (oY = this.sounds) || void 0 === oY || oY.endSweep(YY, lY, this.count, null !== (FY = null === (xY = this.eye) || void 0 === xY ? void 0 : xY.isInside) && void 0 !== FY && FY))
      }
      emit(YY, QY, bY) {
        const lY = this.count;
        if (0 === lY) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var HY;
        (this.emberBudget = vQ(this.emberBudget, lY, 3, 4, QY), this.popBudget = vQ(this.popBudget, this.nearCount, 14, .5, QY), this.smokeBudget = vQ(this.smokeBudget, lY, 6, .6, QY), bY && this.emberBudget >= 1 && this.pickCell(YY, this.live, lY, 0) && this.embers.emit(YY, this.centre, this.frame) && this.emberBudget--, bY && this.smokeBudget >= 1 && this.pickCell(YY, this.live, lY, 0) && this.smoke.emit(YY, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(YY, this.nearLive, this.nearCount, .3) && (!bY || this.pops.emit(YY, this.centre, this.frame))) && (bY && this.popSmoke.emit(YY, this.centre, this.frame), null === (HY = this.sounds) || void 0 === HY || HY.pop(YY, this.centre), this.popBudget--)
      }
      pickCell(YY, QY, bY, lY) {
        const HY = Math.floor(Math.random() * bY),
          vY = QY.xs[HY],
          qY = QY.ys[HY],
          BY = QY.zs[HY];
        if (YY.getBlockId(vY, qY, BY) !== QY.blockIds[HY] || 0 !== YY.getBlockId(vY, qY + 1, BY)) return !1;
        const VY = this.centre;
        return VY[0] = vY + .5 + lY * (2 * Math.random() - 1), VY[1] = QY.surfaceYs[HY], VY[2] = BY + .5 + lY * (2 * Math.random() - 1), !0
      }
    }

    function vQ(YY, QY, bY, lY, HY) {
      return Math.min(YY + Math.min(QY / bY, lY) * HY, 2)
    }

    function qQ(YY, QY) {
      let bY;
      const vY = new HQ(YY, new dY(YY, QY));
      return {
        onCreate(YY) {
          bY = YY,
            function() {
              return "undefined" !== typeof window && (YY = (0, HY.isMobile)(), QY = (0, lY.e)(), YY && null !== QY && BQ.has(QY));
              var YY, QY
            }() && vY.drawNoParticles()
        },
        onAfterRender(YY) {
          vY.onAfterRender(bY, YY)
        },
        onClose() {
          vY.dispose(bY)
        }
      }
    }
    const BQ = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  65576: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      f: () => vY
    });
    const lY = 1 / .6,
      HY = {
        kind: "smokePuff"
      };
    class vY {
      constructor(YY, QY, bY) {
        this.style = YY, this.capacity = QY, this.half = bY, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(YY, QY, bY) {
        var lY;
        let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (bY === this.lastFrame) return !1;
        if (this.lastFrame = bY, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const vY = null !== (lY = this.particles) && void 0 !== lY ? lY : this.make(YY, QY, bY);
        return vY && (vY.moveTo(QY, this.half), vY.emit(HY)), !0
      }
      make(YY, QY, bY) {
        if (bY - this.failedFrame < this.retryFrames && bY >= this.failedFrame) return null;
        const vY = YY.createParticles(function(YY, QY) {
          var bY;
          const [
            [vY, qY, BY],
            [VY, yY, pY]
          ] = YY.colours, [ZY, fY] = "number" === typeof YY.alpha ? [YY.alpha, YY.alpha] : YY.alpha, CY = {
            minColor: [vY, qY, BY, ZY],
            maxColor: [VY, yY, pY, fY]
          }, oY = [{
            timeFraction: 0,
            ...CY
          }];
          return YY.hold && oY.push({
            timeFraction: YY.hold,
            ...CY
          }), oY.push({
            timeFraction: 1,
            minColor: [vY, qY, BY, 0],
            maxColor: [VY, yY, pY, 0]
          }), {
            texture: null !== (bY = YY.texture) && void 0 !== bY ? bY : YY.soft ? HY : "square_particle",
            capacity: QY,
            minLifeTime: YY.life[0] / lY,
            maxLifeTime: YY.life[1] / lY,
            minEmitPower: YY.power[0] * lY,
            maxEmitPower: YY.power[1] * lY,
            minSize: YY.size[0],
            maxSize: YY.size[1],
            emitRate: 0,
            gravity: [0, YY.lift * lY * lY, 0],
            dir1: [-YY.spread, 1, -YY.spread],
            dir2: [YY.spread, 1, YY.spread],
            colorGradients: oY,
            blendMode: YY.blendMode
          }
        }(this.style, this.capacity), {
          pos: QY,
          half: this.half
        });
        return vY.isLive() ? (this.retryFrames = 0, this.particles = vY, vY) : (vY.dispose(), this.failedFrame = bY, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var YY;
        null === (YY = this.particles) || void 0 === YY || YY.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44493: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => KY,
      g: () => CY,
      h: () => ZY,
      l: () => BY,
      m: () => DY,
      p: () => VY,
      s: () => fY
    });
    var lY = bY(12653),
      HY = bY(12541);
    const vY = lY.k.map((YY => {
        const QY = (0, lY.i)(YY.source, YY.reach).map((YY => HY.f[YY].id)),
          bY = "water" === YY.family;
        return Object.freeze({
          name: YY.kind,
          family: YY.family,
          reach: YY.reach,
          stepTicks: bY ? 5 : 10,
          slopeDistance: bY ? 4 : 2,
          sourceId: HY.f[YY.source].id,
          fallingId: HY.f[(0, lY.f)(YY.source)].id,
          flowingIds: Object.freeze(QY),
          makesSources: bY,
          stillId: HY.f[YY.still].id
        })
      })),
      qY = new Map;
    for (const AY of vY) qY.set(AY.sourceId, Object.freeze({
      kind: AY,
      state: "source",
      distance: 0
    })), qY.set(AY.fallingId, Object.freeze({
      kind: AY,
      state: "falling",
      distance: 0
    })), AY.flowingIds.forEach(((YY, QY) => {
      qY.set(YY, Object.freeze({
        kind: AY,
        state: "flowing",
        distance: QY + 1
      }))
    }));

    function BY(YY) {
      return vY.find((QY => QY.name === YY))
    }

    function VY(YY) {
      return null === YY ? void 0 : qY.get(YY)
    }
    const yY = new Uint8Array(65536);
    for (const [AY, LY] of qY) yY[AY] = "source" === LY.state ? 1 : 2;
    const pY = new Map;
    for (const AY of vY) pY.set(AY.stillId, AY.family);

    function ZY(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = VY(YY)) || void 0 === bY ? void 0 : bY.kind.family) && void 0 !== QY ? QY : fY(YY)
    }

    function fY(YY) {
      var QY;
      return null === YY ? null : null !== (QY = pY.get(YY)) && void 0 !== QY ? QY : null
    }
    HY.f.Obsidian.id, HY.f["Messy Stone"].id;

    function CY(YY) {
      return vY.filter((QY => QY.family === YY)).flatMap((YY => [YY.stillId, YY.sourceId, YY.fallingId, ...YY.flowingIds]))
    }
    const oY = 2;

    function FY(YY, QY) {
      return QY && "water" === YY ? oY : 0
    }
    const xY = 64,
      KY = 15,
      eY = 128;

    function DY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GY() + 1,
        QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lY.d,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lY.c;
      const HY = new Uint8Array(YY);
      for (const lY of vY) {
        const vY = ("water" === lY.family ? 1 : 2) << 4,
          VY = QY && "water" === lY.family ? eY : 0,
          yY = vY | VY | FY(lY.family, QY);
        for (const QY of [lY.stillId, lY.sourceId]) QY < YY && (HY[QY] = yY);
        for (const QY of [lY.fallingId, ...lY.flowingIds]) QY < YY && (HY[QY] = bY ? vY | VY | xY | ("flowing" !== (BY = qY.get(QY)).state ? 0 : 2 + Math.round(12 * BY.distance / BY.kind.reach)) : yY)
      }
      var BY;
      return HY
    }

    function GY() {
      let YY = 0;
      for (const QY of vY) YY = Math.max(YY, QY.stillId, QY.sourceId, QY.fallingId, ...QY.flowingIds);
      return YY
    }
  },
  7531: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY,
      e: () => lY,
      g: () => vY,
      h: () => VY,
      k: () => qY
    });
    const lY = ["sine", "triangle", "square", "sawtooth"],
      HY = 55,
      vY = {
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

    function qY(YY) {
      return "string" !== typeof YY ? YY : Object.hasOwn(vY, YY) ? vY[YY] : null
    }

    function BY(YY, QY, bY) {
      return Math.min(bY, Math.max(QY, YY))
    }

    function VY(YY) {
      const QY = BY(YY.durationMs, 10, 500),
        bY = BY(YY.attackMs, 0, QY),
        {
          intonation: HY
        } = YY;
      return {
        waveform: lY.includes(YY.waveform) ? YY.waveform : "sine",
        pitchHz: BY(YY.pitchHz, 20, 4e3),
        glideSemitones: BY(YY.glideSemitones, -24, 24),
        durationMs: QY,
        attackMs: bY,
        releaseMs: BY(YY.releaseMs, 0, QY - bY),
        lowpassHz: null === YY.lowpassHz ? null : BY(YY.lowpassHz, 20, 2e4),
        volume: BY(YY.volume, 0, 2),
        intonation: {
          variationSemitones: BY(HY.variationSemitones, 0, 6),
          declineSemitones: BY(HY.declineSemitones, 0, 12),
          questionRiseSemitones: BY(HY.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: BY(HY.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: BY(YY.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);