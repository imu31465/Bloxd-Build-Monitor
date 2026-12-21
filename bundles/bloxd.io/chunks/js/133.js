export const id = 133;
export const ids = [133];
export const modules = {
  7853: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Xk,
      e: () => tk
    });
    var rk = jk(7862),
      Yk = jk(460);
    const Qk = 120,
      wk = 260,
      Tk = 1.15,
      ck = 1.2,
      yk = 2,
      Uk = 1.08,
      Ak = .8,
      Ck = .95,
      Ek = 8,
      Gk = "[\"')\\]\u300d\u300f\uff09]*",
      Lk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Gk}$`),
      Dk = new RegExp(`[?\uff1f]${Gk}$`),
      bk = new RegExp(`[!\uff01]${Gk}$`),
      Bk = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Ik = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      dk = new RegExp(`[${Ik}]`),
      lk = new RegExp(`[${Ik}]|[^${Ik}]+`, "g"),
      Sk = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function qk(kk) {
      let Rk = 2166136261;
      for (let jk = 0; jk < kk.length; jk++) Rk ^= kk.charCodeAt(jk), Rk = Math.imul(Rk, 16777619);
      return (Rk >>> 0) / 4294967295 * 2 - 1
    }

    function nk(kk) {
      var Rk;
      if (dk.test(kk)) return 1;
      const jk = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        rk = jk.replace(/[^0-9]/g, "");
      if (rk.length > 0 && !/\p{L}/u.test(jk)) return Math.min(rk.length, 4);
      const Yk = null !== (Rk = jk.match(Sk)) && void 0 !== Rk ? Rk : [];
      if (0 === Yk.length) {
        var Qk, wk;
        const kk = null !== (Qk = null === (wk = jk.match(/\p{L}/gu)) || void 0 === wk ? void 0 : wk.length) && void 0 !== Qk ? Qk : 0;
        return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), Ek)
      }
      const Tk = jk.replace(/[^\p{L}]/gu, ""),
        ck = Yk.length > 1 && "e" === Yk.at(-1) && Tk.endsWith("e") && !Tk.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(kk.replace(/[^\p{L}]/gu, ""));
      return Math.min(Yk.length - (ck ? 1 : 0), Ek)
    }

    function Kk(kk) {
      return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ak(kk) {
      const Rk = kk.replace(/[^\p{L}]/gu, "");
      return Rk.length >= 2 && Rk === Rk.toUpperCase() && Rk !== Rk.toLowerCase()
    }

    function pk(kk, Rk) {
      var jk;
      const Ek = Rk && (0, rk.j)(Rk),
        Gk = null !== (jk = null === Ek || void 0 === Ek ? void 0 : Ek.syllableMs) && void 0 !== jk ? jk : rk.b,
        Ik = function(kk) {
          const Rk = [];
          for (const rk of (0, Yk.sc)(kk))
            if ("string" === typeof rk)
              for (const kk of rk.split(/(\s+)/)) {
                if ("" === kk) continue;
                if (/^\s+$/.test(kk)) {
                  Rk.push({
                    kind: "space",
                    text: kk
                  });
                  continue
                }
                if (!dk.test(kk)) {
                  Rk.push({
                    kind: "word",
                    text: kk,
                    delayMs: 0
                  });
                  continue
                }
                let rk = !0;
                for (const Yk of null !== (jk = kk.match(lk)) && void 0 !== jk ? jk : []) {
                  var jk;
                  const kk = Rk.at(-1);
                  rk || "word" !== (null === kk || void 0 === kk ? void 0 : kk.kind) || dk.test(Yk) || /[\p{L}\p{N}]/u.test(Yk) ? (rk || Rk.push({
                    kind: "space",
                    text: "\u200b"
                  }), Rk.push({
                    kind: "word",
                    text: Yk,
                    delayMs: 0
                  }), rk = !1) : kk.text += Yk
                }
              } else Rk.push({
                kind: "icon",
                text: rk.icon,
                delayMs: 0
              });
          return Rk
        }(kk),
        Sk = [];
      let pk = [];
      for (const rk of Ik) "space" !== rk.kind && (pk.push(rk), Lk.test(rk.text) && (Sk.push(pk), pk = []));
      Sk.push(pk);
      const zk = [];
      let Fk = 0;
      for (const rk of Sk) {
        var Hk, Zk;
        const kk = null !== (Hk = null === (Zk = rk.at(-1)) || void 0 === Zk ? void 0 : Zk.text) && void 0 !== Hk ? Hk : "",
          Rk = Dk.test(kk),
          jk = bk.test(kk),
          Yk = rk.map((kk => "word" === kk.kind ? nk(kk.text) : 1)),
          Ik = Yk.findLastIndex((kk => kk > 0));
        for (const [Dk, bk] of rk.entries()) {
          const kk = "word" === bk.kind,
            rk = Yk[Dk];
          bk.delayMs = Fk;
          for (let Yk = 0; Ek && Yk < rk; Yk++) {
            const {
              intonation: Qk
            } = Ek;
            let wk = Ik > 0 ? -Qk.declineSemitones * (Dk / Ik) : 0;
            wk += qk(`${Kk(bk.text)}|${Yk}`) * Qk.variationSemitones;
            const Lk = Math.min(1, Qk.variationSemitones);
            let Bk = Ek.glideSemitones,
              dk = 1;
            jk && (wk += Qk.exclaimLiftSemitones, dk *= Tk), Rk && Dk === Ik && (wk += Qk.questionRiseSemitones * (rk > 1 ? .5 + .5 * Yk / (rk - 1) : 1), Yk === rk - 1 && (Bk = Math.abs(Bk) + Qk.questionRiseSemitones / 2)), kk && ak(bk.text) && (wk += yk * Lk, dk *= ck), rk > 1 && 0 === Yk && (wk += Ak * Lk, dk *= Uk), zk.push({
              atMs: Fk + Yk * Gk,
              semitones: wk,
              glideSemitones: Bk,
              durationMs: Yk < rk - 1 ? Math.min(Ek.durationMs, Gk * Ck) : Ek.durationMs,
              level: dk
            })
          }
          Fk += rk * Gk + (Lk.test(bk.text) ? wk : Bk.test(bk.text) ? Qk : 0)
        }
      }
      return {
        pieces: Ik.map((kk => "space" === kk.kind ? kk : "icon" === kk.kind ? {
          kind: "icon",
          icon: kk.text,
          delayMs: kk.delayMs
        } : {
          kind: "word",
          text: kk.text,
          delayMs: kk.delayMs
        })),
        blips: zk
      }
    }
    var zk = jk(1528),
      Fk = jk(1583),
      Hk = jk(2613);

    function Zk(kk) {
      if ("string" === typeof kk) return kk;
      const Rk = Fk.i.get().getCurrentLanguageCode();
      return (0, zk.r)(Rk, kk.translationKey, (0, zk.o)(kk.params, Hk.e.shown))
    }

    function tk(kk) {
      const Rk = void 0 === kk.voice ? null : (0, rk.l)(kk.voice),
        jk = Rk && (0, rk.j)(Rk);
      return {
        plan: pk(Zk(kk.line), jk),
        synth: jk
      }
    }

    function Xk(kk) {
      const Rk = [];
      let jk = [];
      for (const [Yk, Qk] of kk.entries()) {
        var rk;
        "space" === Qk.kind && (" " !== Qk.text || "icon" !== (null === (rk = kk[Yk + 1]) || void 0 === rk ? void 0 : rk.kind)) ? (jk.length > 0 && Rk.push(jk), Rk.push([Qk]), jk = []) : jk.push(Qk)
      }
      return jk.length > 0 && Rk.push(jk), Rk
    }
  },
  66156: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => UR
    });
    var rk = jk(975),
      Yk = jk(117),
      Qk = jk(3992),
      wk = jk(45382),
      Tk = jk(66154),
      ck = jk(46387);
    class yk {
      constructor() {
        this.bounds = new Int32Array(6 * ck.f), this.next = new Float64Array(4 * ck.f), this.sent = new Float64Array(4 * ck.f), this.pM = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      HA(kk, Rk, jk, rk, Yk) {
        this.midX = kk + rk / 2, this.midY = Rk + Yk / 2, this.midZ = jk + rk / 2;
        const Qk = this.bounds;
        for (let wk = 0; wk < Qk.length; wk += 6) Qk[wk] = Qk[wk + 1] = Qk[wk + 2] = 2147483647, Qk[wk + 3] = Qk[wk + 4] = Qk[wk + 5] = -2147483648
      }
      add(kk, Rk, jk, rk) {
        const Yk = (kk >= this.midX ? 1 : 0) | (jk >= this.midY ? 2 : 0) | (rk >= this.midZ ? 4 : 0),
          Qk = this.bounds,
          wk = 6 * Yk;
        Qk[wk] = Math.min(Qk[wk], kk), Qk[wk + 1] = Math.min(Qk[wk + 1], Rk), Qk[wk + 2] = Math.min(Qk[wk + 2], rk), Qk[wk + 3] = Math.max(Qk[wk + 3], kk), Qk[wk + 4] = Math.max(Qk[wk + 4], jk), Qk[wk + 5] = Math.max(Qk[wk + 5], rk)
      }
      finish(kk) {
        const Rk = this.bounds,
          jk = this.next;
        jk.fill(0);
        let rk = 0;
        for (let Yk = 0; Yk < Rk.length; Yk += 6) {
          if (Rk[Yk] > Rk[Yk + 3]) continue;
          const kk = Rk[Yk + 3] + 1 - Rk[Yk],
            Qk = Rk[Yk + 4] + 1 - Rk[Yk + 1],
            wk = Rk[Yk + 5] + 1 - Rk[Yk + 2],
            Tk = 4 * rk;
          jk[Tk] = Rk[Yk] + kk / 2, jk[Tk + 1] = Rk[Yk + 1] + Qk / 2, jk[Tk + 2] = Rk[Yk + 2] + wk / 2, jk[Tk + 3] = Math.sqrt(kk * kk + Qk * Qk + wk * wk) / 2 + 8, rk++
        }
        this.send(kk, rk)
      }
      clear(kk) {
        this.next.fill(0), this.send(kk, 0)
      }
      send(kk, Rk) {
        const {
          next: jk,
          sent: rk
        } = this;
        let Yk = Rk === this.pM;
        for (let Qk = 0; Yk && Qk < jk.length; Qk++) Yk = jk[Qk] === rk[Qk];
        Yk || (rk.set(jk), this.pM = Rk, kk.setLavaLights(rk, Rk))
      }
    }
    var Uk = jk(9674),
      Ak = jk(45397);
    const Ck = 16,
      Ek = Math.sqrt(16 / 24),
      Gk = .05,
      Lk = {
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
        blendMode: Qk.g.Add,
        soft: !1,
        hold: .95
      },
      Dk = {
        ...Lk,
        life: [Ek, Ek],
        lift: -24,
        hold: .7
      };

    function bk(kk) {
      return Math.sqrt(2 * (kk / 4 - Gk) / 24)
    }

    function Bk(kk) {
      const Rk = Uk.h[kk];
      return 0 !== kk && !Rk.model && !Rk.yC && !Rk.transTex
    }
    const Ik = {
        ...Lk,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      dk = [0, 0, 0];
    var lk = function(kk) {
      return kk[kk.Free = 0] = "Free", kk[kk.Hanging = 1] = "Hanging", kk[kk.Falling = 2] = "Falling", kk
    }(lk || {});

    function Sk() {
      return {
        xs: new Int32Array(Ck),
        ys: new Int32Array(Ck),
        zs: new Int32Array(Ck),
        ceilings: new Uint16Array(Ck)
      }
    }
    class qk {
      constructor(kk, Rk) {
        this.lava = kk, this.fluidColumn = Rk, this.hang = new Tk.h(Lk, 4, dk), this.land = new Tk.h(Ik, 4, dk), this.falls = Array.from({
          length: 33
        }, ((kk, Rk) => new Tk.h(function(kk) {
          if (0 === kk) return Dk;
          const Rk = bk(kk) + .05;
          return {
            ...Dk,
            life: [Rk, Rk],
            hold: .9
          }
        }(Rk), 4, dk))), this.live = Sk(), this.count = 0, this.next = Sk(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: lk.Free,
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
      consider(kk, Rk, jk, rk) {
        let Yk = jk;
        for (; Yk > jk - 2 + 1 && this.lava[kk.getBlockId(Rk, Yk - 1, rk)];) Yk--;
        const Qk = Yk - 1,
          wk = kk.getBlockId(Rk, Qk, rk);
        if (!(0, Ak.d)(wk) || !this.dripsUnder(kk, Rk, Qk, rk)) return;
        this.seen++;
        const Tk = this.seen <= Ck ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (Tk < Ck) {
          const kk = this.next;
          kk.xs[Tk] = Rk, kk.ys[Tk] = Qk, kk.zs[Tk] = rk, kk.ceilings[Tk] = wk
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, Ck);
        const kk = this.next;
        this.next = this.live, this.live = kk
      }
      update(kk, Rk, jk) {
        this.active > 0 && this.step(kk, Rk, jk), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * Rk, 1), this.budget >= 1 && this.active < 4 && this.start(kk, jk) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const kk of this.drips) kk.phase = lk.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const kk of this.falls) kk.dispose()
      }
      dripsUnder(kk, Rk, jk, rk) {
        return 0 === kk.getBlockId(Rk, jk - 1, rk) && kk.isBlockInLoadedChunk(Rk, jk - 1, rk)
      }
      start(kk, Rk) {
        const jk = Math.floor(Math.random() * this.count),
          rk = this.live,
          Yk = rk.xs[jk],
          Qk = rk.ys[jk],
          Tk = rk.zs[jk];
        if (kk.getBlockId(Yk, Qk, Tk) !== rk.ceilings[jk] || !this.lava[kk.getBlockId(Yk, Qk + 1, Tk)] || !this.dripsUnder(kk, Yk, Qk, Tk)) return !1;
        const ck = this.drips.find((kk => kk.phase === lk.Free)),
          yk = ck.at;
        if (yk[0] = Yk + .5 + .35 * (2 * Math.random() - 1), yk[1] = Qk - Gk, yk[2] = Tk + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(kk, yk, Rk)) return !1;
        ck.phase = lk.Hanging, ck.timer = 2, ck.drop = 0, ck.speck = !1;
        let Ck = 0;
        for (let Ek = Qk - 2; Ek > Qk - 1 - 8; Ek--) {
          const Rk = kk.getBlockId(Yk, Ek, Tk);
          if (0 !== Rk) {
            if (Uk.h[Rk].yC) {
              const jk = !Bk(Ck) && Rk < this.fluidColumn.length && kk.drawsLoweredFluidTops() ? this.fluidColumn[Rk] & wk.d : 0;
              ck.drop = Math.ceil((16 * (Qk - Ek - 1) + jk) / 4);
              break
            }
            if (kk.isSolidToPlayerBlockId(Rk)) {
              ck.speck = (0, Ak.d)(Rk), ck.drop = 4 * (Qk - Ek - (ck.speck ? 1 : 0));
              break
            }
            Ck = Rk
          } else Ck = Rk
        }
        return this.active++, !0
      }
      step(kk, Rk, jk) {
        for (const rk of this.drips) {
          if (rk.phase === lk.Free) continue;
          if (rk.timer -= Rk, rk.timer > 0) continue;
          if (rk.phase === lk.Hanging) {
            this.falls[rk.drop].emit(kk, rk.at, jk) && (rk.phase = lk.Falling, rk.timer = rk.drop ? bk(rk.drop) + .05 : Ek);
            continue
          }
          const Yk = this.at;
          Yk[0] = rk.at[0], Yk[1] = rk.at[1] + Gk - rk.drop / 4 + .03, Yk[2] = rk.at[2], rk.speck && !this.land.emit(kk, Yk, jk) || (rk.phase = lk.Free, this.active--)
        }
      }
    }
    class nk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = kk, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(kk, Rk, jk) {
        if (kk === this.in) return !1;
        if (this.in = kk, kk) {
          const kk = jk - this.outSinceMs;
          return this.fresh = Number.isNaN(kk) || kk >= 1e3 - this.marginMs, this.inSinceMs = jk, !1
        }
        const rk = jk - this.inSinceMs;
        this.outSinceMs = jk;
        const Yk = this.marginMs;
        return Rk && rk >= 250 - Yk && (this.fresh || rk >= 1500 - Yk)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class Kk {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(kk, Rk, jk) {
        return kk ? (this.outSinceMs = -1 / 0, this.redip && jk - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = jk), jk - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = jk), jk - this.outSinceMs >= (Rk ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = jk), !1))
      }
      lift(kk) {
        this.reset(), this.redip = !0, this.dryFromMs = kk
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class ak {
      constructor(kk, Rk) {
        this.localPlayerId = kk, this.lava = Rk, this.hold = new Kk, this.surface = new nk(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(kk, Rk) {
        const jk = this.inLava(kk);
        if (this.surface.update(jk, !0, Rk) && this.hold.isIn) return this.hold.lift(Rk), kk.setLavaMuffle(!1), !0;
        const rk = !jk && this.hold.isIn && kk.isAlive(this.localPlayerId) && this.bodyInLava(kk);
        return !!this.hold.update(jk, rk, Rk) && (kk.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(kk) {
        this.hold.isIn && kk.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(kk) {
        const Rk = kk.getCameraPosition(),
          jk = Math.floor(Rk[0]),
          rk = Math.floor(Rk[1]),
          Yk = Math.floor(Rk[2]);
        return !!(Number.isFinite(jk) && Number.isFinite(rk) && Number.isFinite(Yk)) && (0 !== this.lava[kk.getBlockId(jk, rk, Yk)] && kk.isAlive(this.localPlayerId))
      }
      bodyInLava(kk) {
        const Rk = kk.getPositionView(this.localPlayerId);
        if (!Rk) return !1;
        const jk = Math.floor(Rk[0]),
          rk = Math.floor(Rk[1]),
          Yk = Math.floor(Rk[2]);
        return 0 !== this.lava[kk.getBlockId(jk, rk, Yk)] || 0 !== this.lava[kk.getBlockId(jk, rk + 1, Yk)]
      }
    }
    var pk = jk(933),
      zk = jk(13244),
      Fk = jk(29);
    const Hk = [.5, .75],
      Zk = [.9, 1.1],
      tk = pk.e.yE * pk.e.playerEyeToHeightRatio;
    class Xk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk;
        this.localPlayerId = kk, this.ambientLoops = Rk, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          lk: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var kk, Rk;
          null === (kk = this.loops[0]) || void 0 === kk || kk.setRelativeVolume(this.levels[0]), null === (Rk = this.loops[1]) || void 0 === Rk || Rk.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(kk, Rk, jk) {
        fk(this.ear, kk[0], kk[1] + tk, kk[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Rk, .001)), this.upStretch = Math.max(1, 9 / Math.max(jk + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(kk, Rk, jk, rk) {
        if (!this.loopsOn) return;
        const Yk = this.earSq(kk + .5, Rk + 1, jk + .5);
        Yk < this.nearestSq && (this.nearestSq = Yk, fk(this.nearest, kk + .5, Rk + 1, jk + .5), fk(this.nearestCell, kk, Rk, jk), this.nearestId = rk)
      }
      endSweep(kk, Rk, jk, rk) {
        const Yk = this.nearestSq < 81;
        this.loopsOn && (Yk || rk) ? (Yk || (fk(this.nearest, this.ear[0], this.ear[1] - tk, this.ear[2]), this.nearestId = -1), this.loops[1] && Nk(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Nk(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), vk(this.secondCell, this.firstCell), this.secondId = this.firstId, vk(this.second, this.placed[1])), this.place(kk, 0, this.nearest, rk ? .6 : 0), vk(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(kk, Rk, jk) ? this.place(kk, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(kk, Rk) {
        var jk;
        if (Nk(Rk[0], Rk[1], Rk[2], this.ear) > 36) return;
        const rk = (0, zk.e)("lavaPop");
        rk && (vk(this.popAt, Rk), null === (jk = kk.playSound(this.localPlayerId, rk, ik(Hk), ik(Zk), this.popSettings)) || void 0 === jk || jk.setPannerAttr(xk))
      }
      loopAt(kk) {
        return this.loops[kk] ? this.placed[kk] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Fk.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Fk.l.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(kk, Rk, jk) {
        let {
          xs: rk,
          ys: Yk,
          zs: Qk,
          blockIds: wk
        } = Rk, Tk = -1, ck = 81;
        for (let Lk = 0; Lk < jk; Lk++) {
          const kk = rk[Lk] + .5,
            Rk = Yk[Lk] + 1,
            jk = Qk[Lk] + .5;
          if (Nk(kk, Rk, jk, this.nearest) < 25) continue;
          const wk = this.earSq(kk, Rk, jk);
          wk < ck && (ck = wk, Tk = Lk)
        }
        const [yk, Uk, Ak] = this.secondCell, [Ck, Ek, Gk] = this.second;
        return !!(this.loops[1] && kk.getBlockId(yk, Uk, Ak) === this.secondId && 0 === kk.getBlockId(yk, Uk + 1, Ak) && Nk(Ck, Ek, Gk, this.nearest) >= 25 && Math.sqrt(this.earSq(Ck, Ek, Gk)) < Math.min(9, Math.sqrt(ck) + 2)) || !(Tk < 0) && (fk(this.secondCell, rk[Tk], Yk[Tk], Qk[Tk]), this.secondId = wk[Tk], fk(this.second, rk[Tk] + .5, Yk[Tk] + 1, Qk[Tk] + .5), !0)
      }
      place(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Yk = Math.sqrt(this.earSq(jk[0], jk[1], jk[2])),
          Qk = Math.max(0, Math.min(1, (9 - Yk) / 5)),
          wk = Math.sqrt(Nk(jk[0], jk[1] + tk, jk[2], this.ear)),
          Tk = Math.max(rk, .6 * Qk * Math.min(1, 4 / wk));
        vk(this.placed[Rk], jk);
        const ck = this.loops[Rk];
        ck ? Math.abs(Tk - this.levels[Rk]) > .002 && (this.levels[Rk] = Tk, ck.setRelativeVolume(Tk)) : (this.levels[Rk] = Tk, this.loops[Rk] = kk.playSound(this.localPlayerId, "lavaNear", Tk, 1, void 0, !0), this.volumeWatch ??= Fk.l.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= Fk.l.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(kk, Rk, jk) {
        const rk = Rk - this.ear[1];
        return (kk - this.ear[0]) ** 2 + (rk * (rk > 0 ? this.upStretch : this.downStretch)) ** 2 + (jk - this.ear[2]) ** 2
      }
      stopLoop(kk) {
        var Rk;
        null === (Rk = this.loops[kk]) || void 0 === Rk || Rk.stop(), this.loops[kk] = null
      }
    }
    const xk = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Jk() {
      return !0
    }

    function Nk(kk, Rk, jk, rk) {
      return (kk - rk[0]) ** 2 + (Rk - rk[1]) ** 2 + (jk - rk[2]) ** 2
    }

    function vk(kk, Rk) {
      kk[0] = Rk[0], kk[1] = Rk[1], kk[2] = Rk[2]
    }

    function fk(kk, Rk, jk, rk) {
      kk[0] = Rk, kk[1] = jk, kk[2] = rk
    }

    function ik(kk) {
      let [Rk, jk] = kk;
      return Rk + Math.random() * (jk - Rk)
    }
    const Vk = 17,
      sk = Math.ceil(4.25),
      uk = 64,
      Pk = 6 - .3 * Math.SQRT2,
      mk = {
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
        blendMode: Qk.g.Add,
        soft: !1
      },
      hk = {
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
        blendMode: Qk.g.Add,
        soft: !1
      },
      gk = {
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
        blendMode: Qk.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      ek = {
        ...gk,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Wk = [.45, 0, .45],
      Ok = [.04, 0, .04],
      Mk = [.08, 0, .08],
      kR = [.35, 0, .35];

    function RR(kk, Rk) {
      return Math.ceil((Rk * kk.life[1] + 1) * kk.count)
    }
    const jR = RR(mk, 4),
      rR = RR(hk, .5),
      YR = RR(gk, .5),
      QR = RR(ek, .6);

    function wR(kk, Rk, jk, rk, Yk, Qk, wk) {
      kk.xs[Rk] = jk, kk.ys[Rk] = rk, kk.zs[Rk] = Yk, kk.blockIds[Rk] = Qk, kk.surfaceYs[Rk] = wk
    }

    function TR() {
      return {
        xs: new Int32Array(uk),
        ys: new Int32Array(uk),
        zs: new Int32Array(uk),
        blockIds: new Uint16Array(uk),
        surfaceYs: new Float32Array(uk)
      }
    }
    class cR {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = kk, this.sounds = Rk, this.lava = new Uint8Array(65536), this.fluidColumn = (0, wk.m)(), this.embers = new Tk.h(mk, jR, Wk), this.pops = new Tk.h(hk, rR, Ok), this.popSmoke = new Tk.h(gk, YR, Mk), this.smoke = new Tk.h(ek, QR, kR), this.drips = new qk(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = TR(), this.count = 0, this.next = TR(), this.seen = 0, this.nearLive = TR(), this.nearCount = 0, this.nearNext = TR(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(sk * Vk), this.heights = new Int32Array(sk * Vk), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new yk;
        for (const jk of (0, wk.e)("lava")) this.lava[jk] = 1;
        this.eye = Rk ? new ak(kk, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(kk, Rk) {
        this.frame++;
        const jk = kk.particlesEnabled();
        if (!jk && !this.sounds) return void this.reset(kk);
        const rk = this.eye;
        rk && (this.lavaNear || rk.busy) && rk.update(kk, performance.now()) && (this.lastSweepMs = -1 / 0);
        const Yk = jk && this.drawsParticles;
        if (this.dripping && !Yk && this.drips.reset(), this.dripping = Yk, this.band < 4) this.sweepBand(kk);
        else {
          const Rk = performance.now();
          if (Rk - this.lastSweepMs >= 500) {
            const jk = kk.getPositionView(this.localPlayerId);
            if (!jk) return void this.reset(kk);
            this.lastSweepMs = Rk, this.startSweep(jk), this.sweepBand(kk)
          }
        }
        const Qk = Math.min(Rk, 250) / 1e3;
        this.emit(kk, Qk, jk), Yk && this.drips.update(kk, Qk, this.frame)
      }
      dispose(kk) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(kk)
      }
      reset(kk) {
        var Rk, jk;
        this.lights.clear(kk), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (Rk = this.eye) || void 0 === Rk || Rk.reset(kk), null === (jk = this.sounds) || void 0 === jk || jk.stop()
      }
      startSweep(kk) {
        var Rk;
        this.x0 = Math.floor(kk[0]) - 8, this.y0 = Math.floor(kk[1]) - 5, this.z0 = Math.floor(kk[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = kk[0], this.ear[1] = kk[1] + tk, this.ear[2] = kk[2], this.feetY = kk[1], this.band = 0, this.lights.HA(this.x0, this.y0, this.z0, Vk, 9), this.drips.beginSweep(), null === (Rk = this.sounds) || void 0 === Rk || Rk.beginSweep(kk, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(kk) {
        const {
          ids: Rk,
          heights: jk,
          next: rk,
          nearNext: Yk,
          ear: Qk,
          x0: Tk,
          y0: ck
        } = this, yk = this.z0 + this.band * sk, Uk = Math.min(yk + sk, this.z0 + Vk), Ak = (Uk - yk) * Vk;
        kk.readColumnTops(Tk, yk, Tk + Vk, Uk, ck, ck + 9, this.lava, Rk, jk);
        const Ck = kk.drawsLoweredFluidTops();
        for (let bk = 0; bk < Ak; bk++) {
          var Ek;
          const Uk = Rk[bk];
          if (0 === Uk) continue;
          this.lavaSeen = !0;
          const Ak = Tk + bk % Vk,
            Gk = jk[bk],
            Lk = yk + Math.floor(bk / Vk);
          if (this.lights.add(Ak, ck, Gk, Lk), this.dripping && this.drips.consider(kk, Ak, Gk, Lk), !kk.isBlockInLoadedChunk(Ak, Gk + 1, Lk) || 0 !== kk.getBlockId(Ak, Gk + 1, Lk)) continue;
          null === (Ek = this.sounds) || void 0 === Ek || Ek.offer(Ak, Gk, Lk, Uk), this.seen++;
          const Dk = this.seen <= uk ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Bk = Gk + 1 - (Ck ? (this.fluidColumn[Uk] & wk.d) / 16 : 0);
          Dk < uk && wR(rk, Dk, Ak, Gk, Lk, Uk, Bk);
          const Ik = Ak + .5 - Qk[0],
            dk = Lk + .5 - Qk[2],
            lk = Math.max(Math.abs(Bk - Qk[1]), Math.abs(Bk - this.feetY));
          if (Ik * Ik + lk * lk + dk * dk <= Pk * Pk) {
            this.nearSeen++;
            const kk = this.nearSeen <= uk ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            kk < uk && wR(Yk, kk, Ak, Gk, Lk, Uk, Bk)
          }
        }
        var Gk, Lk, Dk;
        (this.band++, 4 === this.band) && (this.lights.finish(kk), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, uk), this.next = this.live, this.live = rk, this.nearCount = Math.min(this.nearSeen, uk), this.nearNext = this.nearLive, this.nearLive = Yk, this.drips.endSweep(), null === (Gk = this.sounds) || void 0 === Gk || Gk.endSweep(kk, rk, this.count, null !== (Lk = null === (Dk = this.eye) || void 0 === Dk ? void 0 : Dk.isInside) && void 0 !== Lk && Lk))
      }
      emit(kk, Rk, jk) {
        const rk = this.count;
        if (0 === rk) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Yk;
        (this.emberBudget = yR(this.emberBudget, rk, 3, 4, Rk), this.popBudget = yR(this.popBudget, this.nearCount, 14, .5, Rk), this.smokeBudget = yR(this.smokeBudget, rk, 6, .6, Rk), jk && this.emberBudget >= 1 && this.pickCell(kk, this.live, rk, 0) && this.embers.emit(kk, this.centre, this.frame) && this.emberBudget--, jk && this.smokeBudget >= 1 && this.pickCell(kk, this.live, rk, 0) && this.smoke.emit(kk, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(kk, this.nearLive, this.nearCount, .3) && (!jk || this.pops.emit(kk, this.centre, this.frame))) && (jk && this.popSmoke.emit(kk, this.centre, this.frame), null === (Yk = this.sounds) || void 0 === Yk || Yk.pop(kk, this.centre), this.popBudget--)
      }
      pickCell(kk, Rk, jk, rk) {
        const Yk = Math.floor(Math.random() * jk),
          Qk = Rk.xs[Yk],
          wk = Rk.ys[Yk],
          Tk = Rk.zs[Yk];
        if (kk.getBlockId(Qk, wk, Tk) !== Rk.blockIds[Yk] || 0 !== kk.getBlockId(Qk, wk + 1, Tk)) return !1;
        const ck = this.centre;
        return ck[0] = Qk + .5 + rk * (2 * Math.random() - 1), ck[1] = Rk.surfaceYs[Yk], ck[2] = Tk + .5 + rk * (2 * Math.random() - 1), !0
      }
    }

    function yR(kk, Rk, jk, rk, Yk) {
      return Math.min(kk + Math.min(Rk / jk, rk) * Yk, 2)
    }

    function UR(kk, Rk) {
      let jk;
      const Qk = new cR(kk, new Xk(kk, Rk));
      return {
        onCreate(kk) {
          jk = kk,
            function() {
              return "undefined" !== typeof window && (kk = (0, Yk.isMobile)(), Rk = (0, rk.e)(), kk && null !== Rk && AR.has(Rk));
              var kk, Rk
            }() && Qk.drawNoParticles()
        },
        onAfterRender(kk) {
          Qk.onAfterRender(jk, kk)
        },
        onClose() {
          Qk.dispose(jk)
        }
      }
    }
    const AR = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  66154: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      h: () => Qk
    });
    const rk = 1 / .6,
      Yk = {
        kind: "smokePuff"
      };
    class Qk {
      constructor(kk, Rk, jk) {
        this.style = kk, this.capacity = Rk, this.half = jk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, Rk, jk) {
        var rk;
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (jk === this.lastFrame) return !1;
        if (this.lastFrame = jk, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Qk = null !== (rk = this.particles) && void 0 !== rk ? rk : this.make(kk, Rk, jk);
        return Qk && (Qk.moveTo(Rk, this.half), Qk.emit(Yk)), !0
      }
      make(kk, Rk, jk) {
        if (jk - this.failedFrame < this.retryFrames && jk >= this.failedFrame) return null;
        const Qk = kk.createParticles(function(kk, Rk) {
          var jk;
          const [
            [Qk, wk, Tk],
            [ck, yk, Uk]
          ] = kk.colours, [Ak, Ck] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Ek = {
            minColor: [Qk, wk, Tk, Ak],
            maxColor: [ck, yk, Uk, Ck]
          }, Gk = [{
            timeFraction: 0,
            ...Ek
          }];
          return kk.hold && Gk.push({
            timeFraction: kk.hold,
            ...Ek
          }), Gk.push({
            timeFraction: 1,
            minColor: [Qk, wk, Tk, 0],
            maxColor: [ck, yk, Uk, 0]
          }), {
            texture: null !== (jk = kk.texture) && void 0 !== jk ? jk : kk.soft ? Yk : "square_particle",
            capacity: Rk,
            minLifeTime: kk.life[0] / rk,
            maxLifeTime: kk.life[1] / rk,
            minEmitPower: kk.power[0] * rk,
            maxEmitPower: kk.power[1] * rk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * rk * rk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: Gk,
            blendMode: kk.blendMode
          }
        }(this.style, this.capacity), {
          pos: Rk,
          half: this.half
        });
        return Qk.isLive() ? (this.retryFrames = 0, this.particles = Qk, Qk) : (Qk.dispose(), this.failedFrame = jk, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  7862: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      f: () => rk,
      i: () => Qk,
      j: () => ck,
      l: () => wk
    });
    const rk = ["sine", "triangle", "square", "sawtooth"],
      Yk = 55,
      Qk = {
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

    function wk(kk) {
      return "string" !== typeof kk ? kk : Object.hasOwn(Qk, kk) ? Qk[kk] : null
    }

    function Tk(kk, Rk, jk) {
      return Math.min(jk, Math.max(Rk, kk))
    }

    function ck(kk) {
      const Rk = Tk(kk.durationMs, 10, 500),
        jk = Tk(kk.attackMs, 0, Rk),
        {
          intonation: Yk
        } = kk;
      return {
        waveform: rk.includes(kk.waveform) ? kk.waveform : "sine",
        pitchHz: Tk(kk.pitchHz, 20, 4e3),
        glideSemitones: Tk(kk.glideSemitones, -24, 24),
        durationMs: Rk,
        attackMs: jk,
        releaseMs: Tk(kk.releaseMs, 0, Rk - jk),
        lowpassHz: null === kk.lowpassHz ? null : Tk(kk.lowpassHz, 20, 2e4),
        volume: Tk(kk.volume, 0, 2),
        intonation: {
          variationSemitones: Tk(Yk.variationSemitones, 0, 6),
          declineSemitones: Tk(Yk.declineSemitones, 0, 12),
          questionRiseSemitones: Tk(Yk.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Tk(Yk.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Tk(kk.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);