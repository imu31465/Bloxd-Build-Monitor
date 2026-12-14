export const id = 37;
export const ids = [37];
export const modules = {
  44639: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => ZY,
      e: () => lY,
      h: () => yY,
      k: () => HY,
      o: () => qY,
      q: () => BY,
      u: () => VY
    });
    const lY = 1.001,
      HY = .501,
      vY = .025,
      qY = .75,
      BY = .375,
      VY = 1 - (1 - qY) / (1 - BY);
    const yY = .08,
      pY = 4;

    function ZY() {
      const YY = HY,
        QY = vY,
        bY = YY - QY / 2,
        lY = (2 * YY - 2 * QY) / (2 * pY - 1),
        qY = [];
      for (const HY of [-bY, bY])
        for (const vY of [-bY, bY])
          for (let bY = 0; bY < pY; bY++) {
            const BY = -YY + QY + lY * (2 * bY + .5);
            qY.push([lY, QY, QY, BY, HY, vY]), qY.push([QY, lY, QY, HY, BY, vY]), qY.push([QY, QY, lY, HY, vY, BY])
          }
      for (const HY of [-bY, bY])
        for (const YY of [-bY, bY])
          for (const lY of [-bY, bY]) qY.push([QY, QY, QY, HY, YY, lY]);
      return qY
    }
  },
  44799: (YY, QY, bY) => {
    function lY(YY) {
      return void 0 === YY ? void 0 : [YY[0], YY[1], YY[2]]
    }

    function HY(YY) {
      const QY = YY.particles;
      return {
        opts: {
          texture: QY.texture,
          capacity: QY.capacity,
          minLifeTime: QY.minLifeTime,
          maxLifeTime: QY.maxLifeTime,
          minSize: QY.minSize,
          maxSize: QY.maxSize,
          minEmitPower: QY.minEmitPower,
          maxEmitPower: QY.maxEmitPower,
          emitRate: QY.emitRate,
          gravity: lY(QY.gravity),
          dir1: lY(QY.dir1),
          dir2: lY(QY.dir2),
          colorGradients: QY.colorGradients,
          blendMode: QY.blendMode
        },
        half: [QY.width / 2, QY.height / 2, QY.depth / 2]
      }
    }
    bY.d(QY, {
      d: () => HY
    })
  },
  44797: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      e: () => lY
    });
    const lY = 130,
      HY = {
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
  43953: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      f: () => BY
    });
    var lY = bY(139);
    const HY = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let vY = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      qY = HY;
    new Map, new Map, new Map;

    function BY(YY) {
      var QY;
      return null !== (QY = (0, lY.e)(vY, YY)) && void 0 !== QY ? QY : null
    }

    function VY(YY) {
      var QY;
      return null !== (QY = (0, lY.e)(qY, YY)) && void 0 !== QY ? QY : null
    }
  },
  44789: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      g: () => pY,
      j: () => yY,
      n: () => fY
    });
    var lY = bY(139),
      HY = bY(3148),
      vY = bY(44797);
    const qY = {
        hat: {
          hat_0_0: 132,
          hat_0_1: 132,
          hat_0_2: 132,
          hat_0_3: 132,
          hat_0_4: 132,
          hat_0_5: 132,
          hat_0_6: 132,
          hat_13_0: 147,
          hat_13_1: 147,
          hat_13_2: 147,
          hat_13_3: 147,
          hat_13_4: 147,
          hat_13_5: 147,
          hat_13_6: 147,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 135,
          hat_15_1: 135,
          hat_15_2: 135,
          hat_15_3: 135,
          hat_15_4: 135,
          hat_15_5: 135,
          hat_15_6: 135,
          hat_17_0: 148,
          hat_17_1: 148,
          hat_17_2: 148,
          hat_17_3: 148,
          hat_17_4: 148,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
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
          hat_22_0: 138,
          hat_22_1: 138,
          hat_22_2: 138,
          hat_22_3: 138,
          hat_22_4: 138,
          hat_22_5: 138,
          hat_22_6: 138,
          hat_22_7: 138,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 140,
          hat_27_0: 183,
          hat_27_1: 183,
          hat_27_2: 183,
          hat_27_3: 183,
          hat_27_4: 183,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 155,
          hat_29_1: 155,
          hat_29_2: 155,
          hat_29_3: 155,
          hat_2_0: 133,
          hat_2_1: 133,
          hat_2_2: 133,
          hat_2_3: 133,
          hat_2_4: 133,
          hat_2_5: 133,
          hat_2_6: 133,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 132,
          hat_32: 142,
          hat_33: 147,
          hat_34: 135,
          hat_35: 151,
          hat_36: 170,
          hat_37: 150,
          hat_38: 168,
          hat_39: 164,
          hat_41: 144,
          hat_42: 162
        },
        head: {
          head_11_0: 140,
          head_11_1: 140,
          head_11_2: 140,
          head_11_3: 140,
          head_11_4: 140,
          head_11_5: 140,
          head_11_6: 140,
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
        }
      },
      BY = ["hat", "head"];
    class VY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = YY, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.kF = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(YY) {
        var QY;
        const {
          feet: bY,
          heading: lY,
          tuning: HY
        } = YY, vY = Math.min(Math.max(YY.dt, 0), .1), {
          pose: qY,
          kF: BY,
          target: VY
        } = this;
        if (this.started && vY > 0) {
          const YY = Math.hypot(bY[0] - this.lastFeet[0], bY[1] - this.lastFeet[1], bY[2] - this.lastFeet[2]);
          this.speed += (YY / vY - this.speed) * Math.min(vY / .15, 1)
        }
        this.lastFeet[0] = bY[0], this.lastFeet[1] = bY[1], this.lastFeet[2] = bY[2];
        const pY = this.speed > .3;
        this.stillS = pY ? 0 : this.stillS + vY;
        const ZY = this.stillS >= .6 && !this.tricking(HY) ? "perched" : "flying";
        "flying" === ZY && "perched" === qY.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += vY, this.stepTrick(HY, "flying" === ZY && pY && this.sinceTakeOffS >= .4, vY), qY.mode = ZY, qY.moving = pY;
        const CY = Math.sin(lY),
          oY = Math.cos(lY);
        "perched" === ZY ? (fY(VY, bY, HY.perchOffset, CY, oY), VY[1] += YY.headTopY - bY[1]) : (fY(VY, bY, HY.followOffset, CY, oY), VY[1] += yY(HY, YY.timeS));
        const {
          pos: FY
        } = qY, xY = Math.hypot(VY[0] - FY[0], VY[1] - FY[1], VY[2] - FY[2]);
        if (!this.started || xY > 8 || "perched" === ZY && (this.perchLocked || xY < .05)) this.perchLocked = this.started && "perched" === ZY, FY[0] = VY[0], FY[1] = VY[1], FY[2] = VY[2], BY[0] = BY[1] = BY[2] = 0;
        else {
          const YY = HY.followStiffness;
          for (let QY = 0; QY < 3; QY++) BY[QY] += (YY * YY * (VY[QY] - FY[QY]) - 2 * YY * BY[QY]) * vY, FY[QY] += BY[QY] * vY
        }
        const KY = lY + HY.yawOffset;
        var eY;
        return this.started ? qY.yaw += ((eY = KY - qY.yaw) - 2 * Math.PI * Math.round(eY / (2 * Math.PI))) * Math.min(8 * vY, 1) : qY.yaw = KY, this.started = !0, qY.seated = "perched" === ZY && this.perchLocked, qY.clip = null === (QY = HY.clips) || void 0 === QY ? void 0 : QY[this.iv(ZY, HY)], qY
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(YY) {
        return void 0 !== YY.trick && this.trickS < YY.trick.lengthS
      }
      stepTrick(YY, QY, bY) {
        var lY;
        this.trickS += bY;
        const {
          trick: HY
        } = YY;
        HY && void 0 !== (null === (lY = YY.clips) || void 0 === lY ? void 0 : lY.trick) && QY && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(HY)), this.untilTrickS -= bY, this.untilTrickS <= 0 && !this.tricking(YY) && (this.trickS = 0, this.untilTrickS = this.trickGap(HY)))
      }
      trickGap(YY) {
        let {
          minGapS: QY,
          maxGapS: bY
        } = YY;
        return QY + (bY - QY) * this.random()
      }
      iv(YY, QY) {
        return "perched" === YY ? this.perchLocked ? "perch" : "land" : this.tricking(QY) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function yY(YY, QY) {
      return YY.bobAmplitude * Math.sin(2 * Math.PI * YY.bobHz * QY)
    }

    function pY(YY, QY) {
      let bY = vY.e;
      for (const vY of BY) {
        const BY = YY[vY];
        if (void 0 === BY) continue;
        const VY = (0, lY.e)(qY[vY], BY);
        void 0 !== VY && VY > bY && !ZY((0, lY.e)(HY.f[vY], BY), QY) && (bY = VY)
      }
      return (bY - vY.e) / 64
    }

    function ZY(YY, QY) {
      var bY;
      const lY = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.attachments) && void 0 !== bY ? bY : [];
      return lY.length > 0 && lY.every((YY => {
        var bY, lY;
        return null !== (bY = null === (lY = YY.hideOnArmourPartsEquip) || void 0 === lY ? void 0 : lY.some(QY)) && void 0 !== bY && bY
      }))
    }

    function fY(YY, QY, bY, lY, HY) {
      const [vY, qY, BY] = bY;
      YY[0] = QY[0] + vY * HY + BY * lY, YY[1] = QY[1] + qY, YY[2] = QY[2] - vY * lY + BY * HY
    }
  },
  7536: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => ZY
    });
    var lY = bY(7544),
      HY = bY(16);
    const vY = .25,
      qY = .85,
      BY = .02,
      VY = .01;

    function yY(YY, QY, bY, lY, HY, vY, BY) {
      const {
        waveform: VY,
        pitchHz: yY,
        attackMs: pY,
        releaseMs: ZY,
        lowpassHz: fY
      } = bY, CY = HY + lY.durationMs / 1e3, oY = yY * 2 ** (lY.semitones / 12), FY = YY.createOscillator();
      FY.type = VY, FY.frequency.setValueAtTime(oY, HY), FY.frequency.exponentialRampToValueAtTime(oY * 2 ** (lY.glideSemitones / 12), CY);
      const xY = HY + Math.min(pY, lY.durationMs) / 1e3,
        KY = YY.createGain();
      KY.gain.setValueAtTime(0, HY), KY.gain.linearRampToValueAtTime(vY, xY), KY.gain.linearRampToValueAtTime(vY * qY, Math.max(xY, CY - ZY / 1e3)), KY.gain.linearRampToValueAtTime(0, CY);
      const eY = [FY];
      if (null !== fY) {
        const QY = YY.createBiquadFilter();
        QY.type = "lowpass", QY.frequency.value = fY, eY.push(QY)
      }
      eY.push(KY, QY);
      for (let qY = 1; qY < eY.length; qY++) eY[qY - 1].connect(eY[qY]);
      return FY.onended = () => {
        for (const YY of eY.slice(0, -1)) YY.disconnect();
        BY()
      }, FY.start(HY), FY.stop(CY), FY
    }

    function pY(YY, QY, bY, lY, HY, qY) {
      if (0 === lY.length) return qY(), () => {};
      const pY = vY * bY.volume * HY,
        ZY = YY.createGain();
      ZY.connect(QY);
      const fY = YY.currentTime + BY,
        CY = new Set;
      for (const vY of lY) {
        const QY = yY(YY, ZY, bY, vY, fY + vY.atMs / 1e3, pY * vY.level, (() => {
          CY.delete(QY), 0 === CY.size && (ZY.disconnect(), qY())
        }));
        CY.add(QY)
      }
      return () => {
        const QY = YY.currentTime;
        ZY.gain.setTargetAtTime(0, QY, VY);
        for (const YY of CY) try {
          YY.stop(QY + 5 * VY)
        } catch {}
      }
    }

    function ZY(YY, QY) {
      var bY;
      const vY = lY.Howler.ctx,
        qY = lY.Howler.masterGain;
      if (!vY || !qY || !HY.d.get("soundOnFromAd")) return () => {};
      const BY = lY.Howler;
      return null === (bY = BY._autoResume) || void 0 === bY || bY.call(BY), pY(vY, qY, YY, QY, HY.d.get("soundVolume"), (() => {
        var YY;
        null === (YY = BY._autoSuspend) || void 0 === YY || YY.call(BY)
      }))
    }
  },
  65574: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      closeClientGame: () => jQ,
      createDefaultClientPlugins: () => rQ
    });
    var lY = bY(446);

    function HY() {
      let YY;
      return {
        onCreate(QY) {
          YY = QY
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(QY, bY, HY, vY, qY, BY) {
          var VY, yY;
          if ("Iron Chest" !== YY.getMetaInfo(qY).rootName) return;
          if (!YY.hasEffect(QY, "Thief")) return;
          const pY = YY.getBlockData(bY, HY, vY);
          return YY.getPlayerDbId(QY) !== (null === pY || void 0 === pY || null === (VY = pY.persisted) || void 0 === VY || null === (yY = VY.shared) || void 0 === yY ? void 0 : yY.ownerDbId) ? (YY.sendMessage(QY, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: lY.C.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var vY = bY(3848),
      qY = bY(769);
    const BY = 8.4,
      VY = 1e-4,
      yY = .15,
      pY = .04,
      ZY = [.12, .04, .12],
      fY = 26,
      CY = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: VY,
        maxLifeTime: VY,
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
        blendMode: vY.g.Standard
      },
      oY = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: fY,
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
        blendMode: vY.g.Standard
      },
      FY = [0, 0, 0],
      xY = [0, 0, 0];

    function KY(YY) {
      const QY = new Map;
      let bY = null;

      function lY(YY) {
        var QY, bY;
        null === (QY = YY.bubbles) || void 0 === QY || QY.stop(), null === (bY = YY.fish) || void 0 === bY || bY.stop()
      }

      function HY(bY) {
        if (!bY.readDrawnPosition(YY, xY)) {
          for (const YY of QY.values()) {
            var lY;
            null === (lY = YY.bubbles) || void 0 === lY || lY.setEmitRate(0)
          }
          return
        }
        const HY = performance.now();
        for (const [YY, qY] of QY) {
          var vY;
          if (null === (vY = qY.bubbles) || void 0 === vY || vY.setEmitRate(0), !bY.readDrawnPosition(YY, FY)) continue;
          if (!((FY[0] - xY[0]) ** 2 + (FY[1] - xY[1]) ** 2 + (FY[2] - xY[2]) ** 2 < 900)) continue;
          const QY = Math.max(0, qY.biteAt - HY),
            lY = qY.approachDurationMs > 0 ? Math.min(1, 1 - QY / qY.approachDurationMs) : 1,
            VY = (qY.approachDurationMs - QY) / 1e3,
            KY = qY.phase + .25 * Math.sin(1.7 * VY + qY.phase),
            eY = Math.min(qY.approachDurationMs / 3e3 * 2.8, BY) * (1 - lY) * (1 + .15 * Math.sin(2.1 * VY + qY.phase)),
            DY = Math.min(1, 4 * (1 - lY)),
            GY = (.45 * Math.sin(4.1 * VY + qY.phase) + .18 * Math.sin(9.7 * VY + 2 * qY.phase)) * DY,
            AY = FY[0] + Math.cos(KY) * eY - Math.sin(KY) * GY,
            LY = Math.ceil(qY.surfaceY),
            mY = FY[2] + Math.sin(KY) * eY + Math.cos(KY) * GY,
            {
              fishAt: PY,
              bubblesAt: rY
            } = qY;
          PY[0] = rY[0] = AY, PY[1] = LY + yY, rY[1] = LY + pY, PY[2] = rY[2] = mY, qY.fish ??= bY.createParticles(CY, {
            pos: PY
          }), qY.fish.moveTo(PY), qY.fish.emit(1), qY.bubbles ??= bY.createParticles(oY, {
            pos: rY,
            half: ZY
          }), qY.bubbles.moveTo(rY), qY.bubbles.setEmitRate(fY + 32 * (.5 + .5 * Math.sin(9 * VY + qY.phase)) ** 4 + 13 * lY)
        }
      }
      return {
        onCreate(YY) {
          bY = YY
        },
        onAfterRender() {
          bY && HY(bY)
        },
        onClose() {
          for (const YY of QY.values()) lY(YY);
          QY.clear(), bY = null
        },
        onReceivedMessageFromServer(YY, bY) {
          if (YY !== qY.s) return;
          const {
            hookId: HY,
            waiting: vY
          } = bY;
          if (vY) QY.has(HY) || QY.set(HY, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + vY.remainingMs,
            approachDurationMs: vY.durationMs,
            surfaceY: vY.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const YY = QY.get(HY);
            YY && lY(YY), QY.delete(HY)
          }
        }
      }
    }
    var eY = bY(7536),
      DY = bY(7523);

    function GY(YY) {
      let QY, bY = null,
        lY = null;
      const HY = () => {
        var YY;
        null === (YY = lY) || void 0 === YY || YY(), lY = null
      };
      return {
        onCreate(lY) {
          QY = lY, bY = QY.getClientOption(YY, "dialogue")
        },
        onAfterRender() {
          if (!QY) return;
          const vY = QY.getClientOption(YY, "dialogue");
          if (vY === bY) return;
          if (bY = vY, HY(), !vY || !1 === vY.animateIn) return;
          const {
            plan: qY,
            synth: BY
          } = (0, DY.g)(vY);
          BY && (lY = (0, eY.f)(BY, qY.blips))
        },
        onClose: HY
      }
    }
    var AY = bY(65576);
    const LY = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      mY = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      PY = [0, 1, 2, 0, 2, 3];

    function rY(YY, QY, bY) {
      var lY;
      let [HY, vY, qY] = QY;
      if (YY.hasPackModel("Furnace")) return null;
      const BY = ((null !== (lY = YY.getMetaInfo(bY).rot) && void 0 !== lY ? lY : 1) - 1) * Math.PI / 2,
        VY = Math.PI + BY,
        yY = Math.cos(VY),
        pY = Math.sin(VY),
        ZY = [];
      for (const [oY, FY] of LY) ZY.push(oY * yY, FY, -oY * pY);
      const fY = {
          positions: ZY,
          indices: PY,
          uvs: mY
        },
        CY = [HY + .5 + .51 * Math.sin(BY), vY + .375, qY + .5 + .51 * Math.cos(BY)];
      return YY.createGameMesh(fY, {
        kind: "furnaceFire"
      }, CY)
    }

    function jY(YY) {
      return Math.floor(YY / 200) % 3
    }

    function cY(YY, QY, bY) {
      YY.setGameMesh(QY, {
        uvOffset: [0, bY / 3]
      })
    }
    const hY = [.12, .025, .12],
      wY = [{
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
          blendMode: vY.g.Standard,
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
          blendMode: vY.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class dY {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(YY, QY) {
        const bY = YY.getBlockId(QY[0], QY[1], QY[2]);
        if ("Furnace" !== YY.getMetaInfo(bY).rootName) return;
        const lY = performance.now();
        let HY = this.smokes.find((YY => YY.pos[0] === QY[0] && YY.pos[1] === QY[1] && YY.pos[2] === QY[2] && YY.yq === bY));
        if (HY || (HY = {
            pos: [QY[0], QY[1], QY[2]],
            yq: bY,
            endMs: lY,
            lastBurstMs: -1 / 0,
            pending: new Array(wY.length).fill(0),
            fire: rY(YY, QY, bY)
          }, this.smokes.push(HY), null !== HY.fire && (cY(YY, HY.fire, jY(lY)), this.shownFireFrame = -1)), HY.endMs = lY + 6e3, this.smokes.length > 4) {
          const QY = this.smokes.reduce(((YY, QY) => QY.endMs < YY.endMs ? QY : YY));
          gY(YY, QY), this.smokes.splice(this.smokes.indexOf(QY), 1)
        }
        lY - HY.lastBurstMs >= 300 && (HY.lastBurstMs = lY, wY.forEach(((YY, QY) => {
          HY.pending[QY] += YY.style.count
        })))
      }
      onAfterRender(YY, QY) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const bY = performance.now();
        this.smokes = this.smokes.filter((QY => {
          const [lY, HY, vY] = QY.pos, qY = bY < QY.endMs && YY.getBlockId(lY, HY, vY) === QY.yq;
          return qY || gY(YY, QY), qY
        }));
        const lY = jY(bY);
        if (lY !== this.shownFireFrame) {
          this.shownFireFrame = lY;
          for (const QY of this.smokes) null !== QY.fire && cY(YY, QY.fire, lY)
        }
        if (!YY.particlesEnabled()) {
          for (const YY of this.smokes) YY.pending.fill(0);
          return
        }
        const HY = Math.min(QY, 250) / 1e3;
        for (const vY of this.smokes) {
          const [QY, lY, qY] = vY.pos;
          if (0 !== YY.getBlockId(QY, lY + 1, qY)) {
            vY.pending.fill(0);
            continue
          }
          const BY = (vY.endMs - bY) / 6e3,
            VY = this.centre;
          VY[0] = QY + .5, VY[1] = lY + 1.275, VY[2] = qY + .5, wY.forEach(((QY, bY) => {
            vY.pending[bY] += QY.perSecond * BY * HY;
            const lY = Math.floor(vY.pending[bY]);
            lY > 0 && this.emit(YY, bY, VY, lY) && (vY.pending[bY] -= lY)
          }))
        }
      }
      dispose(YY) {
        for (const bY of this.smokes) gY(YY, bY);
        this.smokes = [];
        for (const bY of null !== (QY = this.puffers) && void 0 !== QY ? QY : []) {
          var QY;
          bY.dispose()
        }
        this.puffers = null
      }
      emit(YY, QY, bY, lY) {
        return this.puffers ??= wY.map((YY => {
          let {
            style: QY,
            perSecond: bY
          } = YY;
          const lY = (QY.count / .3 + bY) * QY.life[1];
          return new AY.f(QY, Math.ceil(4 * lY), hY)
        })), this.puffers[QY].emit(YY, bY, this.renderFrame, lY)
      }
    }

    function gY(YY, QY) {
      null !== QY.fire && (YY.disposeGameMesh(QY.fire), QY.fire = null)
    }

    function zY() {
      let YY;
      const QY = new dY;
      return {
        onCreate(QY) {
          YY = QY
        },
        onReceivedMessageFromServer(bY, lY) {
          bY === qY.t && QY.start(YY, lY)
        },
        onAfterRender(bY) {
          QY.onAfterRender(YY, bY)
        },
        onClose() {
          QY.dispose(YY)
        }
      }
    }
    var iY = bY(912),
      uY = bY(43953),
      OY = bY(44789),
      WY = bY(44799);
    class tY {
      constructor(YY, QY, bY) {
        this.api = YY, this.wearer = QY, this.name = bY, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new OY.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new EY(YY, {
          local: !1
        })
      }
      update(YY) {
        var QY;
        const bY = (0, uY.f)(this.name);
        if (!bY) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === bY.model && this.madeFrom.scale === bY.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(bY.model, bY.scale), this.madeFrom = bY, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(YY.drawn && !YY.ownFirstPerson)) return this.trail.update(this.trailOf(bY), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const lY = this.motion.step({
          dt: YY.dt,
          feet: YY.feet,
          heading: YY.heading,
          headTopY: YY.headTopY + this.rise,
          tuning: bY,
          timeS: YY.timeS
        });
        this.model.setPose(lY.pos, lY.yaw + Math.PI), this.model.setClip(null !== (QY = lY.clip) && void 0 !== QY ? QY : null);
        const HY = lY.seated ? bY : null;
        HY !== this.perchedWith && (this.perchedWith = HY, this.setPerch()), this.setShown(!0), this.raiseNametag(bY.nametagRaise + this.rise), this.trail.update(this.trailOf(bY), "flying" === lY.mode && lY.moving ? lY.pos : null, lY.yaw)
      }
      allowTrail(YY) {
        this.trailAllowed = YY
      }
      wearOver(YY) {
        YY !== this.rise && (this.rise = YY, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(YY) {
        var QY;
        return this.trailAllowed && null !== (QY = YY.trail) && void 0 !== QY ? QY : null
      }
      raiseNametag(YY) {
        YY !== this.raised && (this.raised = YY, this.api.setNametagOffset(this.wearer, YY))
      }
      freeModel() {
        var YY;
        null === (YY = this.model) || void 0 === YY || YY.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var YY;
        const QY = this.perchedWith;
        var bY;
        if (!QY) return void(null === (bY = this.model) || void 0 === bY || bY.setPerch(null));
        const [lY, HY, vY] = QY.perchOffset;
        null === (YY = this.model) || void 0 === YY || YY.setPerch({
          wv: this.wearer,
          offset: [lY, HY + this.rise, vY],
          yaw: QY.yawOffset
        })
      }
      setShown(YY) {
        this.model && YY !== this.shown && (this.shown = YY, this.model.setVisible(YY))
      }
    }
    class EY {
      constructor(YY, QY) {
        this.api = YY, this.opts = QY, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== QY;
        if (YY !== this.madeFrom && this.stop(), !YY) return;
        const HY = lY && null !== QY;
        if (QY) {
          const {
            centre: lY
          } = this;
          if ((0, OY.n)(lY, QY, YY.offset, Math.sin(bY), Math.cos(bY)), this.particles) this.particles.moveTo(lY, this.half);
          else if (HY) {
            const QY = (0, WY.d)(YY);
            this.half = QY.half, this.particles = this.api.createParticles({
              ...QY.opts,
              isLocal: this.opts.local
            }, {
              pos: lY,
              half: QY.half
            }), this.madeFrom = YY, this.emitting = !0
          }
        }
        this.particles && HY !== this.emitting && (this.emitting = HY, this.particles.setEmitRate(HY ? YY.particles.emitRate : 0))
      }
      stop() {
        var YY;
        null === (YY = this.particles) || void 0 === YY || YY.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class UY {
      constructor(YY, QY) {
        this.name = QY, this.particles = void 0, this.particles = new EY(YY, {
          local: !0
        })
      }
      update(YY) {
        const QY = (0, uY.e)(this.name),
          bY = null !== QY && (YY.ownFirstPerson ? QY.ownInFirstPerson : YY.drawn);
        this.particles.update(QY, YY.placed ? YY.feet : null, YY.heading, bY)
      }
      stop() {
        this.particles.stop()
      }
    }
    const NY = .25,
      IY = 48,
      sY = 4,
      nY = 24,
      MY = 12,
      aY = 12,
      XY = .6,
      TY = 1 / iY.f.playerEyeToHeightRatio;

    function RY(YY, QY, bY) {
      const lY = YY.filter((YY => YY[QY] <= IY));
      return lY.sort(((YY, bY) => YY[QY] - bY[QY])), new Set(lY.slice(0, bY).map((YY => YY.id)))
    }

    function SY() {
      let YY;
      const QY = new Map;
      let bY = 0,
        lY = 0;
      const HY = [0, 0, 0],
        vY = {
          feet: HY,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function qY(YY) {
        var QY, bY;
        null === (QY = YY.pet) || void 0 === QY || QY.dispose(), null === (bY = YY.aura) || void 0 === bY || bY.stop()
      }

      function BY(QY, bY) {
        var lY, qY;
        const {
          id: BY
        } = QY, VY = YY.readDrawnPosition(BY, HY) ? YY.getDrawnHeading(BY) : null, yY = null === VY ? null : YY.getDrawnEyeHeight(BY);
        if (vY.placed = null !== VY && null !== yY, null === VY || null === yY) vY.drawn = !1, vY.ownFirstPerson = !1;
        else {
          const QY = bY.cameraPosition;
          vY.heading = VY, vY.headTopY = HY[1] + yY * TY, vY.drawn = YY.isAlive(BY) && YY.isEntityDrawn(BY), vY.ownFirstPerson = YY.isLocalPlayer(BY) && YY.isAlive(BY) && Math.hypot(QY[0] - HY[0], QY[1] - HY[1] - yY, QY[2] - HY[2]) < XY
        }
        null === (lY = QY.pet) || void 0 === lY || lY.update(vY), null === (qY = QY.aura) || void 0 === qY || qY.update(vY)
      }
      return {
        onCreate(QY) {
          YY = QY
        },
        onAfterRender(VY, yY) {
          const pY = VY / 1e3;
          lY += pY, bY -= pY, bY <= 0 && (bY = NY, function(bY) {
            const lY = [];
            for (const qY of YY.getPlayerIds()) {
              const vY = YY.getPlayerCosmetics(qY);
              if (!vY) continue;
              const BY = void 0 !== vY.pet && (0, uY.f)(vY.pet) ? vY.pet : null,
                VY = void 0 !== vY.aura && (0, uY.e)(vY.aura) ? vY.aura : null;
              if (null === BY && null === VY || !YY.readDrawnPosition(qY, HY)) continue;
              const yY = Math.hypot(HY[0] - bY[0], HY[1] - bY[1], HY[2] - bY[2]),
                pY = QY.get(qY);
              lY.push({
                id: qY,
                pet: BY,
                aura: VY,
                rise: null === BY ? 0 : (0, OY.g)(vY, (QY => YY.isArmourPartWorn(qY, QY))),
                petDist: null === BY ? 1 / 0 : yY - (null !== pY && void 0 !== pY && pY.pet ? sY : 0),
                auraDist: null === VY ? 1 / 0 : yY - (null !== pY && void 0 !== pY && pY.aura ? sY : 0)
              })
            }
            const vY = RY(lY, "petDist", nY),
              BY = YY.particlesEnabled(),
              VY = BY ? RY(lY, "auraDist", MY) : new Set,
              yY = BY ? RY(lY.filter((YY => {
                var QY;
                return null !== YY.pet && vY.has(YY.id) && void 0 !== (null === (QY = (0, uY.f)(YY.pet)) || void 0 === QY ? void 0 : QY.trail)
              })), "petDist", aY) : new Set,
              pY = new Set;
            for (const {
                id: HY,
                pet: qY,
                aura: DY,
                rise: GY
              }
              of lY) {
              var ZY, fY, CY, oY, FY;
              const bY = null !== (ZY = QY.get(HY)) && void 0 !== ZY ? ZY : {
                  id: HY,
                  pet: null,
                  aura: null
                },
                lY = vY.has(HY) ? qY : null,
                BY = VY.has(HY) ? DY : null;
              var xY, KY, eY;
              (null === (fY = bY.pet) || void 0 === fY ? void 0 : fY.name) !== lY ? (null === (xY = bY.pet) || void 0 === xY || xY.dispose(), bY.pet = null === lY ? null : new tY(YY, HY, lY)) : null === (KY = bY.pet) || void 0 === KY || KY.refreshNametag(), null === (CY = bY.pet) || void 0 === CY || CY.wearOver(GY), null === (oY = bY.pet) || void 0 === oY || oY.allowTrail(yY.has(HY)), (null === (FY = bY.aura) || void 0 === FY ? void 0 : FY.name) !== BY && (null === (eY = bY.aura) || void 0 === eY || eY.stop(), bY.aura = null === BY ? null : new UY(YY, BY)), (bY.pet || bY.aura) && (QY.set(HY, bY), pY.add(HY))
            }
            for (const [YY, HY] of QY) pY.has(YY) || (qY(HY), QY.delete(YY))
          }(yY.cameraPosition)), vY.dt = pY, vY.timeS = lY;
          for (const YY of QY.values()) BY(YY, yY)
        },
        onClose() {
          for (const YY of QY.values()) qY(YY);
          QY.clear()
        }
      }
    }
    var JY = bY(11861);
    const kY = "skyblockLoot",
      YQ = "autoPickupClick";
    var QQ = bY(2185);

    function bQ(YY, QY) {
      return [{
        timeFraction: 0,
        minColor: [255 * YY[0], 255 * YY[1], 255 * YY[2], 1],
        maxColor: [255 * QY[0], 255 * QY[1], 255 * QY[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const lQ = [0, 0, 0],
      HQ = {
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
        dir1: lQ,
        dir2: lQ,
        blendMode: vY.g.OneOne
      },
      vQ = {
        ...HQ,
        colorGradients: bQ([1, .88, .38], [1, .65, .15])
      },
      qQ = {
        ...HQ,
        colorGradients: bQ([.55, .95, 1], [.9, 1, 1])
      },
      BQ = [.5, .5, .5],
      VQ = {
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
        colorGradients: bQ([1, .12, .12], [1, .35, .2]),
        blendMode: vY.g.OneOne
      };
    class yQ {
      constructor() {
        this.drops = new Map
      }
      eZ(YY, QY) {
        if ("overflowFlash" === QY.kind) {
          const [bY, lY, HY] = QY.position, vY = YY.createParticles(VQ, {
            pos: [bY, lY, HY],
            half: BQ
          });
          return vY.emit(18), void vY.stop()
        }
        this.drops.has(QY.itemId) || this.drops.set(QY.itemId, {
          owner: QY.owner,
          cosmetic: QY.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      AZ(YY) {
        if (0 === this.drops.size) return;
        const QY = performance.now(),
          bY = YY.getCameraPosition();
        let lY = 0;
        for (const vY of this.drops.values()) null !== vY.particles && lY++;
        for (const [vY, qY] of this.drops) {
          const BY = YY.getPositionView(vY);
          if (null === BY) {
            var HY;
            if (qY.seen || QY - qY.markedAt > 5e3) null !== qY.particles && lY--, null === (HY = qY.particles) || void 0 === HY || HY.stop(), this.drops.delete(vY);
            continue
          }
          qY.cosmetic || !YY.isLocalPlayer(qY.owner) || qY.pickupDelayCleared || (YY.clearPickupDelay(vY), qY.pickupDelayCleared = !0);
          const VY = qY.lastPosition,
            yY = qY.seen && (BY[0] - VY[0]) ** 2 + (BY[1] - VY[1]) ** 2 + (BY[2] - VY[2]) ** 2 > 4e-4,
            pY = (BY[0] - bY[0]) ** 2 + (BY[1] - bY[1]) ** 2 + (BY[2] - bY[2]) ** 2 < 2025;
          qY.seen = !0, VY[0] = BY[0], VY[1] = BY[1], VY[2] = BY[2], yY && (qY.lastMovingAt = QY), null !== qY.particles && (!pY || QY - qY.lastMovingAt > 500) && (qY.particles.stop(), qY.particles = null, lY--), yY && pY && null === qY.particles && lY < 32 && (qY.particles = YY.createParticles(qY.cosmetic ? qQ : vQ, {
            pos: BY
          }), lY++), null !== qY.particles && (qY.particles.moveTo(BY), qY.particles.setEmitRate(yY ? 12 : 0)), !yY && null === qY.particles && QY - Math.max(qY.lastMovingAt, qY.markedAt) > 2e3 && this.drops.delete(vY)
        }
      }
      dispose() {
        for (const QY of this.drops.values()) {
          var YY;
          null === (YY = QY.particles) || void 0 === YY || YY.stop()
        }
        this.drops.clear()
      }
    }
    const pQ = new Set;

    function ZQ() {
      let YY;
      const QY = new yQ;
      return {
        onCreate(QY) {
          YY = QY
        },
        onReceivedMessageFromServer(bY, lY) {
          if (bY === kY) QY.eZ(YY, lY);
          else if (bY === YQ) {
            const YY = lY,
              QY = `${YY.id}|${YY.value}`;
            pQ.has(QY) || (pQ.add(QY), (0, QQ.g)({
              id: YY.id,
              value: YY.value
            }))
          }
        },
        AZ() {
          QY.AZ(YY)
        },
        onClose() {
          QY.dispose()
        }
      }
    }
    var fQ = bY(65583),
      CQ = bY(41957);
    const oQ = "worldBuilderSelection";
    var FQ = bY(44639),
      xQ = bY(65589);
    const KQ = .06,
      eQ = .02,
      DQ = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      GQ = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      AQ = (FQ.k + eQ) / FQ.k,
      LQ = (0, FQ.c)().map((YY => {
        let [QY, bY, lY, HY, vY, qY] = YY;
        return [QY * AQ, bY * AQ, lY * AQ, HY * AQ, vY * AQ, qY * AQ]
      })),
      mQ = [{
        rgb: [1, .45, .35],
        alpha: FQ.o
      }, {
        rgb: [.35, .65, 1],
        alpha: FQ.o
      }];

    function PQ() {
      let YY, QY = [];
      const bY = [null, null];

      function HY(QY, lY) {
        const HY = bY[QY];
        null !== HY ? YY.setGameMesh(HY, lY ? {
          anchor: lY,
          visible: !0
        } : {
          visible: !1
        }) : lY && (bY[QY] = (0, xQ.m)(YY, LQ, mQ[QY], lY))
      }
      return {
        onCreate(QY) {
          YY = QY
        },
        onReceivedMessageFromServer(bY, vY) {
          bY === oQ && function(bY) {
            let [vY, qY] = bY;
            for (const lY of QY) YY.disposeGameMesh(lY);
            if (QY = [], vY && qY) {
              const {
                low: bY,
                high: HY
              } = (0, lY._b)(vY, qY), BY = [HY[0] + 1, HY[1] + 1, HY[2] + 1], VY = [(bY[0] + BY[0]) / 2, (bY[1] + BY[1]) / 2, (bY[2] + BY[2]) / 2], yY = [BY[0] - bY[0] + 2 * eQ, BY[1] - bY[1] + 2 * eQ, BY[2] - bY[2] + 2 * eQ];
              QY = [(0, xQ.j)(YY, [
                [VY, yY]
              ], GQ), (0, xQ.j)(YY, (0, xQ.n)(bY, BY, KQ), DQ)]
            }
            HY(0, vY), HY(1, (0, CQ.f)(vY, qY) ? null : qY)
          }(vY)
        }
      }
    }

    function rQ(YY, QY, bY, lY) {
      return {
        cosmeticCompanions: SY(),
        dialogue: GY(lY.localPlayerId),
        fishing: KY(lY.localPlayerId),
        furnaceSmoke: zY(),
        ironChest: HY(),
        lavaParticles: (0, fQ.c)(lY.localPlayerId),
        localBlockBroken: (0, JY.b)(),
        magnetLoot: ZQ(),
        worldBuilderSelection: PQ()
      }
    }

    function jQ(YY, QY) {
      for (const HY of [YY, ...null !== QY && void 0 !== QY ? QY : []]) try {
        var bY;
        null === HY || void 0 === HY || null === (bY = HY.onClose) || void 0 === bY || bY.call(HY)
      } catch (lY) {
        console.error("Error in client onClose callback", lY)
      }
    }
  },
  65589: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      d: () => qY,
      e: () => BY,
      i: () => yY,
      j: () => ZY,
      m: () => fY,
      n: () => pY
    });
    const lY = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      HY = [0, 1, 2, 0, 2, 3],
      vY = [4, 5];

    function qY(YY, QY, bY, lY, HY) {
      for (let qY = 0; qY < 6; qY++) vY.includes(qY) === HY && CY(YY, QY, bY, lY, qY)
    }

    function BY(YY, QY, bY, lY) {
      for (let HY = 0; HY < 6; HY++) CY(YY, QY, bY, lY, HY)
    }

    function VY(YY, QY, bY, lY, HY) {
      for (let vY = 0; vY < 3; vY++) {
        const [qY, VY] = [(vY + 1) % 3, (vY + 2) % 3];
        for (const yY of [-1, 1])
          for (const pY of [-1, 1]) {
            const ZY = [bY[0], bY[1], bY[2]];
            ZY[qY] += yY * lY[qY] / 2, ZY[VY] += pY * lY[VY] / 2;
            const fY = [HY, HY, HY];
            fY[vY] = lY[vY] + HY, BY(YY, QY, ZY, fY)
          }
      }
    }

    function yY(YY, QY, bY, vY, qY) {
      for (let BY = 0; BY < 6; BY++)
        for (const VY of [0, 1]) {
          const [yY, pY, ZY] = [VY + 2, VY + 1, (VY + 3) % 4], fY = YY.length / 3;
          for (const [QY, HY] of [
              [VY, pY],
              [yY, pY],
              [yY, ZY],
              [VY, ZY]
            ])
            for (let VY = 0; VY < 3; VY++) {
              const yY = lY[3 * (4 * BY + QY) + VY],
                pY = lY[3 * (4 * BY + HY) + VY];
              YY.push((yY + (pY - yY) * qY) * vY / 2 + bY[VY])
            }
          for (const YY of HY) QY.push(fY + YY)
        }
    }

    function pY(YY, QY, bY) {
      const lY = [QY[0] - YY[0], QY[1] - YY[1], QY[2] - YY[2]],
        HY = [(YY[0] + QY[0]) / 2, (YY[1] + QY[1]) / 2, (YY[2] + QY[2]) / 2],
        vY = [];
      for (let qY = 0; qY < 3; qY++) {
        const BY = (qY + 1) % 3,
          VY = (qY + 2) % 3;
        for (const yY of [YY[BY], QY[BY]])
          for (const pY of [YY[VY], QY[VY]]) {
            const YY = [0, 0, 0],
              QY = [bY, bY, bY];
            YY[qY] = HY[qY], QY[qY] = lY[qY] + bY, YY[BY] = yY, YY[VY] = pY, vY.push([YY, QY])
          }
      }
      return vY
    }

    function ZY(YY, QY, bY) {
      const lY = QY[0][0],
        HY = [],
        vY = [];
      for (const [qY, VY] of QY) BY(HY, vY, [qY[0] - lY[0], qY[1] - lY[1], qY[2] - lY[2]], VY);
      return YY.createGameMesh({
        positions: HY,
        indices: vY
      }, bY, lY)
    }

    function fY(YY, QY, bY, lY) {
      const HY = [],
        vY = [];
      for (const [qY, VY, yY, pY, ZY, fY] of QY) BY(HY, vY, [pY + .5, ZY + .5, fY + .5], [qY, VY, yY]);
      return YY.createGameMesh({
        positions: HY,
        indices: vY
      }, bY, lY)
    }

    function CY(YY, QY, bY, vY, qY) {
      let [BY, VY, yY] = bY, [pY, ZY, fY] = vY;
      const CY = YY.length / 3;
      for (let HY = 4 * qY; HY < 4 * qY + 4; HY++) YY.push(lY[3 * HY] * pY / 2 + BY, lY[3 * HY + 1] * ZY / 2 + VY, lY[3 * HY + 2] * fY / 2 + yY);
      for (const lY of HY) QY.push(CY + lY)
    }
  },
  11861: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => HY
    });
    var lY = bY(18);
    const HY = "localBlockBroken";

    function vY() {
      return {
        onPlayerChangeBlock(YY, QY, bY, vY, qY, BY) {
          "Air" === BY && lY.n.Rp(HY)
        }
      }
    }
  },
  41957: (YY, QY, bY) => {
    function lY(YY, QY) {
      return null === YY || null === QY ? YY === QY : YY[0] === QY[0] && YY[1] === QY[1] && YY[2] === QY[2]
    }

    function HY(YY) {
      return [YY[0] + .5, YY[1] + .5, YY[2] + .5]
    }
    bY.d(QY, {
      c: () => HY,
      f: () => lY
    })
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);