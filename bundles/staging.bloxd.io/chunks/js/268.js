export const id = 268;
export const ids = [268];
export const modules = {
  44622: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      g: () => gU
    });
    var tU = FU(2769),
      aU = FU(1299);

    function gU(UU, uU) {
      return null !== UU.gameSource && (0, tU.n)(uU, UU.gameSource)
    }

    function pU(UU, uU) {
      if (null === UU.gameSource || "" === UU.gameSource || null === uU) return !0;
      const FU = (0, aU.g)(uU) ? (0, aU.o)(uU) : null;
      return null !== FU && gU(UU, FU)
    }
  },
  44601: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU
    });
    var tU = FU(708),
      aU = FU(44607),
      gU = FU(39437);
    async function pU(UU) {
      const uU = await (0, aU.i)({
        Helmet: FU(41291),
        Chestplate: FU(41299),
        Gauntlets: FU(41319),
        Leggings: FU(41306),
        Boots: FU(41312)
      } [tU.c[UU]]);
      try {
        return (0, gU.o)(uU)
      } finally {
        uU.close()
      }
    }
    const nU = new class {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU.q;
        this.decode = UU, this.register = uU, this.decoded = new Map
      }
      warm() {
        for (let UU = 0; UU < tU.c.length; UU++) this.part(UU).catch((uU => {
          console.warn(`The grayscale armour ${tU.c[UU]} image didn't decode ahead of use`, uU)
        }))
      }
      async load(UU, uU) {
        const {
          width: FU,
          height: gU,
          pixels: pU
        } = await this.part(UU), nU = new ImageData(function(UU, uU) {
          const FU = new Uint8ClampedArray(UU.length);
          for (let tU = 0; tU < UU.length; tU += 4) FU[tU] = Math.round(UU[tU] * uU[0] / 255), FU[tU + 1] = Math.round(UU[tU + 1] * uU[1] / 255), FU[tU + 2] = Math.round(UU[tU + 2] * uU[2] / 255), FU[tU + 3] = UU[tU + 3];
          return FU
        }(pU, function(UU) {
          return [UU >>> 16 & 255, UU >>> 8 & 255, 255 & UU]
        }(uU)), FU, gU);
        let NU;
        try {
          NU = await createImageBitmap(nU, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (dU) {
          throw new aU.d("decode", `grayscale armour ${tU.c[UU]}`, {
            cause: dU
          })
        }
        return {
          id: this.register(NU),
          width: FU,
          height: gU
        }
      }
      part(UU) {
        const uU = this.decoded.get(UU);
        if (void 0 !== uU) return uU;
        const FU = this.decode(UU).catch((uU => {
          throw this.decoded.delete(UU), uU instanceof aU.d ? uU : new aU.d("decode", `grayscale armour ${tU.c[UU]}`, {
            cause: uU
          })
        }));
        return this.decoded.set(UU, FU), FU
      }
    }
  },
  44599: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      h: () => eU,
      i: () => AU,
      l: () => oU,
      p: () => LU
    });
    var tU = FU(39425),
      aU = FU(44601),
      gU = FU(44607);
    const pU = 396,
      nU = 1,
      NU = 2,
      dU = 3,
      AU = {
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
      oU = {
        File: 0,
        Item: 1
      },
      WU = 0,
      KU = 1,
      xU = 2;

    function LU(UU) {
      const uU = (0, tU.p)();
      uU.catch((() => {}));
      let aU = null;
      return {
        glbUrl: UU,
        lifeformAtlasUrl: async UU => (await uU).lifeformAtlasUrl(UU),
        armourAtlasUrl: async () => (await FU.e(259).then((() => FU(36979)))).armourAtlasUrl,
        capeUrl: async UU => (await uU).capeUrl(UU),
        attachmentImageUrl: async UU => (await uU).attachmentImageUrl(UU),
        blockImageUrl: async UU => (await uU).blockImageUrl(UU),
        groupAtlasUrl: async UU => (await uU).groupAtlasUrl(UU),
        particleTextureUrl: async UU => (await uU).particleTextureUrl(UU),
        particleItemUrl: async UU => (aU ??= FU.e(49).then((() => FU(57720))).catch((UU => {
          throw aU = null, UU
        })), (await aU).particleItemUrl(UU))
      }
    }
    class eU {
      constructor(UU, uU) {
        var FU, pU, nU, NU;
        let dU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = UU, this.onFailure = uU, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Rx = !1, this.load = null !== (FU = dU.load) && void 0 !== FU ? FU : (UU, uU, FU) => (0, gU.m)(this, UU, dU.fetchImage, uU, FU), this.release = null !== (pU = dU.release) && void 0 !== pU ? pU : UU => {
          (0, gU.r)(this, UU)
        }, this.fetchFile = null !== (nU = dU.fetchFile) && void 0 !== nU ? nU : UU => (0, tU.k)(UU), this.greyscaleArmour = null !== (NU = dU.greyscaleArmour) && void 0 !== NU ? NU : aU.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(UU, uU) {
        this.glbWrittenImages.set(UU, GU(uU))
      }
      glbTaken(UU, uU) {
        const FU = this.glbWrittenImages.get(UU);
        this.glbWrittenImages.delete(UU), uU && this.setGlbImages(UU, void 0 !== FU && FU.length > 0 ? FU : void 0)
      }
      setGlbImages(UU, uU) {
        var FU;
        this.glbTakenCount.set(UU, (null !== (FU = this.glbTakenCount.get(UU)) && void 0 !== FU ? FU : 0) + 1), void 0 === uU ? this.glbImages.delete(UU) : this.glbImages.set(UU, uU);
        const tU = [];
        for (const {
            key: aU
          }
          of this.loading.values()) aU.kind === AU.Glb && aU.word === UU && tU.push(aU);
        for (let aU = this.ready.length - 1; aU >= 0; aU--) {
          const {
            key: uU,
            id: FU
          } = this.ready[aU];
          uU.kind === AU.Glb && uU.word === UU && (this.ready.splice(aU, 1), null !== FU && (this.answered.delete(FU), this.release(FU)), tU.push(uU))
        }
        this.loadAgain(tU)
      }
      onEvent(UU) {
        if (this.Rx) return;
        const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
        for (let FU = 0; FU + 8 <= UU.byteLength; FU += 8) {
          const UU = uU.getUint8(FU),
            tU = uU.getUint32(FU + 4, !0);
          if (UU === dU) {
            this.answered.delete(tU), this.release(tU);
            continue
          }
          const aU = {
            kind: uU.getUint8(FU + 1),
            index: uU.getUint8(FU + 2),
            word: tU
          };
          UU === nU ? this.want(aU) : UU === NU && this.loading.delete(bU(aU))
        }
      }
      reload(UU, uU) {
        const FU = FU => UU.includes(FU.kind) && (void 0 === uU || uU(FU)),
          tU = new Map;
        for (const aU of this.answered.values()) FU(aU) && tU.set(bU(aU), aU);
        for (const [aU, {
            key: gU
          }] of this.loading) FU(gU) && tU.set(aU, gU);
        this.loadAgain(tU.values())
      }
      loadAgain(UU) {
        for (const uU of UU) this.loading.delete(bU(uU)), this.want(uU)
      }
      drain(UU) {
        if (null !== UU)
          for (; this.ready.length > 0;) {
            if (!UU(pU, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Rx = !0, this.loading.clear(), this.ready.length = 0;
        for (const UU of this.answered.keys()) this.release(UU);
        this.answered.clear()
      }
      want(UU) {
        const uU = bU(UU);
        if (this.loading.has(uU)) return;
        const FU = {
          key: UU
        };
        this.loading.set(uU, FU), this.loadKey(UU).then((tU => {
          this.Rx || this.loading.get(uU) !== FU ? this.release(tU.id) : (this.loading.delete(uU), this.answered.set(tU.id, UU), this.ready.push({
            record: CU(UU, WU, tU),
            key: UU,
            id: tU.id
          }))
        }), (tU => {
          if (this.Rx || this.loading.get(uU) !== FU) return;
          this.loading.delete(uU), this.onFailure({
            key: UU,
            error: tU
          });
          const aU = tU instanceof gU.d && "decode" === tU.stage ? KU : xU;
          this.ready.push({
            record: CU(UU, aU, null),
            key: UU,
            id: null
          })
        }))
      }
      async loadKey(UU) {
        switch (UU.kind) {
          case AU.Glb:
            return this.load(await this.glbImage(UU), "none");
          case AU.LifeformAtlas:
            return this.load(qU(await this.sources.lifeformAtlasUrl(UU.word), UU), "none", !0);
          case AU.ArmourAtlas:
            return this.load(qU(await this.sources.armourAtlasUrl(), UU), "none");
          case AU.Cape:
            return this.load(qU(await this.sources.capeUrl(UU.word), UU), "none");
          case AU.AttachmentImage:
            return this.load(qU(await this.sources.attachmentImageUrl(UU.word), UU), "none");
          case AU.GroupAtlas:
            return this.load(qU(await this.sources.groupAtlasUrl(UU.word), UU), "none");
          case AU.BlockImage:
            return this.load(qU(await this.sources.blockImageUrl(UU.word), UU), "none");
          case AU.Particle: {
            const uU = await (UU.index === oU.Item ? this.sources.particleItemUrl(UU.word) : this.sources.particleTextureUrl(UU.word));
            return this.load(qU(uU, UU), "flipY")
          }
          case AU.GreyscaleArmour:
            return this.greyscaleArmour.load(UU.index, UU.word);
          default:
            throw new gU.d("fetch", `image kind ${UU.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(UU) {
        var uU;
        let FU = this.glbImages.get(UU.word);
        if (void 0 === FU) {
          const uU = this.glbTakenCount.get(UU.word),
            tU = qU(await this.sources.glbUrl(UU.word), UU);
          try {
            FU = GU(await this.fetchFile(tU))
          } catch (aU) {
            throw new gU.d("fetch", tU, {
              cause: aU
            })
          }
          this.glbTakenCount.get(UU.word) === uU && this.glbImages.set(UU.word, FU)
        }
        const tU = null === (uU = FU) || void 0 === uU ? void 0 : uU[UU.index];
        if (!tU) throw new gU.d("decode", `image ${UU.index} of file ${2147483647&UU.word}`, {
          cause: null
        });
        return tU
      }
    }

    function bU(UU) {
      let {
        kind: uU,
        index: FU,
        word: tU
      } = UU;
      return `${uU}:${FU}:${tU}`
    }

    function qU(UU, uU) {
      if (null === UU) throw new gU.d("fetch", `no URL for image ${bU(uU)}`, {
        cause: null
      });
      return UU
    }

    function CU(UU, uU, FU) {
      var tU, aU, gU;
      const pU = new Uint8Array(16),
        nU = new DataView(pU.buffer);
      return nU.setUint8(0, UU.kind), nU.setUint8(1, UU.index), nU.setUint8(2, uU), nU.setUint32(4, UU.word, !0), nU.setUint32(8, null !== (tU = null === FU || void 0 === FU ? void 0 : FU.id) && void 0 !== tU ? tU : 0, !0), nU.setUint16(12, Math.min(null !== (aU = null === FU || void 0 === FU ? void 0 : FU.width) && void 0 !== aU ? aU : 0, 65535), !0), nU.setUint16(14, Math.min(null !== (gU = null === FU || void 0 === FU ? void 0 : FU.height) && void 0 !== gU ? gU : 0, 65535), !0), pU
    }
    const vU = 1179937895,
      iU = 1313821514,
      sU = 5130562;

    function GU(UU) {
      var uU;
      const FU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      if (UU.byteLength < 20 || FU.getUint32(0, !0) !== vU || FU.getUint32(16, !0) !== iU) return [];
      let tU, aU = 20 + FU.getUint32(12, !0);
      try {
        tU = JSON.parse((new TextDecoder).decode(UU.subarray(20, aU)))
      } catch {
        return []
      }
      for (; aU + 8 <= UU.byteLength && FU.getUint32(aU + 4, !0) !== sU;) aU += 8 + FU.getUint32(aU, !0);
      const gU = null !== (uU = tU.images) && void 0 !== uU ? uU : [];
      if (0 === gU.length || aU + 8 > UU.byteLength) return gU.map((() => null));
      const pU = UU.subarray(aU + 8, Math.min(UU.byteLength, aU + 8 + FU.getUint32(aU, !0)));
      return gU.map((UU => {
        var uU, FU, aU;
        const gU = void 0 === UU.bufferView || null === (uU = tU.bufferViews) || void 0 === uU ? void 0 : uU[UU.bufferView];
        if (!gU || 0 !== (null !== (FU = gU.buffer) && void 0 !== FU ? FU : 0) || void 0 === gU.byteLength) return null;
        const nU = null !== (aU = gU.byteOffset) && void 0 !== aU ? aU : 0,
          NU = nU + gU.byteLength;
        return NU <= pU.byteLength ? pU.slice(nU, NU) : null
      }))
    }
  },
  44615: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      i: () => gU,
      m: () => oU,
      p: () => pU
    });
    var tU = FU(44599),
      aU = FU(39425);
    const gU = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(UU) {
        this.change((() => {
          this.page = UU
        }))
      }
      setSessionFiles(UU) {
        const uU = void 0 !== this.session && void 0 === UU;
        if (this.change((() => {
            this.session = UU
          })), uU)
          for (const FU of [...this.pageListeners]) FU()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(UU) {
        return this.pageListeners.add(UU), () => {
          this.pageListeners.delete(UU)
        }
      }
      setFollower(UU) {
        this.follower = UU, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const UU of [...this.wantedListeners]) UU();
        this.startFollower()
      }
      onWanted(UU) {
        return this.wantedListeners.add(UU), () => {
          this.wantedListeners.delete(UU)
        }
      }
      onChange(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      startFollower() {
        const UU = this.follower;
        this.isWanted && null !== UU && (this.follower = null, UU((() => {
          this.follower = UU
        })))
      }
      change(UU) {
        const uU = this.current;
        if (UU(), this.current !== uU)
          for (const FU of this.listeners) FU()
      }
    };

    function pU(UU, uU) {
      return {
        ...UU,
        armourAtlasUrl: () => {
          var FU, tU;
          return null !== (FU = null === (tU = uU()) || void 0 === tU ? void 0 : tU.armourAtlasUrl()) && void 0 !== FU ? FU : UU.armourAtlasUrl()
        },
        lifeformAtlasUrl: FU => NU(uU(), (UU => UU.LIFEFORM_ATLAS_PATHS[FU]), (() => UU.lifeformAtlasUrl(FU))),
        groupAtlasUrl: FU => NU(uU(), (UU => UU.GROUP_ATLAS_PATHS[FU]), (() => UU.groupAtlasUrl(FU))),
        particleItemUrl: tU => dU(uU(), (async () => {
          const UU = await FU.e(49).then((() => FU(57720))).catch((() => null));
          return (null === UU || void 0 === UU ? void 0 : UU.particleItemSprite(tU)) || null
        }), (() => UU.particleItemUrl(tU))),
        blockImageUrl: FU => dU(uU(), (async () => {
          var UU, uU;
          return null !== (UU = null === (uU = await nU()) || void 0 === uU ? void 0 : uU.blockImageName(FU)) && void 0 !== UU ? UU : null
        }), (() => UU.blockImageUrl(FU)))
      }
    }

    function nU() {
      return (0, aU.p)().catch((() => null))
    }

    function NU(UU, uU, FU) {
      return dU(UU, (async () => {
        var UU;
        const FU = await nU(),
          tU = null === FU ? null : uU(FU),
          aU = null !== (UU = null === tU || void 0 === tU ? void 0 : tU.slice(tU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
        return "Player_Atlas" === aU ? null : aU
      }), FU)
    }
    async function dU(UU, uU, FU) {
      if (null !== UU) {
        const FU = await uU(),
          tU = null === FU ? null : UU.textureUrl(FU);
        if (null !== tU) return tU
      }
      return FU()
    }
    const AU = 0;

    function oU(UU) {
      const uU = [tU.i.ArmourAtlas, tU.i.LifeformAtlas, tU.i.GroupAtlas, tU.i.BlockImage, tU.i.Particle];
      UU.reload(uU, (UU => {
        switch (UU.kind) {
          case tU.i.Particle:
            return UU.index === tU.l.Item;
          case tU.i.LifeformAtlas:
            return UU.word !== AU;
          default:
            return !0
        }
      }))
    }
  },
  44531: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      g: () => nU,
      h: () => aU,
      l: () => gU
    });
    const tU = 1e3;

    function aU() {
      NU((() => {
        window.location.reload()
      }))
    }

    function gU() {
      return new Promise((() => {}))
    }

    function pU(UU) {
      NU((() => {
        window.location.replace(UU(window.location.href))
      }))
    }

    function nU(UU) {
      Promise.resolve().then((() => FU(112))).then((uU => {
        let {
          currentUrl: FU
        } = uU;
        pU((() => FU.mergeSearchParamsInto(UU)))
      }), (() => {
        pU((() => UU))
      }))
    }

    function NU(UU) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => FU(2155))).then((uU => {
        let {
          prepareForUnloadWithoutConfirmation: FU
        } = uU;
        try {
          FU()
        } catch (tU) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", tU), window.onbeforeunload = null
        }
        UU()
      }), (() => {
        window.onbeforeunload = null, UU()
      })) : UU()
    }
  },
  44502: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => NU,
      c: () => dU
    });
    var tU = FU(39061),
      aU = FU(44484),
      gU = FU(5891),
      pU = FU(349),
      nU = FU(39287);
    async function NU(UU, uU) {
      return await Promise.all([(0, gU.h)(void 0, !0), (0, pU.n)()]), (0, tU.n)(UU, aU.h, {
        ...uU,
        memoryMaximumBytes: (0, nU.k)()
      })
    }
    async function dU() {
      return await (0, gU.h)(void 0, !0), (0, tU.r)((0, nU.k)())
    }
  },
  39097: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => AU,
      h: () => KU,
      i: () => oU,
      j: () => bU,
      m: () => xU,
      p: () => LU,
      s: () => WU
    });
    const tU = 30,
      aU = 4;
    let gU = 0,
      pU = !1,
      nU = !1,
      NU = Number.NEGATIVE_INFINITY,
      dU = [];

    function AU() {
      0 === gU && (pU = !1, nU = !1), gU++;
      let UU = !1;
      return () => {
        UU || (UU = !0, gU--)
      }
    }

    function oU(UU) {
      UU && (nU = !0)
    }

    function WU() {
      return nU
    }

    function KU(UU) {
      pU = UU
    }

    function xU() {
      return gU > 0
    }

    function LU(UU) {
      return !(gU > 0 && (pU || UU - NU < 1e3 / tU - aU)) && (NU = UU, !0)
    }

    function eU(UU) {
      return dU.push(UU), () => {
        dU = dU.filter((uU => uU !== UU))
      }
    }

    function bU() {
      if (0 === dU.length) return;
      const UU = dU;
      dU = [];
      for (const FU of UU) try {
        FU()
      } catch (uU) {
        console.warn("[bloxd-previews] an after-draw callback threw", uU)
      }
    }
  },
  44545: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => sU,
      e: () => WU,
      h: () => CU,
      j: () => iU,
      n: () => vU,
      r: () => GU
    });
    var tU = FU(194),
      aU = FU(22),
      gU = FU(25),
      pU = FU(4742),
      nU = FU(1576),
      NU = FU(36652),
      dU = FU(326),
      AU = FU(101),
      oU = FU(192);

    function WU() {
      var UU;
      const uU = (0, pU.K)(),
        FU = function(UU, uU) {
          return {
            sampleCount: UU.antiAliasing ? 4 : 1,
            n: (0, pU.D)(UU.pixelScale, uU),
            pixelated: (0, pU.C)(UU.pixelSmoothing)
          }
        }(aU.d.get("clientEscMenuOptions"), uU);
      return FU.sampleCount > 1 && (0, NU.c)() && (FU.sampleCount = 1), FU.n = null !== (UU = (0, NU.v)()) && void 0 !== UU ? UU : FU.n, tU.g.includes((0, AU.getSoftwareRenderer)()) && (FU.sampleCount = 1, FU.n = Math.max(FU.n, (0, pU.D)(oU.u.pixelScale, uU))), FU
    }
    let KU = null,
      xU = null;
    const LU = new Set;
    let eU = null;

    function bU() {
      for (const UU of LU) UU()
    }

    function qU() {
      if (null === KU) {
        const UU = document.createElement("div");
        UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), xU = UU, KU = new pU.e(UU, bU)
      }
      return KU
    }

    function CU(UU) {
      const uU = (0, pU.r)(),
        [FU, tU] = qU().size(uU);
      return (0, pU.k)(FU, tU, uU, UU.n)
    }

    function vU(UU) {
      var uU, FU, tU, aU;
      const gU = (0, pU.r)(),
        [NU, dU] = qU().size(gU);
      if (NU <= 0 || dU <= 0) return null;
      const AU = (0, pU.k)(NU, dU, gU, WU().n);
      return (0, pU.h)(UU, AU), UU.style.left = `${null!==(uU=null===(FU=eU)||void 0===FU?void 0:FU.rect.left)&&void 0!==uU?uU:0}px`, UU.style.top = `${null!==(tU=null===(aU=eU)||void 0===aU?void 0:aU.rect.top)&&void 0!==tU?tU:0}px`, (0, nU.X)(UU.style, eU), AU
    }

    function iU(UU) {
      eU = UU, qU(), (0, nU.Q)(xU.style, UU, ""), bU()
    }

    function sU(UU, uU) {
      UU.style.imageRendering = (0, pU.O)(uU.pixelated)
    }

    function GU(UU, uU) {
      const FU = (0, gU.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          sU(UU, WU()), uU()
        })),
        tU = (0, NU.H)(uU),
        aU = (0, dU.r)(uU);
      return qU(), LU.add(uU), () => {
        FU(), tU(), aU(), LU.delete(uU)
      }
    }
  },
  44620: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(44622),
      aU = FU(44615);
    const gU = new class {
      constructor(UU) {
        this.pack = UU, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, UU.onWanted((() => {
          this.release()
        }))
      }
      setGame(UU) {
        if (void 0 === UU && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const uU = this.inGame();
        if (this.game = UU, this.update(), this.inGame() !== uU)
          for (const FU of this.gameListeners) FU()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(UU) {
        return this.gameListeners.add(UU), () => {
          this.gameListeners.delete(UU)
        }
      }
      unwantedLeave(UU) {
        UU && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(UU) {
        null !== UU && UU === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const UU = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, UU && this.setGame(void 0)
      }
      setSettled(UU) {
        this.settle = UU, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, tU.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(aU.i)
  },
  44607: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      e: () => qU,
      i: () => NU,
      m: () => GU,
      q: () => sU,
      r: () => hU,
      s: () => EU
    });
    var tU = FU(2869);
    const aU = 8388608,
      gU = 1e3,
      pU = 3e4;
    class nU extends Error {
      constructor(UU, uU, FU) {
        super(`${"fetch"===UU?"fetching":"decoding"} ${uU} failed`, FU), this.stage = UU, this.source = uU, this.name = "ShellImageError"
      }
    }
    async function NU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.K,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return AU(await dU(UU, uU), "string" === typeof UU ? UU : null, FU)
    }
    async function dU(UU, uU) {
      if ("string" !== typeof UU) return UU;
      try {
        return await uU(UU)
      } catch (FU) {
        throw new nU("fetch", UU, {
          cause: FU
        })
      }
    }
    async function AU(UU, uU, FU) {
      try {
        const uU = new Blob([UU.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(uU, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: FU
        })
      } catch (tU) {
        throw new nU("decode", null !== uU && void 0 !== uU ? uU : `${UU.byteLength} bytes`, {
          cause: tU
        })
      }
    }
    let oU = null;
    const WU = new Map;
    let KU = 1;
    const xU = new Map,
      LU = new Map,
      eU = new Map;
    let bU = null;

    function qU(UU) {
      var uU;
      if (oU = UU, null !== UU) {
        null === (uU = UU.xpU) || void 0 === uU || uU.call(UU, iU);
        for (const [uU, FU] of WU) CU(UU, uU, FU);
        WU.clear()
      }
    }

    function CU(UU, uU, FU) {
      xU.has(uU) && void 0 !== UU.bpU ? UU.bpU(uU, FU) : UU.LpU(uU, FU)
    }

    function vU(UU, uU) {
      oU ? CU(oU, UU, uU) : WU.set(UU, uU)
    }

    function iU(UU) {
      const uU = xU.get(UU);
      void 0 === uU || uU.decoding || (uU.decoding = !0, AU(uU.bytes, uU.url, uU.orientation).then((FU => {
        uU.decoding = !1, xU.get(UU) === uU ? (uU.failures = 0, vU(UU, FU)) : FU.close()
      }), (FU => {
        uU.decoding = !1, uU.failures++, 1 === uU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, FU), setTimeout((() => {
          iU(UU)
        }), Math.min(gU * 2 ** (uU.failures - 1), pU))
      })))
    }

    function sU(UU) {
      const uU = KU++;
      return vU(uU, UU), uU
    }
    async function GU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU.K,
        aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (gU && "string" === typeof uU && function() {
          if (null === bU) {
            let uU = null;
            try {
              var UU;
              uU = null !== (UU = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== UU ? UU : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            bU = "on" === uU
          }
          return bU
        }()) {
        const tU = function(UU, uU, FU, tU) {
          const aU = `${FU} ${UU}`,
            gU = LU.get(aU);
          if (void 0 === gU) {
            const gU = {
              key: aU,
              holders: new Set([tU]),
              loaded: PU(UU, uU, FU, !0)
            };
            return LU.set(aU, gU), gU.loaded.then((UU => {
              eU.set(UU.id, gU)
            }), (() => {
              LU.get(aU) === gU && LU.delete(aU)
            })), gU.loaded
          }
          if (gU.holders.has(tU)) return null;
          return gU.holders.add(tU), gU.loaded.catch((() => PU(UU, uU, FU, !0)))
        }(uU, FU, aU, UU);
        if (null !== tU) return tU
      }
      return PU(uU, FU, aU, gU)
    }
    async function PU(UU, uU, FU, tU) {
      const gU = "string" === typeof UU ? UU : null,
        pU = await dU(UU, uU),
        nU = await AU(pU, gU, FU),
        {
          width: NU,
          height: oU
        } = nU,
        WU = KU++;
      return tU && NU * oU * 4 >= aU && xU.set(WU, {
        bytes: pU.slice(),
        url: gU,
        orientation: FU,
        decoding: !1,
        failures: 0
      }), vU(WU, nU), {
        id: WU,
        width: NU,
        height: oU
      }
    }

    function hU(UU, uU) {
      const FU = eU.get(uU);
      void 0 !== FU && (!FU.holders.delete(UU) || FU.holders.size > 0) || yU(uU)
    }

    function EU(UU) {
      const uU = eU.get(UU);
      void 0 !== uU && uU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : yU(UU)
    }

    function yU(UU) {
      var uU;
      const FU = eU.get(UU);
      void 0 !== FU && (eU.delete(UU), LU.get(FU.key) === FU && LU.delete(FU.key)), xU.delete(UU);
      const tU = WU.get(UU);
      if (tU) return tU.close(), void WU.delete(UU);
      null === (uU = oU) || void 0 === uU || uU.qpU(UU)
    }
  },
  44494: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_models_bg.d95f50f492cc9c753087.wasm"
  },
  44487: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_workers_bg.f09d5a15c676a44e9dc7.wasm"
  },
  41312: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41299: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41319: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  41291: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41306: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44484: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      h: () => tU
    });
    const tU = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new FU.U(FU(44487))
      }
    };
    const aU = {
      name: "bloxd_wasm_models",
      url: function() {
        return new FU.U(FU(44494))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);