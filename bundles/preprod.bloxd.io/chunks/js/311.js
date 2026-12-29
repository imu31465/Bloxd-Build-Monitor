export const id = 311;
export const ids = [311];
export const modules = {
  45039: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => dk
    });
    var Xk = Ck(1644),
      Sk = Ck(1244);
    const Tk = "canvas gave no texture",
      wk = 8,
      ik = 5,
      Gk = "canvasTextureLines",
      Vk = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function Yk(kk) {
      try {
        var ek;
        const Ck = Number(null !== (ek = sessionStorage.getItem(Gk)) && void 0 !== ek ? ek : 0);
        return Ck < ("preview" === kk ? ik : wk) && (sessionStorage.setItem(Gk, String(Ck + 1)), !0)
      } catch {
        return !1
      }
    }

    function dk(kk) {
      var ek;
      let Ck = null === kk || void 0 === kk || null === (ek = kk.f6) || void 0 === ek ? void 0 : ek.call(kk);
      for (; void 0 !== Ck;) {
        var wk, ik;
        const [, ek, Gk, dk, uk, Kk] = null !== (wk = Vk.exec(Ck)) && void 0 !== wk ? wk : [];
        void 0 !== ek && Yk(ek) && (0, Xk.logClientLineFromEveryPage)(Tk, {
          ...(0, Sk.d)(),
          canvas: ek,
          what: Gk,
          why: dk,
          frames: uk,
          ms: Kk
        }), Ck = null === kk || void 0 === kk || null === (ik = kk.f6) || void 0 === ik ? void 0 : ik.call(kk)
      }
    }
  },
  45031: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      f: () => Tk
    });
    var Xk = Ck(3209),
      Sk = Ck(149);

    function Tk(kk, ek) {
      return null !== kk.gameSource && (0, Xk.p)(ek, kk.gameSource)
    }

    function wk(kk, ek) {
      if (null === kk.gameSource || "" === kk.gameSource || null === ek) return !0;
      const Ck = (0, Sk.k)(ek) ? (0, Sk.u)(ek) : null;
      return null !== Ck && Tk(kk, Ck)
    }
  },
  44943: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk
    });
    var Xk = Ck(422);

    function Sk(kk, ek) {
      const {
        width: Ck,
        height: Xk
      } = kk, Sk = 32 - Math.clz32(Math.max(Ck, Xk)), wk = Array.from({
        length: Sk
      }, ((kk, ek) => [Math.max(Ck >> ek, 1), Math.max(Xk >> ek, 1)])), ik = new Uint8Array(wk.reduce(((kk, ek) => {
        let [Ck, Xk] = ek;
        return kk + Ck * Xk * 4
      }), 0));
      let Gk = kk.pixels,
        Vk = wk[0],
        Yk = 0;
      for (const [dk, uk] of wk.entries()) {
        const kk = ik.subarray(Yk, Yk + uk[0] * uk[1] * 4);
        0 !== dk || ek ? Tk(Gk, Vk, kk, uk, ek) : kk.set(Gk), Gk = kk, Vk = uk, Yk += kk.length
      }
      return {
        width: Ck,
        height: Xk,
        texels: ik
      }
    }

    function Tk(kk, ek, Ck, Xk, Sk) {
      let [Tk, wk] = ek, [ik, Gk] = Xk;
      const Vk = new Float64Array(7),
        Yk = (ek, Ck, Xk, Sk) => {
          Vk.fill(0);
          for (let wk = Ck; wk < Sk; wk++)
            for (let Ck = ek; Ck < Xk; Ck++) {
              const ek = 4 * (wk * Tk + Ck),
                Xk = kk[ek + 3];
              Vk[3] += Xk;
              for (let Ck = 0; Ck < 3; Ck++) Vk[Ck] += kk[ek + Ck] * Xk, Vk[4 + Ck] += kk[ek + Ck]
            }
        },
        dk = (kk, ek, Ck) => Math.floor(Math.max(kk, 0) * Ck / ek),
        uk = (kk, ek, Ck) => Math.min(Math.ceil((Math.min(kk, ek - 1) + 1) * Ck / ek), Ck);
      for (let Kk = 0, Qk = 0; Kk < Gk; Kk++) {
        const [kk, ek] = [dk(Kk, Gk, wk), uk(Kk, Gk, wk)];
        for (let Xk = 0; Xk < ik; Xk++, Qk += 4) {
          const [Jk, Pk] = [dk(Xk, ik, Tk), uk(Xk, ik, Tk)], xk = (Pk - Jk) * (ek - kk);
          Yk(Jk, kk, Pk, ek);
          let [ck, Ak] = [Vk[3], 0];
          if (Ck[Qk + 3] = Math.round(ck / xk), 0 === ck) {
            const [kk, ek, Ck] = Vk.subarray(4);
            Sk && (Yk(dk(Xk - 2, ik, Tk), dk(Kk - 2, Gk, wk), uk(Xk + 2, ik, Tk), uk(Kk + 2, Gk, wk)), ck = Vk[3]), 0 === ck && (Vk.set([kk, ek, Ck], 4), [ck, Ak] = [xk, 4])
          }
          for (let kk = 0; kk < 3; kk++) Ck[Qk + kk] = Math.round(Vk[Ak + kk] / ck)
        }
      }
    }
    var wk = Ck(44948),
      ik = Ck(42676);
    async function Gk(kk) {
      const ek = await (0, wk.f)({
        Helmet: Ck(44985),
        Chestplate: Ck(44992),
        Gauntlets: Ck(44999),
        Leggings: Ck(45007),
        Boots: Ck(45011)
      } [Xk.c[kk]]);
      try {
        return (0, ik.s)(ek)
      } finally {
        ek.close()
      }
    }
    const Vk = new class {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gk,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.r,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wk.n;
        this.decode = kk, this.register = ek, this.registerWithLevels = Ck, this.decoded = new Map
      }
      warm() {
        for (let kk = 0; kk < Xk.c.length; kk++) this.part(kk).catch((ek => {
          console.warn(`The grayscale armour ${Xk.c[kk]} image didn't decode ahead of use`, ek)
        }))
      }
      async load(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: Tk,
          height: ik,
          pixels: Gk
        } = await this.part(kk), Vk = function(kk, ek) {
          const Ck = new Uint8ClampedArray(kk.length);
          for (let Xk = 0; Xk < kk.length; Xk += 4) Ck[Xk] = Math.round(kk[Xk] * ek[0] / 255), Ck[Xk + 1] = Math.round(kk[Xk + 1] * ek[1] / 255), Ck[Xk + 2] = Math.round(kk[Xk + 2] * ek[2] / 255), Ck[Xk + 3] = kk[Xk + 3];
          return Ck
        }(Gk, function(kk) {
          return [kk >>> 16 & 255, kk >>> 8 & 255, 255 & kk]
        }(ek)), Yk = null === Ck ? null : this.registerWithLevels((() => Sk({
          width: Tk,
          height: ik,
          pixels: new Uint8Array(Vk.buffer)
        }, Ck.bleed)));
        if (null !== Yk) return Yk;
        const dk = `grayscale armour ${Xk.c[kk]}`,
          uk = () => createImageBitmap(new ImageData(Vk, Tk, ik), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let Kk;
        try {
          Kk = await uk()
        } catch (Qk) {
          throw new wk.d("decode", dk, {
            cause: Qk
          })
        }
        return {
          id: this.register(Kk, new Uint8Array(Vk.buffer), uk, dk),
          width: Tk,
          height: ik
        }
      }
      part(kk) {
        const ek = this.decoded.get(kk);
        if (void 0 !== ek) return ek;
        const Ck = this.decode(kk).catch((ek => {
          throw this.decoded.delete(kk), ek instanceof wk.d ? ek : new wk.d("decode", `grayscale armour ${Xk.c[kk]}`, {
            cause: ek
          })
        }));
        return this.decoded.set(kk, Ck), Ck
      }
    }
  },
  44854: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk
    });
    var Xk = Ck(7568),
      Sk = Ck(1009),
      Tk = Ck(34),
      wk = Ck(1004),
      ik = Ck(6533),
      Gk = Ck(42433);
    const Vk = "webGpuHiddenKills";

    function Yk(kk, ek) {
      const Ck = kk;
      return {
        lastKillAt: "number" === typeof(null === Ck || void 0 === Ck ? void 0 : Ck.lastKillAt) && Number.isFinite(Ck.lastKillAt) && Ck.lastKillAt <= ek ? Ck.lastKillAt : null,
        restoresAt: Array.isArray(null === Ck || void 0 === Ck ? void 0 : Ck.restoresAt) ? Ck.restoresAt.filter((kk => "number" === typeof kk && kk > ek - 864e5 && kk <= ek)) : []
      }
    }
    const dk = new class {
      constructor(kk) {
        this.deps = kk, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          Xk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.enabled ??= this.deps.on();
        let Sk = null;
        "game" === Ck && (Sk = this.watch(ek, Xk), this.gameFrameAt = ek), this.frameAt = ek;
        const Tk = this.mark(ek, Ck),
          {
            u6: wk
          } = kk;
        return null === wk || void 0 === wk || wk(Tk), Sk
      }
      mark(kk, ek) {
        if (this.heldBack = null, this.frameHidden = !1, !this.enabled || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(kk) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== ek || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const Ck = this.deps.wallNow(),
          Xk = this.readLog(Ck);
        return this.restoredCount >= 3 ? this.heldBack = "max" : Xk.restoresAt.length >= 3 ? this.heldBack = "day" : null !== Xk.lastKillAt && Ck - Xk.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(kk) {
        return (null === this.log || Math.abs(kk - this.log.readAt) >= 1e3) && (this.log = {
          log: Yk(this.deps.readLog(), kk),
          readAt: kk
        }), this.log.log
      }
      noteKill(kk) {
        const ek = this.deps.wallNow(),
          {
            restoresAt: Ck
          } = Yk(this.deps.readLog(), ek),
          Xk = {
            lastKillAt: ek,
            restoresAt: kk ? [...Ck, ek] : Ck
          };
        this.log = {
          log: Xk,
          readAt: ek
        }, this.deps.writeLog(Xk)
      }
      watch(kk, ek) {
        const {
          unshown: Ck
        } = this;
        if (null !== Ck && null === this.due) {
          const Xk = this.deps.drewAt();
          null !== Xk && Xk > Ck.since ? this.unshown = null : ek && !this.deps.pageHidden() && null !== this.gameFrameAt && (Ck.shownMs += Math.min(Math.max(0, kk - this.gameFrameAt), 1e3), Ck.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const Xk = this.due;
        return null === Xk || null !== this.fellBack ? null : (this.fellBack = Xk, this.unshown = null, Xk)
      }
      lost(kk, ek) {
        var Ck, Sk;
        this.lossCount++;
        const Tk = !0 === this.enabled && !0 === (null === kk || void 0 === kk || null === (Ck = (Sk = kk).W8) || void 0 === Ck ? void 0 : Ck.call(Sk));
        var wk;
        (this.frameHidden && this.noteKill(Tk), Tk) ? (this.restoredCount++, this.unshown = {
          since: null !== (wk = this.frameAt) && void 0 !== wk ? wk : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== ek && (0, Xk.q)(ek) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return Tk
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var kk;
        return null !== (kk = this.fellBack) && void 0 !== kk ? kk : this.heldBack
      }
    }({
      on: ik.f,
      hidden: kk => "hidden" === (0, wk.g)((0, Sk.h)(), kk),
      restoresSkipped: () => (0, Gk.$)(),
      adapterRestoreLost: () => (0, Gk.Z)(),
      drewAt: () => (0, Sk.h)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, Sk.f)(),
      wallNow: () => Date.now(),
      readLog: () => Tk.f.getItem(Vk),
      writeLog: kk => {
        Tk.f.setItem(Vk, kk)
      }
    })
  },
  44934: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      h: () => yk,
      k: () => Pk,
      l: () => xk,
      m: () => Ak
    });
    var Xk = Ck(3577),
      Sk = Ck(1852),
      Tk = Ck(42610),
      wk = Ck(42663),
      ik = Ck(42661),
      Gk = Ck(44943),
      Vk = Ck(44948);
    const Yk = 396,
      dk = 1,
      uk = 2,
      Kk = 3,
      Qk = 1,
      Jk = 2,
      Pk = {
        Glb: 1,
        LifeformAtlas: 2,
        ArmourAtlas: 3,
        Cape: 4,
        GroupAtlas: 5,
        Particle: 6,
        AttachmentImage: 7,
        BlockImage: 8,
        GreyscaleArmour: 9
      },
      xk = {
        File: 0,
        Item: 1
      },
      ck = [15e3, 6e4];

    function Ak(kk) {
      (0, wk.q)().catch((() => {}));
      let ek = null;
      return {
        glbUrl: kk,
        lifeformAtlasUrl: async kk => (await (0, wk.q)()).lifeformAtlasUrl(kk),
        armourAtlasUrl: async () => (await Ck.e(9).then((() => Ck(40385)))).armourAtlasUrl,
        capeUrl: async kk => (await (0, wk.q)()).capeUrl(kk),
        attachmentImageUrl: async kk => (await (0, wk.q)()).attachmentImageUrl(kk),
        blockImageUrl: async kk => (await (0, wk.q)()).blockImageUrl(kk),
        groupAtlasUrl: async kk => (await (0, wk.q)()).groupAtlasUrl(kk),
        particleTextureUrl: async kk => (await (0, wk.q)()).particleTextureUrl(kk),
        particleItemUrl: async kk => (ek ??= Ck.e(53).then((() => Ck(56246))).catch((kk => {
          throw ek = null, kk
        })), (await ek).particleItemUrl(kk))
      }
    }
    class yk {
      constructor(kk, ek) {
        var Ck, Xk, Sk, Tk, Yk;
        let dk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = kk, this.onFailure = ek, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.pK = !1;
        const uk = null !== (Ck = dk.pace) && void 0 !== Ck ? Ck : ik.g,
          Kk = null !== (Xk = dk.load) && void 0 !== Xk ? Xk : (kk, ek, Ck, Xk) => (0, Vk.g)(this, kk, dk.fetchImage, ek, Ck, Xk);
        this.load = (kk, ek, Ck, Xk) => uk((() => Kk(kk, ek, Ck, Xk))), this.release = null !== (Sk = dk.release) && void 0 !== Sk ? Sk : kk => {
          (0, Vk.u)(this, kk)
        }, this.fetchFile = null !== (Tk = dk.fetchFile) && void 0 !== Tk ? Tk : kk => (0, wk.j)(kk), this.greyscaleArmour = null !== (Yk = dk.greyscaleArmour) && void 0 !== Yk ? Yk : Gk.c, this.onLateAnswer = dk.onLateAnswer
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      get lacksImage() {
        return this.failed.size > 0
      }
      glbWritten(kk, ek) {
        this.glbWrittenImages.set(kk, rk(ek))
      }
      glbTaken(kk, ek) {
        const Ck = this.glbWrittenImages.get(kk);
        this.glbWrittenImages.delete(kk), ek && this.setGlbImages(kk, void 0 !== Ck && Ck.length > 0 ? Ck : void 0)
      }
      setGlbImages(kk, ek) {
        var Ck;
        this.glbTakenCount.set(kk, (null !== (Ck = this.glbTakenCount.get(kk)) && void 0 !== Ck ? Ck : 0) + 1), void 0 === ek ? this.glbImages.delete(kk) : this.glbImages.set(kk, ek);
        const Xk = new Map;
        for (const Sk of [this.loading, this.late])
          for (const [ek, {
              key: Ck
            }] of Sk) Ck.kind === Pk.Glb && Ck.word === kk && Xk.set(ek, Ck);
        for (let Sk = this.ready.length - 1; Sk >= 0; Sk--) {
          const {
            key: ek,
            id: Ck
          } = this.ready[Sk];
          ek.kind === Pk.Glb && ek.word === kk && (this.ready.splice(Sk, 1), null !== Ck && (this.answered.delete(Ck), this.release(Ck)), Xk.set(Uk(ek), ek))
        }
        this.loadAgain(Xk.values())
      }
      onEvent(kk) {
        if (this.pK) return;
        const ek = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
        for (let Ck = 0; Ck + 8 <= kk.byteLength; Ck += 8) {
          const kk = ek.getUint8(Ck),
            Xk = ek.getUint32(Ck + 4, !0);
          if (kk === Kk) {
            this.onReleased(Xk);
            continue
          }
          const Sk = ek.getUint8(Ck + 3),
            Tk = 0 === (Sk & Qk) ? void 0 : {
              bleed: 0 !== (Sk & Jk)
            },
            wk = {
              kind: ek.getUint8(Ck + 1),
              index: ek.getUint8(Ck + 2),
              word: Xk,
              mips: Tk
            };
          kk === dk ? this.want(wk) : kk === uk && (this.loading.delete(Uk(wk)), this.forgetFailure(Uk(wk)))
        }
      }
      onReleased(kk) {
        const ek = this.answered.get(kk);
        if (this.answered.delete(kk), this.release(kk), void 0 !== ek) {
          for (const kk of this.answered.values())
            if (Uk(kk) === Uk(ek)) return;
          this.forgetFailure(Uk(ek))
        }
      }
      reload(kk, ek) {
        const Ck = Ck => kk.includes(Ck.kind) && (void 0 === ek || ek(Ck)),
          Xk = new Map;
        for (const Sk of this.answered.values()) Ck(Sk) && Xk.set(Uk(Sk), Sk);
        for (const Sk of [this.loading, this.late])
          for (const [kk, {
              key: ek
            }] of Sk) Ck(ek) && Xk.set(kk, ek);
        this.loadAgain(Xk.values())
      }
      loadAgain(kk) {
        for (const ek of kk) this.loading.delete(Uk(ek)), this.want(ek)
      }
      drain(kk) {
        if (null !== kk)
          for (; this.ready.length > 0;) {
            if (!kk(Yk, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.pK = !0, this.loading.clear();
        for (const kk of this.late.keys()) this.forgetFailure(kk);
        this.failed.clear(), this.ready.length = 0;
        for (const kk of this.answered.keys()) this.release(kk);
        this.answered.clear()
      }
      want(kk) {
        const ek = Uk(kk);
        if (this.loading.has(ek)) return;
        this.forgetFailure(ek);
        const Ck = {
          key: kk
        };
        this.loading.set(ek, Ck), this.loadKey(kk).then((Xk => {
          this.pK || this.loading.get(ek) !== Ck ? this.release(Xk.id) : (this.loading.delete(ek), this.answerLoaded(kk, Xk))
        }), (Xk => {
          if (this.pK || this.loading.get(ek) !== Ck) return;
          this.loading.delete(ek), this.onFailure({
            key: kk,
            error: Xk
          });
          const Sk = pk(Xk);
          this.ready.push({
            record: Zk(kk, Sk, null),
            key: kk,
            id: null
          }), kk.kind !== Pk.Particle && this.failed.add(ek), this.tryLater(kk, Sk, 0)
        }))
      }
      answerLoaded(kk, ek) {
        this.failed.delete(Uk(kk)), this.answered.set(ek.id, kk), this.ready.push({
          record: Zk(kk, Tk.c.Loaded, ek),
          key: kk,
          id: ek.id
        })
      }
      tryLater(kk, ek, Ck) {
        const Xk = Uk(kk);
        if (fk.includes(ek) && this.failed.delete(Xk), Ck >= ck.length || nk.includes(ek) || kk.kind === Pk.Particle) return;
        const Sk = setTimeout((() => {
            this.loadKey(kk).then((ek => {
              var Ck;
              this.late.get(Xk) === Tk ? (this.late.delete(Xk), this.answerLoaded(kk, ek), null === (Ck = this.onLateAnswer) || void 0 === Ck || Ck.call(this)) : this.release(ek.id)
            }), (ek => {
              this.late.get(Xk) === Tk && (this.late.delete(Xk), this.tryLater(kk, pk(ek), Ck + 1))
            }))
          }), ck[Ck]),
          Tk = {
            key: kk,
            timer: Sk
          };
        this.late.set(Xk, Tk)
      }
      forgetFailure(kk) {
        var ek;
        this.failed.delete(kk), clearTimeout(null === (ek = this.late.get(kk)) || void 0 === ek ? void 0 : ek.timer), this.late.delete(kk)
      }
      async loadKey(kk) {
        var ek, Ck = this;
        const Xk = function(ek, Xk) {
          var Sk;
          let Tk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return Ck.load(ek, Xk, Tk, null !== (Sk = kk.mips) && void 0 !== Sk ? Sk : null)
        };
        switch (kk.kind) {
          case Pk.Glb:
            return Xk(await this.glbImage(kk), "none");
          case Pk.LifeformAtlas:
            return Xk(Rk(await this.sources.lifeformAtlasUrl(kk.word), kk), "none", !0);
          case Pk.ArmourAtlas:
            return Xk(Rk(await this.sources.armourAtlasUrl(), kk), "none");
          case Pk.Cape:
            return Xk(Rk(await this.sources.capeUrl(kk.word), kk), "none");
          case Pk.AttachmentImage:
            return Xk(Rk(await this.sources.attachmentImageUrl(kk.word), kk), "none");
          case Pk.GroupAtlas:
            return Xk(Rk(await this.sources.groupAtlasUrl(kk.word), kk), "none");
          case Pk.BlockImage:
            return Xk(Rk(await this.sources.blockImageUrl(kk.word), kk), "none");
          case Pk.Particle:
            return Xk(Rk(await (kk.index === xk.Item ? this.sources.particleItemUrl(kk.word) : this.sources.particleTextureUrl(kk.word)), kk), "flipY");
          case Pk.GreyscaleArmour:
            return this.greyscaleArmour.load(kk.index, kk.word, null !== (ek = kk.mips) && void 0 !== ek ? ek : null);
          default:
            throw new lk(Tk.c.NoUrl, `image kind ${kk.kind}`)
        }
      }
      async glbImage(kk) {
        var ek;
        let Ck = this.glbImages.get(kk.word);
        if (void 0 === Ck) {
          const ek = this.glbTakenCount.get(kk.word),
            Xk = Rk(await this.sources.glbUrl(kk.word), kk);
          try {
            Ck = rk(await this.fetchFile(Xk))
          } catch (Sk) {
            throw new Vk.d("fetch", Xk, {
              cause: Sk
            })
          }
          this.glbTakenCount.get(kk.word) === ek && this.glbImages.set(kk.word, Ck)
        }
        const Xk = null === (ek = Ck) || void 0 === ek ? void 0 : ek[kk.index];
        if (!Xk) throw new lk(Tk.c.NoImage, `image ${kk.index} of file ${2147483647&kk.word}`);
        return Xk
      }
    }

    function Uk(kk) {
      let {
        kind: ek,
        index: Ck,
        word: Xk
      } = kk;
      return `${ek}:${Ck}:${Xk}`
    }

    function Rk(kk, ek) {
      if (null === kk) throw new lk(Tk.c.NoUrl, `no URL for image ${Uk(ek)}`);
      return kk
    }
    class lk extends Error {
      constructor(kk, ek) {
        super(`${ek} is missing`), this.status = kk, this.name = "MissingImageError"
      }
    }

    function pk(kk) {
      if (kk instanceof lk) return kk.status;
      const ek = !(kk instanceof Vk.d);
      if (ek && !(0, Sk.g)(kk)) return Tk.c.Other;
      if (!ek && "decode" === kk.stage) return Tk.c.Decode;
      const Ck = ek ? null : kk.cause;
      return Ck instanceof Xk.e ? Ck.retryable ? Tk.c.HttpServer : Tk.c.HttpRefused : "onLine" in navigator && !navigator.onLine ? Tk.c.Offline : ek ? Tk.c.Qd : Ck instanceof Xk.i ? Tk.c.Stalled : Tk.c.Fetch
    }
    const nk = [Tk.c.HttpRefused, Tk.c.NoUrl, Tk.c.NoImage, Tk.c.Other],
      fk = [Tk.c.NoUrl, Tk.c.NoImage];

    function Zk(kk, ek, Ck) {
      var Xk, Sk, Tk;
      const wk = new Uint8Array(16),
        ik = new DataView(wk.buffer);
      return ik.setUint8(0, kk.kind), ik.setUint8(1, kk.index), ik.setUint8(2, ek), ik.setUint32(4, kk.word, !0), ik.setUint32(8, null !== (Xk = null === Ck || void 0 === Ck ? void 0 : Ck.id) && void 0 !== Xk ? Xk : 0, !0), ik.setUint16(12, Math.min(null !== (Sk = null === Ck || void 0 === Ck ? void 0 : Ck.width) && void 0 !== Sk ? Sk : 0, 65535), !0), ik.setUint16(14, Math.min(null !== (Tk = null === Ck || void 0 === Ck ? void 0 : Ck.height) && void 0 !== Tk ? Tk : 0, 65535), !0), wk
    }
    const ak = 1179937895,
      qk = 1313821514,
      bk = 5130562;

    function rk(kk) {
      var ek;
      const Ck = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      if (kk.byteLength < 20 || Ck.getUint32(0, !0) !== ak || Ck.getUint32(16, !0) !== qk) return [];
      let Xk, Sk = 20 + Ck.getUint32(12, !0);
      try {
        Xk = JSON.parse((new TextDecoder).decode(kk.subarray(20, Sk)))
      } catch {
        return []
      }
      for (; Sk + 8 <= kk.byteLength && Ck.getUint32(Sk + 4, !0) !== bk;) Sk += 8 + Ck.getUint32(Sk, !0);
      const Tk = null !== (ek = Xk.images) && void 0 !== ek ? ek : [];
      if (0 === Tk.length || Sk + 8 > kk.byteLength) return Tk.map((() => null));
      const wk = kk.subarray(Sk + 8, Math.min(kk.byteLength, Sk + 8 + Ck.getUint32(Sk, !0)));
      return Tk.map((kk => {
        var ek, Ck, Sk;
        const Tk = void 0 === kk.bufferView || null === (ek = Xk.bufferViews) || void 0 === ek ? void 0 : ek[kk.bufferView];
        if (!Tk || 0 !== (null !== (Ck = Tk.buffer) && void 0 !== Ck ? Ck : 0) || void 0 === Tk.byteLength) return null;
        const ik = null !== (Sk = Tk.byteOffset) && void 0 !== Sk ? Sk : 0,
          Gk = ik + Tk.byteLength;
        return Gk <= wk.byteLength ? wk.slice(ik, Gk) : null
      }))
    }
  },
  44860: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik
    });
    var Xk = Ck(1279),
      Sk = Ck(1009),
      Tk = Ck(1004),
      wk = Ck(42721);
    const ik = new class {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = kk, this.now = ek, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(kk) {
        this.gameInView = kk
      }
      watch(kk, ek) {
        this.watched.has(kk) || (this.watched.add(kk), kk.addEventListener("webglcontextlost", (() => {
          this.watched.has(kk) && this.lost(ek())
        })), kk.addEventListener("webglcontextrestored", (() => {
          this.watched.has(kk) && this.restored()
        })))
      }
      drop(kk) {
        this.watched.delete(kk)
      }
      lost(kk, ek, Ck) {
        var ik;
        if (this.gameInView()) return void(this.pending = null);
        const Gk = kk === wk.e.webgpu;
        if (Gk && (null === (ik = this.pending) || void 0 === ik ? void 0 : ik.backend) === kk && void 0 === ek) return;
        const Vk = (0, Xk.q)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: Vk,
          backend: kk
        }, this.report({
          what: "lost",
          place: Vk,
          backend: kk,
          page: (0, Tk.g)(Gk ? (0, Sk.h)() : null),
          browserMessage: ek,
          reason: Ck
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === wk.e.webgpu && this.restored()
      }
      restored() {
        const {
          pending: kk
        } = this;
        null !== kk && (this.pending = null, this.report({
          what: "restored",
          place: kk.place,
          backend: kk.backend,
          afterMs: this.now() - kk.atMs
        }))
      }
    }((kk => {
      Promise.resolve().then((() => Ck(42520))).then((ek => {
        let {
          sendOffGameLoss: Ck
        } = ek;
        Ck(kk)
      }), (kk => {
        console.warn("A graphics loss outside a game couldn't be counted", kk)
      }))
    }))
  },
  45016: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      i: () => Tk,
      m: () => dk,
      p: () => wk
    });
    var Xk = Ck(44934),
      Sk = Ck(42663);
    const Tk = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(kk) {
        this.change((() => {
          this.page = kk
        }))
      }
      setSessionFiles(kk) {
        const ek = void 0 !== this.session && void 0 === kk;
        if (this.change((() => {
            this.session = kk
          })), ek)
          for (const Ck of [...this.pageListeners]) Ck()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(kk) {
        return this.pageListeners.add(kk), () => {
          this.pageListeners.delete(kk)
        }
      }
      setFollower(kk) {
        this.follower = kk, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const kk of [...this.wantedListeners]) kk();
        this.startFollower()
      }
      onWanted(kk) {
        return this.wantedListeners.add(kk), () => {
          this.wantedListeners.delete(kk)
        }
      }
      onChange(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      startFollower() {
        const kk = this.follower;
        this.isWanted && null !== kk && (this.follower = null, kk((() => {
          this.follower = kk
        })))
      }
      change(kk) {
        const ek = this.current;
        if (kk(), this.current !== ek)
          for (const Ck of this.listeners) Ck()
      }
    };

    function wk(kk, ek) {
      return {
        ...kk,
        armourAtlasUrl: () => {
          var Ck, Xk;
          return null !== (Ck = null === (Xk = ek()) || void 0 === Xk ? void 0 : Xk.armourAtlasUrl()) && void 0 !== Ck ? Ck : kk.armourAtlasUrl()
        },
        lifeformAtlasUrl: Ck => Gk(ek(), (kk => kk.LIFEFORM_ATLAS_PATHS[Ck]), (() => kk.lifeformAtlasUrl(Ck))),
        groupAtlasUrl: Ck => Gk(ek(), (kk => kk.GROUP_ATLAS_PATHS[Ck]), (() => kk.groupAtlasUrl(Ck))),
        particleItemUrl: Xk => Vk(ek(), (async () => {
          const kk = await Ck.e(53).then((() => Ck(56246))).catch((() => null));
          return (null === kk || void 0 === kk ? void 0 : kk.particleItemSprite(Xk)) || null
        }), (() => kk.particleItemUrl(Xk))),
        blockImageUrl: Ck => Vk(ek(), (async () => {
          var kk, ek;
          return null !== (kk = null === (ek = await ik()) || void 0 === ek ? void 0 : ek.blockImageName(Ck)) && void 0 !== kk ? kk : null
        }), (() => kk.blockImageUrl(Ck)))
      }
    }

    function ik() {
      return (0, Sk.q)().catch((() => null))
    }

    function Gk(kk, ek, Ck) {
      return Vk(kk, (async () => {
        var kk;
        const Ck = await ik(),
          Xk = null === Ck ? null : ek(Ck),
          Sk = null !== (kk = null === Xk || void 0 === Xk ? void 0 : Xk.slice(Xk.lastIndexOf("/") + 1)) && void 0 !== kk ? kk : null;
        return "Player_Atlas" === Sk ? null : Sk
      }), Ck)
    }
    async function Vk(kk, ek, Ck) {
      if (null !== kk) {
        const Ck = await ek(),
          Xk = null === Ck ? null : kk.textureUrl(Ck);
        if (null !== Xk) return Xk
      }
      return Ck()
    }
    const Yk = 0;

    function dk(kk) {
      const ek = [Xk.k.ArmourAtlas, Xk.k.LifeformAtlas, Xk.k.GroupAtlas, Xk.k.BlockImage, Xk.k.Particle];
      kk.reload(ek, (kk => {
        switch (kk.kind) {
          case Xk.k.Particle:
            return kk.index === Xk.l.Item;
          case Xk.k.LifeformAtlas:
            return kk.word !== Yk;
          default:
            return !0
        }
      }))
    }
  },
  44833: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      e: () => ik,
      i: () => Sk,
      m: () => Tk
    });
    const Xk = 1e3;

    function Sk() {
      Gk((() => {
        window.location.reload()
      }))
    }

    function Tk() {
      return new Promise((() => {}))
    }

    function wk(kk) {
      Gk((() => {
        window.location.replace(kk(window.location.href))
      }))
    }

    function ik(kk) {
      Promise.resolve().then((() => Ck(129))).then((ek => {
        let {
          currentUrl: Ck
        } = ek;
        wk((() => Ck.mergeSearchParamsInto(kk)))
      }), (() => {
        wk((() => kk))
      }))
    }

    function Gk(kk) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Ck(2501))).then((ek => {
        let {
          prepareForUnloadWithoutConfirmation: Ck
        } = ek;
        try {
          Ck()
        } catch (Xk) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Xk), window.onbeforeunload = null
        }
        kk()
      }), (() => {
        window.onbeforeunload = null, kk()
      })) : kk()
    }
  },
  42283: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => Zk,
      H: () => Rk,
      I: () => pk,
      e: () => rk,
      f: () => Ak,
      i: () => bk,
      m: () => nk,
      o: () => Uk,
      p: () => lk,
      s: () => yk,
      w: () => Mk,
      z: () => fk
    });
    var Xk = Ck(7862);
    const Sk = 30,
      Tk = 4,
      wk = 10,
      ik = 5,
      Gk = 3;
    let Vk = 0,
      Yk = [],
      dk = !1,
      uk = !1,
      Kk = null,
      Qk = !1,
      Jk = Number.NEGATIVE_INFINITY,
      Pk = [],
      xk = [],
      ck = [];

    function Ak() {
      0 === Vk && (dk = !1, uk = !1, Kk = null, Qk = !1), Vk++;
      let kk = !1;
      return () => {
        kk || (kk = !0, Vk--)
      }
    }

    function yk() {
      var kk;
      let ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sk,
        Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Vk + Yk.length === 0 && (dk = !1);
      const Xk = {
        fps: ek,
        costAware: null !== (kk = Ck.costAware) && void 0 !== kk && kk
      };
      return Xk.costAware && !Yk.some(ak) && (xk = []), Yk.push(Xk), () => {
        const kk = Yk.indexOf(Xk);
        kk >= 0 && Yk.splice(kk, 1)
      }
    }

    function Uk(kk) {
      kk && !uk && (uk = !0, Kk = performance.now())
    }

    function Rk() {
      return Kk
    }

    function lk(kk) {
      Qk = kk
    }

    function pk() {
      return Qk
    }

    function nk(kk) {
      dk = kk
    }

    function fk() {
      return Vk > 0
    }

    function Zk(kk) {
      if ((0, Xk.e)(kk), Vk + Yk.length > 0) {
        const ek = qk() ? xk.length < Gk ? 0 : Math.min(...xk) : 0;
        if (dk || kk - Jk < function(kk, ek) {
            return Math.max(1e3 / kk, wk * ek)
          }(Math.min(Vk > 0 ? Sk : 1 / 0, ...Yk.map((kk => kk.fps))), ek) - Tk) return !1
      }
      return Jk = kk, !0
    }

    function ak(kk) {
      return kk.costAware
    }

    function qk() {
      return 0 === Vk && Yk.length > 0 && Yk.every(ak)
    }

    function bk() {
      const kk = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return ck.push(kk), () => (ck = ck.filter((ek => ek !== kk)), kk)
    }

    function rk(kk) {
      return Pk.push(kk), () => {
        Pk = Pk.filter((ek => ek !== kk))
      }
    }

    function Mk(kk) {
      qk() && (xk.push(kk), xk.length > ik && xk.shift());
      for (const Xk of ck) Xk.draws++, Xk.costMs += kk, Xk.maxMs = Math.max(Xk.maxMs, kk);
      if (0 === Pk.length) return;
      const ek = Pk;
      Pk = [];
      for (const Xk of ek) try {
        Xk()
      } catch (Ck) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ck)
      }
    }
  },
  45022: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk
    });
    var Xk = Ck(45031),
      Sk = Ck(45016);
    const Tk = new class {
      constructor(kk) {
        this.pack = kk, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, kk.onWanted((() => {
          this.release()
        }))
      }
      setGame(kk) {
        if (void 0 === kk && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const ek = this.inGame();
        if (this.game = kk, this.update(), this.inGame() !== ek)
          for (const Ck of this.gameListeners) Ck()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(kk) {
        return this.gameListeners.add(kk), () => {
          this.gameListeners.delete(kk)
        }
      }
      unwantedLeave(kk) {
        kk && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(kk) {
        null !== kk && kk === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const kk = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, kk && this.setGame(void 0)
      }
      setSettled(kk) {
        this.settle = kk, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Xk.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Sk.i)
  },
  45011: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44992: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44999: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44985: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  45007: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);