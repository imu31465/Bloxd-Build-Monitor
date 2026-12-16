export const id = 219;
export const ids = [219];
export const modules = {
  45667: (ww, Pw, Uw) => {
    function Fw(ww) {
      return void 0 === ww ? void 0 : [ww[0], ww[1], ww[2]]
    }

    function Dw(ww) {
      const Pw = ww.particles;
      return {
        opts: {
          texture: Pw.texture,
          capacity: Pw.capacity,
          minLifeTime: Pw.minLifeTime,
          maxLifeTime: Pw.maxLifeTime,
          minSize: Pw.minSize,
          maxSize: Pw.maxSize,
          minEmitPower: Pw.minEmitPower,
          maxEmitPower: Pw.maxEmitPower,
          emitRate: Pw.emitRate,
          gravity: Fw(Pw.gravity),
          dir1: Fw(Pw.dir1),
          dir2: Fw(Pw.dir2),
          colorGradients: Pw.colorGradients,
          blendMode: Pw.blendMode
        },
        half: [Pw.width / 2, Pw.height / 2, Pw.depth / 2]
      }
    }
    Uw.d(Pw, {
      e: () => Dw
    })
  },
  45664: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      g: () => Kw,
      k: () => Lw,
      m: () => ew
    });
    var Fw = Uw(166),
      Dw = Uw(3313),
      uw = Uw(4918);
    const jw = {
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
      pw = ["hat", "head"];
    class ow {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ww, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.jZ = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ww) {
        var Pw;
        const {
          feet: Uw,
          heading: Fw,
          tuning: Dw
        } = ww, uw = Math.min(Math.max(ww.dt, 0), .1), {
          pose: jw,
          jZ: pw,
          target: ow
        } = this;
        if (this.started && uw > 0) {
          const ww = Math.hypot(Uw[0] - this.lastFeet[0], Uw[1] - this.lastFeet[1], Uw[2] - this.lastFeet[2]);
          this.speed += (ww / uw - this.speed) * Math.min(uw / .15, 1)
        }
        this.lastFeet[0] = Uw[0], this.lastFeet[1] = Uw[1], this.lastFeet[2] = Uw[2];
        const Kw = this.speed > .3;
        this.stillS = Kw ? 0 : this.stillS + uw;
        const tw = this.stillS >= .6 && !this.tricking(Dw) ? "perched" : "flying";
        "flying" === tw && "perched" === jw.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += uw, this.stepTrick(Dw, "flying" === tw && Kw && this.sinceTakeOffS >= .4, uw), jw.mode = tw, jw.moving = Kw;
        const Qw = Math.sin(Fw),
          hw = Math.cos(Fw);
        "perched" === tw ? (ew(ow, Uw, Dw.perchOffset, Qw, hw), ow[1] += ww.headTopY - Uw[1]) : (ew(ow, Uw, Dw.followOffset, Qw, hw), ow[1] += Lw(Dw, ww.timeS));
        const {
          pos: Ew
        } = jw, Zw = Math.hypot(ow[0] - Ew[0], ow[1] - Ew[1], ow[2] - Ew[2]);
        if (!this.started || Zw > 8 || "perched" === tw && (this.perchLocked || Zw < .05)) this.perchLocked = this.started && "perched" === tw, Ew[0] = ow[0], Ew[1] = ow[1], Ew[2] = ow[2], pw[0] = pw[1] = pw[2] = 0;
        else {
          const ww = Dw.followStiffness;
          for (let Pw = 0; Pw < 3; Pw++) pw[Pw] += (ww * ww * (ow[Pw] - Ew[Pw]) - 2 * ww * pw[Pw]) * uw, Ew[Pw] += pw[Pw] * uw
        }
        const gw = Fw + Dw.yawOffset;
        var Ww;
        return this.started ? jw.yaw += ((Ww = gw - jw.yaw) - 2 * Math.PI * Math.round(Ww / (2 * Math.PI))) * Math.min(8 * uw, 1) : jw.yaw = gw, this.started = !0, jw.seated = "perched" === tw && this.perchLocked, jw.clip = null === (Pw = Dw.clips) || void 0 === Pw ? void 0 : Pw[this.gU(tw, Dw)], jw
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ww) {
        return void 0 !== ww.trick && this.trickS < ww.trick.lengthS
      }
      stepTrick(ww, Pw, Uw) {
        var Fw;
        this.trickS += Uw;
        const {
          trick: Dw
        } = ww;
        Dw && void 0 !== (null === (Fw = ww.clips) || void 0 === Fw ? void 0 : Fw.trick) && Pw && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Dw)), this.untilTrickS -= Uw, this.untilTrickS <= 0 && !this.tricking(ww) && (this.trickS = 0, this.untilTrickS = this.trickGap(Dw)))
      }
      trickGap(ww) {
        let {
          minGapS: Pw,
          maxGapS: Uw
        } = ww;
        return Pw + (Uw - Pw) * this.random()
      }
      gU(ww, Pw) {
        return "perched" === ww ? this.perchLocked ? "perch" : "land" : this.tricking(Pw) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Lw(ww, Pw) {
      return ww.bobAmplitude * Math.sin(2 * Math.PI * ww.bobHz * Pw)
    }

    function Kw(ww, Pw) {
      let Uw = uw.h;
      for (const uw of pw) {
        const pw = ww[uw];
        if (void 0 === pw) continue;
        const ow = (0, Fw.e)(jw[uw], pw);
        void 0 !== ow && ow > Uw && !tw((0, Fw.e)(Dw.i[uw], pw), Pw) && (Uw = ow)
      }
      return (Uw - uw.h) / 64
    }

    function tw(ww, Pw) {
      var Uw;
      const Fw = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.attachments) && void 0 !== Uw ? Uw : [];
      return Fw.length > 0 && Fw.every((ww => {
        var Uw, Fw;
        return null !== (Uw = null === (Fw = ww.hideOnArmourPartsEquip) || void 0 === Fw ? void 0 : Fw.some(Pw)) && void 0 !== Uw && Uw
      }))
    }

    function ew(ww, Pw, Uw, Fw, Dw) {
      const [uw, jw, pw] = Uw;
      ww[0] = Pw[0] + uw * Dw + pw * Fw, ww[1] = Pw[1] + jw, ww[2] = Pw[2] - uw * Fw + pw * Dw
    }
  },
  44076: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      g: () => jw
    });
    var Fw = Uw(7818);
    const Dw = "particle-",
      uw = new Set(Fw.e);

    function jw(ww) {
      return uw.has(ww)
    }
  },
  12218: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      e: () => ow,
      f: () => pw
    });
    Uw(25);
    var Fw = Uw(2621),
      Dw = Uw(1885),
      uw = Uw(1869);
    const jw = ww => {
        var Pw, Uw;
        return (0, uw.j)() && null !== (Pw = null === (Uw = (0, Dw.h)()) || void 0 === Uw ? void 0 : Uw.getGlyphForNoaAction(ww)) && void 0 !== Pw ? Pw : null
      },
      pw = "controllerGlyph:",
      ow = ww => ww.startsWith(pw);
    uw.e, Fw.e, Fw.c
  },
  45661: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      openCharacterPreview: () => fP
    });
    var Fw = Uw(44733),
      Dw = Uw(3381),
      uw = Uw(769),
      jw = Uw(41699),
      pw = Uw(3322),
      ow = Uw(41705),
      Lw = Uw(42901),
      Kw = Uw(43190),
      tw = Uw(44686),
      ew = Uw(43508),
      Qw = Uw(43383),
      hw = Uw(43503),
      Ew = Uw(43395),
      Zw = Uw(45619),
      gw = Uw(44698),
      Ww = Uw(45577),
      nw = Uw(44694),
      sw = Uw(44828);
    Uw(5669), Uw(5676);
    new Set;
    Uw(18), Uw(6890), Uw(5836);
    Uw(142), Uw(127), Uw(36), Uw(1037), Uw(836);

    function aw() {
      return Promise.all([Uw.e(341), Uw.e(409), Uw.e(0)]).then((() => Uw(66100)))
    }
    var Aw = Uw(44838),
      lw = Uw(45664),
      dw = Uw(45667),
      Hw = Uw(45157);
    var qw = Uw(6061),
      Mw = Uw(45041);
    const mw = [0, 1, 0];
    class fw {
      constructor(ww) {
        this.node = ww, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Pw of ww.getChildTransformNodes()) this.nodesByName.set(Pw.name, Pw), this.rests.set(Pw.name, (0, Mw.f)(Pw))
      }
      play(ww, Pw) {
        const Uw = this.clip(ww);
        Uw && (Uw.pose.pose(Pw), (0, Mw.l)(Uw.pose, Uw.nodes))
      }
      clip(ww) {
        let Pw = this.clips.get(ww);
        if (void 0 === Pw) {
          const Uw = (0, Mw.g)(ww, (ww => {
            var Pw;
            return null !== (Pw = this.rests.get(ww)) && void 0 !== Pw ? Pw : null
          }));
          Pw = Uw && {
            pose: Uw,
            nodes: Uw.boneNames.map((ww => this.nodesByName.get(ww)))
          }, this.clips.set(ww, Pw)
        }
        return Pw
      }
    }

    function Bw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new ew.m(ww[0] * Pw, ww[1] * Pw, ww[2] * Pw)
    }
    class zw {
      constructor(ww, Pw) {
        this.OF = ww, this.scale = Pw, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ww) {
        var Pw;
        this.petName = ww, null === (Pw = this.shownPet) || void 0 === Pw || Pw.node.XM(!1), this.shownPet = null;
        const Uw = (0, Aw.i)(ww);
        if (!Uw) return;
        let Fw;
        try {
          Fw = await this.petNode(Uw.model)
        } catch {
          return
        }
        this.petName === ww && (Fw.node.XM(!0), this.shownPet = Fw)
      }
      setAura(ww) {
        const Pw = (0, Aw.f)(ww);
        return ww === this.auraName && Pw === this.auraTuning || (this.auraName = ww, this.auraTuning = Pw, this.auraDrawn = this.showAura(ww, Pw)), this.auraDrawn
      }
      async showAura(ww, Pw) {
        var Uw, Fw, Dw;
        const uw = ++this.auraSeq;
        if (null === (Uw = this.aura) || void 0 === Uw || Uw.dispose(!1), this.aura = null, !Pw) return;
        const jw = await async function() {
          return (await aw()).createSceneParticleSystem
        }().catch((Pw => (console.error(`Couldn't load the preview's particles for ${ww}:`, Pw), null)));
        if (!jw || uw !== this.auraSeq) return;
        const {
          scale: pw
        } = this, {
          opts: ow,
          half: Lw
        } = (0, dw.e)(Pw), Kw = jw(this.OF, `aura|${ww}`, ow.capacity), tw = this.particleTexture(Pw.particles.texture);
        Kw.texture = tw,
          function(ww, Pw) {
            var Uw;
            ww.blendMode = Pw.blendMode, ww.minLifeTime = Pw.minLifeTime, ww.maxLifeTime = Pw.maxLifeTime, ww.minSize = Pw.minSize, ww.maxSize = Pw.maxSize, ww.minEmitPower = Pw.minEmitPower, ww.maxEmitPower = Pw.maxEmitPower;
            const Fw = null !== (Uw = Pw.gravity) && void 0 !== Uw ? Uw : [0, 0, 0];
            ww.gravity = new ew.m(Fw[0], Fw[1], Fw[2]);
            for (const Dw of Pw.colorGradients) ww.addColorGradient(Dw.timeFraction, (0, Hw.h)(Dw.minColor), Dw.maxColor ? (0, Hw.h)(Dw.maxColor) : void 0)
          }(Kw, {
            ...ow,
            minSize: ow.minSize * pw,
            maxSize: ow.maxSize * pw,
            minEmitPower: ow.minEmitPower * pw,
            maxEmitPower: ow.maxEmitPower * pw,
            gravity: ow.gravity && [ow.gravity[0] * pw, ow.gravity[1] * pw, ow.gravity[2] * pw]
          }), Kw.emitRate = ow.emitRate, Kw.createBoxEmitter(Bw(null !== (Fw = ow.dir1) && void 0 !== Fw ? Fw : mw), Bw(null !== (Dw = ow.dir2) && void 0 !== Dw ? Dw : mw), Bw(Lw, -pw), Bw(Lw, pw));
        const [Qw, hw, Ew] = Pw.offset;
        Kw.emitter = new ew.m(Qw * pw, (hw - 1) * pw, Ew * pw), Kw.start(), this.aura = Kw;
        const Zw = tw.mirror;
        Zw.isReady() || Zw.loadingError || await new Promise((Pw => {
          Zw.onLoadObservable.addOnce((() => {
            Pw()
          })), Zw.getInternalTexture().onErrorObservable.addOnce((Uw => {
            let {
              message: Fw
            } = Uw;
            console.error(`Preview aura ${ww}'s texture failed to load: ${Fw}`), Pw()
          }))
        }))
      }
      writePose(ww) {
        var Pw;
        if (!this.shownPet) return;
        const Uw = (0, Aw.i)(this.petName),
          {
            scale: Fw
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, Uw);
        const [Dw, uw, jw] = Uw.followOffset, {
          node: pw
        } = this.shownPet;
        pw.position.set(Dw * Fw, (uw + (0, lw.k)(Uw, ww) - 1) * Fw, jw * Fw), pw.rotation.y = Uw.yawOffset, pw.xt.BX(Uw.scale * Fw), null !== (Pw = Uw.clips) && void 0 !== Pw && Pw.fly && this.shownPet.play(Uw.clips.fly, ww)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ww, Pw) {
        var Uw, Fw, Dw;
        const {
          node: uw
        } = ww;
        uw.position.BX(0), uw.rotation.y = Pw.yawOffset, uw.xt.BX(1);
        const jw = null !== (Uw = null === (Fw = Pw.clips) || void 0 === Fw ? void 0 : Fw.perch) && void 0 !== Uw ? Uw : null === (Dw = Pw.clips) || void 0 === Dw ? void 0 : Dw.fly;
        jw && ww.play(jw, 0);
        const {
          min: pw,
          max: ow
        } = uw.getHierarchyBoundingVectors(!0), Lw = 2 * this.scale / (ow.y - pw.y);
        uw.xt.BX(Lw), uw.position.set(-(pw.x + ow.x) / 2 * Lw, -(pw.y + ow.y) / 2 * Lw, -(pw.z + ow.z) / 2 * Lw)
      }
      petNode(ww) {
        let Pw = this.petNodes.get(ww);
        return Pw || (Pw = (0, Ww.h)(this.OF, ww, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Pw => {
          const Uw = new nw.e(`pet|${ww}`, this.OF);
          Uw.XM(!1);
          for (const ww of Pw.rootNodes) ww.parent = Uw, (0, Ww.k)(ww, !0);
          return new fw(Uw)
        }), (Pw => {
          throw this.petNodes.delete(ww), console.error(`Failed to load preview pet ${ww}:`, Pw), Pw
        })), this.petNodes.set(ww, Pw)), Pw
      }
      particleTexture(ww) {
        let Pw = this.particleTextures.get(ww);
        return Pw || (Pw = (0, sw.k)(this.OF, (0, qw.f)(ww)), this.particleTextures.set(ww, Pw)), Pw
      }
    }
    var Yw = Uw(43517),
      Sw = Uw(43528),
      iw = Uw(43547);

    function kw(ww) {
      const Pw = [],
        Uw = [],
        Fw = [],
        Dw = [],
        uw = void 0 !== ww.width ? ww.width : void 0 !== ww.size ? ww.size : 1,
        jw = void 0 !== ww.height ? ww.height : void 0 !== ww.size ? ww.size : 1,
        pw = 0 === ww.sideOrientation ? 0 : ww.sideOrientation || Sw.b.DEFAULTSIDE,
        ow = uw / 2,
        Lw = jw / 2;
      Uw.push(-ow, -Lw, 0), Fw.push(0, 0, -1), Dw.push(0, iw.d ? 1 : 0), Uw.push(ow, -Lw, 0), Fw.push(0, 0, -1), Dw.push(1, iw.d ? 1 : 0), Uw.push(ow, Lw, 0), Fw.push(0, 0, -1), Dw.push(1, iw.d ? 0 : 1), Uw.push(-ow, Lw, 0), Fw.push(0, 0, -1), Dw.push(0, iw.d ? 0 : 1), Pw.push(0), Pw.push(1), Pw.push(2), Pw.push(0), Pw.push(2), Pw.push(3), Sw.b._ComputeSides(pw, Uw, Pw, Fw, Dw, ww.frontUVs, ww.backUVs);
      const Kw = new Sw.b;
      return Kw.indices = Pw, Kw.positions = Uw, Kw.normals = Fw, Kw.uvs = Dw, Kw
    }

    function xw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Fw = new Yw.c(ww, Uw);
      Pw.sideOrientation = Yw.c._GetDefaultSideOrientation(Pw.sideOrientation), Fw._originalBuilderSideOrientation = Pw.sideOrientation;
      return kw(Pw).applyToMesh(Fw, Pw.updatable), Pw.sourcePlane && (Fw.translate(Pw.sourcePlane.normal, -Pw.sourcePlane.d), Fw.setDirection(Pw.sourcePlane.normal.scale(-1))), Fw
    }
    let Gw = !1;
    Gw || (Gw = !0, Sw.b.CreatePlane = kw, Yw.c.CreatePlane = (ww, Pw, Uw, Fw, Dw) => xw(ww, {
      size: Pw,
      width: Pw,
      height: Pw,
      sideOrientation: Dw,
      updatable: Fw
    }, Uw));
    var vw = Uw(45652),
      Cw = Uw(45646),
      yw = Uw(41179),
      Rw = Uw(41199),
      Ow = Uw(41250);
    Uw(1527), Uw(1577), Uw(2814), Uw(2820), Uw(478);
    new WeakMap;
    Uw(45298), Uw(45654);
    Uw(44798), Uw(1587), Uw(2634), Uw(6063), Uw(2597), Uw(12218);
    Uw(44076);
    Uw(41185), Uw(41202);
    Object.create(null), Object.create(null);
    const Tw = .2 / 64;
    var Jw = Uw(6410);
    class Vw {
      constructor(ww, Pw) {
        this.scale = Pw, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new vw.c("previewNametag", this.canvas, ww, !1, Zw.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const Uw = new Ew.c("previewNametag", ww);
        Uw.diffuseTexture = this.texture, Uw.useAlphaFromDiffuseTexture = !0, Uw.emissiveColor = hw.e.White(), Uw.disableLighting = !0, this.plane = xw("previewNametag", {
          size: 1
        }, ww), this.plane.material = Uw, this.plane.billboardMode = Cw.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.Sy = !1, this.plane.XM(!1)
      }
      set(ww) {
        var Pw;
        if (ww !== this.shown) {
          if (this.shown = ww, null === (Pw = this.stopRedrawing) || void 0 === Pw || Pw.call(this), this.stopRedrawing = null, null === ww || void 0 === ww || !ww.name) return this.heightPx = 0, void this.plane.XM(!1);
          Ow.k.untilLoadedFor(ww.name).then((() => {
            this.shown === ww && (this.draw(ww), this.stopRedrawing = (0, Ow.i)((() => {
              this.draw(ww)
            })))
          }))
        }
      }
      update(ww, Pw) {
        if (0 === this.heightPx) return;
        const Uw = -this.scale,
          Fw = Jw.e + Pw,
          Dw = Fw * this.scale + Uw,
          uw = ww.position,
          jw = Math.hypot(uw.x, uw.y - Dw, uw.z) / this.scale,
          pw = 2 * jw * Math.tan(ww.fov / 2) * ww.jW().getAspectRatio(ww),
          ow = Math.min((0, Jw.g)(jw), .9 * pw / (Tw * this.widthPx)),
          Lw = ow * Tw * this.heightPx;
        this.plane.position.set(0, Uw + (Fw + .5 * Lw - .05) * this.scale, 0);
        const Kw = ow * Tw * this.scale;
        this.plane.xt.set(Kw * this.widthPx, Kw * this.heightPx, 1)
      }
      draw(ww) {
        const Pw = (0, yw.b)(this.canvas),
          Uw = (0, Rw.d)({
            name: ww.name,
            ranks: ww.ranks,
            colour: ww.nameColour,
            mesh: !0
          }, Pw, Ow.s);
        if (null === Uw) return this.heightPx = 0, void this.plane.XM(!1);
        this.texture.scaleTo(Math.ceil(2 * Uw.width), Math.ceil(2 * Uw.height)), Pw.scale(2, 2), Uw.draw(Pw), this.texture.update(), this.widthPx = Uw.width, this.heightPx = Uw.height, this.plane.XM(!0)
      }
    }
    var rw = Uw(6403),
      Iw = Uw(45558);
    const Xw = (Nw = 4, bw = Iw.p, Nw / (8 * bw));
    var Nw, bw;
    class wP {
      constructor(ww, Pw) {
        this.animator = ww, this.attachments = Pw, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(ww) {
        ww !== this.walk && (this.release(), this.walk = ww, this.cycle = 0)
      }
      write(ww) {
        const {
          walk: Pw,
          animator: Uw
        } = this;
        null !== Pw && (Uw.isAnimationPlaying(ow.i.Emote) ? this.release() : (this.cycle = (this.cycle + ww * Xw) % 1, Pw.bodyPose(Uw).apply(Uw, Pw.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Pw, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var PP = Uw(45184),
      UP = Uw(45570),
      FP = (Uw(45584), Uw(43580), Uw(45591), Uw(4905)),
      DP = Uw(41146),
      uP = Uw(45673);
    let jP, pP, oP, LP, KP, tP, eP, QP, hP, EP, ZP, gP, WP, nP;
    const sP = 8.33,
      aP = document.createElement("canvas");
    async function AP() {
      await new Promise((ww => {
        setTimeout((() => {
          ww()
        }), 100)
      }))
    }
    aP.classList.add("CharCustomisationPreviewCanvas");
    const lP = {};

    function dP(ww, Pw) {
      if (!LP) return;
      const jw = (0, Dw.f)();
      if (jw.sG(!1), Fw.c.Player.meshApi.updatePlayerCosmetic(jw.nC, eP, ww, Pw, !0), gP.wear(ww, Pw), "cape" === ww)
        if (Pw === uw.e) KP.XM(!1);
        else {
          KP.XM(!0);
          KP.material.diffuseTexture = new Zw.b(Uw(45682)(`./cape_${Pw}.png`), KP.K4(), {
            invertY: !1,
            samplingMode: Zw.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== ww ? "pet" === ww ? lP.pet = EP.setPet(Pw) : "aura" === ww ? lP.aura = EP.setAura(Pw) : lP[ww] = hP.update(ww, Pw) : nP.set((0, PP.c)(Pw))
    }

    function HP(ww, Pw) {
      const [Uw, Fw] = (0, DP.e)(ww, Pw, window.devicePixelRatio);
      jP.setSize(Math.max(Uw, Math.floor(ww)), Math.max(Fw, Math.floor(Pw)))
    }
    let qP = 0;
    class MP {
      constructor(ww, Pw) {
        var Uw;
        this.framing = Pw, this.ready = WP, this.dev = {
          canvas: () => aP,
          captureFrame: ww => (0, uP.e)((() => this.closed ? null : aP), (ww => {
            const Pw = oP.onAfterRenderObservable.addOnce(ww);
            return () => {
              oP.onAfterRenderObservable.remove(Pw)
            }
          }), ww),
          isolateHead(ww) {
            const Pw = tP.getNodeNames(eP);
            for (let Uw = 0; Uw < Pw.length; Uw++) "HeadMesh" !== Pw[Uw] && "__root__" !== Pw[Uw] && "TorsoNode" !== Pw[Uw] && tP.setNodeEnabled(eP, Uw, !1);
            if (ww) {
              const ww = tP.getNamedNode(eP, "HeadMesh");
              tP.setNodeDisableColorWrite(eP, ww, !0, (ww => {
                const Pw = new Ew.c(`${ww.name}_depthOnly`, ww.K4());
                return Pw.disableColorWrite = !0, Pw
              }))
            }
            tP.setPosition(eP, 0, -12, 0), ZP.set(null), dP("pet", "pet_none"), dP("aura", "aura_none"), dP("walk", "walk_none")
          },
          fitOutfit: ww => {
            gP.setFits(ww && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const ww = tP.getNodeNames(eP).length;
            for (let Pw = 0; Pw < ww; Pw++) tP.setNodeEnabled(eP, Pw, !1);
            KP.XM(!1), dP("aura", "aura_none"), ZP.set(null), EP.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (Uw = ZP) || void 0 === Uw || Uw.set(null);
        const Fw = ww.getBoundingClientRect();
        HP(Fw.width, Fw.height), qP++, jP.stopRenderLoop(), jP.runRenderLoop((() => {
          var ww, Pw, Uw, Fw, Dw;
          const uw = jP.getDeltaTime();
          null === (ww = nP) || void 0 === ww || ww.write(uw), null === (Pw = QP) || void 0 === Pw || Pw.render(uw);
          const jw = performance.now() / 1e3;
          null === (Uw = hP) || void 0 === Uw || Uw.writePoses(jw), null === (Fw = EP) || void 0 === Fw || Fw.writePose(jw), null === (Dw = ZP) || void 0 === Dw || Dw.update(pP, gP.rise), oP.render()
        }))
      }
      isReady() {
        return !!LP
      }
      setCosmetic(ww, Pw) {
        dP(ww, Pw)
      }
      setArmour(ww) {}
      setParked(ww) {}
      setStill(ww) {}
      setNametag(ww) {
        var Pw;
        null === (Pw = ZP) || void 0 === Pw || Pw.set(ww)
      }
      playEmote(ww) {
        if (!QP) return;
        if (!ww) return void QP.stopAnimation(ow.i.Emote);
        const Pw = (0, jw.g)((0, pw.h)(ww).animation);
        QP.startAnimation(Pw, ow.i.Emote, 0, pw.d)
      }
      async untilDrawn(ww) {
        if (await AP(), "cape" === ww && KP) {
          const ww = KP.material,
            Pw = null === ww || void 0 === ww ? void 0 : ww.diffuseTexture;
          Pw && !Pw.isReady() && (await new Promise((ww => {
            Pw.onLoadObservable.addOnce((() => {
              ww()
            }))
          })), await AP())
        }
        lP[ww] && (await lP[ww], await AP()), await oP.whenReadyAsync(), await new Promise((ww => {
          oP.onAfterRenderObservable.addOnce((() => {
            ww()
          }))
        }))
      }
      setOrbit(ww) {
        mP(ww)
      }
      resetCamera() {
        pP.inertialAlphaOffset = 0, pP.inertialBetaOffset = 0, pP.inertialRadiusOffset = 0, this.setZoom(null), gP.setFits("player" === this.framing), mP(FP.c[this.framing])
      }
      setZoom(ww) {
        var Pw, Uw;
        pP.lowerRadiusLimit = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.min) && void 0 !== Pw ? Pw : null, pP.upperRadiusLimit = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.max) && void 0 !== Uw ? Uw : null, null !== ww && mP({
          yaw: pP.alpha,
          pitch: pP.beta,
          radius: ww.radius
        })
      }
      resize(ww, Pw) {
        HP(ww, Pw)
      }
      close() {
        var ww;
        this.closed || (this.closed = !0, qP--, 0 === qP && (jP.stopRenderLoop(), null === (ww = ZP) || void 0 === ww || ww.set(null)))
      }
    }

    function mP(ww) {
      let {
        yaw: Pw,
        pitch: Uw,
        radius: Fw,
        target: Dw
      } = ww;
      gP.orbit((() => {
        pP.alpha = Pw, pP.beta = Uw, Fw && (pP.radius = Fw), Dw && pP.target.set(Dw[0], Dw[1], Dw[2])
      }))
    }

    function fP(ww, Pw) {
      return ww.appendChild(aP), jP || function() {
        jP = new Lw.d(aP, !0, {
          preserveDrawingBuffer: !0
        });
        const ww = (0, Dw.f)();
        jP.RV = ww.vt.engine.RV, oP = new Kw.c(jP), oP.clearColor = new hw.i(0, 0, 0, 0), oP.ambientColor = new hw.e(1, 1, 1), pP = new tw.e("Ve", 0, 0, 1, ew.m.Zero(), oP), pP.attachControl(aP, !0), pP.panningSensibility = 0, gP = new rw.b(pP, sP, FP.c.player.pitch), WP = (0, Fw.o)("Player", oP, !0).then((Pw => {
          LP = Pw.meshApi, KP = Pw.capeMesh, tP = ww.vt.yV, eP = (0, Fw.g)("Player", sP, !0, !0), tP.setPosition(eP, 0, -sP, 0);
          const Uw = tP.getNamedNode(eP, "BodyMesh");
          tP.attachTransformNode(KP, eP, Uw), tP.set(eP, "aOpacity", 1), tP.H6(eP, "aOpacity", 1), hP = new Ww.e(oP, tP, eP), EP = new zw(oP, sP), ZP = new Vw(oP, sP), QP = new gw.c, QP.ye = ww, QP.thinInstMgr = tP, QP.GV = eP, QP.rV = tP.Qy(eP, 0), QP.modelLifeformType = "Player", QP.nodeNameAliases = (0, UP.e)("Player").nodeNameAliases, nP = new wP(QP, hP);
          const Dw = KP.W4().boundingBox;
          KP.position.y = ((24 - Dw.maximum.y + Dw.minimum.y) / 2 - 1 / 32) / sP, KP.position.z = -1 / sP, KP.rotationQuaternion = null;
          const uw = Math.PI / 18,
            jw = Dw.maximum.y / sP;
          KP.rotation.x = uw;
          const pw = Math.cos(uw),
            ow = Math.sin(uw);
          KP.position.y += jw * (1 - pw) + 0 * ow, KP.position.z -= jw * ow + 0 * (1 - pw);
          const Lw = new Ew.c("capeMaterial", KP.K4());
          KP.material = Lw;
          const Kw = new hw.e(1, 1, 1);
          Lw.diffuseColor = new hw.e, Lw.specularColor = new hw.e, Lw.emissiveColor = new hw.e, Lw.ambientColor = new hw.e, Kw.scaleToRef(.43, Lw.diffuseColor), Kw.scaleToRef(1.75, Lw.ambientColor), Lw.freeze();
          const tw = new Qw.c("light", new ew.m(-.1, 1, -.3), oP);
          tw.diffuse = new hw.e(1, 1, 1), tw.specular = new hw.e(1, 1, 1), tw.groundColor = new hw.e(.5, .5, .5)
        }))
      }(), new MP(ww, Pw)
    }
  },
  41179: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ww, Pw).getContext("2d", Uw);
      const Fw = document.createElement("canvas");
      return Fw.width = ww, Fw.height = Pw, Fw.getContext("2d", Uw)
    }

    function Dw(ww, Pw) {
      return ww.getContext("2d", Pw)
    }
    Uw.d(Pw, {
      b: () => Dw,
      c: () => Fw
    })
  },
  45673: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw) {
      return new Promise((Fw => {
        const Dw = setTimeout((() => {
            uw(), Fw(null)
          }), Uw),
          uw = Pw((() => {
            clearTimeout(Dw);
            const Pw = ww();
            Fw(null === Pw ? null : function(ww) {
              if (0 === ww.width || 0 === ww.height) return null;
              const Pw = document.createElement("canvas");
              Pw.width = ww.width, Pw.height = ww.height;
              const Uw = Pw.getContext("2d");
              return Uw ? (Uw.drawImage(ww, 0, 0), Pw) : null
            }(Pw))
          }))
      }))
    }
    Uw.d(Pw, {
      e: () => Fw
    })
  },
  41146: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      e: () => uw
    });
    const Fw = 4e5,
      Dw = 2;

    function uw(ww, Pw, Uw) {
      let [uw, jw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, Pw], pw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Fw, ow = Math.min(Number.isFinite(Uw) && Uw > 0 ? Uw : 1, Dw);
      const Lw = Math.max(0, uw, ww) * Math.max(0, jw, Pw) * ow * ow;
      return Lw > pw && (ow *= Math.sqrt(pw / Lw)), [Math.max(1, Math.floor(Math.max(0, ww) * ow)), Math.max(1, Math.floor(Math.max(0, Pw) * ow))]
    }
  },
  45682: (ww, Pw, Uw) => {
    var Fw = {
      "./cape_cow_cream.png": 31353,
      "./cape_cow_normal.png": 31361,
      "./cape_creator_level1.png": 31364,
      "./cape_creator_level2.png": 31368,
      "./cape_creator_level3.png": 31371,
      "./cape_gift.png": 31380,
      "./cape_none.png": 31382,
      "./cape_pig.png": 31390,
      "./cape_sheep.png": 31396,
      "./cape_super.png": 31401,
      "./cape_super_inverted.png": 31405,
      "./cape_youtuber.png": 31412
    };

    function Dw(ww) {
      var Pw = uw(ww);
      return Uw(Pw)
    }

    function uw(ww) {
      if (!Uw.o(Fw, ww)) {
        var Pw = new Error("Cannot find module '" + ww + "'");
        throw Pw.code = "MODULE_NOT_FOUND", Pw
      }
      return Fw[ww]
    }
    Dw.keys = function() {
      return Object.keys(Fw)
    }, Dw.resolve = uw, ww.exports = Dw, Dw.id = 45682
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);