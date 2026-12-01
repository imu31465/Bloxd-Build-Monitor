export const id = 35;
export const ids = [35];
export const modules = {
  41747: (ee, Me, Pe) => {
    function Be(ee) {
      return void 0 === ee ? void 0 : [ee[0], ee[1], ee[2]]
    }

    function fe(ee) {
      const Me = ee.particles;
      return {
        opts: {
          texture: Me.texture,
          TK: Me.TK,
          minLifeTime: Me.minLifeTime,
          maxLifeTime: Me.maxLifeTime,
          minSize: Me.minSize,
          maxSize: Me.maxSize,
          minEmitPower: Me.minEmitPower,
          maxEmitPower: Me.maxEmitPower,
          emitRate: Me.emitRate,
          gravity: Be(Me.gravity),
          dir1: Be(Me.dir1),
          dir2: Be(Me.dir2),
          colorGradients: Me.colorGradients,
          blendMode: Me.blendMode
        },
        half: [Me.width / 2, Me.height / 2, Me.depth / 2]
      }
    }
    Pe.d(Me, {
      d: () => fe
    })
  },
  41745: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Be
    });
    const Be = 130,
      fe = {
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
          hat_20_0: 131,
          hat_20_1: 131,
          hat_20_2: 131,
          hat_20_3: 131,
          hat_20_4: 131,
          hat_20_5: 131,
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
          hat_37: 151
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
          head_21_4: 131
        },
        back: {
          back_11: 135
        }
      }
  },
  41714: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => ge,
      j: () => Fe,
      k: () => Ne
    });
    var Be = Pe(228);
    const fe = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Ee = "PetRoot";
    let Ne = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Qe = fe;
    new Map, new Map;

    function Fe(ee) {
      var Me;
      return null !== (Me = (0, Be.c)(Ne, ee)) && void 0 !== Me ? Me : null
    }

    function ge(ee) {
      var Me;
      return null !== (Me = (0, Be.c)(Qe, ee)) && void 0 !== Me ? Me : null
    }
  },
  41743: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      e: () => ge,
      g: () => Fe,
      j: () => Ke
    });
    var Be = Pe(228),
      fe = Pe(3248),
      Ee = Pe(41745);
    const Ne = ["hat", "head"];
    class Qe {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.SO = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(ee) {
        var Me;
        const {
          feet: Pe,
          heading: Be,
          tuning: fe
        } = ee, Ee = Math.min(Math.max(ee.dt, 0), .1), {
          pose: Ne,
          SO: Qe,
          target: ge
        } = this;
        if (this.started && Ee > 0) {
          const ee = Math.hypot(Pe[0] - this.lastFeet[0], Pe[1] - this.lastFeet[1], Pe[2] - this.lastFeet[2]);
          this.speed += (ee / Ee - this.speed) * Math.min(Ee / .15, 1)
        }
        this.lastFeet[0] = Pe[0], this.lastFeet[1] = Pe[1], this.lastFeet[2] = Pe[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Ee;
        const Ue = this.stillS >= .6 ? "perched" : "flying";
        "flying" === Ue && "perched" === Ne.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Ee, Ne.mode = Ue;
        const ke = Math.sin(Be),
          ie = Math.cos(Be);
        "perched" === Ue ? (Ke(ge, Pe, fe.perchOffset, ke, ie), ge[1] += ee.headTopY - Pe[1]) : (Ke(ge, Pe, fe.followOffset, ke, ie), ge[1] += Fe(fe, ee.timeS));
        const {
          pos: de
        } = Ne, me = Math.hypot(ge[0] - de[0], ge[1] - de[1], ge[2] - de[2]);
        if (!this.started || me > 8 || "perched" === Ue && (this.perchLocked || me < .05)) this.perchLocked = this.started && "perched" === Ue, de[0] = ge[0], de[1] = ge[1], de[2] = ge[2], Qe[0] = Qe[1] = Qe[2] = 0;
        else {
          const ee = fe.followStiffness;
          for (let Me = 0; Me < 3; Me++) Qe[Me] += (ee * ee * (ge[Me] - de[Me]) - 2 * ee * Qe[Me]) * Ee, de[Me] += Qe[Me] * Ee
        }
        const Oe = Be + fe.yawOffset;
        var Re;
        return this.started ? Ne.yaw += ((Re = Oe - Ne.yaw) - 2 * Math.PI * Math.round(Re / (2 * Math.PI))) * Math.min(8 * Ee, 1) : Ne.yaw = Oe, this.started = !0, Ne.seated = "perched" === Ue && this.perchLocked, Ne.clip = null === (Me = fe.clips) || void 0 === Me ? void 0 : Me[this.qE(Ue)], Ne
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      qE(ee) {
        return "perched" === ee ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Fe(ee, Me) {
      return ee.bobAmplitude * Math.sin(2 * Math.PI * ee.bobHz * Me)
    }

    function ge(ee, Me) {
      let Pe = Ee.f;
      for (const Qe of Ne) {
        const Ne = ee[Qe];
        if (void 0 === Ne) continue;
        const Fe = (0, Be.c)(Ee.e[Qe], Ne);
        void 0 !== Fe && Fe > Pe && !Ue((0, Be.c)(fe.h[Qe], Ne), Me) && (Pe = Fe)
      }
      return (Pe - Ee.f) / 64
    }

    function Ue(ee, Me) {
      var Pe;
      const Be = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.attachments) && void 0 !== Pe ? Pe : [];
      return Be.length > 0 && Be.every((ee => {
        var Pe, Be;
        return null !== (Pe = null === (Be = ee.hideOnArmourPartsEquip) || void 0 === Be ? void 0 : Be.some(Me)) && void 0 !== Pe && Pe
      }))
    }

    function Ke(ee, Me, Pe, Be, fe) {
      const [Ee, Ne, Qe] = Pe;
      ee[0] = Me[0] + Ee * fe + Qe * Be, ee[1] = Me[1] + Ne, ee[2] = Me[2] - Ee * Be + Qe * fe
    }
  },
  6e3: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => le,
      e: () => Xe
    });
    var Be = Pe(6002),
      fe = Pe(340);
    const Ee = 120,
      Ne = 260,
      Qe = 1.15,
      Fe = 1.2,
      ge = 2,
      Ue = 1.08,
      Ke = .8,
      ke = .95,
      ie = 8,
      de = "[\"')\\]\u300d\u300f\uff09]*",
      me = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${de}$`),
      Oe = new RegExp(`[?\uff1f]${de}$`),
      Re = new RegExp(`[!\uff01]${de}$`),
      ue = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Ze = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Se = new RegExp(`[${Ze}]`),
      re = new RegExp(`[${Ze}]|[^${Ze}]+`, "g"),
      Ie = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function De(ee) {
      let Me = 2166136261;
      for (let Pe = 0; Pe < ee.length; Pe++) Me ^= ee.charCodeAt(Pe), Me = Math.imul(Me, 16777619);
      return (Me >>> 0) / 4294967295 * 2 - 1
    }

    function be(ee) {
      var Me;
      if (Se.test(ee)) return 1;
      const Pe = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Be = Pe.replace(/[^0-9]/g, "");
      if (Be.length > 0 && !/\p{L}/u.test(Pe)) return Math.min(Be.length, 4);
      const fe = null !== (Me = Pe.match(Ie)) && void 0 !== Me ? Me : [];
      if (0 === fe.length) {
        var Ee, Ne;
        const ee = null !== (Ee = null === (Ne = Pe.match(/\p{L}/gu)) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Ee ? Ee : 0;
        return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), ie)
      }
      const Qe = Pe.replace(/[^\p{L}]/gu, ""),
        Fe = fe.length > 1 && "e" === fe.at(-1) && Qe.endsWith("e") && !Qe.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
      return Math.min(fe.length - (Fe ? 1 : 0), ie)
    }

    function ve(ee) {
      return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ne(ee) {
      const Me = ee.replace(/[^\p{L}]/gu, "");
      return Me.length >= 2 && Me === Me.toUpperCase() && Me !== Me.toLowerCase()
    }

    function Ae(ee, Me) {
      var Pe;
      const ie = Me && (0, Be.l)(Me),
        de = null !== (Pe = null === ie || void 0 === ie ? void 0 : ie.syllableMs) && void 0 !== Pe ? Pe : Be.e,
        Ze = function(ee) {
          const Me = [];
          for (const Be of (0, fe.xc)(ee))
            if ("string" === typeof Be)
              for (const ee of Be.split(/(\s+)/)) {
                if ("" === ee) continue;
                if (/^\s+$/.test(ee)) {
                  Me.push({
                    kind: "space",
                    text: ee
                  });
                  continue
                }
                if (!Se.test(ee)) {
                  Me.push({
                    kind: "word",
                    text: ee,
                    delayMs: 0
                  });
                  continue
                }
                let Be = !0;
                for (const fe of null !== (Pe = ee.match(re)) && void 0 !== Pe ? Pe : []) {
                  var Pe;
                  const ee = Me.at(-1);
                  Be || "word" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || Se.test(fe) || /[\p{L}\p{N}]/u.test(fe) ? (Be || Me.push({
                    kind: "space",
                    text: "\u200b"
                  }), Me.push({
                    kind: "word",
                    text: fe,
                    delayMs: 0
                  }), Be = !1) : ee.text += fe
                }
              } else Me.push({
                kind: "icon",
                text: Be.icon,
                delayMs: 0
              });
          return Me
        }(ee),
        Ie = [];
      let Ae = [];
      for (const Be of Ze) "space" !== Be.kind && (Ae.push(Be), me.test(Be.text) && (Ie.push(Ae), Ae = []));
      Ie.push(Ae);
      const ae = [];
      let oe = 0;
      for (const Be of Ie) {
        var we, Je;
        const ee = null !== (we = null === (Je = Be.at(-1)) || void 0 === Je ? void 0 : Je.text) && void 0 !== we ? we : "",
          Me = Oe.test(ee),
          Pe = Re.test(ee),
          fe = Be.map((ee => "word" === ee.kind ? be(ee.text) : 1)),
          Ze = fe.findLastIndex((ee => ee > 0));
        for (const [Oe, Re] of Be.entries()) {
          const ee = "word" === Re.kind,
            Be = fe[Oe];
          Re.delayMs = oe;
          for (let fe = 0; ie && fe < Be; fe++) {
            const {
              intonation: Ee
            } = ie;
            let Ne = Ze > 0 ? -Ee.declineSemitones * (Oe / Ze) : 0;
            Ne += De(`${ve(Re.text)}|${fe}`) * Ee.variationSemitones;
            const me = Math.min(1, Ee.variationSemitones);
            let ue = ie.glideSemitones,
              Se = 1;
            Pe && (Ne += Ee.exclaimLiftSemitones, Se *= Qe), Me && Oe === Ze && (Ne += Ee.questionRiseSemitones * (Be > 1 ? .5 + .5 * fe / (Be - 1) : 1), fe === Be - 1 && (ue = Math.abs(ue) + Ee.questionRiseSemitones / 2)), ee && ne(Re.text) && (Ne += ge * me, Se *= Fe), Be > 1 && 0 === fe && (Ne += Ke * me, Se *= Ue), ae.push({
              atMs: oe + fe * de,
              semitones: Ne,
              glideSemitones: ue,
              durationMs: fe < Be - 1 ? Math.min(ie.durationMs, de * ke) : ie.durationMs,
              level: Se
            })
          }
          oe += Be * de + (me.test(Re.text) ? Ne : ue.test(Re.text) ? Ee : 0)
        }
      }
      return {
        pieces: Ze.map((ee => "space" === ee.kind ? ee : "icon" === ee.kind ? {
          kind: "icon",
          icon: ee.text,
          delayMs: ee.delayMs
        } : {
          kind: "word",
          text: ee.text,
          delayMs: ee.delayMs
        })),
        blips: ae
      }
    }
    var ae = Pe(1355),
      oe = Pe(1415),
      we = Pe(2273);

    function Je(ee) {
      if ("string" === typeof ee) return ee;
      const Me = oe.e.get().getCurrentLanguageCode();
      return (0, ae.q)(Me, ee.translationKey, (0, ae.m)(ee.params, we.c.shown))
    }

    function Xe(ee) {
      const Me = void 0 === ee.voice ? null : (0, Be.o)(ee.voice),
        Pe = Me && (0, Be.l)(Me);
      return {
        plan: Ae(Je(ee.line), Pe),
        synth: Pe
      }
    }

    function le(ee) {
      const Me = [];
      let Pe = [];
      for (const [fe, Ee] of ee.entries()) {
        var Be;
        "space" === Ee.kind && (" " !== Ee.text || "icon" !== (null === (Be = ee[fe + 1]) || void 0 === Be ? void 0 : Be.kind)) ? (Pe.length > 0 && Me.push(Pe), Me.push([Ee]), Pe = []) : Pe.push(Ee)
      }
      return Pe.length > 0 && Me.push(Pe), Me
    }
  },
  6008: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue,
      e: () => Ke
    });
    var Be = Pe(6016),
      fe = Pe(24);
    const Ee = .25,
      Ne = .85,
      Qe = .02,
      Fe = .01;

    function ge(ee, Me, Pe, Be, fe, Ee, Qe) {
      const {
        waveform: Fe,
        pitchHz: ge,
        attackMs: Ue,
        releaseMs: Ke,
        lowpassHz: ke
      } = Pe, ie = fe + Be.durationMs / 1e3, de = ge * 2 ** (Be.semitones / 12), me = ee.createOscillator();
      me.type = Fe, me.frequency.setValueAtTime(de, fe), me.frequency.exponentialRampToValueAtTime(de * 2 ** (Be.glideSemitones / 12), ie);
      const Oe = fe + Math.min(Ue, Be.durationMs) / 1e3,
        Re = ee.createGain();
      Re.gain.setValueAtTime(0, fe), Re.gain.linearRampToValueAtTime(Ee, Oe), Re.gain.linearRampToValueAtTime(Ee * Ne, Math.max(Oe, ie - Ke / 1e3)), Re.gain.linearRampToValueAtTime(0, ie);
      const ue = [me];
      if (null !== ke) {
        const Me = ee.createBiquadFilter();
        Me.type = "lowpass", Me.frequency.value = ke, ue.push(Me)
      }
      ue.push(Re, Me);
      for (let Ne = 1; Ne < ue.length; Ne++) ue[Ne - 1].connect(ue[Ne]);
      return me.onended = () => {
        for (const ee of ue.slice(0, -1)) ee.disconnect();
        Qe()
      }, me.start(fe), me.stop(ie), me
    }

    function Ue(ee, Me, Pe, Be, fe, Ne) {
      if (0 === Be.length) return Ne(), () => {};
      const Ue = Ee * Pe.volume * fe,
        Ke = ee.createGain();
      Ke.connect(Me);
      const ke = ee.currentTime + Qe,
        ie = new Set;
      for (const Ee of Be) {
        const Me = ge(ee, Ke, Pe, Ee, ke + Ee.atMs / 1e3, Ue * Ee.level, (() => {
          ie.delete(Me), 0 === ie.size && (Ke.disconnect(), Ne())
        }));
        ie.add(Me)
      }
      return () => {
        const Me = ee.currentTime;
        Ke.gain.setTargetAtTime(0, Me, Fe);
        for (const ee of ie) try {
          ee.stop(Me + 5 * Fe)
        } catch {}
      }
    }

    function Ke(ee, Me) {
      var Pe;
      const Ee = Be.Howler.ctx,
        Ne = Be.Howler.masterGain;
      if (!Ee || !Ne || !fe.d.get("soundOnFromAd")) return () => {};
      const Qe = Be.Howler;
      return null === (Pe = Qe._autoResume) || void 0 === Pe || Pe.call(Qe), Ue(Ee, Ne, ee, Me, fe.d.get("soundVolume"), (() => {
        var ee;
        null === (ee = Qe._autoSuspend) || void 0 === ee || ee.call(Qe)
      }))
    }
  },
  41731: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      closeClientGame: () => KM,
      createDefaultClientPlugins: () => UM
    });
    var Be = Pe(349);

    function fe() {
      let ee;
      return {
        onCreate(Me) {
          ee = Me
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Me, Pe, fe, Ee, Ne, Qe) {
          var Fe, ge;
          if ("Iron Chest" !== ee.getMetaInfo(Ne).rootName) return;
          if (!ee.hasEffect(Me, "Thief")) return;
          const Ue = ee.getBlockData(Pe, fe, Ee);
          return ee.getPlayerDbId(Me) !== (null === Ue || void 0 === Ue || null === (Fe = Ue.persisted) || void 0 === Fe || null === (ge = Fe.shared) || void 0 === ge ? void 0 : ge.ownerDbId) ? (ee.sendMessage(Me, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Be.D.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Ee = Pe(3133),
      Ne = Pe(1408);
    const Qe = 8.4,
      Fe = 1e-4,
      ge = .15,
      Ue = .04,
      Ke = [.12, .04, .12],
      ke = 26,
      ie = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        TK: 1,
        minLifeTime: Fe,
        maxLifeTime: Fe,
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
        blendMode: Ee.g.Standard
      },
      de = {
        texture: "bubble",
        mipmaps: !1,
        TK: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: ke,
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
        blendMode: Ee.g.Standard
      },
      me = [0, 0, 0],
      Oe = [0, 0, 0];

    function Re(ee) {
      const Me = new Map;
      let Pe = null;

      function Be(ee) {
        var Me, Pe;
        null === (Me = ee.bubbles) || void 0 === Me || Me.stop(), null === (Pe = ee.fish) || void 0 === Pe || Pe.stop()
      }

      function fe(Pe) {
        if (!Pe.readDrawnPosition(ee, Oe)) {
          for (const ee of Me.values()) {
            var Be;
            null === (Be = ee.bubbles) || void 0 === Be || Be.setEmitRate(0)
          }
          return
        }
        const fe = performance.now();
        for (const [ee, Ne] of Me) {
          var Ee;
          if (null === (Ee = Ne.bubbles) || void 0 === Ee || Ee.setEmitRate(0), !Pe.readDrawnPosition(ee, me)) continue;
          if (!((me[0] - Oe[0]) ** 2 + (me[1] - Oe[1]) ** 2 + (me[2] - Oe[2]) ** 2 < 900)) continue;
          const Me = Math.max(0, Ne.biteAt - fe),
            Be = Ne.approachDurationMs > 0 ? Math.min(1, 1 - Me / Ne.approachDurationMs) : 1,
            Fe = (Ne.approachDurationMs - Me) / 1e3,
            Re = Ne.phase + .25 * Math.sin(1.7 * Fe + Ne.phase),
            ue = Math.min(Ne.approachDurationMs / 3e3 * 2.8, Qe) * (1 - Be) * (1 + .15 * Math.sin(2.1 * Fe + Ne.phase)),
            Ze = Math.min(1, 4 * (1 - Be)),
            Se = (.45 * Math.sin(4.1 * Fe + Ne.phase) + .18 * Math.sin(9.7 * Fe + 2 * Ne.phase)) * Ze,
            re = me[0] + Math.cos(Re) * ue - Math.sin(Re) * Se,
            Ie = Math.ceil(Ne.surfaceY),
            De = me[2] + Math.sin(Re) * ue + Math.cos(Re) * Se,
            {
              fishAt: be,
              bubblesAt: ve
            } = Ne;
          be[0] = ve[0] = re, be[1] = Ie + ge, ve[1] = Ie + Ue, be[2] = ve[2] = De, Ne.fish ??= Pe.createParticles(ie, {
            pos: be
          }), Ne.fish.moveTo(be), Ne.fish.emit(1), Ne.bubbles ??= Pe.createParticles(de, {
            pos: ve,
            half: Ke
          }), Ne.bubbles.moveTo(ve), Ne.bubbles.setEmitRate(ke + 32 * (.5 + .5 * Math.sin(9 * Fe + Ne.phase)) ** 4 + 13 * Be)
        }
      }
      return {
        onCreate(ee) {
          Pe = ee
        },
        onAfterRender() {
          Pe && fe(Pe)
        },
        onClose() {
          for (const ee of Me.values()) Be(ee);
          Me.clear(), Pe = null
        },
        onReceivedMessageFromServer(ee, Pe) {
          if (ee !== Ne.y) return;
          const {
            hookId: fe,
            waiting: Ee
          } = Pe;
          if (Ee) Me.has(fe) || Me.set(fe, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Ee.remainingMs,
            approachDurationMs: Ee.durationMs,
            surfaceY: Ee.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ee = Me.get(fe);
            ee && Be(ee), Me.delete(fe)
          }
        }
      }
    }
    var ue = Pe(6008),
      Ze = Pe(6e3);

    function Se(ee) {
      let Me, Pe = null,
        Be = null;
      const fe = () => {
        var ee;
        null === (ee = Be) || void 0 === ee || ee(), Be = null
      };
      return {
        onCreate(Be) {
          Me = Be, Pe = Me.getClientOption(ee, "dialogue")
        },
        onAfterRender() {
          if (!Me) return;
          const Ee = Me.getClientOption(ee, "dialogue");
          if (Ee === Pe) return;
          if (Pe = Ee, fe(), !Ee || !1 === Ee.animateIn) return;
          const {
            plan: Ne,
            synth: Qe
          } = (0, Ze.e)(Ee);
          Qe && (Be = (0, ue.e)(Qe, Ne.blips))
        },
        onClose: fe
      }
    }
    var re = Pe(41740);
    const Ie = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      De = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      be = [0, 1, 2, 0, 2, 3];

    function ve(ee, Me, Pe) {
      var Be;
      let [fe, Ee, Ne] = Me;
      if (ee.hasPackModel("Furnace")) return null;
      const Qe = ((null !== (Be = ee.getMetaInfo(Pe).rot) && void 0 !== Be ? Be : 1) - 1) * Math.PI / 2,
        Fe = Math.PI + Qe,
        ge = Math.cos(Fe),
        Ue = Math.sin(Fe),
        Ke = [];
      for (const [de, me] of Ie) Ke.push(de * ge, me, -de * Ue);
      const ke = {
          positions: Ke,
          indices: be,
          uvs: De
        },
        ie = [fe + .5 + .51 * Math.sin(Qe), Ee + .375, Ne + .5 + .51 * Math.cos(Qe)];
      return ee.createGameMesh(ke, {
        kind: "furnaceFire"
      }, ie)
    }

    function ne(ee) {
      return Math.floor(ee / 200) % 3
    }

    function Ae(ee, Me, Pe) {
      ee.setGameMesh(Me, {
        uvOffset: [0, Pe / 3]
      })
    }
    const ae = [.12, .025, .12],
      oe = [{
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
          blendMode: Ee.g.Standard,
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
          blendMode: Ee.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class we {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ee, Me) {
        const Pe = ee.getBlockId(Me[0], Me[1], Me[2]);
        if ("Furnace" !== ee.getMetaInfo(Pe).rootName) return;
        const Be = performance.now();
        let fe = this.smokes.find((ee => ee.pos[0] === Me[0] && ee.pos[1] === Me[1] && ee.pos[2] === Me[2] && ee.bQ === Pe));
        if (fe || (fe = {
            pos: [Me[0], Me[1], Me[2]],
            bQ: Pe,
            endMs: Be,
            lastBurstMs: -1 / 0,
            pending: new Array(oe.length).fill(0),
            fire: ve(ee, Me, Pe)
          }, this.smokes.push(fe), null !== fe.fire && (Ae(ee, fe.fire, ne(Be)), this.shownFireFrame = -1)), fe.endMs = Be + 6e3, this.smokes.length > 4) {
          const Me = this.smokes.reduce(((ee, Me) => Me.endMs < ee.endMs ? Me : ee));
          Je(ee, Me), this.smokes.splice(this.smokes.indexOf(Me), 1)
        }
        Be - fe.lastBurstMs >= 300 && (fe.lastBurstMs = Be, oe.forEach(((ee, Me) => {
          fe.pending[Me] += ee.style.count
        })))
      }
      onAfterRender(ee, Me) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Pe = performance.now();
        this.smokes = this.smokes.filter((Me => {
          const [Be, fe, Ee] = Me.pos, Ne = Pe < Me.endMs && ee.getBlockId(Be, fe, Ee) === Me.bQ;
          return Ne || Je(ee, Me), Ne
        }));
        const Be = ne(Pe);
        if (Be !== this.shownFireFrame) {
          this.shownFireFrame = Be;
          for (const Me of this.smokes) null !== Me.fire && Ae(ee, Me.fire, Be)
        }
        if (!ee.particlesEnabled()) {
          for (const ee of this.smokes) ee.pending.fill(0);
          return
        }
        const fe = Math.min(Me, 250) / 1e3;
        for (const Ee of this.smokes) {
          const [Me, Be, Ne] = Ee.pos;
          if (0 !== ee.getBlockId(Me, Be + 1, Ne)) {
            Ee.pending.fill(0);
            continue
          }
          const Qe = (Ee.endMs - Pe) / 6e3,
            Fe = this.centre;
          Fe[0] = Me + .5, Fe[1] = Be + 1.275, Fe[2] = Ne + .5, oe.forEach(((Me, Pe) => {
            Ee.pending[Pe] += Me.perSecond * Qe * fe;
            const Be = Math.floor(Ee.pending[Pe]);
            Be > 0 && this.emit(ee, Pe, Fe, Be) && (Ee.pending[Pe] -= Be)
          }))
        }
      }
      dispose(ee) {
        for (const Pe of this.smokes) Je(ee, Pe);
        this.smokes = [];
        for (const Pe of null !== (Me = this.puffers) && void 0 !== Me ? Me : []) {
          var Me;
          Pe.dispose()
        }
        this.puffers = null
      }
      emit(ee, Me, Pe, Be) {
        return this.puffers ??= oe.map((ee => {
          let {
            style: Me,
            perSecond: Pe
          } = ee;
          const Be = (Me.count / .3 + Pe) * Me.life[1];
          return new re.i(Me, Math.ceil(4 * Be), ae)
        })), this.puffers[Me].emit(ee, Pe, this.renderFrame, Be)
      }
    }

    function Je(ee, Me) {
      null !== Me.fire && (ee.disposeGameMesh(Me.fire), Me.fire = null)
    }

    function Xe() {
      let ee;
      const Me = new we;
      return {
        onCreate(Me) {
          ee = Me
        },
        onReceivedMessageFromServer(Pe, Be) {
          Pe === Ne.A && Me.start(ee, Be)
        },
        onAfterRender(Pe) {
          Me.onAfterRender(ee, Pe)
        },
        onClose() {
          Me.dispose(ee)
        }
      }
    }
    var le = Pe(219),
      Ge = Pe(41714),
      Ve = Pe(41743),
      ye = Pe(41747);
    class Le {
      constructor(ee, Me, Pe) {
        this.api = ee, this.wearer = Me, this.name = Pe, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Ve.d, this.shown = !1, this.raised = 0, this.rise = 0
      }
      update(ee) {
        var Me;
        const Pe = (0, Ge.j)(this.name);
        if (!Pe) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Pe.model && this.madeFrom.scale === Pe.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Pe.model, Pe.scale), this.madeFrom = Pe, !this.model)) return void this.raiseNametag(0);
        if (!(ee.drawn && !ee.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Be = this.motion.step({
          dt: ee.dt,
          feet: ee.feet,
          heading: ee.heading,
          headTopY: ee.headTopY + this.rise,
          tuning: Pe,
          timeS: ee.timeS
        });
        this.model.setPose(Be.pos, Be.yaw + Math.PI), this.model.setClip(null !== (Me = Be.clip) && void 0 !== Me ? Me : null);
        const fe = Be.seated ? Pe : null;
        fe !== this.perchedWith && (this.perchedWith = fe, this.setPerch()), this.setShown(!0), this.raiseNametag(Pe.nametagRaise + this.rise)
      }
      wearOver(ee) {
        ee !== this.rise && (this.rise = ee, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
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
        const Me = this.perchedWith;
        var Pe;
        if (!Me) return void(null === (Pe = this.model) || void 0 === Pe || Pe.setPerch(null));
        const [Be, fe, Ee] = Me.perchOffset;
        null === (ee = this.model) || void 0 === ee || ee.setPerch({
          WE: this.wearer,
          offset: [Be, fe + this.rise, Ee],
          yaw: Me.yawOffset
        })
      }
      setShown(ee) {
        this.model && ee !== this.shown && (this.shown = ee, this.model.setVisible(ee))
      }
    }
    class Ce {
      constructor(ee, Me) {
        this.api = ee, this.name = Me, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(ee) {
        const Me = (0, Ge.h)(this.name);
        if (Me !== this.madeFrom && this.stop(), !Me) return;
        const Pe = ee.ownFirstPerson ? Me.ownInFirstPerson : ee.drawn;
        if (Pe) {
          const {
            centre: Pe
          } = this;
          if ((0, Ve.j)(Pe, ee.feet, Me.offset, Math.sin(ee.heading), Math.cos(ee.heading)), this.particles) this.particles.moveTo(Pe, this.half);
          else {
            const ee = (0, ye.d)(Me);
            this.half = ee.half, this.particles = this.api.createParticles(ee.opts, {
              pos: Pe,
              half: ee.half
            }), this.madeFrom = Me, this.emitting = !0
          }
        }
        this.particles && Pe !== this.emitting && (this.emitting = Pe, this.particles.setEmitRate(Pe ? Me.particles.emitRate : 0))
      }
      stop() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const We = .25,
      Ye = 48,
      Te = 4,
      xe = 24,
      He = 12,
      qe = .6,
      ze = 1 / le.e.playerEyeToHeightRatio;

    function pe(ee, Me, Pe) {
      const Be = ee.filter((ee => ee[Me] <= Ye));
      return Be.sort(((ee, Pe) => ee[Me] - Pe[Me])), new Set(Be.slice(0, Pe).map((ee => ee.id)))
    }

    function ce() {
      let ee;
      const Me = new Map;
      let Pe = 0,
        Be = 0;
      const fe = [0, 0, 0],
        Ee = {
          feet: fe,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Ne(ee) {
        var Me, Pe;
        null === (Me = ee.pet) || void 0 === Me || Me.dispose(), null === (Pe = ee.aura) || void 0 === Pe || Pe.stop()
      }

      function Qe(Me, Pe) {
        var Be, Ne;
        const {
          id: Qe
        } = Me, Fe = ee.readDrawnPosition(Qe, fe) ? ee.getDrawnHeading(Qe) : null, ge = null === Fe ? null : ee.getDrawnEyeHeight(Qe);
        if (null === Fe || null === ge) Ee.drawn = !1, Ee.ownFirstPerson = !1;
        else {
          const Me = Pe.cameraPosition;
          Ee.heading = Fe, Ee.headTopY = fe[1] + ge * ze, Ee.drawn = ee.isAlive(Qe) && ee.isEntityDrawn(Qe), Ee.ownFirstPerson = ee.isLocalPlayer(Qe) && ee.isAlive(Qe) && Math.hypot(Me[0] - fe[0], Me[1] - fe[1] - ge, Me[2] - fe[2]) < qe
        }
        null === (Be = Me.pet) || void 0 === Be || Be.update(Ee), null === (Ne = Me.aura) || void 0 === Ne || Ne.update(Ee)
      }
      return {
        onCreate(Me) {
          ee = Me
        },
        onAfterRender(Fe, ge) {
          const Ue = Fe / 1e3;
          Be += Ue, Pe -= Ue, Pe <= 0 && (Pe = We, function(Pe) {
            const Be = [];
            for (const Ne of ee.getPlayerIds()) {
              const Ee = ee.getPlayerCosmetics(Ne);
              if (!Ee) continue;
              const Qe = void 0 !== Ee.pet && (0, Ge.j)(Ee.pet) ? Ee.pet : null,
                Fe = void 0 !== Ee.aura && (0, Ge.h)(Ee.aura) ? Ee.aura : null;
              if (null === Qe && null === Fe || !ee.readDrawnPosition(Ne, fe)) continue;
              const ge = Math.hypot(fe[0] - Pe[0], fe[1] - Pe[1], fe[2] - Pe[2]),
                Ue = Me.get(Ne);
              Be.push({
                id: Ne,
                pet: Qe,
                aura: Fe,
                rise: null === Qe ? 0 : (0, Ve.e)(Ee, (Me => ee.isArmourPartWorn(Ne, Me))),
                petDist: null === Qe ? 1 / 0 : ge - (null !== Ue && void 0 !== Ue && Ue.pet ? Te : 0),
                auraDist: null === Fe ? 1 / 0 : ge - (null !== Ue && void 0 !== Ue && Ue.aura ? Te : 0)
              })
            }
            const Ee = pe(Be, "petDist", xe),
              Qe = ee.particlesEnabled() ? pe(Be, "auraDist", He) : new Set,
              Fe = new Set;
            for (const {
                id: fe,
                pet: Ne,
                aura: Oe,
                rise: Re
              }
              of Be) {
              var ge, Ue, Ke, ke;
              const Pe = null !== (ge = Me.get(fe)) && void 0 !== ge ? ge : {
                  id: fe,
                  pet: null,
                  aura: null
                },
                Be = Ee.has(fe) ? Ne : null,
                ue = Qe.has(fe) ? Oe : null;
              var ie, de, me;
              (null === (Ue = Pe.pet) || void 0 === Ue ? void 0 : Ue.name) !== Be ? (null === (ie = Pe.pet) || void 0 === ie || ie.dispose(), Pe.pet = null === Be ? null : new Le(ee, fe, Be)) : null === (de = Pe.pet) || void 0 === de || de.refreshNametag(), null === (Ke = Pe.pet) || void 0 === Ke || Ke.wearOver(Re), (null === (ke = Pe.aura) || void 0 === ke ? void 0 : ke.name) !== ue && (null === (me = Pe.aura) || void 0 === me || me.stop(), Pe.aura = null === ue ? null : new Ce(ee, ue)), (Pe.pet || Pe.aura) && (Me.set(fe, Pe), Fe.add(fe))
            }
            for (const [ee, fe] of Me) Fe.has(ee) || (Ne(fe), Me.delete(ee))
          }(ge.cameraPosition)), Ee.dt = Ue, Ee.timeS = Be;
          for (const ee of Me.values()) Qe(ee, ge)
        },
        onClose() {
          for (const ee of Me.values()) Ne(ee);
          Me.clear()
        }
      }
    }
    var je = Pe(10161);
    const se = "skyblockLoot",
      he = "autoPickupClick";
    var te = Pe(1933);

    function eM(ee, Me) {
      return [{
        timeFraction: 0,
        minColor: [255 * ee[0], 255 * ee[1], 255 * ee[2], 1],
        maxColor: [255 * Me[0], 255 * Me[1], 255 * Me[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const MM = [0, 0, 0],
      PM = {
        texture: "glint",
        mipmaps: !1,
        TK: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: MM,
        dir2: MM,
        blendMode: Ee.g.OneOne
      },
      BM = {
        ...PM,
        colorGradients: eM([1, .88, .38], [1, .65, .15])
      },
      fM = {
        ...PM,
        colorGradients: eM([.55, .95, 1], [.9, 1, 1])
      },
      EM = [.5, .5, .5],
      NM = {
        texture: "glint",
        mipmaps: !1,
        TK: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: eM([1, .12, .12], [1, .35, .2]),
        blendMode: Ee.g.OneOne
      };
    class QM {
      constructor() {
        this.drops = new Map
      }
      ZK(ee, Me) {
        if ("overflowFlash" === Me.kind) {
          const [Pe, Be, fe] = Me.position, Ee = ee.createParticles(NM, {
            pos: [Pe, Be, fe],
            half: EM
          });
          return Ee.emit(18), void Ee.stop()
        }
        this.drops.has(Me.itemId) || this.drops.set(Me.itemId, {
          owner: Me.owner,
          cosmetic: Me.cosmetic,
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
        const Me = performance.now(),
          Pe = ee.getCameraPosition();
        let Be = 0;
        for (const Ee of this.drops.values()) null !== Ee.particles && Be++;
        for (const [Ee, Ne] of this.drops) {
          const Qe = ee.getPositionView(Ee);
          if (null === Qe) {
            var fe;
            if (Ne.seen || Me - Ne.markedAt > 5e3) null !== Ne.particles && Be--, null === (fe = Ne.particles) || void 0 === fe || fe.stop(), this.drops.delete(Ee);
            continue
          }
          Ne.cosmetic || !ee.isLocalPlayer(Ne.owner) || Ne.pickupDelayCleared || (ee.clearPickupDelay(Ee), Ne.pickupDelayCleared = !0);
          const Fe = Ne.lastPosition,
            ge = Ne.seen && (Qe[0] - Fe[0]) ** 2 + (Qe[1] - Fe[1]) ** 2 + (Qe[2] - Fe[2]) ** 2 > 4e-4,
            Ue = (Qe[0] - Pe[0]) ** 2 + (Qe[1] - Pe[1]) ** 2 + (Qe[2] - Pe[2]) ** 2 < 2025;
          Ne.seen = !0, Fe[0] = Qe[0], Fe[1] = Qe[1], Fe[2] = Qe[2], ge && (Ne.lastMovingAt = Me), null !== Ne.particles && (!Ue || Me - Ne.lastMovingAt > 500) && (Ne.particles.stop(), Ne.particles = null, Be--), ge && Ue && null === Ne.particles && Be < 32 && (Ne.particles = ee.createParticles(Ne.cosmetic ? fM : BM, {
            pos: Qe
          }), Be++), null !== Ne.particles && (Ne.particles.moveTo(Qe), Ne.particles.setEmitRate(ge ? 12 : 0)), !ge && null === Ne.particles && Me - Math.max(Ne.lastMovingAt, Ne.markedAt) > 2e3 && this.drops.delete(Ee)
        }
      }
      dispose() {
        for (const Me of this.drops.values()) {
          var ee;
          null === (ee = Me.particles) || void 0 === ee || ee.stop()
        }
        this.drops.clear()
      }
    }
    const FM = new Set;

    function gM() {
      let ee;
      const Me = new QM;
      return {
        onCreate(Me) {
          ee = Me
        },
        onReceivedMessageFromServer(Pe, Be) {
          if (Pe === se) Me.ZK(ee, Be);
          else if (Pe === he) {
            const ee = Be,
              Me = `${ee.id}|${ee.value}`;
            FM.has(Me) || (FM.add(Me), (0, te.f)({
              id: ee.id,
              value: ee.value
            }))
          }
        },
        IK() {
          Me.IK(ee)
        },
        onClose() {
          Me.dispose()
        }
      }
    }

    function UM(ee, Me, Pe, Be) {
      return {
        cosmeticCompanions: ce(),
        dialogue: Se(Be.localPlayerId),
        fishing: Re(Be.localPlayerId),
        furnaceSmoke: Xe(),
        ironChest: fe(),
        localBlockBroken: (0, je.d)(),
        magnetLoot: gM()
      }
    }

    function KM(ee, Me) {
      for (const fe of [ee, ...null !== Me && void 0 !== Me ? Me : []]) try {
        var Pe;
        null === fe || void 0 === fe || null === (Pe = fe.onClose) || void 0 === Pe || Pe.call(fe)
      } catch (Be) {
        console.error("Error in client onClose callback", Be)
      }
    }
  },
  10161: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    var Be = Pe(26);
    const fe = "localBlockBroken";

    function Ee() {
      return {
        onPlayerChangeBlock(ee, Me, Pe, Ee, Ne, Qe) {
          "Air" === Qe && Be.i.cU(fe)
        }
      }
    }
  },
  41740: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => Ee
    });
    const Be = 1 / .6,
      fe = {
        kind: "smokePuff"
      };
    class Ee {
      constructor(ee, Me, Pe) {
        this.style = ee, this.TK = Me, this.half = Pe, this.particles = null, this.lastFrame = -1
      }
      emit(ee, Me, Pe) {
        let Ee = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return Pe !== this.lastFrame && (this.lastFrame = Pe, this.particles || (this.particles = ee.createParticles(function(ee, Me) {
          const [
            [Pe, Ee, Ne],
            [Qe, Fe, ge]
          ] = ee.colours;
          return {
            texture: ee.soft ? fe : "square_particle",
            TK: Me,
            minLifeTime: ee.life[0] / Be,
            maxLifeTime: ee.life[1] / Be,
            minEmitPower: ee.power[0] * Be,
            maxEmitPower: ee.power[1] * Be,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * Be * Be, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Pe, Ee, Ne, ee.alpha],
              maxColor: [Qe, Fe, ge, ee.alpha]
            }, {
              timeFraction: 1,
              minColor: [Pe, Ee, Ne, 0],
              maxColor: [Qe, Fe, ge, 0]
            }],
            blendMode: ee.blendMode
          }
        }(this.style, this.TK), {
          pos: Me,
          half: this.half
        })), this.particles.moveTo(Me, this.half), this.particles.emit(Ee), !0)
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null
      }
    }
  },
  6002: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      i: () => Be,
      k: () => Ee,
      l: () => Fe,
      o: () => Ne
    });
    const Be = ["sine", "triangle", "square", "sawtooth"],
      fe = 55,
      Ee = {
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

    function Ne(ee) {
      return "string" !== typeof ee ? ee : Object.hasOwn(Ee, ee) ? Ee[ee] : null
    }

    function Qe(ee, Me, Pe) {
      return Math.min(Pe, Math.max(Me, ee))
    }

    function Fe(ee) {
      const Me = Qe(ee.durationMs, 10, 500),
        Pe = Qe(ee.attackMs, 0, Me),
        {
          intonation: fe
        } = ee;
      return {
        waveform: Be.includes(ee.waveform) ? ee.waveform : "sine",
        pitchHz: Qe(ee.pitchHz, 20, 4e3),
        glideSemitones: Qe(ee.glideSemitones, -24, 24),
        durationMs: Me,
        attackMs: Pe,
        releaseMs: Qe(ee.releaseMs, 0, Me - Pe),
        lowpassHz: null === ee.lowpassHz ? null : Qe(ee.lowpassHz, 20, 2e4),
        volume: Qe(ee.volume, 0, 2),
        intonation: {
          variationSemitones: Qe(fe.variationSemitones, 0, 6),
          declineSemitones: Qe(fe.declineSemitones, 0, 12),
          questionRiseSemitones: Qe(fe.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Qe(fe.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Qe(ee.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);