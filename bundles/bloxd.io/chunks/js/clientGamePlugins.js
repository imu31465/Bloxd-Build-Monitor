export const id = 35;
export const ids = [35];
export const modules = {
  41526: (rr, Lr, tr) => {
    function pr(rr) {
      return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
    }

    function sr(rr) {
      const Lr = rr.particles;
      return {
        opts: {
          texture: Lr.texture,
          Ky: Lr.Ky,
          minLifeTime: Lr.minLifeTime,
          maxLifeTime: Lr.maxLifeTime,
          minSize: Lr.minSize,
          maxSize: Lr.maxSize,
          minEmitPower: Lr.minEmitPower,
          maxEmitPower: Lr.maxEmitPower,
          emitRate: Lr.emitRate,
          gravity: pr(Lr.gravity),
          dir1: pr(Lr.dir1),
          dir2: pr(Lr.dir2),
          colorGradients: Lr.colorGradients,
          blendMode: Lr.blendMode
        },
        half: [Lr.width / 2, Lr.height / 2, Lr.depth / 2]
      }
    }
    tr.d(Lr, {
      d: () => sr
    })
  },
  41520: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      i: () => pr
    });
    const pr = 130,
      sr = {
        hat: {
          hat_0_0: 141,
          hat_0_1: 141,
          hat_0_2: 141,
          hat_0_3: 141,
          hat_0_4: 141,
          hat_0_5: 141,
          hat_0_6: 141,
          hat_13_0: 148,
          hat_13_1: 148,
          hat_13_2: 148,
          hat_13_3: 148,
          hat_13_4: 148,
          hat_13_5: 148,
          hat_13_6: 148,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 137,
          hat_15_1: 137,
          hat_15_2: 137,
          hat_15_3: 137,
          hat_15_4: 137,
          hat_15_5: 137,
          hat_15_6: 137,
          hat_16_0: 138,
          hat_16_1: 138,
          hat_16_2: 138,
          hat_16_3: 138,
          hat_16_4: 138,
          hat_16_5: 138,
          hat_17_0: 164,
          hat_17_1: 164,
          hat_17_2: 164,
          hat_17_3: 164,
          hat_17_4: 164,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
          hat_19_0: 150,
          hat_19_1: 150,
          hat_19_2: 150,
          hat_19_3: 150,
          hat_19_4: 150,
          hat_1_0: 133,
          hat_1_1: 133,
          hat_1_2: 133,
          hat_1_3: 133,
          hat_1_4: 133,
          hat_1_5: 133,
          hat_1_6: 133,
          hat_20_0: 131,
          hat_20_1: 131,
          hat_20_2: 131,
          hat_20_3: 131,
          hat_20_4: 131,
          hat_20_5: 131,
          hat_22_0: 139,
          hat_22_1: 139,
          hat_22_2: 139,
          hat_22_3: 139,
          hat_22_4: 139,
          hat_22_5: 139,
          hat_22_6: 139,
          hat_22_7: 139,
          hat_23_0: 160,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 147,
          hat_27_0: 199,
          hat_27_1: 199,
          hat_27_2: 199,
          hat_27_3: 199,
          hat_27_4: 199,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 161,
          hat_29_1: 161,
          hat_29_2: 161,
          hat_29_3: 161,
          hat_2_0: 134,
          hat_2_1: 134,
          hat_2_2: 134,
          hat_2_3: 134,
          hat_2_4: 134,
          hat_2_5: 134,
          hat_2_6: 134,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 142,
          hat_32: 154,
          hat_33: 154,
          hat_34: 153,
          hat_35: 151,
          hat_36: 170,
          hat_37: 151
        },
        head: {
          head_10_0: 139,
          head_10_1: 139,
          head_10_2: 139,
          head_10_3: 139,
          head_10_4: 139,
          head_10_5: 139,
          head_10_6: 139,
          head_11_0: 156,
          head_11_1: 156,
          head_11_2: 156,
          head_11_3: 156,
          head_11_4: 156,
          head_11_5: 156,
          head_11_6: 156,
          head_14_0: 141,
          head_14_1: 141,
          head_14_2: 141,
          head_14_3: 141,
          head_14_4: 141,
          head_14_5: 141,
          head_15_0: 137,
          head_15_1: 137,
          head_15_2: 137,
          head_15_3: 137,
          head_15_4: 137,
          head_15_5: 137,
          head_21_0: 131,
          head_21_1: 131,
          head_21_2: 131,
          head_21_3: 131,
          head_21_4: 131
        },
        back: {
          back_11: 135
        }
      }
  },
  41480: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      f: () => Sr,
      h: () => kr,
      j: () => Cr
    });
    var pr = tr(205);
    const sr = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Kr = "PetRoot";
    let Cr = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      br = sr;
    new Map, new Map;

    function kr(rr) {
      var Lr;
      return null !== (Lr = (0, pr.c)(Cr, rr)) && void 0 !== Lr ? Lr : null
    }

    function Sr(rr) {
      var Lr;
      return null !== (Lr = (0, pr.c)(br, rr)) && void 0 !== Lr ? Lr : null
    }
  },
  41516: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      g: () => Sr,
      k: () => kr,
      o: () => Nr
    });
    var pr = tr(205),
      sr = tr(3299),
      Kr = tr(41520);
    const Cr = ["hat", "head"];
    class br {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.De = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(rr) {
        var Lr;
        const {
          feet: tr,
          heading: pr,
          tuning: sr
        } = rr, Kr = Math.min(Math.max(rr.dt, 0), .1), {
          pose: Cr,
          De: br,
          target: Sr
        } = this;
        if (this.started && Kr > 0) {
          const rr = Math.hypot(tr[0] - this.lastFeet[0], tr[1] - this.lastFeet[1], tr[2] - this.lastFeet[2]);
          this.speed += (rr / Kr - this.speed) * Math.min(Kr / .15, 1)
        }
        this.lastFeet[0] = tr[0], this.lastFeet[1] = tr[1], this.lastFeet[2] = tr[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Kr;
        const Rr = this.stillS >= .6 ? "perched" : "flying";
        "flying" === Rr && "perched" === Cr.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Kr, Cr.mode = Rr;
        const yr = Math.sin(pr),
          qr = Math.cos(pr);
        "perched" === Rr ? (Nr(Sr, tr, sr.perchOffset, yr, qr), Sr[1] += rr.headTopY - tr[1]) : (Nr(Sr, tr, sr.followOffset, yr, qr), Sr[1] += kr(sr, rr.timeS));
        const {
          pos: Br
        } = Cr, ar = Math.hypot(Sr[0] - Br[0], Sr[1] - Br[1], Sr[2] - Br[2]);
        if (!this.started || ar > 8 || "perched" === Rr && (this.perchLocked || ar < .05)) this.perchLocked = this.started && "perched" === Rr, Br[0] = Sr[0], Br[1] = Sr[1], Br[2] = Sr[2], br[0] = br[1] = br[2] = 0;
        else {
          const rr = sr.followStiffness;
          for (let Lr = 0; Lr < 3; Lr++) br[Lr] += (rr * rr * (Sr[Lr] - Br[Lr]) - 2 * rr * br[Lr]) * Kr, Br[Lr] += br[Lr] * Kr
        }
        const er = pr + sr.yawOffset;
        var Zr;
        return this.started ? Cr.yaw += ((Zr = er - Cr.yaw) - 2 * Math.PI * Math.round(Zr / (2 * Math.PI))) * Math.min(8 * Kr, 1) : Cr.yaw = er, this.started = !0, Cr.seated = "perched" === Rr && this.perchLocked, Cr.clip = null === (Lr = sr.clips) || void 0 === Lr ? void 0 : Lr[this.tC(Rr)], Cr
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      tC(rr) {
        return "perched" === rr ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function kr(rr, Lr) {
      return rr.bobAmplitude * Math.sin(2 * Math.PI * rr.bobHz * Lr)
    }

    function Sr(rr, Lr) {
      let tr = Kr.i;
      for (const br of Cr) {
        const Cr = rr[br];
        if (void 0 === Cr) continue;
        const kr = (0, pr.c)(Kr.e[br], Cr);
        void 0 !== kr && kr > tr && !Rr((0, pr.c)(sr.e[br], Cr), Lr) && (tr = kr)
      }
      return (tr - Kr.i) / 64
    }

    function Rr(rr, Lr) {
      var tr;
      const pr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== tr ? tr : [];
      return pr.length > 0 && pr.every((rr => {
        var tr, pr;
        return null !== (tr = null === (pr = rr.hideOnArmourPartsEquip) || void 0 === pr ? void 0 : pr.some(Lr)) && void 0 !== tr && tr
      }))
    }

    function Nr(rr, Lr, tr, pr, sr) {
      const [Kr, Cr, br] = tr;
      rr[0] = Lr[0] + Kr * sr + br * pr, rr[1] = Lr[1] + Cr, rr[2] = Lr[2] - Kr * pr + br * sr
    }
  },
  6116: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Dr,
      g: () => nr
    });
    var pr = tr(6122),
      sr = tr(375);
    const Kr = 120,
      Cr = 260,
      br = 1.15,
      kr = 1.2,
      Sr = 2,
      Rr = 1.08,
      Nr = .8,
      yr = .95,
      qr = 8,
      Br = "[\"')\\]\u300d\u300f\uff09]*",
      ar = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Br}$`),
      er = new RegExp(`[?\uff1f]${Br}$`),
      Zr = new RegExp(`[!\uff01]${Br}$`),
      vr = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      wr = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      xr = new RegExp(`[${wr}]`),
      jr = new RegExp(`[${wr}]|[^${wr}]+`, "g"),
      gr = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function cr(rr) {
      let Lr = 2166136261;
      for (let tr = 0; tr < rr.length; tr++) Lr ^= rr.charCodeAt(tr), Lr = Math.imul(Lr, 16777619);
      return (Lr >>> 0) / 4294967295 * 2 - 1
    }

    function lr(rr) {
      var Lr;
      if (xr.test(rr)) return 1;
      const tr = rr.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        pr = tr.replace(/[^0-9]/g, "");
      if (pr.length > 0 && !/\p{L}/u.test(tr)) return Math.min(pr.length, 4);
      const sr = null !== (Lr = tr.match(gr)) && void 0 !== Lr ? Lr : [];
      if (0 === sr.length) {
        var Kr, Cr;
        const rr = null !== (Kr = null === (Cr = tr.match(/\p{L}/gu)) || void 0 === Cr ? void 0 : Cr.length) && void 0 !== Kr ? Kr : 0;
        return 0 === rr ? 0 : Math.min(Math.max(1, Math.round(rr / 2.5)), qr)
      }
      const br = tr.replace(/[^\p{L}]/gu, ""),
        kr = sr.length > 1 && "e" === sr.at(-1) && br.endsWith("e") && !br.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(rr.replace(/[^\p{L}]/gu, ""));
      return Math.min(sr.length - (kr ? 1 : 0), qr)
    }

    function fr(rr) {
      return rr.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ur(rr) {
      const Lr = rr.replace(/[^\p{L}]/gu, "");
      return Lr.length >= 2 && Lr === Lr.toUpperCase() && Lr !== Lr.toLowerCase()
    }

    function Hr(rr, Lr) {
      var tr;
      const qr = Lr && (0, pr.k)(Lr),
        Br = null !== (tr = null === qr || void 0 === qr ? void 0 : qr.syllableMs) && void 0 !== tr ? tr : pr.b,
        wr = function(rr) {
          const Lr = [];
          for (const pr of (0, sr._b)(rr))
            if ("string" === typeof pr)
              for (const rr of pr.split(/(\s+)/)) {
                if ("" === rr) continue;
                if (/^\s+$/.test(rr)) {
                  Lr.push({
                    kind: "space",
                    text: rr
                  });
                  continue
                }
                if (!xr.test(rr)) {
                  Lr.push({
                    kind: "word",
                    text: rr,
                    delayMs: 0
                  });
                  continue
                }
                let pr = !0;
                for (const sr of null !== (tr = rr.match(jr)) && void 0 !== tr ? tr : []) {
                  var tr;
                  const rr = Lr.at(-1);
                  pr || "word" !== (null === rr || void 0 === rr ? void 0 : rr.kind) || xr.test(sr) || /[\p{L}\p{N}]/u.test(sr) ? (pr || Lr.push({
                    kind: "space",
                    text: "\u200b"
                  }), Lr.push({
                    kind: "word",
                    text: sr,
                    delayMs: 0
                  }), pr = !1) : rr.text += sr
                }
              } else Lr.push({
                kind: "icon",
                text: pr.icon,
                delayMs: 0
              });
          return Lr
        }(rr),
        gr = [];
      let Hr = [];
      for (const pr of wr) "space" !== pr.kind && (Hr.push(pr), ar.test(pr.text) && (gr.push(Hr), Hr = []));
      gr.push(Hr);
      const Er = [];
      let Yr = 0;
      for (const pr of gr) {
        var Fr, ir;
        const rr = null !== (Fr = null === (ir = pr.at(-1)) || void 0 === ir ? void 0 : ir.text) && void 0 !== Fr ? Fr : "",
          Lr = er.test(rr),
          tr = Zr.test(rr),
          sr = pr.map((rr => "word" === rr.kind ? lr(rr.text) : 1)),
          wr = sr.findLastIndex((rr => rr > 0));
        for (const [er, Zr] of pr.entries()) {
          const rr = "word" === Zr.kind,
            pr = sr[er];
          Zr.delayMs = Yr;
          for (let sr = 0; qr && sr < pr; sr++) {
            const {
              intonation: Kr
            } = qr;
            let Cr = wr > 0 ? -Kr.declineSemitones * (er / wr) : 0;
            Cr += cr(`${fr(Zr.text)}|${sr}`) * Kr.variationSemitones;
            const ar = Math.min(1, Kr.variationSemitones);
            let vr = qr.glideSemitones,
              xr = 1;
            tr && (Cr += Kr.exclaimLiftSemitones, xr *= br), Lr && er === wr && (Cr += Kr.questionRiseSemitones * (pr > 1 ? .5 + .5 * sr / (pr - 1) : 1), sr === pr - 1 && (vr = Math.abs(vr) + Kr.questionRiseSemitones / 2)), rr && ur(Zr.text) && (Cr += Sr * ar, xr *= kr), pr > 1 && 0 === sr && (Cr += Nr * ar, xr *= Rr), Er.push({
              atMs: Yr + sr * Br,
              semitones: Cr,
              glideSemitones: vr,
              durationMs: sr < pr - 1 ? Math.min(qr.durationMs, Br * yr) : qr.durationMs,
              level: xr
            })
          }
          Yr += pr * Br + (ar.test(Zr.text) ? Cr : vr.test(Zr.text) ? Kr : 0)
        }
      }
      return {
        pieces: wr.map((rr => "space" === rr.kind ? rr : "icon" === rr.kind ? {
          kind: "icon",
          icon: rr.text,
          delayMs: rr.delayMs
        } : {
          kind: "word",
          text: rr.text,
          delayMs: rr.delayMs
        })),
        blips: Er
      }
    }
    var Er = tr(1317),
      Yr = tr(1389),
      Fr = tr(2246);

    function ir(rr) {
      if ("string" === typeof rr) return rr;
      const Lr = Yr.d.get().getCurrentLanguageCode();
      return (0, Er.q)(Lr, rr.translationKey, (0, Er.n)(rr.params, Fr.e.shown))
    }

    function nr(rr) {
      const Lr = void 0 === rr.voice ? null : (0, pr.o)(rr.voice),
        tr = Lr && (0, pr.k)(Lr);
      return {
        plan: Hr(ir(rr.line), tr),
        synth: tr
      }
    }

    function Dr(rr) {
      const Lr = [];
      let tr = [];
      for (const [sr, Kr] of rr.entries()) {
        var pr;
        "space" === Kr.kind && (" " !== Kr.text || "icon" !== (null === (pr = rr[sr + 1]) || void 0 === pr ? void 0 : pr.kind)) ? (tr.length > 0 && Lr.push(tr), Lr.push([Kr]), tr = []) : tr.push(Kr)
      }
      return tr.length > 0 && Lr.push(tr), Lr
    }
  },
  6131: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr,
      i: () => Nr
    });
    var pr = tr(6136),
      sr = tr(26);
    const Kr = .25,
      Cr = .85,
      br = .02,
      kr = .01;

    function Sr(rr, Lr, tr, pr, sr, Kr, br) {
      const {
        waveform: kr,
        pitchHz: Sr,
        attackMs: Rr,
        releaseMs: Nr,
        lowpassHz: yr
      } = tr, qr = sr + pr.durationMs / 1e3, Br = Sr * 2 ** (pr.semitones / 12), ar = rr.createOscillator();
      ar.type = kr, ar.frequency.setValueAtTime(Br, sr), ar.frequency.exponentialRampToValueAtTime(Br * 2 ** (pr.glideSemitones / 12), qr);
      const er = sr + Math.min(Rr, pr.durationMs) / 1e3,
        Zr = rr.createGain();
      Zr.gain.setValueAtTime(0, sr), Zr.gain.linearRampToValueAtTime(Kr, er), Zr.gain.linearRampToValueAtTime(Kr * Cr, Math.max(er, qr - Nr / 1e3)), Zr.gain.linearRampToValueAtTime(0, qr);
      const vr = [ar];
      if (null !== yr) {
        const Lr = rr.createBiquadFilter();
        Lr.type = "lowpass", Lr.frequency.value = yr, vr.push(Lr)
      }
      vr.push(Zr, Lr);
      for (let Cr = 1; Cr < vr.length; Cr++) vr[Cr - 1].connect(vr[Cr]);
      return ar.onended = () => {
        for (const rr of vr.slice(0, -1)) rr.disconnect();
        br()
      }, ar.start(sr), ar.stop(qr), ar
    }

    function Rr(rr, Lr, tr, pr, sr, Cr) {
      if (0 === pr.length) return Cr(), () => {};
      const Rr = Kr * tr.volume * sr,
        Nr = rr.createGain();
      Nr.connect(Lr);
      const yr = rr.currentTime + br,
        qr = new Set;
      for (const Kr of pr) {
        const Lr = Sr(rr, Nr, tr, Kr, yr + Kr.atMs / 1e3, Rr * Kr.level, (() => {
          qr.delete(Lr), 0 === qr.size && (Nr.disconnect(), Cr())
        }));
        qr.add(Lr)
      }
      return () => {
        const Lr = rr.currentTime;
        Nr.gain.setTargetAtTime(0, Lr, kr);
        for (const rr of qr) try {
          rr.stop(Lr + 5 * kr)
        } catch {}
      }
    }

    function Nr(rr, Lr) {
      var tr;
      const Kr = pr.Howler.ctx,
        Cr = pr.Howler.masterGain;
      if (!Kr || !Cr || !sr.d.get("soundOnFromAd")) return () => {};
      const br = pr.Howler;
      return null === (tr = br._autoResume) || void 0 === tr || tr.call(br), Rr(Kr, Cr, rr, Lr, sr.d.get("soundVolume"), (() => {
        var rr;
        null === (rr = br._autoSuspend) || void 0 === rr || rr.call(br)
      }))
    }
  },
  41500: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      closeClientGame: () => NL,
      createDefaultClientPlugins: () => RL
    });
    var pr = tr(388);

    function sr() {
      let rr;
      return {
        onCreate(Lr) {
          rr = Lr
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Lr, tr, sr, Kr, Cr, br) {
          var kr, Sr;
          if ("Iron Chest" !== rr.getMetaInfo(Cr).rootName) return;
          if (!rr.hasEffect(Lr, "Thief")) return;
          const Rr = rr.getBlockData(tr, sr, Kr);
          return rr.getPlayerDbId(Lr) !== (null === Rr || void 0 === Rr || null === (kr = Rr.persisted) || void 0 === kr || null === (Sr = kr.shared) || void 0 === Sr ? void 0 : Sr.ownerDbId) ? (rr.sendMessage(Lr, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: pr.P.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Kr = tr(3190),
      Cr = tr(1378);
    const br = 8.4,
      kr = 1e-4,
      Sr = .15,
      Rr = .04,
      Nr = [.12, .04, .12],
      yr = 26,
      qr = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        Ky: 1,
        minLifeTime: kr,
        maxLifeTime: kr,
        minSize: .55,
        maxSize: .55,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 255, 255, 1]
        }, {
          timeFraction: 1,
          minColor: [0, 0, 0, 1]
        }],
        blendMode: Kr.f.Standard
      },
      Br = {
        texture: "bubble",
        mipmaps: !1,
        Ky: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: yr,
        gravity: [0, .3, 0],
        dir1: [-.3, .3, -.3],
        dir2: [.3, .7, .3],
        colorGradients: [{
          timeFraction: 0,
          minColor: [216.75, 242.25, 255, 1]
        }, {
          timeFraction: .4,
          minColor: [216.75, 242.25, 255, .9]
        }, {
          timeFraction: 1,
          minColor: [178.5, 229.5, 255, 0]
        }],
        blendMode: Kr.f.Standard
      },
      ar = [0, 0, 0],
      er = [0, 0, 0];

    function Zr(rr) {
      const Lr = new Map;
      let tr = null;

      function pr(rr) {
        var Lr, tr;
        null === (Lr = rr.bubbles) || void 0 === Lr || Lr.stop(), null === (tr = rr.fish) || void 0 === tr || tr.stop()
      }

      function sr(tr) {
        if (!tr.readDrawnPosition(rr, er)) {
          for (const rr of Lr.values()) {
            var pr;
            null === (pr = rr.bubbles) || void 0 === pr || pr.setEmitRate(0)
          }
          return
        }
        const sr = performance.now();
        for (const [rr, Cr] of Lr) {
          var Kr;
          if (null === (Kr = Cr.bubbles) || void 0 === Kr || Kr.setEmitRate(0), !tr.readDrawnPosition(rr, ar)) continue;
          if (!((ar[0] - er[0]) ** 2 + (ar[1] - er[1]) ** 2 + (ar[2] - er[2]) ** 2 < 900)) continue;
          const Lr = Math.max(0, Cr.biteAt - sr),
            pr = Cr.approachDurationMs > 0 ? Math.min(1, 1 - Lr / Cr.approachDurationMs) : 1,
            kr = (Cr.approachDurationMs - Lr) / 1e3,
            Zr = Cr.phase + .25 * Math.sin(1.7 * kr + Cr.phase),
            vr = Math.min(Cr.approachDurationMs / 3e3 * 2.8, br) * (1 - pr) * (1 + .15 * Math.sin(2.1 * kr + Cr.phase)),
            wr = Math.min(1, 4 * (1 - pr)),
            xr = (.45 * Math.sin(4.1 * kr + Cr.phase) + .18 * Math.sin(9.7 * kr + 2 * Cr.phase)) * wr,
            jr = ar[0] + Math.cos(Zr) * vr - Math.sin(Zr) * xr,
            gr = Math.ceil(Cr.surfaceY),
            cr = ar[2] + Math.sin(Zr) * vr + Math.cos(Zr) * xr,
            {
              fishAt: lr,
              bubblesAt: fr
            } = Cr;
          lr[0] = fr[0] = jr, lr[1] = gr + Sr, fr[1] = gr + Rr, lr[2] = fr[2] = cr, Cr.fish ??= tr.createParticles(qr, {
            pos: lr
          }), Cr.fish.moveTo(lr), Cr.fish.emit(1), Cr.bubbles ??= tr.createParticles(Br, {
            pos: fr,
            half: Nr
          }), Cr.bubbles.moveTo(fr), Cr.bubbles.setEmitRate(yr + 32 * (.5 + .5 * Math.sin(9 * kr + Cr.phase)) ** 4 + 13 * pr)
        }
      }
      return {
        onCreate(rr) {
          tr = rr
        },
        onAfterRender() {
          tr && sr(tr)
        },
        onClose() {
          for (const rr of Lr.values()) pr(rr);
          Lr.clear(), tr = null
        },
        onReceivedMessageFromServer(rr, tr) {
          if (rr !== Cr.B) return;
          const {
            hookId: sr,
            waiting: Kr
          } = tr;
          if (Kr) Lr.has(sr) || Lr.set(sr, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Kr.remainingMs,
            approachDurationMs: Kr.durationMs,
            surfaceY: Kr.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const rr = Lr.get(sr);
            rr && pr(rr), Lr.delete(sr)
          }
        }
      }
    }
    var vr = tr(6131),
      wr = tr(6116);

    function xr(rr) {
      let Lr, tr = null,
        pr = null;
      const sr = () => {
        var rr;
        null === (rr = pr) || void 0 === rr || rr(), pr = null
      };
      return {
        onCreate(pr) {
          Lr = pr, tr = Lr.getClientOption(rr, "dialogue")
        },
        onAfterRender() {
          if (!Lr) return;
          const Kr = Lr.getClientOption(rr, "dialogue");
          if (Kr === tr) return;
          if (tr = Kr, sr(), !Kr || !1 === Kr.animateIn) return;
          const {
            plan: Cr,
            synth: br
          } = (0, wr.g)(Kr);
          br && (pr = (0, vr.i)(br, Cr.blips))
        },
        onClose: sr
      }
    }
    var jr = tr(41508);
    const gr = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      cr = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      lr = [0, 1, 2, 0, 2, 3];

    function fr(rr, Lr, tr) {
      var pr;
      let [sr, Kr, Cr] = Lr;
      if (rr.hasPackModel("Furnace")) return null;
      const br = ((null !== (pr = rr.getMetaInfo(tr).rot) && void 0 !== pr ? pr : 1) - 1) * Math.PI / 2,
        kr = Math.PI + br,
        Sr = Math.cos(kr),
        Rr = Math.sin(kr),
        Nr = [];
      for (const [Br, ar] of gr) Nr.push(Br * Sr, ar, -Br * Rr);
      const yr = {
          positions: Nr,
          indices: lr,
          uvs: cr
        },
        qr = [sr + .5 + .51 * Math.sin(br), Kr + .375, Cr + .5 + .51 * Math.cos(br)];
      return rr.createGameMesh(yr, {
        kind: "furnaceFire"
      }, qr)
    }

    function ur(rr) {
      return Math.floor(rr / 200) % 3
    }

    function Hr(rr, Lr, tr) {
      rr.setGameMesh(Lr, {
        uvOffset: [0, tr / 3]
      })
    }
    const Er = [.12, .025, .12],
      Yr = [{
        style: {
          colours: [
            [176, 176, 182],
            [128, 128, 134]
          ],
          alpha: .6,
          size: [.18, .32],
          life: [1.6, 2.6],
          power: [.5, .8],
          lift: .12,
          spread: .12,
          count: 6,
          blendMode: Kr.f.Standard,
          soft: !0
        },
        perSecond: 7
      }, {
        style: {
          colours: [
            [255, 190, 80],
            [255, 110, 35]
          ],
          alpha: 1,
          size: [.04, .07],
          life: [.6, 1.1],
          power: [1, 1.8],
          lift: -.6,
          spread: .35,
          count: 10,
          blendMode: Kr.f.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Fr {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(rr, Lr) {
        const tr = rr.getBlockId(Lr[0], Lr[1], Lr[2]);
        if ("Furnace" !== rr.getMetaInfo(tr).rootName) return;
        const pr = performance.now();
        let sr = this.smokes.find((rr => rr.pos[0] === Lr[0] && rr.pos[1] === Lr[1] && rr.pos[2] === Lr[2] && rr.Jb === tr));
        if (sr || (sr = {
            pos: [Lr[0], Lr[1], Lr[2]],
            Jb: tr,
            endMs: pr,
            lastBurstMs: -1 / 0,
            pending: new Array(Yr.length).fill(0),
            fire: fr(rr, Lr, tr)
          }, this.smokes.push(sr), null !== sr.fire && (Hr(rr, sr.fire, ur(pr)), this.shownFireFrame = -1)), sr.endMs = pr + 6e3, this.smokes.length > 4) {
          const Lr = this.smokes.reduce(((rr, Lr) => Lr.endMs < rr.endMs ? Lr : rr));
          ir(rr, Lr), this.smokes.splice(this.smokes.indexOf(Lr), 1)
        }
        pr - sr.lastBurstMs >= 300 && (sr.lastBurstMs = pr, Yr.forEach(((rr, Lr) => {
          sr.pending[Lr] += rr.style.count
        })))
      }
      onAfterRender(rr, Lr) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const tr = performance.now();
        this.smokes = this.smokes.filter((Lr => {
          const [pr, sr, Kr] = Lr.pos, Cr = tr < Lr.endMs && rr.getBlockId(pr, sr, Kr) === Lr.Jb;
          return Cr || ir(rr, Lr), Cr
        }));
        const pr = ur(tr);
        if (pr !== this.shownFireFrame) {
          this.shownFireFrame = pr;
          for (const Lr of this.smokes) null !== Lr.fire && Hr(rr, Lr.fire, pr)
        }
        if (!rr.particlesEnabled()) {
          for (const rr of this.smokes) rr.pending.fill(0);
          return
        }
        const sr = Math.min(Lr, 250) / 1e3;
        for (const Kr of this.smokes) {
          const [Lr, pr, Cr] = Kr.pos;
          if (0 !== rr.getBlockId(Lr, pr + 1, Cr)) {
            Kr.pending.fill(0);
            continue
          }
          const br = (Kr.endMs - tr) / 6e3,
            kr = this.centre;
          kr[0] = Lr + .5, kr[1] = pr + 1.275, kr[2] = Cr + .5, Yr.forEach(((Lr, tr) => {
            Kr.pending[tr] += Lr.perSecond * br * sr;
            const pr = Math.floor(Kr.pending[tr]);
            pr > 0 && this.emit(rr, tr, kr, pr) && (Kr.pending[tr] -= pr)
          }))
        }
      }
      dispose(rr) {
        for (const tr of this.smokes) ir(rr, tr);
        this.smokes = [];
        for (const tr of null !== (Lr = this.puffers) && void 0 !== Lr ? Lr : []) {
          var Lr;
          tr.dispose()
        }
        this.puffers = null
      }
      emit(rr, Lr, tr, pr) {
        return this.puffers ??= Yr.map((rr => {
          let {
            style: Lr,
            perSecond: tr
          } = rr;
          const pr = (Lr.count / .3 + tr) * Lr.life[1];
          return new jr.f(Lr, Math.ceil(4 * pr), Er)
        })), this.puffers[Lr].emit(rr, tr, this.renderFrame, pr)
      }
    }

    function ir(rr, Lr) {
      null !== Lr.fire && (rr.disposeGameMesh(Lr.fire), Lr.fire = null)
    }

    function nr() {
      let rr;
      const Lr = new Fr;
      return {
        onCreate(Lr) {
          rr = Lr
        },
        onReceivedMessageFromServer(tr, pr) {
          tr === Cr.C && Lr.start(rr, pr)
        },
        onAfterRender(tr) {
          Lr.onAfterRender(rr, tr)
        },
        onClose() {
          Lr.dispose(rr)
        }
      }
    }
    var Dr = tr(192),
      Tr = tr(41480),
      Jr = tr(41516),
      Wr = tr(41526);
    class Pr {
      constructor(rr, Lr, tr) {
        this.api = rr, this.wearer = Lr, this.name = tr, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Jr.d, this.shown = !1, this.raised = 0, this.rise = 0
      }
      update(rr) {
        var Lr;
        const tr = (0, Tr.h)(this.name);
        if (!tr) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === tr.model && this.madeFrom.scale === tr.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(tr.model, tr.scale), this.madeFrom = tr, !this.model)) return void this.raiseNametag(0);
        if (!(rr.drawn && !rr.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const pr = this.motion.step({
          dt: rr.dt,
          feet: rr.feet,
          heading: rr.heading,
          headTopY: rr.headTopY + this.rise,
          tuning: tr,
          timeS: rr.timeS
        });
        this.model.setPose(pr.pos, pr.yaw + Math.PI), this.model.setClip(null !== (Lr = pr.clip) && void 0 !== Lr ? Lr : null);
        const sr = pr.seated ? tr : null;
        sr !== this.perchedWith && (this.perchedWith = sr, this.setPerch()), this.setShown(!0), this.raiseNametag(tr.nametagRaise + this.rise)
      }
      wearOver(rr) {
        rr !== this.rise && (this.rise = rr, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(rr) {
        rr !== this.raised && (this.raised = rr, this.api.setNametagOffset(this.wearer, rr))
      }
      freeModel() {
        var rr;
        null === (rr = this.model) || void 0 === rr || rr.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var rr;
        const Lr = this.perchedWith;
        var tr;
        if (!Lr) return void(null === (tr = this.model) || void 0 === tr || tr.setPerch(null));
        const [pr, sr, Kr] = Lr.perchOffset;
        null === (rr = this.model) || void 0 === rr || rr.setPerch({
          VK: this.wearer,
          offset: [pr, sr + this.rise, Kr],
          yaw: Lr.yawOffset
        })
      }
      setShown(rr) {
        this.model && rr !== this.shown && (this.shown = rr, this.model.setVisible(rr))
      }
    }
    class or {
      constructor(rr, Lr) {
        this.api = rr, this.name = Lr, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(rr) {
        const Lr = (0, Tr.f)(this.name);
        if (Lr !== this.madeFrom && this.stop(), !Lr) return;
        const tr = rr.ownFirstPerson ? Lr.ownInFirstPerson : rr.drawn;
        if (tr) {
          const {
            centre: tr
          } = this;
          if ((0, Jr.o)(tr, rr.feet, Lr.offset, Math.sin(rr.heading), Math.cos(rr.heading)), this.particles) this.particles.moveTo(tr, this.half);
          else {
            const rr = (0, Wr.d)(Lr);
            this.half = rr.half, this.particles = this.api.createParticles(rr.opts, {
              pos: tr,
              half: rr.half
            }), this.madeFrom = Lr, this.emitting = !0
          }
        }
        this.particles && tr !== this.emitting && (this.emitting = tr, this.particles.setEmitRate(tr ? Lr.particles.emitRate : 0))
      }
      stop() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const Or = .25,
      Ar = 48,
      dr = 4,
      Ir = 24,
      Xr = 12,
      Mr = .6,
      hr = 1 / Dr.i.playerEyeToHeightRatio;

    function mr(rr, Lr, tr) {
      const pr = rr.filter((rr => rr[Lr] <= Ar));
      return pr.sort(((rr, tr) => rr[Lr] - tr[Lr])), new Set(pr.slice(0, tr).map((rr => rr.id)))
    }

    function Gr() {
      let rr;
      const Lr = new Map;
      let tr = 0,
        pr = 0;
      const sr = [0, 0, 0],
        Kr = {
          feet: sr,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Cr(rr) {
        var Lr, tr;
        null === (Lr = rr.pet) || void 0 === Lr || Lr.dispose(), null === (tr = rr.aura) || void 0 === tr || tr.stop()
      }

      function br(Lr, tr) {
        var pr, Cr;
        const {
          id: br
        } = Lr, kr = rr.readDrawnPosition(br, sr) ? rr.getDrawnHeading(br) : null, Sr = null === kr ? null : rr.getDrawnEyeHeight(br);
        if (null === kr || null === Sr) Kr.drawn = !1, Kr.ownFirstPerson = !1;
        else {
          const Lr = tr.cameraPosition;
          Kr.heading = kr, Kr.headTopY = sr[1] + Sr * hr, Kr.drawn = rr.isAlive(br) && rr.isEntityDrawn(br), Kr.ownFirstPerson = rr.isLocalPlayer(br) && rr.isAlive(br) && Math.hypot(Lr[0] - sr[0], Lr[1] - sr[1] - Sr, Lr[2] - sr[2]) < Mr
        }
        null === (pr = Lr.pet) || void 0 === pr || pr.update(Kr), null === (Cr = Lr.aura) || void 0 === Cr || Cr.update(Kr)
      }
      return {
        onCreate(Lr) {
          rr = Lr
        },
        onAfterRender(kr, Sr) {
          const Rr = kr / 1e3;
          pr += Rr, tr -= Rr, tr <= 0 && (tr = Or, function(tr) {
            const pr = [];
            for (const Cr of rr.getPlayerIds()) {
              const Kr = rr.getPlayerCosmetics(Cr);
              if (!Kr) continue;
              const br = void 0 !== Kr.pet && (0, Tr.h)(Kr.pet) ? Kr.pet : null,
                kr = void 0 !== Kr.aura && (0, Tr.f)(Kr.aura) ? Kr.aura : null;
              if (null === br && null === kr || !rr.readDrawnPosition(Cr, sr)) continue;
              const Sr = Math.hypot(sr[0] - tr[0], sr[1] - tr[1], sr[2] - tr[2]),
                Rr = Lr.get(Cr);
              pr.push({
                id: Cr,
                pet: br,
                aura: kr,
                rise: null === br ? 0 : (0, Jr.g)(Kr, (Lr => rr.isArmourPartWorn(Cr, Lr))),
                petDist: null === br ? 1 / 0 : Sr - (null !== Rr && void 0 !== Rr && Rr.pet ? dr : 0),
                auraDist: null === kr ? 1 / 0 : Sr - (null !== Rr && void 0 !== Rr && Rr.aura ? dr : 0)
              })
            }
            const Kr = mr(pr, "petDist", Ir),
              br = rr.particlesEnabled() ? mr(pr, "auraDist", Xr) : new Set,
              kr = new Set;
            for (const {
                id: sr,
                pet: Cr,
                aura: er,
                rise: Zr
              }
              of pr) {
              var Sr, Rr, Nr, yr;
              const tr = null !== (Sr = Lr.get(sr)) && void 0 !== Sr ? Sr : {
                  id: sr,
                  pet: null,
                  aura: null
                },
                pr = Kr.has(sr) ? Cr : null,
                vr = br.has(sr) ? er : null;
              var qr, Br, ar;
              (null === (Rr = tr.pet) || void 0 === Rr ? void 0 : Rr.name) !== pr ? (null === (qr = tr.pet) || void 0 === qr || qr.dispose(), tr.pet = null === pr ? null : new Pr(rr, sr, pr)) : null === (Br = tr.pet) || void 0 === Br || Br.refreshNametag(), null === (Nr = tr.pet) || void 0 === Nr || Nr.wearOver(Zr), (null === (yr = tr.aura) || void 0 === yr ? void 0 : yr.name) !== vr && (null === (ar = tr.aura) || void 0 === ar || ar.stop(), tr.aura = null === vr ? null : new or(rr, vr)), (tr.pet || tr.aura) && (Lr.set(sr, tr), kr.add(sr))
            }
            for (const [rr, sr] of Lr) kr.has(rr) || (Cr(sr), Lr.delete(rr))
          }(Sr.cameraPosition)), Kr.dt = Rr, Kr.timeS = pr;
          for (const rr of Lr.values()) br(rr, Sr)
        },
        onClose() {
          for (const rr of Lr.values()) Cr(rr);
          Lr.clear()
        }
      }
    }
    var Qr = tr(10157);
    const Vr = "skyblockLoot",
      zr = "autoPickupClick";
    var Ur = tr(1905);

    function rL(rr, Lr) {
      return [{
        timeFraction: 0,
        minColor: [255 * rr[0], 255 * rr[1], 255 * rr[2], 1],
        maxColor: [255 * Lr[0], 255 * Lr[1], 255 * Lr[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const LL = [0, 0, 0],
      tL = {
        texture: "glint",
        mipmaps: !1,
        Ky: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: LL,
        dir2: LL,
        blendMode: Kr.f.OneOne
      },
      pL = {
        ...tL,
        colorGradients: rL([1, .88, .38], [1, .65, .15])
      },
      sL = {
        ...tL,
        colorGradients: rL([.55, .95, 1], [.9, 1, 1])
      },
      KL = [.5, .5, .5],
      CL = {
        texture: "glint",
        mipmaps: !1,
        Ky: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: rL([1, .12, .12], [1, .35, .2]),
        blendMode: Kr.f.OneOne
      };
    class bL {
      constructor() {
        this.drops = new Map
      }
      WN(rr, Lr) {
        if ("overflowFlash" === Lr.kind) {
          const [tr, pr, sr] = Lr.position, Kr = rr.createParticles(CL, {
            pos: [tr, pr, sr],
            half: KL
          });
          return Kr.emit(18), void Kr.stop()
        }
        this.drops.has(Lr.itemId) || this.drops.set(Lr.itemId, {
          owner: Lr.owner,
          cosmetic: Lr.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      ON(rr) {
        if (0 === this.drops.size) return;
        const Lr = performance.now(),
          tr = rr.getCameraPosition();
        let pr = 0;
        for (const Kr of this.drops.values()) null !== Kr.particles && pr++;
        for (const [Kr, Cr] of this.drops) {
          const br = rr.getPositionView(Kr);
          if (null === br) {
            var sr;
            if (Cr.seen || Lr - Cr.markedAt > 5e3) null !== Cr.particles && pr--, null === (sr = Cr.particles) || void 0 === sr || sr.stop(), this.drops.delete(Kr);
            continue
          }
          Cr.cosmetic || !rr.isLocalPlayer(Cr.owner) || Cr.pickupDelayCleared || (rr.clearPickupDelay(Kr), Cr.pickupDelayCleared = !0);
          const kr = Cr.lastPosition,
            Sr = Cr.seen && (br[0] - kr[0]) ** 2 + (br[1] - kr[1]) ** 2 + (br[2] - kr[2]) ** 2 > 4e-4,
            Rr = (br[0] - tr[0]) ** 2 + (br[1] - tr[1]) ** 2 + (br[2] - tr[2]) ** 2 < 2025;
          Cr.seen = !0, kr[0] = br[0], kr[1] = br[1], kr[2] = br[2], Sr && (Cr.lastMovingAt = Lr), null !== Cr.particles && (!Rr || Lr - Cr.lastMovingAt > 500) && (Cr.particles.stop(), Cr.particles = null, pr--), Sr && Rr && null === Cr.particles && pr < 32 && (Cr.particles = rr.createParticles(Cr.cosmetic ? sL : pL, {
            pos: br
          }), pr++), null !== Cr.particles && (Cr.particles.moveTo(br), Cr.particles.setEmitRate(Sr ? 12 : 0)), !Sr && null === Cr.particles && Lr - Math.max(Cr.lastMovingAt, Cr.markedAt) > 2e3 && this.drops.delete(Kr)
        }
      }
      dispose() {
        for (const Lr of this.drops.values()) {
          var rr;
          null === (rr = Lr.particles) || void 0 === rr || rr.stop()
        }
        this.drops.clear()
      }
    }
    const kL = new Set;

    function SL() {
      let rr;
      const Lr = new bL;
      return {
        onCreate(Lr) {
          rr = Lr
        },
        onReceivedMessageFromServer(tr, pr) {
          if (tr === Vr) Lr.WN(rr, pr);
          else if (tr === zr) {
            const rr = pr,
              Lr = `${rr.id}|${rr.value}`;
            kL.has(Lr) || (kL.add(Lr), (0, Ur.e)({
              id: rr.id,
              value: rr.value
            }))
          }
        },
        ON() {
          Lr.ON(rr)
        },
        onClose() {
          Lr.dispose()
        }
      }
    }

    function RL(rr, Lr, tr, pr) {
      return {
        cosmeticCompanions: Gr(),
        dialogue: xr(pr.localPlayerId),
        fishing: Zr(pr.localPlayerId),
        furnaceSmoke: nr(),
        ironChest: sr(),
        localBlockBroken: (0, Qr.d)(),
        magnetLoot: SL()
      }
    }

    function NL(rr, Lr) {
      for (const sr of [rr, ...null !== Lr && void 0 !== Lr ? Lr : []]) try {
        var tr;
        null === sr || void 0 === sr || null === (tr = sr.onClose) || void 0 === tr || tr.call(sr)
      } catch (pr) {
        console.error("Error in client onClose callback", pr)
      }
    }
  },
  10157: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      h: () => sr
    });
    var pr = tr(33);
    const sr = "localBlockBroken";

    function Kr() {
      return {
        onPlayerChangeBlock(rr, Lr, tr, Kr, Cr, br) {
          "Air" === br && pr.l.qN(sr)
        }
      }
    }
  },
  41508: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      f: () => Kr
    });
    const pr = 1 / .6,
      sr = {
        kind: "smokePuff"
      };
    class Kr {
      constructor(rr, Lr, tr) {
        this.style = rr, this.Ky = Lr, this.half = tr, this.particles = null, this.lastFrame = -1
      }
      emit(rr, Lr, tr) {
        let Kr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return tr !== this.lastFrame && (this.lastFrame = tr, this.particles || (this.particles = rr.createParticles(function(rr, Lr) {
          const [
            [tr, Kr, Cr],
            [br, kr, Sr]
          ] = rr.colours;
          return {
            texture: rr.soft ? sr : "square_particle",
            Ky: Lr,
            minLifeTime: rr.life[0] / pr,
            maxLifeTime: rr.life[1] / pr,
            minEmitPower: rr.power[0] * pr,
            maxEmitPower: rr.power[1] * pr,
            minSize: rr.size[0],
            maxSize: rr.size[1],
            emitRate: 0,
            gravity: [0, rr.lift * pr * pr, 0],
            dir1: [-rr.spread, 1, -rr.spread],
            dir2: [rr.spread, 1, rr.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [tr, Kr, Cr, rr.alpha],
              maxColor: [br, kr, Sr, rr.alpha]
            }, {
              timeFraction: 1,
              minColor: [tr, Kr, Cr, 0],
              maxColor: [br, kr, Sr, 0]
            }],
            blendMode: rr.blendMode
          }
        }(this.style, this.Ky), {
          pos: Lr,
          half: this.half
        })), this.particles.moveTo(Lr, this.half), this.particles.emit(Kr), !0)
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null
      }
    }
  },
  6122: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      f: () => pr,
      j: () => Kr,
      k: () => kr,
      o: () => Cr
    });
    const pr = ["sine", "triangle", "square", "sawtooth"],
      sr = 55,
      Kr = {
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

    function Cr(rr) {
      return "string" !== typeof rr ? rr : Object.hasOwn(Kr, rr) ? Kr[rr] : null
    }

    function br(rr, Lr, tr) {
      return Math.min(tr, Math.max(Lr, rr))
    }

    function kr(rr) {
      const Lr = br(rr.durationMs, 10, 500),
        tr = br(rr.attackMs, 0, Lr),
        {
          intonation: sr
        } = rr;
      return {
        waveform: pr.includes(rr.waveform) ? rr.waveform : "sine",
        pitchHz: br(rr.pitchHz, 20, 4e3),
        glideSemitones: br(rr.glideSemitones, -24, 24),
        durationMs: Lr,
        attackMs: tr,
        releaseMs: br(rr.releaseMs, 0, Lr - tr),
        lowpassHz: null === rr.lowpassHz ? null : br(rr.lowpassHz, 20, 2e4),
        volume: br(rr.volume, 0, 2),
        intonation: {
          variationSemitones: br(sr.variationSemitones, 0, 6),
          declineSemitones: br(sr.declineSemitones, 0, 12),
          questionRiseSemitones: br(sr.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: br(sr.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: br(rr.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);