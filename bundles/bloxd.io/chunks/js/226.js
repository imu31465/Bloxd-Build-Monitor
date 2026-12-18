export const id = 226;
export const ids = [226];
export const modules = {
  45531: (ee, Pe, Ne) => {
    var Me = {
      "./cape_cow_cream.png": 31875,
      "./cape_cow_normal.png": 31881,
      "./cape_creator_level1.png": 31885,
      "./cape_creator_level2.png": 31889,
      "./cape_creator_level3.png": 31897,
      "./cape_gift.png": 31900,
      "./cape_none.png": 31904,
      "./cape_pig.png": 31911,
      "./cape_sheep.png": 31915,
      "./cape_super.png": 31919,
      "./cape_super_inverted.png": 31924,
      "./cape_youtuber.png": 31929
    };

    function qe(ee) {
      var Pe = ye(ee);
      return Ne(Pe)
    }

    function ye(ee) {
      if (!Ne.o(Me, ee)) {
        var Pe = new Error("Cannot find module '" + ee + "'");
        throw Pe.code = "MODULE_NOT_FOUND", Pe
      }
      return Me[ee]
    }
    qe.keys = function() {
      return Object.keys(Me)
    }, qe.resolve = ye, ee.exports = qe, qe.id = 45531
  },
  45523: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => Ye
    });
    var Me = Ne(3955);

    function qe(ee) {
      return void 0 === ee ? void 0 : [ee[0], ee[1], ee[2]]
    }

    function ye(ee) {
      const Pe = ee.particles;
      return {
        opts: {
          texture: Pe.texture,
          capacity: Pe.capacity,
          minLifeTime: Pe.minLifeTime,
          maxLifeTime: Pe.maxLifeTime,
          minSize: Pe.minSize,
          maxSize: Pe.maxSize,
          minEmitPower: Pe.minEmitPower,
          maxEmitPower: Pe.maxEmitPower,
          emitRate: Pe.emitRate,
          gravity: qe(Pe.gravity),
          dir1: qe(Pe.dir1),
          dir2: qe(Pe.dir2),
          colorGradients: Pe.colorGradients,
          blendMode: Pe.blendMode
        },
        half: [Pe.width / 2, Pe.height / 2, Pe.depth / 2]
      }
    }

    function Ye(ee, Pe) {
      const Ne = Ne => {
        switch (ee.blendMode) {
          case Me.i.OneOne:
            return [Ne[0] * Pe, Ne[1] * Pe, Ne[2] * Pe, Ne[3]];
          case Me.i.Multiply:
            return [255 - (255 - Ne[0]) * Pe, 255 - (255 - Ne[1]) * Pe, 255 - (255 - Ne[2]) * Pe, Ne[3]];
          default:
            return [Ne[0], Ne[1], Ne[2], Ne[3] * Pe]
        }
      };
      return {
        ...ee,
        colorGradients: ee.colorGradients.map((ee => ({
          ...ee,
          minColor: Ne(ee.minColor),
          ...ee.maxColor && {
            maxColor: Ne(ee.maxColor)
          }
        })))
      }
    }
  },
  45519: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      d: () => Qe,
      g: () => se,
      h: () => Re
    });
    var Me = Ne(141),
      qe = Ne(3302),
      ye = Ne(4896);
    const Ye = {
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
      te = ["hat", "head"];
    class le {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ee, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Hu = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ee) {
        var Pe;
        const {
          feet: Ne,
          heading: Me,
          tuning: qe
        } = ee, ye = Math.min(Math.max(ee.dt, 0), .1), {
          pose: Ye,
          Hu: te,
          target: le
        } = this;
        if (this.started && ye > 0) {
          const ee = Math.hypot(Ne[0] - this.lastFeet[0], Ne[1] - this.lastFeet[1], Ne[2] - this.lastFeet[2]);
          this.speed += (ee / ye - this.speed) * Math.min(ye / .15, 1)
        }
        this.lastFeet[0] = Ne[0], this.lastFeet[1] = Ne[1], this.lastFeet[2] = Ne[2];
        const Qe = this.speed > .3;
        this.stillS = Qe ? 0 : this.stillS + ye;
        const xe = this.stillS >= .6 && !this.tricking(qe) ? "perched" : "flying";
        "flying" === xe && "perched" === Ye.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += ye, this.stepTrick(qe, "flying" === xe && Qe && this.sinceTakeOffS >= .4, ye), Ye.mode = xe, Ye.moving = Qe;
        const Le = Math.sin(Me),
          me = Math.cos(Me);
        "perched" === xe ? (Re(le, Ne, qe.perchOffset, Le, me), le[1] += ee.headTopY - Ne[1]) : (Re(le, Ne, qe.followOffset, Le, me), le[1] += se(qe, ee.timeS));
        const {
          pos: he
        } = Ye, ue = Math.hypot(le[0] - he[0], le[1] - he[1], le[2] - he[2]);
        if (!this.started || ue > 8 || "perched" === xe && (this.perchLocked || ue < .05)) this.perchLocked = this.started && "perched" === xe, he[0] = le[0], he[1] = le[1], he[2] = le[2], te[0] = te[1] = te[2] = 0;
        else {
          const ee = qe.followStiffness;
          for (let Pe = 0; Pe < 3; Pe++) te[Pe] += (ee * ee * (le[Pe] - he[Pe]) - 2 * ee * te[Pe]) * ye, he[Pe] += te[Pe] * ye
        }
        const He = Me + qe.yawOffset;
        var Xe;
        return this.started ? Ye.yaw += ((Xe = He - Ye.yaw) - 2 * Math.PI * Math.round(Xe / (2 * Math.PI))) * Math.min(8 * ye, 1) : Ye.yaw = He, this.started = !0, Ye.seated = "perched" === xe && this.perchLocked, Ye.clip = null === (Pe = qe.clips) || void 0 === Pe ? void 0 : Pe[this.Ey(xe, qe)], Ye
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ee) {
        return void 0 !== ee.trick && this.trickS < ee.trick.lengthS
      }
      stepTrick(ee, Pe, Ne) {
        var Me;
        this.trickS += Ne;
        const {
          trick: qe
        } = ee;
        qe && void 0 !== (null === (Me = ee.clips) || void 0 === Me ? void 0 : Me.trick) && Pe && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(qe)), this.untilTrickS -= Ne, this.untilTrickS <= 0 && !this.tricking(ee) && (this.trickS = 0, this.untilTrickS = this.trickGap(qe)))
      }
      trickGap(ee) {
        let {
          minGapS: Pe,
          maxGapS: Ne
        } = ee;
        return Pe + (Ne - Pe) * this.random()
      }
      Ey(ee, Pe) {
        return "perched" === ee ? this.perchLocked ? "perch" : "land" : this.tricking(Pe) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function se(ee, Pe) {
      return ee.bobAmplitude * Math.sin(2 * Math.PI * ee.bobHz * Pe)
    }

    function Qe(ee, Pe) {
      let Ne = ye.h;
      for (const ye of te) {
        const te = ee[ye];
        if (void 0 === te) continue;
        const le = (0, Me.e)(Ye[ye], te);
        void 0 !== le && le > Ne && !xe((0, Me.e)(qe.f[ye], te), Pe) && (Ne = le)
      }
      return (Ne - ye.h) / 64
    }

    function xe(ee, Pe) {
      var Ne;
      const Me = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.attachments) && void 0 !== Ne ? Ne : [];
      return Me.length > 0 && Me.every((ee => {
        var Ne, Me;
        return null !== (Ne = null === (Me = ee.hideOnArmourPartsEquip) || void 0 === Me ? void 0 : Me.some(Pe)) && void 0 !== Ne && Ne
      }))
    }

    function Re(ee, Pe, Ne, Me, qe) {
      const [ye, Ye, te] = Ne;
      ee[0] = Pe[0] + ye * qe + te * Me, ee[1] = Pe[1] + Ye, ee[2] = Pe[2] - ye * Me + te * qe
    }
  },
  44089: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      e: () => Ye
    });
    var Me = Ne(7881);
    const qe = "particle-",
      ye = new Set(Me.b);

    function Ye(ee) {
      return ye.has(ee)
    }
  },
  12843: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => le,
      h: () => te
    });
    Ne(29);
    var Me = Ne(2638),
      qe = Ne(1906),
      ye = Ne(1889);
    const Ye = ee => {
        var Pe, Ne;
        return (0, ye.j)() && null !== (Pe = null === (Ne = (0, qe.d)()) || void 0 === Ne ? void 0 : Ne.getGlyphForNoaAction(ee)) && void 0 !== Pe ? Pe : null
      },
      te = "controllerGlyph:",
      le = ee => ee.startsWith(te);
    ye.b, Me.h, Me.d
  },
  45513: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      openCharacterPreview: () => kP
    });
    var Me = Ne(44652),
      qe = Ne(3377),
      ye = Ne(738),
      Ye = Ne(41715),
      te = Ne(3309),
      le = Ne(41730),
      se = Ne(42924),
      Qe = Ne(43232),
      xe = Ne(44610),
      Re = Ne(43529),
      Le = Ne(43409),
      me = Ne(43520),
      he = Ne(43418),
      ue = Ne(45463),
      He = Ne(44619),
      Xe = Ne(45432),
      de = Ne(44614),
      Ve = Ne(44775);
    Ne(5753), Ne(5755);
    new Set;
    Ne(23), Ne(6943), Ne(5919);
    Ne(114), Ne(99), Ne(37), Ne(1014), Ne(806);

    function Fe() {
      return Promise.all([Ne.e(342), Ne.e(409), Ne.e(0)]).then((() => Ne(65756)))
    }
    var Se = Ne(38968),
      Ze = Ne(45519),
      je = Ne(45523),
      Ke = Ne(45045);
    var ze = Ne(6197),
      We = Ne(44929);
    const ke = [0, 1, 0];
    class De {
      constructor(ee) {
        this.node = ee, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Pe of ee.getChildTransformNodes()) this.nodesByName.set(Pe.name, Pe), this.rests.set(Pe.name, (0, We.e)(Pe))
      }
      play(ee, Pe) {
        const Ne = this.clip(ee);
        Ne && (Ne.pose.pose(Pe), (0, We.k)(Ne.pose, Ne.nodes))
      }
      clip(ee) {
        let Pe = this.clips.get(ee);
        if (void 0 === Pe) {
          const Ne = (0, We.g)(ee, (ee => {
            var Pe;
            return null !== (Pe = this.rests.get(ee)) && void 0 !== Pe ? Pe : null
          }));
          Pe = Ne && {
            pose: Ne,
            nodes: Ne.boneNames.map((ee => this.nodesByName.get(ee)))
          }, this.clips.set(ee, Pe)
        }
        return Pe
      }
    }

    function Je(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new Re.k(ee[0] * Pe, ee[1] * Pe, ee[2] * Pe)
    }
    class ve {
      constructor(ee, Pe) {
        this.AN = ee, this.scale = Pe, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ee) {
        var Pe;
        this.petName = ee, null === (Pe = this.shownPet) || void 0 === Pe || Pe.node.bZ(!1), this.shownPet = null;
        const Ne = (0, Se.g)(ee);
        if (!Ne) return;
        let Me;
        try {
          Me = await this.petNode(Ne.model)
        } catch {
          return
        }
        this.petName === ee && (Me.node.bZ(!0), this.shownPet = Me)
      }
      setAura(ee) {
        const Pe = (0, Se.d)(ee);
        return ee === this.auraName && Pe === this.auraTuning || (this.auraName = ee, this.auraTuning = Pe, this.auraDrawn = this.showAura(ee, Pe)), this.auraDrawn
      }
      async showAura(ee, Pe) {
        var Ne, Me, qe;
        const ye = ++this.auraSeq;
        if (null === (Ne = this.aura) || void 0 === Ne || Ne.dispose(!1), this.aura = null, !Pe) return;
        const Ye = await async function() {
          return (await Fe()).createSceneParticleSystem
        }().catch((Pe => (console.error(`Couldn't load the preview's particles for ${ee}:`, Pe), null)));
        if (!Ye || ye !== this.auraSeq) return;
        const {
          scale: te
        } = this, {
          opts: le,
          half: se
        } = (0, je.b)(Pe), Qe = Ye(this.AN, `aura|${ee}`, le.capacity), xe = this.particleTexture(Pe.particles.texture);
        Qe.texture = xe,
          function(ee, Pe) {
            var Ne;
            ee.blendMode = Pe.blendMode, ee.minLifeTime = Pe.minLifeTime, ee.maxLifeTime = Pe.maxLifeTime, ee.minSize = Pe.minSize, ee.maxSize = Pe.maxSize, ee.minEmitPower = Pe.minEmitPower, ee.maxEmitPower = Pe.maxEmitPower;
            const Me = null !== (Ne = Pe.gravity) && void 0 !== Ne ? Ne : [0, 0, 0];
            ee.gravity = new Re.k(Me[0], Me[1], Me[2]);
            for (const qe of Pe.colorGradients) ee.addColorGradient(qe.timeFraction, (0, Ke.i)(qe.minColor), qe.maxColor ? (0, Ke.i)(qe.maxColor) : void 0)
          }(Qe, {
            ...le,
            minSize: le.minSize * te,
            maxSize: le.maxSize * te,
            minEmitPower: le.minEmitPower * te,
            maxEmitPower: le.maxEmitPower * te,
            gravity: le.gravity && [le.gravity[0] * te, le.gravity[1] * te, le.gravity[2] * te]
          }), Qe.emitRate = le.emitRate, Qe.createBoxEmitter(Je(null !== (Me = le.dir1) && void 0 !== Me ? Me : ke), Je(null !== (qe = le.dir2) && void 0 !== qe ? qe : ke), Je(se, -te), Je(se, te));
        const [Le, me, he] = Pe.offset;
        Qe.emitter = new Re.k(Le * te, (me - 1) * te, he * te), Qe.start(), this.aura = Qe;
        const ue = xe.mirror;
        ue.isReady() || ue.loadingError || await new Promise((Pe => {
          ue.onLoadObservable.addOnce((() => {
            Pe()
          })), ue.getInternalTexture().onErrorObservable.addOnce((Ne => {
            let {
              message: Me
            } = Ne;
            console.error(`Preview aura ${ee}'s texture failed to load: ${Me}`), Pe()
          }))
        }))
      }
      writePose(ee) {
        var Pe;
        if (!this.shownPet) return;
        const Ne = (0, Se.g)(this.petName),
          {
            scale: Me
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, Ne);
        const [qe, ye, Ye] = Ne.followOffset, {
          node: te
        } = this.shownPet;
        te.position.set(qe * Me, (ye + (0, Ze.g)(Ne, ee) - 1) * Me, Ye * Me), te.rotation.y = Ne.yawOffset, te.MR.pC(Ne.scale * Me), null !== (Pe = Ne.clips) && void 0 !== Pe && Pe.fly && this.shownPet.play(Ne.clips.fly, ee)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ee, Pe) {
        var Ne, Me, qe;
        const {
          node: ye
        } = ee;
        ye.position.pC(0), ye.rotation.y = Pe.yawOffset, ye.MR.pC(1);
        const Ye = null !== (Ne = null === (Me = Pe.clips) || void 0 === Me ? void 0 : Me.perch) && void 0 !== Ne ? Ne : null === (qe = Pe.clips) || void 0 === qe ? void 0 : qe.fly;
        Ye && ee.play(Ye, 0);
        const {
          min: te,
          max: le
        } = ye.getHierarchyBoundingVectors(!0), se = 2 * this.scale / (le.y - te.y);
        ye.MR.pC(se), ye.position.set(-(te.x + le.x) / 2 * se, -(te.y + le.y) / 2 * se, -(te.z + le.z) / 2 * se)
      }
      petNode(ee) {
        let Pe = this.petNodes.get(ee);
        return Pe || (Pe = (0, Xe.h)(this.AN, ee, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Pe => {
          const Ne = new de.b(`pet|${ee}`, this.AN);
          Ne.bZ(!1);
          for (const ee of Pe.rootNodes) ee.parent = Ne, (0, Xe.o)(ee, !0);
          return new De(Ne)
        }), (Pe => {
          throw this.petNodes.delete(ee), console.error(`Failed to load preview pet ${ee}:`, Pe), Pe
        })), this.petNodes.set(ee, Pe)), Pe
      }
      particleTexture(ee) {
        let Pe = this.particleTextures.get(ee);
        return Pe || (Pe = (0, Ve.h)(this.AN, (0, ze.g)(ee)), this.particleTextures.set(ee, Pe)), Pe
      }
    }
    var pe = Ne(43531),
      Ae = Ne(43539),
      ne = Ne(43561);

    function Ue(ee) {
      const Pe = [],
        Ne = [],
        Me = [],
        qe = [],
        ye = void 0 !== ee.width ? ee.width : void 0 !== ee.size ? ee.size : 1,
        Ye = void 0 !== ee.height ? ee.height : void 0 !== ee.size ? ee.size : 1,
        te = 0 === ee.sideOrientation ? 0 : ee.sideOrientation || Ae.d.DEFAULTSIDE,
        le = ye / 2,
        se = Ye / 2;
      Ne.push(-le, -se, 0), Me.push(0, 0, -1), qe.push(0, ne.d ? 1 : 0), Ne.push(le, -se, 0), Me.push(0, 0, -1), qe.push(1, ne.d ? 1 : 0), Ne.push(le, se, 0), Me.push(0, 0, -1), qe.push(1, ne.d ? 0 : 1), Ne.push(-le, se, 0), Me.push(0, 0, -1), qe.push(0, ne.d ? 0 : 1), Pe.push(0), Pe.push(1), Pe.push(2), Pe.push(0), Pe.push(2), Pe.push(3), Ae.d._ComputeSides(te, Ne, Pe, Me, qe, ee.frontUVs, ee.backUVs);
      const Qe = new Ae.d;
      return Qe.indices = Pe, Qe.positions = Ne, Qe.normals = Me, Qe.uvs = qe, Qe
    }

    function we(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Me = new pe.d(ee, Ne);
      Pe.sideOrientation = pe.d._GetDefaultSideOrientation(Pe.sideOrientation), Me._originalBuilderSideOrientation = Pe.sideOrientation;
      return Ue(Pe).applyToMesh(Me, Pe.updatable), Pe.sourcePlane && (Me.translate(Pe.sourcePlane.normal, -Pe.sourcePlane.d), Me.setDirection(Pe.sourcePlane.normal.scale(-1))), Me
    }
    let Ee = !1;
    Ee || (Ee = !0, Ae.d.CreatePlane = Ue, pe.d.CreatePlane = (ee, Pe, Ne, Me, qe) => we(ee, {
      size: Pe,
      width: Pe,
      height: Pe,
      sideOrientation: qe,
      updatable: Me
    }, Ne));
    var Te = Ne(45500),
      oe = Ne(45485),
      ge = Ne(41183),
      Ge = Ne(41211),
      re = Ne(41278);
    Ne(1535), Ne(1590), Ne(2844), Ne(2849), Ne(468);
    new WeakMap;
    Ne(45168), Ne(45507);
    Ne(44748), Ne(1600), Ne(2645), Ne(6199), Ne(2617), Ne(12843);
    Ne(44089);
    Ne(41195), Ne(41220);
    Object.create(null), Object.create(null);
    const Be = .2 / 64;
    var Ce = Ne(6513);
    class fe {
      constructor(ee, Pe) {
        this.scale = Pe, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new Te.b("previewNametag", this.canvas, ee, !1, ue.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const Ne = new he.c("previewNametag", ee);
        Ne.diffuseTexture = this.texture, Ne.useAlphaFromDiffuseTexture = !0, Ne.emissiveColor = me.d.White(), Ne.disableLighting = !0, this.plane = we("previewNametag", {
          size: 1
        }, ee), this.plane.material = Ne, this.plane.billboardMode = oe.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.pU = !1, this.plane.bZ(!1)
      }
      set(ee) {
        var Pe;
        if (ee !== this.shown) {
          if (this.shown = ee, null === (Pe = this.stopRedrawing) || void 0 === Pe || Pe.call(this), this.stopRedrawing = null, null === ee || void 0 === ee || !ee.name) return this.heightPx = 0, void this.plane.bZ(!1);
          re.k.untilLoadedFor(ee.name).then((() => {
            this.shown === ee && (this.draw(ee), this.stopRedrawing = (0, re.h)((() => {
              this.draw(ee)
            })))
          }))
        }
      }
      update(ee, Pe) {
        if (0 === this.heightPx) return;
        const Ne = -this.scale,
          Me = Ce.d + Pe,
          qe = Me * this.scale + Ne,
          ye = ee.position,
          Ye = Math.hypot(ye.x, ye.y - qe, ye.z) / this.scale,
          te = 2 * Ye * Math.tan(ee.fov / 2) * ee.IH().getAspectRatio(ee),
          le = Math.min((0, Ce.h)(Ye), .9 * te / (Be * this.widthPx)),
          se = le * Be * this.heightPx;
        this.plane.position.set(0, Ne + (Me + .5 * se - .05) * this.scale, 0);
        const Qe = le * Be * this.scale;
        this.plane.MR.set(Qe * this.widthPx, Qe * this.heightPx, 1)
      }
      draw(ee) {
        const Pe = (0, ge.e)(this.canvas),
          Ne = (0, Ge.d)({
            name: ee.name,
            ranks: ee.ranks,
            colour: ee.nameColour,
            mesh: !0
          }, Pe, re.p);
        if (null === Ne) return this.heightPx = 0, void this.plane.bZ(!1);
        this.texture.scaleTo(Math.ceil(2 * Ne.width), Math.ceil(2 * Ne.height)), Pe.scale(2, 2), Ne.draw(Pe), this.texture.update(), this.widthPx = Ne.width, this.heightPx = Ne.height, this.plane.bZ(!0)
      }
    }
    var Ie = Ne(6506),
      ie = Ne(45419);
    const Oe = (ce = 4, ae = ie.s, ce / (8 * ae));
    var ce, ae;
    class be {
      constructor(ee, Pe) {
        this.animator = ee, this.attachments = Pe, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(ee) {
        ee !== this.walk && (this.release(), this.walk = ee, this.cycle = 0)
      }
      write(ee) {
        const {
          walk: Pe,
          animator: Ne
        } = this;
        null !== Pe && (Ne.isAnimationPlaying(le.e.Emote) ? this.release() : (this.cycle = (this.cycle + ee * Oe) % 1, Pe.bodyPose(Ne).apply(Ne, Pe.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Pe, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var eP = Ne(45056),
      PP = Ne(45428),
      NP = (Ne(45435), Ne(43577), Ne(45439), Ne(4885)),
      MP = Ne(41137),
      qP = Ne(45526);
    let yP, YP, tP, lP, sP, QP, xP, RP, LP, mP, hP, uP, HP, XP;
    const dP = 8.33,
      VP = document.createElement("canvas");
    async function FP() {
      await new Promise((ee => {
        setTimeout((() => {
          ee()
        }), 100)
      }))
    }
    VP.classList.add("CharCustomisationPreviewCanvas");
    const SP = {};

    function ZP(ee, Pe) {
      if (!lP) return;
      const Ye = (0, qe.g)();
      if (Ye.QJ(!1), Me.e.Player.meshApi.updatePlayerCosmetic(Ye.Ip, xP, ee, Pe, !0), uP.wear(ee, Pe), "cape" === ee)
        if (Pe === ye.d) sP.bZ(!1);
        else {
          sP.bZ(!0);
          sP.material.diffuseTexture = new ue.c(Ne(45531)(`./cape_${Pe}.png`), sP.W4(), {
            invertY: !1,
            samplingMode: ue.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== ee ? "pet" === ee ? SP.pet = mP.setPet(Pe) : "aura" === ee ? SP.aura = mP.setAura(Pe) : SP[ee] = LP.update(ee, Pe) : XP.set((0, eP.e)(Pe))
    }

    function jP(ee, Pe) {
      const [Ne, Me] = (0, MP.d)(ee, Pe, window.devicePixelRatio);
      yP.setSize(Math.max(Ne, Math.floor(ee)), Math.max(Me, Math.floor(Pe)))
    }
    let KP = 0;
    class zP {
      constructor(ee, Pe) {
        var Ne;
        this.framing = Pe, this.ready = HP, this.dev = {
          canvas: () => VP,
          captureFrame: ee => (0, qP.d)((() => this.closed ? null : VP), (ee => {
            const Pe = tP.onAfterRenderObservable.addOnce(ee);
            return () => {
              tP.onAfterRenderObservable.remove(Pe)
            }
          }), ee),
          isolateHead(ee) {
            const Pe = QP.getNodeNames(xP);
            for (let Ne = 0; Ne < Pe.length; Ne++) "HeadMesh" !== Pe[Ne] && "__root__" !== Pe[Ne] && "TorsoNode" !== Pe[Ne] && QP.setNodeEnabled(xP, Ne, !1);
            if (ee) {
              const ee = QP.getNamedNode(xP, "HeadMesh");
              QP.setNodeDisableColorWrite(xP, ee, !0, (ee => {
                const Pe = new he.c(`${ee.name}_depthOnly`, ee.W4());
                return Pe.disableColorWrite = !0, Pe
              }))
            }
            QP.setPosition(xP, 0, -12, 0), hP.set(null), ZP("pet", "pet_none"), ZP("aura", "aura_none"), ZP("walk", "walk_none")
          },
          fitOutfit: ee => {
            uP.setFits(ee && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const ee = QP.getNodeNames(xP).length;
            for (let Pe = 0; Pe < ee; Pe++) QP.setNodeEnabled(xP, Pe, !1);
            sP.bZ(!1), ZP("aura", "aura_none"), hP.set(null), mP.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (Ne = hP) || void 0 === Ne || Ne.set(null);
        const Me = ee.getBoundingClientRect();
        jP(Me.width, Me.height), KP++, yP.stopRenderLoop(), yP.runRenderLoop((() => {
          var ee, Pe, Ne, Me, qe;
          const ye = yP.getDeltaTime();
          null === (ee = XP) || void 0 === ee || ee.write(ye), null === (Pe = RP) || void 0 === Pe || Pe.render(ye);
          const Ye = performance.now() / 1e3;
          null === (Ne = LP) || void 0 === Ne || Ne.writePoses(Ye), null === (Me = mP) || void 0 === Me || Me.writePose(Ye), null === (qe = hP) || void 0 === qe || qe.update(YP, uP.rise), tP.render()
        }))
      }
      isReady() {
        return !!lP
      }
      setCosmetic(ee, Pe) {
        ZP(ee, Pe)
      }
      setArmour(ee) {}
      showScene(ee) {}
      setParked(ee) {}
      setStill(ee) {}
      setNametag(ee) {
        var Pe;
        null === (Pe = hP) || void 0 === Pe || Pe.set(ee)
      }
      playEmote(ee) {
        if (!RP) return;
        if (!ee) return void RP.stopAnimation(le.e.Emote);
        const Pe = (0, Ye.d)((0, te.e)(ee).animation);
        RP.startAnimation(Pe, le.e.Emote, 0, te.c)
      }
      async untilDrawn(ee) {
        if (await FP(), "cape" === ee && sP) {
          const ee = sP.material,
            Pe = null === ee || void 0 === ee ? void 0 : ee.diffuseTexture;
          Pe && !Pe.isReady() && (await new Promise((ee => {
            Pe.onLoadObservable.addOnce((() => {
              ee()
            }))
          })), await FP())
        }
        SP[ee] && (await SP[ee], await FP()), await tP.whenReadyAsync(), await new Promise((ee => {
          tP.onAfterRenderObservable.addOnce((() => {
            ee()
          }))
        }))
      }
      setOrbit(ee) {
        WP(ee)
      }
      resetCamera() {
        YP.inertialAlphaOffset = 0, YP.inertialBetaOffset = 0, YP.inertialRadiusOffset = 0, this.setZoom(null), uP.setFits("player" === this.framing), WP(NP.d[this.framing])
      }
      setZoom(ee) {
        var Pe, Ne;
        YP.lowerRadiusLimit = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.min) && void 0 !== Pe ? Pe : null, YP.upperRadiusLimit = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.max) && void 0 !== Ne ? Ne : null, null !== ee && WP({
          yaw: YP.alpha,
          pitch: YP.beta,
          radius: ee.radius
        })
      }
      resize(ee, Pe) {
        jP(ee, Pe)
      }
      close() {
        var ee;
        this.closed || (this.closed = !0, KP--, 0 === KP && (yP.stopRenderLoop(), null === (ee = hP) || void 0 === ee || ee.set(null)))
      }
    }

    function WP(ee) {
      let {
        yaw: Pe,
        pitch: Ne,
        radius: Me,
        target: qe
      } = ee;
      uP.orbit((() => {
        YP.alpha = Pe, YP.beta = Ne, Me && (YP.radius = Me), qe && YP.target.set(qe[0], qe[1], qe[2])
      }))
    }

    function kP(ee, Pe) {
      return ee.appendChild(VP), yP || function() {
        yP = new se.c(VP, !0, {
          preserveDrawingBuffer: !0
        });
        const ee = (0, qe.g)();
        yP.mC = ee.yR.engine.mC, tP = new Qe.c(yP), tP.clearColor = new me.g(0, 0, 0, 0), tP.ambientColor = new me.d(1, 1, 1), YP = new xe.d("uL", 0, 0, 1, Re.k.Zero(), tP), YP.attachControl(VP, !0), YP.panningSensibility = 0, uP = new Ie.e(YP, dP, NP.d.player.pitch), HP = (0, Me.p)("Player", tP, !0).then((Pe => {
          lP = Pe.meshApi, sP = Pe.capeMesh, QP = ee.yR.YC, xP = (0, Me.g)("Player", dP, !0, !0), QP.setPosition(xP, 0, -dP, 0);
          const Ne = QP.getNamedNode(xP, "BodyMesh");
          QP.attachTransformNode(sP, xP, Ne), QP.set(xP, "aOpacity", 1), QP.Y5(xP, "aOpacity", 1), LP = new Xe.d(tP, QP, xP), mP = new ve(tP, dP), hP = new fe(tP, dP), RP = new He.b, RP.QL = ee, RP.thinInstMgr = QP, RP.eC = xP, RP.uC = QP.WU(xP, 0), RP.modelLifeformType = "Player", RP.nodeNameAliases = (0, PP.e)("Player").nodeNameAliases, XP = new be(RP, LP);
          const qe = sP.o4().boundingBox;
          sP.position.y = ((24 - qe.maximum.y + qe.minimum.y) / 2 - 1 / 32) / dP, sP.position.z = -1 / dP, sP.rotationQuaternion = null;
          const ye = Math.PI / 18,
            Ye = qe.maximum.y / dP;
          sP.rotation.x = ye;
          const te = Math.cos(ye),
            le = Math.sin(ye);
          sP.position.y += Ye * (1 - te) + 0 * le, sP.position.z -= Ye * le + 0 * (1 - te);
          const se = new he.c("capeMaterial", sP.W4());
          sP.material = se;
          const Qe = new me.d(1, 1, 1);
          se.diffuseColor = new me.d, se.specularColor = new me.d, se.emissiveColor = new me.d, se.ambientColor = new me.d, Qe.scaleToRef(.43, se.diffuseColor), Qe.scaleToRef(1.75, se.ambientColor), se.freeze();
          const xe = new Le.c("light", new Re.k(-.1, 1, -.3), tP);
          xe.diffuse = new me.d(1, 1, 1), xe.specular = new me.d(1, 1, 1), xe.groundColor = new me.d(.5, .5, .5)
        }))
      }(), new zP(ee, Pe)
    }
  },
  41183: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Pe).getContext("2d", Ne);
      const Me = document.createElement("canvas");
      return Me.width = ee, Me.height = Pe, Me.getContext("2d", Ne)
    }

    function qe(ee, Pe) {
      return ee.getContext("2d", Pe)
    }
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    })
  },
  45526: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne) {
      return new Promise((Me => {
        const qe = setTimeout((() => {
            ye(), Me(null)
          }), Ne),
          ye = Pe((() => {
            clearTimeout(qe);
            const Pe = ee();
            Me(null === Pe ? null : function(ee) {
              if (0 === ee.width || 0 === ee.height) return null;
              const Pe = document.createElement("canvas");
              Pe.width = ee.width, Pe.height = ee.height;
              const Ne = Pe.getContext("2d");
              return Ne ? (Ne.drawImage(ee, 0, 0), Pe) : null
            }(Pe))
          }))
      }))
    }
    Ne.d(Pe, {
      d: () => Me
    })
  },
  41137: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      d: () => ye
    });
    const Me = 4e5,
      qe = 2;

    function ye(ee, Pe, Ne) {
      let [ye, Ye] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Pe], te = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me, le = Math.min(Number.isFinite(Ne) && Ne > 0 ? Ne : 1, qe);
      const se = Math.max(0, ye, ee) * Math.max(0, Ye, Pe) * le * le;
      return se > te && (le *= Math.sqrt(te / se)), [Math.max(1, Math.floor(Math.max(0, ee) * le)), Math.max(1, Math.floor(Math.max(0, Pe) * le))]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);