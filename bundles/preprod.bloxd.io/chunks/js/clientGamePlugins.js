export const id = 35;
export const ids = [35];
export const modules = {
  42123: (VV, XV, PV) => {
    function tV(VV) {
      return void 0 === VV ? void 0 : [VV[0], VV[1], VV[2]]
    }

    function pV(VV) {
      const XV = VV.particles;
      return {
        opts: {
          texture: XV.texture,
          yc: XV.yc,
          minLifeTime: XV.minLifeTime,
          maxLifeTime: XV.maxLifeTime,
          minSize: XV.minSize,
          maxSize: XV.maxSize,
          minEmitPower: XV.minEmitPower,
          maxEmitPower: XV.maxEmitPower,
          emitRate: XV.emitRate,
          gravity: tV(XV.gravity),
          dir1: tV(XV.dir1),
          dir2: tV(XV.dir2),
          colorGradients: XV.colorGradients,
          blendMode: XV.blendMode
        },
        half: [XV.width / 2, XV.height / 2, XV.depth / 2]
      }
    }
    PV.d(XV, {
      c: () => pV
    })
  },
  42118: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      d: () => tV
    });
    const tV = 130,
      pV = {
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
          hat_20_0: 132,
          hat_20_1: 132,
          hat_20_2: 132,
          hat_20_3: 132,
          hat_20_4: 132,
          hat_20_5: 132,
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
  42082: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      h: () => jV,
      i: () => gV,
      j: () => IV
    });
    var tV = PV(230);
    const pV = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      fV = "PetRoot";
    let IV = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      SV = pV;
    new Map, new Map;

    function gV(VV) {
      var XV;
      return null !== (XV = (0, tV.b)(IV, VV)) && void 0 !== XV ? XV : null
    }

    function jV(VV) {
      var XV;
      return null !== (XV = (0, tV.b)(SV, VV)) && void 0 !== XV ? XV : null
    }
  },
  42112: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      c: () => jV,
      e: () => gV,
      i: () => cV
    });
    var tV = PV(230),
      pV = PV(3413),
      fV = PV(42118);
    const IV = ["hat", "head"];
    class SV {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.sw = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(VV) {
        var XV;
        const {
          feet: PV,
          heading: tV,
          tuning: pV
        } = VV, fV = Math.min(Math.max(VV.dt, 0), .1), {
          pose: IV,
          sw: SV,
          target: jV
        } = this;
        if (this.started && fV > 0) {
          const VV = Math.hypot(PV[0] - this.lastFeet[0], PV[1] - this.lastFeet[1], PV[2] - this.lastFeet[2]);
          this.speed += (VV / fV - this.speed) * Math.min(fV / .15, 1)
        }
        this.lastFeet[0] = PV[0], this.lastFeet[1] = PV[1], this.lastFeet[2] = PV[2], this.stillS = this.speed > .3 ? 0 : this.stillS + fV;
        const ZV = this.stillS >= .6 ? "perched" : "flying";
        "flying" === ZV && "perched" === IV.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += fV, IV.mode = ZV;
        const bV = Math.sin(tV),
          kV = Math.cos(tV);
        "perched" === ZV ? (cV(jV, PV, pV.perchOffset, bV, kV), jV[1] += VV.headTopY - PV[1]) : (cV(jV, PV, pV.followOffset, bV, kV), jV[1] += gV(pV, VV.timeS));
        const {
          pos: LV
        } = IV, TV = Math.hypot(jV[0] - LV[0], jV[1] - LV[1], jV[2] - LV[2]);
        if (!this.started || TV > 8 || "perched" === ZV && (this.perchLocked || TV < .05)) this.perchLocked = this.started && "perched" === ZV, LV[0] = jV[0], LV[1] = jV[1], LV[2] = jV[2], SV[0] = SV[1] = SV[2] = 0;
        else {
          const VV = pV.followStiffness;
          for (let XV = 0; XV < 3; XV++) SV[XV] += (VV * VV * (jV[XV] - LV[XV]) - 2 * VV * SV[XV]) * fV, LV[XV] += SV[XV] * fV
        }
        const wV = tV + pV.yawOffset;
        var nV;
        return this.started ? IV.yaw += ((nV = wV - IV.yaw) - 2 * Math.PI * Math.round(nV / (2 * Math.PI))) * Math.min(8 * fV, 1) : IV.yaw = wV, this.started = !0, IV.seated = "perched" === ZV && this.perchLocked, IV.clip = null === (XV = pV.clips) || void 0 === XV ? void 0 : XV[this.Jf(ZV)], IV
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      Jf(VV) {
        return "perched" === VV ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function gV(VV, XV) {
      return VV.bobAmplitude * Math.sin(2 * Math.PI * VV.bobHz * XV)
    }

    function jV(VV, XV) {
      let PV = fV.d;
      for (const SV of IV) {
        const IV = VV[SV];
        if (void 0 === IV) continue;
        const gV = (0, tV.b)(fV.b[SV], IV);
        void 0 !== gV && gV > PV && !ZV((0, tV.b)(pV.h[SV], IV), XV) && (PV = gV)
      }
      return (PV - fV.d) / 64
    }

    function ZV(VV, XV) {
      var PV;
      const tV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.attachments) && void 0 !== PV ? PV : [];
      return tV.length > 0 && tV.every((VV => {
        var PV, tV;
        return null !== (PV = null === (tV = VV.hideOnArmourPartsEquip) || void 0 === tV ? void 0 : tV.some(XV)) && void 0 !== PV && PV
      }))
    }

    function cV(VV, XV, PV, tV, pV) {
      const [fV, IV, SV] = PV;
      VV[0] = XV[0] + fV * pV + SV * tV, VV[1] = XV[1] + IV, VV[2] = XV[2] - fV * tV + SV * pV
    }
  },
  6290: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => zV,
      f: () => iV
    });
    var tV = PV(6297),
      pV = PV(396);
    const fV = 120,
      IV = 260,
      SV = 1.15,
      gV = 1.2,
      jV = 2,
      ZV = 1.08,
      cV = .8,
      bV = .95,
      kV = 8,
      LV = "[\"')\\]\u300d\u300f\uff09]*",
      TV = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${LV}$`),
      wV = new RegExp(`[?\uff1f]${LV}$`),
      nV = new RegExp(`[!\uff01]${LV}$`),
      eV = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      sV = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      YV = new RegExp(`[${sV}]`),
      UV = new RegExp(`[${sV}]|[^${sV}]+`, "g"),
      CV = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function lV(VV) {
      let XV = 2166136261;
      for (let PV = 0; PV < VV.length; PV++) XV ^= VV.charCodeAt(PV), XV = Math.imul(XV, 16777619);
      return (XV >>> 0) / 4294967295 * 2 - 1
    }

    function EV(VV) {
      var XV;
      if (YV.test(VV)) return 1;
      const PV = VV.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        tV = PV.replace(/[^0-9]/g, "");
      if (tV.length > 0 && !/\p{L}/u.test(PV)) return Math.min(tV.length, 4);
      const pV = null !== (XV = PV.match(CV)) && void 0 !== XV ? XV : [];
      if (0 === pV.length) {
        var fV, IV;
        const VV = null !== (fV = null === (IV = PV.match(/\p{L}/gu)) || void 0 === IV ? void 0 : IV.length) && void 0 !== fV ? fV : 0;
        return 0 === VV ? 0 : Math.min(Math.max(1, Math.round(VV / 2.5)), kV)
      }
      const SV = PV.replace(/[^\p{L}]/gu, ""),
        gV = pV.length > 1 && "e" === pV.at(-1) && SV.endsWith("e") && !SV.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(VV.replace(/[^\p{L}]/gu, ""));
      return Math.min(pV.length - (gV ? 1 : 0), kV)
    }

    function OV(VV) {
      return VV.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function FV(VV) {
      const XV = VV.replace(/[^\p{L}]/gu, "");
      return XV.length >= 2 && XV === XV.toUpperCase() && XV !== XV.toLowerCase()
    }

    function KV(VV, XV) {
      var PV;
      const kV = XV && (0, tV.n)(XV),
        LV = null !== (PV = null === kV || void 0 === kV ? void 0 : kV.syllableMs) && void 0 !== PV ? PV : tV.c,
        sV = function(VV) {
          const XV = [];
          for (const tV of (0, pV.cc)(VV))
            if ("string" === typeof tV)
              for (const VV of tV.split(/(\s+)/)) {
                if ("" === VV) continue;
                if (/^\s+$/.test(VV)) {
                  XV.push({
                    kind: "space",
                    text: VV
                  });
                  continue
                }
                if (!YV.test(VV)) {
                  XV.push({
                    kind: "word",
                    text: VV,
                    delayMs: 0
                  });
                  continue
                }
                let tV = !0;
                for (const pV of null !== (PV = VV.match(UV)) && void 0 !== PV ? PV : []) {
                  var PV;
                  const VV = XV.at(-1);
                  tV || "word" !== (null === VV || void 0 === VV ? void 0 : VV.kind) || YV.test(pV) || /[\p{L}\p{N}]/u.test(pV) ? (tV || XV.push({
                    kind: "space",
                    text: "\u200b"
                  }), XV.push({
                    kind: "word",
                    text: pV,
                    delayMs: 0
                  }), tV = !1) : VV.text += pV
                }
              } else XV.push({
                kind: "icon",
                text: tV.icon,
                delayMs: 0
              });
          return XV
        }(VV),
        CV = [];
      let KV = [];
      for (const tV of sV) "space" !== tV.kind && (KV.push(tV), TV.test(tV.text) && (CV.push(KV), KV = []));
      CV.push(KV);
      const rV = [];
      let WV = 0;
      for (const tV of CV) {
        var dV, aV;
        const VV = null !== (dV = null === (aV = tV.at(-1)) || void 0 === aV ? void 0 : aV.text) && void 0 !== dV ? dV : "",
          XV = wV.test(VV),
          PV = nV.test(VV),
          pV = tV.map((VV => "word" === VV.kind ? EV(VV.text) : 1)),
          sV = pV.findLastIndex((VV => VV > 0));
        for (const [wV, nV] of tV.entries()) {
          const VV = "word" === nV.kind,
            tV = pV[wV];
          nV.delayMs = WV;
          for (let pV = 0; kV && pV < tV; pV++) {
            const {
              intonation: fV
            } = kV;
            let IV = sV > 0 ? -fV.declineSemitones * (wV / sV) : 0;
            IV += lV(`${OV(nV.text)}|${pV}`) * fV.variationSemitones;
            const TV = Math.min(1, fV.variationSemitones);
            let eV = kV.glideSemitones,
              YV = 1;
            PV && (IV += fV.exclaimLiftSemitones, YV *= SV), XV && wV === sV && (IV += fV.questionRiseSemitones * (tV > 1 ? .5 + .5 * pV / (tV - 1) : 1), pV === tV - 1 && (eV = Math.abs(eV) + fV.questionRiseSemitones / 2)), VV && FV(nV.text) && (IV += jV * TV, YV *= gV), tV > 1 && 0 === pV && (IV += cV * TV, YV *= ZV), rV.push({
              atMs: WV + pV * LV,
              semitones: IV,
              glideSemitones: eV,
              durationMs: pV < tV - 1 ? Math.min(kV.durationMs, LV * bV) : kV.durationMs,
              level: YV
            })
          }
          WV += tV * LV + (TV.test(nV.text) ? IV : eV.test(nV.text) ? fV : 0)
        }
      }
      return {
        pieces: sV.map((VV => "space" === VV.kind ? VV : "icon" === VV.kind ? {
          kind: "icon",
          icon: VV.text,
          delayMs: VV.delayMs
        } : {
          kind: "word",
          text: VV.text,
          delayMs: VV.delayMs
        })),
        blips: rV
      }
    }
    var rV = PV(1338),
      WV = PV(1406),
      dV = PV(2305);

    function aV(VV) {
      if ("string" === typeof VV) return VV;
      const XV = WV.h.get().getCurrentLanguageCode();
      return (0, rV.w)(XV, VV.translationKey, (0, rV.v)(VV.params, dV.d.shown))
    }

    function iV(VV) {
      const XV = void 0 === VV.voice ? null : (0, tV.q)(VV.voice),
        PV = XV && (0, tV.n)(XV);
      return {
        plan: KV(aV(VV.line), PV),
        synth: PV
      }
    }

    function zV(VV) {
      const XV = [];
      let PV = [];
      for (const [pV, fV] of VV.entries()) {
        var tV;
        "space" === fV.kind && (" " !== fV.text || "icon" !== (null === (tV = VV[pV + 1]) || void 0 === tV ? void 0 : tV.kind)) ? (PV.length > 0 && XV.push(PV), XV.push([fV]), PV = []) : PV.push(fV)
      }
      return PV.length > 0 && XV.push(PV), XV
    }
  },
  6299: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      g: () => cV
    });
    var tV = PV(6303),
      pV = PV(24);
    const fV = .25,
      IV = .85,
      SV = .02,
      gV = .01;

    function jV(VV, XV, PV, tV, pV, fV, SV) {
      const {
        waveform: gV,
        pitchHz: jV,
        attackMs: ZV,
        releaseMs: cV,
        lowpassHz: bV
      } = PV, kV = pV + tV.durationMs / 1e3, LV = jV * 2 ** (tV.semitones / 12), TV = VV.createOscillator();
      TV.type = gV, TV.frequency.setValueAtTime(LV, pV), TV.frequency.exponentialRampToValueAtTime(LV * 2 ** (tV.glideSemitones / 12), kV);
      const wV = pV + Math.min(ZV, tV.durationMs) / 1e3,
        nV = VV.createGain();
      nV.gain.setValueAtTime(0, pV), nV.gain.linearRampToValueAtTime(fV, wV), nV.gain.linearRampToValueAtTime(fV * IV, Math.max(wV, kV - cV / 1e3)), nV.gain.linearRampToValueAtTime(0, kV);
      const eV = [TV];
      if (null !== bV) {
        const XV = VV.createBiquadFilter();
        XV.type = "lowpass", XV.frequency.value = bV, eV.push(XV)
      }
      eV.push(nV, XV);
      for (let IV = 1; IV < eV.length; IV++) eV[IV - 1].connect(eV[IV]);
      return TV.onended = () => {
        for (const VV of eV.slice(0, -1)) VV.disconnect();
        SV()
      }, TV.start(pV), TV.stop(kV), TV
    }

    function ZV(VV, XV, PV, tV, pV, IV) {
      if (0 === tV.length) return IV(), () => {};
      const ZV = fV * PV.volume * pV,
        cV = VV.createGain();
      cV.connect(XV);
      const bV = VV.currentTime + SV,
        kV = new Set;
      for (const fV of tV) {
        const XV = jV(VV, cV, PV, fV, bV + fV.atMs / 1e3, ZV * fV.level, (() => {
          kV.delete(XV), 0 === kV.size && (cV.disconnect(), IV())
        }));
        kV.add(XV)
      }
      return () => {
        const XV = VV.currentTime;
        cV.gain.setTargetAtTime(0, XV, gV);
        for (const VV of kV) try {
          VV.stop(XV + 5 * gV)
        } catch {}
      }
    }

    function cV(VV, XV) {
      var PV;
      const fV = tV.Howler.ctx,
        IV = tV.Howler.masterGain;
      if (!fV || !IV || !pV.b.get("soundOnFromAd")) return () => {};
      const SV = tV.Howler;
      return null === (PV = SV._autoResume) || void 0 === PV || PV.call(SV), ZV(fV, IV, VV, XV, pV.b.get("soundVolume"), (() => {
        var VV;
        null === (VV = SV._autoSuspend) || void 0 === VV || VV.call(SV)
      }))
    }
  },
  42100: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      closeClientGame: () => rX,
      createDefaultClientPlugins: () => KX
    });
    var tV = PV(411);

    function pV() {
      let VV;
      return {
        onCreate(XV) {
          VV = XV
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(XV, PV, pV, fV, IV, SV) {
          var gV, jV;
          if ("Iron Chest" !== VV.getMetaInfo(IV).rootName) return;
          if (!VV.hasEffect(XV, "Thief")) return;
          const ZV = VV.getBlockData(PV, pV, fV);
          return VV.getPlayerDbId(XV) !== (null === ZV || void 0 === ZV || null === (gV = ZV.persisted) || void 0 === gV || null === (jV = gV.shared) || void 0 === jV ? void 0 : jV.ownerDbId) ? (VV.sendMessage(XV, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: tV.L.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var fV = PV(3333),
      IV = PV(1400);
    const SV = 8.4,
      gV = 1e-4,
      jV = .15,
      ZV = .04,
      cV = [.12, .04, .12],
      bV = 26,
      kV = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        yc: 1,
        minLifeTime: gV,
        maxLifeTime: gV,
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
        blendMode: fV.g.Standard
      },
      LV = {
        texture: "bubble",
        mipmaps: !1,
        yc: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: bV,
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
        blendMode: fV.g.Standard
      },
      TV = [0, 0, 0],
      wV = [0, 0, 0];

    function nV(VV) {
      const XV = new Map;
      let PV = null;

      function tV(VV) {
        var XV, PV;
        null === (XV = VV.bubbles) || void 0 === XV || XV.stop(), null === (PV = VV.fish) || void 0 === PV || PV.stop()
      }

      function pV(PV) {
        if (!PV.readDrawnPosition(VV, wV)) {
          for (const VV of XV.values()) {
            var tV;
            null === (tV = VV.bubbles) || void 0 === tV || tV.setEmitRate(0)
          }
          return
        }
        const pV = performance.now();
        for (const [VV, IV] of XV) {
          var fV;
          if (null === (fV = IV.bubbles) || void 0 === fV || fV.setEmitRate(0), !PV.readDrawnPosition(VV, TV)) continue;
          if (!((TV[0] - wV[0]) ** 2 + (TV[1] - wV[1]) ** 2 + (TV[2] - wV[2]) ** 2 < 900)) continue;
          const XV = Math.max(0, IV.biteAt - pV),
            tV = IV.approachDurationMs > 0 ? Math.min(1, 1 - XV / IV.approachDurationMs) : 1,
            gV = (IV.approachDurationMs - XV) / 1e3,
            nV = IV.phase + .25 * Math.sin(1.7 * gV + IV.phase),
            eV = Math.min(IV.approachDurationMs / 3e3 * 2.8, SV) * (1 - tV) * (1 + .15 * Math.sin(2.1 * gV + IV.phase)),
            sV = Math.min(1, 4 * (1 - tV)),
            YV = (.45 * Math.sin(4.1 * gV + IV.phase) + .18 * Math.sin(9.7 * gV + 2 * IV.phase)) * sV,
            UV = TV[0] + Math.cos(nV) * eV - Math.sin(nV) * YV,
            CV = Math.ceil(IV.surfaceY),
            lV = TV[2] + Math.sin(nV) * eV + Math.cos(nV) * YV,
            {
              fishAt: EV,
              bubblesAt: OV
            } = IV;
          EV[0] = OV[0] = UV, EV[1] = CV + jV, OV[1] = CV + ZV, EV[2] = OV[2] = lV, IV.fish ??= PV.createParticles(kV, {
            pos: EV
          }), IV.fish.moveTo(EV), IV.fish.emit(1), IV.bubbles ??= PV.createParticles(LV, {
            pos: OV,
            half: cV
          }), IV.bubbles.moveTo(OV), IV.bubbles.setEmitRate(bV + 32 * (.5 + .5 * Math.sin(9 * gV + IV.phase)) ** 4 + 13 * tV)
        }
      }
      return {
        onCreate(VV) {
          PV = VV
        },
        onAfterRender() {
          PV && pV(PV)
        },
        onClose() {
          for (const VV of XV.values()) tV(VV);
          XV.clear(), PV = null
        },
        onReceivedMessageFromServer(VV, PV) {
          if (VV !== IV.F) return;
          const {
            hookId: pV,
            waiting: fV
          } = PV;
          if (fV) XV.has(pV) || XV.set(pV, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + fV.remainingMs,
            approachDurationMs: fV.durationMs,
            surfaceY: fV.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const VV = XV.get(pV);
            VV && tV(VV), XV.delete(pV)
          }
        }
      }
    }
    var eV = PV(6299),
      sV = PV(6290);

    function YV(VV) {
      let XV, PV = null,
        tV = null;
      const pV = () => {
        var VV;
        null === (VV = tV) || void 0 === VV || VV(), tV = null
      };
      return {
        onCreate(tV) {
          XV = tV, PV = XV.getClientOption(VV, "dialogue")
        },
        onAfterRender() {
          if (!XV) return;
          const fV = XV.getClientOption(VV, "dialogue");
          if (fV === PV) return;
          if (PV = fV, pV(), !fV || !1 === fV.animateIn) return;
          const {
            plan: IV,
            synth: SV
          } = (0, sV.f)(fV);
          SV && (tV = (0, eV.g)(SV, IV.blips))
        },
        onClose: pV
      }
    }
    var UV = PV(42107);
    const CV = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      lV = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      EV = [0, 1, 2, 0, 2, 3];

    function OV(VV, XV, PV) {
      var tV;
      let [pV, fV, IV] = XV;
      if (VV.hasPackModel("Furnace")) return null;
      const SV = ((null !== (tV = VV.getMetaInfo(PV).rot) && void 0 !== tV ? tV : 1) - 1) * Math.PI / 2,
        gV = Math.PI + SV,
        jV = Math.cos(gV),
        ZV = Math.sin(gV),
        cV = [];
      for (const [LV, TV] of CV) cV.push(LV * jV, TV, -LV * ZV);
      const bV = {
          positions: cV,
          indices: EV,
          uvs: lV
        },
        kV = [pV + .5 + .51 * Math.sin(SV), fV + .375, IV + .5 + .51 * Math.cos(SV)];
      return VV.createGameMesh(bV, {
        kind: "furnaceFire"
      }, kV)
    }

    function FV(VV) {
      return Math.floor(VV / 200) % 3
    }

    function KV(VV, XV, PV) {
      VV.setGameMesh(XV, {
        uvOffset: [0, PV / 3]
      })
    }
    const rV = [.12, .025, .12],
      WV = [{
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
          blendMode: fV.g.Standard,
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
          blendMode: fV.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class dV {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(VV, XV) {
        const PV = VV.getBlockId(XV[0], XV[1], XV[2]);
        if ("Furnace" !== VV.getMetaInfo(PV).rootName) return;
        const tV = performance.now();
        let pV = this.smokes.find((VV => VV.pos[0] === XV[0] && VV.pos[1] === XV[1] && VV.pos[2] === XV[2] && VV.rS === PV));
        if (pV || (pV = {
            pos: [XV[0], XV[1], XV[2]],
            rS: PV,
            endMs: tV,
            lastBurstMs: -1 / 0,
            pending: new Array(WV.length).fill(0),
            fire: OV(VV, XV, PV)
          }, this.smokes.push(pV), null !== pV.fire && (KV(VV, pV.fire, FV(tV)), this.shownFireFrame = -1)), pV.endMs = tV + 6e3, this.smokes.length > 4) {
          const XV = this.smokes.reduce(((VV, XV) => XV.endMs < VV.endMs ? XV : VV));
          aV(VV, XV), this.smokes.splice(this.smokes.indexOf(XV), 1)
        }
        tV - pV.lastBurstMs >= 300 && (pV.lastBurstMs = tV, WV.forEach(((VV, XV) => {
          pV.pending[XV] += VV.style.count
        })))
      }
      onAfterRender(VV, XV) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const PV = performance.now();
        this.smokes = this.smokes.filter((XV => {
          const [tV, pV, fV] = XV.pos, IV = PV < XV.endMs && VV.getBlockId(tV, pV, fV) === XV.rS;
          return IV || aV(VV, XV), IV
        }));
        const tV = FV(PV);
        if (tV !== this.shownFireFrame) {
          this.shownFireFrame = tV;
          for (const XV of this.smokes) null !== XV.fire && KV(VV, XV.fire, tV)
        }
        if (!VV.particlesEnabled()) {
          for (const VV of this.smokes) VV.pending.fill(0);
          return
        }
        const pV = Math.min(XV, 250) / 1e3;
        for (const fV of this.smokes) {
          const [XV, tV, IV] = fV.pos;
          if (0 !== VV.getBlockId(XV, tV + 1, IV)) {
            fV.pending.fill(0);
            continue
          }
          const SV = (fV.endMs - PV) / 6e3,
            gV = this.centre;
          gV[0] = XV + .5, gV[1] = tV + 1.275, gV[2] = IV + .5, WV.forEach(((XV, PV) => {
            fV.pending[PV] += XV.perSecond * SV * pV;
            const tV = Math.floor(fV.pending[PV]);
            tV > 0 && this.emit(VV, PV, gV, tV) && (fV.pending[PV] -= tV)
          }))
        }
      }
      dispose(VV) {
        for (const PV of this.smokes) aV(VV, PV);
        this.smokes = [];
        for (const PV of null !== (XV = this.puffers) && void 0 !== XV ? XV : []) {
          var XV;
          PV.dispose()
        }
        this.puffers = null
      }
      emit(VV, XV, PV, tV) {
        return this.puffers ??= WV.map((VV => {
          let {
            style: XV,
            perSecond: PV
          } = VV;
          const tV = (XV.count / .3 + PV) * XV.life[1];
          return new UV.f(XV, Math.ceil(4 * tV), rV)
        })), this.puffers[XV].emit(VV, PV, this.renderFrame, tV)
      }
    }

    function aV(VV, XV) {
      null !== XV.fire && (VV.disposeGameMesh(XV.fire), XV.fire = null)
    }

    function iV() {
      let VV;
      const XV = new dV;
      return {
        onCreate(XV) {
          VV = XV
        },
        onReceivedMessageFromServer(PV, tV) {
          PV === IV.H && XV.start(VV, tV)
        },
        onAfterRender(PV) {
          XV.onAfterRender(VV, PV)
        },
        onClose() {
          XV.dispose(VV)
        }
      }
    }
    var zV = PV(219),
      uV = PV(42082),
      vV = PV(42112),
      DV = PV(42123);
    class BV {
      constructor(VV, XV, PV) {
        this.api = VV, this.wearer = XV, this.name = PV, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new vV.b, this.shown = !1, this.raised = 0, this.rise = 0
      }
      update(VV) {
        var XV;
        const PV = (0, uV.i)(this.name);
        if (!PV) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === PV.model && this.madeFrom.scale === PV.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(PV.model, PV.scale), this.madeFrom = PV, !this.model)) return void this.raiseNametag(0);
        if (!(VV.drawn && !VV.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const tV = this.motion.step({
          dt: VV.dt,
          feet: VV.feet,
          heading: VV.heading,
          headTopY: VV.headTopY + this.rise,
          tuning: PV,
          timeS: VV.timeS
        });
        this.model.setPose(tV.pos, tV.yaw + Math.PI), this.model.setClip(null !== (XV = tV.clip) && void 0 !== XV ? XV : null);
        const pV = tV.seated ? PV : null;
        pV !== this.perchedWith && (this.perchedWith = pV, this.setPerch()), this.setShown(!0), this.raiseNametag(PV.nametagRaise + this.rise)
      }
      wearOver(VV) {
        VV !== this.rise && (this.rise = VV, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(VV) {
        VV !== this.raised && (this.raised = VV, this.api.setNametagOffset(this.wearer, VV))
      }
      freeModel() {
        var VV;
        null === (VV = this.model) || void 0 === VV || VV.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var VV;
        const XV = this.perchedWith;
        var PV;
        if (!XV) return void(null === (PV = this.model) || void 0 === PV || PV.setPerch(null));
        const [tV, pV, fV] = XV.perchOffset;
        null === (VV = this.model) || void 0 === VV || VV.setPerch({
          Qf: this.wearer,
          offset: [tV, pV + this.rise, fV],
          yaw: XV.yawOffset
        })
      }
      setShown(VV) {
        this.model && VV !== this.shown && (this.shown = VV, this.model.setVisible(VV))
      }
    }
    class QV {
      constructor(VV, XV) {
        this.api = VV, this.name = XV, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(VV) {
        const XV = (0, uV.h)(this.name);
        if (XV !== this.madeFrom && this.stop(), !XV) return;
        const PV = VV.ownFirstPerson ? XV.ownInFirstPerson : VV.drawn;
        if (PV) {
          const {
            centre: PV
          } = this;
          if ((0, vV.i)(PV, VV.feet, XV.offset, Math.sin(VV.heading), Math.cos(VV.heading)), this.particles) this.particles.moveTo(PV, this.half);
          else {
            const VV = (0, DV.c)(XV);
            this.half = VV.half, this.particles = this.api.createParticles(VV.opts, {
              pos: PV,
              half: VV.half
            }), this.madeFrom = XV, this.emitting = !0
          }
        }
        this.particles && PV !== this.emitting && (this.emitting = PV, this.particles.setEmitRate(PV ? XV.particles.emitRate : 0))
      }
      stop() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const oV = .25,
      hV = 48,
      qV = 4,
      GV = 24,
      JV = 12,
      NV = .6,
      RV = 1 / zV.e.playerEyeToHeightRatio;

    function MV(VV, XV, PV) {
      const tV = VV.filter((VV => VV[XV] <= hV));
      return tV.sort(((VV, PV) => VV[XV] - PV[XV])), new Set(tV.slice(0, PV).map((VV => VV.id)))
    }

    function AV() {
      let VV;
      const XV = new Map;
      let PV = 0,
        tV = 0;
      const pV = [0, 0, 0],
        fV = {
          feet: pV,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function IV(VV) {
        var XV, PV;
        null === (XV = VV.pet) || void 0 === XV || XV.dispose(), null === (PV = VV.aura) || void 0 === PV || PV.stop()
      }

      function SV(XV, PV) {
        var tV, IV;
        const {
          id: SV
        } = XV, gV = VV.readDrawnPosition(SV, pV) ? VV.getDrawnHeading(SV) : null, jV = null === gV ? null : VV.getDrawnEyeHeight(SV);
        if (null === gV || null === jV) fV.drawn = !1, fV.ownFirstPerson = !1;
        else {
          const XV = PV.cameraPosition;
          fV.heading = gV, fV.headTopY = pV[1] + jV * RV, fV.drawn = VV.isAlive(SV) && VV.isEntityDrawn(SV), fV.ownFirstPerson = VV.isLocalPlayer(SV) && VV.isAlive(SV) && Math.hypot(XV[0] - pV[0], XV[1] - pV[1] - jV, XV[2] - pV[2]) < NV
        }
        null === (tV = XV.pet) || void 0 === tV || tV.update(fV), null === (IV = XV.aura) || void 0 === IV || IV.update(fV)
      }
      return {
        onCreate(XV) {
          VV = XV
        },
        onAfterRender(gV, jV) {
          const ZV = gV / 1e3;
          tV += ZV, PV -= ZV, PV <= 0 && (PV = oV, function(PV) {
            const tV = [];
            for (const IV of VV.getPlayerIds()) {
              const fV = VV.getPlayerCosmetics(IV);
              if (!fV) continue;
              const SV = void 0 !== fV.pet && (0, uV.i)(fV.pet) ? fV.pet : null,
                gV = void 0 !== fV.aura && (0, uV.h)(fV.aura) ? fV.aura : null;
              if (null === SV && null === gV || !VV.readDrawnPosition(IV, pV)) continue;
              const jV = Math.hypot(pV[0] - PV[0], pV[1] - PV[1], pV[2] - PV[2]),
                ZV = XV.get(IV);
              tV.push({
                id: IV,
                pet: SV,
                aura: gV,
                rise: null === SV ? 0 : (0, vV.c)(fV, (XV => VV.isArmourPartWorn(IV, XV))),
                petDist: null === SV ? 1 / 0 : jV - (null !== ZV && void 0 !== ZV && ZV.pet ? qV : 0),
                auraDist: null === gV ? 1 / 0 : jV - (null !== ZV && void 0 !== ZV && ZV.aura ? qV : 0)
              })
            }
            const fV = MV(tV, "petDist", GV),
              SV = VV.particlesEnabled() ? MV(tV, "auraDist", JV) : new Set,
              gV = new Set;
            for (const {
                id: pV,
                pet: IV,
                aura: wV,
                rise: nV
              }
              of tV) {
              var jV, ZV, cV, bV;
              const PV = null !== (jV = XV.get(pV)) && void 0 !== jV ? jV : {
                  id: pV,
                  pet: null,
                  aura: null
                },
                tV = fV.has(pV) ? IV : null,
                eV = SV.has(pV) ? wV : null;
              var kV, LV, TV;
              (null === (ZV = PV.pet) || void 0 === ZV ? void 0 : ZV.name) !== tV ? (null === (kV = PV.pet) || void 0 === kV || kV.dispose(), PV.pet = null === tV ? null : new BV(VV, pV, tV)) : null === (LV = PV.pet) || void 0 === LV || LV.refreshNametag(), null === (cV = PV.pet) || void 0 === cV || cV.wearOver(nV), (null === (bV = PV.aura) || void 0 === bV ? void 0 : bV.name) !== eV && (null === (TV = PV.aura) || void 0 === TV || TV.stop(), PV.aura = null === eV ? null : new QV(VV, eV)), (PV.pet || PV.aura) && (XV.set(pV, PV), gV.add(pV))
            }
            for (const [VV, pV] of XV) gV.has(VV) || (IV(pV), XV.delete(VV))
          }(jV.cameraPosition)), fV.dt = ZV, fV.timeS = tV;
          for (const VV of XV.values()) SV(VV, jV)
        },
        onClose() {
          for (const VV of XV.values()) IV(VV);
          XV.clear()
        }
      }
    }
    var yV = PV(10459);
    const xV = "skyblockLoot",
      HV = "autoPickupClick";
    var mV = PV(1968);

    function VX(VV, XV) {
      return [{
        timeFraction: 0,
        minColor: [255 * VV[0], 255 * VV[1], 255 * VV[2], 1],
        maxColor: [255 * XV[0], 255 * XV[1], 255 * XV[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const XX = [0, 0, 0],
      PX = {
        texture: "glint",
        mipmaps: !1,
        yc: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: XX,
        dir2: XX,
        blendMode: fV.g.OneOne
      },
      tX = {
        ...PX,
        colorGradients: VX([1, .88, .38], [1, .65, .15])
      },
      pX = {
        ...PX,
        colorGradients: VX([.55, .95, 1], [.9, 1, 1])
      },
      fX = [.5, .5, .5],
      IX = {
        texture: "glint",
        mipmaps: !1,
        yc: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: VX([1, .12, .12], [1, .35, .2]),
        blendMode: fV.g.OneOne
      };
    class SX {
      constructor() {
        this.drops = new Map
      }
      Oc(VV, XV) {
        if ("overflowFlash" === XV.kind) {
          const [PV, tV, pV] = XV.position, fV = VV.createParticles(IX, {
            pos: [PV, tV, pV],
            half: fX
          });
          return fV.emit(18), void fV.stop()
        }
        this.drops.has(XV.itemId) || this.drops.set(XV.itemId, {
          owner: XV.owner,
          cosmetic: XV.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      rc(VV) {
        if (0 === this.drops.size) return;
        const XV = performance.now(),
          PV = VV.getCameraPosition();
        let tV = 0;
        for (const fV of this.drops.values()) null !== fV.particles && tV++;
        for (const [fV, IV] of this.drops) {
          const SV = VV.getPositionView(fV);
          if (null === SV) {
            var pV;
            if (IV.seen || XV - IV.markedAt > 5e3) null !== IV.particles && tV--, null === (pV = IV.particles) || void 0 === pV || pV.stop(), this.drops.delete(fV);
            continue
          }
          IV.cosmetic || !VV.isLocalPlayer(IV.owner) || IV.pickupDelayCleared || (VV.clearPickupDelay(fV), IV.pickupDelayCleared = !0);
          const gV = IV.lastPosition,
            jV = IV.seen && (SV[0] - gV[0]) ** 2 + (SV[1] - gV[1]) ** 2 + (SV[2] - gV[2]) ** 2 > 4e-4,
            ZV = (SV[0] - PV[0]) ** 2 + (SV[1] - PV[1]) ** 2 + (SV[2] - PV[2]) ** 2 < 2025;
          IV.seen = !0, gV[0] = SV[0], gV[1] = SV[1], gV[2] = SV[2], jV && (IV.lastMovingAt = XV), null !== IV.particles && (!ZV || XV - IV.lastMovingAt > 500) && (IV.particles.stop(), IV.particles = null, tV--), jV && ZV && null === IV.particles && tV < 32 && (IV.particles = VV.createParticles(IV.cosmetic ? pX : tX, {
            pos: SV
          }), tV++), null !== IV.particles && (IV.particles.moveTo(SV), IV.particles.setEmitRate(jV ? 12 : 0)), !jV && null === IV.particles && XV - Math.max(IV.lastMovingAt, IV.markedAt) > 2e3 && this.drops.delete(fV)
        }
      }
      dispose() {
        for (const XV of this.drops.values()) {
          var VV;
          null === (VV = XV.particles) || void 0 === VV || VV.stop()
        }
        this.drops.clear()
      }
    }
    const gX = new Set;

    function jX() {
      let VV;
      const XV = new SX;
      return {
        onCreate(XV) {
          VV = XV
        },
        onReceivedMessageFromServer(PV, tV) {
          if (PV === xV) XV.Oc(VV, tV);
          else if (PV === HV) {
            const VV = tV,
              XV = `${VV.id}|${VV.value}`;
            gX.has(XV) || (gX.add(XV), (0, mV.d)({
              id: VV.id,
              value: VV.value
            }))
          }
        },
        rc() {
          XV.rc(VV)
        },
        onClose() {
          XV.dispose()
        }
      }
    }
    var ZX = PV(40665);
    const cX = 17,
      bX = Math.ceil(4.25),
      kX = 64,
      LX = {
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
        blendMode: fV.g.Add,
        soft: !1
      },
      TX = {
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
        blendMode: fV.g.Add,
        soft: !1
      },
      wX = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: .35,
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: fV.g.Standard,
        soft: !0
      },
      nX = [.45, 0, .45],
      eX = [.04, 0, .04],
      sX = [.08, 0, .08];

    function YX(VV, XV) {
      return Math.ceil((XV * VV.life[1] + 1) * VV.count)
    }
    const UX = YX(LX, 4),
      CX = YX(TX, .5),
      lX = YX(wX, .5);

    function EX() {
      return {
        xs: new Int32Array(kX),
        ys: new Int32Array(kX),
        zs: new Int32Array(kX),
        blockIds: new Uint16Array(kX),
        surfaceYs: new Float32Array(kX)
      }
    }
    class OX {
      constructor(VV) {
        this.localPlayerId = VV, this.lava = new Uint8Array(65536), this.fluidColumn = (0, ZX.o)(), this.embers = new UV.f(LX, UX, nX), this.pops = new UV.f(TX, CX, eX), this.popSmoke = new UV.f(wX, lX, sX), this.live = EX(), this.count = 0, this.next = EX(), this.seen = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(bX * cX), this.heights = new Int32Array(bX * cX), this.emberBudget = 0, this.popBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const XV of (0, ZX.j)("lava")) this.lava[XV] = 1
      }
      get sourceCount() {
        return this.count
      }
      onAfterRender(VV, XV) {
        if (this.frame++, VV.particlesEnabled()) {
          if (this.band < 4) this.sweepBand(VV);
          else {
            const XV = performance.now();
            if (XV - this.lastSweepMs >= 500) {
              const PV = VV.getPositionView(this.localPlayerId);
              if (!PV) return void this.reset();
              this.lastSweepMs = XV, this.startSweep(PV), this.sweepBand(VV)
            }
          }
          this.emit(VV, Math.min(XV, 250) / 1e3)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.reset()
      }
      reset() {
        this.count = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0
      }
      startSweep(VV) {
        this.x0 = Math.floor(VV[0]) - 8, this.y0 = Math.floor(VV[1]) - 5, this.z0 = Math.floor(VV[2]) - 8, this.seen = 0, this.band = 0
      }
      sweepBand(VV) {
        const {
          ids: XV,
          heights: PV,
          next: tV,
          x0: pV,
          y0: fV
        } = this, IV = this.z0 + this.band * bX, SV = Math.min(IV + bX, this.z0 + cX), gV = (SV - IV) * cX;
        VV.readColumnTops(pV, IV, pV + cX, SV, fV, fV + 5 + 3 + 1, this.lava, XV, PV);
        const jV = VV.drawsLoweredFluidTops();
        for (let ZV = 0; ZV < gV; ZV++) {
          const fV = XV[ZV];
          if (0 === fV) continue;
          const SV = pV + ZV % cX,
            gV = PV[ZV],
            cV = IV + Math.floor(ZV / cX);
          if (!VV.isBlockInLoadedChunk(SV, gV + 1, cV) || 0 !== VV.getBlockId(SV, gV + 1, cV)) continue;
          this.seen++;
          const bV = this.seen <= kX ? this.seen - 1 : Math.floor(Math.random() * this.seen);
          bV < kX && (tV.xs[bV] = SV, tV.ys[bV] = gV, tV.zs[bV] = cV, tV.blockIds[bV] = fV, tV.surfaceYs[bV] = gV + 1 - (jV ? (this.fluidColumn[fV] & ZX.d) / 16 : 0))
        }
        this.band++, 4 === this.band && (this.count = Math.min(this.seen, kX), this.next = this.live, this.live = tV)
      }
      emit(VV, XV) {
        const PV = this.count;
        if (0 === PV) return this.emberBudget = 0, void(this.popBudget = 0);
        this.emberBudget = Math.min(this.emberBudget + Math.min(PV / 3, 4) * XV, 2), this.popBudget = Math.min(this.popBudget + Math.min(PV / 14, .5) * XV, 2), this.emberBudget >= 1 && this.emitAt(VV, this.embers, 0) && this.emberBudget--, this.popBudget >= 1 && this.emitAt(VV, this.pops, .3) && (this.popSmoke.emit(VV, this.centre, this.frame), this.popBudget--)
      }
      emitAt(VV, XV, PV) {
        const tV = Math.floor(Math.random() * this.count),
          pV = this.live,
          fV = pV.xs[tV],
          IV = pV.ys[tV],
          SV = pV.zs[tV];
        if (VV.getBlockId(fV, IV, SV) !== pV.blockIds[tV] || 0 !== VV.getBlockId(fV, IV + 1, SV)) return !1;
        const gV = this.centre;
        return gV[0] = fV + .5 + PV * (2 * Math.random() - 1), gV[1] = pV.surfaceYs[tV], gV[2] = SV + .5 + PV * (2 * Math.random() - 1), XV.emit(VV, gV, this.frame)
      }
    }

    function FX(VV) {
      let XV;
      const PV = new OX(VV);
      return {
        onCreate(VV) {
          XV = VV
        },
        onAfterRender(VV) {
          PV.onAfterRender(XV, VV)
        },
        onClose() {
          PV.dispose()
        }
      }
    }

    function KX(VV, XV, PV, tV) {
      return {
        cosmeticCompanions: AV(),
        dialogue: YV(tV.localPlayerId),
        fishing: nV(tV.localPlayerId),
        furnaceSmoke: iV(),
        ironChest: pV(),
        lavaParticles: FX(tV.localPlayerId),
        localBlockBroken: (0, yV.d)(),
        magnetLoot: jX()
      }
    }

    function rX(VV, XV) {
      for (const pV of [VV, ...null !== XV && void 0 !== XV ? XV : []]) try {
        var PV;
        null === pV || void 0 === pV || null === (PV = pV.onClose) || void 0 === PV || PV.call(pV)
      } catch (tV) {
        console.error("Error in client onClose callback", tV)
      }
    }
  },
  10459: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      f: () => pV
    });
    var tV = PV(32);
    const pV = "localBlockBroken";

    function fV() {
      return {
        onPlayerChangeBlock(VV, XV, PV, fV, IV, SV) {
          "Air" === SV && tV.j.mZ(pV)
        }
      }
    }
  },
  42107: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      f: () => fV
    });
    const tV = 1 / .6,
      pV = {
        kind: "smokePuff"
      };
    class fV {
      constructor(VV, XV, PV) {
        this.style = VV, this.yc = XV, this.half = PV, this.particles = null, this.lastFrame = -1
      }
      emit(VV, XV, PV) {
        let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return PV !== this.lastFrame && (this.lastFrame = PV, this.particles || (this.particles = VV.createParticles(function(VV, XV) {
          const [
            [PV, fV, IV],
            [SV, gV, jV]
          ] = VV.colours;
          return {
            texture: VV.soft ? pV : "square_particle",
            yc: XV,
            minLifeTime: VV.life[0] / tV,
            maxLifeTime: VV.life[1] / tV,
            minEmitPower: VV.power[0] * tV,
            maxEmitPower: VV.power[1] * tV,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            emitRate: 0,
            gravity: [0, VV.lift * tV * tV, 0],
            dir1: [-VV.spread, 1, -VV.spread],
            dir2: [VV.spread, 1, VV.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [PV, fV, IV, VV.alpha],
              maxColor: [SV, gV, jV, VV.alpha]
            }, {
              timeFraction: 1,
              minColor: [PV, fV, IV, 0],
              maxColor: [SV, gV, jV, 0]
            }],
            blendMode: VV.blendMode
          }
        }(this.style, this.yc), {
          pos: XV,
          half: this.half
        })), this.particles.moveTo(XV, this.half), this.particles.emit(fV), !0)
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null
      }
    }
  },
  40665: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      e: () => TV,
      g: () => sV,
      j: () => kV,
      k: () => cV,
      l: () => SV,
      o: () => nV,
      p: () => gV,
      t: () => bV
    });
    var tV = PV(11131),
      pV = PV(11060);
    const fV = tV.j.map((VV => {
        const XV = (0, tV.g)(VV.source, VV.reach).map((VV => pV.j[VV].id)),
          PV = "water" === VV.family;
        return Object.freeze({
          name: VV.kind,
          family: VV.family,
          reach: VV.reach,
          stepTicks: PV ? 5 : 10,
          slopeDistance: PV ? 4 : 2,
          sourceId: pV.j[VV.source].id,
          fallingId: pV.j[(0, tV.d)(VV.source)].id,
          flowingIds: Object.freeze(XV),
          makesSources: PV,
          stillId: pV.j[VV.still].id
        })
      })),
      IV = new Map;
    for (const YV of fV) IV.set(YV.sourceId, Object.freeze({
      kind: YV,
      state: "source",
      distance: 0
    })), IV.set(YV.fallingId, Object.freeze({
      kind: YV,
      state: "falling",
      distance: 0
    })), YV.flowingIds.forEach(((VV, XV) => {
      IV.set(VV, Object.freeze({
        kind: YV,
        state: "flowing",
        distance: XV + 1
      }))
    }));

    function SV(VV) {
      return fV.find((XV => XV.name === VV))
    }

    function gV(VV) {
      return null === VV ? void 0 : IV.get(VV)
    }
    const jV = new Uint8Array(65536);
    for (const [YV, UV] of IV) jV[YV] = "source" === UV.state ? 1 : 2;
    const ZV = new Map;
    for (const YV of fV) ZV.set(YV.stillId, YV.family);

    function cV(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = gV(VV)) || void 0 === PV ? void 0 : PV.kind.family) && void 0 !== XV ? XV : bV(VV)
    }

    function bV(VV) {
      var XV;
      return null === VV ? null : null !== (XV = ZV.get(VV)) && void 0 !== XV ? XV : null
    }
    pV.j.Obsidian.id, pV.j["Messy Stone"].id;

    function kV(VV) {
      return fV.filter((XV => XV.family === VV)).flatMap((VV => [VV.stillId, VV.sourceId, VV.fallingId, ...VV.flowingIds]))
    }
    const LV = 64,
      TV = 48,
      wV = 15;

    function nV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let VV = 0;
        for (const XV of fV) VV = Math.max(VV, XV.stillId, XV.sourceId, XV.fallingId, ...XV.flowingIds);
        return VV
      }() + 1;
      const XV = new Uint8Array(VV);
      for (const tV of fV) {
        const pV = ("water" === tV.family ? 1 : 2) << 4;
        for (const PV of [tV.stillId, tV.sourceId]) PV < VV && (XV[PV] = pV);
        for (const fV of [tV.fallingId, ...tV.flowingIds]) fV < VV && (XV[fV] = pV | LV | ("flowing" !== (PV = IV.get(fV)).state ? 0 : 2 + Math.round(12 * PV.distance / PV.kind.reach)))
      }
      var PV;
      return XV
    }
    let eV = null;

    function sV() {
      return eV ??= nV(), eV
    }
  },
  6297: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      g: () => tV,
      k: () => fV,
      n: () => gV,
      q: () => IV
    });
    const tV = ["sine", "triangle", "square", "sawtooth"],
      pV = 55,
      fV = {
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

    function IV(VV) {
      return "string" !== typeof VV ? VV : Object.hasOwn(fV, VV) ? fV[VV] : null
    }

    function SV(VV, XV, PV) {
      return Math.min(PV, Math.max(XV, VV))
    }

    function gV(VV) {
      const XV = SV(VV.durationMs, 10, 500),
        PV = SV(VV.attackMs, 0, XV),
        {
          intonation: pV
        } = VV;
      return {
        waveform: tV.includes(VV.waveform) ? VV.waveform : "sine",
        pitchHz: SV(VV.pitchHz, 20, 4e3),
        glideSemitones: SV(VV.glideSemitones, -24, 24),
        durationMs: XV,
        attackMs: PV,
        releaseMs: SV(VV.releaseMs, 0, XV - PV),
        lowpassHz: null === VV.lowpassHz ? null : SV(VV.lowpassHz, 20, 2e4),
        volume: SV(VV.volume, 0, 2),
        intonation: {
          variationSemitones: SV(pV.variationSemitones, 0, 6),
          declineSemitones: SV(pV.declineSemitones, 0, 12),
          questionRiseSemitones: SV(pV.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: SV(pV.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: SV(VV.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);