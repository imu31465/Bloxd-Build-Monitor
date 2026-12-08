export const id = 36;
export const ids = [36];
export const modules = {
  41995: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      c: () => AP,
      g: () => IP,
      j: () => fP,
      n: () => SP,
      p: () => GP,
      q: () => lP,
      u: () => wP,
      x: () => sP
    });
    const AP = 1.001,
      fP = .501,
      sP = .025,
      SP = .75,
      GP = .375,
      lP = 1 - (1 - SP) / (1 - GP);

    function wP(PP) {
      return PP * (1 - GP) / (1 - GP * PP)
    }
    const IP = .08,
      gP = 4;

    function jP() {
      const PP = fP,
        JP = sP,
        RP = PP - JP / 2,
        AP = (2 * PP - 2 * JP) / (2 * gP - 1),
        SP = [];
      for (const fP of [-RP, RP])
        for (const sP of [-RP, RP])
          for (let RP = 0; RP < gP; RP++) {
            const GP = -PP + JP + AP * (2 * RP + .5);
            SP.push([AP, JP, JP, GP, fP, sP]), SP.push([JP, AP, JP, fP, GP, sP]), SP.push([JP, JP, AP, fP, sP, GP])
          }
      for (const fP of [-RP, RP])
        for (const PP of [-RP, RP])
          for (const AP of [-RP, RP]) SP.push([JP, JP, JP, fP, PP, AP]);
      return SP
    }
  },
  43232: (PP, JP, RP) => {
    function AP(PP) {
      return void 0 === PP ? void 0 : [PP[0], PP[1], PP[2]]
    }

    function fP(PP) {
      const JP = PP.particles;
      return {
        opts: {
          texture: JP.texture,
          capacity: JP.capacity,
          minLifeTime: JP.minLifeTime,
          maxLifeTime: JP.maxLifeTime,
          minSize: JP.minSize,
          maxSize: JP.maxSize,
          minEmitPower: JP.minEmitPower,
          maxEmitPower: JP.maxEmitPower,
          emitRate: JP.emitRate,
          gravity: AP(JP.gravity),
          dir1: AP(JP.dir1),
          dir2: AP(JP.dir2),
          colorGradients: JP.colorGradients,
          blendMode: JP.blendMode
        },
        half: [JP.width / 2, JP.height / 2, JP.depth / 2]
      }
    }
    RP.d(JP, {
      e: () => fP
    })
  },
  43223: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      h: () => AP
    });
    const AP = 130,
      fP = {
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
          hat_41: 144,
          hat_42: 162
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
  41167: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      f: () => wP,
      h: () => lP,
      l: () => SP
    });
    var AP = RP(151);
    const fP = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      sP = "PetRoot";
    let SP = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      GP = fP;
    new Map, new Map, new Map;

    function lP(PP) {
      var JP;
      return null !== (JP = (0, AP.b)(SP, PP)) && void 0 !== JP ? JP : null
    }

    function wP(PP) {
      var JP;
      return null !== (JP = (0, AP.b)(GP, PP)) && void 0 !== JP ? JP : null
    }
  },
  43220: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      g: () => wP,
      h: () => lP,
      i: () => gP
    });
    var AP = RP(151),
      fP = RP(2951),
      sP = RP(43223);
    const SP = ["hat", "head"];
    class GP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = PP, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Yp = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(PP) {
        var JP;
        const {
          feet: RP,
          heading: AP,
          tuning: fP
        } = PP, sP = Math.min(Math.max(PP.dt, 0), .1), {
          pose: SP,
          Yp: GP,
          target: wP
        } = this;
        if (this.started && sP > 0) {
          const PP = Math.hypot(RP[0] - this.lastFeet[0], RP[1] - this.lastFeet[1], RP[2] - this.lastFeet[2]);
          this.speed += (PP / sP - this.speed) * Math.min(sP / .15, 1)
        }
        this.lastFeet[0] = RP[0], this.lastFeet[1] = RP[1], this.lastFeet[2] = RP[2];
        const IP = this.speed > .3;
        this.stillS = IP ? 0 : this.stillS + sP;
        const jP = this.stillS >= .6 && !this.tricking(fP) ? "perched" : "flying";
        "flying" === jP && "perched" === SP.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += sP, this.stepTrick(fP, "flying" === jP && IP && this.sinceTakeOffS >= .4, sP), SP.mode = jP, SP.moving = IP;
        const vP = Math.sin(AP),
          yP = Math.cos(AP);
        "perched" === jP ? (gP(wP, RP, fP.perchOffset, vP, yP), wP[1] += PP.headTopY - RP[1]) : (gP(wP, RP, fP.followOffset, vP, yP), wP[1] += lP(fP, PP.timeS));
        const {
          pos: zP
        } = SP, pP = Math.hypot(wP[0] - zP[0], wP[1] - zP[1], wP[2] - zP[2]);
        if (!this.started || pP > 8 || "perched" === jP && (this.perchLocked || pP < .05)) this.perchLocked = this.started && "perched" === jP, zP[0] = wP[0], zP[1] = wP[1], zP[2] = wP[2], GP[0] = GP[1] = GP[2] = 0;
        else {
          const PP = fP.followStiffness;
          for (let JP = 0; JP < 3; JP++) GP[JP] += (PP * PP * (wP[JP] - zP[JP]) - 2 * PP * GP[JP]) * sP, zP[JP] += GP[JP] * sP
        }
        const xP = AP + fP.yawOffset;
        var LP;
        return this.started ? SP.yaw += ((LP = xP - SP.yaw) - 2 * Math.PI * Math.round(LP / (2 * Math.PI))) * Math.min(8 * sP, 1) : SP.yaw = xP, this.started = !0, SP.seated = "perched" === jP && this.perchLocked, SP.clip = null === (JP = fP.clips) || void 0 === JP ? void 0 : JP[this.xP(jP, fP)], SP
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(PP) {
        return void 0 !== PP.trick && this.trickS < PP.trick.lengthS
      }
      stepTrick(PP, JP, RP) {
        var AP;
        this.trickS += RP;
        const {
          trick: fP
        } = PP;
        fP && void 0 !== (null === (AP = PP.clips) || void 0 === AP ? void 0 : AP.trick) && JP && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(fP)), this.untilTrickS -= RP, this.untilTrickS <= 0 && !this.tricking(PP) && (this.trickS = 0, this.untilTrickS = this.trickGap(fP)))
      }
      trickGap(PP) {
        let {
          minGapS: JP,
          maxGapS: RP
        } = PP;
        return JP + (RP - JP) * this.random()
      }
      xP(PP, JP) {
        return "perched" === PP ? this.perchLocked ? "perch" : "land" : this.tricking(JP) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function lP(PP, JP) {
      return PP.bobAmplitude * Math.sin(2 * Math.PI * PP.bobHz * JP)
    }

    function wP(PP, JP) {
      let RP = sP.h;
      for (const GP of SP) {
        const SP = PP[GP];
        if (void 0 === SP) continue;
        const lP = (0, AP.b)(sP.e[GP], SP);
        void 0 !== lP && lP > RP && !IP((0, AP.b)(fP.f[GP], SP), JP) && (RP = lP)
      }
      return (RP - sP.h) / 64
    }

    function IP(PP, JP) {
      var RP;
      const AP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.attachments) && void 0 !== RP ? RP : [];
      return AP.length > 0 && AP.every((PP => {
        var RP, AP;
        return null !== (RP = null === (AP = PP.hideOnArmourPartsEquip) || void 0 === AP ? void 0 : AP.some(JP)) && void 0 !== RP && RP
      }))
    }

    function gP(PP, JP, RP, AP, fP) {
      const [sP, SP, GP] = RP;
      PP[0] = JP[0] + sP * fP + GP * AP, PP[1] = JP[1] + SP, PP[2] = JP[2] - sP * AP + GP * fP
    }
  },
  6908: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => oP,
      i: () => XP
    });
    var AP = RP(6917),
      fP = RP(445);
    const sP = 120,
      SP = 260,
      GP = 1.15,
      lP = 1.2,
      wP = 2,
      IP = 1.08,
      gP = .8,
      jP = .95,
      vP = 8,
      yP = "[\"')\\]\u300d\u300f\uff09]*",
      zP = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yP}$`),
      pP = new RegExp(`[?\uff1f]${yP}$`),
      xP = new RegExp(`[!\uff01]${yP}$`),
      LP = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      HP = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ZP = new RegExp(`[${HP}]`),
      nP = new RegExp(`[${HP}]|[^${HP}]+`, "g"),
      DP = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function TP(PP) {
      let JP = 2166136261;
      for (let RP = 0; RP < PP.length; RP++) JP ^= PP.charCodeAt(RP), JP = Math.imul(JP, 16777619);
      return (JP >>> 0) / 4294967295 * 2 - 1
    }

    function hP(PP) {
      var JP;
      if (ZP.test(PP)) return 1;
      const RP = PP.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        AP = RP.replace(/[^0-9]/g, "");
      if (AP.length > 0 && !/\p{L}/u.test(RP)) return Math.min(AP.length, 4);
      const fP = null !== (JP = RP.match(DP)) && void 0 !== JP ? JP : [];
      if (0 === fP.length) {
        var sP, SP;
        const PP = null !== (sP = null === (SP = RP.match(/\p{L}/gu)) || void 0 === SP ? void 0 : SP.length) && void 0 !== sP ? sP : 0;
        return 0 === PP ? 0 : Math.min(Math.max(1, Math.round(PP / 2.5)), vP)
      }
      const GP = RP.replace(/[^\p{L}]/gu, ""),
        lP = fP.length > 1 && "e" === fP.at(-1) && GP.endsWith("e") && !GP.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(PP.replace(/[^\p{L}]/gu, ""));
      return Math.min(fP.length - (lP ? 1 : 0), vP)
    }

    function aP(PP) {
      return PP.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function YP(PP) {
      const JP = PP.replace(/[^\p{L}]/gu, "");
      return JP.length >= 2 && JP === JP.toUpperCase() && JP !== JP.toLowerCase()
    }

    function iP(PP, JP) {
      var RP;
      const vP = JP && (0, AP.i)(JP),
        yP = null !== (RP = null === vP || void 0 === vP ? void 0 : vP.syllableMs) && void 0 !== RP ? RP : AP.c,
        HP = function(PP) {
          const JP = [];
          for (const AP of (0, fP.nc)(PP))
            if ("string" === typeof AP)
              for (const PP of AP.split(/(\s+)/)) {
                if ("" === PP) continue;
                if (/^\s+$/.test(PP)) {
                  JP.push({
                    kind: "space",
                    text: PP
                  });
                  continue
                }
                if (!ZP.test(PP)) {
                  JP.push({
                    kind: "word",
                    text: PP,
                    delayMs: 0
                  });
                  continue
                }
                let AP = !0;
                for (const fP of null !== (RP = PP.match(nP)) && void 0 !== RP ? RP : []) {
                  var RP;
                  const PP = JP.at(-1);
                  AP || "word" !== (null === PP || void 0 === PP ? void 0 : PP.kind) || ZP.test(fP) || /[\p{L}\p{N}]/u.test(fP) ? (AP || JP.push({
                    kind: "space",
                    text: "\u200b"
                  }), JP.push({
                    kind: "word",
                    text: fP,
                    delayMs: 0
                  }), AP = !1) : PP.text += fP
                }
              } else JP.push({
                kind: "icon",
                text: AP.icon,
                delayMs: 0
              });
          return JP
        }(PP),
        DP = [];
      let iP = [];
      for (const AP of HP) "space" !== AP.kind && (iP.push(AP), zP.test(AP.text) && (DP.push(iP), iP = []));
      DP.push(iP);
      const WP = [];
      let mP = 0;
      for (const AP of DP) {
        var OP, rP;
        const PP = null !== (OP = null === (rP = AP.at(-1)) || void 0 === rP ? void 0 : rP.text) && void 0 !== OP ? OP : "",
          JP = pP.test(PP),
          RP = xP.test(PP),
          fP = AP.map((PP => "word" === PP.kind ? hP(PP.text) : 1)),
          HP = fP.findLastIndex((PP => PP > 0));
        for (const [pP, xP] of AP.entries()) {
          const PP = "word" === xP.kind,
            AP = fP[pP];
          xP.delayMs = mP;
          for (let fP = 0; vP && fP < AP; fP++) {
            const {
              intonation: sP
            } = vP;
            let SP = HP > 0 ? -sP.declineSemitones * (pP / HP) : 0;
            SP += TP(`${aP(xP.text)}|${fP}`) * sP.variationSemitones;
            const zP = Math.min(1, sP.variationSemitones);
            let LP = vP.glideSemitones,
              ZP = 1;
            RP && (SP += sP.exclaimLiftSemitones, ZP *= GP), JP && pP === HP && (SP += sP.questionRiseSemitones * (AP > 1 ? .5 + .5 * fP / (AP - 1) : 1), fP === AP - 1 && (LP = Math.abs(LP) + sP.questionRiseSemitones / 2)), PP && YP(xP.text) && (SP += wP * zP, ZP *= lP), AP > 1 && 0 === fP && (SP += gP * zP, ZP *= IP), WP.push({
              atMs: mP + fP * yP,
              semitones: SP,
              glideSemitones: LP,
              durationMs: fP < AP - 1 ? Math.min(vP.durationMs, yP * jP) : vP.durationMs,
              level: ZP
            })
          }
          mP += AP * yP + (zP.test(xP.text) ? SP : LP.test(xP.text) ? sP : 0)
        }
      }
      return {
        pieces: HP.map((PP => "space" === PP.kind ? PP : "icon" === PP.kind ? {
          kind: "icon",
          icon: PP.text,
          delayMs: PP.delayMs
        } : {
          kind: "word",
          text: PP.text,
          delayMs: PP.delayMs
        })),
        blips: WP
      }
    }
    var WP = RP(1442),
      mP = RP(1486),
      OP = RP(2412);

    function rP(PP) {
      if ("string" === typeof PP) return PP;
      const JP = mP.g.get().getCurrentLanguageCode();
      return (0, WP.t)(JP, PP.translationKey, (0, WP.q)(PP.params, OP.b.shown))
    }

    function XP(PP) {
      const JP = void 0 === PP.voice ? null : (0, AP.l)(PP.voice),
        RP = JP && (0, AP.i)(JP);
      return {
        plan: iP(rP(PP.line), RP),
        synth: RP
      }
    }

    function oP(PP) {
      const JP = [];
      let RP = [];
      for (const [fP, sP] of PP.entries()) {
        var AP;
        "space" === sP.kind && (" " !== sP.text || "icon" !== (null === (AP = PP[fP + 1]) || void 0 === AP ? void 0 : AP.kind)) ? (RP.length > 0 && JP.push(RP), JP.push([sP]), RP = []) : RP.push(sP)
      }
      return RP.length > 0 && JP.push(RP), JP
    }
  },
  6919: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      f: () => gP
    });
    var AP = RP(6921),
      fP = RP(16);
    const sP = .25,
      SP = .85,
      GP = .02,
      lP = .01;

    function wP(PP, JP, RP, AP, fP, sP, GP) {
      const {
        waveform: lP,
        pitchHz: wP,
        attackMs: IP,
        releaseMs: gP,
        lowpassHz: jP
      } = RP, vP = fP + AP.durationMs / 1e3, yP = wP * 2 ** (AP.semitones / 12), zP = PP.createOscillator();
      zP.type = lP, zP.frequency.setValueAtTime(yP, fP), zP.frequency.exponentialRampToValueAtTime(yP * 2 ** (AP.glideSemitones / 12), vP);
      const pP = fP + Math.min(IP, AP.durationMs) / 1e3,
        xP = PP.createGain();
      xP.gain.setValueAtTime(0, fP), xP.gain.linearRampToValueAtTime(sP, pP), xP.gain.linearRampToValueAtTime(sP * SP, Math.max(pP, vP - gP / 1e3)), xP.gain.linearRampToValueAtTime(0, vP);
      const LP = [zP];
      if (null !== jP) {
        const JP = PP.createBiquadFilter();
        JP.type = "lowpass", JP.frequency.value = jP, LP.push(JP)
      }
      LP.push(xP, JP);
      for (let SP = 1; SP < LP.length; SP++) LP[SP - 1].connect(LP[SP]);
      return zP.onended = () => {
        for (const PP of LP.slice(0, -1)) PP.disconnect();
        GP()
      }, zP.start(fP), zP.stop(vP), zP
    }

    function IP(PP, JP, RP, AP, fP, SP) {
      if (0 === AP.length) return SP(), () => {};
      const IP = sP * RP.volume * fP,
        gP = PP.createGain();
      gP.connect(JP);
      const jP = PP.currentTime + GP,
        vP = new Set;
      for (const sP of AP) {
        const JP = wP(PP, gP, RP, sP, jP + sP.atMs / 1e3, IP * sP.level, (() => {
          vP.delete(JP), 0 === vP.size && (gP.disconnect(), SP())
        }));
        vP.add(JP)
      }
      return () => {
        const JP = PP.currentTime;
        gP.gain.setTargetAtTime(0, JP, lP);
        for (const PP of vP) try {
          PP.stop(JP + 5 * lP)
        } catch {}
      }
    }

    function gP(PP, JP) {
      var RP;
      const sP = AP.Howler.ctx,
        SP = AP.Howler.masterGain;
      if (!sP || !SP || !fP.e.get("soundOnFromAd")) return () => {};
      const GP = AP.Howler;
      return null === (RP = GP._autoResume) || void 0 === RP || RP.call(GP), IP(sP, SP, PP, JP, fP.e.get("soundVolume"), (() => {
        var PP;
        null === (PP = GP._autoSuspend) || void 0 === PP || PP.call(GP)
      }))
    }
  },
  43216: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      closeClientGame: () => YJ,
      createDefaultClientPlugins: () => aJ
    });
    var AP = RP(457);

    function fP() {
      let PP;
      return {
        onCreate(JP) {
          PP = JP
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(JP, RP, fP, sP, SP, GP) {
          var lP, wP;
          if ("Iron Chest" !== PP.getMetaInfo(SP).rootName) return;
          if (!PP.hasEffect(JP, "Thief")) return;
          const IP = PP.getBlockData(RP, fP, sP);
          return PP.getPlayerDbId(JP) !== (null === IP || void 0 === IP || null === (lP = IP.persisted) || void 0 === lP || null === (wP = lP.shared) || void 0 === wP ? void 0 : wP.ownerDbId) ? (PP.sendMessage(JP, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: AP.M.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var sP = RP(3587),
      SP = RP(795);
    const GP = 8.4,
      lP = 1e-4,
      wP = .15,
      IP = .04,
      gP = [.12, .04, .12],
      jP = 26,
      vP = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: lP,
        maxLifeTime: lP,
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
        blendMode: sP.g.Standard
      },
      yP = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: jP,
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
        blendMode: sP.g.Standard
      },
      zP = [0, 0, 0],
      pP = [0, 0, 0];

    function xP(PP) {
      const JP = new Map;
      let RP = null;

      function AP(PP) {
        var JP, RP;
        null === (JP = PP.bubbles) || void 0 === JP || JP.stop(), null === (RP = PP.fish) || void 0 === RP || RP.stop()
      }

      function fP(RP) {
        if (!RP.readDrawnPosition(PP, pP)) {
          for (const PP of JP.values()) {
            var AP;
            null === (AP = PP.bubbles) || void 0 === AP || AP.setEmitRate(0)
          }
          return
        }
        const fP = performance.now();
        for (const [PP, SP] of JP) {
          var sP;
          if (null === (sP = SP.bubbles) || void 0 === sP || sP.setEmitRate(0), !RP.readDrawnPosition(PP, zP)) continue;
          if (!((zP[0] - pP[0]) ** 2 + (zP[1] - pP[1]) ** 2 + (zP[2] - pP[2]) ** 2 < 900)) continue;
          const JP = Math.max(0, SP.biteAt - fP),
            AP = SP.approachDurationMs > 0 ? Math.min(1, 1 - JP / SP.approachDurationMs) : 1,
            lP = (SP.approachDurationMs - JP) / 1e3,
            xP = SP.phase + .25 * Math.sin(1.7 * lP + SP.phase),
            LP = Math.min(SP.approachDurationMs / 3e3 * 2.8, GP) * (1 - AP) * (1 + .15 * Math.sin(2.1 * lP + SP.phase)),
            HP = Math.min(1, 4 * (1 - AP)),
            ZP = (.45 * Math.sin(4.1 * lP + SP.phase) + .18 * Math.sin(9.7 * lP + 2 * SP.phase)) * HP,
            nP = zP[0] + Math.cos(xP) * LP - Math.sin(xP) * ZP,
            DP = Math.ceil(SP.surfaceY),
            TP = zP[2] + Math.sin(xP) * LP + Math.cos(xP) * ZP,
            {
              fishAt: hP,
              bubblesAt: aP
            } = SP;
          hP[0] = aP[0] = nP, hP[1] = DP + wP, aP[1] = DP + IP, hP[2] = aP[2] = TP, SP.fish ??= RP.createParticles(vP, {
            pos: hP
          }), SP.fish.moveTo(hP), SP.fish.emit(1), SP.bubbles ??= RP.createParticles(yP, {
            pos: aP,
            half: gP
          }), SP.bubbles.moveTo(aP), SP.bubbles.setEmitRate(jP + 32 * (.5 + .5 * Math.sin(9 * lP + SP.phase)) ** 4 + 13 * AP)
        }
      }
      return {
        onCreate(PP) {
          RP = PP
        },
        onAfterRender() {
          RP && fP(RP)
        },
        onClose() {
          for (const PP of JP.values()) AP(PP);
          JP.clear(), RP = null
        },
        onReceivedMessageFromServer(PP, RP) {
          if (PP !== SP.x) return;
          const {
            hookId: fP,
            waiting: sP
          } = RP;
          if (sP) JP.has(fP) || JP.set(fP, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + sP.remainingMs,
            approachDurationMs: sP.durationMs,
            surfaceY: sP.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const PP = JP.get(fP);
            PP && AP(PP), JP.delete(fP)
          }
        }
      }
    }
    var LP = RP(6919),
      HP = RP(6908);

    function ZP(PP) {
      let JP, RP = null,
        AP = null;
      const fP = () => {
        var PP;
        null === (PP = AP) || void 0 === PP || PP(), AP = null
      };
      return {
        onCreate(AP) {
          JP = AP, RP = JP.getClientOption(PP, "dialogue")
        },
        onAfterRender() {
          if (!JP) return;
          const sP = JP.getClientOption(PP, "dialogue");
          if (sP === RP) return;
          if (RP = sP, fP(), !sP || !1 === sP.animateIn) return;
          const {
            plan: SP,
            synth: GP
          } = (0, HP.i)(sP);
          GP && (AP = (0, LP.f)(GP, SP.blips))
        },
        onClose: fP
      }
    }
    var nP = RP(42490);
    const DP = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      TP = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      hP = [0, 1, 2, 0, 2, 3];

    function aP(PP, JP, RP) {
      var AP;
      let [fP, sP, SP] = JP;
      if (PP.hasPackModel("Furnace")) return null;
      const GP = ((null !== (AP = PP.getMetaInfo(RP).rot) && void 0 !== AP ? AP : 1) - 1) * Math.PI / 2,
        lP = Math.PI + GP,
        wP = Math.cos(lP),
        IP = Math.sin(lP),
        gP = [];
      for (const [yP, zP] of DP) gP.push(yP * wP, zP, -yP * IP);
      const jP = {
          positions: gP,
          indices: hP,
          uvs: TP
        },
        vP = [fP + .5 + .51 * Math.sin(GP), sP + .375, SP + .5 + .51 * Math.cos(GP)];
      return PP.createGameMesh(jP, {
        kind: "furnaceFire"
      }, vP)
    }

    function YP(PP) {
      return Math.floor(PP / 200) % 3
    }

    function iP(PP, JP, RP) {
      PP.setGameMesh(JP, {
        uvOffset: [0, RP / 3]
      })
    }
    const WP = [.12, .025, .12],
      mP = [{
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
          blendMode: sP.g.Standard,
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
          blendMode: sP.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class OP {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(PP, JP) {
        const RP = PP.getBlockId(JP[0], JP[1], JP[2]);
        if ("Furnace" !== PP.getMetaInfo(RP).rootName) return;
        const AP = performance.now();
        let fP = this.smokes.find((PP => PP.pos[0] === JP[0] && PP.pos[1] === JP[1] && PP.pos[2] === JP[2] && PP.lG === RP));
        if (fP || (fP = {
            pos: [JP[0], JP[1], JP[2]],
            lG: RP,
            endMs: AP,
            lastBurstMs: -1 / 0,
            pending: new Array(mP.length).fill(0),
            fire: aP(PP, JP, RP)
          }, this.smokes.push(fP), null !== fP.fire && (iP(PP, fP.fire, YP(AP)), this.shownFireFrame = -1)), fP.endMs = AP + 6e3, this.smokes.length > 4) {
          const JP = this.smokes.reduce(((PP, JP) => JP.endMs < PP.endMs ? JP : PP));
          rP(PP, JP), this.smokes.splice(this.smokes.indexOf(JP), 1)
        }
        AP - fP.lastBurstMs >= 300 && (fP.lastBurstMs = AP, mP.forEach(((PP, JP) => {
          fP.pending[JP] += PP.style.count
        })))
      }
      onAfterRender(PP, JP) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const RP = performance.now();
        this.smokes = this.smokes.filter((JP => {
          const [AP, fP, sP] = JP.pos, SP = RP < JP.endMs && PP.getBlockId(AP, fP, sP) === JP.lG;
          return SP || rP(PP, JP), SP
        }));
        const AP = YP(RP);
        if (AP !== this.shownFireFrame) {
          this.shownFireFrame = AP;
          for (const JP of this.smokes) null !== JP.fire && iP(PP, JP.fire, AP)
        }
        if (!PP.particlesEnabled()) {
          for (const PP of this.smokes) PP.pending.fill(0);
          return
        }
        const fP = Math.min(JP, 250) / 1e3;
        for (const sP of this.smokes) {
          const [JP, AP, SP] = sP.pos;
          if (0 !== PP.getBlockId(JP, AP + 1, SP)) {
            sP.pending.fill(0);
            continue
          }
          const GP = (sP.endMs - RP) / 6e3,
            lP = this.centre;
          lP[0] = JP + .5, lP[1] = AP + 1.275, lP[2] = SP + .5, mP.forEach(((JP, RP) => {
            sP.pending[RP] += JP.perSecond * GP * fP;
            const AP = Math.floor(sP.pending[RP]);
            AP > 0 && this.emit(PP, RP, lP, AP) && (sP.pending[RP] -= AP)
          }))
        }
      }
      dispose(PP) {
        for (const RP of this.smokes) rP(PP, RP);
        this.smokes = [];
        for (const RP of null !== (JP = this.puffers) && void 0 !== JP ? JP : []) {
          var JP;
          RP.dispose()
        }
        this.puffers = null
      }
      emit(PP, JP, RP, AP) {
        return this.puffers ??= mP.map((PP => {
          let {
            style: JP,
            perSecond: RP
          } = PP;
          const AP = (JP.count / .3 + RP) * JP.life[1];
          return new nP.i(JP, Math.ceil(4 * AP), WP)
        })), this.puffers[JP].emit(PP, RP, this.renderFrame, AP)
      }
    }

    function rP(PP, JP) {
      null !== JP.fire && (PP.disposeGameMesh(JP.fire), JP.fire = null)
    }

    function XP() {
      let PP;
      const JP = new OP;
      return {
        onCreate(JP) {
          PP = JP
        },
        onReceivedMessageFromServer(RP, AP) {
          RP === SP.z && JP.start(PP, AP)
        },
        onAfterRender(RP) {
          JP.onAfterRender(PP, RP)
        },
        onClose() {
          JP.dispose(PP)
        }
      }
    }
    var oP = RP(898),
      NP = RP(41167),
      cP = RP(43220),
      FP = RP(43232);
    class kP {
      constructor(PP, JP, RP) {
        this.api = PP, this.wearer = JP, this.name = RP, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new cP.d, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new qP(PP, {
          local: !1
        })
      }
      update(PP) {
        var JP;
        const RP = (0, NP.h)(this.name);
        if (!RP) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === RP.model && this.madeFrom.scale === RP.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(RP.model, RP.scale), this.madeFrom = RP, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(PP.drawn && !PP.ownFirstPerson)) return this.trail.update(this.trailOf(RP), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const AP = this.motion.step({
          dt: PP.dt,
          feet: PP.feet,
          heading: PP.heading,
          headTopY: PP.headTopY + this.rise,
          tuning: RP,
          timeS: PP.timeS
        });
        this.model.setPose(AP.pos, AP.yaw + Math.PI), this.model.setClip(null !== (JP = AP.clip) && void 0 !== JP ? JP : null);
        const fP = AP.seated ? RP : null;
        fP !== this.perchedWith && (this.perchedWith = fP, this.setPerch()), this.setShown(!0), this.raiseNametag(RP.nametagRaise + this.rise), this.trail.update(this.trailOf(RP), "flying" === AP.mode && AP.moving ? AP.pos : null, AP.yaw)
      }
      allowTrail(PP) {
        this.trailAllowed = PP
      }
      wearOver(PP) {
        PP !== this.rise && (this.rise = PP, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(PP) {
        var JP;
        return this.trailAllowed && null !== (JP = PP.trail) && void 0 !== JP ? JP : null
      }
      raiseNametag(PP) {
        PP !== this.raised && (this.raised = PP, this.api.setNametagOffset(this.wearer, PP))
      }
      freeModel() {
        var PP;
        null === (PP = this.model) || void 0 === PP || PP.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var PP;
        const JP = this.perchedWith;
        var RP;
        if (!JP) return void(null === (RP = this.model) || void 0 === RP || RP.setPerch(null));
        const [AP, fP, sP] = JP.perchOffset;
        null === (PP = this.model) || void 0 === PP || PP.setPerch({
          vP: this.wearer,
          offset: [AP, fP + this.rise, sP],
          yaw: JP.yawOffset
        })
      }
      setShown(PP) {
        this.model && PP !== this.shown && (this.shown = PP, this.model.setVisible(PP))
      }
    }
    class qP {
      constructor(PP, JP) {
        this.api = PP, this.opts = JP, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== JP;
        if (PP !== this.madeFrom && this.stop(), !PP) return;
        const fP = AP && null !== JP;
        if (JP) {
          const {
            centre: AP
          } = this;
          if ((0, cP.i)(AP, JP, PP.offset, Math.sin(RP), Math.cos(RP)), this.particles) this.particles.moveTo(AP, this.half);
          else if (fP) {
            const JP = (0, FP.e)(PP);
            this.half = JP.half, this.particles = this.api.createParticles({
              ...JP.opts,
              isLocal: this.opts.local
            }, {
              pos: AP,
              half: JP.half
            }), this.madeFrom = PP, this.emitting = !0
          }
        }
        this.particles && fP !== this.emitting && (this.emitting = fP, this.particles.setEmitRate(fP ? PP.particles.emitRate : 0))
      }
      stop() {
        var PP;
        null === (PP = this.particles) || void 0 === PP || PP.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class eP {
      constructor(PP, JP) {
        this.name = JP, this.particles = void 0, this.particles = new qP(PP, {
          local: !0
        })
      }
      update(PP) {
        const JP = (0, NP.f)(this.name),
          RP = null !== JP && (PP.ownFirstPerson ? JP.ownInFirstPerson : PP.drawn);
        this.particles.update(JP, PP.placed ? PP.feet : null, PP.heading, RP)
      }
      stop() {
        this.particles.stop()
      }
    }
    const dP = .25,
      KP = 48,
      BP = 4,
      QP = 24,
      CP = 12,
      MP = 12,
      UP = .6,
      tP = 1 / oP.d.playerEyeToHeightRatio;

    function bP(PP, JP, RP) {
      const AP = PP.filter((PP => PP[JP] <= KP));
      return AP.sort(((PP, RP) => PP[JP] - RP[JP])), new Set(AP.slice(0, RP).map((PP => PP.id)))
    }

    function VP() {
      let PP;
      const JP = new Map;
      let RP = 0,
        AP = 0;
      const fP = [0, 0, 0],
        sP = {
          feet: fP,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function SP(PP) {
        var JP, RP;
        null === (JP = PP.pet) || void 0 === JP || JP.dispose(), null === (RP = PP.aura) || void 0 === RP || RP.stop()
      }

      function GP(JP, RP) {
        var AP, SP;
        const {
          id: GP
        } = JP, lP = PP.readDrawnPosition(GP, fP) ? PP.getDrawnHeading(GP) : null, wP = null === lP ? null : PP.getDrawnEyeHeight(GP);
        if (sP.placed = null !== lP && null !== wP, null === lP || null === wP) sP.drawn = !1, sP.ownFirstPerson = !1;
        else {
          const JP = RP.cameraPosition;
          sP.heading = lP, sP.headTopY = fP[1] + wP * tP, sP.drawn = PP.isAlive(GP) && PP.isEntityDrawn(GP), sP.ownFirstPerson = PP.isLocalPlayer(GP) && PP.isAlive(GP) && Math.hypot(JP[0] - fP[0], JP[1] - fP[1] - wP, JP[2] - fP[2]) < UP
        }
        null === (AP = JP.pet) || void 0 === AP || AP.update(sP), null === (SP = JP.aura) || void 0 === SP || SP.update(sP)
      }
      return {
        onCreate(JP) {
          PP = JP
        },
        onAfterRender(lP, wP) {
          const IP = lP / 1e3;
          AP += IP, RP -= IP, RP <= 0 && (RP = dP, function(RP) {
            const AP = [];
            for (const SP of PP.getPlayerIds()) {
              const sP = PP.getPlayerCosmetics(SP);
              if (!sP) continue;
              const GP = void 0 !== sP.pet && (0, NP.h)(sP.pet) ? sP.pet : null,
                lP = void 0 !== sP.aura && (0, NP.f)(sP.aura) ? sP.aura : null;
              if (null === GP && null === lP || !PP.readDrawnPosition(SP, fP)) continue;
              const wP = Math.hypot(fP[0] - RP[0], fP[1] - RP[1], fP[2] - RP[2]),
                IP = JP.get(SP);
              AP.push({
                id: SP,
                pet: GP,
                aura: lP,
                rise: null === GP ? 0 : (0, cP.g)(sP, (JP => PP.isArmourPartWorn(SP, JP))),
                petDist: null === GP ? 1 / 0 : wP - (null !== IP && void 0 !== IP && IP.pet ? BP : 0),
                auraDist: null === lP ? 1 / 0 : wP - (null !== IP && void 0 !== IP && IP.aura ? BP : 0)
              })
            }
            const sP = bP(AP, "petDist", QP),
              GP = PP.particlesEnabled(),
              lP = GP ? bP(AP, "auraDist", CP) : new Set,
              wP = GP ? bP(AP.filter((PP => {
                var JP;
                return null !== PP.pet && sP.has(PP.id) && void 0 !== (null === (JP = (0, NP.h)(PP.pet)) || void 0 === JP ? void 0 : JP.trail)
              })), "petDist", MP) : new Set,
              IP = new Set;
            for (const {
                id: fP,
                pet: SP,
                aura: HP,
                rise: ZP
              }
              of AP) {
              var gP, jP, vP, yP, zP;
              const RP = null !== (gP = JP.get(fP)) && void 0 !== gP ? gP : {
                  id: fP,
                  pet: null,
                  aura: null
                },
                AP = sP.has(fP) ? SP : null,
                GP = lP.has(fP) ? HP : null;
              var pP, xP, LP;
              (null === (jP = RP.pet) || void 0 === jP ? void 0 : jP.name) !== AP ? (null === (pP = RP.pet) || void 0 === pP || pP.dispose(), RP.pet = null === AP ? null : new kP(PP, fP, AP)) : null === (xP = RP.pet) || void 0 === xP || xP.refreshNametag(), null === (vP = RP.pet) || void 0 === vP || vP.wearOver(ZP), null === (yP = RP.pet) || void 0 === yP || yP.allowTrail(wP.has(fP)), (null === (zP = RP.aura) || void 0 === zP ? void 0 : zP.name) !== GP && (null === (LP = RP.aura) || void 0 === LP || LP.stop(), RP.aura = null === GP ? null : new eP(PP, GP)), (RP.pet || RP.aura) && (JP.set(fP, RP), IP.add(fP))
            }
            for (const [PP, fP] of JP) IP.has(PP) || (SP(fP), JP.delete(PP))
          }(wP.cameraPosition)), sP.dt = IP, sP.timeS = AP;
          for (const PP of JP.values()) GP(PP, wP)
        },
        onClose() {
          for (const PP of JP.values()) SP(PP);
          JP.clear()
        }
      }
    }
    var EP = RP(11067);
    const uP = "skyblockLoot",
      PJ = "autoPickupClick";
    var JJ = RP(2060);

    function RJ(PP, JP) {
      return [{
        timeFraction: 0,
        minColor: [255 * PP[0], 255 * PP[1], 255 * PP[2], 1],
        maxColor: [255 * JP[0], 255 * JP[1], 255 * JP[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const AJ = [0, 0, 0],
      fJ = {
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
        dir1: AJ,
        dir2: AJ,
        blendMode: sP.g.OneOne
      },
      sJ = {
        ...fJ,
        colorGradients: RJ([1, .88, .38], [1, .65, .15])
      },
      SJ = {
        ...fJ,
        colorGradients: RJ([.55, .95, 1], [.9, 1, 1])
      },
      GJ = [.5, .5, .5],
      lJ = {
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
        colorGradients: RJ([1, .12, .12], [1, .35, .2]),
        blendMode: sP.g.OneOne
      };
    class wJ {
      constructor() {
        this.drops = new Map
      }
      Xg(PP, JP) {
        if ("overflowFlash" === JP.kind) {
          const [RP, AP, fP] = JP.position, sP = PP.createParticles(lJ, {
            pos: [RP, AP, fP],
            half: GJ
          });
          return sP.emit(18), void sP.stop()
        }
        this.drops.has(JP.itemId) || this.drops.set(JP.itemId, {
          owner: JP.owner,
          cosmetic: JP.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      cg(PP) {
        if (0 === this.drops.size) return;
        const JP = performance.now(),
          RP = PP.getCameraPosition();
        let AP = 0;
        for (const sP of this.drops.values()) null !== sP.particles && AP++;
        for (const [sP, SP] of this.drops) {
          const GP = PP.getPositionView(sP);
          if (null === GP) {
            var fP;
            if (SP.seen || JP - SP.markedAt > 5e3) null !== SP.particles && AP--, null === (fP = SP.particles) || void 0 === fP || fP.stop(), this.drops.delete(sP);
            continue
          }
          SP.cosmetic || !PP.isLocalPlayer(SP.owner) || SP.pickupDelayCleared || (PP.clearPickupDelay(sP), SP.pickupDelayCleared = !0);
          const lP = SP.lastPosition,
            wP = SP.seen && (GP[0] - lP[0]) ** 2 + (GP[1] - lP[1]) ** 2 + (GP[2] - lP[2]) ** 2 > 4e-4,
            IP = (GP[0] - RP[0]) ** 2 + (GP[1] - RP[1]) ** 2 + (GP[2] - RP[2]) ** 2 < 2025;
          SP.seen = !0, lP[0] = GP[0], lP[1] = GP[1], lP[2] = GP[2], wP && (SP.lastMovingAt = JP), null !== SP.particles && (!IP || JP - SP.lastMovingAt > 500) && (SP.particles.stop(), SP.particles = null, AP--), wP && IP && null === SP.particles && AP < 32 && (SP.particles = PP.createParticles(SP.cosmetic ? SJ : sJ, {
            pos: GP
          }), AP++), null !== SP.particles && (SP.particles.moveTo(GP), SP.particles.setEmitRate(wP ? 12 : 0)), !wP && null === SP.particles && JP - Math.max(SP.lastMovingAt, SP.markedAt) > 2e3 && this.drops.delete(sP)
        }
      }
      dispose() {
        for (const JP of this.drops.values()) {
          var PP;
          null === (PP = JP.particles) || void 0 === PP || PP.stop()
        }
        this.drops.clear()
      }
    }
    const IJ = new Set;

    function gJ() {
      let PP;
      const JP = new wJ;
      return {
        onCreate(JP) {
          PP = JP
        },
        onReceivedMessageFromServer(RP, AP) {
          if (RP === uP) JP.Xg(PP, AP);
          else if (RP === PJ) {
            const PP = AP,
              JP = `${PP.id}|${PP.value}`;
            IJ.has(JP) || (IJ.add(JP), (0, JJ.i)({
              id: PP.id,
              value: PP.value
            }))
          }
        },
        cg() {
          JP.cg(PP)
        },
        onClose() {
          JP.dispose()
        }
      }
    }
    var jJ = RP(42481),
      vJ = RP(40778);
    const yJ = "worldBuilderSelection";
    var zJ = RP(41995),
      pJ = RP(42461);
    const xJ = .06,
      LJ = .02,
      HJ = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      ZJ = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      nJ = (zJ.j + LJ) / zJ.j,
      DJ = (0, zJ.b)().map((PP => {
        let [JP, RP, AP, fP, sP, SP] = PP;
        return [JP * nJ, RP * nJ, AP * nJ, fP * nJ, sP * nJ, SP * nJ]
      })),
      TJ = [{
        rgb: [1, .45, .35],
        alpha: zJ.n
      }, {
        rgb: [.35, .65, 1],
        alpha: zJ.n
      }];

    function hJ() {
      let PP, JP = [];
      const RP = [null, null];

      function fP(JP, AP) {
        const fP = RP[JP];
        null !== fP ? PP.setGameMesh(fP, AP ? {
          anchor: AP,
          visible: !0
        } : {
          visible: !1
        }) : AP && (RP[JP] = (0, pJ.o)(PP, DJ, TJ[JP], AP))
      }
      return {
        onCreate(JP) {
          PP = JP
        },
        onReceivedMessageFromServer(RP, sP) {
          RP === yJ && function(RP) {
            let [sP, SP] = RP;
            for (const AP of JP) PP.disposeGameMesh(AP);
            if (JP = [], sP && SP) {
              const {
                low: RP,
                high: fP
              } = (0, AP.kc)(sP, SP), GP = [fP[0] + 1, fP[1] + 1, fP[2] + 1], lP = [(RP[0] + GP[0]) / 2, (RP[1] + GP[1]) / 2, (RP[2] + GP[2]) / 2], wP = [GP[0] - RP[0] + 2 * LJ, GP[1] - RP[1] + 2 * LJ, GP[2] - RP[2] + 2 * LJ];
              JP = [(0, pJ.m)(PP, [
                [lP, wP]
              ], ZJ), (0, pJ.m)(PP, (0, pJ.r)(RP, GP, xJ), HJ)]
            }
            fP(0, sP), fP(1, (0, vJ.e)(sP, SP) ? null : SP)
          }(sP)
        }
      }
    }

    function aJ(PP, JP, RP, AP) {
      return {
        cosmeticCompanions: VP(),
        dialogue: ZP(AP.localPlayerId),
        fishing: xP(AP.localPlayerId),
        furnaceSmoke: XP(),
        ironChest: fP(),
        lavaParticles: (0, jJ.e)(AP.localPlayerId),
        localBlockBroken: (0, EP.e)(),
        magnetLoot: gJ(),
        worldBuilderSelection: hJ()
      }
    }

    function YJ(PP, JP) {
      for (const fP of [PP, ...null !== JP && void 0 !== JP ? JP : []]) try {
        var RP;
        null === fP || void 0 === fP || null === (RP = fP.onClose) || void 0 === RP || RP.call(fP)
      } catch (AP) {
        console.error("Error in client onClose callback", AP)
      }
    }
  },
  42461: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      f: () => SP,
      i: () => GP,
      k: () => wP,
      m: () => gP,
      o: () => jP,
      r: () => IP
    });
    const AP = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      fP = [0, 1, 2, 0, 2, 3],
      sP = [4, 5];

    function SP(PP, JP, RP, AP, fP) {
      for (let SP = 0; SP < 6; SP++) sP.includes(SP) === fP && vP(PP, JP, RP, AP, SP)
    }

    function GP(PP, JP, RP, AP) {
      for (let fP = 0; fP < 6; fP++) vP(PP, JP, RP, AP, fP)
    }

    function lP(PP, JP, RP, AP, fP) {
      for (let sP = 0; sP < 3; sP++) {
        const [SP, lP] = [(sP + 1) % 3, (sP + 2) % 3];
        for (const wP of [-1, 1])
          for (const IP of [-1, 1]) {
            const gP = [RP[0], RP[1], RP[2]];
            gP[SP] += wP * AP[SP] / 2, gP[lP] += IP * AP[lP] / 2;
            const jP = [fP, fP, fP];
            jP[sP] = AP[sP] + fP, GP(PP, JP, gP, jP)
          }
      }
    }

    function wP(PP, JP, RP, sP, SP) {
      for (let GP = 0; GP < 6; GP++)
        for (const lP of [0, 1]) {
          const [wP, IP, gP] = [lP + 2, lP + 1, (lP + 3) % 4], jP = PP.length / 3;
          for (const [JP, fP] of [
              [lP, IP],
              [wP, IP],
              [wP, gP],
              [lP, gP]
            ])
            for (let lP = 0; lP < 3; lP++) {
              const wP = AP[3 * (4 * GP + JP) + lP],
                IP = AP[3 * (4 * GP + fP) + lP];
              PP.push((wP + (IP - wP) * SP) * sP / 2 + RP[lP])
            }
          for (const PP of fP) JP.push(jP + PP)
        }
    }

    function IP(PP, JP, RP) {
      const AP = [JP[0] - PP[0], JP[1] - PP[1], JP[2] - PP[2]],
        fP = [(PP[0] + JP[0]) / 2, (PP[1] + JP[1]) / 2, (PP[2] + JP[2]) / 2],
        sP = [];
      for (let SP = 0; SP < 3; SP++) {
        const GP = (SP + 1) % 3,
          lP = (SP + 2) % 3;
        for (const wP of [PP[GP], JP[GP]])
          for (const IP of [PP[lP], JP[lP]]) {
            const PP = [0, 0, 0],
              JP = [RP, RP, RP];
            PP[SP] = fP[SP], JP[SP] = AP[SP] + RP, PP[GP] = wP, PP[lP] = IP, sP.push([PP, JP])
          }
      }
      return sP
    }

    function gP(PP, JP, RP) {
      const AP = JP[0][0],
        fP = [],
        sP = [];
      for (const [SP, lP] of JP) GP(fP, sP, [SP[0] - AP[0], SP[1] - AP[1], SP[2] - AP[2]], lP);
      return PP.createGameMesh({
        positions: fP,
        indices: sP
      }, RP, AP)
    }

    function jP(PP, JP, RP, AP) {
      const fP = [],
        sP = [];
      for (const [SP, lP, wP, IP, gP, jP] of JP) GP(fP, sP, [IP + .5, gP + .5, jP + .5], [SP, lP, wP]);
      return PP.createGameMesh({
        positions: fP,
        indices: sP
      }, RP, AP)
    }

    function vP(PP, JP, RP, sP, SP) {
      let [GP, lP, wP] = RP, [IP, gP, jP] = sP;
      const vP = PP.length / 3;
      for (let fP = 4 * SP; fP < 4 * SP + 4; fP++) PP.push(AP[3 * fP] * IP / 2 + GP, AP[3 * fP + 1] * gP / 2 + lP, AP[3 * fP + 2] * jP / 2 + wP);
      for (const AP of fP) JP.push(vP + AP)
    }
  },
  42481: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => BP
    });
    var AP = RP(940),
      fP = RP(115),
      sP = RP(3587),
      SP = RP(41715),
      GP = RP(42490),
      lP = RP(898),
      wP = RP(40004),
      IP = RP(23);
    const gP = [.5, .75],
      jP = [.9, 1.1],
      vP = lP.d.nx * lP.d.playerEyeToHeightRatio;
    class yP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pP;
        this.localPlayerId = PP, this.ambientLoops = JP, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          aJ: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var PP, JP;
          null === (PP = this.loops[0]) || void 0 === PP || PP.setRelativeVolume(this.levels[0]), null === (JP = this.loops[1]) || void 0 === JP || JP.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(PP, JP, RP) {
        HP(this.ear, PP[0], PP[1] + vP, PP[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - JP, .001)), this.upStretch = Math.max(1, 9 / Math.max(RP + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(PP, JP, RP, AP) {
        if (!this.loopsOn) return;
        const fP = this.earSq(PP + .5, JP + 1, RP + .5);
        fP < this.nearestSq && (this.nearestSq = fP, HP(this.nearest, PP + .5, JP + 1, RP + .5), HP(this.nearestCell, PP, JP, RP), this.nearestId = AP)
      }
      endSweep(PP, JP, RP) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && xP(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < xP(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), LP(this.secondCell, this.firstCell), this.secondId = this.firstId, LP(this.second, this.placed[1])), this.place(PP, 0, this.nearest), LP(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(PP, JP, RP) ? this.place(PP, 1, this.second) : this.stopLoop(1))
      }
      pop(PP, JP) {
        var RP;
        if (xP(JP[0], JP[1], JP[2], this.ear) > 36) return;
        const AP = (0, wP.h)("lavaPop");
        AP && (LP(this.popAt, JP), null === (RP = PP.playSound(this.localPlayerId, AP, ZP(gP), ZP(jP), this.popSettings)) || void 0 === RP || RP.setPannerAttr(zP))
      }
      loopAt(PP) {
        return this.loops[PP] ? this.placed[PP] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (IP.m.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (IP.m.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(PP, JP, RP) {
        let {
          xs: AP,
          ys: fP,
          zs: sP,
          blockIds: SP
        } = JP, GP = -1, lP = 81;
        for (let zP = 0; zP < RP; zP++) {
          const PP = AP[zP] + .5,
            JP = fP[zP] + 1,
            RP = sP[zP] + .5;
          if (xP(PP, JP, RP, this.nearest) < 25) continue;
          const SP = this.earSq(PP, JP, RP);
          SP < lP && (lP = SP, GP = zP)
        }
        const [wP, IP, gP] = this.secondCell, [jP, vP, yP] = this.second;
        return !!(this.loops[1] && PP.getBlockId(wP, IP, gP) === this.secondId && 0 === PP.getBlockId(wP, IP + 1, gP) && xP(jP, vP, yP, this.nearest) >= 25 && Math.sqrt(this.earSq(jP, vP, yP)) < Math.min(9, Math.sqrt(lP) + 2)) || !(GP < 0) && (HP(this.secondCell, AP[GP], fP[GP], sP[GP]), this.secondId = SP[GP], HP(this.second, AP[GP] + .5, fP[GP] + 1, sP[GP] + .5), !0)
      }
      place(PP, JP, RP) {
        const AP = Math.sqrt(this.earSq(RP[0], RP[1], RP[2])),
          fP = Math.max(0, Math.min(1, (9 - AP) / 5)),
          sP = Math.sqrt(xP(RP[0], RP[1] + vP, RP[2], this.ear)),
          SP = .6 * fP * Math.min(1, 4 / sP);
        LP(this.placed[JP], RP);
        const GP = this.loops[JP];
        GP ? Math.abs(SP - this.levels[JP]) > .002 && (this.levels[JP] = SP, GP.setRelativeVolume(SP)) : (this.levels[JP] = SP, this.loops[JP] = PP.playSound(this.localPlayerId, "lavaNear", SP, 1, void 0, !0), this.volumeWatch ??= IP.m.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= IP.m.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(PP, JP, RP) {
        const AP = JP - this.ear[1];
        return (PP - this.ear[0]) ** 2 + (AP * (AP > 0 ? this.upStretch : this.downStretch)) ** 2 + (RP - this.ear[2]) ** 2
      }
      stopLoop(PP) {
        var JP;
        null === (JP = this.loops[PP]) || void 0 === JP || JP.stop(), this.loops[PP] = null
      }
    }
    const zP = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function pP() {
      return !0
    }

    function xP(PP, JP, RP, AP) {
      return (PP - AP[0]) ** 2 + (JP - AP[1]) ** 2 + (RP - AP[2]) ** 2
    }

    function LP(PP, JP) {
      PP[0] = JP[0], PP[1] = JP[1], PP[2] = JP[2]
    }

    function HP(PP, JP, RP, AP) {
      PP[0] = JP, PP[1] = RP, PP[2] = AP
    }

    function ZP(PP) {
      let [JP, RP] = PP;
      return JP + Math.random() * (RP - JP)
    }
    const nP = 17,
      DP = Math.ceil(4.25),
      TP = 64,
      hP = 6 - .3 * Math.SQRT2,
      aP = {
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
        blendMode: sP.g.Add,
        soft: !1
      },
      YP = {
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
        blendMode: sP.g.Add,
        soft: !1
      },
      iP = {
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
        blendMode: sP.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      WP = {
        ...iP,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      mP = [.45, 0, .45],
      OP = [.04, 0, .04],
      rP = [.08, 0, .08],
      XP = [.35, 0, .35];

    function oP(PP, JP) {
      return Math.ceil((JP * PP.life[1] + 1) * PP.count)
    }
    const NP = oP(aP, 4),
      cP = oP(YP, .5),
      FP = oP(iP, .5),
      kP = oP(WP, .6);

    function qP(PP, JP, RP, AP, fP, sP, SP) {
      PP.xs[JP] = RP, PP.ys[JP] = AP, PP.zs[JP] = fP, PP.blockIds[JP] = sP, PP.surfaceYs[JP] = SP
    }

    function eP() {
      return {
        xs: new Int32Array(TP),
        ys: new Int32Array(TP),
        zs: new Int32Array(TP),
        blockIds: new Uint16Array(TP),
        surfaceYs: new Float32Array(TP)
      }
    }
    class dP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = PP, this.sounds = JP, this.lava = new Uint8Array(65536), this.fluidColumn = (0, SP.v)(), this.embers = new GP.i(aP, NP, mP), this.pops = new GP.i(YP, cP, OP), this.popSmoke = new GP.i(iP, FP, rP), this.smoke = new GP.i(WP, kP, XP), this.live = eP(), this.count = 0, this.next = eP(), this.seen = 0, this.nearLive = eP(), this.nearCount = 0, this.nearNext = eP(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(DP * nP), this.heights = new Int32Array(DP * nP), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const RP of (0, SP.p)("lava")) this.lava[RP] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(PP, JP) {
        this.frame++;
        const RP = PP.particlesEnabled();
        if (RP || this.sounds) {
          if (this.band < 4) this.sweepBand(PP);
          else {
            const JP = performance.now();
            if (JP - this.lastSweepMs >= 500) {
              const RP = PP.getPositionView(this.localPlayerId);
              if (!RP) return void this.reset();
              this.lastSweepMs = JP, this.startSweep(RP), this.sweepBand(PP)
            }
          }
          this.emit(PP, Math.min(JP, 250) / 1e3, RP)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var PP;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (PP = this.sounds) || void 0 === PP || PP.stop()
      }
      startSweep(PP) {
        var JP;
        this.x0 = Math.floor(PP[0]) - 8, this.y0 = Math.floor(PP[1]) - 5, this.z0 = Math.floor(PP[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = PP[0], this.ear[1] = PP[1] + vP, this.ear[2] = PP[2], this.feetY = PP[1], this.band = 0, null === (JP = this.sounds) || void 0 === JP || JP.beginSweep(PP, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(PP) {
        const {
          ids: JP,
          heights: RP,
          next: AP,
          nearNext: fP,
          ear: sP,
          x0: GP,
          y0: lP
        } = this, wP = this.z0 + this.band * DP, IP = Math.min(wP + DP, this.z0 + nP), gP = (IP - wP) * nP;
        PP.readColumnTops(GP, wP, GP + nP, IP, lP, lP + 5 + 3 + 1, this.lava, JP, RP);
        const jP = PP.drawsLoweredFluidTops();
        for (let zP = 0; zP < gP; zP++) {
          var vP;
          const lP = JP[zP];
          if (0 === lP) continue;
          const IP = GP + zP % nP,
            gP = RP[zP],
            yP = wP + Math.floor(zP / nP);
          if (!PP.isBlockInLoadedChunk(IP, gP + 1, yP) || 0 !== PP.getBlockId(IP, gP + 1, yP)) continue;
          null === (vP = this.sounds) || void 0 === vP || vP.offer(IP, gP, yP, lP), this.seen++;
          const pP = this.seen <= TP ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            xP = gP + 1 - (jP ? (this.fluidColumn[lP] & SP.d) / 16 : 0);
          pP < TP && qP(AP, pP, IP, gP, yP, lP, xP);
          const LP = IP + .5 - sP[0],
            HP = yP + .5 - sP[2],
            ZP = Math.max(Math.abs(xP - sP[1]), Math.abs(xP - this.feetY));
          if (LP * LP + ZP * ZP + HP * HP <= hP * hP) {
            this.nearSeen++;
            const PP = this.nearSeen <= TP ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            PP < TP && qP(fP, PP, IP, gP, yP, lP, xP)
          }
        }
        var yP;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, TP), this.next = this.live, this.live = AP, this.nearCount = Math.min(this.nearSeen, TP), this.nearNext = this.nearLive, this.nearLive = fP, null === (yP = this.sounds) || void 0 === yP || yP.endSweep(PP, AP, this.count))
      }
      emit(PP, JP, RP) {
        const AP = this.count;
        if (0 === AP) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var fP;
        (this.emberBudget = KP(this.emberBudget, AP, 3, 4, JP), this.popBudget = KP(this.popBudget, this.nearCount, 14, .5, JP), this.smokeBudget = KP(this.smokeBudget, AP, 6, .6, JP), RP && this.emberBudget >= 1 && this.pickCell(PP, this.live, AP, 0) && this.embers.emit(PP, this.centre, this.frame) && this.emberBudget--, RP && this.smokeBudget >= 1 && this.pickCell(PP, this.live, AP, 0) && this.smoke.emit(PP, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(PP, this.nearLive, this.nearCount, .3) && (!RP || this.pops.emit(PP, this.centre, this.frame))) && (RP && this.popSmoke.emit(PP, this.centre, this.frame), null === (fP = this.sounds) || void 0 === fP || fP.pop(PP, this.centre), this.popBudget--)
      }
      pickCell(PP, JP, RP, AP) {
        const fP = Math.floor(Math.random() * RP),
          sP = JP.xs[fP],
          SP = JP.ys[fP],
          GP = JP.zs[fP];
        if (PP.getBlockId(sP, SP, GP) !== JP.blockIds[fP] || 0 !== PP.getBlockId(sP, SP + 1, GP)) return !1;
        const lP = this.centre;
        return lP[0] = sP + .5 + AP * (2 * Math.random() - 1), lP[1] = JP.surfaceYs[fP], lP[2] = GP + .5 + AP * (2 * Math.random() - 1), !0
      }
    }

    function KP(PP, JP, RP, AP, fP) {
      return Math.min(PP + Math.min(JP / RP, AP) * fP, 2)
    }

    function BP(PP, JP) {
      let RP;
      const sP = new dP(PP, new yP(PP, JP));
      return {
        onCreate(PP) {
          RP = PP,
            function() {
              return "undefined" !== typeof window && (PP = (0, fP.isMobile)(), JP = (0, AP.b)(), PP && null !== JP && QP.has(JP));
              var PP, JP
            }() && sP.drawNoParticles()
        },
        onAfterRender(PP) {
          sP.onAfterRender(RP, PP)
        },
        onClose() {
          sP.dispose()
        }
      }
    }
    const QP = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  11067: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      h: () => fP
    });
    var AP = RP(23);
    const fP = "localBlockBroken";

    function sP() {
      return {
        onPlayerChangeBlock(PP, JP, RP, sP, SP, GP) {
          "Air" === GP && AP.m.lg(fP)
        }
      }
    }
  },
  42490: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      i: () => sP
    });
    const AP = 1 / .6,
      fP = {
        kind: "smokePuff"
      };
    class sP {
      constructor(PP, JP, RP) {
        this.style = PP, this.capacity = JP, this.half = RP, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(PP, JP, RP) {
        var AP;
        let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (RP === this.lastFrame) return !1;
        if (this.lastFrame = RP, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const sP = null !== (AP = this.particles) && void 0 !== AP ? AP : this.make(PP, JP, RP);
        return sP && (sP.moveTo(JP, this.half), sP.emit(fP)), !0
      }
      make(PP, JP, RP) {
        if (RP - this.failedFrame < this.retryFrames && RP >= this.failedFrame) return null;
        const sP = PP.createParticles(function(PP, JP) {
          var RP;
          const [
            [sP, SP, GP],
            [lP, wP, IP]
          ] = PP.colours, [gP, jP] = "number" === typeof PP.alpha ? [PP.alpha, PP.alpha] : PP.alpha;
          return {
            texture: null !== (RP = PP.texture) && void 0 !== RP ? RP : PP.soft ? fP : "square_particle",
            capacity: JP,
            minLifeTime: PP.life[0] / AP,
            maxLifeTime: PP.life[1] / AP,
            minEmitPower: PP.power[0] * AP,
            maxEmitPower: PP.power[1] * AP,
            minSize: PP.size[0],
            maxSize: PP.size[1],
            emitRate: 0,
            gravity: [0, PP.lift * AP * AP, 0],
            dir1: [-PP.spread, 1, -PP.spread],
            dir2: [PP.spread, 1, PP.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [sP, SP, GP, gP],
              maxColor: [lP, wP, IP, jP]
            }, {
              timeFraction: 1,
              minColor: [sP, SP, GP, 0],
              maxColor: [lP, wP, IP, 0]
            }],
            blendMode: PP.blendMode
          }
        }(this.style, this.capacity), {
          pos: JP,
          half: this.half
        });
        return sP.isLive() ? (this.retryFrames = 0, this.particles = sP, sP) : (sP.dispose(), this.failedFrame = RP, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var PP;
        null === (PP = this.particles) || void 0 === PP || PP.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  40778: (PP, JP, RP) => {
    function AP(PP, JP) {
      return null === PP || null === JP ? PP === JP : PP[0] === JP[0] && PP[1] === JP[1] && PP[2] === JP[2]
    }

    function fP(PP) {
      return [PP[0] + .5, PP[1] + .5, PP[2] + .5]
    }
    RP.d(JP, {
      d: () => fP,
      e: () => AP
    })
  },
  41715: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => pP,
      h: () => zP,
      l: () => HP,
      p: () => vP,
      t: () => gP,
      u: () => GP,
      v: () => xP,
      x: () => lP,
      z: () => jP
    });
    var AP = RP(11740),
      fP = RP(11649);
    const sP = AP.i.map((PP => {
        const JP = (0, AP.e)(PP.source, PP.reach).map((PP => fP.f[PP].id)),
          RP = "water" === PP.family;
        return Object.freeze({
          name: PP.kind,
          family: PP.family,
          reach: PP.reach,
          stepTicks: RP ? 5 : 10,
          slopeDistance: RP ? 4 : 2,
          sourceId: fP.f[PP.source].id,
          fallingId: fP.f[(0, AP.c)(PP.source)].id,
          flowingIds: Object.freeze(JP),
          makesSources: RP,
          stillId: fP.f[PP.still].id
        })
      })),
      SP = new Map;
    for (const ZP of sP) SP.set(ZP.sourceId, Object.freeze({
      kind: ZP,
      state: "source",
      distance: 0
    })), SP.set(ZP.fallingId, Object.freeze({
      kind: ZP,
      state: "falling",
      distance: 0
    })), ZP.flowingIds.forEach(((PP, JP) => {
      SP.set(PP, Object.freeze({
        kind: ZP,
        state: "flowing",
        distance: JP + 1
      }))
    }));

    function GP(PP) {
      return sP.find((JP => JP.name === PP))
    }

    function lP(PP) {
      return null === PP ? void 0 : SP.get(PP)
    }
    const wP = new Uint8Array(65536);
    for (const [ZP, nP] of SP) wP[ZP] = "source" === nP.state ? 1 : 2;
    const IP = new Map;
    for (const ZP of sP) IP.set(ZP.stillId, ZP.family);

    function gP(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.kind.family) && void 0 !== JP ? JP : jP(PP)
    }

    function jP(PP) {
      var JP;
      return null === PP ? null : null !== (JP = IP.get(PP)) && void 0 !== JP ? JP : null
    }
    fP.f.Obsidian.id, fP.f["Messy Stone"].id;

    function vP(PP) {
      return sP.filter((JP => JP.family === PP)).flatMap((PP => [PP.stillId, PP.sourceId, PP.fallingId, ...PP.flowingIds]))
    }
    const yP = 64,
      zP = 48,
      pP = 15;

    function xP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let PP = 0;
        for (const JP of sP) PP = Math.max(PP, JP.stillId, JP.sourceId, JP.fallingId, ...JP.flowingIds);
        return PP
      }() + 1;
      const JP = new Uint8Array(PP);
      for (const AP of sP) {
        const fP = ("water" === AP.family ? 1 : 2) << 4;
        for (const RP of [AP.stillId, AP.sourceId]) RP < PP && (JP[RP] = fP);
        for (const sP of [AP.fallingId, ...AP.flowingIds]) sP < PP && (JP[sP] = fP | yP | ("flowing" !== (RP = SP.get(sP)).state ? 0 : 2 + Math.round(12 * RP.distance / RP.kind.reach)))
      }
      var RP;
      return JP
    }
    let LP = null;

    function HP() {
      return LP ??= xP(), LP
    }
  },
  6917: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      f: () => AP,
      h: () => sP,
      i: () => lP,
      l: () => SP
    });
    const AP = ["sine", "triangle", "square", "sawtooth"],
      fP = 55,
      sP = {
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

    function SP(PP) {
      return "string" !== typeof PP ? PP : Object.hasOwn(sP, PP) ? sP[PP] : null
    }

    function GP(PP, JP, RP) {
      return Math.min(RP, Math.max(JP, PP))
    }

    function lP(PP) {
      const JP = GP(PP.durationMs, 10, 500),
        RP = GP(PP.attackMs, 0, JP),
        {
          intonation: fP
        } = PP;
      return {
        waveform: AP.includes(PP.waveform) ? PP.waveform : "sine",
        pitchHz: GP(PP.pitchHz, 20, 4e3),
        glideSemitones: GP(PP.glideSemitones, -24, 24),
        durationMs: JP,
        attackMs: RP,
        releaseMs: GP(PP.releaseMs, 0, JP - RP),
        lowpassHz: null === PP.lowpassHz ? null : GP(PP.lowpassHz, 20, 2e4),
        volume: GP(PP.volume, 0, 2),
        intonation: {
          variationSemitones: GP(fP.variationSemitones, 0, 6),
          declineSemitones: GP(fP.declineSemitones, 0, 12),
          questionRiseSemitones: GP(fP.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: GP(fP.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: GP(PP.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);