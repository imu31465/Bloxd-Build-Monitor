export const id = 307;
export const ids = [307];
export const modules = {
  44902: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => Ux
    });
    var Zx = gx(2751),
      Px = gx(775);

    function Ux(xx, px) {
      return null !== xx.gameSource && (0, Zx.n)(px, xx.gameSource)
    }

    function bx(xx, px) {
      if (null === xx.gameSource || "" === xx.gameSource || null === px) return !0;
      const gx = (0, Px.l)(px) ? (0, Px.r)(px) : null;
      return null !== gx && Ux(xx, gx)
    }
  },
  44884: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx
    });
    var Zx = gx(742),
      Px = gx(44886),
      Ux = gx(39619);
    async function bx(xx) {
      const px = await (0, Px.m)({
        Helmet: gx(41589),
        Chestplate: gx(41598),
        Gauntlets: gx(41613),
        Leggings: gx(41600),
        Boots: gx(41606)
      } [Zx.d[xx]]);
      try {
        return (0, Ux.r)(px)
      } finally {
        px.close()
      }
    }
    const Fx = new class {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px.r;
        this.decode = xx, this.register = px, this.decoded = new Map
      }
      warm() {
        for (let xx = 0; xx < Zx.d.length; xx++) this.part(xx).catch((px => {
          console.warn(`The grayscale armour ${Zx.d[xx]} image didn't decode ahead of use`, px)
        }))
      }
      async load(xx, px) {
        const {
          width: gx,
          height: Ux,
          pixels: bx
        } = await this.part(xx), Fx = new ImageData(function(xx, px) {
          const gx = new Uint8ClampedArray(xx.length);
          for (let Zx = 0; Zx < xx.length; Zx += 4) gx[Zx] = Math.round(xx[Zx] * px[0] / 255), gx[Zx + 1] = Math.round(xx[Zx + 1] * px[1] / 255), gx[Zx + 2] = Math.round(xx[Zx + 2] * px[2] / 255), gx[Zx + 3] = xx[Zx + 3];
          return gx
        }(bx, function(xx) {
          return [xx >>> 16 & 255, xx >>> 8 & 255, 255 & xx]
        }(px)), gx, Ux);
        let fx;
        try {
          fx = await createImageBitmap(Fx, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (zx) {
          throw new Px.e("decode", `grayscale armour ${Zx.d[xx]}`, {
            cause: zx
          })
        }
        return {
          id: this.register(fx),
          width: gx,
          height: Ux
        }
      }
      part(xx) {
        const px = this.decoded.get(xx);
        if (void 0 !== px) return px;
        const gx = this.decode(xx).catch((px => {
          throw this.decoded.delete(xx), px instanceof Px.e ? px : new Px.e("decode", `grayscale armour ${Zx.d[xx]}`, {
            cause: px
          })
        }));
        return this.decoded.set(xx, gx), gx
      }
    }
  },
  44875: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      e: () => Ix,
      i: () => kx,
      l: () => sx,
      n: () => lx
    });
    var Zx = gx(39609),
      Px = gx(44884),
      Ux = gx(44886);
    const bx = 396,
      Fx = 1,
      fx = 2,
      zx = 3,
      kx = {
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
      sx = {
        File: 0,
        Item: 1
      },
      ax = 0,
      wx = 1,
      Nx = 2;

    function lx(xx) {
      const px = (0, Zx.q)();
      px.catch((() => {}));
      let Px = null;
      return {
        glbUrl: xx,
        lifeformAtlasUrl: async xx => (await px).lifeformAtlasUrl(xx),
        armourAtlasUrl: async () => (await gx.e(262).then((() => gx(37166)))).armourAtlasUrl,
        capeUrl: async xx => (await px).capeUrl(xx),
        attachmentImageUrl: async xx => (await px).attachmentImageUrl(xx),
        blockImageUrl: async xx => (await px).blockImageUrl(xx),
        groupAtlasUrl: async xx => (await px).groupAtlasUrl(xx),
        particleTextureUrl: async xx => (await px).particleTextureUrl(xx),
        particleItemUrl: async xx => (Px ??= gx.e(49).then((() => gx(58086))).catch((xx => {
          throw Px = null, xx
        })), (await Px).particleItemUrl(xx))
      }
    }
    class Ix {
      constructor(xx, px) {
        var gx, bx, Fx, fx;
        let zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = xx, this.onFailure = px, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.DN = !1, this.load = null !== (gx = zx.load) && void 0 !== gx ? gx : (xx, px, gx) => (0, Ux.n)(this, xx, zx.fetchImage, px, gx), this.release = null !== (bx = zx.release) && void 0 !== bx ? bx : xx => {
          (0, Ux.v)(this, xx)
        }, this.fetchFile = null !== (Fx = zx.fetchFile) && void 0 !== Fx ? Fx : xx => (0, Zx.i)(xx), this.greyscaleArmour = null !== (fx = zx.greyscaleArmour) && void 0 !== fx ? fx : Px.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(xx, px) {
        this.glbWrittenImages.set(xx, nx(px))
      }
      glbTaken(xx, px) {
        const gx = this.glbWrittenImages.get(xx);
        this.glbWrittenImages.delete(xx), px && this.setGlbImages(xx, void 0 !== gx && gx.length > 0 ? gx : void 0)
      }
      setGlbImages(xx, px) {
        var gx;
        this.glbTakenCount.set(xx, (null !== (gx = this.glbTakenCount.get(xx)) && void 0 !== gx ? gx : 0) + 1), void 0 === px ? this.glbImages.delete(xx) : this.glbImages.set(xx, px);
        const Zx = [];
        for (const {
            key: Px
          }
          of this.loading.values()) Px.kind === kx.Glb && Px.word === xx && Zx.push(Px);
        for (let Px = this.ready.length - 1; Px >= 0; Px--) {
          const {
            key: px,
            id: gx
          } = this.ready[Px];
          px.kind === kx.Glb && px.word === xx && (this.ready.splice(Px, 1), null !== gx && (this.answered.delete(gx), this.release(gx)), Zx.push(px))
        }
        this.loadAgain(Zx)
      }
      onEvent(xx) {
        if (this.DN) return;
        const px = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
        for (let gx = 0; gx + 8 <= xx.byteLength; gx += 8) {
          const xx = px.getUint8(gx),
            Zx = px.getUint32(gx + 4, !0);
          if (xx === zx) {
            this.answered.delete(Zx), this.release(Zx);
            continue
          }
          const Px = {
            kind: px.getUint8(gx + 1),
            index: px.getUint8(gx + 2),
            word: Zx
          };
          xx === Fx ? this.want(Px) : xx === fx && this.loading.delete(cx(Px))
        }
      }
      reload(xx, px) {
        const gx = gx => xx.includes(gx.kind) && (void 0 === px || px(gx)),
          Zx = new Map;
        for (const Px of this.answered.values()) gx(Px) && Zx.set(cx(Px), Px);
        for (const [Px, {
            key: Ux
          }] of this.loading) gx(Ux) && Zx.set(Px, Ux);
        this.loadAgain(Zx.values())
      }
      loadAgain(xx) {
        for (const px of xx) this.loading.delete(cx(px)), this.want(px)
      }
      drain(xx) {
        if (null !== xx)
          for (; this.ready.length > 0;) {
            if (!xx(bx, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.DN = !0, this.loading.clear(), this.ready.length = 0;
        for (const xx of this.answered.keys()) this.release(xx);
        this.answered.clear()
      }
      want(xx) {
        const px = cx(xx);
        if (this.loading.has(px)) return;
        const gx = {
          key: xx
        };
        this.loading.set(px, gx), this.loadKey(xx).then((Zx => {
          this.DN || this.loading.get(px) !== gx ? this.release(Zx.id) : (this.loading.delete(px), this.answered.set(Zx.id, xx), this.ready.push({
            record: dx(xx, ax, Zx),
            key: xx,
            id: Zx.id
          }))
        }), (Zx => {
          if (this.DN || this.loading.get(px) !== gx) return;
          this.loading.delete(px), this.onFailure({
            key: xx,
            error: Zx
          });
          const Px = Zx instanceof Ux.e && "decode" === Zx.stage ? wx : Nx;
          this.ready.push({
            record: dx(xx, Px, null),
            key: xx,
            id: null
          })
        }))
      }
      async loadKey(xx) {
        switch (xx.kind) {
          case kx.Glb:
            return this.load(await this.glbImage(xx), "none");
          case kx.LifeformAtlas:
            return this.load(vx(await this.sources.lifeformAtlasUrl(xx.word), xx), "none", !0);
          case kx.ArmourAtlas:
            return this.load(vx(await this.sources.armourAtlasUrl(), xx), "none");
          case kx.Cape:
            return this.load(vx(await this.sources.capeUrl(xx.word), xx), "none");
          case kx.AttachmentImage:
            return this.load(vx(await this.sources.attachmentImageUrl(xx.word), xx), "none");
          case kx.GroupAtlas:
            return this.load(vx(await this.sources.groupAtlasUrl(xx.word), xx), "none");
          case kx.BlockImage:
            return this.load(vx(await this.sources.blockImageUrl(xx.word), xx), "none");
          case kx.Particle: {
            const px = await (xx.index === sx.Item ? this.sources.particleItemUrl(xx.word) : this.sources.particleTextureUrl(xx.word));
            return this.load(vx(px, xx), "flipY")
          }
          case kx.GreyscaleArmour:
            return this.greyscaleArmour.load(xx.index, xx.word);
          default:
            throw new Ux.e("fetch", `image kind ${xx.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(xx) {
        var px;
        let gx = this.glbImages.get(xx.word);
        if (void 0 === gx) {
          const px = this.glbTakenCount.get(xx.word),
            Zx = vx(await this.sources.glbUrl(xx.word), xx);
          try {
            gx = nx(await this.fetchFile(Zx))
          } catch (Px) {
            throw new Ux.e("fetch", Zx, {
              cause: Px
            })
          }
          this.glbTakenCount.get(xx.word) === px && this.glbImages.set(xx.word, gx)
        }
        const Zx = null === (px = gx) || void 0 === px ? void 0 : px[xx.index];
        if (!Zx) throw new Ux.e("decode", `image ${xx.index} of file ${2147483647&xx.word}`, {
          cause: null
        });
        return Zx
      }
    }

    function cx(xx) {
      let {
        kind: px,
        index: gx,
        word: Zx
      } = xx;
      return `${px}:${gx}:${Zx}`
    }

    function vx(xx, px) {
      if (null === xx) throw new Ux.e("fetch", `no URL for image ${cx(px)}`, {
        cause: null
      });
      return xx
    }

    function dx(xx, px, gx) {
      var Zx, Px, Ux;
      const bx = new Uint8Array(16),
        Fx = new DataView(bx.buffer);
      return Fx.setUint8(0, xx.kind), Fx.setUint8(1, xx.index), Fx.setUint8(2, px), Fx.setUint32(4, xx.word, !0), Fx.setUint32(8, null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.id) && void 0 !== Zx ? Zx : 0, !0), Fx.setUint16(12, Math.min(null !== (Px = null === gx || void 0 === gx ? void 0 : gx.width) && void 0 !== Px ? Px : 0, 65535), !0), Fx.setUint16(14, Math.min(null !== (Ux = null === gx || void 0 === gx ? void 0 : gx.height) && void 0 !== Ux ? Ux : 0, 65535), !0), bx
    }
    const Yx = 1179937895,
      qx = 1313821514,
      hx = 5130562;

    function nx(xx) {
      var px;
      const gx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      if (xx.byteLength < 20 || gx.getUint32(0, !0) !== Yx || gx.getUint32(16, !0) !== qx) return [];
      let Zx, Px = 20 + gx.getUint32(12, !0);
      try {
        Zx = JSON.parse((new TextDecoder).decode(xx.subarray(20, Px)))
      } catch {
        return []
      }
      for (; Px + 8 <= xx.byteLength && gx.getUint32(Px + 4, !0) !== hx;) Px += 8 + gx.getUint32(Px, !0);
      const Ux = null !== (px = Zx.images) && void 0 !== px ? px : [];
      if (0 === Ux.length || Px + 8 > xx.byteLength) return Ux.map((() => null));
      const bx = xx.subarray(Px + 8, Math.min(xx.byteLength, Px + 8 + gx.getUint32(Px, !0)));
      return Ux.map((xx => {
        var px, gx, Px;
        const Ux = void 0 === xx.bufferView || null === (px = Zx.bufferViews) || void 0 === px ? void 0 : px[xx.bufferView];
        if (!Ux || 0 !== (null !== (gx = Ux.buffer) && void 0 !== gx ? gx : 0) || void 0 === Ux.byteLength) return null;
        const Fx = null !== (Px = Ux.byteOffset) && void 0 !== Px ? Px : 0,
          fx = Fx + Ux.byteLength;
        return fx <= bx.byteLength ? bx.slice(Fx, fx) : null
      }))
    }
  },
  44891: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      h: () => Ux,
      i: () => sx,
      k: () => bx
    });
    var Zx = gx(44875),
      Px = gx(39609);
    const Ux = new class {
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
        const px = void 0 !== this.session && void 0 === xx;
        if (this.change((() => {
            this.session = xx
          })), px)
          for (const gx of [...this.pageListeners]) gx()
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
        const px = this.current;
        if (xx(), this.current !== px)
          for (const gx of this.listeners) gx()
      }
    };

    function bx(xx, px) {
      return {
        ...xx,
        armourAtlasUrl: () => {
          var gx, Zx;
          return null !== (gx = null === (Zx = px()) || void 0 === Zx ? void 0 : Zx.armourAtlasUrl()) && void 0 !== gx ? gx : xx.armourAtlasUrl()
        },
        lifeformAtlasUrl: gx => fx(px(), (xx => xx.LIFEFORM_ATLAS_PATHS[gx]), (() => xx.lifeformAtlasUrl(gx))),
        groupAtlasUrl: gx => fx(px(), (xx => xx.GROUP_ATLAS_PATHS[gx]), (() => xx.groupAtlasUrl(gx))),
        particleItemUrl: Zx => zx(px(), (async () => {
          const xx = await gx.e(49).then((() => gx(58086))).catch((() => null));
          return (null === xx || void 0 === xx ? void 0 : xx.particleItemSprite(Zx)) || null
        }), (() => xx.particleItemUrl(Zx))),
        blockImageUrl: gx => zx(px(), (async () => {
          var xx, px;
          return null !== (xx = null === (px = await Fx()) || void 0 === px ? void 0 : px.blockImageName(gx)) && void 0 !== xx ? xx : null
        }), (() => xx.blockImageUrl(gx)))
      }
    }

    function Fx() {
      return (0, Px.q)().catch((() => null))
    }

    function fx(xx, px, gx) {
      return zx(xx, (async () => {
        var xx;
        const gx = await Fx(),
          Zx = null === gx ? null : px(gx),
          Px = null !== (xx = null === Zx || void 0 === Zx ? void 0 : Zx.slice(Zx.lastIndexOf("/") + 1)) && void 0 !== xx ? xx : null;
        return "Player_Atlas" === Px ? null : Px
      }), gx)
    }
    async function zx(xx, px, gx) {
      if (null !== xx) {
        const gx = await px(),
          Zx = null === gx ? null : xx.textureUrl(gx);
        if (null !== Zx) return Zx
      }
      return gx()
    }
    const kx = 0;

    function sx(xx) {
      const px = [Zx.i.ArmourAtlas, Zx.i.LifeformAtlas, Zx.i.GroupAtlas, Zx.i.BlockImage, Zx.i.Particle];
      xx.reload(px, (xx => {
        switch (xx.kind) {
          case Zx.i.Particle:
            return xx.index === Zx.l.Item;
          case Zx.i.LifeformAtlas:
            return xx.word !== kx;
          default:
            return !0
        }
      }))
    }
  },
  44797: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      d: () => Fx,
      h: () => Px,
      j: () => Ux
    });
    const Zx = 1e3;

    function Px() {
      fx((() => {
        window.location.reload()
      }))
    }

    function Ux() {
      return new Promise((() => {}))
    }

    function bx(xx) {
      fx((() => {
        window.location.replace(xx(window.location.href))
      }))
    }

    function Fx(xx) {
      Promise.resolve().then((() => gx(127))).then((px => {
        let {
          currentUrl: gx
        } = px;
        bx((() => gx.mergeSearchParamsInto(xx)))
      }), (() => {
        bx((() => xx))
      }))
    }

    function fx(xx) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => gx(2157))).then((px => {
        let {
          prepareForUnloadWithoutConfirmation: gx
        } = px;
        try {
          gx()
        } catch (Zx) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Zx), window.onbeforeunload = null
        }
        xx()
      }), (() => {
        window.onbeforeunload = null, xx()
      })) : xx()
    }
  },
  44771: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      e: () => zx
    });
    var Zx = gx(39226),
      Px = gx(44749),
      Ux = gx(5940),
      bx = gx(1012),
      Fx = gx(39475);
    async function fx(xx, px) {
      return await Promise.all([(0, Ux.f)(void 0, !0), (0, bx.q)()]), (0, Zx.p)(xx, Px.g, {
        ...px,
        memoryMaximumBytes: (0, Fx.q)()
      })
    }
    async function zx() {
      return await (0, Ux.f)(void 0, !0), (0, Zx.s)((0, Fx.q)())
    }
  },
  44811: (xx, px, gx) => {
    gx.d(px, {
      c: () => hx,
      g: () => ax,
      i: () => dx,
      j: () => qx,
      m: () => Yx,
      o: () => nx
    });
    var Zx = gx(884),
      Px = gx(24),
      Ux = gx(32),
      bx = gx(5004),
      Fx = gx(1547),
      fx = gx(36846),
      zx = gx(988),
      kx = gx(110),
      sx = gx(876);

    function ax() {
      var xx;
      const px = (0, bx.C)(),
        gx = function(xx, px) {
          return {
            sampleCount: xx.antiAliasing ? 4 : 1,
            n: (0, bx.t)(xx.pixelScale, px),
            pixelated: (0, bx.q)(xx.pixelSmoothing)
          }
        }(Px.e.get("clientEscMenuOptions"), px);
      return gx.sampleCount > 1 && (0, fx.b)() && (gx.sampleCount = 1), gx.n = null !== (xx = (0, fx.o)()) && void 0 !== xx ? xx : gx.n, Zx.k.includes((0, kx.getSoftwareRenderer)()) && (gx.sampleCount = 1, gx.n = Math.max(gx.n, (0, bx.t)(sx.m.pixelScale, px))), gx
    }
    let wx = null,
      Nx = null;
    const lx = new Set;
    let Ix = null;

    function cx() {
      for (const xx of lx) xx()
    }

    function vx() {
      if (null === wx) {
        const xx = document.createElement("div");
        xx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", xx.setAttribute("aria-hidden", "true"), document.body.append(xx), Nx = xx, wx = new bx.b(xx, cx)
      }
      return wx
    }

    function dx(xx) {
      const px = (0, bx.j)(),
        [gx, Zx] = vx().size(px);
      return (0, bx.g)(gx, Zx, px, xx.n)
    }

    function Yx(xx) {
      var px, gx, Zx, Px;
      const Ux = (0, bx.j)(),
        [fx, zx] = vx().size(Ux);
      if (fx <= 0 || zx <= 0) return null;
      const kx = (0, bx.g)(fx, zx, Ux, ax().n);
      return (0, bx.c)(xx, kx), xx.style.left = `${null!==(px=null===(gx=Ix)||void 0===gx?void 0:gx.rect.left)&&void 0!==px?px:0}px`, xx.style.top = `${null!==(Zx=null===(Px=Ix)||void 0===Px?void 0:Px.rect.top)&&void 0!==Zx?Zx:0}px`, (0, Fx.Z)(xx.style, Ix), kx
    }

    function qx(xx) {
      Ix = xx, vx(), (0, Fx.R)(Nx.style, xx, ""), cx()
    }

    function hx(xx, px) {
      xx.style.imageRendering = (0, bx.G)(px.pixelated)
    }

    function nx(xx, px) {
      const gx = (0, Ux.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          hx(xx, ax()), px()
        })),
        Zx = (0, fx.v)(px),
        Px = (0, zx.m)(px);
      return vx(), lx.add(px), () => {
        gx(), Zx(), Px(), lx.delete(px)
      }
    }
  },
  44893: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(44902),
      Px = gx(44891);
    const Ux = new class {
      constructor(xx) {
        this.pack = xx, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, xx.onWanted((() => {
          this.release()
        }))
      }
      setGame(xx) {
        if (void 0 === xx && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const px = this.inGame();
        if (this.game = xx, this.update(), this.inGame() !== px)
          for (const gx of this.gameListeners) gx()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Zx.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Px.h)
  },
  44886: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      i: () => vx,
      m: () => fx,
      n: () => nx,
      r: () => hx,
      v: () => Lx,
      w: () => Tx
    });
    var Zx = gx(3032);
    const Px = 8388608,
      Ux = 1e3,
      bx = 3e4;
    class Fx extends Error {
      constructor(xx, px, gx) {
        super(`${"fetch"===xx?"fetching":"decoding"} ${px} failed`, gx), this.stage = xx, this.source = px, this.name = "ShellImageError"
      }
    }
    async function fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.M,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return kx(await zx(xx, px), "string" === typeof xx ? xx : null, gx)
    }
    async function zx(xx, px) {
      if ("string" !== typeof xx) return xx;
      try {
        return await px(xx)
      } catch (gx) {
        throw new Fx("fetch", xx, {
          cause: gx
        })
      }
    }
    async function kx(xx, px, gx) {
      try {
        const px = new Blob([xx.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(px, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: gx
        })
      } catch (Zx) {
        throw new Fx("decode", null !== px && void 0 !== px ? px : `${xx.byteLength} bytes`, {
          cause: Zx
        })
      }
    }
    let sx = null;
    const ax = new Map;
    let wx = 1;
    const Nx = new Map,
      lx = new Map,
      Ix = new Map;
    let cx = null;

    function vx(xx) {
      var px;
      if (sx = xx, null !== xx) {
        null === (px = xx.nbx) || void 0 === px || px.call(xx, qx);
        for (const [px, gx] of ax) dx(xx, px, gx);
        ax.clear()
      }
    }

    function dx(xx, px, gx) {
      Nx.has(px) && void 0 !== xx.Tbx ? xx.Tbx(px, gx) : xx.obx(px, gx)
    }

    function Yx(xx, px) {
      sx ? dx(sx, xx, px) : ax.set(xx, px)
    }

    function qx(xx) {
      const px = Nx.get(xx);
      void 0 === px || px.decoding || (px.decoding = !0, kx(px.bytes, px.url, px.orientation).then((gx => {
        px.decoding = !1, Nx.get(xx) === px ? (px.failures = 0, Yx(xx, gx)) : gx.close()
      }), (gx => {
        px.decoding = !1, px.failures++, 1 === px.failures && console.warn(`shellImages: decoding image ${xx} again failed; trying again until it decodes`, gx), setTimeout((() => {
          qx(xx)
        }), Math.min(Ux * 2 ** (px.failures - 1), bx))
      })))
    }

    function hx(xx) {
      const px = wx++;
      return Yx(px, xx), px
    }
    async function nx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zx.M,
        Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Ux && "string" === typeof px && function() {
          if (null === cx) {
            if ("undefined" === typeof window) return !1;
            let xx = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === xx) try {
              xx = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            cx = "off" !== xx
          }
          return cx
        }()) {
        const Zx = function(xx, px, gx, Zx) {
          const Px = `${gx} ${xx}`,
            Ux = lx.get(Px);
          if (void 0 === Ux) {
            const Ux = {
              key: Px,
              holders: new Set([Zx]),
              loaded: ox(xx, px, gx, !0)
            };
            return lx.set(Px, Ux), Ux.loaded.then((xx => {
              Ix.set(xx.id, Ux)
            }), (() => {
              lx.get(Px) === Ux && lx.delete(Px)
            })), Ux.loaded
          }
          if (Ux.holders.has(Zx)) return null;
          return Ux.holders.add(Zx), Ux.loaded.catch((() => ox(xx, px, gx, !0)))
        }(px, gx, Px, xx);
        if (null !== Zx) return Zx
      }
      return ox(px, gx, Px, Ux)
    }
    async function ox(xx, px, gx, Zx) {
      const Ux = "string" === typeof xx ? xx : null,
        bx = await zx(xx, px),
        Fx = await kx(bx, Ux, gx),
        {
          width: fx,
          height: sx
        } = Fx,
        ax = wx++;
      return Zx && fx * sx * 4 >= Px && Nx.set(ax, {
        bytes: bx.slice(),
        url: Ux,
        orientation: gx,
        decoding: !1,
        failures: 0
      }), Yx(ax, Fx), {
        id: ax,
        width: fx,
        height: sx
      }
    }

    function Lx(xx, px) {
      const gx = Ix.get(px);
      void 0 !== gx && (!gx.holders.delete(xx) || gx.holders.size > 0) || Cx(px)
    }

    function Tx(xx) {
      const px = Ix.get(xx);
      void 0 !== px && px.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${xx} is shared: releaseHeldImage releases it once its last holder does`) : Cx(xx)
    }

    function Cx(xx) {
      var px;
      const gx = Ix.get(xx);
      void 0 !== gx && (Ix.delete(xx), lx.get(gx.key) === gx && lx.delete(gx.key)), Nx.delete(xx);
      const Zx = ax.get(xx);
      if (Zx) return Zx.close(), void ax.delete(xx);
      null === (px = sx) || void 0 === px || px.Cbx(xx)
    }
  },
  44762: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_models_bg.8a4767aec6c64ed36210.wasm"
  },
  44758: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_workers_bg.bd68f91389f7c0e37bf4.wasm"
  },
  41606: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41598: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41613: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  41589: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41600: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44749: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Zx
    });
    const Zx = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new gx.U(gx(44758))
      }
    };
    const Px = {
      name: "bloxd_wasm_models",
      url: function() {
        return new gx.U(gx(44762))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);