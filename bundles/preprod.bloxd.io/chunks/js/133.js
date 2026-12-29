export const id = 133;
export const ids = [133];
export const modules = {
  8662: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => jk,
      i: () => Mk
    });
    var Xk = Ck(8667),
      Sk = Ck(447);
    const Tk = 120,
      wk = 260,
      ik = 1.15,
      Gk = 1.2,
      Vk = 2,
      Yk = 1.08,
      dk = .8,
      uk = .95,
      Kk = 8,
      Qk = "[\"')\\]\u300d\u300f\uff09]*",
      Jk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Qk}$`),
      Pk = new RegExp(`[?\uff1f]${Qk}$`),
      xk = new RegExp(`[!\uff01]${Qk}$`),
      ck = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Ak = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      yk = new RegExp(`[${Ak}]`),
      Uk = new RegExp(`[${Ak}]|[^${Ak}]+`, "g"),
      Rk = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function lk(kk) {
      let ek = 2166136261;
      for (let Ck = 0; Ck < kk.length; Ck++) ek ^= kk.charCodeAt(Ck), ek = Math.imul(ek, 16777619);
      return (ek >>> 0) / 4294967295 * 2 - 1
    }

    function pk(kk) {
      var ek;
      if (yk.test(kk)) return 1;
      const Ck = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Xk = Ck.replace(/[^0-9]/g, "");
      if (Xk.length > 0 && !/\p{L}/u.test(Ck)) return Math.min(Xk.length, 4);
      const Sk = null !== (ek = Ck.match(Rk)) && void 0 !== ek ? ek : [];
      if (0 === Sk.length) {
        var Tk, wk;
        const kk = null !== (Tk = null === (wk = Ck.match(/\p{L}/gu)) || void 0 === wk ? void 0 : wk.length) && void 0 !== Tk ? Tk : 0;
        return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), Kk)
      }
      const ik = Ck.replace(/[^\p{L}]/gu, ""),
        Gk = Sk.length > 1 && "e" === Sk.at(-1) && ik.endsWith("e") && !ik.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(kk.replace(/[^\p{L}]/gu, ""));
      return Math.min(Sk.length - (Gk ? 1 : 0), Kk)
    }

    function nk(kk) {
      return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function fk(kk) {
      const ek = kk.replace(/[^\p{L}]/gu, "");
      return ek.length >= 2 && ek === ek.toUpperCase() && ek !== ek.toLowerCase()
    }

    function Zk(kk, ek) {
      var Ck;
      const Kk = ek && (0, Xk.j)(ek),
        Qk = null !== (Ck = null === Kk || void 0 === Kk ? void 0 : Kk.syllableMs) && void 0 !== Ck ? Ck : Xk.c,
        Ak = function(kk) {
          const ek = [];
          for (const Xk of (0, Sk.Lc)(kk))
            if ("string" === typeof Xk)
              for (const kk of Xk.split(/(\s+)/)) {
                if ("" === kk) continue;
                if (/^\s+$/.test(kk)) {
                  ek.push({
                    kind: "space",
                    text: kk
                  });
                  continue
                }
                if (!yk.test(kk)) {
                  ek.push({
                    kind: "word",
                    text: kk,
                    delayMs: 0
                  });
                  continue
                }
                let Xk = !0;
                for (const Sk of null !== (Ck = kk.match(Uk)) && void 0 !== Ck ? Ck : []) {
                  var Ck;
                  const kk = ek.at(-1);
                  Xk || "word" !== (null === kk || void 0 === kk ? void 0 : kk.kind) || yk.test(Sk) || /[\p{L}\p{N}]/u.test(Sk) ? (Xk || ek.push({
                    kind: "space",
                    text: "\u200b"
                  }), ek.push({
                    kind: "word",
                    text: Sk,
                    delayMs: 0
                  }), Xk = !1) : kk.text += Sk
                }
              } else ek.push({
                kind: "icon",
                text: Xk.icon,
                delayMs: 0
              });
          return ek
        }(kk),
        Rk = [];
      let Zk = [];
      for (const Xk of Ak) "space" !== Xk.kind && (Zk.push(Xk), Jk.test(Xk.text) && (Rk.push(Zk), Zk = []));
      Rk.push(Zk);
      const ak = [];
      let qk = 0;
      for (const Xk of Rk) {
        var bk, rk;
        const kk = null !== (bk = null === (rk = Xk.at(-1)) || void 0 === rk ? void 0 : rk.text) && void 0 !== bk ? bk : "",
          ek = Pk.test(kk),
          Ck = xk.test(kk),
          Sk = Xk.map((kk => "word" === kk.kind ? pk(kk.text) : 1)),
          Ak = Sk.findLastIndex((kk => kk > 0));
        for (const [Pk, xk] of Xk.entries()) {
          const kk = "word" === xk.kind,
            Xk = Sk[Pk];
          xk.delayMs = qk;
          for (let Sk = 0; Kk && Sk < Xk; Sk++) {
            const {
              intonation: Tk
            } = Kk;
            let wk = Ak > 0 ? -Tk.declineSemitones * (Pk / Ak) : 0;
            wk += lk(`${nk(xk.text)}|${Sk}`) * Tk.variationSemitones;
            const Jk = Math.min(1, Tk.variationSemitones);
            let ck = Kk.glideSemitones,
              yk = 1;
            Ck && (wk += Tk.exclaimLiftSemitones, yk *= ik), ek && Pk === Ak && (wk += Tk.questionRiseSemitones * (Xk > 1 ? .5 + .5 * Sk / (Xk - 1) : 1), Sk === Xk - 1 && (ck = Math.abs(ck) + Tk.questionRiseSemitones / 2)), kk && fk(xk.text) && (wk += Vk * Jk, yk *= Gk), Xk > 1 && 0 === Sk && (wk += dk * Jk, yk *= Yk), ak.push({
              atMs: qk + Sk * Qk,
              semitones: wk,
              glideSemitones: ck,
              durationMs: Sk < Xk - 1 ? Math.min(Kk.durationMs, Qk * uk) : Kk.durationMs,
              level: yk
            })
          }
          qk += Xk * Qk + (Jk.test(xk.text) ? wk : ck.test(xk.text) ? Tk : 0)
        }
      }
      return {
        pieces: Ak.map((kk => "space" === kk.kind ? kk : "icon" === kk.kind ? {
          kind: "icon",
          icon: kk.text,
          delayMs: kk.delayMs
        } : {
          kind: "word",
          text: kk.text,
          delayMs: kk.delayMs
        })),
        blips: ak
      }
    }
    var ak = Ck(1510),
      qk = Ck(1554),
      bk = Ck(2764);

    function rk(kk) {
      if ("string" === typeof kk) return kk;
      const ek = qk.e.get().getCurrentLanguageCode();
      return (0, ak.u)(ek, kk.translationKey, (0, ak.s)(kk.params, bk.e.shown))
    }

    function Mk(kk) {
      const ek = void 0 === kk.voice ? null : (0, Xk.l)(kk.voice),
        Ck = ek && (0, Xk.j)(ek);
      return {
        plan: Zk(rk(kk.line), Ck),
        synth: Ck
      }
    }

    function jk(kk) {
      const ek = [];
      let Ck = [];
      for (const [Sk, Tk] of kk.entries()) {
        var Xk;
        "space" === Tk.kind && (" " !== Tk.text || "icon" !== (null === (Xk = kk[Sk + 1]) || void 0 === Xk ? void 0 : Xk.kind)) ? (Ck.length > 0 && ek.push(Ck), ek.push([Tk]), Ck = []) : Ck.push(Tk)
      }
      return Ck.length > 0 && ek.push(Ck), ek
    }
  },
  66141: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ce
    });
    var Xk = Ck(44904),
      Sk = Ck(4162),
      Tk = Ck(10652),
      wk = Ck(10567);
    const ik = Tk.v.map((kk => {
        const ek = (0, Tk.o)(kk.source, kk.reach).map((kk => wk.h[kk].id)),
          Ck = "water" === kk.family;
        return Object.freeze({
          name: kk.kind,
          family: kk.family,
          reach: kk.reach,
          stepTicks: Ck ? 5 : 10,
          slopeDistance: Ck ? 4 : 2,
          sourceId: wk.h[kk.source].id,
          fallingId: wk.h[(0, Tk.k)(kk.source)].id,
          flowingIds: Object.freeze(ek),
          makesSources: "placedWater" === kk.kind,
          stillId: wk.h[kk.still].id
        })
      })),
      Gk = new Map;
    for (const Ae of ik) Gk.set(Ae.sourceId, Object.freeze({
      kind: Ae,
      state: "source",
      distance: 0
    })), Gk.set(Ae.fallingId, Object.freeze({
      kind: Ae,
      state: "falling",
      distance: 0
    })), Ae.flowingIds.forEach(((kk, ek) => {
      Gk.set(kk, Object.freeze({
        kind: Ae,
        state: "flowing",
        distance: ek + 1
      }))
    }));
    const Vk = new Uint8Array(65536);
    for (const [Ae, ye] of Gk) Vk[Ae] = "source" === ye.state ? 1 : 2;
    const Yk = new Map;
    for (const Ae of ik) Yk.set(Ae.stillId, Ae.family);
    wk.h.Obsidian.id, wk.h["Messy Stone"].id;

    function dk(kk, ek) {
      return ek && "water" === kk ? 2 : 0
    }

    function uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kk() + 1,
        ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk.i,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tk.e;
      const Xk = new Uint8Array(kk);
      for (const Tk of ik) {
        const wk = ("water" === Tk.family ? 1 : 2) << 4,
          ik = ek && "water" === Tk.family ? 128 : 0,
          Vk = wk | ik | dk(Tk.family, ek);
        for (const ek of [Tk.stillId, Tk.sourceId]) ek < kk && (Xk[ek] = Vk);
        for (const ek of [Tk.fallingId, ...Tk.flowingIds]) ek < kk && (Xk[ek] = Ck ? wk | ik | 64 | ("flowing" !== (Sk = Gk.get(ek)).state ? 0 : 2 + Math.round(12 * Sk.distance / Sk.kind.reach)) : Vk)
      }
      var Sk;
      return Xk
    }

    function Kk() {
      let kk = 0;
      for (const ek of ik) kk = Math.max(kk, ek.stillId, ek.sourceId, ek.fallingId, ...ek.flowingIds);
      return kk
    }
    var Qk = Ck(66135),
      Jk = Ck(46025);
    class Pk {
      constructor() {
        this.bounds = new Int32Array(6 * Jk.f), this.next = new Float64Array(4 * Jk.f), this.sent = new Float64Array(4 * Jk.f), this.qE = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      xd(kk, ek, Ck, Xk, Sk) {
        this.midX = kk + Xk / 2, this.midY = ek + Sk / 2, this.midZ = Ck + Xk / 2;
        const Tk = this.bounds;
        for (let wk = 0; wk < Tk.length; wk += 6) Tk[wk] = Tk[wk + 1] = Tk[wk + 2] = 2147483647, Tk[wk + 3] = Tk[wk + 4] = Tk[wk + 5] = -2147483648
      }
      add(kk, ek, Ck, Xk) {
        const Sk = (kk >= this.midX ? 1 : 0) | (Ck >= this.midY ? 2 : 0) | (Xk >= this.midZ ? 4 : 0),
          Tk = this.bounds,
          wk = 6 * Sk;
        Tk[wk] = Math.min(Tk[wk], kk), Tk[wk + 1] = Math.min(Tk[wk + 1], ek), Tk[wk + 2] = Math.min(Tk[wk + 2], Xk), Tk[wk + 3] = Math.max(Tk[wk + 3], kk), Tk[wk + 4] = Math.max(Tk[wk + 4], Ck), Tk[wk + 5] = Math.max(Tk[wk + 5], Xk)
      }
      finish(kk) {
        const ek = this.bounds,
          Ck = this.next;
        Ck.fill(0);
        let Xk = 0;
        for (let Sk = 0; Sk < ek.length; Sk += 6) {
          if (ek[Sk] > ek[Sk + 3]) continue;
          const kk = ek[Sk + 3] + 1 - ek[Sk],
            Tk = ek[Sk + 4] + 1 - ek[Sk + 1],
            wk = ek[Sk + 5] + 1 - ek[Sk + 2],
            ik = 4 * Xk;
          Ck[ik] = ek[Sk] + kk / 2, Ck[ik + 1] = ek[Sk + 1] + Tk / 2, Ck[ik + 2] = ek[Sk + 2] + wk / 2, Ck[ik + 3] = Math.sqrt(kk * kk + Tk * Tk + wk * wk) / 2 + 8, Xk++
        }
        this.send(kk, Xk)
      }
      clear(kk) {
        this.next.fill(0), this.send(kk, 0)
      }
      send(kk, ek) {
        const {
          next: Ck,
          sent: Xk
        } = this;
        let Sk = ek === this.qE;
        for (let Tk = 0; Sk && Tk < Ck.length; Tk++) Sk = Ck[Tk] === Xk[Tk];
        Sk || (Xk.set(Ck), this.qE = ek, kk.setLavaLights(Xk, ek))
      }
    }
    var xk = Ck(66150);
    const ck = 16,
      Ak = Math.sqrt(16 / 24),
      yk = .05,
      Uk = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      Rk = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: Sk.c.Standard,
        soft: !1
      },
      lk = {
        colours: Uk,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...Rk,
        hold: .95
      },
      pk = {
        ...lk,
        life: [Ak, Ak],
        lift: -24,
        hold: .7
      };

    function nk(kk) {
      return Math.sqrt(2 * (kk / 4 - yk) / 24)
    }

    function fk(kk) {
      const ek = wk.h[kk];
      return 0 !== kk && !ek.model && !ek.Md && !ek.transTex
    }
    const Zk = [(0, Qk.g)(0, ...Uk), (0, Qk.g)(.35, [228, 92, 24], [220, 84, 22]), (0, Qk.g)(.85, [206, 70, 18], [198, 64, 16]), (0, Qk.g)(1, [196, 62, 16], [188, 56, 14])],
      ak = {
        ...Rk,
        ramp: Zk,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      qk = [0, 0, 0];
    var bk = function(kk) {
      return kk[kk.Free = 0] = "Free", kk[kk.Hanging = 1] = "Hanging", kk[kk.Falling = 2] = "Falling", kk
    }(bk || {});

    function rk() {
      return {
        xs: new Int32Array(ck),
        ys: new Int32Array(ck),
        zs: new Int32Array(ck),
        ceilings: new Uint16Array(ck)
      }
    }
    class Mk {
      constructor(kk, ek) {
        this.lava = kk, this.fluidColumn = ek, this.hang = new Qk.e(lk, 4, qk), this.land = new Qk.e(ak, 4, qk), this.falls = Array.from({
          length: 33
        }, ((kk, ek) => new Qk.e(function(kk) {
          if (0 === kk) return pk;
          const ek = nk(kk) + .05;
          return {
            ...pk,
            life: [ek, ek],
            hold: .9
          }
        }(ek), 4, qk))), this.live = rk(), this.count = 0, this.next = rk(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: bk.Free,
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
      consider(kk, ek, Ck, Xk) {
        let Sk = Ck;
        for (; Sk > Ck - 2 + 1 && this.lava[kk.getBlockId(ek, Sk - 1, Xk)];) Sk--;
        const Tk = Sk - 1,
          wk = kk.getBlockId(ek, Tk, Xk);
        if (!(0, xk.h)(wk) || !this.dripsUnder(kk, ek, Tk, Xk)) return;
        this.seen++;
        const ik = this.seen <= ck ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (ik < ck) {
          const kk = this.next;
          kk.xs[ik] = ek, kk.ys[ik] = Tk, kk.zs[ik] = Xk, kk.ceilings[ik] = wk
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, ck);
        const kk = this.next;
        this.next = this.live, this.live = kk
      }
      update(kk, ek, Ck) {
        this.active > 0 && this.step(kk, ek, Ck), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * ek, 1), this.budget >= 1 && this.active < 4 && this.start(kk, Ck) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const kk of this.drips) kk.phase = bk.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const kk of this.falls) kk.dispose()
      }
      dripsUnder(kk, ek, Ck, Xk) {
        return 0 === kk.getBlockId(ek, Ck - 1, Xk) && kk.isBlockInLoadedChunk(ek, Ck - 1, Xk)
      }
      start(kk, ek) {
        const Ck = Math.floor(Math.random() * this.count),
          Xk = this.live,
          Sk = Xk.xs[Ck],
          Tk = Xk.ys[Ck],
          ik = Xk.zs[Ck];
        if (kk.getBlockId(Sk, Tk, ik) !== Xk.ceilings[Ck] || !this.lava[kk.getBlockId(Sk, Tk + 1, ik)] || !this.dripsUnder(kk, Sk, Tk, ik)) return !1;
        const Gk = this.drips.find((kk => kk.phase === bk.Free)),
          Vk = Gk.at;
        if (Vk[0] = Sk + .5 + .35 * (2 * Math.random() - 1), Vk[1] = Tk - yk, Vk[2] = ik + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(kk, Vk, ek)) return !1;
        Gk.phase = bk.Hanging, Gk.timer = 2, Gk.drop = 0, Gk.speck = !1;
        let Yk = 0;
        for (let dk = Tk - 2; dk > Tk - 1 - 8; dk--) {
          const ek = kk.getBlockId(Sk, dk, ik);
          if (0 !== ek) {
            if (wk.h[ek].Md) {
              const Ck = !fk(Yk) && ek < this.fluidColumn.length && kk.drawsLoweredFluidTops() ? 15 & this.fluidColumn[ek] : 0;
              Gk.drop = Math.ceil((16 * (Tk - dk - 1) + Ck) / 4);
              break
            }
            if (kk.isSolidToPlayerBlockId(ek)) {
              Gk.speck = (0, xk.h)(ek), Gk.drop = 4 * (Tk - dk - (Gk.speck ? 1 : 0));
              break
            }
            Yk = ek
          } else Yk = ek
        }
        return this.active++, !0
      }
      step(kk, ek, Ck) {
        for (const Xk of this.drips) {
          if (Xk.phase === bk.Free) continue;
          if (Xk.timer -= ek, Xk.timer > 0) continue;
          if (Xk.phase === bk.Hanging) {
            this.falls[Xk.drop].emit(kk, Xk.at, Ck) && (Xk.phase = bk.Falling, Xk.timer = Xk.drop ? nk(Xk.drop) + .05 : Ak);
            continue
          }
          const Sk = this.at;
          Sk[0] = Xk.at[0], Sk[1] = Xk.at[1] + yk - Xk.drop / 4 + .03, Sk[2] = Xk.at[2], Xk.speck && !this.land.emit(kk, Sk, Ck) || (Xk.phase = bk.Free, this.active--)
        }
      }
    }
    class jk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.marginMs = kk, this.dryMs = ek, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(kk, ek, Ck) {
        if (kk === this.in) return !1;
        if (this.in = kk, kk) {
          const kk = Ck - this.outSinceMs;
          return this.fresh = Number.isNaN(kk) || kk >= this.dryMs - this.marginMs, this.inSinceMs = Ck, !1
        }
        const Xk = Ck - this.inSinceMs;
        this.outSinceMs = Ck;
        const Sk = this.marginMs;
        return ek && Xk >= 250 - Sk && (this.fresh || Xk >= 1500 - Sk)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class Lk {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(kk, ek, Ck) {
        return kk ? (this.outSinceMs = -1 / 0, this.redip && Ck - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Ck), Ck - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = Ck), Ck - this.outSinceMs >= (ek ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = Ck), !1))
      }
      lift(kk) {
        this.reset(), this.redip = !0, this.dryFromMs = kk
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class zk {
      constructor(kk, ek) {
        this.localPlayerId = kk, this.lava = ek, this.hold = new Lk, this.surface = new jk(100, 800)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(kk, ek) {
        const Ck = this.inLava(kk);
        if (this.surface.update(Ck, !0, ek) && this.hold.isIn) return this.hold.lift(ek), kk.setLavaMuffle(!1), !0;
        const Xk = !Ck && this.hold.isIn && kk.isAlive(this.localPlayerId) && this.bodyInLava(kk);
        return !!this.hold.update(Ck, Xk, ek) && (kk.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(kk) {
        this.hold.isIn && kk.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(kk) {
        const ek = kk.getCameraPosition(),
          Ck = Math.floor(ek[0]),
          Xk = Math.floor(ek[1]),
          Sk = Math.floor(ek[2]);
        return !!(Number.isFinite(Ck) && Number.isFinite(Xk) && Number.isFinite(Sk)) && (0 !== this.lava[kk.getBlockId(Ck, Xk, Sk)] && kk.isAlive(this.localPlayerId))
      }
      bodyInLava(kk) {
        const ek = kk.getPositionView(this.localPlayerId);
        if (!ek) return !1;
        const Ck = Math.floor(ek[0]),
          Xk = Math.floor(ek[1]),
          Sk = Math.floor(ek[2]);
        return 0 !== this.lava[kk.getBlockId(Ck, Xk, Sk)] || 0 !== this.lava[kk.getBlockId(Ck, Xk + 1, Sk)]
      }
    }
    var hk = Ck(900),
      Dk = Ck(14288),
      Ek = Ck(26);
    const sk = [.5, .75],
      Ik = [.9, 1.1],
      tk = hk.k.AK * hk.k.playerEyeToHeightRatio;
    class Wk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vk;
        this.localPlayerId = kk, this.ambientLoops = ek, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          kX: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var kk, ek;
          null === (kk = this.loops[0]) || void 0 === kk || kk.setRelativeVolume(this.levels[0]), null === (ek = this.loops[1]) || void 0 === ek || ek.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(kk, ek, Ck) {
        gk(this.ear, kk[0], kk[1] + tk, kk[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - ek, .001)), this.upStretch = Math.max(1, 9 / Math.max(Ck + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(kk, ek, Ck, Xk) {
        if (!this.loopsOn) return;
        const Sk = this.earSq(kk + .5, ek + 1, Ck + .5);
        Sk < this.nearestSq && (this.nearestSq = Sk, gk(this.nearest, kk + .5, ek + 1, Ck + .5), gk(this.nearestCell, kk, ek, Ck), this.nearestId = Xk)
      }
      endSweep(kk, ek, Ck, Xk) {
        const Sk = this.nearestSq < 81;
        this.loopsOn && (Sk || Xk) ? (Sk || (gk(this.nearest, this.ear[0], this.ear[1] - tk, this.ear[2]), this.nearestId = -1), this.loops[1] && mk(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < mk(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), Ok(this.secondCell, this.firstCell), this.secondId = this.firstId, Ok(this.second, this.placed[1])), this.place(kk, 0, this.nearest, Xk ? .6 : 0), Ok(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(kk, ek, Ck) ? this.place(kk, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(kk, ek) {
        var Ck;
        if (mk(ek[0], ek[1], ek[2], this.ear) > 36) return;
        const Xk = (0, Dk.d)("lavaPop");
        Xk && (Ok(this.popAt, ek), null === (Ck = kk.playSound(this.localPlayerId, Xk, Nk(sk), Nk(Ik), this.popSettings)) || void 0 === Ck || Ck.setPannerAttr(Hk))
      }
      loopAt(kk) {
        return this.loops[kk] ? this.placed[kk] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Ek.k.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Ek.k.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(kk, ek, Ck) {
        let {
          xs: Xk,
          ys: Sk,
          zs: Tk,
          blockIds: wk
        } = ek, ik = -1, Gk = 81;
        for (let Jk = 0; Jk < Ck; Jk++) {
          const kk = Xk[Jk] + .5,
            ek = Sk[Jk] + 1,
            Ck = Tk[Jk] + .5;
          if (mk(kk, ek, Ck, this.nearest) < 25) continue;
          const wk = this.earSq(kk, ek, Ck);
          wk < Gk && (Gk = wk, ik = Jk)
        }
        const [Vk, Yk, dk] = this.secondCell, [uk, Kk, Qk] = this.second;
        return !!(this.loops[1] && kk.getBlockId(Vk, Yk, dk) === this.secondId && 0 === kk.getBlockId(Vk, Yk + 1, dk) && mk(uk, Kk, Qk, this.nearest) >= 25 && Math.sqrt(this.earSq(uk, Kk, Qk)) < Math.min(9, Math.sqrt(Gk) + 2)) || !(ik < 0) && (gk(this.secondCell, Xk[ik], Sk[ik], Tk[ik]), this.secondId = wk[ik], gk(this.second, Xk[ik] + .5, Sk[ik] + 1, Tk[ik] + .5), !0)
      }
      place(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Sk = Math.sqrt(this.earSq(Ck[0], Ck[1], Ck[2])),
          Tk = Math.max(0, Math.min(1, (9 - Sk) / 5)),
          wk = Math.sqrt(mk(Ck[0], Ck[1] + tk, Ck[2], this.ear)),
          ik = Math.max(Xk, .6 * Tk * Math.min(1, 4 / wk));
        Ok(this.placed[ek], Ck);
        const Gk = this.loops[ek];
        Gk ? Math.abs(ik - this.levels[ek]) > .002 && (this.levels[ek] = ik, Gk.setRelativeVolume(ik)) : (this.levels[ek] = ik, this.loops[ek] = kk.playSound(this.localPlayerId, "lavaNear", ik, 1, void 0, !0), this.volumeWatch ??= Ek.k.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= Ek.k.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(kk, ek, Ck) {
        const Xk = ek - this.ear[1];
        return (kk - this.ear[0]) ** 2 + (Xk * (Xk > 0 ? this.upStretch : this.downStretch)) ** 2 + (Ck - this.ear[2]) ** 2
      }
      stopLoop(kk) {
        var ek;
        null === (ek = this.loops[kk]) || void 0 === ek || ek.stop(), this.loops[kk] = null
      }
    }
    const Hk = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function vk() {
      return !0
    }

    function mk(kk, ek, Ck, Xk) {
      return (kk - Xk[0]) ** 2 + (ek - Xk[1]) ** 2 + (Ck - Xk[2]) ** 2
    }

    function Ok(kk, ek) {
      kk[0] = ek[0], kk[1] = ek[1], kk[2] = ek[2]
    }

    function gk(kk, ek, Ck, Xk) {
      kk[0] = ek, kk[1] = Ck, kk[2] = Xk
    }

    function Nk(kk) {
      let [ek, Ck] = kk;
      return ek + Math.random() * (Ck - ek)
    }
    const Bk = 17,
      Fk = Math.ceil(4.25),
      ke = 64,
      ee = 6 - .3 * Math.SQRT2,
      Ce = {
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
        blendMode: Sk.c.Add,
        soft: !1
      },
      Xe = {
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
        blendMode: Sk.c.Add,
        soft: !1
      },
      Se = {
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
        blendMode: Sk.c.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      oe = {
        ...Se,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Te = [.45, 0, .45],
      we = [.04, 0, .04],
      ie = [.08, 0, .08],
      Ge = [.35, 0, .35];

    function Ve(kk, ek) {
      return Math.ceil((ek * kk.life[1] + 1) * kk.count)
    }
    const Ye = Ve(Ce, 4),
      de = Ve(Xe, .5),
      ue = Ve(Se, .5),
      Ke = Ve(oe, .6);

    function Qe(kk, ek, Ck, Xk, Sk, Tk, wk) {
      kk.xs[ek] = Ck, kk.ys[ek] = Xk, kk.zs[ek] = Sk, kk.blockIds[ek] = Tk, kk.surfaceYs[ek] = wk
    }

    function Je() {
      return {
        xs: new Int32Array(ke),
        ys: new Int32Array(ke),
        zs: new Int32Array(ke),
        blockIds: new Uint16Array(ke),
        surfaceYs: new Float32Array(ke)
      }
    }
    class Pe {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = kk, this.sounds = ek, this.lava = new Uint8Array(65536), this.fluidColumn = uk(), this.embers = new Qk.e(Ce, Ye, Te), this.pops = new Qk.e(Xe, de, we), this.popSmoke = new Qk.e(Se, ue, ie), this.smoke = new Qk.e(oe, Ke, Ge), this.drips = new Mk(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = Je(), this.count = 0, this.next = Je(), this.seen = 0, this.nearLive = Je(), this.nearCount = 0, this.nearNext = Je(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Fk * Bk), this.heights = new Int32Array(Fk * Bk), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new Pk;
        for (const Ck of function(kk) {
            return ik.filter((ek => ek.family === kk)).flatMap((kk => [kk.stillId, kk.sourceId, kk.fallingId, ...kk.flowingIds]))
          }("lava")) this.lava[Ck] = 1;
        this.eye = ek ? new zk(kk, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(kk, ek) {
        this.frame++;
        const Ck = kk.particlesEnabled();
        if (!Ck && !this.sounds) return void this.reset(kk);
        const Xk = this.eye;
        Xk && (this.lavaNear || Xk.busy) && Xk.update(kk, performance.now()) && (this.lastSweepMs = -1 / 0);
        const Sk = Ck && this.drawsParticles;
        if (this.dripping && !Sk && this.drips.reset(), this.dripping = Sk, this.band < 4) this.sweepBand(kk);
        else {
          const ek = performance.now();
          if (ek - this.lastSweepMs >= 500) {
            const Ck = kk.getPositionView(this.localPlayerId);
            if (!Ck) return void this.reset(kk);
            this.lastSweepMs = ek, this.startSweep(Ck), this.sweepBand(kk)
          }
        }
        const Tk = Math.min(ek, 250) / 1e3;
        this.emit(kk, Tk, Ck), Sk && this.drips.update(kk, Tk, this.frame)
      }
      dispose(kk) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(kk)
      }
      reset(kk) {
        var ek, Ck;
        this.lights.clear(kk), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (ek = this.eye) || void 0 === ek || ek.reset(kk), null === (Ck = this.sounds) || void 0 === Ck || Ck.stop()
      }
      startSweep(kk) {
        var ek;
        this.x0 = Math.floor(kk[0]) - 8, this.y0 = Math.floor(kk[1]) - 5, this.z0 = Math.floor(kk[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = kk[0], this.ear[1] = kk[1] + tk, this.ear[2] = kk[2], this.feetY = kk[1], this.band = 0, this.lights.xd(this.x0, this.y0, this.z0, Bk, 9), this.drips.beginSweep(), null === (ek = this.sounds) || void 0 === ek || ek.beginSweep(kk, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(kk) {
        const {
          ids: ek,
          heights: Ck,
          next: Xk,
          nearNext: Sk,
          ear: Tk,
          x0: wk,
          y0: ik
        } = this, Gk = this.z0 + this.band * Fk, Vk = Math.min(Gk + Fk, this.z0 + Bk), Yk = (Vk - Gk) * Bk;
        kk.readColumnTops(wk, Gk, wk + Bk, Vk, ik, ik + 9, this.lava, ek, Ck);
        const dk = kk.drawsLoweredFluidTops();
        for (let Pk = 0; Pk < Yk; Pk++) {
          var uk;
          const Vk = ek[Pk];
          if (0 === Vk) continue;
          this.lavaSeen = !0;
          const Yk = wk + Pk % Bk,
            Kk = Ck[Pk],
            Qk = Gk + Math.floor(Pk / Bk);
          if (this.lights.add(Yk, ik, Kk, Qk), this.dripping && this.drips.consider(kk, Yk, Kk, Qk), !kk.isBlockInLoadedChunk(Yk, Kk + 1, Qk) || 0 !== kk.getBlockId(Yk, Kk + 1, Qk)) continue;
          null === (uk = this.sounds) || void 0 === uk || uk.offer(Yk, Kk, Qk, Vk), this.seen++;
          const Jk = this.seen <= ke ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            xk = Kk + 1 - (dk ? (15 & this.fluidColumn[Vk]) / 16 : 0);
          Jk < ke && Qe(Xk, Jk, Yk, Kk, Qk, Vk, xk);
          const ck = Yk + .5 - Tk[0],
            Ak = Qk + .5 - Tk[2],
            yk = Math.max(Math.abs(xk - Tk[1]), Math.abs(xk - this.feetY));
          if (ck * ck + yk * yk + Ak * Ak <= ee * ee) {
            this.nearSeen++;
            const kk = this.nearSeen <= ke ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            kk < ke && Qe(Sk, kk, Yk, Kk, Qk, Vk, xk)
          }
        }
        var Kk, Qk, Jk;
        (this.band++, 4 === this.band) && (this.lights.finish(kk), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, ke), this.next = this.live, this.live = Xk, this.nearCount = Math.min(this.nearSeen, ke), this.nearNext = this.nearLive, this.nearLive = Sk, this.drips.endSweep(), null === (Kk = this.sounds) || void 0 === Kk || Kk.endSweep(kk, Xk, this.count, null !== (Qk = null === (Jk = this.eye) || void 0 === Jk ? void 0 : Jk.isInside) && void 0 !== Qk && Qk))
      }
      emit(kk, ek, Ck) {
        const Xk = this.count;
        if (0 === Xk) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Sk;
        (this.emberBudget = xe(this.emberBudget, Xk, 3, 4, ek), this.popBudget = xe(this.popBudget, this.nearCount, 14, .5, ek), this.smokeBudget = xe(this.smokeBudget, Xk, 6, .6, ek), Ck && this.emberBudget >= 1 && this.pickCell(kk, this.live, Xk, 0) && this.embers.emit(kk, this.centre, this.frame) && this.emberBudget--, Ck && this.smokeBudget >= 1 && this.pickCell(kk, this.live, Xk, 0) && this.smoke.emit(kk, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(kk, this.nearLive, this.nearCount, .3) && (!Ck || this.pops.emit(kk, this.centre, this.frame))) && (Ck && this.popSmoke.emit(kk, this.centre, this.frame), null === (Sk = this.sounds) || void 0 === Sk || Sk.pop(kk, this.centre), this.popBudget--)
      }
      pickCell(kk, ek, Ck, Xk) {
        const Sk = Math.floor(Math.random() * Ck),
          Tk = ek.xs[Sk],
          wk = ek.ys[Sk],
          ik = ek.zs[Sk];
        if (kk.getBlockId(Tk, wk, ik) !== ek.blockIds[Sk] || 0 !== kk.getBlockId(Tk, wk + 1, ik)) return !1;
        const Gk = this.centre;
        return Gk[0] = Tk + .5 + Xk * (2 * Math.random() - 1), Gk[1] = ek.surfaceYs[Sk], Gk[2] = ik + .5 + Xk * (2 * Math.random() - 1), !0
      }
    }

    function xe(kk, ek, Ck, Xk, Sk) {
      return Math.min(kk + Math.min(ek / Ck, Xk) * Sk, 2)
    }

    function ce(kk, ek) {
      let Ck;
      const Sk = new Pe(kk, new Wk(kk, ek));
      return {
        onCreate(kk) {
          Ck = kk, (0, Xk.c)() && Sk.drawNoParticles()
        },
        onAfterRender(kk) {
          Sk.onAfterRender(Ck, kk)
        },
        onClose() {
          Sk.dispose(Ck)
        }
      }
    }
  },
  66135: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      e: () => ik,
      g: () => Sk
    });
    const Xk = 1 / .6;

    function Sk(kk, ek, Ck) {
      return {
        at: kk,
        colours: [ek, Ck],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Tk = {
      kind: "smokePuff"
    };

    function wk(kk) {
      const [
        [ek, Ck, Xk],
        [Sk, Tk, wk]
      ] = kk.colours, [ik, Gk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Vk = {
        minColor: [ek, Ck, Xk, ik],
        maxColor: [Sk, Tk, wk, Gk]
      }, Yk = [{
        timeFraction: 0,
        ...Vk
      }];
      return kk.hold && Yk.push({
        timeFraction: kk.hold,
        ...Vk
      }), Yk.push({
        timeFraction: 1,
        minColor: [ek, Ck, Xk, 0],
        maxColor: [Sk, Tk, wk, 0]
      }), Yk
    }
    class ik {
      constructor(kk, ek, Ck) {
        this.style = kk, this.capacity = ek, this.half = Ck, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, ek, Ck) {
        var Xk;
        let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ck === this.lastFrame) return !1;
        if (this.lastFrame = Ck, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Tk = null !== (Xk = this.particles) && void 0 !== Xk ? Xk : this.make(kk, ek, Ck);
        return Tk && (Tk.moveTo(ek, this.half), Tk.emit(Sk)), !0
      }
      make(kk, ek, Ck) {
        if (Ck - this.failedFrame < this.retryFrames && Ck >= this.failedFrame) return null;
        const Sk = kk.createParticles(function(kk, ek) {
          var Ck, Sk;
          return {
            texture: null !== (Ck = kk.texture) && void 0 !== Ck ? Ck : kk.soft ? Tk : "square_particle",
            capacity: ek,
            minLifeTime: kk.life[0] / Xk,
            maxLifeTime: kk.life[1] / Xk,
            minEmitPower: kk.power[0] * Xk,
            maxEmitPower: kk.power[1] * Xk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * Xk * Xk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: kk.ramp ? (Sk = kk.ramp, Sk.map((kk => {
              let {
                at: ek,
                colours: [
                  [Ck, Xk, Sk],
                  [Tk, wk, ik]
                ],
                alpha: Gk
              } = kk;
              return {
                timeFraction: ek,
                minColor: [Ck, Xk, Sk, Gk],
                maxColor: [Tk, wk, ik, Gk]
              }
            }))) : wk(kk),
            blendMode: kk.blendMode,
            shrinkFrom: kk.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ek,
          half: this.half
        });
        return Sk.isLive() ? (this.retryFrames = 0, this.particles = Sk, Sk) : (Sk.dispose(), this.failedFrame = Ck, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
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
  44904: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(946),
      Sk = Ck(116);
    const Tk = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function wk() {
      return "undefined" !== typeof window && (kk = (0, Sk.isMobile)(), ek = (0, Xk.e)(), kk && null !== ek && Tk.has(ek));
      var kk, ek
    }
  },
  66150: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      h: () => ik
    });
    var Xk = Ck(10567),
      Sk = Ck(10606),
      Tk = Ck(10614);
    const wk = Sk.m.map((kk => {
      let {
        dx: ek,
        dz: Ck
      } = kk;
      return [ek, 0, Ck]
    }));

    function ik(kk) {
      const ek = Xk.h[kk];
      return !!ek && kk !== Xk.c && !ek.model && !ek.Md && !1 !== ek.solid && !ek.Tm
    }
    class Gk {
      constructor(kk) {
        this.model = kk, this.reshapeOffsets = [...wk, [0, -1, 0]]
      }
      handles(kk) {
        const ek = Xk.h[kk];
        return (null === ek || void 0 === ek ? void 0 : ek.model) === this.model && void 0 !== ek.attachedTop
      }
      affects(kk) {
        return this.handles(kk) || ik(kk) || (0, Tk.t)(Xk.h[kk])
      }
      shape(kk, ek, Ck, wk, Gk) {
        let Vk = this.handles(kk(ek, Ck + 1, wk)) ? Sk.i : 0;
        return Sk.m.forEach(((Gk, Yk) => {
          let {
            dx: dk,
            dz: uk
          } = Gk;
          const Kk = kk(ek + dk, Ck, wk + uk);
          (this.handles(Kk) || ik(Kk) || function(kk, ek) {
            const Ck = Xk.h[kk];
            return (0, Tk.t)(Ck) && (0, Tk.o)(Ck.meta.rot) === (0 !== Sk.m[ek].dx)
          }(Kk, Yk)) && (Vk |= 1 << Yk)
        })), (0, Xk.k)((0, Sk.k)(Xk.h[Gk].meta.rootName, Vk))
      }
    }
  },
  8667: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      e: () => Xk,
      g: () => Tk,
      j: () => Gk,
      l: () => wk
    });
    const Xk = ["sine", "triangle", "square", "sawtooth"],
      Sk = 55,
      Tk = {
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
      return "string" !== typeof kk ? kk : Object.hasOwn(Tk, kk) ? Tk[kk] : null
    }

    function ik(kk, ek, Ck) {
      return Math.min(Ck, Math.max(ek, kk))
    }

    function Gk(kk) {
      const ek = ik(kk.durationMs, 10, 500),
        Ck = ik(kk.attackMs, 0, ek),
        {
          intonation: Sk
        } = kk;
      return {
        waveform: Xk.includes(kk.waveform) ? kk.waveform : "sine",
        pitchHz: ik(kk.pitchHz, 20, 4e3),
        glideSemitones: ik(kk.glideSemitones, -24, 24),
        durationMs: ek,
        attackMs: Ck,
        releaseMs: ik(kk.releaseMs, 0, ek - Ck),
        lowpassHz: null === kk.lowpassHz ? null : ik(kk.lowpassHz, 20, 2e4),
        volume: ik(kk.volume, 0, 2),
        intonation: {
          variationSemitones: ik(Sk.variationSemitones, 0, 6),
          declineSemitones: ik(Sk.declineSemitones, 0, 12),
          questionRiseSemitones: ik(Sk.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: ik(Sk.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: ik(kk.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);