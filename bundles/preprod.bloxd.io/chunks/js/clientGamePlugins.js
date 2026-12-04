export const id = 36;
export const ids = [36];
export const modules = {
  41029: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      f: () => KF,
      h: () => rF,
      k: () => sF,
      l: () => uF,
      n: () => iF,
      o: () => bF,
      s: () => oF,
      v: () => AF
    });
    const KF = 1.001,
      sF = .501,
      AF = .025,
      uF = .75,
      iF = .375,
      bF = 1 - (1 - uF) / (1 - iF);

    function oF(FF) {
      return FF * (1 - iF) / (1 - iF * FF)
    }
    const rF = .08,
      GF = 4;

    function kF() {
      const FF = sF,
        cF = AF,
        IF = FF - cF / 2,
        KF = (2 * FF - 2 * cF) / (2 * GF - 1),
        uF = [];
      for (const sF of [-IF, IF])
        for (const AF of [-IF, IF])
          for (let IF = 0; IF < GF; IF++) {
            const iF = -FF + cF + KF * (2 * IF + .5);
            uF.push([KF, cF, cF, iF, sF, AF]), uF.push([cF, KF, cF, sF, iF, AF]), uF.push([cF, cF, KF, sF, AF, iF])
          }
      for (const sF of [-IF, IF])
        for (const FF of [-IF, IF])
          for (const KF of [-IF, IF]) uF.push([cF, cF, cF, sF, FF, KF]);
      return uF
    }
  },
  42191: (FF, cF, IF) => {
    function KF(FF) {
      return void 0 === FF ? void 0 : [FF[0], FF[1], FF[2]]
    }

    function sF(FF) {
      const cF = FF.particles;
      return {
        opts: {
          texture: cF.texture,
          capacity: cF.capacity,
          minLifeTime: cF.minLifeTime,
          maxLifeTime: cF.maxLifeTime,
          minSize: cF.minSize,
          maxSize: cF.maxSize,
          minEmitPower: cF.minEmitPower,
          maxEmitPower: cF.maxEmitPower,
          emitRate: cF.emitRate,
          gravity: KF(cF.gravity),
          dir1: KF(cF.dir1),
          dir2: KF(cF.dir2),
          colorGradients: cF.colorGradients,
          blendMode: cF.blendMode
        },
        half: [cF.width / 2, cF.height / 2, cF.depth / 2]
      }
    }
    IF.d(cF, {
      d: () => sF
    })
  },
  42186: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => KF
    });
    const KF = 130,
      sF = {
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
          hat_37: 151,
          hat_38: 168,
          hat_39: 172,
          hat_40: 141,
          hat_41: 144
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
          head_21_4: 131,
          head_26: 137
        },
        back: {
          back_11: 135
        }
      }
  },
  40278: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      d: () => oF,
      e: () => bF,
      g: () => uF
    });
    var KF = IF(147);
    const sF = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      AF = "PetRoot";
    let uF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      iF = sF;
    new Map, new Map, new Map;

    function bF(FF) {
      var cF;
      return null !== (cF = (0, KF.d)(uF, FF)) && void 0 !== cF ? cF : null
    }

    function oF(FF) {
      var cF;
      return null !== (cF = (0, KF.d)(iF, FF)) && void 0 !== cF ? cF : null
    }
  },
  42180: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      i: () => oF,
      l: () => bF,
      m: () => GF
    });
    var KF = IF(147),
      sF = IF(3444),
      AF = IF(42186);
    const uF = ["hat", "head"];
    class iF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = FF, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.TB = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(FF) {
        var cF;
        const {
          feet: IF,
          heading: KF,
          tuning: sF
        } = FF, AF = Math.min(Math.max(FF.dt, 0), .1), {
          pose: uF,
          TB: iF,
          target: oF
        } = this;
        if (this.started && AF > 0) {
          const FF = Math.hypot(IF[0] - this.lastFeet[0], IF[1] - this.lastFeet[1], IF[2] - this.lastFeet[2]);
          this.speed += (FF / AF - this.speed) * Math.min(AF / .15, 1)
        }
        this.lastFeet[0] = IF[0], this.lastFeet[1] = IF[1], this.lastFeet[2] = IF[2];
        const rF = this.speed > .3;
        this.stillS = rF ? 0 : this.stillS + AF;
        const kF = this.stillS >= .6 && !this.tricking(sF) ? "perched" : "flying";
        "flying" === kF && "perched" === uF.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += AF, this.stepTrick(sF, "flying" === kF && rF && this.sinceTakeOffS >= .4, AF), uF.mode = kF, uF.moving = rF;
        const QF = Math.sin(KF),
          YF = Math.cos(KF);
        "perched" === kF ? (GF(oF, IF, sF.perchOffset, QF, YF), oF[1] += FF.headTopY - IF[1]) : (GF(oF, IF, sF.followOffset, QF, YF), oF[1] += bF(sF, FF.timeS));
        const {
          pos: zF
        } = uF, BF = Math.hypot(oF[0] - zF[0], oF[1] - zF[1], oF[2] - zF[2]);
        if (!this.started || BF > 8 || "perched" === kF && (this.perchLocked || BF < .05)) this.perchLocked = this.started && "perched" === kF, zF[0] = oF[0], zF[1] = oF[1], zF[2] = oF[2], iF[0] = iF[1] = iF[2] = 0;
        else {
          const FF = sF.followStiffness;
          for (let cF = 0; cF < 3; cF++) iF[cF] += (FF * FF * (oF[cF] - zF[cF]) - 2 * FF * iF[cF]) * AF, zF[cF] += iF[cF] * AF
        }
        const JF = KF + sF.yawOffset;
        var SF;
        return this.started ? uF.yaw += ((SF = JF - uF.yaw) - 2 * Math.PI * Math.round(SF / (2 * Math.PI))) * Math.min(8 * AF, 1) : uF.yaw = JF, this.started = !0, uF.seated = "perched" === kF && this.perchLocked, uF.clip = null === (cF = sF.clips) || void 0 === cF ? void 0 : cF[this.sF(kF, sF)], uF
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(FF) {
        return void 0 !== FF.trick && this.trickS < FF.trick.lengthS
      }
      stepTrick(FF, cF, IF) {
        var KF;
        this.trickS += IF;
        const {
          trick: sF
        } = FF;
        sF && void 0 !== (null === (KF = FF.clips) || void 0 === KF ? void 0 : KF.trick) && cF && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(sF)), this.untilTrickS -= IF, this.untilTrickS <= 0 && !this.tricking(FF) && (this.trickS = 0, this.untilTrickS = this.trickGap(sF)))
      }
      trickGap(FF) {
        let {
          minGapS: cF,
          maxGapS: IF
        } = FF;
        return cF + (IF - cF) * this.random()
      }
      sF(FF, cF) {
        return "perched" === FF ? this.perchLocked ? "perch" : "land" : this.tricking(cF) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function bF(FF, cF) {
      return FF.bobAmplitude * Math.sin(2 * Math.PI * FF.bobHz * cF)
    }

    function oF(FF, cF) {
      let IF = AF.f;
      for (const iF of uF) {
        const uF = FF[iF];
        if (void 0 === uF) continue;
        const bF = (0, KF.d)(AF.b[iF], uF);
        void 0 !== bF && bF > IF && !rF((0, KF.d)(sF.d[iF], uF), cF) && (IF = bF)
      }
      return (IF - AF.f) / 64
    }

    function rF(FF, cF) {
      var IF;
      const KF = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.attachments) && void 0 !== IF ? IF : [];
      return KF.length > 0 && KF.every((FF => {
        var IF, KF;
        return null !== (IF = null === (KF = FF.hideOnArmourPartsEquip) || void 0 === KF ? void 0 : KF.some(cF)) && void 0 !== IF && IF
      }))
    }

    function GF(FF, cF, IF, KF, sF) {
      const [AF, uF, iF] = IF;
      FF[0] = cF[0] + AF * sF + iF * KF, FF[1] = cF[1] + uF, FF[2] = cF[2] - AF * KF + iF * sF
    }
  },
  6549: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => TF,
      h: () => PF
    });
    var KF = IF(6555),
      sF = IF(440);
    const AF = 120,
      uF = 260,
      iF = 1.15,
      bF = 1.2,
      oF = 2,
      rF = 1.08,
      GF = .8,
      kF = .95,
      QF = 8,
      YF = "[\"')\\]\u300d\u300f\uff09]*",
      zF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${YF}$`),
      BF = new RegExp(`[?\uff1f]${YF}$`),
      JF = new RegExp(`[!\uff01]${YF}$`),
      SF = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      VF = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      tF = new RegExp(`[${VF}]`),
      RF = new RegExp(`[${VF}]|[^${VF}]+`, "g"),
      pF = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function fF(FF) {
      let cF = 2166136261;
      for (let IF = 0; IF < FF.length; IF++) cF ^= FF.charCodeAt(IF), cF = Math.imul(cF, 16777619);
      return (cF >>> 0) / 4294967295 * 2 - 1
    }

    function MF(FF) {
      var cF;
      if (tF.test(FF)) return 1;
      const IF = FF.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        KF = IF.replace(/[^0-9]/g, "");
      if (KF.length > 0 && !/\p{L}/u.test(IF)) return Math.min(KF.length, 4);
      const sF = null !== (cF = IF.match(pF)) && void 0 !== cF ? cF : [];
      if (0 === sF.length) {
        var AF, uF;
        const FF = null !== (AF = null === (uF = IF.match(/\p{L}/gu)) || void 0 === uF ? void 0 : uF.length) && void 0 !== AF ? AF : 0;
        return 0 === FF ? 0 : Math.min(Math.max(1, Math.round(FF / 2.5)), QF)
      }
      const iF = IF.replace(/[^\p{L}]/gu, ""),
        bF = sF.length > 1 && "e" === sF.at(-1) && iF.endsWith("e") && !iF.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(FF.replace(/[^\p{L}]/gu, ""));
      return Math.min(sF.length - (bF ? 1 : 0), QF)
    }

    function eF(FF) {
      return FF.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function DF(FF) {
      const cF = FF.replace(/[^\p{L}]/gu, "");
      return cF.length >= 2 && cF === cF.toUpperCase() && cF !== cF.toLowerCase()
    }

    function LF(FF, cF) {
      var IF;
      const QF = cF && (0, KF.k)(cF),
        YF = null !== (IF = null === QF || void 0 === QF ? void 0 : QF.syllableMs) && void 0 !== IF ? IF : KF.b,
        VF = function(FF) {
          const cF = [];
          for (const KF of (0, sF.oc)(FF))
            if ("string" === typeof KF)
              for (const FF of KF.split(/(\s+)/)) {
                if ("" === FF) continue;
                if (/^\s+$/.test(FF)) {
                  cF.push({
                    kind: "space",
                    text: FF
                  });
                  continue
                }
                if (!tF.test(FF)) {
                  cF.push({
                    kind: "word",
                    text: FF,
                    delayMs: 0
                  });
                  continue
                }
                let KF = !0;
                for (const sF of null !== (IF = FF.match(RF)) && void 0 !== IF ? IF : []) {
                  var IF;
                  const FF = cF.at(-1);
                  KF || "word" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || tF.test(sF) || /[\p{L}\p{N}]/u.test(sF) ? (KF || cF.push({
                    kind: "space",
                    text: "\u200b"
                  }), cF.push({
                    kind: "word",
                    text: sF,
                    delayMs: 0
                  }), KF = !1) : FF.text += sF
                }
              } else cF.push({
                kind: "icon",
                text: KF.icon,
                delayMs: 0
              });
          return cF
        }(FF),
        pF = [];
      let LF = [];
      for (const KF of VF) "space" !== KF.kind && (LF.push(KF), zF.test(KF.text) && (pF.push(LF), LF = []));
      pF.push(LF);
      const CF = [];
      let xF = 0;
      for (const KF of pF) {
        var aF, qF;
        const FF = null !== (aF = null === (qF = KF.at(-1)) || void 0 === qF ? void 0 : qF.text) && void 0 !== aF ? aF : "",
          cF = BF.test(FF),
          IF = JF.test(FF),
          sF = KF.map((FF => "word" === FF.kind ? MF(FF.text) : 1)),
          VF = sF.findLastIndex((FF => FF > 0));
        for (const [BF, JF] of KF.entries()) {
          const FF = "word" === JF.kind,
            KF = sF[BF];
          JF.delayMs = xF;
          for (let sF = 0; QF && sF < KF; sF++) {
            const {
              intonation: AF
            } = QF;
            let uF = VF > 0 ? -AF.declineSemitones * (BF / VF) : 0;
            uF += fF(`${eF(JF.text)}|${sF}`) * AF.variationSemitones;
            const zF = Math.min(1, AF.variationSemitones);
            let SF = QF.glideSemitones,
              tF = 1;
            IF && (uF += AF.exclaimLiftSemitones, tF *= iF), cF && BF === VF && (uF += AF.questionRiseSemitones * (KF > 1 ? .5 + .5 * sF / (KF - 1) : 1), sF === KF - 1 && (SF = Math.abs(SF) + AF.questionRiseSemitones / 2)), FF && DF(JF.text) && (uF += oF * zF, tF *= bF), KF > 1 && 0 === sF && (uF += GF * zF, tF *= rF), CF.push({
              atMs: xF + sF * YF,
              semitones: uF,
              glideSemitones: SF,
              durationMs: sF < KF - 1 ? Math.min(QF.durationMs, YF * kF) : QF.durationMs,
              level: tF
            })
          }
          xF += KF * YF + (zF.test(JF.text) ? uF : SF.test(JF.text) ? AF : 0)
        }
      }
      return {
        pieces: VF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
          kind: "icon",
          icon: FF.text,
          delayMs: FF.delayMs
        } : {
          kind: "word",
          text: FF.text,
          delayMs: FF.delayMs
        })),
        blips: CF
      }
    }
    var CF = IF(1393),
      xF = IF(1442),
      aF = IF(2306);

    function qF(FF) {
      if ("string" === typeof FF) return FF;
      const cF = xF.h.get().getCurrentLanguageCode();
      return (0, CF.s)(cF, FF.translationKey, (0, CF.q)(FF.params, aF.c.shown))
    }

    function PF(FF) {
      const cF = void 0 === FF.voice ? null : (0, KF.m)(FF.voice),
        IF = cF && (0, KF.k)(cF);
      return {
        plan: LF(qF(FF.line), IF),
        synth: IF
      }
    }

    function TF(FF) {
      const cF = [];
      let IF = [];
      for (const [sF, AF] of FF.entries()) {
        var KF;
        "space" === AF.kind && (" " !== AF.text || "icon" !== (null === (KF = FF[sF + 1]) || void 0 === KF ? void 0 : KF.kind)) ? (IF.length > 0 && cF.push(IF), cF.push([AF]), IF = []) : IF.push(AF)
      }
      return IF.length > 0 && cF.push(IF), cF
    }
  },
  6560: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      f: () => GF
    });
    var KF = IF(6568),
      sF = IF(26);
    const AF = .25,
      uF = .85,
      iF = .02,
      bF = .01;

    function oF(FF, cF, IF, KF, sF, AF, iF) {
      const {
        waveform: bF,
        pitchHz: oF,
        attackMs: rF,
        releaseMs: GF,
        lowpassHz: kF
      } = IF, QF = sF + KF.durationMs / 1e3, YF = oF * 2 ** (KF.semitones / 12), zF = FF.createOscillator();
      zF.type = bF, zF.frequency.setValueAtTime(YF, sF), zF.frequency.exponentialRampToValueAtTime(YF * 2 ** (KF.glideSemitones / 12), QF);
      const BF = sF + Math.min(rF, KF.durationMs) / 1e3,
        JF = FF.createGain();
      JF.gain.setValueAtTime(0, sF), JF.gain.linearRampToValueAtTime(AF, BF), JF.gain.linearRampToValueAtTime(AF * uF, Math.max(BF, QF - GF / 1e3)), JF.gain.linearRampToValueAtTime(0, QF);
      const SF = [zF];
      if (null !== kF) {
        const cF = FF.createBiquadFilter();
        cF.type = "lowpass", cF.frequency.value = kF, SF.push(cF)
      }
      SF.push(JF, cF);
      for (let uF = 1; uF < SF.length; uF++) SF[uF - 1].connect(SF[uF]);
      return zF.onended = () => {
        for (const FF of SF.slice(0, -1)) FF.disconnect();
        iF()
      }, zF.start(sF), zF.stop(QF), zF
    }

    function rF(FF, cF, IF, KF, sF, uF) {
      if (0 === KF.length) return uF(), () => {};
      const rF = AF * IF.volume * sF,
        GF = FF.createGain();
      GF.connect(cF);
      const kF = FF.currentTime + iF,
        QF = new Set;
      for (const AF of KF) {
        const cF = oF(FF, GF, IF, AF, kF + AF.atMs / 1e3, rF * AF.level, (() => {
          QF.delete(cF), 0 === QF.size && (GF.disconnect(), uF())
        }));
        QF.add(cF)
      }
      return () => {
        const cF = FF.currentTime;
        GF.gain.setTargetAtTime(0, cF, bF);
        for (const FF of QF) try {
          FF.stop(cF + 5 * bF)
        } catch {}
      }
    }

    function GF(FF, cF) {
      var IF;
      const AF = KF.Howler.ctx,
        uF = KF.Howler.masterGain;
      if (!AF || !uF || !sF.c.get("soundOnFromAd")) return () => {};
      const iF = KF.Howler;
      return null === (IF = iF._autoResume) || void 0 === IF || IF.call(iF), rF(AF, uF, FF, cF, sF.c.get("soundVolume"), (() => {
        var FF;
        null === (FF = iF._autoSuspend) || void 0 === FF || FF.call(iF)
      }))
    }
  },
  42167: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      closeClientGame: () => mc,
      createDefaultClientPlugins: () => hc
    });
    var KF = IF(450);

    function sF() {
      let FF;
      return {
        onCreate(cF) {
          FF = cF
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(cF, IF, sF, AF, uF, iF) {
          var bF, oF;
          if ("Iron Chest" !== FF.getMetaInfo(uF).rootName) return;
          if (!FF.hasEffect(cF, "Thief")) return;
          const rF = FF.getBlockData(IF, sF, AF);
          return FF.getPlayerDbId(cF) !== (null === rF || void 0 === rF || null === (bF = rF.persisted) || void 0 === bF || null === (oF = bF.shared) || void 0 === oF ? void 0 : oF.ownerDbId) ? (FF.sendMessage(cF, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: KF.M.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var AF = IF(3339),
      uF = IF(771);
    const iF = 8.4,
      bF = 1e-4,
      oF = .15,
      rF = .04,
      GF = [.12, .04, .12],
      kF = 26,
      QF = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: bF,
        maxLifeTime: bF,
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
        blendMode: AF.g.Standard
      },
      YF = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: kF,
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
        blendMode: AF.g.Standard
      },
      zF = [0, 0, 0],
      BF = [0, 0, 0];

    function JF(FF) {
      const cF = new Map;
      let IF = null;

      function KF(FF) {
        var cF, IF;
        null === (cF = FF.bubbles) || void 0 === cF || cF.stop(), null === (IF = FF.fish) || void 0 === IF || IF.stop()
      }

      function sF(IF) {
        if (!IF.readDrawnPosition(FF, BF)) {
          for (const FF of cF.values()) {
            var KF;
            null === (KF = FF.bubbles) || void 0 === KF || KF.setEmitRate(0)
          }
          return
        }
        const sF = performance.now();
        for (const [FF, uF] of cF) {
          var AF;
          if (null === (AF = uF.bubbles) || void 0 === AF || AF.setEmitRate(0), !IF.readDrawnPosition(FF, zF)) continue;
          if (!((zF[0] - BF[0]) ** 2 + (zF[1] - BF[1]) ** 2 + (zF[2] - BF[2]) ** 2 < 900)) continue;
          const cF = Math.max(0, uF.biteAt - sF),
            KF = uF.approachDurationMs > 0 ? Math.min(1, 1 - cF / uF.approachDurationMs) : 1,
            bF = (uF.approachDurationMs - cF) / 1e3,
            JF = uF.phase + .25 * Math.sin(1.7 * bF + uF.phase),
            SF = Math.min(uF.approachDurationMs / 3e3 * 2.8, iF) * (1 - KF) * (1 + .15 * Math.sin(2.1 * bF + uF.phase)),
            VF = Math.min(1, 4 * (1 - KF)),
            tF = (.45 * Math.sin(4.1 * bF + uF.phase) + .18 * Math.sin(9.7 * bF + 2 * uF.phase)) * VF,
            RF = zF[0] + Math.cos(JF) * SF - Math.sin(JF) * tF,
            pF = Math.ceil(uF.surfaceY),
            fF = zF[2] + Math.sin(JF) * SF + Math.cos(JF) * tF,
            {
              fishAt: MF,
              bubblesAt: eF
            } = uF;
          MF[0] = eF[0] = RF, MF[1] = pF + oF, eF[1] = pF + rF, MF[2] = eF[2] = fF, uF.fish ??= IF.createParticles(QF, {
            pos: MF
          }), uF.fish.moveTo(MF), uF.fish.emit(1), uF.bubbles ??= IF.createParticles(YF, {
            pos: eF,
            half: GF
          }), uF.bubbles.moveTo(eF), uF.bubbles.setEmitRate(kF + 32 * (.5 + .5 * Math.sin(9 * bF + uF.phase)) ** 4 + 13 * KF)
        }
      }
      return {
        onCreate(FF) {
          IF = FF
        },
        onAfterRender() {
          IF && sF(IF)
        },
        onClose() {
          for (const FF of cF.values()) KF(FF);
          cF.clear(), IF = null
        },
        onReceivedMessageFromServer(FF, IF) {
          if (FF !== uF.y) return;
          const {
            hookId: sF,
            waiting: AF
          } = IF;
          if (AF) cF.has(sF) || cF.set(sF, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + AF.remainingMs,
            approachDurationMs: AF.durationMs,
            surfaceY: AF.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const FF = cF.get(sF);
            FF && KF(FF), cF.delete(sF)
          }
        }
      }
    }
    var SF = IF(6560),
      VF = IF(6549);

    function tF(FF) {
      let cF, IF = null,
        KF = null;
      const sF = () => {
        var FF;
        null === (FF = KF) || void 0 === FF || FF(), KF = null
      };
      return {
        onCreate(KF) {
          cF = KF, IF = cF.getClientOption(FF, "dialogue")
        },
        onAfterRender() {
          if (!cF) return;
          const AF = cF.getClientOption(FF, "dialogue");
          if (AF === IF) return;
          if (IF = AF, sF(), !AF || !1 === AF.animateIn) return;
          const {
            plan: uF,
            synth: iF
          } = (0, VF.h)(AF);
          iF && (KF = (0, SF.f)(iF, uF.blips))
        },
        onClose: sF
      }
    }
    var RF = IF(42176);
    const pF = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      fF = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      MF = [0, 1, 2, 0, 2, 3];

    function eF(FF, cF, IF) {
      var KF;
      let [sF, AF, uF] = cF;
      if (FF.hasPackModel("Furnace")) return null;
      const iF = ((null !== (KF = FF.getMetaInfo(IF).rot) && void 0 !== KF ? KF : 1) - 1) * Math.PI / 2,
        bF = Math.PI + iF,
        oF = Math.cos(bF),
        rF = Math.sin(bF),
        GF = [];
      for (const [YF, zF] of pF) GF.push(YF * oF, zF, -YF * rF);
      const kF = {
          positions: GF,
          indices: MF,
          uvs: fF
        },
        QF = [sF + .5 + .51 * Math.sin(iF), AF + .375, uF + .5 + .51 * Math.cos(iF)];
      return FF.createGameMesh(kF, {
        kind: "furnaceFire"
      }, QF)
    }

    function DF(FF) {
      return Math.floor(FF / 200) % 3
    }

    function LF(FF, cF, IF) {
      FF.setGameMesh(cF, {
        uvOffset: [0, IF / 3]
      })
    }
    const CF = [.12, .025, .12],
      xF = [{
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
          blendMode: AF.g.Standard,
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
          blendMode: AF.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class aF {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(FF, cF) {
        const IF = FF.getBlockId(cF[0], cF[1], cF[2]);
        if ("Furnace" !== FF.getMetaInfo(IF).rootName) return;
        const KF = performance.now();
        let sF = this.smokes.find((FF => FF.pos[0] === cF[0] && FF.pos[1] === cF[1] && FF.pos[2] === cF[2] && FF.Ur === IF));
        if (sF || (sF = {
            pos: [cF[0], cF[1], cF[2]],
            Ur: IF,
            endMs: KF,
            lastBurstMs: -1 / 0,
            pending: new Array(xF.length).fill(0),
            fire: eF(FF, cF, IF)
          }, this.smokes.push(sF), null !== sF.fire && (LF(FF, sF.fire, DF(KF)), this.shownFireFrame = -1)), sF.endMs = KF + 6e3, this.smokes.length > 4) {
          const cF = this.smokes.reduce(((FF, cF) => cF.endMs < FF.endMs ? cF : FF));
          qF(FF, cF), this.smokes.splice(this.smokes.indexOf(cF), 1)
        }
        KF - sF.lastBurstMs >= 300 && (sF.lastBurstMs = KF, xF.forEach(((FF, cF) => {
          sF.pending[cF] += FF.style.count
        })))
      }
      onAfterRender(FF, cF) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const IF = performance.now();
        this.smokes = this.smokes.filter((cF => {
          const [KF, sF, AF] = cF.pos, uF = IF < cF.endMs && FF.getBlockId(KF, sF, AF) === cF.Ur;
          return uF || qF(FF, cF), uF
        }));
        const KF = DF(IF);
        if (KF !== this.shownFireFrame) {
          this.shownFireFrame = KF;
          for (const cF of this.smokes) null !== cF.fire && LF(FF, cF.fire, KF)
        }
        if (!FF.particlesEnabled()) {
          for (const FF of this.smokes) FF.pending.fill(0);
          return
        }
        const sF = Math.min(cF, 250) / 1e3;
        for (const AF of this.smokes) {
          const [cF, KF, uF] = AF.pos;
          if (0 !== FF.getBlockId(cF, KF + 1, uF)) {
            AF.pending.fill(0);
            continue
          }
          const iF = (AF.endMs - IF) / 6e3,
            bF = this.centre;
          bF[0] = cF + .5, bF[1] = KF + 1.275, bF[2] = uF + .5, xF.forEach(((cF, IF) => {
            AF.pending[IF] += cF.perSecond * iF * sF;
            const KF = Math.floor(AF.pending[IF]);
            KF > 0 && this.emit(FF, IF, bF, KF) && (AF.pending[IF] -= KF)
          }))
        }
      }
      dispose(FF) {
        for (const IF of this.smokes) qF(FF, IF);
        this.smokes = [];
        for (const IF of null !== (cF = this.puffers) && void 0 !== cF ? cF : []) {
          var cF;
          IF.dispose()
        }
        this.puffers = null
      }
      emit(FF, cF, IF, KF) {
        return this.puffers ??= xF.map((FF => {
          let {
            style: cF,
            perSecond: IF
          } = FF;
          const KF = (cF.count / .3 + IF) * cF.life[1];
          return new RF.e(cF, Math.ceil(4 * KF), CF)
        })), this.puffers[cF].emit(FF, IF, this.renderFrame, KF)
      }
    }

    function qF(FF, cF) {
      null !== cF.fire && (FF.disposeGameMesh(cF.fire), cF.fire = null)
    }

    function PF() {
      let FF;
      const cF = new aF;
      return {
        onCreate(cF) {
          FF = cF
        },
        onReceivedMessageFromServer(IF, KF) {
          IF === uF.B && cF.start(FF, KF)
        },
        onAfterRender(IF) {
          cF.onAfterRender(FF, IF)
        },
        onClose() {
          cF.dispose(FF)
        }
      }
    }
    var TF = IF(879),
      dF = IF(40278),
      XF = IF(42180),
      yF = IF(42191);
    class lF {
      constructor(FF, cF, IF) {
        this.api = FF, this.wearer = cF, this.name = IF, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new XF.e, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new HF(FF)
      }
      update(FF) {
        var cF;
        const IF = (0, dF.e)(this.name);
        if (!IF) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === IF.model && this.madeFrom.scale === IF.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(IF.model, IF.scale), this.madeFrom = IF, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(FF.drawn && !FF.ownFirstPerson)) return this.trail.update(this.trailOf(IF), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const KF = this.motion.step({
          dt: FF.dt,
          feet: FF.feet,
          heading: FF.heading,
          headTopY: FF.headTopY + this.rise,
          tuning: IF,
          timeS: FF.timeS
        });
        this.model.setPose(KF.pos, KF.yaw + Math.PI), this.model.setClip(null !== (cF = KF.clip) && void 0 !== cF ? cF : null);
        const sF = KF.seated ? IF : null;
        sF !== this.perchedWith && (this.perchedWith = sF, this.setPerch()), this.setShown(!0), this.raiseNametag(IF.nametagRaise + this.rise), this.trail.update(this.trailOf(IF), "flying" === KF.mode && KF.moving ? KF.pos : null, KF.yaw)
      }
      allowTrail(FF) {
        this.trailAllowed = FF
      }
      wearOver(FF) {
        FF !== this.rise && (this.rise = FF, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(FF) {
        var cF;
        return this.trailAllowed && null !== (cF = FF.trail) && void 0 !== cF ? cF : null
      }
      raiseNametag(FF) {
        FF !== this.raised && (this.raised = FF, this.api.setNametagOffset(this.wearer, FF))
      }
      freeModel() {
        var FF;
        null === (FF = this.model) || void 0 === FF || FF.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var FF;
        const cF = this.perchedWith;
        var IF;
        if (!cF) return void(null === (IF = this.model) || void 0 === IF || IF.setPerch(null));
        const [KF, sF, AF] = cF.perchOffset;
        null === (FF = this.model) || void 0 === FF || FF.setPerch({
          FF: this.wearer,
          offset: [KF, sF + this.rise, AF],
          yaw: cF.yawOffset
        })
      }
      setShown(FF) {
        this.model && FF !== this.shown && (this.shown = FF, this.model.setVisible(FF))
      }
    }
    class HF {
      constructor(FF) {
        this.api = FF, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(FF, cF, IF) {
        if (FF !== this.madeFrom && this.stop(), !FF) return;
        if (cF) {
          const {
            centre: KF
          } = this;
          if ((0, XF.m)(KF, cF, FF.offset, Math.sin(IF), Math.cos(IF)), this.particles) this.particles.moveTo(KF, this.half);
          else {
            const cF = (0, yF.d)(FF);
            this.half = cF.half, this.particles = this.api.createParticles(cF.opts, {
              pos: KF,
              half: cF.half
            }), this.madeFrom = FF, this.emitting = !0
          }
        }
        const KF = null !== cF;
        this.particles && KF !== this.emitting && (this.emitting = KF, this.particles.setEmitRate(KF ? FF.particles.emitRate : 0))
      }
      stop() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class OF {
      constructor(FF, cF) {
        this.name = cF, this.particles = void 0, this.particles = new HF(FF)
      }
      update(FF) {
        const cF = (0, dF.d)(this.name),
          IF = null !== cF && (FF.ownFirstPerson ? cF.ownInFirstPerson : FF.drawn);
        this.particles.update(cF, IF ? FF.feet : null, FF.heading)
      }
      stop() {
        this.particles.stop()
      }
    }
    const UF = .25,
      hF = 48,
      mF = 4,
      nF = 24,
      ZF = 12,
      jF = 12,
      NF = .6,
      wF = 1 / TF.g.playerEyeToHeightRatio;

    function EF(FF, cF, IF) {
      const KF = FF.filter((FF => FF[cF] <= hF));
      return KF.sort(((FF, IF) => FF[cF] - IF[cF])), new Set(KF.slice(0, IF).map((FF => FF.id)))
    }

    function gF() {
      let FF;
      const cF = new Map;
      let IF = 0,
        KF = 0;
      const sF = [0, 0, 0],
        AF = {
          feet: sF,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function uF(FF) {
        var cF, IF;
        null === (cF = FF.pet) || void 0 === cF || cF.dispose(), null === (IF = FF.aura) || void 0 === IF || IF.stop()
      }

      function iF(cF, IF) {
        var KF, uF;
        const {
          id: iF
        } = cF, bF = FF.readDrawnPosition(iF, sF) ? FF.getDrawnHeading(iF) : null, oF = null === bF ? null : FF.getDrawnEyeHeight(iF);
        if (null === bF || null === oF) AF.drawn = !1, AF.ownFirstPerson = !1;
        else {
          const cF = IF.cameraPosition;
          AF.heading = bF, AF.headTopY = sF[1] + oF * wF, AF.drawn = FF.isAlive(iF) && FF.isEntityDrawn(iF), AF.ownFirstPerson = FF.isLocalPlayer(iF) && FF.isAlive(iF) && Math.hypot(cF[0] - sF[0], cF[1] - sF[1] - oF, cF[2] - sF[2]) < NF
        }
        null === (KF = cF.pet) || void 0 === KF || KF.update(AF), null === (uF = cF.aura) || void 0 === uF || uF.update(AF)
      }
      return {
        onCreate(cF) {
          FF = cF
        },
        onAfterRender(bF, oF) {
          const rF = bF / 1e3;
          KF += rF, IF -= rF, IF <= 0 && (IF = UF, function(IF) {
            const KF = [];
            for (const uF of FF.getPlayerIds()) {
              const AF = FF.getPlayerCosmetics(uF);
              if (!AF) continue;
              const iF = void 0 !== AF.pet && (0, dF.e)(AF.pet) ? AF.pet : null,
                bF = void 0 !== AF.aura && (0, dF.d)(AF.aura) ? AF.aura : null;
              if (null === iF && null === bF || !FF.readDrawnPosition(uF, sF)) continue;
              const oF = Math.hypot(sF[0] - IF[0], sF[1] - IF[1], sF[2] - IF[2]),
                rF = cF.get(uF);
              KF.push({
                id: uF,
                pet: iF,
                aura: bF,
                rise: null === iF ? 0 : (0, XF.i)(AF, (cF => FF.isArmourPartWorn(uF, cF))),
                petDist: null === iF ? 1 / 0 : oF - (null !== rF && void 0 !== rF && rF.pet ? mF : 0),
                auraDist: null === bF ? 1 / 0 : oF - (null !== rF && void 0 !== rF && rF.aura ? mF : 0)
              })
            }
            const AF = EF(KF, "petDist", nF),
              iF = FF.particlesEnabled(),
              bF = iF ? EF(KF, "auraDist", ZF) : new Set,
              oF = iF ? EF(KF.filter((FF => {
                var cF;
                return null !== FF.pet && AF.has(FF.id) && void 0 !== (null === (cF = (0, dF.e)(FF.pet)) || void 0 === cF ? void 0 : cF.trail)
              })), "petDist", jF) : new Set,
              rF = new Set;
            for (const {
                id: sF,
                pet: uF,
                aura: VF,
                rise: tF
              }
              of KF) {
              var GF, kF, QF, YF, zF;
              const IF = null !== (GF = cF.get(sF)) && void 0 !== GF ? GF : {
                  id: sF,
                  pet: null,
                  aura: null
                },
                KF = AF.has(sF) ? uF : null,
                iF = bF.has(sF) ? VF : null;
              var BF, JF, SF;
              (null === (kF = IF.pet) || void 0 === kF ? void 0 : kF.name) !== KF ? (null === (BF = IF.pet) || void 0 === BF || BF.dispose(), IF.pet = null === KF ? null : new lF(FF, sF, KF)) : null === (JF = IF.pet) || void 0 === JF || JF.refreshNametag(), null === (QF = IF.pet) || void 0 === QF || QF.wearOver(tF), null === (YF = IF.pet) || void 0 === YF || YF.allowTrail(oF.has(sF)), (null === (zF = IF.aura) || void 0 === zF ? void 0 : zF.name) !== iF && (null === (SF = IF.aura) || void 0 === SF || SF.stop(), IF.aura = null === iF ? null : new OF(FF, iF)), (IF.pet || IF.aura) && (cF.set(sF, IF), rF.add(sF))
            }
            for (const [FF, sF] of cF) rF.has(FF) || (uF(sF), cF.delete(FF))
          }(oF.cameraPosition)), AF.dt = rF, AF.timeS = KF;
          for (const FF of cF.values()) iF(FF, oF)
        },
        onClose() {
          for (const FF of cF.values()) uF(FF);
          cF.clear()
        }
      }
    }
    var WF = IF(10711);
    const vF = "skyblockLoot",
      Fc = "autoPickupClick";
    var cc = IF(1942);

    function Ic(FF, cF) {
      return [{
        timeFraction: 0,
        minColor: [255 * FF[0], 255 * FF[1], 255 * FF[2], 1],
        maxColor: [255 * cF[0], 255 * cF[1], 255 * cF[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Kc = [0, 0, 0],
      sc = {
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
        dir1: Kc,
        dir2: Kc,
        blendMode: AF.g.OneOne
      },
      Ac = {
        ...sc,
        colorGradients: Ic([1, .88, .38], [1, .65, .15])
      },
      uc = {
        ...sc,
        colorGradients: Ic([.55, .95, 1], [.9, 1, 1])
      },
      ic = [.5, .5, .5],
      bc = {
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
        colorGradients: Ic([1, .12, .12], [1, .35, .2]),
        blendMode: AF.g.OneOne
      };
    class oc {
      constructor() {
        this.drops = new Map
      }
      OG(FF, cF) {
        if ("overflowFlash" === cF.kind) {
          const [IF, KF, sF] = cF.position, AF = FF.createParticles(bc, {
            pos: [IF, KF, sF],
            half: ic
          });
          return AF.emit(18), void AF.stop()
        }
        this.drops.has(cF.itemId) || this.drops.set(cF.itemId, {
          owner: cF.owner,
          cosmetic: cF.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      mG(FF) {
        if (0 === this.drops.size) return;
        const cF = performance.now(),
          IF = FF.getCameraPosition();
        let KF = 0;
        for (const AF of this.drops.values()) null !== AF.particles && KF++;
        for (const [AF, uF] of this.drops) {
          const iF = FF.getPositionView(AF);
          if (null === iF) {
            var sF;
            if (uF.seen || cF - uF.markedAt > 5e3) null !== uF.particles && KF--, null === (sF = uF.particles) || void 0 === sF || sF.stop(), this.drops.delete(AF);
            continue
          }
          uF.cosmetic || !FF.isLocalPlayer(uF.owner) || uF.pickupDelayCleared || (FF.clearPickupDelay(AF), uF.pickupDelayCleared = !0);
          const bF = uF.lastPosition,
            oF = uF.seen && (iF[0] - bF[0]) ** 2 + (iF[1] - bF[1]) ** 2 + (iF[2] - bF[2]) ** 2 > 4e-4,
            rF = (iF[0] - IF[0]) ** 2 + (iF[1] - IF[1]) ** 2 + (iF[2] - IF[2]) ** 2 < 2025;
          uF.seen = !0, bF[0] = iF[0], bF[1] = iF[1], bF[2] = iF[2], oF && (uF.lastMovingAt = cF), null !== uF.particles && (!rF || cF - uF.lastMovingAt > 500) && (uF.particles.stop(), uF.particles = null, KF--), oF && rF && null === uF.particles && KF < 32 && (uF.particles = FF.createParticles(uF.cosmetic ? uc : Ac, {
            pos: iF
          }), KF++), null !== uF.particles && (uF.particles.moveTo(iF), uF.particles.setEmitRate(oF ? 12 : 0)), !oF && null === uF.particles && cF - Math.max(uF.lastMovingAt, uF.markedAt) > 2e3 && this.drops.delete(AF)
        }
      }
      dispose() {
        for (const cF of this.drops.values()) {
          var FF;
          null === (FF = cF.particles) || void 0 === FF || FF.stop()
        }
        this.drops.clear()
      }
    }
    const rc = new Set;

    function Gc() {
      let FF;
      const cF = new oc;
      return {
        onCreate(cF) {
          FF = cF
        },
        onReceivedMessageFromServer(IF, KF) {
          if (IF === vF) cF.OG(FF, KF);
          else if (IF === Fc) {
            const FF = KF,
              cF = `${FF.id}|${FF.value}`;
            rc.has(cF) || (rc.add(cF), (0, cc.c)({
              id: FF.id,
              value: FF.value
            }))
          }
        },
        mG() {
          cF.mG(FF)
        },
        onClose() {
          cF.dispose()
        }
      }
    }
    var kc = IF(40773);
    const Qc = 17,
      Yc = Math.ceil(4.25),
      zc = 64,
      Bc = {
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
        blendMode: AF.g.Add,
        soft: !1
      },
      Jc = {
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
        blendMode: AF.g.Add,
        soft: !1
      },
      Sc = {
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
        blendMode: AF.g.Standard,
        soft: !0
      },
      Vc = [.45, 0, .45],
      tc = [.04, 0, .04],
      Rc = [.08, 0, .08];

    function pc(FF, cF) {
      return Math.ceil((cF * FF.life[1] + 1) * FF.count)
    }
    const fc = pc(Bc, 4),
      Mc = pc(Jc, .5),
      ec = pc(Sc, .5);

    function Dc() {
      return {
        xs: new Int32Array(zc),
        ys: new Int32Array(zc),
        zs: new Int32Array(zc),
        blockIds: new Uint16Array(zc),
        surfaceYs: new Float32Array(zc)
      }
    }
    class Lc {
      constructor(FF) {
        this.localPlayerId = FF, this.lava = new Uint8Array(65536), this.fluidColumn = (0, kc.q)(), this.embers = new RF.e(Bc, fc, Vc), this.pops = new RF.e(Jc, Mc, tc), this.popSmoke = new RF.e(Sc, ec, Rc), this.live = Dc(), this.count = 0, this.next = Dc(), this.seen = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Yc * Qc), this.heights = new Int32Array(Yc * Qc), this.emberBudget = 0, this.popBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const cF of (0, kc.j)("lava")) this.lava[cF] = 1
      }
      get sourceCount() {
        return this.count
      }
      onAfterRender(FF, cF) {
        if (this.frame++, FF.particlesEnabled()) {
          if (this.band < 4) this.sweepBand(FF);
          else {
            const cF = performance.now();
            if (cF - this.lastSweepMs >= 500) {
              const IF = FF.getPositionView(this.localPlayerId);
              if (!IF) return void this.reset();
              this.lastSweepMs = cF, this.startSweep(IF), this.sweepBand(FF)
            }
          }
          this.emit(FF, Math.min(cF, 250) / 1e3)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.reset()
      }
      reset() {
        this.count = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0
      }
      startSweep(FF) {
        this.x0 = Math.floor(FF[0]) - 8, this.y0 = Math.floor(FF[1]) - 5, this.z0 = Math.floor(FF[2]) - 8, this.seen = 0, this.band = 0
      }
      sweepBand(FF) {
        const {
          ids: cF,
          heights: IF,
          next: KF,
          x0: sF,
          y0: AF
        } = this, uF = this.z0 + this.band * Yc, iF = Math.min(uF + Yc, this.z0 + Qc), bF = (iF - uF) * Qc;
        FF.readColumnTops(sF, uF, sF + Qc, iF, AF, AF + 5 + 3 + 1, this.lava, cF, IF);
        const oF = FF.drawsLoweredFluidTops();
        for (let rF = 0; rF < bF; rF++) {
          const AF = cF[rF];
          if (0 === AF) continue;
          const iF = sF + rF % Qc,
            bF = IF[rF],
            GF = uF + Math.floor(rF / Qc);
          if (!FF.isBlockInLoadedChunk(iF, bF + 1, GF) || 0 !== FF.getBlockId(iF, bF + 1, GF)) continue;
          this.seen++;
          const kF = this.seen <= zc ? this.seen - 1 : Math.floor(Math.random() * this.seen);
          kF < zc && (KF.xs[kF] = iF, KF.ys[kF] = bF, KF.zs[kF] = GF, KF.blockIds[kF] = AF, KF.surfaceYs[kF] = bF + 1 - (oF ? (this.fluidColumn[AF] & kc.b) / 16 : 0))
        }
        this.band++, 4 === this.band && (this.count = Math.min(this.seen, zc), this.next = this.live, this.live = KF)
      }
      emit(FF, cF) {
        const IF = this.count;
        if (0 === IF) return this.emberBudget = 0, void(this.popBudget = 0);
        this.emberBudget = Math.min(this.emberBudget + Math.min(IF / 3, 4) * cF, 2), this.popBudget = Math.min(this.popBudget + Math.min(IF / 14, .5) * cF, 2), this.emberBudget >= 1 && this.emitAt(FF, this.embers, 0) && this.emberBudget--, this.popBudget >= 1 && this.emitAt(FF, this.pops, .3) && (this.popSmoke.emit(FF, this.centre, this.frame), this.popBudget--)
      }
      emitAt(FF, cF, IF) {
        const KF = Math.floor(Math.random() * this.count),
          sF = this.live,
          AF = sF.xs[KF],
          uF = sF.ys[KF],
          iF = sF.zs[KF];
        if (FF.getBlockId(AF, uF, iF) !== sF.blockIds[KF] || 0 !== FF.getBlockId(AF, uF + 1, iF)) return !1;
        const bF = this.centre;
        return bF[0] = AF + .5 + IF * (2 * Math.random() - 1), bF[1] = sF.surfaceYs[KF], bF[2] = iF + .5 + IF * (2 * Math.random() - 1), cF.emit(FF, bF, this.frame)
      }
    }

    function Cc(FF) {
      let cF;
      const IF = new Lc(FF);
      return {
        onCreate(FF) {
          cF = FF
        },
        onAfterRender(FF) {
          IF.onAfterRender(cF, FF)
        },
        onClose() {
          IF.dispose()
        }
      }
    }
    var xc = IF(39896);
    const ac = "worldBuilderSelection";
    var qc = IF(41029),
      Pc = IF(41536);
    const Tc = .06,
      dc = .02,
      Xc = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      yc = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      lc = (qc.k + dc) / qc.k,
      Hc = (0, qc.b)().map((FF => {
        let [cF, IF, KF, sF, AF, uF] = FF;
        return [cF * lc, IF * lc, KF * lc, sF * lc, AF * lc, uF * lc]
      })),
      Oc = [{
        rgb: [1, .45, .35],
        alpha: qc.l
      }, {
        rgb: [.35, .65, 1],
        alpha: qc.l
      }];

    function Uc() {
      let FF, cF = [];
      const IF = [null, null];

      function sF(cF, KF) {
        const sF = IF[cF];
        null !== sF ? FF.setGameMesh(sF, KF ? {
          anchor: KF,
          visible: !0
        } : {
          visible: !1
        }) : KF && (IF[cF] = (0, Pc.m)(FF, Hc, Oc[cF], KF))
      }
      return {
        onCreate(cF) {
          FF = cF
        },
        onReceivedMessageFromServer(IF, AF) {
          IF === ac && function(IF) {
            let [AF, uF] = IF;
            for (const KF of cF) FF.disposeGameMesh(KF);
            if (cF = [], AF && uF) {
              const {
                low: IF,
                high: sF
              } = (0, KF.mc)(AF, uF), iF = [sF[0] + 1, sF[1] + 1, sF[2] + 1], bF = [(IF[0] + iF[0]) / 2, (IF[1] + iF[1]) / 2, (IF[2] + iF[2]) / 2], oF = [iF[0] - IF[0] + 2 * dc, iF[1] - IF[1] + 2 * dc, iF[2] - IF[2] + 2 * dc];
              cF = [(0, Pc.k)(FF, [
                [bF, oF]
              ], yc), (0, Pc.k)(FF, (0, Pc.n)(IF, iF, Tc), Xc)]
            }
            sF(0, AF), sF(1, (0, xc.e)(AF, uF) ? null : uF)
          }(AF)
        }
      }
    }

    function hc(FF, cF, IF, KF) {
      return {
        cosmeticCompanions: gF(),
        dialogue: tF(KF.localPlayerId),
        fishing: JF(KF.localPlayerId),
        furnaceSmoke: PF(),
        ironChest: sF(),
        lavaParticles: Cc(KF.localPlayerId),
        localBlockBroken: (0, WF.e)(),
        magnetLoot: Gc(),
        worldBuilderSelection: Uc()
      }
    }

    function mc(FF, cF) {
      for (const sF of [FF, ...null !== cF && void 0 !== cF ? cF : []]) try {
        var IF;
        null === sF || void 0 === sF || null === (IF = sF.onClose) || void 0 === IF || IF.call(sF)
      } catch (KF) {
        console.error("Error in client onClose callback", KF)
      }
    }
  },
  41536: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      d: () => uF,
      g: () => iF,
      j: () => oF,
      k: () => GF,
      m: () => kF,
      n: () => rF
    });
    const KF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sF = [0, 1, 2, 0, 2, 3],
      AF = [4, 5];

    function uF(FF, cF, IF, KF, sF) {
      for (let uF = 0; uF < 6; uF++) AF.includes(uF) === sF && QF(FF, cF, IF, KF, uF)
    }

    function iF(FF, cF, IF, KF) {
      for (let sF = 0; sF < 6; sF++) QF(FF, cF, IF, KF, sF)
    }

    function bF(FF, cF, IF, KF, sF) {
      for (let AF = 0; AF < 3; AF++) {
        const [uF, bF] = [(AF + 1) % 3, (AF + 2) % 3];
        for (const oF of [-1, 1])
          for (const rF of [-1, 1]) {
            const GF = [IF[0], IF[1], IF[2]];
            GF[uF] += oF * KF[uF] / 2, GF[bF] += rF * KF[bF] / 2;
            const kF = [sF, sF, sF];
            kF[AF] = KF[AF] + sF, iF(FF, cF, GF, kF)
          }
      }
    }

    function oF(FF, cF, IF, AF, uF) {
      for (let iF = 0; iF < 6; iF++)
        for (const bF of [0, 1]) {
          const [oF, rF, GF] = [bF + 2, bF + 1, (bF + 3) % 4], kF = FF.length / 3;
          for (const [cF, sF] of [
              [bF, rF],
              [oF, rF],
              [oF, GF],
              [bF, GF]
            ])
            for (let bF = 0; bF < 3; bF++) {
              const oF = KF[3 * (4 * iF + cF) + bF],
                rF = KF[3 * (4 * iF + sF) + bF];
              FF.push((oF + (rF - oF) * uF) * AF / 2 + IF[bF])
            }
          for (const FF of sF) cF.push(kF + FF)
        }
    }

    function rF(FF, cF, IF) {
      const KF = [cF[0] - FF[0], cF[1] - FF[1], cF[2] - FF[2]],
        sF = [(FF[0] + cF[0]) / 2, (FF[1] + cF[1]) / 2, (FF[2] + cF[2]) / 2],
        AF = [];
      for (let uF = 0; uF < 3; uF++) {
        const iF = (uF + 1) % 3,
          bF = (uF + 2) % 3;
        for (const oF of [FF[iF], cF[iF]])
          for (const rF of [FF[bF], cF[bF]]) {
            const FF = [0, 0, 0],
              cF = [IF, IF, IF];
            FF[uF] = sF[uF], cF[uF] = KF[uF] + IF, FF[iF] = oF, FF[bF] = rF, AF.push([FF, cF])
          }
      }
      return AF
    }

    function GF(FF, cF, IF) {
      const KF = cF[0][0],
        sF = [],
        AF = [];
      for (const [uF, bF] of cF) iF(sF, AF, [uF[0] - KF[0], uF[1] - KF[1], uF[2] - KF[2]], bF);
      return FF.createGameMesh({
        positions: sF,
        indices: AF
      }, IF, KF)
    }

    function kF(FF, cF, IF, KF) {
      const sF = [],
        AF = [];
      for (const [uF, bF, oF, rF, GF, kF] of cF) iF(sF, AF, [rF + .5, GF + .5, kF + .5], [uF, bF, oF]);
      return FF.createGameMesh({
        positions: sF,
        indices: AF
      }, IF, KF)
    }

    function QF(FF, cF, IF, AF, uF) {
      let [iF, bF, oF] = IF, [rF, GF, kF] = AF;
      const QF = FF.length / 3;
      for (let sF = 4 * uF; sF < 4 * uF + 4; sF++) FF.push(KF[3 * sF] * rF / 2 + iF, KF[3 * sF + 1] * GF / 2 + bF, KF[3 * sF + 2] * kF / 2 + oF);
      for (const KF of sF) cF.push(QF + KF)
    }
  },
  10711: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      i: () => sF
    });
    var KF = IF(34);
    const sF = "localBlockBroken";

    function AF() {
      return {
        onPlayerChangeBlock(FF, cF, IF, AF, uF, iF) {
          "Air" === iF && KF.k.YG(sF)
        }
      }
    }
  },
  42176: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => AF
    });
    const KF = 1 / .6,
      sF = {
        kind: "smokePuff"
      };
    class AF {
      constructor(FF, cF, IF) {
        this.style = FF, this.capacity = cF, this.half = IF, this.particles = null, this.lastFrame = -1
      }
      emit(FF, cF, IF) {
        let AF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return IF !== this.lastFrame && (this.lastFrame = IF, this.particles || (this.particles = FF.createParticles(function(FF, cF) {
          const [
            [IF, AF, uF],
            [iF, bF, oF]
          ] = FF.colours;
          return {
            texture: FF.soft ? sF : "square_particle",
            capacity: cF,
            minLifeTime: FF.life[0] / KF,
            maxLifeTime: FF.life[1] / KF,
            minEmitPower: FF.power[0] * KF,
            maxEmitPower: FF.power[1] * KF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * KF * KF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [IF, AF, uF, FF.alpha],
              maxColor: [iF, bF, oF, FF.alpha]
            }, {
              timeFraction: 1,
              minColor: [IF, AF, uF, 0],
              maxColor: [iF, bF, oF, 0]
            }],
            blendMode: FF.blendMode
          }
        }(this.style, this.capacity), {
          pos: cF,
          half: this.half
        })), this.particles.moveTo(cF, this.half), this.particles.emit(AF), !0)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
    }
  },
  39896: (FF, cF, IF) => {
    function KF(FF, cF) {
      return null === FF || null === cF ? FF === cF : FF[0] === cF[0] && FF[1] === cF[1] && FF[2] === cF[2]
    }

    function sF(FF) {
      return [FF[0] + .5, FF[1] + .5, FF[2] + .5]
    }
    IF.d(cF, {
      c: () => sF,
      e: () => KF
    })
  },
  40773: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => BF,
      f: () => zF,
      i: () => VF,
      j: () => QF,
      l: () => GF,
      p: () => iF,
      q: () => JF,
      s: () => bF,
      v: () => kF
    });
    var KF = IF(11383),
      sF = IF(11284);
    const AF = KF.j.map((FF => {
        const cF = (0, KF.g)(FF.source, FF.reach).map((FF => sF.g[FF].id)),
          IF = "water" === FF.family;
        return Object.freeze({
          name: FF.kind,
          family: FF.family,
          reach: FF.reach,
          stepTicks: IF ? 5 : 10,
          slopeDistance: IF ? 4 : 2,
          sourceId: sF.g[FF.source].id,
          fallingId: sF.g[(0, KF.d)(FF.source)].id,
          flowingIds: Object.freeze(cF),
          makesSources: IF,
          stillId: sF.g[FF.still].id
        })
      })),
      uF = new Map;
    for (const tF of AF) uF.set(tF.sourceId, Object.freeze({
      kind: tF,
      state: "source",
      distance: 0
    })), uF.set(tF.fallingId, Object.freeze({
      kind: tF,
      state: "falling",
      distance: 0
    })), tF.flowingIds.forEach(((FF, cF) => {
      uF.set(FF, Object.freeze({
        kind: tF,
        state: "flowing",
        distance: cF + 1
      }))
    }));

    function iF(FF) {
      return AF.find((cF => cF.name === FF))
    }

    function bF(FF) {
      return null === FF ? void 0 : uF.get(FF)
    }
    const oF = new Uint8Array(65536);
    for (const [tF, RF] of uF) oF[tF] = "source" === RF.state ? 1 : 2;
    const rF = new Map;
    for (const tF of AF) rF.set(tF.stillId, tF.family);

    function GF(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = bF(FF)) || void 0 === IF ? void 0 : IF.kind.family) && void 0 !== cF ? cF : kF(FF)
    }

    function kF(FF) {
      var cF;
      return null === FF ? null : null !== (cF = rF.get(FF)) && void 0 !== cF ? cF : null
    }
    sF.g.Obsidian.id, sF.g["Messy Stone"].id;

    function QF(FF) {
      return AF.filter((cF => cF.family === FF)).flatMap((FF => [FF.stillId, FF.sourceId, FF.fallingId, ...FF.flowingIds]))
    }
    const YF = 64,
      zF = 48,
      BF = 15;

    function JF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let FF = 0;
        for (const cF of AF) FF = Math.max(FF, cF.stillId, cF.sourceId, cF.fallingId, ...cF.flowingIds);
        return FF
      }() + 1;
      const cF = new Uint8Array(FF);
      for (const KF of AF) {
        const sF = ("water" === KF.family ? 1 : 2) << 4;
        for (const IF of [KF.stillId, KF.sourceId]) IF < FF && (cF[IF] = sF);
        for (const AF of [KF.fallingId, ...KF.flowingIds]) AF < FF && (cF[AF] = sF | YF | ("flowing" !== (IF = uF.get(AF)).state ? 0 : 2 + Math.round(12 * IF.distance / IF.kind.reach)))
      }
      var IF;
      return cF
    }
    let SF = null;

    function VF() {
      return SF ??= JF(), SF
    }
  },
  6555: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => KF,
      j: () => AF,
      k: () => bF,
      m: () => uF
    });
    const KF = ["sine", "triangle", "square", "sawtooth"],
      sF = 55,
      AF = {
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

    function uF(FF) {
      return "string" !== typeof FF ? FF : Object.hasOwn(AF, FF) ? AF[FF] : null
    }

    function iF(FF, cF, IF) {
      return Math.min(IF, Math.max(cF, FF))
    }

    function bF(FF) {
      const cF = iF(FF.durationMs, 10, 500),
        IF = iF(FF.attackMs, 0, cF),
        {
          intonation: sF
        } = FF;
      return {
        waveform: KF.includes(FF.waveform) ? FF.waveform : "sine",
        pitchHz: iF(FF.pitchHz, 20, 4e3),
        glideSemitones: iF(FF.glideSemitones, -24, 24),
        durationMs: cF,
        attackMs: IF,
        releaseMs: iF(FF.releaseMs, 0, cF - IF),
        lowpassHz: null === FF.lowpassHz ? null : iF(FF.lowpassHz, 20, 2e4),
        volume: iF(FF.volume, 0, 2),
        intonation: {
          variationSemitones: iF(sF.variationSemitones, 0, 6),
          declineSemitones: iF(sF.declineSemitones, 0, 12),
          questionRiseSemitones: iF(sF.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: iF(sF.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: iF(FF.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);