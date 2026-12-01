export const id = 33;
export const ids = [33];
export const modules = {
  41538: (xx, Hx, Ox) => {
    function rx(xx) {
      return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
    }

    function Kx(xx) {
      const Hx = xx.particles;
      return {
        opts: {
          texture: Hx.texture,
          ji: Hx.ji,
          minLifeTime: Hx.minLifeTime,
          maxLifeTime: Hx.maxLifeTime,
          minSize: Hx.minSize,
          maxSize: Hx.maxSize,
          minEmitPower: Hx.minEmitPower,
          maxEmitPower: Hx.maxEmitPower,
          emitRate: Hx.emitRate,
          gravity: rx(Hx.gravity),
          dir1: rx(Hx.dir1),
          dir2: rx(Hx.dir2),
          colorGradients: Hx.colorGradients,
          blendMode: Hx.blendMode
        },
        half: [Hx.width / 2, Hx.height / 2, Hx.depth / 2]
      }
    }
    Ox.d(Hx, {
      d: () => Kx
    })
  },
  41511: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      f: () => Sx,
      h: () => tx,
      i: () => cx
    });
    var rx = Ox(224);
    const Kx = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      hx = "PetRoot";
    let cx = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Jx = Kx;
    new Map, new Map;

    function tx(xx) {
      var Hx;
      return null !== (Hx = (0, rx.b)(cx, xx)) && void 0 !== Hx ? Hx : null
    }

    function Sx(xx) {
      var Hx;
      return null !== (Hx = (0, rx.b)(Jx, xx)) && void 0 !== Hx ? Hx : null
    }
  },
  41544: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx,
      f: () => Kx,
      h: () => hx
    });
    class rx {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.sN = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(xx) {
        var Hx;
        const {
          feet: Ox,
          heading: rx,
          tuning: cx
        } = xx, Jx = Math.min(Math.max(xx.dt, 0), .1), {
          pose: tx,
          sN: Sx,
          target: Dx
        } = this;
        if (this.started && Jx > 0) {
          const xx = Math.hypot(Ox[0] - this.lastFeet[0], Ox[1] - this.lastFeet[1], Ox[2] - this.lastFeet[2]);
          this.speed += (xx / Jx - this.speed) * Math.min(Jx / .15, 1)
        }
        this.lastFeet[0] = Ox[0], this.lastFeet[1] = Ox[1], this.lastFeet[2] = Ox[2], this.stillS = this.speed > .3 ? 0 : this.stillS + Jx;
        const ox = this.stillS >= .6 ? "perched" : "flying";
        "flying" === ox && "perched" === tx.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Jx, tx.mode = ox;
        const ix = Math.sin(rx),
          Xx = Math.cos(rx);
        "perched" === ox ? (hx(Dx, Ox, cx.perchOffset, ix, Xx), Dx[1] += xx.headTopY - Ox[1]) : (hx(Dx, Ox, cx.followOffset, ix, Xx), Dx[1] += Kx(cx, xx.timeS));
        const {
          pos: Ix
        } = tx, jx = Math.hypot(Dx[0] - Ix[0], Dx[1] - Ix[1], Dx[2] - Ix[2]);
        if (!this.started || jx > 8 || "perched" === ox && (this.perchLocked || jx < .05)) this.perchLocked = this.started && "perched" === ox, Ix[0] = Dx[0], Ix[1] = Dx[1], Ix[2] = Dx[2], Sx[0] = Sx[1] = Sx[2] = 0;
        else {
          const xx = cx.followStiffness;
          for (let Hx = 0; Hx < 3; Hx++) Sx[Hx] += (xx * xx * (Dx[Hx] - Ix[Hx]) - 2 * xx * Sx[Hx]) * Jx, Ix[Hx] += Sx[Hx] * Jx
        }
        const Nx = rx + cx.yawOffset;
        var Ax;
        return this.started ? tx.yaw += ((Ax = Nx - tx.yaw) - 2 * Math.PI * Math.round(Ax / (2 * Math.PI))) * Math.min(8 * Jx, 1) : tx.yaw = Nx, this.started = !0, tx.seated = "perched" === ox && this.perchLocked, tx.clip = null === (Hx = cx.clips) || void 0 === Hx ? void 0 : Hx[this.Nh(ox)], tx
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      Nh(xx) {
        return "perched" === xx ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Kx(xx, Hx) {
      return xx.bobAmplitude * Math.sin(2 * Math.PI * xx.bobHz * Hx)
    }

    function hx(xx, Hx, Ox, rx, Kx) {
      const [hx, cx, Jx] = Ox;
      xx[0] = Hx[0] + hx * Kx + Jx * rx, xx[1] = Hx[1] + cx, xx[2] = Hx[2] - hx * rx + Jx * Kx
    }
  },
  6011: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => sx,
      e: () => mx
    });
    var rx = Ox(6013),
      Kx = Ox(390);
    const hx = 120,
      cx = 260,
      Jx = 1.15,
      tx = 1.2,
      Sx = 2,
      Dx = 1.08,
      ox = .8,
      ix = .95,
      Xx = 8,
      Ix = "[\"')\\]\u300d\u300f\uff09]*",
      jx = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Ix}$`),
      Nx = new RegExp(`[?\uff1f]${Ix}$`),
      Ax = new RegExp(`[!\uff01]${Ix}$`),
      fx = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Tx = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ax = new RegExp(`[${Tx}]`),
      Px = new RegExp(`[${Tx}]|[^${Tx}]+`, "g"),
      zx = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Wx(xx) {
      let Hx = 2166136261;
      for (let Ox = 0; Ox < xx.length; Ox++) Hx ^= xx.charCodeAt(Ox), Hx = Math.imul(Hx, 16777619);
      return (Hx >>> 0) / 4294967295 * 2 - 1
    }

    function Yx(xx) {
      var Hx;
      if (ax.test(xx)) return 1;
      const Ox = xx.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        rx = Ox.replace(/[^0-9]/g, "");
      if (rx.length > 0 && !/\p{L}/u.test(Ox)) return Math.min(rx.length, 4);
      const Kx = null !== (Hx = Ox.match(zx)) && void 0 !== Hx ? Hx : [];
      if (0 === Kx.length) {
        var hx, cx;
        const xx = null !== (hx = null === (cx = Ox.match(/\p{L}/gu)) || void 0 === cx ? void 0 : cx.length) && void 0 !== hx ? hx : 0;
        return 0 === xx ? 0 : Math.min(Math.max(1, Math.round(xx / 2.5)), Xx)
      }
      const Jx = Ox.replace(/[^\p{L}]/gu, ""),
        tx = Kx.length > 1 && "e" === Kx.at(-1) && Jx.endsWith("e") && !Jx.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(xx.replace(/[^\p{L}]/gu, ""));
      return Math.min(Kx.length - (tx ? 1 : 0), Xx)
    }

    function Fx(xx) {
      return xx.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ux(xx) {
      const Hx = xx.replace(/[^\p{L}]/gu, "");
      return Hx.length >= 2 && Hx === Hx.toUpperCase() && Hx !== Hx.toLowerCase()
    }

    function dx(xx, Hx) {
      var Ox;
      const Xx = Hx && (0, rx.l)(Hx),
        Ix = null !== (Ox = null === Xx || void 0 === Xx ? void 0 : Xx.syllableMs) && void 0 !== Ox ? Ox : rx.e,
        Tx = function(xx) {
          const Hx = [];
          for (const rx of (0, Kx._b)(xx))
            if ("string" === typeof rx)
              for (const xx of rx.split(/(\s+)/)) {
                if ("" === xx) continue;
                if (/^\s+$/.test(xx)) {
                  Hx.push({
                    kind: "space",
                    text: xx
                  });
                  continue
                }
                if (!ax.test(xx)) {
                  Hx.push({
                    kind: "word",
                    text: xx,
                    delayMs: 0
                  });
                  continue
                }
                let rx = !0;
                for (const Kx of null !== (Ox = xx.match(Px)) && void 0 !== Ox ? Ox : []) {
                  var Ox;
                  const xx = Hx.at(-1);
                  rx || "word" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || ax.test(Kx) || /[\p{L}\p{N}]/u.test(Kx) ? (rx || Hx.push({
                    kind: "space",
                    text: "\u200b"
                  }), Hx.push({
                    kind: "word",
                    text: Kx,
                    delayMs: 0
                  }), rx = !1) : xx.text += Kx
                }
              } else Hx.push({
                kind: "icon",
                text: rx.icon,
                delayMs: 0
              });
          return Hx
        }(xx),
        zx = [];
      let dx = [];
      for (const rx of Tx) "space" !== rx.kind && (dx.push(rx), jx.test(rx.text) && (zx.push(dx), dx = []));
      zx.push(dx);
      const Gx = [];
      let bx = 0;
      for (const rx of zx) {
        var Mx, Qx;
        const xx = null !== (Mx = null === (Qx = rx.at(-1)) || void 0 === Qx ? void 0 : Qx.text) && void 0 !== Mx ? Mx : "",
          Hx = Nx.test(xx),
          Ox = Ax.test(xx),
          Kx = rx.map((xx => "word" === xx.kind ? Yx(xx.text) : 1)),
          Tx = Kx.findLastIndex((xx => xx > 0));
        for (const [Nx, Ax] of rx.entries()) {
          const xx = "word" === Ax.kind,
            rx = Kx[Nx];
          Ax.delayMs = bx;
          for (let Kx = 0; Xx && Kx < rx; Kx++) {
            const {
              intonation: hx
            } = Xx;
            let cx = Tx > 0 ? -hx.declineSemitones * (Nx / Tx) : 0;
            cx += Wx(`${Fx(Ax.text)}|${Kx}`) * hx.variationSemitones;
            const jx = Math.min(1, hx.variationSemitones);
            let fx = Xx.glideSemitones,
              ax = 1;
            Ox && (cx += hx.exclaimLiftSemitones, ax *= Jx), Hx && Nx === Tx && (cx += hx.questionRiseSemitones * (rx > 1 ? .5 + .5 * Kx / (rx - 1) : 1), Kx === rx - 1 && (fx = Math.abs(fx) + hx.questionRiseSemitones / 2)), xx && ux(Ax.text) && (cx += Sx * jx, ax *= tx), rx > 1 && 0 === Kx && (cx += ox * jx, ax *= Dx), Gx.push({
              atMs: bx + Kx * Ix,
              semitones: cx,
              glideSemitones: fx,
              durationMs: Kx < rx - 1 ? Math.min(Xx.durationMs, Ix * ix) : Xx.durationMs,
              level: ax
            })
          }
          bx += rx * Ix + (jx.test(Ax.text) ? cx : fx.test(Ax.text) ? hx : 0)
        }
      }
      return {
        pieces: Tx.map((xx => "space" === xx.kind ? xx : "icon" === xx.kind ? {
          kind: "icon",
          icon: xx.text,
          delayMs: xx.delayMs
        } : {
          kind: "word",
          text: xx.text,
          delayMs: xx.delayMs
        })),
        blips: Gx
      }
    }
    var Gx = Ox(1360),
      bx = Ox(1430),
      Mx = Ox(2320);

    function Qx(xx) {
      if ("string" === typeof xx) return xx;
      const Hx = bx.f.get().getCurrentLanguageCode();
      return (0, Gx.v)(Hx, xx.translationKey, (0, Gx.s)(xx.params, Mx.d.shown))
    }

    function mx(xx) {
      const Hx = void 0 === xx.voice ? null : (0, rx.m)(xx.voice),
        Ox = Hx && (0, rx.l)(Hx);
      return {
        plan: dx(Qx(xx.line), Ox),
        synth: Ox
      }
    }

    function sx(xx) {
      const Hx = [];
      let Ox = [];
      for (const [Kx, hx] of xx.entries()) {
        var rx;
        "space" === hx.kind && (" " !== hx.text || "icon" !== (null === (rx = xx[Kx + 1]) || void 0 === rx ? void 0 : rx.kind)) ? (Ox.length > 0 && Hx.push(Ox), Hx.push([hx]), Ox = []) : Ox.push(hx)
      }
      return Ox.length > 0 && Hx.push(Ox), Hx
    }
  },
  6022: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx,
      h: () => ox
    });
    var rx = Ox(6030),
      Kx = Ox(17);
    const hx = .25,
      cx = .85,
      Jx = .02,
      tx = .01;

    function Sx(xx, Hx, Ox, rx, Kx, hx, Jx) {
      const {
        waveform: tx,
        pitchHz: Sx,
        attackMs: Dx,
        releaseMs: ox,
        lowpassHz: ix
      } = Ox, Xx = Kx + rx.durationMs / 1e3, Ix = Sx * 2 ** (rx.semitones / 12), jx = xx.createOscillator();
      jx.type = tx, jx.frequency.setValueAtTime(Ix, Kx), jx.frequency.exponentialRampToValueAtTime(Ix * 2 ** (rx.glideSemitones / 12), Xx);
      const Nx = Kx + Math.min(Dx, rx.durationMs) / 1e3,
        Ax = xx.createGain();
      Ax.gain.setValueAtTime(0, Kx), Ax.gain.linearRampToValueAtTime(hx, Nx), Ax.gain.linearRampToValueAtTime(hx * cx, Math.max(Nx, Xx - ox / 1e3)), Ax.gain.linearRampToValueAtTime(0, Xx);
      const fx = [jx];
      if (null !== ix) {
        const Hx = xx.createBiquadFilter();
        Hx.type = "lowpass", Hx.frequency.value = ix, fx.push(Hx)
      }
      fx.push(Ax, Hx);
      for (let cx = 1; cx < fx.length; cx++) fx[cx - 1].connect(fx[cx]);
      return jx.onended = () => {
        for (const xx of fx.slice(0, -1)) xx.disconnect();
        Jx()
      }, jx.start(Kx), jx.stop(Xx), jx
    }

    function Dx(xx, Hx, Ox, rx, Kx, cx) {
      if (0 === rx.length) return cx(), () => {};
      const Dx = hx * Ox.volume * Kx,
        ox = xx.createGain();
      ox.connect(Hx);
      const ix = xx.currentTime + Jx,
        Xx = new Set;
      for (const hx of rx) {
        const Hx = Sx(xx, ox, Ox, hx, ix + hx.atMs / 1e3, Dx * hx.level, (() => {
          Xx.delete(Hx), 0 === Xx.size && (ox.disconnect(), cx())
        }));
        Xx.add(Hx)
      }
      return () => {
        const Hx = xx.currentTime;
        ox.gain.setTargetAtTime(0, Hx, tx);
        for (const xx of Xx) try {
          xx.stop(Hx + 5 * tx)
        } catch {}
      }
    }

    function ox(xx, Hx) {
      var Ox;
      const hx = rx.Howler.ctx,
        cx = rx.Howler.masterGain;
      if (!hx || !cx || !Kx.b.get("soundOnFromAd")) return () => {};
      const Jx = rx.Howler;
      return null === (Ox = Jx._autoResume) || void 0 === Ox || Ox.call(Jx), Dx(hx, cx, xx, Hx, Kx.b.get("soundVolume"), (() => {
        var xx;
        null === (xx = Jx._autoSuspend) || void 0 === xx || xx.call(Jx)
      }))
    }
  },
  41523: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      closeClientGame: () => oH,
      createDefaultClientPlugins: () => DH
    });
    var rx = Ox(409);

    function Kx() {
      let xx;
      return {
        onCreate(Hx) {
          xx = Hx
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Hx, Ox, Kx, hx, cx, Jx) {
          var tx, Sx;
          if ("Iron Chest" !== xx.getMetaInfo(cx).rootName) return;
          if (!xx.hasEffect(Hx, "Thief")) return;
          const Dx = xx.getBlockData(Ox, Kx, hx);
          return xx.getPlayerDbId(Hx) !== (null === Dx || void 0 === Dx || null === (tx = Dx.persisted) || void 0 === tx || null === (Sx = tx.shared) || void 0 === Sx ? void 0 : Sx.ownerDbId) ? (xx.sendMessage(Hx, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: rx.H.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var hx = Ox(3229),
      cx = Ox(1419);
    const Jx = 8.4,
      tx = 1e-4,
      Sx = .15,
      Dx = .04,
      ox = [.12, .04, .12],
      ix = 26,
      Xx = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        ji: 1,
        minLifeTime: tx,
        maxLifeTime: tx,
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
        blendMode: hx.c.Standard
      },
      Ix = {
        texture: "bubble",
        mipmaps: !1,
        ji: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: ix,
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
        blendMode: hx.c.Standard
      },
      jx = [0, 0, 0],
      Nx = [0, 0, 0];

    function Ax(xx) {
      const Hx = new Map;
      let Ox = null;

      function rx(xx) {
        var Hx, Ox;
        null === (Hx = xx.bubbles) || void 0 === Hx || Hx.stop(), null === (Ox = xx.fish) || void 0 === Ox || Ox.stop()
      }

      function Kx(Ox) {
        if (!Ox.readDrawnPosition(xx, Nx)) {
          for (const xx of Hx.values()) {
            var rx;
            null === (rx = xx.bubbles) || void 0 === rx || rx.setEmitRate(0)
          }
          return
        }
        const Kx = performance.now();
        for (const [xx, cx] of Hx) {
          var hx;
          if (null === (hx = cx.bubbles) || void 0 === hx || hx.setEmitRate(0), !Ox.readDrawnPosition(xx, jx)) continue;
          if (!((jx[0] - Nx[0]) ** 2 + (jx[1] - Nx[1]) ** 2 + (jx[2] - Nx[2]) ** 2 < 900)) continue;
          const Hx = Math.max(0, cx.biteAt - Kx),
            rx = cx.approachDurationMs > 0 ? Math.min(1, 1 - Hx / cx.approachDurationMs) : 1,
            tx = (cx.approachDurationMs - Hx) / 1e3,
            Ax = cx.phase + .25 * Math.sin(1.7 * tx + cx.phase),
            fx = Math.min(cx.approachDurationMs / 3e3 * 2.8, Jx) * (1 - rx) * (1 + .15 * Math.sin(2.1 * tx + cx.phase)),
            Tx = Math.min(1, 4 * (1 - rx)),
            ax = (.45 * Math.sin(4.1 * tx + cx.phase) + .18 * Math.sin(9.7 * tx + 2 * cx.phase)) * Tx,
            Px = jx[0] + Math.cos(Ax) * fx - Math.sin(Ax) * ax,
            zx = Math.ceil(cx.surfaceY),
            Wx = jx[2] + Math.sin(Ax) * fx + Math.cos(Ax) * ax,
            {
              fishAt: Yx,
              bubblesAt: Fx
            } = cx;
          Yx[0] = Fx[0] = Px, Yx[1] = zx + Sx, Fx[1] = zx + Dx, Yx[2] = Fx[2] = Wx, cx.fish ??= Ox.createParticles(Xx, {
            pos: Yx
          }), cx.fish.moveTo(Yx), cx.fish.emit(1), cx.bubbles ??= Ox.createParticles(Ix, {
            pos: Fx,
            half: ox
          }), cx.bubbles.moveTo(Fx), cx.bubbles.setEmitRate(ix + 32 * (.5 + .5 * Math.sin(9 * tx + cx.phase)) ** 4 + 13 * rx)
        }
      }
      return {
        onCreate(xx) {
          Ox = xx
        },
        onAfterRender() {
          Ox && Kx(Ox)
        },
        onClose() {
          for (const xx of Hx.values()) rx(xx);
          Hx.clear(), Ox = null
        },
        onReceivedMessageFromServer(xx, Ox) {
          if (xx !== cx.C) return;
          const {
            hookId: Kx,
            waiting: hx
          } = Ox;
          if (hx) Hx.has(Kx) || Hx.set(Kx, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + hx.remainingMs,
            approachDurationMs: hx.durationMs,
            surfaceY: hx.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const xx = Hx.get(Kx);
            xx && rx(xx), Hx.delete(Kx)
          }
        }
      }
    }
    var fx = Ox(6022),
      Tx = Ox(6011);

    function ax(xx) {
      let Hx, Ox = null,
        rx = null;
      const Kx = () => {
        var xx;
        null === (xx = rx) || void 0 === xx || xx(), rx = null
      };
      return {
        onCreate(rx) {
          Hx = rx, Ox = Hx.getClientOption(xx, "dialogue")
        },
        onAfterRender() {
          if (!Hx) return;
          const hx = Hx.getClientOption(xx, "dialogue");
          if (hx === Ox) return;
          if (Ox = hx, Kx(), !hx || !1 === hx.animateIn) return;
          const {
            plan: cx,
            synth: Jx
          } = (0, Tx.e)(hx);
          Jx && (rx = (0, fx.h)(Jx, cx.blips))
        },
        onClose: Kx
      }
    }
    var Px = Ox(41529);
    const zx = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      Wx = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      Yx = [0, 1, 2, 0, 2, 3];

    function Fx(xx, Hx, Ox) {
      var rx;
      let [Kx, hx, cx] = Hx;
      if (xx.hasPackModel("Furnace")) return null;
      const Jx = ((null !== (rx = xx.getMetaInfo(Ox).rot) && void 0 !== rx ? rx : 1) - 1) * Math.PI / 2,
        tx = Math.PI + Jx,
        Sx = Math.cos(tx),
        Dx = Math.sin(tx),
        ox = [];
      for (const [Ix, jx] of zx) ox.push(Ix * Sx, jx, -Ix * Dx);
      const ix = {
          positions: ox,
          indices: Yx,
          uvs: Wx
        },
        Xx = [Kx + .5 + .51 * Math.sin(Jx), hx + .375, cx + .5 + .51 * Math.cos(Jx)];
      return xx.createGameMesh(ix, {
        kind: "furnaceFire"
      }, Xx)
    }

    function ux(xx) {
      return Math.floor(xx / 200) % 3
    }

    function dx(xx, Hx, Ox) {
      xx.setGameMesh(Hx, {
        uvOffset: [0, Ox / 3]
      })
    }
    const Gx = [.12, .025, .12],
      bx = [{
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
          blendMode: hx.c.Standard,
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
          blendMode: hx.c.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Mx {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(xx, Hx) {
        const Ox = xx.getBlockId(Hx[0], Hx[1], Hx[2]);
        if ("Furnace" !== xx.getMetaInfo(Ox).rootName) return;
        const rx = performance.now();
        let Kx = this.smokes.find((xx => xx.pos[0] === Hx[0] && xx.pos[1] === Hx[1] && xx.pos[2] === Hx[2] && xx.uJ === Ox));
        if (Kx || (Kx = {
            pos: [Hx[0], Hx[1], Hx[2]],
            uJ: Ox,
            endMs: rx,
            lastBurstMs: -1 / 0,
            pending: new Array(bx.length).fill(0),
            fire: Fx(xx, Hx, Ox)
          }, this.smokes.push(Kx), null !== Kx.fire && (dx(xx, Kx.fire, ux(rx)), this.shownFireFrame = -1)), Kx.endMs = rx + 6e3, this.smokes.length > 4) {
          const Hx = this.smokes.reduce(((xx, Hx) => Hx.endMs < xx.endMs ? Hx : xx));
          Qx(xx, Hx), this.smokes.splice(this.smokes.indexOf(Hx), 1)
        }
        rx - Kx.lastBurstMs >= 300 && (Kx.lastBurstMs = rx, bx.forEach(((xx, Hx) => {
          Kx.pending[Hx] += xx.style.count
        })))
      }
      onAfterRender(xx, Hx) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Ox = performance.now();
        this.smokes = this.smokes.filter((Hx => {
          const [rx, Kx, hx] = Hx.pos, cx = Ox < Hx.endMs && xx.getBlockId(rx, Kx, hx) === Hx.uJ;
          return cx || Qx(xx, Hx), cx
        }));
        const rx = ux(Ox);
        if (rx !== this.shownFireFrame) {
          this.shownFireFrame = rx;
          for (const Hx of this.smokes) null !== Hx.fire && dx(xx, Hx.fire, rx)
        }
        if (!xx.particlesEnabled()) {
          for (const xx of this.smokes) xx.pending.fill(0);
          return
        }
        const Kx = Math.min(Hx, 250) / 1e3;
        for (const hx of this.smokes) {
          const [Hx, rx, cx] = hx.pos;
          if (0 !== xx.getBlockId(Hx, rx + 1, cx)) {
            hx.pending.fill(0);
            continue
          }
          const Jx = (hx.endMs - Ox) / 6e3,
            tx = this.centre;
          tx[0] = Hx + .5, tx[1] = rx + 1.275, tx[2] = cx + .5, bx.forEach(((Hx, Ox) => {
            hx.pending[Ox] += Hx.perSecond * Jx * Kx;
            const rx = Math.floor(hx.pending[Ox]);
            rx > 0 && this.emit(xx, Ox, tx, rx) && (hx.pending[Ox] -= rx)
          }))
        }
      }
      dispose(xx) {
        for (const Ox of this.smokes) Qx(xx, Ox);
        this.smokes = [];
        for (const Ox of null !== (Hx = this.puffers) && void 0 !== Hx ? Hx : []) {
          var Hx;
          Ox.dispose()
        }
        this.puffers = null
      }
      emit(xx, Hx, Ox, rx) {
        return this.puffers ??= bx.map((xx => {
          let {
            style: Hx,
            perSecond: Ox
          } = xx;
          const rx = (Hx.count / .3 + Ox) * Hx.life[1];
          return new Px.c(Hx, Math.ceil(4 * rx), Gx)
        })), this.puffers[Hx].emit(xx, Ox, this.renderFrame, rx)
      }
    }

    function Qx(xx, Hx) {
      null !== Hx.fire && (xx.disposeGameMesh(Hx.fire), Hx.fire = null)
    }

    function mx() {
      let xx;
      const Hx = new Mx;
      return {
        onCreate(Hx) {
          xx = Hx
        },
        onReceivedMessageFromServer(Ox, rx) {
          Ox === cx.G && Hx.start(xx, rx)
        },
        onAfterRender(Ox) {
          Hx.onAfterRender(xx, Ox)
        },
        onClose() {
          Hx.dispose(xx)
        }
      }
    }
    var sx = Ox(212),
      nx = Ox(41511),
      lx = Ox(41538),
      ex = Ox(41544);
    class px {
      constructor(xx, Hx, Ox) {
        this.api = xx, this.wearer = Hx, this.name = Ox, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new ex.d, this.shown = !1, this.raised = 0
      }
      update(xx) {
        var Hx;
        const Ox = (0, nx.h)(this.name);
        if (!Ox) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Ox.model && this.madeFrom.scale === Ox.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Ox.model, Ox.scale), this.madeFrom = Ox, !this.model)) return void this.raiseNametag(0);
        if (!(xx.drawn && !xx.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const rx = this.motion.step({
          dt: xx.dt,
          feet: xx.feet,
          heading: xx.heading,
          headTopY: xx.headTopY,
          tuning: Ox,
          timeS: xx.timeS
        });
        this.model.setPose(rx.pos, rx.yaw + Math.PI), this.model.setClip(null !== (Hx = rx.clip) && void 0 !== Hx ? Hx : null);
        const Kx = rx.seated ? Ox : null;
        Kx !== this.perchedWith && (this.perchedWith = Kx, this.model.setPerch(Kx && {
          ih: this.wearer,
          offset: Kx.perchOffset,
          yaw: Kx.yawOffset
        })), this.setShown(!0), this.raiseNametag(Ox.nametagRaise)
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(xx) {
        xx !== this.raised && (this.raised = xx, this.api.setNametagOffset(this.wearer, xx))
      }
      freeModel() {
        var xx;
        null === (xx = this.model) || void 0 === xx || xx.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setShown(xx) {
        this.model && xx !== this.shown && (this.shown = xx, this.model.setVisible(xx))
      }
    }
    class Ex {
      constructor(xx, Hx) {
        this.api = xx, this.name = Hx, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(xx) {
        const Hx = (0, nx.f)(this.name);
        if (Hx !== this.madeFrom && this.stop(), !Hx) return;
        const Ox = xx.ownFirstPerson ? Hx.ownInFirstPerson : xx.drawn;
        if (Ox) {
          const {
            centre: Ox
          } = this;
          if ((0, ex.h)(Ox, xx.feet, Hx.offset, Math.sin(xx.heading), Math.cos(xx.heading)), this.particles) this.particles.moveTo(Ox, this.half);
          else {
            const xx = (0, lx.d)(Hx);
            this.half = xx.half, this.particles = this.api.createParticles(xx.opts, {
              pos: Ox,
              half: xx.half
            }), this.madeFrom = Hx, this.emitting = !0
          }
        }
        this.particles && Ox !== this.emitting && (this.emitting = Ox, this.particles.setEmitRate(Ox ? Hx.particles.emitRate : 0))
      }
      stop() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const Rx = .25,
      Ux = 48,
      qx = 4,
      Lx = 24,
      Vx = 12,
      wx = .6,
      Bx = 1 / sx.i.playerEyeToHeightRatio;

    function Zx(xx, Hx, Ox) {
      const rx = xx.filter((xx => xx[Hx] <= Ux));
      return rx.sort(((xx, Ox) => xx[Hx] - Ox[Hx])), new Set(rx.slice(0, Ox).map((xx => xx.id)))
    }

    function gx() {
      let xx;
      const Hx = new Map;
      let Ox = 0,
        rx = 0;
      const Kx = [0, 0, 0],
        hx = {
          feet: Kx,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function cx(xx) {
        var Hx, Ox;
        null === (Hx = xx.pet) || void 0 === Hx || Hx.dispose(), null === (Ox = xx.aura) || void 0 === Ox || Ox.stop()
      }

      function Jx(Hx, Ox) {
        var rx, cx;
        const {
          id: Jx
        } = Hx, tx = xx.readDrawnPosition(Jx, Kx) ? xx.getDrawnHeading(Jx) : null, Sx = null === tx ? null : xx.getDrawnEyeHeight(Jx);
        if (null === tx || null === Sx) hx.drawn = !1, hx.ownFirstPerson = !1;
        else {
          const Hx = Ox.cameraPosition;
          hx.heading = tx, hx.headTopY = Kx[1] + Sx * Bx, hx.drawn = xx.isAlive(Jx) && xx.isEntityDrawn(Jx), hx.ownFirstPerson = xx.isLocalPlayer(Jx) && xx.isAlive(Jx) && Math.hypot(Hx[0] - Kx[0], Hx[1] - Kx[1] - Sx, Hx[2] - Kx[2]) < wx
        }
        null === (rx = Hx.pet) || void 0 === rx || rx.update(hx), null === (cx = Hx.aura) || void 0 === cx || cx.update(hx)
      }
      return {
        onCreate(Hx) {
          xx = Hx
        },
        onAfterRender(tx, Sx) {
          const Dx = tx / 1e3;
          rx += Dx, Ox -= Dx, Ox <= 0 && (Ox = Rx, function(Ox) {
            const rx = [];
            for (const cx of xx.getPlayerIds()) {
              const hx = xx.getPlayerCosmetics(cx),
                Jx = void 0 !== (null === hx || void 0 === hx ? void 0 : hx.pet) && (0, nx.h)(hx.pet) ? hx.pet : null,
                tx = void 0 !== (null === hx || void 0 === hx ? void 0 : hx.aura) && (0, nx.f)(hx.aura) ? hx.aura : null;
              if (null === Jx && null === tx || !xx.readDrawnPosition(cx, Kx)) continue;
              const Sx = Math.hypot(Kx[0] - Ox[0], Kx[1] - Ox[1], Kx[2] - Ox[2]),
                Dx = Hx.get(cx);
              rx.push({
                id: cx,
                pet: Jx,
                aura: tx,
                petDist: null === Jx ? 1 / 0 : Sx - (null !== Dx && void 0 !== Dx && Dx.pet ? qx : 0),
                auraDist: null === tx ? 1 / 0 : Sx - (null !== Dx && void 0 !== Dx && Dx.aura ? qx : 0)
              })
            }
            const hx = Zx(rx, "petDist", Lx),
              Jx = xx.particlesEnabled() ? Zx(rx, "auraDist", Vx) : new Set,
              tx = new Set;
            for (const {
                id: Kx,
                pet: cx,
                aura: jx
              }
              of rx) {
              var Sx, Dx, ox;
              const Ox = null !== (Sx = Hx.get(Kx)) && void 0 !== Sx ? Sx : {
                  id: Kx,
                  pet: null,
                  aura: null
                },
                rx = hx.has(Kx) ? cx : null,
                Nx = Jx.has(Kx) ? jx : null;
              var ix, Xx, Ix;
              (null === (Dx = Ox.pet) || void 0 === Dx ? void 0 : Dx.name) !== rx ? (null === (ix = Ox.pet) || void 0 === ix || ix.dispose(), Ox.pet = null === rx ? null : new px(xx, Kx, rx)) : null === (Xx = Ox.pet) || void 0 === Xx || Xx.refreshNametag(), (null === (ox = Ox.aura) || void 0 === ox ? void 0 : ox.name) !== Nx && (null === (Ix = Ox.aura) || void 0 === Ix || Ix.stop(), Ox.aura = null === Nx ? null : new Ex(xx, Nx)), (Ox.pet || Ox.aura) && (Hx.set(Kx, Ox), tx.add(Kx))
            }
            for (const [xx, Kx] of Hx) tx.has(xx) || (cx(Kx), Hx.delete(xx))
          }(Sx.cameraPosition)), hx.dt = Dx, hx.timeS = rx;
          for (const xx of Hx.values()) Jx(xx, Sx)
        },
        onClose() {
          for (const xx of Hx.values()) cx(xx);
          Hx.clear()
        }
      }
    }
    var Cx = Ox(10197);
    const kx = "skyblockLoot",
      yx = "autoPickupClick";
    var vx = Ox(2011);

    function xH(xx, Hx) {
      return [{
        timeFraction: 0,
        minColor: [255 * xx[0], 255 * xx[1], 255 * xx[2], 1],
        maxColor: [255 * Hx[0], 255 * Hx[1], 255 * Hx[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const HH = [0, 0, 0],
      OH = {
        texture: "glint",
        mipmaps: !1,
        ji: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: HH,
        dir2: HH,
        blendMode: hx.c.OneOne
      },
      rH = {
        ...OH,
        colorGradients: xH([1, .88, .38], [1, .65, .15])
      },
      KH = {
        ...OH,
        colorGradients: xH([.55, .95, 1], [.9, 1, 1])
      },
      hH = [.5, .5, .5],
      cH = {
        texture: "glint",
        mipmaps: !1,
        ji: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: xH([1, .12, .12], [1, .35, .2]),
        blendMode: hx.c.OneOne
      };
    class JH {
      constructor() {
        this.drops = new Map
      }
      ko(xx, Hx) {
        if ("overflowFlash" === Hx.kind) {
          const [Ox, rx, Kx] = Hx.position, hx = xx.createParticles(cH, {
            pos: [Ox, rx, Kx],
            half: hH
          });
          return hx.emit(18), void hx.stop()
        }
        this.drops.has(Hx.itemId) || this.drops.set(Hx.itemId, {
          owner: Hx.owner,
          cosmetic: Hx.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      xi(xx) {
        if (0 === this.drops.size) return;
        const Hx = performance.now(),
          Ox = xx.getCameraPosition();
        let rx = 0;
        for (const hx of this.drops.values()) null !== hx.particles && rx++;
        for (const [hx, cx] of this.drops) {
          const Jx = xx.getPositionView(hx);
          if (null === Jx) {
            var Kx;
            if (cx.seen || Hx - cx.markedAt > 5e3) null !== cx.particles && rx--, null === (Kx = cx.particles) || void 0 === Kx || Kx.stop(), this.drops.delete(hx);
            continue
          }
          cx.cosmetic || !xx.isLocalPlayer(cx.owner) || cx.pickupDelayCleared || (xx.clearPickupDelay(hx), cx.pickupDelayCleared = !0);
          const tx = cx.lastPosition,
            Sx = cx.seen && (Jx[0] - tx[0]) ** 2 + (Jx[1] - tx[1]) ** 2 + (Jx[2] - tx[2]) ** 2 > 4e-4,
            Dx = (Jx[0] - Ox[0]) ** 2 + (Jx[1] - Ox[1]) ** 2 + (Jx[2] - Ox[2]) ** 2 < 2025;
          cx.seen = !0, tx[0] = Jx[0], tx[1] = Jx[1], tx[2] = Jx[2], Sx && (cx.lastMovingAt = Hx), null !== cx.particles && (!Dx || Hx - cx.lastMovingAt > 500) && (cx.particles.stop(), cx.particles = null, rx--), Sx && Dx && null === cx.particles && rx < 32 && (cx.particles = xx.createParticles(cx.cosmetic ? KH : rH, {
            pos: Jx
          }), rx++), null !== cx.particles && (cx.particles.moveTo(Jx), cx.particles.setEmitRate(Sx ? 12 : 0)), !Sx && null === cx.particles && Hx - Math.max(cx.lastMovingAt, cx.markedAt) > 2e3 && this.drops.delete(hx)
        }
      }
      dispose() {
        for (const Hx of this.drops.values()) {
          var xx;
          null === (xx = Hx.particles) || void 0 === xx || xx.stop()
        }
        this.drops.clear()
      }
    }
    const tH = new Set;

    function SH() {
      let xx;
      const Hx = new JH;
      return {
        onCreate(Hx) {
          xx = Hx
        },
        onReceivedMessageFromServer(Ox, rx) {
          if (Ox === kx) Hx.ko(xx, rx);
          else if (Ox === yx) {
            const xx = rx,
              Hx = `${xx.id}|${xx.value}`;
            tH.has(Hx) || (tH.add(Hx), (0, vx.h)({
              id: xx.id,
              value: xx.value
            }))
          }
        },
        xi() {
          Hx.xi(xx)
        },
        onClose() {
          Hx.dispose()
        }
      }
    }

    function DH(xx, Hx, Ox, rx) {
      return {
        cosmeticCompanions: gx(),
        dialogue: ax(rx.localPlayerId),
        fishing: Ax(rx.localPlayerId),
        furnaceSmoke: mx(),
        ironChest: Kx(),
        localBlockBroken: (0, Cx.e)(),
        magnetLoot: SH()
      }
    }

    function oH(xx, Hx) {
      for (const Kx of [xx, ...null !== Hx && void 0 !== Hx ? Hx : []]) try {
        var Ox;
        null === Kx || void 0 === Kx || null === (Ox = Kx.onClose) || void 0 === Ox || Ox.call(Kx)
      } catch (rx) {
        console.error("Error in client onClose callback", rx)
      }
    }
  },
  10197: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      g: () => Kx
    });
    var rx = Ox(21);
    const Kx = "localBlockBroken";

    function hx() {
      return {
        onPlayerChangeBlock(xx, Hx, Ox, hx, cx, Jx) {
          "Air" === Jx && rx.j.ao(Kx)
        }
      }
    }
  },
  41529: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      c: () => hx
    });
    const rx = 1 / .6,
      Kx = {
        kind: "smokePuff"
      };
    class hx {
      constructor(xx, Hx, Ox) {
        this.style = xx, this.ji = Hx, this.half = Ox, this.particles = null, this.lastFrame = -1
      }
      emit(xx, Hx, Ox) {
        let hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return Ox !== this.lastFrame && (this.lastFrame = Ox, this.particles || (this.particles = xx.createParticles(function(xx, Hx) {
          const [
            [Ox, hx, cx],
            [Jx, tx, Sx]
          ] = xx.colours;
          return {
            texture: xx.soft ? Kx : "square_particle",
            ji: Hx,
            minLifeTime: xx.life[0] / rx,
            maxLifeTime: xx.life[1] / rx,
            minEmitPower: xx.power[0] * rx,
            maxEmitPower: xx.power[1] * rx,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            emitRate: 0,
            gravity: [0, xx.lift * rx * rx, 0],
            dir1: [-xx.spread, 1, -xx.spread],
            dir2: [xx.spread, 1, xx.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ox, hx, cx, xx.alpha],
              maxColor: [Jx, tx, Sx, xx.alpha]
            }, {
              timeFraction: 1,
              minColor: [Ox, hx, cx, 0],
              maxColor: [Jx, tx, Sx, 0]
            }],
            blendMode: xx.blendMode
          }
        }(this.style, this.ji), {
          pos: Hx,
          half: this.half
        })), this.particles.moveTo(Hx, this.half), this.particles.emit(hx), !0)
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
      }
    }
  },
  6013: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      f: () => rx,
      j: () => hx,
      l: () => tx,
      m: () => cx
    });
    const rx = ["sine", "triangle", "square", "sawtooth"],
      Kx = 55,
      hx = {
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

    function cx(xx) {
      return "string" !== typeof xx ? xx : Object.hasOwn(hx, xx) ? hx[xx] : null
    }

    function Jx(xx, Hx, Ox) {
      return Math.min(Ox, Math.max(Hx, xx))
    }

    function tx(xx) {
      const Hx = Jx(xx.durationMs, 10, 500),
        Ox = Jx(xx.attackMs, 0, Hx),
        {
          intonation: Kx
        } = xx;
      return {
        waveform: rx.includes(xx.waveform) ? xx.waveform : "sine",
        pitchHz: Jx(xx.pitchHz, 20, 4e3),
        glideSemitones: Jx(xx.glideSemitones, -24, 24),
        durationMs: Hx,
        attackMs: Ox,
        releaseMs: Jx(xx.releaseMs, 0, Hx - Ox),
        lowpassHz: null === xx.lowpassHz ? null : Jx(xx.lowpassHz, 20, 2e4),
        volume: Jx(xx.volume, 0, 2),
        intonation: {
          variationSemitones: Jx(Kx.variationSemitones, 0, 6),
          declineSemitones: Jx(Kx.declineSemitones, 0, 12),
          questionRiseSemitones: Jx(Kx.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Jx(Kx.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Jx(xx.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);