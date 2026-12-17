export const id = 133;
export const ids = [133];
export const modules = {
  8029: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => YU,
      f: () => rU
    });
    var nU = eU(8038),
      FU = eU(460);
    const OU = 120,
      pU = 260,
      KU = 1.15,
      TU = 1.2,
      wU = 2,
      qU = 1.08,
      uU = .8,
      AU = .95,
      lU = 8,
      JU = "[\"')\\]\u300d\u300f\uff09]*",
      WU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JU}$`),
      aU = new RegExp(`[?\uff1f]${JU}$`),
      zU = new RegExp(`[!\uff01]${JU}$`),
      fU = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      tU = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      HU = new RegExp(`[${tU}]`),
      DU = new RegExp(`[${tU}]|[^${tU}]+`, "g"),
      RU = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function LU(UU) {
      let jU = 2166136261;
      for (let eU = 0; eU < UU.length; eU++) jU ^= UU.charCodeAt(eU), jU = Math.imul(jU, 16777619);
      return (jU >>> 0) / 4294967295 * 2 - 1
    }

    function SU(UU) {
      var jU;
      if (HU.test(UU)) return 1;
      const eU = UU.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        nU = eU.replace(/[^0-9]/g, "");
      if (nU.length > 0 && !/\p{L}/u.test(eU)) return Math.min(nU.length, 4);
      const FU = null !== (jU = eU.match(RU)) && void 0 !== jU ? jU : [];
      if (0 === FU.length) {
        var OU, pU;
        const UU = null !== (OU = null === (pU = eU.match(/\p{L}/gu)) || void 0 === pU ? void 0 : pU.length) && void 0 !== OU ? OU : 0;
        return 0 === UU ? 0 : Math.min(Math.max(1, Math.round(UU / 2.5)), lU)
      }
      const KU = eU.replace(/[^\p{L}]/gu, ""),
        TU = FU.length > 1 && "e" === FU.at(-1) && KU.endsWith("e") && !KU.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(UU.replace(/[^\p{L}]/gu, ""));
      return Math.min(FU.length - (TU ? 1 : 0), lU)
    }

    function cU(UU) {
      return UU.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function NU(UU) {
      const jU = UU.replace(/[^\p{L}]/gu, "");
      return jU.length >= 2 && jU === jU.toUpperCase() && jU !== jU.toLowerCase()
    }

    function XU(UU, jU) {
      var eU;
      const lU = jU && (0, nU.m)(jU),
        JU = null !== (eU = null === lU || void 0 === lU ? void 0 : lU.syllableMs) && void 0 !== eU ? eU : nU.e,
        tU = function(UU) {
          const jU = [];
          for (const nU of (0, FU.sc)(UU))
            if ("string" === typeof nU)
              for (const UU of nU.split(/(\s+)/)) {
                if ("" === UU) continue;
                if (/^\s+$/.test(UU)) {
                  jU.push({
                    kind: "space",
                    text: UU
                  });
                  continue
                }
                if (!HU.test(UU)) {
                  jU.push({
                    kind: "word",
                    text: UU,
                    delayMs: 0
                  });
                  continue
                }
                let nU = !0;
                for (const FU of null !== (eU = UU.match(DU)) && void 0 !== eU ? eU : []) {
                  var eU;
                  const UU = jU.at(-1);
                  nU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || HU.test(FU) || /[\p{L}\p{N}]/u.test(FU) ? (nU || jU.push({
                    kind: "space",
                    text: "\u200b"
                  }), jU.push({
                    kind: "word",
                    text: FU,
                    delayMs: 0
                  }), nU = !1) : UU.text += FU
                }
              } else jU.push({
                kind: "icon",
                text: nU.icon,
                delayMs: 0
              });
          return jU
        }(UU),
        RU = [];
      let XU = [];
      for (const nU of tU) "space" !== nU.kind && (XU.push(nU), WU.test(nU.text) && (RU.push(XU), XU = []));
      RU.push(XU);
      const oU = [];
      let EU = 0;
      for (const nU of RU) {
        var BU, ZU;
        const UU = null !== (BU = null === (ZU = nU.at(-1)) || void 0 === ZU ? void 0 : ZU.text) && void 0 !== BU ? BU : "",
          jU = aU.test(UU),
          eU = zU.test(UU),
          FU = nU.map((UU => "word" === UU.kind ? SU(UU.text) : 1)),
          tU = FU.findLastIndex((UU => UU > 0));
        for (const [aU, zU] of nU.entries()) {
          const UU = "word" === zU.kind,
            nU = FU[aU];
          zU.delayMs = EU;
          for (let FU = 0; lU && FU < nU; FU++) {
            const {
              intonation: OU
            } = lU;
            let pU = tU > 0 ? -OU.declineSemitones * (aU / tU) : 0;
            pU += LU(`${cU(zU.text)}|${FU}`) * OU.variationSemitones;
            const WU = Math.min(1, OU.variationSemitones);
            let fU = lU.glideSemitones,
              HU = 1;
            eU && (pU += OU.exclaimLiftSemitones, HU *= KU), jU && aU === tU && (pU += OU.questionRiseSemitones * (nU > 1 ? .5 + .5 * FU / (nU - 1) : 1), FU === nU - 1 && (fU = Math.abs(fU) + OU.questionRiseSemitones / 2)), UU && NU(zU.text) && (pU += wU * WU, HU *= TU), nU > 1 && 0 === FU && (pU += uU * WU, HU *= qU), oU.push({
              atMs: EU + FU * JU,
              semitones: pU,
              glideSemitones: fU,
              durationMs: FU < nU - 1 ? Math.min(lU.durationMs, JU * AU) : lU.durationMs,
              level: HU
            })
          }
          EU += nU * JU + (WU.test(zU.text) ? pU : fU.test(zU.text) ? OU : 0)
        }
      }
      return {
        pieces: tU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
          kind: "icon",
          icon: UU.text,
          delayMs: UU.delayMs
        } : {
          kind: "word",
          text: UU.text,
          delayMs: UU.delayMs
        })),
        blips: oU
      }
    }
    var oU = eU(1527),
      EU = eU(1586),
      BU = eU(2698);

    function ZU(UU) {
      if ("string" === typeof UU) return UU;
      const jU = EU.h.get().getCurrentLanguageCode();
      return (0, oU.A)(jU, UU.translationKey, (0, oU.x)(UU.params, BU.e.shown))
    }

    function rU(UU) {
      const jU = void 0 === UU.voice ? null : (0, nU.o)(UU.voice),
        eU = jU && (0, nU.m)(jU);
      return {
        plan: XU(ZU(UU.line), eU),
        synth: eU
      }
    }

    function YU(UU) {
      const jU = [];
      let eU = [];
      for (const [FU, OU] of UU.entries()) {
        var nU;
        "space" === OU.kind && (" " !== OU.text || "icon" !== (null === (nU = UU[FU + 1]) || void 0 === nU ? void 0 : nU.kind)) ? (eU.length > 0 && jU.push(eU), jU.push([OU]), eU = []) : eU.push(OU)
      }
      return eU.length > 0 && jU.push(eU), jU
    }
  },
  66385: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wj
    });
    var nU = eU(977),
      FU = eU(113),
      OU = eU(4005),
      pU = eU(45712),
      KU = eU(66381),
      TU = eU(46753);
    class wU {
      constructor() {
        this.bounds = new Int32Array(6 * TU.j), this.next = new Float64Array(4 * TU.j), this.sent = new Float64Array(4 * TU.j), this.Rm = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      Bu(UU, jU, eU, nU, FU) {
        this.midX = UU + nU / 2, this.midY = jU + FU / 2, this.midZ = eU + nU / 2;
        const OU = this.bounds;
        for (let pU = 0; pU < OU.length; pU += 6) OU[pU] = OU[pU + 1] = OU[pU + 2] = 2147483647, OU[pU + 3] = OU[pU + 4] = OU[pU + 5] = -2147483648
      }
      add(UU, jU, eU, nU) {
        const FU = (UU >= this.midX ? 1 : 0) | (eU >= this.midY ? 2 : 0) | (nU >= this.midZ ? 4 : 0),
          OU = this.bounds,
          pU = 6 * FU;
        OU[pU] = Math.min(OU[pU], UU), OU[pU + 1] = Math.min(OU[pU + 1], jU), OU[pU + 2] = Math.min(OU[pU + 2], nU), OU[pU + 3] = Math.max(OU[pU + 3], UU), OU[pU + 4] = Math.max(OU[pU + 4], eU), OU[pU + 5] = Math.max(OU[pU + 5], nU)
      }
      finish(UU) {
        const jU = this.bounds,
          eU = this.next;
        eU.fill(0);
        let nU = 0;
        for (let FU = 0; FU < jU.length; FU += 6) {
          if (jU[FU] > jU[FU + 3]) continue;
          const UU = jU[FU + 3] + 1 - jU[FU],
            OU = jU[FU + 4] + 1 - jU[FU + 1],
            pU = jU[FU + 5] + 1 - jU[FU + 2],
            KU = 4 * nU;
          eU[KU] = jU[FU] + UU / 2, eU[KU + 1] = jU[FU + 1] + OU / 2, eU[KU + 2] = jU[FU + 2] + pU / 2, eU[KU + 3] = Math.sqrt(UU * UU + OU * OU + pU * pU) / 2 + 8, nU++
        }
        this.send(UU, nU)
      }
      clear(UU) {
        this.next.fill(0), this.send(UU, 0)
      }
      send(UU, jU) {
        const {
          next: eU,
          sent: nU
        } = this;
        let FU = jU === this.Rm;
        for (let OU = 0; FU && OU < eU.length; OU++) FU = eU[OU] === nU[OU];
        FU || (nU.set(eU), this.Rm = jU, UU.setLavaLights(nU, jU))
      }
    }
    var qU = eU(9945),
      uU = eU(45735);
    const AU = 16,
      lU = Math.sqrt(16 / 24),
      JU = .05,
      WU = {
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
        blendMode: OU.h.Add,
        soft: !1,
        hold: .95
      },
      aU = {
        ...WU,
        life: [lU, lU],
        lift: -24,
        hold: .7
      };

    function zU(UU) {
      return Math.sqrt(2 * (UU / 4 - JU) / 24)
    }

    function fU(UU) {
      const jU = qU.j[UU];
      return 0 !== UU && !jU.model && !jU.FA && !jU.transTex
    }
    const tU = {
        ...WU,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      HU = [0, 0, 0];
    var DU = function(UU) {
      return UU[UU.Free = 0] = "Free", UU[UU.Hanging = 1] = "Hanging", UU[UU.Falling = 2] = "Falling", UU
    }(DU || {});

    function RU() {
      return {
        xs: new Int32Array(AU),
        ys: new Int32Array(AU),
        zs: new Int32Array(AU),
        ceilings: new Uint16Array(AU)
      }
    }
    class LU {
      constructor(UU, jU) {
        this.lava = UU, this.fluidColumn = jU, this.hang = new KU.g(WU, 4, HU), this.land = new KU.g(tU, 4, HU), this.falls = Array.from({
          length: 33
        }, ((UU, jU) => new KU.g(function(UU) {
          if (0 === UU) return aU;
          const jU = zU(UU) + .05;
          return {
            ...aU,
            life: [jU, jU],
            hold: .9
          }
        }(jU), 4, HU))), this.live = RU(), this.count = 0, this.next = RU(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: DU.Free,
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
      consider(UU, jU, eU, nU) {
        let FU = eU;
        for (; FU > eU - 2 + 1 && this.lava[UU.getBlockId(jU, FU - 1, nU)];) FU--;
        const OU = FU - 1,
          pU = UU.getBlockId(jU, OU, nU);
        if (!(0, uU.g)(pU) || !this.dripsUnder(UU, jU, OU, nU)) return;
        this.seen++;
        const KU = this.seen <= AU ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (KU < AU) {
          const UU = this.next;
          UU.xs[KU] = jU, UU.ys[KU] = OU, UU.zs[KU] = nU, UU.ceilings[KU] = pU
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, AU);
        const UU = this.next;
        this.next = this.live, this.live = UU
      }
      update(UU, jU, eU) {
        this.active > 0 && this.step(UU, jU, eU), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * jU, 1), this.budget >= 1 && this.active < 4 && this.start(UU, eU) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const UU of this.drips) UU.phase = DU.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const UU of this.falls) UU.dispose()
      }
      dripsUnder(UU, jU, eU, nU) {
        return 0 === UU.getBlockId(jU, eU - 1, nU) && UU.isBlockInLoadedChunk(jU, eU - 1, nU)
      }
      start(UU, jU) {
        const eU = Math.floor(Math.random() * this.count),
          nU = this.live,
          FU = nU.xs[eU],
          OU = nU.ys[eU],
          KU = nU.zs[eU];
        if (UU.getBlockId(FU, OU, KU) !== nU.ceilings[eU] || !this.lava[UU.getBlockId(FU, OU + 1, KU)] || !this.dripsUnder(UU, FU, OU, KU)) return !1;
        const TU = this.drips.find((UU => UU.phase === DU.Free)),
          wU = TU.at;
        if (wU[0] = FU + .5 + .35 * (2 * Math.random() - 1), wU[1] = OU - JU, wU[2] = KU + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(UU, wU, jU)) return !1;
        TU.phase = DU.Hanging, TU.timer = 2, TU.drop = 0, TU.speck = !1;
        let AU = 0;
        for (let lU = OU - 2; lU > OU - 1 - 8; lU--) {
          const jU = UU.getBlockId(FU, lU, KU);
          if (0 !== jU) {
            if (qU.j[jU].FA) {
              const eU = !fU(AU) && jU < this.fluidColumn.length && UU.drawsLoweredFluidTops() ? this.fluidColumn[jU] & pU.b : 0;
              TU.drop = Math.ceil((16 * (OU - lU - 1) + eU) / 4);
              break
            }
            if (UU.isSolidToPlayerBlockId(jU)) {
              TU.speck = (0, uU.g)(jU), TU.drop = 4 * (OU - lU - (TU.speck ? 1 : 0));
              break
            }
            AU = jU
          } else AU = jU
        }
        return this.active++, !0
      }
      step(UU, jU, eU) {
        for (const nU of this.drips) {
          if (nU.phase === DU.Free) continue;
          if (nU.timer -= jU, nU.timer > 0) continue;
          if (nU.phase === DU.Hanging) {
            this.falls[nU.drop].emit(UU, nU.at, eU) && (nU.phase = DU.Falling, nU.timer = nU.drop ? zU(nU.drop) + .05 : lU);
            continue
          }
          const FU = this.at;
          FU[0] = nU.at[0], FU[1] = nU.at[1] + JU - nU.drop / 4 + .03, FU[2] = nU.at[2], nU.speck && !this.land.emit(UU, FU, eU) || (nU.phase = DU.Free, this.active--)
        }
      }
    }
    class SU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = UU, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(UU, jU, eU) {
        if (UU === this.in) return !1;
        if (this.in = UU, UU) {
          const UU = eU - this.outSinceMs;
          return this.fresh = Number.isNaN(UU) || UU >= 1e3 - this.marginMs, this.inSinceMs = eU, !1
        }
        const nU = eU - this.inSinceMs;
        this.outSinceMs = eU;
        const FU = this.marginMs;
        return jU && nU >= 250 - FU && (this.fresh || nU >= 1500 - FU)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class cU {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(UU, jU, eU) {
        return UU ? (this.outSinceMs = -1 / 0, this.redip && eU - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = eU), eU - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = eU), eU - this.outSinceMs >= (jU ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = eU), !1))
      }
      lift(UU) {
        this.reset(), this.redip = !0, this.dryFromMs = UU
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class NU {
      constructor(UU, jU) {
        this.localPlayerId = UU, this.lava = jU, this.hold = new cU, this.surface = new SU(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(UU, jU) {
        const eU = this.inLava(UU);
        if (this.surface.update(eU, !0, jU) && this.hold.isIn) return this.hold.lift(jU), UU.setLavaMuffle(!1), !0;
        const nU = !eU && this.hold.isIn && UU.isAlive(this.localPlayerId) && this.bodyInLava(UU);
        return !!this.hold.update(eU, nU, jU) && (UU.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(UU) {
        this.hold.isIn && UU.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(UU) {
        const jU = UU.getCameraPosition(),
          eU = Math.floor(jU[0]),
          nU = Math.floor(jU[1]),
          FU = Math.floor(jU[2]);
        return !!(Number.isFinite(eU) && Number.isFinite(nU) && Number.isFinite(FU)) && (0 !== this.lava[UU.getBlockId(eU, nU, FU)] && UU.isAlive(this.localPlayerId))
      }
      bodyInLava(UU) {
        const jU = UU.getPositionView(this.localPlayerId);
        if (!jU) return !1;
        const eU = Math.floor(jU[0]),
          nU = Math.floor(jU[1]),
          FU = Math.floor(jU[2]);
        return 0 !== this.lava[UU.getBlockId(eU, nU, FU)] || 0 !== this.lava[UU.getBlockId(eU, nU + 1, FU)]
      }
    }
    var XU = eU(938),
      oU = eU(13544),
      EU = eU(22);
    const BU = [.5, .75],
      ZU = [.9, 1.1],
      rU = XU.g.Tl * XU.g.playerEyeToHeightRatio;
    class YU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GU;
        this.localPlayerId = UU, this.ambientLoops = jU, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          ij: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var UU, jU;
          null === (UU = this.loops[0]) || void 0 === UU || UU.setRelativeVolume(this.levels[0]), null === (jU = this.loops[1]) || void 0 === jU || jU.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(UU, jU, eU) {
        yU(this.ear, UU[0], UU[1] + rU, UU[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - jU, .001)), this.upStretch = Math.max(1, 9 / Math.max(eU + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(UU, jU, eU, nU) {
        if (!this.loopsOn) return;
        const FU = this.earSq(UU + .5, jU + 1, eU + .5);
        FU < this.nearestSq && (this.nearestSq = FU, yU(this.nearest, UU + .5, jU + 1, eU + .5), yU(this.nearestCell, UU, jU, eU), this.nearestId = nU)
      }
      endSweep(UU, jU, eU, nU) {
        const FU = this.nearestSq < 81;
        this.loopsOn && (FU || nU) ? (FU || (yU(this.nearest, this.ear[0], this.ear[1] - rU, this.ear[2]), this.nearestId = -1), this.loops[1] && hU(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < hU(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), VU(this.secondCell, this.firstCell), this.secondId = this.firstId, VU(this.second, this.placed[1])), this.place(UU, 0, this.nearest, nU ? .6 : 0), VU(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(UU, jU, eU) ? this.place(UU, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(UU, jU) {
        var eU;
        if (hU(jU[0], jU[1], jU[2], this.ear) > 36) return;
        const nU = (0, oU.f)("lavaPop");
        nU && (VU(this.popAt, jU), null === (eU = UU.playSound(this.localPlayerId, nU, iU(BU), iU(ZU), this.popSettings)) || void 0 === eU || eU.setPannerAttr(IU))
      }
      loopAt(UU) {
        return this.loops[UU] ? this.placed[UU] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (EU.m.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (EU.m.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(UU, jU, eU) {
        let {
          xs: nU,
          ys: FU,
          zs: OU,
          blockIds: pU
        } = jU, KU = -1, TU = 81;
        for (let WU = 0; WU < eU; WU++) {
          const UU = nU[WU] + .5,
            jU = FU[WU] + 1,
            eU = OU[WU] + .5;
          if (hU(UU, jU, eU, this.nearest) < 25) continue;
          const pU = this.earSq(UU, jU, eU);
          pU < TU && (TU = pU, KU = WU)
        }
        const [wU, qU, uU] = this.secondCell, [AU, lU, JU] = this.second;
        return !!(this.loops[1] && UU.getBlockId(wU, qU, uU) === this.secondId && 0 === UU.getBlockId(wU, qU + 1, uU) && hU(AU, lU, JU, this.nearest) >= 25 && Math.sqrt(this.earSq(AU, lU, JU)) < Math.min(9, Math.sqrt(TU) + 2)) || !(KU < 0) && (yU(this.secondCell, nU[KU], FU[KU], OU[KU]), this.secondId = pU[KU], yU(this.second, nU[KU] + .5, FU[KU] + 1, OU[KU] + .5), !0)
      }
      place(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const FU = Math.sqrt(this.earSq(eU[0], eU[1], eU[2])),
          OU = Math.max(0, Math.min(1, (9 - FU) / 5)),
          pU = Math.sqrt(hU(eU[0], eU[1] + rU, eU[2], this.ear)),
          KU = Math.max(nU, .6 * OU * Math.min(1, 4 / pU));
        VU(this.placed[jU], eU);
        const TU = this.loops[jU];
        TU ? Math.abs(KU - this.levels[jU]) > .002 && (this.levels[jU] = KU, TU.setRelativeVolume(KU)) : (this.levels[jU] = KU, this.loops[jU] = UU.playSound(this.localPlayerId, "lavaNear", KU, 1, void 0, !0), this.volumeWatch ??= EU.m.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= EU.m.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(UU, jU, eU) {
        const nU = jU - this.ear[1];
        return (UU - this.ear[0]) ** 2 + (nU * (nU > 0 ? this.upStretch : this.downStretch)) ** 2 + (eU - this.ear[2]) ** 2
      }
      stopLoop(UU) {
        var jU;
        null === (jU = this.loops[UU]) || void 0 === jU || jU.stop(), this.loops[UU] = null
      }
    }
    const IU = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function GU() {
      return !0
    }

    function hU(UU, jU, eU, nU) {
      return (UU - nU[0]) ** 2 + (jU - nU[1]) ** 2 + (eU - nU[2]) ** 2
    }

    function VU(UU, jU) {
      UU[0] = jU[0], UU[1] = jU[1], UU[2] = jU[2]
    }

    function yU(UU, jU, eU, nU) {
      UU[0] = jU, UU[1] = eU, UU[2] = nU
    }

    function iU(UU) {
      let [jU, eU] = UU;
      return jU + Math.random() * (eU - jU)
    }
    const gU = 17,
      QU = Math.ceil(4.25),
      CU = 64,
      mU = 6 - .3 * Math.SQRT2,
      kU = {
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
        blendMode: OU.h.Add,
        soft: !1
      },
      sU = {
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
        blendMode: OU.h.Add,
        soft: !1
      },
      bU = {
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
        blendMode: OU.h.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      MU = {
        ...bU,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      xU = [.45, 0, .45],
      vU = [.04, 0, .04],
      PU = [.08, 0, .08],
      dU = [.35, 0, .35];

    function Uj(UU, jU) {
      return Math.ceil((jU * UU.life[1] + 1) * UU.count)
    }
    const jj = Uj(kU, 4),
      ej = Uj(sU, .5),
      nj = Uj(bU, .5),
      Fj = Uj(MU, .6);

    function Oj(UU, jU, eU, nU, FU, OU, pU) {
      UU.xs[jU] = eU, UU.ys[jU] = nU, UU.zs[jU] = FU, UU.blockIds[jU] = OU, UU.surfaceYs[jU] = pU
    }

    function pj() {
      return {
        xs: new Int32Array(CU),
        ys: new Int32Array(CU),
        zs: new Int32Array(CU),
        blockIds: new Uint16Array(CU),
        surfaceYs: new Float32Array(CU)
      }
    }
    class Kj {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = UU, this.sounds = jU, this.lava = new Uint8Array(65536), this.fluidColumn = (0, pU.n)(), this.embers = new KU.g(kU, jj, xU), this.pops = new KU.g(sU, ej, vU), this.popSmoke = new KU.g(bU, nj, PU), this.smoke = new KU.g(MU, Fj, dU), this.drips = new LU(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = pj(), this.count = 0, this.next = pj(), this.seen = 0, this.nearLive = pj(), this.nearCount = 0, this.nearNext = pj(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(QU * gU), this.heights = new Int32Array(QU * gU), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new wU;
        for (const eU of (0, pU.d)("lava")) this.lava[eU] = 1;
        this.eye = jU ? new NU(UU, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(UU, jU) {
        this.frame++;
        const eU = UU.particlesEnabled();
        if (!eU && !this.sounds) return void this.reset(UU);
        const nU = this.eye;
        nU && (this.lavaNear || nU.busy) && nU.update(UU, performance.now()) && (this.lastSweepMs = -1 / 0);
        const FU = eU && this.drawsParticles;
        if (this.dripping && !FU && this.drips.reset(), this.dripping = FU, this.band < 4) this.sweepBand(UU);
        else {
          const jU = performance.now();
          if (jU - this.lastSweepMs >= 500) {
            const eU = UU.getPositionView(this.localPlayerId);
            if (!eU) return void this.reset(UU);
            this.lastSweepMs = jU, this.startSweep(eU), this.sweepBand(UU)
          }
        }
        const OU = Math.min(jU, 250) / 1e3;
        this.emit(UU, OU, eU), FU && this.drips.update(UU, OU, this.frame)
      }
      dispose(UU) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(UU)
      }
      reset(UU) {
        var jU, eU;
        this.lights.clear(UU), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (jU = this.eye) || void 0 === jU || jU.reset(UU), null === (eU = this.sounds) || void 0 === eU || eU.stop()
      }
      startSweep(UU) {
        var jU;
        this.x0 = Math.floor(UU[0]) - 8, this.y0 = Math.floor(UU[1]) - 5, this.z0 = Math.floor(UU[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = UU[0], this.ear[1] = UU[1] + rU, this.ear[2] = UU[2], this.feetY = UU[1], this.band = 0, this.lights.Bu(this.x0, this.y0, this.z0, gU, 9), this.drips.beginSweep(), null === (jU = this.sounds) || void 0 === jU || jU.beginSweep(UU, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(UU) {
        const {
          ids: jU,
          heights: eU,
          next: nU,
          nearNext: FU,
          ear: OU,
          x0: KU,
          y0: TU
        } = this, wU = this.z0 + this.band * QU, qU = Math.min(wU + QU, this.z0 + gU), uU = (qU - wU) * gU;
        UU.readColumnTops(KU, wU, KU + gU, qU, TU, TU + 9, this.lava, jU, eU);
        const AU = UU.drawsLoweredFluidTops();
        for (let zU = 0; zU < uU; zU++) {
          var lU;
          const qU = jU[zU];
          if (0 === qU) continue;
          this.lavaSeen = !0;
          const uU = KU + zU % gU,
            JU = eU[zU],
            WU = wU + Math.floor(zU / gU);
          if (this.lights.add(uU, TU, JU, WU), this.dripping && this.drips.consider(UU, uU, JU, WU), !UU.isBlockInLoadedChunk(uU, JU + 1, WU) || 0 !== UU.getBlockId(uU, JU + 1, WU)) continue;
          null === (lU = this.sounds) || void 0 === lU || lU.offer(uU, JU, WU, qU), this.seen++;
          const aU = this.seen <= CU ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            fU = JU + 1 - (AU ? (this.fluidColumn[qU] & pU.b) / 16 : 0);
          aU < CU && Oj(nU, aU, uU, JU, WU, qU, fU);
          const tU = uU + .5 - OU[0],
            HU = WU + .5 - OU[2],
            DU = Math.max(Math.abs(fU - OU[1]), Math.abs(fU - this.feetY));
          if (tU * tU + DU * DU + HU * HU <= mU * mU) {
            this.nearSeen++;
            const UU = this.nearSeen <= CU ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            UU < CU && Oj(FU, UU, uU, JU, WU, qU, fU)
          }
        }
        var JU, WU, aU;
        (this.band++, 4 === this.band) && (this.lights.finish(UU), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, CU), this.next = this.live, this.live = nU, this.nearCount = Math.min(this.nearSeen, CU), this.nearNext = this.nearLive, this.nearLive = FU, this.drips.endSweep(), null === (JU = this.sounds) || void 0 === JU || JU.endSweep(UU, nU, this.count, null !== (WU = null === (aU = this.eye) || void 0 === aU ? void 0 : aU.isInside) && void 0 !== WU && WU))
      }
      emit(UU, jU, eU) {
        const nU = this.count;
        if (0 === nU) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var FU;
        (this.emberBudget = Tj(this.emberBudget, nU, 3, 4, jU), this.popBudget = Tj(this.popBudget, this.nearCount, 14, .5, jU), this.smokeBudget = Tj(this.smokeBudget, nU, 6, .6, jU), eU && this.emberBudget >= 1 && this.pickCell(UU, this.live, nU, 0) && this.embers.emit(UU, this.centre, this.frame) && this.emberBudget--, eU && this.smokeBudget >= 1 && this.pickCell(UU, this.live, nU, 0) && this.smoke.emit(UU, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(UU, this.nearLive, this.nearCount, .3) && (!eU || this.pops.emit(UU, this.centre, this.frame))) && (eU && this.popSmoke.emit(UU, this.centre, this.frame), null === (FU = this.sounds) || void 0 === FU || FU.pop(UU, this.centre), this.popBudget--)
      }
      pickCell(UU, jU, eU, nU) {
        const FU = Math.floor(Math.random() * eU),
          OU = jU.xs[FU],
          pU = jU.ys[FU],
          KU = jU.zs[FU];
        if (UU.getBlockId(OU, pU, KU) !== jU.blockIds[FU] || 0 !== UU.getBlockId(OU, pU + 1, KU)) return !1;
        const TU = this.centre;
        return TU[0] = OU + .5 + nU * (2 * Math.random() - 1), TU[1] = jU.surfaceYs[FU], TU[2] = KU + .5 + nU * (2 * Math.random() - 1), !0
      }
    }

    function Tj(UU, jU, eU, nU, FU) {
      return Math.min(UU + Math.min(jU / eU, nU) * FU, 2)
    }

    function wj(UU, jU) {
      let eU;
      const OU = new Kj(UU, new YU(UU, jU));
      return {
        onCreate(UU) {
          eU = UU,
            function() {
              return "undefined" !== typeof window && (UU = (0, FU.isMobile)(), jU = (0, nU.c)(), UU && null !== jU && qj.has(jU));
              var UU, jU
            }() && OU.drawNoParticles()
        },
        onAfterRender(UU) {
          OU.onAfterRender(eU, UU)
        },
        onClose() {
          OU.dispose(eU)
        }
      }
    }
    const qj = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  66381: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      g: () => OU
    });
    const nU = 1 / .6,
      FU = {
        kind: "smokePuff"
      };
    class OU {
      constructor(UU, jU, eU) {
        this.style = UU, this.capacity = jU, this.half = eU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, jU, eU) {
        var nU;
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eU === this.lastFrame) return !1;
        if (this.lastFrame = eU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const OU = null !== (nU = this.particles) && void 0 !== nU ? nU : this.make(UU, jU, eU);
        return OU && (OU.moveTo(jU, this.half), OU.emit(FU)), !0
      }
      make(UU, jU, eU) {
        if (eU - this.failedFrame < this.retryFrames && eU >= this.failedFrame) return null;
        const OU = UU.createParticles(function(UU, jU) {
          var eU;
          const [
            [OU, pU, KU],
            [TU, wU, qU]
          ] = UU.colours, [uU, AU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, lU = {
            minColor: [OU, pU, KU, uU],
            maxColor: [TU, wU, qU, AU]
          }, JU = [{
            timeFraction: 0,
            ...lU
          }];
          return UU.hold && JU.push({
            timeFraction: UU.hold,
            ...lU
          }), JU.push({
            timeFraction: 1,
            minColor: [OU, pU, KU, 0],
            maxColor: [TU, wU, qU, 0]
          }), {
            texture: null !== (eU = UU.texture) && void 0 !== eU ? eU : UU.soft ? FU : "square_particle",
            capacity: jU,
            minLifeTime: UU.life[0] / nU,
            maxLifeTime: UU.life[1] / nU,
            minEmitPower: UU.power[0] * nU,
            maxEmitPower: UU.power[1] * nU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * nU * nU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: JU,
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: jU,
          half: this.half
        });
        return OU.isLive() ? (this.retryFrames = 0, this.particles = OU, OU) : (OU.dispose(), this.failedFrame = eU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  8038: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU,
      h: () => nU,
      j: () => OU,
      m: () => TU,
      o: () => pU
    });
    const nU = ["sine", "triangle", "square", "sawtooth"],
      FU = 55,
      OU = {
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

    function pU(UU) {
      return "string" !== typeof UU ? UU : Object.hasOwn(OU, UU) ? OU[UU] : null
    }

    function KU(UU, jU, eU) {
      return Math.min(eU, Math.max(jU, UU))
    }

    function TU(UU) {
      const jU = KU(UU.durationMs, 10, 500),
        eU = KU(UU.attackMs, 0, jU),
        {
          intonation: FU
        } = UU;
      return {
        waveform: nU.includes(UU.waveform) ? UU.waveform : "sine",
        pitchHz: KU(UU.pitchHz, 20, 4e3),
        glideSemitones: KU(UU.glideSemitones, -24, 24),
        durationMs: jU,
        attackMs: eU,
        releaseMs: KU(UU.releaseMs, 0, jU - eU),
        lowpassHz: null === UU.lowpassHz ? null : KU(UU.lowpassHz, 20, 2e4),
        volume: KU(UU.volume, 0, 2),
        intonation: {
          variationSemitones: KU(FU.variationSemitones, 0, 6),
          declineSemitones: KU(FU.declineSemitones, 0, 12),
          questionRiseSemitones: KU(FU.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: KU(FU.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: KU(UU.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);