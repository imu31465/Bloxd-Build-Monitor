export const id = 282;
export const ids = [282];
export const modules = {
  42365: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      d: () => vx
    });
    var Kx = Hx(2801),
      rx = Hx(742);

    function vx(xx, Ex) {
      return null !== xx.gameSource && (0, Kx.i)(Ex, xx.gameSource)
    }

    function Bx(xx, Ex) {
      if (null === xx.gameSource || "" === xx.gameSource || null === Ex) return !0;
      const Hx = (0, rx.l)(Ex) ? (0, rx.p)(Ex) : null;
      return null !== Hx && vx(xx, Hx)
    }
  },
  42315: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox
    });
    var Kx = Hx(730),
      rx = Hx(42323),
      vx = Hx(40150);
    async function Bx(xx) {
      const Ex = await (0, rx.i)({
        Helmet: Hx(42326),
        Chestplate: Hx(42335),
        Gauntlets: Hx(42343),
        Leggings: Hx(42345),
        Boots: Hx(42350)
      } [Kx.b[xx]]);
      try {
        return (0, vx.m)(Ex)
      } finally {
        Ex.close()
      }
    }
    const ox = new class {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.p;
        this.decode = xx, this.register = Ex, this.decoded = new Map
      }
      warm() {
        for (let xx = 0; xx < Kx.b.length; xx++) this.part(xx).catch((Ex => {
          console.warn(`The grayscale armour ${Kx.b[xx]} image didn't decode ahead of use`, Ex)
        }))
      }
      async load(xx, Ex) {
        const {
          width: Hx,
          height: vx,
          pixels: Bx
        } = await this.part(xx), ox = new ImageData(function(xx, Ex) {
          const Hx = new Uint8ClampedArray(xx.length);
          for (let Kx = 0; Kx < xx.length; Kx += 4) Hx[Kx] = Math.round(xx[Kx] * Ex[0] / 255), Hx[Kx + 1] = Math.round(xx[Kx + 1] * Ex[1] / 255), Hx[Kx + 2] = Math.round(xx[Kx + 2] * Ex[2] / 255), Hx[Kx + 3] = xx[Kx + 3];
          return Hx
        }(Bx, function(xx) {
          return [xx >>> 16 & 255, xx >>> 8 & 255, 255 & xx]
        }(Ex)), Hx, vx);
        let fx;
        try {
          fx = await createImageBitmap(ox, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (cx) {
          throw new rx.b("decode", `grayscale armour ${Kx.b[xx]}`, {
            cause: cx
          })
        }
        return {
          id: this.register(fx),
          width: Hx,
          height: vx
        }
      }
      part(xx) {
        const Ex = this.decoded.get(xx);
        if (void 0 !== Ex) return Ex;
        const Hx = this.decode(xx).catch((Ex => {
          throw this.decoded.delete(xx), Ex instanceof rx.b ? Ex : new rx.b("decode", `grayscale armour ${Kx.b[xx]}`, {
            cause: Ex
          })
        }));
        return this.decoded.set(xx, Hx), Hx
      }
    }
  },
  42306: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      f: () => Sx,
      g: () => px,
      j: () => hx,
      n: () => Yx
    });
    var Kx = Hx(40137),
      rx = Hx(40131),
      vx = Hx(42315),
      Bx = Hx(42323);
    const ox = 396,
      fx = 1,
      cx = 2,
      Tx = 3,
      px = {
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
      hx = {
        File: 0,
        Item: 1
      },
      Px = 0,
      Zx = 1,
      jx = 2;

    function Yx(xx) {
      const Ex = (0, Kx.m)();
      Ex.catch((() => {}));
      let rx = null;
      return {
        glbUrl: xx,
        lifeformAtlasUrl: async xx => (await Ex).lifeformAtlasUrl(xx),
        armourAtlasUrl: async () => (await Hx.e(10).then((() => Hx(37714)))).armourAtlasUrl,
        capeUrl: async xx => (await Ex).capeUrl(xx),
        attachmentImageUrl: async xx => (await Ex).attachmentImageUrl(xx),
        blockImageUrl: async xx => (await Ex).blockImageUrl(xx),
        groupAtlasUrl: async xx => (await Ex).groupAtlasUrl(xx),
        particleTextureUrl: async xx => (await Ex).particleTextureUrl(xx),
        particleItemUrl: async xx => (rx ??= Hx.e(50).then((() => Hx(54482))).catch((xx => {
          throw rx = null, xx
        })), (await rx).particleItemUrl(xx))
      }
    }
    class Sx {
      constructor(xx, Ex) {
        var Hx, ox, fx, cx, Tx;
        let px = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = xx, this.onFailure = Ex, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.hP = !1;
        const hx = null !== (Hx = px.pace) && void 0 !== Hx ? Hx : rx.e,
          Px = null !== (ox = px.load) && void 0 !== ox ? ox : (xx, Ex, Hx) => (0, Bx.k)(this, xx, px.fetchImage, Ex, Hx);
        this.load = (xx, Ex, Hx) => hx((() => Px(xx, Ex, Hx))), this.release = null !== (fx = px.release) && void 0 !== fx ? fx : xx => {
          (0, Bx.r)(this, xx)
        }, this.fetchFile = null !== (cx = px.fetchFile) && void 0 !== cx ? cx : xx => (0, Kx.k)(xx), this.greyscaleArmour = null !== (Tx = px.greyscaleArmour) && void 0 !== Tx ? Tx : vx.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(xx, Ex) {
        this.glbWrittenImages.set(xx, Ax(Ex))
      }
      glbTaken(xx, Ex) {
        const Hx = this.glbWrittenImages.get(xx);
        this.glbWrittenImages.delete(xx), Ex && this.setGlbImages(xx, void 0 !== Hx && Hx.length > 0 ? Hx : void 0)
      }
      setGlbImages(xx, Ex) {
        var Hx;
        this.glbTakenCount.set(xx, (null !== (Hx = this.glbTakenCount.get(xx)) && void 0 !== Hx ? Hx : 0) + 1), void 0 === Ex ? this.glbImages.delete(xx) : this.glbImages.set(xx, Ex);
        const Kx = [];
        for (const {
            key: rx
          }
          of this.loading.values()) rx.kind === px.Glb && rx.word === xx && Kx.push(rx);
        for (let rx = this.ready.length - 1; rx >= 0; rx--) {
          const {
            key: Ex,
            id: Hx
          } = this.ready[rx];
          Ex.kind === px.Glb && Ex.word === xx && (this.ready.splice(rx, 1), null !== Hx && (this.answered.delete(Hx), this.release(Hx)), Kx.push(Ex))
        }
        this.loadAgain(Kx)
      }
      onEvent(xx) {
        if (this.hP) return;
        const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
        for (let Hx = 0; Hx + 8 <= xx.byteLength; Hx += 8) {
          const xx = Ex.getUint8(Hx),
            Kx = Ex.getUint32(Hx + 4, !0);
          if (xx === Tx) {
            this.answered.delete(Kx), this.release(Kx);
            continue
          }
          const rx = {
            kind: Ex.getUint8(Hx + 1),
            index: Ex.getUint8(Hx + 2),
            word: Kx
          };
          xx === fx ? this.want(rx) : xx === cx && this.loading.delete(dx(rx))
        }
      }
      reload(xx, Ex) {
        const Hx = Hx => xx.includes(Hx.kind) && (void 0 === Ex || Ex(Hx)),
          Kx = new Map;
        for (const rx of this.answered.values()) Hx(rx) && Kx.set(dx(rx), rx);
        for (const [rx, {
            key: vx
          }] of this.loading) Hx(vx) && Kx.set(rx, vx);
        this.loadAgain(Kx.values())
      }
      loadAgain(xx) {
        for (const Ex of xx) this.loading.delete(dx(Ex)), this.want(Ex)
      }
      drain(xx) {
        if (null !== xx)
          for (; this.ready.length > 0;) {
            if (!xx(ox, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.hP = !0, this.loading.clear(), this.ready.length = 0;
        for (const xx of this.answered.keys()) this.release(xx);
        this.answered.clear()
      }
      want(xx) {
        const Ex = dx(xx);
        if (this.loading.has(Ex)) return;
        const Hx = {
          key: xx
        };
        this.loading.set(Ex, Hx), this.loadKey(xx).then((Kx => {
          this.hP || this.loading.get(Ex) !== Hx ? this.release(Kx.id) : (this.loading.delete(Ex), this.answered.set(Kx.id, xx), this.ready.push({
            record: ux(xx, Px, Kx),
            key: xx,
            id: Kx.id
          }))
        }), (Kx => {
          if (this.hP || this.loading.get(Ex) !== Hx) return;
          this.loading.delete(Ex), this.onFailure({
            key: xx,
            error: Kx
          });
          const rx = Kx instanceof Bx.b && "decode" === Kx.stage ? Zx : jx;
          this.ready.push({
            record: ux(xx, rx, null),
            key: xx,
            id: null
          })
        }))
      }
      async loadKey(xx) {
        switch (xx.kind) {
          case px.Glb:
            return this.load(await this.glbImage(xx), "none");
          case px.LifeformAtlas:
            return this.load(Gx(await this.sources.lifeformAtlasUrl(xx.word), xx), "none", !0);
          case px.ArmourAtlas:
            return this.load(Gx(await this.sources.armourAtlasUrl(), xx), "none");
          case px.Cape:
            return this.load(Gx(await this.sources.capeUrl(xx.word), xx), "none");
          case px.AttachmentImage:
            return this.load(Gx(await this.sources.attachmentImageUrl(xx.word), xx), "none");
          case px.GroupAtlas:
            return this.load(Gx(await this.sources.groupAtlasUrl(xx.word), xx), "none");
          case px.BlockImage:
            return this.load(Gx(await this.sources.blockImageUrl(xx.word), xx), "none");
          case px.Particle: {
            const Ex = await (xx.index === hx.Item ? this.sources.particleItemUrl(xx.word) : this.sources.particleTextureUrl(xx.word));
            return this.load(Gx(Ex, xx), "flipY")
          }
          case px.GreyscaleArmour:
            return this.greyscaleArmour.load(xx.index, xx.word);
          default:
            throw new Bx.b("fetch", `image kind ${xx.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(xx) {
        var Ex;
        let Hx = this.glbImages.get(xx.word);
        if (void 0 === Hx) {
          const Ex = this.glbTakenCount.get(xx.word),
            Kx = Gx(await this.sources.glbUrl(xx.word), xx);
          try {
            Hx = Ax(await this.fetchFile(Kx))
          } catch (rx) {
            throw new Bx.b("fetch", Kx, {
              cause: rx
            })
          }
          this.glbTakenCount.get(xx.word) === Ex && this.glbImages.set(xx.word, Hx)
        }
        const Kx = null === (Ex = Hx) || void 0 === Ex ? void 0 : Ex[xx.index];
        if (!Kx) throw new Bx.b("decode", `image ${xx.index} of file ${2147483647&xx.word}`, {
          cause: null
        });
        return Kx
      }
    }

    function dx(xx) {
      let {
        kind: Ex,
        index: Hx,
        word: Kx
      } = xx;
      return `${Ex}:${Hx}:${Kx}`
    }

    function Gx(xx, Ex) {
      if (null === xx) throw new Bx.b("fetch", `no URL for image ${dx(Ex)}`, {
        cause: null
      });
      return xx
    }

    function ux(xx, Ex, Hx) {
      var Kx, rx, vx;
      const Bx = new Uint8Array(16),
        ox = new DataView(Bx.buffer);
      return ox.setUint8(0, xx.kind), ox.setUint8(1, xx.index), ox.setUint8(2, Ex), ox.setUint32(4, xx.word, !0), ox.setUint32(8, null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.id) && void 0 !== Kx ? Kx : 0, !0), ox.setUint16(12, Math.min(null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx.width) && void 0 !== rx ? rx : 0, 65535), !0), ox.setUint16(14, Math.min(null !== (vx = null === Hx || void 0 === Hx ? void 0 : Hx.height) && void 0 !== vx ? vx : 0, 65535), !0), Bx
    }
    const ax = 1179937895,
      Rx = 1313821514,
      tx = 5130562;

    function Ax(xx) {
      var Ex;
      const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      if (xx.byteLength < 20 || Hx.getUint32(0, !0) !== ax || Hx.getUint32(16, !0) !== Rx) return [];
      let Kx, rx = 20 + Hx.getUint32(12, !0);
      try {
        Kx = JSON.parse((new TextDecoder).decode(xx.subarray(20, rx)))
      } catch {
        return []
      }
      for (; rx + 8 <= xx.byteLength && Hx.getUint32(rx + 4, !0) !== tx;) rx += 8 + Hx.getUint32(rx, !0);
      const vx = null !== (Ex = Kx.images) && void 0 !== Ex ? Ex : [];
      if (0 === vx.length || rx + 8 > xx.byteLength) return vx.map((() => null));
      const Bx = xx.subarray(rx + 8, Math.min(xx.byteLength, rx + 8 + Hx.getUint32(rx, !0)));
      return vx.map((xx => {
        var Ex, Hx, rx;
        const vx = void 0 === xx.bufferView || null === (Ex = Kx.bufferViews) || void 0 === Ex ? void 0 : Ex[xx.bufferView];
        if (!vx || 0 !== (null !== (Hx = vx.buffer) && void 0 !== Hx ? Hx : 0) || void 0 === vx.byteLength) return null;
        const ox = null !== (rx = vx.byteOffset) && void 0 !== rx ? rx : 0,
          fx = ox + vx.byteLength;
        return fx <= Bx.byteLength ? Bx.slice(ox, fx) : null
      }))
    }
  },
  42353: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Tx,
      g: () => vx,
      i: () => px,
      m: () => Bx
    });
    var Kx = Hx(42306),
      rx = Hx(40137);
    const vx = new class {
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
        const Ex = void 0 !== this.session && void 0 === xx;
        if (this.change((() => {
            this.session = xx
          })), Ex)
          for (const Hx of [...this.pageListeners]) Hx()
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
        const Ex = this.current;
        if (xx(), this.current !== Ex)
          for (const Hx of this.listeners) Hx()
      }
    };

    function Bx(xx, Ex) {
      return {
        ...xx,
        armourAtlasUrl: () => {
          var Hx, Kx;
          return null !== (Hx = null === (Kx = Ex()) || void 0 === Kx ? void 0 : Kx.armourAtlasUrl()) && void 0 !== Hx ? Hx : xx.armourAtlasUrl()
        },
        lifeformAtlasUrl: Hx => fx(Ex(), (xx => xx.LIFEFORM_ATLAS_PATHS[Hx]), (() => xx.lifeformAtlasUrl(Hx))),
        groupAtlasUrl: Hx => fx(Ex(), (xx => xx.GROUP_ATLAS_PATHS[Hx]), (() => xx.groupAtlasUrl(Hx))),
        particleItemUrl: Kx => cx(Ex(), (async () => {
          const xx = await Hx.e(50).then((() => Hx(54482))).catch((() => null));
          return (null === xx || void 0 === xx ? void 0 : xx.particleItemSprite(Kx)) || null
        }), (() => xx.particleItemUrl(Kx))),
        blockImageUrl: Hx => cx(Ex(), (async () => {
          var xx, Ex;
          return null !== (xx = null === (Ex = await ox()) || void 0 === Ex ? void 0 : Ex.blockImageName(Hx)) && void 0 !== xx ? xx : null
        }), (() => xx.blockImageUrl(Hx)))
      }
    }

    function ox() {
      return (0, rx.m)().catch((() => null))
    }

    function fx(xx, Ex, Hx) {
      return cx(xx, (async () => {
        var xx;
        const Hx = await ox(),
          Kx = null === Hx ? null : Ex(Hx),
          rx = null !== (xx = null === Kx || void 0 === Kx ? void 0 : Kx.slice(Kx.lastIndexOf("/") + 1)) && void 0 !== xx ? xx : null;
        return "Player_Atlas" === rx ? null : rx
      }), Hx)
    }
    async function cx(xx, Ex, Hx) {
      if (null !== xx) {
        const Hx = await Ex(),
          Kx = null === Hx ? null : xx.textureUrl(Hx);
        if (null !== Kx) return Kx
      }
      return Hx()
    }
    const Tx = 0;

    function px(xx) {
      const Ex = [Kx.g.ArmourAtlas, Kx.g.LifeformAtlas, Kx.g.GroupAtlas, Kx.g.BlockImage, Kx.g.Particle];
      xx.reload(Ex, (xx => {
        switch (xx.kind) {
          case Kx.g.Particle:
            return xx.index === Kx.j.Item;
          case Kx.g.LifeformAtlas:
            return xx.word !== Tx;
          default:
            return !0
        }
      }))
    }
  },
  42240: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx,
      h: () => ox,
      k: () => rx,
      o: () => vx
    });
    const Kx = 1e3;

    function rx() {
      fx((() => {
        window.location.reload()
      }))
    }

    function vx() {
      return new Promise((() => {}))
    }

    function Bx(xx) {
      fx((() => {
        window.location.replace(xx(window.location.href))
      }))
    }

    function ox(xx) {
      Promise.resolve().then((() => Hx(127))).then((Ex => {
        let {
          currentUrl: Hx
        } = Ex;
        Bx((() => Hx.mergeSearchParamsInto(xx)))
      }), (() => {
        Bx((() => xx))
      }))
    }

    function fx(xx) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Hx(2185))).then((Ex => {
        let {
          prepareForUnloadWithoutConfirmation: Hx
        } = Ex;
        try {
          Hx()
        } catch (Kx) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Kx), window.onbeforeunload = null
        }
        xx()
      }), (() => {
        window.onbeforeunload = null, xx()
      })) : xx()
    }
  },
  39773: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Gx,
      e: () => hx,
      h: () => Yx,
      l: () => Zx,
      p: () => Px,
      s: () => ux,
      t: () => Sx,
      w: () => dx,
      y: () => jx
    });
    var Kx = Hx(6579);
    const rx = 30,
      vx = 4;
    let Bx = 0,
      ox = [],
      fx = !1,
      cx = !1,
      Tx = Number.NEGATIVE_INFINITY,
      px = [];

    function hx() {
      0 === Bx && (fx = !1, cx = !1), Bx++;
      let xx = !1;
      return () => {
        xx || (xx = !0, Bx--)
      }
    }

    function Px() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rx;
      Bx + ox.length === 0 && (fx = !1);
      const Ex = {
        fps: xx
      };
      return ox.push(Ex), () => {
        const xx = ox.indexOf(Ex);
        xx >= 0 && ox.splice(xx, 1)
      }
    }

    function Zx(xx) {
      xx && (cx = !0)
    }

    function jx() {
      return cx
    }

    function Yx(xx) {
      fx = xx
    }

    function Sx() {
      return Bx > 0
    }

    function dx(xx) {
      return (0, Kx.b)(xx), !(Bx + ox.length > 0 && (fx || xx - Tx < 1e3 / Math.min(Bx > 0 ? rx : 1 / 0, ...ox.map((xx => xx.fps))) - vx)) && (Tx = xx, !0)
    }

    function Gx(xx) {
      return px.push(xx), () => {
        px = px.filter((Ex => Ex !== xx))
      }
    }

    function ux() {
      if (0 === px.length) return;
      const xx = px;
      px = [];
      for (const Hx of xx) try {
        Hx()
      } catch (Ex) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ex)
      }
    }
  },
  42252: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Rx,
      d: () => hx,
      f: () => Gx,
      h: () => ax,
      l: () => ux,
      n: () => tx
    });
    var Kx = Hx(852),
      rx = Hx(25),
      vx = Hx(30),
      Bx = Hx(5400),
      ox = Hx(1520),
      fx = Hx(37380),
      cx = Hx(939),
      Tx = Hx(113),
      px = Hx(849);

    function hx() {
      var xx;
      const Ex = (0, Bx.A)(),
        Hx = function(xx, Ex) {
          return {
            sampleCount: xx.antiAliasing ? 4 : 1,
            n: (0, Bx.s)(xx.pixelScale, Ex),
            pixelated: (0, Bx.r)(xx.pixelSmoothing)
          }
        }(rx.d.get("clientEscMenuOptions"), Ex);
      return Hx.sampleCount > 1 && (0, fx.c)() && (Hx.sampleCount = 1), Hx.n = null !== (xx = (0, fx.n)()) && void 0 !== xx ? xx : Hx.n, Kx.g.includes((0, Tx.getSoftwareRenderer)()) && (Hx.sampleCount = 1, Hx.n = Math.max(Hx.n, (0, Bx.s)(px.v.pixelScale, Ex))), Hx
    }
    let Px = null,
      Zx = null;
    const jx = new Set;
    let Yx = null;

    function Sx() {
      for (const xx of jx) xx()
    }

    function dx() {
      if (null === Px) {
        const xx = document.createElement("div");
        xx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", xx.setAttribute("aria-hidden", "true"), document.body.append(xx), Zx = xx, Px = new Bx.d(xx, Sx)
      }
      return Px
    }

    function Gx(xx) {
      const Ex = (0, Bx.l)(),
        [Hx, Kx] = dx().size(Ex);
      return (0, Bx.h)(Hx, Kx, Ex, xx.n)
    }

    function ux(xx) {
      var Ex, Hx, Kx, rx;
      const vx = (0, Bx.l)(),
        [fx, cx] = dx().size(vx);
      if (fx <= 0 || cx <= 0) return null;
      const Tx = (0, Bx.h)(fx, cx, vx, hx().n);
      return (0, Bx.f)(xx, Tx), xx.style.left = `${null!==(Ex=null===(Hx=Yx)||void 0===Hx?void 0:Hx.rect.left)&&void 0!==Ex?Ex:0}px`, xx.style.top = `${null!==(Kx=null===(rx=Yx)||void 0===rx?void 0:rx.rect.top)&&void 0!==Kx?Kx:0}px`, (0, ox.fb)(xx.style, Yx), Tx
    }

    function ax(xx) {
      Yx = xx, dx(), (0, ox._)(Zx.style, xx, ""), Sx()
    }

    function Rx(xx, Ex) {
      xx.style.imageRendering = (0, Bx.D)(Ex.pixelated)
    }

    function tx(xx, Ex) {
      const Hx = (0, vx.p)("appManagerUpdated|clientEscMenuOptions", (() => {
          Rx(xx, hx()), Ex()
        })),
        Kx = (0, fx.w)(Ex),
        rx = (0, cx.q)(Ex);
      return dx(), jx.add(Ex), () => {
        Hx(), Kx(), rx(), jx.delete(Ex)
      }
    }
  },
  42357: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(42365),
      rx = Hx(42353);
    const vx = new class {
      constructor(xx) {
        this.pack = xx, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, xx.onWanted((() => {
          this.release()
        }))
      }
      setGame(xx) {
        if (void 0 === xx && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Ex = this.inGame();
        if (this.game = xx, this.update(), this.inGame() !== Ex)
          for (const Hx of this.gameListeners) Hx()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Kx.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(rx.g)
  },
  42323: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx,
      f: () => Rx,
      i: () => Tx,
      k: () => nx,
      l: () => Px,
      p: () => Qx,
      r: () => Dx,
      v: () => Fx
    });
    var Kx = Hx(3148),
      rx = Hx(5356);
    const vx = 8388608,
      Bx = 65536;
    const ox = 1e3,
      fx = 3e4;
    class cx extends Error {
      constructor(xx, Ex, Hx) {
        super(`${"fetch"===xx?"fetching":"decoding"} ${Ex} failed`, Hx), this.stage = xx, this.source = Ex, this.name = "ShellImageError"
      }
    }
    async function Tx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.F,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Zx(await px(xx, Ex), "string" === typeof xx ? xx : null, Hx)
    }
    async function px(xx, Ex) {
      if ("string" !== typeof xx) return xx;
      try {
        return await Ex(xx)
      } catch (Hx) {
        throw new cx("fetch", xx, {
          cause: Hx
        })
      }
    }
    let hx = null;

    function Px(xx) {
      hx = xx
    }
    async function Zx(xx, Ex, Hx) {
      const Kx = hx,
        rx = null === Kx ? 0 : performance.now();
      let vx, Bx = 0;
      try {
        const Ex = new Blob([xx.slice()], {
            type: "image/png"
          }),
          rx = createImageBitmap(Ex, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Hx
          });
        Bx = null === Kx ? 0 : performance.now(), vx = await rx
      } catch (ox) {
        throw new cx("decode", null !== Ex && void 0 !== Ex ? Ex : `${xx.byteLength} bytes`, {
          cause: ox
        })
      }
      if (null !== Kx) try {
        Kx({
          url: Ex,
          bytes: xx.byteLength,
          width: vx.width,
          height: vx.height,
          startMs: rx,
          returnedMs: Bx,
          resolvedMs: performance.now()
        })
      } catch (fx) {
        console.warn("an image decode listener threw", fx)
      }
      return vx
    }
    let jx = null;
    const Yx = new Map;
    let Sx = 1;
    const dx = new Map,
      Gx = new Map,
      ux = new Map;
    let ax = null;

    function Rx(xx) {
      var Ex;
      if (jx = xx, null !== xx) {
        null === (Ex = xx.Y_) || void 0 === Ex || Ex.call(xx, bx);
        for (const [Ex, Hx] of Yx) tx(xx, Ex, Hx);
        Yx.clear()
      }
    }

    function tx(xx, Ex, Hx) {
      dx.has(Ex) && void 0 !== xx.A_ ? xx.A_(Ex, Hx) : xx.S_(Ex, Hx)
    }

    function Ax(xx, Ex) {
      jx ? tx(jx, xx, Ex) : Yx.set(xx, Ex)
    }

    function bx(xx) {
      const Ex = dx.get(xx);
      void 0 === Ex || Ex.decoding || (Ex.decoding = !0, Zx(Ex.bytes, Ex.url, Ex.orientation).then((Hx => {
        Ex.decoding = !1, dx.get(xx) === Ex ? (Ex.failures = 0, Ax(xx, Hx)) : Hx.close()
      }), (Hx => {
        Ex.decoding = !1, Ex.failures++, 1 === Ex.failures && console.warn(`shellImages: decoding image ${xx} again failed; trying again until it decodes`, Hx), setTimeout((() => {
          bx(xx)
        }), Math.min(ox * 2 ** (Ex.failures - 1), fx))
      })))
    }

    function Qx(xx) {
      const Ex = Sx++;
      return Ax(Ex, xx), Ex
    }
    async function nx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx.F,
        rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (vx && "string" === typeof Ex && function() {
          if (null === ax) {
            if ("undefined" === typeof window) return !1;
            let xx = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === xx) try {
              xx = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ax = "off" !== xx
          }
          return ax
        }()) {
        const Kx = function(xx, Ex, Hx, Kx) {
          const rx = `${Hx} ${xx}`,
            vx = Gx.get(rx);
          if (void 0 === vx) {
            const vx = {
              key: rx,
              holders: new Set([Kx]),
              loaded: wx(xx, Ex, Hx, !0)
            };
            return Gx.set(rx, vx), vx.loaded.then((xx => {
              ux.set(xx.id, vx)
            }), (() => {
              Gx.get(rx) === vx && Gx.delete(rx)
            })), vx.loaded
          }
          if (vx.holders.has(Kx)) return null;
          return vx.holders.add(Kx), vx.loaded.catch((() => wx(xx, Ex, Hx, !0)))
        }(Ex, Hx, rx, xx);
        if (null !== Kx) return Kx
      }
      return wx(Ex, Hx, rx, vx)
    }
    async function wx(xx, Ex, Hx, Kx) {
      const ox = "string" === typeof xx ? xx : null,
        fx = await px(xx, Ex),
        cx = await Zx(fx, ox, Hx),
        {
          width: Tx,
          height: hx
        } = cx,
        Px = Sx++;
      return Kx && Tx * hx * 4 >= ((0, rx.g)() ? Bx : vx) && dx.set(Px, {
        bytes: fx.slice(),
        url: ox,
        orientation: Hx,
        decoding: !1,
        failures: 0
      }), Ax(Px, cx), {
        id: Px,
        width: Tx,
        height: hx
      }
    }

    function Dx(xx, Ex) {
      const Hx = ux.get(Ex);
      void 0 !== Hx && (!Hx.holders.delete(xx) || Hx.holders.size > 0) || Xx(Ex)
    }

    function Fx(xx) {
      const Ex = ux.get(xx);
      void 0 !== Ex && Ex.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${xx} is shared: releaseHeldImage releases it once its last holder does`) : Xx(xx)
    }

    function Xx(xx) {
      var Ex;
      const Hx = ux.get(xx);
      void 0 !== Hx && (ux.delete(xx), Gx.get(Hx.key) === Hx && Gx.delete(Hx.key)), dx.delete(xx);
      const Kx = Yx.get(xx);
      if (Kx) return Kx.close(), void Yx.delete(xx);
      null === (Ex = jx) || void 0 === Ex || Ex.b_(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);