export const id = 133;
export const ids = [133];
export const modules = {
  7782: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => fO,
      f: () => WO
    });
    var TO = MO(7786),
      SO = MO(383);
    const HO = 120,
      IO = 260,
      uO = 1.15,
      kO = 1.2,
      aO = 2,
      QO = 1.08,
      LO = .8,
      gO = .95,
      zO = 8,
      EO = "[\"')\\]\u300d\u300f\uff09]*",
      PO = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${EO}$`),
      xO = new RegExp(`[?\uff1f]${EO}$`),
      XO = new RegExp(`[!\uff01]${EO}$`),
      pO = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      wO = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      CO = new RegExp(`[${wO}]`),
      ZO = new RegExp(`[${wO}]|[^${wO}]+`, "g"),
      KO = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function UO(OO) {
      let DO = 2166136261;
      for (let MO = 0; MO < OO.length; MO++) DO ^= OO.charCodeAt(MO), DO = Math.imul(DO, 16777619);
      return (DO >>> 0) / 4294967295 * 2 - 1
    }

    function sO(OO) {
      var DO;
      if (CO.test(OO)) return 1;
      const MO = OO.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        TO = MO.replace(/[^0-9]/g, "");
      if (TO.length > 0 && !/\p{L}/u.test(MO)) return Math.min(TO.length, 4);
      const SO = null !== (DO = MO.match(KO)) && void 0 !== DO ? DO : [];
      if (0 === SO.length) {
        var HO, IO;
        const OO = null !== (HO = null === (IO = MO.match(/\p{L}/gu)) || void 0 === IO ? void 0 : IO.length) && void 0 !== HO ? HO : 0;
        return 0 === OO ? 0 : Math.min(Math.max(1, Math.round(OO / 2.5)), zO)
      }
      const uO = MO.replace(/[^\p{L}]/gu, ""),
        kO = SO.length > 1 && "e" === SO.at(-1) && uO.endsWith("e") && !uO.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(OO.replace(/[^\p{L}]/gu, ""));
      return Math.min(SO.length - (kO ? 1 : 0), zO)
    }

    function AO(OO) {
      return OO.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function RO(OO) {
      const DO = OO.replace(/[^\p{L}]/gu, "");
      return DO.length >= 2 && DO === DO.toUpperCase() && DO !== DO.toLowerCase()
    }

    function jO(OO, DO) {
      var MO;
      const zO = DO && (0, TO.i)(DO),
        EO = null !== (MO = null === zO || void 0 === zO ? void 0 : zO.syllableMs) && void 0 !== MO ? MO : TO.d,
        wO = function(OO) {
          const DO = [];
          for (const TO of (0, SO.zc)(OO))
            if ("string" === typeof TO)
              for (const OO of TO.split(/(\s+)/)) {
                if ("" === OO) continue;
                if (/^\s+$/.test(OO)) {
                  DO.push({
                    kind: "space",
                    text: OO
                  });
                  continue
                }
                if (!CO.test(OO)) {
                  DO.push({
                    kind: "word",
                    text: OO,
                    delayMs: 0
                  });
                  continue
                }
                let TO = !0;
                for (const SO of null !== (MO = OO.match(ZO)) && void 0 !== MO ? MO : []) {
                  var MO;
                  const OO = DO.at(-1);
                  TO || "word" !== (null === OO || void 0 === OO ? void 0 : OO.kind) || CO.test(SO) || /[\p{L}\p{N}]/u.test(SO) ? (TO || DO.push({
                    kind: "space",
                    text: "\u200b"
                  }), DO.push({
                    kind: "word",
                    text: SO,
                    delayMs: 0
                  }), TO = !1) : OO.text += SO
                }
              } else DO.push({
                kind: "icon",
                text: TO.icon,
                delayMs: 0
              });
          return DO
        }(OO),
        KO = [];
      let jO = [];
      for (const TO of wO) "space" !== TO.kind && (jO.push(TO), PO.test(TO.text) && (KO.push(jO), jO = []));
      KO.push(jO);
      const eO = [];
      let yO = 0;
      for (const TO of KO) {
        var iO, YO;
        const OO = null !== (iO = null === (YO = TO.at(-1)) || void 0 === YO ? void 0 : YO.text) && void 0 !== iO ? iO : "",
          DO = xO.test(OO),
          MO = XO.test(OO),
          SO = TO.map((OO => "word" === OO.kind ? sO(OO.text) : 1)),
          wO = SO.findLastIndex((OO => OO > 0));
        for (const [xO, XO] of TO.entries()) {
          const OO = "word" === XO.kind,
            TO = SO[xO];
          XO.delayMs = yO;
          for (let SO = 0; zO && SO < TO; SO++) {
            const {
              intonation: HO
            } = zO;
            let IO = wO > 0 ? -HO.declineSemitones * (xO / wO) : 0;
            IO += UO(`${AO(XO.text)}|${SO}`) * HO.variationSemitones;
            const PO = Math.min(1, HO.variationSemitones);
            let pO = zO.glideSemitones,
              CO = 1;
            MO && (IO += HO.exclaimLiftSemitones, CO *= uO), DO && xO === wO && (IO += HO.questionRiseSemitones * (TO > 1 ? .5 + .5 * SO / (TO - 1) : 1), SO === TO - 1 && (pO = Math.abs(pO) + HO.questionRiseSemitones / 2)), OO && RO(XO.text) && (IO += aO * PO, CO *= kO), TO > 1 && 0 === SO && (IO += LO * PO, CO *= QO), eO.push({
              atMs: yO + SO * EO,
              semitones: IO,
              glideSemitones: pO,
              durationMs: SO < TO - 1 ? Math.min(zO.durationMs, EO * gO) : zO.durationMs,
              level: CO
            })
          }
          yO += TO * EO + (PO.test(XO.text) ? IO : pO.test(XO.text) ? HO : 0)
        }
      }
      return {
        pieces: wO.map((OO => "space" === OO.kind ? OO : "icon" === OO.kind ? {
          kind: "icon",
          icon: OO.text,
          delayMs: OO.delayMs
        } : {
          kind: "word",
          text: OO.text,
          delayMs: OO.delayMs
        })),
        blips: eO
      }
    }
    var eO = MO(1489),
      yO = MO(1540),
      iO = MO(2605);

    function YO(OO) {
      if ("string" === typeof OO) return OO;
      const DO = yO.d.get().getCurrentLanguageCode();
      return (0, eO.s)(DO, OO.translationKey, (0, eO.r)(OO.params, iO.d.shown))
    }

    function WO(OO) {
      const DO = void 0 === OO.voice ? null : (0, TO.k)(OO.voice),
        MO = DO && (0, TO.i)(DO);
      return {
        plan: jO(YO(OO.line), MO),
        synth: MO
      }
    }

    function fO(OO) {
      const DO = [];
      let MO = [];
      for (const [SO, HO] of OO.entries()) {
        var TO;
        "space" === HO.kind && (" " !== HO.text || "icon" !== (null === (TO = OO[SO + 1]) || void 0 === TO ? void 0 : TO.kind)) ? (MO.length > 0 && DO.push(MO), DO.push([HO]), MO = []) : MO.push(HO)
      }
      return MO.length > 0 && DO.push(MO), DO
    }
  },
  66437: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aD
    });
    var TO = MO(901),
      SO = MO(96),
      HO = MO(3911),
      IO = MO(45415),
      uO = MO(66430),
      kO = MO(46434);
    class aO {
      constructor() {
        this.bounds = new Int32Array(6 * kO.j), this.next = new Float64Array(4 * kO.j), this.sent = new Float64Array(4 * kO.j), this.uB = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      AL(OO, DO, MO, TO, SO) {
        this.midX = OO + TO / 2, this.midY = DO + SO / 2, this.midZ = MO + TO / 2;
        const HO = this.bounds;
        for (let IO = 0; IO < HO.length; IO += 6) HO[IO] = HO[IO + 1] = HO[IO + 2] = 2147483647, HO[IO + 3] = HO[IO + 4] = HO[IO + 5] = -2147483648
      }
      add(OO, DO, MO, TO) {
        const SO = (OO >= this.midX ? 1 : 0) | (MO >= this.midY ? 2 : 0) | (TO >= this.midZ ? 4 : 0),
          HO = this.bounds,
          IO = 6 * SO;
        HO[IO] = Math.min(HO[IO], OO), HO[IO + 1] = Math.min(HO[IO + 1], DO), HO[IO + 2] = Math.min(HO[IO + 2], TO), HO[IO + 3] = Math.max(HO[IO + 3], OO), HO[IO + 4] = Math.max(HO[IO + 4], MO), HO[IO + 5] = Math.max(HO[IO + 5], TO)
      }
      finish(OO) {
        const DO = this.bounds,
          MO = this.next;
        MO.fill(0);
        let TO = 0;
        for (let SO = 0; SO < DO.length; SO += 6) {
          if (DO[SO] > DO[SO + 3]) continue;
          const OO = DO[SO + 3] + 1 - DO[SO],
            HO = DO[SO + 4] + 1 - DO[SO + 1],
            IO = DO[SO + 5] + 1 - DO[SO + 2],
            uO = 4 * TO;
          MO[uO] = DO[SO] + OO / 2, MO[uO + 1] = DO[SO + 1] + HO / 2, MO[uO + 2] = DO[SO + 2] + IO / 2, MO[uO + 3] = Math.sqrt(OO * OO + HO * HO + IO * IO) / 2 + 8, TO++
        }
        this.send(OO, TO)
      }
      clear(OO) {
        this.next.fill(0), this.send(OO, 0)
      }
      send(OO, DO) {
        const {
          next: MO,
          sent: TO
        } = this;
        let SO = DO === this.uB;
        for (let HO = 0; SO && HO < MO.length; HO++) SO = MO[HO] === TO[HO];
        SO || (TO.set(MO), this.uB = DO, OO.setLavaLights(TO, DO))
      }
    }
    var QO = MO(9579),
      LO = MO(45436);
    const gO = 16,
      zO = Math.sqrt(16 / 24),
      EO = .05,
      PO = {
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
        blendMode: HO.h.Add,
        soft: !1,
        hold: .95
      },
      xO = {
        ...PO,
        life: [zO, zO],
        lift: -24,
        hold: .7
      };

    function XO(OO) {
      return Math.sqrt(2 * (OO / 4 - EO) / 24)
    }

    function pO(OO) {
      const DO = QO.j[OO];
      return 0 !== OO && !DO.model && !DO.bL && !DO.transTex
    }
    const wO = {
        ...PO,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      CO = [0, 0, 0];
    var ZO = function(OO) {
      return OO[OO.Free = 0] = "Free", OO[OO.Hanging = 1] = "Hanging", OO[OO.Falling = 2] = "Falling", OO
    }(ZO || {});

    function KO() {
      return {
        xs: new Int32Array(gO),
        ys: new Int32Array(gO),
        zs: new Int32Array(gO),
        ceilings: new Uint16Array(gO)
      }
    }
    class UO {
      constructor(OO, DO) {
        this.lava = OO, this.fluidColumn = DO, this.hang = new uO.d(PO, 4, CO), this.land = new uO.d(wO, 4, CO), this.falls = Array.from({
          length: 33
        }, ((OO, DO) => new uO.d(function(OO) {
          if (0 === OO) return xO;
          const DO = XO(OO) + .05;
          return {
            ...xO,
            life: [DO, DO],
            hold: .9
          }
        }(DO), 4, CO))), this.live = KO(), this.count = 0, this.next = KO(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: ZO.Free,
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
      consider(OO, DO, MO, TO) {
        let SO = MO;
        for (; SO > MO - 2 + 1 && this.lava[OO.getBlockId(DO, SO - 1, TO)];) SO--;
        const HO = SO - 1,
          IO = OO.getBlockId(DO, HO, TO);
        if (!(0, LO.f)(IO) || !this.dripsUnder(OO, DO, HO, TO)) return;
        this.seen++;
        const uO = this.seen <= gO ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (uO < gO) {
          const OO = this.next;
          OO.xs[uO] = DO, OO.ys[uO] = HO, OO.zs[uO] = TO, OO.ceilings[uO] = IO
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, gO);
        const OO = this.next;
        this.next = this.live, this.live = OO
      }
      update(OO, DO, MO) {
        this.active > 0 && this.step(OO, DO, MO), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * DO, 1), this.budget >= 1 && this.active < 4 && this.start(OO, MO) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const OO of this.drips) OO.phase = ZO.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const OO of this.falls) OO.dispose()
      }
      dripsUnder(OO, DO, MO, TO) {
        return 0 === OO.getBlockId(DO, MO - 1, TO) && OO.isBlockInLoadedChunk(DO, MO - 1, TO)
      }
      start(OO, DO) {
        const MO = Math.floor(Math.random() * this.count),
          TO = this.live,
          SO = TO.xs[MO],
          HO = TO.ys[MO],
          uO = TO.zs[MO];
        if (OO.getBlockId(SO, HO, uO) !== TO.ceilings[MO] || !this.lava[OO.getBlockId(SO, HO + 1, uO)] || !this.dripsUnder(OO, SO, HO, uO)) return !1;
        const kO = this.drips.find((OO => OO.phase === ZO.Free)),
          aO = kO.at;
        if (aO[0] = SO + .5 + .35 * (2 * Math.random() - 1), aO[1] = HO - EO, aO[2] = uO + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(OO, aO, DO)) return !1;
        kO.phase = ZO.Hanging, kO.timer = 2, kO.drop = 0, kO.speck = !1;
        let gO = 0;
        for (let zO = HO - 2; zO > HO - 1 - 8; zO--) {
          const DO = OO.getBlockId(SO, zO, uO);
          if (0 !== DO) {
            if (QO.j[DO].bL) {
              const MO = !pO(gO) && DO < this.fluidColumn.length && OO.drawsLoweredFluidTops() ? this.fluidColumn[DO] & IO.e : 0;
              kO.drop = Math.ceil((16 * (HO - zO - 1) + MO) / 4);
              break
            }
            if (OO.isSolidToPlayerBlockId(DO)) {
              kO.speck = (0, LO.f)(DO), kO.drop = 4 * (HO - zO - (kO.speck ? 1 : 0));
              break
            }
            gO = DO
          } else gO = DO
        }
        return this.active++, !0
      }
      step(OO, DO, MO) {
        for (const TO of this.drips) {
          if (TO.phase === ZO.Free) continue;
          if (TO.timer -= DO, TO.timer > 0) continue;
          if (TO.phase === ZO.Hanging) {
            this.falls[TO.drop].emit(OO, TO.at, MO) && (TO.phase = ZO.Falling, TO.timer = TO.drop ? XO(TO.drop) + .05 : zO);
            continue
          }
          const SO = this.at;
          SO[0] = TO.at[0], SO[1] = TO.at[1] + EO - TO.drop / 4 + .03, SO[2] = TO.at[2], TO.speck && !this.land.emit(OO, SO, MO) || (TO.phase = ZO.Free, this.active--)
        }
      }
    }
    class sO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = OO, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(OO, DO, MO) {
        if (OO === this.in) return !1;
        if (this.in = OO, OO) {
          const OO = MO - this.outSinceMs;
          return this.fresh = Number.isNaN(OO) || OO >= 1e3 - this.marginMs, this.inSinceMs = MO, !1
        }
        const TO = MO - this.inSinceMs;
        this.outSinceMs = MO;
        const SO = this.marginMs;
        return DO && TO >= 250 - SO && (this.fresh || TO >= 1500 - SO)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class AO {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(OO, DO, MO) {
        return OO ? (this.outSinceMs = -1 / 0, this.redip && MO - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = MO), MO - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = MO), MO - this.outSinceMs >= (DO ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = MO), !1))
      }
      lift(OO) {
        this.reset(), this.redip = !0, this.dryFromMs = OO
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class RO {
      constructor(OO, DO) {
        this.localPlayerId = OO, this.lava = DO, this.hold = new AO, this.surface = new sO(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(OO, DO) {
        const MO = this.inLava(OO);
        if (this.surface.update(MO, !0, DO) && this.hold.isIn) return this.hold.lift(DO), OO.setLavaMuffle(!1), !0;
        const TO = !MO && this.hold.isIn && OO.isAlive(this.localPlayerId) && this.bodyInLava(OO);
        return !!this.hold.update(MO, TO, DO) && (OO.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(OO) {
        this.hold.isIn && OO.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(OO) {
        const DO = OO.getCameraPosition(),
          MO = Math.floor(DO[0]),
          TO = Math.floor(DO[1]),
          SO = Math.floor(DO[2]);
        return !!(Number.isFinite(MO) && Number.isFinite(TO) && Number.isFinite(SO)) && (0 !== this.lava[OO.getBlockId(MO, TO, SO)] && OO.isAlive(this.localPlayerId))
      }
      bodyInLava(OO) {
        const DO = OO.getPositionView(this.localPlayerId);
        if (!DO) return !1;
        const MO = Math.floor(DO[0]),
          TO = Math.floor(DO[1]),
          SO = Math.floor(DO[2]);
        return 0 !== this.lava[OO.getBlockId(MO, TO, SO)] || 0 !== this.lava[OO.getBlockId(MO, TO + 1, SO)]
      }
    }
    var jO = MO(861),
      eO = MO(13260),
      yO = MO(18);
    const iO = [.5, .75],
      YO = [.9, 1.1],
      WO = jO.g.mg * jO.g.playerEyeToHeightRatio;
    class fO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lO;
        this.localPlayerId = OO, this.ambientLoops = DO, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          mD: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var OO, DO;
          null === (OO = this.loops[0]) || void 0 === OO || OO.setRelativeVolume(this.levels[0]), null === (DO = this.loops[1]) || void 0 === DO || DO.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(OO, DO, MO) {
        hO(this.ear, OO[0], OO[1] + WO, OO[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - DO, .001)), this.upStretch = Math.max(1, 9 / Math.max(MO + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(OO, DO, MO, TO) {
        if (!this.loopsOn) return;
        const SO = this.earSq(OO + .5, DO + 1, MO + .5);
        SO < this.nearestSq && (this.nearestSq = SO, hO(this.nearest, OO + .5, DO + 1, MO + .5), hO(this.nearestCell, OO, DO, MO), this.nearestId = TO)
      }
      endSweep(OO, DO, MO, TO) {
        const SO = this.nearestSq < 81;
        this.loopsOn && (SO || TO) ? (SO || (hO(this.nearest, this.ear[0], this.ear[1] - WO, this.ear[2]), this.nearestId = -1), this.loops[1] && dO(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < dO(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), qO(this.secondCell, this.firstCell), this.secondId = this.firstId, qO(this.second, this.placed[1])), this.place(OO, 0, this.nearest, TO ? .6 : 0), qO(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(OO, DO, MO) ? this.place(OO, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(OO, DO) {
        var MO;
        if (dO(DO[0], DO[1], DO[2], this.ear) > 36) return;
        const TO = (0, eO.i)("lavaPop");
        TO && (qO(this.popAt, DO), null === (MO = OO.playSound(this.localPlayerId, TO, rO(iO), rO(YO), this.popSettings)) || void 0 === MO || MO.setPannerAttr(NO))
      }
      loopAt(OO) {
        return this.loops[OO] ? this.placed[OO] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (yO.k.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (yO.k.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(OO, DO, MO) {
        let {
          xs: TO,
          ys: SO,
          zs: HO,
          blockIds: IO
        } = DO, uO = -1, kO = 81;
        for (let PO = 0; PO < MO; PO++) {
          const OO = TO[PO] + .5,
            DO = SO[PO] + 1,
            MO = HO[PO] + .5;
          if (dO(OO, DO, MO, this.nearest) < 25) continue;
          const IO = this.earSq(OO, DO, MO);
          IO < kO && (kO = IO, uO = PO)
        }
        const [aO, QO, LO] = this.secondCell, [gO, zO, EO] = this.second;
        return !!(this.loops[1] && OO.getBlockId(aO, QO, LO) === this.secondId && 0 === OO.getBlockId(aO, QO + 1, LO) && dO(gO, zO, EO, this.nearest) >= 25 && Math.sqrt(this.earSq(gO, zO, EO)) < Math.min(9, Math.sqrt(kO) + 2)) || !(uO < 0) && (hO(this.secondCell, TO[uO], SO[uO], HO[uO]), this.secondId = IO[uO], hO(this.second, TO[uO] + .5, SO[uO] + 1, HO[uO] + .5), !0)
      }
      place(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const SO = Math.sqrt(this.earSq(MO[0], MO[1], MO[2])),
          HO = Math.max(0, Math.min(1, (9 - SO) / 5)),
          IO = Math.sqrt(dO(MO[0], MO[1] + WO, MO[2], this.ear)),
          uO = Math.max(TO, .6 * HO * Math.min(1, 4 / IO));
        qO(this.placed[DO], MO);
        const kO = this.loops[DO];
        kO ? Math.abs(uO - this.levels[DO]) > .002 && (this.levels[DO] = uO, kO.setRelativeVolume(uO)) : (this.levels[DO] = uO, this.loops[DO] = OO.playSound(this.localPlayerId, "lavaNear", uO, 1, void 0, !0), this.volumeWatch ??= yO.k.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= yO.k.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(OO, DO, MO) {
        const TO = DO - this.ear[1];
        return (OO - this.ear[0]) ** 2 + (TO * (TO > 0 ? this.upStretch : this.downStretch)) ** 2 + (MO - this.ear[2]) ** 2
      }
      stopLoop(OO) {
        var DO;
        null === (DO = this.loops[OO]) || void 0 === DO || DO.stop(), this.loops[OO] = null
      }
    }
    const NO = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function lO() {
      return !0
    }

    function dO(OO, DO, MO, TO) {
      return (OO - TO[0]) ** 2 + (DO - TO[1]) ** 2 + (MO - TO[2]) ** 2
    }

    function qO(OO, DO) {
      OO[0] = DO[0], OO[1] = DO[1], OO[2] = DO[2]
    }

    function hO(OO, DO, MO, TO) {
      OO[0] = DO, OO[1] = MO, OO[2] = TO
    }

    function rO(OO) {
      let [DO, MO] = OO;
      return DO + Math.random() * (MO - DO)
    }
    const cO = 17,
      JO = Math.ceil(4.25),
      BO = 64,
      mO = 6 - .3 * Math.SQRT2,
      FO = {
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
        blendMode: HO.h.Add,
        soft: !1
      },
      tO = {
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
        blendMode: HO.h.Add,
        soft: !1
      },
      oO = {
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
        blendMode: HO.h.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      vO = {
        ...oO,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      VO = [.45, 0, .45],
      bO = [.04, 0, .04],
      GO = [.08, 0, .08],
      nO = [.35, 0, .35];

    function OD(OO, DO) {
      return Math.ceil((DO * OO.life[1] + 1) * OO.count)
    }
    const DD = OD(FO, 4),
      MD = OD(tO, .5),
      TD = OD(oO, .5),
      SD = OD(vO, .6);

    function HD(OO, DO, MO, TO, SO, HO, IO) {
      OO.xs[DO] = MO, OO.ys[DO] = TO, OO.zs[DO] = SO, OO.blockIds[DO] = HO, OO.surfaceYs[DO] = IO
    }

    function ID() {
      return {
        xs: new Int32Array(BO),
        ys: new Int32Array(BO),
        zs: new Int32Array(BO),
        blockIds: new Uint16Array(BO),
        surfaceYs: new Float32Array(BO)
      }
    }
    class uD {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = OO, this.sounds = DO, this.lava = new Uint8Array(65536), this.fluidColumn = (0, IO.o)(), this.embers = new uO.d(FO, DD, VO), this.pops = new uO.d(tO, MD, bO), this.popSmoke = new uO.d(oO, TD, GO), this.smoke = new uO.d(vO, SD, nO), this.drips = new UO(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = ID(), this.count = 0, this.next = ID(), this.seen = 0, this.nearLive = ID(), this.nearCount = 0, this.nearNext = ID(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(JO * cO), this.heights = new Int32Array(JO * cO), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new aO;
        for (const MO of (0, IO.h)("lava")) this.lava[MO] = 1;
        this.eye = DO ? new RO(OO, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(OO, DO) {
        this.frame++;
        const MO = OO.particlesEnabled();
        if (!MO && !this.sounds) return void this.reset(OO);
        const TO = this.eye;
        TO && (this.lavaNear || TO.busy) && TO.update(OO, performance.now()) && (this.lastSweepMs = -1 / 0);
        const SO = MO && this.drawsParticles;
        if (this.dripping && !SO && this.drips.reset(), this.dripping = SO, this.band < 4) this.sweepBand(OO);
        else {
          const DO = performance.now();
          if (DO - this.lastSweepMs >= 500) {
            const MO = OO.getPositionView(this.localPlayerId);
            if (!MO) return void this.reset(OO);
            this.lastSweepMs = DO, this.startSweep(MO), this.sweepBand(OO)
          }
        }
        const HO = Math.min(DO, 250) / 1e3;
        this.emit(OO, HO, MO), SO && this.drips.update(OO, HO, this.frame)
      }
      dispose(OO) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(OO)
      }
      reset(OO) {
        var DO, MO;
        this.lights.clear(OO), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (DO = this.eye) || void 0 === DO || DO.reset(OO), null === (MO = this.sounds) || void 0 === MO || MO.stop()
      }
      startSweep(OO) {
        var DO;
        this.x0 = Math.floor(OO[0]) - 8, this.y0 = Math.floor(OO[1]) - 5, this.z0 = Math.floor(OO[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = OO[0], this.ear[1] = OO[1] + WO, this.ear[2] = OO[2], this.feetY = OO[1], this.band = 0, this.lights.AL(this.x0, this.y0, this.z0, cO, 9), this.drips.beginSweep(), null === (DO = this.sounds) || void 0 === DO || DO.beginSweep(OO, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(OO) {
        const {
          ids: DO,
          heights: MO,
          next: TO,
          nearNext: SO,
          ear: HO,
          x0: uO,
          y0: kO
        } = this, aO = this.z0 + this.band * JO, QO = Math.min(aO + JO, this.z0 + cO), LO = (QO - aO) * cO;
        OO.readColumnTops(uO, aO, uO + cO, QO, kO, kO + 9, this.lava, DO, MO);
        const gO = OO.drawsLoweredFluidTops();
        for (let XO = 0; XO < LO; XO++) {
          var zO;
          const QO = DO[XO];
          if (0 === QO) continue;
          this.lavaSeen = !0;
          const LO = uO + XO % cO,
            EO = MO[XO],
            PO = aO + Math.floor(XO / cO);
          if (this.lights.add(LO, kO, EO, PO), this.dripping && this.drips.consider(OO, LO, EO, PO), !OO.isBlockInLoadedChunk(LO, EO + 1, PO) || 0 !== OO.getBlockId(LO, EO + 1, PO)) continue;
          null === (zO = this.sounds) || void 0 === zO || zO.offer(LO, EO, PO, QO), this.seen++;
          const xO = this.seen <= BO ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            pO = EO + 1 - (gO ? (this.fluidColumn[QO] & IO.e) / 16 : 0);
          xO < BO && HD(TO, xO, LO, EO, PO, QO, pO);
          const wO = LO + .5 - HO[0],
            CO = PO + .5 - HO[2],
            ZO = Math.max(Math.abs(pO - HO[1]), Math.abs(pO - this.feetY));
          if (wO * wO + ZO * ZO + CO * CO <= mO * mO) {
            this.nearSeen++;
            const OO = this.nearSeen <= BO ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            OO < BO && HD(SO, OO, LO, EO, PO, QO, pO)
          }
        }
        var EO, PO, xO;
        (this.band++, 4 === this.band) && (this.lights.finish(OO), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, BO), this.next = this.live, this.live = TO, this.nearCount = Math.min(this.nearSeen, BO), this.nearNext = this.nearLive, this.nearLive = SO, this.drips.endSweep(), null === (EO = this.sounds) || void 0 === EO || EO.endSweep(OO, TO, this.count, null !== (PO = null === (xO = this.eye) || void 0 === xO ? void 0 : xO.isInside) && void 0 !== PO && PO))
      }
      emit(OO, DO, MO) {
        const TO = this.count;
        if (0 === TO) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var SO;
        (this.emberBudget = kD(this.emberBudget, TO, 3, 4, DO), this.popBudget = kD(this.popBudget, this.nearCount, 14, .5, DO), this.smokeBudget = kD(this.smokeBudget, TO, 6, .6, DO), MO && this.emberBudget >= 1 && this.pickCell(OO, this.live, TO, 0) && this.embers.emit(OO, this.centre, this.frame) && this.emberBudget--, MO && this.smokeBudget >= 1 && this.pickCell(OO, this.live, TO, 0) && this.smoke.emit(OO, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(OO, this.nearLive, this.nearCount, .3) && (!MO || this.pops.emit(OO, this.centre, this.frame))) && (MO && this.popSmoke.emit(OO, this.centre, this.frame), null === (SO = this.sounds) || void 0 === SO || SO.pop(OO, this.centre), this.popBudget--)
      }
      pickCell(OO, DO, MO, TO) {
        const SO = Math.floor(Math.random() * MO),
          HO = DO.xs[SO],
          IO = DO.ys[SO],
          uO = DO.zs[SO];
        if (OO.getBlockId(HO, IO, uO) !== DO.blockIds[SO] || 0 !== OO.getBlockId(HO, IO + 1, uO)) return !1;
        const kO = this.centre;
        return kO[0] = HO + .5 + TO * (2 * Math.random() - 1), kO[1] = DO.surfaceYs[SO], kO[2] = uO + .5 + TO * (2 * Math.random() - 1), !0
      }
    }

    function kD(OO, DO, MO, TO, SO) {
      return Math.min(OO + Math.min(DO / MO, TO) * SO, 2)
    }

    function aD(OO, DO) {
      let MO;
      const HO = new uD(OO, new fO(OO, DO));
      return {
        onCreate(OO) {
          MO = OO,
            function() {
              return "undefined" !== typeof window && (OO = (0, SO.isMobile)(), DO = (0, TO.c)(), OO && null !== DO && QD.has(DO));
              var OO, DO
            }() && HO.drawNoParticles()
        },
        onAfterRender(OO) {
          HO.onAfterRender(MO, OO)
        },
        onClose() {
          HO.dispose(MO)
        }
      }
    }
    const QD = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  66430: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => HO
    });
    const TO = 1 / .6,
      SO = {
        kind: "smokePuff"
      };
    class HO {
      constructor(OO, DO, MO) {
        this.style = OO, this.capacity = DO, this.half = MO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(OO, DO, MO) {
        var TO;
        let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (MO === this.lastFrame) return !1;
        if (this.lastFrame = MO, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const HO = null !== (TO = this.particles) && void 0 !== TO ? TO : this.make(OO, DO, MO);
        return HO && (HO.moveTo(DO, this.half), HO.emit(SO)), !0
      }
      make(OO, DO, MO) {
        if (MO - this.failedFrame < this.retryFrames && MO >= this.failedFrame) return null;
        const HO = OO.createParticles(function(OO, DO) {
          var MO;
          const [
            [HO, IO, uO],
            [kO, aO, QO]
          ] = OO.colours, [LO, gO] = "number" === typeof OO.alpha ? [OO.alpha, OO.alpha] : OO.alpha, zO = {
            minColor: [HO, IO, uO, LO],
            maxColor: [kO, aO, QO, gO]
          }, EO = [{
            timeFraction: 0,
            ...zO
          }];
          return OO.hold && EO.push({
            timeFraction: OO.hold,
            ...zO
          }), EO.push({
            timeFraction: 1,
            minColor: [HO, IO, uO, 0],
            maxColor: [kO, aO, QO, 0]
          }), {
            texture: null !== (MO = OO.texture) && void 0 !== MO ? MO : OO.soft ? SO : "square_particle",
            capacity: DO,
            minLifeTime: OO.life[0] / TO,
            maxLifeTime: OO.life[1] / TO,
            minEmitPower: OO.power[0] * TO,
            maxEmitPower: OO.power[1] * TO,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            emitRate: 0,
            gravity: [0, OO.lift * TO * TO, 0],
            dir1: [-OO.spread, 1, -OO.spread],
            dir2: [OO.spread, 1, OO.spread],
            colorGradients: EO,
            blendMode: OO.blendMode
          }
        }(this.style, this.capacity), {
          pos: DO,
          half: this.half
        });
        return HO.isLive() ? (this.retryFrames = 0, this.particles = HO, HO) : (HO.dispose(), this.failedFrame = MO, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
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
  7786: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      f: () => TO,
      g: () => HO,
      i: () => kO,
      k: () => IO
    });
    const TO = ["sine", "triangle", "square", "sawtooth"],
      SO = 55,
      HO = {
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

    function IO(OO) {
      return "string" !== typeof OO ? OO : Object.hasOwn(HO, OO) ? HO[OO] : null
    }

    function uO(OO, DO, MO) {
      return Math.min(MO, Math.max(DO, OO))
    }

    function kO(OO) {
      const DO = uO(OO.durationMs, 10, 500),
        MO = uO(OO.attackMs, 0, DO),
        {
          intonation: SO
        } = OO;
      return {
        waveform: TO.includes(OO.waveform) ? OO.waveform : "sine",
        pitchHz: uO(OO.pitchHz, 20, 4e3),
        glideSemitones: uO(OO.glideSemitones, -24, 24),
        durationMs: DO,
        attackMs: MO,
        releaseMs: uO(OO.releaseMs, 0, DO - MO),
        lowpassHz: null === OO.lowpassHz ? null : uO(OO.lowpassHz, 20, 2e4),
        volume: uO(OO.volume, 0, 2),
        intonation: {
          variationSemitones: uO(SO.variationSemitones, 0, 6),
          declineSemitones: uO(SO.declineSemitones, 0, 12),
          questionRiseSemitones: uO(SO.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: uO(SO.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: uO(OO.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);