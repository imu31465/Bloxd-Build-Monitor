export const id = 197;
export const ids = [197];
export const modules = {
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
  42257: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      c: () => nf
    });
    var bf = If(6993);
    const ef = "particle-",
      Lf = new Set(bf.b);

    function nf(ff) {
      return Lf.has(ff)
    }
  },
  11342: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      f: () => af,
      j: () => Ef
    });
    If(28);
    var bf = If(2408),
      ef = If(1720),
      Lf = If(1708);
    const nf = ff => {
        var tf, If;
        return (0, Lf.i)() && null !== (tf = null === (If = (0, ef.d)()) || void 0 === If ? void 0 : If.getGlyphForNoaAction(ff)) && void 0 !== tf ? tf : null
      },
      Ef = "controllerGlyph:",
      af = ff => ff.startsWith(Ef);
    Lf.c, bf.i, bf.e
  },
  43457: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      openCharacterPreview: () => jt
    });
    var bf = If(42509),
      ef = If(3082),
      Lf = If(716),
      nf = If(40228),
      Ef = If(3025),
      af = If(40236),
      df = If(41153),
      sf = If(41432),
      Df = If(42449),
      zf = If(41730),
      uf = If(41605),
      Xf = If(41721),
      of = If(41610),
      Cf = If(43402),
      wf = If(42467),
      Uf = If(43367),
      Jf = If(42459),
      rf = If(42588);
    If(5152), If(5154);
    new Set;
    If(22), If(37291), If(5262);
    If(109), If(99), If(36), If(987), If(775);

    function Tf() {
      return Promise.all([If.e(300), If.e(362), If.e(0)]).then((() => If(63992)))
    }
    var Of = If(42592),
      kf = If(43465),
      Kf = If(43475),
      lf = If(42914);
    var Bf = If(5463),
      Qf = If(42791);
    const Yf = [0, 1, 0];
    class Af {
      constructor(ff) {
        this.node = ff, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const tf of ff.getChildTransformNodes()) this.nodesByName.set(tf.name, tf), this.rests.set(tf.name, (0, Qf.g)(tf))
      }
      play(ff, tf) {
        const If = this.clip(ff);
        If && (If.pose.pose(tf), (0, Qf.o)(If.pose, If.nodes))
      }
      clip(ff) {
        let tf = this.clips.get(ff);
        if (void 0 === tf) {
          const If = (0, Qf.j)(ff, (ff => {
            var tf;
            return null !== (tf = this.rests.get(ff)) && void 0 !== tf ? tf : null
          }));
          tf = If && {
            pose: If,
            nodes: If.boneNames.map((ff => this.nodesByName.get(ff)))
          }, this.clips.set(ff, tf)
        }
        return tf
      }
    }

    function Sf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new zf.n(ff[0] * tf, ff[1] * tf, ff[2] * tf)
    }
    class Vf {
      constructor(ff, tf) {
        this.ED = ff, this.scale = tf, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ff) {
        var tf;
        this.petName = ff, null === (tf = this.shownPet) || void 0 === tf || tf.node.XT(!1), this.shownPet = null;
        const If = (0, Of.f)(ff);
        if (!If) return;
        let bf;
        try {
          bf = await this.petNode(If.model)
        } catch {
          return
        }
        this.petName === ff && (bf.node.XT(!0), this.shownPet = bf)
      }
      setAura(ff) {
        const tf = (0, Of.e)(ff);
        return ff === this.auraName && tf === this.auraTuning || (this.auraName = ff, this.auraTuning = tf, this.auraDrawn = this.showAura(ff, tf)), this.auraDrawn
      }
      async showAura(ff, tf) {
        var If, bf, ef;
        const Lf = ++this.auraSeq;
        if (null === (If = this.aura) || void 0 === If || If.dispose(!1), this.aura = null, !tf) return;
        const nf = await async function() {
          return (await Tf()).createSceneParticleSystem
        }().catch((tf => (console.error(`Couldn't load the preview's particles for ${ff}:`, tf), null)));
        if (!nf || Lf !== this.auraSeq) return;
        const {
          scale: Ef
        } = this, {
          opts: af,
          half: df
        } = (0, Kf.e)(tf), sf = nf(this.ED, `aura|${ff}`, af.capacity), Df = this.particleTexture(tf.particles.texture);
        sf.texture = Df,
          function(ff, tf) {
            var If;
            ff.blendMode = tf.blendMode, ff.minLifeTime = tf.minLifeTime, ff.maxLifeTime = tf.maxLifeTime, ff.minSize = tf.minSize, ff.maxSize = tf.maxSize, ff.minEmitPower = tf.minEmitPower, ff.maxEmitPower = tf.maxEmitPower;
            const bf = null !== (If = tf.gravity) && void 0 !== If ? If : [0, 0, 0];
            ff.gravity = new zf.n(bf[0], bf[1], bf[2]);
            for (const ef of tf.colorGradients) ff.addColorGradient(ef.timeFraction, (0, lf.i)(ef.minColor), ef.maxColor ? (0, lf.i)(ef.maxColor) : void 0)
          }(sf, {
            ...af,
            minSize: af.minSize * Ef,
            maxSize: af.maxSize * Ef,
            minEmitPower: af.minEmitPower * Ef,
            maxEmitPower: af.maxEmitPower * Ef,
            gravity: af.gravity && [af.gravity[0] * Ef, af.gravity[1] * Ef, af.gravity[2] * Ef]
          }), sf.emitRate = af.emitRate, sf.createBoxEmitter(Sf(null !== (bf = af.dir1) && void 0 !== bf ? bf : Yf), Sf(null !== (ef = af.dir2) && void 0 !== ef ? ef : Yf), Sf(df, -Ef), Sf(df, Ef));
        const [uf, Xf, of] = tf.offset;
        sf.emitter = new zf.n(uf * Ef, (Xf - 1) * Ef, of * Ef), sf.start(), this.aura = sf;
        const Cf = Df.mirror;
        Cf.isReady() || Cf.loadingError || await new Promise((tf => {
          Cf.onLoadObservable.addOnce((() => {
            tf()
          })), Cf.getInternalTexture().onErrorObservable.addOnce((If => {
            let {
              message: bf
            } = If;
            console.error(`Preview aura ${ff}'s texture failed to load: ${bf}`), tf()
          }))
        }))
      }
      writePose(ff) {
        var tf;
        if (!this.shownPet) return;
        const If = (0, Of.f)(this.petName),
          {
            scale: bf
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, If);
        const [ef, Lf, nf] = If.followOffset, {
          node: Ef
        } = this.shownPet;
        Ef.position.set(ef * bf, (Lf + (0, kf.g)(If, ff) - 1) * bf, nf * bf), Ef.rotation.y = If.yawOffset, Ef.ps.YM(If.scale * bf), null !== (tf = If.clips) && void 0 !== tf && tf.fly && this.shownPet.play(If.clips.fly, ff)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ff, tf) {
        var If, bf, ef;
        const {
          node: Lf
        } = ff;
        Lf.position.YM(0), Lf.rotation.y = tf.yawOffset, Lf.ps.YM(1);
        const nf = null !== (If = null === (bf = tf.clips) || void 0 === bf ? void 0 : bf.perch) && void 0 !== If ? If : null === (ef = tf.clips) || void 0 === ef ? void 0 : ef.fly;
        nf && ff.play(nf, 0);
        const {
          min: Ef,
          max: af
        } = Lf.getHierarchyBoundingVectors(!0), df = 2 * this.scale / (af.y - Ef.y);
        Lf.ps.YM(df), Lf.position.set(-(Ef.x + af.x) / 2 * df, -(Ef.y + af.y) / 2 * df, -(Ef.z + af.z) / 2 * df)
      }
      petNode(ff) {
        let tf = this.petNodes.get(ff);
        return tf || (tf = (0, Uf.c)(this.ED, ff, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((tf => {
          const If = new Jf.e(`pet|${ff}`, this.ED);
          If.XT(!1);
          for (const ff of tf.rootNodes) ff.parent = If, (0, Uf.f)(ff, !0);
          return new Af(If)
        }), (tf => {
          throw this.petNodes.delete(ff), console.error(`Failed to load preview pet ${ff}:`, tf), tf
        })), this.petNodes.set(ff, tf)), tf
      }
      particleTexture(ff) {
        let tf = this.particleTextures.get(ff);
        return tf || (tf = (0, rf.i)(this.ED, (0, Bf.f)(ff)), this.particleTextures.set(ff, tf)), tf
      }
    }
    var jf = If(41739),
      Rf = If(41748),
      Pf = If(41766);

    function yf(ff) {
      const tf = [],
        If = [],
        bf = [],
        ef = [],
        Lf = void 0 !== ff.width ? ff.width : void 0 !== ff.size ? ff.size : 1,
        nf = void 0 !== ff.height ? ff.height : void 0 !== ff.size ? ff.size : 1,
        Ef = 0 === ff.sideOrientation ? 0 : ff.sideOrientation || Rf.e.DEFAULTSIDE,
        af = Lf / 2,
        df = nf / 2;
      If.push(-af, -df, 0), bf.push(0, 0, -1), ef.push(0, Pf.e ? 1 : 0), If.push(af, -df, 0), bf.push(0, 0, -1), ef.push(1, Pf.e ? 1 : 0), If.push(af, df, 0), bf.push(0, 0, -1), ef.push(1, Pf.e ? 0 : 1), If.push(-af, df, 0), bf.push(0, 0, -1), ef.push(0, Pf.e ? 0 : 1), tf.push(0), tf.push(1), tf.push(2), tf.push(0), tf.push(2), tf.push(3), Rf.e._ComputeSides(Ef, If, tf, bf, ef, ff.frontUVs, ff.backUVs);
      const sf = new Rf.e;
      return sf.indices = tf, sf.positions = If, sf.normals = bf, sf.uvs = ef, sf
    }

    function mf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const bf = new jf.d(ff, If);
      tf.sideOrientation = jf.d._GetDefaultSideOrientation(tf.sideOrientation), bf._originalBuilderSideOrientation = tf.sideOrientation;
      return yf(tf).applyToMesh(bf, tf.updatable), tf.sourcePlane && (bf.translate(tf.sourcePlane.normal, -tf.sourcePlane.d), bf.setDirection(tf.sourcePlane.normal.scale(-1))), bf
    }
    let hf = !1;
    hf || (hf = !0, Rf.e.CreatePlane = yf, jf.d.CreatePlane = (ff, tf, If, bf, ef) => mf(ff, {
      size: tf,
      width: tf,
      height: tf,
      sideOrientation: ef,
      updatable: bf
    }, If));
    var vf = If(43440),
      Nf = If(43428),
      Gf = If(39628),
      Zf = If(39646),
      xf = If(39697);
    If(1379), If(1431), If(2560), If(1701), If(459);
    new WeakMap;
    If(43059), If(43449);
    If(42569), If(1440), If(2421), If(5470), If(2387), If(11342);
    If(42257);
    If(39640), If(39649);
    Object.create(null), Object.create(null);
    const Mf = .2 / 64;
    class Wf {
      constructor(ff, tf) {
        this.scale = tf, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new vf.b("previewNametag", this.canvas, ff, !1, Cf.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const If = new of.b("previewNametag", ff);
        If.diffuseTexture = this.texture, If.useAlphaFromDiffuseTexture = !0, If.emissiveColor = Xf.e.White(), If.disableLighting = !0, this.plane = mf("previewNametag", {
          size: 1
        }, ff), this.plane.material = If, this.plane.billboardMode = Nf.c.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.Uy = !1, this.plane.XT(!1)
      }
      set(ff) {
        var tf;
        if (ff !== this.shown) {
          if (this.shown = ff, null === (tf = this.stopRedrawing) || void 0 === tf || tf.call(this), this.stopRedrawing = null, null === ff || void 0 === ff || !ff.name) return this.heightPx = 0, void this.plane.XT(!1);
          xf.j.untilLoadedFor(ff.name).then((() => {
            this.shown === ff && (this.draw(ff), this.stopRedrawing = (0, xf.f)((() => {
              this.draw(ff)
            })))
          }))
        }
      }
      update(ff, tf) {
        if (0 === this.heightPx) return;
        const If = -this.scale,
          bf = 2.2 + tf,
          ef = bf * this.scale + If,
          Lf = ff.position,
          nf = Math.hypot(Lf.x, Lf.y - ef, Lf.z) / this.scale,
          Ef = 2 * nf * Math.tan(ff.fov / 2) * ff.mC().getAspectRatio(ff),
          af = Math.min(function(ff) {
            let tf = 0;
            return ff > 5 && (tf = .12 * Math.min(ff - 5, 15), ff > 20 && (tf += .01 * (ff - 20))), 1.4 + tf
          }(nf), .9 * Ef / (Mf * this.widthPx)),
          df = af * Mf * this.heightPx;
        this.plane.position.set(0, If + (bf + .5 * df - .05) * this.scale, 0);
        const sf = af * Mf * this.scale;
        this.plane.ps.set(sf * this.widthPx, sf * this.heightPx, 1)
      }
      draw(ff) {
        const tf = (0, Gf.d)(this.canvas),
          If = (0, Zf.d)({
            name: ff.name,
            ranks: ff.ranks,
            colour: ff.nameColour,
            mesh: !0
          }, tf, xf.p);
        if (null === If) return this.heightPx = 0, void this.plane.XT(!1);
        this.texture.scaleTo(Math.ceil(2 * If.width), Math.ceil(2 * If.height)), tf.scale(2, 2), If.draw(tf), this.texture.update(), this.widthPx = If.width, this.heightPx = If.height, this.plane.XT(!0)
      }
    }
    var qf = If(125),
      gf = If(43472);
    const pf = 2.2 - .05;
    class Ff {
      constructor(ff, tf, If) {
        this.camera = ff, this.scale = tf, this.pitch = If, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(ff, tf) {
        this.worn.set(ff, tf), this.raise()
      }
      setFits(ff) {
        this.fits = ff, this.raise()
      }
      orbit(ff) {
        this.raiseTo(0), ff(), this.raise()
      }
      raise() {
        let ff = 0;
        for (const [If, bf] of this.worn) {
          var tf;
          ff = Math.max(ff, null !== (tf = (0, qf.c)(gf.e[If], bf)) && void 0 !== tf ? tf : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, ff / 64 + .1 - pf) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(ff) {
        const {
          fov: tf
        } = this.camera, If = this.pitch, bf = ff => Math.cos(If) + Math.sin(If) * Math.tan(If - Math.PI / 2 + ff), ef = (ff - this.applied) / (bf(tf / 2) - bf(-tf / 2));
        this.camera.radius += ef, this.camera.target.y -= ef * bf(-tf / 2), this.applied = ff
      }
    }
    var Hf = If(43348);
    const ft = (tt = 4, It = Hf.m, tt / (8 * It));
    var tt, It;
    class bt {
      constructor(ff, tf) {
        this.animator = ff, this.attachments = tf, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(ff) {
        ff !== this.walk && (this.release(), this.walk = ff, this.cycle = 0)
      }
      write(ff) {
        const {
          walk: tf,
          animator: If
        } = this;
        null !== tf && (If.isAnimationPlaying(af.g.Emote) ? this.release() : (this.cycle = (this.cycle + ff * ft) % 1, tf.bodyPose(If).apply(If, tf.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(tf, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var et = If(42935),
      Lt = If(43364),
      nt = (If(43376), If(41785), If(43381), If(37471)),
      Et = If(39589),
      dt = If(43483);
    let ct, st, Dt, zt, ut, Xt, ot, Ct, wt, Ut, Jt, rt, Tt, Ot;
    const kt = 8.33,
      Kt = document.createElement("canvas");
    async function lt() {
      await new Promise((ff => {
        setTimeout((() => {
          ff()
        }), 100)
      }))
    }
    Kt.classList.add("CharCustomisationPreviewCanvas");
    const Bt = {};

    function Qt(ff, tf) {
      if (!zt) return;
      const nf = (0, ef.i)();
      if (nf.rV(!1), bf.c.Player.meshApi.updatePlayerCosmetic(nf.Iy, ot, ff, tf, !0), rt.wear(ff, tf), "cape" === ff)
        if (tf === Lf.h) ut.XT(!1);
        else {
          ut.XT(!0);
          ut.material.diffuseTexture = new Cf.c(If(43489)(`./cape_${tf}.png`), ut.pW(), {
            invertY: !1,
            samplingMode: Cf.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== ff ? "pet" === ff ? Bt.pet = Ut.setPet(tf) : "aura" === ff ? Bt.aura = Ut.setAura(tf) : Bt[ff] = wt.update(ff, tf) : Ot.set((0, et.b)(tf))
    }

    function Yt(ff, tf) {
      const [If, bf] = (0, Et.f)(ff, tf, window.devicePixelRatio);
      ct.setSize(Math.max(If, Math.floor(ff)), Math.max(bf, Math.floor(tf)))
    }
    let At = 0;
    class St {
      constructor(ff, tf) {
        var If;
        this.framing = tf, this.ready = Tt, this.dev = {
          canvas: () => Kt,
          captureFrame: ff => (0, dt.e)((() => this.closed ? null : Kt), (ff => {
            const tf = Dt.onAfterRenderObservable.addOnce(ff);
            return () => {
              Dt.onAfterRenderObservable.remove(tf)
            }
          }), ff),
          isolateHead(ff) {
            const tf = Xt.getNodeNames(ot);
            for (let If = 0; If < tf.length; If++) "HeadMesh" !== tf[If] && "__root__" !== tf[If] && "TorsoNode" !== tf[If] && Xt.setNodeEnabled(ot, If, !1);
            if (ff) {
              const ff = Xt.getNamedNode(ot, "HeadMesh");
              Xt.setNodeDisableColorWrite(ot, ff, !0, (ff => {
                const tf = new of.b(`${ff.name}_depthOnly`, ff.pW());
                return tf.disableColorWrite = !0, tf
              }))
            }
            Xt.setPosition(ot, 0, -12, 0), Jt.set(null), Qt("pet", "pet_none"), Qt("aura", "aura_none"), Qt("walk", "walk_none")
          },
          fitOutfit: ff => {
            rt.setFits(ff && "player" === this.framing)
          },
          isolatePet() {
            const ff = Xt.getNodeNames(ot).length;
            for (let tf = 0; tf < ff; tf++) Xt.setNodeEnabled(ot, tf, !1);
            ut.XT(!1), Qt("aura", "aura_none"), Jt.set(null), Ut.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (If = Jt) || void 0 === If || If.set(null);
        const bf = ff.getBoundingClientRect();
        Yt(bf.width, bf.height), At++, ct.stopRenderLoop(), ct.runRenderLoop((() => {
          var ff, tf, If, bf, ef;
          const Lf = ct.getDeltaTime();
          null === (ff = Ot) || void 0 === ff || ff.write(Lf), null === (tf = Ct) || void 0 === tf || tf.render(Lf);
          const nf = performance.now() / 1e3;
          null === (If = wt) || void 0 === If || If.writePoses(nf), null === (bf = Ut) || void 0 === bf || bf.writePose(nf), null === (ef = Jt) || void 0 === ef || ef.update(st, rt.rise), Dt.render()
        }))
      }
      isReady() {
        return !!zt
      }
      setCosmetic(ff, tf) {
        Qt(ff, tf)
      }
      setArmour(ff) {}
      setParked(ff) {}
      setStill(ff) {}
      setNametag(ff) {
        var tf;
        null === (tf = Jt) || void 0 === tf || tf.set(ff)
      }
      playEmote(ff) {
        if (!Ct) return;
        if (!ff) return void Ct.stopAnimation(af.g.Emote);
        const tf = (0, nf.e)((0, Ef.g)(ff).animation);
        Ct.startAnimation(tf, af.g.Emote, 0, Ef.d)
      }
      async untilDrawn(ff) {
        if (await lt(), "cape" === ff && ut) {
          const ff = ut.material,
            tf = null === ff || void 0 === ff ? void 0 : ff.diffuseTexture;
          tf && !tf.isReady() && (await new Promise((ff => {
            tf.onLoadObservable.addOnce((() => {
              ff()
            }))
          })), await lt())
        }
        Bt[ff] && (await Bt[ff], await lt()), await Dt.whenReadyAsync(), await new Promise((ff => {
          Dt.onAfterRenderObservable.addOnce((() => {
            ff()
          }))
        }))
      }
      setOrbit(ff) {
        Vt(ff)
      }
      resetCamera() {
        st.inertialAlphaOffset = 0, st.inertialBetaOffset = 0, st.inertialRadiusOffset = 0, rt.setFits("player" === this.framing), Vt(nt.e[this.framing])
      }
      resize(ff, tf) {
        Yt(ff, tf)
      }
      close() {
        var ff;
        this.closed || (this.closed = !0, At--, 0 === At && (ct.stopRenderLoop(), null === (ff = Jt) || void 0 === ff || ff.set(null)))
      }
    }

    function Vt(ff) {
      let {
        yaw: tf,
        pitch: If,
        radius: bf,
        target: ef
      } = ff;
      rt.orbit((() => {
        st.alpha = tf, st.beta = If, bf && (st.radius = bf), ef && st.target.set(ef[0], ef[1], ef[2])
      }))
    }

    function jt(ff, tf) {
      return ff.appendChild(Kt), ct || function() {
        ct = new df.d(Kt, !0, {
          preserveDrawingBuffer: !0
        });
        const ff = (0, ef.i)();
        ct.Kx = ff.Hs.engine.Kx, Dt = new sf.d(ct), Dt.clearColor = new Xf.g(0, 0, 0, 0), Dt.ambientColor = new Xf.e(1, 1, 1), st = new Df.b("Lz", 0, 0, 1, zf.n.Zero(), Dt), st.attachControl(Kt, !0), st.panningSensibility = 0, rt = new Ff(st, kt, nt.e.player.pitch), Tt = (0, bf.m)("Player", Dt, !0).then((tf => {
          zt = tf.meshApi, ut = tf.capeMesh, Xt = ff.Hs.Cx, ot = (0, bf.g)("Player", kt, !0, !0), Xt.setPosition(ot, 0, -kt, 0);
          const If = Xt.getNamedNode(ot, "BodyMesh");
          Xt.attachTransformNode(ut, ot, If), Xt.set(ot, "aOpacity", 1), Xt.Fq(ot, "aOpacity", 1), wt = new Uf.b(Dt, Xt, ot), Ut = new Vf(Dt, kt), Jt = new Wf(Dt, kt), Ct = new wf.b, Ct.FD = ff, Ct.thinInstMgr = Xt, Ct.Ix = ot, Ct.vx = Xt.Ey(ot, 0), Ct.modelLifeformType = "Player", Ct.nodeNameAliases = (0, Lt.d)("Player").nodeNameAliases, Ot = new bt(Ct, wt);
          const ef = ut.FW().boundingBox;
          ut.position.y = ((24 - ef.maximum.y + ef.minimum.y) / 2 - 1 / 32) / kt, ut.position.z = -1 / kt, ut.rotationQuaternion = null;
          const Lf = Math.PI / 18,
            nf = ef.maximum.y / kt;
          ut.rotation.x = Lf;
          const Ef = Math.cos(Lf),
            af = Math.sin(Lf);
          ut.position.y += nf * (1 - Ef) + 0 * af, ut.position.z -= nf * af + 0 * (1 - Ef);
          const df = new of.b("capeMaterial", ut.pW());
          ut.material = df;
          const sf = new Xf.e(1, 1, 1);
          df.diffuseColor = new Xf.e, df.specularColor = new Xf.e, df.emissiveColor = new Xf.e, df.ambientColor = new Xf.e, sf.scaleToRef(.43, df.diffuseColor), sf.scaleToRef(1.75, df.ambientColor), df.freeze();
          const Df = new uf.c("light", new zf.n(-.1, 1, -.3), Dt);
          Df.diffuse = new Xf.e(1, 1, 1), Df.specular = new Xf.e(1, 1, 1), Df.groundColor = new Xf.e(.5, .5, .5)
        }))
      }(), new St(ff, tf)
    }
  },
  37291: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    var bf = If(1494);

    function ef() {
      var ff, tf;
      return null !== (ff = null === (tf = screen.orientation) || void 0 === tf ? void 0 : tf.type) && void 0 !== ff ? ff : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Lf = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ef() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ef(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, bf.mw)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ff of this.resizers) ff()
          }
        }), 1e3)
      }
      heldSizer(ff) {
        let tf = !1;
        return () => {
          if (tf && this.isHeld()) return null;
          const If = ff();
          return tf ||= null !== If, If
        }
      }
      onRelease(ff) {
        return this.resizers.add(ff), () => {
          this.resizers.delete(ff)
        }
      }
    }
  },
  39628: (ff, tf, If) => {
    function bf(ff, tf, If) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ff, tf).getContext("2d", If);
      const bf = document.createElement("canvas");
      return bf.width = ff, bf.height = tf, bf.getContext("2d", If)
    }

    function ef(ff, tf) {
      return ff.getContext("2d", tf)
    }
    If.d(tf, {
      d: () => ef,
      f: () => bf
    })
  },
  43483: (ff, tf, If) => {
    function bf(ff, tf, If) {
      return new Promise((bf => {
        const ef = setTimeout((() => {
            Lf(), bf(null)
          }), If),
          Lf = tf((() => {
            clearTimeout(ef);
            const tf = ff();
            bf(null === tf ? null : function(ff) {
              if (0 === ff.width || 0 === ff.height) return null;
              const tf = document.createElement("canvas");
              tf.width = ff.width, tf.height = ff.height;
              const If = tf.getContext("2d");
              return If ? (If.drawImage(ff, 0, 0), tf) : null
            }(tf))
          }))
      }))
    }
    If.d(tf, {
      e: () => bf
    })
  },
  39589: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      f: () => Lf
    });
    const bf = 4e5,
      ef = 2;

    function Lf(ff, tf, If) {
      let [Lf, nf] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ff, tf], Ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bf, af = Math.min(Number.isFinite(If) && If > 0 ? If : 1, ef);
      const df = Math.max(0, Lf, ff) * Math.max(0, nf, tf) * af * af;
      return df > Ef && (af *= Math.sqrt(Ef / df)), [Math.max(1, Math.floor(Math.max(0, ff) * af)), Math.max(1, Math.floor(Math.max(0, tf) * af))]
    }
  },
  39705: (ff, tf, If) => {
    function bf() {
      return If(39714)
    }

    function ef() {
      return If(39723)
    }

    function Lf(ff) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ff)
    }
    If.d(tf, {
      d: () => Lf,
      h: () => bf,
      l: () => ef
    })
  },
  43489: (ff, tf, If) => {
    var bf = {
      "./cape_cow_cream.png": 30669,
      "./cape_cow_normal.png": 30678,
      "./cape_creator_level1.png": 30683,
      "./cape_creator_level2.png": 30687,
      "./cape_creator_level3.png": 30692,
      "./cape_gift.png": 30700,
      "./cape_none.png": 30708,
      "./cape_pig.png": 30716,
      "./cape_sheep.png": 30720,
      "./cape_super.png": 30729,
      "./cape_super_inverted.png": 30734,
      "./cape_youtuber.png": 30742
    };

    function ef(ff) {
      var tf = Lf(ff);
      return If(tf)
    }

    function Lf(ff) {
      if (!If.o(bf, ff)) {
        var tf = new Error("Cannot find module '" + ff + "'");
        throw tf.code = "MODULE_NOT_FOUND", tf
      }
      return bf[ff]
    }
    ef.keys = function() {
      return Object.keys(bf)
    }, ef.resolve = Lf, ff.exports = ef, ef.id = 43489
  },
  39714: (ff, tf, If) => {
    ff.exports = If.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39723: (ff, tf, If) => {
    ff.exports = If.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);