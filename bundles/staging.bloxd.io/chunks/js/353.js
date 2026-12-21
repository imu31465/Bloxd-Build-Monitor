export const id = 353;
export const ids = [353];
export const modules = {
  44173: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      e: () => Qk
    });
    var rk = jk(3046),
      Yk = jk(782);

    function Qk(kk, Rk) {
      return null !== kk.gameSource && (0, rk.p)(Rk, kk.gameSource)
    }

    function wk(kk, Rk) {
      if (null === kk.gameSource || "" === kk.gameSource || null === Rk) return !0;
      const jk = (0, Yk.j)(Rk) ? (0, Yk.t)(Rk) : null;
      return null !== jk && Qk(kk, jk)
    }
  },
  44122: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk
    });
    var rk = jk(768),
      Yk = jk(44125),
      Qk = jk(41788);
    async function wk(kk) {
      const Rk = await (0, Yk.i)({
        Helmet: jk(44130),
        Chestplate: jk(44138),
        Gauntlets: jk(44147),
        Leggings: jk(44152),
        Boots: jk(44154)
      } [rk.b[kk]]);
      try {
        return (0, Qk.o)(Rk)
      } finally {
        Rk.close()
      }
    }
    const Tk = new class {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk.o;
        this.decode = kk, this.register = Rk, this.decoded = new Map
      }
      warm() {
        for (let kk = 0; kk < rk.b.length; kk++) this.part(kk).catch((Rk => {
          console.warn(`The grayscale armour ${rk.b[kk]} image didn't decode ahead of use`, Rk)
        }))
      }
      async load(kk, Rk) {
        const {
          width: jk,
          height: Qk,
          pixels: wk
        } = await this.part(kk), Tk = new ImageData(function(kk, Rk) {
          const jk = new Uint8ClampedArray(kk.length);
          for (let rk = 0; rk < kk.length; rk += 4) jk[rk] = Math.round(kk[rk] * Rk[0] / 255), jk[rk + 1] = Math.round(kk[rk + 1] * Rk[1] / 255), jk[rk + 2] = Math.round(kk[rk + 2] * Rk[2] / 255), jk[rk + 3] = kk[rk + 3];
          return jk
        }(wk, function(kk) {
          return [kk >>> 16 & 255, kk >>> 8 & 255, 255 & kk]
        }(Rk)), jk, Qk);
        let ck;
        try {
          ck = await createImageBitmap(Tk, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (yk) {
          throw new Yk.b("decode", `grayscale armour ${rk.b[kk]}`, {
            cause: yk
          })
        }
        return {
          id: this.register(ck),
          width: jk,
          height: Qk
        }
      }
      part(kk) {
        const Rk = this.decoded.get(kk);
        if (void 0 !== Rk) return Rk;
        const jk = this.decode(kk).catch((Rk => {
          throw this.decoded.delete(kk), Rk instanceof Yk.b ? Rk : new Yk.b("decode", `grayscale armour ${rk.b[kk]}`, {
            cause: Rk
          })
        }));
        return this.decoded.set(kk, jk), jk
      }
    }
  },
  44066: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk
    });
    var rk = jk(1040),
      Yk = jk(1032),
      Qk = jk(5949);
    const wk = new class {
      constructor(kk) {
        this.deps = kk, this.enabled = void 0, this.restoredCount = 0
      }
      beforeFrame(kk, Rk) {
        this.enabled ??= this.deps.on();
        const jk = this.enabled && this.restoredCount < 3 && this.deps.hidden(Rk),
          {
            Rkk: rk
          } = kk;
        null === rk || void 0 === rk || rk(jk)
      }
      lost(kk) {
        var Rk, jk;
        const rk = !0 === this.enabled && !0 === (null === kk || void 0 === kk || null === (Rk = (jk = kk).Ykk) || void 0 === Rk ? void 0 : Rk.call(jk));
        return rk && this.restoredCount++, rk
      }
      get restored() {
        return this.restoredCount
      }
    }({
      on: Qk.d,
      hidden: kk => "hidden" === (0, Yk.p)((0, rk.g)(), kk)
    })
  },
  44114: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      h: () => bk,
      l: () => Ak,
      n: () => Ck,
      r: () => Dk
    });
    var rk = jk(41772),
      Yk = jk(41768),
      Qk = jk(44122),
      wk = jk(44125);
    const Tk = 396,
      ck = 1,
      yk = 2,
      Uk = 3,
      Ak = {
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
      Ck = {
        File: 0,
        Item: 1
      },
      Ek = 0,
      Gk = 1,
      Lk = 2;

    function Dk(kk) {
      const Rk = (0, rk.n)();
      Rk.catch((() => {}));
      let Yk = null;
      return {
        glbUrl: kk,
        lifeformAtlasUrl: async kk => (await Rk).lifeformAtlasUrl(kk),
        armourAtlasUrl: async () => (await jk.e(10).then((() => jk(39373)))).armourAtlasUrl,
        capeUrl: async kk => (await Rk).capeUrl(kk),
        attachmentImageUrl: async kk => (await Rk).attachmentImageUrl(kk),
        blockImageUrl: async kk => (await Rk).blockImageUrl(kk),
        groupAtlasUrl: async kk => (await Rk).groupAtlasUrl(kk),
        particleTextureUrl: async kk => (await Rk).particleTextureUrl(kk),
        particleItemUrl: async kk => (Yk ??= jk.e(54).then((() => jk(56368))).catch((kk => {
          throw Yk = null, kk
        })), (await Yk).particleItemUrl(kk))
      }
    }
    class bk {
      constructor(kk, Rk) {
        var jk, Tk, ck, yk, Uk;
        let Ak = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = kk, this.onFailure = Rk, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.dE = !1;
        const Ck = null !== (jk = Ak.pace) && void 0 !== jk ? jk : Yk.i,
          Ek = null !== (Tk = Ak.load) && void 0 !== Tk ? Tk : (kk, Rk, jk) => (0, wk.j)(this, kk, Ak.fetchImage, Rk, jk);
        this.load = (kk, Rk, jk) => Ck((() => Ek(kk, Rk, jk))), this.release = null !== (ck = Ak.release) && void 0 !== ck ? ck : kk => {
          (0, wk.w)(this, kk)
        }, this.fetchFile = null !== (yk = Ak.fetchFile) && void 0 !== yk ? yk : kk => (0, rk.j)(kk), this.greyscaleArmour = null !== (Uk = Ak.greyscaleArmour) && void 0 !== Uk ? Uk : Qk.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(kk, Rk) {
        this.glbWrittenImages.set(kk, nk(Rk))
      }
      glbTaken(kk, Rk) {
        const jk = this.glbWrittenImages.get(kk);
        this.glbWrittenImages.delete(kk), Rk && this.setGlbImages(kk, void 0 !== jk && jk.length > 0 ? jk : void 0)
      }
      setGlbImages(kk, Rk) {
        var jk;
        this.glbTakenCount.set(kk, (null !== (jk = this.glbTakenCount.get(kk)) && void 0 !== jk ? jk : 0) + 1), void 0 === Rk ? this.glbImages.delete(kk) : this.glbImages.set(kk, Rk);
        const rk = [];
        for (const {
            key: Yk
          }
          of this.loading.values()) Yk.kind === Ak.Glb && Yk.word === kk && rk.push(Yk);
        for (let Yk = this.ready.length - 1; Yk >= 0; Yk--) {
          const {
            key: Rk,
            id: jk
          } = this.ready[Yk];
          Rk.kind === Ak.Glb && Rk.word === kk && (this.ready.splice(Yk, 1), null !== jk && (this.answered.delete(jk), this.release(jk)), rk.push(Rk))
        }
        this.loadAgain(rk)
      }
      onEvent(kk) {
        if (this.dE) return;
        const Rk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
        for (let jk = 0; jk + 8 <= kk.byteLength; jk += 8) {
          const kk = Rk.getUint8(jk),
            rk = Rk.getUint32(jk + 4, !0);
          if (kk === Uk) {
            this.answered.delete(rk), this.release(rk);
            continue
          }
          const Yk = {
            kind: Rk.getUint8(jk + 1),
            index: Rk.getUint8(jk + 2),
            word: rk
          };
          kk === ck ? this.want(Yk) : kk === yk && this.loading.delete(Bk(Yk))
        }
      }
      reload(kk, Rk) {
        const jk = jk => kk.includes(jk.kind) && (void 0 === Rk || Rk(jk)),
          rk = new Map;
        for (const Yk of this.answered.values()) jk(Yk) && rk.set(Bk(Yk), Yk);
        for (const [Yk, {
            key: Qk
          }] of this.loading) jk(Qk) && rk.set(Yk, Qk);
        this.loadAgain(rk.values())
      }
      loadAgain(kk) {
        for (const Rk of kk) this.loading.delete(Bk(Rk)), this.want(Rk)
      }
      drain(kk) {
        if (null !== kk)
          for (; this.ready.length > 0;) {
            if (!kk(Tk, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.dE = !0, this.loading.clear(), this.ready.length = 0;
        for (const kk of this.answered.keys()) this.release(kk);
        this.answered.clear()
      }
      want(kk) {
        const Rk = Bk(kk);
        if (this.loading.has(Rk)) return;
        const jk = {
          key: kk
        };
        this.loading.set(Rk, jk), this.loadKey(kk).then((rk => {
          this.dE || this.loading.get(Rk) !== jk ? this.release(rk.id) : (this.loading.delete(Rk), this.answered.set(rk.id, kk), this.ready.push({
            record: dk(kk, Ek, rk),
            key: kk,
            id: rk.id
          }))
        }), (rk => {
          if (this.dE || this.loading.get(Rk) !== jk) return;
          this.loading.delete(Rk), this.onFailure({
            key: kk,
            error: rk
          });
          const Yk = rk instanceof wk.b && "decode" === rk.stage ? Gk : Lk;
          this.ready.push({
            record: dk(kk, Yk, null),
            key: kk,
            id: null
          })
        }))
      }
      async loadKey(kk) {
        switch (kk.kind) {
          case Ak.Glb:
            return this.load(await this.glbImage(kk), "none");
          case Ak.LifeformAtlas:
            return this.load(Ik(await this.sources.lifeformAtlasUrl(kk.word), kk), "none", !0);
          case Ak.ArmourAtlas:
            return this.load(Ik(await this.sources.armourAtlasUrl(), kk), "none");
          case Ak.Cape:
            return this.load(Ik(await this.sources.capeUrl(kk.word), kk), "none");
          case Ak.AttachmentImage:
            return this.load(Ik(await this.sources.attachmentImageUrl(kk.word), kk), "none");
          case Ak.GroupAtlas:
            return this.load(Ik(await this.sources.groupAtlasUrl(kk.word), kk), "none");
          case Ak.BlockImage:
            return this.load(Ik(await this.sources.blockImageUrl(kk.word), kk), "none");
          case Ak.Particle: {
            const Rk = await (kk.index === Ck.Item ? this.sources.particleItemUrl(kk.word) : this.sources.particleTextureUrl(kk.word));
            return this.load(Ik(Rk, kk), "flipY")
          }
          case Ak.GreyscaleArmour:
            return this.greyscaleArmour.load(kk.index, kk.word);
          default:
            throw new wk.b("fetch", `image kind ${kk.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(kk) {
        var Rk;
        let jk = this.glbImages.get(kk.word);
        if (void 0 === jk) {
          const Rk = this.glbTakenCount.get(kk.word),
            rk = Ik(await this.sources.glbUrl(kk.word), kk);
          try {
            jk = nk(await this.fetchFile(rk))
          } catch (Yk) {
            throw new wk.b("fetch", rk, {
              cause: Yk
            })
          }
          this.glbTakenCount.get(kk.word) === Rk && this.glbImages.set(kk.word, jk)
        }
        const rk = null === (Rk = jk) || void 0 === Rk ? void 0 : Rk[kk.index];
        if (!rk) throw new wk.b("decode", `image ${kk.index} of file ${2147483647&kk.word}`, {
          cause: null
        });
        return rk
      }
    }

    function Bk(kk) {
      let {
        kind: Rk,
        index: jk,
        word: rk
      } = kk;
      return `${Rk}:${jk}:${rk}`
    }

    function Ik(kk, Rk) {
      if (null === kk) throw new wk.b("fetch", `no URL for image ${Bk(Rk)}`, {
        cause: null
      });
      return kk
    }

    function dk(kk, Rk, jk) {
      var rk, Yk, Qk;
      const wk = new Uint8Array(16),
        Tk = new DataView(wk.buffer);
      return Tk.setUint8(0, kk.kind), Tk.setUint8(1, kk.index), Tk.setUint8(2, Rk), Tk.setUint32(4, kk.word, !0), Tk.setUint32(8, null !== (rk = null === jk || void 0 === jk ? void 0 : jk.id) && void 0 !== rk ? rk : 0, !0), Tk.setUint16(12, Math.min(null !== (Yk = null === jk || void 0 === jk ? void 0 : jk.width) && void 0 !== Yk ? Yk : 0, 65535), !0), Tk.setUint16(14, Math.min(null !== (Qk = null === jk || void 0 === jk ? void 0 : jk.height) && void 0 !== Qk ? Qk : 0, 65535), !0), wk
    }
    const lk = 1179937895,
      Sk = 1313821514,
      qk = 5130562;

    function nk(kk) {
      var Rk;
      const jk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      if (kk.byteLength < 20 || jk.getUint32(0, !0) !== lk || jk.getUint32(16, !0) !== Sk) return [];
      let rk, Yk = 20 + jk.getUint32(12, !0);
      try {
        rk = JSON.parse((new TextDecoder).decode(kk.subarray(20, Yk)))
      } catch {
        return []
      }
      for (; Yk + 8 <= kk.byteLength && jk.getUint32(Yk + 4, !0) !== qk;) Yk += 8 + jk.getUint32(Yk, !0);
      const Qk = null !== (Rk = rk.images) && void 0 !== Rk ? Rk : [];
      if (0 === Qk.length || Yk + 8 > kk.byteLength) return Qk.map((() => null));
      const wk = kk.subarray(Yk + 8, Math.min(kk.byteLength, Yk + 8 + jk.getUint32(Yk, !0)));
      return Qk.map((kk => {
        var Rk, jk, Yk;
        const Qk = void 0 === kk.bufferView || null === (Rk = rk.bufferViews) || void 0 === Rk ? void 0 : Rk[kk.bufferView];
        if (!Qk || 0 !== (null !== (jk = Qk.buffer) && void 0 !== jk ? jk : 0) || void 0 === Qk.byteLength) return null;
        const Tk = null !== (Yk = Qk.byteOffset) && void 0 !== Yk ? Yk : 0,
          ck = Tk + Qk.byteLength;
        return ck <= wk.byteLength ? wk.slice(Tk, ck) : null
      }))
    }
  },
  44162: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk,
      i: () => Qk,
      j: () => Ak,
      l: () => wk
    });
    var rk = jk(44114),
      Yk = jk(41772);
    const Qk = new class {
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
        const Rk = void 0 !== this.session && void 0 === kk;
        if (this.change((() => {
            this.session = kk
          })), Rk)
          for (const jk of [...this.pageListeners]) jk()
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
        const Rk = this.current;
        if (kk(), this.current !== Rk)
          for (const jk of this.listeners) jk()
      }
    };

    function wk(kk, Rk) {
      return {
        ...kk,
        armourAtlasUrl: () => {
          var jk, rk;
          return null !== (jk = null === (rk = Rk()) || void 0 === rk ? void 0 : rk.armourAtlasUrl()) && void 0 !== jk ? jk : kk.armourAtlasUrl()
        },
        lifeformAtlasUrl: jk => ck(Rk(), (kk => kk.LIFEFORM_ATLAS_PATHS[jk]), (() => kk.lifeformAtlasUrl(jk))),
        groupAtlasUrl: jk => ck(Rk(), (kk => kk.GROUP_ATLAS_PATHS[jk]), (() => kk.groupAtlasUrl(jk))),
        particleItemUrl: rk => yk(Rk(), (async () => {
          const kk = await jk.e(54).then((() => jk(56368))).catch((() => null));
          return (null === kk || void 0 === kk ? void 0 : kk.particleItemSprite(rk)) || null
        }), (() => kk.particleItemUrl(rk))),
        blockImageUrl: jk => yk(Rk(), (async () => {
          var kk, Rk;
          return null !== (kk = null === (Rk = await Tk()) || void 0 === Rk ? void 0 : Rk.blockImageName(jk)) && void 0 !== kk ? kk : null
        }), (() => kk.blockImageUrl(jk)))
      }
    }

    function Tk() {
      return (0, Yk.n)().catch((() => null))
    }

    function ck(kk, Rk, jk) {
      return yk(kk, (async () => {
        var kk;
        const jk = await Tk(),
          rk = null === jk ? null : Rk(jk),
          Yk = null !== (kk = null === rk || void 0 === rk ? void 0 : rk.slice(rk.lastIndexOf("/") + 1)) && void 0 !== kk ? kk : null;
        return "Player_Atlas" === Yk ? null : Yk
      }), jk)
    }
    async function yk(kk, Rk, jk) {
      if (null !== kk) {
        const jk = await Rk(),
          rk = null === jk ? null : kk.textureUrl(jk);
        if (null !== rk) return rk
      }
      return jk()
    }
    const Uk = 0;

    function Ak(kk) {
      const Rk = [rk.l.ArmourAtlas, rk.l.LifeformAtlas, rk.l.GroupAtlas, rk.l.BlockImage, rk.l.Particle];
      kk.reload(Rk, (kk => {
        switch (kk.kind) {
          case rk.l.Particle:
            return kk.index === rk.n.Item;
          case rk.l.LifeformAtlas:
            return kk.word !== Uk;
          default:
            return !0
        }
      }))
    }
  },
  44051: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      i: () => Tk,
      m: () => Yk,
      n: () => Qk
    });
    const rk = 1e3;

    function Yk() {
      ck((() => {
        window.location.reload()
      }))
    }

    function Qk() {
      return new Promise((() => {}))
    }

    function wk(kk) {
      ck((() => {
        window.location.replace(kk(window.location.href))
      }))
    }

    function Tk(kk) {
      Promise.resolve().then((() => jk(132))).then((Rk => {
        let {
          currentUrl: jk
        } = Rk;
        wk((() => jk.mergeSearchParamsInto(kk)))
      }), (() => {
        wk((() => kk))
      }))
    }

    function ck(kk) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => jk(2375))).then((Rk => {
        let {
          prepareForUnloadWithoutConfirmation: jk
        } = Rk;
        try {
          jk()
        } catch (rk) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", rk), window.onbeforeunload = null
        }
        kk()
      }), (() => {
        window.onbeforeunload = null, kk()
      })) : kk()
    }
  },
  44169: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(44173),
      Yk = jk(44162);
    const Qk = new class {
      constructor(kk) {
        this.pack = kk, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, kk.onWanted((() => {
          this.release()
        }))
      }
      setGame(kk) {
        if (void 0 === kk && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Rk = this.inGame();
        if (this.game = kk, this.update(), this.inGame() !== Rk)
          for (const jk of this.gameListeners) jk()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, rk.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Yk.i)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);