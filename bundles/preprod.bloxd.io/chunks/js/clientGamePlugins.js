export const id = 37;
export const ids = [37];
export const modules = {
  45348: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe,
      e: () => Me,
      i: () => se,
      l: () => qe,
      p: () => Ye,
      r: () => te,
      u: () => le
    });
    const Me = 1.001,
      qe = .501,
      ye = .025,
      Ye = .75,
      te = .375,
      le = 1 - (1 - Ye) / (1 - te);
    const se = .08,
      Qe = 4;

    function xe() {
      const ee = qe,
        Pe = ye,
        Ne = ee - Pe / 2,
        Me = (2 * ee - 2 * Pe) / (2 * Qe - 1),
        Ye = [];
      for (const qe of [-Ne, Ne])
        for (const ye of [-Ne, Ne])
          for (let Ne = 0; Ne < Qe; Ne++) {
            const te = -ee + Pe + Me * (2 * Ne + .5);
            Ye.push([Me, Pe, Pe, te, qe, ye]), Ye.push([Pe, Me, Pe, qe, te, ye]), Ye.push([Pe, Pe, Me, qe, ye, te])
          }
      for (const qe of [-Ne, Ne])
        for (const ee of [-Ne, Ne])
          for (const Me of [-Ne, Ne]) Ye.push([Pe, Pe, Pe, qe, ee, Me]);
      return Ye
    }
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
  7912: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      i: () => xe
    });
    var Me = Ne(7918),
      qe = Ne(23);
    const ye = .25,
      Ye = .85,
      te = .02,
      le = .01;

    function se(ee, Pe, Ne, Me, qe, ye, te) {
      const {
        waveform: le,
        pitchHz: se,
        attackMs: Qe,
        releaseMs: xe,
        lowpassHz: Re
      } = Ne, Le = qe + Me.durationMs / 1e3, me = se * 2 ** (Me.semitones / 12), he = ee.createOscillator();
      he.type = le, he.frequency.setValueAtTime(me, qe), he.frequency.exponentialRampToValueAtTime(me * 2 ** (Me.glideSemitones / 12), Le);
      const ue = qe + Math.min(Qe, Me.durationMs) / 1e3,
        He = ee.createGain();
      He.gain.setValueAtTime(0, qe), He.gain.linearRampToValueAtTime(ye, ue), He.gain.linearRampToValueAtTime(ye * Ye, Math.max(ue, Le - xe / 1e3)), He.gain.linearRampToValueAtTime(0, Le);
      const Xe = [he];
      if (null !== Re) {
        const Pe = ee.createBiquadFilter();
        Pe.type = "lowpass", Pe.frequency.value = Re, Xe.push(Pe)
      }
      Xe.push(He, Pe);
      for (let Ye = 1; Ye < Xe.length; Ye++) Xe[Ye - 1].connect(Xe[Ye]);
      return he.onended = () => {
        for (const ee of Xe.slice(0, -1)) ee.disconnect();
        te()
      }, he.start(qe), he.stop(Le), he
    }

    function Qe(ee, Pe, Ne, Me, qe, Ye) {
      if (0 === Me.length) return Ye(), () => {};
      const Qe = ye * Ne.volume * qe,
        xe = ee.createGain();
      xe.connect(Pe);
      const Re = ee.currentTime + te,
        Le = new Set;
      for (const ye of Me) {
        const Pe = se(ee, xe, Ne, ye, Re + ye.atMs / 1e3, Qe * ye.level, (() => {
          Le.delete(Pe), 0 === Le.size && (xe.disconnect(), Ye())
        }));
        Le.add(Pe)
      }
      return () => {
        const Pe = ee.currentTime;
        xe.gain.setTargetAtTime(0, Pe, le);
        for (const ee of Le) try {
          ee.stop(Pe + 5 * le)
        } catch {}
      }
    }

    function xe(ee, Pe) {
      var Ne;
      const ye = Me.Howler.ctx,
        Ye = Me.Howler.masterGain;
      if (!ye || !Ye || !qe.d.get("soundOnFromAd")) return () => {};
      const te = Me.Howler;
      return null === (Ne = te._autoResume) || void 0 === Ne || Ne.call(te), Qe(ye, Ye, ee, Pe, qe.d.get("soundVolume"), (() => {
        var ee;
        null === (ee = te._autoSuspend) || void 0 === ee || ee.call(te)
      }))
    }
  },
  65834: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      closeClientGame: () => DP,
      createDefaultClientPlugins: () => kP
    });
    var Me = Ne(459);

    function qe() {
      let ee;
      return {
        onCreate(Pe) {
          ee = Pe
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Pe, Ne, qe, ye, Ye, te) {
          var le, se;
          if ("Iron Chest" !== ee.getMetaInfo(Ye).rootName) return;
          if (!ee.hasEffect(Pe, "Thief")) return;
          const Qe = ee.getBlockData(Ne, qe, ye);
          return ee.getPlayerDbId(Pe) !== (null === Qe || void 0 === Qe || null === (le = Qe.persisted) || void 0 === le || null === (se = le.shared) || void 0 === se ? void 0 : se.ownerDbId) ? (ee.sendMessage(Pe, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Me.x.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var ye = Ne(3955),
      Ye = Ne(792);
    const te = 8.4,
      le = 1e-4,
      se = .15,
      Qe = .04,
      xe = [.12, .04, .12],
      Re = 26,
      Le = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: le,
        maxLifeTime: le,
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
        blendMode: ye.i.Standard
      },
      me = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Re,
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
        blendMode: ye.i.Standard
      },
      he = [0, 0, 0],
      ue = [0, 0, 0];

    function He(ee) {
      const Pe = new Map;
      let Ne = null;

      function Me(ee) {
        var Pe, Ne;
        null === (Pe = ee.bubbles) || void 0 === Pe || Pe.stop(), null === (Ne = ee.fish) || void 0 === Ne || Ne.stop()
      }

      function qe(Ne) {
        if (!Ne.readDrawnPosition(ee, ue)) {
          for (const ee of Pe.values()) {
            var Me;
            null === (Me = ee.bubbles) || void 0 === Me || Me.setEmitRate(0)
          }
          return
        }
        const qe = performance.now();
        for (const [ee, Ye] of Pe) {
          var ye;
          if (null === (ye = Ye.bubbles) || void 0 === ye || ye.setEmitRate(0), !Ne.readDrawnPosition(ee, he)) continue;
          if (!((he[0] - ue[0]) ** 2 + (he[1] - ue[1]) ** 2 + (he[2] - ue[2]) ** 2 < 900)) continue;
          const Pe = Math.max(0, Ye.biteAt - qe),
            Me = Ye.approachDurationMs > 0 ? Math.min(1, 1 - Pe / Ye.approachDurationMs) : 1,
            le = (Ye.approachDurationMs - Pe) / 1e3,
            He = Ye.phase + .25 * Math.sin(1.7 * le + Ye.phase),
            Xe = Math.min(Ye.approachDurationMs / 3e3 * 2.8, te) * (1 - Me) * (1 + .15 * Math.sin(2.1 * le + Ye.phase)),
            de = Math.min(1, 4 * (1 - Me)),
            Ve = (.45 * Math.sin(4.1 * le + Ye.phase) + .18 * Math.sin(9.7 * le + 2 * Ye.phase)) * de,
            Fe = he[0] + Math.cos(He) * Xe - Math.sin(He) * Ve,
            Se = Math.ceil(Ye.surfaceY),
            Ze = he[2] + Math.sin(He) * Xe + Math.cos(He) * Ve,
            {
              fishAt: je,
              bubblesAt: Ke
            } = Ye;
          je[0] = Ke[0] = Fe, je[1] = Se + se, Ke[1] = Se + Qe, je[2] = Ke[2] = Ze, Ye.fish ??= Ne.createParticles(Le, {
            pos: je
          }), Ye.fish.moveTo(je), Ye.fish.emit(1), Ye.bubbles ??= Ne.createParticles(me, {
            pos: Ke,
            half: xe
          }), Ye.bubbles.moveTo(Ke), Ye.bubbles.setEmitRate(Re + 32 * (.5 + .5 * Math.sin(9 * le + Ye.phase)) ** 4 + 13 * Me)
        }
      }
      return {
        onCreate(ee) {
          Ne = ee
        },
        onAfterRender() {
          Ne && qe(Ne)
        },
        onClose() {
          for (const ee of Pe.values()) Me(ee);
          Pe.clear(), Ne = null
        },
        onReceivedMessageFromServer(ee, Ne) {
          if (ee !== Ye.u) return;
          const {
            hookId: qe,
            waiting: ye
          } = Ne;
          if (ye) Pe.has(qe) || Pe.set(qe, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + ye.remainingMs,
            approachDurationMs: ye.durationMs,
            surfaceY: ye.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ee = Pe.get(qe);
            ee && Me(ee), Pe.delete(qe)
          }
        }
      }
    }
    var Xe = Ne(7912),
      de = Ne(7899);

    function Ve(ee) {
      let Pe, Ne = null,
        Me = null;
      const qe = () => {
        var ee;
        null === (ee = Me) || void 0 === ee || ee(), Me = null
      };
      return {
        onCreate(Me) {
          Pe = Me, Ne = Pe.getClientOption(ee, "dialogue")
        },
        onAfterRender() {
          if (!Pe) return;
          const ye = Pe.getClientOption(ee, "dialogue");
          if (ye === Ne) return;
          if (Ne = ye, qe(), !ye || !1 === ye.animateIn) return;
          const {
            plan: Ye,
            synth: te
          } = (0, de.h)(ye);
          te && (Me = (0, Xe.i)(te, Ye.blips))
        },
        onClose: qe
      }
    }
    var Fe = Ne(65841);
    const Se = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Ze = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      je = [0, 1, 2, 0, 2, 3];

    function Ke(ee, Pe, Ne) {
      var Me;
      let [qe, ye, Ye] = Pe;
      if (ee.hasPackModel("Furnace")) return null;
      const te = ((null !== (Me = ee.getMetaInfo(Ne).rot) && void 0 !== Me ? Me : 1) - 1) * Math.PI / 2,
        le = Math.PI + te,
        se = Math.cos(le),
        Qe = Math.sin(le),
        xe = [];
      for (const [me, he] of Se) xe.push(me * se, he, -me * Qe);
      const Re = {
          positions: xe,
          indices: je,
          uvs: Ze
        },
        Le = [qe + .5 + .51 * Math.sin(te), ye + .375, Ye + .5 + .51 * Math.cos(te)];
      return ee.createGameMesh(Re, {
        kind: "furnaceFire"
      }, Le)
    }

    function ze(ee) {
      return Math.floor(ee / 200) % 3
    }

    function We(ee, Pe, Ne) {
      ee.setGameMesh(Pe, {
        uvOffset: [0, Ne / 3]
      })
    }
    const ke = [.12, .025, .12],
      De = [{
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
          blendMode: ye.i.Standard,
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
          blendMode: ye.i.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Je {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ee, Pe) {
        const Ne = ee.getBlockId(Pe[0], Pe[1], Pe[2]);
        if ("Furnace" !== ee.getMetaInfo(Ne).rootName) return;
        const Me = performance.now();
        let qe = this.smokes.find((ee => ee.pos[0] === Pe[0] && ee.pos[1] === Pe[1] && ee.pos[2] === Pe[2] && ee.xt === Ne));
        if (qe || (qe = {
            pos: [Pe[0], Pe[1], Pe[2]],
            xt: Ne,
            endMs: Me,
            lastBurstMs: -1 / 0,
            pending: new Array(De.length).fill(0),
            fire: Ke(ee, Pe, Ne)
          }, this.smokes.push(qe), null !== qe.fire && (We(ee, qe.fire, ze(Me)), this.shownFireFrame = -1)), qe.endMs = Me + 6e3, this.smokes.length > 4) {
          const Pe = this.smokes.reduce(((ee, Pe) => Pe.endMs < ee.endMs ? Pe : ee));
          ve(ee, Pe), this.smokes.splice(this.smokes.indexOf(Pe), 1)
        }
        Me - qe.lastBurstMs >= 300 && (qe.lastBurstMs = Me, De.forEach(((ee, Pe) => {
          qe.pending[Pe] += ee.style.count
        })))
      }
      onAfterRender(ee, Pe) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Ne = performance.now();
        this.smokes = this.smokes.filter((Pe => {
          const [Me, qe, ye] = Pe.pos, Ye = Ne < Pe.endMs && ee.getBlockId(Me, qe, ye) === Pe.xt;
          return Ye || ve(ee, Pe), Ye
        }));
        const Me = ze(Ne);
        if (Me !== this.shownFireFrame) {
          this.shownFireFrame = Me;
          for (const Pe of this.smokes) null !== Pe.fire && We(ee, Pe.fire, Me)
        }
        if (!ee.particlesEnabled()) {
          for (const ee of this.smokes) ee.pending.fill(0);
          return
        }
        const qe = Math.min(Pe, 250) / 1e3;
        for (const ye of this.smokes) {
          const [Pe, Me, Ye] = ye.pos;
          if (0 !== ee.getBlockId(Pe, Me + 1, Ye)) {
            ye.pending.fill(0);
            continue
          }
          const te = (ye.endMs - Ne) / 6e3,
            le = this.centre;
          le[0] = Pe + .5, le[1] = Me + 1.275, le[2] = Ye + .5, De.forEach(((Pe, Ne) => {
            ye.pending[Ne] += Pe.perSecond * te * qe;
            const Me = Math.floor(ye.pending[Ne]);
            Me > 0 && this.emit(ee, Ne, le, Me) && (ye.pending[Ne] -= Me)
          }))
        }
      }
      dispose(ee) {
        for (const Ne of this.smokes) ve(ee, Ne);
        this.smokes = [];
        for (const Ne of null !== (Pe = this.puffers) && void 0 !== Pe ? Pe : []) {
          var Pe;
          Ne.dispose()
        }
        this.puffers = null
      }
      emit(ee, Pe, Ne, Me) {
        return this.puffers ??= De.map((ee => {
          let {
            style: Pe,
            perSecond: Ne
          } = ee;
          const Me = (Pe.count / .3 + Ne) * Pe.life[1];
          return new Fe.f(Pe, Math.ceil(4 * Me), ke)
        })), this.puffers[Pe].emit(ee, Ne, this.renderFrame, Me)
      }
    }

    function ve(ee, Pe) {
      null !== Pe.fire && (ee.disposeGameMesh(Pe.fire), Pe.fire = null)
    }

    function pe() {
      let ee;
      const Pe = new Je;
      return {
        onCreate(Pe) {
          ee = Pe
        },
        onReceivedMessageFromServer(Ne, Me) {
          Ne === Ye.w && Pe.start(ee, Me)
        },
        onAfterRender(Ne) {
          Pe.onAfterRender(ee, Ne)
        },
        onClose() {
          Pe.dispose(ee)
        }
      }
    }
    var Ae = Ne(923),
      ne = Ne(5844),
      Ue = Ne(38968),
      we = Ne(45519),
      Ee = Ne(45523);
    class Te {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.wearer = Pe, this.name = Ne, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new we.b, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Ge(ee, {
          local: !1
        })
      }
      update(ee) {
        var Pe;
        const Ne = (0, Ue.g)(this.name);
        if (!Ne) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Ne.model && this.madeFrom.scale === Ne.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Ne.model, Ne.scale), this.madeFrom = Ne, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(ee.opacity), !ee.petShown) return this.trail.update(this.trailOf(Ne, ee.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Me = this.motion.step({
          dt: ee.dt,
          feet: ee.feet,
          heading: ee.heading,
          headTopY: ee.headTopY + this.rise,
          tuning: Ne,
          timeS: ee.timeS
        });
        this.model.setPose(Me.pos, Me.yaw + Math.PI), this.model.setClip(null !== (Pe = Me.clip) && void 0 !== Pe ? Pe : null);
        const qe = Me.seated && ee.onDrawnHead ? Ne : null;
        qe !== this.perchedWith && (this.perchedWith = qe, this.setPerch()), this.setShown(!0), this.raiseNametag(Ne.nametagRaise + this.rise), this.trail.update(this.trailOf(Ne, ee.opacity), "flying" === Me.mode && Me.moving ? Me.pos : null, Me.yaw)
      }
      allowTrail(ee) {
        this.trailAllowed = ee
      }
      wearOver(ee) {
        ee !== this.rise && (this.rise = ee, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(ee, Pe) {
        return this.trailAllowed && ee.trail ? ge(ee.trail, Pe) : null
      }
      raiseNametag(ee) {
        ee !== this.raised && (this.raised = ee, this.api.setNametagOffset(this.wearer, ee))
      }
      freeModel() {
        var ee;
        null === (ee = this.model) || void 0 === ee || ee.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var ee;
        const Pe = this.perchedWith;
        var Ne;
        if (!Pe) return void(null === (Ne = this.model) || void 0 === Ne || Ne.setPerch(null));
        const [Me, qe, ye] = Pe.perchOffset;
        null === (ee = this.model) || void 0 === ee || ee.setPerch({
          Ay: this.wearer,
          offset: [Me, qe + this.rise, ye],
          yaw: Pe.yawOffset
        })
      }
      setShown(ee) {
        this.model && ee !== this.shown && (this.shown = ee, this.model.setVisible(ee))
      }
    }
    const oe = new WeakMap;

    function ge(ee, Pe) {
      if (Pe >= 1) return ee;
      let Ne = oe.get(ee);
      Ne || (Ne = new Map, oe.set(ee, Ne));
      let Me = Ne.get(Pe);
      return Me || (Me = {
        particles: (0, Ee.f)(ee.particles, Pe),
        offset: ee.offset
      }, Ne.set(Pe, Me)), Me
    }
    class Ge {
      constructor(ee, Pe) {
        this.api = ee, this.opts = Pe, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== Pe;
        if (ee !== this.madeFrom && this.stop(), !ee) return;
        const qe = Me && null !== Pe;
        if (Pe) {
          const {
            centre: Me
          } = this;
          if ((0, we.h)(Me, Pe, ee.offset, Math.sin(Ne), Math.cos(Ne)), this.particles) this.particles.moveTo(Me, this.half);
          else if (qe) {
            const Pe = (0, Ee.b)(ee);
            this.half = Pe.half, this.particles = this.api.createParticles({
              ...Pe.opts,
              isLocal: this.opts.local
            }, {
              pos: Me,
              half: Pe.half
            }), this.madeFrom = ee, this.emitting = !0
          }
        }
        this.particles && qe !== this.emitting && (this.emitting = qe, this.particles.setEmitRate(qe ? ee.particles.emitRate : 0))
      }
      stop() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class re {
      constructor(ee, Pe) {
        this.name = Pe, this.particles = void 0, this.particles = new Ge(ee, {
          local: !0
        })
      }
      update(ee) {
        const Pe = (0, Ue.d)(this.name),
          Ne = null !== Pe && ee.auraShown;
        this.particles.update(Pe && ge(Pe, ee.opacity), ee.placed ? ee.feet : null, ee.heading, Ne)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Be = .25,
      Ce = 48,
      fe = 4,
      Ie = 24,
      ie = 12,
      Oe = 12,
      ce = .6,
      ae = 1 / Ae.d.playerEyeToHeightRatio;

    function be(ee, Pe, Ne) {
      const Me = ee.filter((ee => ee[Pe] <= Ce));
      return Me.sort(((ee, Ne) => ee[Pe] - Ne[Pe])), new Set(Me.slice(0, Ne).map((ee => ee.id)))
    }

    function eP() {
      let ee;
      const Pe = new Map;
      let Ne = 0,
        Me = 0;
      const qe = [0, 0, 0],
        ye = (0, ne.e)();
      let Ye = !1,
        te = 0;
      const le = {
        feet: qe,
        placed: !1,
        heading: 0,
        headTopY: 0,
        petShown: !1,
        auraShown: !1,
        opacity: 1,
        onDrawnHead: !0,
        dt: 0,
        timeS: 0
      };

      function se(ee) {
        var Pe, Ne;
        null === (Pe = ee.pet) || void 0 === Pe || Pe.dispose(), null === (Ne = ee.aura) || void 0 === Ne || Ne.stop()
      }

      function Qe(Pe, Ne) {
        var Me, ye;
        const {
          id: Ye
        } = Pe, se = ee.readDrawnPosition(Ye, qe) ? ee.getDrawnHeading(Ye) : null, Qe = null === se ? null : ee.getDrawnEyeHeight(Ye);
        le.placed = null !== se && null !== Qe, le.petShown = !1, le.auraShown = !1;
        let xe = !1;
        if (null !== se && null !== Qe) {
          const Me = Ne.cameraPosition;
          le.heading = se, le.headTopY = qe[1] + Qe * ae;
          const ye = ee.isAlive(Ye);
          if (xe = ye && ee.isLocalPlayer(Ye) && Math.hypot(Me[0] - qe[0], Me[1] - qe[1] - Qe, Me[2] - qe[2]) < ce, le.onDrawnHead = !xe, xe) le.heading = Ne.cameraHeading, le.petShown = null !== Pe.pet && ee.showOwnInFirstPerson(Pe.pet.name), le.auraShown = null !== Pe.aura && ee.showOwnInFirstPerson(Pe.aura.name);
          else {
            const Ne = ye && ee.isEntityDrawn(Ye);
            le.petShown = Ne, le.auraShown = Ne, Ne && (Pe.opacity = ee.getServerOpacity(Ye))
          }
        }
        le.opacity = xe ? 1 : Pe.opacity, null === (Me = Pe.pet) || void 0 === Me || Me.update(le), null === (ye = Pe.aura) || void 0 === ye || ye.update(le), te += (Pe.pet && le.petShown ? 1 : 0) + (Pe.aura && le.auraShown ? 1 : 0)
      }
      return {
        onCreate(Pe) {
          ee = Pe
        },
        onAfterRender(xe, Re) {
          const Le = xe / 1e3;
          Me += Le, Ne -= Le, Ne <= 0 && (Ne = Be, function(Ne) {
            const Me = [];
            (0, ne.b)(ye);
            for (const Ye of ee.getPlayerIds()) {
              const te = ee.getPlayerCosmetics(Ye);
              if (!te || !ee.readDrawnPosition(Ye, qe)) continue;
              const le = (0, Ue.b)(te, "pet"),
                se = (0, Ue.b)(te, "aura"),
                Qe = Math.hypot(qe[0] - Ne[0], qe[1] - Ne[1], qe[2] - Ne[2]);
              if (Qe <= Ce && ee.isAlive(Ye) && (ee.isLocalPlayer(Ye) || ee.isEntityDrawn(Ye)) && (0, ne.o)(ye, te, null !== se, null !== le), null === le && null === se) continue;
              const xe = Pe.get(Ye);
              Me.push({
                id: Ye,
                pet: le,
                aura: se,
                rise: null === le ? 0 : (0, we.d)(te, (Pe => ee.isArmourPartWorn(Ye, Pe))),
                petDist: null === le ? 1 / 0 : Qe - (null !== xe && void 0 !== xe && xe.pet ? fe : 0),
                auraDist: null === se ? 1 / 0 : Qe - (null !== xe && void 0 !== xe && xe.aura ? fe : 0)
              })
            }
            const te = be(Me, "petDist", Ie),
              le = ee.particlesEnabled(),
              Qe = le ? be(Me, "auraDist", ie) : new Set,
              xe = le ? be(Me.filter((ee => {
                var Pe;
                return null !== ee.pet && te.has(ee.id) && void 0 !== (null === (Pe = (0, Ue.g)(ee.pet)) || void 0 === Pe ? void 0 : Pe.trail)
              })), "petDist", Oe) : new Set,
              Re = new Set;
            for (const {
                id: qe,
                pet: ye,
                aura: Ye,
                rise: se
              }
              of Me) {
              var Le, me, he, ue, He;
              const Ne = null !== (Le = Pe.get(qe)) && void 0 !== Le ? Le : {
                  id: qe,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                Me = te.has(qe) ? ye : null,
                le = Qe.has(qe) ? Ye : null;
              var Xe, de, Ve;
              (null === (me = Ne.pet) || void 0 === me ? void 0 : me.name) !== Me ? (null === (Xe = Ne.pet) || void 0 === Xe || Xe.dispose(), Ne.pet = null === Me ? null : new Te(ee, qe, Me)) : null === (de = Ne.pet) || void 0 === de || de.refreshNametag(), null === (he = Ne.pet) || void 0 === he || he.wearOver(se), null === (ue = Ne.pet) || void 0 === ue || ue.allowTrail(xe.has(qe)), (null === (He = Ne.aura) || void 0 === He ? void 0 : He.name) !== le && (null === (Ve = Ne.aura) || void 0 === Ve || Ve.stop(), Ne.aura = null === le ? null : new re(ee, le)), (Ne.pet || Ne.aura) && (Pe.set(qe, Ne), Re.add(qe))
            }
            for (const [ee, qe] of Pe) Re.has(ee) || (se(qe), Pe.delete(ee));
            Ye = !0
          }(Re.cameraPosition)), le.dt = Le, le.timeS = Me, te = 0;
          for (const ee of Pe.values()) Qe(ee, Re);
          Ye && (Ye = !1, (0, ne.g)(ye, te))
        },
        onClose() {
          for (const ee of Pe.values()) se(ee);
          Pe.clear()
        }
      }
    }
    var PP = Ne(12717);
    const NP = "skyblockLoot",
      MP = "autoPickupClick";
    var qP = Ne(2308);

    function yP(ee, Pe) {
      return [{
        timeFraction: 0,
        minColor: [255 * ee[0], 255 * ee[1], 255 * ee[2], 1],
        maxColor: [255 * Pe[0], 255 * Pe[1], 255 * Pe[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const YP = [0, 0, 0],
      tP = {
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
        dir1: YP,
        dir2: YP,
        blendMode: ye.i.OneOne
      },
      lP = {
        ...tP,
        colorGradients: yP([1, .88, .38], [1, .65, .15])
      },
      sP = {
        ...tP,
        colorGradients: yP([.55, .95, 1], [.9, 1, 1])
      },
      QP = [.5, .5, .5],
      xP = {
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
        colorGradients: yP([1, .12, .12], [1, .35, .2]),
        blendMode: ye.i.OneOne
      };
    class RP {
      constructor() {
        this.drops = new Map
      }
      qR(ee, Pe) {
        if ("overflowFlash" === Pe.kind) {
          const [Ne, Me, qe] = Pe.position, ye = ee.createParticles(xP, {
            pos: [Ne, Me, qe],
            half: QP
          });
          return ye.emit(18), void ye.stop()
        }
        this.drops.has(Pe.itemId) || this.drops.set(Pe.itemId, {
          owner: Pe.owner,
          cosmetic: Pe.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      tR(ee) {
        if (0 === this.drops.size) return;
        const Pe = performance.now(),
          Ne = ee.getCameraPosition();
        let Me = 0;
        for (const ye of this.drops.values()) null !== ye.particles && Me++;
        for (const [ye, Ye] of this.drops) {
          const te = ee.getPositionView(ye);
          if (null === te) {
            var qe;
            if (Ye.seen || Pe - Ye.markedAt > 5e3) null !== Ye.particles && Me--, null === (qe = Ye.particles) || void 0 === qe || qe.stop(), this.drops.delete(ye);
            continue
          }
          Ye.cosmetic || !ee.isLocalPlayer(Ye.owner) || Ye.pickupDelayCleared || (ee.clearPickupDelay(ye), Ye.pickupDelayCleared = !0);
          const le = Ye.lastPosition,
            se = Ye.seen && (te[0] - le[0]) ** 2 + (te[1] - le[1]) ** 2 + (te[2] - le[2]) ** 2 > 4e-4,
            Qe = (te[0] - Ne[0]) ** 2 + (te[1] - Ne[1]) ** 2 + (te[2] - Ne[2]) ** 2 < 2025;
          Ye.seen = !0, le[0] = te[0], le[1] = te[1], le[2] = te[2], se && (Ye.lastMovingAt = Pe), null !== Ye.particles && (!Qe || Pe - Ye.lastMovingAt > 500) && (Ye.particles.stop(), Ye.particles = null, Me--), se && Qe && null === Ye.particles && Me < 32 && (Ye.particles = ee.createParticles(Ye.cosmetic ? sP : lP, {
            pos: te
          }), Me++), null !== Ye.particles && (Ye.particles.moveTo(te), Ye.particles.setEmitRate(se ? 12 : 0)), !se && null === Ye.particles && Pe - Math.max(Ye.lastMovingAt, Ye.markedAt) > 2e3 && this.drops.delete(ye)
        }
      }
      dispose() {
        for (const Pe of this.drops.values()) {
          var ee;
          null === (ee = Pe.particles) || void 0 === ee || ee.stop()
        }
        this.drops.clear()
      }
    }
    const LP = new Set;

    function mP() {
      let ee;
      const Pe = new RP;
      return {
        onCreate(Pe) {
          ee = Pe
        },
        onReceivedMessageFromServer(Ne, Me) {
          if (Ne === NP) Pe.qR(ee, Me);
          else if (Ne === MP) {
            const ee = Me,
              Pe = `${ee.id}|${ee.value}`;
            LP.has(Pe) || (LP.add(Pe), (0, qP.h)({
              id: ee.id,
              value: ee.value
            }))
          }
        },
        tR() {
          Pe.tR(ee)
        },
        onClose() {
          Pe.dispose()
        }
      }
    }
    var hP = Ne(65848),
      uP = Ne(42261);
    const HP = "worldBuilderSelection";
    var XP = Ne(45348),
      dP = Ne(65850);
    const VP = .06,
      FP = .02,
      SP = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      ZP = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      jP = (XP.l + FP) / XP.l,
      KP = (0, XP.d)().map((ee => {
        let [Pe, Ne, Me, qe, ye, Ye] = ee;
        return [Pe * jP, Ne * jP, Me * jP, qe * jP, ye * jP, Ye * jP]
      })),
      zP = [{
        rgb: [1, .45, .35],
        alpha: XP.p
      }, {
        rgb: [.35, .65, 1],
        alpha: XP.p
      }];

    function WP() {
      let ee, Pe = [];
      const Ne = [null, null];

      function qe(Pe, Me) {
        const qe = Ne[Pe];
        null !== qe ? ee.setGameMesh(qe, Me ? {
          anchor: Me,
          visible: !0
        } : {
          visible: !1
        }) : Me && (Ne[Pe] = (0, dP.n)(ee, KP, zP[Pe], Me))
      }
      return {
        onCreate(Pe) {
          ee = Pe
        },
        onReceivedMessageFromServer(Ne, ye) {
          Ne === HP && function(Ne) {
            let [ye, Ye] = Ne;
            for (const Me of Pe) ee.disposeGameMesh(Me);
            if (Pe = [], ye && Ye) {
              const {
                low: Ne,
                high: qe
              } = (0, Me.Wb)(ye, Ye), te = [qe[0] + 1, qe[1] + 1, qe[2] + 1], le = [(Ne[0] + te[0]) / 2, (Ne[1] + te[1]) / 2, (Ne[2] + te[2]) / 2], se = [te[0] - Ne[0] + 2 * FP, te[1] - Ne[1] + 2 * FP, te[2] - Ne[2] + 2 * FP];
              Pe = [(0, dP.m)(ee, [
                [le, se]
              ], ZP), (0, dP.m)(ee, (0, dP.p)(Ne, te, VP), SP)]
            }
            qe(0, ye), qe(1, (0, uP.i)(ye, Ye) ? null : Ye)
          }(ye)
        }
      }
    }

    function kP(ee, Pe, Ne, Me) {
      return {
        cosmeticCompanions: eP(),
        dialogue: Ve(Me.localPlayerId),
        fishing: He(Me.localPlayerId),
        furnaceSmoke: pe(),
        ironChest: qe(),
        lavaParticles: (0, hP.c)(Me.localPlayerId),
        localBlockBroken: (0, PP.c)(),
        magnetLoot: mP(),
        worldBuilderSelection: WP()
      }
    }

    function DP(ee, Pe) {
      for (const qe of [ee, ...null !== Pe && void 0 !== Pe ? Pe : []]) try {
        var Ne;
        null === qe || void 0 === qe || null === (Ne = qe.onClose) || void 0 === Ne || Ne.call(qe)
      } catch (Me) {
        console.error("Error in client onClose callback", Me)
      }
    }
  },
  65850: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      f: () => Ye,
      i: () => te,
      j: () => se,
      m: () => xe,
      n: () => Re,
      p: () => Qe
    });
    const Me = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      qe = [0, 1, 2, 0, 2, 3],
      ye = [4, 5];

    function Ye(ee, Pe, Ne, Me, qe) {
      for (let Ye = 0; Ye < 6; Ye++) ye.includes(Ye) === qe && Le(ee, Pe, Ne, Me, Ye)
    }

    function te(ee, Pe, Ne, Me) {
      for (let qe = 0; qe < 6; qe++) Le(ee, Pe, Ne, Me, qe)
    }

    function le(ee, Pe, Ne, Me, qe) {
      for (let ye = 0; ye < 3; ye++) {
        const [Ye, le] = [(ye + 1) % 3, (ye + 2) % 3];
        for (const se of [-1, 1])
          for (const Qe of [-1, 1]) {
            const xe = [Ne[0], Ne[1], Ne[2]];
            xe[Ye] += se * Me[Ye] / 2, xe[le] += Qe * Me[le] / 2;
            const Re = [qe, qe, qe];
            Re[ye] = Me[ye] + qe, te(ee, Pe, xe, Re)
          }
      }
    }

    function se(ee, Pe, Ne, ye, Ye) {
      for (let te = 0; te < 6; te++)
        for (const le of [0, 1]) {
          const [se, Qe, xe] = [le + 2, le + 1, (le + 3) % 4], Re = ee.length / 3;
          for (const [Pe, qe] of [
              [le, Qe],
              [se, Qe],
              [se, xe],
              [le, xe]
            ])
            for (let le = 0; le < 3; le++) {
              const se = Me[3 * (4 * te + Pe) + le],
                Qe = Me[3 * (4 * te + qe) + le];
              ee.push((se + (Qe - se) * Ye) * ye / 2 + Ne[le])
            }
          for (const ee of qe) Pe.push(Re + ee)
        }
    }

    function Qe(ee, Pe, Ne) {
      const Me = [Pe[0] - ee[0], Pe[1] - ee[1], Pe[2] - ee[2]],
        qe = [(ee[0] + Pe[0]) / 2, (ee[1] + Pe[1]) / 2, (ee[2] + Pe[2]) / 2],
        ye = [];
      for (let Ye = 0; Ye < 3; Ye++) {
        const te = (Ye + 1) % 3,
          le = (Ye + 2) % 3;
        for (const se of [ee[te], Pe[te]])
          for (const Qe of [ee[le], Pe[le]]) {
            const ee = [0, 0, 0],
              Pe = [Ne, Ne, Ne];
            ee[Ye] = qe[Ye], Pe[Ye] = Me[Ye] + Ne, ee[te] = se, ee[le] = Qe, ye.push([ee, Pe])
          }
      }
      return ye
    }

    function xe(ee, Pe, Ne) {
      const Me = Pe[0][0],
        qe = [],
        ye = [];
      for (const [Ye, le] of Pe) te(qe, ye, [Ye[0] - Me[0], Ye[1] - Me[1], Ye[2] - Me[2]], le);
      return ee.createGameMesh({
        positions: qe,
        indices: ye
      }, Ne, Me)
    }

    function Re(ee, Pe, Ne, Me) {
      const qe = [],
        ye = [];
      for (const [Ye, le, se, Qe, xe, Re] of Pe) te(qe, ye, [Qe + .5, xe + .5, Re + .5], [Ye, le, se]);
      return ee.createGameMesh({
        positions: qe,
        indices: ye
      }, Ne, Me)
    }

    function Le(ee, Pe, Ne, ye, Ye) {
      let [te, le, se] = Ne, [Qe, xe, Re] = ye;
      const Le = ee.length / 3;
      for (let qe = 4 * Ye; qe < 4 * Ye + 4; qe++) ee.push(Me[3 * qe] * Qe / 2 + te, Me[3 * qe + 1] * xe / 2 + le, Me[3 * qe + 2] * Re / 2 + se);
      for (const Me of qe) Pe.push(Le + Me)
    }
  },
  12717: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      g: () => qe
    });
    var Me = Ne(29);
    const qe = "localBlockBroken";

    function ye() {
      return {
        onPlayerChangeBlock(ee, Pe, Ne, ye, Ye, te) {
          "Air" === te && Me.l.Dx(qe)
        }
      }
    }
  },
  42261: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return null === ee || null === Pe ? ee === Pe : ee[0] === Pe[0] && ee[1] === Pe[1] && ee[2] === Pe[2]
    }

    function qe(ee) {
      return [ee[0] + .5, ee[1] + .5, ee[2] + .5]
    }
    Ne.d(Pe, {
      e: () => qe,
      i: () => Me
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);