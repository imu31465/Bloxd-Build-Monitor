export const id = 131;
export const ids = [131];
export const modules = {
  7915: (II, JI, iI) => {
    iI.d(JI, {
      c: () => GI,
      e: () => WI
    });
    var pI = iI(7921),
      rI = iI(453);
    const mI = 120,
      EI = 260,
      gI = 1.15,
      wI = 1.2,
      MI = 2,
      uI = 1.08,
      xI = .8,
      kI = .95,
      eI = 8,
      PI = "[\"')\\]\u300d\u300f\uff09]*",
      DI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${PI}$`),
      LI = new RegExp(`[?\uff1f]${PI}$`),
      XI = new RegExp(`[!\uff01]${PI}$`),
      HI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      qI = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      hI = new RegExp(`[${qI}]`),
      ZI = new RegExp(`[${qI}]|[^${qI}]+`, "g"),
      KI = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function yI(II) {
      let JI = 2166136261;
      for (let iI = 0; iI < II.length; iI++) JI ^= II.charCodeAt(iI), JI = Math.imul(JI, 16777619);
      return (JI >>> 0) / 4294967295 * 2 - 1
    }

    function cI(II) {
      var JI;
      if (hI.test(II)) return 1;
      const iI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        pI = iI.replace(/[^0-9]/g, "");
      if (pI.length > 0 && !/\p{L}/u.test(iI)) return Math.min(pI.length, 4);
      const rI = null !== (JI = iI.match(KI)) && void 0 !== JI ? JI : [];
      if (0 === rI.length) {
        var mI, EI;
        const II = null !== (mI = null === (EI = iI.match(/\p{L}/gu)) || void 0 === EI ? void 0 : EI.length) && void 0 !== mI ? mI : 0;
        return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), eI)
      }
      const gI = iI.replace(/[^\p{L}]/gu, ""),
        wI = rI.length > 1 && "e" === rI.at(-1) && gI.endsWith("e") && !gI.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(II.replace(/[^\p{L}]/gu, ""));
      return Math.min(rI.length - (wI ? 1 : 0), eI)
    }

    function nI(II) {
      return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function CI(II) {
      const JI = II.replace(/[^\p{L}]/gu, "");
      return JI.length >= 2 && JI === JI.toUpperCase() && JI !== JI.toLowerCase()
    }

    function FI(II, JI) {
      var iI;
      const eI = JI && (0, pI.i)(JI),
        PI = null !== (iI = null === eI || void 0 === eI ? void 0 : eI.syllableMs) && void 0 !== iI ? iI : pI.c,
        qI = function(II) {
          const JI = [];
          for (const pI of (0, rI.Jc)(II))
            if ("string" === typeof pI)
              for (const II of pI.split(/(\s+)/)) {
                if ("" === II) continue;
                if (/^\s+$/.test(II)) {
                  JI.push({
                    kind: "space",
                    text: II
                  });
                  continue
                }
                if (!hI.test(II)) {
                  JI.push({
                    kind: "word",
                    text: II,
                    delayMs: 0
                  });
                  continue
                }
                let pI = !0;
                for (const rI of null !== (iI = II.match(ZI)) && void 0 !== iI ? iI : []) {
                  var iI;
                  const II = JI.at(-1);
                  pI || "word" !== (null === II || void 0 === II ? void 0 : II.kind) || hI.test(rI) || /[\p{L}\p{N}]/u.test(rI) ? (pI || JI.push({
                    kind: "space",
                    text: "\u200b"
                  }), JI.push({
                    kind: "word",
                    text: rI,
                    delayMs: 0
                  }), pI = !1) : II.text += rI
                }
              } else JI.push({
                kind: "icon",
                text: pI.icon,
                delayMs: 0
              });
          return JI
        }(II),
        KI = [];
      let FI = [];
      for (const pI of qI) "space" !== pI.kind && (FI.push(pI), DI.test(pI.text) && (KI.push(FI), FI = []));
      KI.push(FI);
      const NI = [];
      let AI = 0;
      for (const pI of KI) {
        var VI, bI;
        const II = null !== (VI = null === (bI = pI.at(-1)) || void 0 === bI ? void 0 : bI.text) && void 0 !== VI ? VI : "",
          JI = LI.test(II),
          iI = XI.test(II),
          rI = pI.map((II => "word" === II.kind ? cI(II.text) : 1)),
          qI = rI.findLastIndex((II => II > 0));
        for (const [LI, XI] of pI.entries()) {
          const II = "word" === XI.kind,
            pI = rI[LI];
          XI.delayMs = AI;
          for (let rI = 0; eI && rI < pI; rI++) {
            const {
              intonation: mI
            } = eI;
            let EI = qI > 0 ? -mI.declineSemitones * (LI / qI) : 0;
            EI += yI(`${nI(XI.text)}|${rI}`) * mI.variationSemitones;
            const DI = Math.min(1, mI.variationSemitones);
            let HI = eI.glideSemitones,
              hI = 1;
            iI && (EI += mI.exclaimLiftSemitones, hI *= gI), JI && LI === qI && (EI += mI.questionRiseSemitones * (pI > 1 ? .5 + .5 * rI / (pI - 1) : 1), rI === pI - 1 && (HI = Math.abs(HI) + mI.questionRiseSemitones / 2)), II && CI(XI.text) && (EI += MI * DI, hI *= wI), pI > 1 && 0 === rI && (EI += xI * DI, hI *= uI), NI.push({
              atMs: AI + rI * PI,
              semitones: EI,
              glideSemitones: HI,
              durationMs: rI < pI - 1 ? Math.min(eI.durationMs, PI * kI) : eI.durationMs,
              level: hI
            })
          }
          AI += pI * PI + (DI.test(XI.text) ? EI : HI.test(XI.text) ? mI : 0)
        }
      }
      return {
        pieces: qI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
          kind: "icon",
          icon: II.text,
          delayMs: II.delayMs
        } : {
          kind: "word",
          text: II.text,
          delayMs: II.delayMs
        })),
        blips: NI
      }
    }
    var NI = iI(1566),
      AI = iI(1612),
      VI = iI(2687);

    function bI(II) {
      if ("string" === typeof II) return II;
      const JI = AI.i.get().getCurrentLanguageCode();
      return (0, NI.s)(JI, II.translationKey, (0, NI.o)(II.params, VI.b.shown))
    }

    function WI(II) {
      const JI = void 0 === II.voice ? null : (0, pI.k)(II.voice),
        iI = JI && (0, pI.i)(JI);
      return {
        plan: FI(bI(II.line), iI),
        synth: iI
      }
    }

    function GI(II) {
      const JI = [];
      let iI = [];
      for (const [rI, mI] of II.entries()) {
        var pI;
        "space" === mI.kind && (" " !== mI.text || "icon" !== (null === (pI = II[rI + 1]) || void 0 === pI ? void 0 : pI.kind)) ? (iI.length > 0 && JI.push(iI), JI.push([mI]), iI = []) : iI.push(mI)
      }
      return iI.length > 0 && JI.push(iI), JI
    }
  },
  66761: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MJ
    });
    var pI = iI(991),
      rI = iI(114),
      mI = iI(4034),
      EI = iI(45935),
      gI = iI(66752),
      wI = iI(47002);
    class MI {
      constructor() {
        this.bounds = new Int32Array(6 * wI.f), this.next = new Float64Array(4 * wI.f), this.sent = new Float64Array(4 * wI.f), this.nG = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      Ax(II, JI, iI, pI, rI) {
        this.midX = II + pI / 2, this.midY = JI + rI / 2, this.midZ = iI + pI / 2;
        const mI = this.bounds;
        for (let EI = 0; EI < mI.length; EI += 6) mI[EI] = mI[EI + 1] = mI[EI + 2] = 2147483647, mI[EI + 3] = mI[EI + 4] = mI[EI + 5] = -2147483648
      }
      add(II, JI, iI, pI) {
        const rI = (II >= this.midX ? 1 : 0) | (iI >= this.midY ? 2 : 0) | (pI >= this.midZ ? 4 : 0),
          mI = this.bounds,
          EI = 6 * rI;
        mI[EI] = Math.min(mI[EI], II), mI[EI + 1] = Math.min(mI[EI + 1], JI), mI[EI + 2] = Math.min(mI[EI + 2], pI), mI[EI + 3] = Math.max(mI[EI + 3], II), mI[EI + 4] = Math.max(mI[EI + 4], iI), mI[EI + 5] = Math.max(mI[EI + 5], pI)
      }
      finish(II) {
        const JI = this.bounds,
          iI = this.next;
        iI.fill(0);
        let pI = 0;
        for (let rI = 0; rI < JI.length; rI += 6) {
          if (JI[rI] > JI[rI + 3]) continue;
          const II = JI[rI + 3] + 1 - JI[rI],
            mI = JI[rI + 4] + 1 - JI[rI + 1],
            EI = JI[rI + 5] + 1 - JI[rI + 2],
            gI = 4 * pI;
          iI[gI] = JI[rI] + II / 2, iI[gI + 1] = JI[rI + 1] + mI / 2, iI[gI + 2] = JI[rI + 2] + EI / 2, iI[gI + 3] = Math.sqrt(II * II + mI * mI + EI * EI) / 2 + 8, pI++
        }
        this.send(II, pI)
      }
      clear(II) {
        this.next.fill(0), this.send(II, 0)
      }
      send(II, JI) {
        const {
          next: iI,
          sent: pI
        } = this;
        let rI = JI === this.nG;
        for (let mI = 0; rI && mI < iI.length; mI++) rI = iI[mI] === pI[mI];
        rI || (pI.set(iI), this.nG = JI, II.setLavaLights(pI, JI))
      }
    }
    var uI = iI(12989),
      xI = iI(45947);
    const kI = 16,
      eI = Math.sqrt(16 / 24),
      PI = .05,
      DI = {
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
        blendMode: mI.f.Add,
        soft: !1,
        hold: .95
      },
      LI = {
        ...DI,
        life: [eI, eI],
        lift: -24,
        hold: .7
      };

    function XI(II) {
      return Math.sqrt(2 * (II / 4 - PI) / 24)
    }

    function HI(II) {
      const JI = uI.e[II];
      return 0 !== II && !JI.model && !JI.Pk && !JI.transTex
    }
    const qI = {
        ...DI,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      hI = [0, 0, 0];
    var ZI = function(II) {
      return II[II.Free = 0] = "Free", II[II.Hanging = 1] = "Hanging", II[II.Falling = 2] = "Falling", II
    }(ZI || {});

    function KI() {
      return {
        xs: new Int32Array(kI),
        ys: new Int32Array(kI),
        zs: new Int32Array(kI),
        ceilings: new Uint16Array(kI)
      }
    }
    class yI {
      constructor(II, JI) {
        this.lava = II, this.fluidColumn = JI, this.hang = new gI.e(DI, 4, hI), this.land = new gI.e(qI, 4, hI), this.falls = Array.from({
          length: 33
        }, ((II, JI) => new gI.e(function(II) {
          if (0 === II) return LI;
          const JI = XI(II) + .05;
          return {
            ...LI,
            life: [JI, JI],
            hold: .9
          }
        }(JI), 4, hI))), this.live = KI(), this.count = 0, this.next = KI(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: ZI.Free,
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
      consider(II, JI, iI, pI) {
        let rI = iI;
        for (; rI > iI - 2 + 1 && this.lava[II.getBlockId(JI, rI - 1, pI)];) rI--;
        const mI = rI - 1,
          EI = II.getBlockId(JI, mI, pI);
        if (!(0, xI.i)(EI) || !this.dripsUnder(II, JI, mI, pI)) return;
        this.seen++;
        const gI = this.seen <= kI ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (gI < kI) {
          const II = this.next;
          II.xs[gI] = JI, II.ys[gI] = mI, II.zs[gI] = pI, II.ceilings[gI] = EI
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, kI);
        const II = this.next;
        this.next = this.live, this.live = II
      }
      update(II, JI, iI) {
        this.active > 0 && this.step(II, JI, iI), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * JI, 1), this.budget >= 1 && this.active < 4 && this.start(II, iI) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const II of this.drips) II.phase = ZI.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const II of this.falls) II.dispose()
      }
      dripsUnder(II, JI, iI, pI) {
        return 0 === II.getBlockId(JI, iI - 1, pI) && II.isBlockInLoadedChunk(JI, iI - 1, pI)
      }
      start(II, JI) {
        const iI = Math.floor(Math.random() * this.count),
          pI = this.live,
          rI = pI.xs[iI],
          mI = pI.ys[iI],
          gI = pI.zs[iI];
        if (II.getBlockId(rI, mI, gI) !== pI.ceilings[iI] || !this.lava[II.getBlockId(rI, mI + 1, gI)] || !this.dripsUnder(II, rI, mI, gI)) return !1;
        const wI = this.drips.find((II => II.phase === ZI.Free)),
          MI = wI.at;
        if (MI[0] = rI + .5 + .35 * (2 * Math.random() - 1), MI[1] = mI - PI, MI[2] = gI + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(II, MI, JI)) return !1;
        wI.phase = ZI.Hanging, wI.timer = 2, wI.drop = 0, wI.speck = !1;
        let kI = 0;
        for (let eI = mI - 2; eI > mI - 1 - 8; eI--) {
          const JI = II.getBlockId(rI, eI, gI);
          if (0 !== JI) {
            if (uI.e[JI].Pk) {
              const iI = !HI(kI) && JI < this.fluidColumn.length && II.drawsLoweredFluidTops() ? this.fluidColumn[JI] & EI.c : 0;
              wI.drop = Math.ceil((16 * (mI - eI - 1) + iI) / 4);
              break
            }
            if (II.isSolidToPlayerBlockId(JI)) {
              wI.speck = (0, xI.i)(JI), wI.drop = 4 * (mI - eI - (wI.speck ? 1 : 0));
              break
            }
            kI = JI
          } else kI = JI
        }
        return this.active++, !0
      }
      step(II, JI, iI) {
        for (const pI of this.drips) {
          if (pI.phase === ZI.Free) continue;
          if (pI.timer -= JI, pI.timer > 0) continue;
          if (pI.phase === ZI.Hanging) {
            this.falls[pI.drop].emit(II, pI.at, iI) && (pI.phase = ZI.Falling, pI.timer = pI.drop ? XI(pI.drop) + .05 : eI);
            continue
          }
          const rI = this.at;
          rI[0] = pI.at[0], rI[1] = pI.at[1] + PI - pI.drop / 4 + .03, rI[2] = pI.at[2], pI.speck && !this.land.emit(II, rI, iI) || (pI.phase = ZI.Free, this.active--)
        }
      }
    }
    class cI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = II, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(II, JI, iI) {
        if (II === this.in) return !1;
        if (this.in = II, II) {
          const II = iI - this.outSinceMs;
          return this.fresh = Number.isNaN(II) || II >= 1e3 - this.marginMs, this.inSinceMs = iI, !1
        }
        const pI = iI - this.inSinceMs;
        this.outSinceMs = iI;
        const rI = this.marginMs;
        return JI && pI >= 250 - rI && (this.fresh || pI >= 1500 - rI)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class nI {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(II, JI, iI) {
        return II ? (this.outSinceMs = -1 / 0, this.redip && iI - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = iI), iI - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = iI), iI - this.outSinceMs >= (JI ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = iI), !1))
      }
      lift(II) {
        this.reset(), this.redip = !0, this.dryFromMs = II
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class CI {
      constructor(II, JI) {
        this.localPlayerId = II, this.lava = JI, this.hold = new nI, this.surface = new cI(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(II, JI) {
        const iI = this.inLava(II);
        if (this.surface.update(iI, !0, JI) && this.hold.isIn) return this.hold.lift(JI), II.setLavaMuffle(!1), !0;
        const pI = !iI && this.hold.isIn && II.isAlive(this.localPlayerId) && this.bodyInLava(II);
        return !!this.hold.update(iI, pI, JI) && (II.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(II) {
        this.hold.isIn && II.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(II) {
        const JI = II.getCameraPosition(),
          iI = Math.floor(JI[0]),
          pI = Math.floor(JI[1]),
          rI = Math.floor(JI[2]);
        return !!(Number.isFinite(iI) && Number.isFinite(pI) && Number.isFinite(rI)) && (0 !== this.lava[II.getBlockId(iI, pI, rI)] && II.isAlive(this.localPlayerId))
      }
      bodyInLava(II) {
        const JI = II.getPositionView(this.localPlayerId);
        if (!JI) return !1;
        const iI = Math.floor(JI[0]),
          pI = Math.floor(JI[1]),
          rI = Math.floor(JI[2]);
        return 0 !== this.lava[II.getBlockId(iI, pI, rI)] || 0 !== this.lava[II.getBlockId(iI, pI + 1, rI)]
      }
    }
    var FI = iI(955),
      NI = iI(12961),
      AI = iI(19);
    const VI = [.5, .75],
      bI = [.9, 1.1],
      WI = FI.g.ue * FI.g.playerEyeToHeightRatio;
    class GI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oI;
        this.localPlayerId = II, this.ambientLoops = JI, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Up: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var II, JI;
          null === (II = this.loops[0]) || void 0 === II || II.setRelativeVolume(this.levels[0]), null === (JI = this.loops[1]) || void 0 === JI || JI.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(II, JI, iI) {
        tI(this.ear, II[0], II[1] + WI, II[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - JI, .001)), this.upStretch = Math.max(1, 9 / Math.max(iI + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(II, JI, iI, pI) {
        if (!this.loopsOn) return;
        const rI = this.earSq(II + .5, JI + 1, iI + .5);
        rI < this.nearestSq && (this.nearestSq = rI, tI(this.nearest, II + .5, JI + 1, iI + .5), tI(this.nearestCell, II, JI, iI), this.nearestId = pI)
      }
      endSweep(II, JI, iI, pI) {
        const rI = this.nearestSq < 81;
        this.loopsOn && (rI || pI) ? (rI || (tI(this.nearest, this.ear[0], this.ear[1] - WI, this.ear[2]), this.nearestId = -1), this.loops[1] && fI(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < fI(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), sI(this.secondCell, this.firstCell), this.secondId = this.firstId, sI(this.second, this.placed[1])), this.place(II, 0, this.nearest, pI ? .6 : 0), sI(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(II, JI, iI) ? this.place(II, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(II, JI) {
        var iI;
        if (fI(JI[0], JI[1], JI[2], this.ear) > 36) return;
        const pI = (0, NI.f)("lavaPop");
        pI && (sI(this.popAt, JI), null === (iI = II.playSound(this.localPlayerId, pI, SI(VI), SI(bI), this.popSettings)) || void 0 === iI || iI.setPannerAttr(jI))
      }
      loopAt(II) {
        return this.loops[II] ? this.placed[II] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (AI.p.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (AI.p.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(II, JI, iI) {
        let {
          xs: pI,
          ys: rI,
          zs: mI,
          blockIds: EI
        } = JI, gI = -1, wI = 81;
        for (let DI = 0; DI < iI; DI++) {
          const II = pI[DI] + .5,
            JI = rI[DI] + 1,
            iI = mI[DI] + .5;
          if (fI(II, JI, iI, this.nearest) < 25) continue;
          const EI = this.earSq(II, JI, iI);
          EI < wI && (wI = EI, gI = DI)
        }
        const [MI, uI, xI] = this.secondCell, [kI, eI, PI] = this.second;
        return !!(this.loops[1] && II.getBlockId(MI, uI, xI) === this.secondId && 0 === II.getBlockId(MI, uI + 1, xI) && fI(kI, eI, PI, this.nearest) >= 25 && Math.sqrt(this.earSq(kI, eI, PI)) < Math.min(9, Math.sqrt(wI) + 2)) || !(gI < 0) && (tI(this.secondCell, pI[gI], rI[gI], mI[gI]), this.secondId = EI[gI], tI(this.second, pI[gI] + .5, rI[gI] + 1, mI[gI] + .5), !0)
      }
      place(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const rI = Math.sqrt(this.earSq(iI[0], iI[1], iI[2])),
          mI = Math.max(0, Math.min(1, (9 - rI) / 5)),
          EI = Math.sqrt(fI(iI[0], iI[1] + WI, iI[2], this.ear)),
          gI = Math.max(pI, .6 * mI * Math.min(1, 4 / EI));
        sI(this.placed[JI], iI);
        const wI = this.loops[JI];
        wI ? Math.abs(gI - this.levels[JI]) > .002 && (this.levels[JI] = gI, wI.setRelativeVolume(gI)) : (this.levels[JI] = gI, this.loops[JI] = II.playSound(this.localPlayerId, "lavaNear", gI, 1, void 0, !0), this.volumeWatch ??= AI.p.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= AI.p.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(II, JI, iI) {
        const pI = JI - this.ear[1];
        return (II - this.ear[0]) ** 2 + (pI * (pI > 0 ? this.upStretch : this.downStretch)) ** 2 + (iI - this.ear[2]) ** 2
      }
      stopLoop(II) {
        var JI;
        null === (JI = this.loops[II]) || void 0 === JI || JI.stop(), this.loops[II] = null
      }
    }
    const jI = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function oI() {
      return !0
    }

    function fI(II, JI, iI, pI) {
      return (II - pI[0]) ** 2 + (JI - pI[1]) ** 2 + (iI - pI[2]) ** 2
    }

    function sI(II, JI) {
      II[0] = JI[0], II[1] = JI[1], II[2] = JI[2]
    }

    function tI(II, JI, iI, pI) {
      II[0] = JI, II[1] = iI, II[2] = pI
    }

    function SI(II) {
      let [JI, iI] = II;
      return JI + Math.random() * (iI - JI)
    }
    const TI = 17,
      dI = Math.ceil(4.25),
      aI = 64,
      OI = 6 - .3 * Math.SQRT2,
      YI = {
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
        blendMode: mI.f.Add,
        soft: !1
      },
      RI = {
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
        blendMode: mI.f.Add,
        soft: !1
      },
      QI = {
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
        blendMode: mI.f.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      UI = {
        ...QI,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      lI = [.45, 0, .45],
      vI = [.04, 0, .04],
      zI = [.08, 0, .08],
      BI = [.35, 0, .35];

    function IJ(II, JI) {
      return Math.ceil((JI * II.life[1] + 1) * II.count)
    }
    const JJ = IJ(YI, 4),
      iJ = IJ(RI, .5),
      pJ = IJ(QI, .5),
      rJ = IJ(UI, .6);

    function mJ(II, JI, iI, pI, rI, mI, EI) {
      II.xs[JI] = iI, II.ys[JI] = pI, II.zs[JI] = rI, II.blockIds[JI] = mI, II.surfaceYs[JI] = EI
    }

    function EJ() {
      return {
        xs: new Int32Array(aI),
        ys: new Int32Array(aI),
        zs: new Int32Array(aI),
        blockIds: new Uint16Array(aI),
        surfaceYs: new Float32Array(aI)
      }
    }
    class gJ {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = II, this.sounds = JI, this.lava = new Uint8Array(65536), this.fluidColumn = (0, EI.m)(), this.embers = new gI.e(YI, JJ, lI), this.pops = new gI.e(RI, iJ, vI), this.popSmoke = new gI.e(QI, pJ, zI), this.smoke = new gI.e(UI, rJ, BI), this.drips = new yI(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = EJ(), this.count = 0, this.next = EJ(), this.seen = 0, this.nearLive = EJ(), this.nearCount = 0, this.nearNext = EJ(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(dI * TI), this.heights = new Int32Array(dI * TI), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new MI;
        for (const iI of (0, EI.e)("lava")) this.lava[iI] = 1;
        this.eye = JI ? new CI(II, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(II, JI) {
        this.frame++;
        const iI = II.particlesEnabled();
        if (!iI && !this.sounds) return void this.reset(II);
        const pI = this.eye;
        pI && (this.lavaNear || pI.busy) && pI.update(II, performance.now()) && (this.lastSweepMs = -1 / 0);
        const rI = iI && this.drawsParticles;
        if (this.dripping && !rI && this.drips.reset(), this.dripping = rI, this.band < 4) this.sweepBand(II);
        else {
          const JI = performance.now();
          if (JI - this.lastSweepMs >= 500) {
            const iI = II.getPositionView(this.localPlayerId);
            if (!iI) return void this.reset(II);
            this.lastSweepMs = JI, this.startSweep(iI), this.sweepBand(II)
          }
        }
        const mI = Math.min(JI, 250) / 1e3;
        this.emit(II, mI, iI), rI && this.drips.update(II, mI, this.frame)
      }
      dispose(II) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(II)
      }
      reset(II) {
        var JI, iI;
        this.lights.clear(II), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (JI = this.eye) || void 0 === JI || JI.reset(II), null === (iI = this.sounds) || void 0 === iI || iI.stop()
      }
      startSweep(II) {
        var JI;
        this.x0 = Math.floor(II[0]) - 8, this.y0 = Math.floor(II[1]) - 5, this.z0 = Math.floor(II[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = II[0], this.ear[1] = II[1] + WI, this.ear[2] = II[2], this.feetY = II[1], this.band = 0, this.lights.Ax(this.x0, this.y0, this.z0, TI, 9), this.drips.beginSweep(), null === (JI = this.sounds) || void 0 === JI || JI.beginSweep(II, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(II) {
        const {
          ids: JI,
          heights: iI,
          next: pI,
          nearNext: rI,
          ear: mI,
          x0: gI,
          y0: wI
        } = this, MI = this.z0 + this.band * dI, uI = Math.min(MI + dI, this.z0 + TI), xI = (uI - MI) * TI;
        II.readColumnTops(gI, MI, gI + TI, uI, wI, wI + 9, this.lava, JI, iI);
        const kI = II.drawsLoweredFluidTops();
        for (let XI = 0; XI < xI; XI++) {
          var eI;
          const uI = JI[XI];
          if (0 === uI) continue;
          this.lavaSeen = !0;
          const xI = gI + XI % TI,
            PI = iI[XI],
            DI = MI + Math.floor(XI / TI);
          if (this.lights.add(xI, wI, PI, DI), this.dripping && this.drips.consider(II, xI, PI, DI), !II.isBlockInLoadedChunk(xI, PI + 1, DI) || 0 !== II.getBlockId(xI, PI + 1, DI)) continue;
          null === (eI = this.sounds) || void 0 === eI || eI.offer(xI, PI, DI, uI), this.seen++;
          const LI = this.seen <= aI ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            HI = PI + 1 - (kI ? (this.fluidColumn[uI] & EI.c) / 16 : 0);
          LI < aI && mJ(pI, LI, xI, PI, DI, uI, HI);
          const qI = xI + .5 - mI[0],
            hI = DI + .5 - mI[2],
            ZI = Math.max(Math.abs(HI - mI[1]), Math.abs(HI - this.feetY));
          if (qI * qI + ZI * ZI + hI * hI <= OI * OI) {
            this.nearSeen++;
            const II = this.nearSeen <= aI ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            II < aI && mJ(rI, II, xI, PI, DI, uI, HI)
          }
        }
        var PI, DI, LI;
        (this.band++, 4 === this.band) && (this.lights.finish(II), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, aI), this.next = this.live, this.live = pI, this.nearCount = Math.min(this.nearSeen, aI), this.nearNext = this.nearLive, this.nearLive = rI, this.drips.endSweep(), null === (PI = this.sounds) || void 0 === PI || PI.endSweep(II, pI, this.count, null !== (DI = null === (LI = this.eye) || void 0 === LI ? void 0 : LI.isInside) && void 0 !== DI && DI))
      }
      emit(II, JI, iI) {
        const pI = this.count;
        if (0 === pI) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var rI;
        (this.emberBudget = wJ(this.emberBudget, pI, 3, 4, JI), this.popBudget = wJ(this.popBudget, this.nearCount, 14, .5, JI), this.smokeBudget = wJ(this.smokeBudget, pI, 6, .6, JI), iI && this.emberBudget >= 1 && this.pickCell(II, this.live, pI, 0) && this.embers.emit(II, this.centre, this.frame) && this.emberBudget--, iI && this.smokeBudget >= 1 && this.pickCell(II, this.live, pI, 0) && this.smoke.emit(II, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(II, this.nearLive, this.nearCount, .3) && (!iI || this.pops.emit(II, this.centre, this.frame))) && (iI && this.popSmoke.emit(II, this.centre, this.frame), null === (rI = this.sounds) || void 0 === rI || rI.pop(II, this.centre), this.popBudget--)
      }
      pickCell(II, JI, iI, pI) {
        const rI = Math.floor(Math.random() * iI),
          mI = JI.xs[rI],
          EI = JI.ys[rI],
          gI = JI.zs[rI];
        if (II.getBlockId(mI, EI, gI) !== JI.blockIds[rI] || 0 !== II.getBlockId(mI, EI + 1, gI)) return !1;
        const wI = this.centre;
        return wI[0] = mI + .5 + pI * (2 * Math.random() - 1), wI[1] = JI.surfaceYs[rI], wI[2] = gI + .5 + pI * (2 * Math.random() - 1), !0
      }
    }

    function wJ(II, JI, iI, pI, rI) {
      return Math.min(II + Math.min(JI / iI, pI) * rI, 2)
    }

    function MJ(II, JI) {
      let iI;
      const mI = new gJ(II, new GI(II, JI));
      return {
        onCreate(II) {
          iI = II,
            function() {
              return "undefined" !== typeof window && (II = (0, rI.isMobile)(), JI = (0, pI.e)(), II && null !== JI && uJ.has(JI));
              var II, JI
            }() && mI.drawNoParticles()
        },
        onAfterRender(II) {
          mI.onAfterRender(iI, II)
        },
        onClose() {
          mI.dispose(iI)
        }
      }
    }
    const uJ = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  66752: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      e: () => mI
    });
    const pI = 1 / .6,
      rI = {
        kind: "smokePuff"
      };
    class mI {
      constructor(II, JI, iI) {
        this.style = II, this.capacity = JI, this.half = iI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(II, JI, iI) {
        var pI;
        let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iI === this.lastFrame) return !1;
        if (this.lastFrame = iI, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const mI = null !== (pI = this.particles) && void 0 !== pI ? pI : this.make(II, JI, iI);
        return mI && (mI.moveTo(JI, this.half), mI.emit(rI)), !0
      }
      make(II, JI, iI) {
        if (iI - this.failedFrame < this.retryFrames && iI >= this.failedFrame) return null;
        const mI = II.createParticles(function(II, JI) {
          var iI;
          const [
            [mI, EI, gI],
            [wI, MI, uI]
          ] = II.colours, [xI, kI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, eI = {
            minColor: [mI, EI, gI, xI],
            maxColor: [wI, MI, uI, kI]
          }, PI = [{
            timeFraction: 0,
            ...eI
          }];
          return II.hold && PI.push({
            timeFraction: II.hold,
            ...eI
          }), PI.push({
            timeFraction: 1,
            minColor: [mI, EI, gI, 0],
            maxColor: [wI, MI, uI, 0]
          }), {
            texture: null !== (iI = II.texture) && void 0 !== iI ? iI : II.soft ? rI : "square_particle",
            capacity: JI,
            minLifeTime: II.life[0] / pI,
            maxLifeTime: II.life[1] / pI,
            minEmitPower: II.power[0] * pI,
            maxEmitPower: II.power[1] * pI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * pI * pI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: PI,
            blendMode: II.blendMode
          }
        }(this.style, this.capacity), {
          pos: JI,
          half: this.half
        });
        return mI.isLive() ? (this.retryFrames = 0, this.particles = mI, mI) : (mI.dispose(), this.failedFrame = iI, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  7921: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      e: () => pI,
      g: () => mI,
      i: () => wI,
      k: () => EI
    });
    const pI = ["sine", "triangle", "square", "sawtooth"],
      rI = 55,
      mI = {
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

    function EI(II) {
      return "string" !== typeof II ? II : Object.hasOwn(mI, II) ? mI[II] : null
    }

    function gI(II, JI, iI) {
      return Math.min(iI, Math.max(JI, II))
    }

    function wI(II) {
      const JI = gI(II.durationMs, 10, 500),
        iI = gI(II.attackMs, 0, JI),
        {
          intonation: rI
        } = II;
      return {
        waveform: pI.includes(II.waveform) ? II.waveform : "sine",
        pitchHz: gI(II.pitchHz, 20, 4e3),
        glideSemitones: gI(II.glideSemitones, -24, 24),
        durationMs: JI,
        attackMs: iI,
        releaseMs: gI(II.releaseMs, 0, JI - iI),
        lowpassHz: null === II.lowpassHz ? null : gI(II.lowpassHz, 20, 2e4),
        volume: gI(II.volume, 0, 2),
        intonation: {
          variationSemitones: gI(rI.variationSemitones, 0, 6),
          declineSemitones: gI(rI.declineSemitones, 0, 12),
          questionRiseSemitones: gI(rI.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: gI(rI.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: gI(II.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);