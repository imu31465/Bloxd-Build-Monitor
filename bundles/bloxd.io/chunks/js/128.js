export const id = 128;
export const ids = [128];
export const modules = {
  7600: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => KD,
      g: () => mD
    });
    var kD = FD(7608),
      sD = FD(414);
    const UD = 120,
      xD = 260,
      dD = 1.15,
      uD = 1.2,
      pD = 2,
      zD = 1.08,
      jD = .8,
      tD = .95,
      eD = 8,
      yD = "[\"')\\]\u300d\u300f\uff09]*",
      hD = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yD}$`),
      rD = new RegExp(`[?\uff1f]${yD}$`),
      GD = new RegExp(`[!\uff01]${yD}$`),
      BD = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      LD = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      SD = new RegExp(`[${LD}]`),
      fD = new RegExp(`[${LD}]|[^${LD}]+`, "g"),
      nD = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function qD(DD) {
      let JD = 2166136261;
      for (let FD = 0; FD < DD.length; FD++) JD ^= DD.charCodeAt(FD), JD = Math.imul(JD, 16777619);
      return (JD >>> 0) / 4294967295 * 2 - 1
    }

    function ID(DD) {
      var JD;
      if (SD.test(DD)) return 1;
      const FD = DD.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        kD = FD.replace(/[^0-9]/g, "");
      if (kD.length > 0 && !/\p{L}/u.test(FD)) return Math.min(kD.length, 4);
      const sD = null !== (JD = FD.match(nD)) && void 0 !== JD ? JD : [];
      if (0 === sD.length) {
        var UD, xD;
        const DD = null !== (UD = null === (xD = FD.match(/\p{L}/gu)) || void 0 === xD ? void 0 : xD.length) && void 0 !== UD ? UD : 0;
        return 0 === DD ? 0 : Math.min(Math.max(1, Math.round(DD / 2.5)), eD)
      }
      const dD = FD.replace(/[^\p{L}]/gu, ""),
        uD = sD.length > 1 && "e" === sD.at(-1) && dD.endsWith("e") && !dD.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(DD.replace(/[^\p{L}]/gu, ""));
      return Math.min(sD.length - (uD ? 1 : 0), eD)
    }

    function cD(DD) {
      return DD.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function CD(DD) {
      const JD = DD.replace(/[^\p{L}]/gu, "");
      return JD.length >= 2 && JD === JD.toUpperCase() && JD !== JD.toLowerCase()
    }

    function ZD(DD, JD) {
      var FD;
      const eD = JD && (0, kD.n)(JD),
        yD = null !== (FD = null === eD || void 0 === eD ? void 0 : eD.syllableMs) && void 0 !== FD ? FD : kD.c,
        LD = function(DD) {
          const JD = [];
          for (const kD of (0, sD.oc)(DD))
            if ("string" === typeof kD)
              for (const DD of kD.split(/(\s+)/)) {
                if ("" === DD) continue;
                if (/^\s+$/.test(DD)) {
                  JD.push({
                    kind: "space",
                    text: DD
                  });
                  continue
                }
                if (!SD.test(DD)) {
                  JD.push({
                    kind: "word",
                    text: DD,
                    delayMs: 0
                  });
                  continue
                }
                let kD = !0;
                for (const sD of null !== (FD = DD.match(fD)) && void 0 !== FD ? FD : []) {
                  var FD;
                  const DD = JD.at(-1);
                  kD || "word" !== (null === DD || void 0 === DD ? void 0 : DD.kind) || SD.test(sD) || /[\p{L}\p{N}]/u.test(sD) ? (kD || JD.push({
                    kind: "space",
                    text: "\u200b"
                  }), JD.push({
                    kind: "word",
                    text: sD,
                    delayMs: 0
                  }), kD = !1) : DD.text += sD
                }
              } else JD.push({
                kind: "icon",
                text: kD.icon,
                delayMs: 0
              });
          return JD
        }(DD),
        nD = [];
      let ZD = [];
      for (const kD of LD) "space" !== kD.kind && (ZD.push(kD), hD.test(kD.text) && (nD.push(ZD), ZD = []));
      nD.push(ZD);
      const VD = [];
      let bD = 0;
      for (const kD of nD) {
        var TD, iD;
        const DD = null !== (TD = null === (iD = kD.at(-1)) || void 0 === iD ? void 0 : iD.text) && void 0 !== TD ? TD : "",
          JD = rD.test(DD),
          FD = GD.test(DD),
          sD = kD.map((DD => "word" === DD.kind ? ID(DD.text) : 1)),
          LD = sD.findLastIndex((DD => DD > 0));
        for (const [rD, GD] of kD.entries()) {
          const DD = "word" === GD.kind,
            kD = sD[rD];
          GD.delayMs = bD;
          for (let sD = 0; eD && sD < kD; sD++) {
            const {
              intonation: UD
            } = eD;
            let xD = LD > 0 ? -UD.declineSemitones * (rD / LD) : 0;
            xD += qD(`${cD(GD.text)}|${sD}`) * UD.variationSemitones;
            const hD = Math.min(1, UD.variationSemitones);
            let BD = eD.glideSemitones,
              SD = 1;
            FD && (xD += UD.exclaimLiftSemitones, SD *= dD), JD && rD === LD && (xD += UD.questionRiseSemitones * (kD > 1 ? .5 + .5 * sD / (kD - 1) : 1), sD === kD - 1 && (BD = Math.abs(BD) + UD.questionRiseSemitones / 2)), DD && CD(GD.text) && (xD += pD * hD, SD *= uD), kD > 1 && 0 === sD && (xD += jD * hD, SD *= zD), VD.push({
              atMs: bD + sD * yD,
              semitones: xD,
              glideSemitones: BD,
              durationMs: sD < kD - 1 ? Math.min(eD.durationMs, yD * tD) : eD.durationMs,
              level: SD
            })
          }
          bD += kD * yD + (hD.test(GD.text) ? xD : BD.test(GD.text) ? UD : 0)
        }
      }
      return {
        pieces: LD.map((DD => "space" === DD.kind ? DD : "icon" === DD.kind ? {
          kind: "icon",
          icon: DD.text,
          delayMs: DD.delayMs
        } : {
          kind: "word",
          text: DD.text,
          delayMs: DD.delayMs
        })),
        blips: VD
      }
    }
    var VD = FD(1447),
      bD = FD(1495),
      TD = FD(2719);

    function iD(DD) {
      if ("string" === typeof DD) return DD;
      const JD = bD.g.get().getCurrentLanguageCode();
      return (0, VD.x)(JD, DD.translationKey, (0, VD.u)(DD.params, TD.b.shown))
    }

    function mD(DD) {
      const JD = void 0 === DD.voice ? null : (0, kD.p)(DD.voice),
        FD = JD && (0, kD.n)(JD);
      return {
        plan: ZD(iD(DD.line), FD),
        synth: FD
      }
    }

    function KD(DD) {
      const JD = [];
      let FD = [];
      for (const [sD, UD] of DD.entries()) {
        var kD;
        "space" === UD.kind && (" " !== UD.text || "icon" !== (null === (kD = DD[sD + 1]) || void 0 === kD ? void 0 : kD.kind)) ? (FD.length > 0 && JD.push(FD), JD.push([UD]), FD = []) : FD.push(UD)
      }
      return FD.length > 0 && JD.push(FD), JD
    }
  },
  66281: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => pJ
    });
    var kD = FD(905),
      sD = FD(105),
      UD = FD(3853),
      xD = FD(45406),
      dD = FD(66278),
      uD = FD(46516);
    class pD {
      constructor() {
        this.bounds = new Int32Array(6 * uD.f), this.next = new Float64Array(4 * uD.f), this.sent = new Float64Array(4 * uD.f), this.aY = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      Zj(DD, JD, FD, kD, sD) {
        this.midX = DD + kD / 2, this.midY = JD + sD / 2, this.midZ = FD + kD / 2;
        const UD = this.bounds;
        for (let xD = 0; xD < UD.length; xD += 6) UD[xD] = UD[xD + 1] = UD[xD + 2] = 2147483647, UD[xD + 3] = UD[xD + 4] = UD[xD + 5] = -2147483648
      }
      add(DD, JD, FD, kD) {
        const sD = (DD >= this.midX ? 1 : 0) | (FD >= this.midY ? 2 : 0) | (kD >= this.midZ ? 4 : 0),
          UD = this.bounds,
          xD = 6 * sD;
        UD[xD] = Math.min(UD[xD], DD), UD[xD + 1] = Math.min(UD[xD + 1], JD), UD[xD + 2] = Math.min(UD[xD + 2], kD), UD[xD + 3] = Math.max(UD[xD + 3], DD), UD[xD + 4] = Math.max(UD[xD + 4], FD), UD[xD + 5] = Math.max(UD[xD + 5], kD)
      }
      finish(DD) {
        const JD = this.bounds,
          FD = this.next;
        FD.fill(0);
        let kD = 0;
        for (let sD = 0; sD < JD.length; sD += 6) {
          if (JD[sD] > JD[sD + 3]) continue;
          const DD = JD[sD + 3] + 1 - JD[sD],
            UD = JD[sD + 4] + 1 - JD[sD + 1],
            xD = JD[sD + 5] + 1 - JD[sD + 2],
            dD = 4 * kD;
          FD[dD] = JD[sD] + DD / 2, FD[dD + 1] = JD[sD + 1] + UD / 2, FD[dD + 2] = JD[sD + 2] + xD / 2, FD[dD + 3] = Math.sqrt(DD * DD + UD * UD + xD * xD) / 2 + 8, kD++
        }
        this.send(DD, kD)
      }
      clear(DD) {
        this.next.fill(0), this.send(DD, 0)
      }
      send(DD, JD) {
        const {
          next: FD,
          sent: kD
        } = this;
        let sD = JD === this.aY;
        for (let UD = 0; sD && UD < FD.length; UD++) sD = FD[UD] === kD[UD];
        sD || (kD.set(FD), this.aY = JD, DD.setLavaLights(kD, JD))
      }
    }
    var zD = FD(12684),
      jD = FD(45434);
    const tD = 16,
      eD = Math.sqrt(16 / 24),
      yD = .05,
      hD = {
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
        blendMode: UD.e.Add,
        soft: !1,
        hold: .95
      },
      rD = {
        ...hD,
        life: [eD, eD],
        lift: -24,
        hold: .7
      };

    function GD(DD) {
      return Math.sqrt(2 * (DD / 4 - yD) / 24)
    }

    function BD(DD) {
      const JD = zD.h[DD];
      return 0 !== DD && !JD.model && !JD.st && !JD.transTex
    }
    const LD = {
        ...hD,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      SD = [0, 0, 0];
    var fD = function(DD) {
      return DD[DD.Free = 0] = "Free", DD[DD.Hanging = 1] = "Hanging", DD[DD.Falling = 2] = "Falling", DD
    }(fD || {});

    function nD() {
      return {
        xs: new Int32Array(tD),
        ys: new Int32Array(tD),
        zs: new Int32Array(tD),
        ceilings: new Uint16Array(tD)
      }
    }
    class qD {
      constructor(DD, JD) {
        this.lava = DD, this.fluidColumn = JD, this.hang = new dD.g(hD, 4, SD), this.land = new dD.g(LD, 4, SD), this.falls = Array.from({
          length: 33
        }, ((DD, JD) => new dD.g(function(DD) {
          if (0 === DD) return rD;
          const JD = GD(DD) + .05;
          return {
            ...rD,
            life: [JD, JD],
            hold: .9
          }
        }(JD), 4, SD))), this.live = nD(), this.count = 0, this.next = nD(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: fD.Free,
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
      consider(DD, JD, FD, kD) {
        let sD = FD;
        for (; sD > FD - 2 + 1 && this.lava[DD.getBlockId(JD, sD - 1, kD)];) sD--;
        const UD = sD - 1,
          xD = DD.getBlockId(JD, UD, kD);
        if (!(0, jD.d)(xD) || !this.dripsUnder(DD, JD, UD, kD)) return;
        this.seen++;
        const dD = this.seen <= tD ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (dD < tD) {
          const DD = this.next;
          DD.xs[dD] = JD, DD.ys[dD] = UD, DD.zs[dD] = kD, DD.ceilings[dD] = xD
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, tD);
        const DD = this.next;
        this.next = this.live, this.live = DD
      }
      update(DD, JD, FD) {
        this.active > 0 && this.step(DD, JD, FD), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * JD, 1), this.budget >= 1 && this.active < 4 && this.start(DD, FD) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const DD of this.drips) DD.phase = fD.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const DD of this.falls) DD.dispose()
      }
      dripsUnder(DD, JD, FD, kD) {
        return 0 === DD.getBlockId(JD, FD - 1, kD) && DD.isBlockInLoadedChunk(JD, FD - 1, kD)
      }
      start(DD, JD) {
        const FD = Math.floor(Math.random() * this.count),
          kD = this.live,
          sD = kD.xs[FD],
          UD = kD.ys[FD],
          dD = kD.zs[FD];
        if (DD.getBlockId(sD, UD, dD) !== kD.ceilings[FD] || !this.lava[DD.getBlockId(sD, UD + 1, dD)] || !this.dripsUnder(DD, sD, UD, dD)) return !1;
        const uD = this.drips.find((DD => DD.phase === fD.Free)),
          pD = uD.at;
        if (pD[0] = sD + .5 + .35 * (2 * Math.random() - 1), pD[1] = UD - yD, pD[2] = dD + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(DD, pD, JD)) return !1;
        uD.phase = fD.Hanging, uD.timer = 2, uD.drop = 0, uD.speck = !1;
        let tD = 0;
        for (let eD = UD - 2; eD > UD - 1 - 8; eD--) {
          const JD = DD.getBlockId(sD, eD, dD);
          if (0 !== JD) {
            if (zD.h[JD].st) {
              const FD = !BD(tD) && JD < this.fluidColumn.length && DD.drawsLoweredFluidTops() ? this.fluidColumn[JD] & xD.c : 0;
              uD.drop = Math.ceil((16 * (UD - eD - 1) + FD) / 4);
              break
            }
            if (DD.isSolidToPlayerBlockId(JD)) {
              uD.speck = (0, jD.d)(JD), uD.drop = 4 * (UD - eD - (uD.speck ? 1 : 0));
              break
            }
            tD = JD
          } else tD = JD
        }
        return this.active++, !0
      }
      step(DD, JD, FD) {
        for (const kD of this.drips) {
          if (kD.phase === fD.Free) continue;
          if (kD.timer -= JD, kD.timer > 0) continue;
          if (kD.phase === fD.Hanging) {
            this.falls[kD.drop].emit(DD, kD.at, FD) && (kD.phase = fD.Falling, kD.timer = kD.drop ? GD(kD.drop) + .05 : eD);
            continue
          }
          const sD = this.at;
          sD[0] = kD.at[0], sD[1] = kD.at[1] + yD - kD.drop / 4 + .03, sD[2] = kD.at[2], kD.speck && !this.land.emit(DD, sD, FD) || (kD.phase = fD.Free, this.active--)
        }
      }
    }
    class ID {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = DD, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(DD, JD, FD) {
        if (DD === this.in) return !1;
        if (this.in = DD, DD) {
          const DD = FD - this.outSinceMs;
          return this.fresh = Number.isNaN(DD) || DD >= 1e3 - this.marginMs, this.inSinceMs = FD, !1
        }
        const kD = FD - this.inSinceMs;
        this.outSinceMs = FD;
        const sD = this.marginMs;
        return JD && kD >= 250 - sD && (this.fresh || kD >= 1500 - sD)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class cD {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(DD, JD, FD) {
        return DD ? (this.outSinceMs = -1 / 0, this.redip && FD - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = FD), FD - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = FD), FD - this.outSinceMs >= (JD ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = FD), !1))
      }
      lift(DD) {
        this.reset(), this.redip = !0, this.dryFromMs = DD
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class CD {
      constructor(DD, JD) {
        this.localPlayerId = DD, this.lava = JD, this.hold = new cD, this.surface = new ID(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(DD, JD) {
        const FD = this.inLava(DD);
        if (this.surface.update(FD, !0, JD) && this.hold.isIn) return this.hold.lift(JD), DD.setLavaMuffle(!1), !0;
        const kD = !FD && this.hold.isIn && DD.isAlive(this.localPlayerId) && this.bodyInLava(DD);
        return !!this.hold.update(FD, kD, JD) && (DD.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(DD) {
        this.hold.isIn && DD.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(DD) {
        const JD = DD.getCameraPosition(),
          FD = Math.floor(JD[0]),
          kD = Math.floor(JD[1]),
          sD = Math.floor(JD[2]);
        return !!(Number.isFinite(FD) && Number.isFinite(kD) && Number.isFinite(sD)) && (0 !== this.lava[DD.getBlockId(FD, kD, sD)] && DD.isAlive(this.localPlayerId))
      }
      bodyInLava(DD) {
        const JD = DD.getPositionView(this.localPlayerId);
        if (!JD) return !1;
        const FD = Math.floor(JD[0]),
          kD = Math.floor(JD[1]),
          sD = Math.floor(JD[2]);
        return 0 !== this.lava[DD.getBlockId(FD, kD, sD)] || 0 !== this.lava[DD.getBlockId(FD, kD + 1, sD)]
      }
    }
    var ZD = FD(870),
      VD = FD(12619),
      bD = FD(22);
    const TD = [.5, .75],
      iD = [.9, 1.1],
      mD = ZD.g.ke * ZD.g.playerEyeToHeightRatio;
    class KD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YD;
        this.localPlayerId = DD, this.ambientLoops = JD, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          ss: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var DD, JD;
          null === (DD = this.loops[0]) || void 0 === DD || DD.setRelativeVolume(this.levels[0]), null === (JD = this.loops[1]) || void 0 === JD || JD.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(DD, JD, FD) {
        aD(this.ear, DD[0], DD[1] + mD, DD[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - JD, .001)), this.upStretch = Math.max(1, 9 / Math.max(FD + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(DD, JD, FD, kD) {
        if (!this.loopsOn) return;
        const sD = this.earSq(DD + .5, JD + 1, FD + .5);
        sD < this.nearestSq && (this.nearestSq = sD, aD(this.nearest, DD + .5, JD + 1, FD + .5), aD(this.nearestCell, DD, JD, FD), this.nearestId = kD)
      }
      endSweep(DD, JD, FD, kD) {
        const sD = this.nearestSq < 81;
        this.loopsOn && (sD || kD) ? (sD || (aD(this.nearest, this.ear[0], this.ear[1] - mD, this.ear[2]), this.nearestId = -1), this.loops[1] && MD(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < MD(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), ND(this.secondCell, this.firstCell), this.secondId = this.firstId, ND(this.second, this.placed[1])), this.place(DD, 0, this.nearest, kD ? .6 : 0), ND(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(DD, JD, FD) ? this.place(DD, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(DD, JD) {
        var FD;
        if (MD(JD[0], JD[1], JD[2], this.ear) > 36) return;
        const kD = (0, VD.i)("lavaPop");
        kD && (ND(this.popAt, JD), null === (FD = DD.playSound(this.localPlayerId, kD, RD(TD), RD(iD), this.popSettings)) || void 0 === FD || FD.setPannerAttr(ED))
      }
      loopAt(DD) {
        return this.loops[DD] ? this.placed[DD] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (bD.h.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (bD.h.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(DD, JD, FD) {
        let {
          xs: kD,
          ys: sD,
          zs: UD,
          blockIds: xD
        } = JD, dD = -1, uD = 81;
        for (let hD = 0; hD < FD; hD++) {
          const DD = kD[hD] + .5,
            JD = sD[hD] + 1,
            FD = UD[hD] + .5;
          if (MD(DD, JD, FD, this.nearest) < 25) continue;
          const xD = this.earSq(DD, JD, FD);
          xD < uD && (uD = xD, dD = hD)
        }
        const [pD, zD, jD] = this.secondCell, [tD, eD, yD] = this.second;
        return !!(this.loops[1] && DD.getBlockId(pD, zD, jD) === this.secondId && 0 === DD.getBlockId(pD, zD + 1, jD) && MD(tD, eD, yD, this.nearest) >= 25 && Math.sqrt(this.earSq(tD, eD, yD)) < Math.min(9, Math.sqrt(uD) + 2)) || !(dD < 0) && (aD(this.secondCell, kD[dD], sD[dD], UD[dD]), this.secondId = xD[dD], aD(this.second, kD[dD] + .5, sD[dD] + 1, UD[dD] + .5), !0)
      }
      place(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sD = Math.sqrt(this.earSq(FD[0], FD[1], FD[2])),
          UD = Math.max(0, Math.min(1, (9 - sD) / 5)),
          xD = Math.sqrt(MD(FD[0], FD[1] + mD, FD[2], this.ear)),
          dD = Math.max(kD, .6 * UD * Math.min(1, 4 / xD));
        ND(this.placed[JD], FD);
        const uD = this.loops[JD];
        uD ? Math.abs(dD - this.levels[JD]) > .002 && (this.levels[JD] = dD, uD.setRelativeVolume(dD)) : (this.levels[JD] = dD, this.loops[JD] = DD.playSound(this.localPlayerId, "lavaNear", dD, 1, void 0, !0), this.volumeWatch ??= bD.h.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= bD.h.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(DD, JD, FD) {
        const kD = JD - this.ear[1];
        return (DD - this.ear[0]) ** 2 + (kD * (kD > 0 ? this.upStretch : this.downStretch)) ** 2 + (FD - this.ear[2]) ** 2
      }
      stopLoop(DD) {
        var JD;
        null === (JD = this.loops[DD]) || void 0 === JD || JD.stop(), this.loops[DD] = null
      }
    }
    const ED = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function YD() {
      return !0
    }

    function MD(DD, JD, FD, kD) {
      return (DD - kD[0]) ** 2 + (JD - kD[1]) ** 2 + (FD - kD[2]) ** 2
    }

    function ND(DD, JD) {
      DD[0] = JD[0], DD[1] = JD[1], DD[2] = JD[2]
    }

    function aD(DD, JD, FD, kD) {
      DD[0] = JD, DD[1] = FD, DD[2] = kD
    }

    function RD(DD) {
      let [JD, FD] = DD;
      return JD + Math.random() * (FD - JD)
    }
    const HD = 17,
      oD = Math.ceil(4.25),
      gD = 64,
      vD = 6 - .3 * Math.SQRT2,
      PD = {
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
        blendMode: UD.e.Add,
        soft: !1
      },
      lD = {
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
        blendMode: UD.e.Add,
        soft: !1
      },
      OD = {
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
        blendMode: UD.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      QD = {
        ...OD,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      XD = [.45, 0, .45],
      wD = [.04, 0, .04],
      WD = [.08, 0, .08],
      AD = [.35, 0, .35];

    function DJ(DD, JD) {
      return Math.ceil((JD * DD.life[1] + 1) * DD.count)
    }
    const JJ = DJ(PD, 4),
      FJ = DJ(lD, .5),
      kJ = DJ(OD, .5),
      sJ = DJ(QD, .6);

    function UJ(DD, JD, FD, kD, sD, UD, xD) {
      DD.xs[JD] = FD, DD.ys[JD] = kD, DD.zs[JD] = sD, DD.blockIds[JD] = UD, DD.surfaceYs[JD] = xD
    }

    function xJ() {
      return {
        xs: new Int32Array(gD),
        ys: new Int32Array(gD),
        zs: new Int32Array(gD),
        blockIds: new Uint16Array(gD),
        surfaceYs: new Float32Array(gD)
      }
    }
    class dJ {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = DD, this.sounds = JD, this.lava = new Uint8Array(65536), this.fluidColumn = (0, xD.n)(), this.embers = new dD.g(PD, JJ, XD), this.pops = new dD.g(lD, FJ, wD), this.popSmoke = new dD.g(OD, kJ, WD), this.smoke = new dD.g(QD, sJ, AD), this.drips = new qD(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = xJ(), this.count = 0, this.next = xJ(), this.seen = 0, this.nearLive = xJ(), this.nearCount = 0, this.nearNext = xJ(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(oD * HD), this.heights = new Int32Array(oD * HD), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new pD;
        for (const FD of (0, xD.d)("lava")) this.lava[FD] = 1;
        this.eye = JD ? new CD(DD, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(DD, JD) {
        this.frame++;
        const FD = DD.particlesEnabled();
        if (!FD && !this.sounds) return void this.reset(DD);
        const kD = this.eye;
        kD && (this.lavaNear || kD.busy) && kD.update(DD, performance.now()) && (this.lastSweepMs = -1 / 0);
        const sD = FD && this.drawsParticles;
        if (this.dripping && !sD && this.drips.reset(), this.dripping = sD, this.band < 4) this.sweepBand(DD);
        else {
          const JD = performance.now();
          if (JD - this.lastSweepMs >= 500) {
            const FD = DD.getPositionView(this.localPlayerId);
            if (!FD) return void this.reset(DD);
            this.lastSweepMs = JD, this.startSweep(FD), this.sweepBand(DD)
          }
        }
        const UD = Math.min(JD, 250) / 1e3;
        this.emit(DD, UD, FD), sD && this.drips.update(DD, UD, this.frame)
      }
      dispose(DD) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(DD)
      }
      reset(DD) {
        var JD, FD;
        this.lights.clear(DD), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (JD = this.eye) || void 0 === JD || JD.reset(DD), null === (FD = this.sounds) || void 0 === FD || FD.stop()
      }
      startSweep(DD) {
        var JD;
        this.x0 = Math.floor(DD[0]) - 8, this.y0 = Math.floor(DD[1]) - 5, this.z0 = Math.floor(DD[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = DD[0], this.ear[1] = DD[1] + mD, this.ear[2] = DD[2], this.feetY = DD[1], this.band = 0, this.lights.Zj(this.x0, this.y0, this.z0, HD, 9), this.drips.beginSweep(), null === (JD = this.sounds) || void 0 === JD || JD.beginSweep(DD, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(DD) {
        const {
          ids: JD,
          heights: FD,
          next: kD,
          nearNext: sD,
          ear: UD,
          x0: dD,
          y0: uD
        } = this, pD = this.z0 + this.band * oD, zD = Math.min(pD + oD, this.z0 + HD), jD = (zD - pD) * HD;
        DD.readColumnTops(dD, pD, dD + HD, zD, uD, uD + 9, this.lava, JD, FD);
        const tD = DD.drawsLoweredFluidTops();
        for (let GD = 0; GD < jD; GD++) {
          var eD;
          const zD = JD[GD];
          if (0 === zD) continue;
          this.lavaSeen = !0;
          const jD = dD + GD % HD,
            yD = FD[GD],
            hD = pD + Math.floor(GD / HD);
          if (this.lights.add(jD, uD, yD, hD), this.dripping && this.drips.consider(DD, jD, yD, hD), !DD.isBlockInLoadedChunk(jD, yD + 1, hD) || 0 !== DD.getBlockId(jD, yD + 1, hD)) continue;
          null === (eD = this.sounds) || void 0 === eD || eD.offer(jD, yD, hD, zD), this.seen++;
          const rD = this.seen <= gD ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            BD = yD + 1 - (tD ? (this.fluidColumn[zD] & xD.c) / 16 : 0);
          rD < gD && UJ(kD, rD, jD, yD, hD, zD, BD);
          const LD = jD + .5 - UD[0],
            SD = hD + .5 - UD[2],
            fD = Math.max(Math.abs(BD - UD[1]), Math.abs(BD - this.feetY));
          if (LD * LD + fD * fD + SD * SD <= vD * vD) {
            this.nearSeen++;
            const DD = this.nearSeen <= gD ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            DD < gD && UJ(sD, DD, jD, yD, hD, zD, BD)
          }
        }
        var yD, hD, rD;
        (this.band++, 4 === this.band) && (this.lights.finish(DD), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, gD), this.next = this.live, this.live = kD, this.nearCount = Math.min(this.nearSeen, gD), this.nearNext = this.nearLive, this.nearLive = sD, this.drips.endSweep(), null === (yD = this.sounds) || void 0 === yD || yD.endSweep(DD, kD, this.count, null !== (hD = null === (rD = this.eye) || void 0 === rD ? void 0 : rD.isInside) && void 0 !== hD && hD))
      }
      emit(DD, JD, FD) {
        const kD = this.count;
        if (0 === kD) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var sD;
        (this.emberBudget = uJ(this.emberBudget, kD, 3, 4, JD), this.popBudget = uJ(this.popBudget, this.nearCount, 14, .5, JD), this.smokeBudget = uJ(this.smokeBudget, kD, 6, .6, JD), FD && this.emberBudget >= 1 && this.pickCell(DD, this.live, kD, 0) && this.embers.emit(DD, this.centre, this.frame) && this.emberBudget--, FD && this.smokeBudget >= 1 && this.pickCell(DD, this.live, kD, 0) && this.smoke.emit(DD, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(DD, this.nearLive, this.nearCount, .3) && (!FD || this.pops.emit(DD, this.centre, this.frame))) && (FD && this.popSmoke.emit(DD, this.centre, this.frame), null === (sD = this.sounds) || void 0 === sD || sD.pop(DD, this.centre), this.popBudget--)
      }
      pickCell(DD, JD, FD, kD) {
        const sD = Math.floor(Math.random() * FD),
          UD = JD.xs[sD],
          xD = JD.ys[sD],
          dD = JD.zs[sD];
        if (DD.getBlockId(UD, xD, dD) !== JD.blockIds[sD] || 0 !== DD.getBlockId(UD, xD + 1, dD)) return !1;
        const uD = this.centre;
        return uD[0] = UD + .5 + kD * (2 * Math.random() - 1), uD[1] = JD.surfaceYs[sD], uD[2] = dD + .5 + kD * (2 * Math.random() - 1), !0
      }
    }

    function uJ(DD, JD, FD, kD, sD) {
      return Math.min(DD + Math.min(JD / FD, kD) * sD, 2)
    }

    function pJ(DD, JD) {
      let FD;
      const UD = new dJ(DD, new KD(DD, JD));
      return {
        onCreate(DD) {
          FD = DD,
            function() {
              return "undefined" !== typeof window && (DD = (0, sD.isMobile)(), JD = (0, kD.c)(), DD && null !== JD && zJ.has(JD));
              var DD, JD
            }() && UD.drawNoParticles()
        },
        onAfterRender(DD) {
          UD.onAfterRender(FD, DD)
        },
        onClose() {
          UD.dispose(FD)
        }
      }
    }
    const zJ = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  66278: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      g: () => UD
    });
    const kD = 1 / .6,
      sD = {
        kind: "smokePuff"
      };
    class UD {
      constructor(DD, JD, FD) {
        this.style = DD, this.capacity = JD, this.half = FD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(DD, JD, FD) {
        var kD;
        let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (FD === this.lastFrame) return !1;
        if (this.lastFrame = FD, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const UD = null !== (kD = this.particles) && void 0 !== kD ? kD : this.make(DD, JD, FD);
        return UD && (UD.moveTo(JD, this.half), UD.emit(sD)), !0
      }
      make(DD, JD, FD) {
        if (FD - this.failedFrame < this.retryFrames && FD >= this.failedFrame) return null;
        const UD = DD.createParticles(function(DD, JD) {
          var FD;
          const [
            [UD, xD, dD],
            [uD, pD, zD]
          ] = DD.colours, [jD, tD] = "number" === typeof DD.alpha ? [DD.alpha, DD.alpha] : DD.alpha, eD = {
            minColor: [UD, xD, dD, jD],
            maxColor: [uD, pD, zD, tD]
          }, yD = [{
            timeFraction: 0,
            ...eD
          }];
          return DD.hold && yD.push({
            timeFraction: DD.hold,
            ...eD
          }), yD.push({
            timeFraction: 1,
            minColor: [UD, xD, dD, 0],
            maxColor: [uD, pD, zD, 0]
          }), {
            texture: null !== (FD = DD.texture) && void 0 !== FD ? FD : DD.soft ? sD : "square_particle",
            capacity: JD,
            minLifeTime: DD.life[0] / kD,
            maxLifeTime: DD.life[1] / kD,
            minEmitPower: DD.power[0] * kD,
            maxEmitPower: DD.power[1] * kD,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            emitRate: 0,
            gravity: [0, DD.lift * kD * kD, 0],
            dir1: [-DD.spread, 1, -DD.spread],
            dir2: [DD.spread, 1, DD.spread],
            colorGradients: yD,
            blendMode: DD.blendMode
          }
        }(this.style, this.capacity), {
          pos: JD,
          half: this.half
        });
        return UD.isLive() ? (this.retryFrames = 0, this.particles = UD, UD) : (UD.dispose(), this.failedFrame = FD, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  7608: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => kD,
      j: () => UD,
      n: () => uD,
      p: () => xD
    });
    const kD = ["sine", "triangle", "square", "sawtooth"],
      sD = 55,
      UD = {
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

    function xD(DD) {
      return "string" !== typeof DD ? DD : Object.hasOwn(UD, DD) ? UD[DD] : null
    }

    function dD(DD, JD, FD) {
      return Math.min(FD, Math.max(JD, DD))
    }

    function uD(DD) {
      const JD = dD(DD.durationMs, 10, 500),
        FD = dD(DD.attackMs, 0, JD),
        {
          intonation: sD
        } = DD;
      return {
        waveform: kD.includes(DD.waveform) ? DD.waveform : "sine",
        pitchHz: dD(DD.pitchHz, 20, 4e3),
        glideSemitones: dD(DD.glideSemitones, -24, 24),
        durationMs: JD,
        attackMs: FD,
        releaseMs: dD(DD.releaseMs, 0, JD - FD),
        lowpassHz: null === DD.lowpassHz ? null : dD(DD.lowpassHz, 20, 2e4),
        volume: dD(DD.volume, 0, 2),
        intonation: {
          variationSemitones: dD(sD.variationSemitones, 0, 6),
          declineSemitones: dD(sD.declineSemitones, 0, 12),
          questionRiseSemitones: dD(sD.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: dD(sD.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: dD(DD.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);