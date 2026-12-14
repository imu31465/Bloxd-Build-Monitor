export const id = 37;
export const ids = [37];
export const modules = {
  43190: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => hT,
      h: () => dT,
      k: () => oT,
      m: () => yT,
      n: () => xT,
      q: () => YT,
      s: () => GT
    });
    const dT = 1.001,
      yT = .501,
      rT = .025,
      xT = .75,
      YT = .375,
      GT = 1 - (1 - xT) / (1 - YT);
    const oT = .08,
      VT = 4;

    function hT() {
      const TT = yT,
        wT = rT,
        NT = TT - wT / 2,
        dT = (2 * TT - 2 * wT) / (2 * VT - 1),
        xT = [];
      for (const yT of [-NT, NT])
        for (const rT of [-NT, NT])
          for (let NT = 0; NT < VT; NT++) {
            const YT = -TT + wT + dT * (2 * NT + .5);
            xT.push([dT, wT, wT, YT, yT, rT]), xT.push([wT, dT, wT, yT, YT, rT]), xT.push([wT, wT, dT, yT, rT, YT])
          }
      for (const yT of [-NT, NT])
        for (const TT of [-NT, NT])
          for (const dT of [-NT, NT]) xT.push([wT, wT, wT, yT, TT, dT]);
      return xT
    }
  },
  43344: (TT, wT, NT) => {
    function dT(TT) {
      return void 0 === TT ? void 0 : [TT[0], TT[1], TT[2]]
    }

    function yT(TT) {
      const wT = TT.particles;
      return {
        opts: {
          texture: wT.texture,
          capacity: wT.capacity,
          minLifeTime: wT.minLifeTime,
          maxLifeTime: wT.maxLifeTime,
          minSize: wT.minSize,
          maxSize: wT.maxSize,
          minEmitPower: wT.minEmitPower,
          maxEmitPower: wT.maxEmitPower,
          emitRate: wT.emitRate,
          gravity: dT(wT.gravity),
          dir1: dT(wT.dir1),
          dir2: dT(wT.dir2),
          colorGradients: wT.colorGradients,
          blendMode: wT.blendMode
        },
        half: [wT.width / 2, wT.height / 2, wT.depth / 2]
      }
    }
    NT.d(wT, {
      d: () => yT
    })
  },
  43338: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      f: () => dT
    });
    const dT = 130,
      yT = {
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
  42568: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      g: () => YT
    });
    var dT = NT(147);
    const yT = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let rT = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      xT = yT;
    new Map, new Map, new Map;

    function YT(TT) {
      var wT;
      return null !== (wT = (0, dT.b)(rT, TT)) && void 0 !== wT ? wT : null
    }

    function GT(TT) {
      var wT;
      return null !== (wT = (0, dT.b)(xT, TT)) && void 0 !== wT ? wT : null
    }
  },
  43335: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      g: () => VT,
      j: () => oT,
      l: () => mT
    });
    var dT = NT(147),
      yT = NT(3126),
      rT = NT(43338);
    const xT = {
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
      YT = ["hat", "head"];
    class GT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = TT, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.VR = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(TT) {
        var wT;
        const {
          feet: NT,
          heading: dT,
          tuning: yT
        } = TT, rT = Math.min(Math.max(TT.dt, 0), .1), {
          pose: xT,
          VR: YT,
          target: GT
        } = this;
        if (this.started && rT > 0) {
          const TT = Math.hypot(NT[0] - this.lastFeet[0], NT[1] - this.lastFeet[1], NT[2] - this.lastFeet[2]);
          this.speed += (TT / rT - this.speed) * Math.min(rT / .15, 1)
        }
        this.lastFeet[0] = NT[0], this.lastFeet[1] = NT[1], this.lastFeet[2] = NT[2];
        const VT = this.speed > .3;
        this.stillS = VT ? 0 : this.stillS + rT;
        const hT = this.stillS >= .6 && !this.tricking(yT) ? "perched" : "flying";
        "flying" === hT && "perched" === xT.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += rT, this.stepTrick(yT, "flying" === hT && VT && this.sinceTakeOffS >= .4, rT), xT.mode = hT, xT.moving = VT;
        const WT = Math.sin(dT),
          BT = Math.cos(dT);
        "perched" === hT ? (mT(GT, NT, yT.perchOffset, WT, BT), GT[1] += TT.headTopY - NT[1]) : (mT(GT, NT, yT.followOffset, WT, BT), GT[1] += oT(yT, TT.timeS));
        const {
          pos: FT
        } = xT, RT = Math.hypot(GT[0] - FT[0], GT[1] - FT[1], GT[2] - FT[2]);
        if (!this.started || RT > 8 || "perched" === hT && (this.perchLocked || RT < .05)) this.perchLocked = this.started && "perched" === hT, FT[0] = GT[0], FT[1] = GT[1], FT[2] = GT[2], YT[0] = YT[1] = YT[2] = 0;
        else {
          const TT = yT.followStiffness;
          for (let wT = 0; wT < 3; wT++) YT[wT] += (TT * TT * (GT[wT] - FT[wT]) - 2 * TT * YT[wT]) * rT, FT[wT] += YT[wT] * rT
        }
        const ST = dT + yT.yawOffset;
        var AT;
        return this.started ? xT.yaw += ((AT = ST - xT.yaw) - 2 * Math.PI * Math.round(AT / (2 * Math.PI))) * Math.min(8 * rT, 1) : xT.yaw = ST, this.started = !0, xT.seated = "perched" === hT && this.perchLocked, xT.clip = null === (wT = yT.clips) || void 0 === wT ? void 0 : wT[this.ey(hT, yT)], xT
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(TT) {
        return void 0 !== TT.trick && this.trickS < TT.trick.lengthS
      }
      stepTrick(TT, wT, NT) {
        var dT;
        this.trickS += NT;
        const {
          trick: yT
        } = TT;
        yT && void 0 !== (null === (dT = TT.clips) || void 0 === dT ? void 0 : dT.trick) && wT && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(yT)), this.untilTrickS -= NT, this.untilTrickS <= 0 && !this.tricking(TT) && (this.trickS = 0, this.untilTrickS = this.trickGap(yT)))
      }
      trickGap(TT) {
        let {
          minGapS: wT,
          maxGapS: NT
        } = TT;
        return wT + (NT - wT) * this.random()
      }
      ey(TT, wT) {
        return "perched" === TT ? this.perchLocked ? "perch" : "land" : this.tricking(wT) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function oT(TT, wT) {
      return TT.bobAmplitude * Math.sin(2 * Math.PI * TT.bobHz * wT)
    }

    function VT(TT, wT) {
      let NT = rT.f;
      for (const rT of YT) {
        const YT = TT[rT];
        if (void 0 === YT) continue;
        const GT = (0, dT.b)(xT[rT], YT);
        void 0 !== GT && GT > NT && !hT((0, dT.b)(yT.e[rT], YT), wT) && (NT = GT)
      }
      return (NT - rT.f) / 64
    }

    function hT(TT, wT) {
      var NT;
      const dT = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.attachments) && void 0 !== NT ? NT : [];
      return dT.length > 0 && dT.every((TT => {
        var NT, dT;
        return null !== (NT = null === (dT = TT.hideOnArmourPartsEquip) || void 0 === dT ? void 0 : dT.some(wT)) && void 0 !== NT && NT
      }))
    }

    function mT(TT, wT, NT, dT, yT) {
      const [rT, xT, YT] = NT;
      TT[0] = wT[0] + rT * yT + YT * dT, TT[1] = wT[1] + xT, TT[2] = wT[2] - rT * dT + YT * yT
    }
  },
  7303: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      i: () => hT
    });
    var dT = NT(7311),
      yT = NT(26);
    const rT = .25,
      xT = .85,
      YT = .02,
      GT = .01;

    function oT(TT, wT, NT, dT, yT, rT, YT) {
      const {
        waveform: GT,
        pitchHz: oT,
        attackMs: VT,
        releaseMs: hT,
        lowpassHz: mT
      } = NT, WT = yT + dT.durationMs / 1e3, BT = oT * 2 ** (dT.semitones / 12), FT = TT.createOscillator();
      FT.type = GT, FT.frequency.setValueAtTime(BT, yT), FT.frequency.exponentialRampToValueAtTime(BT * 2 ** (dT.glideSemitones / 12), WT);
      const RT = yT + Math.min(VT, dT.durationMs) / 1e3,
        ST = TT.createGain();
      ST.gain.setValueAtTime(0, yT), ST.gain.linearRampToValueAtTime(rT, RT), ST.gain.linearRampToValueAtTime(rT * xT, Math.max(RT, WT - hT / 1e3)), ST.gain.linearRampToValueAtTime(0, WT);
      const AT = [FT];
      if (null !== mT) {
        const wT = TT.createBiquadFilter();
        wT.type = "lowpass", wT.frequency.value = mT, AT.push(wT)
      }
      AT.push(ST, wT);
      for (let xT = 1; xT < AT.length; xT++) AT[xT - 1].connect(AT[xT]);
      return FT.onended = () => {
        for (const TT of AT.slice(0, -1)) TT.disconnect();
        YT()
      }, FT.start(yT), FT.stop(WT), FT
    }

    function VT(TT, wT, NT, dT, yT, xT) {
      if (0 === dT.length) return xT(), () => {};
      const VT = rT * NT.volume * yT,
        hT = TT.createGain();
      hT.connect(wT);
      const mT = TT.currentTime + YT,
        WT = new Set;
      for (const rT of dT) {
        const wT = oT(TT, hT, NT, rT, mT + rT.atMs / 1e3, VT * rT.level, (() => {
          WT.delete(wT), 0 === WT.size && (hT.disconnect(), xT())
        }));
        WT.add(wT)
      }
      return () => {
        const wT = TT.currentTime;
        hT.gain.setTargetAtTime(0, wT, GT);
        for (const TT of WT) try {
          TT.stop(wT + 5 * GT)
        } catch {}
      }
    }

    function hT(TT, wT) {
      var NT;
      const rT = dT.Howler.ctx,
        xT = dT.Howler.masterGain;
      if (!rT || !xT || !yT.b.get("soundOnFromAd")) return () => {};
      const YT = dT.Howler;
      return null === (NT = YT._autoResume) || void 0 === NT || NT.call(YT), VT(rT, xT, TT, wT, yT.b.get("soundVolume"), (() => {
        var TT;
        null === (TT = YT._autoSuspend) || void 0 === TT || TT.call(YT)
      }))
    }
  },
  64080: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      closeClientGame: () => lw,
      createDefaultClientPlugins: () => Uw
    });
    var dT = NT(433);

    function yT() {
      let TT;
      return {
        onCreate(wT) {
          TT = wT
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(wT, NT, yT, rT, xT, YT) {
          var GT, oT;
          if ("Iron Chest" !== TT.getMetaInfo(xT).rootName) return;
          if (!TT.hasEffect(wT, "Thief")) return;
          const VT = TT.getBlockData(NT, yT, rT);
          return TT.getPlayerDbId(wT) !== (null === VT || void 0 === VT || null === (GT = VT.persisted) || void 0 === GT || null === (oT = GT.shared) || void 0 === oT ? void 0 : oT.ownerDbId) ? (TT.sendMessage(wT, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: dT.y.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var rT = NT(3777),
      xT = NT(757);
    const YT = 8.4,
      GT = 1e-4,
      oT = .15,
      VT = .04,
      hT = [.12, .04, .12],
      mT = 26,
      WT = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: GT,
        maxLifeTime: GT,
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
        blendMode: rT.g.Standard
      },
      BT = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: mT,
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
        blendMode: rT.g.Standard
      },
      FT = [0, 0, 0],
      RT = [0, 0, 0];

    function ST(TT) {
      const wT = new Map;
      let NT = null;

      function dT(TT) {
        var wT, NT;
        null === (wT = TT.bubbles) || void 0 === wT || wT.stop(), null === (NT = TT.fish) || void 0 === NT || NT.stop()
      }

      function yT(NT) {
        if (!NT.readDrawnPosition(TT, RT)) {
          for (const TT of wT.values()) {
            var dT;
            null === (dT = TT.bubbles) || void 0 === dT || dT.setEmitRate(0)
          }
          return
        }
        const yT = performance.now();
        for (const [TT, xT] of wT) {
          var rT;
          if (null === (rT = xT.bubbles) || void 0 === rT || rT.setEmitRate(0), !NT.readDrawnPosition(TT, FT)) continue;
          if (!((FT[0] - RT[0]) ** 2 + (FT[1] - RT[1]) ** 2 + (FT[2] - RT[2]) ** 2 < 900)) continue;
          const wT = Math.max(0, xT.biteAt - yT),
            dT = xT.approachDurationMs > 0 ? Math.min(1, 1 - wT / xT.approachDurationMs) : 1,
            GT = (xT.approachDurationMs - wT) / 1e3,
            ST = xT.phase + .25 * Math.sin(1.7 * GT + xT.phase),
            AT = Math.min(xT.approachDurationMs / 3e3 * 2.8, YT) * (1 - dT) * (1 + .15 * Math.sin(2.1 * GT + xT.phase)),
            DT = Math.min(1, 4 * (1 - dT)),
            MT = (.45 * Math.sin(4.1 * GT + xT.phase) + .18 * Math.sin(9.7 * GT + 2 * xT.phase)) * DT,
            uT = FT[0] + Math.cos(ST) * AT - Math.sin(ST) * MT,
            fT = Math.ceil(xT.surfaceY),
            kT = FT[2] + Math.sin(ST) * AT + Math.cos(ST) * MT,
            {
              fishAt: XT,
              bubblesAt: UT
            } = xT;
          XT[0] = UT[0] = uT, XT[1] = fT + oT, UT[1] = fT + VT, XT[2] = UT[2] = kT, xT.fish ??= NT.createParticles(WT, {
            pos: XT
          }), xT.fish.moveTo(XT), xT.fish.emit(1), xT.bubbles ??= NT.createParticles(BT, {
            pos: UT,
            half: hT
          }), xT.bubbles.moveTo(UT), xT.bubbles.setEmitRate(mT + 32 * (.5 + .5 * Math.sin(9 * GT + xT.phase)) ** 4 + 13 * dT)
        }
      }
      return {
        onCreate(TT) {
          NT = TT
        },
        onAfterRender() {
          NT && yT(NT)
        },
        onClose() {
          for (const TT of wT.values()) dT(TT);
          wT.clear(), NT = null
        },
        onReceivedMessageFromServer(TT, NT) {
          if (TT !== xT.z) return;
          const {
            hookId: yT,
            waiting: rT
          } = NT;
          if (rT) wT.has(yT) || wT.set(yT, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + rT.remainingMs,
            approachDurationMs: rT.durationMs,
            surfaceY: rT.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const TT = wT.get(yT);
            TT && dT(TT), wT.delete(yT)
          }
        }
      }
    }
    var AT = NT(7303),
      DT = NT(7290);

    function MT(TT) {
      let wT, NT = null,
        dT = null;
      const yT = () => {
        var TT;
        null === (TT = dT) || void 0 === TT || TT(), dT = null
      };
      return {
        onCreate(dT) {
          wT = dT, NT = wT.getClientOption(TT, "dialogue")
        },
        onAfterRender() {
          if (!wT) return;
          const rT = wT.getClientOption(TT, "dialogue");
          if (rT === NT) return;
          if (NT = rT, yT(), !rT || !1 === rT.animateIn) return;
          const {
            plan: xT,
            synth: YT
          } = (0, DT.e)(rT);
          YT && (dT = (0, AT.i)(YT, xT.blips))
        },
        onClose: yT
      }
    }
    var uT = NT(64083);
    const fT = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      kT = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      XT = [0, 1, 2, 0, 2, 3];

    function UT(TT, wT, NT) {
      var dT;
      let [yT, rT, xT] = wT;
      if (TT.hasPackModel("Furnace")) return null;
      const YT = ((null !== (dT = TT.getMetaInfo(NT).rot) && void 0 !== dT ? dT : 1) - 1) * Math.PI / 2,
        GT = Math.PI + YT,
        oT = Math.cos(GT),
        VT = Math.sin(GT),
        hT = [];
      for (const [BT, FT] of fT) hT.push(BT * oT, FT, -BT * VT);
      const mT = {
          positions: hT,
          indices: XT,
          uvs: kT
        },
        WT = [yT + .5 + .51 * Math.sin(YT), rT + .375, xT + .5 + .51 * Math.cos(YT)];
      return TT.createGameMesh(mT, {
        kind: "furnaceFire"
      }, WT)
    }

    function lT(TT) {
      return Math.floor(TT / 200) % 3
    }

    function bT(TT, wT, NT) {
      TT.setGameMesh(wT, {
        uvOffset: [0, NT / 3]
      })
    }
    const gT = [.12, .025, .12],
      eT = [{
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
          blendMode: rT.g.Standard,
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
          blendMode: rT.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class LT {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(TT, wT) {
        const NT = TT.getBlockId(wT[0], wT[1], wT[2]);
        if ("Furnace" !== TT.getMetaInfo(NT).rootName) return;
        const dT = performance.now();
        let yT = this.smokes.find((TT => TT.pos[0] === wT[0] && TT.pos[1] === wT[1] && TT.pos[2] === wT[2] && TT.mV === NT));
        if (yT || (yT = {
            pos: [wT[0], wT[1], wT[2]],
            mV: NT,
            endMs: dT,
            lastBurstMs: -1 / 0,
            pending: new Array(eT.length).fill(0),
            fire: UT(TT, wT, NT)
          }, this.smokes.push(yT), null !== yT.fire && (bT(TT, yT.fire, lT(dT)), this.shownFireFrame = -1)), yT.endMs = dT + 6e3, this.smokes.length > 4) {
          const wT = this.smokes.reduce(((TT, wT) => wT.endMs < TT.endMs ? wT : TT));
          ET(TT, wT), this.smokes.splice(this.smokes.indexOf(wT), 1)
        }
        dT - yT.lastBurstMs >= 300 && (yT.lastBurstMs = dT, eT.forEach(((TT, wT) => {
          yT.pending[wT] += TT.style.count
        })))
      }
      onAfterRender(TT, wT) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const NT = performance.now();
        this.smokes = this.smokes.filter((wT => {
          const [dT, yT, rT] = wT.pos, xT = NT < wT.endMs && TT.getBlockId(dT, yT, rT) === wT.mV;
          return xT || ET(TT, wT), xT
        }));
        const dT = lT(NT);
        if (dT !== this.shownFireFrame) {
          this.shownFireFrame = dT;
          for (const wT of this.smokes) null !== wT.fire && bT(TT, wT.fire, dT)
        }
        if (!TT.particlesEnabled()) {
          for (const TT of this.smokes) TT.pending.fill(0);
          return
        }
        const yT = Math.min(wT, 250) / 1e3;
        for (const rT of this.smokes) {
          const [wT, dT, xT] = rT.pos;
          if (0 !== TT.getBlockId(wT, dT + 1, xT)) {
            rT.pending.fill(0);
            continue
          }
          const YT = (rT.endMs - NT) / 6e3,
            GT = this.centre;
          GT[0] = wT + .5, GT[1] = dT + 1.275, GT[2] = xT + .5, eT.forEach(((wT, NT) => {
            rT.pending[NT] += wT.perSecond * YT * yT;
            const dT = Math.floor(rT.pending[NT]);
            dT > 0 && this.emit(TT, NT, GT, dT) && (rT.pending[NT] -= dT)
          }))
        }
      }
      dispose(TT) {
        for (const NT of this.smokes) ET(TT, NT);
        this.smokes = [];
        for (const NT of null !== (wT = this.puffers) && void 0 !== wT ? wT : []) {
          var wT;
          NT.dispose()
        }
        this.puffers = null
      }
      emit(TT, wT, NT, dT) {
        return this.puffers ??= eT.map((TT => {
          let {
            style: wT,
            perSecond: NT
          } = TT;
          const dT = (wT.count / .3 + NT) * wT.life[1];
          return new uT.e(wT, Math.ceil(4 * dT), gT)
        })), this.puffers[wT].emit(TT, NT, this.renderFrame, dT)
      }
    }

    function ET(TT, wT) {
      null !== wT.fire && (TT.disposeGameMesh(wT.fire), wT.fire = null)
    }

    function iT() {
      let TT;
      const wT = new LT;
      return {
        onCreate(wT) {
          TT = wT
        },
        onReceivedMessageFromServer(NT, dT) {
          NT === xT.D && wT.start(TT, dT)
        },
        onAfterRender(NT) {
          wT.onAfterRender(TT, NT)
        },
        onClose() {
          wT.dispose(TT)
        }
      }
    }
    var cT = NT(884),
      KT = NT(42568),
      jT = NT(43335),
      PT = NT(43344);
    class qT {
      constructor(TT, wT, NT) {
        this.api = TT, this.wearer = wT, this.name = NT, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new jT.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new zT(TT, {
          local: !1
        })
      }
      update(TT) {
        var wT;
        const NT = (0, KT.g)(this.name);
        if (!NT) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === NT.model && this.madeFrom.scale === NT.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(NT.model, NT.scale), this.madeFrom = NT, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(TT.drawn && !TT.ownFirstPerson)) return this.trail.update(this.trailOf(NT), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const dT = this.motion.step({
          dt: TT.dt,
          feet: TT.feet,
          heading: TT.heading,
          headTopY: TT.headTopY + this.rise,
          tuning: NT,
          timeS: TT.timeS
        });
        this.model.setPose(dT.pos, dT.yaw + Math.PI), this.model.setClip(null !== (wT = dT.clip) && void 0 !== wT ? wT : null);
        const yT = dT.seated ? NT : null;
        yT !== this.perchedWith && (this.perchedWith = yT, this.setPerch()), this.setShown(!0), this.raiseNametag(NT.nametagRaise + this.rise), this.trail.update(this.trailOf(NT), "flying" === dT.mode && dT.moving ? dT.pos : null, dT.yaw)
      }
      allowTrail(TT) {
        this.trailAllowed = TT
      }
      wearOver(TT) {
        TT !== this.rise && (this.rise = TT, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(TT) {
        var wT;
        return this.trailAllowed && null !== (wT = TT.trail) && void 0 !== wT ? wT : null
      }
      raiseNametag(TT) {
        TT !== this.raised && (this.raised = TT, this.api.setNametagOffset(this.wearer, TT))
      }
      freeModel() {
        var TT;
        null === (TT = this.model) || void 0 === TT || TT.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var TT;
        const wT = this.perchedWith;
        var NT;
        if (!wT) return void(null === (NT = this.model) || void 0 === NT || NT.setPerch(null));
        const [dT, yT, rT] = wT.perchOffset;
        null === (TT = this.model) || void 0 === TT || TT.setPerch({
          Xy: this.wearer,
          offset: [dT, yT + this.rise, rT],
          yaw: wT.yawOffset
        })
      }
      setShown(TT) {
        this.model && TT !== this.shown && (this.shown = TT, this.model.setVisible(TT))
      }
    }
    class zT {
      constructor(TT, wT) {
        this.api = TT, this.opts = wT, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== wT;
        if (TT !== this.madeFrom && this.stop(), !TT) return;
        const yT = dT && null !== wT;
        if (wT) {
          const {
            centre: dT
          } = this;
          if ((0, jT.l)(dT, wT, TT.offset, Math.sin(NT), Math.cos(NT)), this.particles) this.particles.moveTo(dT, this.half);
          else if (yT) {
            const wT = (0, PT.d)(TT);
            this.half = wT.half, this.particles = this.api.createParticles({
              ...wT.opts,
              isLocal: this.opts.local
            }, {
              pos: dT,
              half: wT.half
            }), this.madeFrom = TT, this.emitting = !0
          }
        }
        this.particles && yT !== this.emitting && (this.emitting = yT, this.particles.setEmitRate(yT ? TT.particles.emitRate : 0))
      }
      stop() {
        var TT;
        null === (TT = this.particles) || void 0 === TT || TT.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class sT {
      constructor(TT, wT) {
        this.name = wT, this.particles = void 0, this.particles = new zT(TT, {
          local: !0
        })
      }
      update(TT) {
        const wT = (0, KT.e)(this.name),
          NT = null !== wT && (TT.ownFirstPerson ? wT.ownInFirstPerson : TT.drawn);
        this.particles.update(wT, TT.placed ? TT.feet : null, TT.heading, NT)
      }
      stop() {
        this.particles.stop()
      }
    }
    const aT = .25,
      pT = 48,
      nT = 4,
      vT = 24,
      JT = 12,
      OT = 12,
      CT = .6,
      ZT = 1 / cT.e.playerEyeToHeightRatio;

    function IT(TT, wT, NT) {
      const dT = TT.filter((TT => TT[wT] <= pT));
      return dT.sort(((TT, NT) => TT[wT] - NT[wT])), new Set(dT.slice(0, NT).map((TT => TT.id)))
    }

    function tT() {
      let TT;
      const wT = new Map;
      let NT = 0,
        dT = 0;
      const yT = [0, 0, 0],
        rT = {
          feet: yT,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function xT(TT) {
        var wT, NT;
        null === (wT = TT.pet) || void 0 === wT || wT.dispose(), null === (NT = TT.aura) || void 0 === NT || NT.stop()
      }

      function YT(wT, NT) {
        var dT, xT;
        const {
          id: YT
        } = wT, GT = TT.readDrawnPosition(YT, yT) ? TT.getDrawnHeading(YT) : null, oT = null === GT ? null : TT.getDrawnEyeHeight(YT);
        if (rT.placed = null !== GT && null !== oT, null === GT || null === oT) rT.drawn = !1, rT.ownFirstPerson = !1;
        else {
          const wT = NT.cameraPosition;
          rT.heading = GT, rT.headTopY = yT[1] + oT * ZT, rT.drawn = TT.isAlive(YT) && TT.isEntityDrawn(YT), rT.ownFirstPerson = TT.isLocalPlayer(YT) && TT.isAlive(YT) && Math.hypot(wT[0] - yT[0], wT[1] - yT[1] - oT, wT[2] - yT[2]) < CT
        }
        null === (dT = wT.pet) || void 0 === dT || dT.update(rT), null === (xT = wT.aura) || void 0 === xT || xT.update(rT)
      }
      return {
        onCreate(wT) {
          TT = wT
        },
        onAfterRender(GT, oT) {
          const VT = GT / 1e3;
          dT += VT, NT -= VT, NT <= 0 && (NT = aT, function(NT) {
            const dT = [];
            for (const xT of TT.getPlayerIds()) {
              const rT = TT.getPlayerCosmetics(xT);
              if (!rT) continue;
              const YT = void 0 !== rT.pet && (0, KT.g)(rT.pet) ? rT.pet : null,
                GT = void 0 !== rT.aura && (0, KT.e)(rT.aura) ? rT.aura : null;
              if (null === YT && null === GT || !TT.readDrawnPosition(xT, yT)) continue;
              const oT = Math.hypot(yT[0] - NT[0], yT[1] - NT[1], yT[2] - NT[2]),
                VT = wT.get(xT);
              dT.push({
                id: xT,
                pet: YT,
                aura: GT,
                rise: null === YT ? 0 : (0, jT.g)(rT, (wT => TT.isArmourPartWorn(xT, wT))),
                petDist: null === YT ? 1 / 0 : oT - (null !== VT && void 0 !== VT && VT.pet ? nT : 0),
                auraDist: null === GT ? 1 / 0 : oT - (null !== VT && void 0 !== VT && VT.aura ? nT : 0)
              })
            }
            const rT = IT(dT, "petDist", vT),
              YT = TT.particlesEnabled(),
              GT = YT ? IT(dT, "auraDist", JT) : new Set,
              oT = YT ? IT(dT.filter((TT => {
                var wT;
                return null !== TT.pet && rT.has(TT.id) && void 0 !== (null === (wT = (0, KT.g)(TT.pet)) || void 0 === wT ? void 0 : wT.trail)
              })), "petDist", OT) : new Set,
              VT = new Set;
            for (const {
                id: yT,
                pet: xT,
                aura: DT,
                rise: MT
              }
              of dT) {
              var hT, mT, WT, BT, FT;
              const NT = null !== (hT = wT.get(yT)) && void 0 !== hT ? hT : {
                  id: yT,
                  pet: null,
                  aura: null
                },
                dT = rT.has(yT) ? xT : null,
                YT = GT.has(yT) ? DT : null;
              var RT, ST, AT;
              (null === (mT = NT.pet) || void 0 === mT ? void 0 : mT.name) !== dT ? (null === (RT = NT.pet) || void 0 === RT || RT.dispose(), NT.pet = null === dT ? null : new qT(TT, yT, dT)) : null === (ST = NT.pet) || void 0 === ST || ST.refreshNametag(), null === (WT = NT.pet) || void 0 === WT || WT.wearOver(MT), null === (BT = NT.pet) || void 0 === BT || BT.allowTrail(oT.has(yT)), (null === (FT = NT.aura) || void 0 === FT ? void 0 : FT.name) !== YT && (null === (AT = NT.aura) || void 0 === AT || AT.stop(), NT.aura = null === YT ? null : new sT(TT, YT)), (NT.pet || NT.aura) && (wT.set(yT, NT), VT.add(yT))
            }
            for (const [TT, yT] of wT) VT.has(TT) || (xT(yT), wT.delete(TT))
          }(oT.cameraPosition)), rT.dt = VT, rT.timeS = dT;
          for (const TT of wT.values()) YT(TT, oT)
        },
        onClose() {
          for (const TT of wT.values()) xT(TT);
          wT.clear()
        }
      }
    }
    var QT = NT(11413);
    const HT = "skyblockLoot",
      Tw = "autoPickupClick";
    var ww = NT(2111);

    function Nw(TT, wT) {
      return [{
        timeFraction: 0,
        minColor: [255 * TT[0], 255 * TT[1], 255 * TT[2], 1],
        maxColor: [255 * wT[0], 255 * wT[1], 255 * wT[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const dw = [0, 0, 0],
      yw = {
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
        dir1: dw,
        dir2: dw,
        blendMode: rT.g.OneOne
      },
      rw = {
        ...yw,
        colorGradients: Nw([1, .88, .38], [1, .65, .15])
      },
      xw = {
        ...yw,
        colorGradients: Nw([.55, .95, 1], [.9, 1, 1])
      },
      Yw = [.5, .5, .5],
      Gw = {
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
        colorGradients: Nw([1, .12, .12], [1, .35, .2]),
        blendMode: rT.g.OneOne
      };
    class ow {
      constructor() {
        this.drops = new Map
      }
      Qh(TT, wT) {
        if ("overflowFlash" === wT.kind) {
          const [NT, dT, yT] = wT.position, rT = TT.createParticles(Gw, {
            pos: [NT, dT, yT],
            half: Yw
          });
          return rT.emit(18), void rT.stop()
        }
        this.drops.has(wT.itemId) || this.drops.set(wT.itemId, {
          owner: wT.owner,
          cosmetic: wT.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      wm(TT) {
        if (0 === this.drops.size) return;
        const wT = performance.now(),
          NT = TT.getCameraPosition();
        let dT = 0;
        for (const rT of this.drops.values()) null !== rT.particles && dT++;
        for (const [rT, xT] of this.drops) {
          const YT = TT.getPositionView(rT);
          if (null === YT) {
            var yT;
            if (xT.seen || wT - xT.markedAt > 5e3) null !== xT.particles && dT--, null === (yT = xT.particles) || void 0 === yT || yT.stop(), this.drops.delete(rT);
            continue
          }
          xT.cosmetic || !TT.isLocalPlayer(xT.owner) || xT.pickupDelayCleared || (TT.clearPickupDelay(rT), xT.pickupDelayCleared = !0);
          const GT = xT.lastPosition,
            oT = xT.seen && (YT[0] - GT[0]) ** 2 + (YT[1] - GT[1]) ** 2 + (YT[2] - GT[2]) ** 2 > 4e-4,
            VT = (YT[0] - NT[0]) ** 2 + (YT[1] - NT[1]) ** 2 + (YT[2] - NT[2]) ** 2 < 2025;
          xT.seen = !0, GT[0] = YT[0], GT[1] = YT[1], GT[2] = YT[2], oT && (xT.lastMovingAt = wT), null !== xT.particles && (!VT || wT - xT.lastMovingAt > 500) && (xT.particles.stop(), xT.particles = null, dT--), oT && VT && null === xT.particles && dT < 32 && (xT.particles = TT.createParticles(xT.cosmetic ? xw : rw, {
            pos: YT
          }), dT++), null !== xT.particles && (xT.particles.moveTo(YT), xT.particles.setEmitRate(oT ? 12 : 0)), !oT && null === xT.particles && wT - Math.max(xT.lastMovingAt, xT.markedAt) > 2e3 && this.drops.delete(rT)
        }
      }
      dispose() {
        for (const wT of this.drops.values()) {
          var TT;
          null === (TT = wT.particles) || void 0 === TT || TT.stop()
        }
        this.drops.clear()
      }
    }
    const Vw = new Set;

    function hw() {
      let TT;
      const wT = new ow;
      return {
        onCreate(wT) {
          TT = wT
        },
        onReceivedMessageFromServer(NT, dT) {
          if (NT === HT) wT.Qh(TT, dT);
          else if (NT === Tw) {
            const TT = dT,
              wT = `${TT.id}|${TT.value}`;
            Vw.has(wT) || (Vw.add(wT), (0, ww.f)({
              id: TT.id,
              value: TT.value
            }))
          }
        },
        wm() {
          wT.wm(TT)
        },
        onClose() {
          wT.dispose()
        }
      }
    }
    var mw = NT(64092),
      Ww = NT(40702);
    const Bw = "worldBuilderSelection";
    var Fw = NT(43190),
      Rw = NT(64100);
    const Sw = .06,
      Aw = .02,
      Dw = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Mw = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      uw = (Fw.m + Aw) / Fw.m,
      fw = (0, Fw.e)().map((TT => {
        let [wT, NT, dT, yT, rT, xT] = TT;
        return [wT * uw, NT * uw, dT * uw, yT * uw, rT * uw, xT * uw]
      })),
      kw = [{
        rgb: [1, .45, .35],
        alpha: Fw.n
      }, {
        rgb: [.35, .65, 1],
        alpha: Fw.n
      }];

    function Xw() {
      let TT, wT = [];
      const NT = [null, null];

      function yT(wT, dT) {
        const yT = NT[wT];
        null !== yT ? TT.setGameMesh(yT, dT ? {
          anchor: dT,
          visible: !0
        } : {
          visible: !1
        }) : dT && (NT[wT] = (0, Rw.r)(TT, fw, kw[wT], dT))
      }
      return {
        onCreate(wT) {
          TT = wT
        },
        onReceivedMessageFromServer(NT, rT) {
          NT === Bw && function(NT) {
            let [rT, xT] = NT;
            for (const dT of wT) TT.disposeGameMesh(dT);
            if (wT = [], rT && xT) {
              const {
                low: NT,
                high: yT
              } = (0, dT.cc)(rT, xT), YT = [yT[0] + 1, yT[1] + 1, yT[2] + 1], GT = [(NT[0] + YT[0]) / 2, (NT[1] + YT[1]) / 2, (NT[2] + YT[2]) / 2], oT = [YT[0] - NT[0] + 2 * Aw, YT[1] - NT[1] + 2 * Aw, YT[2] - NT[2] + 2 * Aw];
              wT = [(0, Rw.n)(TT, [
                [GT, oT]
              ], Mw), (0, Rw.n)(TT, (0, Rw.t)(NT, YT, Sw), Dw)]
            }
            yT(0, rT), yT(1, (0, Ww.e)(rT, xT) ? null : xT)
          }(rT)
        }
      }
    }

    function Uw(TT, wT, NT, dT) {
      return {
        cosmeticCompanions: tT(),
        dialogue: MT(dT.localPlayerId),
        fishing: ST(dT.localPlayerId),
        furnaceSmoke: iT(),
        ironChest: yT(),
        lavaParticles: (0, mw.d)(dT.localPlayerId),
        localBlockBroken: (0, QT.e)(),
        magnetLoot: hw(),
        worldBuilderSelection: Xw()
      }
    }

    function lw(TT, wT) {
      for (const yT of [TT, ...null !== wT && void 0 !== wT ? wT : []]) try {
        var NT;
        null === yT || void 0 === yT || null === (NT = yT.onClose) || void 0 === NT || NT.call(yT)
      } catch (dT) {
        console.error("Error in client onClose callback", dT)
      }
    }
  },
  64100: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      g: () => xT,
      i: () => YT,
      j: () => oT,
      n: () => hT,
      r: () => mT,
      t: () => VT
    });
    const dT = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      yT = [0, 1, 2, 0, 2, 3],
      rT = [4, 5];

    function xT(TT, wT, NT, dT, yT) {
      for (let xT = 0; xT < 6; xT++) rT.includes(xT) === yT && WT(TT, wT, NT, dT, xT)
    }

    function YT(TT, wT, NT, dT) {
      for (let yT = 0; yT < 6; yT++) WT(TT, wT, NT, dT, yT)
    }

    function GT(TT, wT, NT, dT, yT) {
      for (let rT = 0; rT < 3; rT++) {
        const [xT, GT] = [(rT + 1) % 3, (rT + 2) % 3];
        for (const oT of [-1, 1])
          for (const VT of [-1, 1]) {
            const hT = [NT[0], NT[1], NT[2]];
            hT[xT] += oT * dT[xT] / 2, hT[GT] += VT * dT[GT] / 2;
            const mT = [yT, yT, yT];
            mT[rT] = dT[rT] + yT, YT(TT, wT, hT, mT)
          }
      }
    }

    function oT(TT, wT, NT, rT, xT) {
      for (let YT = 0; YT < 6; YT++)
        for (const GT of [0, 1]) {
          const [oT, VT, hT] = [GT + 2, GT + 1, (GT + 3) % 4], mT = TT.length / 3;
          for (const [wT, yT] of [
              [GT, VT],
              [oT, VT],
              [oT, hT],
              [GT, hT]
            ])
            for (let GT = 0; GT < 3; GT++) {
              const oT = dT[3 * (4 * YT + wT) + GT],
                VT = dT[3 * (4 * YT + yT) + GT];
              TT.push((oT + (VT - oT) * xT) * rT / 2 + NT[GT])
            }
          for (const TT of yT) wT.push(mT + TT)
        }
    }

    function VT(TT, wT, NT) {
      const dT = [wT[0] - TT[0], wT[1] - TT[1], wT[2] - TT[2]],
        yT = [(TT[0] + wT[0]) / 2, (TT[1] + wT[1]) / 2, (TT[2] + wT[2]) / 2],
        rT = [];
      for (let xT = 0; xT < 3; xT++) {
        const YT = (xT + 1) % 3,
          GT = (xT + 2) % 3;
        for (const oT of [TT[YT], wT[YT]])
          for (const VT of [TT[GT], wT[GT]]) {
            const TT = [0, 0, 0],
              wT = [NT, NT, NT];
            TT[xT] = yT[xT], wT[xT] = dT[xT] + NT, TT[YT] = oT, TT[GT] = VT, rT.push([TT, wT])
          }
      }
      return rT
    }

    function hT(TT, wT, NT) {
      const dT = wT[0][0],
        yT = [],
        rT = [];
      for (const [xT, GT] of wT) YT(yT, rT, [xT[0] - dT[0], xT[1] - dT[1], xT[2] - dT[2]], GT);
      return TT.createGameMesh({
        positions: yT,
        indices: rT
      }, NT, dT)
    }

    function mT(TT, wT, NT, dT) {
      const yT = [],
        rT = [];
      for (const [xT, GT, oT, VT, hT, mT] of wT) YT(yT, rT, [VT + .5, hT + .5, mT + .5], [xT, GT, oT]);
      return TT.createGameMesh({
        positions: yT,
        indices: rT
      }, NT, dT)
    }

    function WT(TT, wT, NT, rT, xT) {
      let [YT, GT, oT] = NT, [VT, hT, mT] = rT;
      const WT = TT.length / 3;
      for (let yT = 4 * xT; yT < 4 * xT + 4; yT++) TT.push(dT[3 * yT] * VT / 2 + YT, dT[3 * yT + 1] * hT / 2 + GT, dT[3 * yT + 2] * mT / 2 + oT);
      for (const dT of yT) wT.push(WT + dT)
    }
  },
  11413: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    var dT = NT(32);
    const yT = "localBlockBroken";

    function rT() {
      return {
        onPlayerChangeBlock(TT, wT, NT, rT, xT, YT) {
          "Air" === YT && dT.h.Xh(yT)
        }
      }
    }
  },
  40702: (TT, wT, NT) => {
    function dT(TT, wT) {
      return null === TT || null === wT ? TT === wT : TT[0] === wT[0] && TT[1] === wT[1] && TT[2] === wT[2]
    }

    function yT(TT) {
      return [TT[0] + .5, TT[1] + .5, TT[2] + .5]
    }
    NT.d(wT, {
      c: () => yT,
      e: () => dT
    })
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);