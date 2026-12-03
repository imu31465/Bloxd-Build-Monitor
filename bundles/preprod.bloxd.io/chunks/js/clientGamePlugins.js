export const id = 36;
export const ids = [36];
export const modules = {
  41397: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => WU,
      i: () => tU,
      j: () => AU,
      m: () => aU,
      n: () => pU,
      p: () => nU,
      r: () => NU,
      s: () => dU,
      v: () => gU
    });
    const tU = 1.001,
      aU = .501,
      gU = .025,
      pU = .75,
      nU = .25,
      NU = 1 - (1 - pU) / (1 - nU);

    function dU(UU) {
      return UU * (1 - nU) / (1 - nU * UU)
    }
    const AU = .08,
      oU = 4;

    function WU() {
      const UU = aU,
        uU = gU,
        FU = UU - uU / 2,
        tU = (2 * UU - 2 * uU) / (2 * oU - 1),
        pU = [];
      for (const aU of [-FU, FU])
        for (const gU of [-FU, FU])
          for (let FU = 0; FU < oU; FU++) {
            const nU = -UU + uU + tU * (2 * FU + .5);
            pU.push([tU, uU, uU, nU, aU, gU]), pU.push([uU, tU, uU, aU, nU, gU]), pU.push([uU, uU, tU, aU, gU, nU])
          }
      for (const aU of [-FU, FU])
        for (const UU of [-FU, FU])
          for (const tU of [-FU, FU]) pU.push([uU, uU, uU, aU, UU, tU]);
      return pU
    }
  },
  42538: (UU, uU, FU) => {
    function tU(UU) {
      return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
    }

    function aU(UU) {
      const uU = UU.particles;
      return {
        opts: {
          texture: uU.texture,
          capacity: uU.capacity,
          minLifeTime: uU.minLifeTime,
          maxLifeTime: uU.maxLifeTime,
          minSize: uU.minSize,
          maxSize: uU.maxSize,
          minEmitPower: uU.minEmitPower,
          maxEmitPower: uU.maxEmitPower,
          emitRate: uU.emitRate,
          gravity: tU(uU.gravity),
          dir1: tU(uU.dir1),
          dir2: tU(uU.dir2),
          colorGradients: uU.colorGradients,
          blendMode: uU.blendMode
        },
        half: [uU.width / 2, uU.height / 2, uU.depth / 2]
      }
    }
    FU.d(uU, {
      b: () => aU
    })
  },
  42536: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      g: () => tU
    });
    const tU = 130,
      aU = {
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
  42500: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      f: () => dU,
      j: () => NU,
      k: () => pU
    });
    var tU = FU(229);
    const aU = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      gU = "PetRoot";
    let pU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nU = aU;
    new Map, new Map;

    function NU(UU) {
      var uU;
      return null !== (uU = (0, tU.b)(pU, UU)) && void 0 !== uU ? uU : null
    }

    function dU(UU) {
      var uU;
      return null !== (uU = (0, tU.b)(nU, UU)) && void 0 !== uU ? uU : null
    }
  },
  42531: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => dU,
      g: () => NU,
      i: () => oU
    });
    var tU = FU(229),
      aU = FU(3516),
      gU = FU(42536);
    const pU = ["hat", "head"];
    class nU {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Re = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(UU) {
        var uU;
        const {
          feet: FU,
          heading: tU,
          tuning: aU
        } = UU, gU = Math.min(Math.max(UU.dt, 0), .1), {
          pose: pU,
          Re: nU,
          target: dU
        } = this;
        if (this.started && gU > 0) {
          const UU = Math.hypot(FU[0] - this.lastFeet[0], FU[1] - this.lastFeet[1], FU[2] - this.lastFeet[2]);
          this.speed += (UU / gU - this.speed) * Math.min(gU / .15, 1)
        }
        this.lastFeet[0] = FU[0], this.lastFeet[1] = FU[1], this.lastFeet[2] = FU[2], this.stillS = this.speed > .3 ? 0 : this.stillS + gU;
        const AU = this.stillS >= .6 ? "perched" : "flying";
        "flying" === AU && "perched" === pU.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += gU, pU.mode = AU;
        const WU = Math.sin(tU),
          KU = Math.cos(tU);
        "perched" === AU ? (oU(dU, FU, aU.perchOffset, WU, KU), dU[1] += UU.headTopY - FU[1]) : (oU(dU, FU, aU.followOffset, WU, KU), dU[1] += NU(aU, UU.timeS));
        const {
          pos: xU
        } = pU, LU = Math.hypot(dU[0] - xU[0], dU[1] - xU[1], dU[2] - xU[2]);
        if (!this.started || LU > 8 || "perched" === AU && (this.perchLocked || LU < .05)) this.perchLocked = this.started && "perched" === AU, xU[0] = dU[0], xU[1] = dU[1], xU[2] = dU[2], nU[0] = nU[1] = nU[2] = 0;
        else {
          const UU = aU.followStiffness;
          for (let uU = 0; uU < 3; uU++) nU[uU] += (UU * UU * (dU[uU] - xU[uU]) - 2 * UU * nU[uU]) * gU, xU[uU] += nU[uU] * gU
        }
        const eU = tU + aU.yawOffset;
        var bU;
        return this.started ? pU.yaw += ((bU = eU - pU.yaw) - 2 * Math.PI * Math.round(bU / (2 * Math.PI))) * Math.min(8 * gU, 1) : pU.yaw = eU, this.started = !0, pU.seated = "perched" === AU && this.perchLocked, pU.clip = null === (uU = aU.clips) || void 0 === uU ? void 0 : uU[this.SU(AU)], pU
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      SU(UU) {
        return "perched" === UU ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function NU(UU, uU) {
      return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * uU)
    }

    function dU(UU, uU) {
      let FU = gU.g;
      for (const nU of pU) {
        const pU = UU[nU];
        if (void 0 === pU) continue;
        const NU = (0, tU.b)(gU.d[nU], pU);
        void 0 !== NU && NU > FU && !AU((0, tU.b)(aU.g[nU], pU), uU) && (FU = NU)
      }
      return (FU - gU.g) / 64
    }

    function AU(UU, uU) {
      var FU;
      const tU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== FU ? FU : [];
      return tU.length > 0 && tU.every((UU => {
        var FU, tU;
        return null !== (FU = null === (tU = UU.hideOnArmourPartsEquip) || void 0 === tU ? void 0 : tU.some(uU)) && void 0 !== FU && FU
      }))
    }

    function oU(UU, uU, FU, tU, aU) {
      const [gU, pU, nU] = FU;
      UU[0] = uU[0] + gU * aU + nU * tU, UU[1] = uU[1] + pU, UU[2] = uU[2] - gU * tU + nU * aU
    }
  },
  6480: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => jU,
      c: () => ZU
    });
    var tU = FU(6484),
      aU = FU(371);
    const gU = 120,
      pU = 260,
      nU = 1.15,
      NU = 1.2,
      dU = 2,
      AU = 1.08,
      oU = .8,
      WU = .95,
      KU = 8,
      xU = "[\"')\\]\u300d\u300f\uff09]*",
      LU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${xU}$`),
      eU = new RegExp(`[?\uff1f]${xU}$`),
      bU = new RegExp(`[!\uff01]${xU}$`),
      qU = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      CU = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      vU = new RegExp(`[${CU}]`),
      iU = new RegExp(`[${CU}]|[^${CU}]+`, "g"),
      sU = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function GU(UU) {
      let uU = 2166136261;
      for (let FU = 0; FU < UU.length; FU++) uU ^= UU.charCodeAt(FU), uU = Math.imul(uU, 16777619);
      return (uU >>> 0) / 4294967295 * 2 - 1
    }

    function PU(UU) {
      var uU;
      if (vU.test(UU)) return 1;
      const FU = UU.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        tU = FU.replace(/[^0-9]/g, "");
      if (tU.length > 0 && !/\p{L}/u.test(FU)) return Math.min(tU.length, 4);
      const aU = null !== (uU = FU.match(sU)) && void 0 !== uU ? uU : [];
      if (0 === aU.length) {
        var gU, pU;
        const UU = null !== (gU = null === (pU = FU.match(/\p{L}/gu)) || void 0 === pU ? void 0 : pU.length) && void 0 !== gU ? gU : 0;
        return 0 === UU ? 0 : Math.min(Math.max(1, Math.round(UU / 2.5)), KU)
      }
      const nU = FU.replace(/[^\p{L}]/gu, ""),
        NU = aU.length > 1 && "e" === aU.at(-1) && nU.endsWith("e") && !nU.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(UU.replace(/[^\p{L}]/gu, ""));
      return Math.min(aU.length - (NU ? 1 : 0), KU)
    }

    function hU(UU) {
      return UU.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function EU(UU) {
      const uU = UU.replace(/[^\p{L}]/gu, "");
      return uU.length >= 2 && uU === uU.toUpperCase() && uU !== uU.toLowerCase()
    }

    function yU(UU, uU) {
      var FU;
      const KU = uU && (0, tU.k)(uU),
        xU = null !== (FU = null === KU || void 0 === KU ? void 0 : KU.syllableMs) && void 0 !== FU ? FU : tU.c,
        CU = function(UU) {
          const uU = [];
          for (const tU of (0, aU.qc)(UU))
            if ("string" === typeof tU)
              for (const UU of tU.split(/(\s+)/)) {
                if ("" === UU) continue;
                if (/^\s+$/.test(UU)) {
                  uU.push({
                    kind: "space",
                    text: UU
                  });
                  continue
                }
                if (!vU.test(UU)) {
                  uU.push({
                    kind: "word",
                    text: UU,
                    delayMs: 0
                  });
                  continue
                }
                let tU = !0;
                for (const aU of null !== (FU = UU.match(iU)) && void 0 !== FU ? FU : []) {
                  var FU;
                  const UU = uU.at(-1);
                  tU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || vU.test(aU) || /[\p{L}\p{N}]/u.test(aU) ? (tU || uU.push({
                    kind: "space",
                    text: "\u200b"
                  }), uU.push({
                    kind: "word",
                    text: aU,
                    delayMs: 0
                  }), tU = !1) : UU.text += aU
                }
              } else uU.push({
                kind: "icon",
                text: tU.icon,
                delayMs: 0
              });
          return uU
        }(UU),
        sU = [];
      let yU = [];
      for (const tU of CU) "space" !== tU.kind && (yU.push(tU), LU.test(tU.text) && (sU.push(yU), yU = []));
      sU.push(yU);
      const cU = [];
      let zU = 0;
      for (const tU of sU) {
        var JU, SU;
        const UU = null !== (JU = null === (SU = tU.at(-1)) || void 0 === SU ? void 0 : SU.text) && void 0 !== JU ? JU : "",
          uU = eU.test(UU),
          FU = bU.test(UU),
          aU = tU.map((UU => "word" === UU.kind ? PU(UU.text) : 1)),
          CU = aU.findLastIndex((UU => UU > 0));
        for (const [eU, bU] of tU.entries()) {
          const UU = "word" === bU.kind,
            tU = aU[eU];
          bU.delayMs = zU;
          for (let aU = 0; KU && aU < tU; aU++) {
            const {
              intonation: gU
            } = KU;
            let pU = CU > 0 ? -gU.declineSemitones * (eU / CU) : 0;
            pU += GU(`${hU(bU.text)}|${aU}`) * gU.variationSemitones;
            const LU = Math.min(1, gU.variationSemitones);
            let qU = KU.glideSemitones,
              vU = 1;
            FU && (pU += gU.exclaimLiftSemitones, vU *= nU), uU && eU === CU && (pU += gU.questionRiseSemitones * (tU > 1 ? .5 + .5 * aU / (tU - 1) : 1), aU === tU - 1 && (qU = Math.abs(qU) + gU.questionRiseSemitones / 2)), UU && EU(bU.text) && (pU += dU * LU, vU *= NU), tU > 1 && 0 === aU && (pU += oU * LU, vU *= AU), cU.push({
              atMs: zU + aU * xU,
              semitones: pU,
              glideSemitones: qU,
              durationMs: aU < tU - 1 ? Math.min(KU.durationMs, xU * WU) : KU.durationMs,
              level: vU
            })
          }
          zU += tU * xU + (LU.test(bU.text) ? pU : qU.test(bU.text) ? gU : 0)
        }
      }
      return {
        pieces: CU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
          kind: "icon",
          icon: UU.text,
          delayMs: UU.delayMs
        } : {
          kind: "word",
          text: UU.text,
          delayMs: UU.delayMs
        })),
        blips: cU
      }
    }
    var cU = FU(1424),
      zU = FU(1498),
      JU = FU(2406);

    function SU(UU) {
      if ("string" === typeof UU) return UU;
      const uU = zU.h.get().getCurrentLanguageCode();
      return (0, cU.t)(uU, UU.translationKey, (0, cU.r)(UU.params, JU.b.shown))
    }

    function ZU(UU) {
      const uU = void 0 === UU.voice ? null : (0, tU.m)(UU.voice),
        FU = uU && (0, tU.k)(uU);
      return {
        plan: yU(SU(UU.line), FU),
        synth: FU
      }
    }

    function jU(UU) {
      const uU = [];
      let FU = [];
      for (const [aU, gU] of UU.entries()) {
        var tU;
        "space" === gU.kind && (" " !== gU.text || "icon" !== (null === (tU = UU[aU + 1]) || void 0 === tU ? void 0 : tU.kind)) ? (FU.length > 0 && uU.push(FU), uU.push([gU]), FU = []) : FU.push(gU)
      }
      return FU.length > 0 && uU.push(FU), uU
    }
  },
  6489: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      d: () => oU
    });
    var tU = FU(6491),
      aU = FU(22);
    const gU = .25,
      pU = .85,
      nU = .02,
      NU = .01;

    function dU(UU, uU, FU, tU, aU, gU, nU) {
      const {
        waveform: NU,
        pitchHz: dU,
        attackMs: AU,
        releaseMs: oU,
        lowpassHz: WU
      } = FU, KU = aU + tU.durationMs / 1e3, xU = dU * 2 ** (tU.semitones / 12), LU = UU.createOscillator();
      LU.type = NU, LU.frequency.setValueAtTime(xU, aU), LU.frequency.exponentialRampToValueAtTime(xU * 2 ** (tU.glideSemitones / 12), KU);
      const eU = aU + Math.min(AU, tU.durationMs) / 1e3,
        bU = UU.createGain();
      bU.gain.setValueAtTime(0, aU), bU.gain.linearRampToValueAtTime(gU, eU), bU.gain.linearRampToValueAtTime(gU * pU, Math.max(eU, KU - oU / 1e3)), bU.gain.linearRampToValueAtTime(0, KU);
      const qU = [LU];
      if (null !== WU) {
        const uU = UU.createBiquadFilter();
        uU.type = "lowpass", uU.frequency.value = WU, qU.push(uU)
      }
      qU.push(bU, uU);
      for (let pU = 1; pU < qU.length; pU++) qU[pU - 1].connect(qU[pU]);
      return LU.onended = () => {
        for (const UU of qU.slice(0, -1)) UU.disconnect();
        nU()
      }, LU.start(aU), LU.stop(KU), LU
    }

    function AU(UU, uU, FU, tU, aU, pU) {
      if (0 === tU.length) return pU(), () => {};
      const AU = gU * FU.volume * aU,
        oU = UU.createGain();
      oU.connect(uU);
      const WU = UU.currentTime + nU,
        KU = new Set;
      for (const gU of tU) {
        const uU = dU(UU, oU, FU, gU, WU + gU.atMs / 1e3, AU * gU.level, (() => {
          KU.delete(uU), 0 === KU.size && (oU.disconnect(), pU())
        }));
        KU.add(uU)
      }
      return () => {
        const uU = UU.currentTime;
        oU.gain.setTargetAtTime(0, uU, NU);
        for (const UU of KU) try {
          UU.stop(uU + 5 * NU)
        } catch {}
      }
    }

    function oU(UU, uU) {
      var FU;
      const gU = tU.Howler.ctx,
        pU = tU.Howler.masterGain;
      if (!gU || !pU || !aU.d.get("soundOnFromAd")) return () => {};
      const nU = tU.Howler;
      return null === (FU = nU._autoResume) || void 0 === FU || FU.call(nU), AU(gU, pU, UU, uU, aU.d.get("soundVolume"), (() => {
        var UU;
        null === (UU = nU._autoSuspend) || void 0 === UU || UU.call(nU)
      }))
    }
  },
  42519: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      closeClientGame: () => Xu,
      createDefaultClientPlugins: () => Mu
    });
    var tU = FU(384);

    function aU() {
      let UU;
      return {
        onCreate(uU) {
          UU = uU
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(uU, FU, aU, gU, pU, nU) {
          var NU, dU;
          if ("Iron Chest" !== UU.getMetaInfo(pU).rootName) return;
          if (!UU.hasEffect(uU, "Thief")) return;
          const AU = UU.getBlockData(FU, aU, gU);
          return UU.getPlayerDbId(uU) !== (null === AU || void 0 === AU || null === (NU = AU.persisted) || void 0 === NU || null === (dU = NU.shared) || void 0 === dU ? void 0 : dU.ownerDbId) ? (UU.sendMessage(uU, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: tU.I.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var gU = FU(3436),
      pU = FU(1487);
    const nU = 8.4,
      NU = 1e-4,
      dU = .15,
      AU = .04,
      oU = [.12, .04, .12],
      WU = 26,
      KU = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: NU,
        maxLifeTime: NU,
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
        blendMode: gU.g.Standard
      },
      xU = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: WU,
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
        blendMode: gU.g.Standard
      },
      LU = [0, 0, 0],
      eU = [0, 0, 0];

    function bU(UU) {
      const uU = new Map;
      let FU = null;

      function tU(UU) {
        var uU, FU;
        null === (uU = UU.bubbles) || void 0 === uU || uU.stop(), null === (FU = UU.fish) || void 0 === FU || FU.stop()
      }

      function aU(FU) {
        if (!FU.readDrawnPosition(UU, eU)) {
          for (const UU of uU.values()) {
            var tU;
            null === (tU = UU.bubbles) || void 0 === tU || tU.setEmitRate(0)
          }
          return
        }
        const aU = performance.now();
        for (const [UU, pU] of uU) {
          var gU;
          if (null === (gU = pU.bubbles) || void 0 === gU || gU.setEmitRate(0), !FU.readDrawnPosition(UU, LU)) continue;
          if (!((LU[0] - eU[0]) ** 2 + (LU[1] - eU[1]) ** 2 + (LU[2] - eU[2]) ** 2 < 900)) continue;
          const uU = Math.max(0, pU.biteAt - aU),
            tU = pU.approachDurationMs > 0 ? Math.min(1, 1 - uU / pU.approachDurationMs) : 1,
            NU = (pU.approachDurationMs - uU) / 1e3,
            bU = pU.phase + .25 * Math.sin(1.7 * NU + pU.phase),
            qU = Math.min(pU.approachDurationMs / 3e3 * 2.8, nU) * (1 - tU) * (1 + .15 * Math.sin(2.1 * NU + pU.phase)),
            CU = Math.min(1, 4 * (1 - tU)),
            vU = (.45 * Math.sin(4.1 * NU + pU.phase) + .18 * Math.sin(9.7 * NU + 2 * pU.phase)) * CU,
            iU = LU[0] + Math.cos(bU) * qU - Math.sin(bU) * vU,
            sU = Math.ceil(pU.surfaceY),
            GU = LU[2] + Math.sin(bU) * qU + Math.cos(bU) * vU,
            {
              fishAt: PU,
              bubblesAt: hU
            } = pU;
          PU[0] = hU[0] = iU, PU[1] = sU + dU, hU[1] = sU + AU, PU[2] = hU[2] = GU, pU.fish ??= FU.createParticles(KU, {
            pos: PU
          }), pU.fish.moveTo(PU), pU.fish.emit(1), pU.bubbles ??= FU.createParticles(xU, {
            pos: hU,
            half: oU
          }), pU.bubbles.moveTo(hU), pU.bubbles.setEmitRate(WU + 32 * (.5 + .5 * Math.sin(9 * NU + pU.phase)) ** 4 + 13 * tU)
        }
      }
      return {
        onCreate(UU) {
          FU = UU
        },
        onAfterRender() {
          FU && aU(FU)
        },
        onClose() {
          for (const UU of uU.values()) tU(UU);
          uU.clear(), FU = null
        },
        onReceivedMessageFromServer(UU, FU) {
          if (UU !== pU.v) return;
          const {
            hookId: aU,
            waiting: gU
          } = FU;
          if (gU) uU.has(aU) || uU.set(aU, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + gU.remainingMs,
            approachDurationMs: gU.durationMs,
            surfaceY: gU.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const UU = uU.get(aU);
            UU && tU(UU), uU.delete(aU)
          }
        }
      }
    }
    var qU = FU(6489),
      CU = FU(6480);

    function vU(UU) {
      let uU, FU = null,
        tU = null;
      const aU = () => {
        var UU;
        null === (UU = tU) || void 0 === UU || UU(), tU = null
      };
      return {
        onCreate(tU) {
          uU = tU, FU = uU.getClientOption(UU, "dialogue")
        },
        onAfterRender() {
          if (!uU) return;
          const gU = uU.getClientOption(UU, "dialogue");
          if (gU === FU) return;
          if (FU = gU, aU(), !gU || !1 === gU.animateIn) return;
          const {
            plan: pU,
            synth: nU
          } = (0, CU.c)(gU);
          nU && (tU = (0, qU.d)(nU, pU.blips))
        },
        onClose: aU
      }
    }
    var iU = FU(42528);
    const sU = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      GU = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      PU = [0, 1, 2, 0, 2, 3];

    function hU(UU, uU, FU) {
      var tU;
      let [aU, gU, pU] = uU;
      if (UU.hasPackModel("Furnace")) return null;
      const nU = ((null !== (tU = UU.getMetaInfo(FU).rot) && void 0 !== tU ? tU : 1) - 1) * Math.PI / 2,
        NU = Math.PI + nU,
        dU = Math.cos(NU),
        AU = Math.sin(NU),
        oU = [];
      for (const [xU, LU] of sU) oU.push(xU * dU, LU, -xU * AU);
      const WU = {
          positions: oU,
          indices: PU,
          uvs: GU
        },
        KU = [aU + .5 + .51 * Math.sin(nU), gU + .375, pU + .5 + .51 * Math.cos(nU)];
      return UU.createGameMesh(WU, {
        kind: "furnaceFire"
      }, KU)
    }

    function EU(UU) {
      return Math.floor(UU / 200) % 3
    }

    function yU(UU, uU, FU) {
      UU.setGameMesh(uU, {
        uvOffset: [0, FU / 3]
      })
    }
    const cU = [.12, .025, .12],
      zU = [{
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
          blendMode: gU.g.Standard,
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
          blendMode: gU.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class JU {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(UU, uU) {
        const FU = UU.getBlockId(uU[0], uU[1], uU[2]);
        if ("Furnace" !== UU.getMetaInfo(FU).rootName) return;
        const tU = performance.now();
        let aU = this.smokes.find((UU => UU.pos[0] === uU[0] && UU.pos[1] === uU[1] && UU.pos[2] === uU[2] && UU.iA === FU));
        if (aU || (aU = {
            pos: [uU[0], uU[1], uU[2]],
            iA: FU,
            endMs: tU,
            lastBurstMs: -1 / 0,
            pending: new Array(zU.length).fill(0),
            fire: hU(UU, uU, FU)
          }, this.smokes.push(aU), null !== aU.fire && (yU(UU, aU.fire, EU(tU)), this.shownFireFrame = -1)), aU.endMs = tU + 6e3, this.smokes.length > 4) {
          const uU = this.smokes.reduce(((UU, uU) => uU.endMs < UU.endMs ? uU : UU));
          SU(UU, uU), this.smokes.splice(this.smokes.indexOf(uU), 1)
        }
        tU - aU.lastBurstMs >= 300 && (aU.lastBurstMs = tU, zU.forEach(((UU, uU) => {
          aU.pending[uU] += UU.style.count
        })))
      }
      onAfterRender(UU, uU) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const FU = performance.now();
        this.smokes = this.smokes.filter((uU => {
          const [tU, aU, gU] = uU.pos, pU = FU < uU.endMs && UU.getBlockId(tU, aU, gU) === uU.iA;
          return pU || SU(UU, uU), pU
        }));
        const tU = EU(FU);
        if (tU !== this.shownFireFrame) {
          this.shownFireFrame = tU;
          for (const uU of this.smokes) null !== uU.fire && yU(UU, uU.fire, tU)
        }
        if (!UU.particlesEnabled()) {
          for (const UU of this.smokes) UU.pending.fill(0);
          return
        }
        const aU = Math.min(uU, 250) / 1e3;
        for (const gU of this.smokes) {
          const [uU, tU, pU] = gU.pos;
          if (0 !== UU.getBlockId(uU, tU + 1, pU)) {
            gU.pending.fill(0);
            continue
          }
          const nU = (gU.endMs - FU) / 6e3,
            NU = this.centre;
          NU[0] = uU + .5, NU[1] = tU + 1.275, NU[2] = pU + .5, zU.forEach(((uU, FU) => {
            gU.pending[FU] += uU.perSecond * nU * aU;
            const tU = Math.floor(gU.pending[FU]);
            tU > 0 && this.emit(UU, FU, NU, tU) && (gU.pending[FU] -= tU)
          }))
        }
      }
      dispose(UU) {
        for (const FU of this.smokes) SU(UU, FU);
        this.smokes = [];
        for (const FU of null !== (uU = this.puffers) && void 0 !== uU ? uU : []) {
          var uU;
          FU.dispose()
        }
        this.puffers = null
      }
      emit(UU, uU, FU, tU) {
        return this.puffers ??= zU.map((UU => {
          let {
            style: uU,
            perSecond: FU
          } = UU;
          const tU = (uU.count / .3 + FU) * uU.life[1];
          return new iU.g(uU, Math.ceil(4 * tU), cU)
        })), this.puffers[uU].emit(UU, FU, this.renderFrame, tU)
      }
    }

    function SU(UU, uU) {
      null !== uU.fire && (UU.disposeGameMesh(uU.fire), uU.fire = null)
    }

    function ZU() {
      let UU;
      const uU = new JU;
      return {
        onCreate(uU) {
          UU = uU
        },
        onReceivedMessageFromServer(FU, tU) {
          FU === pU.z && uU.start(UU, tU)
        },
        onAfterRender(FU) {
          uU.onAfterRender(UU, FU)
        },
        onClose() {
          uU.dispose(UU)
        }
      }
    }
    var jU = FU(221),
      QU = FU(42500),
      rU = FU(42531),
      IU = FU(42538);
    class kU {
      constructor(UU, uU, FU) {
        this.api = UU, this.wearer = uU, this.name = FU, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new rU.b, this.shown = !1, this.raised = 0, this.rise = 0
      }
      update(UU) {
        var uU;
        const FU = (0, QU.j)(this.name);
        if (!FU) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === FU.model && this.madeFrom.scale === FU.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(FU.model, FU.scale), this.madeFrom = FU, !this.model)) return void this.raiseNametag(0);
        if (!(UU.drawn && !UU.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const tU = this.motion.step({
          dt: UU.dt,
          feet: UU.feet,
          heading: UU.heading,
          headTopY: UU.headTopY + this.rise,
          tuning: FU,
          timeS: UU.timeS
        });
        this.model.setPose(tU.pos, tU.yaw + Math.PI), this.model.setClip(null !== (uU = tU.clip) && void 0 !== uU ? uU : null);
        const aU = tU.seated ? FU : null;
        aU !== this.perchedWith && (this.perchedWith = aU, this.setPerch()), this.setShown(!0), this.raiseNametag(FU.nametagRaise + this.rise)
      }
      wearOver(UU) {
        UU !== this.rise && (this.rise = UU, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(UU) {
        UU !== this.raised && (this.raised = UU, this.api.setNametagOffset(this.wearer, UU))
      }
      freeModel() {
        var UU;
        null === (UU = this.model) || void 0 === UU || UU.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var UU;
        const uU = this.perchedWith;
        var FU;
        if (!uU) return void(null === (FU = this.model) || void 0 === FU || FU.setPerch(null));
        const [tU, aU, gU] = uU.perchOffset;
        null === (UU = this.model) || void 0 === UU || UU.setPerch({
          yU: this.wearer,
          offset: [tU, aU + this.rise, gU],
          yaw: uU.yawOffset
        })
      }
      setShown(UU) {
        this.model && UU !== this.shown && (this.shown = UU, this.model.setVisible(UU))
      }
    }
    class BU {
      constructor(UU, uU) {
        this.api = UU, this.name = uU, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(UU) {
        const uU = (0, QU.f)(this.name);
        if (uU !== this.madeFrom && this.stop(), !uU) return;
        const FU = UU.ownFirstPerson ? uU.ownInFirstPerson : UU.drawn;
        if (FU) {
          const {
            centre: FU
          } = this;
          if ((0, rU.i)(FU, UU.feet, uU.offset, Math.sin(UU.heading), Math.cos(UU.heading)), this.particles) this.particles.moveTo(FU, this.half);
          else {
            const UU = (0, IU.b)(uU);
            this.half = UU.half, this.particles = this.api.createParticles(UU.opts, {
              pos: FU,
              half: UU.half
            }), this.madeFrom = uU, this.emitting = !0
          }
        }
        this.particles && FU !== this.emitting && (this.emitting = FU, this.particles.setEmitRate(FU ? uU.particles.emitRate : 0))
      }
      stop() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const MU = .25,
      XU = 48,
      RU = 4,
      fU = 24,
      lU = 12,
      OU = .6,
      TU = 1 / jU.e.playerEyeToHeightRatio;

    function HU(UU, uU, FU) {
      const tU = UU.filter((UU => UU[uU] <= XU));
      return tU.sort(((UU, FU) => UU[uU] - FU[uU])), new Set(tU.slice(0, FU).map((UU => UU.id)))
    }

    function mU() {
      let UU;
      const uU = new Map;
      let FU = 0,
        tU = 0;
      const aU = [0, 0, 0],
        gU = {
          feet: aU,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function pU(UU) {
        var uU, FU;
        null === (uU = UU.pet) || void 0 === uU || uU.dispose(), null === (FU = UU.aura) || void 0 === FU || FU.stop()
      }

      function nU(uU, FU) {
        var tU, pU;
        const {
          id: nU
        } = uU, NU = UU.readDrawnPosition(nU, aU) ? UU.getDrawnHeading(nU) : null, dU = null === NU ? null : UU.getDrawnEyeHeight(nU);
        if (null === NU || null === dU) gU.drawn = !1, gU.ownFirstPerson = !1;
        else {
          const uU = FU.cameraPosition;
          gU.heading = NU, gU.headTopY = aU[1] + dU * TU, gU.drawn = UU.isAlive(nU) && UU.isEntityDrawn(nU), gU.ownFirstPerson = UU.isLocalPlayer(nU) && UU.isAlive(nU) && Math.hypot(uU[0] - aU[0], uU[1] - aU[1] - dU, uU[2] - aU[2]) < OU
        }
        null === (tU = uU.pet) || void 0 === tU || tU.update(gU), null === (pU = uU.aura) || void 0 === pU || pU.update(gU)
      }
      return {
        onCreate(uU) {
          UU = uU
        },
        onAfterRender(NU, dU) {
          const AU = NU / 1e3;
          tU += AU, FU -= AU, FU <= 0 && (FU = MU, function(FU) {
            const tU = [];
            for (const pU of UU.getPlayerIds()) {
              const gU = UU.getPlayerCosmetics(pU);
              if (!gU) continue;
              const nU = void 0 !== gU.pet && (0, QU.j)(gU.pet) ? gU.pet : null,
                NU = void 0 !== gU.aura && (0, QU.f)(gU.aura) ? gU.aura : null;
              if (null === nU && null === NU || !UU.readDrawnPosition(pU, aU)) continue;
              const dU = Math.hypot(aU[0] - FU[0], aU[1] - FU[1], aU[2] - FU[2]),
                AU = uU.get(pU);
              tU.push({
                id: pU,
                pet: nU,
                aura: NU,
                rise: null === nU ? 0 : (0, rU.f)(gU, (uU => UU.isArmourPartWorn(pU, uU))),
                petDist: null === nU ? 1 / 0 : dU - (null !== AU && void 0 !== AU && AU.pet ? RU : 0),
                auraDist: null === NU ? 1 / 0 : dU - (null !== AU && void 0 !== AU && AU.aura ? RU : 0)
              })
            }
            const gU = HU(tU, "petDist", fU),
              nU = UU.particlesEnabled() ? HU(tU, "auraDist", lU) : new Set,
              NU = new Set;
            for (const {
                id: aU,
                pet: pU,
                aura: eU,
                rise: bU
              }
              of tU) {
              var dU, AU, oU, WU;
              const FU = null !== (dU = uU.get(aU)) && void 0 !== dU ? dU : {
                  id: aU,
                  pet: null,
                  aura: null
                },
                tU = gU.has(aU) ? pU : null,
                qU = nU.has(aU) ? eU : null;
              var KU, xU, LU;
              (null === (AU = FU.pet) || void 0 === AU ? void 0 : AU.name) !== tU ? (null === (KU = FU.pet) || void 0 === KU || KU.dispose(), FU.pet = null === tU ? null : new kU(UU, aU, tU)) : null === (xU = FU.pet) || void 0 === xU || xU.refreshNametag(), null === (oU = FU.pet) || void 0 === oU || oU.wearOver(bU), (null === (WU = FU.aura) || void 0 === WU ? void 0 : WU.name) !== qU && (null === (LU = FU.aura) || void 0 === LU || LU.stop(), FU.aura = null === qU ? null : new BU(UU, qU)), (FU.pet || FU.aura) && (uU.set(aU, FU), NU.add(aU))
            }
            for (const [UU, aU] of uU) NU.has(UU) || (pU(aU), uU.delete(UU))
          }(dU.cameraPosition)), gU.dt = AU, gU.timeS = tU;
          for (const UU of uU.values()) nU(UU, dU)
        },
        onClose() {
          for (const UU of uU.values()) pU(UU);
          uU.clear()
        }
      }
    }
    var wU = FU(10721);
    const YU = "skyblockLoot",
      VU = "autoPickupClick";
    var DU = FU(2056);

    function Uu(UU, uU) {
      return [{
        timeFraction: 0,
        minColor: [255 * UU[0], 255 * UU[1], 255 * UU[2], 1],
        maxColor: [255 * uU[0], 255 * uU[1], 255 * uU[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const uu = [0, 0, 0],
      Fu = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: uu,
        dir2: uu,
        blendMode: gU.g.OneOne
      },
      tu = {
        ...Fu,
        colorGradients: Uu([1, .88, .38], [1, .65, .15])
      },
      au = {
        ...Fu,
        colorGradients: Uu([.55, .95, 1], [.9, 1, 1])
      },
      gu = [.5, .5, .5],
      pu = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: Uu([1, .12, .12], [1, .35, .2]),
        blendMode: gU.g.OneOne
      };
    class nu {
      constructor() {
        this.drops = new Map
      }
      ro(UU, uU) {
        if ("overflowFlash" === uU.kind) {
          const [FU, tU, aU] = uU.position, gU = UU.createParticles(pu, {
            pos: [FU, tU, aU],
            half: gu
          });
          return gU.emit(18), void gU.stop()
        }
        this.drops.has(uU.itemId) || this.drops.set(uU.itemId, {
          owner: uU.owner,
          cosmetic: uU.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Bo(UU) {
        if (0 === this.drops.size) return;
        const uU = performance.now(),
          FU = UU.getCameraPosition();
        let tU = 0;
        for (const gU of this.drops.values()) null !== gU.particles && tU++;
        for (const [gU, pU] of this.drops) {
          const nU = UU.getPositionView(gU);
          if (null === nU) {
            var aU;
            if (pU.seen || uU - pU.markedAt > 5e3) null !== pU.particles && tU--, null === (aU = pU.particles) || void 0 === aU || aU.stop(), this.drops.delete(gU);
            continue
          }
          pU.cosmetic || !UU.isLocalPlayer(pU.owner) || pU.pickupDelayCleared || (UU.clearPickupDelay(gU), pU.pickupDelayCleared = !0);
          const NU = pU.lastPosition,
            dU = pU.seen && (nU[0] - NU[0]) ** 2 + (nU[1] - NU[1]) ** 2 + (nU[2] - NU[2]) ** 2 > 4e-4,
            AU = (nU[0] - FU[0]) ** 2 + (nU[1] - FU[1]) ** 2 + (nU[2] - FU[2]) ** 2 < 2025;
          pU.seen = !0, NU[0] = nU[0], NU[1] = nU[1], NU[2] = nU[2], dU && (pU.lastMovingAt = uU), null !== pU.particles && (!AU || uU - pU.lastMovingAt > 500) && (pU.particles.stop(), pU.particles = null, tU--), dU && AU && null === pU.particles && tU < 32 && (pU.particles = UU.createParticles(pU.cosmetic ? au : tu, {
            pos: nU
          }), tU++), null !== pU.particles && (pU.particles.moveTo(nU), pU.particles.setEmitRate(dU ? 12 : 0)), !dU && null === pU.particles && uU - Math.max(pU.lastMovingAt, pU.markedAt) > 2e3 && this.drops.delete(gU)
        }
      }
      dispose() {
        for (const uU of this.drops.values()) {
          var UU;
          null === (UU = uU.particles) || void 0 === UU || UU.stop()
        }
        this.drops.clear()
      }
    }
    const Nu = new Set;

    function du() {
      let UU;
      const uU = new nu;
      return {
        onCreate(uU) {
          UU = uU
        },
        onReceivedMessageFromServer(FU, tU) {
          if (FU === YU) uU.ro(UU, tU);
          else if (FU === VU) {
            const UU = tU,
              uU = `${UU.id}|${UU.value}`;
            Nu.has(uU) || (Nu.add(uU), (0, DU.h)({
              id: UU.id,
              value: UU.value
            }))
          }
        },
        Bo() {
          uU.Bo(UU)
        },
        onClose() {
          uU.dispose()
        }
      }
    }
    var Au = FU(41100);
    const ou = 17,
      Wu = Math.ceil(4.25),
      Ku = 64,
      xu = {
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
        blendMode: gU.g.Add,
        soft: !1
      },
      Lu = {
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
        blendMode: gU.g.Add,
        soft: !1
      },
      eu = {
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
        blendMode: gU.g.Standard,
        soft: !0
      },
      bu = [.45, 0, .45],
      qu = [.04, 0, .04],
      Cu = [.08, 0, .08];

    function vu(UU, uU) {
      return Math.ceil((uU * UU.life[1] + 1) * UU.count)
    }
    const iu = vu(xu, 4),
      su = vu(Lu, .5),
      Gu = vu(eu, .5);

    function Pu() {
      return {
        xs: new Int32Array(Ku),
        ys: new Int32Array(Ku),
        zs: new Int32Array(Ku),
        blockIds: new Uint16Array(Ku),
        surfaceYs: new Float32Array(Ku)
      }
    }
    class hu {
      constructor(UU) {
        this.localPlayerId = UU, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Au.o)(), this.embers = new iU.g(xu, iu, bu), this.pops = new iU.g(Lu, su, qu), this.popSmoke = new iU.g(eu, Gu, Cu), this.live = Pu(), this.count = 0, this.next = Pu(), this.seen = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Wu * ou), this.heights = new Int32Array(Wu * ou), this.emberBudget = 0, this.popBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const uU of (0, Au.i)("lava")) this.lava[uU] = 1
      }
      get sourceCount() {
        return this.count
      }
      onAfterRender(UU, uU) {
        if (this.frame++, UU.particlesEnabled()) {
          if (this.band < 4) this.sweepBand(UU);
          else {
            const uU = performance.now();
            if (uU - this.lastSweepMs >= 500) {
              const FU = UU.getPositionView(this.localPlayerId);
              if (!FU) return void this.reset();
              this.lastSweepMs = uU, this.startSweep(FU), this.sweepBand(UU)
            }
          }
          this.emit(UU, Math.min(uU, 250) / 1e3)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.reset()
      }
      reset() {
        this.count = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0
      }
      startSweep(UU) {
        this.x0 = Math.floor(UU[0]) - 8, this.y0 = Math.floor(UU[1]) - 5, this.z0 = Math.floor(UU[2]) - 8, this.seen = 0, this.band = 0
      }
      sweepBand(UU) {
        const {
          ids: uU,
          heights: FU,
          next: tU,
          x0: aU,
          y0: gU
        } = this, pU = this.z0 + this.band * Wu, nU = Math.min(pU + Wu, this.z0 + ou), NU = (nU - pU) * ou;
        UU.readColumnTops(aU, pU, aU + ou, nU, gU, gU + 5 + 3 + 1, this.lava, uU, FU);
        const dU = UU.drawsLoweredFluidTops();
        for (let AU = 0; AU < NU; AU++) {
          const gU = uU[AU];
          if (0 === gU) continue;
          const nU = aU + AU % ou,
            NU = FU[AU],
            oU = pU + Math.floor(AU / ou);
          if (!UU.isBlockInLoadedChunk(nU, NU + 1, oU) || 0 !== UU.getBlockId(nU, NU + 1, oU)) continue;
          this.seen++;
          const WU = this.seen <= Ku ? this.seen - 1 : Math.floor(Math.random() * this.seen);
          WU < Ku && (tU.xs[WU] = nU, tU.ys[WU] = NU, tU.zs[WU] = oU, tU.blockIds[WU] = gU, tU.surfaceYs[WU] = NU + 1 - (dU ? (this.fluidColumn[gU] & Au.d) / 16 : 0))
        }
        this.band++, 4 === this.band && (this.count = Math.min(this.seen, Ku), this.next = this.live, this.live = tU)
      }
      emit(UU, uU) {
        const FU = this.count;
        if (0 === FU) return this.emberBudget = 0, void(this.popBudget = 0);
        this.emberBudget = Math.min(this.emberBudget + Math.min(FU / 3, 4) * uU, 2), this.popBudget = Math.min(this.popBudget + Math.min(FU / 14, .5) * uU, 2), this.emberBudget >= 1 && this.emitAt(UU, this.embers, 0) && this.emberBudget--, this.popBudget >= 1 && this.emitAt(UU, this.pops, .3) && (this.popSmoke.emit(UU, this.centre, this.frame), this.popBudget--)
      }
      emitAt(UU, uU, FU) {
        const tU = Math.floor(Math.random() * this.count),
          aU = this.live,
          gU = aU.xs[tU],
          pU = aU.ys[tU],
          nU = aU.zs[tU];
        if (UU.getBlockId(gU, pU, nU) !== aU.blockIds[tU] || 0 !== UU.getBlockId(gU, pU + 1, nU)) return !1;
        const NU = this.centre;
        return NU[0] = gU + .5 + FU * (2 * Math.random() - 1), NU[1] = aU.surfaceYs[tU], NU[2] = nU + .5 + FU * (2 * Math.random() - 1), uU.emit(UU, NU, this.frame)
      }
    }

    function Eu(UU) {
      let uU;
      const FU = new hu(UU);
      return {
        onCreate(UU) {
          uU = UU
        },
        onAfterRender(UU) {
          FU.onAfterRender(uU, UU)
        },
        onClose() {
          FU.dispose()
        }
      }
    }
    var yu = FU(40203);
    const cu = "worldBuilderSelection";
    var zu = FU(41397),
      Ju = FU(41856);
    const Su = .06,
      Zu = .02,
      ju = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Qu = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      ru = (zu.m + Zu) / zu.m,
      Iu = (0, zu.e)().map((UU => {
        let [uU, FU, tU, aU, gU, pU] = UU;
        return [uU * ru, FU * ru, tU * ru, aU * ru, gU * ru, pU * ru]
      })),
      ku = [{
        rgb: [1, .45, .35],
        alpha: zu.n
      }, {
        rgb: [.35, .65, 1],
        alpha: zu.n
      }];

    function Bu() {
      let UU, uU = [];
      const FU = [null, null];

      function aU(uU, tU) {
        const aU = FU[uU];
        null !== aU ? UU.setGameMesh(aU, tU ? {
          anchor: tU,
          visible: !0
        } : {
          visible: !1
        }) : tU && (FU[uU] = (0, Ju.p)(UU, Iu, ku[uU], tU))
      }
      return {
        onCreate(uU) {
          UU = uU
        },
        onReceivedMessageFromServer(FU, gU) {
          FU === cu && function(FU) {
            let [gU, pU] = FU;
            for (const tU of uU) UU.disposeGameMesh(tU);
            if (uU = [], gU && pU) {
              const {
                low: FU,
                high: aU
              } = (0, tU.ec)(gU, pU), nU = [aU[0] + 1, aU[1] + 1, aU[2] + 1], NU = [(FU[0] + nU[0]) / 2, (FU[1] + nU[1]) / 2, (FU[2] + nU[2]) / 2], dU = [nU[0] - FU[0] + 2 * Zu, nU[1] - FU[1] + 2 * Zu, nU[2] - FU[2] + 2 * Zu];
              uU = [(0, Ju.m)(UU, [
                [NU, dU]
              ], Qu), (0, Ju.m)(UU, (0, Ju.t)(FU, nU, Su), ju)]
            }
            aU(0, gU), aU(1, (0, yu.f)(gU, pU) ? null : pU)
          }(gU)
        }
      }
    }

    function Mu(UU, uU, FU, tU) {
      return {
        cosmeticCompanions: mU(),
        dialogue: vU(tU.localPlayerId),
        fishing: bU(tU.localPlayerId),
        furnaceSmoke: ZU(),
        ironChest: aU(),
        lavaParticles: Eu(tU.localPlayerId),
        localBlockBroken: (0, wU.d)(),
        magnetLoot: du(),
        worldBuilderSelection: Bu()
      }
    }

    function Xu(UU, uU) {
      for (const aU of [UU, ...null !== uU && void 0 !== uU ? uU : []]) try {
        var FU;
        null === aU || void 0 === aU || null === (FU = aU.onClose) || void 0 === FU || FU.call(aU)
      } catch (tU) {
        console.error("Error in client onClose callback", tU)
      }
    }
  },
  41856: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      e: () => pU,
      g: () => nU,
      j: () => dU,
      m: () => oU,
      p: () => WU,
      t: () => AU
    });
    const tU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aU = [0, 1, 2, 0, 2, 3],
      gU = [4, 5];

    function pU(UU, uU, FU, tU, aU) {
      for (let pU = 0; pU < 6; pU++) gU.includes(pU) === aU && KU(UU, uU, FU, tU, pU)
    }

    function nU(UU, uU, FU, tU) {
      for (let aU = 0; aU < 6; aU++) KU(UU, uU, FU, tU, aU)
    }

    function NU(UU, uU, FU, tU, aU) {
      for (let gU = 0; gU < 3; gU++) {
        const [pU, NU] = [(gU + 1) % 3, (gU + 2) % 3];
        for (const dU of [-1, 1])
          for (const AU of [-1, 1]) {
            const oU = [FU[0], FU[1], FU[2]];
            oU[pU] += dU * tU[pU] / 2, oU[NU] += AU * tU[NU] / 2;
            const WU = [aU, aU, aU];
            WU[gU] = tU[gU] + aU, nU(UU, uU, oU, WU)
          }
      }
    }

    function dU(UU, uU, FU, gU, pU) {
      for (let nU = 0; nU < 6; nU++)
        for (const NU of [0, 1]) {
          const [dU, AU, oU] = [NU + 2, NU + 1, (NU + 3) % 4], WU = UU.length / 3;
          for (const [uU, aU] of [
              [NU, AU],
              [dU, AU],
              [dU, oU],
              [NU, oU]
            ])
            for (let NU = 0; NU < 3; NU++) {
              const dU = tU[3 * (4 * nU + uU) + NU],
                AU = tU[3 * (4 * nU + aU) + NU];
              UU.push((dU + (AU - dU) * pU) * gU / 2 + FU[NU])
            }
          for (const UU of aU) uU.push(WU + UU)
        }
    }

    function AU(UU, uU, FU) {
      const tU = [uU[0] - UU[0], uU[1] - UU[1], uU[2] - UU[2]],
        aU = [(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2],
        gU = [];
      for (let pU = 0; pU < 3; pU++) {
        const nU = (pU + 1) % 3,
          NU = (pU + 2) % 3;
        for (const dU of [UU[nU], uU[nU]])
          for (const AU of [UU[NU], uU[NU]]) {
            const UU = [0, 0, 0],
              uU = [FU, FU, FU];
            UU[pU] = aU[pU], uU[pU] = tU[pU] + FU, UU[nU] = dU, UU[NU] = AU, gU.push([UU, uU])
          }
      }
      return gU
    }

    function oU(UU, uU, FU) {
      const tU = uU[0][0],
        aU = [],
        gU = [];
      for (const [pU, NU] of uU) nU(aU, gU, [pU[0] - tU[0], pU[1] - tU[1], pU[2] - tU[2]], NU);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function WU(UU, uU, FU, tU) {
      const aU = [],
        gU = [];
      for (const [pU, NU, dU, AU, oU, WU] of uU) nU(aU, gU, [AU + .5, oU + .5, WU + .5], [pU, NU, dU]);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function KU(UU, uU, FU, gU, pU) {
      let [nU, NU, dU] = FU, [AU, oU, WU] = gU;
      const KU = UU.length / 3;
      for (let aU = 4 * pU; aU < 4 * pU + 4; aU++) UU.push(tU[3 * aU] * AU / 2 + nU, tU[3 * aU + 1] * oU / 2 + NU, tU[3 * aU + 2] * WU / 2 + dU);
      for (const tU of aU) uU.push(KU + tU)
    }
  },
  10721: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      g: () => aU
    });
    var tU = FU(25);
    const aU = "localBlockBroken";

    function gU() {
      return {
        onPlayerChangeBlock(UU, uU, FU, gU, pU, nU) {
          "Air" === nU && tU.h.ao(aU)
        }
      }
    }
  },
  42528: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      g: () => gU
    });
    const tU = 1 / .6,
      aU = {
        kind: "smokePuff"
      };
    class gU {
      constructor(UU, uU, FU) {
        this.style = UU, this.capacity = uU, this.half = FU, this.particles = null, this.lastFrame = -1
      }
      emit(UU, uU, FU) {
        let gU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return FU !== this.lastFrame && (this.lastFrame = FU, this.particles || (this.particles = UU.createParticles(function(UU, uU) {
          const [
            [FU, gU, pU],
            [nU, NU, dU]
          ] = UU.colours;
          return {
            texture: UU.soft ? aU : "square_particle",
            capacity: uU,
            minLifeTime: UU.life[0] / tU,
            maxLifeTime: UU.life[1] / tU,
            minEmitPower: UU.power[0] * tU,
            maxEmitPower: UU.power[1] * tU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * tU * tU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [FU, gU, pU, UU.alpha],
              maxColor: [nU, NU, dU, UU.alpha]
            }, {
              timeFraction: 1,
              minColor: [FU, gU, pU, 0],
              maxColor: [nU, NU, dU, 0]
            }],
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: uU,
          half: this.half
        })), this.particles.moveTo(uU, this.half), this.particles.emit(gU), !0)
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
      }
    }
  },
  40203: (UU, uU, FU) => {
    function tU(UU, uU) {
      return null === UU || null === uU ? UU === uU : UU[0] === uU[0] && UU[1] === uU[1] && UU[2] === uU[2]
    }

    function aU(UU) {
      return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
    }
    FU.d(uU, {
      b: () => aU,
      f: () => tU
    })
  },
  41100: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      e: () => LU,
      g: () => CU,
      i: () => KU,
      k: () => oU,
      l: () => nU,
      o: () => bU,
      p: () => NU,
      r: () => WU
    });
    var tU = FU(11412),
      aU = FU(11314);
    const gU = tU.k.map((UU => {
        const uU = (0, tU.j)(UU.source, UU.reach).map((UU => aU.j[UU].id)),
          FU = "water" === UU.family;
        return Object.freeze({
          name: UU.kind,
          family: UU.family,
          reach: UU.reach,
          stepTicks: FU ? 5 : 10,
          slopeDistance: FU ? 4 : 2,
          sourceId: aU.j[UU.source].id,
          fallingId: aU.j[(0, tU.f)(UU.source)].id,
          flowingIds: Object.freeze(uU),
          makesSources: FU,
          stillId: aU.j[UU.still].id
        })
      })),
      pU = new Map;
    for (const vU of gU) pU.set(vU.sourceId, Object.freeze({
      kind: vU,
      state: "source",
      distance: 0
    })), pU.set(vU.fallingId, Object.freeze({
      kind: vU,
      state: "falling",
      distance: 0
    })), vU.flowingIds.forEach(((UU, uU) => {
      pU.set(UU, Object.freeze({
        kind: vU,
        state: "flowing",
        distance: uU + 1
      }))
    }));

    function nU(UU) {
      return gU.find((uU => uU.name === UU))
    }

    function NU(UU) {
      return null === UU ? void 0 : pU.get(UU)
    }
    const dU = new Uint8Array(65536);
    for (const [vU, iU] of pU) dU[vU] = "source" === iU.state ? 1 : 2;
    const AU = new Map;
    for (const vU of gU) AU.set(vU.stillId, vU.family);

    function oU(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = NU(UU)) || void 0 === FU ? void 0 : FU.kind.family) && void 0 !== uU ? uU : WU(UU)
    }

    function WU(UU) {
      var uU;
      return null === UU ? null : null !== (uU = AU.get(UU)) && void 0 !== uU ? uU : null
    }
    aU.j.Obsidian.id, aU.j["Messy Stone"].id;

    function KU(UU) {
      return gU.filter((uU => uU.family === UU)).flatMap((UU => [UU.stillId, UU.sourceId, UU.fallingId, ...UU.flowingIds]))
    }
    const xU = 64,
      LU = 48,
      eU = 15;

    function bU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let UU = 0;
        for (const uU of gU) UU = Math.max(UU, uU.stillId, uU.sourceId, uU.fallingId, ...uU.flowingIds);
        return UU
      }() + 1;
      const uU = new Uint8Array(UU);
      for (const tU of gU) {
        const aU = ("water" === tU.family ? 1 : 2) << 4;
        for (const FU of [tU.stillId, tU.sourceId]) FU < UU && (uU[FU] = aU);
        for (const gU of [tU.fallingId, ...tU.flowingIds]) gU < UU && (uU[gU] = aU | xU | ("flowing" !== (FU = pU.get(gU)).state ? 0 : 2 + Math.round(12 * FU.distance / FU.kind.reach)))
      }
      var FU;
      return uU
    }
    let qU = null;

    function CU() {
      return qU ??= bU(), qU
    }
  },
  6484: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => tU,
      i: () => gU,
      k: () => NU,
      m: () => pU
    });
    const tU = ["sine", "triangle", "square", "sawtooth"],
      aU = 55,
      gU = {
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
      return "string" !== typeof UU ? UU : Object.hasOwn(gU, UU) ? gU[UU] : null
    }

    function nU(UU, uU, FU) {
      return Math.min(FU, Math.max(uU, UU))
    }

    function NU(UU) {
      const uU = nU(UU.durationMs, 10, 500),
        FU = nU(UU.attackMs, 0, uU),
        {
          intonation: aU
        } = UU;
      return {
        waveform: tU.includes(UU.waveform) ? UU.waveform : "sine",
        pitchHz: nU(UU.pitchHz, 20, 4e3),
        glideSemitones: nU(UU.glideSemitones, -24, 24),
        durationMs: uU,
        attackMs: FU,
        releaseMs: nU(UU.releaseMs, 0, uU - FU),
        lowpassHz: null === UU.lowpassHz ? null : nU(UU.lowpassHz, 20, 2e4),
        volume: nU(UU.volume, 0, 2),
        intonation: {
          variationSemitones: nU(aU.variationSemitones, 0, 6),
          declineSemitones: nU(aU.declineSemitones, 0, 12),
          questionRiseSemitones: nU(aU.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: nU(aU.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: nU(UU.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);