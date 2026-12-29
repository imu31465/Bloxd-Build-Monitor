export const id = 36;
export const ids = [36];
export const modules = {
  43058: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      i: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(26),
      Tk = Ck(1994);
    const wk = "crouchKeyHint";

    function ik(kk) {
      Sk.k.Xd(wk, kk)
    }

    function Gk() {
      const [kk, ek] = (0, Xk.useState)(!1), Ck = (0, Xk.useRef)(null);
      return (0, Tk.h)("crouchKeyHint", (kk => {
        null !== Ck.current && clearTimeout(Ck.current), ek(kk > 0), Ck.current = kk > 0 ? setTimeout((() => {
          ek(!1)
        }), kk) : null
      })), (0, Xk.useEffect)((() => () => {
        null !== Ck.current && clearTimeout(Ck.current)
      }), []), kk
    }
  },
  66152: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk,
      c: () => Xk,
      g: () => ik,
      k: () => Sk,
      l: () => wk
    });
    const Xk = 1.001,
      Sk = .501,
      Tk = .025,
      wk = .75;
    const ik = .08,
      Gk = 4;

    function Vk() {
      const kk = Sk,
        ek = Tk,
        Ck = kk - ek / 2,
        Xk = (2 * kk - 2 * ek) / (2 * Gk - 1),
        wk = [];
      for (const Sk of [-Ck, Ck])
        for (const Tk of [-Ck, Ck])
          for (let Ck = 0; Ck < Gk; Ck++) {
            const ik = -kk + ek + Xk * (2 * Ck + .5);
            wk.push([Xk, ek, ek, ik, Sk, Tk]), wk.push([ek, Xk, ek, Sk, ik, Tk]), wk.push([ek, ek, Xk, Sk, Tk, ik])
          }
      for (const Sk of [-Ck, Ck])
        for (const kk of [-Ck, Ck])
          for (const Xk of [-Ck, Ck]) wk.push([ek, ek, ek, Sk, kk, Xk]);
      return wk
    }
  },
  55333: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      g: () => wk
    });
    var Xk = Ck(4162);

    function Sk(kk) {
      return void 0 === kk ? void 0 : [kk[0], kk[1], kk[2]]
    }

    function Tk(kk) {
      const ek = kk.particles;
      return {
        opts: {
          texture: ek.texture,
          capacity: ek.capacity,
          minLifeTime: ek.minLifeTime,
          maxLifeTime: ek.maxLifeTime,
          minSize: ek.minSize,
          maxSize: ek.maxSize,
          minEmitPower: ek.minEmitPower,
          maxEmitPower: ek.maxEmitPower,
          emitRate: ek.emitRate,
          gravity: Sk(ek.gravity),
          dir1: Sk(ek.dir1),
          dir2: Sk(ek.dir2),
          colorGradients: ek.colorGradients,
          blendMode: ek.blendMode
        },
        half: [ek.width / 2, ek.height / 2, ek.depth / 2]
      }
    }

    function wk(kk, ek) {
      const Ck = Ck => {
        switch (kk.blendMode) {
          case Xk.c.OneOne:
            return [Ck[0] * ek, Ck[1] * ek, Ck[2] * ek, Ck[3]];
          case Xk.c.Multiply:
            return [255 - (255 - Ck[0]) * ek, 255 - (255 - Ck[1]) * ek, 255 - (255 - Ck[2]) * ek, Ck[3]];
          default:
            return [Ck[0], Ck[1], Ck[2], Ck[3] * ek]
        }
      };
      return {
        ...kk,
        colorGradients: kk.colorGradients.map((kk => ({
          ...kk,
          minColor: Ck(kk.minColor),
          ...kk.maxColor && {
            maxColor: Ck(kk.maxColor)
          }
        })))
      }
    }
  },
  8671: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      i: () => dk
    });
    var Xk = Ck(8679),
      Sk = Ck(21);
    const Tk = .25,
      wk = .85,
      ik = .02,
      Gk = .01;

    function Vk(kk, ek, Ck, Xk, Sk, Tk, ik) {
      const {
        waveform: Gk,
        pitchHz: Vk,
        attackMs: Yk,
        releaseMs: dk,
        lowpassHz: uk
      } = Ck, Kk = Sk + Xk.durationMs / 1e3, Qk = Vk * 2 ** (Xk.semitones / 12), Jk = kk.createOscillator();
      Jk.type = Gk, Jk.frequency.setValueAtTime(Qk, Sk), Jk.frequency.exponentialRampToValueAtTime(Qk * 2 ** (Xk.glideSemitones / 12), Kk);
      const Pk = Sk + Math.min(Yk, Xk.durationMs) / 1e3,
        xk = kk.createGain();
      xk.gain.setValueAtTime(0, Sk), xk.gain.linearRampToValueAtTime(Tk, Pk), xk.gain.linearRampToValueAtTime(Tk * wk, Math.max(Pk, Kk - dk / 1e3)), xk.gain.linearRampToValueAtTime(0, Kk);
      const ck = [Jk];
      if (null !== uk) {
        const ek = kk.createBiquadFilter();
        ek.type = "lowpass", ek.frequency.value = uk, ck.push(ek)
      }
      ck.push(xk, ek);
      for (let wk = 1; wk < ck.length; wk++) ck[wk - 1].connect(ck[wk]);
      return Jk.onended = () => {
        for (const kk of ck.slice(0, -1)) kk.disconnect();
        ik()
      }, Jk.start(Sk), Jk.stop(Kk), Jk
    }

    function Yk(kk, ek, Ck, Xk, Sk, wk) {
      if (0 === Xk.length) return wk(), () => {};
      const Yk = Tk * Ck.volume * Sk,
        dk = kk.createGain();
      dk.connect(ek);
      const uk = kk.currentTime + ik,
        Kk = new Set;
      for (const Tk of Xk) {
        const ek = Vk(kk, dk, Ck, Tk, uk + Tk.atMs / 1e3, Yk * Tk.level, (() => {
          Kk.delete(ek), 0 === Kk.size && (dk.disconnect(), wk())
        }));
        Kk.add(ek)
      }
      return () => {
        const ek = kk.currentTime;
        dk.gain.setTargetAtTime(0, ek, Gk);
        for (const kk of Kk) try {
          kk.stop(ek + 5 * Gk)
        } catch {}
      }
    }

    function dk(kk, ek) {
      var Ck;
      const Tk = Xk.Howler.ctx,
        wk = Xk.Howler.masterGain;
      if (!Tk || !wk || !Sk.b.get("soundOnFromAd")) return () => {};
      const ik = Xk.Howler;
      return null === (Ck = ik._autoResume) || void 0 === Ck || Ck.call(ik), Yk(Tk, wk, kk, ek, Sk.b.get("soundVolume"), (() => {
        var kk;
        null === (kk = ik._autoSuspend) || void 0 === kk || kk.call(ik)
      }))
    }
  },
  66129: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      closeClientGame: () => xC,
      createDefaultClientPlugins: () => PC
    });
    var Xk = Ck(156);

    function Sk() {
      let kk;
      return {
        onCreate(ek) {
          kk = ek
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(ek, Ck, Sk, Tk, wk, ik) {
          var Gk, Vk;
          if ("Iron Chest" !== kk.getMetaInfo(wk).rootName) return;
          if (!kk.hasEffect(ek, "Thief")) return;
          const Yk = kk.getBlockData(Ck, Sk, Tk);
          return kk.getPlayerDbId(ek) !== (null === Yk || void 0 === Yk || null === (Gk = Yk.persisted) || void 0 === Gk || null === (Vk = Gk.shared) || void 0 === Vk ? void 0 : Vk.ownerDbId) ? (kk.sendMessage(ek, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Xk.x.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Tk = Ck(4162),
      wk = Ck(758);
    const ik = 8.4,
      Gk = 1e-4,
      Vk = .15,
      Yk = .04,
      dk = [.12, .04, .12],
      uk = 26,
      Kk = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: Gk,
        maxLifeTime: Gk,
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
        blendMode: Tk.c.Standard
      },
      Qk = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: uk,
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
        blendMode: Tk.c.Standard
      },
      Jk = [0, 0, 0],
      Pk = [0, 0, 0];

    function xk(kk) {
      const ek = new Map;
      let Ck = null;

      function Xk(kk) {
        var ek, Ck;
        null === (ek = kk.bubbles) || void 0 === ek || ek.stop(), null === (Ck = kk.fish) || void 0 === Ck || Ck.stop()
      }

      function Sk(Ck) {
        if (!Ck.readDrawnPosition(kk, Pk)) {
          for (const kk of ek.values()) {
            var Xk;
            null === (Xk = kk.bubbles) || void 0 === Xk || Xk.setEmitRate(0)
          }
          return
        }
        const Sk = performance.now();
        for (const [kk, wk] of ek) {
          var Tk;
          if (null === (Tk = wk.bubbles) || void 0 === Tk || Tk.setEmitRate(0), !Ck.readDrawnPosition(kk, Jk)) continue;
          if (!((Jk[0] - Pk[0]) ** 2 + (Jk[1] - Pk[1]) ** 2 + (Jk[2] - Pk[2]) ** 2 < 900)) continue;
          const ek = Math.max(0, wk.biteAt - Sk),
            Xk = wk.approachDurationMs > 0 ? Math.min(1, 1 - ek / wk.approachDurationMs) : 1,
            Gk = (wk.approachDurationMs - ek) / 1e3,
            xk = wk.phase + .25 * Math.sin(1.7 * Gk + wk.phase),
            ck = Math.min(wk.approachDurationMs / 3e3 * 2.8, ik) * (1 - Xk) * (1 + .15 * Math.sin(2.1 * Gk + wk.phase)),
            Ak = Math.min(1, 4 * (1 - Xk)),
            yk = (.45 * Math.sin(4.1 * Gk + wk.phase) + .18 * Math.sin(9.7 * Gk + 2 * wk.phase)) * Ak,
            Uk = Jk[0] + Math.cos(xk) * ck - Math.sin(xk) * yk,
            Rk = Math.ceil(wk.surfaceY),
            lk = Jk[2] + Math.sin(xk) * ck + Math.cos(xk) * yk,
            {
              fishAt: pk,
              bubblesAt: nk
            } = wk;
          pk[0] = nk[0] = Uk, pk[1] = Rk + Vk, nk[1] = Rk + Yk, pk[2] = nk[2] = lk, wk.fish ??= Ck.createParticles(Kk, {
            pos: pk
          }), wk.fish.moveTo(pk), wk.fish.emit(1), wk.bubbles ??= Ck.createParticles(Qk, {
            pos: nk,
            half: dk
          }), wk.bubbles.moveTo(nk), wk.bubbles.setEmitRate(uk + 32 * (.5 + .5 * Math.sin(9 * Gk + wk.phase)) ** 4 + 13 * Xk)
        }
      }
      return {
        onCreate(kk) {
          Ck = kk
        },
        onAfterRender() {
          Ck && Sk(Ck)
        },
        onClose() {
          for (const kk of ek.values()) Xk(kk);
          ek.clear(), Ck = null
        },
        onReceivedMessageFromServer(kk, Ck) {
          if (kk !== wk.w) return;
          const {
            hookId: Sk,
            waiting: Tk
          } = Ck;
          if (Tk) ek.has(Sk) || ek.set(Sk, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Tk.remainingMs,
            approachDurationMs: Tk.durationMs,
            surfaceY: Tk.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const kk = ek.get(Sk);
            kk && Xk(kk), ek.delete(Sk)
          }
        }
      }
    }
    var ck = Ck(8671),
      Ak = Ck(8662);

    function yk(kk) {
      let ek, Ck = null,
        Xk = null;
      const Sk = () => {
        var kk;
        null === (kk = Xk) || void 0 === kk || kk(), Xk = null
      };
      return {
        onCreate(Xk) {
          ek = Xk, Ck = ek.getClientOption(kk, "dialogue")
        },
        onAfterRender() {
          if (!ek) return;
          const Tk = ek.getClientOption(kk, "dialogue");
          if (Tk === Ck) return;
          if (Ck = Tk, Sk(), !Tk || !1 === Tk.animateIn) return;
          const {
            plan: wk,
            synth: ik
          } = (0, Ak.i)(Tk);
          ik && (Xk = (0, ck.i)(ik, wk.blips))
        },
        onClose: Sk
      }
    }
    var Uk = Ck(10673),
      Rk = Ck(66135);
    const lk = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      pk = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      nk = [0, 1, 2, 0, 2, 3];

    function fk(kk, ek, Ck) {
      var Xk;
      let [Sk, Tk, wk] = ek;
      if (kk.hasPackModel("Furnace")) return null;
      const ik = ((null !== (Xk = kk.getMetaInfo(Ck).rot) && void 0 !== Xk ? Xk : 1) - 1) * Math.PI / 2,
        Gk = Math.PI + ik,
        Vk = Math.cos(Gk),
        Yk = Math.sin(Gk),
        dk = [];
      for (const [Qk, Jk] of lk) dk.push(Qk * Vk, Jk, -Qk * Yk);
      const uk = {
          positions: dk,
          indices: nk,
          uvs: pk
        },
        Kk = [Sk + .5 + .51 * Math.sin(ik), Tk + .375, wk + .5 + .51 * Math.cos(ik)];
      return kk.createGameMesh(uk, {
        kind: "furnaceFire"
      }, Kk)
    }

    function Zk(kk) {
      return Math.floor(kk / 200) % 3
    }

    function ak(kk, ek, Ck) {
      kk.setGameMesh(ek, {
        uvOffset: [0, Ck / 3]
      })
    }
    const qk = [.12, .025, .12],
      bk = Uk.c,
      rk = [{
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
          blendMode: Tk.c.Standard,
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
          blendMode: Tk.c.Add,
          soft: !1
        },
        perSecond: 6
      }];

    function Mk(kk, ek) {
      var Ck;
      const Xk = kk.getMetaInfo(ek);
      return "Furnace" === Xk.rootName ? null !== (Ck = Xk.rot) && void 0 !== Ck ? Ck : 1 : null
    }
    class jk {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(kk, ek) {
        const Ck = kk.getBlockId(ek[0], ek[1], ek[2]),
          Xk = Mk(kk, Ck);
        if (null === Xk) return;
        const Sk = performance.now();
        let Tk = this.smokes.find((kk => kk.pos[0] === ek[0] && kk.pos[1] === ek[1] && kk.pos[2] === ek[2] && kk.rot === Xk));
        if (Tk || (Tk = {
            pos: [ek[0], ek[1], ek[2]],
            rot: Xk,
            endMs: Sk,
            lastBurstMs: -1 / 0,
            pending: new Array(rk.length).fill(0),
            fire: fk(kk, ek, Ck)
          }, this.smokes.push(Tk), null !== Tk.fire && (ak(kk, Tk.fire, Zk(Sk)), this.shownFireFrame = -1)), Tk.endMs = Sk + bk, this.smokes.length > 4) {
          const ek = this.smokes.reduce(((kk, ek) => ek.endMs < kk.endMs ? ek : kk));
          Lk(kk, ek), this.smokes.splice(this.smokes.indexOf(ek), 1)
        }
        Sk - Tk.lastBurstMs >= 300 && (Tk.lastBurstMs = Sk, rk.forEach(((kk, ek) => {
          Tk.pending[ek] += kk.style.count
        })))
      }
      onAfterRender(kk, ek) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Ck = performance.now();
        this.smokes = this.smokes.filter((ek => {
          const [Xk, Sk, Tk] = ek.pos, wk = Ck < ek.endMs && Mk(kk, kk.getBlockId(Xk, Sk, Tk)) === ek.rot;
          return wk || Lk(kk, ek), wk
        }));
        const Xk = Zk(Ck);
        if (Xk !== this.shownFireFrame) {
          this.shownFireFrame = Xk;
          for (const ek of this.smokes) null !== ek.fire && ak(kk, ek.fire, Xk)
        }
        if (!kk.particlesEnabled()) {
          for (const kk of this.smokes) kk.pending.fill(0);
          return
        }
        const Sk = Math.min(ek, 250) / 1e3;
        for (const Tk of this.smokes) {
          const [ek, Xk, wk] = Tk.pos;
          if (0 !== kk.getBlockId(ek, Xk + 1, wk)) {
            Tk.pending.fill(0);
            continue
          }
          const ik = (Tk.endMs - Ck) / bk,
            Gk = this.centre;
          Gk[0] = ek + .5, Gk[1] = Xk + 1.275, Gk[2] = wk + .5, rk.forEach(((ek, Ck) => {
            Tk.pending[Ck] += ek.perSecond * ik * Sk;
            const Xk = Math.floor(Tk.pending[Ck]);
            Xk > 0 && this.emit(kk, Ck, Gk, Xk) && (Tk.pending[Ck] -= Xk)
          }))
        }
      }
      dispose(kk) {
        for (const Ck of this.smokes) Lk(kk, Ck);
        this.smokes = [];
        for (const Ck of null !== (ek = this.puffers) && void 0 !== ek ? ek : []) {
          var ek;
          Ck.dispose()
        }
        this.puffers = null
      }
      emit(kk, ek, Ck, Xk) {
        return this.puffers ??= rk.map((kk => {
          let {
            style: ek,
            perSecond: Ck
          } = kk;
          const Xk = (ek.count / .3 + Ck) * ek.life[1];
          return new Rk.e(ek, Math.ceil(4 * Xk), qk)
        })), this.puffers[ek].emit(kk, Ck, this.renderFrame, Xk)
      }
    }

    function Lk(kk, ek) {
      null !== ek.fire && (kk.disposeGameMesh(ek.fire), ek.fire = null)
    }

    function zk() {
      let kk;
      const ek = new jk;
      return {
        onCreate(ek) {
          kk = ek
        },
        onReceivedMessageFromServer(Ck, Xk) {
          Ck === wk.A && ek.start(kk, Xk)
        },
        onAfterRender(Ck) {
          ek.onAfterRender(kk, Ck)
        },
        onClose() {
          ek.dispose(kk)
        }
      }
    }
    var hk = Ck(900),
      Dk = Ck(54938),
      Ek = Ck(40164),
      sk = Ck(145),
      Ik = Ck(3502),
      tk = Ck(5040);
    const Wk = {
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
      Hk = ["hat", "head"];
    class vk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = kk, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.rM = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(kk) {
        var ek;
        const {
          feet: Ck,
          heading: Xk,
          tuning: Sk
        } = kk, Tk = Math.min(Math.max(kk.dt, 0), .1), {
          pose: wk,
          rM: ik,
          target: Gk
        } = this;
        if (this.started && Tk > 0) {
          const kk = Math.hypot(Ck[0] - this.lastFeet[0], Ck[1] - this.lastFeet[1], Ck[2] - this.lastFeet[2]);
          this.speed += (kk / Tk - this.speed) * Math.min(Tk / .15, 1)
        }
        this.lastFeet[0] = Ck[0], this.lastFeet[1] = Ck[1], this.lastFeet[2] = Ck[2];
        const Vk = this.speed > .3;
        this.stillS = Vk ? 0 : this.stillS + Tk;
        const Yk = this.stillS >= .6 && !this.tricking(Sk) ? "perched" : "flying";
        "flying" === Yk && "perched" === wk.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Tk, this.stepTrick(Sk, "flying" === Yk && Vk && this.sinceTakeOffS >= .4, Tk), wk.mode = Yk, wk.moving = Vk;
        const dk = Math.sin(Xk),
          uk = Math.cos(Xk);
        "perched" === Yk ? (gk(Gk, Ck, Sk.perchOffset, dk, uk), Gk[1] += kk.headTopY - Ck[1]) : (gk(Gk, Ck, Sk.followOffset, dk, uk), Gk[1] += function(kk, ek) {
          return kk.bobAmplitude * Math.sin(2 * Math.PI * kk.bobHz * ek)
        }(Sk, kk.timeS));
        const {
          pos: Kk
        } = wk, Qk = Math.hypot(Gk[0] - Kk[0], Gk[1] - Kk[1], Gk[2] - Kk[2]);
        if (!this.started || Qk > 8 || "perched" === Yk && (this.perchLocked || Qk < .05)) this.perchLocked = this.started && "perched" === Yk, Kk[0] = Gk[0], Kk[1] = Gk[1], Kk[2] = Gk[2], ik[0] = ik[1] = ik[2] = 0;
        else {
          const kk = Sk.followStiffness;
          for (let ek = 0; ek < 3; ek++) ik[ek] += (kk * kk * (Gk[ek] - Kk[ek]) - 2 * kk * ik[ek]) * Tk, Kk[ek] += ik[ek] * Tk
        }
        const Jk = Xk + Sk.yawOffset;
        var Pk;
        return this.started ? wk.yaw += ((Pk = Jk - wk.yaw) - 2 * Math.PI * Math.round(Pk / (2 * Math.PI))) * Math.min(8 * Tk, 1) : wk.yaw = Jk, this.started = !0, wk.seated = "perched" === Yk && this.perchLocked, wk.clip = null === (ek = Sk.clips) || void 0 === ek ? void 0 : ek[this.qX(Yk, Sk)], wk
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(kk) {
        return void 0 !== kk.trick && this.trickS < kk.trick.lengthS
      }
      stepTrick(kk, ek, Ck) {
        var Xk;
        this.trickS += Ck;
        const {
          trick: Sk
        } = kk;
        Sk && void 0 !== (null === (Xk = kk.clips) || void 0 === Xk ? void 0 : Xk.trick) && ek && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Sk)), this.untilTrickS -= Ck, this.untilTrickS <= 0 && !this.tricking(kk) && (this.trickS = 0, this.untilTrickS = this.trickGap(Sk)))
      }
      trickGap(kk) {
        let {
          minGapS: ek,
          maxGapS: Ck
        } = kk;
        return ek + (Ck - ek) * this.random()
      }
      qX(kk, ek) {
        return "perched" === kk ? this.perchLocked ? "perch" : "land" : this.tricking(ek) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function mk(kk, ek) {
      let Ck = tk.g;
      for (const Xk of Hk) {
        const Sk = kk[Xk];
        if (void 0 === Sk) continue;
        const Tk = (0, sk.e)(Wk[Xk], Sk);
        void 0 !== Tk && Tk > Ck && !Ok((0, sk.e)(Ik.b[Xk], Sk), ek) && (Ck = Tk)
      }
      return (Ck - tk.g) / 64
    }

    function Ok(kk, ek) {
      var Ck;
      const Xk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.attachments) && void 0 !== Ck ? Ck : [];
      return Xk.length > 0 && Xk.every((kk => {
        var Ck, Xk;
        return null !== (Ck = null === (Xk = kk.hideOnArmourPartsEquip) || void 0 === Xk ? void 0 : Xk.some(ek)) && void 0 !== Ck && Ck
      }))
    }

    function gk(kk, ek, Ck, Xk, Sk) {
      const [Tk, wk, ik] = Ck;
      kk[0] = ek[0] + Tk * Sk + ik * Xk, kk[1] = ek[1] + wk, kk[2] = ek[2] - Tk * Xk + ik * Sk
    }
    var Nk = Ck(55333);
    class Bk {
      constructor(kk, ek, Ck) {
        this.api = kk, this.wearer = ek, this.name = Ck, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new vk, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new ee(kk, {
          local: !1
        })
      }
      update(kk) {
        var ek;
        const Ck = (0, Ek.i)(this.name);
        if (!Ck) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Ck.model && this.madeFrom.scale === Ck.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Ck.model, Ck.scale), this.madeFrom = Ck, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(kk.opacity), !kk.petShown) return this.trail.update(this.trailOf(Ck, kk.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Xk = this.motion.step({
          dt: kk.dt,
          feet: kk.feet,
          heading: kk.heading,
          headTopY: kk.headTopY + this.rise,
          tuning: Ck,
          timeS: kk.timeS
        });
        this.model.setPose(Xk.pos, Xk.yaw + Math.PI), this.model.setClip(null !== (ek = Xk.clip) && void 0 !== ek ? ek : null);
        const Sk = Xk.seated && kk.onDrawnHead ? Ck : null;
        Sk !== this.perchedWith && (this.perchedWith = Sk, this.setPerch()), this.setShown(!0), this.raiseNametag(Ck.nametagRaise + this.rise), this.trail.update(this.trailOf(Ck, kk.opacity), "flying" === Xk.mode && Xk.moving ? Xk.pos : null, Xk.yaw)
      }
      allowTrail(kk) {
        this.trailAllowed = kk
      }
      wearOver(kk) {
        kk !== this.rise && (this.rise = kk, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(kk, ek) {
        return this.trailAllowed && kk.trail ? ke(kk.trail, ek) : null
      }
      raiseNametag(kk) {
        kk !== this.raised && (this.raised = kk, this.api.setNametagOffset(this.wearer, kk))
      }
      freeModel() {
        var kk;
        null === (kk = this.model) || void 0 === kk || kk.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var kk;
        const ek = this.perchedWith;
        var Ck;
        if (!ek) return void(null === (Ck = this.model) || void 0 === Ck || Ck.setPerch(null));
        const [Xk, Sk, Tk] = ek.perchOffset;
        null === (kk = this.model) || void 0 === kk || kk.setPerch({
          nX: this.wearer,
          offset: [Xk, Sk + this.rise, Tk],
          yaw: ek.yawOffset
        })
      }
      setShown(kk) {
        this.model && kk !== this.shown && (this.shown = kk, this.model.setVisible(kk))
      }
    }
    const Fk = new WeakMap;

    function ke(kk, ek) {
      if (ek >= 1) return kk;
      let Ck = Fk.get(kk);
      Ck || (Ck = new Map, Fk.set(kk, Ck));
      let Xk = Ck.get(ek);
      return Xk || (Xk = {
        particles: (0, Nk.g)(kk.particles, ek),
        offset: kk.offset
      }, Ck.set(ek, Xk)), Xk
    }
    class ee {
      constructor(kk, ek) {
        this.api = kk, this.opts = ek, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== ek;
        if (kk !== this.madeFrom && this.stop(), !kk) return;
        const Sk = Xk && null !== ek;
        if (ek) {
          const {
            centre: Xk
          } = this;
          if (gk(Xk, ek, kk.offset, Math.sin(Ck), Math.cos(Ck)), this.particles) this.particles.moveTo(Xk, this.half);
          else if (Sk) {
            const ek = (0, Nk.d)(kk);
            this.half = ek.half, this.particles = this.api.createParticles({
              ...ek.opts,
              isLocal: this.opts.local
            }, {
              pos: Xk,
              half: ek.half
            }), this.madeFrom = kk, this.emitting = !0
          }
        }
        this.particles && Sk !== this.emitting && (this.emitting = Sk, this.particles.setEmitRate(Sk ? kk.particles.emitRate : 0))
      }
      stop() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class Ce {
      constructor(kk, ek) {
        this.name = ek, this.particles = void 0, this.particles = new ee(kk, {
          local: !0
        })
      }
      update(kk) {
        const ek = (0, Ek.h)(this.name),
          Ck = null !== ek && kk.auraShown;
        this.particles.update(ek && ke(ek, kk.opacity), kk.placed ? kk.feet : null, kk.heading, Ck)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Xe = .25,
      Se = 48,
      oe = 4,
      Te = 24,
      we = 12,
      ie = 12,
      Ge = .6,
      Ve = 1 / hk.k.playerEyeToHeightRatio;

    function Ye(kk, ek, Ck) {
      const Xk = kk.filter((kk => kk[ek] <= Se));
      return Xk.sort(((kk, Ck) => kk[ek] - Ck[ek])), new Set(Xk.slice(0, Ck).map((kk => kk.id)))
    }

    function de() {
      let kk;
      const ek = new Map;
      let Ck = 0,
        Xk = 0;
      const Sk = [0, 0, 0],
        Tk = (0, Dk.e)();
      let wk = !1,
        ik = 0;
      const Gk = {
        feet: Sk,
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

      function Vk(kk) {
        var ek, Ck;
        null === (ek = kk.pet) || void 0 === ek || ek.dispose(), null === (Ck = kk.aura) || void 0 === Ck || Ck.stop()
      }

      function Yk(ek, Ck) {
        var Xk, Tk;
        const {
          id: wk
        } = ek, Vk = kk.readDrawnPosition(wk, Sk) ? kk.getDrawnHeading(wk) : null, Yk = null === Vk ? null : kk.getDrawnEyeHeight(wk);
        Gk.placed = null !== Vk && null !== Yk, Gk.petShown = !1, Gk.auraShown = !1;
        let dk = !1;
        if (null !== Vk && null !== Yk) {
          const Xk = Ck.cameraPosition;
          Gk.heading = Vk, Gk.headTopY = Sk[1] + Yk * Ve;
          const Tk = kk.isAlive(wk);
          if (dk = Tk && kk.isLocalPlayer(wk) && Math.hypot(Xk[0] - Sk[0], Xk[1] - Sk[1] - Yk, Xk[2] - Sk[2]) < Ge, Gk.onDrawnHead = !dk, dk) Gk.heading = Ck.cameraHeading, Gk.petShown = null !== ek.pet && kk.showOwnInFirstPerson(ek.pet.name), Gk.auraShown = null !== ek.aura && kk.showOwnInFirstPerson(ek.aura.name);
          else {
            const Ck = Tk && kk.isEntityDrawn(wk);
            Gk.petShown = Ck, Gk.auraShown = Ck, Ck && (ek.opacity = kk.getServerOpacity(wk))
          }
        }
        Gk.opacity = dk ? 1 : ek.opacity, null === (Xk = ek.pet) || void 0 === Xk || Xk.update(Gk), null === (Tk = ek.aura) || void 0 === Tk || Tk.update(Gk), ik += (ek.pet && Gk.petShown ? 1 : 0) + (ek.aura && Gk.auraShown ? 1 : 0)
      }
      return {
        onCreate(ek) {
          kk = ek
        },
        onAfterRender(dk, uk) {
          const Kk = dk / 1e3;
          Xk += Kk, Ck -= Kk, Ck <= 0 && (Ck = Xe, function(Ck) {
            const Xk = [];
            (0, Dk.c)(Tk);
            for (const wk of kk.getPlayerIds()) {
              const ik = kk.getPlayerCosmetics(wk);
              if (!ik || !kk.readDrawnPosition(wk, Sk)) continue;
              const Gk = (0, Ek.d)(ik, "pet"),
                Vk = (0, Ek.d)(ik, "aura"),
                Yk = Math.hypot(Sk[0] - Ck[0], Sk[1] - Ck[1], Sk[2] - Ck[2]);
              if (Yk <= Se && kk.isAlive(wk) && (kk.isLocalPlayer(wk) || kk.isEntityDrawn(wk)) && (0, Dk.p)(Tk, ik, null !== Vk, null !== Gk), null === Gk && null === Vk) continue;
              const dk = ek.get(wk);
              Xk.push({
                id: wk,
                pet: Gk,
                aura: Vk,
                rise: null === Gk ? 0 : mk(ik, (ek => kk.isArmourPartWorn(wk, ek))),
                petDist: null === Gk ? 1 / 0 : Yk - (null !== dk && void 0 !== dk && dk.pet ? oe : 0),
                auraDist: null === Vk ? 1 / 0 : Yk - (null !== dk && void 0 !== dk && dk.aura ? oe : 0)
              })
            }
            const ik = Ye(Xk, "petDist", Te),
              Gk = kk.particlesEnabled(),
              Yk = Gk ? Ye(Xk, "auraDist", we) : new Set,
              dk = Gk ? Ye(Xk.filter((kk => {
                var ek;
                return null !== kk.pet && ik.has(kk.id) && void 0 !== (null === (ek = (0, Ek.i)(kk.pet)) || void 0 === ek ? void 0 : ek.trail)
              })), "petDist", ie) : new Set,
              uk = new Set;
            for (const {
                id: Sk,
                pet: Tk,
                aura: wk,
                rise: Vk
              }
              of Xk) {
              var Kk, Qk, Jk, Pk, xk;
              const Ck = null !== (Kk = ek.get(Sk)) && void 0 !== Kk ? Kk : {
                  id: Sk,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                Xk = ik.has(Sk) ? Tk : null,
                Gk = Yk.has(Sk) ? wk : null;
              var ck, Ak, yk;
              (null === (Qk = Ck.pet) || void 0 === Qk ? void 0 : Qk.name) !== Xk ? (null === (ck = Ck.pet) || void 0 === ck || ck.dispose(), Ck.pet = null === Xk ? null : new Bk(kk, Sk, Xk)) : null === (Ak = Ck.pet) || void 0 === Ak || Ak.refreshNametag(), null === (Jk = Ck.pet) || void 0 === Jk || Jk.wearOver(Vk), null === (Pk = Ck.pet) || void 0 === Pk || Pk.allowTrail(dk.has(Sk)), (null === (xk = Ck.aura) || void 0 === xk ? void 0 : xk.name) !== Gk && (null === (yk = Ck.aura) || void 0 === yk || yk.stop(), Ck.aura = null === Gk ? null : new Ce(kk, Gk)), (Ck.pet || Ck.aura) && (ek.set(Sk, Ck), uk.add(Sk))
            }
            for (const [kk, Sk] of ek) uk.has(kk) || (Vk(Sk), ek.delete(kk));
            wk = !0
          }(uk.cameraPosition)), Gk.dt = Kk, Gk.timeS = Xk, ik = 0;
          for (const kk of ek.values()) Yk(kk, uk);
          wk && (wk = !1, (0, Dk.h)(Tk, ik))
        },
        onClose() {
          for (const kk of ek.values()) Vk(kk);
          ek.clear()
        }
      }
    }
    var ue = Ck(13630),
      Ke = Ck(10567),
      Qe = Ck(66139),
      Je = Ck(10657),
      Pe = Ck(1788),
      xe = Ck(2736),
      ce = Ck(21),
      Ae = Ck(2792),
      ye = Ck(1935),
      Ue = Ck(43058),
      Re = Ck(2728),
      le = Ck(1753),
      pe = Ck(26),
      ne = Ck(34);
    const fe = 10,
      Ze = "glassJoinCount",
      ae = "glassCrouchTipSeen",
      qe = 5e3,
      be = 2e3,
      re = 3,
      Me = 3e5;
    let je = !1,
      Le = null,
      ze = !1,
      he = 0;

    function De() {
      return je || !0 !== ne.f.getItem(ae) || (je = !0), je
    }

    function Ee() {
      je = !0, ne.f.setItem(ae, !0)
    }

    function se(kk) {
      De() || ("separate" !== kk ? (Le ??= Number(ne.f.getItem(Ze)) || 0, Le < fe && (Le++, ne.f.setItem(Ze, Le)), Le < fe || ze || !1 === Ae.c.values.canCrouch || Ie() || (ze = !0, (0, le.r)(Pe.G, {
        maxAgeMs: Me
      }).then((kk => {
        !0 !== kk || De() || Ie() ? ze = !1 : function() {
          if (function() {
              if (ce.b.get("isTouchScreen")) return pe.k.Xd("showBottomMessage", {
                message: [{
                  translationKey: "glassTip:crouchTouch"
                }],
                timeoutLength: qe,
                type: "Warning",
                raised: !0
              }), (0, Ue.e)(qe), !0;
              const kk = function() {
                var kk;
                if ((0, ye.m)()) return "";
                const ek = null === (kk = Re.t.crouch) || void 0 === kk ? void 0 : kk.find((kk => !(0, xe.g)(kk) && "ControlLeft" !== kk && "ControlRight" !== kk));
                return (0, Re.l)(null !== ek && void 0 !== ek ? ek : (0, Re.m)("crouch"))
              }();
              return pe.k.Xd("showBottomMessage", {
                message: [kk ? {
                  translationKey: "glassTip:crouchKey",
                  params: {
                    key: kk
                  }
                } : {
                  translationKey: "glassTip:crouch"
                }],
                timeoutLength: qe,
                type: "Warning"
              }), !1
            }()) {
            const kk = (0, pe.l)("showBottomMessage", (() => {
                clearTimeout(ek), kk(), (0, Ue.e)(0)
              })),
              ek = setTimeout(kk, qe)
          }
          const kk = (0, pe.l)("showBottomMessage", (() => {
              clearTimeout(ek), kk(), he++, he >= re && Ee(), ze = !1
            })),
            ek = setTimeout((() => {
              kk(), Ie() || Ee(), ze = !1
            }), be)
        }()
      })))) : Ee())
    }

    function Ie() {
      return ce.b.get("isUiHiddenByCamera") || ce.b.get("isUiHiddenByPostMatch")
    }

    function te(kk) {
      let ek;
      return {
        onCreate(kk) {
          ek = kk
        },
        onPlayerChangeBlock(Ck, Xk, Sk, Tk, wk, ik) {
          if (Ck !== kk || !(ik in Ke.h)) return;
          const Gk = (0, Ke.k)(ik);
          if (void 0 === (0, Qe.u)(Gk) || 0 !== (0, Qe.j)(Gk)) return;
          const Vk = (0, Qe.g)(Gk),
            Yk = (0, Qe.h)(Gk);
          if (0 === (Vk & Yk)) return void se("separate");
          Je.j.some(((kk, Ck) => {
            let [wk, ik, dk] = kk;
            const uk = ek.getBlockId(Xk + wk, Sk + ik, Tk + dk);
            return 0 !== (Vk & Yk & 1 << Ck) && (0, Qe.C)(Gk, uk) && 0 !== ((0, Qe.g)(uk) & 1 << (0, Je.r)(Ck))
          })) && se("joined")
        }
      }
    }
    const We = "skyblockLoot",
      He = "autoPickupClick";
    var ve = Ck(2367);

    function me(kk, ek) {
      return [{
        timeFraction: 0,
        minColor: [255 * kk[0], 255 * kk[1], 255 * kk[2], 1],
        maxColor: [255 * ek[0], 255 * ek[1], 255 * ek[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Oe = [0, 0, 0],
      ge = {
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
        dir1: Oe,
        dir2: Oe,
        blendMode: Tk.c.OneOne
      },
      Ne = {
        ...ge,
        colorGradients: me([1, .88, .38], [1, .65, .15])
      },
      Be = {
        ...ge,
        colorGradients: me([.55, .95, 1], [.9, 1, 1])
      },
      Fe = [.5, .5, .5],
      kC = {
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
        colorGradients: me([1, .12, .12], [1, .35, .2]),
        blendMode: Tk.c.OneOne
      };
    class eC {
      constructor() {
        this.drops = new Map
      }
      Rd(kk, ek) {
        if ("overflowFlash" === ek.kind) {
          const [Ck, Xk, Sk] = ek.position, Tk = kk.createParticles(kC, {
            pos: [Ck, Xk, Sk],
            half: Fe
          });
          return Tk.emit(18), void Tk.stop()
        }
        this.drops.has(ek.itemId) || this.drops.set(ek.itemId, {
          owner: ek.owner,
          cosmetic: ek.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      pd(kk) {
        if (0 === this.drops.size) return;
        const ek = performance.now(),
          Ck = kk.getCameraPosition();
        let Xk = 0;
        for (const Tk of this.drops.values()) null !== Tk.particles && Xk++;
        for (const [Tk, wk] of this.drops) {
          const ik = kk.getPositionView(Tk);
          if (null === ik) {
            var Sk;
            if (wk.seen || ek - wk.markedAt > 5e3) null !== wk.particles && Xk--, null === (Sk = wk.particles) || void 0 === Sk || Sk.stop(), this.drops.delete(Tk);
            continue
          }
          wk.cosmetic || !kk.isLocalPlayer(wk.owner) || wk.pickupDelayCleared || (kk.clearPickupDelay(Tk), wk.pickupDelayCleared = !0);
          const Gk = wk.lastPosition,
            Vk = wk.seen && (ik[0] - Gk[0]) ** 2 + (ik[1] - Gk[1]) ** 2 + (ik[2] - Gk[2]) ** 2 > 4e-4,
            Yk = (ik[0] - Ck[0]) ** 2 + (ik[1] - Ck[1]) ** 2 + (ik[2] - Ck[2]) ** 2 < 2025;
          wk.seen = !0, Gk[0] = ik[0], Gk[1] = ik[1], Gk[2] = ik[2], Vk && (wk.lastMovingAt = ek), null !== wk.particles && (!Yk || ek - wk.lastMovingAt > 500) && (wk.particles.stop(), wk.particles = null, Xk--), Vk && Yk && null === wk.particles && Xk < 32 && (wk.particles = kk.createParticles(wk.cosmetic ? Be : Ne, {
            pos: ik
          }), Xk++), null !== wk.particles && (wk.particles.moveTo(ik), wk.particles.setEmitRate(Vk ? 12 : 0)), !Vk && null === wk.particles && ek - Math.max(wk.lastMovingAt, wk.markedAt) > 2e3 && this.drops.delete(Tk)
        }
      }
      dispose() {
        for (const ek of this.drops.values()) {
          var kk;
          null === (kk = ek.particles) || void 0 === kk || kk.stop()
        }
        this.drops.clear()
      }
    }
    const CC = new Set;

    function XC() {
      let kk;
      const ek = new eC;
      return {
        onCreate(ek) {
          kk = ek
        },
        onReceivedMessageFromServer(Ck, Xk) {
          if (Ck === We) ek.Rd(kk, Xk);
          else if (Ck === He) {
            const kk = Xk,
              ek = `${kk.id}|${kk.value}`;
            CC.has(ek) || (CC.add(ek), (0, ve.f)({
              id: kk.id,
              value: kk.value
            }))
          }
        },
        pd() {
          ek.pd(kk)
        },
        onClose() {
          ek.dispose()
        }
      }
    }
    var SC = Ck(66141),
      oC = Ck(43284);
    const TC = "worldBuilderSelection";
    var wC = Ck(66152),
      iC = Ck(66154);
    const GC = .06,
      VC = .02,
      YC = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      dC = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      uC = (wC.k + VC) / wC.k,
      KC = (0, wC.b)().map((kk => {
        let [ek, Ck, Xk, Sk, Tk, wk] = kk;
        return [ek * uC, Ck * uC, Xk * uC, Sk * uC, Tk * uC, wk * uC]
      })),
      QC = [{
        rgb: [1, .45, .35],
        alpha: wC.l
      }, {
        rgb: [.35, .65, 1],
        alpha: wC.l
      }];

    function JC() {
      let kk, ek = [];
      const Ck = [null, null];

      function Sk(ek, Xk) {
        const Sk = Ck[ek];
        null !== Sk ? kk.setGameMesh(Sk, Xk ? {
          anchor: Xk,
          visible: !0
        } : {
          visible: !1
        }) : Xk && (Ck[ek] = (0, iC.q)(kk, KC, QC[ek], Xk))
      }
      return {
        onCreate(ek) {
          kk = ek
        },
        onReceivedMessageFromServer(Ck, Tk) {
          Ck === TC && function(Ck) {
            let [Tk, wk] = Ck;
            for (const Xk of ek) kk.disposeGameMesh(Xk);
            if (ek = [], Tk && wk) {
              const {
                low: Ck,
                high: Sk
              } = (0, Xk.Nb)(Tk, wk), ik = [Sk[0] + 1, Sk[1] + 1, Sk[2] + 1], Gk = [(Ck[0] + ik[0]) / 2, (Ck[1] + ik[1]) / 2, (Ck[2] + ik[2]) / 2], Vk = [ik[0] - Ck[0] + 2 * VC, ik[1] - Ck[1] + 2 * VC, ik[2] - Ck[2] + 2 * VC];
              ek = [(0, iC.m)(kk, [
                [Gk, Vk]
              ], dC), (0, iC.m)(kk, (0, iC.u)(Ck, ik, GC), YC)]
            }
            Sk(0, Tk), Sk(1, (0, oC.i)(Tk, wk) ? null : wk)
          }(Tk)
        }
      }
    }

    function PC(kk, ek, Ck, Xk) {
      return {
        cosmeticCompanions: de(),
        dialogue: yk(Xk.localPlayerId),
        fishing: xk(Xk.localPlayerId),
        furnaceSmoke: zk(),
        glassCrouchTip: te(Xk.localPlayerId),
        ironChest: Sk(),
        lavaParticles: (0, SC.d)(Xk.localPlayerId),
        localBlockBroken: (0, ue.d)(),
        magnetLoot: XC(),
        worldBuilderSelection: JC()
      }
    }

    function xC(kk, ek) {
      for (const Sk of [kk, ...null !== ek && void 0 !== ek ? ek : []]) try {
        var Ck;
        null === Sk || void 0 === Sk || null === (Ck = Sk.onClose) || void 0 === Ck || Ck.call(Sk)
      } catch (Xk) {
        console.error("Error in client onClose callback", Xk)
      }
    }
  },
  66154: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      f: () => wk,
      j: () => ik,
      k: () => Vk,
      m: () => dk,
      q: () => uk,
      u: () => Yk
    });
    const Xk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Sk = [0, 1, 2, 0, 2, 3],
      Tk = [4, 5];

    function wk(kk, ek, Ck, Xk, Sk) {
      for (let wk = 0; wk < 6; wk++) Tk.includes(wk) === Sk && Kk(kk, ek, Ck, Xk, wk)
    }

    function ik(kk, ek, Ck, Xk) {
      for (let Sk = 0; Sk < 6; Sk++) Kk(kk, ek, Ck, Xk, Sk)
    }

    function Gk(kk, ek, Ck, Xk, Sk) {
      for (let Tk = 0; Tk < 3; Tk++) {
        const [wk, Gk] = [(Tk + 1) % 3, (Tk + 2) % 3];
        for (const Vk of [-1, 1])
          for (const Yk of [-1, 1]) {
            const dk = [Ck[0], Ck[1], Ck[2]];
            dk[wk] += Vk * Xk[wk] / 2, dk[Gk] += Yk * Xk[Gk] / 2;
            const uk = [Sk, Sk, Sk];
            uk[Tk] = Xk[Tk] + Sk, ik(kk, ek, dk, uk)
          }
      }
    }

    function Vk(kk, ek, Ck, Tk, wk) {
      for (let ik = 0; ik < 6; ik++)
        for (const Gk of [0, 1]) {
          const [Vk, Yk, dk] = [Gk + 2, Gk + 1, (Gk + 3) % 4], uk = kk.length / 3;
          for (const [ek, Sk] of [
              [Gk, Yk],
              [Vk, Yk],
              [Vk, dk],
              [Gk, dk]
            ])
            for (let Gk = 0; Gk < 3; Gk++) {
              const Vk = Xk[3 * (4 * ik + ek) + Gk],
                Yk = Xk[3 * (4 * ik + Sk) + Gk];
              kk.push((Vk + (Yk - Vk) * wk) * Tk / 2 + Ck[Gk])
            }
          for (const kk of Sk) ek.push(uk + kk)
        }
    }

    function Yk(kk, ek, Ck) {
      const Xk = [ek[0] - kk[0], ek[1] - kk[1], ek[2] - kk[2]],
        Sk = [(kk[0] + ek[0]) / 2, (kk[1] + ek[1]) / 2, (kk[2] + ek[2]) / 2],
        Tk = [];
      for (let wk = 0; wk < 3; wk++) {
        const ik = (wk + 1) % 3,
          Gk = (wk + 2) % 3;
        for (const Vk of [kk[ik], ek[ik]])
          for (const Yk of [kk[Gk], ek[Gk]]) {
            const kk = [0, 0, 0],
              ek = [Ck, Ck, Ck];
            kk[wk] = Sk[wk], ek[wk] = Xk[wk] + Ck, kk[ik] = Vk, kk[Gk] = Yk, Tk.push([kk, ek])
          }
      }
      return Tk
    }

    function dk(kk, ek, Ck) {
      const Xk = ek[0][0],
        Sk = [],
        Tk = [];
      for (const [wk, Gk] of ek) ik(Sk, Tk, [wk[0] - Xk[0], wk[1] - Xk[1], wk[2] - Xk[2]], Gk);
      return kk.createGameMesh({
        positions: Sk,
        indices: Tk
      }, Ck, Xk)
    }

    function uk(kk, ek, Ck, Xk) {
      const Sk = [],
        Tk = [];
      for (const [wk, Gk, Vk, Yk, dk, uk] of ek) ik(Sk, Tk, [Yk + .5, dk + .5, uk + .5], [wk, Gk, Vk]);
      return kk.createGameMesh({
        positions: Sk,
        indices: Tk
      }, Ck, Xk)
    }

    function Kk(kk, ek, Ck, Tk, wk) {
      let [ik, Gk, Vk] = Ck, [Yk, dk, uk] = Tk;
      const Kk = kk.length / 3;
      for (let Sk = 4 * wk; Sk < 4 * wk + 4; Sk++) kk.push(Xk[3 * Sk] * Yk / 2 + ik, Xk[3 * Sk + 1] * dk / 2 + Gk, Xk[3 * Sk + 2] * uk / 2 + Vk);
      for (const Xk of Sk) ek.push(Kk + Xk)
    }
  },
  13630: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      e: () => Sk
    });
    var Xk = Ck(26);
    const Sk = "localBlockBroken";

    function Tk() {
      return {
        onPlayerChangeBlock(kk, ek, Ck, Tk, wk, ik) {
          "Air" === ik && Xk.k.Xd(Sk)
        }
      }
    }
  },
  43284: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return null === kk || null === ek ? kk === ek : kk[0] === ek[0] && kk[1] === ek[1] && kk[2] === ek[2]
    }

    function Sk(kk) {
      return [kk[0] + .5, kk[1] + .5, kk[2] + .5]
    }
    Ck.d(ek, {
      e: () => Sk,
      i: () => Xk
    })
  },
  66139: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => yk,
      e: () => Kk,
      g: () => dk,
      h: () => uk,
      j: () => Qk,
      l: () => Pk,
      m: () => Jk,
      q: () => xk,
      s: () => ck,
      u: () => Yk,
      y: () => Ak
    });
    var Xk = Ck(10567),
      Sk = Ck(10657),
      Tk = Ck(10665),
      wk = Ck(10668);
    let ik;

    function Gk(kk, ek, Ck) {
      return 64 * (kk - 1 + Number(kk === Tk.n && void 0 !== Ck && (0, Tk.Z)(ek, Ck))) + ek
    }

    function Vk() {
      if (ik) return ik;
      let kk = 0;
      for (const Sk of Object.keys(Xk.h)) kk = Math.max(kk, Xk.h[Sk].id);
      const ek = {
          rootOf: new Uint16Array(kk + 1),
          maskOf: new Int8Array(kk + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(kk + 1),
          fixedOf: new Uint8Array(kk + 1),
          paneAxisOf: new Uint8Array(kk + 1),
          paneRootOf: new Uint16Array(kk + 1),
          paneArmsOf: new Uint8Array(kk + 1),
          paneSheetOf: new Uint8Array(kk + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(kk + 1)
        },
        Ck = (kk, Ck, Sk, wk, ik, Vk, Yk) => {
          const dk = (0, Xk.k)(ik);
          ek.paneAxisOf[dk] = Sk, ek.paneRootOf[dk] = kk, Sk === Tk.n && (ek.paneArmsOf[dk] = wk & Tk.c), ek.paneSheetOf[dk] = null !== Yk && void 0 !== Yk ? Yk : 0, ek.lookOf[dk] = Ck, Vk && (ek.rootOf[dk] = kk, ek.maskOf[dk] = wk, ek.joinableOf[dk] = Sk === Tk.n ? 0 : (0, Tk.M)(Sk));
          let uk = ek.paneVariants.get(kk);
          uk || (uk = [], ek.paneVariants.set(kk, uk)), uk[Gk(Sk, wk, Yk)] = dk
        },
        Vk = (kk, ek, Xk, Sk, wk) => {
          const ik = (0, Tk.P)(Xk);
          for (const Gk of (0, Tk.bb)(Xk) ? [ik, (0, Tk.hb)(ik)] : [(0, Tk.L)(Xk)]) Ck(kk, ek, Tk.n, Xk, (0, Tk.Y)(Sk, Tk.n, Xk, Gk), wk, Gk)
        };
      for (const wk of Object.keys(Xk.h)) {
        const kk = Xk.h[wk];
        if (Number.isNaN(Number(wk)) && "" === kk.meta.metaStr)
          if ((0, Sk.y)(wk, Xk.h)) {
            const ik = [];
            for (let Ck = 0; Ck <= Sk.e; Ck++) {
              const Tk = (0, Xk.k)((0, Sk.v)(wk, Ck));
              ik.push(Tk), ek.rootOf[Tk] = kk.id, ek.maskOf[Tk] = Ck, ek.joinableOf[Tk] = Sk.e, Tk !== kk.id && 0 !== Ck && (ek.lookOf[Tk] = kk.id)
            }
            ek.variants.set(kk.id, ik);
            const Gk = (0, Xk.k)((0, Tk.S)(wk), !0);
            if (null !== Gk) {
              for (const ek of [Tk.i, Tk.f])
                for (const Xk of (0, Tk.Q)(ek)) Ck(Gk, kk.id, ek, Xk, (0, Tk.Y)((0, Tk.S)(wk), ek, Xk), !0, ek);
              for (const ek of Tk.m)
                for (const Ck of Tk.t) Vk(Gk, kk.id, ek | Ck, (0, Tk.S)(wk), !0)
            }
          } else if ((0, Tk.fb)(wk)) {
          const ek = (0, Tk.S)(wk),
            Sk = (0, Xk.k)(ek, !0);
          if (null !== Sk) {
            for (const Xk of [Tk.i, Tk.f]) Ck(Sk, kk.id, Xk, 0, (0, Tk.jb)(ek, Xk), !1, Xk);
            for (const Ck of Tk.m) Vk(Sk, kk.id, Ck, ek, !1)
          }
        }
      }
      for (const Tk of Object.keys(Xk.h)) {
        var Yk;
        const kk = Xk.h[Tk];
        if (!Number.isNaN(Number(Tk)) || !0 !== kk.connectedTexture || !((0, wk.v)(Tk) in Xk.h)) continue;
        const Ck = (0, wk.r)(null !== (Yk = kk.texturePerSide) && void 0 !== Yk ? Yk : []),
          ik = [];
        for (let Gk = 0; Gk < 16; Gk++) {
          const Vk = (0, wk.u)(Ck, Gk),
            Yk = (0, Xk.k)((0, wk.x)(Tk, Vk, Ck));
          ik[Vk] = Yk, ek.rootOf[Yk] = kk.id, ek.maskOf[Yk] = Vk, ek.joinableOf[Yk] = Sk.e & ~Ck, ek.fixedOf[Yk] = Ck
        }
        ek.variants.set(kk.id, ik)
      }
      return ik = ek, ek
    }

    function Yk(kk) {
      return Vk().rootOf[kk] || void 0
    }

    function dk(kk) {
      var ek;
      return null !== (ek = Vk().maskOf[kk]) && void 0 !== ek ? ek : -1
    }

    function uk(kk) {
      var ek;
      return null !== (ek = Vk().joinableOf[kk]) && void 0 !== ek ? ek : 0
    }

    function Kk(kk) {
      var ek;
      return null !== (ek = Vk().fixedOf[kk]) && void 0 !== ek ? ek : 0
    }

    function Qk(kk) {
      var ek;
      return null !== (ek = Vk().paneAxisOf[kk]) && void 0 !== ek ? ek : 0
    }

    function Jk(kk) {
      return Vk().paneRootOf[kk] || void 0
    }

    function Pk(kk) {
      var ek;
      return null !== (ek = Vk().paneArmsOf[kk]) && void 0 !== ek ? ek : 0
    }

    function xk(kk) {
      return Vk().paneSheetOf[kk] || void 0
    }

    function ck(kk, ek, Ck, Xk) {
      var Sk;
      if (ek === Tk.n && (0, Tk.bb)(Ck) && void 0 === Xk) throw new Error(`The L of ${kk} with joins ${Ck} needs its sheet`);
      const wk = 0 === (Ck & ~(ek === Tk.n ? 63 : (0, Tk.M)(ek))) ? null === (Sk = Vk().paneVariants.get(kk)) || void 0 === Sk ? void 0 : Sk[Gk(ek, Ck, Xk)] : void 0;
      if (void 0 === wk) throw new Error(`No glass pane variant of ${kk} across ${ek} with joins ${Ck}`);
      return wk
    }

    function Ak(kk, ek) {
      const Ck = Yk(kk),
        Xk = Qk(kk);
      if (void 0 === Ck) throw new Error(`${kk} is no connected glass`);
      return 0 === Xk ? function(kk, ek) {
        var Ck;
        const Xk = null === (Ck = Vk().variants.get(kk)) || void 0 === Ck ? void 0 : Ck[ek];
        if (void 0 === Xk) throw new Error(`No connected glass variant of ${kk} with joins ${ek}`);
        return Xk
      }(Ck, ek) : ck(Ck, Xk, ek, xk(kk))
    }

    function yk(kk, ek) {
      const Ck = Yk(kk),
        Xk = Qk(kk);
      return void 0 !== Ck && Xk !== Tk.n && Yk(ek) === Ck && Qk(ek) === Xk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);