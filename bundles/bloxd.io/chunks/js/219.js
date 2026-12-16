export const id = 219;
export const ids = [219];
export const modules = {
  46247: (II, JI, iI) => {
    var pI = {
      "./cape_cow_cream.png": 31724,
      "./cape_cow_normal.png": 31733,
      "./cape_creator_level1.png": 31742,
      "./cape_creator_level2.png": 31749,
      "./cape_creator_level3.png": 31758,
      "./cape_gift.png": 31763,
      "./cape_none.png": 31772,
      "./cape_pig.png": 31780,
      "./cape_sheep.png": 31782,
      "./cape_super.png": 31784,
      "./cape_super_inverted.png": 31791,
      "./cape_youtuber.png": 31794
    };

    function rI(II) {
      var JI = mI(II);
      return iI(JI)
    }

    function mI(II) {
      if (!iI.o(pI, II)) {
        var JI = new Error("Cannot find module '" + II + "'");
        throw JI.code = "MODULE_NOT_FOUND", JI
      }
      return pI[II]
    }
    rI.keys = function() {
      return Object.keys(pI)
    }, rI.resolve = mI, II.exports = rI, rI.id = 46247
  },
  46243: (II, JI, iI) => {
    function pI(II) {
      return void 0 === II ? void 0 : [II[0], II[1], II[2]]
    }

    function rI(II) {
      const JI = II.particles;
      return {
        opts: {
          texture: JI.texture,
          capacity: JI.capacity,
          minLifeTime: JI.minLifeTime,
          maxLifeTime: JI.maxLifeTime,
          minSize: JI.minSize,
          maxSize: JI.maxSize,
          minEmitPower: JI.minEmitPower,
          maxEmitPower: JI.maxEmitPower,
          emitRate: JI.emitRate,
          gravity: pI(JI.gravity),
          dir1: pI(JI.dir1),
          dir2: pI(JI.dir2),
          colorGradients: JI.colorGradients,
          blendMode: JI.blendMode
        },
        half: [JI.width / 2, JI.height / 2, JI.depth / 2]
      }
    }
    iI.d(JI, {
      e: () => rI
    })
  },
  46241: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI,
      f: () => uI,
      i: () => MI,
      m: () => kI
    });
    var pI = iI(139),
      rI = iI(3366),
      mI = iI(5e3);
    const EI = {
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
      gI = ["hat", "head"];
    class wI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = II, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.xL = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(II) {
        var JI;
        const {
          feet: iI,
          heading: pI,
          tuning: rI
        } = II, mI = Math.min(Math.max(II.dt, 0), .1), {
          pose: EI,
          xL: gI,
          target: wI
        } = this;
        if (this.started && mI > 0) {
          const II = Math.hypot(iI[0] - this.lastFeet[0], iI[1] - this.lastFeet[1], iI[2] - this.lastFeet[2]);
          this.speed += (II / mI - this.speed) * Math.min(mI / .15, 1)
        }
        this.lastFeet[0] = iI[0], this.lastFeet[1] = iI[1], this.lastFeet[2] = iI[2];
        const uI = this.speed > .3;
        this.stillS = uI ? 0 : this.stillS + mI;
        const xI = this.stillS >= .6 && !this.tricking(rI) ? "perched" : "flying";
        "flying" === xI && "perched" === EI.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += mI, this.stepTrick(rI, "flying" === xI && uI && this.sinceTakeOffS >= .4, mI), EI.mode = xI, EI.moving = uI;
        const eI = Math.sin(pI),
          PI = Math.cos(pI);
        "perched" === xI ? (kI(wI, iI, rI.perchOffset, eI, PI), wI[1] += II.headTopY - iI[1]) : (kI(wI, iI, rI.followOffset, eI, PI), wI[1] += MI(rI, II.timeS));
        const {
          pos: DI
        } = EI, LI = Math.hypot(wI[0] - DI[0], wI[1] - DI[1], wI[2] - DI[2]);
        if (!this.started || LI > 8 || "perched" === xI && (this.perchLocked || LI < .05)) this.perchLocked = this.started && "perched" === xI, DI[0] = wI[0], DI[1] = wI[1], DI[2] = wI[2], gI[0] = gI[1] = gI[2] = 0;
        else {
          const II = rI.followStiffness;
          for (let JI = 0; JI < 3; JI++) gI[JI] += (II * II * (wI[JI] - DI[JI]) - 2 * II * gI[JI]) * mI, DI[JI] += gI[JI] * mI
        }
        const XI = pI + rI.yawOffset;
        var HI;
        return this.started ? EI.yaw += ((HI = XI - EI.yaw) - 2 * Math.PI * Math.round(HI / (2 * Math.PI))) * Math.min(8 * mI, 1) : EI.yaw = XI, this.started = !0, EI.seated = "perched" === xI && this.perchLocked, EI.clip = null === (JI = rI.clips) || void 0 === JI ? void 0 : JI[this.Di(xI, rI)], EI
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(II) {
        return void 0 !== II.trick && this.trickS < II.trick.lengthS
      }
      stepTrick(II, JI, iI) {
        var pI;
        this.trickS += iI;
        const {
          trick: rI
        } = II;
        rI && void 0 !== (null === (pI = II.clips) || void 0 === pI ? void 0 : pI.trick) && JI && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(rI)), this.untilTrickS -= iI, this.untilTrickS <= 0 && !this.tricking(II) && (this.trickS = 0, this.untilTrickS = this.trickGap(rI)))
      }
      trickGap(II) {
        let {
          minGapS: JI,
          maxGapS: iI
        } = II;
        return JI + (iI - JI) * this.random()
      }
      Di(II, JI) {
        return "perched" === II ? this.perchLocked ? "perch" : "land" : this.tricking(JI) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function MI(II, JI) {
      return II.bobAmplitude * Math.sin(2 * Math.PI * II.bobHz * JI)
    }

    function uI(II, JI) {
      let iI = mI.f;
      for (const mI of gI) {
        const gI = II[mI];
        if (void 0 === gI) continue;
        const wI = (0, pI.b)(EI[mI], gI);
        void 0 !== wI && wI > iI && !xI((0, pI.b)(rI.e[mI], gI), JI) && (iI = wI)
      }
      return (iI - mI.f) / 64
    }

    function xI(II, JI) {
      var iI;
      const pI = null !== (iI = null === II || void 0 === II ? void 0 : II.attachments) && void 0 !== iI ? iI : [];
      return pI.length > 0 && pI.every((II => {
        var iI, pI;
        return null !== (iI = null === (pI = II.hideOnArmourPartsEquip) || void 0 === pI ? void 0 : pI.some(JI)) && void 0 !== iI && iI
      }))
    }

    function kI(II, JI, iI, pI, rI) {
      const [mI, EI, gI] = iI;
      II[0] = JI[0] + mI * rI + gI * pI, II[1] = JI[1] + EI, II[2] = JI[2] - mI * pI + gI * rI
    }
  },
  44577: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      i: () => EI
    });
    var pI = iI(7895);
    const rI = "particle-",
      mI = new Set(pI.e);

    function EI(II) {
      return mI.has(II)
    }
  },
  12428: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => wI,
      i: () => gI
    });
    iI(19);
    var pI = iI(2670),
      rI = iI(1946),
      mI = iI(1928);
    const EI = II => {
        var JI, iI;
        return (0, mI.l)() && null !== (JI = null === (iI = (0, rI.g)()) || void 0 === iI ? void 0 : iI.getGlyphForNoaAction(II)) && void 0 !== JI ? JI : null
      },
      gI = "controllerGlyph:",
      wI = II => II.startsWith(gI);
    mI.b, pI.h, pI.e
  },
  46239: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      openCharacterPreview: () => NJ
    });
    var pI = iI(45286),
      rI = iI(3445),
      mI = iI(756),
      EI = iI(42152),
      gI = iI(3371),
      wI = iI(42159),
      MI = iI(43428),
      uI = iI(43726),
      xI = iI(45233),
      kI = iI(44021),
      eI = iI(43910),
      PI = iI(44014),
      DI = iI(43918),
      LI = iI(46182),
      XI = iI(45254),
      HI = iI(46142),
      qI = iI(45246),
      hI = iI(45381);
    iI(5795), iI(5797);
    new Set;
    iI(12), iI(6964), iI(5931);
    iI(121), iI(114), iI(32), iI(1029), iI(828);

    function ZI() {
      return Promise.all([iI.e(341), iI.e(409), iI.e(0)]).then((() => iI(66672)))
    }
    var KI = iI(45392),
      yI = iI(46241),
      cI = iI(46243),
      nI = iI(45731);
    var CI = iI(6171),
      FI = iI(45602);
    const NI = [0, 1, 0];
    class AI {
      constructor(II) {
        this.node = II, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const JI of II.getChildTransformNodes()) this.nodesByName.set(JI.name, JI), this.rests.set(JI.name, (0, FI.f)(JI))
      }
      play(II, JI) {
        const iI = this.clip(II);
        iI && (iI.pose.pose(JI), (0, FI.n)(iI.pose, iI.nodes))
      }
      clip(II) {
        let JI = this.clips.get(II);
        if (void 0 === JI) {
          const iI = (0, FI.j)(II, (II => {
            var JI;
            return null !== (JI = this.rests.get(II)) && void 0 !== JI ? JI : null
          }));
          JI = iI && {
            pose: iI,
            nodes: iI.boneNames.map((II => this.nodesByName.get(II)))
          }, this.clips.set(II, JI)
        }
        return JI
      }
    }

    function VI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new kI.j(II[0] * JI, II[1] * JI, II[2] * JI)
    }
    class bI {
      constructor(II, JI) {
        this.ip = II, this.scale = JI, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(II) {
        var JI;
        this.petName = II, null === (JI = this.shownPet) || void 0 === JI || JI.node.Iy(!1), this.shownPet = null;
        const iI = (0, KI.k)(II);
        if (!iI) return;
        let pI;
        try {
          pI = await this.petNode(iI.model)
        } catch {
          return
        }
        this.petName === II && (pI.node.Iy(!0), this.shownPet = pI)
      }
      setAura(II) {
        const JI = (0, KI.h)(II);
        return II === this.auraName && JI === this.auraTuning || (this.auraName = II, this.auraTuning = JI, this.auraDrawn = this.showAura(II, JI)), this.auraDrawn
      }
      async showAura(II, JI) {
        var iI, pI, rI;
        const mI = ++this.auraSeq;
        if (null === (iI = this.aura) || void 0 === iI || iI.dispose(!1), this.aura = null, !JI) return;
        const EI = await async function() {
          return (await ZI()).createSceneParticleSystem
        }().catch((JI => (console.error(`Couldn't load the preview's particles for ${II}:`, JI), null)));
        if (!EI || mI !== this.auraSeq) return;
        const {
          scale: gI
        } = this, {
          opts: wI,
          half: MI
        } = (0, cI.e)(JI), uI = EI(this.ip, `aura|${II}`, wI.capacity), xI = this.particleTexture(JI.particles.texture);
        uI.texture = xI,
          function(II, JI) {
            var iI;
            II.blendMode = JI.blendMode, II.minLifeTime = JI.minLifeTime, II.maxLifeTime = JI.maxLifeTime, II.minSize = JI.minSize, II.maxSize = JI.maxSize, II.minEmitPower = JI.minEmitPower, II.maxEmitPower = JI.maxEmitPower;
            const pI = null !== (iI = JI.gravity) && void 0 !== iI ? iI : [0, 0, 0];
            II.gravity = new kI.j(pI[0], pI[1], pI[2]);
            for (const rI of JI.colorGradients) II.addColorGradient(rI.timeFraction, (0, nI.d)(rI.minColor), rI.maxColor ? (0, nI.d)(rI.maxColor) : void 0)
          }(uI, {
            ...wI,
            minSize: wI.minSize * gI,
            maxSize: wI.maxSize * gI,
            minEmitPower: wI.minEmitPower * gI,
            maxEmitPower: wI.maxEmitPower * gI,
            gravity: wI.gravity && [wI.gravity[0] * gI, wI.gravity[1] * gI, wI.gravity[2] * gI]
          }), uI.emitRate = wI.emitRate, uI.createBoxEmitter(VI(null !== (pI = wI.dir1) && void 0 !== pI ? pI : NI), VI(null !== (rI = wI.dir2) && void 0 !== rI ? rI : NI), VI(MI, -gI), VI(MI, gI));
        const [eI, PI, DI] = JI.offset;
        uI.emitter = new kI.j(eI * gI, (PI - 1) * gI, DI * gI), uI.start(), this.aura = uI;
        const LI = xI.mirror;
        LI.isReady() || LI.loadingError || await new Promise((JI => {
          LI.onLoadObservable.addOnce((() => {
            JI()
          })), LI.getInternalTexture().onErrorObservable.addOnce((iI => {
            let {
              message: pI
            } = iI;
            console.error(`Preview aura ${II}'s texture failed to load: ${pI}`), JI()
          }))
        }))
      }
      writePose(II) {
        var JI;
        if (!this.shownPet) return;
        const iI = (0, KI.k)(this.petName),
          {
            scale: pI
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, iI);
        const [rI, mI, EI] = iI.followOffset, {
          node: gI
        } = this.shownPet;
        gI.position.set(rI * pI, (mI + (0, yI.i)(iI, II) - 1) * pI, EI * pI), gI.rotation.y = iI.yawOffset, gI.Gx.PB(iI.scale * pI), null !== (JI = iI.clips) && void 0 !== JI && JI.fly && this.shownPet.play(iI.clips.fly, II)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(II, JI) {
        var iI, pI, rI;
        const {
          node: mI
        } = II;
        mI.position.PB(0), mI.rotation.y = JI.yawOffset, mI.Gx.PB(1);
        const EI = null !== (iI = null === (pI = JI.clips) || void 0 === pI ? void 0 : pI.perch) && void 0 !== iI ? iI : null === (rI = JI.clips) || void 0 === rI ? void 0 : rI.fly;
        EI && II.play(EI, 0);
        const {
          min: gI,
          max: wI
        } = mI.getHierarchyBoundingVectors(!0), MI = 2 * this.scale / (wI.y - gI.y);
        mI.Gx.PB(MI), mI.position.set(-(gI.x + wI.x) / 2 * MI, -(gI.y + wI.y) / 2 * MI, -(gI.z + wI.z) / 2 * MI)
      }
      petNode(II) {
        let JI = this.petNodes.get(II);
        return JI || (JI = (0, HI.h)(this.ip, II, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((JI => {
          const iI = new qI.b(`pet|${II}`, this.ip);
          iI.Iy(!1);
          for (const II of JI.rootNodes) II.parent = iI, (0, HI.n)(II, !0);
          return new AI(iI)
        }), (JI => {
          throw this.petNodes.delete(II), console.error(`Failed to load preview pet ${II}:`, JI), JI
        })), this.petNodes.set(II, JI)), JI
      }
      particleTexture(II) {
        let JI = this.particleTextures.get(II);
        return JI || (JI = (0, hI.l)(this.ip, (0, CI.g)(II)), this.particleTextures.set(II, JI)), JI
      }
    }
    var WI = iI(44028),
      GI = iI(44034),
      jI = iI(44053);

    function oI(II) {
      const JI = [],
        iI = [],
        pI = [],
        rI = [],
        mI = void 0 !== II.width ? II.width : void 0 !== II.size ? II.size : 1,
        EI = void 0 !== II.height ? II.height : void 0 !== II.size ? II.size : 1,
        gI = 0 === II.sideOrientation ? 0 : II.sideOrientation || GI.d.DEFAULTSIDE,
        wI = mI / 2,
        MI = EI / 2;
      iI.push(-wI, -MI, 0), pI.push(0, 0, -1), rI.push(0, jI.d ? 1 : 0), iI.push(wI, -MI, 0), pI.push(0, 0, -1), rI.push(1, jI.d ? 1 : 0), iI.push(wI, MI, 0), pI.push(0, 0, -1), rI.push(1, jI.d ? 0 : 1), iI.push(-wI, MI, 0), pI.push(0, 0, -1), rI.push(0, jI.d ? 0 : 1), JI.push(0), JI.push(1), JI.push(2), JI.push(0), JI.push(2), JI.push(3), GI.d._ComputeSides(gI, iI, JI, pI, rI, II.frontUVs, II.backUVs);
      const uI = new GI.d;
      return uI.indices = JI, uI.positions = iI, uI.normals = pI, uI.uvs = rI, uI
    }

    function fI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pI = new WI.b(II, iI);
      JI.sideOrientation = WI.b._GetDefaultSideOrientation(JI.sideOrientation), pI._originalBuilderSideOrientation = JI.sideOrientation;
      return oI(JI).applyToMesh(pI, JI.updatable), JI.sourcePlane && (pI.translate(JI.sourcePlane.normal, -JI.sourcePlane.d), pI.setDirection(JI.sourcePlane.normal.scale(-1))), pI
    }
    let sI = !1;
    sI || (sI = !0, GI.d.CreatePlane = oI, WI.b.CreatePlane = (II, JI, iI, pI, rI) => fI(II, {
      size: JI,
      width: JI,
      height: JI,
      sideOrientation: rI,
      updatable: pI
    }, iI));
    var tI = iI(46225),
      SI = iI(46211),
      TI = iI(41645),
      dI = iI(41664),
      aI = iI(41732);
    iI(1566), iI(1612), iI(2849), iI(2858), iI(485);
    new WeakMap;
    iI(45877), iI(46232);
    iI(45356), iI(1622), iI(2687), iI(6179), iI(2651), iI(12428);
    iI(44577);
    iI(41658), iI(41669);
    Object.create(null), Object.create(null);
    const OI = .2 / 64;
    var YI = iI(6529);
    class RI {
      constructor(II, JI) {
        this.scale = JI, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new tI.c("previewNametag", this.canvas, II, !1, LI.e.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const iI = new DI.d("previewNametag", II);
        iI.diffuseTexture = this.texture, iI.useAlphaFromDiffuseTexture = !0, iI.emissiveColor = PI.c.White(), iI.disableLighting = !0, this.plane = fI("previewNametag", {
          size: 1
        }, II), this.plane.material = iI, this.plane.billboardMode = SI.b.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.QG = !1, this.plane.Iy(!1)
      }
      set(II) {
        var JI;
        if (II !== this.shown) {
          if (this.shown = II, null === (JI = this.stopRedrawing) || void 0 === JI || JI.call(this), this.stopRedrawing = null, null === II || void 0 === II || !II.name) return this.heightPx = 0, void this.plane.Iy(!1);
          aI.l.untilLoadedFor(II.name).then((() => {
            this.shown === II && (this.draw(II), this.stopRedrawing = (0, aI.h)((() => {
              this.draw(II)
            })))
          }))
        }
      }
      update(II, JI) {
        if (0 === this.heightPx) return;
        const iI = -this.scale,
          pI = YI.b + JI,
          rI = pI * this.scale + iI,
          mI = II.position,
          EI = Math.hypot(mI.x, mI.y - rI, mI.z) / this.scale,
          gI = 2 * EI * Math.tan(II.fov / 2) * II.DH().getAspectRatio(II),
          wI = Math.min((0, YI.d)(EI), .9 * gI / (OI * this.widthPx)),
          MI = wI * OI * this.heightPx;
        this.plane.position.set(0, iI + (pI + .5 * MI - .05) * this.scale, 0);
        const uI = wI * OI * this.scale;
        this.plane.Gx.set(uI * this.widthPx, uI * this.heightPx, 1)
      }
      draw(II) {
        const JI = (0, TI.d)(this.canvas),
          iI = (0, dI.b)({
            name: II.name,
            ranks: II.ranks,
            colour: II.nameColour,
            mesh: !0
          }, JI, aI.s);
        if (null === iI) return this.heightPx = 0, void this.plane.Iy(!1);
        this.texture.scaleTo(Math.ceil(2 * iI.width), Math.ceil(2 * iI.height)), JI.scale(2, 2), iI.draw(JI), this.texture.update(), this.widthPx = iI.width, this.heightPx = iI.height, this.plane.Iy(!0)
      }
    }
    var QI = iI(6524),
      UI = iI(46132);
    const lI = (vI = 4, zI = UI.s, vI / (8 * zI));
    var vI, zI;
    class BI {
      constructor(II, JI) {
        this.animator = II, this.attachments = JI, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(II) {
        II !== this.walk && (this.release(), this.walk = II, this.cycle = 0)
      }
      write(II) {
        const {
          walk: JI,
          animator: iI
        } = this;
        null !== JI && (iI.isAnimationPlaying(wI.h.Emote) ? this.release() : (this.cycle = (this.cycle + II * lI) % 1, JI.bodyPose(iI).apply(iI, JI.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(JI, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var IJ = iI(45751),
      JJ = iI(46139),
      iJ = (iI(46145), iI(44086), iI(46153), iI(4984)),
      pJ = iI(41606),
      rJ = iI(46245);
    let mJ, EJ, gJ, wJ, MJ, uJ, xJ, kJ, eJ, PJ, DJ, LJ, XJ, HJ;
    const qJ = 8.33,
      hJ = document.createElement("canvas");
    async function ZJ() {
      await new Promise((II => {
        setTimeout((() => {
          II()
        }), 100)
      }))
    }
    hJ.classList.add("CharCustomisationPreviewCanvas");
    const KJ = {};

    function yJ(II, JI) {
      if (!wJ) return;
      const EI = (0, rI.h)();
      if (EI.RV(!1), pI.b.Player.meshApi.updatePlayerCosmetic(EI.rG, xJ, II, JI, !0), LJ.wear(II, JI), "cape" === II)
        if (JI === mI.i) MJ.Iy(!1);
        else {
          MJ.Iy(!0);
          MJ.material.diffuseTexture = new LI.e(iI(46247)(`./cape_${JI}.png`), MJ.k_(), {
            invertY: !1,
            samplingMode: LI.e.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== II ? "pet" === II ? KJ.pet = PJ.setPet(JI) : "aura" === II ? KJ.aura = PJ.setAura(JI) : KJ[II] = eJ.update(II, JI) : HJ.set((0, IJ.c)(JI))
    }

    function cJ(II, JI) {
      const [iI, pI] = (0, pJ.h)(II, JI, window.devicePixelRatio);
      mJ.setSize(Math.max(iI, Math.floor(II)), Math.max(pI, Math.floor(JI)))
    }
    let nJ = 0;
    class CJ {
      constructor(II, JI) {
        var iI;
        this.framing = JI, this.ready = XJ, this.dev = {
          canvas: () => hJ,
          captureFrame: II => (0, rJ.c)((() => this.closed ? null : hJ), (II => {
            const JI = gJ.onAfterRenderObservable.addOnce(II);
            return () => {
              gJ.onAfterRenderObservable.remove(JI)
            }
          }), II),
          isolateHead(II) {
            const JI = uJ.getNodeNames(xJ);
            for (let iI = 0; iI < JI.length; iI++) "HeadMesh" !== JI[iI] && "__root__" !== JI[iI] && "TorsoNode" !== JI[iI] && uJ.setNodeEnabled(xJ, iI, !1);
            if (II) {
              const II = uJ.getNamedNode(xJ, "HeadMesh");
              uJ.setNodeDisableColorWrite(xJ, II, !0, (II => {
                const JI = new DI.d(`${II.name}_depthOnly`, II.k_());
                return JI.disableColorWrite = !0, JI
              }))
            }
            uJ.setPosition(xJ, 0, -12, 0), DJ.set(null), yJ("pet", "pet_none"), yJ("aura", "aura_none"), yJ("walk", "walk_none")
          },
          fitOutfit: II => {
            LJ.setFits(II && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const II = uJ.getNodeNames(xJ).length;
            for (let JI = 0; JI < II; JI++) uJ.setNodeEnabled(xJ, JI, !1);
            MJ.Iy(!1), yJ("aura", "aura_none"), DJ.set(null), PJ.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (iI = DJ) || void 0 === iI || iI.set(null);
        const pI = II.getBoundingClientRect();
        cJ(pI.width, pI.height), nJ++, mJ.stopRenderLoop(), mJ.runRenderLoop((() => {
          var II, JI, iI, pI, rI;
          const mI = mJ.getDeltaTime();
          null === (II = HJ) || void 0 === II || II.write(mI), null === (JI = kJ) || void 0 === JI || JI.render(mI);
          const EI = performance.now() / 1e3;
          null === (iI = eJ) || void 0 === iI || iI.writePoses(EI), null === (pI = PJ) || void 0 === pI || pI.writePose(EI), null === (rI = DJ) || void 0 === rI || rI.update(EJ, LJ.rise), gJ.render()
        }))
      }
      isReady() {
        return !!wJ
      }
      setCosmetic(II, JI) {
        yJ(II, JI)
      }
      setArmour(II) {}
      setParked(II) {}
      setStill(II) {}
      setNametag(II) {
        var JI;
        null === (JI = DJ) || void 0 === JI || JI.set(II)
      }
      playEmote(II) {
        if (!kJ) return;
        if (!II) return void kJ.stopAnimation(wI.h.Emote);
        const JI = (0, EI.h)((0, gI.f)(II).animation);
        kJ.startAnimation(JI, wI.h.Emote, 0, gI.d)
      }
      async untilDrawn(II) {
        if (await ZJ(), "cape" === II && MJ) {
          const II = MJ.material,
            JI = null === II || void 0 === II ? void 0 : II.diffuseTexture;
          JI && !JI.isReady() && (await new Promise((II => {
            JI.onLoadObservable.addOnce((() => {
              II()
            }))
          })), await ZJ())
        }
        KJ[II] && (await KJ[II], await ZJ()), await gJ.whenReadyAsync(), await new Promise((II => {
          gJ.onAfterRenderObservable.addOnce((() => {
            II()
          }))
        }))
      }
      setOrbit(II) {
        FJ(II)
      }
      resetCamera() {
        EJ.inertialAlphaOffset = 0, EJ.inertialBetaOffset = 0, EJ.inertialRadiusOffset = 0, this.setZoom(null), LJ.setFits("player" === this.framing), FJ(iJ.e[this.framing])
      }
      setZoom(II) {
        var JI, iI;
        EJ.lowerRadiusLimit = null !== (JI = null === II || void 0 === II ? void 0 : II.min) && void 0 !== JI ? JI : null, EJ.upperRadiusLimit = null !== (iI = null === II || void 0 === II ? void 0 : II.max) && void 0 !== iI ? iI : null, null !== II && FJ({
          yaw: EJ.alpha,
          pitch: EJ.beta,
          radius: II.radius
        })
      }
      resize(II, JI) {
        cJ(II, JI)
      }
      close() {
        var II;
        this.closed || (this.closed = !0, nJ--, 0 === nJ && (mJ.stopRenderLoop(), null === (II = DJ) || void 0 === II || II.set(null)))
      }
    }

    function FJ(II) {
      let {
        yaw: JI,
        pitch: iI,
        radius: pI,
        target: rI
      } = II;
      LJ.orbit((() => {
        EJ.alpha = JI, EJ.beta = iI, pI && (EJ.radius = pI), rI && EJ.target.set(rI[0], rI[1], rI[2])
      }))
    }

    function NJ(II, JI) {
      return II.appendChild(hJ), mJ || function() {
        mJ = new MI.e(hJ, !0, {
          preserveDrawingBuffer: !0
        });
        const II = (0, rI.h)();
        mJ.KU = II.ox.engine.KU, gJ = new uI.e(mJ), gJ.clearColor = new PI.e(0, 0, 0, 0), gJ.ambientColor = new PI.c(1, 1, 1), EJ = new xI.c("ie", 0, 0, 1, kI.j.Zero(), gJ), EJ.attachControl(hJ, !0), EJ.panningSensibility = 0, LJ = new QI.c(EJ, qJ, iJ.e.player.pitch), XJ = (0, pI.n)("Player", gJ, !0).then((JI => {
          wJ = JI.meshApi, MJ = JI.capeMesh, uJ = II.ox.PU, xJ = (0, pI.d)("Player", qJ, !0, !0), uJ.setPosition(xJ, 0, -qJ, 0);
          const iI = uJ.getNamedNode(xJ, "BodyMesh");
          uJ.attachTransformNode(MJ, xJ, iI), uJ.set(xJ, "aOpacity", 1), uJ.F_(xJ, "aOpacity", 1), eJ = new HI.d(gJ, uJ, xJ), PJ = new bI(gJ, qJ), DJ = new RI(gJ, qJ), kJ = new XI.b, kJ.lk = II, kJ.thinInstMgr = uJ, kJ.kU = xJ, kJ.aU = uJ.YG(xJ, 0), kJ.modelLifeformType = "Player", kJ.nodeNameAliases = (0, JJ.d)("Player").nodeNameAliases, HJ = new BI(kJ, eJ);
          const rI = MJ.e_().boundingBox;
          MJ.position.y = ((24 - rI.maximum.y + rI.minimum.y) / 2 - 1 / 32) / qJ, MJ.position.z = -1 / qJ, MJ.rotationQuaternion = null;
          const mI = Math.PI / 18,
            EI = rI.maximum.y / qJ;
          MJ.rotation.x = mI;
          const gI = Math.cos(mI),
            wI = Math.sin(mI);
          MJ.position.y += EI * (1 - gI) + 0 * wI, MJ.position.z -= EI * wI + 0 * (1 - gI);
          const MI = new DI.d("capeMaterial", MJ.k_());
          MJ.material = MI;
          const uI = new PI.c(1, 1, 1);
          MI.diffuseColor = new PI.c, MI.specularColor = new PI.c, MI.emissiveColor = new PI.c, MI.ambientColor = new PI.c, uI.scaleToRef(.43, MI.diffuseColor), uI.scaleToRef(1.75, MI.ambientColor), MI.freeze();
          const xI = new eI.e("light", new kI.j(-.1, 1, -.3), gJ);
          xI.diffuse = new PI.c(1, 1, 1), xI.specular = new PI.c(1, 1, 1), xI.groundColor = new PI.c(.5, .5, .5)
        }))
      }(), new CJ(II, JI)
    }
  },
  41645: (II, JI, iI) => {
    function pI(II, JI, iI) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, JI).getContext("2d", iI);
      const pI = document.createElement("canvas");
      return pI.width = II, pI.height = JI, pI.getContext("2d", iI)
    }

    function rI(II, JI) {
      return II.getContext("2d", JI)
    }
    iI.d(JI, {
      d: () => rI,
      g: () => pI
    })
  },
  46245: (II, JI, iI) => {
    function pI(II, JI, iI) {
      return new Promise((pI => {
        const rI = setTimeout((() => {
            mI(), pI(null)
          }), iI),
          mI = JI((() => {
            clearTimeout(rI);
            const JI = II();
            pI(null === JI ? null : function(II) {
              if (0 === II.width || 0 === II.height) return null;
              const JI = document.createElement("canvas");
              JI.width = II.width, JI.height = II.height;
              const iI = JI.getContext("2d");
              return iI ? (iI.drawImage(II, 0, 0), JI) : null
            }(JI))
          }))
      }))
    }
    iI.d(JI, {
      c: () => pI
    })
  },
  41606: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI,
      h: () => mI
    });
    const pI = 4e5,
      rI = 2;

    function mI(II, JI, iI) {
      let [mI, EI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, JI], gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pI, wI = Math.min(Number.isFinite(iI) && iI > 0 ? iI : 1, rI);
      const MI = Math.max(0, mI, II) * Math.max(0, EI, JI) * wI * wI;
      return MI > gI && (wI *= Math.sqrt(gI / MI)), [Math.max(1, Math.floor(Math.max(0, II) * wI)), Math.max(1, Math.floor(Math.max(0, JI) * wI))]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);