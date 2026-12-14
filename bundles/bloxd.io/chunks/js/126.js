export const id = 126;
export const ids = [126];
export const modules = {
  7482: (pp, op, gp) => {
    gp.d(op, {
      b: () => Xp,
      d: () => np
    });
    var Zp = gp(7489),
      Tp = gp(432);
    const zp = 120,
      Op = 260,
      Dp = 1.15,
      ap = 1.2,
      Bp = 2,
      Ip = 1.08,
      lp = .8,
      bp = .95,
      jp = 8,
      qp = "[\"')\\]\u300d\u300f\uff09]*",
      Cp = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${qp}$`),
      ip = new RegExp(`[?\uff1f]${qp}$`),
      Up = new RegExp(`[!\uff01]${qp}$`),
      rp = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      dp = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Vp = new RegExp(`[${dp}]`),
      vp = new RegExp(`[${dp}]|[^${dp}]+`, "g"),
      Sp = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Rp(pp) {
      let op = 2166136261;
      for (let gp = 0; gp < pp.length; gp++) op ^= pp.charCodeAt(gp), op = Math.imul(op, 16777619);
      return (op >>> 0) / 4294967295 * 2 - 1
    }

    function Fp(pp) {
      var op;
      if (Vp.test(pp)) return 1;
      const gp = pp.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Zp = gp.replace(/[^0-9]/g, "");
      if (Zp.length > 0 && !/\p{L}/u.test(gp)) return Math.min(Zp.length, 4);
      const Tp = null !== (op = gp.match(Sp)) && void 0 !== op ? op : [];
      if (0 === Tp.length) {
        var zp, Op;
        const pp = null !== (zp = null === (Op = gp.match(/\p{L}/gu)) || void 0 === Op ? void 0 : Op.length) && void 0 !== zp ? zp : 0;
        return 0 === pp ? 0 : Math.min(Math.max(1, Math.round(pp / 2.5)), jp)
      }
      const Dp = gp.replace(/[^\p{L}]/gu, ""),
        ap = Tp.length > 1 && "e" === Tp.at(-1) && Dp.endsWith("e") && !Dp.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(pp.replace(/[^\p{L}]/gu, ""));
      return Math.min(Tp.length - (ap ? 1 : 0), jp)
    }

    function Ap(pp) {
      return pp.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function yp(pp) {
      const op = pp.replace(/[^\p{L}]/gu, "");
      return op.length >= 2 && op === op.toUpperCase() && op !== op.toLowerCase()
    }

    function sp(pp, op) {
      var gp;
      const jp = op && (0, Zp.m)(op),
        qp = null !== (gp = null === jp || void 0 === jp ? void 0 : jp.syllableMs) && void 0 !== gp ? gp : Zp.e,
        dp = function(pp) {
          const op = [];
          for (const Zp of (0, Tp.gc)(pp))
            if ("string" === typeof Zp)
              for (const pp of Zp.split(/(\s+)/)) {
                if ("" === pp) continue;
                if (/^\s+$/.test(pp)) {
                  op.push({
                    kind: "space",
                    text: pp
                  });
                  continue
                }
                if (!Vp.test(pp)) {
                  op.push({
                    kind: "word",
                    text: pp,
                    delayMs: 0
                  });
                  continue
                }
                let Zp = !0;
                for (const Tp of null !== (gp = pp.match(vp)) && void 0 !== gp ? gp : []) {
                  var gp;
                  const pp = op.at(-1);
                  Zp || "word" !== (null === pp || void 0 === pp ? void 0 : pp.kind) || Vp.test(Tp) || /[\p{L}\p{N}]/u.test(Tp) ? (Zp || op.push({
                    kind: "space",
                    text: "\u200b"
                  }), op.push({
                    kind: "word",
                    text: Tp,
                    delayMs: 0
                  }), Zp = !1) : pp.text += Tp
                }
              } else op.push({
                kind: "icon",
                text: Zp.icon,
                delayMs: 0
              });
          return op
        }(pp),
        Sp = [];
      let sp = [];
      for (const Zp of dp) "space" !== Zp.kind && (sp.push(Zp), Cp.test(Zp.text) && (Sp.push(sp), sp = []));
      Sp.push(sp);
      const Jp = [];
      let Lp = 0;
      for (const Zp of Sp) {
        var kp, Mp;
        const pp = null !== (kp = null === (Mp = Zp.at(-1)) || void 0 === Mp ? void 0 : Mp.text) && void 0 !== kp ? kp : "",
          op = ip.test(pp),
          gp = Up.test(pp),
          Tp = Zp.map((pp => "word" === pp.kind ? Fp(pp.text) : 1)),
          dp = Tp.findLastIndex((pp => pp > 0));
        for (const [ip, Up] of Zp.entries()) {
          const pp = "word" === Up.kind,
            Zp = Tp[ip];
          Up.delayMs = Lp;
          for (let Tp = 0; jp && Tp < Zp; Tp++) {
            const {
              intonation: zp
            } = jp;
            let Op = dp > 0 ? -zp.declineSemitones * (ip / dp) : 0;
            Op += Rp(`${Ap(Up.text)}|${Tp}`) * zp.variationSemitones;
            const Cp = Math.min(1, zp.variationSemitones);
            let rp = jp.glideSemitones,
              Vp = 1;
            gp && (Op += zp.exclaimLiftSemitones, Vp *= Dp), op && ip === dp && (Op += zp.questionRiseSemitones * (Zp > 1 ? .5 + .5 * Tp / (Zp - 1) : 1), Tp === Zp - 1 && (rp = Math.abs(rp) + zp.questionRiseSemitones / 2)), pp && yp(Up.text) && (Op += Bp * Cp, Vp *= ap), Zp > 1 && 0 === Tp && (Op += lp * Cp, Vp *= Ip), Jp.push({
              atMs: Lp + Tp * qp,
              semitones: Op,
              glideSemitones: rp,
              durationMs: Tp < Zp - 1 ? Math.min(jp.durationMs, qp * bp) : jp.durationMs,
              level: Vp
            })
          }
          Lp += Zp * qp + (Cp.test(Up.text) ? Op : rp.test(Up.text) ? zp : 0)
        }
      }
      return {
        pieces: dp.map((pp => "space" === pp.kind ? pp : "icon" === pp.kind ? {
          kind: "icon",
          icon: pp.text,
          delayMs: pp.delayMs
        } : {
          kind: "word",
          text: pp.text,
          delayMs: pp.delayMs
        })),
        blips: Jp
      }
    }
    var Jp = gp(1521),
      Lp = gp(1574),
      kp = gp(2616);

    function Mp(pp) {
      if ("string" === typeof pp) return pp;
      const op = Lp.f.get().getCurrentLanguageCode();
      return (0, Jp.u)(op, pp.translationKey, (0, Jp.r)(pp.params, kp.b.shown))
    }

    function np(pp) {
      const op = void 0 === pp.voice ? null : (0, Zp.q)(pp.voice),
        gp = op && (0, Zp.m)(op);
      return {
        plan: sp(Mp(pp.line), gp),
        synth: gp
      }
    }

    function Xp(pp) {
      const op = [];
      let gp = [];
      for (const [Tp, zp] of pp.entries()) {
        var Zp;
        "space" === zp.kind && (" " !== zp.text || "icon" !== (null === (Zp = pp[Tp + 1]) || void 0 === Zp ? void 0 : Zp.kind)) ? (gp.length > 0 && op.push(gp), op.push([zp]), gp = []) : gp.push(zp)
      }
      return gp.length > 0 && op.push(gp), op
    }
  },
  65286: (pp, op, gp) => {
    gp.d(op, {
      d: () => Do
    });
    var Zp = gp(976),
      Tp = gp(106),
      zp = gp(3944),
      Op = gp(44221),
      Dp = gp(65280),
      ap = gp(12357),
      Bp = gp(44246);
    const Ip = 16,
      lp = Math.sqrt(16 / 24),
      bp = .05,
      jp = {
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
        blendMode: zp.e.Add,
        soft: !1,
        hold: .95
      },
      qp = {
        ...jp,
        life: [lp, lp],
        lift: -24,
        hold: .7
      };

    function Cp(pp) {
      return Math.sqrt(2 * (pp / 4 - bp) / 24)
    }

    function ip(pp) {
      const op = ap.k[pp];
      return 0 !== pp && !op.model && !op.El && !op.transTex
    }
    const Up = {
        ...jp,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      rp = [0, 0, 0];
    var dp = function(pp) {
      return pp[pp.Free = 0] = "Free", pp[pp.Hanging = 1] = "Hanging", pp[pp.Falling = 2] = "Falling", pp
    }(dp || {});

    function Vp() {
      return {
        xs: new Int32Array(Ip),
        ys: new Int32Array(Ip),
        zs: new Int32Array(Ip),
        ceilings: new Uint16Array(Ip)
      }
    }
    class vp {
      constructor(pp, op) {
        this.lava = pp, this.fluidColumn = op, this.hang = new Dp.h(jp, 4, rp), this.land = new Dp.h(Up, 4, rp), this.falls = Array.from({
          length: 33
        }, ((pp, op) => new Dp.h(function(pp) {
          if (0 === pp) return qp;
          const op = Cp(pp) + .05;
          return {
            ...qp,
            life: [op, op],
            hold: .9
          }
        }(op), 4, rp))), this.live = Vp(), this.count = 0, this.next = Vp(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: dp.Free,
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
      consider(pp, op, gp, Zp) {
        let Tp = gp;
        for (; Tp > gp - 2 + 1 && this.lava[pp.getBlockId(op, Tp - 1, Zp)];) Tp--;
        const zp = Tp - 1,
          Op = pp.getBlockId(op, zp, Zp);
        if (!(0, Bp.f)(Op) || !this.dripsUnder(pp, op, zp, Zp)) return;
        this.seen++;
        const Dp = this.seen <= Ip ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (Dp < Ip) {
          const pp = this.next;
          pp.xs[Dp] = op, pp.ys[Dp] = zp, pp.zs[Dp] = Zp, pp.ceilings[Dp] = Op
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, Ip);
        const pp = this.next;
        this.next = this.live, this.live = pp
      }
      update(pp, op, gp) {
        this.active > 0 && this.step(pp, op, gp), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * op, 1), this.budget >= 1 && this.active < 4 && this.start(pp, gp) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const pp of this.drips) pp.phase = dp.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const pp of this.falls) pp.dispose()
      }
      dripsUnder(pp, op, gp, Zp) {
        return 0 === pp.getBlockId(op, gp - 1, Zp) && pp.isBlockInLoadedChunk(op, gp - 1, Zp)
      }
      start(pp, op) {
        const gp = Math.floor(Math.random() * this.count),
          Zp = this.live,
          Tp = Zp.xs[gp],
          zp = Zp.ys[gp],
          Dp = Zp.zs[gp];
        if (pp.getBlockId(Tp, zp, Dp) !== Zp.ceilings[gp] || !this.lava[pp.getBlockId(Tp, zp + 1, Dp)] || !this.dripsUnder(pp, Tp, zp, Dp)) return !1;
        const Ip = this.drips.find((pp => pp.phase === dp.Free)),
          lp = Ip.at;
        if (lp[0] = Tp + .5 + .35 * (2 * Math.random() - 1), lp[1] = zp - bp, lp[2] = Dp + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(pp, lp, op)) return !1;
        Ip.phase = dp.Hanging, Ip.timer = 2, Ip.drop = 0, Ip.speck = !1;
        let jp = 0;
        for (let bp = zp - 2; bp > zp - 1 - 8; bp--) {
          const op = pp.getBlockId(Tp, bp, Dp);
          if (0 !== op) {
            if (ap.k[op].El) {
              const gp = !ip(jp) && op < this.fluidColumn.length && pp.drawsLoweredFluidTops() ? this.fluidColumn[op] & Op.b : 0;
              Ip.drop = Math.ceil((16 * (zp - bp - 1) + gp) / 4);
              break
            }
            if (pp.isSolidToPlayerBlockId(op)) {
              Ip.speck = (0, Bp.f)(op), Ip.drop = 4 * (zp - bp - (Ip.speck ? 1 : 0));
              break
            }
            jp = op
          } else jp = op
        }
        return this.active++, !0
      }
      step(pp, op, gp) {
        for (const Zp of this.drips) {
          if (Zp.phase === dp.Free) continue;
          if (Zp.timer -= op, Zp.timer > 0) continue;
          if (Zp.phase === dp.Hanging) {
            this.falls[Zp.drop].emit(pp, Zp.at, gp) && (Zp.phase = dp.Falling, Zp.timer = Zp.drop ? Cp(Zp.drop) + .05 : lp);
            continue
          }
          const Tp = this.at;
          Tp[0] = Zp.at[0], Tp[1] = Zp.at[1] + bp - Zp.drop / 4 + .03, Tp[2] = Zp.at[2], Zp.speck && !this.land.emit(pp, Tp, gp) || (Zp.phase = dp.Free, this.active--)
        }
      }
    }
    var Sp = gp(45351);
    class Rp {
      constructor(pp, op) {
        this.localPlayerId = pp, this.lava = op, this.hold = new Sp.b
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(pp, op) {
        const gp = this.inLava(pp),
          Zp = !gp && this.hold.isIn && pp.isAlive(this.localPlayerId) && this.bodyInLava(pp);
        return !!this.hold.update(gp, Zp, op) && (pp.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(pp) {
        this.hold.isIn && pp.setLavaMuffle(!1), this.hold.reset()
      }
      inLava(pp) {
        const op = pp.getCameraPosition(),
          gp = Math.floor(op[0]),
          Zp = Math.floor(op[1]),
          Tp = Math.floor(op[2]);
        return !!(Number.isFinite(gp) && Number.isFinite(Zp) && Number.isFinite(Tp)) && (0 !== this.lava[pp.getBlockId(gp, Zp, Tp)] && pp.isAlive(this.localPlayerId))
      }
      bodyInLava(pp) {
        const op = pp.getPositionView(this.localPlayerId);
        if (!op) return !1;
        const gp = Math.floor(op[0]),
          Zp = Math.floor(op[1]),
          Tp = Math.floor(op[2]);
        return 0 !== this.lava[pp.getBlockId(gp, Zp, Tp)] || 0 !== this.lava[pp.getBlockId(gp, Zp + 1, Tp)]
      }
    }
    var Fp = gp(937),
      Ap = gp(12324),
      yp = gp(20);
    const sp = [.5, .75],
      Jp = [.9, 1.1],
      Lp = Fp.e.Hb * Fp.e.playerEyeToHeightRatio;
    class kp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : np;
        this.localPlayerId = pp, this.ambientLoops = op, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          wp: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var pp, op;
          null === (pp = this.loops[0]) || void 0 === pp || pp.setRelativeVolume(this.levels[0]), null === (op = this.loops[1]) || void 0 === op || op.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(pp, op, gp) {
        Wp(this.ear, pp[0], pp[1] + Lp, pp[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - op, .001)), this.upStretch = Math.max(1, 9 / Math.max(gp + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(pp, op, gp, Zp) {
        if (!this.loopsOn) return;
        const Tp = this.earSq(pp + .5, op + 1, gp + .5);
        Tp < this.nearestSq && (this.nearestSq = Tp, Wp(this.nearest, pp + .5, op + 1, gp + .5), Wp(this.nearestCell, pp, op, gp), this.nearestId = Zp)
      }
      endSweep(pp, op, gp, Zp) {
        const Tp = this.nearestSq < 81;
        this.loopsOn && (Tp || Zp) ? (Tp || (Wp(this.nearest, this.ear[0], this.ear[1] - Lp, this.ear[2]), this.nearestId = -1), this.loops[1] && Xp(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Xp(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), mp(this.secondCell, this.firstCell), this.secondId = this.firstId, mp(this.second, this.placed[1])), this.place(pp, 0, this.nearest, Zp ? .6 : 0), mp(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(pp, op, gp) ? this.place(pp, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(pp, op) {
        var gp;
        if (Xp(op[0], op[1], op[2], this.ear) > 36) return;
        const Zp = (0, Ap.g)("lavaPop");
        Zp && (mp(this.popAt, op), null === (gp = pp.playSound(this.localPlayerId, Zp, cp(sp), cp(Jp), this.popSettings)) || void 0 === gp || gp.setPannerAttr(Mp))
      }
      loopAt(pp) {
        return this.loops[pp] ? this.placed[pp] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (yp.e.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (yp.e.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(pp, op, gp) {
        let {
          xs: Zp,
          ys: Tp,
          zs: zp,
          blockIds: Op
        } = op, Dp = -1, ap = 81;
        for (let Cp = 0; Cp < gp; Cp++) {
          const pp = Zp[Cp] + .5,
            op = Tp[Cp] + 1,
            gp = zp[Cp] + .5;
          if (Xp(pp, op, gp, this.nearest) < 25) continue;
          const Op = this.earSq(pp, op, gp);
          Op < ap && (ap = Op, Dp = Cp)
        }
        const [Bp, Ip, lp] = this.secondCell, [bp, jp, qp] = this.second;
        return !!(this.loops[1] && pp.getBlockId(Bp, Ip, lp) === this.secondId && 0 === pp.getBlockId(Bp, Ip + 1, lp) && Xp(bp, jp, qp, this.nearest) >= 25 && Math.sqrt(this.earSq(bp, jp, qp)) < Math.min(9, Math.sqrt(ap) + 2)) || !(Dp < 0) && (Wp(this.secondCell, Zp[Dp], Tp[Dp], zp[Dp]), this.secondId = Op[Dp], Wp(this.second, Zp[Dp] + .5, Tp[Dp] + 1, zp[Dp] + .5), !0)
      }
      place(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Tp = Math.sqrt(this.earSq(gp[0], gp[1], gp[2])),
          zp = Math.max(0, Math.min(1, (9 - Tp) / 5)),
          Op = Math.sqrt(Xp(gp[0], gp[1] + Lp, gp[2], this.ear)),
          Dp = Math.max(Zp, .6 * zp * Math.min(1, 4 / Op));
        mp(this.placed[op], gp);
        const ap = this.loops[op];
        ap ? Math.abs(Dp - this.levels[op]) > .002 && (this.levels[op] = Dp, ap.setRelativeVolume(Dp)) : (this.levels[op] = Dp, this.loops[op] = pp.playSound(this.localPlayerId, "lavaNear", Dp, 1, void 0, !0), this.volumeWatch ??= yp.e.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= yp.e.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(pp, op, gp) {
        const Zp = op - this.ear[1];
        return (pp - this.ear[0]) ** 2 + (Zp * (Zp > 0 ? this.upStretch : this.downStretch)) ** 2 + (gp - this.ear[2]) ** 2
      }
      stopLoop(pp) {
        var op;
        null === (op = this.loops[pp]) || void 0 === op || op.stop(), this.loops[pp] = null
      }
    }
    const Mp = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function np() {
      return !0
    }

    function Xp(pp, op, gp, Zp) {
      return (pp - Zp[0]) ** 2 + (op - Zp[1]) ** 2 + (gp - Zp[2]) ** 2
    }

    function mp(pp, op) {
      pp[0] = op[0], pp[1] = op[1], pp[2] = op[2]
    }

    function Wp(pp, op, gp, Zp) {
      pp[0] = op, pp[1] = gp, pp[2] = Zp
    }

    function cp(pp) {
      let [op, gp] = pp;
      return op + Math.random() * (gp - op)
    }
    const Gp = 17,
      wp = Math.ceil(4.25),
      Pp = 64,
      Hp = 6 - .3 * Math.SQRT2,
      Yp = {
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
        blendMode: zp.e.Add,
        soft: !1
      },
      xp = {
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
        blendMode: zp.e.Add,
        soft: !1
      },
      Qp = {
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
        blendMode: zp.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Ep = {
        ...Qp,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      hp = [.45, 0, .45],
      tp = [.04, 0, .04],
      ep = [.08, 0, .08],
      fp = [.35, 0, .35];

    function Kp(pp, op) {
      return Math.ceil((op * pp.life[1] + 1) * pp.count)
    }
    const Np = Kp(Yp, 4),
      po = Kp(xp, .5),
      oo = Kp(Qp, .5),
      go = Kp(Ep, .6);

    function Zo(pp, op, gp, Zp, Tp, zp, Op) {
      pp.xs[op] = gp, pp.ys[op] = Zp, pp.zs[op] = Tp, pp.blockIds[op] = zp, pp.surfaceYs[op] = Op
    }

    function To() {
      return {
        xs: new Int32Array(Pp),
        ys: new Int32Array(Pp),
        zs: new Int32Array(Pp),
        blockIds: new Uint16Array(Pp),
        surfaceYs: new Float32Array(Pp)
      }
    }
    class zo {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = pp, this.sounds = op, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Op.g)(), this.embers = new Dp.h(Yp, Np, hp), this.pops = new Dp.h(xp, po, tp), this.popSmoke = new Dp.h(Qp, oo, ep), this.smoke = new Dp.h(Ep, go, fp), this.drips = new vp(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = To(), this.count = 0, this.next = To(), this.seen = 0, this.nearLive = To(), this.nearCount = 0, this.nearNext = To(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(wp * Gp), this.heights = new Int32Array(wp * Gp), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const gp of (0, Op.d)("lava")) this.lava[gp] = 1;
        this.eye = op ? new Rp(pp, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(pp, op) {
        this.frame++;
        const gp = pp.particlesEnabled();
        if (!gp && !this.sounds) return void this.reset(pp);
        const Zp = this.eye;
        Zp && (this.lavaNear || Zp.busy) && Zp.update(pp, performance.now()) && (this.lastSweepMs = -1 / 0);
        const Tp = gp && this.drawsParticles;
        if (this.dripping && !Tp && this.drips.reset(), this.dripping = Tp, this.band < 4) this.sweepBand(pp);
        else {
          const op = performance.now();
          if (op - this.lastSweepMs >= 500) {
            const gp = pp.getPositionView(this.localPlayerId);
            if (!gp) return void this.reset(pp);
            this.lastSweepMs = op, this.startSweep(gp), this.sweepBand(pp)
          }
        }
        const zp = Math.min(op, 250) / 1e3;
        this.emit(pp, zp, gp), Tp && this.drips.update(pp, zp, this.frame)
      }
      dispose(pp) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(pp)
      }
      reset(pp) {
        var op, gp;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (op = this.eye) || void 0 === op || op.reset(pp), null === (gp = this.sounds) || void 0 === gp || gp.stop()
      }
      startSweep(pp) {
        var op;
        this.x0 = Math.floor(pp[0]) - 8, this.y0 = Math.floor(pp[1]) - 5, this.z0 = Math.floor(pp[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = pp[0], this.ear[1] = pp[1] + Lp, this.ear[2] = pp[2], this.feetY = pp[1], this.band = 0, this.drips.beginSweep(), null === (op = this.sounds) || void 0 === op || op.beginSweep(pp, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(pp) {
        const {
          ids: op,
          heights: gp,
          next: Zp,
          nearNext: Tp,
          ear: zp,
          x0: Dp,
          y0: ap
        } = this, Bp = this.z0 + this.band * wp, Ip = Math.min(Bp + wp, this.z0 + Gp), lp = (Ip - Bp) * Gp;
        pp.readColumnTops(Dp, Bp, Dp + Gp, Ip, ap, ap + 5 + 3 + 1, this.lava, op, gp);
        const bp = pp.drawsLoweredFluidTops();
        for (let Up = 0; Up < lp; Up++) {
          var jp;
          const ap = op[Up];
          if (0 === ap) continue;
          this.lavaSeen = !0;
          const Ip = Dp + Up % Gp,
            lp = gp[Up],
            qp = Bp + Math.floor(Up / Gp);
          if (this.dripping && this.drips.consider(pp, Ip, lp, qp), !pp.isBlockInLoadedChunk(Ip, lp + 1, qp) || 0 !== pp.getBlockId(Ip, lp + 1, qp)) continue;
          null === (jp = this.sounds) || void 0 === jp || jp.offer(Ip, lp, qp, ap), this.seen++;
          const Cp = this.seen <= Pp ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            ip = lp + 1 - (bp ? (this.fluidColumn[ap] & Op.b) / 16 : 0);
          Cp < Pp && Zo(Zp, Cp, Ip, lp, qp, ap, ip);
          const rp = Ip + .5 - zp[0],
            dp = qp + .5 - zp[2],
            Vp = Math.max(Math.abs(ip - zp[1]), Math.abs(ip - this.feetY));
          if (rp * rp + Vp * Vp + dp * dp <= Hp * Hp) {
            this.nearSeen++;
            const pp = this.nearSeen <= Pp ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            pp < Pp && Zo(Tp, pp, Ip, lp, qp, ap, ip)
          }
        }
        var qp, Cp, ip;
        (this.band++, 4 === this.band) && (this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, Pp), this.next = this.live, this.live = Zp, this.nearCount = Math.min(this.nearSeen, Pp), this.nearNext = this.nearLive, this.nearLive = Tp, this.drips.endSweep(), null === (qp = this.sounds) || void 0 === qp || qp.endSweep(pp, Zp, this.count, null !== (Cp = null === (ip = this.eye) || void 0 === ip ? void 0 : ip.isInside) && void 0 !== Cp && Cp))
      }
      emit(pp, op, gp) {
        const Zp = this.count;
        if (0 === Zp) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Tp;
        (this.emberBudget = Oo(this.emberBudget, Zp, 3, 4, op), this.popBudget = Oo(this.popBudget, this.nearCount, 14, .5, op), this.smokeBudget = Oo(this.smokeBudget, Zp, 6, .6, op), gp && this.emberBudget >= 1 && this.pickCell(pp, this.live, Zp, 0) && this.embers.emit(pp, this.centre, this.frame) && this.emberBudget--, gp && this.smokeBudget >= 1 && this.pickCell(pp, this.live, Zp, 0) && this.smoke.emit(pp, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(pp, this.nearLive, this.nearCount, .3) && (!gp || this.pops.emit(pp, this.centre, this.frame))) && (gp && this.popSmoke.emit(pp, this.centre, this.frame), null === (Tp = this.sounds) || void 0 === Tp || Tp.pop(pp, this.centre), this.popBudget--)
      }
      pickCell(pp, op, gp, Zp) {
        const Tp = Math.floor(Math.random() * gp),
          zp = op.xs[Tp],
          Op = op.ys[Tp],
          Dp = op.zs[Tp];
        if (pp.getBlockId(zp, Op, Dp) !== op.blockIds[Tp] || 0 !== pp.getBlockId(zp, Op + 1, Dp)) return !1;
        const ap = this.centre;
        return ap[0] = zp + .5 + Zp * (2 * Math.random() - 1), ap[1] = op.surfaceYs[Tp], ap[2] = Dp + .5 + Zp * (2 * Math.random() - 1), !0
      }
    }

    function Oo(pp, op, gp, Zp, Tp) {
      return Math.min(pp + Math.min(op / gp, Zp) * Tp, 2)
    }

    function Do(pp, op) {
      let gp;
      const zp = new zo(pp, new kp(pp, op));
      return {
        onCreate(pp) {
          gp = pp,
            function() {
              return "undefined" !== typeof window && (pp = (0, Tp.isMobile)(), op = (0, Zp.e)(), pp && null !== op && ao.has(op));
              var pp, op
            }() && zp.drawNoParticles()
        },
        onAfterRender(pp) {
          zp.onAfterRender(gp, pp)
        },
        onClose() {
          zp.dispose(gp)
        }
      }
    }
    const ao = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  65280: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      h: () => zp
    });
    const Zp = 1 / .6,
      Tp = {
        kind: "smokePuff"
      };
    class zp {
      constructor(pp, op, gp) {
        this.style = pp, this.capacity = op, this.half = gp, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(pp, op, gp) {
        var Zp;
        let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (gp === this.lastFrame) return !1;
        if (this.lastFrame = gp, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const zp = null !== (Zp = this.particles) && void 0 !== Zp ? Zp : this.make(pp, op, gp);
        return zp && (zp.moveTo(op, this.half), zp.emit(Tp)), !0
      }
      make(pp, op, gp) {
        if (gp - this.failedFrame < this.retryFrames && gp >= this.failedFrame) return null;
        const zp = pp.createParticles(function(pp, op) {
          var gp;
          const [
            [zp, Op, Dp],
            [ap, Bp, Ip]
          ] = pp.colours, [lp, bp] = "number" === typeof pp.alpha ? [pp.alpha, pp.alpha] : pp.alpha, jp = {
            minColor: [zp, Op, Dp, lp],
            maxColor: [ap, Bp, Ip, bp]
          }, qp = [{
            timeFraction: 0,
            ...jp
          }];
          return pp.hold && qp.push({
            timeFraction: pp.hold,
            ...jp
          }), qp.push({
            timeFraction: 1,
            minColor: [zp, Op, Dp, 0],
            maxColor: [ap, Bp, Ip, 0]
          }), {
            texture: null !== (gp = pp.texture) && void 0 !== gp ? gp : pp.soft ? Tp : "square_particle",
            capacity: op,
            minLifeTime: pp.life[0] / Zp,
            maxLifeTime: pp.life[1] / Zp,
            minEmitPower: pp.power[0] * Zp,
            maxEmitPower: pp.power[1] * Zp,
            minSize: pp.size[0],
            maxSize: pp.size[1],
            emitRate: 0,
            gravity: [0, pp.lift * Zp * Zp, 0],
            dir1: [-pp.spread, 1, -pp.spread],
            dir2: [pp.spread, 1, pp.spread],
            colorGradients: qp,
            blendMode: pp.blendMode
          }
        }(this.style, this.capacity), {
          pos: op,
          half: this.half
        });
        return zp.isLive() ? (this.retryFrames = 0, this.particles = zp, zp) : (zp.dispose(), this.failedFrame = gp, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var pp;
        null === (pp = this.particles) || void 0 === pp || pp.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44221: (pp, op, gp) => {
    gp.d(op, {
      b: () => Up,
      d: () => jp,
      e: () => lp,
      f: () => Dp,
      g: () => dp,
      k: () => ap,
      n: () => bp
    });
    var Zp = gp(12466),
      Tp = gp(12357);
    const zp = Zp.o.map((pp => {
        const op = (0, Zp.i)(pp.source, pp.reach).map((pp => Tp.k[pp].id)),
          gp = "water" === pp.family;
        return Object.freeze({
          name: pp.kind,
          family: pp.family,
          reach: pp.reach,
          stepTicks: gp ? 5 : 10,
          slopeDistance: gp ? 4 : 2,
          sourceId: Tp.k[pp.source].id,
          fallingId: Tp.k[(0, Zp.f)(pp.source)].id,
          flowingIds: Object.freeze(op),
          makesSources: gp,
          stillId: Tp.k[pp.still].id
        })
      })),
      Op = new Map;
    for (const vp of zp) Op.set(vp.sourceId, Object.freeze({
      kind: vp,
      state: "source",
      distance: 0
    })), Op.set(vp.fallingId, Object.freeze({
      kind: vp,
      state: "falling",
      distance: 0
    })), vp.flowingIds.forEach(((pp, op) => {
      Op.set(pp, Object.freeze({
        kind: vp,
        state: "flowing",
        distance: op + 1
      }))
    }));

    function Dp(pp) {
      return zp.find((op => op.name === pp))
    }

    function ap(pp) {
      return null === pp ? void 0 : Op.get(pp)
    }
    const Bp = new Uint8Array(65536);
    for (const [vp, Sp] of Op) Bp[vp] = "source" === Sp.state ? 1 : 2;
    const Ip = new Map;
    for (const vp of zp) Ip.set(vp.stillId, vp.family);

    function lp(pp) {
      var op, gp;
      return null !== (op = null === (gp = ap(pp)) || void 0 === gp ? void 0 : gp.kind.family) && void 0 !== op ? op : bp(pp)
    }

    function bp(pp) {
      var op;
      return null === pp ? null : null !== (op = Ip.get(pp)) && void 0 !== op ? op : null
    }
    Tp.k.Obsidian.id, Tp.k["Messy Stone"].id;

    function jp(pp) {
      return zp.filter((op => op.family === pp)).flatMap((pp => [pp.stillId, pp.sourceId, pp.fallingId, ...pp.flowingIds]))
    }
    const qp = 2;

    function Cp(pp, op) {
      return op && "water" === pp ? qp : 0
    }
    const ip = 64,
      Up = 15,
      rp = 128;

    function dp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vp() + 1,
        op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zp.c,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp.b;
      const Tp = new Uint8Array(pp);
      for (const Zp of zp) {
        const zp = ("water" === Zp.family ? 1 : 2) << 4,
          ap = op && "water" === Zp.family ? rp : 0,
          Bp = zp | ap | Cp(Zp.family, op);
        for (const op of [Zp.stillId, Zp.sourceId]) op < pp && (Tp[op] = Bp);
        for (const op of [Zp.fallingId, ...Zp.flowingIds]) op < pp && (Tp[op] = gp ? zp | ap | ip | ("flowing" !== (Dp = Op.get(op)).state ? 0 : 2 + Math.round(12 * Dp.distance / Dp.kind.reach)) : Bp)
      }
      var Dp;
      return Tp
    }

    function Vp() {
      let pp = 0;
      for (const op of zp) pp = Math.max(pp, op.stillId, op.sourceId, op.fallingId, ...op.flowingIds);
      return pp
    }
  },
  7489: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      i: () => Zp,
      l: () => zp,
      m: () => ap,
      q: () => Op
    });
    const Zp = ["sine", "triangle", "square", "sawtooth"],
      Tp = 55,
      zp = {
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

    function Op(pp) {
      return "string" !== typeof pp ? pp : Object.hasOwn(zp, pp) ? zp[pp] : null
    }

    function Dp(pp, op, gp) {
      return Math.min(gp, Math.max(op, pp))
    }

    function ap(pp) {
      const op = Dp(pp.durationMs, 10, 500),
        gp = Dp(pp.attackMs, 0, op),
        {
          intonation: Tp
        } = pp;
      return {
        waveform: Zp.includes(pp.waveform) ? pp.waveform : "sine",
        pitchHz: Dp(pp.pitchHz, 20, 4e3),
        glideSemitones: Dp(pp.glideSemitones, -24, 24),
        durationMs: op,
        attackMs: gp,
        releaseMs: Dp(pp.releaseMs, 0, op - gp),
        lowpassHz: null === pp.lowpassHz ? null : Dp(pp.lowpassHz, 20, 2e4),
        volume: Dp(pp.volume, 0, 2),
        intonation: {
          variationSemitones: Dp(Tp.variationSemitones, 0, 6),
          declineSemitones: Dp(Tp.declineSemitones, 0, 12),
          questionRiseSemitones: Dp(Tp.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Dp(Tp.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Dp(pp.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);