export const id = 36;
export const ids = [36];
export const modules = {
  41918: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => ae,
      c: () => ie,
      g: () => le,
      h: () => oe,
      l: () => Me,
      o: () => Re,
      q: () => ne,
      t: () => Ye,
      w: () => re
    });
    const le = 1.001,
      Me = .501,
      ae = .025,
      Re = .75,
      ne = .375,
      Ye = 1 - (1 - Re) / (1 - ne);

    function re(ee) {
      return ee * (1 - ne) / (1 - ne * ee)
    }
    const oe = .08,
      Ke = 4;

    function ie() {
      const ee = Me,
        Qe = ae,
        je = ee - Qe / 2,
        le = (2 * ee - 2 * Qe) / (2 * Ke - 1),
        Re = [];
      for (const Me of [-je, je])
        for (const ae of [-je, je])
          for (let je = 0; je < Ke; je++) {
            const ne = -ee + Qe + le * (2 * je + .5);
            Re.push([le, Qe, Qe, ne, Me, ae]), Re.push([Qe, le, Qe, Me, ne, ae]), Re.push([Qe, Qe, le, Me, ae, ne])
          }
      for (const Me of [-je, je])
        for (const ee of [-je, je])
          for (const le of [-je, je]) Re.push([Qe, Qe, Qe, Me, ee, le]);
      return Re
    }
  },
  43186: (ee, Qe, je) => {
    function le(ee) {
      return void 0 === ee ? void 0 : [ee[0], ee[1], ee[2]]
    }

    function Me(ee) {
      const Qe = ee.particles;
      return {
        opts: {
          texture: Qe.texture,
          capacity: Qe.capacity,
          minLifeTime: Qe.minLifeTime,
          maxLifeTime: Qe.maxLifeTime,
          minSize: Qe.minSize,
          maxSize: Qe.maxSize,
          minEmitPower: Qe.minEmitPower,
          maxEmitPower: Qe.maxEmitPower,
          emitRate: Qe.emitRate,
          gravity: le(Qe.gravity),
          dir1: le(Qe.dir1),
          dir2: le(Qe.dir2),
          colorGradients: Qe.colorGradients,
          blendMode: Qe.blendMode
        },
        half: [Qe.width / 2, Qe.height / 2, Qe.depth / 2]
      }
    }
    je.d(Qe, {
      d: () => Me
    })
  },
  43179: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      i: () => le
    });
    const le = 130,
      Me = {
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
  41135: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => re,
      h: () => Ye,
      k: () => Re
    });
    var le = je(151);
    const Me = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      ae = "PetRoot";
    let Re = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      ne = Me;
    new Map, new Map, new Map;

    function Ye(ee) {
      var Qe;
      return null !== (Qe = (0, le.c)(Re, ee)) && void 0 !== Qe ? Qe : null
    }

    function re(ee) {
      var Qe;
      return null !== (Qe = (0, le.c)(ne, ee)) && void 0 !== Qe ? Qe : null
    }
  },
  43174: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      f: () => re,
      i: () => Ye,
      k: () => Ke
    });
    var le = je(151),
      Me = je(2913),
      ae = je(43179);
    const Re = ["hat", "head"];
    class ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ee, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.TN = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ee) {
        var Qe;
        const {
          feet: je,
          heading: le,
          tuning: Me
        } = ee, ae = Math.min(Math.max(ee.dt, 0), .1), {
          pose: Re,
          TN: ne,
          target: re
        } = this;
        if (this.started && ae > 0) {
          const ee = Math.hypot(je[0] - this.lastFeet[0], je[1] - this.lastFeet[1], je[2] - this.lastFeet[2]);
          this.speed += (ee / ae - this.speed) * Math.min(ae / .15, 1)
        }
        this.lastFeet[0] = je[0], this.lastFeet[1] = je[1], this.lastFeet[2] = je[2];
        const oe = this.speed > .3;
        this.stillS = oe ? 0 : this.stillS + ae;
        const ie = this.stillS >= .6 && !this.tricking(Me) ? "perched" : "flying";
        "flying" === ie && "perched" === Re.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += ae, this.stepTrick(Me, "flying" === ie && oe && this.sinceTakeOffS >= .4, ae), Re.mode = ie, Re.moving = oe;
        const Ae = Math.sin(le),
          we = Math.cos(le);
        "perched" === ie ? (Ke(re, je, Me.perchOffset, Ae, we), re[1] += ee.headTopY - je[1]) : (Ke(re, je, Me.followOffset, Ae, we), re[1] += Ye(Me, ee.timeS));
        const {
          pos: fe
        } = Re, Ne = Math.hypot(re[0] - fe[0], re[1] - fe[1], re[2] - fe[2]);
        if (!this.started || Ne > 8 || "perched" === ie && (this.perchLocked || Ne < .05)) this.perchLocked = this.started && "perched" === ie, fe[0] = re[0], fe[1] = re[1], fe[2] = re[2], ne[0] = ne[1] = ne[2] = 0;
        else {
          const ee = Me.followStiffness;
          for (let Qe = 0; Qe < 3; Qe++) ne[Qe] += (ee * ee * (re[Qe] - fe[Qe]) - 2 * ee * ne[Qe]) * ae, fe[Qe] += ne[Qe] * ae
        }
        const Pe = le + Me.yawOffset;
        var me;
        return this.started ? Re.yaw += ((me = Pe - Re.yaw) - 2 * Math.PI * Math.round(me / (2 * Math.PI))) * Math.min(8 * ae, 1) : Re.yaw = Pe, this.started = !0, Re.seated = "perched" === ie && this.perchLocked, Re.clip = null === (Qe = Me.clips) || void 0 === Qe ? void 0 : Qe[this.Se(ie, Me)], Re
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ee) {
        return void 0 !== ee.trick && this.trickS < ee.trick.lengthS
      }
      stepTrick(ee, Qe, je) {
        var le;
        this.trickS += je;
        const {
          trick: Me
        } = ee;
        Me && void 0 !== (null === (le = ee.clips) || void 0 === le ? void 0 : le.trick) && Qe && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Me)), this.untilTrickS -= je, this.untilTrickS <= 0 && !this.tricking(ee) && (this.trickS = 0, this.untilTrickS = this.trickGap(Me)))
      }
      trickGap(ee) {
        let {
          minGapS: Qe,
          maxGapS: je
        } = ee;
        return Qe + (je - Qe) * this.random()
      }
      Se(ee, Qe) {
        return "perched" === ee ? this.perchLocked ? "perch" : "land" : this.tricking(Qe) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Ye(ee, Qe) {
      return ee.bobAmplitude * Math.sin(2 * Math.PI * ee.bobHz * Qe)
    }

    function re(ee, Qe) {
      let je = ae.i;
      for (const ne of Re) {
        const Re = ee[ne];
        if (void 0 === Re) continue;
        const Ye = (0, le.c)(ae.e[ne], Re);
        void 0 !== Ye && Ye > je && !oe((0, le.c)(Me.g[ne], Re), Qe) && (je = Ye)
      }
      return (je - ae.i) / 64
    }

    function oe(ee, Qe) {
      var je;
      const le = null !== (je = null === ee || void 0 === ee ? void 0 : ee.attachments) && void 0 !== je ? je : [];
      return le.length > 0 && le.every((ee => {
        var je, le;
        return null !== (je = null === (le = ee.hideOnArmourPartsEquip) || void 0 === le ? void 0 : le.some(Qe)) && void 0 !== je && je
      }))
    }

    function Ke(ee, Qe, je, le, Me) {
      const [ae, Re, ne] = je;
      ee[0] = Qe[0] + ae * Me + ne * le, ee[1] = Qe[1] + Re, ee[2] = Qe[2] - ae * le + ne * Me
    }
  },
  6892: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => qe,
      c: () => Ue
    });
    var le = je(6896),
      Me = je(439);
    const ae = 120,
      Re = 260,
      ne = 1.15,
      Ye = 1.2,
      re = 2,
      oe = 1.08,
      Ke = .8,
      ie = .95,
      Ae = 8,
      we = "[\"')\\]\u300d\u300f\uff09]*",
      fe = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${we}$`),
      Ne = new RegExp(`[?\uff1f]${we}$`),
      Pe = new RegExp(`[!\uff01]${we}$`),
      me = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      pe = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ce = new RegExp(`[${pe}]`),
      ve = new RegExp(`[${pe}]|[^${pe}]+`, "g"),
      Se = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function he(ee) {
      let Qe = 2166136261;
      for (let je = 0; je < ee.length; je++) Qe ^= ee.charCodeAt(je), Qe = Math.imul(Qe, 16777619);
      return (Qe >>> 0) / 4294967295 * 2 - 1
    }

    function Ge(ee) {
      var Qe;
      if (ce.test(ee)) return 1;
      const je = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        le = je.replace(/[^0-9]/g, "");
      if (le.length > 0 && !/\p{L}/u.test(je)) return Math.min(le.length, 4);
      const Me = null !== (Qe = je.match(Se)) && void 0 !== Qe ? Qe : [];
      if (0 === Me.length) {
        var ae, Re;
        const ee = null !== (ae = null === (Re = je.match(/\p{L}/gu)) || void 0 === Re ? void 0 : Re.length) && void 0 !== ae ? ae : 0;
        return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), Ae)
      }
      const ne = je.replace(/[^\p{L}]/gu, ""),
        Ye = Me.length > 1 && "e" === Me.at(-1) && ne.endsWith("e") && !ne.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
      return Math.min(Me.length - (Ye ? 1 : 0), Ae)
    }

    function Fe(ee) {
      return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ge(ee) {
      const Qe = ee.replace(/[^\p{L}]/gu, "");
      return Qe.length >= 2 && Qe === Qe.toUpperCase() && Qe !== Qe.toLowerCase()
    }

    function te(ee, Qe) {
      var je;
      const Ae = Qe && (0, le.k)(Qe),
        we = null !== (je = null === Ae || void 0 === Ae ? void 0 : Ae.syllableMs) && void 0 !== je ? je : le.e,
        pe = function(ee) {
          const Qe = [];
          for (const le of (0, Me.ec)(ee))
            if ("string" === typeof le)
              for (const ee of le.split(/(\s+)/)) {
                if ("" === ee) continue;
                if (/^\s+$/.test(ee)) {
                  Qe.push({
                    kind: "space",
                    text: ee
                  });
                  continue
                }
                if (!ce.test(ee)) {
                  Qe.push({
                    kind: "word",
                    text: ee,
                    delayMs: 0
                  });
                  continue
                }
                let le = !0;
                for (const Me of null !== (je = ee.match(ve)) && void 0 !== je ? je : []) {
                  var je;
                  const ee = Qe.at(-1);
                  le || "word" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || ce.test(Me) || /[\p{L}\p{N}]/u.test(Me) ? (le || Qe.push({
                    kind: "space",
                    text: "\u200b"
                  }), Qe.push({
                    kind: "word",
                    text: Me,
                    delayMs: 0
                  }), le = !1) : ee.text += Me
                }
              } else Qe.push({
                kind: "icon",
                text: le.icon,
                delayMs: 0
              });
          return Qe
        }(ee),
        Se = [];
      let te = [];
      for (const le of pe) "space" !== le.kind && (te.push(le), fe.test(le.text) && (Se.push(te), te = []));
      Se.push(te);
      const Be = [];
      let ze = 0;
      for (const le of Se) {
        var Le, Te;
        const ee = null !== (Le = null === (Te = le.at(-1)) || void 0 === Te ? void 0 : Te.text) && void 0 !== Le ? Le : "",
          Qe = Ne.test(ee),
          je = Pe.test(ee),
          Me = le.map((ee => "word" === ee.kind ? Ge(ee.text) : 1)),
          pe = Me.findLastIndex((ee => ee > 0));
        for (const [Ne, Pe] of le.entries()) {
          const ee = "word" === Pe.kind,
            le = Me[Ne];
          Pe.delayMs = ze;
          for (let Me = 0; Ae && Me < le; Me++) {
            const {
              intonation: ae
            } = Ae;
            let Re = pe > 0 ? -ae.declineSemitones * (Ne / pe) : 0;
            Re += he(`${Fe(Pe.text)}|${Me}`) * ae.variationSemitones;
            const fe = Math.min(1, ae.variationSemitones);
            let me = Ae.glideSemitones,
              ce = 1;
            je && (Re += ae.exclaimLiftSemitones, ce *= ne), Qe && Ne === pe && (Re += ae.questionRiseSemitones * (le > 1 ? .5 + .5 * Me / (le - 1) : 1), Me === le - 1 && (me = Math.abs(me) + ae.questionRiseSemitones / 2)), ee && ge(Pe.text) && (Re += re * fe, ce *= Ye), le > 1 && 0 === Me && (Re += Ke * fe, ce *= oe), Be.push({
              atMs: ze + Me * we,
              semitones: Re,
              glideSemitones: me,
              durationMs: Me < le - 1 ? Math.min(Ae.durationMs, we * ie) : Ae.durationMs,
              level: ce
            })
          }
          ze += le * we + (fe.test(Pe.text) ? Re : me.test(Pe.text) ? ae : 0)
        }
      }
      return {
        pieces: pe.map((ee => "space" === ee.kind ? ee : "icon" === ee.kind ? {
          kind: "icon",
          icon: ee.text,
          delayMs: ee.delayMs
        } : {
          kind: "word",
          text: ee.text,
          delayMs: ee.delayMs
        })),
        blips: Be
      }
    }
    var Be = je(1412),
      ze = je(1474),
      Le = je(2388);

    function Te(ee) {
      if ("string" === typeof ee) return ee;
      const Qe = ze.h.get().getCurrentLanguageCode();
      return (0, Be.w)(Qe, ee.translationKey, (0, Be.v)(ee.params, Le.e.shown))
    }

    function Ue(ee) {
      const Qe = void 0 === ee.voice ? null : (0, le.n)(ee.voice),
        je = Qe && (0, le.k)(Qe);
      return {
        plan: te(Te(ee.line), je),
        synth: je
      }
    }

    function qe(ee) {
      const Qe = [];
      let je = [];
      for (const [Me, ae] of ee.entries()) {
        var le;
        "space" === ae.kind && (" " !== ae.text || "icon" !== (null === (le = ee[Me + 1]) || void 0 === le ? void 0 : le.kind)) ? (je.length > 0 && Qe.push(je), Qe.push([ae]), je = []) : je.push(ae)
      }
      return je.length > 0 && Qe.push(je), Qe
    }
  },
  6899: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      c: () => Ke
    });
    var le = je(6908),
      Me = je(20);
    const ae = .25,
      Re = .85,
      ne = .02,
      Ye = .01;

    function re(ee, Qe, je, le, Me, ae, ne) {
      const {
        waveform: Ye,
        pitchHz: re,
        attackMs: oe,
        releaseMs: Ke,
        lowpassHz: ie
      } = je, Ae = Me + le.durationMs / 1e3, we = re * 2 ** (le.semitones / 12), fe = ee.createOscillator();
      fe.type = Ye, fe.frequency.setValueAtTime(we, Me), fe.frequency.exponentialRampToValueAtTime(we * 2 ** (le.glideSemitones / 12), Ae);
      const Ne = Me + Math.min(oe, le.durationMs) / 1e3,
        Pe = ee.createGain();
      Pe.gain.setValueAtTime(0, Me), Pe.gain.linearRampToValueAtTime(ae, Ne), Pe.gain.linearRampToValueAtTime(ae * Re, Math.max(Ne, Ae - Ke / 1e3)), Pe.gain.linearRampToValueAtTime(0, Ae);
      const me = [fe];
      if (null !== ie) {
        const Qe = ee.createBiquadFilter();
        Qe.type = "lowpass", Qe.frequency.value = ie, me.push(Qe)
      }
      me.push(Pe, Qe);
      for (let Re = 1; Re < me.length; Re++) me[Re - 1].connect(me[Re]);
      return fe.onended = () => {
        for (const ee of me.slice(0, -1)) ee.disconnect();
        ne()
      }, fe.start(Me), fe.stop(Ae), fe
    }

    function oe(ee, Qe, je, le, Me, Re) {
      if (0 === le.length) return Re(), () => {};
      const oe = ae * je.volume * Me,
        Ke = ee.createGain();
      Ke.connect(Qe);
      const ie = ee.currentTime + ne,
        Ae = new Set;
      for (const ae of le) {
        const Qe = re(ee, Ke, je, ae, ie + ae.atMs / 1e3, oe * ae.level, (() => {
          Ae.delete(Qe), 0 === Ae.size && (Ke.disconnect(), Re())
        }));
        Ae.add(Qe)
      }
      return () => {
        const Qe = ee.currentTime;
        Ke.gain.setTargetAtTime(0, Qe, Ye);
        for (const ee of Ae) try {
          ee.stop(Qe + 5 * Ye)
        } catch {}
      }
    }

    function Ke(ee, Qe) {
      var je;
      const ae = le.Howler.ctx,
        Re = le.Howler.masterGain;
      if (!ae || !Re || !Me.d.get("soundOnFromAd")) return () => {};
      const ne = le.Howler;
      return null === (je = ne._autoResume) || void 0 === je || je.call(ne), oe(ae, Re, ee, Qe, Me.d.get("soundVolume"), (() => {
        var ee;
        null === (ee = ne._autoSuspend) || void 0 === ee || ee.call(ne)
      }))
    }
  },
  43165: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      closeClientGame: () => gQ,
      createDefaultClientPlugins: () => FQ
    });
    var le = je(450);

    function Me() {
      let ee;
      return {
        onCreate(Qe) {
          ee = Qe
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Qe, je, Me, ae, Re, ne) {
          var Ye, re;
          if ("Iron Chest" !== ee.getMetaInfo(Re).rootName) return;
          if (!ee.hasEffect(Qe, "Thief")) return;
          const oe = ee.getBlockData(je, Me, ae);
          return ee.getPlayerDbId(Qe) !== (null === oe || void 0 === oe || null === (Ye = oe.persisted) || void 0 === Ye || null === (re = Ye.shared) || void 0 === re ? void 0 : re.ownerDbId) ? (ee.sendMessage(Qe, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: le.K.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var ae = je(3600),
      Re = je(767);
    const ne = 8.4,
      Ye = 1e-4,
      re = .15,
      oe = .04,
      Ke = [.12, .04, .12],
      ie = 26,
      Ae = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Ye,
        maxLifeTime: Ye,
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
        blendMode: ae.e.Standard
      },
      we = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: ie,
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
        blendMode: ae.e.Standard
      },
      fe = [0, 0, 0],
      Ne = [0, 0, 0];

    function Pe(ee) {
      const Qe = new Map;
      let je = null;

      function le(ee) {
        var Qe, je;
        null === (Qe = ee.bubbles) || void 0 === Qe || Qe.stop(), null === (je = ee.fish) || void 0 === je || je.stop()
      }

      function Me(je) {
        if (!je.readDrawnPosition(ee, Ne)) {
          for (const ee of Qe.values()) {
            var le;
            null === (le = ee.bubbles) || void 0 === le || le.setEmitRate(0)
          }
          return
        }
        const Me = performance.now();
        for (const [ee, Re] of Qe) {
          var ae;
          if (null === (ae = Re.bubbles) || void 0 === ae || ae.setEmitRate(0), !je.readDrawnPosition(ee, fe)) continue;
          if (!((fe[0] - Ne[0]) ** 2 + (fe[1] - Ne[1]) ** 2 + (fe[2] - Ne[2]) ** 2 < 900)) continue;
          const Qe = Math.max(0, Re.biteAt - Me),
            le = Re.approachDurationMs > 0 ? Math.min(1, 1 - Qe / Re.approachDurationMs) : 1,
            Ye = (Re.approachDurationMs - Qe) / 1e3,
            Pe = Re.phase + .25 * Math.sin(1.7 * Ye + Re.phase),
            me = Math.min(Re.approachDurationMs / 3e3 * 2.8, ne) * (1 - le) * (1 + .15 * Math.sin(2.1 * Ye + Re.phase)),
            pe = Math.min(1, 4 * (1 - le)),
            ce = (.45 * Math.sin(4.1 * Ye + Re.phase) + .18 * Math.sin(9.7 * Ye + 2 * Re.phase)) * pe,
            ve = fe[0] + Math.cos(Pe) * me - Math.sin(Pe) * ce,
            Se = Math.ceil(Re.surfaceY),
            he = fe[2] + Math.sin(Pe) * me + Math.cos(Pe) * ce,
            {
              fishAt: Ge,
              bubblesAt: Fe
            } = Re;
          Ge[0] = Fe[0] = ve, Ge[1] = Se + re, Fe[1] = Se + oe, Ge[2] = Fe[2] = he, Re.fish ??= je.createParticles(Ae, {
            pos: Ge
          }), Re.fish.moveTo(Ge), Re.fish.emit(1), Re.bubbles ??= je.createParticles(we, {
            pos: Fe,
            half: Ke
          }), Re.bubbles.moveTo(Fe), Re.bubbles.setEmitRate(ie + 32 * (.5 + .5 * Math.sin(9 * Ye + Re.phase)) ** 4 + 13 * le)
        }
      }
      return {
        onCreate(ee) {
          je = ee
        },
        onAfterRender() {
          je && Me(je)
        },
        onClose() {
          for (const ee of Qe.values()) le(ee);
          Qe.clear(), je = null
        },
        onReceivedMessageFromServer(ee, je) {
          if (ee !== Re.C) return;
          const {
            hookId: Me,
            waiting: ae
          } = je;
          if (ae) Qe.has(Me) || Qe.set(Me, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + ae.remainingMs,
            approachDurationMs: ae.durationMs,
            surfaceY: ae.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ee = Qe.get(Me);
            ee && le(ee), Qe.delete(Me)
          }
        }
      }
    }
    var me = je(6899),
      pe = je(6892);

    function ce(ee) {
      let Qe, je = null,
        le = null;
      const Me = () => {
        var ee;
        null === (ee = le) || void 0 === ee || ee(), le = null
      };
      return {
        onCreate(le) {
          Qe = le, je = Qe.getClientOption(ee, "dialogue")
        },
        onAfterRender() {
          if (!Qe) return;
          const ae = Qe.getClientOption(ee, "dialogue");
          if (ae === je) return;
          if (je = ae, Me(), !ae || !1 === ae.animateIn) return;
          const {
            plan: Re,
            synth: ne
          } = (0, pe.c)(ae);
          ne && (le = (0, me.c)(ne, Re.blips))
        },
        onClose: Me
      }
    }
    var ve = je(42458);
    const Se = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      he = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Ge = [0, 1, 2, 0, 2, 3];

    function Fe(ee, Qe, je) {
      var le;
      let [Me, ae, Re] = Qe;
      if (ee.hasPackModel("Furnace")) return null;
      const ne = ((null !== (le = ee.getMetaInfo(je).rot) && void 0 !== le ? le : 1) - 1) * Math.PI / 2,
        Ye = Math.PI + ne,
        re = Math.cos(Ye),
        oe = Math.sin(Ye),
        Ke = [];
      for (const [we, fe] of Se) Ke.push(we * re, fe, -we * oe);
      const ie = {
          positions: Ke,
          indices: Ge,
          uvs: he
        },
        Ae = [Me + .5 + .51 * Math.sin(ne), ae + .375, Re + .5 + .51 * Math.cos(ne)];
      return ee.createGameMesh(ie, {
        kind: "furnaceFire"
      }, Ae)
    }

    function ge(ee) {
      return Math.floor(ee / 200) % 3
    }

    function te(ee, Qe, je) {
      ee.setGameMesh(Qe, {
        uvOffset: [0, je / 3]
      })
    }
    const Be = [.12, .025, .12],
      ze = [{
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
          blendMode: ae.e.Standard,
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
          blendMode: ae.e.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Le {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ee, Qe) {
        const je = ee.getBlockId(Qe[0], Qe[1], Qe[2]);
        if ("Furnace" !== ee.getMetaInfo(je).rootName) return;
        const le = performance.now();
        let Me = this.smokes.find((ee => ee.pos[0] === Qe[0] && ee.pos[1] === Qe[1] && ee.pos[2] === Qe[2] && ee.ER === je));
        if (Me || (Me = {
            pos: [Qe[0], Qe[1], Qe[2]],
            ER: je,
            endMs: le,
            lastBurstMs: -1 / 0,
            pending: new Array(ze.length).fill(0),
            fire: Fe(ee, Qe, je)
          }, this.smokes.push(Me), null !== Me.fire && (te(ee, Me.fire, ge(le)), this.shownFireFrame = -1)), Me.endMs = le + 6e3, this.smokes.length > 4) {
          const Qe = this.smokes.reduce(((ee, Qe) => Qe.endMs < ee.endMs ? Qe : ee));
          Te(ee, Qe), this.smokes.splice(this.smokes.indexOf(Qe), 1)
        }
        le - Me.lastBurstMs >= 300 && (Me.lastBurstMs = le, ze.forEach(((ee, Qe) => {
          Me.pending[Qe] += ee.style.count
        })))
      }
      onAfterRender(ee, Qe) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const je = performance.now();
        this.smokes = this.smokes.filter((Qe => {
          const [le, Me, ae] = Qe.pos, Re = je < Qe.endMs && ee.getBlockId(le, Me, ae) === Qe.ER;
          return Re || Te(ee, Qe), Re
        }));
        const le = ge(je);
        if (le !== this.shownFireFrame) {
          this.shownFireFrame = le;
          for (const Qe of this.smokes) null !== Qe.fire && te(ee, Qe.fire, le)
        }
        if (!ee.particlesEnabled()) {
          for (const ee of this.smokes) ee.pending.fill(0);
          return
        }
        const Me = Math.min(Qe, 250) / 1e3;
        for (const ae of this.smokes) {
          const [Qe, le, Re] = ae.pos;
          if (0 !== ee.getBlockId(Qe, le + 1, Re)) {
            ae.pending.fill(0);
            continue
          }
          const ne = (ae.endMs - je) / 6e3,
            Ye = this.centre;
          Ye[0] = Qe + .5, Ye[1] = le + 1.275, Ye[2] = Re + .5, ze.forEach(((Qe, je) => {
            ae.pending[je] += Qe.perSecond * ne * Me;
            const le = Math.floor(ae.pending[je]);
            le > 0 && this.emit(ee, je, Ye, le) && (ae.pending[je] -= le)
          }))
        }
      }
      dispose(ee) {
        for (const je of this.smokes) Te(ee, je);
        this.smokes = [];
        for (const je of null !== (Qe = this.puffers) && void 0 !== Qe ? Qe : []) {
          var Qe;
          je.dispose()
        }
        this.puffers = null
      }
      emit(ee, Qe, je, le) {
        return this.puffers ??= ze.map((ee => {
          let {
            style: Qe,
            perSecond: je
          } = ee;
          const le = (Qe.count / .3 + je) * Qe.life[1];
          return new ve.g(Qe, Math.ceil(4 * le), Be)
        })), this.puffers[Qe].emit(ee, je, this.renderFrame, le)
      }
    }

    function Te(ee, Qe) {
      null !== Qe.fire && (ee.disposeGameMesh(Qe.fire), Qe.fire = null)
    }

    function Ue() {
      let ee;
      const Qe = new Le;
      return {
        onCreate(Qe) {
          ee = Qe
        },
        onReceivedMessageFromServer(je, le) {
          je === Re.F && Qe.start(ee, le)
        },
        onAfterRender(je) {
          Qe.onAfterRender(ee, je)
        },
        onClose() {
          Qe.dispose(ee)
        }
      }
    }
    var qe = je(862),
      Je = je(41135),
      We = je(43174),
      Ce = je(43186);
    class ye {
      constructor(ee, Qe, je) {
        this.api = ee, this.wearer = Qe, this.name = je, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new We.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Ie(ee, {
          local: !1
        })
      }
      update(ee) {
        var Qe;
        const je = (0, Je.h)(this.name);
        if (!je) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === je.model && this.madeFrom.scale === je.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(je.model, je.scale), this.madeFrom = je, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!(ee.drawn && !ee.ownFirstPerson)) return this.trail.update(this.trailOf(je), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const le = this.motion.step({
          dt: ee.dt,
          feet: ee.feet,
          heading: ee.heading,
          headTopY: ee.headTopY + this.rise,
          tuning: je,
          timeS: ee.timeS
        });
        this.model.setPose(le.pos, le.yaw + Math.PI), this.model.setClip(null !== (Qe = le.clip) && void 0 !== Qe ? Qe : null);
        const Me = le.seated ? je : null;
        Me !== this.perchedWith && (this.perchedWith = Me, this.setPerch()), this.setShown(!0), this.raiseNametag(je.nametagRaise + this.rise), this.trail.update(this.trailOf(je), "flying" === le.mode && le.moving ? le.pos : null, le.yaw)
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
      trailOf(ee) {
        var Qe;
        return this.trailAllowed && null !== (Qe = ee.trail) && void 0 !== Qe ? Qe : null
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
        const Qe = this.perchedWith;
        var je;
        if (!Qe) return void(null === (je = this.model) || void 0 === je || je.setPerch(null));
        const [le, Me, ae] = Qe.perchOffset;
        null === (ee = this.model) || void 0 === ee || ee.setPerch({
          Ne: this.wearer,
          offset: [le, Me + this.rise, ae],
          yaw: Qe.yawOffset
        })
      }
      setShown(ee) {
        this.model && ee !== this.shown && (this.shown = ee, this.model.setVisible(ee))
      }
    }
    class Ie {
      constructor(ee, Qe) {
        this.api = ee, this.opts = Qe, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== Qe;
        if (ee !== this.madeFrom && this.stop(), !ee) return;
        const Me = le && null !== Qe;
        if (Qe) {
          const {
            centre: le
          } = this;
          if ((0, We.k)(le, Qe, ee.offset, Math.sin(je), Math.cos(je)), this.particles) this.particles.moveTo(le, this.half);
          else if (Me) {
            const Qe = (0, Ce.d)(ee);
            this.half = Qe.half, this.particles = this.api.createParticles({
              ...Qe.opts,
              isLocal: this.opts.local
            }, {
              pos: le,
              half: Qe.half
            }), this.madeFrom = ee, this.emitting = !0
          }
        }
        this.particles && Me !== this.emitting && (this.emitting = Me, this.particles.setEmitRate(Me ? ee.particles.emitRate : 0))
      }
      stop() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class He {
      constructor(ee, Qe) {
        this.name = Qe, this.particles = void 0, this.particles = new Ie(ee, {
          local: !0
        })
      }
      update(ee) {
        const Qe = (0, Je.g)(this.name),
          je = null !== Qe && (ee.ownFirstPerson ? Qe.ownInFirstPerson : ee.drawn);
        this.particles.update(Qe, ee.placed ? ee.feet : null, ee.heading, je)
      }
      stop() {
        this.particles.stop()
      }
    }
    const se = .25,
      be = 48,
      de = 4,
      ke = 24,
      Oe = 12,
      Xe = 12,
      xe = .6,
      Ee = 1 / qe.h.playerEyeToHeightRatio;

    function Ve(ee, Qe, je) {
      const le = ee.filter((ee => ee[Qe] <= be));
      return le.sort(((ee, je) => ee[Qe] - je[Qe])), new Set(le.slice(0, je).map((ee => ee.id)))
    }

    function ue() {
      let ee;
      const Qe = new Map;
      let je = 0,
        le = 0;
      const Me = [0, 0, 0],
        ae = {
          feet: Me,
          placed: !1,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Re(ee) {
        var Qe, je;
        null === (Qe = ee.pet) || void 0 === Qe || Qe.dispose(), null === (je = ee.aura) || void 0 === je || je.stop()
      }

      function ne(Qe, je) {
        var le, Re;
        const {
          id: ne
        } = Qe, Ye = ee.readDrawnPosition(ne, Me) ? ee.getDrawnHeading(ne) : null, re = null === Ye ? null : ee.getDrawnEyeHeight(ne);
        if (ae.placed = null !== Ye && null !== re, null === Ye || null === re) ae.drawn = !1, ae.ownFirstPerson = !1;
        else {
          const Qe = je.cameraPosition;
          ae.heading = Ye, ae.headTopY = Me[1] + re * Ee, ae.drawn = ee.isAlive(ne) && ee.isEntityDrawn(ne), ae.ownFirstPerson = ee.isLocalPlayer(ne) && ee.isAlive(ne) && Math.hypot(Qe[0] - Me[0], Qe[1] - Me[1] - re, Qe[2] - Me[2]) < xe
        }
        null === (le = Qe.pet) || void 0 === le || le.update(ae), null === (Re = Qe.aura) || void 0 === Re || Re.update(ae)
      }
      return {
        onCreate(Qe) {
          ee = Qe
        },
        onAfterRender(Ye, re) {
          const oe = Ye / 1e3;
          le += oe, je -= oe, je <= 0 && (je = se, function(je) {
            const le = [];
            for (const Re of ee.getPlayerIds()) {
              const ae = ee.getPlayerCosmetics(Re);
              if (!ae) continue;
              const ne = void 0 !== ae.pet && (0, Je.h)(ae.pet) ? ae.pet : null,
                Ye = void 0 !== ae.aura && (0, Je.g)(ae.aura) ? ae.aura : null;
              if (null === ne && null === Ye || !ee.readDrawnPosition(Re, Me)) continue;
              const re = Math.hypot(Me[0] - je[0], Me[1] - je[1], Me[2] - je[2]),
                oe = Qe.get(Re);
              le.push({
                id: Re,
                pet: ne,
                aura: Ye,
                rise: null === ne ? 0 : (0, We.f)(ae, (Qe => ee.isArmourPartWorn(Re, Qe))),
                petDist: null === ne ? 1 / 0 : re - (null !== oe && void 0 !== oe && oe.pet ? de : 0),
                auraDist: null === Ye ? 1 / 0 : re - (null !== oe && void 0 !== oe && oe.aura ? de : 0)
              })
            }
            const ae = Ve(le, "petDist", ke),
              ne = ee.particlesEnabled(),
              Ye = ne ? Ve(le, "auraDist", Oe) : new Set,
              re = ne ? Ve(le.filter((ee => {
                var Qe;
                return null !== ee.pet && ae.has(ee.id) && void 0 !== (null === (Qe = (0, Je.h)(ee.pet)) || void 0 === Qe ? void 0 : Qe.trail)
              })), "petDist", Xe) : new Set,
              oe = new Set;
            for (const {
                id: Me,
                pet: Re,
                aura: pe,
                rise: ce
              }
              of le) {
              var Ke, ie, Ae, we, fe;
              const je = null !== (Ke = Qe.get(Me)) && void 0 !== Ke ? Ke : {
                  id: Me,
                  pet: null,
                  aura: null
                },
                le = ae.has(Me) ? Re : null,
                ne = Ye.has(Me) ? pe : null;
              var Ne, Pe, me;
              (null === (ie = je.pet) || void 0 === ie ? void 0 : ie.name) !== le ? (null === (Ne = je.pet) || void 0 === Ne || Ne.dispose(), je.pet = null === le ? null : new ye(ee, Me, le)) : null === (Pe = je.pet) || void 0 === Pe || Pe.refreshNametag(), null === (Ae = je.pet) || void 0 === Ae || Ae.wearOver(ce), null === (we = je.pet) || void 0 === we || we.allowTrail(re.has(Me)), (null === (fe = je.aura) || void 0 === fe ? void 0 : fe.name) !== ne && (null === (me = je.aura) || void 0 === me || me.stop(), je.aura = null === ne ? null : new He(ee, ne)), (je.pet || je.aura) && (Qe.set(Me, je), oe.add(Me))
            }
            for (const [ee, Me] of Qe) oe.has(ee) || (Re(Me), Qe.delete(ee))
          }(re.cameraPosition)), ae.dt = oe, ae.timeS = le;
          for (const ee of Qe.values()) ne(ee, re)
        },
        onClose() {
          for (const ee of Qe.values()) Re(ee);
          Qe.clear()
        }
      }
    }
    var Ze = je(11044);
    const De = "skyblockLoot",
      eQ = "autoPickupClick";
    var QQ = je(2039);

    function jQ(ee, Qe) {
      return [{
        timeFraction: 0,
        minColor: [255 * ee[0], 255 * ee[1], 255 * ee[2], 1],
        maxColor: [255 * Qe[0], 255 * Qe[1], 255 * Qe[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const lQ = [0, 0, 0],
      MQ = {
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
        dir1: lQ,
        dir2: lQ,
        blendMode: ae.e.OneOne
      },
      aQ = {
        ...MQ,
        colorGradients: jQ([1, .88, .38], [1, .65, .15])
      },
      RQ = {
        ...MQ,
        colorGradients: jQ([.55, .95, 1], [.9, 1, 1])
      },
      nQ = [.5, .5, .5],
      YQ = {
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
        colorGradients: jQ([1, .12, .12], [1, .35, .2]),
        blendMode: ae.e.OneOne
      };
    class rQ {
      constructor() {
        this.drops = new Map
      }
      WK(ee, Qe) {
        if ("overflowFlash" === Qe.kind) {
          const [je, le, Me] = Qe.position, ae = ee.createParticles(YQ, {
            pos: [je, le, Me],
            half: nQ
          });
          return ae.emit(18), void ae.stop()
        }
        this.drops.has(Qe.itemId) || this.drops.set(Qe.itemId, {
          owner: Qe.owner,
          cosmetic: Qe.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      IK(ee) {
        if (0 === this.drops.size) return;
        const Qe = performance.now(),
          je = ee.getCameraPosition();
        let le = 0;
        for (const ae of this.drops.values()) null !== ae.particles && le++;
        for (const [ae, Re] of this.drops) {
          const ne = ee.getPositionView(ae);
          if (null === ne) {
            var Me;
            if (Re.seen || Qe - Re.markedAt > 5e3) null !== Re.particles && le--, null === (Me = Re.particles) || void 0 === Me || Me.stop(), this.drops.delete(ae);
            continue
          }
          Re.cosmetic || !ee.isLocalPlayer(Re.owner) || Re.pickupDelayCleared || (ee.clearPickupDelay(ae), Re.pickupDelayCleared = !0);
          const Ye = Re.lastPosition,
            re = Re.seen && (ne[0] - Ye[0]) ** 2 + (ne[1] - Ye[1]) ** 2 + (ne[2] - Ye[2]) ** 2 > 4e-4,
            oe = (ne[0] - je[0]) ** 2 + (ne[1] - je[1]) ** 2 + (ne[2] - je[2]) ** 2 < 2025;
          Re.seen = !0, Ye[0] = ne[0], Ye[1] = ne[1], Ye[2] = ne[2], re && (Re.lastMovingAt = Qe), null !== Re.particles && (!oe || Qe - Re.lastMovingAt > 500) && (Re.particles.stop(), Re.particles = null, le--), re && oe && null === Re.particles && le < 32 && (Re.particles = ee.createParticles(Re.cosmetic ? RQ : aQ, {
            pos: ne
          }), le++), null !== Re.particles && (Re.particles.moveTo(ne), Re.particles.setEmitRate(re ? 12 : 0)), !re && null === Re.particles && Qe - Math.max(Re.lastMovingAt, Re.markedAt) > 2e3 && this.drops.delete(ae)
        }
      }
      dispose() {
        for (const Qe of this.drops.values()) {
          var ee;
          null === (ee = Qe.particles) || void 0 === ee || ee.stop()
        }
        this.drops.clear()
      }
    }
    const oQ = new Set;

    function KQ() {
      let ee;
      const Qe = new rQ;
      return {
        onCreate(Qe) {
          ee = Qe
        },
        onReceivedMessageFromServer(je, le) {
          if (je === De) Qe.WK(ee, le);
          else if (je === eQ) {
            const ee = le,
              Qe = `${ee.id}|${ee.value}`;
            oQ.has(Qe) || (oQ.add(Qe), (0, QQ.h)({
              id: ee.id,
              value: ee.value
            }))
          }
        },
        IK() {
          Qe.IK(ee)
        },
        onClose() {
          Qe.dispose()
        }
      }
    }
    var iQ = je(42451),
      AQ = je(40704);
    const wQ = "worldBuilderSelection";
    var fQ = je(41918),
      NQ = je(42416);
    const PQ = .06,
      mQ = .02,
      pQ = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      cQ = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      vQ = (fQ.l + mQ) / fQ.l,
      SQ = (0, fQ.c)().map((ee => {
        let [Qe, je, le, Me, ae, Re] = ee;
        return [Qe * vQ, je * vQ, le * vQ, Me * vQ, ae * vQ, Re * vQ]
      })),
      hQ = [{
        rgb: [1, .45, .35],
        alpha: fQ.o
      }, {
        rgb: [.35, .65, 1],
        alpha: fQ.o
      }];

    function GQ() {
      let ee, Qe = [];
      const je = [null, null];

      function Me(Qe, le) {
        const Me = je[Qe];
        null !== Me ? ee.setGameMesh(Me, le ? {
          anchor: le,
          visible: !0
        } : {
          visible: !1
        }) : le && (je[Qe] = (0, NQ.m)(ee, SQ, hQ[Qe], le))
      }
      return {
        onCreate(Qe) {
          ee = Qe
        },
        onReceivedMessageFromServer(je, ae) {
          je === wQ && function(je) {
            let [ae, Re] = je;
            for (const le of Qe) ee.disposeGameMesh(le);
            if (Qe = [], ae && Re) {
              const {
                low: je,
                high: Me
              } = (0, le.ic)(ae, Re), ne = [Me[0] + 1, Me[1] + 1, Me[2] + 1], Ye = [(je[0] + ne[0]) / 2, (je[1] + ne[1]) / 2, (je[2] + ne[2]) / 2], re = [ne[0] - je[0] + 2 * mQ, ne[1] - je[1] + 2 * mQ, ne[2] - je[2] + 2 * mQ];
              Qe = [(0, NQ.j)(ee, [
                [Ye, re]
              ], cQ), (0, NQ.j)(ee, (0, NQ.p)(je, ne, PQ), pQ)]
            }
            Me(0, ae), Me(1, (0, AQ.d)(ae, Re) ? null : Re)
          }(ae)
        }
      }
    }

    function FQ(ee, Qe, je, le) {
      return {
        cosmeticCompanions: ue(),
        dialogue: ce(le.localPlayerId),
        fishing: Pe(le.localPlayerId),
        furnaceSmoke: Ue(),
        ironChest: Me(),
        lavaParticles: (0, iQ.d)(le.localPlayerId),
        localBlockBroken: (0, Ze.c)(),
        magnetLoot: KQ(),
        worldBuilderSelection: GQ()
      }
    }

    function gQ(ee, Qe) {
      for (const Me of [ee, ...null !== Qe && void 0 !== Qe ? Qe : []]) try {
        var je;
        null === Me || void 0 === Me || null === (je = Me.onClose) || void 0 === je || je.call(Me)
      } catch (le) {
        console.error("Error in client onClose callback", le)
      }
    }
  },
  42416: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      d: () => Re,
      e: () => ne,
      h: () => re,
      j: () => Ke,
      m: () => ie,
      p: () => oe
    });
    const le = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Me = [0, 1, 2, 0, 2, 3],
      ae = [4, 5];

    function Re(ee, Qe, je, le, Me) {
      for (let Re = 0; Re < 6; Re++) ae.includes(Re) === Me && Ae(ee, Qe, je, le, Re)
    }

    function ne(ee, Qe, je, le) {
      for (let Me = 0; Me < 6; Me++) Ae(ee, Qe, je, le, Me)
    }

    function Ye(ee, Qe, je, le, Me) {
      for (let ae = 0; ae < 3; ae++) {
        const [Re, Ye] = [(ae + 1) % 3, (ae + 2) % 3];
        for (const re of [-1, 1])
          for (const oe of [-1, 1]) {
            const Ke = [je[0], je[1], je[2]];
            Ke[Re] += re * le[Re] / 2, Ke[Ye] += oe * le[Ye] / 2;
            const ie = [Me, Me, Me];
            ie[ae] = le[ae] + Me, ne(ee, Qe, Ke, ie)
          }
      }
    }

    function re(ee, Qe, je, ae, Re) {
      for (let ne = 0; ne < 6; ne++)
        for (const Ye of [0, 1]) {
          const [re, oe, Ke] = [Ye + 2, Ye + 1, (Ye + 3) % 4], ie = ee.length / 3;
          for (const [Qe, Me] of [
              [Ye, oe],
              [re, oe],
              [re, Ke],
              [Ye, Ke]
            ])
            for (let Ye = 0; Ye < 3; Ye++) {
              const re = le[3 * (4 * ne + Qe) + Ye],
                oe = le[3 * (4 * ne + Me) + Ye];
              ee.push((re + (oe - re) * Re) * ae / 2 + je[Ye])
            }
          for (const ee of Me) Qe.push(ie + ee)
        }
    }

    function oe(ee, Qe, je) {
      const le = [Qe[0] - ee[0], Qe[1] - ee[1], Qe[2] - ee[2]],
        Me = [(ee[0] + Qe[0]) / 2, (ee[1] + Qe[1]) / 2, (ee[2] + Qe[2]) / 2],
        ae = [];
      for (let Re = 0; Re < 3; Re++) {
        const ne = (Re + 1) % 3,
          Ye = (Re + 2) % 3;
        for (const re of [ee[ne], Qe[ne]])
          for (const oe of [ee[Ye], Qe[Ye]]) {
            const ee = [0, 0, 0],
              Qe = [je, je, je];
            ee[Re] = Me[Re], Qe[Re] = le[Re] + je, ee[ne] = re, ee[Ye] = oe, ae.push([ee, Qe])
          }
      }
      return ae
    }

    function Ke(ee, Qe, je) {
      const le = Qe[0][0],
        Me = [],
        ae = [];
      for (const [Re, Ye] of Qe) ne(Me, ae, [Re[0] - le[0], Re[1] - le[1], Re[2] - le[2]], Ye);
      return ee.createGameMesh({
        positions: Me,
        indices: ae
      }, je, le)
    }

    function ie(ee, Qe, je, le) {
      const Me = [],
        ae = [];
      for (const [Re, Ye, re, oe, Ke, ie] of Qe) ne(Me, ae, [oe + .5, Ke + .5, ie + .5], [Re, Ye, re]);
      return ee.createGameMesh({
        positions: Me,
        indices: ae
      }, je, le)
    }

    function Ae(ee, Qe, je, ae, Re) {
      let [ne, Ye, re] = je, [oe, Ke, ie] = ae;
      const Ae = ee.length / 3;
      for (let Me = 4 * Re; Me < 4 * Re + 4; Me++) ee.push(le[3 * Me] * oe / 2 + ne, le[3 * Me + 1] * Ke / 2 + Ye, le[3 * Me + 2] * ie / 2 + re);
      for (const le of Me) Qe.push(Ae + le)
    }
  },
  42451: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => de
    });
    var le = je(909),
      Me = je(117),
      ae = je(3600),
      Re = je(41641),
      ne = je(42458),
      Ye = je(862),
      re = je(39981),
      oe = je(28);
    const Ke = [.5, .75],
      ie = [.9, 1.1],
      Ae = Ye.h.hP * Ye.h.playerEyeToHeightRatio;
    class we {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ne;
        this.localPlayerId = ee, this.ambientLoops = Qe, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          UQ: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var ee, Qe;
          null === (ee = this.loops[0]) || void 0 === ee || ee.setRelativeVolume(this.levels[0]), null === (Qe = this.loops[1]) || void 0 === Qe || Qe.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(ee, Qe, je) {
        pe(this.ear, ee[0], ee[1] + Ae, ee[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Qe, .001)), this.upStretch = Math.max(1, 9 / Math.max(je + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(ee, Qe, je, le) {
        if (!this.loopsOn) return;
        const Me = this.earSq(ee + .5, Qe + 1, je + .5);
        Me < this.nearestSq && (this.nearestSq = Me, pe(this.nearest, ee + .5, Qe + 1, je + .5), pe(this.nearestCell, ee, Qe, je), this.nearestId = le)
      }
      endSweep(ee, Qe, je) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && Pe(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Pe(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), me(this.secondCell, this.firstCell), this.secondId = this.firstId, me(this.second, this.placed[1])), this.place(ee, 0, this.nearest), me(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ee, Qe, je) ? this.place(ee, 1, this.second) : this.stopLoop(1))
      }
      pop(ee, Qe) {
        var je;
        if (Pe(Qe[0], Qe[1], Qe[2], this.ear) > 36) return;
        const le = (0, re.f)("lavaPop");
        le && (me(this.popAt, Qe), null === (je = ee.playSound(this.localPlayerId, le, ce(Ke), ce(ie), this.popSettings)) || void 0 === je || je.setPannerAttr(fe))
      }
      loopAt(ee) {
        return this.loops[ee] ? this.placed[ee] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (oe.i.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (oe.i.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(ee, Qe, je) {
        let {
          xs: le,
          ys: Me,
          zs: ae,
          blockIds: Re
        } = Qe, ne = -1, Ye = 81;
        for (let fe = 0; fe < je; fe++) {
          const ee = le[fe] + .5,
            Qe = Me[fe] + 1,
            je = ae[fe] + .5;
          if (Pe(ee, Qe, je, this.nearest) < 25) continue;
          const Re = this.earSq(ee, Qe, je);
          Re < Ye && (Ye = Re, ne = fe)
        }
        const [re, oe, Ke] = this.secondCell, [ie, Ae, we] = this.second;
        return !!(this.loops[1] && ee.getBlockId(re, oe, Ke) === this.secondId && 0 === ee.getBlockId(re, oe + 1, Ke) && Pe(ie, Ae, we, this.nearest) >= 25 && Math.sqrt(this.earSq(ie, Ae, we)) < Math.min(9, Math.sqrt(Ye) + 2)) || !(ne < 0) && (pe(this.secondCell, le[ne], Me[ne], ae[ne]), this.secondId = Re[ne], pe(this.second, le[ne] + .5, Me[ne] + 1, ae[ne] + .5), !0)
      }
      place(ee, Qe, je) {
        const le = Math.sqrt(this.earSq(je[0], je[1], je[2])),
          Me = Math.max(0, Math.min(1, (9 - le) / 5)),
          ae = Math.sqrt(Pe(je[0], je[1] + Ae, je[2], this.ear)),
          Re = .6 * Me * Math.min(1, 4 / ae);
        me(this.placed[Qe], je);
        const ne = this.loops[Qe];
        ne ? Math.abs(Re - this.levels[Qe]) > .002 && (this.levels[Qe] = Re, ne.setRelativeVolume(Re)) : (this.levels[Qe] = Re, this.loops[Qe] = ee.playSound(this.localPlayerId, "lavaNear", Re, 1, void 0, !0), this.volumeWatch ??= oe.i.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= oe.i.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(ee, Qe, je) {
        const le = Qe - this.ear[1];
        return (ee - this.ear[0]) ** 2 + (le * (le > 0 ? this.upStretch : this.downStretch)) ** 2 + (je - this.ear[2]) ** 2
      }
      stopLoop(ee) {
        var Qe;
        null === (Qe = this.loops[ee]) || void 0 === Qe || Qe.stop(), this.loops[ee] = null
      }
    }
    const fe = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Ne() {
      return !0
    }

    function Pe(ee, Qe, je, le) {
      return (ee - le[0]) ** 2 + (Qe - le[1]) ** 2 + (je - le[2]) ** 2
    }

    function me(ee, Qe) {
      ee[0] = Qe[0], ee[1] = Qe[1], ee[2] = Qe[2]
    }

    function pe(ee, Qe, je, le) {
      ee[0] = Qe, ee[1] = je, ee[2] = le
    }

    function ce(ee) {
      let [Qe, je] = ee;
      return Qe + Math.random() * (je - Qe)
    }
    const ve = 17,
      Se = Math.ceil(4.25),
      he = 64,
      Ge = 6 - .3 * Math.SQRT2,
      Fe = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: ae.e.Add,
        soft: !1
      },
      ge = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: ae.e.Add,
        soft: !1
      },
      te = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: [.35, .5],
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: ae.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Be = {
        ...te,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      ze = [.45, 0, .45],
      Le = [.04, 0, .04],
      Te = [.08, 0, .08],
      Ue = [.35, 0, .35];

    function qe(ee, Qe) {
      return Math.ceil((Qe * ee.life[1] + 1) * ee.count)
    }
    const Je = qe(Fe, 4),
      We = qe(ge, .5),
      Ce = qe(te, .5),
      ye = qe(Be, .6);

    function Ie(ee, Qe, je, le, Me, ae, Re) {
      ee.xs[Qe] = je, ee.ys[Qe] = le, ee.zs[Qe] = Me, ee.blockIds[Qe] = ae, ee.surfaceYs[Qe] = Re
    }

    function He() {
      return {
        xs: new Int32Array(he),
        ys: new Int32Array(he),
        zs: new Int32Array(he),
        blockIds: new Uint16Array(he),
        surfaceYs: new Float32Array(he)
      }
    }
    class se {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ee, this.sounds = Qe, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Re.s)(), this.embers = new ne.g(Fe, Je, ze), this.pops = new ne.g(ge, We, Le), this.popSmoke = new ne.g(te, Ce, Te), this.smoke = new ne.g(Be, ye, Ue), this.live = He(), this.count = 0, this.next = He(), this.seen = 0, this.nearLive = He(), this.nearCount = 0, this.nearNext = He(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Se * ve), this.heights = new Int32Array(Se * ve), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const je of (0, Re.l)("lava")) this.lava[je] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(ee, Qe) {
        this.frame++;
        const je = ee.particlesEnabled();
        if (je || this.sounds) {
          if (this.band < 4) this.sweepBand(ee);
          else {
            const Qe = performance.now();
            if (Qe - this.lastSweepMs >= 500) {
              const je = ee.getPositionView(this.localPlayerId);
              if (!je) return void this.reset();
              this.lastSweepMs = Qe, this.startSweep(je), this.sweepBand(ee)
            }
          }
          this.emit(ee, Math.min(Qe, 250) / 1e3, je)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var ee;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (ee = this.sounds) || void 0 === ee || ee.stop()
      }
      startSweep(ee) {
        var Qe;
        this.x0 = Math.floor(ee[0]) - 8, this.y0 = Math.floor(ee[1]) - 5, this.z0 = Math.floor(ee[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = ee[0], this.ear[1] = ee[1] + Ae, this.ear[2] = ee[2], this.feetY = ee[1], this.band = 0, null === (Qe = this.sounds) || void 0 === Qe || Qe.beginSweep(ee, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(ee) {
        const {
          ids: Qe,
          heights: je,
          next: le,
          nearNext: Me,
          ear: ae,
          x0: ne,
          y0: Ye
        } = this, re = this.z0 + this.band * Se, oe = Math.min(re + Se, this.z0 + ve), Ke = (oe - re) * ve;
        ee.readColumnTops(ne, re, ne + ve, oe, Ye, Ye + 5 + 3 + 1, this.lava, Qe, je);
        const ie = ee.drawsLoweredFluidTops();
        for (let fe = 0; fe < Ke; fe++) {
          var Ae;
          const Ye = Qe[fe];
          if (0 === Ye) continue;
          const oe = ne + fe % ve,
            Ke = je[fe],
            we = re + Math.floor(fe / ve);
          if (!ee.isBlockInLoadedChunk(oe, Ke + 1, we) || 0 !== ee.getBlockId(oe, Ke + 1, we)) continue;
          null === (Ae = this.sounds) || void 0 === Ae || Ae.offer(oe, Ke, we, Ye), this.seen++;
          const Ne = this.seen <= he ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Pe = Ke + 1 - (ie ? (this.fluidColumn[Ye] & Re.e) / 16 : 0);
          Ne < he && Ie(le, Ne, oe, Ke, we, Ye, Pe);
          const me = oe + .5 - ae[0],
            pe = we + .5 - ae[2],
            ce = Math.max(Math.abs(Pe - ae[1]), Math.abs(Pe - this.feetY));
          if (me * me + ce * ce + pe * pe <= Ge * Ge) {
            this.nearSeen++;
            const ee = this.nearSeen <= he ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ee < he && Ie(Me, ee, oe, Ke, we, Ye, Pe)
          }
        }
        var we;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, he), this.next = this.live, this.live = le, this.nearCount = Math.min(this.nearSeen, he), this.nearNext = this.nearLive, this.nearLive = Me, null === (we = this.sounds) || void 0 === we || we.endSweep(ee, le, this.count))
      }
      emit(ee, Qe, je) {
        const le = this.count;
        if (0 === le) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Me;
        (this.emberBudget = be(this.emberBudget, le, 3, 4, Qe), this.popBudget = be(this.popBudget, this.nearCount, 14, .5, Qe), this.smokeBudget = be(this.smokeBudget, le, 6, .6, Qe), je && this.emberBudget >= 1 && this.pickCell(ee, this.live, le, 0) && this.embers.emit(ee, this.centre, this.frame) && this.emberBudget--, je && this.smokeBudget >= 1 && this.pickCell(ee, this.live, le, 0) && this.smoke.emit(ee, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ee, this.nearLive, this.nearCount, .3) && (!je || this.pops.emit(ee, this.centre, this.frame))) && (je && this.popSmoke.emit(ee, this.centre, this.frame), null === (Me = this.sounds) || void 0 === Me || Me.pop(ee, this.centre), this.popBudget--)
      }
      pickCell(ee, Qe, je, le) {
        const Me = Math.floor(Math.random() * je),
          ae = Qe.xs[Me],
          Re = Qe.ys[Me],
          ne = Qe.zs[Me];
        if (ee.getBlockId(ae, Re, ne) !== Qe.blockIds[Me] || 0 !== ee.getBlockId(ae, Re + 1, ne)) return !1;
        const Ye = this.centre;
        return Ye[0] = ae + .5 + le * (2 * Math.random() - 1), Ye[1] = Qe.surfaceYs[Me], Ye[2] = ne + .5 + le * (2 * Math.random() - 1), !0
      }
    }

    function be(ee, Qe, je, le, Me) {
      return Math.min(ee + Math.min(Qe / je, le) * Me, 2)
    }

    function de(ee, Qe) {
      let je;
      const ae = new se(ee, new we(ee, Qe));
      return {
        onCreate(ee) {
          je = ee,
            function() {
              return "undefined" !== typeof window && (ee = (0, Me.isMobile)(), Qe = (0, le.b)(), ee && null !== Qe && ke.has(Qe));
              var ee, Qe
            }() && ae.drawNoParticles()
        },
        onAfterRender(ee) {
          ae.onAfterRender(je, ee)
        },
        onClose() {
          ae.dispose()
        }
      }
    }
    const ke = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  11044: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      d: () => Me
    });
    var le = je(28);
    const Me = "localBlockBroken";

    function ae() {
      return {
        onPlayerChangeBlock(ee, Qe, je, ae, Re, ne) {
          "Air" === ne && le.i.iK(Me)
        }
      }
    }
  },
  42458: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      g: () => ae
    });
    const le = 1 / .6,
      Me = {
        kind: "smokePuff"
      };
    class ae {
      constructor(ee, Qe, je) {
        this.style = ee, this.capacity = Qe, this.half = je, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ee, Qe, je) {
        var le;
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (je === this.lastFrame) return !1;
        if (this.lastFrame = je, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ae = null !== (le = this.particles) && void 0 !== le ? le : this.make(ee, Qe, je);
        return ae && (ae.moveTo(Qe, this.half), ae.emit(Me)), !0
      }
      make(ee, Qe, je) {
        if (je - this.failedFrame < this.retryFrames && je >= this.failedFrame) return null;
        const ae = ee.createParticles(function(ee, Qe) {
          var je;
          const [
            [ae, Re, ne],
            [Ye, re, oe]
          ] = ee.colours, [Ke, ie] = "number" === typeof ee.alpha ? [ee.alpha, ee.alpha] : ee.alpha;
          return {
            texture: null !== (je = ee.texture) && void 0 !== je ? je : ee.soft ? Me : "square_particle",
            capacity: Qe,
            minLifeTime: ee.life[0] / le,
            maxLifeTime: ee.life[1] / le,
            minEmitPower: ee.power[0] * le,
            maxEmitPower: ee.power[1] * le,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * le * le, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [ae, Re, ne, Ke],
              maxColor: [Ye, re, oe, ie]
            }, {
              timeFraction: 1,
              minColor: [ae, Re, ne, 0],
              maxColor: [Ye, re, oe, 0]
            }],
            blendMode: ee.blendMode
          }
        }(this.style, this.capacity), {
          pos: Qe,
          half: this.half
        });
        return ae.isLive() ? (this.retryFrames = 0, this.particles = ae, ae) : (ae.dispose(), this.failedFrame = je, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  40704: (ee, Qe, je) => {
    function le(ee, Qe) {
      return null === ee || null === Qe ? ee === Qe : ee[0] === Qe[0] && ee[1] === Qe[1] && ee[2] === Qe[2]
    }

    function Me(ee) {
      return [ee[0] + .5, ee[1] + .5, ee[2] + .5]
    }
    je.d(Qe, {
      b: () => Me,
      d: () => le
    })
  },
  41641: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ne,
      f: () => fe,
      j: () => pe,
      l: () => Ae,
      p: () => Ke,
      r: () => ne,
      s: () => Pe,
      w: () => Ye,
      y: () => ie
    });
    var le = je(11733),
      Me = je(11649);
    const ae = le.p.map((ee => {
        const Qe = (0, le.k)(ee.source, ee.reach).map((ee => Me.l[ee].id)),
          je = "water" === ee.family;
        return Object.freeze({
          name: ee.kind,
          family: ee.family,
          reach: ee.reach,
          stepTicks: je ? 5 : 10,
          slopeDistance: je ? 4 : 2,
          sourceId: Me.l[ee.source].id,
          fallingId: Me.l[(0, le.g)(ee.source)].id,
          flowingIds: Object.freeze(Qe),
          makesSources: je,
          stillId: Me.l[ee.still].id
        })
      })),
      Re = new Map;
    for (const ce of ae) Re.set(ce.sourceId, Object.freeze({
      kind: ce,
      state: "source",
      distance: 0
    })), Re.set(ce.fallingId, Object.freeze({
      kind: ce,
      state: "falling",
      distance: 0
    })), ce.flowingIds.forEach(((ee, Qe) => {
      Re.set(ee, Object.freeze({
        kind: ce,
        state: "flowing",
        distance: Qe + 1
      }))
    }));

    function ne(ee) {
      return ae.find((Qe => Qe.name === ee))
    }

    function Ye(ee) {
      return null === ee ? void 0 : Re.get(ee)
    }
    const re = new Uint8Array(65536);
    for (const [ce, ve] of Re) re[ce] = "source" === ve.state ? 1 : 2;
    const oe = new Map;
    for (const ce of ae) oe.set(ce.stillId, ce.family);

    function Ke(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = Ye(ee)) || void 0 === je ? void 0 : je.kind.family) && void 0 !== Qe ? Qe : ie(ee)
    }

    function ie(ee) {
      var Qe;
      return null === ee ? null : null !== (Qe = oe.get(ee)) && void 0 !== Qe ? Qe : null
    }
    Me.l.Obsidian.id, Me.l["Messy Stone"].id;

    function Ae(ee) {
      return ae.filter((Qe => Qe.family === ee)).flatMap((ee => [ee.stillId, ee.sourceId, ee.fallingId, ...ee.flowingIds]))
    }
    const we = 64,
      fe = 48,
      Ne = 15;

    function Pe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let ee = 0;
        for (const Qe of ae) ee = Math.max(ee, Qe.stillId, Qe.sourceId, Qe.fallingId, ...Qe.flowingIds);
        return ee
      }() + 1;
      const Qe = new Uint8Array(ee);
      for (const le of ae) {
        const Me = ("water" === le.family ? 1 : 2) << 4;
        for (const je of [le.stillId, le.sourceId]) je < ee && (Qe[je] = Me);
        for (const ae of [le.fallingId, ...le.flowingIds]) ae < ee && (Qe[ae] = Me | we | ("flowing" !== (je = Re.get(ae)).state ? 0 : 2 + Math.round(12 * je.distance / je.kind.reach)))
      }
      var je;
      return Qe
    }
    let me = null;

    function pe() {
      return me ??= Pe(), me
    }
  },
  6896: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      f: () => le,
      j: () => ae,
      k: () => Ye,
      n: () => Re
    });
    const le = ["sine", "triangle", "square", "sawtooth"],
      Me = 55,
      ae = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function Re(ee) {
      return "string" !== typeof ee ? ee : Object.hasOwn(ae, ee) ? ae[ee] : null
    }

    function ne(ee, Qe, je) {
      return Math.min(je, Math.max(Qe, ee))
    }

    function Ye(ee) {
      const Qe = ne(ee.durationMs, 10, 500),
        je = ne(ee.attackMs, 0, Qe),
        {
          intonation: Me
        } = ee;
      return {
        waveform: le.includes(ee.waveform) ? ee.waveform : "sine",
        pitchHz: ne(ee.pitchHz, 20, 4e3),
        glideSemitones: ne(ee.glideSemitones, -24, 24),
        durationMs: Qe,
        attackMs: je,
        releaseMs: ne(ee.releaseMs, 0, Qe - je),
        lowpassHz: null === ee.lowpassHz ? null : ne(ee.lowpassHz, 20, 2e4),
        volume: ne(ee.volume, 0, 2),
        intonation: {
          variationSemitones: ne(Me.variationSemitones, 0, 6),
          declineSemitones: ne(Me.declineSemitones, 0, 12),
          questionRiseSemitones: ne(Me.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: ne(Me.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: ne(ee.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);