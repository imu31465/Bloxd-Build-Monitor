export const id = 226;
export const ids = [226];
export const modules = {
  45675: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      g: () => wk
    });
    var rk = jk(3992);

    function Yk(kk) {
      return void 0 === kk ? void 0 : [kk[0], kk[1], kk[2]]
    }

    function Qk(kk) {
      const Rk = kk.particles;
      return {
        opts: {
          texture: Rk.texture,
          capacity: Rk.capacity,
          minLifeTime: Rk.minLifeTime,
          maxLifeTime: Rk.maxLifeTime,
          minSize: Rk.minSize,
          maxSize: Rk.maxSize,
          minEmitPower: Rk.minEmitPower,
          maxEmitPower: Rk.maxEmitPower,
          emitRate: Rk.emitRate,
          gravity: Yk(Rk.gravity),
          dir1: Yk(Rk.dir1),
          dir2: Yk(Rk.dir2),
          colorGradients: Rk.colorGradients,
          blendMode: Rk.blendMode
        },
        half: [Rk.width / 2, Rk.height / 2, Rk.depth / 2]
      }
    }

    function wk(kk, Rk) {
      const jk = jk => {
        switch (kk.blendMode) {
          case rk.g.OneOne:
            return [jk[0] * Rk, jk[1] * Rk, jk[2] * Rk, jk[3]];
          case rk.g.Multiply:
            return [255 - (255 - jk[0]) * Rk, 255 - (255 - jk[1]) * Rk, 255 - (255 - jk[2]) * Rk, jk[3]];
          default:
            return [jk[0], jk[1], jk[2], jk[3] * Rk]
        }
      };
      return {
        ...kk,
        colorGradients: kk.colorGradients.map((kk => ({
          ...kk,
          minColor: jk(kk.minColor),
          ...kk.maxColor && {
            maxColor: jk(kk.maxColor)
          }
        })))
      }
    }
  },
  45668: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      i: () => Uk,
      k: () => yk,
      n: () => Ck
    });
    var rk = jk(163),
      Yk = jk(3284),
      Qk = jk(4917);
    const wk = {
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
      Tk = ["hat", "head"];
    class ck {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = kk, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.RD = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(kk) {
        var Rk;
        const {
          feet: jk,
          heading: rk,
          tuning: Yk
        } = kk, Qk = Math.min(Math.max(kk.dt, 0), .1), {
          pose: wk,
          RD: Tk,
          target: ck
        } = this;
        if (this.started && Qk > 0) {
          const kk = Math.hypot(jk[0] - this.lastFeet[0], jk[1] - this.lastFeet[1], jk[2] - this.lastFeet[2]);
          this.speed += (kk / Qk - this.speed) * Math.min(Qk / .15, 1)
        }
        this.lastFeet[0] = jk[0], this.lastFeet[1] = jk[1], this.lastFeet[2] = jk[2];
        const Uk = this.speed > .3;
        this.stillS = Uk ? 0 : this.stillS + Qk;
        const Ak = this.stillS >= .6 && !this.tricking(Yk) ? "perched" : "flying";
        "flying" === Ak && "perched" === wk.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Qk, this.stepTrick(Yk, "flying" === Ak && Uk && this.sinceTakeOffS >= .4, Qk), wk.mode = Ak, wk.moving = Uk;
        const Ek = Math.sin(rk),
          Gk = Math.cos(rk);
        "perched" === Ak ? (Ck(ck, jk, Yk.perchOffset, Ek, Gk), ck[1] += kk.headTopY - jk[1]) : (Ck(ck, jk, Yk.followOffset, Ek, Gk), ck[1] += yk(Yk, kk.timeS));
        const {
          pos: Lk
        } = wk, Dk = Math.hypot(ck[0] - Lk[0], ck[1] - Lk[1], ck[2] - Lk[2]);
        if (!this.started || Dk > 8 || "perched" === Ak && (this.perchLocked || Dk < .05)) this.perchLocked = this.started && "perched" === Ak, Lk[0] = ck[0], Lk[1] = ck[1], Lk[2] = ck[2], Tk[0] = Tk[1] = Tk[2] = 0;
        else {
          const kk = Yk.followStiffness;
          for (let Rk = 0; Rk < 3; Rk++) Tk[Rk] += (kk * kk * (ck[Rk] - Lk[Rk]) - 2 * kk * Tk[Rk]) * Qk, Lk[Rk] += Tk[Rk] * Qk
        }
        const bk = rk + Yk.yawOffset;
        var Bk;
        return this.started ? wk.yaw += ((Bk = bk - wk.yaw) - 2 * Math.PI * Math.round(Bk / (2 * Math.PI))) * Math.min(8 * Qk, 1) : wk.yaw = bk, this.started = !0, wk.seated = "perched" === Ak && this.perchLocked, wk.clip = null === (Rk = Yk.clips) || void 0 === Rk ? void 0 : Rk[this.tQ(Ak, Yk)], wk
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(kk) {
        return void 0 !== kk.trick && this.trickS < kk.trick.lengthS
      }
      stepTrick(kk, Rk, jk) {
        var rk;
        this.trickS += jk;
        const {
          trick: Yk
        } = kk;
        Yk && void 0 !== (null === (rk = kk.clips) || void 0 === rk ? void 0 : rk.trick) && Rk && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Yk)), this.untilTrickS -= jk, this.untilTrickS <= 0 && !this.tricking(kk) && (this.trickS = 0, this.untilTrickS = this.trickGap(Yk)))
      }
      trickGap(kk) {
        let {
          minGapS: Rk,
          maxGapS: jk
        } = kk;
        return Rk + (jk - Rk) * this.random()
      }
      tQ(kk, Rk) {
        return "perched" === kk ? this.perchLocked ? "perch" : "land" : this.tricking(Rk) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function yk(kk, Rk) {
      return kk.bobAmplitude * Math.sin(2 * Math.PI * kk.bobHz * Rk)
    }

    function Uk(kk, Rk) {
      let jk = Qk.f;
      for (const Qk of Tk) {
        const Tk = kk[Qk];
        if (void 0 === Tk) continue;
        const ck = (0, rk.b)(wk[Qk], Tk);
        void 0 !== ck && ck > jk && !Ak((0, rk.b)(Yk.i[Qk], Tk), Rk) && (jk = ck)
      }
      return (jk - Qk.f) / 64
    }

    function Ak(kk, Rk) {
      var jk;
      const rk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.attachments) && void 0 !== jk ? jk : [];
      return rk.length > 0 && rk.every((kk => {
        var jk, rk;
        return null !== (jk = null === (rk = kk.hideOnArmourPartsEquip) || void 0 === rk ? void 0 : rk.some(Rk)) && void 0 !== jk && jk
      }))
    }

    function Ck(kk, Rk, jk, rk, Yk) {
      const [Qk, wk, Tk] = jk;
      kk[0] = Rk[0] + Qk * Yk + Tk * rk, kk[1] = Rk[1] + wk, kk[2] = Rk[2] - Qk * rk + Tk * Yk
    }
  },
  44279: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      g: () => wk
    });
    var rk = jk(7841);
    const Yk = "particle-",
      Qk = new Set(rk.b);

    function wk(kk) {
      return Qk.has(kk)
    }
  },
  12741: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      e: () => ck,
      h: () => Tk
    });
    jk(29);
    var rk = jk(2602),
      Yk = jk(1907),
      Qk = jk(1888);
    const wk = kk => {
        var Rk, jk;
        return (0, Qk.l)() && null !== (Rk = null === (jk = (0, Yk.c)()) || void 0 === jk ? void 0 : jk.getGlyphForNoaAction(kk)) && void 0 !== Rk ? Rk : null
      },
      Tk = "controllerGlyph:",
      ck = kk => kk.startsWith(Tk);
    Qk.d, rk.e, rk.b
  },
  45660: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      openCharacterPreview: () => FR
    });
    var rk = jk(44814),
      Yk = jk(3354),
      Qk = jk(757),
      wk = jk(41929),
      Tk = jk(3287),
      ck = jk(41938),
      yk = jk(43159),
      Uk = jk(43413),
      Ak = jk(44765),
      Ck = jk(43688),
      Ek = jk(43583),
      Gk = jk(43684),
      Lk = jk(43588),
      Dk = jk(45617),
      bk = jk(44779),
      Bk = jk(45587),
      Ik = jk(44775),
      dk = jk(44903);
    jk(5701), jk(5706);
    new Set;
    jk(21), jk(6913), jk(5876);
    jk(132), jk(117), jk(39), jk(1026), jk(798);

    function lk() {
      return Promise.all([jk.e(342), jk.e(409), jk.e(0)]).then((() => jk(66058)))
    }
    var Sk = jk(39153),
      qk = jk(45668),
      nk = jk(45675),
      Kk = jk(45214);
    var ak = jk(6164),
      pk = jk(45096);
    const zk = [0, 1, 0];
    class Fk {
      constructor(kk) {
        this.node = kk, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Rk of kk.getChildTransformNodes()) this.nodesByName.set(Rk.name, Rk), this.rests.set(Rk.name, (0, pk.h)(Rk))
      }
      play(kk, Rk) {
        const jk = this.clip(kk);
        jk && (jk.pose.pose(Rk), (0, pk.q)(jk.pose, jk.nodes))
      }
      clip(kk) {
        let Rk = this.clips.get(kk);
        if (void 0 === Rk) {
          const jk = (0, pk.i)(kk, (kk => {
            var Rk;
            return null !== (Rk = this.rests.get(kk)) && void 0 !== Rk ? Rk : null
          }));
          Rk = jk && {
            pose: jk,
            nodes: jk.boneNames.map((kk => this.nodesByName.get(kk)))
          }, this.clips.set(kk, Rk)
        }
        return Rk
      }
    }

    function Hk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new Ck.j(kk[0] * Rk, kk[1] * Rk, kk[2] * Rk)
    }
    class Zk {
      constructor(kk, Rk) {
        this.OR = kk, this.scale = Rk, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(kk) {
        var Rk;
        this.petName = kk, null === (Rk = this.shownPet) || void 0 === Rk || Rk.node.zK(!1), this.shownPet = null;
        const jk = (0, Sk.i)(kk);
        if (!jk) return;
        let rk;
        try {
          rk = await this.petNode(jk.model)
        } catch {
          return
        }
        this.petName === kk && (rk.node.zK(!0), this.shownPet = rk)
      }
      setAura(kk) {
        const Rk = (0, Sk.e)(kk);
        return kk === this.auraName && Rk === this.auraTuning || (this.auraName = kk, this.auraTuning = Rk, this.auraDrawn = this.showAura(kk, Rk)), this.auraDrawn
      }
      async showAura(kk, Rk) {
        var jk, rk, Yk;
        const Qk = ++this.auraSeq;
        if (null === (jk = this.aura) || void 0 === jk || jk.dispose(!1), this.aura = null, !Rk) return;
        const wk = await async function() {
          return (await lk()).createSceneParticleSystem
        }().catch((Rk => (console.error(`Couldn't load the preview's particles for ${kk}:`, Rk), null)));
        if (!wk || Qk !== this.auraSeq) return;
        const {
          scale: Tk
        } = this, {
          opts: ck,
          half: yk
        } = (0, nk.d)(Rk), Uk = wk(this.OR, `aura|${kk}`, ck.capacity), Ak = this.particleTexture(Rk.particles.texture);
        Uk.texture = Ak,
          function(kk, Rk) {
            var jk;
            kk.blendMode = Rk.blendMode, kk.minLifeTime = Rk.minLifeTime, kk.maxLifeTime = Rk.maxLifeTime, kk.minSize = Rk.minSize, kk.maxSize = Rk.maxSize, kk.minEmitPower = Rk.minEmitPower, kk.maxEmitPower = Rk.maxEmitPower;
            const rk = null !== (jk = Rk.gravity) && void 0 !== jk ? jk : [0, 0, 0];
            kk.gravity = new Ck.j(rk[0], rk[1], rk[2]);
            for (const Yk of Rk.colorGradients) kk.addColorGradient(Yk.timeFraction, (0, Kk.i)(Yk.minColor), Yk.maxColor ? (0, Kk.i)(Yk.maxColor) : void 0)
          }(Uk, {
            ...ck,
            minSize: ck.minSize * Tk,
            maxSize: ck.maxSize * Tk,
            minEmitPower: ck.minEmitPower * Tk,
            maxEmitPower: ck.maxEmitPower * Tk,
            gravity: ck.gravity && [ck.gravity[0] * Tk, ck.gravity[1] * Tk, ck.gravity[2] * Tk]
          }), Uk.emitRate = ck.emitRate, Uk.createBoxEmitter(Hk(null !== (rk = ck.dir1) && void 0 !== rk ? rk : zk), Hk(null !== (Yk = ck.dir2) && void 0 !== Yk ? Yk : zk), Hk(yk, -Tk), Hk(yk, Tk));
        const [Ek, Gk, Lk] = Rk.offset;
        Uk.emitter = new Ck.j(Ek * Tk, (Gk - 1) * Tk, Lk * Tk), Uk.start(), this.aura = Uk;
        const Dk = Ak.mirror;
        Dk.isReady() || Dk.loadingError || await new Promise((Rk => {
          Dk.onLoadObservable.addOnce((() => {
            Rk()
          })), Dk.getInternalTexture().onErrorObservable.addOnce((jk => {
            let {
              message: rk
            } = jk;
            console.error(`Preview aura ${kk}'s texture failed to load: ${rk}`), Rk()
          }))
        }))
      }
      writePose(kk) {
        var Rk;
        if (!this.shownPet) return;
        const jk = (0, Sk.i)(this.petName),
          {
            scale: rk
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, jk);
        const [Yk, Qk, wk] = jk.followOffset, {
          node: Tk
        } = this.shownPet;
        Tk.position.set(Yk * rk, (Qk + (0, qk.k)(jk, kk) - 1) * rk, wk * rk), Tk.rotation.y = jk.yawOffset, Tk.XA.B_(jk.scale * rk), null !== (Rk = jk.clips) && void 0 !== Rk && Rk.fly && this.shownPet.play(jk.clips.fly, kk)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(kk, Rk) {
        var jk, rk, Yk;
        const {
          node: Qk
        } = kk;
        Qk.position.B_(0), Qk.rotation.y = Rk.yawOffset, Qk.XA.B_(1);
        const wk = null !== (jk = null === (rk = Rk.clips) || void 0 === rk ? void 0 : rk.perch) && void 0 !== jk ? jk : null === (Yk = Rk.clips) || void 0 === Yk ? void 0 : Yk.fly;
        wk && kk.play(wk, 0);
        const {
          min: Tk,
          max: ck
        } = Qk.getHierarchyBoundingVectors(!0), yk = 2 * this.scale / (ck.y - Tk.y);
        Qk.XA.B_(yk), Qk.position.set(-(Tk.x + ck.x) / 2 * yk, -(Tk.y + ck.y) / 2 * yk, -(Tk.z + ck.z) / 2 * yk)
      }
      petNode(kk) {
        let Rk = this.petNodes.get(kk);
        return Rk || (Rk = (0, Bk.g)(this.OR, kk, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Rk => {
          const jk = new Ik.e(`pet|${kk}`, this.OR);
          jk.zK(!1);
          for (const kk of Rk.rootNodes) kk.parent = jk, (0, Bk.j)(kk, !0);
          return new Fk(jk)
        }), (Rk => {
          throw this.petNodes.delete(kk), console.error(`Failed to load preview pet ${kk}:`, Rk), Rk
        })), this.petNodes.set(kk, Rk)), Rk
      }
      particleTexture(kk) {
        let Rk = this.particleTextures.get(kk);
        return Rk || (Rk = (0, dk.j)(this.OR, (0, ak.g)(kk)), this.particleTextures.set(kk, Rk)), Rk
      }
    }
    var tk = jk(43696),
      Xk = jk(43711),
      xk = jk(43729);

    function Jk(kk) {
      const Rk = [],
        jk = [],
        rk = [],
        Yk = [],
        Qk = void 0 !== kk.width ? kk.width : void 0 !== kk.size ? kk.size : 1,
        wk = void 0 !== kk.height ? kk.height : void 0 !== kk.size ? kk.size : 1,
        Tk = 0 === kk.sideOrientation ? 0 : kk.sideOrientation || Xk.c.DEFAULTSIDE,
        ck = Qk / 2,
        yk = wk / 2;
      jk.push(-ck, -yk, 0), rk.push(0, 0, -1), Yk.push(0, xk.d ? 1 : 0), jk.push(ck, -yk, 0), rk.push(0, 0, -1), Yk.push(1, xk.d ? 1 : 0), jk.push(ck, yk, 0), rk.push(0, 0, -1), Yk.push(1, xk.d ? 0 : 1), jk.push(-ck, yk, 0), rk.push(0, 0, -1), Yk.push(0, xk.d ? 0 : 1), Rk.push(0), Rk.push(1), Rk.push(2), Rk.push(0), Rk.push(2), Rk.push(3), Xk.c._ComputeSides(Tk, jk, Rk, rk, Yk, kk.frontUVs, kk.backUVs);
      const Uk = new Xk.c;
      return Uk.indices = Rk, Uk.positions = jk, Uk.normals = rk, Uk.uvs = Yk, Uk
    }

    function Nk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rk = new tk.b(kk, jk);
      Rk.sideOrientation = tk.b._GetDefaultSideOrientation(Rk.sideOrientation), rk._originalBuilderSideOrientation = Rk.sideOrientation;
      return Jk(Rk).applyToMesh(rk, Rk.updatable), Rk.sourcePlane && (rk.translate(Rk.sourcePlane.normal, -Rk.sourcePlane.d), rk.setDirection(Rk.sourcePlane.normal.scale(-1))), rk
    }
    let vk = !1;
    vk || (vk = !0, Xk.c.CreatePlane = Jk, tk.b.CreatePlane = (kk, Rk, jk, rk, Yk) => Nk(kk, {
      size: Rk,
      width: Rk,
      height: Rk,
      sideOrientation: Yk,
      updatable: rk
    }, jk));
    var fk = jk(45649),
      ik = jk(45638),
      Vk = jk(41422),
      sk = jk(41444),
      uk = jk(41522);
    jk(1528), jk(1583), jk(2790), jk(2798), jk(484);
    new WeakMap;
    jk(45340), jk(45652);
    jk(44892), jk(1591), jk(2613), jk(6173), jk(2584), jk(12741);
    jk(44279);
    jk(41432), jk(41449);
    Object.create(null), Object.create(null);
    const Pk = .2 / 64;
    var mk = jk(6507);
    class hk {
      constructor(kk, Rk) {
        this.scale = Rk, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new fk.d("previewNametag", this.canvas, kk, !1, Dk.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const jk = new Lk.e("previewNametag", kk);
        jk.diffuseTexture = this.texture, jk.useAlphaFromDiffuseTexture = !0, jk.emissiveColor = Gk.d.White(), jk.disableLighting = !0, this.plane = Nk("previewNametag", {
          size: 1
        }, kk), this.plane.material = jk, this.plane.billboardMode = ik.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.fN = !1, this.plane.zK(!1)
      }
      set(kk) {
        var Rk;
        if (kk !== this.shown) {
          if (this.shown = kk, null === (Rk = this.stopRedrawing) || void 0 === Rk || Rk.call(this), this.stopRedrawing = null, null === kk || void 0 === kk || !kk.name) return this.heightPx = 0, void this.plane.zK(!1);
          uk.k.untilLoadedFor(kk.name).then((() => {
            this.shown === kk && (this.draw(kk), this.stopRedrawing = (0, uk.j)((() => {
              this.draw(kk)
            })))
          }))
        }
      }
      update(kk, Rk) {
        if (0 === this.heightPx) return;
        const jk = -this.scale,
          rk = mk.e + Rk,
          Yk = rk * this.scale + jk,
          Qk = kk.position,
          wk = Math.hypot(Qk.x, Qk.y - Yk, Qk.z) / this.scale,
          Tk = 2 * wk * Math.tan(kk.fov / 2) * kk.YB().getAspectRatio(kk),
          ck = Math.min((0, mk.g)(wk), .9 * Tk / (Pk * this.widthPx)),
          yk = ck * Pk * this.heightPx;
        this.plane.position.set(0, jk + (rk + .5 * yk - .05) * this.scale, 0);
        const Uk = ck * Pk * this.scale;
        this.plane.XA.set(Uk * this.widthPx, Uk * this.heightPx, 1)
      }
      draw(kk) {
        const Rk = (0, Vk.c)(this.canvas),
          jk = (0, sk.d)({
            name: kk.name,
            ranks: kk.ranks,
            colour: kk.nameColour,
            mesh: !0
          }, Rk, uk.t);
        if (null === jk) return this.heightPx = 0, void this.plane.zK(!1);
        this.texture.scaleTo(Math.ceil(2 * jk.width), Math.ceil(2 * jk.height)), Rk.scale(2, 2), jk.draw(Rk), this.texture.update(), this.widthPx = jk.width, this.heightPx = jk.height, this.plane.zK(!0)
      }
    }
    var gk = jk(6498),
      ek = jk(45574);
    const Wk = (Ok = 4, Mk = ek.t, Ok / (8 * Mk));
    var Ok, Mk;
    class kR {
      constructor(kk, Rk) {
        this.animator = kk, this.attachments = Rk, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(kk) {
        kk !== this.walk && (this.release(), this.walk = kk, this.cycle = 0)
      }
      write(kk) {
        const {
          walk: Rk,
          animator: jk
        } = this;
        null !== Rk && (jk.isAnimationPlaying(ck.e.Emote) ? this.release() : (this.cycle = (this.cycle + kk * Wk) % 1, Rk.bodyPose(jk).apply(jk, Rk.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Rk, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var RR = jk(45235),
      jR = jk(45584),
      rR = (jk(45589), jk(43765), jk(45596), jk(4904)),
      YR = jk(41384),
      QR = jk(45683);
    let wR, TR, cR, yR, UR, AR, CR, ER, GR, LR, DR, bR, BR, IR;
    const dR = 8.33,
      lR = document.createElement("canvas");
    async function SR() {
      await new Promise((kk => {
        setTimeout((() => {
          kk()
        }), 100)
      }))
    }
    lR.classList.add("CharCustomisationPreviewCanvas");
    const qR = {};

    function nR(kk, Rk) {
      if (!yR) return;
      const wk = (0, Yk.g)();
      if (wk.Nx(!1), rk.c.Player.meshApi.updatePlayerCosmetic(wk.yN, CR, kk, Rk, !0), bR.wear(kk, Rk), "cape" === kk)
        if (Rk === Qk.i) UR.zK(!1);
        else {
          UR.zK(!0);
          UR.material.diffuseTexture = new Dk.b(jk(45689)(`./cape_${Rk}.png`), UR.e_(), {
            invertY: !1,
            samplingMode: Dk.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== kk ? "pet" === kk ? qR.pet = LR.setPet(Rk) : "aura" === kk ? qR.aura = LR.setAura(Rk) : qR[kk] = GR.update(kk, Rk) : IR.set((0, RR.b)(Rk))
    }

    function KR(kk, Rk) {
      const [jk, rk] = (0, YR.f)(kk, Rk, window.devicePixelRatio);
      wR.setSize(Math.max(jk, Math.floor(kk)), Math.max(rk, Math.floor(Rk)))
    }
    let aR = 0;
    class pR {
      constructor(kk, Rk) {
        var jk;
        this.framing = Rk, this.ready = BR, this.dev = {
          canvas: () => lR,
          captureFrame: kk => (0, QR.d)((() => this.closed ? null : lR), (kk => {
            const Rk = cR.onAfterRenderObservable.addOnce(kk);
            return () => {
              cR.onAfterRenderObservable.remove(Rk)
            }
          }), kk),
          isolateHead(kk) {
            const Rk = AR.getNodeNames(CR);
            for (let jk = 0; jk < Rk.length; jk++) "HeadMesh" !== Rk[jk] && "__root__" !== Rk[jk] && "TorsoNode" !== Rk[jk] && AR.setNodeEnabled(CR, jk, !1);
            if (kk) {
              const kk = AR.getNamedNode(CR, "HeadMesh");
              AR.setNodeDisableColorWrite(CR, kk, !0, (kk => {
                const Rk = new Lk.e(`${kk.name}_depthOnly`, kk.e_());
                return Rk.disableColorWrite = !0, Rk
              }))
            }
            AR.setPosition(CR, 0, -12, 0), DR.set(null), nR("pet", "pet_none"), nR("aura", "aura_none"), nR("walk", "walk_none")
          },
          fitOutfit: kk => {
            bR.setFits(kk && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const kk = AR.getNodeNames(CR).length;
            for (let Rk = 0; Rk < kk; Rk++) AR.setNodeEnabled(CR, Rk, !1);
            UR.zK(!1), nR("aura", "aura_none"), DR.set(null), LR.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (jk = DR) || void 0 === jk || jk.set(null);
        const rk = kk.getBoundingClientRect();
        KR(rk.width, rk.height), aR++, wR.stopRenderLoop(), wR.runRenderLoop((() => {
          var kk, Rk, jk, rk, Yk;
          const Qk = wR.getDeltaTime();
          null === (kk = IR) || void 0 === kk || kk.write(Qk), null === (Rk = ER) || void 0 === Rk || Rk.render(Qk);
          const wk = performance.now() / 1e3;
          null === (jk = GR) || void 0 === jk || jk.writePoses(wk), null === (rk = LR) || void 0 === rk || rk.writePose(wk), null === (Yk = DR) || void 0 === Yk || Yk.update(TR, bR.rise), cR.render()
        }))
      }
      isReady() {
        return !!yR
      }
      setCosmetic(kk, Rk) {
        nR(kk, Rk)
      }
      setArmour(kk) {}
      showScene(kk) {}
      setParked(kk) {}
      setStill(kk) {}
      setNametag(kk) {
        var Rk;
        null === (Rk = DR) || void 0 === Rk || Rk.set(kk)
      }
      playEmote(kk) {
        if (!ER) return;
        if (!kk) return void ER.stopAnimation(ck.e.Emote);
        const Rk = (0, wk.f)((0, Tk.j)(kk).animation);
        ER.startAnimation(Rk, ck.e.Emote, 0, Tk.b)
      }
      async untilDrawn(kk) {
        if (await SR(), "cape" === kk && UR) {
          const kk = UR.material,
            Rk = null === kk || void 0 === kk ? void 0 : kk.diffuseTexture;
          Rk && !Rk.isReady() && (await new Promise((kk => {
            Rk.onLoadObservable.addOnce((() => {
              kk()
            }))
          })), await SR())
        }
        qR[kk] && (await qR[kk], await SR()), await cR.whenReadyAsync(), await new Promise((kk => {
          cR.onAfterRenderObservable.addOnce((() => {
            kk()
          }))
        }))
      }
      setOrbit(kk) {
        zR(kk)
      }
      resetCamera() {
        TR.inertialAlphaOffset = 0, TR.inertialBetaOffset = 0, TR.inertialRadiusOffset = 0, this.setZoom(null), bR.setFits("player" === this.framing), zR(rR.e[this.framing])
      }
      setZoom(kk) {
        var Rk, jk;
        TR.lowerRadiusLimit = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.min) && void 0 !== Rk ? Rk : null, TR.upperRadiusLimit = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.max) && void 0 !== jk ? jk : null, null !== kk && zR({
          yaw: TR.alpha,
          pitch: TR.beta,
          radius: kk.radius
        })
      }
      resize(kk, Rk) {
        KR(kk, Rk)
      }
      close() {
        var kk;
        this.closed || (this.closed = !0, aR--, 0 === aR && (wR.stopRenderLoop(), null === (kk = DR) || void 0 === kk || kk.set(null)))
      }
    }

    function zR(kk) {
      let {
        yaw: Rk,
        pitch: jk,
        radius: rk,
        target: Yk
      } = kk;
      bR.orbit((() => {
        TR.alpha = Rk, TR.beta = jk, rk && (TR.radius = rk), Yk && TR.target.set(Yk[0], Yk[1], Yk[2])
      }))
    }

    function FR(kk, Rk) {
      return kk.appendChild(lR), wR || function() {
        wR = new yk.b(lR, !0, {
          preserveDrawingBuffer: !0
        });
        const kk = (0, Yk.g)();
        wR.y_ = kk.JA.engine.y_, cR = new Uk.c(wR), cR.clearColor = new Gk.h(0, 0, 0, 0), cR.ambientColor = new Gk.d(1, 1, 1), TR = new Ak.b("kE", 0, 0, 1, Ck.j.Zero(), cR), TR.attachControl(lR, !0), TR.panningSensibility = 0, bR = new gk.b(TR, dR, rR.e.player.pitch), BR = (0, rk.o)("Player", cR, !0).then((Rk => {
          yR = Rk.meshApi, UR = Rk.capeMesh, AR = kk.JA.T_, CR = (0, rk.f)("Player", dR, !0, !0), AR.setPosition(CR, 0, -dR, 0);
          const jk = AR.getNamedNode(CR, "BodyMesh");
          AR.attachTransformNode(UR, CR, jk), AR.set(CR, "aOpacity", 1), AR.K8(CR, "aOpacity", 1), GR = new Bk.c(cR, AR, CR), LR = new Zk(cR, dR), DR = new hk(cR, dR), ER = new bk.b, ER.mC = kk, ER.thinInstMgr = AR, ER.Q_ = CR, ER.A_ = AR.JN(CR, 0), ER.modelLifeformType = "Player", ER.nodeNameAliases = (0, jR.e)("Player").nodeNameAliases, IR = new kR(ER, GR);
          const Yk = UR.B3().boundingBox;
          UR.position.y = ((24 - Yk.maximum.y + Yk.minimum.y) / 2 - 1 / 32) / dR, UR.position.z = -1 / dR, UR.rotationQuaternion = null;
          const Qk = Math.PI / 18,
            wk = Yk.maximum.y / dR;
          UR.rotation.x = Qk;
          const Tk = Math.cos(Qk),
            ck = Math.sin(Qk);
          UR.position.y += wk * (1 - Tk) + 0 * ck, UR.position.z -= wk * ck + 0 * (1 - Tk);
          const yk = new Lk.e("capeMaterial", UR.e_());
          UR.material = yk;
          const Uk = new Gk.d(1, 1, 1);
          yk.diffuseColor = new Gk.d, yk.specularColor = new Gk.d, yk.emissiveColor = new Gk.d, yk.ambientColor = new Gk.d, Uk.scaleToRef(.43, yk.diffuseColor), Uk.scaleToRef(1.75, yk.ambientColor), yk.freeze();
          const Ak = new Ek.e("light", new Ck.j(-.1, 1, -.3), cR);
          Ak.diffuse = new Gk.d(1, 1, 1), Ak.specular = new Gk.d(1, 1, 1), Ak.groundColor = new Gk.d(.5, .5, .5)
        }))
      }(), new pR(kk, Rk)
    }
  },
  41422: (kk, Rk, jk) => {
    function rk(kk, Rk, jk) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, Rk).getContext("2d", jk);
      const rk = document.createElement("canvas");
      return rk.width = kk, rk.height = Rk, rk.getContext("2d", jk)
    }

    function Yk(kk, Rk) {
      return kk.getContext("2d", Rk)
    }
    jk.d(Rk, {
      c: () => Yk,
      e: () => rk
    })
  },
  45683: (kk, Rk, jk) => {
    function rk(kk, Rk, jk) {
      return new Promise((rk => {
        const Yk = setTimeout((() => {
            Qk(), rk(null)
          }), jk),
          Qk = Rk((() => {
            clearTimeout(Yk);
            const Rk = kk();
            rk(null === Rk ? null : function(kk) {
              if (0 === kk.width || 0 === kk.height) return null;
              const Rk = document.createElement("canvas");
              Rk.width = kk.width, Rk.height = kk.height;
              const jk = Rk.getContext("2d");
              return jk ? (jk.drawImage(kk, 0, 0), Rk) : null
            }(Rk))
          }))
      }))
    }
    jk.d(Rk, {
      d: () => rk
    })
  },
  41384: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      f: () => Qk
    });
    const rk = 4e5,
      Yk = 2;

    function Qk(kk, Rk, jk) {
      let [Qk, wk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, Rk], Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rk, ck = Math.min(Number.isFinite(jk) && jk > 0 ? jk : 1, Yk);
      const yk = Math.max(0, Qk, kk) * Math.max(0, wk, Rk) * ck * ck;
      return yk > Tk && (ck *= Math.sqrt(Tk / yk)), [Math.max(1, Math.floor(Math.max(0, kk) * ck)), Math.max(1, Math.floor(Math.max(0, Rk) * ck))]
    }
  },
  45689: (kk, Rk, jk) => {
    var rk = {
      "./cape_cow_cream.png": 31959,
      "./cape_cow_normal.png": 31964,
      "./cape_creator_level1.png": 31968,
      "./cape_creator_level2.png": 31970,
      "./cape_creator_level3.png": 31975,
      "./cape_gift.png": 31980,
      "./cape_none.png": 31988,
      "./cape_pig.png": 31992,
      "./cape_sheep.png": 31999,
      "./cape_super.png": 32005,
      "./cape_super_inverted.png": 32012,
      "./cape_youtuber.png": 32017
    };

    function Yk(kk) {
      var Rk = Qk(kk);
      return jk(Rk)
    }

    function Qk(kk) {
      if (!jk.o(rk, kk)) {
        var Rk = new Error("Cannot find module '" + kk + "'");
        throw Rk.code = "MODULE_NOT_FOUND", Rk
      }
      return rk[kk]
    }
    Yk.keys = function() {
      return Object.keys(rk)
    }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 45689
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);