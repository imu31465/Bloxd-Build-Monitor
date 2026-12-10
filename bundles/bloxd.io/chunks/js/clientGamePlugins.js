export const id = 36;
export const ids = [36];
export const modules = {
  42258: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      g: () => tN,
      h: () => fN,
      k: () => ON,
      o: () => uN,
      q: () => KN,
      u: () => HN,
      y: () => FN,
      z: () => VN
    });
    const tN = 1.001,
      ON = .501,
      VN = .025,
      uN = .75,
      KN = .375,
      HN = 1 - (1 - uN) / (1 - KN);

    function FN(NN) {
      return NN * (1 - KN) / (1 - KN * NN)
    }
    const fN = .08,
      rN = 4;

    function dN() {
      const NN = ON,
        nN = VN,
        eN = NN - nN / 2,
        tN = (2 * NN - 2 * nN) / (2 * rN - 1),
        uN = [];
      for (const ON of [-eN, eN])
        for (const VN of [-eN, eN])
          for (let eN = 0; eN < rN; eN++) {
            const KN = -NN + nN + tN * (2 * eN + .5);
            uN.push([tN, nN, nN, KN, ON, VN]), uN.push([nN, tN, nN, ON, KN, VN]), uN.push([nN, nN, tN, ON, VN, KN])
          }
      for (const ON of [-eN, eN])
        for (const NN of [-eN, eN])
          for (const tN of [-eN, eN]) uN.push([nN, nN, nN, ON, NN, tN]);
      return uN
    }
  },
  43519: (NN, nN, eN) => {
    function tN(NN) {
      return void 0 === NN ? void 0 : [NN[0], NN[1], NN[2]]
    }

    function ON(NN) {
      const nN = NN.particles;
      return {
        opts: {
          texture: nN.texture,
          capacity: nN.capacity,
          minLifeTime: nN.minLifeTime,
          maxLifeTime: nN.maxLifeTime,
          minSize: nN.minSize,
          maxSize: nN.maxSize,
          minEmitPower: nN.minEmitPower,
          maxEmitPower: nN.maxEmitPower,
          emitRate: nN.emitRate,
          gravity: tN(nN.gravity),
          dir1: tN(nN.dir1),
          dir2: tN(nN.dir2),
          colorGradients: nN.colorGradients,
          blendMode: nN.blendMode
        },
        half: [nN.width / 2, nN.height / 2, nN.depth / 2]
      }
    }
    eN.d(nN, {
      d: () => ON
    })
  },
  43511: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      f: () => tN
    });
    const tN = 130,
      ON = {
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
  41469: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => FN,
      k: () => HN,
      o: () => uN
    });
    var tN = eN(145);
    const ON = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      VN = "PetRoot";
    let uN = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      KN = ON;
    new Map, new Map, new Map;

    function HN(NN) {
      var nN;
      return null !== (nN = (0, tN.c)(uN, NN)) && void 0 !== nN ? nN : null
    }

    function FN(NN) {
      var nN;
      return null !== (nN = (0, tN.c)(KN, NN)) && void 0 !== nN ? nN : null
    }
  },
  43509: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      f: () => FN,
      j: () => HN,
      n: () => rN
    });
    var tN = eN(145),
      ON = eN(3064),
      VN = eN(43511);
    const uN = ["hat", "head"];
    class KN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = NN, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.oT = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(NN) {
        var nN;
        const {
          feet: eN,
          heading: tN,
          tuning: ON
        } = NN, VN = Math.min(Math.max(NN.dt, 0), .1), {
          pose: uN,
          oT: KN,
          target: FN
        } = this;
        if (this.started && VN > 0) {
          const NN = Math.hypot(eN[0] - this.lastFeet[0], eN[1] - this.lastFeet[1], eN[2] - this.lastFeet[2]);
          this.speed += (NN / VN - this.speed) * Math.min(VN / .15, 1)
        }
        this.lastFeet[0] = eN[0], this.lastFeet[1] = eN[1], this.lastFeet[2] = eN[2];
        const fN = this.speed > .3;
        this.stillS = fN ? 0 : this.stillS + VN;
        const dN = this.stillS >= .6 && !this.tricking(ON) ? "perched" : "flying";
        "flying" === dN && "perched" === uN.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += VN, this.stepTrick(ON, "flying" === dN && fN && this.sinceTakeOffS >= .4, VN), uN.mode = dN, uN.moving = fN;
        const LN = Math.sin(tN),
          BN = Math.cos(tN);
        "perched" === dN ? (rN(FN, eN, ON.perchOffset, LN, BN), FN[1] += NN.headTopY - eN[1]) : (rN(FN, eN, ON.followOffset, LN, BN), FN[1] += HN(ON, NN.timeS));
        const {
          pos: jN
        } = uN, TN = Math.hypot(FN[0] - jN[0], FN[1] - jN[1], FN[2] - jN[2]);
        if (!this.started || TN > 8 || "perched" === dN && (this.perchLocked || TN < .05)) this.perchLocked = this.started && "perched" === dN, jN[0] = FN[0], jN[1] = FN[1], jN[2] = FN[2], KN[0] = KN[1] = KN[2] = 0;
        else {
          const NN = ON.followStiffness;
          for (let nN = 0; nN < 3; nN++) KN[nN] += (NN * NN * (FN[nN] - jN[nN]) - 2 * NN * KN[nN]) * VN, jN[nN] += KN[nN] * VN
        }
        const hN = tN + ON.yawOffset;
        var RN;
        return this.started ? uN.yaw += ((RN = hN - uN.yaw) - 2 * Math.PI * Math.round(RN / (2 * Math.PI))) * Math.min(8 * VN, 1) : uN.yaw = hN, this.started = !0, uN.seated = "perched" === dN && this.perchLocked, uN.clip = null === (nN = ON.clips) || void 0 === nN ? void 0 : nN[this.ze(dN, ON)], uN
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(NN) {
        return void 0 !== NN.trick && this.trickS < NN.trick.lengthS
      }
      stepTrick(NN, nN, eN) {
        var tN;
        this.trickS += eN;
        const {
          trick: ON
        } = NN;
        ON && void 0 !== (null === (tN = NN.clips) || void 0 === tN ? void 0 : tN.trick) && nN && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(ON)), this.untilTrickS -= eN, this.untilTrickS <= 0 && !this.tricking(NN) && (this.trickS = 0, this.untilTrickS = this.trickGap(ON)))
      }
      trickGap(NN) {
        let {
          minGapS: nN,
          maxGapS: eN
        } = NN;
        return nN + (eN - nN) * this.random()
      }
      ze(NN, nN) {
        return "perched" === NN ? this.perchLocked ? "perch" : "land" : this.tricking(nN) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function HN(NN, nN) {
      return NN.bobAmplitude * Math.sin(2 * Math.PI * NN.bobHz * nN)
    }

    function FN(NN, nN) {
      let eN = VN.f;
      for (const KN of uN) {
        const uN = NN[KN];
        if (void 0 === uN) continue;
        const HN = (0, tN.c)(VN.d[KN], uN);
        void 0 !== HN && HN > eN && !fN((0, tN.c)(ON.g[KN], uN), nN) && (eN = HN)
      }
      return (eN - VN.f) / 64
    }

    function fN(NN, nN) {
      var eN;
      const tN = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.attachments) && void 0 !== eN ? eN : [];
      return tN.length > 0 && tN.every((NN => {
        var eN, tN;
        return null !== (eN = null === (tN = NN.hideOnArmourPartsEquip) || void 0 === tN ? void 0 : tN.some(nN)) && void 0 !== eN && eN
      }))
    }

    function rN(NN, nN, eN, tN, ON) {
      const [VN, uN, KN] = eN;
      NN[0] = nN[0] + VN * ON + KN * tN, NN[1] = nN[1] + uN, NN[2] = nN[2] - VN * tN + KN * ON
    }
  },
  7273: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => MN,
      e: () => CN
    });
    var tN = eN(7275),
      ON = eN(435);
    const VN = 120,
      uN = 260,
      KN = 1.15,
      HN = 1.2,
      FN = 2,
      fN = 1.08,
      rN = .8,
      dN = .95,
      LN = 8,
      BN = "[\"')\\]\u300d\u300f\uff09]*",
      jN = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${BN}$`),
      TN = new RegExp(`[?\uff1f]${BN}$`),
      hN = new RegExp(`[!\uff01]${BN}$`),
      RN = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      XN = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      YN = new RegExp(`[${XN}]`),
      gN = new RegExp(`[${XN}]|[^${XN}]+`, "g"),
      JN = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function iN(NN) {
      let nN = 2166136261;
      for (let eN = 0; eN < NN.length; eN++) nN ^= NN.charCodeAt(eN), nN = Math.imul(nN, 16777619);
      return (nN >>> 0) / 4294967295 * 2 - 1
    }

    function wN(NN) {
      var nN;
      if (YN.test(NN)) return 1;
      const eN = NN.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        tN = eN.replace(/[^0-9]/g, "");
      if (tN.length > 0 && !/\p{L}/u.test(eN)) return Math.min(tN.length, 4);
      const ON = null !== (nN = eN.match(JN)) && void 0 !== nN ? nN : [];
      if (0 === ON.length) {
        var VN, uN;
        const NN = null !== (VN = null === (uN = eN.match(/\p{L}/gu)) || void 0 === uN ? void 0 : uN.length) && void 0 !== VN ? VN : 0;
        return 0 === NN ? 0 : Math.min(Math.max(1, Math.round(NN / 2.5)), LN)
      }
      const KN = eN.replace(/[^\p{L}]/gu, ""),
        HN = ON.length > 1 && "e" === ON.at(-1) && KN.endsWith("e") && !KN.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(NN.replace(/[^\p{L}]/gu, ""));
      return Math.min(ON.length - (HN ? 1 : 0), LN)
    }

    function ZN(NN) {
      return NN.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function bN(NN) {
      const nN = NN.replace(/[^\p{L}]/gu, "");
      return nN.length >= 2 && nN === nN.toUpperCase() && nN !== nN.toLowerCase()
    }

    function GN(NN, nN) {
      var eN;
      const LN = nN && (0, tN.k)(nN),
        BN = null !== (eN = null === LN || void 0 === LN ? void 0 : LN.syllableMs) && void 0 !== eN ? eN : tN.b,
        XN = function(NN) {
          const nN = [];
          for (const tN of (0, ON.jc)(NN))
            if ("string" === typeof tN)
              for (const NN of tN.split(/(\s+)/)) {
                if ("" === NN) continue;
                if (/^\s+$/.test(NN)) {
                  nN.push({
                    kind: "space",
                    text: NN
                  });
                  continue
                }
                if (!YN.test(NN)) {
                  nN.push({
                    kind: "word",
                    text: NN,
                    delayMs: 0
                  });
                  continue
                }
                let tN = !0;
                for (const ON of null !== (eN = NN.match(gN)) && void 0 !== eN ? eN : []) {
                  var eN;
                  const NN = nN.at(-1);
                  tN || "word" !== (null === NN || void 0 === NN ? void 0 : NN.kind) || YN.test(ON) || /[\p{L}\p{N}]/u.test(ON) ? (tN || nN.push({
                    kind: "space",
                    text: "\u200b"
                  }), nN.push({
                    kind: "word",
                    text: ON,
                    delayMs: 0
                  }), tN = !1) : NN.text += ON
                }
              } else nN.push({
                kind: "icon",
                text: tN.icon,
                delayMs: 0
              });
          return nN
        }(NN),
        JN = [];
      let GN = [];
      for (const tN of XN) "space" !== tN.kind && (GN.push(tN), jN.test(tN.text) && (JN.push(GN), GN = []));
      JN.push(GN);
      const sN = [];
      let cN = 0;
      for (const tN of JN) {
        var oN, yN;
        const NN = null !== (oN = null === (yN = tN.at(-1)) || void 0 === yN ? void 0 : yN.text) && void 0 !== oN ? oN : "",
          nN = TN.test(NN),
          eN = hN.test(NN),
          ON = tN.map((NN => "word" === NN.kind ? wN(NN.text) : 1)),
          XN = ON.findLastIndex((NN => NN > 0));
        for (const [TN, hN] of tN.entries()) {
          const NN = "word" === hN.kind,
            tN = ON[TN];
          hN.delayMs = cN;
          for (let ON = 0; LN && ON < tN; ON++) {
            const {
              intonation: VN
            } = LN;
            let uN = XN > 0 ? -VN.declineSemitones * (TN / XN) : 0;
            uN += iN(`${ZN(hN.text)}|${ON}`) * VN.variationSemitones;
            const jN = Math.min(1, VN.variationSemitones);
            let RN = LN.glideSemitones,
              YN = 1;
            eN && (uN += VN.exclaimLiftSemitones, YN *= KN), nN && TN === XN && (uN += VN.questionRiseSemitones * (tN > 1 ? .5 + .5 * ON / (tN - 1) : 1), ON === tN - 1 && (RN = Math.abs(RN) + VN.questionRiseSemitones / 2)), NN && bN(hN.text) && (uN += FN * jN, YN *= HN), tN > 1 && 0 === ON && (uN += rN * jN, YN *= fN), sN.push({
              atMs: cN + ON * BN,
              semitones: uN,
              glideSemitones: RN,
              durationMs: ON < tN - 1 ? Math.min(LN.durationMs, BN * dN) : LN.durationMs,
              level: YN
            })
          }
          cN += tN * BN + (jN.test(hN.text) ? uN : RN.test(hN.text) ? VN : 0)
        }
      }
      return {
        pieces: XN.map((NN => "space" === NN.kind ? NN : "icon" === NN.kind ? {
          kind: "icon",
          icon: NN.text,
          delayMs: NN.delayMs
        } : {
          kind: "word",
          text: NN.text,
          delayMs: NN.delayMs
        })),
        blips: sN
      }
    }
    var sN = eN(1441),
      cN = eN(1485),
      oN = eN(2435);

    function yN(NN) {
      if ("string" === typeof NN) return NN;
      const nN = cN.f.get().getCurrentLanguageCode();
      return (0, sN.r)(nN, NN.translationKey, (0, sN.n)(NN.params, oN.d.shown))
    }

    function CN(NN) {
      const nN = void 0 === NN.voice ? null : (0, tN.n)(NN.voice),
        eN = nN && (0, tN.k)(nN);
      return {
        plan: GN(yN(NN.line), eN),
        synth: eN
      }
    }

    function MN(NN) {
      const nN = [];
      let eN = [];
      for (const [ON, VN] of NN.entries()) {
        var tN;
        "space" === VN.kind && (" " !== VN.text || "icon" !== (null === (tN = NN[ON + 1]) || void 0 === tN ? void 0 : tN.kind)) ? (eN.length > 0 && nN.push(eN), nN.push([VN]), eN = []) : eN.push(VN)
      }
      return eN.length > 0 && nN.push(eN), nN
    }
  },
  7279: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      h: () => rN
    });
    var tN = eN(7287),
      ON = eN(21);
    const VN = .25,
      uN = .85,
      KN = .02,
      HN = .01;

    function FN(NN, nN, eN, tN, ON, VN, KN) {
      const {
        waveform: HN,
        pitchHz: FN,
        attackMs: fN,
        releaseMs: rN,
        lowpassHz: dN
      } = eN, LN = ON + tN.durationMs / 1e3, BN = FN * 2 ** (tN.semitones / 12), jN = NN.createOscillator();
      jN.type = HN, jN.frequency.setValueAtTime(BN, ON), jN.frequency.exponentialRampToValueAtTime(BN * 2 ** (tN.glideSemitones / 12), LN);
      const TN = ON + Math.min(fN, tN.durationMs) / 1e3,
        hN = NN.createGain();
      hN.gain.setValueAtTime(0, ON), hN.gain.linearRampToValueAtTime(VN, TN), hN.gain.linearRampToValueAtTime(VN * uN, Math.max(TN, LN - rN / 1e3)), hN.gain.linearRampToValueAtTime(0, LN);
      const RN = [jN];
      if (null !== dN) {
        const nN = NN.createBiquadFilter();
        nN.type = "lowpass", nN.frequency.value = dN, RN.push(nN)
      }
      RN.push(hN, nN);
      for (let uN = 1; uN < RN.length; uN++) RN[uN - 1].connect(RN[uN]);
      return jN.onended = () => {
        for (const NN of RN.slice(0, -1)) NN.disconnect();
        KN()
      }, jN.start(ON), jN.stop(LN), jN
    }

    function fN(NN, nN, eN, tN, ON, uN) {
      if (0 === tN.length) return uN(), () => {};
      const fN = VN * eN.volume * ON,
        rN = NN.createGain();
      rN.connect(nN);
      const dN = NN.currentTime + KN,
        LN = new Set;
      for (const VN of tN) {
        const nN = FN(NN, rN, eN, VN, dN + VN.atMs / 1e3, fN * VN.level, (() => {
          LN.delete(nN), 0 === LN.size && (rN.disconnect(), uN())
        }));
        LN.add(nN)
      }
      return () => {
        const nN = NN.currentTime;
        rN.gain.setTargetAtTime(0, nN, HN);
        for (const NN of LN) try {
          NN.stop(nN + 5 * HN)
        } catch {}
      }
    }

    function rN(NN, nN) {
      var eN;
      const VN = tN.Howler.ctx,
        uN = tN.Howler.masterGain;
      if (!VN || !uN || !ON.d.get("soundOnFromAd")) return () => {};
      const KN = tN.Howler;
      return null === (eN = KN._autoResume) || void 0 === eN || eN.call(KN), fN(VN, uN, NN, nN, ON.d.get("soundVolume"), (() => {
        var NN;
        null === (NN = KN._autoSuspend) || void 0 === NN || NN.call(KN)
      }))
    }
  },
  43503: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      closeClientGame: () => Gn,
      createDefaultClientPlugins: () => bn
    });
    var tN = eN(448);

    function ON() {
      let NN;
      return {
        onCreate(nN) {
          NN = nN
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(nN, eN, ON, VN, uN, KN) {
          var HN, FN;
          if ("Iron Chest" !== NN.getMetaInfo(uN).rootName) return;
          if (!NN.hasEffect(nN, "Thief")) return;
          const fN = NN.getBlockData(eN, ON, VN);
          return NN.getPlayerDbId(nN) !== (null === fN || void 0 === fN || null === (HN = fN.persisted) || void 0 === HN || null === (FN = HN.shared) || void 0 === FN ? void 0 : FN.ownerDbId) ? (NN.sendMessage(nN, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: tN.S.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var VN = eN(3723),
      uN = eN(772);
    const KN = 8.4,
      HN = 1e-4,
      FN = .15,
      fN = .04,
      rN = [.12, .04, .12],
      dN = 26,
      LN = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: HN,
        maxLifeTime: HN,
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
        blendMode: VN.g.Standard
      },
      BN = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: dN,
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
        blendMode: VN.g.Standard
      },
      jN = [0, 0, 0],
      TN = [0, 0, 0];

    function hN(NN) {
      const nN = new Map;
      let eN = null;

      function tN(NN) {
        var nN, eN;
        null === (nN = NN.bubbles) || void 0 === nN || nN.stop(), null === (eN = NN.fish) || void 0 === eN || eN.stop()
      }

      function ON(eN) {
        if (!eN.readDrawnPosition(NN, TN)) {
          for (const NN of nN.values()) {
            var tN;
            null === (tN = NN.bubbles) || void 0 === tN || tN.setEmitRate(0)
          }
          return
        }
        const ON = performance.now();
        for (const [NN, uN] of nN) {
          var VN;
          if (null === (VN = uN.bubbles) || void 0 === VN || VN.setEmitRate(0), !eN.readDrawnPosition(NN, jN)) continue;
          if (!((jN[0] - TN[0]) ** 2 + (jN[1] - TN[1]) ** 2 + (jN[2] - TN[2]) ** 2 < 900)) continue;
          const nN = Math.max(0, uN.biteAt - ON),
            tN = uN.approachDurationMs > 0 ? Math.min(1, 1 - nN / uN.approachDurationMs) : 1,
            HN = (uN.approachDurationMs - nN) / 1e3,
            hN = uN.phase + .25 * Math.sin(1.7 * HN + uN.phase),
            RN = Math.min(uN.approachDurationMs / 3e3 * 2.8, KN) * (1 - tN) * (1 + .15 * Math.sin(2.1 * HN + uN.phase)),
            XN = Math.min(1, 4 * (1 - tN)),
            YN = (.45 * Math.sin(4.1 * HN + uN.phase) + .18 * Math.sin(9.7 * HN + 2 * uN.phase)) * XN,
            gN = jN[0] + Math.cos(hN) * RN - Math.sin(hN) * YN,
            JN = Math.ceil(uN.surfaceY),
            iN = jN[2] + Math.sin(hN) * RN + Math.cos(hN) * YN,
            {
              fishAt: wN,
              bubblesAt: ZN
            } = uN;
          wN[0] = ZN[0] = gN, wN[1] = JN + FN, ZN[1] = JN + fN, wN[2] = ZN[2] = iN, uN.fish ??= eN.createParticles(LN, {
            pos: wN
          }), uN.fish.moveTo(wN), uN.fish.emit(1), uN.bubbles ??= eN.createParticles(BN, {
            pos: ZN,
            half: rN
          }), uN.bubbles.moveTo(ZN), uN.bubbles.setEmitRate(dN + 32 * (.5 + .5 * Math.sin(9 * HN + uN.phase)) ** 4 + 13 * tN)
        }
      }
      return {
        onCreate(NN) {
          eN = NN
        },
        onAfterRender() {
          eN && ON(eN)
        },
        onClose() {
          for (const NN of nN.values()) tN(NN);
          nN.clear(), eN = null
        },
        onReceivedMessageFromServer(NN, eN) {
          if (NN !== uN.x) return;
          const {
            hookId: ON,
            waiting: VN
          } = eN;
          if (VN) nN.has(ON) || nN.set(ON, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + VN.remainingMs,
            approachDurationMs: VN.durationMs,
            surfaceY: VN.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const NN = nN.get(ON);
            NN && tN(NN), nN.delete(ON)
          }
        }
      }
    }
    var RN = eN(7279),
      XN = eN(7273);

    function YN(NN) {
      let nN, eN = null,
        tN = null;
      const ON = () => {
        var NN;
        null === (NN = tN) || void 0 === NN || NN(), tN = null
      };
      return {
        onCreate(tN) {
          nN = tN, eN = nN.getClientOption(NN, "dialogue")
        },
        onAfterRender() {
          if (!nN) return;
          const VN = nN.getClientOption(NN, "dialogue");
          if (VN === eN) return;
          if (eN = VN, ON(), !VN || !1 === VN.animateIn) return;
          const {
            plan: uN,
            synth: KN
          } = (0, XN.e)(VN);
          KN && (tN = (0, RN.h)(KN, uN.blips))
        },
        onClose: ON
      }
    }
    var gN = eN(42787);
    const JN = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      iN = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      wN = [0, 1, 2, 0, 2, 3];

    function ZN(NN, nN, eN) {
      var tN;
      let [ON, VN, uN] = nN;
      if (NN.hasPackModel("Furnace")) return null;
      const KN = ((null !== (tN = NN.getMetaInfo(eN).rot) && void 0 !== tN ? tN : 1) - 1) * Math.PI / 2,
        HN = Math.PI + KN,
        FN = Math.cos(HN),
        fN = Math.sin(HN),
        rN = [];
      for (const [BN, jN] of JN) rN.push(BN * FN, jN, -BN * fN);
      const dN = {
          positions: rN,
          indices: wN,
          uvs: iN
        },
        LN = [ON + .5 + .51 * Math.sin(KN), VN + .375, uN + .5 + .51 * Math.cos(KN)];
      return NN.createGameMesh(dN, {
        kind: "furnaceFire"
      }, LN)
    }

    function bN(NN) {
      return Math.floor(NN / 200) % 3
    }

    function GN(NN, nN, eN) {
      NN.setGameMesh(nN, {
        uvOffset: [0, eN / 3]
      })
    }
    const sN = [.12, .025, .12],
      cN = [{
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
          blendMode: VN.g.Standard,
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
          blendMode: VN.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class oN {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(NN, nN) {
        const eN = NN.getBlockId(nN[0], nN[1], nN[2]);
        if ("Furnace" !== NN.getMetaInfo(eN).rootName) return;
        const tN = performance.now();
        let ON = this.smokes.find((NN => NN.pos[0] === nN[0] && NN.pos[1] === nN[1] && NN.pos[2] === nN[2] && NN.zf === eN));
        if (ON || (ON = {
            pos: [nN[0], nN[1], nN[2]],
            zf: eN,
            endMs: tN,
            lastBurstMs: -1 / 0,
            pending: new Array(cN.length).fill(0),
            fire: ZN(NN, nN, eN)
          }, this.smokes.push(ON), null !== ON.fire && (GN(NN, ON.fire, bN(tN)), this.shownFireFrame = -1)), ON.endMs = tN + 6e3, this.smokes.length > 4) {
          const nN = this.smokes.reduce(((NN, nN) => nN.endMs < NN.endMs ? nN : NN));
          yN(NN, nN), this.smokes.splice(this.smokes.indexOf(nN), 1)
        }
        tN - ON.lastBurstMs >= 300 && (ON.lastBurstMs = tN, cN.forEach(((NN, nN) => {
          ON.pending[nN] += NN.style.count
        })))
      }
      onAfterRender(NN, nN) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const eN = performance.now();
        this.smokes = this.smokes.filter((nN => {
          const [tN, ON, VN] = nN.pos, uN = eN < nN.endMs && NN.getBlockId(tN, ON, VN) === nN.zf;
          return uN || yN(NN, nN), uN
        }));
        const tN = bN(eN);
        if (tN !== this.shownFireFrame) {
          this.shownFireFrame = tN;
          for (const nN of this.smokes) null !== nN.fire && GN(NN, nN.fire, tN)
        }
        if (!NN.particlesEnabled()) {
          for (const NN of this.smokes) NN.pending.fill(0);
          return
        }
        const ON = Math.min(nN, 250) / 1e3;
        for (const VN of this.smokes) {
          const [nN, tN, uN] = VN.pos;
          if (0 !== NN.getBlockId(nN, tN + 1, uN)) {
            VN.pending.fill(0);
            continue
          }
          const KN = (VN.endMs - eN) / 6e3,
            HN = this.centre;
          HN[0] = nN + .5, HN[1] = tN + 1.275, HN[2] = uN + .5, cN.forEach(((nN, eN) => {
            VN.pending[eN] += nN.perSecond * KN * ON;
            const tN = Math.floor(VN.pending[eN]);
            tN > 0 && this.emit(NN, eN, HN, tN) && (VN.pending[eN] -= tN)
          }))
        }
      }
      dispose(NN) {
        for (const eN of this.smokes) yN(NN, eN);
        this.smokes = [];
        for (const eN of null !== (nN = this.puffers) && void 0 !== nN ? nN : []) {
          var nN;
          eN.dispose()
        }
        this.puffers = null
      }
      emit(NN, nN, eN, tN) {
        return this.puffers ??= cN.map((NN => {
          let {
            style: nN,
            perSecond: eN
          } = NN;
          const tN = (nN.count / .3 + eN) * nN.life[1];
          return new gN.g(nN, Math.ceil(4 * tN), sN)
        })), this.puffers[nN].emit(NN, eN, this.renderFrame, tN)
      }
    }

    function yN(NN, nN) {
      null !== nN.fire && (NN.disposeGameMesh(nN.fire), nN.fire = null)
    }

    function CN() {
      let NN;
      const nN = new oN;
      return {
        onCreate(nN) {
          NN = nN
        },
        onReceivedMessageFromServer(eN, tN) {
          eN === uN.y && nN.start(NN, tN)
        },
        onAfterRender(eN) {
          nN.onAfterRender(NN, eN)
        },
        onClose() {
          nN.dispose(NN)
        }
      }
    }
    var MN = eN(888),
      DN = eN(41469),
      pN = eN(43509),
      vN = eN(43519);
    class IN {
      constructor(NN, nN, eN) {
        this.api = NN, this.wearer = nN, this.name = eN, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new pN.b, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new SN(NN, {
          local: !1
        })
      }
      update(NN) {
        var nN;
        const eN = (0, DN.k)(this.name);
        if (!eN) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === eN.model && this.madeFrom.scale === eN.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(eN.model, eN.scale), this.madeFrom = eN, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(NN.drawn && !NN.ownFirstPerson)) return this.trail.update(this.trailOf(eN), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const tN = this.motion.step({
          dt: NN.dt,
          feet: NN.feet,
          heading: NN.heading,
          headTopY: NN.headTopY + this.rise,
          tuning: eN,
          timeS: NN.timeS
        });
        this.model.setPose(tN.pos, tN.yaw + Math.PI), this.model.setClip(null !== (nN = tN.clip) && void 0 !== nN ? nN : null);
        const ON = tN.seated ? eN : null;
        ON !== this.perchedWith && (this.perchedWith = ON, this.setPerch()), this.setShown(!0), this.raiseNametag(eN.nametagRaise + this.rise), this.trail.update(this.trailOf(eN), "flying" === tN.mode && tN.moving ? tN.pos : null, tN.yaw)
      }
      allowTrail(NN) {
        this.trailAllowed = NN
      }
      wearOver(NN) {
        NN !== this.rise && (this.rise = NN, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(NN) {
        var nN;
        return this.trailAllowed && null !== (nN = NN.trail) && void 0 !== nN ? nN : null
      }
      raiseNametag(NN) {
        NN !== this.raised && (this.raised = NN, this.api.setNametagOffset(this.wearer, NN))
      }
      freeModel() {
        var NN;
        null === (NN = this.model) || void 0 === NN || NN.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var NN;
        const nN = this.perchedWith;
        var eN;
        if (!nN) return void(null === (eN = this.model) || void 0 === eN || eN.setPerch(null));
        const [tN, ON, VN] = nN.perchOffset;
        null === (NN = this.model) || void 0 === NN || NN.setPerch({
          xe: this.wearer,
          offset: [tN, ON + this.rise, VN],
          yaw: nN.yawOffset
        })
      }
      setShown(NN) {
        this.model && NN !== this.shown && (this.shown = NN, this.model.setVisible(NN))
      }
    }
    class SN {
      constructor(NN, nN) {
        this.api = NN, this.opts = nN, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== nN;
        if (NN !== this.madeFrom && this.stop(), !NN) return;
        const ON = tN && null !== nN;
        if (nN) {
          const {
            centre: tN
          } = this;
          if ((0, pN.n)(tN, nN, NN.offset, Math.sin(eN), Math.cos(eN)), this.particles) this.particles.moveTo(tN, this.half);
          else if (ON) {
            const nN = (0, vN.d)(NN);
            this.half = nN.half, this.particles = this.api.createParticles({
              ...nN.opts,
              isLocal: this.opts.local
            }, {
              pos: tN,
              half: nN.half
            }), this.madeFrom = NN, this.emitting = !0
          }
        }
        this.particles && ON !== this.emitting && (this.emitting = ON, this.particles.setEmitRate(ON ? NN.particles.emitRate : 0))
      }
      stop() {
        var NN;
        null === (NN = this.particles) || void 0 === NN || NN.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class kN {
      constructor(NN, nN) {
        this.name = nN, this.particles = void 0, this.particles = new SN(NN, {
          local: !0
        })
      }
      update(NN) {
        const nN = (0, DN.g)(this.name),
          eN = null !== nN && (NN.ownFirstPerson ? nN.ownInFirstPerson : NN.drawn);
        this.particles.update(nN, NN.placed ? NN.feet : null, NN.heading, eN)
      }
      stop() {
        this.particles.stop()
      }
    }
    const UN = .25,
      QN = 48,
      lN = 4,
      xN = 24,
      aN = 12,
      PN = 12,
      EN = .6,
      mN = 1 / MN.d.playerEyeToHeightRatio;

    function WN(NN, nN, eN) {
      const tN = NN.filter((NN => NN[nN] <= QN));
      return tN.sort(((NN, eN) => NN[nN] - eN[nN])), new Set(tN.slice(0, eN).map((NN => NN.id)))
    }

    function zN() {
      let NN;
      const nN = new Map;
      let eN = 0,
        tN = 0;
      const ON = [0, 0, 0],
        VN = {
          feet: ON,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function uN(NN) {
        var nN, eN;
        null === (nN = NN.pet) || void 0 === nN || nN.dispose(), null === (eN = NN.aura) || void 0 === eN || eN.stop()
      }

      function KN(nN, eN) {
        var tN, uN;
        const {
          id: KN
        } = nN, HN = NN.readDrawnPosition(KN, ON) ? NN.getDrawnHeading(KN) : null, FN = null === HN ? null : NN.getDrawnEyeHeight(KN);
        if (VN.placed = null !== HN && null !== FN, null === HN || null === FN) VN.drawn = !1, VN.ownFirstPerson = !1;
        else {
          const nN = eN.cameraPosition;
          VN.heading = HN, VN.headTopY = ON[1] + FN * mN, VN.drawn = NN.isAlive(KN) && NN.isEntityDrawn(KN), VN.ownFirstPerson = NN.isLocalPlayer(KN) && NN.isAlive(KN) && Math.hypot(nN[0] - ON[0], nN[1] - ON[1] - FN, nN[2] - ON[2]) < EN
        }
        null === (tN = nN.pet) || void 0 === tN || tN.update(VN), null === (uN = nN.aura) || void 0 === uN || uN.update(VN)
      }
      return {
        onCreate(nN) {
          NN = nN
        },
        onAfterRender(HN, FN) {
          const fN = HN / 1e3;
          tN += fN, eN -= fN, eN <= 0 && (eN = UN, function(eN) {
            const tN = [];
            for (const uN of NN.getPlayerIds()) {
              const VN = NN.getPlayerCosmetics(uN);
              if (!VN) continue;
              const KN = void 0 !== VN.pet && (0, DN.k)(VN.pet) ? VN.pet : null,
                HN = void 0 !== VN.aura && (0, DN.g)(VN.aura) ? VN.aura : null;
              if (null === KN && null === HN || !NN.readDrawnPosition(uN, ON)) continue;
              const FN = Math.hypot(ON[0] - eN[0], ON[1] - eN[1], ON[2] - eN[2]),
                fN = nN.get(uN);
              tN.push({
                id: uN,
                pet: KN,
                aura: HN,
                rise: null === KN ? 0 : (0, pN.f)(VN, (nN => NN.isArmourPartWorn(uN, nN))),
                petDist: null === KN ? 1 / 0 : FN - (null !== fN && void 0 !== fN && fN.pet ? lN : 0),
                auraDist: null === HN ? 1 / 0 : FN - (null !== fN && void 0 !== fN && fN.aura ? lN : 0)
              })
            }
            const VN = WN(tN, "petDist", xN),
              KN = NN.particlesEnabled(),
              HN = KN ? WN(tN, "auraDist", aN) : new Set,
              FN = KN ? WN(tN.filter((NN => {
                var nN;
                return null !== NN.pet && VN.has(NN.id) && void 0 !== (null === (nN = (0, DN.k)(NN.pet)) || void 0 === nN ? void 0 : nN.trail)
              })), "petDist", PN) : new Set,
              fN = new Set;
            for (const {
                id: ON,
                pet: uN,
                aura: XN,
                rise: YN
              }
              of tN) {
              var rN, dN, LN, BN, jN;
              const eN = null !== (rN = nN.get(ON)) && void 0 !== rN ? rN : {
                  id: ON,
                  pet: null,
                  aura: null
                },
                tN = VN.has(ON) ? uN : null,
                KN = HN.has(ON) ? XN : null;
              var TN, hN, RN;
              (null === (dN = eN.pet) || void 0 === dN ? void 0 : dN.name) !== tN ? (null === (TN = eN.pet) || void 0 === TN || TN.dispose(), eN.pet = null === tN ? null : new IN(NN, ON, tN)) : null === (hN = eN.pet) || void 0 === hN || hN.refreshNametag(), null === (LN = eN.pet) || void 0 === LN || LN.wearOver(YN), null === (BN = eN.pet) || void 0 === BN || BN.allowTrail(FN.has(ON)), (null === (jN = eN.aura) || void 0 === jN ? void 0 : jN.name) !== KN && (null === (RN = eN.aura) || void 0 === RN || RN.stop(), eN.aura = null === KN ? null : new kN(NN, KN)), (eN.pet || eN.aura) && (nN.set(ON, eN), fN.add(ON))
            }
            for (const [NN, ON] of nN) fN.has(NN) || (uN(ON), nN.delete(NN))
          }(FN.cameraPosition)), VN.dt = fN, VN.timeS = tN;
          for (const NN of nN.values()) KN(NN, FN)
        },
        onClose() {
          for (const NN of nN.values()) uN(NN);
          nN.clear()
        }
      }
    }
    var qN = eN(11519);
    const AN = "skyblockLoot",
      Nn = "autoPickupClick";
    var nn = eN(2080);

    function en(NN, nN) {
      return [{
        timeFraction: 0,
        minColor: [255 * NN[0], 255 * NN[1], 255 * NN[2], 1],
        maxColor: [255 * nN[0], 255 * nN[1], 255 * nN[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const tn = [0, 0, 0],
      On = {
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
        dir1: tn,
        dir2: tn,
        blendMode: VN.g.OneOne
      },
      Vn = {
        ...On,
        colorGradients: en([1, .88, .38], [1, .65, .15])
      },
      un = {
        ...On,
        colorGradients: en([.55, .95, 1], [.9, 1, 1])
      },
      Kn = [.5, .5, .5],
      Hn = {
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
        colorGradients: en([1, .12, .12], [1, .35, .2]),
        blendMode: VN.g.OneOne
      };
    class Fn {
      constructor() {
        this.drops = new Map
      }
      vr(NN, nN) {
        if ("overflowFlash" === nN.kind) {
          const [eN, tN, ON] = nN.position, VN = NN.createParticles(Hn, {
            pos: [eN, tN, ON],
            half: Kn
          });
          return VN.emit(18), void VN.stop()
        }
        this.drops.has(nN.itemId) || this.drops.set(nN.itemId, {
          owner: nN.owner,
          cosmetic: nN.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      kr(NN) {
        if (0 === this.drops.size) return;
        const nN = performance.now(),
          eN = NN.getCameraPosition();
        let tN = 0;
        for (const VN of this.drops.values()) null !== VN.particles && tN++;
        for (const [VN, uN] of this.drops) {
          const KN = NN.getPositionView(VN);
          if (null === KN) {
            var ON;
            if (uN.seen || nN - uN.markedAt > 5e3) null !== uN.particles && tN--, null === (ON = uN.particles) || void 0 === ON || ON.stop(), this.drops.delete(VN);
            continue
          }
          uN.cosmetic || !NN.isLocalPlayer(uN.owner) || uN.pickupDelayCleared || (NN.clearPickupDelay(VN), uN.pickupDelayCleared = !0);
          const HN = uN.lastPosition,
            FN = uN.seen && (KN[0] - HN[0]) ** 2 + (KN[1] - HN[1]) ** 2 + (KN[2] - HN[2]) ** 2 > 4e-4,
            fN = (KN[0] - eN[0]) ** 2 + (KN[1] - eN[1]) ** 2 + (KN[2] - eN[2]) ** 2 < 2025;
          uN.seen = !0, HN[0] = KN[0], HN[1] = KN[1], HN[2] = KN[2], FN && (uN.lastMovingAt = nN), null !== uN.particles && (!fN || nN - uN.lastMovingAt > 500) && (uN.particles.stop(), uN.particles = null, tN--), FN && fN && null === uN.particles && tN < 32 && (uN.particles = NN.createParticles(uN.cosmetic ? un : Vn, {
            pos: KN
          }), tN++), null !== uN.particles && (uN.particles.moveTo(KN), uN.particles.setEmitRate(FN ? 12 : 0)), !FN && null === uN.particles && nN - Math.max(uN.lastMovingAt, uN.markedAt) > 2e3 && this.drops.delete(VN)
        }
      }
      dispose() {
        for (const nN of this.drops.values()) {
          var NN;
          null === (NN = nN.particles) || void 0 === NN || NN.stop()
        }
        this.drops.clear()
      }
    }
    const fn = new Set;

    function rn() {
      let NN;
      const nN = new Fn;
      return {
        onCreate(nN) {
          NN = nN
        },
        onReceivedMessageFromServer(eN, tN) {
          if (eN === AN) nN.vr(NN, tN);
          else if (eN === Nn) {
            const NN = tN,
              nN = `${NN.id}|${NN.value}`;
            fn.has(nN) || (fn.add(nN), (0, nn.f)({
              id: NN.id,
              value: NN.value
            }))
          }
        },
        kr() {
          nN.kr(NN)
        },
        onClose() {
          nN.dispose()
        }
      }
    }
    var dn = eN(42779),
      Ln = eN(41067);
    const Bn = "worldBuilderSelection";
    var jn = eN(42258),
      Tn = eN(42750);
    const hn = .06,
      Rn = .02,
      Xn = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Yn = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      gn = (jn.k + Rn) / jn.k,
      Jn = (0, jn.e)().map((NN => {
        let [nN, eN, tN, ON, VN, uN] = NN;
        return [nN * gn, eN * gn, tN * gn, ON * gn, VN * gn, uN * gn]
      })),
      wn = [{
        rgb: [1, .45, .35],
        alpha: jn.o
      }, {
        rgb: [.35, .65, 1],
        alpha: jn.o
      }];

    function Zn() {
      let NN, nN = [];
      const eN = [null, null];

      function ON(nN, tN) {
        const ON = eN[nN];
        null !== ON ? NN.setGameMesh(ON, tN ? {
          anchor: tN,
          visible: !0
        } : {
          visible: !1
        }) : tN && (eN[nN] = (0, Tn.u)(NN, Jn, wn[nN], tN))
      }
      return {
        onCreate(nN) {
          NN = nN
        },
        onReceivedMessageFromServer(eN, VN) {
          eN === Bn && function(eN) {
            let [VN, uN] = eN;
            for (const tN of nN) NN.disposeGameMesh(tN);
            if (nN = [], VN && uN) {
              const {
                low: eN,
                high: ON
              } = (0, tN.zc)(VN, uN), KN = [ON[0] + 1, ON[1] + 1, ON[2] + 1], HN = [(eN[0] + KN[0]) / 2, (eN[1] + KN[1]) / 2, (eN[2] + KN[2]) / 2], FN = [KN[0] - eN[0] + 2 * Rn, KN[1] - eN[1] + 2 * Rn, KN[2] - eN[2] + 2 * Rn];
              nN = [(0, Tn.r)(NN, [
                [HN, FN]
              ], Yn), (0, Tn.r)(NN, (0, Tn.y)(eN, KN, hn), Xn)]
            }
            ON(0, VN), ON(1, (0, Ln.e)(VN, uN) ? null : uN)
          }(VN)
        }
      }
    }

    function bn(NN, nN, eN, tN) {
      return {
        cosmeticCompanions: zN(),
        dialogue: YN(tN.localPlayerId),
        fishing: hN(tN.localPlayerId),
        furnaceSmoke: CN(),
        ironChest: ON(),
        lavaParticles: (0, dn.e)(tN.localPlayerId),
        localBlockBroken: (0, qN.c)(),
        magnetLoot: rn(),
        worldBuilderSelection: Zn()
      }
    }

    function Gn(NN, nN) {
      for (const ON of [NN, ...null !== nN && void 0 !== nN ? nN : []]) try {
        var eN;
        null === ON || void 0 === ON || null === (eN = ON.onClose) || void 0 === eN || eN.call(ON)
      } catch (tN) {
        console.error("Error in client onClose callback", tN)
      }
    }
  },
  42750: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      i: () => uN,
      m: () => KN,
      p: () => FN,
      r: () => rN,
      u: () => dN,
      y: () => fN
    });
    const tN = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ON = [0, 1, 2, 0, 2, 3],
      VN = [4, 5];

    function uN(NN, nN, eN, tN, ON) {
      for (let uN = 0; uN < 6; uN++) VN.includes(uN) === ON && LN(NN, nN, eN, tN, uN)
    }

    function KN(NN, nN, eN, tN) {
      for (let ON = 0; ON < 6; ON++) LN(NN, nN, eN, tN, ON)
    }

    function HN(NN, nN, eN, tN, ON) {
      for (let VN = 0; VN < 3; VN++) {
        const [uN, HN] = [(VN + 1) % 3, (VN + 2) % 3];
        for (const FN of [-1, 1])
          for (const fN of [-1, 1]) {
            const rN = [eN[0], eN[1], eN[2]];
            rN[uN] += FN * tN[uN] / 2, rN[HN] += fN * tN[HN] / 2;
            const dN = [ON, ON, ON];
            dN[VN] = tN[VN] + ON, KN(NN, nN, rN, dN)
          }
      }
    }

    function FN(NN, nN, eN, VN, uN) {
      for (let KN = 0; KN < 6; KN++)
        for (const HN of [0, 1]) {
          const [FN, fN, rN] = [HN + 2, HN + 1, (HN + 3) % 4], dN = NN.length / 3;
          for (const [nN, ON] of [
              [HN, fN],
              [FN, fN],
              [FN, rN],
              [HN, rN]
            ])
            for (let HN = 0; HN < 3; HN++) {
              const FN = tN[3 * (4 * KN + nN) + HN],
                fN = tN[3 * (4 * KN + ON) + HN];
              NN.push((FN + (fN - FN) * uN) * VN / 2 + eN[HN])
            }
          for (const NN of ON) nN.push(dN + NN)
        }
    }

    function fN(NN, nN, eN) {
      const tN = [nN[0] - NN[0], nN[1] - NN[1], nN[2] - NN[2]],
        ON = [(NN[0] + nN[0]) / 2, (NN[1] + nN[1]) / 2, (NN[2] + nN[2]) / 2],
        VN = [];
      for (let uN = 0; uN < 3; uN++) {
        const KN = (uN + 1) % 3,
          HN = (uN + 2) % 3;
        for (const FN of [NN[KN], nN[KN]])
          for (const fN of [NN[HN], nN[HN]]) {
            const NN = [0, 0, 0],
              nN = [eN, eN, eN];
            NN[uN] = ON[uN], nN[uN] = tN[uN] + eN, NN[KN] = FN, NN[HN] = fN, VN.push([NN, nN])
          }
      }
      return VN
    }

    function rN(NN, nN, eN) {
      const tN = nN[0][0],
        ON = [],
        VN = [];
      for (const [uN, HN] of nN) KN(ON, VN, [uN[0] - tN[0], uN[1] - tN[1], uN[2] - tN[2]], HN);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function dN(NN, nN, eN, tN) {
      const ON = [],
        VN = [];
      for (const [uN, HN, FN, fN, rN, dN] of nN) KN(ON, VN, [fN + .5, rN + .5, dN + .5], [uN, HN, FN]);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function LN(NN, nN, eN, VN, uN) {
      let [KN, HN, FN] = eN, [fN, rN, dN] = VN;
      const LN = NN.length / 3;
      for (let ON = 4 * uN; ON < 4 * uN + 4; ON++) NN.push(tN[3 * ON] * fN / 2 + KN, tN[3 * ON + 1] * rN / 2 + HN, tN[3 * ON + 2] * dN / 2 + FN);
      for (const tN of ON) nN.push(LN + tN)
    }
  },
  42779: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => lN
    });
    var tN = eN(921),
      ON = eN(125),
      VN = eN(3723),
      uN = eN(41986),
      KN = eN(42787),
      HN = eN(888),
      FN = eN(40324),
      fN = eN(27);
    const rN = [.5, .75],
      dN = [.9, 1.1],
      LN = HN.d.Xh * HN.d.playerEyeToHeightRatio;
    class BN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TN;
        this.localPlayerId = NN, this.ambientLoops = nN, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          lV: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var NN, nN;
          null === (NN = this.loops[0]) || void 0 === NN || NN.setRelativeVolume(this.levels[0]), null === (nN = this.loops[1]) || void 0 === nN || nN.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(NN, nN, eN) {
        XN(this.ear, NN[0], NN[1] + LN, NN[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - nN, .001)), this.upStretch = Math.max(1, 9 / Math.max(eN + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(NN, nN, eN, tN) {
        if (!this.loopsOn) return;
        const ON = this.earSq(NN + .5, nN + 1, eN + .5);
        ON < this.nearestSq && (this.nearestSq = ON, XN(this.nearest, NN + .5, nN + 1, eN + .5), XN(this.nearestCell, NN, nN, eN), this.nearestId = tN)
      }
      endSweep(NN, nN, eN) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && hN(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < hN(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), RN(this.secondCell, this.firstCell), this.secondId = this.firstId, RN(this.second, this.placed[1])), this.place(NN, 0, this.nearest), RN(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(NN, nN, eN) ? this.place(NN, 1, this.second) : this.stopLoop(1))
      }
      pop(NN, nN) {
        var eN;
        if (hN(nN[0], nN[1], nN[2], this.ear) > 36) return;
        const tN = (0, FN.e)("lavaPop");
        tN && (RN(this.popAt, nN), null === (eN = NN.playSound(this.localPlayerId, tN, YN(rN), YN(dN), this.popSettings)) || void 0 === eN || eN.setPannerAttr(jN))
      }
      loopAt(NN) {
        return this.loops[NN] ? this.placed[NN] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (fN.k.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (fN.k.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(NN, nN, eN) {
        let {
          xs: tN,
          ys: ON,
          zs: VN,
          blockIds: uN
        } = nN, KN = -1, HN = 81;
        for (let jN = 0; jN < eN; jN++) {
          const NN = tN[jN] + .5,
            nN = ON[jN] + 1,
            eN = VN[jN] + .5;
          if (hN(NN, nN, eN, this.nearest) < 25) continue;
          const uN = this.earSq(NN, nN, eN);
          uN < HN && (HN = uN, KN = jN)
        }
        const [FN, fN, rN] = this.secondCell, [dN, LN, BN] = this.second;
        return !!(this.loops[1] && NN.getBlockId(FN, fN, rN) === this.secondId && 0 === NN.getBlockId(FN, fN + 1, rN) && hN(dN, LN, BN, this.nearest) >= 25 && Math.sqrt(this.earSq(dN, LN, BN)) < Math.min(9, Math.sqrt(HN) + 2)) || !(KN < 0) && (XN(this.secondCell, tN[KN], ON[KN], VN[KN]), this.secondId = uN[KN], XN(this.second, tN[KN] + .5, ON[KN] + 1, VN[KN] + .5), !0)
      }
      place(NN, nN, eN) {
        const tN = Math.sqrt(this.earSq(eN[0], eN[1], eN[2])),
          ON = Math.max(0, Math.min(1, (9 - tN) / 5)),
          VN = Math.sqrt(hN(eN[0], eN[1] + LN, eN[2], this.ear)),
          uN = .6 * ON * Math.min(1, 4 / VN);
        RN(this.placed[nN], eN);
        const KN = this.loops[nN];
        KN ? Math.abs(uN - this.levels[nN]) > .002 && (this.levels[nN] = uN, KN.setRelativeVolume(uN)) : (this.levels[nN] = uN, this.loops[nN] = NN.playSound(this.localPlayerId, "lavaNear", uN, 1, void 0, !0), this.volumeWatch ??= fN.k.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= fN.k.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(NN, nN, eN) {
        const tN = nN - this.ear[1];
        return (NN - this.ear[0]) ** 2 + (tN * (tN > 0 ? this.upStretch : this.downStretch)) ** 2 + (eN - this.ear[2]) ** 2
      }
      stopLoop(NN) {
        var nN;
        null === (nN = this.loops[NN]) || void 0 === nN || nN.stop(), this.loops[NN] = null
      }
    }
    const jN = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function TN() {
      return !0
    }

    function hN(NN, nN, eN, tN) {
      return (NN - tN[0]) ** 2 + (nN - tN[1]) ** 2 + (eN - tN[2]) ** 2
    }

    function RN(NN, nN) {
      NN[0] = nN[0], NN[1] = nN[1], NN[2] = nN[2]
    }

    function XN(NN, nN, eN, tN) {
      NN[0] = nN, NN[1] = eN, NN[2] = tN
    }

    function YN(NN) {
      let [nN, eN] = NN;
      return nN + Math.random() * (eN - nN)
    }
    const gN = 17,
      JN = Math.ceil(4.25),
      iN = 64,
      wN = 6 - .3 * Math.SQRT2,
      ZN = {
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
        blendMode: VN.g.Add,
        soft: !1
      },
      bN = {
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
        blendMode: VN.g.Add,
        soft: !1
      },
      GN = {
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
        blendMode: VN.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      sN = {
        ...GN,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      cN = [.45, 0, .45],
      oN = [.04, 0, .04],
      yN = [.08, 0, .08],
      CN = [.35, 0, .35];

    function MN(NN, nN) {
      return Math.ceil((nN * NN.life[1] + 1) * NN.count)
    }
    const DN = MN(ZN, 4),
      pN = MN(bN, .5),
      vN = MN(GN, .5),
      IN = MN(sN, .6);

    function SN(NN, nN, eN, tN, ON, VN, uN) {
      NN.xs[nN] = eN, NN.ys[nN] = tN, NN.zs[nN] = ON, NN.blockIds[nN] = VN, NN.surfaceYs[nN] = uN
    }

    function kN() {
      return {
        xs: new Int32Array(iN),
        ys: new Int32Array(iN),
        zs: new Int32Array(iN),
        blockIds: new Uint16Array(iN),
        surfaceYs: new Float32Array(iN)
      }
    }
    class UN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = NN, this.sounds = nN, this.lava = new Uint8Array(65536), this.fluidColumn = (0, uN.q)(), this.embers = new KN.g(ZN, DN, cN), this.pops = new KN.g(bN, pN, oN), this.popSmoke = new KN.g(GN, vN, yN), this.smoke = new KN.g(sN, IN, CN), this.live = kN(), this.count = 0, this.next = kN(), this.seen = 0, this.nearLive = kN(), this.nearCount = 0, this.nearNext = kN(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(JN * gN), this.heights = new Int32Array(JN * gN), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const eN of (0, uN.j)("lava")) this.lava[eN] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(NN, nN) {
        this.frame++;
        const eN = NN.particlesEnabled();
        if (eN || this.sounds) {
          if (this.band < 4) this.sweepBand(NN);
          else {
            const nN = performance.now();
            if (nN - this.lastSweepMs >= 500) {
              const eN = NN.getPositionView(this.localPlayerId);
              if (!eN) return void this.reset();
              this.lastSweepMs = nN, this.startSweep(eN), this.sweepBand(NN)
            }
          }
          this.emit(NN, Math.min(nN, 250) / 1e3, eN)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var NN;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (NN = this.sounds) || void 0 === NN || NN.stop()
      }
      startSweep(NN) {
        var nN;
        this.x0 = Math.floor(NN[0]) - 8, this.y0 = Math.floor(NN[1]) - 5, this.z0 = Math.floor(NN[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = NN[0], this.ear[1] = NN[1] + LN, this.ear[2] = NN[2], this.feetY = NN[1], this.band = 0, null === (nN = this.sounds) || void 0 === nN || nN.beginSweep(NN, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(NN) {
        const {
          ids: nN,
          heights: eN,
          next: tN,
          nearNext: ON,
          ear: VN,
          x0: KN,
          y0: HN
        } = this, FN = this.z0 + this.band * JN, fN = Math.min(FN + JN, this.z0 + gN), rN = (fN - FN) * gN;
        NN.readColumnTops(KN, FN, KN + gN, fN, HN, HN + 5 + 3 + 1, this.lava, nN, eN);
        const dN = NN.drawsLoweredFluidTops();
        for (let jN = 0; jN < rN; jN++) {
          var LN;
          const HN = nN[jN];
          if (0 === HN) continue;
          const fN = KN + jN % gN,
            rN = eN[jN],
            BN = FN + Math.floor(jN / gN);
          if (!NN.isBlockInLoadedChunk(fN, rN + 1, BN) || 0 !== NN.getBlockId(fN, rN + 1, BN)) continue;
          null === (LN = this.sounds) || void 0 === LN || LN.offer(fN, rN, BN, HN), this.seen++;
          const TN = this.seen <= iN ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            hN = rN + 1 - (dN ? (this.fluidColumn[HN] & uN.c) / 16 : 0);
          TN < iN && SN(tN, TN, fN, rN, BN, HN, hN);
          const RN = fN + .5 - VN[0],
            XN = BN + .5 - VN[2],
            YN = Math.max(Math.abs(hN - VN[1]), Math.abs(hN - this.feetY));
          if (RN * RN + YN * YN + XN * XN <= wN * wN) {
            this.nearSeen++;
            const NN = this.nearSeen <= iN ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            NN < iN && SN(ON, NN, fN, rN, BN, HN, hN)
          }
        }
        var BN;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, iN), this.next = this.live, this.live = tN, this.nearCount = Math.min(this.nearSeen, iN), this.nearNext = this.nearLive, this.nearLive = ON, null === (BN = this.sounds) || void 0 === BN || BN.endSweep(NN, tN, this.count))
      }
      emit(NN, nN, eN) {
        const tN = this.count;
        if (0 === tN) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var ON;
        (this.emberBudget = QN(this.emberBudget, tN, 3, 4, nN), this.popBudget = QN(this.popBudget, this.nearCount, 14, .5, nN), this.smokeBudget = QN(this.smokeBudget, tN, 6, .6, nN), eN && this.emberBudget >= 1 && this.pickCell(NN, this.live, tN, 0) && this.embers.emit(NN, this.centre, this.frame) && this.emberBudget--, eN && this.smokeBudget >= 1 && this.pickCell(NN, this.live, tN, 0) && this.smoke.emit(NN, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(NN, this.nearLive, this.nearCount, .3) && (!eN || this.pops.emit(NN, this.centre, this.frame))) && (eN && this.popSmoke.emit(NN, this.centre, this.frame), null === (ON = this.sounds) || void 0 === ON || ON.pop(NN, this.centre), this.popBudget--)
      }
      pickCell(NN, nN, eN, tN) {
        const ON = Math.floor(Math.random() * eN),
          VN = nN.xs[ON],
          uN = nN.ys[ON],
          KN = nN.zs[ON];
        if (NN.getBlockId(VN, uN, KN) !== nN.blockIds[ON] || 0 !== NN.getBlockId(VN, uN + 1, KN)) return !1;
        const HN = this.centre;
        return HN[0] = VN + .5 + tN * (2 * Math.random() - 1), HN[1] = nN.surfaceYs[ON], HN[2] = KN + .5 + tN * (2 * Math.random() - 1), !0
      }
    }

    function QN(NN, nN, eN, tN, ON) {
      return Math.min(NN + Math.min(nN / eN, tN) * ON, 2)
    }

    function lN(NN, nN) {
      let eN;
      const VN = new UN(NN, new BN(NN, nN));
      return {
        onCreate(NN) {
          eN = NN,
            function() {
              return "undefined" !== typeof window && (NN = (0, ON.isMobile)(), nN = (0, tN.d)(), NN && null !== nN && xN.has(nN));
              var NN, nN
            }() && VN.drawNoParticles()
        },
        onAfterRender(NN) {
          VN.onAfterRender(eN, NN)
        },
        onClose() {
          VN.dispose()
        }
      }
    }
    const xN = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  11519: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      e: () => ON
    });
    var tN = eN(27);
    const ON = "localBlockBroken";

    function VN() {
      return {
        onPlayerChangeBlock(NN, nN, eN, VN, uN, KN) {
          "Air" === KN && tN.k.dr(ON)
        }
      }
    }
  },
  42787: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN,
      g: () => VN
    });
    const tN = 1 / .6,
      ON = {
        kind: "smokePuff"
      };
    class VN {
      constructor(NN, nN, eN) {
        this.style = NN, this.capacity = nN, this.half = eN, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(NN, nN, eN) {
        var tN;
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eN === this.lastFrame) return !1;
        if (this.lastFrame = eN, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const VN = null !== (tN = this.particles) && void 0 !== tN ? tN : this.make(NN, nN, eN);
        return VN && (VN.moveTo(nN, this.half), VN.emit(ON)), !0
      }
      make(NN, nN, eN) {
        if (eN - this.failedFrame < this.retryFrames && eN >= this.failedFrame) return null;
        const VN = NN.createParticles(function(NN, nN) {
          var eN;
          const [
            [VN, uN, KN],
            [HN, FN, fN]
          ] = NN.colours, [rN, dN] = "number" === typeof NN.alpha ? [NN.alpha, NN.alpha] : NN.alpha;
          return {
            texture: null !== (eN = NN.texture) && void 0 !== eN ? eN : NN.soft ? ON : "square_particle",
            capacity: nN,
            minLifeTime: NN.life[0] / tN,
            maxLifeTime: NN.life[1] / tN,
            minEmitPower: NN.power[0] * tN,
            maxEmitPower: NN.power[1] * tN,
            minSize: NN.size[0],
            maxSize: NN.size[1],
            emitRate: 0,
            gravity: [0, NN.lift * tN * tN, 0],
            dir1: [-NN.spread, 1, -NN.spread],
            dir2: [NN.spread, 1, NN.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [VN, uN, KN, rN],
              maxColor: [HN, FN, fN, dN]
            }, {
              timeFraction: 1,
              minColor: [VN, uN, KN, 0],
              maxColor: [HN, FN, fN, 0]
            }],
            blendMode: NN.blendMode
          }
        }(this.style, this.capacity), {
          pos: nN,
          half: this.half
        });
        return VN.isLive() ? (this.retryFrames = 0, this.particles = VN, VN) : (VN.dispose(), this.failedFrame = eN, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var NN;
        null === (NN = this.particles) || void 0 === NN || NN.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  41067: (NN, nN, eN) => {
    function tN(NN, nN) {
      return null === NN || null === nN ? NN === nN : NN[0] === nN[0] && NN[1] === nN[1] && NN[2] === nN[2]
    }

    function ON(NN) {
      return [NN[0] + .5, NN[1] + .5, NN[2] + .5]
    }
    eN.d(nN, {
      c: () => ON,
      e: () => tN
    })
  },
  41986: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      f: () => jN,
      i: () => XN,
      j: () => LN,
      k: () => rN,
      n: () => KN,
      q: () => hN,
      s: () => HN,
      w: () => dN
    });
    var tN = eN(12234),
      ON = eN(12141);
    const VN = tN.m.map((NN => {
        const nN = (0, tN.h)(NN.source, NN.reach).map((NN => ON.j[NN].id)),
          eN = "water" === NN.family;
        return Object.freeze({
          name: NN.kind,
          family: NN.family,
          reach: NN.reach,
          stepTicks: eN ? 5 : 10,
          slopeDistance: eN ? 4 : 2,
          sourceId: ON.j[NN.source].id,
          fallingId: ON.j[(0, tN.d)(NN.source)].id,
          flowingIds: Object.freeze(nN),
          makesSources: eN,
          stillId: ON.j[NN.still].id
        })
      })),
      uN = new Map;
    for (const YN of VN) uN.set(YN.sourceId, Object.freeze({
      kind: YN,
      state: "source",
      fL: 0
    })), uN.set(YN.fallingId, Object.freeze({
      kind: YN,
      state: "falling",
      fL: 0
    })), YN.flowingIds.forEach(((NN, nN) => {
      uN.set(NN, Object.freeze({
        kind: YN,
        state: "flowing",
        fL: nN + 1
      }))
    }));

    function KN(NN) {
      return VN.find((nN => nN.name === NN))
    }

    function HN(NN) {
      return null === NN ? void 0 : uN.get(NN)
    }
    const FN = new Uint8Array(65536);
    for (const [YN, gN] of uN) FN[YN] = "source" === gN.state ? 1 : 2;
    const fN = new Map;
    for (const YN of VN) fN.set(YN.stillId, YN.family);

    function rN(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = HN(NN)) || void 0 === eN ? void 0 : eN.kind.family) && void 0 !== nN ? nN : dN(NN)
    }

    function dN(NN) {
      var nN;
      return null === NN ? null : null !== (nN = fN.get(NN)) && void 0 !== nN ? nN : null
    }
    ON.j.Obsidian.id, ON.j["Messy Stone"].id;

    function LN(NN) {
      return VN.filter((nN => nN.family === NN)).flatMap((NN => [NN.stillId, NN.sourceId, NN.fallingId, ...NN.flowingIds]))
    }
    const BN = 64,
      jN = 48,
      TN = 15;

    function hN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let NN = 0;
        for (const nN of VN) NN = Math.max(NN, nN.stillId, nN.sourceId, nN.fallingId, ...nN.flowingIds);
        return NN
      }() + 1;
      const nN = new Uint8Array(NN);
      for (const tN of VN) {
        const ON = ("water" === tN.family ? 1 : 2) << 4;
        for (const eN of [tN.stillId, tN.sourceId]) eN < NN && (nN[eN] = ON);
        for (const VN of [tN.fallingId, ...tN.flowingIds]) VN < NN && (nN[VN] = ON | BN | ("flowing" !== (eN = uN.get(VN)).state ? 0 : 2 + Math.round(12 * eN.fL / eN.kind.reach)))
      }
      var eN;
      return nN
    }
    let RN = null;

    function XN() {
      return RN ??= hN(), RN
    }
  },
  7275: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      f: () => tN,
      h: () => VN,
      k: () => HN,
      n: () => uN
    });
    const tN = ["sine", "triangle", "square", "sawtooth"],
      ON = 55,
      VN = {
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

    function uN(NN) {
      return "string" !== typeof NN ? NN : Object.hasOwn(VN, NN) ? VN[NN] : null
    }

    function KN(NN, nN, eN) {
      return Math.min(eN, Math.max(nN, NN))
    }

    function HN(NN) {
      const nN = KN(NN.durationMs, 10, 500),
        eN = KN(NN.attackMs, 0, nN),
        {
          intonation: ON
        } = NN;
      return {
        waveform: tN.includes(NN.waveform) ? NN.waveform : "sine",
        pitchHz: KN(NN.pitchHz, 20, 4e3),
        glideSemitones: KN(NN.glideSemitones, -24, 24),
        durationMs: nN,
        attackMs: eN,
        releaseMs: KN(NN.releaseMs, 0, nN - eN),
        lowpassHz: null === NN.lowpassHz ? null : KN(NN.lowpassHz, 20, 2e4),
        volume: KN(NN.volume, 0, 2),
        intonation: {
          variationSemitones: KN(ON.variationSemitones, 0, 6),
          declineSemitones: KN(ON.declineSemitones, 0, 12),
          questionRiseSemitones: KN(ON.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: KN(ON.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: KN(NN.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);