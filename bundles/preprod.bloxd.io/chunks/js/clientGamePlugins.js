export const id = 37;
export const ids = [37];
export const modules = {
  44392: (pp, op, gp) => {
    gp.d(op, {
      d: () => lp,
      g: () => Zp,
      k: () => Bp,
      l: () => Tp,
      o: () => Op,
      s: () => Dp,
      u: () => ap
    });
    const Zp = 1.001,
      Tp = .501,
      zp = .025,
      Op = .75,
      Dp = .375,
      ap = 1 - (1 - Op) / (1 - Dp);
    const Bp = .08,
      Ip = 4;

    function lp() {
      const pp = Tp,
        op = zp,
        gp = pp - op / 2,
        Zp = (2 * pp - 2 * op) / (2 * Ip - 1),
        Op = [];
      for (const Tp of [-gp, gp])
        for (const zp of [-gp, gp])
          for (let gp = 0; gp < Ip; gp++) {
            const Dp = -pp + op + Zp * (2 * gp + .5);
            Op.push([Zp, op, op, Dp, Tp, zp]), Op.push([op, Zp, op, Tp, Dp, zp]), Op.push([op, op, Zp, Tp, zp, Dp])
          }
      for (const Tp of [-gp, gp])
        for (const pp of [-gp, gp])
          for (const Zp of [-gp, gp]) Op.push([op, op, op, Tp, pp, Zp]);
      return Op
    }
  },
  44564: (pp, op, gp) => {
    function Zp(pp) {
      return void 0 === pp ? void 0 : [pp[0], pp[1], pp[2]]
    }

    function Tp(pp) {
      const op = pp.particles;
      return {
        opts: {
          texture: op.texture,
          capacity: op.capacity,
          minLifeTime: op.minLifeTime,
          maxLifeTime: op.maxLifeTime,
          minSize: op.minSize,
          maxSize: op.maxSize,
          minEmitPower: op.minEmitPower,
          maxEmitPower: op.maxEmitPower,
          emitRate: op.emitRate,
          gravity: Zp(op.gravity),
          dir1: Zp(op.dir1),
          dir2: Zp(op.dir2),
          colorGradients: op.colorGradients,
          blendMode: op.blendMode
        },
        half: [op.width / 2, op.height / 2, op.depth / 2]
      }
    }
    gp.d(op, {
      c: () => Tp
    })
  },
  44558: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      d: () => Zp
    });
    const Zp = 130,
      Tp = {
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
  43706: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      g: () => Dp
    });
    var Zp = gp(133);
    const Tp = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let zp = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Op = Tp;
    new Map, new Map, new Map;

    function Dp(pp) {
      var op;
      return null !== (op = (0, Zp.b)(zp, pp)) && void 0 !== op ? op : null
    }

    function ap(pp) {
      var op;
      return null !== (op = (0, Zp.b)(Op, pp)) && void 0 !== op ? op : null
    }
  },
  44550: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      i: () => Ip,
      l: () => Bp,
      p: () => bp
    });
    var Zp = gp(133),
      Tp = gp(3257),
      zp = gp(44558);
    const Op = {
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
      Dp = ["hat", "head"];
    class ap {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = pp, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.wC = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(pp) {
        var op;
        const {
          feet: gp,
          heading: Zp,
          tuning: Tp
        } = pp, zp = Math.min(Math.max(pp.dt, 0), .1), {
          pose: Op,
          wC: Dp,
          target: ap
        } = this;
        if (this.started && zp > 0) {
          const pp = Math.hypot(gp[0] - this.lastFeet[0], gp[1] - this.lastFeet[1], gp[2] - this.lastFeet[2]);
          this.speed += (pp / zp - this.speed) * Math.min(zp / .15, 1)
        }
        this.lastFeet[0] = gp[0], this.lastFeet[1] = gp[1], this.lastFeet[2] = gp[2];
        const Ip = this.speed > .3;
        this.stillS = Ip ? 0 : this.stillS + zp;
        const lp = this.stillS >= .6 && !this.tricking(Tp) ? "perched" : "flying";
        "flying" === lp && "perched" === Op.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += zp, this.stepTrick(Tp, "flying" === lp && Ip && this.sinceTakeOffS >= .4, zp), Op.mode = lp, Op.moving = Ip;
        const jp = Math.sin(Zp),
          qp = Math.cos(Zp);
        "perched" === lp ? (bp(ap, gp, Tp.perchOffset, jp, qp), ap[1] += pp.headTopY - gp[1]) : (bp(ap, gp, Tp.followOffset, jp, qp), ap[1] += Bp(Tp, pp.timeS));
        const {
          pos: Cp
        } = Op, ip = Math.hypot(ap[0] - Cp[0], ap[1] - Cp[1], ap[2] - Cp[2]);
        if (!this.started || ip > 8 || "perched" === lp && (this.perchLocked || ip < .05)) this.perchLocked = this.started && "perched" === lp, Cp[0] = ap[0], Cp[1] = ap[1], Cp[2] = ap[2], Dp[0] = Dp[1] = Dp[2] = 0;
        else {
          const pp = Tp.followStiffness;
          for (let op = 0; op < 3; op++) Dp[op] += (pp * pp * (ap[op] - Cp[op]) - 2 * pp * Dp[op]) * zp, Cp[op] += Dp[op] * zp
        }
        const Up = Zp + Tp.yawOffset;
        var rp;
        return this.started ? Op.yaw += ((rp = Up - Op.yaw) - 2 * Math.PI * Math.round(rp / (2 * Math.PI))) * Math.min(8 * zp, 1) : Op.yaw = Up, this.started = !0, Op.seated = "perched" === lp && this.perchLocked, Op.clip = null === (op = Tp.clips) || void 0 === op ? void 0 : op[this.Ez(lp, Tp)], Op
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(pp) {
        return void 0 !== pp.trick && this.trickS < pp.trick.lengthS
      }
      stepTrick(pp, op, gp) {
        var Zp;
        this.trickS += gp;
        const {
          trick: Tp
        } = pp;
        Tp && void 0 !== (null === (Zp = pp.clips) || void 0 === Zp ? void 0 : Zp.trick) && op && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Tp)), this.untilTrickS -= gp, this.untilTrickS <= 0 && !this.tricking(pp) && (this.trickS = 0, this.untilTrickS = this.trickGap(Tp)))
      }
      trickGap(pp) {
        let {
          minGapS: op,
          maxGapS: gp
        } = pp;
        return op + (gp - op) * this.random()
      }
      Ez(pp, op) {
        return "perched" === pp ? this.perchLocked ? "perch" : "land" : this.tricking(op) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Bp(pp, op) {
      return pp.bobAmplitude * Math.sin(2 * Math.PI * pp.bobHz * op)
    }

    function Ip(pp, op) {
      let gp = zp.d;
      for (const zp of Dp) {
        const Dp = pp[zp];
        if (void 0 === Dp) continue;
        const ap = (0, Zp.b)(Op[zp], Dp);
        void 0 !== ap && ap > gp && !lp((0, Zp.b)(Tp.d[zp], Dp), op) && (gp = ap)
      }
      return (gp - zp.d) / 64
    }

    function lp(pp, op) {
      var gp;
      const Zp = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.attachments) && void 0 !== gp ? gp : [];
      return Zp.length > 0 && Zp.every((pp => {
        var gp, Zp;
        return null !== (gp = null === (Zp = pp.hideOnArmourPartsEquip) || void 0 === Zp ? void 0 : Zp.some(op)) && void 0 !== gp && gp
      }))
    }

    function bp(pp, op, gp, Zp, Tp) {
      const [zp, Op, Dp] = gp;
      pp[0] = op[0] + zp * Tp + Dp * Zp, pp[1] = op[1] + Op, pp[2] = op[2] - zp * Zp + Dp * Tp
    }
  },
  7497: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      f: () => lp
    });
    var Zp = gp(7501),
      Tp = gp(18);
    const zp = .25,
      Op = .85,
      Dp = .02,
      ap = .01;

    function Bp(pp, op, gp, Zp, Tp, zp, Dp) {
      const {
        waveform: ap,
        pitchHz: Bp,
        attackMs: Ip,
        releaseMs: lp,
        lowpassHz: bp
      } = gp, jp = Tp + Zp.durationMs / 1e3, qp = Bp * 2 ** (Zp.semitones / 12), Cp = pp.createOscillator();
      Cp.type = ap, Cp.frequency.setValueAtTime(qp, Tp), Cp.frequency.exponentialRampToValueAtTime(qp * 2 ** (Zp.glideSemitones / 12), jp);
      const ip = Tp + Math.min(Ip, Zp.durationMs) / 1e3,
        Up = pp.createGain();
      Up.gain.setValueAtTime(0, Tp), Up.gain.linearRampToValueAtTime(zp, ip), Up.gain.linearRampToValueAtTime(zp * Op, Math.max(ip, jp - lp / 1e3)), Up.gain.linearRampToValueAtTime(0, jp);
      const rp = [Cp];
      if (null !== bp) {
        const op = pp.createBiquadFilter();
        op.type = "lowpass", op.frequency.value = bp, rp.push(op)
      }
      rp.push(Up, op);
      for (let Op = 1; Op < rp.length; Op++) rp[Op - 1].connect(rp[Op]);
      return Cp.onended = () => {
        for (const pp of rp.slice(0, -1)) pp.disconnect();
        Dp()
      }, Cp.start(Tp), Cp.stop(jp), Cp
    }

    function Ip(pp, op, gp, Zp, Tp, Op) {
      if (0 === Zp.length) return Op(), () => {};
      const Ip = zp * gp.volume * Tp,
        lp = pp.createGain();
      lp.connect(op);
      const bp = pp.currentTime + Dp,
        jp = new Set;
      for (const zp of Zp) {
        const op = Bp(pp, lp, gp, zp, bp + zp.atMs / 1e3, Ip * zp.level, (() => {
          jp.delete(op), 0 === jp.size && (lp.disconnect(), Op())
        }));
        jp.add(op)
      }
      return () => {
        const op = pp.currentTime;
        lp.gain.setTargetAtTime(0, op, ap);
        for (const pp of jp) try {
          pp.stop(op + 5 * ap)
        } catch {}
      }
    }

    function lp(pp, op) {
      var gp;
      const zp = Zp.Howler.ctx,
        Op = Zp.Howler.masterGain;
      if (!zp || !Op || !Tp.b.get("soundOnFromAd")) return () => {};
      const Dp = Zp.Howler;
      return null === (gp = Dp._autoResume) || void 0 === gp || gp.call(Dp), Ip(zp, Op, pp, op, Tp.b.get("soundVolume"), (() => {
        var pp;
        null === (pp = Dp._autoSuspend) || void 0 === pp || pp.call(Dp)
      }))
    }
  },
  65275: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      closeClientGame: () => Lo,
      createDefaultClientPlugins: () => Jo
    });
    var Zp = gp(441);

    function Tp() {
      let pp;
      return {
        onCreate(op) {
          pp = op
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(op, gp, Tp, zp, Op, Dp) {
          var ap, Bp;
          if ("Iron Chest" !== pp.getMetaInfo(Op).rootName) return;
          if (!pp.hasEffect(op, "Thief")) return;
          const Ip = pp.getBlockData(gp, Tp, zp);
          return pp.getPlayerDbId(op) !== (null === Ip || void 0 === Ip || null === (ap = Ip.persisted) || void 0 === ap || null === (Bp = ap.shared) || void 0 === Bp ? void 0 : Bp.ownerDbId) ? (pp.sendMessage(op, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Zp.E.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var zp = gp(3944),
      Op = gp(812);
    const Dp = 8.4,
      ap = 1e-4,
      Bp = .15,
      Ip = .04,
      lp = [.12, .04, .12],
      bp = 26,
      jp = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: ap,
        maxLifeTime: ap,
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
        blendMode: zp.e.Standard
      },
      qp = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: bp,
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
        blendMode: zp.e.Standard
      },
      Cp = [0, 0, 0],
      ip = [0, 0, 0];

    function Up(pp) {
      const op = new Map;
      let gp = null;

      function Zp(pp) {
        var op, gp;
        null === (op = pp.bubbles) || void 0 === op || op.stop(), null === (gp = pp.fish) || void 0 === gp || gp.stop()
      }

      function Tp(gp) {
        if (!gp.readDrawnPosition(pp, ip)) {
          for (const pp of op.values()) {
            var Zp;
            null === (Zp = pp.bubbles) || void 0 === Zp || Zp.setEmitRate(0)
          }
          return
        }
        const Tp = performance.now();
        for (const [pp, Op] of op) {
          var zp;
          if (null === (zp = Op.bubbles) || void 0 === zp || zp.setEmitRate(0), !gp.readDrawnPosition(pp, Cp)) continue;
          if (!((Cp[0] - ip[0]) ** 2 + (Cp[1] - ip[1]) ** 2 + (Cp[2] - ip[2]) ** 2 < 900)) continue;
          const op = Math.max(0, Op.biteAt - Tp),
            Zp = Op.approachDurationMs > 0 ? Math.min(1, 1 - op / Op.approachDurationMs) : 1,
            ap = (Op.approachDurationMs - op) / 1e3,
            Up = Op.phase + .25 * Math.sin(1.7 * ap + Op.phase),
            rp = Math.min(Op.approachDurationMs / 3e3 * 2.8, Dp) * (1 - Zp) * (1 + .15 * Math.sin(2.1 * ap + Op.phase)),
            dp = Math.min(1, 4 * (1 - Zp)),
            Vp = (.45 * Math.sin(4.1 * ap + Op.phase) + .18 * Math.sin(9.7 * ap + 2 * Op.phase)) * dp,
            vp = Cp[0] + Math.cos(Up) * rp - Math.sin(Up) * Vp,
            Sp = Math.ceil(Op.surfaceY),
            Rp = Cp[2] + Math.sin(Up) * rp + Math.cos(Up) * Vp,
            {
              fishAt: Fp,
              bubblesAt: Ap
            } = Op;
          Fp[0] = Ap[0] = vp, Fp[1] = Sp + Bp, Ap[1] = Sp + Ip, Fp[2] = Ap[2] = Rp, Op.fish ??= gp.createParticles(jp, {
            pos: Fp
          }), Op.fish.moveTo(Fp), Op.fish.emit(1), Op.bubbles ??= gp.createParticles(qp, {
            pos: Ap,
            half: lp
          }), Op.bubbles.moveTo(Ap), Op.bubbles.setEmitRate(bp + 32 * (.5 + .5 * Math.sin(9 * ap + Op.phase)) ** 4 + 13 * Zp)
        }
      }
      return {
        onCreate(pp) {
          gp = pp
        },
        onAfterRender() {
          gp && Tp(gp)
        },
        onClose() {
          for (const pp of op.values()) Zp(pp);
          op.clear(), gp = null
        },
        onReceivedMessageFromServer(pp, gp) {
          if (pp !== Op.v) return;
          const {
            hookId: Tp,
            waiting: zp
          } = gp;
          if (zp) op.has(Tp) || op.set(Tp, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + zp.remainingMs,
            approachDurationMs: zp.durationMs,
            surfaceY: zp.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const pp = op.get(Tp);
            pp && Zp(pp), op.delete(Tp)
          }
        }
      }
    }
    var rp = gp(7497),
      dp = gp(7482);

    function Vp(pp) {
      let op, gp = null,
        Zp = null;
      const Tp = () => {
        var pp;
        null === (pp = Zp) || void 0 === pp || pp(), Zp = null
      };
      return {
        onCreate(Zp) {
          op = Zp, gp = op.getClientOption(pp, "dialogue")
        },
        onAfterRender() {
          if (!op) return;
          const zp = op.getClientOption(pp, "dialogue");
          if (zp === gp) return;
          if (gp = zp, Tp(), !zp || !1 === zp.animateIn) return;
          const {
            plan: Op,
            synth: Dp
          } = (0, dp.d)(zp);
          Dp && (Zp = (0, rp.f)(Dp, Op.blips))
        },
        onClose: Tp
      }
    }
    var vp = gp(65280);
    const Sp = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Rp = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Fp = [0, 1, 2, 0, 2, 3];

    function Ap(pp, op, gp) {
      var Zp;
      let [Tp, zp, Op] = op;
      if (pp.hasPackModel("Furnace")) return null;
      const Dp = ((null !== (Zp = pp.getMetaInfo(gp).rot) && void 0 !== Zp ? Zp : 1) - 1) * Math.PI / 2,
        ap = Math.PI + Dp,
        Bp = Math.cos(ap),
        Ip = Math.sin(ap),
        lp = [];
      for (const [qp, Cp] of Sp) lp.push(qp * Bp, Cp, -qp * Ip);
      const bp = {
          positions: lp,
          indices: Fp,
          uvs: Rp
        },
        jp = [Tp + .5 + .51 * Math.sin(Dp), zp + .375, Op + .5 + .51 * Math.cos(Dp)];
      return pp.createGameMesh(bp, {
        kind: "furnaceFire"
      }, jp)
    }

    function yp(pp) {
      return Math.floor(pp / 200) % 3
    }

    function sp(pp, op, gp) {
      pp.setGameMesh(op, {
        uvOffset: [0, gp / 3]
      })
    }
    const Jp = [.12, .025, .12],
      Lp = [{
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
          blendMode: zp.e.Standard,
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
          blendMode: zp.e.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class kp {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(pp, op) {
        const gp = pp.getBlockId(op[0], op[1], op[2]);
        if ("Furnace" !== pp.getMetaInfo(gp).rootName) return;
        const Zp = performance.now();
        let Tp = this.smokes.find((pp => pp.pos[0] === op[0] && pp.pos[1] === op[1] && pp.pos[2] === op[2] && pp.SO === gp));
        if (Tp || (Tp = {
            pos: [op[0], op[1], op[2]],
            SO: gp,
            endMs: Zp,
            lastBurstMs: -1 / 0,
            pending: new Array(Lp.length).fill(0),
            fire: Ap(pp, op, gp)
          }, this.smokes.push(Tp), null !== Tp.fire && (sp(pp, Tp.fire, yp(Zp)), this.shownFireFrame = -1)), Tp.endMs = Zp + 6e3, this.smokes.length > 4) {
          const op = this.smokes.reduce(((pp, op) => op.endMs < pp.endMs ? op : pp));
          Mp(pp, op), this.smokes.splice(this.smokes.indexOf(op), 1)
        }
        Zp - Tp.lastBurstMs >= 300 && (Tp.lastBurstMs = Zp, Lp.forEach(((pp, op) => {
          Tp.pending[op] += pp.style.count
        })))
      }
      onAfterRender(pp, op) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const gp = performance.now();
        this.smokes = this.smokes.filter((op => {
          const [Zp, Tp, zp] = op.pos, Op = gp < op.endMs && pp.getBlockId(Zp, Tp, zp) === op.SO;
          return Op || Mp(pp, op), Op
        }));
        const Zp = yp(gp);
        if (Zp !== this.shownFireFrame) {
          this.shownFireFrame = Zp;
          for (const op of this.smokes) null !== op.fire && sp(pp, op.fire, Zp)
        }
        if (!pp.particlesEnabled()) {
          for (const pp of this.smokes) pp.pending.fill(0);
          return
        }
        const Tp = Math.min(op, 250) / 1e3;
        for (const zp of this.smokes) {
          const [op, Zp, Op] = zp.pos;
          if (0 !== pp.getBlockId(op, Zp + 1, Op)) {
            zp.pending.fill(0);
            continue
          }
          const Dp = (zp.endMs - gp) / 6e3,
            ap = this.centre;
          ap[0] = op + .5, ap[1] = Zp + 1.275, ap[2] = Op + .5, Lp.forEach(((op, gp) => {
            zp.pending[gp] += op.perSecond * Dp * Tp;
            const Zp = Math.floor(zp.pending[gp]);
            Zp > 0 && this.emit(pp, gp, ap, Zp) && (zp.pending[gp] -= Zp)
          }))
        }
      }
      dispose(pp) {
        for (const gp of this.smokes) Mp(pp, gp);
        this.smokes = [];
        for (const gp of null !== (op = this.puffers) && void 0 !== op ? op : []) {
          var op;
          gp.dispose()
        }
        this.puffers = null
      }
      emit(pp, op, gp, Zp) {
        return this.puffers ??= Lp.map((pp => {
          let {
            style: op,
            perSecond: gp
          } = pp;
          const Zp = (op.count / .3 + gp) * op.life[1];
          return new vp.h(op, Math.ceil(4 * Zp), Jp)
        })), this.puffers[op].emit(pp, gp, this.renderFrame, Zp)
      }
    }

    function Mp(pp, op) {
      null !== op.fire && (pp.disposeGameMesh(op.fire), op.fire = null)
    }

    function np() {
      let pp;
      const op = new kp;
      return {
        onCreate(op) {
          pp = op
        },
        onReceivedMessageFromServer(gp, Zp) {
          gp === Op.z && op.start(pp, Zp)
        },
        onAfterRender(gp) {
          op.onAfterRender(pp, gp)
        },
        onClose() {
          op.dispose(pp)
        }
      }
    }
    var Xp = gp(937),
      mp = gp(43706),
      Wp = gp(44550),
      cp = gp(44564);
    class Gp {
      constructor(pp, op, gp) {
        this.api = pp, this.wearer = op, this.name = gp, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Wp.e, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new wp(pp, {
          local: !1
        })
      }
      update(pp) {
        var op;
        const gp = (0, mp.g)(this.name);
        if (!gp) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === gp.model && this.madeFrom.scale === gp.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(gp.model, gp.scale), this.madeFrom = gp, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(pp.drawn && !pp.ownFirstPerson)) return this.trail.update(this.trailOf(gp), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Zp = this.motion.step({
          dt: pp.dt,
          feet: pp.feet,
          heading: pp.heading,
          headTopY: pp.headTopY + this.rise,
          tuning: gp,
          timeS: pp.timeS
        });
        this.model.setPose(Zp.pos, Zp.yaw + Math.PI), this.model.setClip(null !== (op = Zp.clip) && void 0 !== op ? op : null);
        const Tp = Zp.seated ? gp : null;
        Tp !== this.perchedWith && (this.perchedWith = Tp, this.setPerch()), this.setShown(!0), this.raiseNametag(gp.nametagRaise + this.rise), this.trail.update(this.trailOf(gp), "flying" === Zp.mode && Zp.moving ? Zp.pos : null, Zp.yaw)
      }
      allowTrail(pp) {
        this.trailAllowed = pp
      }
      wearOver(pp) {
        pp !== this.rise && (this.rise = pp, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(pp) {
        var op;
        return this.trailAllowed && null !== (op = pp.trail) && void 0 !== op ? op : null
      }
      raiseNametag(pp) {
        pp !== this.raised && (this.raised = pp, this.api.setNametagOffset(this.wearer, pp))
      }
      freeModel() {
        var pp;
        null === (pp = this.model) || void 0 === pp || pp.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var pp;
        const op = this.perchedWith;
        var gp;
        if (!op) return void(null === (gp = this.model) || void 0 === gp || gp.setPerch(null));
        const [Zp, Tp, zp] = op.perchOffset;
        null === (pp = this.model) || void 0 === pp || pp.setPerch({
          uz: this.wearer,
          offset: [Zp, Tp + this.rise, zp],
          yaw: op.yawOffset
        })
      }
      setShown(pp) {
        this.model && pp !== this.shown && (this.shown = pp, this.model.setVisible(pp))
      }
    }
    class wp {
      constructor(pp, op) {
        this.api = pp, this.opts = op, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== op;
        if (pp !== this.madeFrom && this.stop(), !pp) return;
        const Tp = Zp && null !== op;
        if (op) {
          const {
            centre: Zp
          } = this;
          if ((0, Wp.p)(Zp, op, pp.offset, Math.sin(gp), Math.cos(gp)), this.particles) this.particles.moveTo(Zp, this.half);
          else if (Tp) {
            const op = (0, cp.c)(pp);
            this.half = op.half, this.particles = this.api.createParticles({
              ...op.opts,
              isLocal: this.opts.local
            }, {
              pos: Zp,
              half: op.half
            }), this.madeFrom = pp, this.emitting = !0
          }
        }
        this.particles && Tp !== this.emitting && (this.emitting = Tp, this.particles.setEmitRate(Tp ? pp.particles.emitRate : 0))
      }
      stop() {
        var pp;
        null === (pp = this.particles) || void 0 === pp || pp.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Pp {
      constructor(pp, op) {
        this.name = op, this.particles = void 0, this.particles = new wp(pp, {
          local: !0
        })
      }
      update(pp) {
        const op = (0, mp.d)(this.name),
          gp = null !== op && (pp.ownFirstPerson ? op.ownInFirstPerson : pp.drawn);
        this.particles.update(op, pp.placed ? pp.feet : null, pp.heading, gp)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Hp = .25,
      Yp = 48,
      xp = 4,
      Qp = 24,
      Ep = 12,
      hp = 12,
      tp = .6,
      ep = 1 / Xp.e.playerEyeToHeightRatio;

    function fp(pp, op, gp) {
      const Zp = pp.filter((pp => pp[op] <= Yp));
      return Zp.sort(((pp, gp) => pp[op] - gp[op])), new Set(Zp.slice(0, gp).map((pp => pp.id)))
    }

    function Kp() {
      let pp;
      const op = new Map;
      let gp = 0,
        Zp = 0;
      const Tp = [0, 0, 0],
        zp = {
          feet: Tp,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Op(pp) {
        var op, gp;
        null === (op = pp.pet) || void 0 === op || op.dispose(), null === (gp = pp.aura) || void 0 === gp || gp.stop()
      }

      function Dp(op, gp) {
        var Zp, Op;
        const {
          id: Dp
        } = op, ap = pp.readDrawnPosition(Dp, Tp) ? pp.getDrawnHeading(Dp) : null, Bp = null === ap ? null : pp.getDrawnEyeHeight(Dp);
        if (zp.placed = null !== ap && null !== Bp, null === ap || null === Bp) zp.drawn = !1, zp.ownFirstPerson = !1;
        else {
          const op = gp.cameraPosition;
          zp.heading = ap, zp.headTopY = Tp[1] + Bp * ep, zp.drawn = pp.isAlive(Dp) && pp.isEntityDrawn(Dp), zp.ownFirstPerson = pp.isLocalPlayer(Dp) && pp.isAlive(Dp) && Math.hypot(op[0] - Tp[0], op[1] - Tp[1] - Bp, op[2] - Tp[2]) < tp
        }
        null === (Zp = op.pet) || void 0 === Zp || Zp.update(zp), null === (Op = op.aura) || void 0 === Op || Op.update(zp)
      }
      return {
        onCreate(op) {
          pp = op
        },
        onAfterRender(ap, Bp) {
          const Ip = ap / 1e3;
          Zp += Ip, gp -= Ip, gp <= 0 && (gp = Hp, function(gp) {
            const Zp = [];
            for (const Op of pp.getPlayerIds()) {
              const zp = pp.getPlayerCosmetics(Op);
              if (!zp) continue;
              const Dp = void 0 !== zp.pet && (0, mp.g)(zp.pet) ? zp.pet : null,
                ap = void 0 !== zp.aura && (0, mp.d)(zp.aura) ? zp.aura : null;
              if (null === Dp && null === ap || !pp.readDrawnPosition(Op, Tp)) continue;
              const Bp = Math.hypot(Tp[0] - gp[0], Tp[1] - gp[1], Tp[2] - gp[2]),
                Ip = op.get(Op);
              Zp.push({
                id: Op,
                pet: Dp,
                aura: ap,
                rise: null === Dp ? 0 : (0, Wp.i)(zp, (op => pp.isArmourPartWorn(Op, op))),
                petDist: null === Dp ? 1 / 0 : Bp - (null !== Ip && void 0 !== Ip && Ip.pet ? xp : 0),
                auraDist: null === ap ? 1 / 0 : Bp - (null !== Ip && void 0 !== Ip && Ip.aura ? xp : 0)
              })
            }
            const zp = fp(Zp, "petDist", Qp),
              Dp = pp.particlesEnabled(),
              ap = Dp ? fp(Zp, "auraDist", Ep) : new Set,
              Bp = Dp ? fp(Zp.filter((pp => {
                var op;
                return null !== pp.pet && zp.has(pp.id) && void 0 !== (null === (op = (0, mp.g)(pp.pet)) || void 0 === op ? void 0 : op.trail)
              })), "petDist", hp) : new Set,
              Ip = new Set;
            for (const {
                id: Tp,
                pet: Op,
                aura: dp,
                rise: Vp
              }
              of Zp) {
              var lp, bp, jp, qp, Cp;
              const gp = null !== (lp = op.get(Tp)) && void 0 !== lp ? lp : {
                  id: Tp,
                  pet: null,
                  aura: null
                },
                Zp = zp.has(Tp) ? Op : null,
                Dp = ap.has(Tp) ? dp : null;
              var ip, Up, rp;
              (null === (bp = gp.pet) || void 0 === bp ? void 0 : bp.name) !== Zp ? (null === (ip = gp.pet) || void 0 === ip || ip.dispose(), gp.pet = null === Zp ? null : new Gp(pp, Tp, Zp)) : null === (Up = gp.pet) || void 0 === Up || Up.refreshNametag(), null === (jp = gp.pet) || void 0 === jp || jp.wearOver(Vp), null === (qp = gp.pet) || void 0 === qp || qp.allowTrail(Bp.has(Tp)), (null === (Cp = gp.aura) || void 0 === Cp ? void 0 : Cp.name) !== Dp && (null === (rp = gp.aura) || void 0 === rp || rp.stop(), gp.aura = null === Dp ? null : new Pp(pp, Dp)), (gp.pet || gp.aura) && (op.set(Tp, gp), Ip.add(Tp))
            }
            for (const [pp, Tp] of op) Ip.has(pp) || (Op(Tp), op.delete(pp))
          }(Bp.cameraPosition)), zp.dt = Ip, zp.timeS = Zp;
          for (const pp of op.values()) Dp(pp, Bp)
        },
        onClose() {
          for (const pp of op.values()) Op(pp);
          op.clear()
        }
      }
    }
    var Np = gp(11677);
    const po = "skyblockLoot",
      oo = "autoPickupClick";
    var go = gp(2246);

    function Zo(pp, op) {
      return [{
        timeFraction: 0,
        minColor: [255 * pp[0], 255 * pp[1], 255 * pp[2], 1],
        maxColor: [255 * op[0], 255 * op[1], 255 * op[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const To = [0, 0, 0],
      zo = {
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
        dir1: To,
        dir2: To,
        blendMode: zp.e.OneOne
      },
      Oo = {
        ...zo,
        colorGradients: Zo([1, .88, .38], [1, .65, .15])
      },
      Do = {
        ...zo,
        colorGradients: Zo([.55, .95, 1], [.9, 1, 1])
      },
      ao = [.5, .5, .5],
      Bo = {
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
        colorGradients: Zo([1, .12, .12], [1, .35, .2]),
        blendMode: zp.e.OneOne
      };
    class Io {
      constructor() {
        this.drops = new Map
      }
      yl(pp, op) {
        if ("overflowFlash" === op.kind) {
          const [gp, Zp, Tp] = op.position, zp = pp.createParticles(Bo, {
            pos: [gp, Zp, Tp],
            half: ao
          });
          return zp.emit(18), void zp.stop()
        }
        this.drops.has(op.itemId) || this.drops.set(op.itemId, {
          owner: op.owner,
          cosmetic: op.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Ll(pp) {
        if (0 === this.drops.size) return;
        const op = performance.now(),
          gp = pp.getCameraPosition();
        let Zp = 0;
        for (const zp of this.drops.values()) null !== zp.particles && Zp++;
        for (const [zp, Op] of this.drops) {
          const Dp = pp.getPositionView(zp);
          if (null === Dp) {
            var Tp;
            if (Op.seen || op - Op.markedAt > 5e3) null !== Op.particles && Zp--, null === (Tp = Op.particles) || void 0 === Tp || Tp.stop(), this.drops.delete(zp);
            continue
          }
          Op.cosmetic || !pp.isLocalPlayer(Op.owner) || Op.pickupDelayCleared || (pp.clearPickupDelay(zp), Op.pickupDelayCleared = !0);
          const ap = Op.lastPosition,
            Bp = Op.seen && (Dp[0] - ap[0]) ** 2 + (Dp[1] - ap[1]) ** 2 + (Dp[2] - ap[2]) ** 2 > 4e-4,
            Ip = (Dp[0] - gp[0]) ** 2 + (Dp[1] - gp[1]) ** 2 + (Dp[2] - gp[2]) ** 2 < 2025;
          Op.seen = !0, ap[0] = Dp[0], ap[1] = Dp[1], ap[2] = Dp[2], Bp && (Op.lastMovingAt = op), null !== Op.particles && (!Ip || op - Op.lastMovingAt > 500) && (Op.particles.stop(), Op.particles = null, Zp--), Bp && Ip && null === Op.particles && Zp < 32 && (Op.particles = pp.createParticles(Op.cosmetic ? Do : Oo, {
            pos: Dp
          }), Zp++), null !== Op.particles && (Op.particles.moveTo(Dp), Op.particles.setEmitRate(Bp ? 12 : 0)), !Bp && null === Op.particles && op - Math.max(Op.lastMovingAt, Op.markedAt) > 2e3 && this.drops.delete(zp)
        }
      }
      dispose() {
        for (const op of this.drops.values()) {
          var pp;
          null === (pp = op.particles) || void 0 === pp || pp.stop()
        }
        this.drops.clear()
      }
    }
    const bo = new Set;

    function jo() {
      let pp;
      const op = new Io;
      return {
        onCreate(op) {
          pp = op
        },
        onReceivedMessageFromServer(gp, Zp) {
          if (gp === po) op.yl(pp, Zp);
          else if (gp === oo) {
            const pp = Zp,
              op = `${pp.id}|${pp.value}`;
            bo.has(op) || (bo.add(op), (0, go.f)({
              id: pp.id,
              value: pp.value
            }))
          }
        },
        Ll() {
          op.Ll(pp)
        },
        onClose() {
          op.dispose()
        }
      }
    }
    var qo = gp(65286),
      Co = gp(41712);
    const io = "worldBuilderSelection";
    var Uo = gp(44392),
      ro = gp(65295);
    const Vo = .06,
      vo = .02,
      So = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Ro = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      Fo = (Uo.l + vo) / Uo.l,
      Ao = (0, Uo.d)().map((pp => {
        let [op, gp, Zp, Tp, zp, Op] = pp;
        return [op * Fo, gp * Fo, Zp * Fo, Tp * Fo, zp * Fo, Op * Fo]
      })),
      yo = [{
        rgb: [1, .45, .35],
        alpha: Uo.o
      }, {
        rgb: [.35, .65, 1],
        alpha: Uo.o
      }];

    function so() {
      let pp, op = [];
      const gp = [null, null];

      function Tp(op, Zp) {
        const Tp = gp[op];
        null !== Tp ? pp.setGameMesh(Tp, Zp ? {
          anchor: Zp,
          visible: !0
        } : {
          visible: !1
        }) : Zp && (gp[op] = (0, ro.o)(pp, Ao, yo[op], Zp))
      }
      return {
        onCreate(op) {
          pp = op
        },
        onReceivedMessageFromServer(gp, zp) {
          gp === io && function(gp) {
            let [zp, Op] = gp;
            for (const Zp of op) pp.disposeGameMesh(Zp);
            if (op = [], zp && Op) {
              const {
                low: gp,
                high: Tp
              } = (0, Zp.Tb)(zp, Op), Dp = [Tp[0] + 1, Tp[1] + 1, Tp[2] + 1], ap = [(gp[0] + Dp[0]) / 2, (gp[1] + Dp[1]) / 2, (gp[2] + Dp[2]) / 2], Bp = [Dp[0] - gp[0] + 2 * vo, Dp[1] - gp[1] + 2 * vo, Dp[2] - gp[2] + 2 * vo];
              op = [(0, ro.n)(pp, [
                [ap, Bp]
              ], Ro), (0, ro.n)(pp, (0, ro.r)(gp, Dp, Vo), So)]
            }
            Tp(0, zp), Tp(1, (0, Co.g)(zp, Op) ? null : Op)
          }(zp)
        }
      }
    }

    function Jo(pp, op, gp, Zp) {
      return {
        cosmeticCompanions: Kp(),
        dialogue: Vp(Zp.localPlayerId),
        fishing: Up(Zp.localPlayerId),
        furnaceSmoke: np(),
        ironChest: Tp(),
        lavaParticles: (0, qo.d)(Zp.localPlayerId),
        localBlockBroken: (0, Np.c)(),
        magnetLoot: jo(),
        worldBuilderSelection: so()
      }
    }

    function Lo(pp, op) {
      for (const Tp of [pp, ...null !== op && void 0 !== op ? op : []]) try {
        var gp;
        null === Tp || void 0 === Tp || null === (gp = Tp.onClose) || void 0 === gp || gp.call(Tp)
      } catch (Zp) {
        console.error("Error in client onClose callback", Zp)
      }
    }
  },
  65295: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      f: () => Op,
      j: () => Dp,
      m: () => Bp,
      n: () => lp,
      o: () => bp,
      r: () => Ip
    });
    const Zp = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Tp = [0, 1, 2, 0, 2, 3],
      zp = [4, 5];

    function Op(pp, op, gp, Zp, Tp) {
      for (let Op = 0; Op < 6; Op++) zp.includes(Op) === Tp && jp(pp, op, gp, Zp, Op)
    }

    function Dp(pp, op, gp, Zp) {
      for (let Tp = 0; Tp < 6; Tp++) jp(pp, op, gp, Zp, Tp)
    }

    function ap(pp, op, gp, Zp, Tp) {
      for (let zp = 0; zp < 3; zp++) {
        const [Op, ap] = [(zp + 1) % 3, (zp + 2) % 3];
        for (const Bp of [-1, 1])
          for (const Ip of [-1, 1]) {
            const lp = [gp[0], gp[1], gp[2]];
            lp[Op] += Bp * Zp[Op] / 2, lp[ap] += Ip * Zp[ap] / 2;
            const bp = [Tp, Tp, Tp];
            bp[zp] = Zp[zp] + Tp, Dp(pp, op, lp, bp)
          }
      }
    }

    function Bp(pp, op, gp, zp, Op) {
      for (let Dp = 0; Dp < 6; Dp++)
        for (const ap of [0, 1]) {
          const [Bp, Ip, lp] = [ap + 2, ap + 1, (ap + 3) % 4], bp = pp.length / 3;
          for (const [op, Tp] of [
              [ap, Ip],
              [Bp, Ip],
              [Bp, lp],
              [ap, lp]
            ])
            for (let ap = 0; ap < 3; ap++) {
              const Bp = Zp[3 * (4 * Dp + op) + ap],
                Ip = Zp[3 * (4 * Dp + Tp) + ap];
              pp.push((Bp + (Ip - Bp) * Op) * zp / 2 + gp[ap])
            }
          for (const pp of Tp) op.push(bp + pp)
        }
    }

    function Ip(pp, op, gp) {
      const Zp = [op[0] - pp[0], op[1] - pp[1], op[2] - pp[2]],
        Tp = [(pp[0] + op[0]) / 2, (pp[1] + op[1]) / 2, (pp[2] + op[2]) / 2],
        zp = [];
      for (let Op = 0; Op < 3; Op++) {
        const Dp = (Op + 1) % 3,
          ap = (Op + 2) % 3;
        for (const Bp of [pp[Dp], op[Dp]])
          for (const Ip of [pp[ap], op[ap]]) {
            const pp = [0, 0, 0],
              op = [gp, gp, gp];
            pp[Op] = Tp[Op], op[Op] = Zp[Op] + gp, pp[Dp] = Bp, pp[ap] = Ip, zp.push([pp, op])
          }
      }
      return zp
    }

    function lp(pp, op, gp) {
      const Zp = op[0][0],
        Tp = [],
        zp = [];
      for (const [Op, ap] of op) Dp(Tp, zp, [Op[0] - Zp[0], Op[1] - Zp[1], Op[2] - Zp[2]], ap);
      return pp.createGameMesh({
        positions: Tp,
        indices: zp
      }, gp, Zp)
    }

    function bp(pp, op, gp, Zp) {
      const Tp = [],
        zp = [];
      for (const [Op, ap, Bp, Ip, lp, bp] of op) Dp(Tp, zp, [Ip + .5, lp + .5, bp + .5], [Op, ap, Bp]);
      return pp.createGameMesh({
        positions: Tp,
        indices: zp
      }, gp, Zp)
    }

    function jp(pp, op, gp, zp, Op) {
      let [Dp, ap, Bp] = gp, [Ip, lp, bp] = zp;
      const jp = pp.length / 3;
      for (let Tp = 4 * Op; Tp < 4 * Op + 4; Tp++) pp.push(Zp[3 * Tp] * Ip / 2 + Dp, Zp[3 * Tp + 1] * lp / 2 + ap, Zp[3 * Tp + 2] * bp / 2 + Bp);
      for (const Zp of Tp) op.push(jp + Zp)
    }
  },
  11677: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      e: () => Tp
    });
    var Zp = gp(20);
    const Tp = "localBlockBroken";

    function zp() {
      return {
        onPlayerChangeBlock(pp, op, gp, zp, Op, Dp) {
          "Air" === Dp && Zp.e.Zl(Tp)
        }
      }
    }
  },
  41712: (pp, op, gp) => {
    function Zp(pp, op) {
      return null === pp || null === op ? pp === op : pp[0] === op[0] && pp[1] === op[1] && pp[2] === op[2]
    }

    function Tp(pp) {
      return [pp[0] + .5, pp[1] + .5, pp[2] + .5]
    }
    gp.d(op, {
      e: () => Tp,
      g: () => Zp
    })
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);