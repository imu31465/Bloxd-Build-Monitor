export const id = 131;
export const ids = [131];
export const modules = {
  7836: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Sw,
      f: () => Yw
    });
    var Fw = Uw(7845),
      Dw = Uw(459);
    const uw = 120,
      jw = 260,
      pw = 1.15,
      ow = 1.2,
      Lw = 2,
      Kw = 1.08,
      tw = .8,
      ew = .95,
      Qw = 8,
      hw = "[\"')\\]\u300d\u300f\uff09]*",
      Ew = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${hw}$`),
      Zw = new RegExp(`[?\uff1f]${hw}$`),
      gw = new RegExp(`[!\uff01]${hw}$`),
      Ww = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      nw = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      sw = new RegExp(`[${nw}]`),
      aw = new RegExp(`[${nw}]|[^${nw}]+`, "g"),
      Aw = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function lw(ww) {
      let Pw = 2166136261;
      for (let Uw = 0; Uw < ww.length; Uw++) Pw ^= ww.charCodeAt(Uw), Pw = Math.imul(Pw, 16777619);
      return (Pw >>> 0) / 4294967295 * 2 - 1
    }

    function dw(ww) {
      var Pw;
      if (sw.test(ww)) return 1;
      const Uw = ww.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Fw = Uw.replace(/[^0-9]/g, "");
      if (Fw.length > 0 && !/\p{L}/u.test(Uw)) return Math.min(Fw.length, 4);
      const Dw = null !== (Pw = Uw.match(Aw)) && void 0 !== Pw ? Pw : [];
      if (0 === Dw.length) {
        var uw, jw;
        const ww = null !== (uw = null === (jw = Uw.match(/\p{L}/gu)) || void 0 === jw ? void 0 : jw.length) && void 0 !== uw ? uw : 0;
        return 0 === ww ? 0 : Math.min(Math.max(1, Math.round(ww / 2.5)), Qw)
      }
      const pw = Uw.replace(/[^\p{L}]/gu, ""),
        ow = Dw.length > 1 && "e" === Dw.at(-1) && pw.endsWith("e") && !pw.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ww.replace(/[^\p{L}]/gu, ""));
      return Math.min(Dw.length - (ow ? 1 : 0), Qw)
    }

    function Hw(ww) {
      return ww.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function qw(ww) {
      const Pw = ww.replace(/[^\p{L}]/gu, "");
      return Pw.length >= 2 && Pw === Pw.toUpperCase() && Pw !== Pw.toLowerCase()
    }

    function Mw(ww, Pw) {
      var Uw;
      const Qw = Pw && (0, Fw.i)(Pw),
        hw = null !== (Uw = null === Qw || void 0 === Qw ? void 0 : Qw.syllableMs) && void 0 !== Uw ? Uw : Fw.b,
        nw = function(ww) {
          const Pw = [];
          for (const Fw of (0, Dw.xc)(ww))
            if ("string" === typeof Fw)
              for (const ww of Fw.split(/(\s+)/)) {
                if ("" === ww) continue;
                if (/^\s+$/.test(ww)) {
                  Pw.push({
                    kind: "space",
                    text: ww
                  });
                  continue
                }
                if (!sw.test(ww)) {
                  Pw.push({
                    kind: "word",
                    text: ww,
                    delayMs: 0
                  });
                  continue
                }
                let Fw = !0;
                for (const Dw of null !== (Uw = ww.match(aw)) && void 0 !== Uw ? Uw : []) {
                  var Uw;
                  const ww = Pw.at(-1);
                  Fw || "word" !== (null === ww || void 0 === ww ? void 0 : ww.kind) || sw.test(Dw) || /[\p{L}\p{N}]/u.test(Dw) ? (Fw || Pw.push({
                    kind: "space",
                    text: "\u200b"
                  }), Pw.push({
                    kind: "word",
                    text: Dw,
                    delayMs: 0
                  }), Fw = !1) : ww.text += Dw
                }
              } else Pw.push({
                kind: "icon",
                text: Fw.icon,
                delayMs: 0
              });
          return Pw
        }(ww),
        Aw = [];
      let Mw = [];
      for (const Fw of nw) "space" !== Fw.kind && (Mw.push(Fw), Ew.test(Fw.text) && (Aw.push(Mw), Mw = []));
      Aw.push(Mw);
      const mw = [];
      let fw = 0;
      for (const Fw of Aw) {
        var Bw, zw;
        const ww = null !== (Bw = null === (zw = Fw.at(-1)) || void 0 === zw ? void 0 : zw.text) && void 0 !== Bw ? Bw : "",
          Pw = Zw.test(ww),
          Uw = gw.test(ww),
          Dw = Fw.map((ww => "word" === ww.kind ? dw(ww.text) : 1)),
          nw = Dw.findLastIndex((ww => ww > 0));
        for (const [Zw, gw] of Fw.entries()) {
          const ww = "word" === gw.kind,
            Fw = Dw[Zw];
          gw.delayMs = fw;
          for (let Dw = 0; Qw && Dw < Fw; Dw++) {
            const {
              intonation: uw
            } = Qw;
            let jw = nw > 0 ? -uw.declineSemitones * (Zw / nw) : 0;
            jw += lw(`${Hw(gw.text)}|${Dw}`) * uw.variationSemitones;
            const Ew = Math.min(1, uw.variationSemitones);
            let Ww = Qw.glideSemitones,
              sw = 1;
            Uw && (jw += uw.exclaimLiftSemitones, sw *= pw), Pw && Zw === nw && (jw += uw.questionRiseSemitones * (Fw > 1 ? .5 + .5 * Dw / (Fw - 1) : 1), Dw === Fw - 1 && (Ww = Math.abs(Ww) + uw.questionRiseSemitones / 2)), ww && qw(gw.text) && (jw += Lw * Ew, sw *= ow), Fw > 1 && 0 === Dw && (jw += tw * Ew, sw *= Kw), mw.push({
              atMs: fw + Dw * hw,
              semitones: jw,
              glideSemitones: Ww,
              durationMs: Dw < Fw - 1 ? Math.min(Qw.durationMs, hw * ew) : Qw.durationMs,
              level: sw
            })
          }
          fw += Fw * hw + (Ew.test(gw.text) ? jw : Ww.test(gw.text) ? uw : 0)
        }
      }
      return {
        pieces: nw.map((ww => "space" === ww.kind ? ww : "icon" === ww.kind ? {
          kind: "icon",
          icon: ww.text,
          delayMs: ww.delayMs
        } : {
          kind: "word",
          text: ww.text,
          delayMs: ww.delayMs
        })),
        blips: mw
      }
    }
    var mw = Uw(1527),
      fw = Uw(1577),
      Bw = Uw(2634);

    function zw(ww) {
      if ("string" === typeof ww) return ww;
      const Pw = fw.i.get().getCurrentLanguageCode();
      return (0, mw.v)(Pw, ww.translationKey, (0, mw.u)(ww.params, Bw.b.shown))
    }

    function Yw(ww) {
      const Pw = void 0 === ww.voice ? null : (0, Fw.m)(ww.voice),
        Uw = Pw && (0, Fw.i)(Pw);
      return {
        plan: Mw(zw(ww.line), Uw),
        synth: Uw
      }
    }

    function Sw(ww) {
      const Pw = [];
      let Uw = [];
      for (const [Dw, uw] of ww.entries()) {
        var Fw;
        "space" === uw.kind && (" " !== uw.text || "icon" !== (null === (Fw = ww[Dw + 1]) || void 0 === Fw ? void 0 : Fw.kind)) ? (Uw.length > 0 && Pw.push(Uw), Pw.push([uw]), Uw = []) : Uw.push(uw)
      }
      return Uw.length > 0 && Pw.push(Uw), Pw
    }
  },
  66221: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => KP
    });
    var Fw = Uw(997),
      Dw = Uw(127),
      uw = Uw(4014),
      jw = Uw(45347),
      pw = Uw(66214),
      ow = Uw(46418);
    class Lw {
      constructor() {
        this.bounds = new Int32Array(6 * ow.h), this.next = new Float64Array(4 * ow.h), this.sent = new Float64Array(4 * ow.h), this.Uy = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      zt(ww, Pw, Uw, Fw, Dw) {
        this.midX = ww + Fw / 2, this.midY = Pw + Dw / 2, this.midZ = Uw + Fw / 2;
        const uw = this.bounds;
        for (let jw = 0; jw < uw.length; jw += 6) uw[jw] = uw[jw + 1] = uw[jw + 2] = 2147483647, uw[jw + 3] = uw[jw + 4] = uw[jw + 5] = -2147483648
      }
      add(ww, Pw, Uw, Fw) {
        const Dw = (ww >= this.midX ? 1 : 0) | (Uw >= this.midY ? 2 : 0) | (Fw >= this.midZ ? 4 : 0),
          uw = this.bounds,
          jw = 6 * Dw;
        uw[jw] = Math.min(uw[jw], ww), uw[jw + 1] = Math.min(uw[jw + 1], Pw), uw[jw + 2] = Math.min(uw[jw + 2], Fw), uw[jw + 3] = Math.max(uw[jw + 3], ww), uw[jw + 4] = Math.max(uw[jw + 4], Uw), uw[jw + 5] = Math.max(uw[jw + 5], Fw)
      }
      finish(ww) {
        const Pw = this.bounds,
          Uw = this.next;
        Uw.fill(0);
        let Fw = 0;
        for (let Dw = 0; Dw < Pw.length; Dw += 6) {
          if (Pw[Dw] > Pw[Dw + 3]) continue;
          const ww = Pw[Dw + 3] + 1 - Pw[Dw],
            uw = Pw[Dw + 4] + 1 - Pw[Dw + 1],
            jw = Pw[Dw + 5] + 1 - Pw[Dw + 2],
            pw = 4 * Fw;
          Uw[pw] = Pw[Dw] + ww / 2, Uw[pw + 1] = Pw[Dw + 1] + uw / 2, Uw[pw + 2] = Pw[Dw + 2] + jw / 2, Uw[pw + 3] = Math.sqrt(ww * ww + uw * uw + jw * jw) / 2 + 8, Fw++
        }
        this.send(ww, Fw)
      }
      clear(ww) {
        this.next.fill(0), this.send(ww, 0)
      }
      send(ww, Pw) {
        const {
          next: Uw,
          sent: Fw
        } = this;
        let Dw = Pw === this.Uy;
        for (let uw = 0; Dw && uw < Uw.length; uw++) Dw = Uw[uw] === Fw[uw];
        Dw || (Fw.set(Uw), this.Uy = Pw, ww.setLavaLights(Fw, Pw))
      }
    }
    var Kw = Uw(12813),
      tw = Uw(45367);
    const ew = 16,
      Qw = Math.sqrt(16 / 24),
      hw = .05,
      Ew = {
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
        blendMode: uw.g.Add,
        soft: !1,
        hold: .95
      },
      Zw = {
        ...Ew,
        life: [Qw, Qw],
        lift: -24,
        hold: .7
      };

    function gw(ww) {
      return Math.sqrt(2 * (ww / 4 - hw) / 24)
    }

    function Ww(ww) {
      const Pw = Kw.h[ww];
      return 0 !== ww && !Pw.model && !Pw.pe && !Pw.transTex
    }
    const nw = {
        ...Ew,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      sw = [0, 0, 0];
    var aw = function(ww) {
      return ww[ww.Free = 0] = "Free", ww[ww.Hanging = 1] = "Hanging", ww[ww.Falling = 2] = "Falling", ww
    }(aw || {});

    function Aw() {
      return {
        xs: new Int32Array(ew),
        ys: new Int32Array(ew),
        zs: new Int32Array(ew),
        ceilings: new Uint16Array(ew)
      }
    }
    class lw {
      constructor(ww, Pw) {
        this.lava = ww, this.fluidColumn = Pw, this.hang = new pw.c(Ew, 4, sw), this.land = new pw.c(nw, 4, sw), this.falls = Array.from({
          length: 33
        }, ((ww, Pw) => new pw.c(function(ww) {
          if (0 === ww) return Zw;
          const Pw = gw(ww) + .05;
          return {
            ...Zw,
            life: [Pw, Pw],
            hold: .9
          }
        }(Pw), 4, sw))), this.live = Aw(), this.count = 0, this.next = Aw(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: aw.Free,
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
      consider(ww, Pw, Uw, Fw) {
        let Dw = Uw;
        for (; Dw > Uw - 2 + 1 && this.lava[ww.getBlockId(Pw, Dw - 1, Fw)];) Dw--;
        const uw = Dw - 1,
          jw = ww.getBlockId(Pw, uw, Fw);
        if (!(0, tw.f)(jw) || !this.dripsUnder(ww, Pw, uw, Fw)) return;
        this.seen++;
        const pw = this.seen <= ew ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (pw < ew) {
          const ww = this.next;
          ww.xs[pw] = Pw, ww.ys[pw] = uw, ww.zs[pw] = Fw, ww.ceilings[pw] = jw
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, ew);
        const ww = this.next;
        this.next = this.live, this.live = ww
      }
      update(ww, Pw, Uw) {
        this.active > 0 && this.step(ww, Pw, Uw), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * Pw, 1), this.budget >= 1 && this.active < 4 && this.start(ww, Uw) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const ww of this.drips) ww.phase = aw.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const ww of this.falls) ww.dispose()
      }
      dripsUnder(ww, Pw, Uw, Fw) {
        return 0 === ww.getBlockId(Pw, Uw - 1, Fw) && ww.isBlockInLoadedChunk(Pw, Uw - 1, Fw)
      }
      start(ww, Pw) {
        const Uw = Math.floor(Math.random() * this.count),
          Fw = this.live,
          Dw = Fw.xs[Uw],
          uw = Fw.ys[Uw],
          pw = Fw.zs[Uw];
        if (ww.getBlockId(Dw, uw, pw) !== Fw.ceilings[Uw] || !this.lava[ww.getBlockId(Dw, uw + 1, pw)] || !this.dripsUnder(ww, Dw, uw, pw)) return !1;
        const ow = this.drips.find((ww => ww.phase === aw.Free)),
          Lw = ow.at;
        if (Lw[0] = Dw + .5 + .35 * (2 * Math.random() - 1), Lw[1] = uw - hw, Lw[2] = pw + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(ww, Lw, Pw)) return !1;
        ow.phase = aw.Hanging, ow.timer = 2, ow.drop = 0, ow.speck = !1;
        let ew = 0;
        for (let Qw = uw - 2; Qw > uw - 1 - 8; Qw--) {
          const Pw = ww.getBlockId(Dw, Qw, pw);
          if (0 !== Pw) {
            if (Kw.h[Pw].pe) {
              const Uw = !Ww(ew) && Pw < this.fluidColumn.length && ww.drawsLoweredFluidTops() ? this.fluidColumn[Pw] & jw.e : 0;
              ow.drop = Math.ceil((16 * (uw - Qw - 1) + Uw) / 4);
              break
            }
            if (ww.isSolidToPlayerBlockId(Pw)) {
              ow.speck = (0, tw.f)(Pw), ow.drop = 4 * (uw - Qw - (ow.speck ? 1 : 0));
              break
            }
            ew = Pw
          } else ew = Pw
        }
        return this.active++, !0
      }
      step(ww, Pw, Uw) {
        for (const Fw of this.drips) {
          if (Fw.phase === aw.Free) continue;
          if (Fw.timer -= Pw, Fw.timer > 0) continue;
          if (Fw.phase === aw.Hanging) {
            this.falls[Fw.drop].emit(ww, Fw.at, Uw) && (Fw.phase = aw.Falling, Fw.timer = Fw.drop ? gw(Fw.drop) + .05 : Qw);
            continue
          }
          const Dw = this.at;
          Dw[0] = Fw.at[0], Dw[1] = Fw.at[1] + hw - Fw.drop / 4 + .03, Dw[2] = Fw.at[2], Fw.speck && !this.land.emit(ww, Dw, Uw) || (Fw.phase = aw.Free, this.active--)
        }
      }
    }
    class dw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = ww, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(ww, Pw, Uw) {
        if (ww === this.in) return !1;
        if (this.in = ww, ww) {
          const ww = Uw - this.outSinceMs;
          return this.fresh = Number.isNaN(ww) || ww >= 1e3 - this.marginMs, this.inSinceMs = Uw, !1
        }
        const Fw = Uw - this.inSinceMs;
        this.outSinceMs = Uw;
        const Dw = this.marginMs;
        return Pw && Fw >= 250 - Dw && (this.fresh || Fw >= 1500 - Dw)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class Hw {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(ww, Pw, Uw) {
        return ww ? (this.outSinceMs = -1 / 0, this.redip && Uw - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Uw), Uw - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = Uw), Uw - this.outSinceMs >= (Pw ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = Uw), !1))
      }
      lift(ww) {
        this.reset(), this.redip = !0, this.dryFromMs = ww
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class qw {
      constructor(ww, Pw) {
        this.localPlayerId = ww, this.lava = Pw, this.hold = new Hw, this.surface = new dw(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(ww, Pw) {
        const Uw = this.inLava(ww);
        if (this.surface.update(Uw, !0, Pw) && this.hold.isIn) return this.hold.lift(Pw), ww.setLavaMuffle(!1), !0;
        const Fw = !Uw && this.hold.isIn && ww.isAlive(this.localPlayerId) && this.bodyInLava(ww);
        return !!this.hold.update(Uw, Fw, Pw) && (ww.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(ww) {
        this.hold.isIn && ww.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(ww) {
        const Pw = ww.getCameraPosition(),
          Uw = Math.floor(Pw[0]),
          Fw = Math.floor(Pw[1]),
          Dw = Math.floor(Pw[2]);
        return !!(Number.isFinite(Uw) && Number.isFinite(Fw) && Number.isFinite(Dw)) && (0 !== this.lava[ww.getBlockId(Uw, Fw, Dw)] && ww.isAlive(this.localPlayerId))
      }
      bodyInLava(ww) {
        const Pw = ww.getPositionView(this.localPlayerId);
        if (!Pw) return !1;
        const Uw = Math.floor(Pw[0]),
          Fw = Math.floor(Pw[1]),
          Dw = Math.floor(Pw[2]);
        return 0 !== this.lava[ww.getBlockId(Uw, Fw, Dw)] || 0 !== this.lava[ww.getBlockId(Uw, Fw + 1, Dw)]
      }
    }
    var Mw = Uw(958),
      mw = Uw(12782),
      fw = Uw(25);
    const Bw = [.5, .75],
      zw = [.9, 1.1],
      Yw = Mw.h.FQ * Mw.h.playerEyeToHeightRatio;
    class Sw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kw;
        this.localPlayerId = ww, this.ambientLoops = Pw, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          TF: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var ww, Pw;
          null === (ww = this.loops[0]) || void 0 === ww || ww.setRelativeVolume(this.levels[0]), null === (Pw = this.loops[1]) || void 0 === Pw || Pw.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(ww, Pw, Uw) {
        vw(this.ear, ww[0], ww[1] + Yw, ww[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Pw, .001)), this.upStretch = Math.max(1, 9 / Math.max(Uw + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(ww, Pw, Uw, Fw) {
        if (!this.loopsOn) return;
        const Dw = this.earSq(ww + .5, Pw + 1, Uw + .5);
        Dw < this.nearestSq && (this.nearestSq = Dw, vw(this.nearest, ww + .5, Pw + 1, Uw + .5), vw(this.nearestCell, ww, Pw, Uw), this.nearestId = Fw)
      }
      endSweep(ww, Pw, Uw, Fw) {
        const Dw = this.nearestSq < 81;
        this.loopsOn && (Dw || Fw) ? (Dw || (vw(this.nearest, this.ear[0], this.ear[1] - Yw, this.ear[2]), this.nearestId = -1), this.loops[1] && xw(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < xw(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), Gw(this.secondCell, this.firstCell), this.secondId = this.firstId, Gw(this.second, this.placed[1])), this.place(ww, 0, this.nearest, Fw ? .6 : 0), Gw(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ww, Pw, Uw) ? this.place(ww, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(ww, Pw) {
        var Uw;
        if (xw(Pw[0], Pw[1], Pw[2], this.ear) > 36) return;
        const Fw = (0, mw.e)("lavaPop");
        Fw && (Gw(this.popAt, Pw), null === (Uw = ww.playSound(this.localPlayerId, Fw, Cw(Bw), Cw(zw), this.popSettings)) || void 0 === Uw || Uw.setPannerAttr(iw))
      }
      loopAt(ww) {
        return this.loops[ww] ? this.placed[ww] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (fw.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (fw.l.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(ww, Pw, Uw) {
        let {
          xs: Fw,
          ys: Dw,
          zs: uw,
          blockIds: jw
        } = Pw, pw = -1, ow = 81;
        for (let Ew = 0; Ew < Uw; Ew++) {
          const ww = Fw[Ew] + .5,
            Pw = Dw[Ew] + 1,
            Uw = uw[Ew] + .5;
          if (xw(ww, Pw, Uw, this.nearest) < 25) continue;
          const jw = this.earSq(ww, Pw, Uw);
          jw < ow && (ow = jw, pw = Ew)
        }
        const [Lw, Kw, tw] = this.secondCell, [ew, Qw, hw] = this.second;
        return !!(this.loops[1] && ww.getBlockId(Lw, Kw, tw) === this.secondId && 0 === ww.getBlockId(Lw, Kw + 1, tw) && xw(ew, Qw, hw, this.nearest) >= 25 && Math.sqrt(this.earSq(ew, Qw, hw)) < Math.min(9, Math.sqrt(ow) + 2)) || !(pw < 0) && (vw(this.secondCell, Fw[pw], Dw[pw], uw[pw]), this.secondId = jw[pw], vw(this.second, Fw[pw] + .5, Dw[pw] + 1, uw[pw] + .5), !0)
      }
      place(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Dw = Math.sqrt(this.earSq(Uw[0], Uw[1], Uw[2])),
          uw = Math.max(0, Math.min(1, (9 - Dw) / 5)),
          jw = Math.sqrt(xw(Uw[0], Uw[1] + Yw, Uw[2], this.ear)),
          pw = Math.max(Fw, .6 * uw * Math.min(1, 4 / jw));
        Gw(this.placed[Pw], Uw);
        const ow = this.loops[Pw];
        ow ? Math.abs(pw - this.levels[Pw]) > .002 && (this.levels[Pw] = pw, ow.setRelativeVolume(pw)) : (this.levels[Pw] = pw, this.loops[Pw] = ww.playSound(this.localPlayerId, "lavaNear", pw, 1, void 0, !0), this.volumeWatch ??= fw.l.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= fw.l.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(ww, Pw, Uw) {
        const Fw = Pw - this.ear[1];
        return (ww - this.ear[0]) ** 2 + (Fw * (Fw > 0 ? this.upStretch : this.downStretch)) ** 2 + (Uw - this.ear[2]) ** 2
      }
      stopLoop(ww) {
        var Pw;
        null === (Pw = this.loops[ww]) || void 0 === Pw || Pw.stop(), this.loops[ww] = null
      }
    }
    const iw = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function kw() {
      return !0
    }

    function xw(ww, Pw, Uw, Fw) {
      return (ww - Fw[0]) ** 2 + (Pw - Fw[1]) ** 2 + (Uw - Fw[2]) ** 2
    }

    function Gw(ww, Pw) {
      ww[0] = Pw[0], ww[1] = Pw[1], ww[2] = Pw[2]
    }

    function vw(ww, Pw, Uw, Fw) {
      ww[0] = Pw, ww[1] = Uw, ww[2] = Fw
    }

    function Cw(ww) {
      let [Pw, Uw] = ww;
      return Pw + Math.random() * (Uw - Pw)
    }
    const yw = 17,
      Rw = Math.ceil(4.25),
      Ow = 64,
      Tw = 6 - .3 * Math.SQRT2,
      Jw = {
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
        blendMode: uw.g.Add,
        soft: !1
      },
      Vw = {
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
        blendMode: uw.g.Add,
        soft: !1
      },
      rw = {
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
        blendMode: uw.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Iw = {
        ...rw,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Xw = [.45, 0, .45],
      Nw = [.04, 0, .04],
      bw = [.08, 0, .08],
      wP = [.35, 0, .35];

    function PP(ww, Pw) {
      return Math.ceil((Pw * ww.life[1] + 1) * ww.count)
    }
    const UP = PP(Jw, 4),
      FP = PP(Vw, .5),
      DP = PP(rw, .5),
      uP = PP(Iw, .6);

    function jP(ww, Pw, Uw, Fw, Dw, uw, jw) {
      ww.xs[Pw] = Uw, ww.ys[Pw] = Fw, ww.zs[Pw] = Dw, ww.blockIds[Pw] = uw, ww.surfaceYs[Pw] = jw
    }

    function pP() {
      return {
        xs: new Int32Array(Ow),
        ys: new Int32Array(Ow),
        zs: new Int32Array(Ow),
        blockIds: new Uint16Array(Ow),
        surfaceYs: new Float32Array(Ow)
      }
    }
    class oP {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ww, this.sounds = Pw, this.lava = new Uint8Array(65536), this.fluidColumn = (0, jw.r)(), this.embers = new pw.c(Jw, UP, Xw), this.pops = new pw.c(Vw, FP, Nw), this.popSmoke = new pw.c(rw, DP, bw), this.smoke = new pw.c(Iw, uP, wP), this.drips = new lw(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = pP(), this.count = 0, this.next = pP(), this.seen = 0, this.nearLive = pP(), this.nearCount = 0, this.nearNext = pP(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Rw * yw), this.heights = new Int32Array(Rw * yw), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new Lw;
        for (const Uw of (0, jw.i)("lava")) this.lava[Uw] = 1;
        this.eye = Pw ? new qw(ww, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(ww, Pw) {
        this.frame++;
        const Uw = ww.particlesEnabled();
        if (!Uw && !this.sounds) return void this.reset(ww);
        const Fw = this.eye;
        Fw && (this.lavaNear || Fw.busy) && Fw.update(ww, performance.now()) && (this.lastSweepMs = -1 / 0);
        const Dw = Uw && this.drawsParticles;
        if (this.dripping && !Dw && this.drips.reset(), this.dripping = Dw, this.band < 4) this.sweepBand(ww);
        else {
          const Pw = performance.now();
          if (Pw - this.lastSweepMs >= 500) {
            const Uw = ww.getPositionView(this.localPlayerId);
            if (!Uw) return void this.reset(ww);
            this.lastSweepMs = Pw, this.startSweep(Uw), this.sweepBand(ww)
          }
        }
        const uw = Math.min(Pw, 250) / 1e3;
        this.emit(ww, uw, Uw), Dw && this.drips.update(ww, uw, this.frame)
      }
      dispose(ww) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(ww)
      }
      reset(ww) {
        var Pw, Uw;
        this.lights.clear(ww), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (Pw = this.eye) || void 0 === Pw || Pw.reset(ww), null === (Uw = this.sounds) || void 0 === Uw || Uw.stop()
      }
      startSweep(ww) {
        var Pw;
        this.x0 = Math.floor(ww[0]) - 8, this.y0 = Math.floor(ww[1]) - 5, this.z0 = Math.floor(ww[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = ww[0], this.ear[1] = ww[1] + Yw, this.ear[2] = ww[2], this.feetY = ww[1], this.band = 0, this.lights.zt(this.x0, this.y0, this.z0, yw, 9), this.drips.beginSweep(), null === (Pw = this.sounds) || void 0 === Pw || Pw.beginSweep(ww, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(ww) {
        const {
          ids: Pw,
          heights: Uw,
          next: Fw,
          nearNext: Dw,
          ear: uw,
          x0: pw,
          y0: ow
        } = this, Lw = this.z0 + this.band * Rw, Kw = Math.min(Lw + Rw, this.z0 + yw), tw = (Kw - Lw) * yw;
        ww.readColumnTops(pw, Lw, pw + yw, Kw, ow, ow + 9, this.lava, Pw, Uw);
        const ew = ww.drawsLoweredFluidTops();
        for (let gw = 0; gw < tw; gw++) {
          var Qw;
          const Kw = Pw[gw];
          if (0 === Kw) continue;
          this.lavaSeen = !0;
          const tw = pw + gw % yw,
            hw = Uw[gw],
            Ew = Lw + Math.floor(gw / yw);
          if (this.lights.add(tw, ow, hw, Ew), this.dripping && this.drips.consider(ww, tw, hw, Ew), !ww.isBlockInLoadedChunk(tw, hw + 1, Ew) || 0 !== ww.getBlockId(tw, hw + 1, Ew)) continue;
          null === (Qw = this.sounds) || void 0 === Qw || Qw.offer(tw, hw, Ew, Kw), this.seen++;
          const Zw = this.seen <= Ow ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Ww = hw + 1 - (ew ? (this.fluidColumn[Kw] & jw.e) / 16 : 0);
          Zw < Ow && jP(Fw, Zw, tw, hw, Ew, Kw, Ww);
          const nw = tw + .5 - uw[0],
            sw = Ew + .5 - uw[2],
            aw = Math.max(Math.abs(Ww - uw[1]), Math.abs(Ww - this.feetY));
          if (nw * nw + aw * aw + sw * sw <= Tw * Tw) {
            this.nearSeen++;
            const ww = this.nearSeen <= Ow ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ww < Ow && jP(Dw, ww, tw, hw, Ew, Kw, Ww)
          }
        }
        var hw, Ew, Zw;
        (this.band++, 4 === this.band) && (this.lights.finish(ww), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, Ow), this.next = this.live, this.live = Fw, this.nearCount = Math.min(this.nearSeen, Ow), this.nearNext = this.nearLive, this.nearLive = Dw, this.drips.endSweep(), null === (hw = this.sounds) || void 0 === hw || hw.endSweep(ww, Fw, this.count, null !== (Ew = null === (Zw = this.eye) || void 0 === Zw ? void 0 : Zw.isInside) && void 0 !== Ew && Ew))
      }
      emit(ww, Pw, Uw) {
        const Fw = this.count;
        if (0 === Fw) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Dw;
        (this.emberBudget = LP(this.emberBudget, Fw, 3, 4, Pw), this.popBudget = LP(this.popBudget, this.nearCount, 14, .5, Pw), this.smokeBudget = LP(this.smokeBudget, Fw, 6, .6, Pw), Uw && this.emberBudget >= 1 && this.pickCell(ww, this.live, Fw, 0) && this.embers.emit(ww, this.centre, this.frame) && this.emberBudget--, Uw && this.smokeBudget >= 1 && this.pickCell(ww, this.live, Fw, 0) && this.smoke.emit(ww, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ww, this.nearLive, this.nearCount, .3) && (!Uw || this.pops.emit(ww, this.centre, this.frame))) && (Uw && this.popSmoke.emit(ww, this.centre, this.frame), null === (Dw = this.sounds) || void 0 === Dw || Dw.pop(ww, this.centre), this.popBudget--)
      }
      pickCell(ww, Pw, Uw, Fw) {
        const Dw = Math.floor(Math.random() * Uw),
          uw = Pw.xs[Dw],
          jw = Pw.ys[Dw],
          pw = Pw.zs[Dw];
        if (ww.getBlockId(uw, jw, pw) !== Pw.blockIds[Dw] || 0 !== ww.getBlockId(uw, jw + 1, pw)) return !1;
        const ow = this.centre;
        return ow[0] = uw + .5 + Fw * (2 * Math.random() - 1), ow[1] = Pw.surfaceYs[Dw], ow[2] = pw + .5 + Fw * (2 * Math.random() - 1), !0
      }
    }

    function LP(ww, Pw, Uw, Fw, Dw) {
      return Math.min(ww + Math.min(Pw / Uw, Fw) * Dw, 2)
    }

    function KP(ww, Pw) {
      let Uw;
      const uw = new oP(ww, new Sw(ww, Pw));
      return {
        onCreate(ww) {
          Uw = ww,
            function() {
              return "undefined" !== typeof window && (ww = (0, Dw.isMobile)(), Pw = (0, Fw.b)(), ww && null !== Pw && tP.has(Pw));
              var ww, Pw
            }() && uw.drawNoParticles()
        },
        onAfterRender(ww) {
          uw.onAfterRender(Uw, ww)
        },
        onClose() {
          uw.dispose(Uw)
        }
      }
    }
    const tP = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  66214: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      c: () => uw
    });
    const Fw = 1 / .6,
      Dw = {
        kind: "smokePuff"
      };
    class uw {
      constructor(ww, Pw, Uw) {
        this.style = ww, this.capacity = Pw, this.half = Uw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ww, Pw, Uw) {
        var Fw;
        let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Uw === this.lastFrame) return !1;
        if (this.lastFrame = Uw, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const uw = null !== (Fw = this.particles) && void 0 !== Fw ? Fw : this.make(ww, Pw, Uw);
        return uw && (uw.moveTo(Pw, this.half), uw.emit(Dw)), !0
      }
      make(ww, Pw, Uw) {
        if (Uw - this.failedFrame < this.retryFrames && Uw >= this.failedFrame) return null;
        const uw = ww.createParticles(function(ww, Pw) {
          var Uw;
          const [
            [uw, jw, pw],
            [ow, Lw, Kw]
          ] = ww.colours, [tw, ew] = "number" === typeof ww.alpha ? [ww.alpha, ww.alpha] : ww.alpha, Qw = {
            minColor: [uw, jw, pw, tw],
            maxColor: [ow, Lw, Kw, ew]
          }, hw = [{
            timeFraction: 0,
            ...Qw
          }];
          return ww.hold && hw.push({
            timeFraction: ww.hold,
            ...Qw
          }), hw.push({
            timeFraction: 1,
            minColor: [uw, jw, pw, 0],
            maxColor: [ow, Lw, Kw, 0]
          }), {
            texture: null !== (Uw = ww.texture) && void 0 !== Uw ? Uw : ww.soft ? Dw : "square_particle",
            capacity: Pw,
            minLifeTime: ww.life[0] / Fw,
            maxLifeTime: ww.life[1] / Fw,
            minEmitPower: ww.power[0] * Fw,
            maxEmitPower: ww.power[1] * Fw,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            emitRate: 0,
            gravity: [0, ww.lift * Fw * Fw, 0],
            dir1: [-ww.spread, 1, -ww.spread],
            dir2: [ww.spread, 1, ww.spread],
            colorGradients: hw,
            blendMode: ww.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pw,
          half: this.half
        });
        return uw.isLive() ? (this.retryFrames = 0, this.particles = uw, uw) : (uw.dispose(), this.failedFrame = Uw, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  7845: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      d: () => Fw,
      h: () => uw,
      i: () => ow,
      m: () => jw
    });
    const Fw = ["sine", "triangle", "square", "sawtooth"],
      Dw = 55,
      uw = {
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

    function jw(ww) {
      return "string" !== typeof ww ? ww : Object.hasOwn(uw, ww) ? uw[ww] : null
    }

    function pw(ww, Pw, Uw) {
      return Math.min(Uw, Math.max(Pw, ww))
    }

    function ow(ww) {
      const Pw = pw(ww.durationMs, 10, 500),
        Uw = pw(ww.attackMs, 0, Pw),
        {
          intonation: Dw
        } = ww;
      return {
        waveform: Fw.includes(ww.waveform) ? ww.waveform : "sine",
        pitchHz: pw(ww.pitchHz, 20, 4e3),
        glideSemitones: pw(ww.glideSemitones, -24, 24),
        durationMs: Pw,
        attackMs: Uw,
        releaseMs: pw(ww.releaseMs, 0, Pw - Uw),
        lowpassHz: null === ww.lowpassHz ? null : pw(ww.lowpassHz, 20, 2e4),
        volume: pw(ww.volume, 0, 2),
        intonation: {
          variationSemitones: pw(Dw.variationSemitones, 0, 6),
          declineSemitones: pw(Dw.declineSemitones, 0, 12),
          questionRiseSemitones: pw(Dw.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: pw(Dw.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: pw(ww.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);