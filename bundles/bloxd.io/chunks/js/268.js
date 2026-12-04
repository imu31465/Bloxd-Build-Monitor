export const id = 268;
export const ids = [268];
export const modules = {
  44318: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      h: () => Ys
    });
    var Ps = qs(2713),
      as = qs(782);

    function Ys(ss, Ms) {
      return null !== ss.gameSource && (0, Ps.j)(Ms, ss.gameSource)
    }

    function bs(ss, Ms) {
      if (null === ss.gameSource || "" === ss.gameSource || null === Ms) return !0;
      const qs = (0, as.o)(Ms) ? (0, as.u)(Ms) : null;
      return null !== qs && Ys(ss, qs)
    }
  },
  44300: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs
    });
    var Ps = qs(758),
      as = qs(44307),
      Ys = qs(39051);
    async function bs(ss) {
      const Ms = await (0, as.k)({
        Helmet: qs(40999),
        Chestplate: qs(41001),
        Gauntlets: qs(41018),
        Leggings: qs(41009),
        Boots: qs(41014)
      } [Ps.e[ss]]);
      try {
        return (0, Ys.m)(Ms)
      } finally {
        Ms.close()
      }
    }
    const gs = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as.p;
        this.decode = ss, this.register = Ms, this.decoded = new Map
      }
      warm() {
        for (let ss = 0; ss < Ps.e.length; ss++) this.part(ss).catch((Ms => {
          console.warn(`The grayscale armour ${Ps.e[ss]} image didn't decode ahead of use`, Ms)
        }))
      }
      async load(ss, Ms) {
        const {
          width: qs,
          height: Ys,
          pixels: bs
        } = await this.part(ss), gs = new ImageData(function(ss, Ms) {
          const qs = new Uint8ClampedArray(ss.length);
          for (let Ps = 0; Ps < ss.length; Ps += 4) qs[Ps] = Math.round(ss[Ps] * Ms[0] / 255), qs[Ps + 1] = Math.round(ss[Ps + 1] * Ms[1] / 255), qs[Ps + 2] = Math.round(ss[Ps + 2] * Ms[2] / 255), qs[Ps + 3] = ss[Ps + 3];
          return qs
        }(bs, function(ss) {
          return [ss >>> 16 & 255, ss >>> 8 & 255, 255 & ss]
        }(Ms)), qs, Ys);
        let vs;
        try {
          vs = await createImageBitmap(gs, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (Fs) {
          throw new as.d("decode", `grayscale armour ${Ps.e[ss]}`, {
            cause: Fs
          })
        }
        return {
          id: this.register(vs),
          width: qs,
          height: Ys
        }
      }
      part(ss) {
        const Ms = this.decoded.get(ss);
        if (void 0 !== Ms) return Ms;
        const qs = this.decode(ss).catch((Ms => {
          throw this.decoded.delete(ss), Ms instanceof as.d ? Ms : new as.d("decode", `grayscale armour ${Ps.e[ss]}`, {
            cause: Ms
          })
        }));
        return this.decoded.set(ss, qs), qs
      }
    }
  },
  44291: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => is,
      i: () => zs,
      k: () => Xs,
      n: () => Os
    });
    var Ps = qs(39046),
      as = qs(44300),
      Ys = qs(44307);
    const bs = 396,
      gs = 1,
      vs = 2,
      Fs = 3,
      zs = {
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
      Xs = {
        File: 0,
        Item: 1
      },
      ds = 0,
      os = 1,
      Bs = 2;

    function Os(ss) {
      const Ms = (0, Ps.l)();
      Ms.catch((() => {}));
      let as = null;
      return {
        glbUrl: ss,
        lifeformAtlasUrl: async ss => (await Ms).lifeformAtlasUrl(ss),
        armourAtlasUrl: async () => (await qs.e(259).then((() => qs(36648)))).armourAtlasUrl,
        capeUrl: async ss => (await Ms).capeUrl(ss),
        attachmentImageUrl: async ss => (await Ms).attachmentImageUrl(ss),
        blockImageUrl: async ss => (await Ms).blockImageUrl(ss),
        groupAtlasUrl: async ss => (await Ms).groupAtlasUrl(ss),
        particleTextureUrl: async ss => (await Ms).particleTextureUrl(ss),
        particleItemUrl: async ss => (as ??= qs.e(49).then((() => qs(57556))).catch((ss => {
          throw as = null, ss
        })), (await as).particleItemUrl(ss))
      }
    }
    class is {
      constructor(ss, Ms) {
        var qs, bs, gs, vs;
        let Fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ss, this.onFailure = Ms, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.kB = !1, this.load = null !== (qs = Fs.load) && void 0 !== qs ? qs : (ss, Ms, qs) => (0, Ys.o)(this, ss, Fs.fetchImage, Ms, qs), this.release = null !== (bs = Fs.release) && void 0 !== bs ? bs : ss => {
          (0, Ys.q)(this, ss)
        }, this.fetchFile = null !== (gs = Fs.fetchFile) && void 0 !== gs ? gs : ss => (0, Ps.h)(ss), this.greyscaleArmour = null !== (vs = Fs.greyscaleArmour) && void 0 !== vs ? vs : as.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ss, Ms) {
        this.glbWrittenImages.set(ss, Ws(Ms))
      }
      glbTaken(ss, Ms) {
        const qs = this.glbWrittenImages.get(ss);
        this.glbWrittenImages.delete(ss), Ms && this.setGlbImages(ss, void 0 !== qs && qs.length > 0 ? qs : void 0)
      }
      setGlbImages(ss, Ms) {
        var qs;
        this.glbTakenCount.set(ss, (null !== (qs = this.glbTakenCount.get(ss)) && void 0 !== qs ? qs : 0) + 1), void 0 === Ms ? this.glbImages.delete(ss) : this.glbImages.set(ss, Ms);
        const Ps = [];
        for (const {
            key: as
          }
          of this.loading.values()) as.kind === zs.Glb && as.word === ss && Ps.push(as);
        for (let as = this.ready.length - 1; as >= 0; as--) {
          const {
            key: Ms,
            id: qs
          } = this.ready[as];
          Ms.kind === zs.Glb && Ms.word === ss && (this.ready.splice(as, 1), null !== qs && (this.answered.delete(qs), this.release(qs)), Ps.push(Ms))
        }
        this.loadAgain(Ps)
      }
      onEvent(ss) {
        if (this.kB) return;
        const Ms = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (let qs = 0; qs + 8 <= ss.byteLength; qs += 8) {
          const ss = Ms.getUint8(qs),
            Ps = Ms.getUint32(qs + 4, !0);
          if (ss === Fs) {
            this.answered.delete(Ps), this.release(Ps);
            continue
          }
          const as = {
            kind: Ms.getUint8(qs + 1),
            index: Ms.getUint8(qs + 2),
            word: Ps
          };
          ss === gs ? this.want(as) : ss === vs && this.loading.delete(Ds(as))
        }
      }
      reload(ss, Ms) {
        const qs = qs => ss.includes(qs.kind) && (void 0 === Ms || Ms(qs)),
          Ps = new Map;
        for (const as of this.answered.values()) qs(as) && Ps.set(Ds(as), as);
        for (const [as, {
            key: Ys
          }] of this.loading) qs(Ys) && Ps.set(as, Ys);
        this.loadAgain(Ps.values())
      }
      loadAgain(ss) {
        for (const Ms of ss) this.loading.delete(Ds(Ms)), this.want(Ms)
      }
      drain(ss) {
        if (null !== ss)
          for (; this.ready.length > 0;) {
            if (!ss(bs, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.kB = !0, this.loading.clear(), this.ready.length = 0;
        for (const ss of this.answered.keys()) this.release(ss);
        this.answered.clear()
      }
      want(ss) {
        const Ms = Ds(ss);
        if (this.loading.has(Ms)) return;
        const qs = {
          key: ss
        };
        this.loading.set(Ms, qs), this.loadKey(ss).then((Ps => {
          this.kB || this.loading.get(Ms) !== qs ? this.release(Ps.id) : (this.loading.delete(Ms), this.answered.set(Ps.id, ss), this.ready.push({
            record: Gs(ss, ds, Ps),
            key: ss,
            id: Ps.id
          }))
        }), (Ps => {
          if (this.kB || this.loading.get(Ms) !== qs) return;
          this.loading.delete(Ms), this.onFailure({
            key: ss,
            error: Ps
          });
          const as = Ps instanceof Ys.d && "decode" === Ps.stage ? os : Bs;
          this.ready.push({
            record: Gs(ss, as, null),
            key: ss,
            id: null
          })
        }))
      }
      async loadKey(ss) {
        switch (ss.kind) {
          case zs.Glb:
            return this.load(await this.glbImage(ss), "none");
          case zs.LifeformAtlas:
            return this.load(ts(await this.sources.lifeformAtlasUrl(ss.word), ss), "none", !0);
          case zs.ArmourAtlas:
            return this.load(ts(await this.sources.armourAtlasUrl(), ss), "none");
          case zs.Cape:
            return this.load(ts(await this.sources.capeUrl(ss.word), ss), "none");
          case zs.AttachmentImage:
            return this.load(ts(await this.sources.attachmentImageUrl(ss.word), ss), "none");
          case zs.GroupAtlas:
            return this.load(ts(await this.sources.groupAtlasUrl(ss.word), ss), "none");
          case zs.BlockImage:
            return this.load(ts(await this.sources.blockImageUrl(ss.word), ss), "none");
          case zs.Particle: {
            const Ms = await (ss.index === Xs.Item ? this.sources.particleItemUrl(ss.word) : this.sources.particleTextureUrl(ss.word));
            return this.load(ts(Ms, ss), "flipY")
          }
          case zs.GreyscaleArmour:
            return this.greyscaleArmour.load(ss.index, ss.word);
          default:
            throw new Ys.d("fetch", `image kind ${ss.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ss) {
        var Ms;
        let qs = this.glbImages.get(ss.word);
        if (void 0 === qs) {
          const Ms = this.glbTakenCount.get(ss.word),
            Ps = ts(await this.sources.glbUrl(ss.word), ss);
          try {
            qs = Ws(await this.fetchFile(Ps))
          } catch (as) {
            throw new Ys.d("fetch", Ps, {
              cause: as
            })
          }
          this.glbTakenCount.get(ss.word) === Ms && this.glbImages.set(ss.word, qs)
        }
        const Ps = null === (Ms = qs) || void 0 === Ms ? void 0 : Ms[ss.index];
        if (!Ps) throw new Ys.d("decode", `image ${ss.index} of file ${2147483647&ss.word}`, {
          cause: null
        });
        return Ps
      }
    }

    function Ds(ss) {
      let {
        kind: Ms,
        index: qs,
        word: Ps
      } = ss;
      return `${Ms}:${qs}:${Ps}`
    }

    function ts(ss, Ms) {
      if (null === ss) throw new Ys.d("fetch", `no URL for image ${Ds(Ms)}`, {
        cause: null
      });
      return ss
    }

    function Gs(ss, Ms, qs) {
      var Ps, as, Ys;
      const bs = new Uint8Array(16),
        gs = new DataView(bs.buffer);
      return gs.setUint8(0, ss.kind), gs.setUint8(1, ss.index), gs.setUint8(2, Ms), gs.setUint32(4, ss.word, !0), gs.setUint32(8, null !== (Ps = null === qs || void 0 === qs ? void 0 : qs.id) && void 0 !== Ps ? Ps : 0, !0), gs.setUint16(12, Math.min(null !== (as = null === qs || void 0 === qs ? void 0 : qs.width) && void 0 !== as ? as : 0, 65535), !0), gs.setUint16(14, Math.min(null !== (Ys = null === qs || void 0 === qs ? void 0 : qs.height) && void 0 !== Ys ? Ys : 0, 65535), !0), bs
    }
    const Zs = 1179937895,
      Us = 1313821514,
      Qs = 5130562;

    function Ws(ss) {
      var Ms;
      const qs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      if (ss.byteLength < 20 || qs.getUint32(0, !0) !== Zs || qs.getUint32(16, !0) !== Us) return [];
      let Ps, as = 20 + qs.getUint32(12, !0);
      try {
        Ps = JSON.parse((new TextDecoder).decode(ss.subarray(20, as)))
      } catch {
        return []
      }
      for (; as + 8 <= ss.byteLength && qs.getUint32(as + 4, !0) !== Qs;) as += 8 + qs.getUint32(as, !0);
      const Ys = null !== (Ms = Ps.images) && void 0 !== Ms ? Ms : [];
      if (0 === Ys.length || as + 8 > ss.byteLength) return Ys.map((() => null));
      const bs = ss.subarray(as + 8, Math.min(ss.byteLength, as + 8 + qs.getUint32(as, !0)));
      return Ys.map((ss => {
        var Ms, qs, as;
        const Ys = void 0 === ss.bufferView || null === (Ms = Ps.bufferViews) || void 0 === Ms ? void 0 : Ms[ss.bufferView];
        if (!Ys || 0 !== (null !== (qs = Ys.buffer) && void 0 !== qs ? qs : 0) || void 0 === Ys.byteLength) return null;
        const gs = null !== (as = Ys.byteOffset) && void 0 !== as ? as : 0,
          vs = gs + Ys.byteLength;
        return vs <= bs.byteLength ? bs.slice(gs, vs) : null
      }))
    }
  },
  44311: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => zs,
      h: () => Ys,
      i: () => Xs,
      j: () => bs
    });
    var Ps = qs(44291),
      as = qs(39046);
    const Ys = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(ss) {
        this.change((() => {
          this.page = ss
        }))
      }
      setSessionFiles(ss) {
        const Ms = void 0 !== this.session && void 0 === ss;
        if (this.change((() => {
            this.session = ss
          })), Ms)
          for (const qs of [...this.pageListeners]) qs()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(ss) {
        return this.pageListeners.add(ss), () => {
          this.pageListeners.delete(ss)
        }
      }
      setFollower(ss) {
        this.follower = ss, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const ss of [...this.wantedListeners]) ss();
        this.startFollower()
      }
      onWanted(ss) {
        return this.wantedListeners.add(ss), () => {
          this.wantedListeners.delete(ss)
        }
      }
      onChange(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      startFollower() {
        const ss = this.follower;
        this.isWanted && null !== ss && (this.follower = null, ss((() => {
          this.follower = ss
        })))
      }
      change(ss) {
        const Ms = this.current;
        if (ss(), this.current !== Ms)
          for (const qs of this.listeners) qs()
      }
    };

    function bs(ss, Ms) {
      return {
        ...ss,
        armourAtlasUrl: () => {
          var qs, Ps;
          return null !== (qs = null === (Ps = Ms()) || void 0 === Ps ? void 0 : Ps.armourAtlasUrl()) && void 0 !== qs ? qs : ss.armourAtlasUrl()
        },
        lifeformAtlasUrl: qs => vs(Ms(), (ss => ss.LIFEFORM_ATLAS_PATHS[qs]), (() => ss.lifeformAtlasUrl(qs))),
        groupAtlasUrl: qs => vs(Ms(), (ss => ss.GROUP_ATLAS_PATHS[qs]), (() => ss.groupAtlasUrl(qs))),
        particleItemUrl: Ps => Fs(Ms(), (async () => {
          const ss = await qs.e(49).then((() => qs(57556))).catch((() => null));
          return (null === ss || void 0 === ss ? void 0 : ss.particleItemSprite(Ps)) || null
        }), (() => ss.particleItemUrl(Ps))),
        blockImageUrl: qs => Fs(Ms(), (async () => {
          var ss, Ms;
          return null !== (ss = null === (Ms = await gs()) || void 0 === Ms ? void 0 : Ms.blockImageName(qs)) && void 0 !== ss ? ss : null
        }), (() => ss.blockImageUrl(qs)))
      }
    }

    function gs() {
      return (0, as.l)().catch((() => null))
    }

    function vs(ss, Ms, qs) {
      return Fs(ss, (async () => {
        var ss;
        const qs = await gs(),
          Ps = null === qs ? null : Ms(qs),
          as = null !== (ss = null === Ps || void 0 === Ps ? void 0 : Ps.slice(Ps.lastIndexOf("/") + 1)) && void 0 !== ss ? ss : null;
        return "Player_Atlas" === as ? null : as
      }), qs)
    }
    async function Fs(ss, Ms, qs) {
      if (null !== ss) {
        const qs = await Ms(),
          Ps = null === qs ? null : ss.textureUrl(qs);
        if (null !== Ps) return Ps
      }
      return qs()
    }
    const zs = 0;

    function Xs(ss) {
      const Ms = [Ps.i.ArmourAtlas, Ps.i.LifeformAtlas, Ps.i.GroupAtlas, Ps.i.BlockImage, Ps.i.Particle];
      ss.reload(Ms, (ss => {
        switch (ss.kind) {
          case Ps.i.Particle:
            return ss.index === Ps.k.Item;
          case Ps.i.LifeformAtlas:
            return ss.word !== zs;
          default:
            return !0
        }
      }))
    }
  },
  44236: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps,
      h: () => gs,
      j: () => as,
      l: () => Ys
    });
    const Ps = 1e3;

    function as() {
      vs((() => {
        window.location.reload()
      }))
    }

    function Ys() {
      return new Promise((() => {}))
    }

    function bs(ss) {
      vs((() => {
        window.location.replace(ss(window.location.href))
      }))
    }

    function gs(ss) {
      Promise.resolve().then((() => qs(103))).then((Ms => {
        let {
          currentUrl: qs
        } = Ms;
        bs((() => qs.mergeSearchParamsInto(ss)))
      }), (() => {
        bs((() => ss))
      }))
    }

    function vs(ss) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => qs(2114))).then((Ms => {
        let {
          prepareForUnloadWithoutConfirmation: qs
        } = Ms;
        try {
          qs()
        } catch (Ps) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Ps), window.onbeforeunload = null
        }
        ss()
      }), (() => {
        window.onbeforeunload = null, ss()
      })) : ss()
    }
  },
  44212: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs,
      h: () => Fs
    });
    var Ps = qs(38691),
      as = qs(44197),
      Ys = qs(5729),
      bs = qs(1003),
      gs = qs(38915);
    async function vs(ss, Ms) {
      return await Promise.all([(0, Ys.i)(void 0, !0), (0, bs.r)()]), (0, Ps.i)(ss, as.h, {
        ...Ms,
        memoryMaximumBytes: (0, gs.j)()
      })
    }
    async function Fs() {
      return await (0, Ys.i)(void 0, !0), (0, Ps.j)((0, gs.j)())
    }
  },
  38728: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => zs,
      k: () => os,
      o: () => Xs,
      r: () => Ds,
      t: () => Bs,
      w: () => Os,
      y: () => ds
    });
    const Ps = 30,
      as = 4;
    let Ys = 0,
      bs = !1,
      gs = !1,
      vs = Number.NEGATIVE_INFINITY,
      Fs = [];

    function zs() {
      0 === Ys && (bs = !1, gs = !1), Ys++;
      let ss = !1;
      return () => {
        ss || (ss = !0, Ys--)
      }
    }

    function Xs(ss) {
      ss && (gs = !0)
    }

    function ds() {
      return gs
    }

    function os(ss) {
      bs = ss
    }

    function Bs() {
      return Ys > 0
    }

    function Os(ss) {
      return !(Ys > 0 && (bs || ss - vs < 1e3 / Ps - as)) && (vs = ss, !0)
    }

    function is(ss) {
      return Fs.push(ss), () => {
        Fs = Fs.filter((Ms => Ms !== ss))
      }
    }

    function Ds() {
      if (0 === Fs.length) return;
      const ss = Fs;
      Fs = [];
      for (const qs of ss) try {
        qs()
      } catch (Ms) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ms)
      }
    }
  },
  44240: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Qs,
      e: () => ds,
      i: () => Gs,
      l: () => Us,
      o: () => Zs,
      r: () => Ws
    });
    var Ps = qs(884),
      as = qs(25),
      Ys = qs(28),
      bs = qs(4592),
      gs = qs(1576),
      vs = qs(36339),
      Fs = qs(982),
      zs = qs(90),
      Xs = qs(875);

    function ds() {
      var ss;
      const Ms = (0, bs.K)(),
        qs = function(ss, Ms) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, bs.D)(ss.pixelScale, Ms),
            pixelated: (0, bs.z)(ss.pixelSmoothing)
          }
        }(as.d.get("clientEscMenuOptions"), Ms);
      return qs.sampleCount > 1 && (0, vs.b)() && (qs.sampleCount = 1), qs.n = null !== (ss = (0, vs.h)()) && void 0 !== ss ? ss : qs.n, Ps.e.includes((0, zs.getSoftwareRenderer)()) && (qs.sampleCount = 1, qs.n = Math.max(qs.n, (0, bs.D)(Xs.s.pixelScale, Ms))), qs
    }
    let os = null,
      Bs = null;
    const Os = new Set;
    let is = null;

    function Ds() {
      for (const ss of Os) ss()
    }

    function ts() {
      if (null === os) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), Bs = ss, os = new bs.e(ss, Ds)
      }
      return os
    }

    function Gs(ss) {
      const Ms = (0, bs.o)(),
        [qs, Ps] = ts().size(Ms);
      return (0, bs.l)(qs, Ps, Ms, ss.n)
    }

    function Zs(ss) {
      var Ms, qs, Ps, as;
      const Ys = (0, bs.o)(),
        [vs, Fs] = ts().size(Ys);
      if (vs <= 0 || Fs <= 0) return null;
      const zs = (0, bs.l)(vs, Fs, Ys, ds().n);
      return (0, bs.h)(ss, zs), ss.style.left = `${null!==(Ms=null===(qs=is)||void 0===qs?void 0:qs.rect.left)&&void 0!==Ms?Ms:0}px`, ss.style.top = `${null!==(Ps=null===(as=is)||void 0===as?void 0:as.rect.top)&&void 0!==Ps?Ps:0}px`, (0, gs.fb)(ss.style, is), zs
    }

    function Us(ss) {
      is = ss, ts(), (0, gs.$)(Bs.style, ss, ""), Ds()
    }

    function Qs(ss, Ms) {
      ss.style.imageRendering = (0, bs.N)(Ms.pixelated)
    }

    function Ws(ss, Ms) {
      const qs = (0, Ys.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          Qs(ss, ds()), Ms()
        })),
        Ps = (0, vs.s)(Ms),
        as = (0, Fs.n)(Ms);
      return ts(), Os.add(Ms), () => {
        qs(), Ps(), as(), Os.delete(Ms)
      }
    }
  },
  44315: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(44318),
      as = qs(44311);
    const Ys = new class {
      constructor(ss) {
        this.pack = ss, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ss.onWanted((() => {
          this.release()
        }))
      }
      setGame(ss) {
        if (void 0 === ss && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Ms = this.inGame();
        if (this.game = ss, this.update(), this.inGame() !== Ms)
          for (const qs of this.gameListeners) qs()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(ss) {
        return this.gameListeners.add(ss), () => {
          this.gameListeners.delete(ss)
        }
      }
      unwantedLeave(ss) {
        ss && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(ss) {
        null !== ss && ss === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const ss = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, ss && this.setGame(void 0)
      }
      setSettled(ss) {
        this.settle = ss, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Ps.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(as.h)
  },
  44307: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      g: () => ts,
      k: () => vs,
      o: () => Ws,
      p: () => Qs,
      q: () => cs,
      u: () => Ss
    });
    var Ps = qs(2797);
    const as = 8388608,
      Ys = 1e3,
      bs = 3e4;
    class gs extends Error {
      constructor(ss, Ms, qs) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${Ms} failed`, qs), this.stage = ss, this.source = Ms, this.name = "ShellImageError"
      }
    }
    async function vs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.G,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return zs(await Fs(ss, Ms), "string" === typeof ss ? ss : null, qs)
    }
    async function Fs(ss, Ms) {
      if ("string" !== typeof ss) return ss;
      try {
        return await Ms(ss)
      } catch (qs) {
        throw new gs("fetch", ss, {
          cause: qs
        })
      }
    }
    async function zs(ss, Ms, qs) {
      try {
        const Ms = new Blob([ss.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Ms, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: qs
        })
      } catch (Ps) {
        throw new gs("decode", null !== Ms && void 0 !== Ms ? Ms : `${ss.byteLength} bytes`, {
          cause: Ps
        })
      }
    }
    let Xs = null;
    const ds = new Map;
    let os = 1;
    const Bs = new Map,
      Os = new Map,
      is = new Map;
    let Ds = null;

    function ts(ss) {
      var Ms;
      if (Xs = ss, null !== ss) {
        null === (Ms = ss.Pgs) || void 0 === Ms || Ms.call(ss, Us);
        for (const [Ms, qs] of ds) Gs(ss, Ms, qs);
        ds.clear()
      }
    }

    function Gs(ss, Ms, qs) {
      Bs.has(Ms) && void 0 !== ss.bgs ? ss.bgs(Ms, qs) : ss.ags(Ms, qs)
    }

    function Zs(ss, Ms) {
      Xs ? Gs(Xs, ss, Ms) : ds.set(ss, Ms)
    }

    function Us(ss) {
      const Ms = Bs.get(ss);
      void 0 === Ms || Ms.decoding || (Ms.decoding = !0, zs(Ms.bytes, Ms.url, Ms.orientation).then((qs => {
        Ms.decoding = !1, Bs.get(ss) === Ms ? (Ms.failures = 0, Zs(ss, qs)) : qs.close()
      }), (qs => {
        Ms.decoding = !1, Ms.failures++, 1 === Ms.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, qs), setTimeout((() => {
          Us(ss)
        }), Math.min(Ys * 2 ** (Ms.failures - 1), bs))
      })))
    }

    function Qs(ss) {
      const Ms = os++;
      return Zs(Ms, ss), Ms
    }
    async function Ws(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps.G,
        as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Ys && "string" === typeof Ms && function() {
          if (null === Ds) {
            let Ms = null;
            try {
              var ss;
              Ms = null !== (ss = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== ss ? ss : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Ds = "on" === Ms
          }
          return Ds
        }()) {
        const Ps = function(ss, Ms, qs, Ps) {
          const as = `${qs} ${ss}`,
            Ys = Os.get(as);
          if (void 0 === Ys) {
            const Ys = {
              key: as,
              holders: new Set([Ps]),
              loaded: Es(ss, Ms, qs, !0)
            };
            return Os.set(as, Ys), Ys.loaded.then((ss => {
              is.set(ss.id, Ys)
            }), (() => {
              Os.get(as) === Ys && Os.delete(as)
            })), Ys.loaded
          }
          if (Ys.holders.has(Ps)) return null;
          return Ys.holders.add(Ps), Ys.loaded.catch((() => Es(ss, Ms, qs, !0)))
        }(Ms, qs, as, ss);
        if (null !== Ps) return Ps
      }
      return Es(Ms, qs, as, Ys)
    }
    async function Es(ss, Ms, qs, Ps) {
      const Ys = "string" === typeof ss ? ss : null,
        bs = await Fs(ss, Ms),
        gs = await zs(bs, Ys, qs),
        {
          width: vs,
          height: Xs
        } = gs,
        ds = os++;
      return Ps && vs * Xs * 4 >= as && Bs.set(ds, {
        bytes: bs.slice(),
        url: Ys,
        orientation: qs,
        decoding: !1,
        failures: 0
      }), Zs(ds, gs), {
        id: ds,
        width: vs,
        height: Xs
      }
    }

    function cs(ss, Ms) {
      const qs = is.get(Ms);
      void 0 !== qs && (!qs.holders.delete(ss) || qs.holders.size > 0) || ps(Ms)
    }

    function Ss(ss) {
      const Ms = is.get(ss);
      void 0 !== Ms && Ms.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : ps(ss)
    }

    function ps(ss) {
      var Ms;
      const qs = is.get(ss);
      void 0 !== qs && (is.delete(ss), Os.get(qs.key) === qs && Os.delete(qs.key)), Bs.delete(ss);
      const Ps = ds.get(ss);
      if (Ps) return Ps.close(), void ds.delete(ss);
      null === (Ms = Xs) || void 0 === Ms || Ms.ggs(ss)
    }
  },
  44204: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_models_bg.dfb4a83aa2684fcc77a8.wasm"
  },
  44200: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_workers_bg.49fd72f0fe7f171c32a0.wasm"
  },
  41014: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41001: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41018: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  40999: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41009: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44197: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      h: () => Ps
    });
    const Ps = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new qs.U(qs(44200))
      }
    };
    const as = {
      name: "bloxd_wasm_models",
      url: function() {
        return new qs.U(qs(44204))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);