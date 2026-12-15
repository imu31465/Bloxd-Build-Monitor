export const id = 37;
export const ids = [37];
export const modules = {
  44311: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => hO,
      f: () => kO,
      j: () => HO,
      m: () => LO,
      p: () => nO,
      t: () => dO,
      x: () => BO
    });
    const kO = 1.001,
      LO = .501,
      zO = .025,
      nO = .75,
      dO = .375,
      BO = 1 - (1 - nO) / (1 - dO);
    const HO = .08,
      QO = 4;

    function hO() {
      const OO = LO,
        yO = zO,
        EO = OO - yO / 2,
        kO = (2 * OO - 2 * yO) / (2 * QO - 1),
        nO = [];
      for (const LO of [-EO, EO])
        for (const zO of [-EO, EO])
          for (let EO = 0; EO < QO; EO++) {
            const dO = -OO + yO + kO * (2 * EO + .5);
            nO.push([kO, yO, yO, dO, LO, zO]), nO.push([yO, kO, yO, LO, dO, zO]), nO.push([yO, yO, kO, LO, zO, dO])
          }
      for (const LO of [-EO, EO])
        for (const OO of [-EO, EO])
          for (const kO of [-EO, EO]) nO.push([yO, yO, yO, LO, OO, kO]);
      return nO
    }
  },
  44460: (OO, yO, EO) => {
    function kO(OO) {
      return void 0 === OO ? void 0 : [OO[0], OO[1], OO[2]]
    }

    function LO(OO) {
      const yO = OO.particles;
      return {
        opts: {
          texture: yO.texture,
          capacity: yO.capacity,
          minLifeTime: yO.minLifeTime,
          maxLifeTime: yO.maxLifeTime,
          minSize: yO.minSize,
          maxSize: yO.maxSize,
          minEmitPower: yO.minEmitPower,
          maxEmitPower: yO.maxEmitPower,
          emitRate: yO.emitRate,
          gravity: kO(yO.gravity),
          dir1: kO(yO.dir1),
          dir2: kO(yO.dir2),
          colorGradients: yO.colorGradients,
          blendMode: yO.blendMode
        },
        half: [yO.width / 2, yO.height / 2, yO.depth / 2]
      }
    }
    EO.d(yO, {
      c: () => LO
    })
  },
  44453: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => kO
    });
    const kO = 130,
      LO = {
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
  43650: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      g: () => dO
    });
    var kO = EO(118);
    const LO = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let zO = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nO = LO;
    new Map, new Map, new Map;

    function dO(OO) {
      var yO;
      return null !== (yO = (0, kO.e)(zO, OO)) && void 0 !== yO ? yO : null
    }

    function BO(OO) {
      var yO;
      return null !== (yO = (0, kO.e)(nO, OO)) && void 0 !== yO ? yO : null
    }
  },
  44451: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      f: () => QO,
      j: () => HO,
      m: () => VO
    });
    var kO = EO(118),
      LO = EO(3080),
      zO = EO(44453);
    const nO = {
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
      dO = ["hat", "head"];
    class BO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = OO, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Lb = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(OO) {
        var yO;
        const {
          feet: EO,
          heading: kO,
          tuning: LO
        } = OO, zO = Math.min(Math.max(OO.dt, 0), .1), {
          pose: nO,
          Lb: dO,
          target: BO
        } = this;
        if (this.started && zO > 0) {
          const OO = Math.hypot(EO[0] - this.lastFeet[0], EO[1] - this.lastFeet[1], EO[2] - this.lastFeet[2]);
          this.speed += (OO / zO - this.speed) * Math.min(zO / .15, 1)
        }
        this.lastFeet[0] = EO[0], this.lastFeet[1] = EO[1], this.lastFeet[2] = EO[2];
        const QO = this.speed > .3;
        this.stillS = QO ? 0 : this.stillS + zO;
        const hO = this.stillS >= .6 && !this.tricking(LO) ? "perched" : "flying";
        "flying" === hO && "perched" === nO.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += zO, this.stepTrick(LO, "flying" === hO && QO && this.sinceTakeOffS >= .4, zO), nO.mode = hO, nO.moving = QO;
        const tO = Math.sin(kO),
          gO = Math.cos(kO);
        "perched" === hO ? (VO(BO, EO, LO.perchOffset, tO, gO), BO[1] += OO.headTopY - EO[1]) : (VO(BO, EO, LO.followOffset, tO, gO), BO[1] += HO(LO, OO.timeS));
        const {
          pos: wO
        } = nO, bO = Math.hypot(BO[0] - wO[0], BO[1] - wO[1], BO[2] - wO[2]);
        if (!this.started || bO > 8 || "perched" === hO && (this.perchLocked || bO < .05)) this.perchLocked = this.started && "perched" === hO, wO[0] = BO[0], wO[1] = BO[1], wO[2] = BO[2], dO[0] = dO[1] = dO[2] = 0;
        else {
          const OO = LO.followStiffness;
          for (let yO = 0; yO < 3; yO++) dO[yO] += (OO * OO * (BO[yO] - wO[yO]) - 2 * OO * dO[yO]) * zO, wO[yO] += dO[yO] * zO
        }
        const DO = kO + LO.yawOffset;
        var UO;
        return this.started ? nO.yaw += ((UO = DO - nO.yaw) - 2 * Math.PI * Math.round(UO / (2 * Math.PI))) * Math.min(8 * zO, 1) : nO.yaw = DO, this.started = !0, nO.seated = "perched" === hO && this.perchLocked, nO.clip = null === (yO = LO.clips) || void 0 === yO ? void 0 : yO[this.Nz(hO, LO)], nO
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(OO) {
        return void 0 !== OO.trick && this.trickS < OO.trick.lengthS
      }
      stepTrick(OO, yO, EO) {
        var kO;
        this.trickS += EO;
        const {
          trick: LO
        } = OO;
        LO && void 0 !== (null === (kO = OO.clips) || void 0 === kO ? void 0 : kO.trick) && yO && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(LO)), this.untilTrickS -= EO, this.untilTrickS <= 0 && !this.tricking(OO) && (this.trickS = 0, this.untilTrickS = this.trickGap(LO)))
      }
      trickGap(OO) {
        let {
          minGapS: yO,
          maxGapS: EO
        } = OO;
        return yO + (EO - yO) * this.random()
      }
      Nz(OO, yO) {
        return "perched" === OO ? this.perchLocked ? "perch" : "land" : this.tricking(yO) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function HO(OO, yO) {
      return OO.bobAmplitude * Math.sin(2 * Math.PI * OO.bobHz * yO)
    }

    function QO(OO, yO) {
      let EO = zO.f;
      for (const zO of dO) {
        const dO = OO[zO];
        if (void 0 === dO) continue;
        const BO = (0, kO.e)(nO[zO], dO);
        void 0 !== BO && BO > EO && !hO((0, kO.e)(LO.e[zO], dO), yO) && (EO = BO)
      }
      return (EO - zO.f) / 64
    }

    function hO(OO, yO) {
      var EO;
      const kO = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.attachments) && void 0 !== EO ? EO : [];
      return kO.length > 0 && kO.every((OO => {
        var EO, kO;
        return null !== (EO = null === (kO = OO.hideOnArmourPartsEquip) || void 0 === kO ? void 0 : kO.some(yO)) && void 0 !== EO && EO
      }))
    }

    function VO(OO, yO, EO, kO, LO) {
      const [zO, nO, dO] = EO;
      OO[0] = yO[0] + zO * LO + dO * kO, OO[1] = yO[1] + nO, OO[2] = yO[2] - zO * kO + dO * LO
    }
  },
  7335: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      i: () => hO
    });
    var kO = EO(7338),
      LO = EO(21);
    const zO = .25,
      nO = .85,
      dO = .02,
      BO = .01;

    function HO(OO, yO, EO, kO, LO, zO, dO) {
      const {
        waveform: BO,
        pitchHz: HO,
        attackMs: QO,
        releaseMs: hO,
        lowpassHz: VO
      } = EO, tO = LO + kO.durationMs / 1e3, gO = HO * 2 ** (kO.semitones / 12), wO = OO.createOscillator();
      wO.type = BO, wO.frequency.setValueAtTime(gO, LO), wO.frequency.exponentialRampToValueAtTime(gO * 2 ** (kO.glideSemitones / 12), tO);
      const bO = LO + Math.min(QO, kO.durationMs) / 1e3,
        DO = OO.createGain();
      DO.gain.setValueAtTime(0, LO), DO.gain.linearRampToValueAtTime(zO, bO), DO.gain.linearRampToValueAtTime(zO * nO, Math.max(bO, tO - hO / 1e3)), DO.gain.linearRampToValueAtTime(0, tO);
      const UO = [wO];
      if (null !== VO) {
        const yO = OO.createBiquadFilter();
        yO.type = "lowpass", yO.frequency.value = VO, UO.push(yO)
      }
      UO.push(DO, yO);
      for (let nO = 1; nO < UO.length; nO++) UO[nO - 1].connect(UO[nO]);
      return wO.onended = () => {
        for (const OO of UO.slice(0, -1)) OO.disconnect();
        dO()
      }, wO.start(LO), wO.stop(tO), wO
    }

    function QO(OO, yO, EO, kO, LO, nO) {
      if (0 === kO.length) return nO(), () => {};
      const QO = zO * EO.volume * LO,
        hO = OO.createGain();
      hO.connect(yO);
      const VO = OO.currentTime + dO,
        tO = new Set;
      for (const zO of kO) {
        const yO = HO(OO, hO, EO, zO, VO + zO.atMs / 1e3, QO * zO.level, (() => {
          tO.delete(yO), 0 === tO.size && (hO.disconnect(), nO())
        }));
        tO.add(yO)
      }
      return () => {
        const yO = OO.currentTime;
        hO.gain.setTargetAtTime(0, yO, BO);
        for (const OO of tO) try {
          OO.stop(yO + 5 * BO)
        } catch {}
      }
    }

    function hO(OO, yO) {
      var EO;
      const zO = kO.Howler.ctx,
        nO = kO.Howler.masterGain;
      if (!zO || !nO || !LO.e.get("soundOnFromAd")) return () => {};
      const dO = kO.Howler;
      return null === (EO = dO._autoResume) || void 0 === EO || EO.call(dO), QO(zO, nO, OO, yO, LO.e.get("soundVolume"), (() => {
        var OO;
        null === (OO = dO._autoSuspend) || void 0 === OO || OO.call(dO)
      }))
    }
  },
  65123: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      closeClientGame: () => vy,
      createDefaultClientPlugins: () => Zy
    });
    var kO = EO(404);

    function LO() {
      let OO;
      return {
        onCreate(yO) {
          OO = yO
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(yO, EO, LO, zO, nO, dO) {
          var BO, HO;
          if ("Iron Chest" !== OO.getMetaInfo(nO).rootName) return;
          if (!OO.hasEffect(yO, "Thief")) return;
          const QO = OO.getBlockData(EO, LO, zO);
          return OO.getPlayerDbId(yO) !== (null === QO || void 0 === QO || null === (BO = QO.persisted) || void 0 === BO || null === (HO = BO.shared) || void 0 === HO ? void 0 : HO.ownerDbId) ? (OO.sendMessage(yO, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: kO.v.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var zO = EO(3784),
      nO = EO(709);
    const dO = 8.4,
      BO = 1e-4,
      HO = .15,
      QO = .04,
      hO = [.12, .04, .12],
      VO = 26,
      tO = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: BO,
        maxLifeTime: BO,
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
        blendMode: zO.f.Standard
      },
      gO = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: VO,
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
        blendMode: zO.f.Standard
      },
      wO = [0, 0, 0],
      bO = [0, 0, 0];

    function DO(OO) {
      const yO = new Map;
      let EO = null;

      function kO(OO) {
        var yO, EO;
        null === (yO = OO.bubbles) || void 0 === yO || yO.stop(), null === (EO = OO.fish) || void 0 === EO || EO.stop()
      }

      function LO(EO) {
        if (!EO.readDrawnPosition(OO, bO)) {
          for (const OO of yO.values()) {
            var kO;
            null === (kO = OO.bubbles) || void 0 === kO || kO.setEmitRate(0)
          }
          return
        }
        const LO = performance.now();
        for (const [OO, nO] of yO) {
          var zO;
          if (null === (zO = nO.bubbles) || void 0 === zO || zO.setEmitRate(0), !EO.readDrawnPosition(OO, wO)) continue;
          if (!((wO[0] - bO[0]) ** 2 + (wO[1] - bO[1]) ** 2 + (wO[2] - bO[2]) ** 2 < 900)) continue;
          const yO = Math.max(0, nO.biteAt - LO),
            kO = nO.approachDurationMs > 0 ? Math.min(1, 1 - yO / nO.approachDurationMs) : 1,
            BO = (nO.approachDurationMs - yO) / 1e3,
            DO = nO.phase + .25 * Math.sin(1.7 * BO + nO.phase),
            UO = Math.min(nO.approachDurationMs / 3e3 * 2.8, dO) * (1 - kO) * (1 + .15 * Math.sin(2.1 * BO + nO.phase)),
            RO = Math.min(1, 4 * (1 - kO)),
            KO = (.45 * Math.sin(4.1 * BO + nO.phase) + .18 * Math.sin(9.7 * BO + 2 * nO.phase)) * RO,
            cO = wO[0] + Math.cos(DO) * UO - Math.sin(DO) * KO,
            FO = Math.ceil(nO.surfaceY),
            fO = wO[2] + Math.sin(DO) * UO + Math.cos(DO) * KO,
            {
              fishAt: GO,
              bubblesAt: ZO
            } = nO;
          GO[0] = ZO[0] = cO, GO[1] = FO + HO, ZO[1] = FO + QO, GO[2] = ZO[2] = fO, nO.fish ??= EO.createParticles(tO, {
            pos: GO
          }), nO.fish.moveTo(GO), nO.fish.emit(1), nO.bubbles ??= EO.createParticles(gO, {
            pos: ZO,
            half: hO
          }), nO.bubbles.moveTo(ZO), nO.bubbles.setEmitRate(VO + 32 * (.5 + .5 * Math.sin(9 * BO + nO.phase)) ** 4 + 13 * kO)
        }
      }
      return {
        onCreate(OO) {
          EO = OO
        },
        onAfterRender() {
          EO && LO(EO)
        },
        onClose() {
          for (const OO of yO.values()) kO(OO);
          yO.clear(), EO = null
        },
        onReceivedMessageFromServer(OO, EO) {
          if (OO !== nO.x) return;
          const {
            hookId: LO,
            waiting: zO
          } = EO;
          if (zO) yO.has(LO) || yO.set(LO, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + zO.remainingMs,
            approachDurationMs: zO.durationMs,
            surfaceY: zO.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const OO = yO.get(LO);
            OO && kO(OO), yO.delete(LO)
          }
        }
      }
    }
    var UO = EO(7335),
      RO = EO(7324);

    function KO(OO) {
      let yO, EO = null,
        kO = null;
      const LO = () => {
        var OO;
        null === (OO = kO) || void 0 === OO || OO(), kO = null
      };
      return {
        onCreate(kO) {
          yO = kO, EO = yO.getClientOption(OO, "dialogue")
        },
        onAfterRender() {
          if (!yO) return;
          const zO = yO.getClientOption(OO, "dialogue");
          if (zO === EO) return;
          if (EO = zO, LO(), !zO || !1 === zO.animateIn) return;
          const {
            plan: nO,
            synth: dO
          } = (0, RO.h)(zO);
          dO && (kO = (0, UO.i)(dO, nO.blips))
        },
        onClose: LO
      }
    }
    var cO = EO(65130);
    const FO = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      fO = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      GO = [0, 1, 2, 0, 2, 3];

    function ZO(OO, yO, EO) {
      var kO;
      let [LO, zO, nO] = yO;
      if (OO.hasPackModel("Furnace")) return null;
      const dO = ((null !== (kO = OO.getMetaInfo(EO).rot) && void 0 !== kO ? kO : 1) - 1) * Math.PI / 2,
        BO = Math.PI + dO,
        HO = Math.cos(BO),
        QO = Math.sin(BO),
        hO = [];
      for (const [gO, wO] of FO) hO.push(gO * HO, wO, -gO * QO);
      const VO = {
          positions: hO,
          indices: GO,
          uvs: fO
        },
        tO = [LO + .5 + .51 * Math.sin(dO), zO + .375, nO + .5 + .51 * Math.cos(dO)];
      return OO.createGameMesh(VO, {
        kind: "furnaceFire"
      }, tO)
    }

    function vO(OO) {
      return Math.floor(OO / 200) % 3
    }

    function JO(OO, yO, EO) {
      OO.setGameMesh(yO, {
        uvOffset: [0, EO / 3]
      })
    }
    const pO = [.12, .025, .12],
      mO = [{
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
          blendMode: zO.f.Standard,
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
          blendMode: zO.f.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class jO {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(OO, yO) {
        const EO = OO.getBlockId(yO[0], yO[1], yO[2]);
        if ("Furnace" !== OO.getMetaInfo(EO).rootName) return;
        const kO = performance.now();
        let LO = this.smokes.find((OO => OO.pos[0] === yO[0] && OO.pos[1] === yO[1] && OO.pos[2] === yO[2] && OO.bn === EO));
        if (LO || (LO = {
            pos: [yO[0], yO[1], yO[2]],
            bn: EO,
            endMs: kO,
            lastBurstMs: -1 / 0,
            pending: new Array(mO.length).fill(0),
            fire: ZO(OO, yO, EO)
          }, this.smokes.push(LO), null !== LO.fire && (JO(OO, LO.fire, vO(kO)), this.shownFireFrame = -1)), LO.endMs = kO + 6e3, this.smokes.length > 4) {
          const yO = this.smokes.reduce(((OO, yO) => yO.endMs < OO.endMs ? yO : OO));
          sO(OO, yO), this.smokes.splice(this.smokes.indexOf(yO), 1)
        }
        kO - LO.lastBurstMs >= 300 && (LO.lastBurstMs = kO, mO.forEach(((OO, yO) => {
          LO.pending[yO] += OO.style.count
        })))
      }
      onAfterRender(OO, yO) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const EO = performance.now();
        this.smokes = this.smokes.filter((yO => {
          const [kO, LO, zO] = yO.pos, nO = EO < yO.endMs && OO.getBlockId(kO, LO, zO) === yO.bn;
          return nO || sO(OO, yO), nO
        }));
        const kO = vO(EO);
        if (kO !== this.shownFireFrame) {
          this.shownFireFrame = kO;
          for (const yO of this.smokes) null !== yO.fire && JO(OO, yO.fire, kO)
        }
        if (!OO.particlesEnabled()) {
          for (const OO of this.smokes) OO.pending.fill(0);
          return
        }
        const LO = Math.min(yO, 250) / 1e3;
        for (const zO of this.smokes) {
          const [yO, kO, nO] = zO.pos;
          if (0 !== OO.getBlockId(yO, kO + 1, nO)) {
            zO.pending.fill(0);
            continue
          }
          const dO = (zO.endMs - EO) / 6e3,
            BO = this.centre;
          BO[0] = yO + .5, BO[1] = kO + 1.275, BO[2] = nO + .5, mO.forEach(((yO, EO) => {
            zO.pending[EO] += yO.perSecond * dO * LO;
            const kO = Math.floor(zO.pending[EO]);
            kO > 0 && this.emit(OO, EO, BO, kO) && (zO.pending[EO] -= kO)
          }))
        }
      }
      dispose(OO) {
        for (const EO of this.smokes) sO(OO, EO);
        this.smokes = [];
        for (const EO of null !== (yO = this.puffers) && void 0 !== yO ? yO : []) {
          var yO;
          EO.dispose()
        }
        this.puffers = null
      }
      emit(OO, yO, EO, kO) {
        return this.puffers ??= mO.map((OO => {
          let {
            style: yO,
            perSecond: EO
          } = OO;
          const kO = (yO.count / .3 + EO) * yO.life[1];
          return new cO.f(yO, Math.ceil(4 * kO), pO)
        })), this.puffers[yO].emit(OO, EO, this.renderFrame, kO)
      }
    }

    function sO(OO, yO) {
      null !== yO.fire && (OO.disposeGameMesh(yO.fire), yO.fire = null)
    }

    function oO() {
      let OO;
      const yO = new jO;
      return {
        onCreate(yO) {
          OO = yO
        },
        onReceivedMessageFromServer(EO, kO) {
          EO === nO.z && yO.start(OO, kO)
        },
        onAfterRender(EO) {
          yO.onAfterRender(OO, EO)
        },
        onClose() {
          yO.dispose(OO)
        }
      }
    }
    var iO = EO(809),
      lO = EO(43650),
      TO = EO(44451),
      uO = EO(44460);
    class qO {
      constructor(OO, yO, EO) {
        this.api = OO, this.wearer = yO, this.name = EO, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new TO.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new xO(OO, {
          local: !1
        })
      }
      update(OO) {
        var yO;
        const EO = (0, lO.g)(this.name);
        if (!EO) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === EO.model && this.madeFrom.scale === EO.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(EO.model, EO.scale), this.madeFrom = EO, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(OO.drawn && !OO.ownFirstPerson)) return this.trail.update(this.trailOf(EO), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const kO = this.motion.step({
          dt: OO.dt,
          feet: OO.feet,
          heading: OO.heading,
          headTopY: OO.headTopY + this.rise,
          tuning: EO,
          timeS: OO.timeS
        });
        this.model.setPose(kO.pos, kO.yaw + Math.PI), this.model.setClip(null !== (yO = kO.clip) && void 0 !== yO ? yO : null);
        const LO = kO.seated ? EO : null;
        LO !== this.perchedWith && (this.perchedWith = LO, this.setPerch()), this.setShown(!0), this.raiseNametag(EO.nametagRaise + this.rise), this.trail.update(this.trailOf(EO), "flying" === kO.mode && kO.moving ? kO.pos : null, kO.yaw)
      }
      allowTrail(OO) {
        this.trailAllowed = OO
      }
      wearOver(OO) {
        OO !== this.rise && (this.rise = OO, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(OO) {
        var yO;
        return this.trailAllowed && null !== (yO = OO.trail) && void 0 !== yO ? yO : null
      }
      raiseNametag(OO) {
        OO !== this.raised && (this.raised = OO, this.api.setNametagOffset(this.wearer, OO))
      }
      freeModel() {
        var OO;
        null === (OO = this.model) || void 0 === OO || OO.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var OO;
        const yO = this.perchedWith;
        var EO;
        if (!yO) return void(null === (EO = this.model) || void 0 === EO || EO.setPerch(null));
        const [kO, LO, zO] = yO.perchOffset;
        null === (OO = this.model) || void 0 === OO || OO.setPerch({
          Tz: this.wearer,
          offset: [kO, LO + this.rise, zO],
          yaw: yO.yawOffset
        })
      }
      setShown(OO) {
        this.model && OO !== this.shown && (this.shown = OO, this.model.setVisible(OO))
      }
    }
    class xO {
      constructor(OO, yO) {
        this.api = OO, this.opts = yO, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== yO;
        if (OO !== this.madeFrom && this.stop(), !OO) return;
        const LO = kO && null !== yO;
        if (yO) {
          const {
            centre: kO
          } = this;
          if ((0, TO.m)(kO, yO, OO.offset, Math.sin(EO), Math.cos(EO)), this.particles) this.particles.moveTo(kO, this.half);
          else if (LO) {
            const yO = (0, uO.c)(OO);
            this.half = yO.half, this.particles = this.api.createParticles({
              ...yO.opts,
              isLocal: this.opts.local
            }, {
              pos: kO,
              half: yO.half
            }), this.madeFrom = OO, this.emitting = !0
          }
        }
        this.particles && LO !== this.emitting && (this.emitting = LO, this.particles.setEmitRate(LO ? OO.particles.emitRate : 0))
      }
      stop() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class NO {
      constructor(OO, yO) {
        this.name = yO, this.particles = void 0, this.particles = new xO(OO, {
          local: !0
        })
      }
      update(OO) {
        const yO = (0, lO.e)(this.name),
          EO = null !== yO && (OO.ownFirstPerson ? yO.ownInFirstPerson : OO.drawn);
        this.particles.update(yO, OO.placed ? OO.feet : null, OO.heading, EO)
      }
      stop() {
        this.particles.stop()
      }
    }
    const IO = .25,
      YO = 48,
      XO = 4,
      aO = 24,
      CO = 12,
      PO = 12,
      rO = .6,
      WO = 1 / iO.i.playerEyeToHeightRatio;

    function AO(OO, yO, EO) {
      const kO = OO.filter((OO => OO[yO] <= YO));
      return kO.sort(((OO, EO) => OO[yO] - EO[yO])), new Set(kO.slice(0, EO).map((OO => OO.id)))
    }

    function eO() {
      let OO;
      const yO = new Map;
      let EO = 0,
        kO = 0;
      const LO = [0, 0, 0],
        zO = {
          feet: LO,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function nO(OO) {
        var yO, EO;
        null === (yO = OO.pet) || void 0 === yO || yO.dispose(), null === (EO = OO.aura) || void 0 === EO || EO.stop()
      }

      function dO(yO, EO) {
        var kO, nO;
        const {
          id: dO
        } = yO, BO = OO.readDrawnPosition(dO, LO) ? OO.getDrawnHeading(dO) : null, HO = null === BO ? null : OO.getDrawnEyeHeight(dO);
        if (zO.placed = null !== BO && null !== HO, null === BO || null === HO) zO.drawn = !1, zO.ownFirstPerson = !1;
        else {
          const yO = EO.cameraPosition;
          zO.heading = BO, zO.headTopY = LO[1] + HO * WO, zO.drawn = OO.isAlive(dO) && OO.isEntityDrawn(dO), zO.ownFirstPerson = OO.isLocalPlayer(dO) && OO.isAlive(dO) && Math.hypot(yO[0] - LO[0], yO[1] - LO[1] - HO, yO[2] - LO[2]) < rO
        }
        null === (kO = yO.pet) || void 0 === kO || kO.update(zO), null === (nO = yO.aura) || void 0 === nO || nO.update(zO)
      }
      return {
        onCreate(yO) {
          OO = yO
        },
        onAfterRender(BO, HO) {
          const QO = BO / 1e3;
          kO += QO, EO -= QO, EO <= 0 && (EO = IO, function(EO) {
            const kO = [];
            for (const nO of OO.getPlayerIds()) {
              const zO = OO.getPlayerCosmetics(nO);
              if (!zO) continue;
              const dO = void 0 !== zO.pet && (0, lO.g)(zO.pet) ? zO.pet : null,
                BO = void 0 !== zO.aura && (0, lO.e)(zO.aura) ? zO.aura : null;
              if (null === dO && null === BO || !OO.readDrawnPosition(nO, LO)) continue;
              const HO = Math.hypot(LO[0] - EO[0], LO[1] - EO[1], LO[2] - EO[2]),
                QO = yO.get(nO);
              kO.push({
                id: nO,
                pet: dO,
                aura: BO,
                rise: null === dO ? 0 : (0, TO.f)(zO, (yO => OO.isArmourPartWorn(nO, yO))),
                petDist: null === dO ? 1 / 0 : HO - (null !== QO && void 0 !== QO && QO.pet ? XO : 0),
                auraDist: null === BO ? 1 / 0 : HO - (null !== QO && void 0 !== QO && QO.aura ? XO : 0)
              })
            }
            const zO = AO(kO, "petDist", aO),
              dO = OO.particlesEnabled(),
              BO = dO ? AO(kO, "auraDist", CO) : new Set,
              HO = dO ? AO(kO.filter((OO => {
                var yO;
                return null !== OO.pet && zO.has(OO.id) && void 0 !== (null === (yO = (0, lO.g)(OO.pet)) || void 0 === yO ? void 0 : yO.trail)
              })), "petDist", PO) : new Set,
              QO = new Set;
            for (const {
                id: LO,
                pet: nO,
                aura: RO,
                rise: KO
              }
              of kO) {
              var hO, VO, tO, gO, wO;
              const EO = null !== (hO = yO.get(LO)) && void 0 !== hO ? hO : {
                  id: LO,
                  pet: null,
                  aura: null
                },
                kO = zO.has(LO) ? nO : null,
                dO = BO.has(LO) ? RO : null;
              var bO, DO, UO;
              (null === (VO = EO.pet) || void 0 === VO ? void 0 : VO.name) !== kO ? (null === (bO = EO.pet) || void 0 === bO || bO.dispose(), EO.pet = null === kO ? null : new qO(OO, LO, kO)) : null === (DO = EO.pet) || void 0 === DO || DO.refreshNametag(), null === (tO = EO.pet) || void 0 === tO || tO.wearOver(KO), null === (gO = EO.pet) || void 0 === gO || gO.allowTrail(HO.has(LO)), (null === (wO = EO.aura) || void 0 === wO ? void 0 : wO.name) !== dO && (null === (UO = EO.aura) || void 0 === UO || UO.stop(), EO.aura = null === dO ? null : new NO(OO, dO)), (EO.pet || EO.aura) && (yO.set(LO, EO), QO.add(LO))
            }
            for (const [OO, LO] of yO) QO.has(OO) || (nO(LO), yO.delete(OO))
          }(HO.cameraPosition)), zO.dt = QO, zO.timeS = kO;
          for (const OO of yO.values()) dO(OO, HO)
        },
        onClose() {
          for (const OO of yO.values()) nO(OO);
          yO.clear()
        }
      }
    }
    var SO = EO(11605);
    const MO = "skyblockLoot",
      Oy = "autoPickupClick";
    var yy = EO(2061);

    function Ey(OO, yO) {
      return [{
        timeFraction: 0,
        minColor: [255 * OO[0], 255 * OO[1], 255 * OO[2], 1],
        maxColor: [255 * yO[0], 255 * yO[1], 255 * yO[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const ky = [0, 0, 0],
      Ly = {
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
        dir1: ky,
        dir2: ky,
        blendMode: zO.f.OneOne
      },
      zy = {
        ...Ly,
        colorGradients: Ey([1, .88, .38], [1, .65, .15])
      },
      ny = {
        ...Ly,
        colorGradients: Ey([.55, .95, 1], [.9, 1, 1])
      },
      dy = [.5, .5, .5],
      By = {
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
        colorGradients: Ey([1, .12, .12], [1, .35, .2]),
        blendMode: zO.f.OneOne
      };
    class Hy {
      constructor() {
        this.drops = new Map
      }
      Th(OO, yO) {
        if ("overflowFlash" === yO.kind) {
          const [EO, kO, LO] = yO.position, zO = OO.createParticles(By, {
            pos: [EO, kO, LO],
            half: dy
          });
          return zO.emit(18), void zO.stop()
        }
        this.drops.has(yO.itemId) || this.drops.set(yO.itemId, {
          owner: yO.owner,
          cosmetic: yO.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      xh(OO) {
        if (0 === this.drops.size) return;
        const yO = performance.now(),
          EO = OO.getCameraPosition();
        let kO = 0;
        for (const zO of this.drops.values()) null !== zO.particles && kO++;
        for (const [zO, nO] of this.drops) {
          const dO = OO.getPositionView(zO);
          if (null === dO) {
            var LO;
            if (nO.seen || yO - nO.markedAt > 5e3) null !== nO.particles && kO--, null === (LO = nO.particles) || void 0 === LO || LO.stop(), this.drops.delete(zO);
            continue
          }
          nO.cosmetic || !OO.isLocalPlayer(nO.owner) || nO.pickupDelayCleared || (OO.clearPickupDelay(zO), nO.pickupDelayCleared = !0);
          const BO = nO.lastPosition,
            HO = nO.seen && (dO[0] - BO[0]) ** 2 + (dO[1] - BO[1]) ** 2 + (dO[2] - BO[2]) ** 2 > 4e-4,
            QO = (dO[0] - EO[0]) ** 2 + (dO[1] - EO[1]) ** 2 + (dO[2] - EO[2]) ** 2 < 2025;
          nO.seen = !0, BO[0] = dO[0], BO[1] = dO[1], BO[2] = dO[2], HO && (nO.lastMovingAt = yO), null !== nO.particles && (!QO || yO - nO.lastMovingAt > 500) && (nO.particles.stop(), nO.particles = null, kO--), HO && QO && null === nO.particles && kO < 32 && (nO.particles = OO.createParticles(nO.cosmetic ? ny : zy, {
            pos: dO
          }), kO++), null !== nO.particles && (nO.particles.moveTo(dO), nO.particles.setEmitRate(HO ? 12 : 0)), !HO && null === nO.particles && yO - Math.max(nO.lastMovingAt, nO.markedAt) > 2e3 && this.drops.delete(zO)
        }
      }
      dispose() {
        for (const yO of this.drops.values()) {
          var OO;
          null === (OO = yO.particles) || void 0 === OO || OO.stop()
        }
        this.drops.clear()
      }
    }
    const Qy = new Set;

    function hy() {
      let OO;
      const yO = new Hy;
      return {
        onCreate(yO) {
          OO = yO
        },
        onReceivedMessageFromServer(EO, kO) {
          if (EO === MO) yO.Th(OO, kO);
          else if (EO === Oy) {
            const OO = kO,
              yO = `${OO.id}|${OO.value}`;
            Qy.has(yO) || (Qy.add(yO), (0, yy.g)({
              id: OO.id,
              value: OO.value
            }))
          }
        },
        xh() {
          yO.xh(OO)
        },
        onClose() {
          yO.dispose()
        }
      }
    }
    var Vy = EO(65134),
      ty = EO(41604);
    const gy = "worldBuilderSelection";
    var wy = EO(44311),
      by = EO(65138);
    const Dy = .06,
      Uy = .02,
      Ry = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Ky = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      cy = (wy.m + Uy) / wy.m,
      Fy = (0, wy.c)().map((OO => {
        let [yO, EO, kO, LO, zO, nO] = OO;
        return [yO * cy, EO * cy, kO * cy, LO * cy, zO * cy, nO * cy]
      })),
      fy = [{
        rgb: [1, .45, .35],
        alpha: wy.p
      }, {
        rgb: [.35, .65, 1],
        alpha: wy.p
      }];

    function Gy() {
      let OO, yO = [];
      const EO = [null, null];

      function LO(yO, kO) {
        const LO = EO[yO];
        null !== LO ? OO.setGameMesh(LO, kO ? {
          anchor: kO,
          visible: !0
        } : {
          visible: !1
        }) : kO && (EO[yO] = (0, by.t)(OO, Fy, fy[yO], kO))
      }
      return {
        onCreate(yO) {
          OO = yO
        },
        onReceivedMessageFromServer(EO, zO) {
          EO === gy && function(EO) {
            let [zO, nO] = EO;
            for (const kO of yO) OO.disposeGameMesh(kO);
            if (yO = [], zO && nO) {
              const {
                low: EO,
                high: LO
              } = (0, kO.Gb)(zO, nO), dO = [LO[0] + 1, LO[1] + 1, LO[2] + 1], BO = [(EO[0] + dO[0]) / 2, (EO[1] + dO[1]) / 2, (EO[2] + dO[2]) / 2], HO = [dO[0] - EO[0] + 2 * Uy, dO[1] - EO[1] + 2 * Uy, dO[2] - EO[2] + 2 * Uy];
              yO = [(0, by.r)(OO, [
                [BO, HO]
              ], Ky), (0, by.r)(OO, (0, by.x)(EO, dO, Dy), Ry)]
            }
            LO(0, zO), LO(1, (0, ty.h)(zO, nO) ? null : nO)
          }(zO)
        }
      }
    }

    function Zy(OO, yO, EO, kO) {
      return {
        cosmeticCompanions: eO(),
        dialogue: KO(kO.localPlayerId),
        fishing: DO(kO.localPlayerId),
        furnaceSmoke: oO(),
        ironChest: LO(),
        lavaParticles: (0, Vy.c)(kO.localPlayerId),
        localBlockBroken: (0, SO.d)(),
        magnetLoot: hy(),
        worldBuilderSelection: Gy()
      }
    }

    function vy(OO, yO) {
      for (const LO of [OO, ...null !== yO && void 0 !== yO ? yO : []]) try {
        var EO;
        null === LO || void 0 === LO || null === (EO = LO.onClose) || void 0 === EO || EO.call(LO)
      } catch (kO) {
        console.error("Error in client onClose callback", kO)
      }
    }
  },
  65138: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      g: () => nO,
      k: () => dO,
      n: () => HO,
      r: () => hO,
      t: () => VO,
      x: () => QO
    });
    const kO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      LO = [0, 1, 2, 0, 2, 3],
      zO = [4, 5];

    function nO(OO, yO, EO, kO, LO) {
      for (let nO = 0; nO < 6; nO++) zO.includes(nO) === LO && tO(OO, yO, EO, kO, nO)
    }

    function dO(OO, yO, EO, kO) {
      for (let LO = 0; LO < 6; LO++) tO(OO, yO, EO, kO, LO)
    }

    function BO(OO, yO, EO, kO, LO) {
      for (let zO = 0; zO < 3; zO++) {
        const [nO, BO] = [(zO + 1) % 3, (zO + 2) % 3];
        for (const HO of [-1, 1])
          for (const QO of [-1, 1]) {
            const hO = [EO[0], EO[1], EO[2]];
            hO[nO] += HO * kO[nO] / 2, hO[BO] += QO * kO[BO] / 2;
            const VO = [LO, LO, LO];
            VO[zO] = kO[zO] + LO, dO(OO, yO, hO, VO)
          }
      }
    }

    function HO(OO, yO, EO, zO, nO) {
      for (let dO = 0; dO < 6; dO++)
        for (const BO of [0, 1]) {
          const [HO, QO, hO] = [BO + 2, BO + 1, (BO + 3) % 4], VO = OO.length / 3;
          for (const [yO, LO] of [
              [BO, QO],
              [HO, QO],
              [HO, hO],
              [BO, hO]
            ])
            for (let BO = 0; BO < 3; BO++) {
              const HO = kO[3 * (4 * dO + yO) + BO],
                QO = kO[3 * (4 * dO + LO) + BO];
              OO.push((HO + (QO - HO) * nO) * zO / 2 + EO[BO])
            }
          for (const OO of LO) yO.push(VO + OO)
        }
    }

    function QO(OO, yO, EO) {
      const kO = [yO[0] - OO[0], yO[1] - OO[1], yO[2] - OO[2]],
        LO = [(OO[0] + yO[0]) / 2, (OO[1] + yO[1]) / 2, (OO[2] + yO[2]) / 2],
        zO = [];
      for (let nO = 0; nO < 3; nO++) {
        const dO = (nO + 1) % 3,
          BO = (nO + 2) % 3;
        for (const HO of [OO[dO], yO[dO]])
          for (const QO of [OO[BO], yO[BO]]) {
            const OO = [0, 0, 0],
              yO = [EO, EO, EO];
            OO[nO] = LO[nO], yO[nO] = kO[nO] + EO, OO[dO] = HO, OO[BO] = QO, zO.push([OO, yO])
          }
      }
      return zO
    }

    function hO(OO, yO, EO) {
      const kO = yO[0][0],
        LO = [],
        zO = [];
      for (const [nO, BO] of yO) dO(LO, zO, [nO[0] - kO[0], nO[1] - kO[1], nO[2] - kO[2]], BO);
      return OO.createGameMesh({
        positions: LO,
        indices: zO
      }, EO, kO)
    }

    function VO(OO, yO, EO, kO) {
      const LO = [],
        zO = [];
      for (const [nO, BO, HO, QO, hO, VO] of yO) dO(LO, zO, [QO + .5, hO + .5, VO + .5], [nO, BO, HO]);
      return OO.createGameMesh({
        positions: LO,
        indices: zO
      }, EO, kO)
    }

    function tO(OO, yO, EO, zO, nO) {
      let [dO, BO, HO] = EO, [QO, hO, VO] = zO;
      const tO = OO.length / 3;
      for (let LO = 4 * nO; LO < 4 * nO + 4; LO++) OO.push(kO[3 * LO] * QO / 2 + dO, kO[3 * LO + 1] * hO / 2 + BO, kO[3 * LO + 2] * VO / 2 + HO);
      for (const kO of LO) yO.push(tO + kO)
    }
  },
  11605: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      f: () => LO
    });
    var kO = EO(24);
    const LO = "localBlockBroken";

    function zO() {
      return {
        onPlayerChangeBlock(OO, yO, EO, zO, nO, dO) {
          "Air" === dO && kO.l.Bh(LO)
        }
      }
    }
  },
  41604: (OO, yO, EO) => {
    function kO(OO, yO) {
      return null === OO || null === yO ? OO === yO : OO[0] === yO[0] && OO[1] === yO[1] && OO[2] === yO[2]
    }

    function LO(OO) {
      return [OO[0] + .5, OO[1] + .5, OO[2] + .5]
    }
    EO.d(yO, {
      e: () => LO,
      h: () => kO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);