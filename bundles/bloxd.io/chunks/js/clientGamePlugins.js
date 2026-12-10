export const id = 37;
export const ids = [37];
export const modules = {
  43275: (ff, tf, If) => {
    If.d(tf, {
      b: () => Df,
      e: () => bf,
      f: () => df,
      j: () => ef,
      m: () => nf,
      q: () => Ef,
      s: () => af
    });
    const bf = 1.001,
      ef = .501,
      Lf = .025,
      nf = .75,
      Ef = .375,
      af = 1 - (1 - nf) / (1 - Ef);
    const df = .08,
      sf = 4;

    function Df() {
      const ff = ef,
        tf = Lf,
        If = ff - tf / 2,
        bf = (2 * ff - 2 * tf) / (2 * sf - 1),
        nf = [];
      for (const ef of [-If, If])
        for (const Lf of [-If, If])
          for (let If = 0; If < sf; If++) {
            const Ef = -ff + tf + bf * (2 * If + .5);
            nf.push([bf, tf, tf, Ef, ef, Lf]), nf.push([tf, bf, tf, ef, Ef, Lf]), nf.push([tf, tf, bf, ef, Lf, Ef])
          }
      for (const ef of [-If, If])
        for (const ff of [-If, If])
          for (const bf of [-If, If]) nf.push([tf, tf, tf, ef, ff, bf]);
      return nf
    }
  },
  43475: (ff, tf, If) => {
    function bf(ff) {
      return void 0 === ff ? void 0 : [ff[0], ff[1], ff[2]]
    }

    function ef(ff) {
      const tf = ff.particles;
      return {
        opts: {
          texture: tf.texture,
          capacity: tf.capacity,
          minLifeTime: tf.minLifeTime,
          maxLifeTime: tf.maxLifeTime,
          minSize: tf.minSize,
          maxSize: tf.maxSize,
          minEmitPower: tf.minEmitPower,
          maxEmitPower: tf.maxEmitPower,
          emitRate: tf.emitRate,
          gravity: bf(tf.gravity),
          dir1: bf(tf.dir1),
          dir2: bf(tf.dir2),
          colorGradients: tf.colorGradients,
          blendMode: tf.blendMode
        },
        half: [tf.width / 2, tf.height / 2, tf.depth / 2]
      }
    }
    If.d(tf, {
      e: () => ef
    })
  },
  43472: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      h: () => bf
    });
    const bf = 130,
      ef = {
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
  42592: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      f: () => Ef
    });
    var bf = If(125);
    const ef = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Lf = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nf = ef;
    new Map, new Map, new Map;

    function Ef(ff) {
      var tf;
      return null !== (tf = (0, bf.c)(Lf, ff)) && void 0 !== tf ? tf : null
    }

    function af(ff) {
      var tf;
      return null !== (tf = (0, bf.c)(nf, ff)) && void 0 !== tf ? tf : null
    }
  },
  43465: (ff, tf, If) => {
    If.d(tf, {
      d: () => af,
      e: () => sf,
      g: () => df,
      h: () => zf
    });
    var bf = If(125),
      ef = If(3019),
      Lf = If(43472);
    const nf = {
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
      Ef = ["hat", "head"];
    class af {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ff, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.uo = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ff) {
        var tf;
        const {
          feet: If,
          heading: bf,
          tuning: ef
        } = ff, Lf = Math.min(Math.max(ff.dt, 0), .1), {
          pose: nf,
          uo: Ef,
          target: af
        } = this;
        if (this.started && Lf > 0) {
          const ff = Math.hypot(If[0] - this.lastFeet[0], If[1] - this.lastFeet[1], If[2] - this.lastFeet[2]);
          this.speed += (ff / Lf - this.speed) * Math.min(Lf / .15, 1)
        }
        this.lastFeet[0] = If[0], this.lastFeet[1] = If[1], this.lastFeet[2] = If[2];
        const sf = this.speed > .3;
        this.stillS = sf ? 0 : this.stillS + Lf;
        const Df = this.stillS >= .6 && !this.tricking(ef) ? "perched" : "flying";
        "flying" === Df && "perched" === nf.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Lf, this.stepTrick(ef, "flying" === Df && sf && this.sinceTakeOffS >= .4, Lf), nf.mode = Df, nf.moving = sf;
        const uf = Math.sin(bf),
          Xf = Math.cos(bf);
        "perched" === Df ? (zf(af, If, ef.perchOffset, uf, Xf), af[1] += ff.headTopY - If[1]) : (zf(af, If, ef.followOffset, uf, Xf), af[1] += df(ef, ff.timeS));
        const {
          pos: of
        } = nf, Cf = Math.hypot(af[0] - of [0], af[1] - of [1], af[2] - of [2]);
        if (!this.started || Cf > 8 || "perched" === Df && (this.perchLocked || Cf < .05)) this.perchLocked = this.started && "perched" === Df, of [0] = af[0], of [1] = af[1], of [2] = af[2], Ef[0] = Ef[1] = Ef[2] = 0;
        else {
          const ff = ef.followStiffness;
          for (let tf = 0; tf < 3; tf++) Ef[tf] += (ff * ff * (af[tf] - of [tf]) - 2 * ff * Ef[tf]) * Lf, of [tf] += Ef[tf] * Lf
        }
        const wf = bf + ef.yawOffset;
        var Uf;
        return this.started ? nf.yaw += ((Uf = wf - nf.yaw) - 2 * Math.PI * Math.round(Uf / (2 * Math.PI))) * Math.min(8 * Lf, 1) : nf.yaw = wf, this.started = !0, nf.seated = "perched" === Df && this.perchLocked, nf.clip = null === (tf = ef.clips) || void 0 === tf ? void 0 : tf[this.gL(Df, ef)], nf
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ff) {
        return void 0 !== ff.trick && this.trickS < ff.trick.lengthS
      }
      stepTrick(ff, tf, If) {
        var bf;
        this.trickS += If;
        const {
          trick: ef
        } = ff;
        ef && void 0 !== (null === (bf = ff.clips) || void 0 === bf ? void 0 : bf.trick) && tf && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(ef)), this.untilTrickS -= If, this.untilTrickS <= 0 && !this.tricking(ff) && (this.trickS = 0, this.untilTrickS = this.trickGap(ef)))
      }
      trickGap(ff) {
        let {
          minGapS: tf,
          maxGapS: If
        } = ff;
        return tf + (If - tf) * this.random()
      }
      gL(ff, tf) {
        return "perched" === ff ? this.perchLocked ? "perch" : "land" : this.tricking(tf) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function df(ff, tf) {
      return ff.bobAmplitude * Math.sin(2 * Math.PI * ff.bobHz * tf)
    }

    function sf(ff, tf) {
      let If = Lf.h;
      for (const Lf of Ef) {
        const Ef = ff[Lf];
        if (void 0 === Ef) continue;
        const af = (0, bf.c)(nf[Lf], Ef);
        void 0 !== af && af > If && !Df((0, bf.c)(ef.e[Lf], Ef), tf) && (If = af)
      }
      return (If - Lf.h) / 64
    }

    function Df(ff, tf) {
      var If;
      const bf = null !== (If = null === ff || void 0 === ff ? void 0 : ff.attachments) && void 0 !== If ? If : [];
      return bf.length > 0 && bf.every((ff => {
        var If, bf;
        return null !== (If = null === (bf = ff.hideOnArmourPartsEquip) || void 0 === bf ? void 0 : bf.some(tf)) && void 0 !== If && If
      }))
    }

    function zf(ff, tf, If, bf, ef) {
      const [Lf, nf, Ef] = If;
      ff[0] = tf[0] + Lf * ef + Ef * bf, ff[1] = tf[1] + nf, ff[2] = tf[2] - Lf * bf + Ef * ef
    }
  },
  7028: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      c: () => Df
    });
    var bf = If(7033),
      ef = If(22);
    const Lf = .25,
      nf = .85,
      Ef = .02,
      af = .01;

    function df(ff, tf, If, bf, ef, Lf, Ef) {
      const {
        waveform: af,
        pitchHz: df,
        attackMs: sf,
        releaseMs: Df,
        lowpassHz: zf
      } = If, uf = ef + bf.durationMs / 1e3, Xf = df * 2 ** (bf.semitones / 12), of = ff.createOscillator();
      of.type = af, of.frequency.setValueAtTime(Xf, ef), of.frequency.exponentialRampToValueAtTime(Xf * 2 ** (bf.glideSemitones / 12), uf);
      const Cf = ef + Math.min(sf, bf.durationMs) / 1e3,
        wf = ff.createGain();
      wf.gain.setValueAtTime(0, ef), wf.gain.linearRampToValueAtTime(Lf, Cf), wf.gain.linearRampToValueAtTime(Lf * nf, Math.max(Cf, uf - Df / 1e3)), wf.gain.linearRampToValueAtTime(0, uf);
      const Uf = [of];
      if (null !== zf) {
        const tf = ff.createBiquadFilter();
        tf.type = "lowpass", tf.frequency.value = zf, Uf.push(tf)
      }
      Uf.push(wf, tf);
      for (let nf = 1; nf < Uf.length; nf++) Uf[nf - 1].connect(Uf[nf]);
      return of.onended = () => {
        for (const ff of Uf.slice(0, -1)) ff.disconnect();
        Ef()
      }, of.start(ef), of.stop(uf), of
    }

    function sf(ff, tf, If, bf, ef, nf) {
      if (0 === bf.length) return nf(), () => {};
      const sf = Lf * If.volume * ef,
        Df = ff.createGain();
      Df.connect(tf);
      const zf = ff.currentTime + Ef,
        uf = new Set;
      for (const Lf of bf) {
        const tf = df(ff, Df, If, Lf, zf + Lf.atMs / 1e3, sf * Lf.level, (() => {
          uf.delete(tf), 0 === uf.size && (Df.disconnect(), nf())
        }));
        uf.add(tf)
      }
      return () => {
        const tf = ff.currentTime;
        Df.gain.setTargetAtTime(0, tf, af);
        for (const ff of uf) try {
          ff.stop(tf + 5 * af)
        } catch {}
      }
    }

    function Df(ff, tf) {
      var If;
      const Lf = bf.Howler.ctx,
        nf = bf.Howler.masterGain;
      if (!Lf || !nf || !ef.c.get("soundOnFromAd")) return () => {};
      const Ef = bf.Howler;
      return null === (If = Ef._autoResume) || void 0 === If || If.call(Ef), sf(Lf, nf, ff, tf, ef.c.get("soundVolume"), (() => {
        var ff;
        null === (ff = Ef._autoSuspend) || void 0 === ff || ff.call(Ef)
      }))
    }
  },
  64086: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      closeClientGame: () => Yt,
      createDefaultClientPlugins: () => Qt
    });
    var bf = If(452);

    function ef() {
      let ff;
      return {
        onCreate(tf) {
          ff = tf
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(tf, If, ef, Lf, nf, Ef) {
          var af, df;
          if ("Iron Chest" !== ff.getMetaInfo(nf).rootName) return;
          if (!ff.hasEffect(tf, "Thief")) return;
          const sf = ff.getBlockData(If, ef, Lf);
          return ff.getPlayerDbId(tf) !== (null === sf || void 0 === sf || null === (af = sf.persisted) || void 0 === af || null === (df = af.shared) || void 0 === df ? void 0 : df.ownerDbId) ? (ff.sendMessage(tf, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: bf.z.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Lf = If(3658),
      nf = If(755);
    const Ef = 8.4,
      af = 1e-4,
      df = .15,
      sf = .04,
      Df = [.12, .04, .12],
      zf = 26,
      uf = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: af,
        maxLifeTime: af,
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
        blendMode: Lf.f.Standard
      },
      Xf = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: zf,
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
        blendMode: Lf.f.Standard
      },
      of = [0, 0, 0],
      Cf = [0, 0, 0];

    function wf(ff) {
      const tf = new Map;
      let If = null;

      function bf(ff) {
        var tf, If;
        null === (tf = ff.bubbles) || void 0 === tf || tf.stop(), null === (If = ff.fish) || void 0 === If || If.stop()
      }

      function ef(If) {
        if (!If.readDrawnPosition(ff, Cf)) {
          for (const ff of tf.values()) {
            var bf;
            null === (bf = ff.bubbles) || void 0 === bf || bf.setEmitRate(0)
          }
          return
        }
        const ef = performance.now();
        for (const [ff, nf] of tf) {
          var Lf;
          if (null === (Lf = nf.bubbles) || void 0 === Lf || Lf.setEmitRate(0), !If.readDrawnPosition(ff, of)) continue;
          if (!((of [0] - Cf[0]) ** 2 + (of [1] - Cf[1]) ** 2 + (of [2] - Cf[2]) ** 2 < 900)) continue;
          const tf = Math.max(0, nf.biteAt - ef),
            bf = nf.approachDurationMs > 0 ? Math.min(1, 1 - tf / nf.approachDurationMs) : 1,
            af = (nf.approachDurationMs - tf) / 1e3,
            wf = nf.phase + .25 * Math.sin(1.7 * af + nf.phase),
            Uf = Math.min(nf.approachDurationMs / 3e3 * 2.8, Ef) * (1 - bf) * (1 + .15 * Math.sin(2.1 * af + nf.phase)),
            Jf = Math.min(1, 4 * (1 - bf)),
            rf = (.45 * Math.sin(4.1 * af + nf.phase) + .18 * Math.sin(9.7 * af + 2 * nf.phase)) * Jf,
            Tf = of [0] + Math.cos(wf) * Uf - Math.sin(wf) * rf,
            Of = Math.ceil(nf.surfaceY),
            kf = of [2] + Math.sin(wf) * Uf + Math.cos(wf) * rf,
            {
              fishAt: Kf,
              bubblesAt: lf
            } = nf;
          Kf[0] = lf[0] = Tf, Kf[1] = Of + df, lf[1] = Of + sf, Kf[2] = lf[2] = kf, nf.fish ??= If.createParticles(uf, {
            pos: Kf
          }), nf.fish.moveTo(Kf), nf.fish.emit(1), nf.bubbles ??= If.createParticles(Xf, {
            pos: lf,
            half: Df
          }), nf.bubbles.moveTo(lf), nf.bubbles.setEmitRate(zf + 32 * (.5 + .5 * Math.sin(9 * af + nf.phase)) ** 4 + 13 * bf)
        }
      }
      return {
        onCreate(ff) {
          If = ff
        },
        onAfterRender() {
          If && ef(If)
        },
        onClose() {
          for (const ff of tf.values()) bf(ff);
          tf.clear(), If = null
        },
        onReceivedMessageFromServer(ff, If) {
          if (ff !== nf.x) return;
          const {
            hookId: ef,
            waiting: Lf
          } = If;
          if (Lf) tf.has(ef) || tf.set(ef, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Lf.remainingMs,
            approachDurationMs: Lf.durationMs,
            surfaceY: Lf.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ff = tf.get(ef);
            ff && bf(ff), tf.delete(ef)
          }
        }
      }
    }
    var Uf = If(7028),
      Jf = If(7015);

    function rf(ff) {
      let tf, If = null,
        bf = null;
      const ef = () => {
        var ff;
        null === (ff = bf) || void 0 === ff || ff(), bf = null
      };
      return {
        onCreate(bf) {
          tf = bf, If = tf.getClientOption(ff, "dialogue")
        },
        onAfterRender() {
          if (!tf) return;
          const Lf = tf.getClientOption(ff, "dialogue");
          if (Lf === If) return;
          if (If = Lf, ef(), !Lf || !1 === Lf.animateIn) return;
          const {
            plan: nf,
            synth: Ef
          } = (0, Jf.f)(Lf);
          Ef && (bf = (0, Uf.c)(Ef, nf.blips))
        },
        onClose: ef
      }
    }
    var Tf = If(64095);
    const Of = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      kf = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Kf = [0, 1, 2, 0, 2, 3];

    function lf(ff, tf, If) {
      var bf;
      let [ef, Lf, nf] = tf;
      if (ff.hasPackModel("Furnace")) return null;
      const Ef = ((null !== (bf = ff.getMetaInfo(If).rot) && void 0 !== bf ? bf : 1) - 1) * Math.PI / 2,
        af = Math.PI + Ef,
        df = Math.cos(af),
        sf = Math.sin(af),
        Df = [];
      for (const [Xf, of] of Of) Df.push(Xf * df, of, -Xf * sf);
      const zf = {
          positions: Df,
          indices: Kf,
          uvs: kf
        },
        uf = [ef + .5 + .51 * Math.sin(Ef), Lf + .375, nf + .5 + .51 * Math.cos(Ef)];
      return ff.createGameMesh(zf, {
        kind: "furnaceFire"
      }, uf)
    }

    function Bf(ff) {
      return Math.floor(ff / 200) % 3
    }

    function Qf(ff, tf, If) {
      ff.setGameMesh(tf, {
        uvOffset: [0, If / 3]
      })
    }
    const Yf = [.12, .025, .12],
      Af = [{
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
          blendMode: Lf.f.Standard,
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
          blendMode: Lf.f.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Sf {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ff, tf) {
        const If = ff.getBlockId(tf[0], tf[1], tf[2]);
        if ("Furnace" !== ff.getMetaInfo(If).rootName) return;
        const bf = performance.now();
        let ef = this.smokes.find((ff => ff.pos[0] === tf[0] && ff.pos[1] === tf[1] && ff.pos[2] === tf[2] && ff.Rc === If));
        if (ef || (ef = {
            pos: [tf[0], tf[1], tf[2]],
            Rc: If,
            endMs: bf,
            lastBurstMs: -1 / 0,
            pending: new Array(Af.length).fill(0),
            fire: lf(ff, tf, If)
          }, this.smokes.push(ef), null !== ef.fire && (Qf(ff, ef.fire, Bf(bf)), this.shownFireFrame = -1)), ef.endMs = bf + 6e3, this.smokes.length > 4) {
          const tf = this.smokes.reduce(((ff, tf) => tf.endMs < ff.endMs ? tf : ff));
          Vf(ff, tf), this.smokes.splice(this.smokes.indexOf(tf), 1)
        }
        bf - ef.lastBurstMs >= 300 && (ef.lastBurstMs = bf, Af.forEach(((ff, tf) => {
          ef.pending[tf] += ff.style.count
        })))
      }
      onAfterRender(ff, tf) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const If = performance.now();
        this.smokes = this.smokes.filter((tf => {
          const [bf, ef, Lf] = tf.pos, nf = If < tf.endMs && ff.getBlockId(bf, ef, Lf) === tf.Rc;
          return nf || Vf(ff, tf), nf
        }));
        const bf = Bf(If);
        if (bf !== this.shownFireFrame) {
          this.shownFireFrame = bf;
          for (const tf of this.smokes) null !== tf.fire && Qf(ff, tf.fire, bf)
        }
        if (!ff.particlesEnabled()) {
          for (const ff of this.smokes) ff.pending.fill(0);
          return
        }
        const ef = Math.min(tf, 250) / 1e3;
        for (const Lf of this.smokes) {
          const [tf, bf, nf] = Lf.pos;
          if (0 !== ff.getBlockId(tf, bf + 1, nf)) {
            Lf.pending.fill(0);
            continue
          }
          const Ef = (Lf.endMs - If) / 6e3,
            af = this.centre;
          af[0] = tf + .5, af[1] = bf + 1.275, af[2] = nf + .5, Af.forEach(((tf, If) => {
            Lf.pending[If] += tf.perSecond * Ef * ef;
            const bf = Math.floor(Lf.pending[If]);
            bf > 0 && this.emit(ff, If, af, bf) && (Lf.pending[If] -= bf)
          }))
        }
      }
      dispose(ff) {
        for (const If of this.smokes) Vf(ff, If);
        this.smokes = [];
        for (const If of null !== (tf = this.puffers) && void 0 !== tf ? tf : []) {
          var tf;
          If.dispose()
        }
        this.puffers = null
      }
      emit(ff, tf, If, bf) {
        return this.puffers ??= Af.map((ff => {
          let {
            style: tf,
            perSecond: If
          } = ff;
          const bf = (tf.count / .3 + If) * tf.life[1];
          return new Tf.h(tf, Math.ceil(4 * bf), Yf)
        })), this.puffers[tf].emit(ff, If, this.renderFrame, bf)
      }
    }

    function Vf(ff, tf) {
      null !== tf.fire && (ff.disposeGameMesh(tf.fire), tf.fire = null)
    }

    function jf() {
      let ff;
      const tf = new Sf;
      return {
        onCreate(tf) {
          ff = tf
        },
        onReceivedMessageFromServer(If, bf) {
          If === nf.z && tf.start(ff, bf)
        },
        onAfterRender(If) {
          tf.onAfterRender(ff, If)
        },
        onClose() {
          tf.dispose(ff)
        }
      }
    }
    var Rf = If(876),
      Pf = If(42592),
      yf = If(43465),
      mf = If(43475);
    class hf {
      constructor(ff, tf, If) {
        this.api = ff, this.wearer = tf, this.name = If, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new yf.d, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new vf(ff, {
          local: !1
        })
      }
      update(ff) {
        var tf;
        const If = (0, Pf.f)(this.name);
        if (!If) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === If.model && this.madeFrom.scale === If.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(If.model, If.scale), this.madeFrom = If, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(ff.drawn && !ff.ownFirstPerson)) return this.trail.update(this.trailOf(If), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const bf = this.motion.step({
          dt: ff.dt,
          feet: ff.feet,
          heading: ff.heading,
          headTopY: ff.headTopY + this.rise,
          tuning: If,
          timeS: ff.timeS
        });
        this.model.setPose(bf.pos, bf.yaw + Math.PI), this.model.setClip(null !== (tf = bf.clip) && void 0 !== tf ? tf : null);
        const ef = bf.seated ? If : null;
        ef !== this.perchedWith && (this.perchedWith = ef, this.setPerch()), this.setShown(!0), this.raiseNametag(If.nametagRaise + this.rise), this.trail.update(this.trailOf(If), "flying" === bf.mode && bf.moving ? bf.pos : null, bf.yaw)
      }
      allowTrail(ff) {
        this.trailAllowed = ff
      }
      wearOver(ff) {
        ff !== this.rise && (this.rise = ff, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(ff) {
        var tf;
        return this.trailAllowed && null !== (tf = ff.trail) && void 0 !== tf ? tf : null
      }
      raiseNametag(ff) {
        ff !== this.raised && (this.raised = ff, this.api.setNametagOffset(this.wearer, ff))
      }
      freeModel() {
        var ff;
        null === (ff = this.model) || void 0 === ff || ff.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var ff;
        const tf = this.perchedWith;
        var If;
        if (!tf) return void(null === (If = this.model) || void 0 === If || If.setPerch(null));
        const [bf, ef, Lf] = tf.perchOffset;
        null === (ff = this.model) || void 0 === ff || ff.setPerch({
          iL: this.wearer,
          offset: [bf, ef + this.rise, Lf],
          yaw: tf.yawOffset
        })
      }
      setShown(ff) {
        this.model && ff !== this.shown && (this.shown = ff, this.model.setVisible(ff))
      }
    }
    class vf {
      constructor(ff, tf) {
        this.api = ff, this.opts = tf, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== tf;
        if (ff !== this.madeFrom && this.stop(), !ff) return;
        const ef = bf && null !== tf;
        if (tf) {
          const {
            centre: bf
          } = this;
          if ((0, yf.h)(bf, tf, ff.offset, Math.sin(If), Math.cos(If)), this.particles) this.particles.moveTo(bf, this.half);
          else if (ef) {
            const tf = (0, mf.e)(ff);
            this.half = tf.half, this.particles = this.api.createParticles({
              ...tf.opts,
              isLocal: this.opts.local
            }, {
              pos: bf,
              half: tf.half
            }), this.madeFrom = ff, this.emitting = !0
          }
        }
        this.particles && ef !== this.emitting && (this.emitting = ef, this.particles.setEmitRate(ef ? ff.particles.emitRate : 0))
      }
      stop() {
        var ff;
        null === (ff = this.particles) || void 0 === ff || ff.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Nf {
      constructor(ff, tf) {
        this.name = tf, this.particles = void 0, this.particles = new vf(ff, {
          local: !0
        })
      }
      update(ff) {
        const tf = (0, Pf.e)(this.name),
          If = null !== tf && (ff.ownFirstPerson ? tf.ownInFirstPerson : ff.drawn);
        this.particles.update(tf, ff.placed ? ff.feet : null, ff.heading, If)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Gf = .25,
      Zf = 48,
      xf = 4,
      Mf = 24,
      Wf = 12,
      qf = 12,
      gf = .6,
      pf = 1 / Rf.d.playerEyeToHeightRatio;

    function Ff(ff, tf, If) {
      const bf = ff.filter((ff => ff[tf] <= Zf));
      return bf.sort(((ff, If) => ff[tf] - If[tf])), new Set(bf.slice(0, If).map((ff => ff.id)))
    }

    function Hf() {
      let ff;
      const tf = new Map;
      let If = 0,
        bf = 0;
      const ef = [0, 0, 0],
        Lf = {
          feet: ef,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function nf(ff) {
        var tf, If;
        null === (tf = ff.pet) || void 0 === tf || tf.dispose(), null === (If = ff.aura) || void 0 === If || If.stop()
      }

      function Ef(tf, If) {
        var bf, nf;
        const {
          id: Ef
        } = tf, af = ff.readDrawnPosition(Ef, ef) ? ff.getDrawnHeading(Ef) : null, df = null === af ? null : ff.getDrawnEyeHeight(Ef);
        if (Lf.placed = null !== af && null !== df, null === af || null === df) Lf.drawn = !1, Lf.ownFirstPerson = !1;
        else {
          const tf = If.cameraPosition;
          Lf.heading = af, Lf.headTopY = ef[1] + df * pf, Lf.drawn = ff.isAlive(Ef) && ff.isEntityDrawn(Ef), Lf.ownFirstPerson = ff.isLocalPlayer(Ef) && ff.isAlive(Ef) && Math.hypot(tf[0] - ef[0], tf[1] - ef[1] - df, tf[2] - ef[2]) < gf
        }
        null === (bf = tf.pet) || void 0 === bf || bf.update(Lf), null === (nf = tf.aura) || void 0 === nf || nf.update(Lf)
      }
      return {
        onCreate(tf) {
          ff = tf
        },
        onAfterRender(af, df) {
          const sf = af / 1e3;
          bf += sf, If -= sf, If <= 0 && (If = Gf, function(If) {
            const bf = [];
            for (const nf of ff.getPlayerIds()) {
              const Lf = ff.getPlayerCosmetics(nf);
              if (!Lf) continue;
              const Ef = void 0 !== Lf.pet && (0, Pf.f)(Lf.pet) ? Lf.pet : null,
                af = void 0 !== Lf.aura && (0, Pf.e)(Lf.aura) ? Lf.aura : null;
              if (null === Ef && null === af || !ff.readDrawnPosition(nf, ef)) continue;
              const df = Math.hypot(ef[0] - If[0], ef[1] - If[1], ef[2] - If[2]),
                sf = tf.get(nf);
              bf.push({
                id: nf,
                pet: Ef,
                aura: af,
                rise: null === Ef ? 0 : (0, yf.e)(Lf, (tf => ff.isArmourPartWorn(nf, tf))),
                petDist: null === Ef ? 1 / 0 : df - (null !== sf && void 0 !== sf && sf.pet ? xf : 0),
                auraDist: null === af ? 1 / 0 : df - (null !== sf && void 0 !== sf && sf.aura ? xf : 0)
              })
            }
            const Lf = Ff(bf, "petDist", Mf),
              Ef = ff.particlesEnabled(),
              af = Ef ? Ff(bf, "auraDist", Wf) : new Set,
              df = Ef ? Ff(bf.filter((ff => {
                var tf;
                return null !== ff.pet && Lf.has(ff.id) && void 0 !== (null === (tf = (0, Pf.f)(ff.pet)) || void 0 === tf ? void 0 : tf.trail)
              })), "petDist", qf) : new Set,
              sf = new Set;
            for (const {
                id: ef,
                pet: nf,
                aura: Jf,
                rise: rf
              }
              of bf) {
              var Df, zf, uf, Xf, of;
              const If = null !== (Df = tf.get(ef)) && void 0 !== Df ? Df : {
                  id: ef,
                  pet: null,
                  aura: null
                },
                bf = Lf.has(ef) ? nf : null,
                Ef = af.has(ef) ? Jf : null;
              var Cf, wf, Uf;
              (null === (zf = If.pet) || void 0 === zf ? void 0 : zf.name) !== bf ? (null === (Cf = If.pet) || void 0 === Cf || Cf.dispose(), If.pet = null === bf ? null : new hf(ff, ef, bf)) : null === (wf = If.pet) || void 0 === wf || wf.refreshNametag(), null === (uf = If.pet) || void 0 === uf || uf.wearOver(rf), null === (Xf = If.pet) || void 0 === Xf || Xf.allowTrail(df.has(ef)), (null === (of = If.aura) || void 0 === of ? void 0 : of.name) !== Ef && (null === (Uf = If.aura) || void 0 === Uf || Uf.stop(), If.aura = null === Ef ? null : new Nf(ff, Ef)), (If.pet || If.aura) && (tf.set(ef, If), sf.add(ef))
            }
            for (const [ff, ef] of tf) sf.has(ff) || (nf(ef), tf.delete(ff))
          }(df.cameraPosition)), Lf.dt = sf, Lf.timeS = bf;
          for (const ff of tf.values()) Ef(ff, df)
        },
        onClose() {
          for (const ff of tf.values()) nf(ff);
          tf.clear()
        }
      }
    }
    var ft = If(11223);
    const tt = "skyblockLoot",
      It = "autoPickupClick";
    var bt = If(2040);

    function et(ff, tf) {
      return [{
        timeFraction: 0,
        minColor: [255 * ff[0], 255 * ff[1], 255 * ff[2], 1],
        maxColor: [255 * tf[0], 255 * tf[1], 255 * tf[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Lt = [0, 0, 0],
      nt = {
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
        dir1: Lt,
        dir2: Lt,
        blendMode: Lf.f.OneOne
      },
      Et = {
        ...nt,
        colorGradients: et([1, .88, .38], [1, .65, .15])
      },
      dt = {
        ...nt,
        colorGradients: et([.55, .95, 1], [.9, 1, 1])
      },
      ct = [.5, .5, .5],
      st = {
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
        colorGradients: et([1, .12, .12], [1, .35, .2]),
        blendMode: Lf.f.OneOne
      };
    class Dt {
      constructor() {
        this.drops = new Map
      }
      Fs(ff, tf) {
        if ("overflowFlash" === tf.kind) {
          const [If, bf, ef] = tf.position, Lf = ff.createParticles(st, {
            pos: [If, bf, ef],
            half: ct
          });
          return Lf.emit(18), void Lf.stop()
        }
        this.drops.has(tf.itemId) || this.drops.set(tf.itemId, {
          owner: tf.owner,
          cosmetic: tf.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      tD(ff) {
        if (0 === this.drops.size) return;
        const tf = performance.now(),
          If = ff.getCameraPosition();
        let bf = 0;
        for (const Lf of this.drops.values()) null !== Lf.particles && bf++;
        for (const [Lf, nf] of this.drops) {
          const Ef = ff.getPositionView(Lf);
          if (null === Ef) {
            var ef;
            if (nf.seen || tf - nf.markedAt > 5e3) null !== nf.particles && bf--, null === (ef = nf.particles) || void 0 === ef || ef.stop(), this.drops.delete(Lf);
            continue
          }
          nf.cosmetic || !ff.isLocalPlayer(nf.owner) || nf.pickupDelayCleared || (ff.clearPickupDelay(Lf), nf.pickupDelayCleared = !0);
          const af = nf.lastPosition,
            df = nf.seen && (Ef[0] - af[0]) ** 2 + (Ef[1] - af[1]) ** 2 + (Ef[2] - af[2]) ** 2 > 4e-4,
            sf = (Ef[0] - If[0]) ** 2 + (Ef[1] - If[1]) ** 2 + (Ef[2] - If[2]) ** 2 < 2025;
          nf.seen = !0, af[0] = Ef[0], af[1] = Ef[1], af[2] = Ef[2], df && (nf.lastMovingAt = tf), null !== nf.particles && (!sf || tf - nf.lastMovingAt > 500) && (nf.particles.stop(), nf.particles = null, bf--), df && sf && null === nf.particles && bf < 32 && (nf.particles = ff.createParticles(nf.cosmetic ? dt : Et, {
            pos: Ef
          }), bf++), null !== nf.particles && (nf.particles.moveTo(Ef), nf.particles.setEmitRate(df ? 12 : 0)), !df && null === nf.particles && tf - Math.max(nf.lastMovingAt, nf.markedAt) > 2e3 && this.drops.delete(Lf)
        }
      }
      dispose() {
        for (const tf of this.drops.values()) {
          var ff;
          null === (ff = tf.particles) || void 0 === ff || ff.stop()
        }
        this.drops.clear()
      }
    }
    const zt = new Set;

    function ut() {
      let ff;
      const tf = new Dt;
      return {
        onCreate(tf) {
          ff = tf
        },
        onReceivedMessageFromServer(If, bf) {
          if (If === tt) tf.Fs(ff, bf);
          else if (If === It) {
            const ff = bf,
              tf = `${ff.id}|${ff.value}`;
            zt.has(tf) || (zt.add(tf), (0, bt.f)({
              id: ff.id,
              value: ff.value
            }))
          }
        },
        tD() {
          tf.tD(ff)
        },
        onClose() {
          tf.dispose()
        }
      }
    }
    var Xt = If(64098),
      ot = If(40730);
    const Ct = "worldBuilderSelection";
    var wt = If(43275),
      Ut = If(64107);
    const Jt = .06,
      rt = .02,
      Tt = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Ot = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      kt = (wt.j + rt) / wt.j,
      Kt = (0, wt.b)().map((ff => {
        let [tf, If, bf, ef, Lf, nf] = ff;
        return [tf * kt, If * kt, bf * kt, ef * kt, Lf * kt, nf * kt]
      })),
      lt = [{
        rgb: [1, .45, .35],
        alpha: wt.m
      }, {
        rgb: [.35, .65, 1],
        alpha: wt.m
      }];

    function Bt() {
      let ff, tf = [];
      const If = [null, null];

      function ef(tf, bf) {
        const ef = If[tf];
        null !== ef ? ff.setGameMesh(ef, bf ? {
          anchor: bf,
          visible: !0
        } : {
          visible: !1
        }) : bf && (If[tf] = (0, Ut.q)(ff, Kt, lt[tf], bf))
      }
      return {
        onCreate(tf) {
          ff = tf
        },
        onReceivedMessageFromServer(If, Lf) {
          If === Ct && function(If) {
            let [Lf, nf] = If;
            for (const bf of tf) ff.disposeGameMesh(bf);
            if (tf = [], Lf && nf) {
              const {
                low: If,
                high: ef
              } = (0, bf._b)(Lf, nf), Ef = [ef[0] + 1, ef[1] + 1, ef[2] + 1], af = [(If[0] + Ef[0]) / 2, (If[1] + Ef[1]) / 2, (If[2] + Ef[2]) / 2], df = [Ef[0] - If[0] + 2 * rt, Ef[1] - If[1] + 2 * rt, Ef[2] - If[2] + 2 * rt];
              tf = [(0, Ut.m)(ff, [
                [af, df]
              ], Ot), (0, Ut.m)(ff, (0, Ut.u)(If, Ef, Jt), Tt)]
            }
            ef(0, Lf), ef(1, (0, ot.d)(Lf, nf) ? null : nf)
          }(Lf)
        }
      }
    }

    function Qt(ff, tf, If, bf) {
      return {
        cosmeticCompanions: Hf(),
        dialogue: rf(bf.localPlayerId),
        fishing: wf(bf.localPlayerId),
        furnaceSmoke: jf(),
        ironChest: ef(),
        lavaParticles: (0, Xt.d)(bf.localPlayerId),
        localBlockBroken: (0, ft.c)(),
        magnetLoot: ut(),
        worldBuilderSelection: Bt()
      }
    }

    function Yt(ff, tf) {
      for (const ef of [ff, ...null !== tf && void 0 !== tf ? tf : []]) try {
        var If;
        null === ef || void 0 === ef || null === (If = ef.onClose) || void 0 === If || If.call(ef)
      } catch (bf) {
        console.error("Error in client onClose callback", bf)
      }
    }
  },
  64107: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      f: () => nf,
      i: () => Ef,
      k: () => df,
      m: () => Df,
      q: () => zf,
      u: () => sf
    });
    const bf = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ef = [0, 1, 2, 0, 2, 3],
      Lf = [4, 5];

    function nf(ff, tf, If, bf, ef) {
      for (let nf = 0; nf < 6; nf++) Lf.includes(nf) === ef && uf(ff, tf, If, bf, nf)
    }

    function Ef(ff, tf, If, bf) {
      for (let ef = 0; ef < 6; ef++) uf(ff, tf, If, bf, ef)
    }

    function af(ff, tf, If, bf, ef) {
      for (let Lf = 0; Lf < 3; Lf++) {
        const [nf, af] = [(Lf + 1) % 3, (Lf + 2) % 3];
        for (const df of [-1, 1])
          for (const sf of [-1, 1]) {
            const Df = [If[0], If[1], If[2]];
            Df[nf] += df * bf[nf] / 2, Df[af] += sf * bf[af] / 2;
            const zf = [ef, ef, ef];
            zf[Lf] = bf[Lf] + ef, Ef(ff, tf, Df, zf)
          }
      }
    }

    function df(ff, tf, If, Lf, nf) {
      for (let Ef = 0; Ef < 6; Ef++)
        for (const af of [0, 1]) {
          const [df, sf, Df] = [af + 2, af + 1, (af + 3) % 4], zf = ff.length / 3;
          for (const [tf, ef] of [
              [af, sf],
              [df, sf],
              [df, Df],
              [af, Df]
            ])
            for (let af = 0; af < 3; af++) {
              const df = bf[3 * (4 * Ef + tf) + af],
                sf = bf[3 * (4 * Ef + ef) + af];
              ff.push((df + (sf - df) * nf) * Lf / 2 + If[af])
            }
          for (const ff of ef) tf.push(zf + ff)
        }
    }

    function sf(ff, tf, If) {
      const bf = [tf[0] - ff[0], tf[1] - ff[1], tf[2] - ff[2]],
        ef = [(ff[0] + tf[0]) / 2, (ff[1] + tf[1]) / 2, (ff[2] + tf[2]) / 2],
        Lf = [];
      for (let nf = 0; nf < 3; nf++) {
        const Ef = (nf + 1) % 3,
          af = (nf + 2) % 3;
        for (const df of [ff[Ef], tf[Ef]])
          for (const sf of [ff[af], tf[af]]) {
            const ff = [0, 0, 0],
              tf = [If, If, If];
            ff[nf] = ef[nf], tf[nf] = bf[nf] + If, ff[Ef] = df, ff[af] = sf, Lf.push([ff, tf])
          }
      }
      return Lf
    }

    function Df(ff, tf, If) {
      const bf = tf[0][0],
        ef = [],
        Lf = [];
      for (const [nf, af] of tf) Ef(ef, Lf, [nf[0] - bf[0], nf[1] - bf[1], nf[2] - bf[2]], af);
      return ff.createGameMesh({
        positions: ef,
        indices: Lf
      }, If, bf)
    }

    function zf(ff, tf, If, bf) {
      const ef = [],
        Lf = [];
      for (const [nf, af, df, sf, Df, zf] of tf) Ef(ef, Lf, [sf + .5, Df + .5, zf + .5], [nf, af, df]);
      return ff.createGameMesh({
        positions: ef,
        indices: Lf
      }, If, bf)
    }

    function uf(ff, tf, If, Lf, nf) {
      let [Ef, af, df] = If, [sf, Df, zf] = Lf;
      const uf = ff.length / 3;
      for (let ef = 4 * nf; ef < 4 * nf + 4; ef++) ff.push(bf[3 * ef] * sf / 2 + Ef, bf[3 * ef + 1] * Df / 2 + af, bf[3 * ef + 2] * zf / 2 + df);
      for (const bf of ef) tf.push(uf + bf)
    }
  },
  11223: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      d: () => ef
    });
    var bf = If(28);
    const ef = "localBlockBroken";

    function Lf() {
      return {
        onPlayerChangeBlock(ff, tf, If, Lf, nf, Ef) {
          "Air" === Ef && bf.f.Os(ef)
        }
      }
    }
  },
  40730: (ff, tf, If) => {
    function bf(ff, tf) {
      return null === ff || null === tf ? ff === tf : ff[0] === tf[0] && ff[1] === tf[1] && ff[2] === tf[2]
    }

    function ef(ff) {
      return [ff[0] + .5, ff[1] + .5, ff[2] + .5]
    }
    If.d(tf, {
      c: () => ef,
      d: () => bf
    })
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);