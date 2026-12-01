export const id = 249;
export const ids = [249];
export const modules = {
  43573: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      d: () => hx
    });
    var rx = Ox(2578),
      Kx = Ox(1235);

    function hx(xx, Hx) {
      return null !== xx.gameSource && (0, rx.n)(Hx, xx.gameSource)
    }

    function cx(xx, Hx) {
      if (null === xx.gameSource || "" === xx.gameSource || null === Hx) return !0;
      const Ox = (0, Kx.l)(Hx) ? (0, Kx.t)(Hx) : null;
      return null !== Ox && hx(xx, Ox)
    }
  },
  43543: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx
    });
    var rx = Ox(722),
      Kx = Ox(43550),
      hx = Ox(38657);
    async function cx(xx) {
      const Hx = await (0, Kx.j)({
        Helmet: Ox(40312),
        Chestplate: Ox(40318),
        Gauntlets: Ox(40337),
        Leggings: Ox(40323),
        Boots: Ox(40331)
      } [rx.e[xx]]);
      try {
        return (0, hx.l)(Hx)
      } finally {
        Hx.close()
      }
    }
    const Jx = new class {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.q;
        this.decode = xx, this.register = Hx, this.decoded = new Map
      }
      warm() {
        for (let xx = 0; xx < rx.e.length; xx++) this.part(xx).catch((Hx => {
          console.warn(`The grayscale armour ${rx.e[xx]} image didn't decode ahead of use`, Hx)
        }))
      }
      async load(xx, Hx) {
        const {
          width: Ox,
          height: hx,
          pixels: cx
        } = await this.part(xx), Jx = new ImageData(function(xx, Hx) {
          const Ox = new Uint8ClampedArray(xx.length);
          for (let rx = 0; rx < xx.length; rx += 4) Ox[rx] = Math.round(xx[rx] * Hx[0] / 255), Ox[rx + 1] = Math.round(xx[rx + 1] * Hx[1] / 255), Ox[rx + 2] = Math.round(xx[rx + 2] * Hx[2] / 255), Ox[rx + 3] = xx[rx + 3];
          return Ox
        }(cx, function(xx) {
          return [xx >>> 16 & 255, xx >>> 8 & 255, 255 & xx]
        }(Hx)), Ox, hx);
        let tx;
        try {
          tx = await createImageBitmap(Jx, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (Sx) {
          throw new Kx.d("decode", `grayscale armour ${rx.e[xx]}`, {
            cause: Sx
          })
        }
        return {
          id: this.register(tx),
          width: Ox,
          height: hx
        }
      }
      part(xx) {
        const Hx = this.decoded.get(xx);
        if (void 0 !== Hx) return Hx;
        const Ox = this.decode(xx).catch((Hx => {
          throw this.decoded.delete(xx), Hx instanceof Kx.d ? Hx : new Kx.d("decode", `grayscale armour ${rx.e[xx]}`, {
            cause: Hx
          })
        }));
        return this.decoded.set(xx, Ox), Ox
      }
    }
  },
  43541: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      f: () => Nx,
      g: () => Dx,
      k: () => ox,
      m: () => jx
    });
    var rx = Ox(38642),
      Kx = Ox(43543),
      hx = Ox(43550);
    const cx = 396,
      Jx = 1,
      tx = 2,
      Sx = 3,
      Dx = {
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
      ox = {
        File: 0,
        Item: 1
      },
      ix = 0,
      Xx = 1,
      Ix = 2;

    function jx(xx) {
      const Hx = (0, rx.k)();
      Hx.catch((() => {}));
      let Kx = null;
      return {
        glbUrl: xx,
        lifeformAtlasUrl: async xx => (await Hx).lifeformAtlasUrl(xx),
        armourAtlasUrl: async () => (await Ox.e(239).then((() => Ox(36166)))).armourAtlasUrl,
        capeUrl: async xx => (await Hx).capeUrl(xx),
        attachmentImageUrl: async xx => (await Hx).attachmentImageUrl(xx),
        blockImageUrl: async xx => (await Hx).blockImageUrl(xx),
        groupAtlasUrl: async xx => (await Hx).groupAtlasUrl(xx),
        particleTextureUrl: async xx => (await Hx).particleTextureUrl(xx),
        particleItemUrl: async xx => (Kx ??= Ox.e(46).then((() => Ox(56052))).catch((xx => {
          throw Kx = null, xx
        })), (await Kx).particleItemUrl(xx))
      }
    }
    class Nx {
      constructor(xx, Hx) {
        var Ox, cx, Jx, tx;
        let Sx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = xx, this.onFailure = Hx, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.wI = !1, this.load = null !== (Ox = Sx.load) && void 0 !== Ox ? Ox : (xx, Hx, Ox) => (0, hx.n)(xx, Sx.fetchImage, Hx, Ox), this.release = null !== (cx = Sx.release) && void 0 !== cx ? cx : hx.t, this.fetchFile = null !== (Jx = Sx.fetchFile) && void 0 !== Jx ? Jx : xx => (0, rx.g)(xx), this.greyscaleArmour = null !== (tx = Sx.greyscaleArmour) && void 0 !== tx ? tx : Kx.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(xx, Hx) {
        this.glbWrittenImages.set(xx, Wx(Hx))
      }
      glbTaken(xx, Hx) {
        const Ox = this.glbWrittenImages.get(xx);
        this.glbWrittenImages.delete(xx), Hx && this.setGlbImages(xx, void 0 !== Ox && Ox.length > 0 ? Ox : void 0)
      }
      setGlbImages(xx, Hx) {
        var Ox;
        this.glbTakenCount.set(xx, (null !== (Ox = this.glbTakenCount.get(xx)) && void 0 !== Ox ? Ox : 0) + 1), void 0 === Hx ? this.glbImages.delete(xx) : this.glbImages.set(xx, Hx);
        const rx = [];
        for (const {
            key: Kx
          }
          of this.loading.values()) Kx.kind === Dx.Glb && Kx.word === xx && rx.push(Kx);
        for (let Kx = this.ready.length - 1; Kx >= 0; Kx--) {
          const {
            key: Hx,
            id: Ox
          } = this.ready[Kx];
          Hx.kind === Dx.Glb && Hx.word === xx && (this.ready.splice(Kx, 1), null !== Ox && (this.answered.delete(Ox), this.release(Ox)), rx.push(Hx))
        }
        this.loadAgain(rx)
      }
      onEvent(xx) {
        if (this.wI) return;
        const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
        for (let Ox = 0; Ox + 8 <= xx.byteLength; Ox += 8) {
          const xx = Hx.getUint8(Ox),
            rx = Hx.getUint32(Ox + 4, !0);
          if (xx === Sx) {
            this.answered.delete(rx), this.release(rx);
            continue
          }
          const Kx = {
            kind: Hx.getUint8(Ox + 1),
            index: Hx.getUint8(Ox + 2),
            word: rx
          };
          xx === Jx ? this.want(Kx) : xx === tx && this.loading.delete(Ax(Kx))
        }
      }
      reload(xx, Hx) {
        const Ox = Ox => xx.includes(Ox.kind) && (void 0 === Hx || Hx(Ox)),
          rx = new Map;
        for (const Kx of this.answered.values()) Ox(Kx) && rx.set(Ax(Kx), Kx);
        for (const [Kx, {
            key: hx
          }] of this.loading) Ox(hx) && rx.set(Kx, hx);
        this.loadAgain(rx.values())
      }
      loadAgain(xx) {
        for (const Hx of xx) this.loading.delete(Ax(Hx)), this.want(Hx)
      }
      drain(xx) {
        if (null !== xx)
          for (; this.ready.length > 0;) {
            if (!xx(cx, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.wI = !0, this.loading.clear(), this.ready.length = 0;
        for (const xx of this.answered.keys()) this.release(xx);
        this.answered.clear()
      }
      want(xx) {
        const Hx = Ax(xx);
        if (this.loading.has(Hx)) return;
        const Ox = {
          key: xx
        };
        this.loading.set(Hx, Ox), this.loadKey(xx).then((rx => {
          this.wI || this.loading.get(Hx) !== Ox ? this.release(rx.id) : (this.loading.delete(Hx), this.answered.set(rx.id, xx), this.ready.push({
            record: Tx(xx, ix, rx),
            key: xx,
            id: rx.id
          }))
        }), (rx => {
          if (this.wI || this.loading.get(Hx) !== Ox) return;
          this.loading.delete(Hx), this.onFailure({
            key: xx,
            error: rx
          });
          const Kx = rx instanceof hx.d && "decode" === rx.stage ? Xx : Ix;
          this.ready.push({
            record: Tx(xx, Kx, null),
            key: xx,
            id: null
          })
        }))
      }
      async loadKey(xx) {
        switch (xx.kind) {
          case Dx.Glb:
            return this.load(await this.glbImage(xx), "none");
          case Dx.LifeformAtlas:
            return this.load(fx(await this.sources.lifeformAtlasUrl(xx.word), xx), "none", !0);
          case Dx.ArmourAtlas:
            return this.load(fx(await this.sources.armourAtlasUrl(), xx), "none");
          case Dx.Cape:
            return this.load(fx(await this.sources.capeUrl(xx.word), xx), "none");
          case Dx.AttachmentImage:
            return this.load(fx(await this.sources.attachmentImageUrl(xx.word), xx), "none");
          case Dx.GroupAtlas:
            return this.load(fx(await this.sources.groupAtlasUrl(xx.word), xx), "none");
          case Dx.BlockImage:
            return this.load(fx(await this.sources.blockImageUrl(xx.word), xx), "none");
          case Dx.Particle: {
            const Hx = await (xx.index === ox.Item ? this.sources.particleItemUrl(xx.word) : this.sources.particleTextureUrl(xx.word));
            return this.load(fx(Hx, xx), "flipY")
          }
          case Dx.GreyscaleArmour:
            return this.greyscaleArmour.load(xx.index, xx.word);
          default:
            throw new hx.d("fetch", `image kind ${xx.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(xx) {
        var Hx;
        let Ox = this.glbImages.get(xx.word);
        if (void 0 === Ox) {
          const Hx = this.glbTakenCount.get(xx.word),
            rx = fx(await this.sources.glbUrl(xx.word), xx);
          try {
            Ox = Wx(await this.fetchFile(rx))
          } catch (Kx) {
            throw new hx.d("fetch", rx, {
              cause: Kx
            })
          }
          this.glbTakenCount.get(xx.word) === Hx && this.glbImages.set(xx.word, Ox)
        }
        const rx = null === (Hx = Ox) || void 0 === Hx ? void 0 : Hx[xx.index];
        if (!rx) throw new hx.d("decode", `image ${xx.index} of file ${2147483647&xx.word}`, {
          cause: null
        });
        return rx
      }
    }

    function Ax(xx) {
      let {
        kind: Hx,
        index: Ox,
        word: rx
      } = xx;
      return `${Hx}:${Ox}:${rx}`
    }

    function fx(xx, Hx) {
      if (null === xx) throw new hx.d("fetch", `no URL for image ${Ax(Hx)}`, {
        cause: null
      });
      return xx
    }

    function Tx(xx, Hx, Ox) {
      var rx, Kx, hx;
      const cx = new Uint8Array(16),
        Jx = new DataView(cx.buffer);
      return Jx.setUint8(0, xx.kind), Jx.setUint8(1, xx.index), Jx.setUint8(2, Hx), Jx.setUint32(4, xx.word, !0), Jx.setUint32(8, null !== (rx = null === Ox || void 0 === Ox ? void 0 : Ox.id) && void 0 !== rx ? rx : 0, !0), Jx.setUint16(12, Math.min(null !== (Kx = null === Ox || void 0 === Ox ? void 0 : Ox.width) && void 0 !== Kx ? Kx : 0, 65535), !0), Jx.setUint16(14, Math.min(null !== (hx = null === Ox || void 0 === Ox ? void 0 : Ox.height) && void 0 !== hx ? hx : 0, 65535), !0), cx
    }
    const ax = 1179937895,
      Px = 1313821514,
      zx = 5130562;

    function Wx(xx) {
      var Hx;
      const Ox = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      if (xx.byteLength < 20 || Ox.getUint32(0, !0) !== ax || Ox.getUint32(16, !0) !== Px) return [];
      let rx, Kx = 20 + Ox.getUint32(12, !0);
      try {
        rx = JSON.parse((new TextDecoder).decode(xx.subarray(20, Kx)))
      } catch {
        return []
      }
      for (; Kx + 8 <= xx.byteLength && Ox.getUint32(Kx + 4, !0) !== zx;) Kx += 8 + Ox.getUint32(Kx, !0);
      const hx = null !== (Hx = rx.images) && void 0 !== Hx ? Hx : [];
      if (0 === hx.length || Kx + 8 > xx.byteLength) return hx.map((() => null));
      const cx = xx.subarray(Kx + 8, Math.min(xx.byteLength, Kx + 8 + Ox.getUint32(Kx, !0)));
      return hx.map((xx => {
        var Hx, Ox, Kx;
        const hx = void 0 === xx.bufferView || null === (Hx = rx.bufferViews) || void 0 === Hx ? void 0 : Hx[xx.bufferView];
        if (!hx || 0 !== (null !== (Ox = hx.buffer) && void 0 !== Ox ? Ox : 0) || void 0 === hx.byteLength) return null;
        const Jx = null !== (Kx = hx.byteOffset) && void 0 !== Kx ? Kx : 0,
          tx = Jx + hx.byteLength;
        return tx <= cx.byteLength ? cx.slice(Jx, tx) : null
      }))
    }
  },
  43555: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx,
      g: () => hx,
      j: () => ox,
      m: () => cx
    });
    var rx = Ox(43541),
      Kx = Ox(38642);
    const hx = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(xx) {
        this.change((() => {
          this.page = xx
        }))
      }
      setSessionFiles(xx) {
        const Hx = void 0 !== this.session && void 0 === xx;
        if (this.change((() => {
            this.session = xx
          })), Hx)
          for (const Ox of [...this.pageListeners]) Ox()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(xx) {
        return this.pageListeners.add(xx), () => {
          this.pageListeners.delete(xx)
        }
      }
      setFollower(xx) {
        this.follower = xx, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const xx of [...this.wantedListeners]) xx();
        this.startFollower()
      }
      onWanted(xx) {
        return this.wantedListeners.add(xx), () => {
          this.wantedListeners.delete(xx)
        }
      }
      onChange(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      startFollower() {
        const xx = this.follower;
        this.isWanted && null !== xx && (this.follower = null, xx((() => {
          this.follower = xx
        })))
      }
      change(xx) {
        const Hx = this.current;
        if (xx(), this.current !== Hx)
          for (const Ox of this.listeners) Ox()
      }
    };

    function cx(xx, Hx) {
      return {
        ...xx,
        armourAtlasUrl: () => {
          var Ox, rx;
          return null !== (Ox = null === (rx = Hx()) || void 0 === rx ? void 0 : rx.armourAtlasUrl()) && void 0 !== Ox ? Ox : xx.armourAtlasUrl()
        },
        lifeformAtlasUrl: Ox => tx(Hx(), (xx => xx.LIFEFORM_ATLAS_PATHS[Ox]), (() => xx.lifeformAtlasUrl(Ox))),
        groupAtlasUrl: Ox => tx(Hx(), (xx => xx.GROUP_ATLAS_PATHS[Ox]), (() => xx.groupAtlasUrl(Ox))),
        particleItemUrl: rx => Sx(Hx(), (async () => {
          const xx = await Ox.e(46).then((() => Ox(56052))).catch((() => null));
          return (null === xx || void 0 === xx ? void 0 : xx.particleItemSprite(rx)) || null
        }), (() => xx.particleItemUrl(rx))),
        blockImageUrl: Ox => Sx(Hx(), (async () => {
          var xx, Hx;
          return null !== (xx = null === (Hx = await Jx()) || void 0 === Hx ? void 0 : Hx.blockImageName(Ox)) && void 0 !== xx ? xx : null
        }), (() => xx.blockImageUrl(Ox)))
      }
    }

    function Jx() {
      return (0, Kx.k)().catch((() => null))
    }

    function tx(xx, Hx, Ox) {
      return Sx(xx, (async () => {
        var xx;
        const Ox = await Jx(),
          rx = null === Ox ? null : Hx(Ox),
          Kx = null !== (xx = null === rx || void 0 === rx ? void 0 : rx.slice(rx.lastIndexOf("/") + 1)) && void 0 !== xx ? xx : null;
        return "Player_Atlas" === Kx ? null : Kx
      }), Ox)
    }
    async function Sx(xx, Hx, Ox) {
      if (null !== xx) {
        const Ox = await Hx(),
          rx = null === Ox ? null : xx.textureUrl(Ox);
        if (null !== rx) return rx
      }
      return Ox()
    }
    const Dx = 0;

    function ox(xx) {
      const Hx = [rx.g.ArmourAtlas, rx.g.LifeformAtlas, rx.g.GroupAtlas, rx.g.BlockImage, rx.g.Particle];
      xx.reload(Hx, (xx => {
        switch (xx.kind) {
          case rx.g.Particle:
            return xx.index === rx.k.Item;
          case rx.g.LifeformAtlas:
            return xx.word !== Dx;
          default:
            return !0
        }
      }))
    }
  },
  43470: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      d: () => Jx,
      e: () => Kx,
      g: () => hx
    });
    const rx = 1e3;

    function Kx() {
      tx((() => {
        window.location.reload()
      }))
    }

    function hx() {
      return new Promise((() => {}))
    }

    function cx(xx) {
      tx((() => {
        window.location.replace(xx(window.location.href))
      }))
    }

    function Jx(xx) {
      Promise.resolve().then((() => Ox(107))).then((Hx => {
        let {
          currentUrl: Ox
        } = Hx;
        cx((() => Ox.mergeSearchParamsInto(xx)))
      }), (() => {
        cx((() => xx))
      }))
    }

    function tx(xx) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Ox(2082))).then((Hx => {
        let {
          prepareForUnloadWithoutConfirmation: Ox
        } = Hx;
        try {
          Ox()
        } catch (rx) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", rx), window.onbeforeunload = null
        }
        xx()
      }), (() => {
        window.onbeforeunload = null, xx()
      })) : xx()
    }
  },
  43437: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx,
      h: () => Sx
    });
    var rx = Ox(38270),
      Kx = Ox(43416),
      hx = Ox(5471),
      cx = Ox(369),
      Jx = Ox(38496);
    async function tx(xx, Hx) {
      return await Promise.all([(0, hx.m)(void 0, !0), (0, cx.o)()]), (0, rx.p)(xx, Kx.e, {
        ...Hx,
        memoryMaximumBytes: (0, Jx.l)()
      })
    }
    async function Sx() {
      return await (0, hx.m)(void 0, !0), (0, rx.r)((0, Jx.l)())
    }
  },
  38292: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Nx,
      g: () => Dx,
      j: () => Xx,
      l: () => ox,
      m: () => Ax,
      p: () => Ix,
      r: () => jx,
      u: () => ix
    });
    const rx = 30,
      Kx = 4;
    let hx = 0,
      cx = !1,
      Jx = !1,
      tx = Number.NEGATIVE_INFINITY,
      Sx = [];

    function Dx() {
      0 === hx && (cx = !1, Jx = !1), hx++;
      let xx = !1;
      return () => {
        xx || (xx = !0, hx--)
      }
    }

    function ox(xx) {
      xx && (Jx = !0)
    }

    function ix() {
      return Jx
    }

    function Xx(xx) {
      cx = xx
    }

    function Ix() {
      return hx > 0
    }

    function jx(xx) {
      return !(hx > 0 && (cx || xx - tx < 1e3 / rx - Kx)) && (tx = xx, !0)
    }

    function Nx(xx) {
      return Sx.push(xx), () => {
        Sx = Sx.filter((Hx => Hx !== xx))
      }
    }

    function Ax() {
      if (0 === Sx.length) return;
      const xx = Sx;
      Sx = [];
      for (const Ox of xx) try {
        Ox()
      } catch (Hx) {
        console.warn("[bloxd-previews] an after-draw callback threw", Hx)
      }
    }
  },
  43482: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => zx,
      f: () => ix,
      i: () => Tx,
      m: () => Px,
      q: () => ax,
      s: () => Wx
    });
    var rx = Ox(183),
      Kx = Ox(17),
      hx = Ox(21),
      cx = Ox(4249),
      Jx = Ox(1510),
      tx = Ox(35886),
      Sx = Ox(336),
      Dx = Ox(99),
      ox = Ox(181);

    function ix() {
      var xx;
      const Hx = (0, cx.O)(),
        Ox = function(xx, Hx) {
          return {
            sampleCount: xx.antiAliasing ? 4 : 1,
            n: (0, cx.F)(xx.pixelScale, Hx),
            pixelated: (0, cx.B)(xx.pixelSmoothing)
          }
        }(Kx.b.get("clientEscMenuOptions"), Hx);
      return Ox.sampleCount > 1 && (0, tx.b)() && (Ox.sampleCount = 1), Ox.n = null !== (xx = (0, tx.p)()) && void 0 !== xx ? xx : Ox.n, rx.j.includes((0, Dx.getSoftwareRenderer)()) && (Ox.sampleCount = 1, Ox.n = Math.max(Ox.n, (0, cx.F)(ox.t.pixelScale, Hx))), Ox
    }
    let Xx = null,
      Ix = null;
    const jx = new Set;
    let Nx = null;

    function Ax() {
      for (const xx of jx) xx()
    }

    function fx() {
      if (null === Xx) {
        const xx = document.createElement("div");
        xx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", xx.setAttribute("aria-hidden", "true"), document.body.append(xx), Ix = xx, Xx = new cx.e(xx, Ax)
      }
      return Xx
    }

    function Tx(xx) {
      const Hx = (0, cx.s)(),
        [Ox, rx] = fx().size(Hx);
      return (0, cx.l)(Ox, rx, Hx, xx.n)
    }

    function ax(xx) {
      var Hx, Ox, rx, Kx;
      const hx = (0, cx.s)(),
        [tx, Sx] = fx().size(hx);
      if (tx <= 0 || Sx <= 0) return null;
      const Dx = (0, cx.l)(tx, Sx, hx, ix().n);
      return (0, cx.h)(xx, Dx), xx.style.left = `${null!==(Hx=null===(Ox=Nx)||void 0===Ox?void 0:Ox.rect.left)&&void 0!==Hx?Hx:0}px`, xx.style.top = `${null!==(rx=null===(Kx=Nx)||void 0===Kx?void 0:Kx.rect.top)&&void 0!==rx?rx:0}px`, (0, Jx.db)(xx.style, Nx), Dx
    }

    function Px(xx) {
      Nx = xx, fx(), (0, Jx.W)(Ix.style, xx, ""), Ax()
    }

    function zx(xx, Hx) {
      xx.style.imageRendering = (0, cx.R)(Hx.pixelated)
    }

    function Wx(xx, Hx) {
      const Ox = (0, hx.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          zx(xx, ix()), Hx()
        })),
        rx = (0, tx.C)(Hx),
        Kx = (0, Sx.j)(Hx);
      return fx(), jx.add(Hx), () => {
        Ox(), rx(), Kx(), jx.delete(Hx)
      }
    }
  },
  43564: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(43573),
      Kx = Ox(43555);
    const hx = new class {
      constructor(xx) {
        this.pack = xx, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, xx.onWanted((() => {
          this.release()
        }))
      }
      setGame(xx) {
        if (void 0 === xx && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Hx = this.inGame();
        if (this.game = xx, this.update(), this.inGame() !== Hx)
          for (const Ox of this.gameListeners) Ox()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(xx) {
        return this.gameListeners.add(xx), () => {
          this.gameListeners.delete(xx)
        }
      }
      unwantedLeave(xx) {
        xx && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(xx) {
        null !== xx && xx === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const xx = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, xx && this.setGame(void 0)
      }
      setSettled(xx) {
        this.settle = xx, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, rx.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Kx.g)
  },
  43550: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      g: () => jx,
      j: () => tx,
      n: () => ax,
      q: () => Tx,
      t: () => Px
    });
    var rx = Ox(2677);
    const Kx = 8388608,
      hx = 1e3,
      cx = 3e4;
    class Jx extends Error {
      constructor(xx, Hx, Ox) {
        super(`${"fetch"===xx?"fetching":"decoding"} ${Hx} failed`, Ox), this.stage = xx, this.source = Hx, this.name = "ShellImageError"
      }
    }
    async function tx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.B,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Dx(await Sx(xx, Hx), "string" === typeof xx ? xx : null, Ox)
    }
    async function Sx(xx, Hx) {
      if ("string" !== typeof xx) return xx;
      try {
        return await Hx(xx)
      } catch (Ox) {
        throw new Jx("fetch", xx, {
          cause: Ox
        })
      }
    }
    async function Dx(xx, Hx, Ox) {
      try {
        const Hx = new Blob([xx.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Hx, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Ox
        })
      } catch (rx) {
        throw new Jx("decode", null !== Hx && void 0 !== Hx ? Hx : `${xx.byteLength} bytes`, {
          cause: rx
        })
      }
    }
    let ox = null;
    const ix = new Map;
    let Xx = 1;
    const Ix = new Map;

    function jx(xx) {
      var Hx;
      if (ox = xx, null !== xx) {
        null === (Hx = xx.Dhx) || void 0 === Hx || Hx.call(xx, fx);
        for (const [Hx, Ox] of ix) Nx(xx, Hx, Ox);
        ix.clear()
      }
    }

    function Nx(xx, Hx, Ox) {
      Ix.has(Hx) && void 0 !== xx.Xhx ? xx.Xhx(Hx, Ox) : xx.ohx(Hx, Ox)
    }

    function Ax(xx, Hx) {
      ox ? Nx(ox, xx, Hx) : ix.set(xx, Hx)
    }

    function fx(xx) {
      const Hx = Ix.get(xx);
      void 0 === Hx || Hx.decoding || (Hx.decoding = !0, Dx(Hx.bytes, Hx.url, Hx.orientation).then((Ox => {
        Hx.decoding = !1, Ix.get(xx) === Hx ? (Hx.failures = 0, Ax(xx, Ox)) : Ox.close()
      }), (Ox => {
        Hx.decoding = !1, Hx.failures++, 1 === Hx.failures && console.warn(`shellImages: decoding image ${xx} again failed; trying again until it decodes`, Ox), setTimeout((() => {
          fx(xx)
        }), Math.min(hx * 2 ** (Hx.failures - 1), cx))
      })))
    }

    function Tx(xx) {
      const Hx = Xx++;
      return Ax(Hx, xx), Hx
    }
    async function ax(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.B,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        hx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const cx = "string" === typeof xx ? xx : null,
        Jx = await Sx(xx, Hx),
        tx = await Dx(Jx, cx, Ox),
        {
          width: ox,
          height: ix
        } = tx,
        jx = Xx++;
      return hx && ox * ix * 4 >= Kx && Ix.set(jx, {
        bytes: Jx.slice(),
        url: cx,
        orientation: Ox,
        decoding: !1,
        failures: 0
      }), Ax(jx, tx), {
        id: jx,
        width: ox,
        height: ix
      }
    }

    function Px(xx) {
      var Hx;
      Ix.delete(xx);
      const Ox = ix.get(xx);
      if (Ox) return Ox.close(), void ix.delete(xx);
      null === (Hx = ox) || void 0 === Hx || Hx.Ihx(xx)
    }
  },
  43429: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_models_bg.8952598f71e08ad918ef.wasm"
  },
  43420: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_workers_bg.44ccf964b1fd1da44b7b.wasm"
  },
  40331: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  40318: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  40337: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  40312: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  40323: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43416: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      e: () => rx
    });
    const rx = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Ox.U(Ox(43420))
      }
    };
    const Kx = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Ox.U(Ox(43429))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);