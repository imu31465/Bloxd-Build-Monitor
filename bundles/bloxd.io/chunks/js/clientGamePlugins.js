export const id = 33;
export const ids = [33];
export const modules = {
  40639: (tt, jt, bt) => {
    function dt(tt) {
      return void 0 === tt ? void 0 : [tt[0], tt[1], tt[2]]
    }

    function qt(tt) {
      const jt = tt.particles;
      return {
        opts: {
          texture: jt.texture,
          EJ: jt.EJ,
          minLifeTime: jt.minLifeTime,
          maxLifeTime: jt.maxLifeTime,
          minSize: jt.minSize,
          maxSize: jt.maxSize,
          minEmitPower: jt.minEmitPower,
          maxEmitPower: jt.maxEmitPower,
          emitRate: jt.emitRate,
          gravity: dt(jt.gravity),
          dir1: dt(jt.dir1),
          dir2: dt(jt.dir2),
          colorGradients: jt.colorGradients,
          blendMode: jt.blendMode
        },
        half: [jt.width / 2, jt.height / 2, jt.depth / 2]
      }
    }
    bt.d(jt, {
      e: () => qt
    })
  },
  40611: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => Ct,
      h: () => Qt,
      j: () => Wt
    });
    var dt = bt(193);
    const qt = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      Kt = "PetRoot";
    let Wt = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Dt = qt;
    new Map, new Map;

    function Qt(tt) {
      var jt;
      return null !== (jt = (0, dt.d)(Wt, tt)) && void 0 !== jt ? jt : null
    }

    function Ct(tt) {
      var jt;
      return null !== (jt = (0, dt.d)(Dt, tt)) && void 0 !== jt ? jt : null
    }
  },
  40645: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt,
      d: () => qt,
      e: () => Kt
    });
    class dt {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Vn = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(tt) {
        var jt;
        const {
          feet: bt,
          heading: dt,
          tuning: Wt
        } = tt, Dt = Math.min(Math.max(tt.dt, 0), .1), {
          pose: Qt,
          Vn: Ct,
          target: Jt
        } = this;
        if (this.started && Dt > 0) {
          const tt = Math.hypot(bt[0] - this.lastFeet[0], bt[1] - this.lastFeet[1], bt[2] - this.lastFeet[2]);
          this.speed += (tt / Dt - this.speed) * Math.min(Dt / .15, 1)
        }
        this.lastFeet[0] = bt[0], this.lastFeet[1] = bt[1], this.lastFeet[2] = bt[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Dt;
        const Vt = this.stillS >= .6 ? "perched" : "flying";
        "flying" === Vt && "perched" === Qt.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Dt, Qt.mode = Vt;
        const pt = Math.sin(dt),
          It = Math.cos(dt);
        "perched" === Vt ? (Kt(Jt, bt, Wt.perchOffset, pt, It), Jt[1] += tt.headTopY - bt[1]) : (Kt(Jt, bt, Wt.followOffset, pt, It), Jt[1] += qt(Wt, tt.timeS));
        const {
          pos: Tt
        } = Qt, nt = Math.hypot(Jt[0] - Tt[0], Jt[1] - Tt[1], Jt[2] - Tt[2]);
        if (!this.started || nt > 8 || "perched" === Vt && (this.perchLocked || nt < .05)) this.perchLocked = this.started && "perched" === Vt, Tt[0] = Jt[0], Tt[1] = Jt[1], Tt[2] = Jt[2], Ct[0] = Ct[1] = Ct[2] = 0;
        else {
          const tt = Wt.followStiffness;
          for (let jt = 0; jt < 3; jt++) Ct[jt] += (tt * tt * (Jt[jt] - Tt[jt]) - 2 * tt * Ct[jt]) * Dt, Tt[jt] += Ct[jt] * Dt
        }
        const ot = dt + Wt.yawOffset;
        var rt;
        return this.started ? Qt.yaw += ((rt = ot - Qt.yaw) - 2 * Math.PI * Math.round(rt / (2 * Math.PI))) * Math.min(8 * Dt, 1) : Qt.yaw = ot, this.started = !0, Qt.seated = "perched" === Vt && this.perchLocked, Qt.clip = null === (jt = Wt.clips) || void 0 === jt ? void 0 : jt[this.ob(Vt)], Qt
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      ob(tt) {
        return "perched" === tt ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function qt(tt, jt) {
      return tt.bobAmplitude * Math.sin(2 * Math.PI * tt.bobHz * jt)
    }

    function Kt(tt, jt, bt, dt, qt) {
      const [Kt, Wt, Dt] = bt;
      tt[0] = jt[0] + Kt * qt + Dt * dt, tt[1] = jt[1] + Wt, tt[2] = jt[2] - Kt * dt + Dt * qt
    }
  },
  5629: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => et,
      f: () => mt
    });
    var dt = bt(5634),
      qt = bt(331);
    const Kt = 120,
      Wt = 260,
      Dt = 1.15,
      Qt = 1.2,
      Ct = 2,
      Jt = 1.08,
      Vt = .8,
      pt = .95,
      It = 8,
      Tt = "[\"')\\]\u300d\u300f\uff09]*",
      nt = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Tt}$`),
      ot = new RegExp(`[?\uff1f]${Tt}$`),
      rt = new RegExp(`[!\uff01]${Tt}$`),
      it = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Rt = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      zt = new RegExp(`[${Rt}]`),
      lt = new RegExp(`[${Rt}]|[^${Rt}]+`, "g"),
      Bt = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Yt(tt) {
      let jt = 2166136261;
      for (let bt = 0; bt < tt.length; bt++) jt ^= tt.charCodeAt(bt), jt = Math.imul(jt, 16777619);
      return (jt >>> 0) / 4294967295 * 2 - 1
    }

    function Nt(tt) {
      var jt;
      if (zt.test(tt)) return 1;
      const bt = tt.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        dt = bt.replace(/[^0-9]/g, "");
      if (dt.length > 0 && !/\p{L}/u.test(bt)) return Math.min(dt.length, 4);
      const qt = null !== (jt = bt.match(Bt)) && void 0 !== jt ? jt : [];
      if (0 === qt.length) {
        var Kt, Wt;
        const tt = null !== (Kt = null === (Wt = bt.match(/\p{L}/gu)) || void 0 === Wt ? void 0 : Wt.length) && void 0 !== Kt ? Kt : 0;
        return 0 === tt ? 0 : Math.min(Math.max(1, Math.round(tt / 2.5)), It)
      }
      const Dt = bt.replace(/[^\p{L}]/gu, ""),
        Qt = qt.length > 1 && "e" === qt.at(-1) && Dt.endsWith("e") && !Dt.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(tt.replace(/[^\p{L}]/gu, ""));
      return Math.min(qt.length - (Qt ? 1 : 0), It)
    }

    function vt(tt) {
      return tt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Ot(tt) {
      const jt = tt.replace(/[^\p{L}]/gu, "");
      return jt.length >= 2 && jt === jt.toUpperCase() && jt !== jt.toLowerCase()
    }

    function St(tt, jt) {
      var bt;
      const It = jt && (0, dt.n)(jt),
        Tt = null !== (bt = null === It || void 0 === It ? void 0 : It.syllableMs) && void 0 !== bt ? bt : dt.d,
        Rt = function(tt) {
          const jt = [];
          for (const dt of (0, qt.kc)(tt))
            if ("string" === typeof dt)
              for (const tt of dt.split(/(\s+)/)) {
                if ("" === tt) continue;
                if (/^\s+$/.test(tt)) {
                  jt.push({
                    kind: "space",
                    text: tt
                  });
                  continue
                }
                if (!zt.test(tt)) {
                  jt.push({
                    kind: "word",
                    text: tt,
                    delayMs: 0
                  });
                  continue
                }
                let dt = !0;
                for (const qt of null !== (bt = tt.match(lt)) && void 0 !== bt ? bt : []) {
                  var bt;
                  const tt = jt.at(-1);
                  dt || "word" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || zt.test(qt) || /[\p{L}\p{N}]/u.test(qt) ? (dt || jt.push({
                    kind: "space",
                    text: "\u200b"
                  }), jt.push({
                    kind: "word",
                    text: qt,
                    delayMs: 0
                  }), dt = !1) : tt.text += qt
                }
              } else jt.push({
                kind: "icon",
                text: dt.icon,
                delayMs: 0
              });
          return jt
        }(tt),
        Bt = [];
      let St = [];
      for (const dt of Rt) "space" !== dt.kind && (St.push(dt), nt.test(dt.text) && (Bt.push(St), St = []));
      Bt.push(St);
      const Mt = [];
      let Ht = 0;
      for (const dt of Bt) {
        var ct, st;
        const tt = null !== (ct = null === (st = dt.at(-1)) || void 0 === st ? void 0 : st.text) && void 0 !== ct ? ct : "",
          jt = ot.test(tt),
          bt = rt.test(tt),
          qt = dt.map((tt => "word" === tt.kind ? Nt(tt.text) : 1)),
          Rt = qt.findLastIndex((tt => tt > 0));
        for (const [ot, rt] of dt.entries()) {
          const tt = "word" === rt.kind,
            dt = qt[ot];
          rt.delayMs = Ht;
          for (let qt = 0; It && qt < dt; qt++) {
            const {
              intonation: Kt
            } = It;
            let Wt = Rt > 0 ? -Kt.declineSemitones * (ot / Rt) : 0;
            Wt += Yt(`${vt(rt.text)}|${qt}`) * Kt.variationSemitones;
            const nt = Math.min(1, Kt.variationSemitones);
            let it = It.glideSemitones,
              zt = 1;
            bt && (Wt += Kt.exclaimLiftSemitones, zt *= Dt), jt && ot === Rt && (Wt += Kt.questionRiseSemitones * (dt > 1 ? .5 + .5 * qt / (dt - 1) : 1), qt === dt - 1 && (it = Math.abs(it) + Kt.questionRiseSemitones / 2)), tt && Ot(rt.text) && (Wt += Ct * nt, zt *= Qt), dt > 1 && 0 === qt && (Wt += Vt * nt, zt *= Jt), Mt.push({
              atMs: Ht + qt * Tt,
              semitones: Wt,
              glideSemitones: it,
              durationMs: qt < dt - 1 ? Math.min(It.durationMs, Tt * pt) : It.durationMs,
              level: zt
            })
          }
          Ht += dt * Tt + (nt.test(rt.text) ? Wt : it.test(rt.text) ? Kt : 0)
        }
      }
      return {
        pieces: Rt.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
          kind: "icon",
          icon: tt.text,
          delayMs: tt.delayMs
        } : {
          kind: "word",
          text: tt.text,
          delayMs: tt.delayMs
        })),
        blips: Mt
      }
    }
    var Mt = bt(1204),
      Ht = bt(1274),
      ct = bt(2065);

    function st(tt) {
      if ("string" === typeof tt) return tt;
      const jt = Ht.g.get().getCurrentLanguageCode();
      return (0, Mt.w)(jt, tt.translationKey, (0, Mt.u)(tt.params, ct.d.shown))
    }

    function mt(tt) {
      const jt = void 0 === tt.voice ? null : (0, dt.r)(tt.voice),
        bt = jt && (0, dt.n)(jt);
      return {
        plan: St(st(tt.line), bt),
        synth: bt
      }
    }

    function et(tt) {
      const jt = [];
      let bt = [];
      for (const [qt, Kt] of tt.entries()) {
        var dt;
        "space" === Kt.kind && (" " !== Kt.text || "icon" !== (null === (dt = tt[qt + 1]) || void 0 === dt ? void 0 : dt.kind)) ? (bt.length > 0 && jt.push(bt), jt.push([Kt]), bt = []) : bt.push(Kt)
      }
      return bt.length > 0 && jt.push(bt), jt
    }
  },
  5638: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Jt,
      f: () => Vt
    });
    var dt = bt(5645),
      qt = bt(16);
    const Kt = .25,
      Wt = .85,
      Dt = .02,
      Qt = .01;

    function Ct(tt, jt, bt, dt, qt, Kt, Dt) {
      const {
        waveform: Qt,
        pitchHz: Ct,
        attackMs: Jt,
        releaseMs: Vt,
        lowpassHz: pt
      } = bt, It = qt + dt.durationMs / 1e3, Tt = Ct * 2 ** (dt.semitones / 12), nt = tt.createOscillator();
      nt.type = Qt, nt.frequency.setValueAtTime(Tt, qt), nt.frequency.exponentialRampToValueAtTime(Tt * 2 ** (dt.glideSemitones / 12), It);
      const ot = qt + Math.min(Jt, dt.durationMs) / 1e3,
        rt = tt.createGain();
      rt.gain.setValueAtTime(0, qt), rt.gain.linearRampToValueAtTime(Kt, ot), rt.gain.linearRampToValueAtTime(Kt * Wt, Math.max(ot, It - Vt / 1e3)), rt.gain.linearRampToValueAtTime(0, It);
      const it = [nt];
      if (null !== pt) {
        const jt = tt.createBiquadFilter();
        jt.type = "lowpass", jt.frequency.value = pt, it.push(jt)
      }
      it.push(rt, jt);
      for (let Wt = 1; Wt < it.length; Wt++) it[Wt - 1].connect(it[Wt]);
      return nt.onended = () => {
        for (const tt of it.slice(0, -1)) tt.disconnect();
        Dt()
      }, nt.start(qt), nt.stop(It), nt
    }

    function Jt(tt, jt, bt, dt, qt, Wt) {
      if (0 === dt.length) return Wt(), () => {};
      const Jt = Kt * bt.volume * qt,
        Vt = tt.createGain();
      Vt.connect(jt);
      const pt = tt.currentTime + Dt,
        It = new Set;
      for (const Kt of dt) {
        const jt = Ct(tt, Vt, bt, Kt, pt + Kt.atMs / 1e3, Jt * Kt.level, (() => {
          It.delete(jt), 0 === It.size && (Vt.disconnect(), Wt())
        }));
        It.add(jt)
      }
      return () => {
        const jt = tt.currentTime;
        Vt.gain.setTargetAtTime(0, jt, Qt);
        for (const tt of It) try {
          tt.stop(jt + 5 * Qt)
        } catch {}
      }
    }

    function Vt(tt, jt) {
      var bt;
      const Kt = dt.Howler.ctx,
        Wt = dt.Howler.masterGain;
      if (!Kt || !Wt || !qt.e.get("soundOnFromAd")) return () => {};
      const Dt = dt.Howler;
      return null === (bt = Dt._autoResume) || void 0 === bt || bt.call(Dt), Jt(Kt, Wt, tt, jt, qt.e.get("soundVolume"), (() => {
        var tt;
        null === (tt = Dt._autoSuspend) || void 0 === tt || tt.call(Dt)
      }))
    }
  },
  40628: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      closeClientGame: () => Vj,
      createDefaultClientPlugins: () => Jj
    });
    var dt = bt(348);

    function qt() {
      let tt;
      return {
        onCreate(jt) {
          tt = jt
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(jt, bt, qt, Kt, Wt, Dt) {
          var Qt, Ct;
          if ("Iron Chest" !== tt.getMetaInfo(Wt).rootName) return;
          if (!tt.hasEffect(jt, "Thief")) return;
          const Jt = tt.getBlockData(bt, qt, Kt);
          return tt.getPlayerDbId(jt) !== (null === Jt || void 0 === Jt || null === (Qt = Jt.persisted) || void 0 === Qt || null === (Ct = Qt.shared) || void 0 === Ct ? void 0 : Ct.ownerDbId) ? (tt.sendMessage(jt, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: dt.M.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Kt = bt(2957),
      Wt = bt(1261);
    const Dt = 8.4,
      Qt = 1e-4,
      Ct = .15,
      Jt = .04,
      Vt = [.12, .04, .12],
      pt = 26,
      It = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        EJ: 1,
        minLifeTime: Qt,
        maxLifeTime: Qt,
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
        blendMode: Kt.f.Standard
      },
      Tt = {
        texture: "bubble",
        mipmaps: !1,
        EJ: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: pt,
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
        blendMode: Kt.f.Standard
      },
      nt = [0, 0, 0],
      ot = [0, 0, 0];

    function rt(tt) {
      const jt = new Map;
      let bt = null;

      function dt(tt) {
        var jt, bt;
        null === (jt = tt.bubbles) || void 0 === jt || jt.stop(), null === (bt = tt.fish) || void 0 === bt || bt.stop()
      }

      function qt(bt) {
        if (!bt.readDrawnPosition(tt, ot)) {
          for (const tt of jt.values()) {
            var dt;
            null === (dt = tt.bubbles) || void 0 === dt || dt.setEmitRate(0)
          }
          return
        }
        const qt = performance.now();
        for (const [tt, Wt] of jt) {
          var Kt;
          if (null === (Kt = Wt.bubbles) || void 0 === Kt || Kt.setEmitRate(0), !bt.readDrawnPosition(tt, nt)) continue;
          if (!((nt[0] - ot[0]) ** 2 + (nt[1] - ot[1]) ** 2 + (nt[2] - ot[2]) ** 2 < 900)) continue;
          const jt = Math.max(0, Wt.biteAt - qt),
            dt = Wt.approachDurationMs > 0 ? Math.min(1, 1 - jt / Wt.approachDurationMs) : 1,
            Qt = (Wt.approachDurationMs - jt) / 1e3,
            rt = Wt.phase + .25 * Math.sin(1.7 * Qt + Wt.phase),
            it = Math.min(Wt.approachDurationMs / 3e3 * 2.8, Dt) * (1 - dt) * (1 + .15 * Math.sin(2.1 * Qt + Wt.phase)),
            Rt = Math.min(1, 4 * (1 - dt)),
            zt = (.45 * Math.sin(4.1 * Qt + Wt.phase) + .18 * Math.sin(9.7 * Qt + 2 * Wt.phase)) * Rt,
            lt = nt[0] + Math.cos(rt) * it - Math.sin(rt) * zt,
            Bt = Math.ceil(Wt.surfaceY),
            Yt = nt[2] + Math.sin(rt) * it + Math.cos(rt) * zt,
            {
              fishAt: Nt,
              bubblesAt: vt
            } = Wt;
          Nt[0] = vt[0] = lt, Nt[1] = Bt + Ct, vt[1] = Bt + Jt, Nt[2] = vt[2] = Yt, Wt.fish ??= bt.createParticles(It, {
            pos: Nt
          }), Wt.fish.moveTo(Nt), Wt.fish.emit(1), Wt.bubbles ??= bt.createParticles(Tt, {
            pos: vt,
            half: Vt
          }), Wt.bubbles.moveTo(vt), Wt.bubbles.setEmitRate(pt + 32 * (.5 + .5 * Math.sin(9 * Qt + Wt.phase)) ** 4 + 13 * dt)
        }
      }
      return {
        onCreate(tt) {
          bt = tt
        },
        onAfterRender() {
          bt && qt(bt)
        },
        onClose() {
          for (const tt of jt.values()) dt(tt);
          jt.clear(), bt = null
        },
        onReceivedMessageFromServer(tt, bt) {
          if (tt !== Wt.z) return;
          const {
            hookId: qt,
            waiting: Kt
          } = bt;
          if (Kt) jt.has(qt) || jt.set(qt, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Kt.remainingMs,
            approachDurationMs: Kt.durationMs,
            surfaceY: Kt.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const tt = jt.get(qt);
            tt && dt(tt), jt.delete(qt)
          }
        }
      }
    }
    var it = bt(5638),
      Rt = bt(5629);

    function zt(tt) {
      let jt, bt = null,
        dt = null;
      const qt = () => {
        var tt;
        null === (tt = dt) || void 0 === tt || tt(), dt = null
      };
      return {
        onCreate(dt) {
          jt = dt, bt = jt.getClientOption(tt, "dialogue")
        },
        onAfterRender() {
          if (!jt) return;
          const Kt = jt.getClientOption(tt, "dialogue");
          if (Kt === bt) return;
          if (bt = Kt, qt(), !Kt || !1 === Kt.animateIn) return;
          const {
            plan: Wt,
            synth: Dt
          } = (0, Rt.f)(Kt);
          Dt && (dt = (0, it.f)(Dt, Wt.blips))
        },
        onClose: qt
      }
    }
    var lt = bt(40637);
    const Bt = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Yt = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Nt = [0, 1, 2, 0, 2, 3];

    function vt(tt, jt, bt) {
      var dt;
      let [qt, Kt, Wt] = jt;
      if (tt.hasPackModel("Furnace")) return null;
      const Dt = ((null !== (dt = tt.getMetaInfo(bt).rot) && void 0 !== dt ? dt : 1) - 1) * Math.PI / 2,
        Qt = Math.PI + Dt,
        Ct = Math.cos(Qt),
        Jt = Math.sin(Qt),
        Vt = [];
      for (const [Tt, nt] of Bt) Vt.push(Tt * Ct, nt, -Tt * Jt);
      const pt = {
          positions: Vt,
          indices: Nt,
          uvs: Yt
        },
        It = [qt + .5 + .51 * Math.sin(Dt), Kt + .375, Wt + .5 + .51 * Math.cos(Dt)];
      return tt.createGameMesh(pt, {
        kind: "furnaceFire"
      }, It)
    }

    function Ot(tt) {
      return Math.floor(tt / 200) % 3
    }

    function St(tt, jt, bt) {
      tt.setGameMesh(jt, {
        uvOffset: [0, bt / 3]
      })
    }
    const Mt = [.12, .025, .12],
      Ht = [{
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
          blendMode: Kt.f.Standard,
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
          blendMode: Kt.f.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class ct {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(tt, jt) {
        const bt = tt.getBlockId(jt[0], jt[1], jt[2]);
        if ("Furnace" !== tt.getMetaInfo(bt).rootName) return;
        const dt = performance.now();
        let qt = this.smokes.find((tt => tt.pos[0] === jt[0] && tt.pos[1] === jt[1] && tt.pos[2] === jt[2] && tt.WD === bt));
        if (qt || (qt = {
            pos: [jt[0], jt[1], jt[2]],
            WD: bt,
            endMs: dt,
            lastBurstMs: -1 / 0,
            pending: new Array(Ht.length).fill(0),
            fire: vt(tt, jt, bt)
          }, this.smokes.push(qt), null !== qt.fire && (St(tt, qt.fire, Ot(dt)), this.shownFireFrame = -1)), qt.endMs = dt + 6e3, this.smokes.length > 4) {
          const jt = this.smokes.reduce(((tt, jt) => jt.endMs < tt.endMs ? jt : tt));
          st(tt, jt), this.smokes.splice(this.smokes.indexOf(jt), 1)
        }
        dt - qt.lastBurstMs >= 300 && (qt.lastBurstMs = dt, Ht.forEach(((tt, jt) => {
          qt.pending[jt] += tt.style.count
        })))
      }
      onAfterRender(tt, jt) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const bt = performance.now();
        this.smokes = this.smokes.filter((jt => {
          const [dt, qt, Kt] = jt.pos, Wt = bt < jt.endMs && tt.getBlockId(dt, qt, Kt) === jt.WD;
          return Wt || st(tt, jt), Wt
        }));
        const dt = Ot(bt);
        if (dt !== this.shownFireFrame) {
          this.shownFireFrame = dt;
          for (const jt of this.smokes) null !== jt.fire && St(tt, jt.fire, dt)
        }
        if (!tt.particlesEnabled()) {
          for (const tt of this.smokes) tt.pending.fill(0);
          return
        }
        const qt = Math.min(jt, 250) / 1e3;
        for (const Kt of this.smokes) {
          const [jt, dt, Wt] = Kt.pos;
          if (0 !== tt.getBlockId(jt, dt + 1, Wt)) {
            Kt.pending.fill(0);
            continue
          }
          const Dt = (Kt.endMs - bt) / 6e3,
            Qt = this.centre;
          Qt[0] = jt + .5, Qt[1] = dt + 1.275, Qt[2] = Wt + .5, Ht.forEach(((jt, bt) => {
            Kt.pending[bt] += jt.perSecond * Dt * qt;
            const dt = Math.floor(Kt.pending[bt]);
            dt > 0 && this.emit(tt, bt, Qt, dt) && (Kt.pending[bt] -= dt)
          }))
        }
      }
      dispose(tt) {
        for (const bt of this.smokes) st(tt, bt);
        this.smokes = [];
        for (const bt of null !== (jt = this.puffers) && void 0 !== jt ? jt : []) {
          var jt;
          bt.dispose()
        }
        this.puffers = null
      }
      emit(tt, jt, bt, dt) {
        return this.puffers ??= Ht.map((tt => {
          let {
            style: jt,
            perSecond: bt
          } = tt;
          const dt = (jt.count / .3 + bt) * jt.life[1];
          return new lt.d(jt, Math.ceil(4 * dt), Mt)
        })), this.puffers[jt].emit(tt, bt, this.renderFrame, dt)
      }
    }

    function st(tt, jt) {
      null !== jt.fire && (tt.disposeGameMesh(jt.fire), jt.fire = null)
    }

    function mt() {
      let tt;
      const jt = new ct;
      return {
        onCreate(jt) {
          tt = jt
        },
        onReceivedMessageFromServer(bt, dt) {
          bt === Wt.C && jt.start(tt, dt)
        },
        onAfterRender(bt) {
          jt.onAfterRender(tt, bt)
        },
        onClose() {
          jt.dispose(tt)
        }
      }
    }
    var et = bt(182),
      Ut = bt(40611),
      Gt = bt(40639),
      xt = bt(40645);
    class ht {
      constructor(tt, jt, bt) {
        this.api = tt, this.wearer = jt, this.name = bt, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new xt.b, this.shown = !1, this.raised = 0
      }
      update(tt) {
        var jt;
        const bt = (0, Ut.h)(this.name);
        if (!bt) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === bt.model && this.madeFrom.scale === bt.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(bt.model, bt.scale), this.madeFrom = bt, !this.model)) return void this.raiseNametag(0);
        if (!(tt.drawn && !tt.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const dt = this.motion.step({
          dt: tt.dt,
          feet: tt.feet,
          heading: tt.heading,
          headTopY: tt.headTopY,
          tuning: bt,
          timeS: tt.timeS
        });
        this.model.setPose(dt.pos, dt.yaw + Math.PI), this.model.setClip(null !== (jt = dt.clip) && void 0 !== jt ? jt : null);
        const qt = dt.seated ? bt : null;
        qt !== this.perchedWith && (this.perchedWith = qt, this.model.setPerch(qt && {
          pb: this.wearer,
          offset: qt.perchOffset,
          yaw: qt.yawOffset
        })), this.setShown(!0), this.raiseNametag(bt.nametagRaise)
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(tt) {
        tt !== this.raised && (this.raised = tt, this.api.setNametagOffset(this.wearer, tt))
      }
      freeModel() {
        var tt;
        null === (tt = this.model) || void 0 === tt || tt.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setShown(tt) {
        this.model && tt !== this.shown && (this.shown = tt, this.model.setVisible(tt))
      }
    }
    class Zt {
      constructor(tt, jt) {
        this.api = tt, this.name = jt, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(tt) {
        const jt = (0, Ut.g)(this.name);
        if (jt !== this.madeFrom && this.stop(), !jt) return;
        const bt = tt.ownFirstPerson ? jt.ownInFirstPerson : tt.drawn;
        if (bt) {
          const {
            centre: bt
          } = this;
          if ((0, xt.e)(bt, tt.feet, jt.offset, Math.sin(tt.heading), Math.cos(tt.heading)), this.particles) this.particles.moveTo(bt, this.half);
          else {
            const tt = (0, Gt.e)(jt);
            this.half = tt.half, this.particles = this.api.createParticles(tt.opts, {
              pos: bt,
              half: tt.half
            }), this.madeFrom = jt, this.emitting = !0
          }
        }
        this.particles && bt !== this.emitting && (this.emitting = bt, this.particles.setEmitRate(bt ? jt.particles.emitRate : 0))
      }
      stop() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const Pt = .25,
      ut = 48,
      gt = 4,
      Xt = 24,
      Et = 12,
      Ft = .6,
      yt = 1 / et.e.playerEyeToHeightRatio;

    function Lt(tt, jt, bt) {
      const dt = tt.filter((tt => tt[jt] <= ut));
      return dt.sort(((tt, bt) => tt[jt] - bt[jt])), new Set(dt.slice(0, bt).map((tt => tt.id)))
    }

    function kt() {
      let tt;
      const jt = new Map;
      let bt = 0,
        dt = 0;
      const qt = [0, 0, 0],
        Kt = {
          feet: qt,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function Wt(tt) {
        var jt, bt;
        null === (jt = tt.pet) || void 0 === jt || jt.dispose(), null === (bt = tt.aura) || void 0 === bt || bt.stop()
      }

      function Dt(jt, bt) {
        var dt, Wt;
        const {
          id: Dt
        } = jt, Qt = tt.readDrawnPosition(Dt, qt) ? tt.getDrawnHeading(Dt) : null, Ct = null === Qt ? null : tt.getDrawnEyeHeight(Dt);
        if (null === Qt || null === Ct) Kt.drawn = !1, Kt.ownFirstPerson = !1;
        else {
          const jt = bt.cameraPosition;
          Kt.heading = Qt, Kt.headTopY = qt[1] + Ct * yt, Kt.drawn = tt.isAlive(Dt) && tt.isEntityDrawn(Dt), Kt.ownFirstPerson = tt.isLocalPlayer(Dt) && tt.isAlive(Dt) && Math.hypot(jt[0] - qt[0], jt[1] - qt[1] - Ct, jt[2] - qt[2]) < Ft
        }
        null === (dt = jt.pet) || void 0 === dt || dt.update(Kt), null === (Wt = jt.aura) || void 0 === Wt || Wt.update(Kt)
      }
      return {
        onCreate(jt) {
          tt = jt
        },
        onAfterRender(Qt, Ct) {
          const Jt = Qt / 1e3;
          dt += Jt, bt -= Jt, bt <= 0 && (bt = Pt, function(bt) {
            const dt = [];
            for (const Wt of tt.getPlayerIds()) {
              const Kt = tt.getPlayerCosmetics(Wt),
                Dt = void 0 !== (null === Kt || void 0 === Kt ? void 0 : Kt.pet) && (0, Ut.h)(Kt.pet) ? Kt.pet : null,
                Qt = void 0 !== (null === Kt || void 0 === Kt ? void 0 : Kt.aura) && (0, Ut.g)(Kt.aura) ? Kt.aura : null;
              if (null === Dt && null === Qt || !tt.readDrawnPosition(Wt, qt)) continue;
              const Ct = Math.hypot(qt[0] - bt[0], qt[1] - bt[1], qt[2] - bt[2]),
                Jt = jt.get(Wt);
              dt.push({
                id: Wt,
                pet: Dt,
                aura: Qt,
                petDist: null === Dt ? 1 / 0 : Ct - (null !== Jt && void 0 !== Jt && Jt.pet ? gt : 0),
                auraDist: null === Qt ? 1 / 0 : Ct - (null !== Jt && void 0 !== Jt && Jt.aura ? gt : 0)
              })
            }
            const Kt = Lt(dt, "petDist", Xt),
              Dt = tt.particlesEnabled() ? Lt(dt, "auraDist", Et) : new Set,
              Qt = new Set;
            for (const {
                id: qt,
                pet: Wt,
                aura: nt
              }
              of dt) {
              var Ct, Jt, Vt;
              const bt = null !== (Ct = jt.get(qt)) && void 0 !== Ct ? Ct : {
                  id: qt,
                  pet: null,
                  aura: null
                },
                dt = Kt.has(qt) ? Wt : null,
                ot = Dt.has(qt) ? nt : null;
              var pt, It, Tt;
              (null === (Jt = bt.pet) || void 0 === Jt ? void 0 : Jt.name) !== dt ? (null === (pt = bt.pet) || void 0 === pt || pt.dispose(), bt.pet = null === dt ? null : new ht(tt, qt, dt)) : null === (It = bt.pet) || void 0 === It || It.refreshNametag(), (null === (Vt = bt.aura) || void 0 === Vt ? void 0 : Vt.name) !== ot && (null === (Tt = bt.aura) || void 0 === Tt || Tt.stop(), bt.aura = null === ot ? null : new Zt(tt, ot)), (bt.pet || bt.aura) && (jt.set(qt, bt), Qt.add(qt))
            }
            for (const [tt, qt] of jt) Qt.has(tt) || (Wt(qt), jt.delete(tt))
          }(Ct.cameraPosition)), Kt.dt = Jt, Kt.timeS = dt;
          for (const tt of jt.values()) Dt(tt, Ct)
        },
        onClose() {
          for (const tt of jt.values()) Wt(tt);
          jt.clear()
        }
      }
    }
    var ft = bt(9876);
    const wt = "skyblockLoot",
      At = "autoPickupClick";
    var tj = bt(1791);

    function jj(tt, jt) {
      return [{
        timeFraction: 0,
        minColor: [255 * tt[0], 255 * tt[1], 255 * tt[2], 1],
        maxColor: [255 * jt[0], 255 * jt[1], 255 * jt[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const bj = [0, 0, 0],
      dj = {
        texture: "glint",
        mipmaps: !1,
        EJ: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: bj,
        dir2: bj,
        blendMode: Kt.f.OneOne
      },
      qj = {
        ...dj,
        colorGradients: jj([1, .88, .38], [1, .65, .15])
      },
      Kj = {
        ...dj,
        colorGradients: jj([.55, .95, 1], [.9, 1, 1])
      },
      Wj = [.5, .5, .5],
      Dj = {
        texture: "glint",
        mipmaps: !1,
        EJ: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: jj([1, .12, .12], [1, .35, .2]),
        blendMode: Kt.f.OneOne
      };
    class aj {
      constructor() {
        this.drops = new Map
      }
      RJ(tt, jt) {
        if ("overflowFlash" === jt.kind) {
          const [bt, dt, qt] = jt.position, Kt = tt.createParticles(Dj, {
            pos: [bt, dt, qt],
            half: Wj
          });
          return Kt.emit(18), void Kt.stop()
        }
        this.drops.has(jt.itemId) || this.drops.set(jt.itemId, {
          owner: jt.owner,
          cosmetic: jt.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      BJ(tt) {
        if (0 === this.drops.size) return;
        const jt = performance.now(),
          bt = tt.getCameraPosition();
        let dt = 0;
        for (const Kt of this.drops.values()) null !== Kt.particles && dt++;
        for (const [Kt, Wt] of this.drops) {
          const Dt = tt.getPositionView(Kt);
          if (null === Dt) {
            var qt;
            if (Wt.seen || jt - Wt.markedAt > 5e3) null !== Wt.particles && dt--, null === (qt = Wt.particles) || void 0 === qt || qt.stop(), this.drops.delete(Kt);
            continue
          }
          Wt.cosmetic || !tt.isLocalPlayer(Wt.owner) || Wt.pickupDelayCleared || (tt.clearPickupDelay(Kt), Wt.pickupDelayCleared = !0);
          const Qt = Wt.lastPosition,
            Ct = Wt.seen && (Dt[0] - Qt[0]) ** 2 + (Dt[1] - Qt[1]) ** 2 + (Dt[2] - Qt[2]) ** 2 > 4e-4,
            Jt = (Dt[0] - bt[0]) ** 2 + (Dt[1] - bt[1]) ** 2 + (Dt[2] - bt[2]) ** 2 < 2025;
          Wt.seen = !0, Qt[0] = Dt[0], Qt[1] = Dt[1], Qt[2] = Dt[2], Ct && (Wt.lastMovingAt = jt), null !== Wt.particles && (!Jt || jt - Wt.lastMovingAt > 500) && (Wt.particles.stop(), Wt.particles = null, dt--), Ct && Jt && null === Wt.particles && dt < 32 && (Wt.particles = tt.createParticles(Wt.cosmetic ? Kj : qj, {
            pos: Dt
          }), dt++), null !== Wt.particles && (Wt.particles.moveTo(Dt), Wt.particles.setEmitRate(Ct ? 12 : 0)), !Ct && null === Wt.particles && jt - Math.max(Wt.lastMovingAt, Wt.markedAt) > 2e3 && this.drops.delete(Kt)
        }
      }
      dispose() {
        for (const jt of this.drops.values()) {
          var tt;
          null === (tt = jt.particles) || void 0 === tt || tt.stop()
        }
        this.drops.clear()
      }
    }
    const Qj = new Set;

    function Cj() {
      let tt;
      const jt = new aj;
      return {
        onCreate(jt) {
          tt = jt
        },
        onReceivedMessageFromServer(bt, dt) {
          if (bt === wt) jt.RJ(tt, dt);
          else if (bt === At) {
            const tt = dt,
              jt = `${tt.id}|${tt.value}`;
            Qj.has(jt) || (Qj.add(jt), (0, tj.e)({
              id: tt.id,
              value: tt.value
            }))
          }
        },
        BJ() {
          jt.BJ(tt)
        },
        onClose() {
          jt.dispose()
        }
      }
    }

    function Jj(tt, jt, bt, dt) {
      return {
        cosmeticCompanions: kt(),
        dialogue: zt(dt.localPlayerId),
        fishing: rt(dt.localPlayerId),
        furnaceSmoke: mt(),
        ironChest: qt(),
        localBlockBroken: (0, ft.b)(),
        magnetLoot: Cj()
      }
    }

    function Vj(tt, jt) {
      for (const qt of [tt, ...null !== jt && void 0 !== jt ? jt : []]) try {
        var bt;
        null === qt || void 0 === qt || null === (bt = qt.onClose) || void 0 === bt || bt.call(qt)
      } catch (dt) {
        console.error("Error in client onClose callback", dt)
      }
    }
  },
  9876: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      c: () => qt
    });
    var dt = bt(19);
    const qt = "localBlockBroken";

    function Kt() {
      return {
        onPlayerChangeBlock(tt, jt, bt, Kt, Wt, Dt) {
          "Air" === Dt && dt.k.kC(qt)
        }
      }
    }
  },
  40637: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      d: () => Kt
    });
    const dt = 1 / .6,
      qt = {
        kind: "smokePuff"
      };
    class Kt {
      constructor(tt, jt, bt) {
        this.style = tt, this.EJ = jt, this.half = bt, this.particles = null, this.lastFrame = -1
      }
      emit(tt, jt, bt) {
        let Kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return bt !== this.lastFrame && (this.lastFrame = bt, this.particles || (this.particles = tt.createParticles(function(tt, jt) {
          const [
            [bt, Kt, Wt],
            [Dt, Qt, Ct]
          ] = tt.colours;
          return {
            texture: tt.soft ? qt : "square_particle",
            EJ: jt,
            minLifeTime: tt.life[0] / dt,
            maxLifeTime: tt.life[1] / dt,
            minEmitPower: tt.power[0] * dt,
            maxEmitPower: tt.power[1] * dt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * dt * dt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [bt, Kt, Wt, tt.alpha],
              maxColor: [Dt, Qt, Ct, tt.alpha]
            }, {
              timeFraction: 1,
              minColor: [bt, Kt, Wt, 0],
              maxColor: [Dt, Qt, Ct, 0]
            }],
            blendMode: tt.blendMode
          }
        }(this.style, this.EJ), {
          pos: jt,
          half: this.half
        })), this.particles.moveTo(jt, this.half), this.particles.emit(Kt), !0)
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null
      }
    }
  },
  5634: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => dt,
      j: () => Kt,
      n: () => Qt,
      r: () => Wt
    });
    const dt = ["sine", "triangle", "square", "sawtooth"],
      qt = 55,
      Kt = {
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

    function Wt(tt) {
      return "string" !== typeof tt ? tt : Object.hasOwn(Kt, tt) ? Kt[tt] : null
    }

    function Dt(tt, jt, bt) {
      return Math.min(bt, Math.max(jt, tt))
    }

    function Qt(tt) {
      const jt = Dt(tt.durationMs, 10, 500),
        bt = Dt(tt.attackMs, 0, jt),
        {
          intonation: qt
        } = tt;
      return {
        waveform: dt.includes(tt.waveform) ? tt.waveform : "sine",
        pitchHz: Dt(tt.pitchHz, 20, 4e3),
        glideSemitones: Dt(tt.glideSemitones, -24, 24),
        durationMs: jt,
        attackMs: bt,
        releaseMs: Dt(tt.releaseMs, 0, jt - bt),
        lowpassHz: null === tt.lowpassHz ? null : Dt(tt.lowpassHz, 20, 2e4),
        volume: Dt(tt.volume, 0, 2),
        intonation: {
          variationSemitones: Dt(qt.variationSemitones, 0, 6),
          declineSemitones: Dt(qt.declineSemitones, 0, 12),
          questionRiseSemitones: Dt(qt.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Dt(qt.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Dt(tt.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);