export const id = 37;
export const ids = [37];
export const modules = {
  43270: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => nr,
      g: () => mr,
      h: () => gr,
      j: () => xr,
      m: () => Zr,
      p: () => dr,
      r: () => Rr
    });
    const mr = 1.001,
      xr = .501,
      Vr = .025,
      Zr = .75,
      dr = .375,
      Rr = 1 - (1 - Zr) / (1 - dr);
    const gr = .08,
      Xr = 4;

    function nr() {
      const rr = xr,
        Wr = Vr,
        or = rr - Wr / 2,
        mr = (2 * rr - 2 * Wr) / (2 * Xr - 1),
        Zr = [];
      for (const xr of [-or, or])
        for (const Vr of [-or, or])
          for (let or = 0; or < Xr; or++) {
            const dr = -rr + Wr + mr * (2 * or + .5);
            Zr.push([mr, Wr, Wr, dr, xr, Vr]), Zr.push([Wr, mr, Wr, xr, dr, Vr]), Zr.push([Wr, Wr, mr, xr, Vr, dr])
          }
      for (const xr of [-or, or])
        for (const rr of [-or, or])
          for (const mr of [-or, or]) Zr.push([Wr, Wr, Wr, xr, rr, mr]);
      return Zr
    }
  },
  43450: (rr, Wr, or) => {
    function mr(rr) {
      return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
    }

    function xr(rr) {
      const Wr = rr.particles;
      return {
        opts: {
          texture: Wr.texture,
          capacity: Wr.capacity,
          minLifeTime: Wr.minLifeTime,
          maxLifeTime: Wr.maxLifeTime,
          minSize: Wr.minSize,
          maxSize: Wr.maxSize,
          minEmitPower: Wr.minEmitPower,
          maxEmitPower: Wr.maxEmitPower,
          emitRate: Wr.emitRate,
          gravity: mr(Wr.gravity),
          dir1: mr(Wr.dir1),
          dir2: mr(Wr.dir2),
          colorGradients: Wr.colorGradients,
          blendMode: Wr.blendMode
        },
        half: [Wr.width / 2, Wr.height / 2, Wr.depth / 2]
      }
    }
    or.d(Wr, {
      c: () => xr
    })
  },
  43442: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      e: () => mr
    });
    const mr = 130,
      xr = {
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
  42612: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      g: () => dr
    });
    var mr = or(128);
    const xr = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Vr = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Zr = xr;
    new Map, new Map, new Map;

    function dr(rr) {
      var Wr;
      return null !== (Wr = (0, mr.d)(Vr, rr)) && void 0 !== Wr ? Wr : null
    }

    function Rr(rr) {
      var Wr;
      return null !== (Wr = (0, mr.d)(Zr, rr)) && void 0 !== Wr ? Wr : null
    }
  },
  43437: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      h: () => Xr,
      k: () => gr,
      l: () => Sr
    });
    var mr = or(128),
      xr = or(2950),
      Vr = or(43442);
    const Zr = {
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
      dr = ["hat", "head"];
    class Rr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = rr, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.nU = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(rr) {
        var Wr;
        const {
          feet: or,
          heading: mr,
          tuning: xr
        } = rr, Vr = Math.min(Math.max(rr.dt, 0), .1), {
          pose: Zr,
          nU: dr,
          target: Rr
        } = this;
        if (this.started && Vr > 0) {
          const rr = Math.hypot(or[0] - this.lastFeet[0], or[1] - this.lastFeet[1], or[2] - this.lastFeet[2]);
          this.speed += (rr / Vr - this.speed) * Math.min(Vr / .15, 1)
        }
        this.lastFeet[0] = or[0], this.lastFeet[1] = or[1], this.lastFeet[2] = or[2];
        const Xr = this.speed > .3;
        this.stillS = Xr ? 0 : this.stillS + Vr;
        const nr = this.stillS >= .6 && !this.tricking(xr) ? "perched" : "flying";
        "flying" === nr && "perched" === Zr.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Vr, this.stepTrick(xr, "flying" === nr && Xr && this.sinceTakeOffS >= .4, Vr), Zr.mode = nr, Zr.moving = Xr;
        const Er = Math.sin(mr),
          Br = Math.cos(mr);
        "perched" === nr ? (Sr(Rr, or, xr.perchOffset, Er, Br), Rr[1] += rr.headTopY - or[1]) : (Sr(Rr, or, xr.followOffset, Er, Br), Rr[1] += gr(xr, rr.timeS));
        const {
          pos: Nr
        } = Zr, Ur = Math.hypot(Rr[0] - Nr[0], Rr[1] - Nr[1], Rr[2] - Nr[2]);
        if (!this.started || Ur > 8 || "perched" === nr && (this.perchLocked || Ur < .05)) this.perchLocked = this.started && "perched" === nr, Nr[0] = Rr[0], Nr[1] = Rr[1], Nr[2] = Rr[2], dr[0] = dr[1] = dr[2] = 0;
        else {
          const rr = xr.followStiffness;
          for (let Wr = 0; Wr < 3; Wr++) dr[Wr] += (rr * rr * (Rr[Wr] - Nr[Wr]) - 2 * rr * dr[Wr]) * Vr, Nr[Wr] += dr[Wr] * Vr
        }
        const zr = mr + xr.yawOffset;
        var Dr;
        return this.started ? Zr.yaw += ((Dr = zr - Zr.yaw) - 2 * Math.PI * Math.round(Dr / (2 * Math.PI))) * Math.min(8 * Vr, 1) : Zr.yaw = zr, this.started = !0, Zr.seated = "perched" === nr && this.perchLocked, Zr.clip = null === (Wr = xr.clips) || void 0 === Wr ? void 0 : Wr[this.VZ(nr, xr)], Zr
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(rr) {
        return void 0 !== rr.trick && this.trickS < rr.trick.lengthS
      }
      stepTrick(rr, Wr, or) {
        var mr;
        this.trickS += or;
        const {
          trick: xr
        } = rr;
        xr && void 0 !== (null === (mr = rr.clips) || void 0 === mr ? void 0 : mr.trick) && Wr && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(xr)), this.untilTrickS -= or, this.untilTrickS <= 0 && !this.tricking(rr) && (this.trickS = 0, this.untilTrickS = this.trickGap(xr)))
      }
      trickGap(rr) {
        let {
          minGapS: Wr,
          maxGapS: or
        } = rr;
        return Wr + (or - Wr) * this.random()
      }
      VZ(rr, Wr) {
        return "perched" === rr ? this.perchLocked ? "perch" : "land" : this.tricking(Wr) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function gr(rr, Wr) {
      return rr.bobAmplitude * Math.sin(2 * Math.PI * rr.bobHz * Wr)
    }

    function Xr(rr, Wr) {
      let or = Vr.e;
      for (const Vr of dr) {
        const dr = rr[Vr];
        if (void 0 === dr) continue;
        const Rr = (0, mr.d)(Zr[Vr], dr);
        void 0 !== Rr && Rr > or && !nr((0, mr.d)(xr.g[Vr], dr), Wr) && (or = Rr)
      }
      return (or - Vr.e) / 64
    }

    function nr(rr, Wr) {
      var or;
      const mr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== or ? or : [];
      return mr.length > 0 && mr.every((rr => {
        var or, mr;
        return null !== (or = null === (mr = rr.hideOnArmourPartsEquip) || void 0 === mr ? void 0 : mr.some(Wr)) && void 0 !== or && or
      }))
    }

    function Sr(rr, Wr, or, mr, xr) {
      const [Vr, Zr, dr] = or;
      rr[0] = Wr[0] + Vr * xr + dr * mr, rr[1] = Wr[1] + Zr, rr[2] = Wr[2] - Vr * mr + dr * xr
    }
  },
  7063: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Xr,
      h: () => nr
    });
    var mr = or(7071),
      xr = or(20);
    const Vr = .25,
      Zr = .85,
      dr = .02,
      Rr = .01;

    function gr(rr, Wr, or, mr, xr, Vr, dr) {
      const {
        waveform: Rr,
        pitchHz: gr,
        attackMs: Xr,
        releaseMs: nr,
        lowpassHz: Sr
      } = or, Er = xr + mr.durationMs / 1e3, Br = gr * 2 ** (mr.semitones / 12), Nr = rr.createOscillator();
      Nr.type = Rr, Nr.frequency.setValueAtTime(Br, xr), Nr.frequency.exponentialRampToValueAtTime(Br * 2 ** (mr.glideSemitones / 12), Er);
      const Ur = xr + Math.min(Xr, mr.durationMs) / 1e3,
        zr = rr.createGain();
      zr.gain.setValueAtTime(0, xr), zr.gain.linearRampToValueAtTime(Vr, Ur), zr.gain.linearRampToValueAtTime(Vr * Zr, Math.max(Ur, Er - nr / 1e3)), zr.gain.linearRampToValueAtTime(0, Er);
      const Dr = [Nr];
      if (null !== Sr) {
        const Wr = rr.createBiquadFilter();
        Wr.type = "lowpass", Wr.frequency.value = Sr, Dr.push(Wr)
      }
      Dr.push(zr, Wr);
      for (let Zr = 1; Zr < Dr.length; Zr++) Dr[Zr - 1].connect(Dr[Zr]);
      return Nr.onended = () => {
        for (const rr of Dr.slice(0, -1)) rr.disconnect();
        dr()
      }, Nr.start(xr), Nr.stop(Er), Nr
    }

    function Xr(rr, Wr, or, mr, xr, Zr) {
      if (0 === mr.length) return Zr(), () => {};
      const Xr = Vr * or.volume * xr,
        nr = rr.createGain();
      nr.connect(Wr);
      const Sr = rr.currentTime + dr,
        Er = new Set;
      for (const Vr of mr) {
        const Wr = gr(rr, nr, or, Vr, Sr + Vr.atMs / 1e3, Xr * Vr.level, (() => {
          Er.delete(Wr), 0 === Er.size && (nr.disconnect(), Zr())
        }));
        Er.add(Wr)
      }
      return () => {
        const Wr = rr.currentTime;
        nr.gain.setTargetAtTime(0, Wr, Rr);
        for (const rr of Er) try {
          rr.stop(Wr + 5 * Rr)
        } catch {}
      }
    }

    function nr(rr, Wr) {
      var or;
      const Vr = mr.Howler.ctx,
        Zr = mr.Howler.masterGain;
      if (!Vr || !Zr || !xr.d.get("soundOnFromAd")) return () => {};
      const dr = mr.Howler;
      return null === (or = dr._autoResume) || void 0 === or || or.call(dr), Xr(Vr, Zr, rr, Wr, xr.d.get("soundVolume"), (() => {
        var rr;
        null === (rr = dr._autoSuspend) || void 0 === rr || rr.call(dr)
      }))
    }
  },
  63878: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      closeClientGame: () => CW,
      createDefaultClientPlugins: () => aW
    });
    var mr = or(423);

    function xr() {
      let rr;
      return {
        onCreate(Wr) {
          rr = Wr
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Wr, or, xr, Vr, Zr, dr) {
          var Rr, gr;
          if ("Iron Chest" !== rr.getMetaInfo(Zr).rootName) return;
          if (!rr.hasEffect(Wr, "Thief")) return;
          const Xr = rr.getBlockData(or, xr, Vr);
          return rr.getPlayerDbId(Wr) !== (null === Xr || void 0 === Xr || null === (Rr = Xr.persisted) || void 0 === Rr || null === (gr = Rr.shared) || void 0 === gr ? void 0 : gr.ownerDbId) ? (rr.sendMessage(Wr, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: mr.E.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Vr = or(3673),
      Zr = or(727);
    const dr = 8.4,
      Rr = 1e-4,
      gr = .15,
      Xr = .04,
      nr = [.12, .04, .12],
      Sr = 26,
      Er = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Rr,
        maxLifeTime: Rr,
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
        blendMode: Vr.e.Standard
      },
      Br = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Sr,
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
        blendMode: Vr.e.Standard
      },
      Nr = [0, 0, 0],
      Ur = [0, 0, 0];

    function zr(rr) {
      const Wr = new Map;
      let or = null;

      function mr(rr) {
        var Wr, or;
        null === (Wr = rr.bubbles) || void 0 === Wr || Wr.stop(), null === (or = rr.fish) || void 0 === or || or.stop()
      }

      function xr(or) {
        if (!or.readDrawnPosition(rr, Ur)) {
          for (const rr of Wr.values()) {
            var mr;
            null === (mr = rr.bubbles) || void 0 === mr || mr.setEmitRate(0)
          }
          return
        }
        const xr = performance.now();
        for (const [rr, Zr] of Wr) {
          var Vr;
          if (null === (Vr = Zr.bubbles) || void 0 === Vr || Vr.setEmitRate(0), !or.readDrawnPosition(rr, Nr)) continue;
          if (!((Nr[0] - Ur[0]) ** 2 + (Nr[1] - Ur[1]) ** 2 + (Nr[2] - Ur[2]) ** 2 < 900)) continue;
          const Wr = Math.max(0, Zr.biteAt - xr),
            mr = Zr.approachDurationMs > 0 ? Math.min(1, 1 - Wr / Zr.approachDurationMs) : 1,
            Rr = (Zr.approachDurationMs - Wr) / 1e3,
            zr = Zr.phase + .25 * Math.sin(1.7 * Rr + Zr.phase),
            Dr = Math.min(Zr.approachDurationMs / 3e3 * 2.8, dr) * (1 - mr) * (1 + .15 * Math.sin(2.1 * Rr + Zr.phase)),
            pr = Math.min(1, 4 * (1 - mr)),
            Kr = (.45 * Math.sin(4.1 * Rr + Zr.phase) + .18 * Math.sin(9.7 * Rr + 2 * Zr.phase)) * pr,
            Lr = Nr[0] + Math.cos(zr) * Dr - Math.sin(zr) * Kr,
            lr = Math.ceil(Zr.surfaceY),
            Qr = Nr[2] + Math.sin(zr) * Dr + Math.cos(zr) * Kr,
            {
              fishAt: Fr,
              bubblesAt: ar
            } = Zr;
          Fr[0] = ar[0] = Lr, Fr[1] = lr + gr, ar[1] = lr + Xr, Fr[2] = ar[2] = Qr, Zr.fish ??= or.createParticles(Er, {
            pos: Fr
          }), Zr.fish.moveTo(Fr), Zr.fish.emit(1), Zr.bubbles ??= or.createParticles(Br, {
            pos: ar,
            half: nr
          }), Zr.bubbles.moveTo(ar), Zr.bubbles.setEmitRate(Sr + 32 * (.5 + .5 * Math.sin(9 * Rr + Zr.phase)) ** 4 + 13 * mr)
        }
      }
      return {
        onCreate(rr) {
          or = rr
        },
        onAfterRender() {
          or && xr(or)
        },
        onClose() {
          for (const rr of Wr.values()) mr(rr);
          Wr.clear(), or = null
        },
        onReceivedMessageFromServer(rr, or) {
          if (rr !== Zr.t) return;
          const {
            hookId: xr,
            waiting: Vr
          } = or;
          if (Vr) Wr.has(xr) || Wr.set(xr, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Vr.remainingMs,
            approachDurationMs: Vr.durationMs,
            surfaceY: Vr.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const rr = Wr.get(xr);
            rr && mr(rr), Wr.delete(xr)
          }
        }
      }
    }
    var Dr = or(7063),
      pr = or(7058);

    function Kr(rr) {
      let Wr, or = null,
        mr = null;
      const xr = () => {
        var rr;
        null === (rr = mr) || void 0 === rr || rr(), mr = null
      };
      return {
        onCreate(mr) {
          Wr = mr, or = Wr.getClientOption(rr, "dialogue")
        },
        onAfterRender() {
          if (!Wr) return;
          const Vr = Wr.getClientOption(rr, "dialogue");
          if (Vr === or) return;
          if (or = Vr, xr(), !Vr || !1 === Vr.animateIn) return;
          const {
            plan: Zr,
            synth: dr
          } = (0, pr.d)(Vr);
          dr && (mr = (0, Dr.h)(dr, Zr.blips))
        },
        onClose: xr
      }
    }
    var Lr = or(63884);
    const lr = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Qr = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Fr = [0, 1, 2, 0, 2, 3];

    function ar(rr, Wr, or) {
      var mr;
      let [xr, Vr, Zr] = Wr;
      if (rr.hasPackModel("Furnace")) return null;
      const dr = ((null !== (mr = rr.getMetaInfo(or).rot) && void 0 !== mr ? mr : 1) - 1) * Math.PI / 2,
        Rr = Math.PI + dr,
        gr = Math.cos(Rr),
        Xr = Math.sin(Rr),
        nr = [];
      for (const [Br, Nr] of lr) nr.push(Br * gr, Nr, -Br * Xr);
      const Sr = {
          positions: nr,
          indices: Fr,
          uvs: Qr
        },
        Er = [xr + .5 + .51 * Math.sin(dr), Vr + .375, Zr + .5 + .51 * Math.cos(dr)];
      return rr.createGameMesh(Sr, {
        kind: "furnaceFire"
      }, Er)
    }

    function Cr(rr) {
      return Math.floor(rr / 200) % 3
    }

    function Ar(rr, Wr, or) {
      rr.setGameMesh(Wr, {
        uvOffset: [0, or / 3]
      })
    }
    const fr = [.12, .025, .12],
      wr = [{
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
          blendMode: Vr.e.Standard,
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
          blendMode: Vr.e.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Or {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(rr, Wr) {
        const or = rr.getBlockId(Wr[0], Wr[1], Wr[2]);
        if ("Furnace" !== rr.getMetaInfo(or).rootName) return;
        const mr = performance.now();
        let xr = this.smokes.find((rr => rr.pos[0] === Wr[0] && rr.pos[1] === Wr[1] && rr.pos[2] === Wr[2] && rr.bX === or));
        if (xr || (xr = {
            pos: [Wr[0], Wr[1], Wr[2]],
            bX: or,
            endMs: mr,
            lastBurstMs: -1 / 0,
            pending: new Array(wr.length).fill(0),
            fire: ar(rr, Wr, or)
          }, this.smokes.push(xr), null !== xr.fire && (Ar(rr, xr.fire, Cr(mr)), this.shownFireFrame = -1)), xr.endMs = mr + 6e3, this.smokes.length > 4) {
          const Wr = this.smokes.reduce(((rr, Wr) => Wr.endMs < rr.endMs ? Wr : rr));
          kr(rr, Wr), this.smokes.splice(this.smokes.indexOf(Wr), 1)
        }
        mr - xr.lastBurstMs >= 300 && (xr.lastBurstMs = mr, wr.forEach(((rr, Wr) => {
          xr.pending[Wr] += rr.style.count
        })))
      }
      onAfterRender(rr, Wr) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const or = performance.now();
        this.smokes = this.smokes.filter((Wr => {
          const [mr, xr, Vr] = Wr.pos, Zr = or < Wr.endMs && rr.getBlockId(mr, xr, Vr) === Wr.bX;
          return Zr || kr(rr, Wr), Zr
        }));
        const mr = Cr(or);
        if (mr !== this.shownFireFrame) {
          this.shownFireFrame = mr;
          for (const Wr of this.smokes) null !== Wr.fire && Ar(rr, Wr.fire, mr)
        }
        if (!rr.particlesEnabled()) {
          for (const rr of this.smokes) rr.pending.fill(0);
          return
        }
        const xr = Math.min(Wr, 250) / 1e3;
        for (const Vr of this.smokes) {
          const [Wr, mr, Zr] = Vr.pos;
          if (0 !== rr.getBlockId(Wr, mr + 1, Zr)) {
            Vr.pending.fill(0);
            continue
          }
          const dr = (Vr.endMs - or) / 6e3,
            Rr = this.centre;
          Rr[0] = Wr + .5, Rr[1] = mr + 1.275, Rr[2] = Zr + .5, wr.forEach(((Wr, or) => {
            Vr.pending[or] += Wr.perSecond * dr * xr;
            const mr = Math.floor(Vr.pending[or]);
            mr > 0 && this.emit(rr, or, Rr, mr) && (Vr.pending[or] -= mr)
          }))
        }
      }
      dispose(rr) {
        for (const or of this.smokes) kr(rr, or);
        this.smokes = [];
        for (const or of null !== (Wr = this.puffers) && void 0 !== Wr ? Wr : []) {
          var Wr;
          or.dispose()
        }
        this.puffers = null
      }
      emit(rr, Wr, or, mr) {
        return this.puffers ??= wr.map((rr => {
          let {
            style: Wr,
            perSecond: or
          } = rr;
          const mr = (Wr.count / .3 + or) * Wr.life[1];
          return new Lr.f(Wr, Math.ceil(4 * mr), fr)
        })), this.puffers[Wr].emit(rr, or, this.renderFrame, mr)
      }
    }

    function kr(rr, Wr) {
      null !== Wr.fire && (rr.disposeGameMesh(Wr.fire), Wr.fire = null)
    }

    function hr() {
      let rr;
      const Wr = new Or;
      return {
        onCreate(Wr) {
          rr = Wr
        },
        onReceivedMessageFromServer(or, mr) {
          or === Zr.v && Wr.start(rr, mr)
        },
        onAfterRender(or) {
          Wr.onAfterRender(rr, or)
        },
        onClose() {
          Wr.dispose(rr)
        }
      }
    }
    var cr = or(860),
      br = or(42612),
      Gr = or(43437),
      tr = or(43450);
    class er {
      constructor(rr, Wr, or) {
        this.api = rr, this.wearer = Wr, this.name = or, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Gr.d, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Ir(rr, {
          local: !1
        })
      }
      update(rr) {
        var Wr;
        const or = (0, br.g)(this.name);
        if (!or) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === or.model && this.madeFrom.scale === or.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(or.model, or.scale), this.madeFrom = or, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(rr.drawn && !rr.ownFirstPerson)) return this.trail.update(this.trailOf(or), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const mr = this.motion.step({
          dt: rr.dt,
          feet: rr.feet,
          heading: rr.heading,
          headTopY: rr.headTopY + this.rise,
          tuning: or,
          timeS: rr.timeS
        });
        this.model.setPose(mr.pos, mr.yaw + Math.PI), this.model.setClip(null !== (Wr = mr.clip) && void 0 !== Wr ? Wr : null);
        const xr = mr.seated ? or : null;
        xr !== this.perchedWith && (this.perchedWith = xr, this.setPerch()), this.setShown(!0), this.raiseNametag(or.nametagRaise + this.rise), this.trail.update(this.trailOf(or), "flying" === mr.mode && mr.moving ? mr.pos : null, mr.yaw)
      }
      allowTrail(rr) {
        this.trailAllowed = rr
      }
      wearOver(rr) {
        rr !== this.rise && (this.rise = rr, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(rr) {
        var Wr;
        return this.trailAllowed && null !== (Wr = rr.trail) && void 0 !== Wr ? Wr : null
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
        const Wr = this.perchedWith;
        var or;
        if (!Wr) return void(null === (or = this.model) || void 0 === or || or.setPerch(null));
        const [mr, xr, Vr] = Wr.perchOffset;
        null === (rr = this.model) || void 0 === rr || rr.setPerch({
          WZ: this.wearer,
          offset: [mr, xr + this.rise, Vr],
          yaw: Wr.yawOffset
        })
      }
      setShown(rr) {
        this.model && rr !== this.shown && (this.shown = rr, this.model.setVisible(rr))
      }
    }
    class Ir {
      constructor(rr, Wr) {
        this.api = rr, this.opts = Wr, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== Wr;
        if (rr !== this.madeFrom && this.stop(), !rr) return;
        const xr = mr && null !== Wr;
        if (Wr) {
          const {
            centre: mr
          } = this;
          if ((0, Gr.l)(mr, Wr, rr.offset, Math.sin(or), Math.cos(or)), this.particles) this.particles.moveTo(mr, this.half);
          else if (xr) {
            const Wr = (0, tr.c)(rr);
            this.half = Wr.half, this.particles = this.api.createParticles({
              ...Wr.opts,
              isLocal: this.opts.local
            }, {
              pos: mr,
              half: Wr.half
            }), this.madeFrom = rr, this.emitting = !0
          }
        }
        this.particles && xr !== this.emitting && (this.emitting = xr, this.particles.setEmitRate(xr ? rr.particles.emitRate : 0))
      }
      stop() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class vr {
      constructor(rr, Wr) {
        this.name = Wr, this.particles = void 0, this.particles = new Ir(rr, {
          local: !0
        })
      }
      update(rr) {
        const Wr = (0, br.d)(this.name),
          or = null !== Wr && (rr.ownFirstPerson ? Wr.ownInFirstPerson : rr.drawn);
        this.particles.update(Wr, rr.placed ? rr.feet : null, rr.heading, or)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Mr = .25,
      Jr = 48,
      qr = 4,
      Hr = 24,
      ur = 12,
      Tr = 12,
      Yr = .6,
      sr = 1 / cr.c.playerEyeToHeightRatio;

    function yr(rr, Wr, or) {
      const mr = rr.filter((rr => rr[Wr] <= Jr));
      return mr.sort(((rr, or) => rr[Wr] - or[Wr])), new Set(mr.slice(0, or).map((rr => rr.id)))
    }

    function ir() {
      let rr;
      const Wr = new Map;
      let or = 0,
        mr = 0;
      const xr = [0, 0, 0],
        Vr = {
          feet: xr,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Zr(rr) {
        var Wr, or;
        null === (Wr = rr.pet) || void 0 === Wr || Wr.dispose(), null === (or = rr.aura) || void 0 === or || or.stop()
      }

      function dr(Wr, or) {
        var mr, Zr;
        const {
          id: dr
        } = Wr, Rr = rr.readDrawnPosition(dr, xr) ? rr.getDrawnHeading(dr) : null, gr = null === Rr ? null : rr.getDrawnEyeHeight(dr);
        if (Vr.placed = null !== Rr && null !== gr, null === Rr || null === gr) Vr.drawn = !1, Vr.ownFirstPerson = !1;
        else {
          const Wr = or.cameraPosition;
          Vr.heading = Rr, Vr.headTopY = xr[1] + gr * sr, Vr.drawn = rr.isAlive(dr) && rr.isEntityDrawn(dr), Vr.ownFirstPerson = rr.isLocalPlayer(dr) && rr.isAlive(dr) && Math.hypot(Wr[0] - xr[0], Wr[1] - xr[1] - gr, Wr[2] - xr[2]) < Yr
        }
        null === (mr = Wr.pet) || void 0 === mr || mr.update(Vr), null === (Zr = Wr.aura) || void 0 === Zr || Zr.update(Vr)
      }
      return {
        onCreate(Wr) {
          rr = Wr
        },
        onAfterRender(Rr, gr) {
          const Xr = Rr / 1e3;
          mr += Xr, or -= Xr, or <= 0 && (or = Mr, function(or) {
            const mr = [];
            for (const Zr of rr.getPlayerIds()) {
              const Vr = rr.getPlayerCosmetics(Zr);
              if (!Vr) continue;
              const dr = void 0 !== Vr.pet && (0, br.g)(Vr.pet) ? Vr.pet : null,
                Rr = void 0 !== Vr.aura && (0, br.d)(Vr.aura) ? Vr.aura : null;
              if (null === dr && null === Rr || !rr.readDrawnPosition(Zr, xr)) continue;
              const gr = Math.hypot(xr[0] - or[0], xr[1] - or[1], xr[2] - or[2]),
                Xr = Wr.get(Zr);
              mr.push({
                id: Zr,
                pet: dr,
                aura: Rr,
                rise: null === dr ? 0 : (0, Gr.h)(Vr, (Wr => rr.isArmourPartWorn(Zr, Wr))),
                petDist: null === dr ? 1 / 0 : gr - (null !== Xr && void 0 !== Xr && Xr.pet ? qr : 0),
                auraDist: null === Rr ? 1 / 0 : gr - (null !== Xr && void 0 !== Xr && Xr.aura ? qr : 0)
              })
            }
            const Vr = yr(mr, "petDist", Hr),
              dr = rr.particlesEnabled(),
              Rr = dr ? yr(mr, "auraDist", ur) : new Set,
              gr = dr ? yr(mr.filter((rr => {
                var Wr;
                return null !== rr.pet && Vr.has(rr.id) && void 0 !== (null === (Wr = (0, br.g)(rr.pet)) || void 0 === Wr ? void 0 : Wr.trail)
              })), "petDist", Tr) : new Set,
              Xr = new Set;
            for (const {
                id: xr,
                pet: Zr,
                aura: pr,
                rise: Kr
              }
              of mr) {
              var nr, Sr, Er, Br, Nr;
              const or = null !== (nr = Wr.get(xr)) && void 0 !== nr ? nr : {
                  id: xr,
                  pet: null,
                  aura: null
                },
                mr = Vr.has(xr) ? Zr : null,
                dr = Rr.has(xr) ? pr : null;
              var Ur, zr, Dr;
              (null === (Sr = or.pet) || void 0 === Sr ? void 0 : Sr.name) !== mr ? (null === (Ur = or.pet) || void 0 === Ur || Ur.dispose(), or.pet = null === mr ? null : new er(rr, xr, mr)) : null === (zr = or.pet) || void 0 === zr || zr.refreshNametag(), null === (Er = or.pet) || void 0 === Er || Er.wearOver(Kr), null === (Br = or.pet) || void 0 === Br || Br.allowTrail(gr.has(xr)), (null === (Nr = or.aura) || void 0 === Nr ? void 0 : Nr.name) !== dr && (null === (Dr = or.aura) || void 0 === Dr || Dr.stop(), or.aura = null === dr ? null : new vr(rr, dr)), (or.pet || or.aura) && (Wr.set(xr, or), Xr.add(xr))
            }
            for (const [rr, xr] of Wr) Xr.has(rr) || (Zr(xr), Wr.delete(rr))
          }(gr.cameraPosition)), Vr.dt = Xr, Vr.timeS = mr;
          for (const rr of Wr.values()) dr(rr, gr)
        },
        onClose() {
          for (const rr of Wr.values()) Zr(rr);
          Wr.clear()
        }
      }
    }
    var Pr = or(11247);
    const jr = "skyblockLoot",
      rW = "autoPickupClick";
    var WW = or(1992);

    function oW(rr, Wr) {
      return [{
        timeFraction: 0,
        minColor: [255 * rr[0], 255 * rr[1], 255 * rr[2], 1],
        maxColor: [255 * Wr[0], 255 * Wr[1], 255 * Wr[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const mW = [0, 0, 0],
      xW = {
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
        dir1: mW,
        dir2: mW,
        blendMode: Vr.e.OneOne
      },
      VW = {
        ...xW,
        colorGradients: oW([1, .88, .38], [1, .65, .15])
      },
      ZW = {
        ...xW,
        colorGradients: oW([.55, .95, 1], [.9, 1, 1])
      },
      dW = [.5, .5, .5],
      RW = {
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
        colorGradients: oW([1, .12, .12], [1, .35, .2]),
        blendMode: Vr.e.OneOne
      };
    class gW {
      constructor() {
        this.drops = new Map
      }
      Tn(rr, Wr) {
        if ("overflowFlash" === Wr.kind) {
          const [or, mr, xr] = Wr.position, Vr = rr.createParticles(RW, {
            pos: [or, mr, xr],
            half: dW
          });
          return Vr.emit(18), void Vr.stop()
        }
        this.drops.has(Wr.itemId) || this.drops.set(Wr.itemId, {
          owner: Wr.owner,
          cosmetic: Wr.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      yn(rr) {
        if (0 === this.drops.size) return;
        const Wr = performance.now(),
          or = rr.getCameraPosition();
        let mr = 0;
        for (const Vr of this.drops.values()) null !== Vr.particles && mr++;
        for (const [Vr, Zr] of this.drops) {
          const dr = rr.getPositionView(Vr);
          if (null === dr) {
            var xr;
            if (Zr.seen || Wr - Zr.markedAt > 5e3) null !== Zr.particles && mr--, null === (xr = Zr.particles) || void 0 === xr || xr.stop(), this.drops.delete(Vr);
            continue
          }
          Zr.cosmetic || !rr.isLocalPlayer(Zr.owner) || Zr.pickupDelayCleared || (rr.clearPickupDelay(Vr), Zr.pickupDelayCleared = !0);
          const Rr = Zr.lastPosition,
            gr = Zr.seen && (dr[0] - Rr[0]) ** 2 + (dr[1] - Rr[1]) ** 2 + (dr[2] - Rr[2]) ** 2 > 4e-4,
            Xr = (dr[0] - or[0]) ** 2 + (dr[1] - or[1]) ** 2 + (dr[2] - or[2]) ** 2 < 2025;
          Zr.seen = !0, Rr[0] = dr[0], Rr[1] = dr[1], Rr[2] = dr[2], gr && (Zr.lastMovingAt = Wr), null !== Zr.particles && (!Xr || Wr - Zr.lastMovingAt > 500) && (Zr.particles.stop(), Zr.particles = null, mr--), gr && Xr && null === Zr.particles && mr < 32 && (Zr.particles = rr.createParticles(Zr.cosmetic ? ZW : VW, {
            pos: dr
          }), mr++), null !== Zr.particles && (Zr.particles.moveTo(dr), Zr.particles.setEmitRate(gr ? 12 : 0)), !gr && null === Zr.particles && Wr - Math.max(Zr.lastMovingAt, Zr.markedAt) > 2e3 && this.drops.delete(Vr)
        }
      }
      dispose() {
        for (const Wr of this.drops.values()) {
          var rr;
          null === (rr = Wr.particles) || void 0 === rr || rr.stop()
        }
        this.drops.clear()
      }
    }
    const XW = new Set;

    function nW() {
      let rr;
      const Wr = new gW;
      return {
        onCreate(Wr) {
          rr = Wr
        },
        onReceivedMessageFromServer(or, mr) {
          if (or === jr) Wr.Tn(rr, mr);
          else if (or === rW) {
            const rr = mr,
              Wr = `${rr.id}|${rr.value}`;
            XW.has(Wr) || (XW.add(Wr), (0, WW.g)({
              id: rr.id,
              value: rr.value
            }))
          }
        },
        yn() {
          Wr.yn(rr)
        },
        onClose() {
          Wr.dispose()
        }
      }
    }
    var SW = or(63893),
      EW = or(40727);
    const BW = "worldBuilderSelection";
    var NW = or(43270),
      UW = or(63902);
    const zW = .06,
      DW = .02,
      pW = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      KW = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      LW = (NW.j + DW) / NW.j,
      lW = (0, NW.d)().map((rr => {
        let [Wr, or, mr, xr, Vr, Zr] = rr;
        return [Wr * LW, or * LW, mr * LW, xr * LW, Vr * LW, Zr * LW]
      })),
      QW = [{
        rgb: [1, .45, .35],
        alpha: NW.m
      }, {
        rgb: [.35, .65, 1],
        alpha: NW.m
      }];

    function FW() {
      let rr, Wr = [];
      const or = [null, null];

      function xr(Wr, mr) {
        const xr = or[Wr];
        null !== xr ? rr.setGameMesh(xr, mr ? {
          anchor: mr,
          visible: !0
        } : {
          visible: !1
        }) : mr && (or[Wr] = (0, UW.j)(rr, lW, QW[Wr], mr))
      }
      return {
        onCreate(Wr) {
          rr = Wr
        },
        onReceivedMessageFromServer(or, Vr) {
          or === BW && function(or) {
            let [Vr, Zr] = or;
            for (const mr of Wr) rr.disposeGameMesh(mr);
            if (Wr = [], Vr && Zr) {
              const {
                low: or,
                high: xr
              } = (0, mr.cc)(Vr, Zr), dr = [xr[0] + 1, xr[1] + 1, xr[2] + 1], Rr = [(or[0] + dr[0]) / 2, (or[1] + dr[1]) / 2, (or[2] + dr[2]) / 2], gr = [dr[0] - or[0] + 2 * DW, dr[1] - or[1] + 2 * DW, dr[2] - or[2] + 2 * DW];
              Wr = [(0, UW.h)(rr, [
                [Rr, gr]
              ], KW), (0, UW.h)(rr, (0, UW.m)(or, dr, zW), pW)]
            }
            xr(0, Vr), xr(1, (0, EW.g)(Vr, Zr) ? null : Zr)
          }(Vr)
        }
      }
    }

    function aW(rr, Wr, or, mr) {
      return {
        cosmeticCompanions: ir(),
        dialogue: Kr(mr.localPlayerId),
        fishing: zr(mr.localPlayerId),
        furnaceSmoke: hr(),
        ironChest: xr(),
        lavaParticles: (0, SW.c)(mr.localPlayerId),
        localBlockBroken: (0, Pr.c)(),
        magnetLoot: nW(),
        worldBuilderSelection: FW()
      }
    }

    function CW(rr, Wr) {
      for (const xr of [rr, ...null !== Wr && void 0 !== Wr ? Wr : []]) try {
        var or;
        null === xr || void 0 === xr || null === (or = xr.onClose) || void 0 === or || or.call(xr)
      } catch (mr) {
        console.error("Error in client onClose callback", mr)
      }
    }
  },
  63902: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      d: () => Zr,
      e: () => dr,
      f: () => gr,
      h: () => nr,
      j: () => Sr,
      m: () => Xr
    });
    const mr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      xr = [0, 1, 2, 0, 2, 3],
      Vr = [4, 5];

    function Zr(rr, Wr, or, mr, xr) {
      for (let Zr = 0; Zr < 6; Zr++) Vr.includes(Zr) === xr && Er(rr, Wr, or, mr, Zr)
    }

    function dr(rr, Wr, or, mr) {
      for (let xr = 0; xr < 6; xr++) Er(rr, Wr, or, mr, xr)
    }

    function Rr(rr, Wr, or, mr, xr) {
      for (let Vr = 0; Vr < 3; Vr++) {
        const [Zr, Rr] = [(Vr + 1) % 3, (Vr + 2) % 3];
        for (const gr of [-1, 1])
          for (const Xr of [-1, 1]) {
            const nr = [or[0], or[1], or[2]];
            nr[Zr] += gr * mr[Zr] / 2, nr[Rr] += Xr * mr[Rr] / 2;
            const Sr = [xr, xr, xr];
            Sr[Vr] = mr[Vr] + xr, dr(rr, Wr, nr, Sr)
          }
      }
    }

    function gr(rr, Wr, or, Vr, Zr) {
      for (let dr = 0; dr < 6; dr++)
        for (const Rr of [0, 1]) {
          const [gr, Xr, nr] = [Rr + 2, Rr + 1, (Rr + 3) % 4], Sr = rr.length / 3;
          for (const [Wr, xr] of [
              [Rr, Xr],
              [gr, Xr],
              [gr, nr],
              [Rr, nr]
            ])
            for (let Rr = 0; Rr < 3; Rr++) {
              const gr = mr[3 * (4 * dr + Wr) + Rr],
                Xr = mr[3 * (4 * dr + xr) + Rr];
              rr.push((gr + (Xr - gr) * Zr) * Vr / 2 + or[Rr])
            }
          for (const rr of xr) Wr.push(Sr + rr)
        }
    }

    function Xr(rr, Wr, or) {
      const mr = [Wr[0] - rr[0], Wr[1] - rr[1], Wr[2] - rr[2]],
        xr = [(rr[0] + Wr[0]) / 2, (rr[1] + Wr[1]) / 2, (rr[2] + Wr[2]) / 2],
        Vr = [];
      for (let Zr = 0; Zr < 3; Zr++) {
        const dr = (Zr + 1) % 3,
          Rr = (Zr + 2) % 3;
        for (const gr of [rr[dr], Wr[dr]])
          for (const Xr of [rr[Rr], Wr[Rr]]) {
            const rr = [0, 0, 0],
              Wr = [or, or, or];
            rr[Zr] = xr[Zr], Wr[Zr] = mr[Zr] + or, rr[dr] = gr, rr[Rr] = Xr, Vr.push([rr, Wr])
          }
      }
      return Vr
    }

    function nr(rr, Wr, or) {
      const mr = Wr[0][0],
        xr = [],
        Vr = [];
      for (const [Zr, Rr] of Wr) dr(xr, Vr, [Zr[0] - mr[0], Zr[1] - mr[1], Zr[2] - mr[2]], Rr);
      return rr.createGameMesh({
        positions: xr,
        indices: Vr
      }, or, mr)
    }

    function Sr(rr, Wr, or, mr) {
      const xr = [],
        Vr = [];
      for (const [Zr, Rr, gr, Xr, nr, Sr] of Wr) dr(xr, Vr, [Xr + .5, nr + .5, Sr + .5], [Zr, Rr, gr]);
      return rr.createGameMesh({
        positions: xr,
        indices: Vr
      }, or, mr)
    }

    function Er(rr, Wr, or, Vr, Zr) {
      let [dr, Rr, gr] = or, [Xr, nr, Sr] = Vr;
      const Er = rr.length / 3;
      for (let xr = 4 * Zr; xr < 4 * Zr + 4; xr++) rr.push(mr[3 * xr] * Xr / 2 + dr, mr[3 * xr + 1] * nr / 2 + Rr, mr[3 * xr + 2] * Sr / 2 + gr);
      for (const mr of xr) Wr.push(Er + mr)
    }
  },
  11247: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => xr
    });
    var mr = or(25);
    const xr = "localBlockBroken";

    function Vr() {
      return {
        onPlayerChangeBlock(rr, Wr, or, Vr, Zr, dr) {
          "Air" === dr && mr.l.Un(xr)
        }
      }
    }
  },
  40727: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return null === rr || null === Wr ? rr === Wr : rr[0] === Wr[0] && rr[1] === Wr[1] && rr[2] === Wr[2]
    }

    function xr(rr) {
      return [rr[0] + .5, rr[1] + .5, rr[2] + .5]
    }
    or.d(Wr, {
      d: () => xr,
      g: () => mr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);