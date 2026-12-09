export const id = 313;
export const ids = [313];
export const modules = {
  45643: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      d: () => At
    });
    var Lt = ht(2707),
      Rt = ht(741);

    function At(tt, pt) {
      return null !== tt.gameSource && (0, Lt.o)(pt, tt.gameSource)
    }

    function bt(tt, pt) {
      if (null === tt.gameSource || "" === tt.gameSource || null === pt) return !0;
      const ht = (0, Rt.j)(pt) ? (0, Rt.o)(pt) : null;
      return null !== ht && At(tt, ht)
    }
  },
  45621: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut
    });
    var Lt = ht(709),
      Rt = ht(45626),
      At = ht(40167);
    async function bt(tt) {
      const pt = await (0, Rt.m)({
        Helmet: ht(42170),
        Chestplate: ht(42176),
        Gauntlets: ht(42192),
        Leggings: ht(42178),
        Boots: ht(42186)
      } [Lt.d[tt]]);
      try {
        return (0, At.r)(pt)
      } finally {
        pt.close()
      }
    }
    const Ut = new class {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.u;
        this.decode = tt, this.register = pt, this.decoded = new Map
      }
      warm() {
        for (let tt = 0; tt < Lt.d.length; tt++) this.part(tt).catch((pt => {
          console.warn(`The grayscale armour ${Lt.d[tt]} image didn't decode ahead of use`, pt)
        }))
      }
      async load(tt, pt) {
        const {
          width: ht,
          height: At,
          pixels: bt
        } = await this.part(tt), Ut = new ImageData(function(tt, pt) {
          const ht = new Uint8ClampedArray(tt.length);
          for (let Lt = 0; Lt < tt.length; Lt += 4) ht[Lt] = Math.round(tt[Lt] * pt[0] / 255), ht[Lt + 1] = Math.round(tt[Lt + 1] * pt[1] / 255), ht[Lt + 2] = Math.round(tt[Lt + 2] * pt[2] / 255), ht[Lt + 3] = tt[Lt + 3];
          return ht
        }(bt, function(tt) {
          return [tt >>> 16 & 255, tt >>> 8 & 255, 255 & tt]
        }(pt)), ht, At);
        let Gt;
        try {
          Gt = await createImageBitmap(Ut, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (et) {
          throw new Rt.e("decode", `grayscale armour ${Lt.d[tt]}`, {
            cause: et
          })
        }
        return {
          id: this.register(Gt),
          width: ht,
          height: At
        }
      }
      part(tt) {
        const pt = this.decoded.get(tt);
        if (void 0 !== pt) return pt;
        const ht = this.decode(tt).catch((pt => {
          throw this.decoded.delete(tt), pt instanceof Rt.e ? pt : new Rt.e("decode", `grayscale armour ${Lt.d[tt]}`, {
            cause: pt
          })
        }));
        return this.decoded.set(tt, ht), ht
      }
    }
  },
  45616: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      f: () => Kt,
      i: () => kt,
      l: () => mt,
      o: () => ft
    });
    var Lt = ht(40156),
      Rt = ht(45621),
      At = ht(45626);
    const bt = 396,
      Ut = 1,
      Gt = 2,
      et = 3,
      kt = {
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
      mt = {
        File: 0,
        Item: 1
      },
      Tt = 0,
      Ot = 1,
      rt = 2;

    function ft(tt) {
      const pt = (0, Lt.n)();
      pt.catch((() => {}));
      let Rt = null;
      return {
        glbUrl: tt,
        lifeformAtlasUrl: async tt => (await pt).lifeformAtlasUrl(tt),
        armourAtlasUrl: async () => (await ht.e(268).then((() => ht(37657)))).armourAtlasUrl,
        capeUrl: async tt => (await pt).capeUrl(tt),
        attachmentImageUrl: async tt => (await pt).attachmentImageUrl(tt),
        blockImageUrl: async tt => (await pt).blockImageUrl(tt),
        groupAtlasUrl: async tt => (await pt).groupAtlasUrl(tt),
        particleTextureUrl: async tt => (await pt).particleTextureUrl(tt),
        particleItemUrl: async tt => (Rt ??= ht.e(49).then((() => ht(58824))).catch((tt => {
          throw Rt = null, tt
        })), (await Rt).particleItemUrl(tt))
      }
    }
    class Kt {
      constructor(tt, pt) {
        var ht, bt, Ut, Gt;
        let et = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = tt, this.onFailure = pt, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Wr = !1, this.load = null !== (ht = et.load) && void 0 !== ht ? ht : (tt, pt, ht) => (0, At.p)(this, tt, et.fetchImage, pt, ht), this.release = null !== (bt = et.release) && void 0 !== bt ? bt : tt => {
          (0, At.v)(this, tt)
        }, this.fetchFile = null !== (Ut = et.fetchFile) && void 0 !== Ut ? Ut : tt => (0, Lt.g)(tt), this.greyscaleArmour = null !== (Gt = et.greyscaleArmour) && void 0 !== Gt ? Gt : Rt.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(tt, pt) {
        this.glbWrittenImages.set(tt, Bt(pt))
      }
      glbTaken(tt, pt) {
        const ht = this.glbWrittenImages.get(tt);
        this.glbWrittenImages.delete(tt), pt && this.setGlbImages(tt, void 0 !== ht && ht.length > 0 ? ht : void 0)
      }
      setGlbImages(tt, pt) {
        var ht;
        this.glbTakenCount.set(tt, (null !== (ht = this.glbTakenCount.get(tt)) && void 0 !== ht ? ht : 0) + 1), void 0 === pt ? this.glbImages.delete(tt) : this.glbImages.set(tt, pt);
        const Lt = [];
        for (const {
            key: Rt
          }
          of this.loading.values()) Rt.kind === kt.Glb && Rt.word === tt && Lt.push(Rt);
        for (let Rt = this.ready.length - 1; Rt >= 0; Rt--) {
          const {
            key: pt,
            id: ht
          } = this.ready[Rt];
          pt.kind === kt.Glb && pt.word === tt && (this.ready.splice(Rt, 1), null !== ht && (this.answered.delete(ht), this.release(ht)), Lt.push(pt))
        }
        this.loadAgain(Lt)
      }
      onEvent(tt) {
        if (this.Wr) return;
        const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
        for (let ht = 0; ht + 8 <= tt.byteLength; ht += 8) {
          const tt = pt.getUint8(ht),
            Lt = pt.getUint32(ht + 4, !0);
          if (tt === et) {
            this.answered.delete(Lt), this.release(Lt);
            continue
          }
          const Rt = {
            kind: pt.getUint8(ht + 1),
            index: pt.getUint8(ht + 2),
            word: Lt
          };
          tt === Ut ? this.want(Rt) : tt === Gt && this.loading.delete(it(Rt))
        }
      }
      reload(tt, pt) {
        const ht = ht => tt.includes(ht.kind) && (void 0 === pt || pt(ht)),
          Lt = new Map;
        for (const Rt of this.answered.values()) ht(Rt) && Lt.set(it(Rt), Rt);
        for (const [Rt, {
            key: At
          }] of this.loading) ht(At) && Lt.set(Rt, At);
        this.loadAgain(Lt.values())
      }
      loadAgain(tt) {
        for (const pt of tt) this.loading.delete(it(pt)), this.want(pt)
      }
      drain(tt) {
        if (null !== tt)
          for (; this.ready.length > 0;) {
            if (!tt(bt, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Wr = !0, this.loading.clear(), this.ready.length = 0;
        for (const tt of this.answered.keys()) this.release(tt);
        this.answered.clear()
      }
      want(tt) {
        const pt = it(tt);
        if (this.loading.has(pt)) return;
        const ht = {
          key: tt
        };
        this.loading.set(pt, ht), this.loadKey(tt).then((Lt => {
          this.Wr || this.loading.get(pt) !== ht ? this.release(Lt.id) : (this.loading.delete(pt), this.answered.set(Lt.id, tt), this.ready.push({
            record: ot(tt, Tt, Lt),
            key: tt,
            id: Lt.id
          }))
        }), (Lt => {
          if (this.Wr || this.loading.get(pt) !== ht) return;
          this.loading.delete(pt), this.onFailure({
            key: tt,
            error: Lt
          });
          const Rt = Lt instanceof At.e && "decode" === Lt.stage ? Ot : rt;
          this.ready.push({
            record: ot(tt, Rt, null),
            key: tt,
            id: null
          })
        }))
      }
      async loadKey(tt) {
        switch (tt.kind) {
          case kt.Glb:
            return this.load(await this.glbImage(tt), "none");
          case kt.LifeformAtlas:
            return this.load(qt(await this.sources.lifeformAtlasUrl(tt.word), tt), "none", !0);
          case kt.ArmourAtlas:
            return this.load(qt(await this.sources.armourAtlasUrl(), tt), "none");
          case kt.Cape:
            return this.load(qt(await this.sources.capeUrl(tt.word), tt), "none");
          case kt.AttachmentImage:
            return this.load(qt(await this.sources.attachmentImageUrl(tt.word), tt), "none");
          case kt.GroupAtlas:
            return this.load(qt(await this.sources.groupAtlasUrl(tt.word), tt), "none");
          case kt.BlockImage:
            return this.load(qt(await this.sources.blockImageUrl(tt.word), tt), "none");
          case kt.Particle: {
            const pt = await (tt.index === mt.Item ? this.sources.particleItemUrl(tt.word) : this.sources.particleTextureUrl(tt.word));
            return this.load(qt(pt, tt), "flipY")
          }
          case kt.GreyscaleArmour:
            return this.greyscaleArmour.load(tt.index, tt.word);
          default:
            throw new At.e("fetch", `image kind ${tt.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(tt) {
        var pt;
        let ht = this.glbImages.get(tt.word);
        if (void 0 === ht) {
          const pt = this.glbTakenCount.get(tt.word),
            Lt = qt(await this.sources.glbUrl(tt.word), tt);
          try {
            ht = Bt(await this.fetchFile(Lt))
          } catch (Rt) {
            throw new At.e("fetch", Lt, {
              cause: Rt
            })
          }
          this.glbTakenCount.get(tt.word) === pt && this.glbImages.set(tt.word, ht)
        }
        const Lt = null === (pt = ht) || void 0 === pt ? void 0 : pt[tt.index];
        if (!Lt) throw new At.e("decode", `image ${tt.index} of file ${2147483647&tt.word}`, {
          cause: null
        });
        return Lt
      }
    }

    function it(tt) {
      let {
        kind: pt,
        index: ht,
        word: Lt
      } = tt;
      return `${pt}:${ht}:${Lt}`
    }

    function qt(tt, pt) {
      if (null === tt) throw new At.e("fetch", `no URL for image ${it(pt)}`, {
        cause: null
      });
      return tt
    }

    function ot(tt, pt, ht) {
      var Lt, Rt, At;
      const bt = new Uint8Array(16),
        Ut = new DataView(bt.buffer);
      return Ut.setUint8(0, tt.kind), Ut.setUint8(1, tt.index), Ut.setUint8(2, pt), Ut.setUint32(4, tt.word, !0), Ut.setUint32(8, null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.id) && void 0 !== Lt ? Lt : 0, !0), Ut.setUint16(12, Math.min(null !== (Rt = null === ht || void 0 === ht ? void 0 : ht.width) && void 0 !== Rt ? Rt : 0, 65535), !0), Ut.setUint16(14, Math.min(null !== (At = null === ht || void 0 === ht ? void 0 : ht.height) && void 0 !== At ? At : 0, 65535), !0), bt
    }
    const It = 1179937895,
      Qt = 1313821514,
      Yt = 5130562;

    function Bt(tt) {
      var pt;
      const ht = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      if (tt.byteLength < 20 || ht.getUint32(0, !0) !== It || ht.getUint32(16, !0) !== Qt) return [];
      let Lt, Rt = 20 + ht.getUint32(12, !0);
      try {
        Lt = JSON.parse((new TextDecoder).decode(tt.subarray(20, Rt)))
      } catch {
        return []
      }
      for (; Rt + 8 <= tt.byteLength && ht.getUint32(Rt + 4, !0) !== Yt;) Rt += 8 + ht.getUint32(Rt, !0);
      const At = null !== (pt = Lt.images) && void 0 !== pt ? pt : [];
      if (0 === At.length || Rt + 8 > tt.byteLength) return At.map((() => null));
      const bt = tt.subarray(Rt + 8, Math.min(tt.byteLength, Rt + 8 + ht.getUint32(Rt, !0)));
      return At.map((tt => {
        var pt, ht, Rt;
        const At = void 0 === tt.bufferView || null === (pt = Lt.bufferViews) || void 0 === pt ? void 0 : pt[tt.bufferView];
        if (!At || 0 !== (null !== (ht = At.buffer) && void 0 !== ht ? ht : 0) || void 0 === At.byteLength) return null;
        const Ut = null !== (Rt = At.byteOffset) && void 0 !== Rt ? Rt : 0,
          Gt = Ut + At.byteLength;
        return Gt <= bt.byteLength ? bt.slice(Ut, Gt) : null
      }))
    }
  },
  45524: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(39684),
      Rt = ht(2795);

    function At() {
      (0, Rt.e)() && (0, Lt.j)()
    }
  },
  45628: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => At,
      g: () => mt,
      i: () => bt
    });
    var Lt = ht(45616),
      Rt = ht(40156);
    const At = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(tt) {
        this.change((() => {
          this.page = tt
        }))
      }
      setSessionFiles(tt) {
        const pt = void 0 !== this.session && void 0 === tt;
        if (this.change((() => {
            this.session = tt
          })), pt)
          for (const ht of [...this.pageListeners]) ht()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(tt) {
        return this.pageListeners.add(tt), () => {
          this.pageListeners.delete(tt)
        }
      }
      setFollower(tt) {
        this.follower = tt, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const tt of [...this.wantedListeners]) tt();
        this.startFollower()
      }
      onWanted(tt) {
        return this.wantedListeners.add(tt), () => {
          this.wantedListeners.delete(tt)
        }
      }
      onChange(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      startFollower() {
        const tt = this.follower;
        this.isWanted && null !== tt && (this.follower = null, tt((() => {
          this.follower = tt
        })))
      }
      change(tt) {
        const pt = this.current;
        if (tt(), this.current !== pt)
          for (const ht of this.listeners) ht()
      }
    };

    function bt(tt, pt) {
      return {
        ...tt,
        armourAtlasUrl: () => {
          var ht, Lt;
          return null !== (ht = null === (Lt = pt()) || void 0 === Lt ? void 0 : Lt.armourAtlasUrl()) && void 0 !== ht ? ht : tt.armourAtlasUrl()
        },
        lifeformAtlasUrl: ht => Gt(pt(), (tt => tt.LIFEFORM_ATLAS_PATHS[ht]), (() => tt.lifeformAtlasUrl(ht))),
        groupAtlasUrl: ht => Gt(pt(), (tt => tt.GROUP_ATLAS_PATHS[ht]), (() => tt.groupAtlasUrl(ht))),
        particleItemUrl: Lt => et(pt(), (async () => {
          const tt = await ht.e(49).then((() => ht(58824))).catch((() => null));
          return (null === tt || void 0 === tt ? void 0 : tt.particleItemSprite(Lt)) || null
        }), (() => tt.particleItemUrl(Lt))),
        blockImageUrl: ht => et(pt(), (async () => {
          var tt, pt;
          return null !== (tt = null === (pt = await Ut()) || void 0 === pt ? void 0 : pt.blockImageName(ht)) && void 0 !== tt ? tt : null
        }), (() => tt.blockImageUrl(ht)))
      }
    }

    function Ut() {
      return (0, Rt.n)().catch((() => null))
    }

    function Gt(tt, pt, ht) {
      return et(tt, (async () => {
        var tt;
        const ht = await Ut(),
          Lt = null === ht ? null : pt(ht),
          Rt = null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.slice(Lt.lastIndexOf("/") + 1)) && void 0 !== tt ? tt : null;
        return "Player_Atlas" === Rt ? null : Rt
      }), ht)
    }
    async function et(tt, pt, ht) {
      if (null !== tt) {
        const ht = await pt(),
          Lt = null === ht ? null : tt.textureUrl(ht);
        if (null !== Lt) return Lt
      }
      return ht()
    }
    const kt = 0;

    function mt(tt) {
      const pt = [Lt.i.ArmourAtlas, Lt.i.LifeformAtlas, Lt.i.GroupAtlas, Lt.i.BlockImage, Lt.i.Particle];
      tt.reload(pt, (tt => {
        switch (tt.kind) {
          case Lt.i.Particle:
            return tt.index === Lt.l.Item;
          case Lt.i.LifeformAtlas:
            return tt.word !== kt;
          default:
            return !0
        }
      }))
    }
  },
  45546: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt,
      f: () => Ut,
      g: () => Rt,
      i: () => At
    });
    const Lt = 1e3;

    function Rt() {
      Gt((() => {
        window.location.reload()
      }))
    }

    function At() {
      return new Promise((() => {}))
    }

    function bt(tt) {
      Gt((() => {
        window.location.replace(tt(window.location.href))
      }))
    }

    function Ut(tt) {
      Promise.resolve().then((() => ht(111))).then((pt => {
        let {
          currentUrl: ht
        } = pt;
        bt((() => ht.mergeSearchParamsInto(tt)))
      }), (() => {
        bt((() => tt))
      }))
    }

    function Gt(tt) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => ht(2169))).then((pt => {
        let {
          prepareForUnloadWithoutConfirmation: ht
        } = pt;
        try {
          ht()
        } catch (Lt) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Lt), window.onbeforeunload = null
        }
        tt()
      }), (() => {
        window.onbeforeunload = null, tt()
      })) : tt()
    }
  },
  45518: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      f: () => kt
    });
    var Lt = ht(39718),
      Rt = ht(45494),
      At = ht(6240),
      bt = ht(969),
      Ut = ht(39987),
      Gt = ht(45524);
    async function et(tt, pt) {
      return await Promise.all([(0, At.g)(void 0, !0), (0, bt.j)()]), (0, Gt.e)(), (0, Lt.n)(tt, Rt.f, {
        ...pt,
        memoryMaximumBytes: (0, Ut.p)()
      })
    }
    async function kt() {
      return await (0, At.g)(void 0, !0), (0, Lt.q)((0, Ut.p)())
    }
  },
  45558: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Yt,
      g: () => Tt,
      j: () => ot,
      k: () => Qt,
      m: () => It,
      n: () => Bt
    });
    var Lt = ht(833),
      Rt = ht(22),
      At = ht(26),
      bt = ht(5336),
      Ut = ht(1526),
      Gt = ht(37345),
      et = ht(938),
      kt = ht(97),
      mt = ht(826);

    function Tt() {
      var tt;
      const pt = (0, bt.N)(),
        ht = function(tt, pt) {
          return {
            sampleCount: tt.antiAliasing ? 4 : 1,
            n: (0, bt.D)(tt.pixelScale, pt),
            pixelated: (0, bt.z)(tt.pixelSmoothing)
          }
        }(Rt.b.get("clientEscMenuOptions"), pt);
      return ht.sampleCount > 1 && (0, Gt.d)() && (ht.sampleCount = 1), ht.n = null !== (tt = (0, Gt.t)()) && void 0 !== tt ? tt : ht.n, Lt.f.includes((0, kt.getSoftwareRenderer)()) && (ht.sampleCount = 1, ht.n = Math.max(ht.n, (0, bt.D)(mt.o.pixelScale, pt))), ht
    }
    let Ot = null,
      rt = null;
    const ft = new Set;
    let Kt = null;

    function it() {
      for (const tt of ft) tt()
    }

    function qt() {
      if (null === Ot) {
        const tt = document.createElement("div");
        tt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", tt.setAttribute("aria-hidden", "true"), document.body.append(tt), rt = tt, Ot = new bt.e(tt, it)
      }
      return Ot
    }

    function ot(tt) {
      const pt = (0, bt.n)(),
        [ht, Lt] = qt().size(pt);
      return (0, bt.i)(ht, Lt, pt, tt.n)
    }

    function It(tt) {
      var pt, ht, Lt, Rt;
      const At = (0, bt.n)(),
        [Gt, et] = qt().size(At);
      if (Gt <= 0 || et <= 0) return null;
      const kt = (0, bt.i)(Gt, et, At, Tt().n);
      return (0, bt.h)(tt, kt), tt.style.left = `${null!==(pt=null===(ht=Kt)||void 0===ht?void 0:ht.rect.left)&&void 0!==pt?pt:0}px`, tt.style.top = `${null!==(Lt=null===(Rt=Kt)||void 0===Rt?void 0:Rt.rect.top)&&void 0!==Lt?Lt:0}px`, (0, Ut.Y)(tt.style, Kt), kt
    }

    function Qt(tt) {
      Kt = tt, qt(), (0, Ut.P)(rt.style, tt, ""), it()
    }

    function Yt(tt, pt) {
      tt.style.imageRendering = (0, bt.O)(pt.pixelated)
    }

    function Bt(tt, pt) {
      const ht = (0, At.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          Yt(tt, Tt()), pt()
        })),
        Lt = (0, Gt.G)(pt),
        Rt = (0, et.l)(pt);
      return qt(), ft.add(pt), () => {
        ht(), Lt(), Rt(), ft.delete(pt)
      }
    }
  },
  45635: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt = ht(45643),
      Rt = ht(45628);
    const At = new class {
      constructor(tt) {
        this.pack = tt, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, tt.onWanted((() => {
          this.release()
        }))
      }
      setGame(tt) {
        if (void 0 === tt && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const pt = this.inGame();
        if (this.game = tt, this.update(), this.inGame() !== pt)
          for (const ht of this.gameListeners) ht()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(tt) {
        return this.gameListeners.add(tt), () => {
          this.gameListeners.delete(tt)
        }
      }
      unwantedLeave(tt) {
        tt && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(tt) {
        null !== tt && tt === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const tt = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, tt && this.setGame(void 0)
      }
      setSettled(tt) {
        this.settle = tt, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Lt.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Rt.c)
  },
  45626: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      i: () => It,
      m: () => Gt,
      p: () => Mt,
      s: () => mt,
      u: () => Dt,
      v: () => jt,
      w: () => lt
    });
    var Lt = ht(3050);
    const Rt = 8388608,
      At = 1e3,
      bt = 3e4;
    class Ut extends Error {
      constructor(tt, pt, ht) {
        super(`${"fetch"===tt?"fetching":"decoding"} ${pt} failed`, ht), this.stage = tt, this.source = pt, this.name = "ShellImageError"
      }
    }
    async function Gt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.J,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Tt(await et(tt, pt), "string" === typeof tt ? tt : null, ht)
    }
    async function et(tt, pt) {
      if ("string" !== typeof tt) return tt;
      try {
        return await pt(tt)
      } catch (ht) {
        throw new Ut("fetch", tt, {
          cause: ht
        })
      }
    }
    let kt = null;

    function mt(tt) {
      kt = tt
    }
    async function Tt(tt, pt, ht) {
      const Lt = kt,
        Rt = null === Lt ? 0 : performance.now();
      let At, bt = 0;
      try {
        const pt = new Blob([tt.slice()], {
            type: "image/png"
          }),
          Rt = createImageBitmap(pt, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: ht
          });
        bt = null === Lt ? 0 : performance.now(), At = await Rt
      } catch (Gt) {
        throw new Ut("decode", null !== pt && void 0 !== pt ? pt : `${tt.byteLength} bytes`, {
          cause: Gt
        })
      }
      if (null !== Lt) try {
        Lt({
          url: pt,
          bytes: tt.byteLength,
          width: At.width,
          height: At.height,
          startMs: Rt,
          returnedMs: bt,
          resolvedMs: performance.now()
        })
      } catch (et) {
        console.warn("an image decode listener threw", et)
      }
      return At
    }
    let Ot = null;
    const rt = new Map;
    let ft = 1;
    const Kt = new Map,
      it = new Map,
      qt = new Map;
    let ot = null;

    function It(tt) {
      var pt;
      if (Ot = tt, null !== tt) {
        null === (pt = tt.eUt) || void 0 === pt || pt.call(tt, Bt);
        for (const [pt, ht] of rt) Qt(tt, pt, ht);
        rt.clear()
      }
    }

    function Qt(tt, pt, ht) {
      Kt.has(pt) && void 0 !== tt.OUt ? tt.OUt(pt, ht) : tt.kUt(pt, ht)
    }

    function Yt(tt, pt) {
      Ot ? Qt(Ot, tt, pt) : rt.set(tt, pt)
    }

    function Bt(tt) {
      const pt = Kt.get(tt);
      void 0 === pt || pt.decoding || (pt.decoding = !0, Tt(pt.bytes, pt.url, pt.orientation).then((ht => {
        pt.decoding = !1, Kt.get(tt) === pt ? (pt.failures = 0, Yt(tt, ht)) : ht.close()
      }), (ht => {
        pt.decoding = !1, pt.failures++, 1 === pt.failures && console.warn(`shellImages: decoding image ${tt} again failed; trying again until it decodes`, ht), setTimeout((() => {
          Bt(tt)
        }), Math.min(At * 2 ** (pt.failures - 1), bt))
      })))
    }

    function Dt(tt) {
      const pt = ft++;
      return Yt(pt, tt), pt
    }
    async function Mt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt.J,
        Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (At && "string" === typeof pt && function() {
          if (null === ot) {
            if ("undefined" === typeof window) return !1;
            let tt = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === tt) try {
              tt = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ot = "off" !== tt
          }
          return ot
        }()) {
        const Lt = function(tt, pt, ht, Lt) {
          const Rt = `${ht} ${tt}`,
            At = it.get(Rt);
          if (void 0 === At) {
            const At = {
              key: Rt,
              holders: new Set([Lt]),
              loaded: Ct(tt, pt, ht, !0)
            };
            return it.set(Rt, At), At.loaded.then((tt => {
              qt.set(tt.id, At)
            }), (() => {
              it.get(Rt) === At && it.delete(Rt)
            })), At.loaded
          }
          if (At.holders.has(Lt)) return null;
          return At.holders.add(Lt), At.loaded.catch((() => Ct(tt, pt, ht, !0)))
        }(pt, ht, Rt, tt);
        if (null !== Lt) return Lt
      }
      return Ct(pt, ht, Rt, At)
    }
    async function Ct(tt, pt, ht, Lt) {
      const At = "string" === typeof tt ? tt : null,
        bt = await et(tt, pt),
        Ut = await Tt(bt, At, ht),
        {
          width: Gt,
          height: kt
        } = Ut,
        mt = ft++;
      return Lt && Gt * kt * 4 >= Rt && Kt.set(mt, {
        bytes: bt.slice(),
        url: At,
        orientation: ht,
        decoding: !1,
        failures: 0
      }), Yt(mt, Ut), {
        id: mt,
        width: Gt,
        height: kt
      }
    }

    function jt(tt, pt) {
      const ht = qt.get(pt);
      void 0 !== ht && (!ht.holders.delete(tt) || ht.holders.size > 0) || Xt(pt)
    }

    function lt(tt) {
      const pt = qt.get(tt);
      void 0 !== pt && pt.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${tt} is shared: releaseHeldImage releases it once its last holder does`) : Xt(tt)
    }

    function Xt(tt) {
      var pt;
      const ht = qt.get(tt);
      void 0 !== ht && (qt.delete(tt), it.get(ht.key) === ht && it.delete(ht.key)), Kt.delete(tt);
      const Lt = rt.get(tt);
      if (Lt) return Lt.close(), void rt.delete(tt);
      null === (pt = Ot) || void 0 === pt || pt.rUt(tt)
    }
  },
  45509: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_models_bg.547fdca1edfaa9779745.wasm"
  },
  45502: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_workers_bg.8ca00e8925505873701d.wasm"
  },
  42186: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42176: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42192: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42170: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42178: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  45494: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      f: () => Lt
    });
    const Lt = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new ht.U(ht(45502))
      }
    };
    const Rt = {
      name: "bloxd_wasm_models",
      url: function() {
        return new ht.U(ht(45509))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);