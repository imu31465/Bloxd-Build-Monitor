export const id = 33;
export const ids = [33];
export const modules = {
  41257: (CC, DC, lC) => {
    function oC(CC) {
      return void 0 === CC ? void 0 : [CC[0], CC[1], CC[2]]
    }

    function aC(CC) {
      const DC = CC.particles;
      return {
        opts: {
          texture: DC.texture,
          mc: DC.mc,
          minLifeTime: DC.minLifeTime,
          maxLifeTime: DC.maxLifeTime,
          minSize: DC.minSize,
          maxSize: DC.maxSize,
          minEmitPower: DC.minEmitPower,
          maxEmitPower: DC.maxEmitPower,
          emitRate: DC.emitRate,
          gravity: oC(DC.gravity),
          dir1: oC(DC.dir1),
          dir2: oC(DC.dir2),
          colorGradients: DC.colorGradients,
          blendMode: DC.blendMode
        },
        half: [DC.width / 2, DC.height / 2, DC.depth / 2]
      }
    }
    lC.d(DC, {
      c: () => aC
    })
  },
  41239: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      e: () => vC,
      i: () => LC,
      l: () => AC
    });
    var oC = lC(235);
    const aC = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      PC = "PetRoot";
    let AC = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      KC = aC;
    new Map, new Map;

    function LC(CC) {
      var DC;
      return null !== (DC = (0, oC.d)(AC, CC)) && void 0 !== DC ? DC : null
    }

    function vC(CC) {
      var DC;
      return null !== (DC = (0, oC.d)(KC, CC)) && void 0 !== DC ? DC : null
    }
  },
  41262: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      h: () => aC,
      i: () => PC
    });
    class oC {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Zy = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(CC) {
        var DC;
        const {
          feet: lC,
          heading: oC,
          tuning: AC
        } = CC, KC = Math.min(Math.max(CC.dt, 0), .1), {
          pose: LC,
          Zy: vC,
          target: bC
        } = this;
        if (this.started && KC > 0) {
          const CC = Math.hypot(lC[0] - this.lastFeet[0], lC[1] - this.lastFeet[1], lC[2] - this.lastFeet[2]);
          this.speed += (CC / KC - this.speed) * Math.min(KC / .15, 1)
        }
        this.lastFeet[0] = lC[0], this.lastFeet[1] = lC[1], this.lastFeet[2] = lC[2], this.stillS = this.speed > .3 ? 0 : this.stillS + KC;
        const cC = this.stillS >= .6 ? "perched" : "flying";
        "flying" === cC && "perched" === LC.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += KC, LC.mode = cC;
        const hC = Math.sin(oC),
          kC = Math.cos(oC);
        "perched" === cC ? (PC(bC, lC, AC.perchOffset, hC, kC), bC[1] += CC.headTopY - lC[1]) : (PC(bC, lC, AC.followOffset, hC, kC), bC[1] += aC(AC, CC.timeS));
        const {
          pos: QC
        } = LC, rC = Math.hypot(bC[0] - QC[0], bC[1] - QC[1], bC[2] - QC[2]);
        if (!this.started || rC > 8 || "perched" === cC && (this.perchLocked || rC < .05)) this.perchLocked = this.started && "perched" === cC, QC[0] = bC[0], QC[1] = bC[1], QC[2] = bC[2], vC[0] = vC[1] = vC[2] = 0;
        else {
          const CC = AC.followStiffness;
          for (let DC = 0; DC < 3; DC++) vC[DC] += (CC * CC * (bC[DC] - QC[DC]) - 2 * CC * vC[DC]) * KC, QC[DC] += vC[DC] * KC
        }
        const yC = oC + AC.yawOffset;
        var iC;
        return this.started ? LC.yaw += ((iC = yC - LC.yaw) - 2 * Math.PI * Math.round(iC / (2 * Math.PI))) * Math.min(8 * KC, 1) : LC.yaw = yC, this.started = !0, LC.seated = "perched" === cC && this.perchLocked, LC.clip = null === (DC = AC.clips) || void 0 === DC ? void 0 : DC[this.yP(cC)], LC
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      yP(CC) {
        return "perched" === CC ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function aC(CC, DC) {
      return CC.bobAmplitude * Math.sin(2 * Math.PI * CC.bobHz * DC)
    }

    function PC(CC, DC, lC, oC, aC) {
      const [PC, AC, KC] = lC;
      CC[0] = DC[0] + PC * aC + KC * oC, CC[1] = DC[1] + AC, CC[2] = DC[2] - PC * oC + KC * aC
    }
  },
  5975: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => MC,
      g: () => dC
    });
    var oC = lC(5977),
      aC = lC(368);
    const PC = 120,
      AC = 260,
      KC = 1.15,
      LC = 1.2,
      vC = 2,
      bC = 1.08,
      cC = .8,
      hC = .95,
      kC = 8,
      QC = "[\"')\\]\u300d\u300f\uff09]*",
      rC = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${QC}$`),
      yC = new RegExp(`[?\uff1f]${QC}$`),
      iC = new RegExp(`[!\uff01]${QC}$`),
      XC = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      RC = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      EC = new RegExp(`[${RC}]`),
      xC = new RegExp(`[${RC}]|[^${RC}]+`, "g"),
      nC = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function wC(CC) {
      let DC = 2166136261;
      for (let lC = 0; lC < CC.length; lC++) DC ^= CC.charCodeAt(lC), DC = Math.imul(DC, 16777619);
      return (DC >>> 0) / 4294967295 * 2 - 1
    }

    function uC(CC) {
      var DC;
      if (EC.test(CC)) return 1;
      const lC = CC.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        oC = lC.replace(/[^0-9]/g, "");
      if (oC.length > 0 && !/\p{L}/u.test(lC)) return Math.min(oC.length, 4);
      const aC = null !== (DC = lC.match(nC)) && void 0 !== DC ? DC : [];
      if (0 === aC.length) {
        var PC, AC;
        const CC = null !== (PC = null === (AC = lC.match(/\p{L}/gu)) || void 0 === AC ? void 0 : AC.length) && void 0 !== PC ? PC : 0;
        return 0 === CC ? 0 : Math.min(Math.max(1, Math.round(CC / 2.5)), kC)
      }
      const KC = lC.replace(/[^\p{L}]/gu, ""),
        LC = aC.length > 1 && "e" === aC.at(-1) && KC.endsWith("e") && !KC.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(CC.replace(/[^\p{L}]/gu, ""));
      return Math.min(aC.length - (LC ? 1 : 0), kC)
    }

    function jC(CC) {
      return CC.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function SC(CC) {
      const DC = CC.replace(/[^\p{L}]/gu, "");
      return DC.length >= 2 && DC === DC.toUpperCase() && DC !== DC.toLowerCase()
    }

    function BC(CC, DC) {
      var lC;
      const kC = DC && (0, oC.h)(DC),
        QC = null !== (lC = null === kC || void 0 === kC ? void 0 : kC.syllableMs) && void 0 !== lC ? lC : oC.b,
        RC = function(CC) {
          const DC = [];
          for (const oC of (0, aC.fc)(CC))
            if ("string" === typeof oC)
              for (const CC of oC.split(/(\s+)/)) {
                if ("" === CC) continue;
                if (/^\s+$/.test(CC)) {
                  DC.push({
                    kind: "space",
                    text: CC
                  });
                  continue
                }
                if (!EC.test(CC)) {
                  DC.push({
                    kind: "word",
                    text: CC,
                    delayMs: 0
                  });
                  continue
                }
                let oC = !0;
                for (const aC of null !== (lC = CC.match(xC)) && void 0 !== lC ? lC : []) {
                  var lC;
                  const CC = DC.at(-1);
                  oC || "word" !== (null === CC || void 0 === CC ? void 0 : CC.kind) || EC.test(aC) || /[\p{L}\p{N}]/u.test(aC) ? (oC || DC.push({
                    kind: "space",
                    text: "\u200b"
                  }), DC.push({
                    kind: "word",
                    text: aC,
                    delayMs: 0
                  }), oC = !1) : CC.text += aC
                }
              } else DC.push({
                kind: "icon",
                text: oC.icon,
                delayMs: 0
              });
          return DC
        }(CC),
        nC = [];
      let BC = [];
      for (const oC of RC) "space" !== oC.kind && (BC.push(oC), rC.test(oC.text) && (nC.push(BC), BC = []));
      nC.push(BC);
      const sC = [];
      let ZC = 0;
      for (const oC of nC) {
        var UC, TC;
        const CC = null !== (UC = null === (TC = oC.at(-1)) || void 0 === TC ? void 0 : TC.text) && void 0 !== UC ? UC : "",
          DC = yC.test(CC),
          lC = iC.test(CC),
          aC = oC.map((CC => "word" === CC.kind ? uC(CC.text) : 1)),
          RC = aC.findLastIndex((CC => CC > 0));
        for (const [yC, iC] of oC.entries()) {
          const CC = "word" === iC.kind,
            oC = aC[yC];
          iC.delayMs = ZC;
          for (let aC = 0; kC && aC < oC; aC++) {
            const {
              intonation: PC
            } = kC;
            let AC = RC > 0 ? -PC.declineSemitones * (yC / RC) : 0;
            AC += wC(`${jC(iC.text)}|${aC}`) * PC.variationSemitones;
            const rC = Math.min(1, PC.variationSemitones);
            let XC = kC.glideSemitones,
              EC = 1;
            lC && (AC += PC.exclaimLiftSemitones, EC *= KC), DC && yC === RC && (AC += PC.questionRiseSemitones * (oC > 1 ? .5 + .5 * aC / (oC - 1) : 1), aC === oC - 1 && (XC = Math.abs(XC) + PC.questionRiseSemitones / 2)), CC && SC(iC.text) && (AC += vC * rC, EC *= LC), oC > 1 && 0 === aC && (AC += cC * rC, EC *= bC), sC.push({
              atMs: ZC + aC * QC,
              semitones: AC,
              glideSemitones: XC,
              durationMs: aC < oC - 1 ? Math.min(kC.durationMs, QC * hC) : kC.durationMs,
              level: EC
            })
          }
          ZC += oC * QC + (rC.test(iC.text) ? AC : XC.test(iC.text) ? PC : 0)
        }
      }
      return {
        pieces: RC.map((CC => "space" === CC.kind ? CC : "icon" === CC.kind ? {
          kind: "icon",
          icon: CC.text,
          delayMs: CC.delayMs
        } : {
          kind: "word",
          text: CC.text,
          delayMs: CC.delayMs
        })),
        blips: sC
      }
    }
    var sC = lC(1312),
      ZC = lC(1386),
      UC = lC(2220);

    function TC(CC) {
      if ("string" === typeof CC) return CC;
      const DC = ZC.e.get().getCurrentLanguageCode();
      return (0, sC.t)(DC, CC.translationKey, (0, sC.s)(CC.params, UC.e.shown))
    }

    function dC(CC) {
      const DC = void 0 === CC.voice ? null : (0, oC.l)(CC.voice),
        lC = DC && (0, oC.h)(DC);
      return {
        plan: BC(TC(CC.line), lC),
        synth: lC
      }
    }

    function MC(CC) {
      const DC = [];
      let lC = [];
      for (const [aC, PC] of CC.entries()) {
        var oC;
        "space" === PC.kind && (" " !== PC.text || "icon" !== (null === (oC = CC[aC + 1]) || void 0 === oC ? void 0 : oC.kind)) ? (lC.length > 0 && DC.push(lC), DC.push([PC]), lC = []) : lC.push(PC)
      }
      return lC.length > 0 && DC.push(lC), DC
    }
  },
  5982: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => bC,
      d: () => cC
    });
    var oC = lC(5990),
      aC = lC(22);
    const PC = .25,
      AC = .85,
      KC = .02,
      LC = .01;

    function vC(CC, DC, lC, oC, aC, PC, KC) {
      const {
        waveform: LC,
        pitchHz: vC,
        attackMs: bC,
        releaseMs: cC,
        lowpassHz: hC
      } = lC, kC = aC + oC.durationMs / 1e3, QC = vC * 2 ** (oC.semitones / 12), rC = CC.createOscillator();
      rC.type = LC, rC.frequency.setValueAtTime(QC, aC), rC.frequency.exponentialRampToValueAtTime(QC * 2 ** (oC.glideSemitones / 12), kC);
      const yC = aC + Math.min(bC, oC.durationMs) / 1e3,
        iC = CC.createGain();
      iC.gain.setValueAtTime(0, aC), iC.gain.linearRampToValueAtTime(PC, yC), iC.gain.linearRampToValueAtTime(PC * AC, Math.max(yC, kC - cC / 1e3)), iC.gain.linearRampToValueAtTime(0, kC);
      const XC = [rC];
      if (null !== hC) {
        const DC = CC.createBiquadFilter();
        DC.type = "lowpass", DC.frequency.value = hC, XC.push(DC)
      }
      XC.push(iC, DC);
      for (let AC = 1; AC < XC.length; AC++) XC[AC - 1].connect(XC[AC]);
      return rC.onended = () => {
        for (const CC of XC.slice(0, -1)) CC.disconnect();
        KC()
      }, rC.start(aC), rC.stop(kC), rC
    }

    function bC(CC, DC, lC, oC, aC, AC) {
      if (0 === oC.length) return AC(), () => {};
      const bC = PC * lC.volume * aC,
        cC = CC.createGain();
      cC.connect(DC);
      const hC = CC.currentTime + KC,
        kC = new Set;
      for (const PC of oC) {
        const DC = vC(CC, cC, lC, PC, hC + PC.atMs / 1e3, bC * PC.level, (() => {
          kC.delete(DC), 0 === kC.size && (cC.disconnect(), AC())
        }));
        kC.add(DC)
      }
      return () => {
        const DC = CC.currentTime;
        cC.gain.setTargetAtTime(0, DC, LC);
        for (const CC of kC) try {
          CC.stop(DC + 5 * LC)
        } catch {}
      }
    }

    function cC(CC, DC) {
      var lC;
      const PC = oC.Howler.ctx,
        AC = oC.Howler.masterGain;
      if (!PC || !AC || !aC.e.get("soundOnFromAd")) return () => {};
      const KC = oC.Howler;
      return null === (lC = KC._autoResume) || void 0 === lC || lC.call(KC), bC(PC, AC, CC, DC, aC.e.get("soundVolume"), (() => {
        var CC;
        null === (CC = KC._autoSuspend) || void 0 === CC || CC.call(KC)
      }))
    }
  },
  41251: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      closeClientGame: () => cD,
      createDefaultClientPlugins: () => bD
    });
    var oC = lC(382);

    function aC() {
      let CC;
      return {
        onCreate(DC) {
          CC = DC
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(DC, lC, aC, PC, AC, KC) {
          var LC, vC;
          if ("Iron Chest" !== CC.getMetaInfo(AC).rootName) return;
          if (!CC.hasEffect(DC, "Thief")) return;
          const bC = CC.getBlockData(lC, aC, PC);
          return CC.getPlayerDbId(DC) !== (null === bC || void 0 === bC || null === (LC = bC.persisted) || void 0 === LC || null === (vC = LC.shared) || void 0 === vC ? void 0 : vC.ownerDbId) ? (CC.sendMessage(DC, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: oC.I.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var PC = lC(3176),
      AC = lC(1370);
    const KC = 8.4,
      LC = 1e-4,
      vC = .15,
      bC = .04,
      cC = [.12, .04, .12],
      hC = 26,
      kC = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        mc: 1,
        minLifeTime: LC,
        maxLifeTime: LC,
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
        blendMode: PC.g.Standard
      },
      QC = {
        texture: "bubble",
        mipmaps: !1,
        mc: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: hC,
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
        blendMode: PC.g.Standard
      },
      rC = [0, 0, 0],
      yC = [0, 0, 0];

    function iC(CC) {
      const DC = new Map;
      let lC = null;

      function oC(CC) {
        var DC, lC;
        null === (DC = CC.bubbles) || void 0 === DC || DC.stop(), null === (lC = CC.fish) || void 0 === lC || lC.stop()
      }

      function aC(lC) {
        if (!lC.readDrawnPosition(CC, yC)) {
          for (const CC of DC.values()) {
            var oC;
            null === (oC = CC.bubbles) || void 0 === oC || oC.setEmitRate(0)
          }
          return
        }
        const aC = performance.now();
        for (const [CC, AC] of DC) {
          var PC;
          if (null === (PC = AC.bubbles) || void 0 === PC || PC.setEmitRate(0), !lC.readDrawnPosition(CC, rC)) continue;
          if (!((rC[0] - yC[0]) ** 2 + (rC[1] - yC[1]) ** 2 + (rC[2] - yC[2]) ** 2 < 900)) continue;
          const DC = Math.max(0, AC.biteAt - aC),
            oC = AC.approachDurationMs > 0 ? Math.min(1, 1 - DC / AC.approachDurationMs) : 1,
            LC = (AC.approachDurationMs - DC) / 1e3,
            iC = AC.phase + .25 * Math.sin(1.7 * LC + AC.phase),
            XC = Math.min(AC.approachDurationMs / 3e3 * 2.8, KC) * (1 - oC) * (1 + .15 * Math.sin(2.1 * LC + AC.phase)),
            RC = Math.min(1, 4 * (1 - oC)),
            EC = (.45 * Math.sin(4.1 * LC + AC.phase) + .18 * Math.sin(9.7 * LC + 2 * AC.phase)) * RC,
            xC = rC[0] + Math.cos(iC) * XC - Math.sin(iC) * EC,
            nC = Math.ceil(AC.surfaceY),
            wC = rC[2] + Math.sin(iC) * XC + Math.cos(iC) * EC,
            {
              fishAt: uC,
              bubblesAt: jC
            } = AC;
          uC[0] = jC[0] = xC, uC[1] = nC + vC, jC[1] = nC + bC, uC[2] = jC[2] = wC, AC.fish ??= lC.createParticles(kC, {
            pos: uC
          }), AC.fish.moveTo(uC), AC.fish.emit(1), AC.bubbles ??= lC.createParticles(QC, {
            pos: jC,
            half: cC
          }), AC.bubbles.moveTo(jC), AC.bubbles.setEmitRate(hC + 32 * (.5 + .5 * Math.sin(9 * LC + AC.phase)) ** 4 + 13 * oC)
        }
      }
      return {
        onCreate(CC) {
          lC = CC
        },
        onAfterRender() {
          lC && aC(lC)
        },
        onClose() {
          for (const CC of DC.values()) oC(CC);
          DC.clear(), lC = null
        },
        onReceivedMessageFromServer(CC, lC) {
          if (CC !== AC.B) return;
          const {
            hookId: aC,
            waiting: PC
          } = lC;
          if (PC) DC.has(aC) || DC.set(aC, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + PC.remainingMs,
            approachDurationMs: PC.durationMs,
            surfaceY: PC.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const CC = DC.get(aC);
            CC && oC(CC), DC.delete(aC)
          }
        }
      }
    }
    var XC = lC(5982),
      RC = lC(5975);

    function EC(CC) {
      let DC, lC = null,
        oC = null;
      const aC = () => {
        var CC;
        null === (CC = oC) || void 0 === CC || CC(), oC = null
      };
      return {
        onCreate(oC) {
          DC = oC, lC = DC.getClientOption(CC, "dialogue")
        },
        onAfterRender() {
          if (!DC) return;
          const PC = DC.getClientOption(CC, "dialogue");
          if (PC === lC) return;
          if (lC = PC, aC(), !PC || !1 === PC.animateIn) return;
          const {
            plan: AC,
            synth: KC
          } = (0, RC.g)(PC);
          KC && (oC = (0, XC.d)(KC, AC.blips))
        },
        onClose: aC
      }
    }
    var xC = lC(41255);
    const nC = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      wC = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      uC = [0, 1, 2, 0, 2, 3];

    function jC(CC, DC, lC) {
      var oC;
      let [aC, PC, AC] = DC;
      if (CC.hasPackModel("Furnace")) return null;
      const KC = ((null !== (oC = CC.getMetaInfo(lC).rot) && void 0 !== oC ? oC : 1) - 1) * Math.PI / 2,
        LC = Math.PI + KC,
        vC = Math.cos(LC),
        bC = Math.sin(LC),
        cC = [];
      for (const [QC, rC] of nC) cC.push(QC * vC, rC, -QC * bC);
      const hC = {
          positions: cC,
          indices: uC,
          uvs: wC
        },
        kC = [aC + .5 + .51 * Math.sin(KC), PC + .375, AC + .5 + .51 * Math.cos(KC)];
      return CC.createGameMesh(hC, {
        kind: "furnaceFire"
      }, kC)
    }

    function SC(CC) {
      return Math.floor(CC / 200) % 3
    }

    function BC(CC, DC, lC) {
      CC.setGameMesh(DC, {
        uvOffset: [0, lC / 3]
      })
    }
    const sC = [.12, .025, .12],
      ZC = [{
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
          blendMode: PC.g.Standard,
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
          blendMode: PC.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class UC {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(CC, DC) {
        const lC = CC.getBlockId(DC[0], DC[1], DC[2]);
        if ("Furnace" !== CC.getMetaInfo(lC).rootName) return;
        const oC = performance.now();
        let aC = this.smokes.find((CC => CC.pos[0] === DC[0] && CC.pos[1] === DC[1] && CC.pos[2] === DC[2] && CC.xK === lC));
        if (aC || (aC = {
            pos: [DC[0], DC[1], DC[2]],
            xK: lC,
            endMs: oC,
            lastBurstMs: -1 / 0,
            pending: new Array(ZC.length).fill(0),
            fire: jC(CC, DC, lC)
          }, this.smokes.push(aC), null !== aC.fire && (BC(CC, aC.fire, SC(oC)), this.shownFireFrame = -1)), aC.endMs = oC + 6e3, this.smokes.length > 4) {
          const DC = this.smokes.reduce(((CC, DC) => DC.endMs < CC.endMs ? DC : CC));
          TC(CC, DC), this.smokes.splice(this.smokes.indexOf(DC), 1)
        }
        oC - aC.lastBurstMs >= 300 && (aC.lastBurstMs = oC, ZC.forEach(((CC, DC) => {
          aC.pending[DC] += CC.style.count
        })))
      }
      onAfterRender(CC, DC) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const lC = performance.now();
        this.smokes = this.smokes.filter((DC => {
          const [oC, aC, PC] = DC.pos, AC = lC < DC.endMs && CC.getBlockId(oC, aC, PC) === DC.xK;
          return AC || TC(CC, DC), AC
        }));
        const oC = SC(lC);
        if (oC !== this.shownFireFrame) {
          this.shownFireFrame = oC;
          for (const DC of this.smokes) null !== DC.fire && BC(CC, DC.fire, oC)
        }
        if (!CC.particlesEnabled()) {
          for (const CC of this.smokes) CC.pending.fill(0);
          return
        }
        const aC = Math.min(DC, 250) / 1e3;
        for (const PC of this.smokes) {
          const [DC, oC, AC] = PC.pos;
          if (0 !== CC.getBlockId(DC, oC + 1, AC)) {
            PC.pending.fill(0);
            continue
          }
          const KC = (PC.endMs - lC) / 6e3,
            LC = this.centre;
          LC[0] = DC + .5, LC[1] = oC + 1.275, LC[2] = AC + .5, ZC.forEach(((DC, lC) => {
            PC.pending[lC] += DC.perSecond * KC * aC;
            const oC = Math.floor(PC.pending[lC]);
            oC > 0 && this.emit(CC, lC, LC, oC) && (PC.pending[lC] -= oC)
          }))
        }
      }
      dispose(CC) {
        for (const lC of this.smokes) TC(CC, lC);
        this.smokes = [];
        for (const lC of null !== (DC = this.puffers) && void 0 !== DC ? DC : []) {
          var DC;
          lC.dispose()
        }
        this.puffers = null
      }
      emit(CC, DC, lC, oC) {
        return this.puffers ??= ZC.map((CC => {
          let {
            style: DC,
            perSecond: lC
          } = CC;
          const oC = (DC.count / .3 + lC) * DC.life[1];
          return new xC.d(DC, Math.ceil(4 * oC), sC)
        })), this.puffers[DC].emit(CC, lC, this.renderFrame, oC)
      }
    }

    function TC(CC, DC) {
      null !== DC.fire && (CC.disposeGameMesh(DC.fire), DC.fire = null)
    }

    function dC() {
      let CC;
      const DC = new UC;
      return {
        onCreate(DC) {
          CC = DC
        },
        onReceivedMessageFromServer(lC, oC) {
          lC === AC.F && DC.start(CC, oC)
        },
        onAfterRender(lC) {
          DC.onAfterRender(CC, lC)
        },
        onClose() {
          DC.dispose(CC)
        }
      }
    }
    var MC = lC(226),
      IC = lC(41239),
      eC = lC(41257),
      qC = lC(41262);
    class tC {
      constructor(CC, DC, lC) {
        this.api = CC, this.wearer = DC, this.name = lC, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new qC.d, this.shown = !1, this.raised = 0
      }
      update(CC) {
        var DC;
        const lC = (0, IC.i)(this.name);
        if (!lC) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === lC.model && this.madeFrom.scale === lC.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(lC.model, lC.scale), this.madeFrom = lC, !this.model)) return void this.raiseNametag(0);
        if (!(CC.drawn && !CC.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const oC = this.motion.step({
          dt: CC.dt,
          feet: CC.feet,
          heading: CC.heading,
          headTopY: CC.headTopY,
          tuning: lC,
          timeS: CC.timeS
        });
        this.model.setPose(oC.pos, oC.yaw + Math.PI), this.model.setClip(null !== (DC = oC.clip) && void 0 !== DC ? DC : null);
        const aC = oC.seated ? lC : null;
        aC !== this.perchedWith && (this.perchedWith = aC, this.model.setPerch(aC && {
          hP: this.wearer,
          offset: aC.perchOffset,
          yaw: aC.yawOffset
        })), this.setShown(!0), this.raiseNametag(lC.nametagRaise)
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(CC) {
        CC !== this.raised && (this.raised = CC, this.api.setNametagOffset(this.wearer, CC))
      }
      freeModel() {
        var CC;
        null === (CC = this.model) || void 0 === CC || CC.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setShown(CC) {
        this.model && CC !== this.shown && (this.shown = CC, this.model.setVisible(CC))
      }
    }
    class FC {
      constructor(CC, DC) {
        this.api = CC, this.name = DC, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(CC) {
        const DC = (0, IC.e)(this.name);
        if (DC !== this.madeFrom && this.stop(), !DC) return;
        const lC = CC.ownFirstPerson ? DC.ownInFirstPerson : CC.drawn;
        if (lC) {
          const {
            centre: lC
          } = this;
          if ((0, qC.i)(lC, CC.feet, DC.offset, Math.sin(CC.heading), Math.cos(CC.heading)), this.particles) this.particles.moveTo(lC, this.half);
          else {
            const CC = (0, eC.c)(DC);
            this.half = CC.half, this.particles = this.api.createParticles(CC.opts, {
              pos: lC,
              half: CC.half
            }), this.madeFrom = DC, this.emitting = !0
          }
        }
        this.particles && lC !== this.emitting && (this.emitting = lC, this.particles.setEmitRate(lC ? DC.particles.emitRate : 0))
      }
      stop() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const JC = .25,
      OC = 48,
      VC = 4,
      HC = 24,
      WC = 12,
      mC = .6,
      fC = 1 / MC.c.playerEyeToHeightRatio;

    function GC(CC, DC, lC) {
      const oC = CC.filter((CC => CC[DC] <= OC));
      return oC.sort(((CC, lC) => CC[DC] - lC[DC])), new Set(oC.slice(0, lC).map((CC => CC.id)))
    }

    function gC() {
      let CC;
      const DC = new Map;
      let lC = 0,
        oC = 0;
      const aC = [0, 0, 0],
        PC = {
          feet: aC,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function AC(CC) {
        var DC, lC;
        null === (DC = CC.pet) || void 0 === DC || DC.dispose(), null === (lC = CC.aura) || void 0 === lC || lC.stop()
      }

      function KC(DC, lC) {
        var oC, AC;
        const {
          id: KC
        } = DC, LC = CC.readDrawnPosition(KC, aC) ? CC.getDrawnHeading(KC) : null, vC = null === LC ? null : CC.getDrawnEyeHeight(KC);
        if (null === LC || null === vC) PC.drawn = !1, PC.ownFirstPerson = !1;
        else {
          const DC = lC.cameraPosition;
          PC.heading = LC, PC.headTopY = aC[1] + vC * fC, PC.drawn = CC.isAlive(KC) && CC.isEntityDrawn(KC), PC.ownFirstPerson = CC.isLocalPlayer(KC) && CC.isAlive(KC) && Math.hypot(DC[0] - aC[0], DC[1] - aC[1] - vC, DC[2] - aC[2]) < mC
        }
        null === (oC = DC.pet) || void 0 === oC || oC.update(PC), null === (AC = DC.aura) || void 0 === AC || AC.update(PC)
      }
      return {
        onCreate(DC) {
          CC = DC
        },
        onAfterRender(LC, vC) {
          const bC = LC / 1e3;
          oC += bC, lC -= bC, lC <= 0 && (lC = JC, function(lC) {
            const oC = [];
            for (const AC of CC.getPlayerIds()) {
              const PC = CC.getPlayerCosmetics(AC),
                KC = void 0 !== (null === PC || void 0 === PC ? void 0 : PC.pet) && (0, IC.i)(PC.pet) ? PC.pet : null,
                LC = void 0 !== (null === PC || void 0 === PC ? void 0 : PC.aura) && (0, IC.e)(PC.aura) ? PC.aura : null;
              if (null === KC && null === LC || !CC.readDrawnPosition(AC, aC)) continue;
              const vC = Math.hypot(aC[0] - lC[0], aC[1] - lC[1], aC[2] - lC[2]),
                bC = DC.get(AC);
              oC.push({
                id: AC,
                pet: KC,
                aura: LC,
                petDist: null === KC ? 1 / 0 : vC - (null !== bC && void 0 !== bC && bC.pet ? VC : 0),
                auraDist: null === LC ? 1 / 0 : vC - (null !== bC && void 0 !== bC && bC.aura ? VC : 0)
              })
            }
            const PC = GC(oC, "petDist", HC),
              KC = CC.particlesEnabled() ? GC(oC, "auraDist", WC) : new Set,
              LC = new Set;
            for (const {
                id: aC,
                pet: AC,
                aura: rC
              }
              of oC) {
              var vC, bC, cC;
              const lC = null !== (vC = DC.get(aC)) && void 0 !== vC ? vC : {
                  id: aC,
                  pet: null,
                  aura: null
                },
                oC = PC.has(aC) ? AC : null,
                yC = KC.has(aC) ? rC : null;
              var hC, kC, QC;
              (null === (bC = lC.pet) || void 0 === bC ? void 0 : bC.name) !== oC ? (null === (hC = lC.pet) || void 0 === hC || hC.dispose(), lC.pet = null === oC ? null : new tC(CC, aC, oC)) : null === (kC = lC.pet) || void 0 === kC || kC.refreshNametag(), (null === (cC = lC.aura) || void 0 === cC ? void 0 : cC.name) !== yC && (null === (QC = lC.aura) || void 0 === QC || QC.stop(), lC.aura = null === yC ? null : new FC(CC, yC)), (lC.pet || lC.aura) && (DC.set(aC, lC), LC.add(aC))
            }
            for (const [CC, aC] of DC) LC.has(CC) || (AC(aC), DC.delete(CC))
          }(vC.cameraPosition)), PC.dt = bC, PC.timeS = oC;
          for (const CC of DC.values()) KC(CC, vC)
        },
        onClose() {
          for (const CC of DC.values()) AC(CC);
          DC.clear()
        }
      }
    }
    var zC = lC(10122);
    const YC = "skyblockLoot",
      NC = "autoPickupClick";
    var pC = lC(1917);

    function CD(CC, DC) {
      return [{
        timeFraction: 0,
        minColor: [255 * CC[0], 255 * CC[1], 255 * CC[2], 1],
        maxColor: [255 * DC[0], 255 * DC[1], 255 * DC[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const DD = [0, 0, 0],
      lD = {
        texture: "glint",
        mipmaps: !1,
        mc: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: DD,
        dir2: DD,
        blendMode: PC.g.OneOne
      },
      oD = {
        ...lD,
        colorGradients: CD([1, .88, .38], [1, .65, .15])
      },
      aD = {
        ...lD,
        colorGradients: CD([.55, .95, 1], [.9, 1, 1])
      },
      PD = [.5, .5, .5],
      AD = {
        texture: "glint",
        mipmaps: !1,
        mc: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: CD([1, .12, .12], [1, .35, .2]),
        blendMode: PC.g.OneOne
      };
    class KD {
      constructor() {
        this.drops = new Map
      }
      nc(CC, DC) {
        if ("overflowFlash" === DC.kind) {
          const [lC, oC, aC] = DC.position, PC = CC.createParticles(AD, {
            pos: [lC, oC, aC],
            half: PD
          });
          return PC.emit(18), void PC.stop()
        }
        this.drops.has(DC.itemId) || this.drops.set(DC.itemId, {
          owner: DC.owner,
          cosmetic: DC.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      jc(CC) {
        if (0 === this.drops.size) return;
        const DC = performance.now(),
          lC = CC.getCameraPosition();
        let oC = 0;
        for (const PC of this.drops.values()) null !== PC.particles && oC++;
        for (const [PC, AC] of this.drops) {
          const KC = CC.getPositionView(PC);
          if (null === KC) {
            var aC;
            if (AC.seen || DC - AC.markedAt > 5e3) null !== AC.particles && oC--, null === (aC = AC.particles) || void 0 === aC || aC.stop(), this.drops.delete(PC);
            continue
          }
          AC.cosmetic || !CC.isLocalPlayer(AC.owner) || AC.pickupDelayCleared || (CC.clearPickupDelay(PC), AC.pickupDelayCleared = !0);
          const LC = AC.lastPosition,
            vC = AC.seen && (KC[0] - LC[0]) ** 2 + (KC[1] - LC[1]) ** 2 + (KC[2] - LC[2]) ** 2 > 4e-4,
            bC = (KC[0] - lC[0]) ** 2 + (KC[1] - lC[1]) ** 2 + (KC[2] - lC[2]) ** 2 < 2025;
          AC.seen = !0, LC[0] = KC[0], LC[1] = KC[1], LC[2] = KC[2], vC && (AC.lastMovingAt = DC), null !== AC.particles && (!bC || DC - AC.lastMovingAt > 500) && (AC.particles.stop(), AC.particles = null, oC--), vC && bC && null === AC.particles && oC < 32 && (AC.particles = CC.createParticles(AC.cosmetic ? aD : oD, {
            pos: KC
          }), oC++), null !== AC.particles && (AC.particles.moveTo(KC), AC.particles.setEmitRate(vC ? 12 : 0)), !vC && null === AC.particles && DC - Math.max(AC.lastMovingAt, AC.markedAt) > 2e3 && this.drops.delete(PC)
        }
      }
      dispose() {
        for (const DC of this.drops.values()) {
          var CC;
          null === (CC = DC.particles) || void 0 === CC || CC.stop()
        }
        this.drops.clear()
      }
    }
    const LD = new Set;

    function vD() {
      let CC;
      const DC = new KD;
      return {
        onCreate(DC) {
          CC = DC
        },
        onReceivedMessageFromServer(lC, oC) {
          if (lC === YC) DC.nc(CC, oC);
          else if (lC === NC) {
            const CC = oC,
              DC = `${CC.id}|${CC.value}`;
            LD.has(DC) || (LD.add(DC), (0, pC.f)({
              id: CC.id,
              value: CC.value
            }))
          }
        },
        jc() {
          DC.jc(CC)
        },
        onClose() {
          DC.dispose()
        }
      }
    }

    function bD(CC, DC, lC, oC) {
      return {
        cosmeticCompanions: gC(),
        dialogue: EC(oC.localPlayerId),
        fishing: iC(oC.localPlayerId),
        furnaceSmoke: dC(),
        ironChest: aC(),
        localBlockBroken: (0, zC.c)(),
        magnetLoot: vD()
      }
    }

    function cD(CC, DC) {
      for (const aC of [CC, ...null !== DC && void 0 !== DC ? DC : []]) try {
        var lC;
        null === aC || void 0 === aC || null === (lC = aC.onClose) || void 0 === lC || lC.call(aC)
      } catch (oC) {
        console.error("Error in client onClose callback", oC)
      }
    }
  },
  10122: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      f: () => aC
    });
    var oC = lC(29);
    const aC = "localBlockBroken";

    function PC() {
      return {
        onPlayerChangeBlock(CC, DC, lC, PC, AC, KC) {
          "Air" === KC && oC.h.zb(aC)
        }
      }
    }
  },
  41255: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      d: () => PC
    });
    const oC = 1 / .6,
      aC = {
        kind: "smokePuff"
      };
    class PC {
      constructor(CC, DC, lC) {
        this.style = CC, this.mc = DC, this.half = lC, this.particles = null, this.lastFrame = -1
      }
      emit(CC, DC, lC) {
        let PC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return lC !== this.lastFrame && (this.lastFrame = lC, this.particles || (this.particles = CC.createParticles(function(CC, DC) {
          const [
            [lC, PC, AC],
            [KC, LC, vC]
          ] = CC.colours;
          return {
            texture: CC.soft ? aC : "square_particle",
            mc: DC,
            minLifeTime: CC.life[0] / oC,
            maxLifeTime: CC.life[1] / oC,
            minEmitPower: CC.power[0] * oC,
            maxEmitPower: CC.power[1] * oC,
            minSize: CC.size[0],
            maxSize: CC.size[1],
            emitRate: 0,
            gravity: [0, CC.lift * oC * oC, 0],
            dir1: [-CC.spread, 1, -CC.spread],
            dir2: [CC.spread, 1, CC.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [lC, PC, AC, CC.alpha],
              maxColor: [KC, LC, vC, CC.alpha]
            }, {
              timeFraction: 1,
              minColor: [lC, PC, AC, 0],
              maxColor: [KC, LC, vC, 0]
            }],
            blendMode: CC.blendMode
          }
        }(this.style, this.mc), {
          pos: DC,
          half: this.half
        })), this.particles.moveTo(DC, this.half), this.particles.emit(PC), !0)
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null
      }
    }
  },
  5977: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      d: () => oC,
      g: () => PC,
      h: () => LC,
      l: () => AC
    });
    const oC = ["sine", "triangle", "square", "sawtooth"],
      aC = 55,
      PC = {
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

    function AC(CC) {
      return "string" !== typeof CC ? CC : Object.hasOwn(PC, CC) ? PC[CC] : null
    }

    function KC(CC, DC, lC) {
      return Math.min(lC, Math.max(DC, CC))
    }

    function LC(CC) {
      const DC = KC(CC.durationMs, 10, 500),
        lC = KC(CC.attackMs, 0, DC),
        {
          intonation: aC
        } = CC;
      return {
        waveform: oC.includes(CC.waveform) ? CC.waveform : "sine",
        pitchHz: KC(CC.pitchHz, 20, 4e3),
        glideSemitones: KC(CC.glideSemitones, -24, 24),
        durationMs: DC,
        attackMs: lC,
        releaseMs: KC(CC.releaseMs, 0, DC - lC),
        lowpassHz: null === CC.lowpassHz ? null : KC(CC.lowpassHz, 20, 2e4),
        volume: KC(CC.volume, 0, 2),
        intonation: {
          variationSemitones: KC(aC.variationSemitones, 0, 6),
          declineSemitones: KC(aC.declineSemitones, 0, 12),
          questionRiseSemitones: KC(aC.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: KC(aC.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: KC(CC.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);