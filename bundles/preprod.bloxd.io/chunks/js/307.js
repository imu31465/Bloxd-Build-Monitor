export const id = 307;
export const ids = [307];
export const modules = {
  44956: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      h: () => Hb
    });
    var Yb = Qb(2737),
      Vb = Qb(760);

    function Hb(bb, Lb) {
      return null !== bb.gameSource && (0, Yb.n)(Lb, bb.gameSource)
    }

    function Sb(bb, Lb) {
      if (null === bb.gameSource || "" === bb.gameSource || null === Lb) return !0;
      const Qb = (0, Vb.l)(Lb) ? (0, Vb.s)(Lb) : null;
      return null !== Qb && Hb(bb, Qb)
    }
  },
  44935: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    var Yb = Qb(734),
      Vb = Qb(44938),
      Hb = Qb(39557);
    async function Sb(bb) {
      const Lb = await (0, Vb.h)({
        Helmet: Qb(41555),
        Chestplate: Qb(41560),
        Gauntlets: Qb(41576),
        Leggings: Qb(41563),
        Boots: Qb(41568)
      } [Yb.b[bb]]);
      try {
        return (0, Hb.q)(Lb)
      } finally {
        Lb.close()
      }
    }
    const rb = new class {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.k;
        this.decode = bb, this.register = Lb, this.decoded = new Map
      }
      warm() {
        for (let bb = 0; bb < Yb.b.length; bb++) this.part(bb).catch((Lb => {
          console.warn(`The grayscale armour ${Yb.b[bb]} image didn't decode ahead of use`, Lb)
        }))
      }
      async load(bb, Lb) {
        const {
          width: Qb,
          height: Hb,
          pixels: Sb
        } = await this.part(bb), rb = new ImageData(function(bb, Lb) {
          const Qb = new Uint8ClampedArray(bb.length);
          for (let Yb = 0; Yb < bb.length; Yb += 4) Qb[Yb] = Math.round(bb[Yb] * Lb[0] / 255), Qb[Yb + 1] = Math.round(bb[Yb + 1] * Lb[1] / 255), Qb[Yb + 2] = Math.round(bb[Yb + 2] * Lb[2] / 255), Qb[Yb + 3] = bb[Yb + 3];
          return Qb
        }(Sb, function(bb) {
          return [bb >>> 16 & 255, bb >>> 8 & 255, 255 & bb]
        }(Lb)), Qb, Hb);
        let fb;
        try {
          fb = await createImageBitmap(rb, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (mb) {
          throw new Vb.d("decode", `grayscale armour ${Yb.b[bb]}`, {
            cause: mb
          })
        }
        return {
          id: this.register(fb),
          width: Qb,
          height: Hb
        }
      }
      part(bb) {
        const Lb = this.decoded.get(bb);
        if (void 0 !== Lb) return Lb;
        const Qb = this.decode(bb).catch((Lb => {
          throw this.decoded.delete(bb), Lb instanceof Vb.d ? Lb : new Vb.d("decode", `grayscale armour ${Yb.b[bb]}`, {
            cause: Lb
          })
        }));
        return this.decoded.set(bb, Qb), Qb
      }
    }
  },
  44931: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      f: () => kb,
      i: () => Ab,
      j: () => Fb,
      l: () => Tb
    });
    var Yb = Qb(39543),
      Vb = Qb(44935),
      Hb = Qb(44938);
    const Sb = 396,
      rb = 1,
      fb = 2,
      mb = 3,
      Ab = {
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
      Fb = {
        File: 0,
        Item: 1
      },
      wb = 0,
      Xb = 1,
      Gb = 2;

    function Tb(bb) {
      const Lb = (0, Yb.k)();
      Lb.catch((() => {}));
      let Vb = null;
      return {
        glbUrl: bb,
        lifeformAtlasUrl: async bb => (await Lb).lifeformAtlasUrl(bb),
        armourAtlasUrl: async () => (await Qb.e(262).then((() => Qb(37066)))).armourAtlasUrl,
        capeUrl: async bb => (await Lb).capeUrl(bb),
        attachmentImageUrl: async bb => (await Lb).attachmentImageUrl(bb),
        blockImageUrl: async bb => (await Lb).blockImageUrl(bb),
        groupAtlasUrl: async bb => (await Lb).groupAtlasUrl(bb),
        particleTextureUrl: async bb => (await Lb).particleTextureUrl(bb),
        particleItemUrl: async bb => (Vb ??= Qb.e(49).then((() => Qb(58273))).catch((bb => {
          throw Vb = null, bb
        })), (await Vb).particleItemUrl(bb))
      }
    }
    class kb {
      constructor(bb, Lb) {
        var Qb, Sb, rb, fb;
        let mb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = bb, this.onFailure = Lb, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.lG = !1, this.load = null !== (Qb = mb.load) && void 0 !== Qb ? Qb : (bb, Lb, Qb) => (0, Hb.i)(this, bb, mb.fetchImage, Lb, Qb), this.release = null !== (Sb = mb.release) && void 0 !== Sb ? Sb : bb => {
          (0, Hb.n)(this, bb)
        }, this.fetchFile = null !== (rb = mb.fetchFile) && void 0 !== rb ? rb : bb => (0, Yb.f)(bb), this.greyscaleArmour = null !== (fb = mb.greyscaleArmour) && void 0 !== fb ? fb : Vb.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(bb, Lb) {
        this.glbWrittenImages.set(bb, zb(Lb))
      }
      glbTaken(bb, Lb) {
        const Qb = this.glbWrittenImages.get(bb);
        this.glbWrittenImages.delete(bb), Lb && this.setGlbImages(bb, void 0 !== Qb && Qb.length > 0 ? Qb : void 0)
      }
      setGlbImages(bb, Lb) {
        var Qb;
        this.glbTakenCount.set(bb, (null !== (Qb = this.glbTakenCount.get(bb)) && void 0 !== Qb ? Qb : 0) + 1), void 0 === Lb ? this.glbImages.delete(bb) : this.glbImages.set(bb, Lb);
        const Yb = [];
        for (const {
            key: Vb
          }
          of this.loading.values()) Vb.kind === Ab.Glb && Vb.word === bb && Yb.push(Vb);
        for (let Vb = this.ready.length - 1; Vb >= 0; Vb--) {
          const {
            key: Lb,
            id: Qb
          } = this.ready[Vb];
          Lb.kind === Ab.Glb && Lb.word === bb && (this.ready.splice(Vb, 1), null !== Qb && (this.answered.delete(Qb), this.release(Qb)), Yb.push(Lb))
        }
        this.loadAgain(Yb)
      }
      onEvent(bb) {
        if (this.lG) return;
        const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
        for (let Qb = 0; Qb + 8 <= bb.byteLength; Qb += 8) {
          const bb = Lb.getUint8(Qb),
            Yb = Lb.getUint32(Qb + 4, !0);
          if (bb === mb) {
            this.answered.delete(Yb), this.release(Yb);
            continue
          }
          const Vb = {
            kind: Lb.getUint8(Qb + 1),
            index: Lb.getUint8(Qb + 2),
            word: Yb
          };
          bb === rb ? this.want(Vb) : bb === fb && this.loading.delete(ib(Vb))
        }
      }
      reload(bb, Lb) {
        const Qb = Qb => bb.includes(Qb.kind) && (void 0 === Lb || Lb(Qb)),
          Yb = new Map;
        for (const Vb of this.answered.values()) Qb(Vb) && Yb.set(ib(Vb), Vb);
        for (const [Vb, {
            key: Hb
          }] of this.loading) Qb(Hb) && Yb.set(Vb, Hb);
        this.loadAgain(Yb.values())
      }
      loadAgain(bb) {
        for (const Lb of bb) this.loading.delete(ib(Lb)), this.want(Lb)
      }
      drain(bb) {
        if (null !== bb)
          for (; this.ready.length > 0;) {
            if (!bb(Sb, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.lG = !0, this.loading.clear(), this.ready.length = 0;
        for (const bb of this.answered.keys()) this.release(bb);
        this.answered.clear()
      }
      want(bb) {
        const Lb = ib(bb);
        if (this.loading.has(Lb)) return;
        const Qb = {
          key: bb
        };
        this.loading.set(Lb, Qb), this.loadKey(bb).then((Yb => {
          this.lG || this.loading.get(Lb) !== Qb ? this.release(Yb.id) : (this.loading.delete(Lb), this.answered.set(Yb.id, bb), this.ready.push({
            record: lb(bb, wb, Yb),
            key: bb,
            id: Yb.id
          }))
        }), (Yb => {
          if (this.lG || this.loading.get(Lb) !== Qb) return;
          this.loading.delete(Lb), this.onFailure({
            key: bb,
            error: Yb
          });
          const Vb = Yb instanceof Hb.d && "decode" === Yb.stage ? Xb : Gb;
          this.ready.push({
            record: lb(bb, Vb, null),
            key: bb,
            id: null
          })
        }))
      }
      async loadKey(bb) {
        switch (bb.kind) {
          case Ab.Glb:
            return this.load(await this.glbImage(bb), "none");
          case Ab.LifeformAtlas:
            return this.load(ab(await this.sources.lifeformAtlasUrl(bb.word), bb), "none", !0);
          case Ab.ArmourAtlas:
            return this.load(ab(await this.sources.armourAtlasUrl(), bb), "none");
          case Ab.Cape:
            return this.load(ab(await this.sources.capeUrl(bb.word), bb), "none");
          case Ab.AttachmentImage:
            return this.load(ab(await this.sources.attachmentImageUrl(bb.word), bb), "none");
          case Ab.GroupAtlas:
            return this.load(ab(await this.sources.groupAtlasUrl(bb.word), bb), "none");
          case Ab.BlockImage:
            return this.load(ab(await this.sources.blockImageUrl(bb.word), bb), "none");
          case Ab.Particle: {
            const Lb = await (bb.index === Fb.Item ? this.sources.particleItemUrl(bb.word) : this.sources.particleTextureUrl(bb.word));
            return this.load(ab(Lb, bb), "flipY")
          }
          case Ab.GreyscaleArmour:
            return this.greyscaleArmour.load(bb.index, bb.word);
          default:
            throw new Hb.d("fetch", `image kind ${bb.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(bb) {
        var Lb;
        let Qb = this.glbImages.get(bb.word);
        if (void 0 === Qb) {
          const Lb = this.glbTakenCount.get(bb.word),
            Yb = ab(await this.sources.glbUrl(bb.word), bb);
          try {
            Qb = zb(await this.fetchFile(Yb))
          } catch (Vb) {
            throw new Hb.d("fetch", Yb, {
              cause: Vb
            })
          }
          this.glbTakenCount.get(bb.word) === Lb && this.glbImages.set(bb.word, Qb)
        }
        const Yb = null === (Lb = Qb) || void 0 === Lb ? void 0 : Lb[bb.index];
        if (!Yb) throw new Hb.d("decode", `image ${bb.index} of file ${2147483647&bb.word}`, {
          cause: null
        });
        return Yb
      }
    }

    function ib(bb) {
      let {
        kind: Lb,
        index: Qb,
        word: Yb
      } = bb;
      return `${Lb}:${Qb}:${Yb}`
    }

    function ab(bb, Lb) {
      if (null === bb) throw new Hb.d("fetch", `no URL for image ${ib(Lb)}`, {
        cause: null
      });
      return bb
    }

    function lb(bb, Lb, Qb) {
      var Yb, Vb, Hb;
      const Sb = new Uint8Array(16),
        rb = new DataView(Sb.buffer);
      return rb.setUint8(0, bb.kind), rb.setUint8(1, bb.index), rb.setUint8(2, Lb), rb.setUint32(4, bb.word, !0), rb.setUint32(8, null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.id) && void 0 !== Yb ? Yb : 0, !0), rb.setUint16(12, Math.min(null !== (Vb = null === Qb || void 0 === Qb ? void 0 : Qb.width) && void 0 !== Vb ? Vb : 0, 65535), !0), rb.setUint16(14, Math.min(null !== (Hb = null === Qb || void 0 === Qb ? void 0 : Qb.height) && void 0 !== Hb ? Hb : 0, 65535), !0), Sb
    }
    const Nb = 1179937895,
      sb = 1313821514,
      xb = 5130562;

    function zb(bb) {
      var Lb;
      const Qb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
      if (bb.byteLength < 20 || Qb.getUint32(0, !0) !== Nb || Qb.getUint32(16, !0) !== sb) return [];
      let Yb, Vb = 20 + Qb.getUint32(12, !0);
      try {
        Yb = JSON.parse((new TextDecoder).decode(bb.subarray(20, Vb)))
      } catch {
        return []
      }
      for (; Vb + 8 <= bb.byteLength && Qb.getUint32(Vb + 4, !0) !== xb;) Vb += 8 + Qb.getUint32(Vb, !0);
      const Hb = null !== (Lb = Yb.images) && void 0 !== Lb ? Lb : [];
      if (0 === Hb.length || Vb + 8 > bb.byteLength) return Hb.map((() => null));
      const Sb = bb.subarray(Vb + 8, Math.min(bb.byteLength, Vb + 8 + Qb.getUint32(Vb, !0)));
      return Hb.map((bb => {
        var Lb, Qb, Vb;
        const Hb = void 0 === bb.bufferView || null === (Lb = Yb.bufferViews) || void 0 === Lb ? void 0 : Lb[bb.bufferView];
        if (!Hb || 0 !== (null !== (Qb = Hb.buffer) && void 0 !== Qb ? Qb : 0) || void 0 === Hb.byteLength) return null;
        const rb = null !== (Vb = Hb.byteOffset) && void 0 !== Vb ? Vb : 0,
          fb = rb + Hb.byteLength;
        return fb <= Sb.byteLength ? Sb.slice(rb, fb) : null
      }))
    }
  },
  44943: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      f: () => Hb,
      i: () => Fb,
      m: () => Sb
    });
    var Yb = Qb(44931),
      Vb = Qb(39543);
    const Hb = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(bb) {
        this.change((() => {
          this.page = bb
        }))
      }
      setSessionFiles(bb) {
        const Lb = void 0 !== this.session && void 0 === bb;
        if (this.change((() => {
            this.session = bb
          })), Lb)
          for (const Qb of [...this.pageListeners]) Qb()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(bb) {
        return this.pageListeners.add(bb), () => {
          this.pageListeners.delete(bb)
        }
      }
      setFollower(bb) {
        this.follower = bb, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const bb of [...this.wantedListeners]) bb();
        this.startFollower()
      }
      onWanted(bb) {
        return this.wantedListeners.add(bb), () => {
          this.wantedListeners.delete(bb)
        }
      }
      onChange(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      startFollower() {
        const bb = this.follower;
        this.isWanted && null !== bb && (this.follower = null, bb((() => {
          this.follower = bb
        })))
      }
      change(bb) {
        const Lb = this.current;
        if (bb(), this.current !== Lb)
          for (const Qb of this.listeners) Qb()
      }
    };

    function Sb(bb, Lb) {
      return {
        ...bb,
        armourAtlasUrl: () => {
          var Qb, Yb;
          return null !== (Qb = null === (Yb = Lb()) || void 0 === Yb ? void 0 : Yb.armourAtlasUrl()) && void 0 !== Qb ? Qb : bb.armourAtlasUrl()
        },
        lifeformAtlasUrl: Qb => fb(Lb(), (bb => bb.LIFEFORM_ATLAS_PATHS[Qb]), (() => bb.lifeformAtlasUrl(Qb))),
        groupAtlasUrl: Qb => fb(Lb(), (bb => bb.GROUP_ATLAS_PATHS[Qb]), (() => bb.groupAtlasUrl(Qb))),
        particleItemUrl: Yb => mb(Lb(), (async () => {
          const bb = await Qb.e(49).then((() => Qb(58273))).catch((() => null));
          return (null === bb || void 0 === bb ? void 0 : bb.particleItemSprite(Yb)) || null
        }), (() => bb.particleItemUrl(Yb))),
        blockImageUrl: Qb => mb(Lb(), (async () => {
          var bb, Lb;
          return null !== (bb = null === (Lb = await rb()) || void 0 === Lb ? void 0 : Lb.blockImageName(Qb)) && void 0 !== bb ? bb : null
        }), (() => bb.blockImageUrl(Qb)))
      }
    }

    function rb() {
      return (0, Vb.k)().catch((() => null))
    }

    function fb(bb, Lb, Qb) {
      return mb(bb, (async () => {
        var bb;
        const Qb = await rb(),
          Yb = null === Qb ? null : Lb(Qb),
          Vb = null !== (bb = null === Yb || void 0 === Yb ? void 0 : Yb.slice(Yb.lastIndexOf("/") + 1)) && void 0 !== bb ? bb : null;
        return "Player_Atlas" === Vb ? null : Vb
      }), Qb)
    }
    async function mb(bb, Lb, Qb) {
      if (null !== bb) {
        const Qb = await Lb(),
          Yb = null === Qb ? null : bb.textureUrl(Qb);
        if (null !== Yb) return Yb
      }
      return Qb()
    }
    const Ab = 0;

    function Fb(bb) {
      const Lb = [Yb.i.ArmourAtlas, Yb.i.LifeformAtlas, Yb.i.GroupAtlas, Yb.i.BlockImage, Yb.i.Particle];
      bb.reload(Lb, (bb => {
        switch (bb.kind) {
          case Yb.i.Particle:
            return bb.index === Yb.j.Item;
          case Yb.i.LifeformAtlas:
            return bb.word !== Ab;
          default:
            return !0
        }
      }))
    }
  },
  44882: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      e: () => rb,
      h: () => Vb,
      i: () => Hb
    });
    const Yb = 1e3;

    function Vb() {
      fb((() => {
        window.location.reload()
      }))
    }

    function Hb() {
      return new Promise((() => {}))
    }

    function Sb(bb) {
      fb((() => {
        window.location.replace(bb(window.location.href))
      }))
    }

    function rb(bb) {
      Promise.resolve().then((() => Qb(116))).then((Lb => {
        let {
          currentUrl: Qb
        } = Lb;
        Sb((() => Qb.mergeSearchParamsInto(bb)))
      }), (() => {
        Sb((() => bb))
      }))
    }

    function fb(bb) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Qb(2169))).then((Lb => {
        let {
          prepareForUnloadWithoutConfirmation: Qb
        } = Lb;
        try {
          Qb()
        } catch (Yb) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Yb), window.onbeforeunload = null
        }
        bb()
      }), (() => {
        window.onbeforeunload = null, bb()
      })) : bb()
    }
  },
  44862: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      g: () => mb
    });
    var Yb = Qb(39127),
      Vb = Qb(44851),
      Hb = Qb(5934),
      Sb = Qb(1005),
      rb = Qb(39379);
    async function fb(bb, Lb) {
      return await Promise.all([(0, Hb.g)(void 0, !0), (0, Sb.l)()]), (0, Yb.s)(bb, Vb.g, {
        ...Lb,
        memoryMaximumBytes: (0, rb.p)()
      })
    }
    async function mb() {
      return await (0, Hb.g)(void 0, !0), (0, Yb.v)((0, rb.p)())
    }
  },
  44892: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => xb,
      e: () => wb,
      f: () => lb,
      j: () => sb,
      m: () => Nb,
      p: () => zb
    });
    var Yb = Qb(872),
      Vb = Qb(23),
      Hb = Qb(30),
      Sb = Qb(4991),
      rb = Qb(1589),
      fb = Qb(36714),
      mb = Qb(983),
      Ab = Qb(111),
      Fb = Qb(863);

    function wb() {
      var bb;
      const Lb = (0, Sb.J)(),
        Qb = function(bb, Lb) {
          return {
            sampleCount: bb.antiAliasing ? 4 : 1,
            n: (0, Sb.w)(bb.pixelScale, Lb),
            pixelated: (0, Sb.u)(bb.pixelSmoothing)
          }
        }(Vb.c.get("clientEscMenuOptions"), Lb);
      return Qb.sampleCount > 1 && (0, fb.b)() && (Qb.sampleCount = 1), Qb.n = null !== (bb = (0, fb.o)()) && void 0 !== bb ? bb : Qb.n, Yb.f.includes((0, Ab.getSoftwareRenderer)()) && (Qb.sampleCount = 1, Qb.n = Math.max(Qb.n, (0, Sb.w)(Fb.t.pixelScale, Lb))), Qb
    }
    let Xb = null,
      Gb = null;
    const Tb = new Set;
    let kb = null;

    function ib() {
      for (const bb of Tb) bb()
    }

    function ab() {
      if (null === Xb) {
        const bb = document.createElement("div");
        bb.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", bb.setAttribute("aria-hidden", "true"), document.body.append(bb), Gb = bb, Xb = new Sb.b(bb, ib)
      }
      return Xb
    }

    function lb(bb) {
      const Lb = (0, Sb.l)(),
        [Qb, Yb] = ab().size(Lb);
      return (0, Sb.h)(Qb, Yb, Lb, bb.n)
    }

    function Nb(bb) {
      var Lb, Qb, Yb, Vb;
      const Hb = (0, Sb.l)(),
        [fb, mb] = ab().size(Hb);
      if (fb <= 0 || mb <= 0) return null;
      const Ab = (0, Sb.h)(fb, mb, Hb, wb().n);
      return (0, Sb.f)(bb, Ab), bb.style.left = `${null!==(Lb=null===(Qb=kb)||void 0===Qb?void 0:Qb.rect.left)&&void 0!==Lb?Lb:0}px`, bb.style.top = `${null!==(Yb=null===(Vb=kb)||void 0===Vb?void 0:Vb.rect.top)&&void 0!==Yb?Yb:0}px`, (0, rb.rb)(bb.style, kb), Ab
    }

    function sb(bb) {
      kb = bb, ab(), (0, rb.jb)(Gb.style, bb, ""), ib()
    }

    function xb(bb, Lb) {
      bb.style.imageRendering = (0, Sb.N)(Lb.pixelated)
    }

    function zb(bb, Lb) {
      const Qb = (0, Hb.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          xb(bb, wb()), Lb()
        })),
        Yb = (0, fb.x)(Lb),
        Vb = (0, mb.n)(Lb);
      return ab(), Tb.add(Lb), () => {
        Qb(), Yb(), Vb(), Tb.delete(Lb)
      }
    }
  },
  44952: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(44956),
      Vb = Qb(44943);
    const Hb = new class {
      constructor(bb) {
        this.pack = bb, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, bb.onWanted((() => {
          this.release()
        }))
      }
      setGame(bb) {
        if (void 0 === bb && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Lb = this.inGame();
        if (this.game = bb, this.update(), this.inGame() !== Lb)
          for (const Qb of this.gameListeners) Qb()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(bb) {
        return this.gameListeners.add(bb), () => {
          this.gameListeners.delete(bb)
        }
      }
      unwantedLeave(bb) {
        bb && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(bb) {
        null !== bb && bb === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const bb = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, bb && this.setGame(void 0)
      }
      setSettled(bb) {
        this.settle = bb, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Yb.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Vb.f)
  },
  44938: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      f: () => ab,
      h: () => fb,
      i: () => zb,
      k: () => xb,
      n: () => gb,
      r: () => Jb
    });
    var Yb = Qb(2979);
    const Vb = 8388608,
      Hb = 1e3,
      Sb = 3e4;
    class rb extends Error {
      constructor(bb, Lb, Qb) {
        super(`${"fetch"===bb?"fetching":"decoding"} ${Lb} failed`, Qb), this.stage = bb, this.source = Lb, this.name = "ShellImageError"
      }
    }
    async function fb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.G,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Ab(await mb(bb, Lb), "string" === typeof bb ? bb : null, Qb)
    }
    async function mb(bb, Lb) {
      if ("string" !== typeof bb) return bb;
      try {
        return await Lb(bb)
      } catch (Qb) {
        throw new rb("fetch", bb, {
          cause: Qb
        })
      }
    }
    async function Ab(bb, Lb, Qb) {
      try {
        const Lb = new Blob([bb.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Lb, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Qb
        })
      } catch (Yb) {
        throw new rb("decode", null !== Lb && void 0 !== Lb ? Lb : `${bb.byteLength} bytes`, {
          cause: Yb
        })
      }
    }
    let Fb = null;
    const wb = new Map;
    let Xb = 1;
    const Gb = new Map,
      Tb = new Map,
      kb = new Map;
    let ib = null;

    function ab(bb) {
      var Lb;
      if (Fb = bb, null !== bb) {
        null === (Lb = bb.qrb) || void 0 === Lb || Lb.call(bb, sb);
        for (const [Lb, Qb] of wb) lb(bb, Lb, Qb);
        wb.clear()
      }
    }

    function lb(bb, Lb, Qb) {
      Gb.has(Lb) && void 0 !== bb.yrb ? bb.yrb(Lb, Qb) : bb.urb(Lb, Qb)
    }

    function Nb(bb, Lb) {
      Fb ? lb(Fb, bb, Lb) : wb.set(bb, Lb)
    }

    function sb(bb) {
      const Lb = Gb.get(bb);
      void 0 === Lb || Lb.decoding || (Lb.decoding = !0, Ab(Lb.bytes, Lb.url, Lb.orientation).then((Qb => {
        Lb.decoding = !1, Gb.get(bb) === Lb ? (Lb.failures = 0, Nb(bb, Qb)) : Qb.close()
      }), (Qb => {
        Lb.decoding = !1, Lb.failures++, 1 === Lb.failures && console.warn(`shellImages: decoding image ${bb} again failed; trying again until it decodes`, Qb), setTimeout((() => {
          sb(bb)
        }), Math.min(Hb * 2 ** (Lb.failures - 1), Sb))
      })))
    }

    function xb(bb) {
      const Lb = Xb++;
      return Nb(Lb, bb), Lb
    }
    async function zb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yb.G,
        Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Hb && "string" === typeof Lb && function() {
          if (null === ib) {
            if ("undefined" === typeof window) return !1;
            let bb = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === bb) try {
              bb = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ib = "off" !== bb
          }
          return ib
        }()) {
        const Yb = function(bb, Lb, Qb, Yb) {
          const Vb = `${Qb} ${bb}`,
            Hb = Tb.get(Vb);
          if (void 0 === Hb) {
            const Hb = {
              key: Vb,
              holders: new Set([Yb]),
              loaded: Pb(bb, Lb, Qb, !0)
            };
            return Tb.set(Vb, Hb), Hb.loaded.then((bb => {
              kb.set(bb.id, Hb)
            }), (() => {
              Tb.get(Vb) === Hb && Tb.delete(Vb)
            })), Hb.loaded
          }
          if (Hb.holders.has(Yb)) return null;
          return Hb.holders.add(Yb), Hb.loaded.catch((() => Pb(bb, Lb, Qb, !0)))
        }(Lb, Qb, Vb, bb);
        if (null !== Yb) return Yb
      }
      return Pb(Lb, Qb, Vb, Hb)
    }
    async function Pb(bb, Lb, Qb, Yb) {
      const Hb = "string" === typeof bb ? bb : null,
        Sb = await mb(bb, Lb),
        rb = await Ab(Sb, Hb, Qb),
        {
          width: fb,
          height: Fb
        } = rb,
        wb = Xb++;
      return Yb && fb * Fb * 4 >= Vb && Gb.set(wb, {
        bytes: Sb.slice(),
        url: Hb,
        orientation: Qb,
        decoding: !1,
        failures: 0
      }), Nb(wb, rb), {
        id: wb,
        width: fb,
        height: Fb
      }
    }

    function gb(bb, Lb) {
      const Qb = kb.get(Lb);
      void 0 !== Qb && (!Qb.holders.delete(bb) || Qb.holders.size > 0) || eb(Lb)
    }

    function Jb(bb) {
      const Lb = kb.get(bb);
      void 0 !== Lb && Lb.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${bb} is shared: releaseHeldImage releases it once its last holder does`) : eb(bb)
    }

    function eb(bb) {
      var Lb;
      const Qb = kb.get(bb);
      void 0 !== Qb && (kb.delete(bb), Tb.get(Qb.key) === Qb && Tb.delete(Qb.key)), Gb.delete(bb);
      const Yb = wb.get(bb);
      if (Yb) return Yb.close(), void wb.delete(bb);
      null === (Lb = Fb) || void 0 === Lb || Lb.Wrb(bb)
    }
  },
  44860: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_models_bg.cfd43b2223bae0119a43.wasm"
  },
  44856: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_workers_bg.db90bcf491add5da29dd.wasm"
  },
  41568: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41560: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41576: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  41555: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41563: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44851: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      g: () => Yb
    });
    const Yb = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Qb.U(Qb(44856))
      }
    };
    const Vb = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Qb.U(Qb(44860))
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);