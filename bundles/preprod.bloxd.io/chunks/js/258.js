export const id = 258;
export const ids = [258];
export const modules = {
  44087: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      e: () => fV
    });
    var tV = PV(2637),
      pV = PV(1232);

    function fV(VV, XV) {
      return null !== VV.gameSource && (0, tV.k)(XV, VV.gameSource)
    }

    function IV(VV, XV) {
      if (null === VV.gameSource || "" === VV.gameSource || null === XV) return !0;
      const PV = (0, pV.k)(XV) ? (0, pV.p)(XV) : null;
      return null !== PV && fV(VV, PV)
    }
  },
  44064: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV
    });
    var tV = PV(670),
      pV = PV(44069),
      fV = PV(39108);
    async function IV(VV) {
      const XV = await (0, pV.g)({
        Helmet: PV(40855),
        Chestplate: PV(40864),
        Gauntlets: PV(40887),
        Leggings: PV(40872),
        Boots: PV(40879)
      } [tV.e[VV]]);
      try {
        return (0, fV.u)(XV)
      } finally {
        XV.close()
      }
    }
    const SV = new class {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV.k;
        this.decode = VV, this.register = XV, this.decoded = new Map
      }
      warm() {
        for (let VV = 0; VV < tV.e.length; VV++) this.part(VV).catch((XV => {
          console.warn(`The grayscale armour ${tV.e[VV]} image didn't decode ahead of use`, XV)
        }))
      }
      async load(VV, XV) {
        const {
          width: PV,
          height: fV,
          pixels: IV
        } = await this.part(VV), SV = new ImageData(function(VV, XV) {
          const PV = new Uint8ClampedArray(VV.length);
          for (let tV = 0; tV < VV.length; tV += 4) PV[tV] = Math.round(VV[tV] * XV[0] / 255), PV[tV + 1] = Math.round(VV[tV + 1] * XV[1] / 255), PV[tV + 2] = Math.round(VV[tV + 2] * XV[2] / 255), PV[tV + 3] = VV[tV + 3];
          return PV
        }(IV, function(VV) {
          return [VV >>> 16 & 255, VV >>> 8 & 255, 255 & VV]
        }(XV)), PV, fV);
        let gV;
        try {
          gV = await createImageBitmap(SV, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (jV) {
          throw new pV.d("decode", `grayscale armour ${tV.e[VV]}`, {
            cause: jV
          })
        }
        return {
          id: this.register(gV),
          width: PV,
          height: fV
        }
      }
      part(VV) {
        const XV = this.decoded.get(VV);
        if (void 0 !== XV) return XV;
        const PV = this.decode(VV).catch((XV => {
          throw this.decoded.delete(VV), XV instanceof pV.d ? XV : new pV.d("decode", `grayscale armour ${tV.e[VV]}`, {
            cause: XV
          })
        }));
        return this.decoded.set(VV, PV), PV
      }
    }
  },
  44061: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      f: () => wV,
      g: () => ZV,
      k: () => cV,
      m: () => TV
    });
    var tV = PV(39094),
      pV = PV(44064),
      fV = PV(44069);
    const IV = 396,
      SV = 1,
      gV = 2,
      jV = 3,
      ZV = {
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
      cV = {
        File: 0,
        Item: 1
      },
      bV = 0,
      kV = 1,
      LV = 2;

    function TV(VV) {
      const XV = (0, tV.m)();
      XV.catch((() => {}));
      let pV = null;
      return {
        glbUrl: VV,
        lifeformAtlasUrl: async VV => (await XV).lifeformAtlasUrl(VV),
        armourAtlasUrl: async () => (await PV.e(249).then((() => PV(36663)))).armourAtlasUrl,
        capeUrl: async VV => (await XV).capeUrl(VV),
        attachmentImageUrl: async VV => (await XV).attachmentImageUrl(VV),
        blockImageUrl: async VV => (await XV).blockImageUrl(VV),
        groupAtlasUrl: async VV => (await XV).groupAtlasUrl(VV),
        particleTextureUrl: async VV => (await XV).particleTextureUrl(VV),
        particleItemUrl: async VV => (pV ??= PV.e(48).then((() => PV(56415))).catch((VV => {
          throw pV = null, VV
        })), (await pV).particleItemUrl(VV))
      }
    }
    class wV {
      constructor(VV, XV) {
        var PV, IV, SV, gV;
        let jV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = VV, this.onFailure = XV, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.KL = !1, this.load = null !== (PV = jV.load) && void 0 !== PV ? PV : (VV, XV, PV) => (0, fV.i)(VV, jV.fetchImage, XV, PV), this.release = null !== (IV = jV.release) && void 0 !== IV ? IV : fV.o, this.fetchFile = null !== (SV = jV.fetchFile) && void 0 !== SV ? SV : VV => (0, tV.h)(VV), this.greyscaleArmour = null !== (gV = jV.greyscaleArmour) && void 0 !== gV ? gV : pV.c
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(VV, XV) {
        this.glbWrittenImages.set(VV, lV(XV))
      }
      glbTaken(VV, XV) {
        const PV = this.glbWrittenImages.get(VV);
        this.glbWrittenImages.delete(VV), XV && this.setGlbImages(VV, void 0 !== PV && PV.length > 0 ? PV : void 0)
      }
      setGlbImages(VV, XV) {
        var PV;
        this.glbTakenCount.set(VV, (null !== (PV = this.glbTakenCount.get(VV)) && void 0 !== PV ? PV : 0) + 1), void 0 === XV ? this.glbImages.delete(VV) : this.glbImages.set(VV, XV);
        const tV = [];
        for (const {
            key: pV
          }
          of this.loading.values()) pV.kind === ZV.Glb && pV.word === VV && tV.push(pV);
        for (let pV = this.ready.length - 1; pV >= 0; pV--) {
          const {
            key: XV,
            id: PV
          } = this.ready[pV];
          XV.kind === ZV.Glb && XV.word === VV && (this.ready.splice(pV, 1), null !== PV && (this.answered.delete(PV), this.release(PV)), tV.push(XV))
        }
        this.loadAgain(tV)
      }
      onEvent(VV) {
        if (this.KL) return;
        const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
        for (let PV = 0; PV + 8 <= VV.byteLength; PV += 8) {
          const VV = XV.getUint8(PV),
            tV = XV.getUint32(PV + 4, !0);
          if (VV === jV) {
            this.answered.delete(tV), this.release(tV);
            continue
          }
          const pV = {
            kind: XV.getUint8(PV + 1),
            index: XV.getUint8(PV + 2),
            word: tV
          };
          VV === SV ? this.want(pV) : VV === gV && this.loading.delete(nV(pV))
        }
      }
      reload(VV, XV) {
        const PV = PV => VV.includes(PV.kind) && (void 0 === XV || XV(PV)),
          tV = new Map;
        for (const pV of this.answered.values()) PV(pV) && tV.set(nV(pV), pV);
        for (const [pV, {
            key: fV
          }] of this.loading) PV(fV) && tV.set(pV, fV);
        this.loadAgain(tV.values())
      }
      loadAgain(VV) {
        for (const XV of VV) this.loading.delete(nV(XV)), this.want(XV)
      }
      drain(VV) {
        if (null !== VV)
          for (; this.ready.length > 0;) {
            if (!VV(IV, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.KL = !0, this.loading.clear(), this.ready.length = 0;
        for (const VV of this.answered.keys()) this.release(VV);
        this.answered.clear()
      }
      want(VV) {
        const XV = nV(VV);
        if (this.loading.has(XV)) return;
        const PV = {
          key: VV
        };
        this.loading.set(XV, PV), this.loadKey(VV).then((tV => {
          this.KL || this.loading.get(XV) !== PV ? this.release(tV.id) : (this.loading.delete(XV), this.answered.set(tV.id, VV), this.ready.push({
            record: sV(VV, bV, tV),
            key: VV,
            id: tV.id
          }))
        }), (tV => {
          if (this.KL || this.loading.get(XV) !== PV) return;
          this.loading.delete(XV), this.onFailure({
            key: VV,
            error: tV
          });
          const pV = tV instanceof fV.d && "decode" === tV.stage ? kV : LV;
          this.ready.push({
            record: sV(VV, pV, null),
            key: VV,
            id: null
          })
        }))
      }
      async loadKey(VV) {
        switch (VV.kind) {
          case ZV.Glb:
            return this.load(await this.glbImage(VV), "none");
          case ZV.LifeformAtlas:
            return this.load(eV(await this.sources.lifeformAtlasUrl(VV.word), VV), "none", !0);
          case ZV.ArmourAtlas:
            return this.load(eV(await this.sources.armourAtlasUrl(), VV), "none");
          case ZV.Cape:
            return this.load(eV(await this.sources.capeUrl(VV.word), VV), "none");
          case ZV.AttachmentImage:
            return this.load(eV(await this.sources.attachmentImageUrl(VV.word), VV), "none");
          case ZV.GroupAtlas:
            return this.load(eV(await this.sources.groupAtlasUrl(VV.word), VV), "none");
          case ZV.BlockImage:
            return this.load(eV(await this.sources.blockImageUrl(VV.word), VV), "none");
          case ZV.Particle: {
            const XV = await (VV.index === cV.Item ? this.sources.particleItemUrl(VV.word) : this.sources.particleTextureUrl(VV.word));
            return this.load(eV(XV, VV), "flipY")
          }
          case ZV.GreyscaleArmour:
            return this.greyscaleArmour.load(VV.index, VV.word);
          default:
            throw new fV.d("fetch", `image kind ${VV.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(VV) {
        var XV;
        let PV = this.glbImages.get(VV.word);
        if (void 0 === PV) {
          const XV = this.glbTakenCount.get(VV.word),
            tV = eV(await this.sources.glbUrl(VV.word), VV);
          try {
            PV = lV(await this.fetchFile(tV))
          } catch (pV) {
            throw new fV.d("fetch", tV, {
              cause: pV
            })
          }
          this.glbTakenCount.get(VV.word) === XV && this.glbImages.set(VV.word, PV)
        }
        const tV = null === (XV = PV) || void 0 === XV ? void 0 : XV[VV.index];
        if (!tV) throw new fV.d("decode", `image ${VV.index} of file ${2147483647&VV.word}`, {
          cause: null
        });
        return tV
      }
    }

    function nV(VV) {
      let {
        kind: XV,
        index: PV,
        word: tV
      } = VV;
      return `${XV}:${PV}:${tV}`
    }

    function eV(VV, XV) {
      if (null === VV) throw new fV.d("fetch", `no URL for image ${nV(XV)}`, {
        cause: null
      });
      return VV
    }

    function sV(VV, XV, PV) {
      var tV, pV, fV;
      const IV = new Uint8Array(16),
        SV = new DataView(IV.buffer);
      return SV.setUint8(0, VV.kind), SV.setUint8(1, VV.index), SV.setUint8(2, XV), SV.setUint32(4, VV.word, !0), SV.setUint32(8, null !== (tV = null === PV || void 0 === PV ? void 0 : PV.id) && void 0 !== tV ? tV : 0, !0), SV.setUint16(12, Math.min(null !== (pV = null === PV || void 0 === PV ? void 0 : PV.width) && void 0 !== pV ? pV : 0, 65535), !0), SV.setUint16(14, Math.min(null !== (fV = null === PV || void 0 === PV ? void 0 : PV.height) && void 0 !== fV ? fV : 0, 65535), !0), IV
    }
    const YV = 1179937895,
      UV = 1313821514,
      CV = 5130562;

    function lV(VV) {
      var XV;
      const PV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
      if (VV.byteLength < 20 || PV.getUint32(0, !0) !== YV || PV.getUint32(16, !0) !== UV) return [];
      let tV, pV = 20 + PV.getUint32(12, !0);
      try {
        tV = JSON.parse((new TextDecoder).decode(VV.subarray(20, pV)))
      } catch {
        return []
      }
      for (; pV + 8 <= VV.byteLength && PV.getUint32(pV + 4, !0) !== CV;) pV += 8 + PV.getUint32(pV, !0);
      const fV = null !== (XV = tV.images) && void 0 !== XV ? XV : [];
      if (0 === fV.length || pV + 8 > VV.byteLength) return fV.map((() => null));
      const IV = VV.subarray(pV + 8, Math.min(VV.byteLength, pV + 8 + PV.getUint32(pV, !0)));
      return fV.map((VV => {
        var XV, PV, pV;
        const fV = void 0 === VV.bufferView || null === (XV = tV.bufferViews) || void 0 === XV ? void 0 : XV[VV.bufferView];
        if (!fV || 0 !== (null !== (PV = fV.buffer) && void 0 !== PV ? PV : 0) || void 0 === fV.byteLength) return null;
        const SV = null !== (pV = fV.byteOffset) && void 0 !== pV ? pV : 0,
          gV = SV + fV.byteLength;
        return gV <= IV.byteLength ? IV.slice(SV, gV) : null
      }))
    }
  },
  44078: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => ZV,
      f: () => fV,
      h: () => cV,
      j: () => IV
    });
    var tV = PV(44061),
      pV = PV(39094);
    const fV = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(VV) {
        this.change((() => {
          this.page = VV
        }))
      }
      setSessionFiles(VV) {
        const XV = void 0 !== this.session && void 0 === VV;
        if (this.change((() => {
            this.session = VV
          })), XV)
          for (const PV of [...this.pageListeners]) PV()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(VV) {
        return this.pageListeners.add(VV), () => {
          this.pageListeners.delete(VV)
        }
      }
      setFollower(VV) {
        this.follower = VV, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const VV of [...this.wantedListeners]) VV();
        this.startFollower()
      }
      onWanted(VV) {
        return this.wantedListeners.add(VV), () => {
          this.wantedListeners.delete(VV)
        }
      }
      onChange(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      startFollower() {
        const VV = this.follower;
        this.isWanted && null !== VV && (this.follower = null, VV((() => {
          this.follower = VV
        })))
      }
      change(VV) {
        const XV = this.current;
        if (VV(), this.current !== XV)
          for (const PV of this.listeners) PV()
      }
    };

    function IV(VV, XV) {
      return {
        ...VV,
        armourAtlasUrl: () => {
          var PV, tV;
          return null !== (PV = null === (tV = XV()) || void 0 === tV ? void 0 : tV.armourAtlasUrl()) && void 0 !== PV ? PV : VV.armourAtlasUrl()
        },
        lifeformAtlasUrl: PV => gV(XV(), (VV => VV.LIFEFORM_ATLAS_PATHS[PV]), (() => VV.lifeformAtlasUrl(PV))),
        groupAtlasUrl: PV => gV(XV(), (VV => VV.GROUP_ATLAS_PATHS[PV]), (() => VV.groupAtlasUrl(PV))),
        particleItemUrl: tV => jV(XV(), (async () => {
          const VV = await PV.e(48).then((() => PV(56415))).catch((() => null));
          return (null === VV || void 0 === VV ? void 0 : VV.particleItemSprite(tV)) || null
        }), (() => VV.particleItemUrl(tV))),
        blockImageUrl: PV => jV(XV(), (async () => {
          var VV, XV;
          return null !== (VV = null === (XV = await SV()) || void 0 === XV ? void 0 : XV.blockImageName(PV)) && void 0 !== VV ? VV : null
        }), (() => VV.blockImageUrl(PV)))
      }
    }

    function SV() {
      return (0, pV.m)().catch((() => null))
    }

    function gV(VV, XV, PV) {
      return jV(VV, (async () => {
        var VV;
        const PV = await SV(),
          tV = null === PV ? null : XV(PV),
          pV = null !== (VV = null === tV || void 0 === tV ? void 0 : tV.slice(tV.lastIndexOf("/") + 1)) && void 0 !== VV ? VV : null;
        return "Player_Atlas" === pV ? null : pV
      }), PV)
    }
    async function jV(VV, XV, PV) {
      if (null !== VV) {
        const PV = await XV(),
          tV = null === PV ? null : VV.textureUrl(PV);
        if (null !== tV) return tV
      }
      return PV()
    }
    const ZV = 0;

    function cV(VV) {
      const XV = [tV.g.ArmourAtlas, tV.g.LifeformAtlas, tV.g.GroupAtlas, tV.g.BlockImage, tV.g.Particle];
      VV.reload(XV, (VV => {
        switch (VV.kind) {
          case tV.g.Particle:
            return VV.index === tV.k.Item;
          case tV.g.LifeformAtlas:
            return VV.word !== ZV;
          default:
            return !0
        }
      }))
    }
  },
  44013: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      g: () => SV,
      i: () => pV,
      k: () => fV
    });
    const tV = 1e3;

    function pV() {
      gV((() => {
        window.location.reload()
      }))
    }

    function fV() {
      return new Promise((() => {}))
    }

    function IV(VV) {
      gV((() => {
        window.location.replace(VV(window.location.href))
      }))
    }

    function SV(VV) {
      Promise.resolve().then((() => PV(121))).then((XV => {
        let {
          currentUrl: PV
        } = XV;
        IV((() => PV.mergeSearchParamsInto(VV)))
      }), (() => {
        IV((() => VV))
      }))
    }

    function gV(VV) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => PV(2068))).then((XV => {
        let {
          prepareForUnloadWithoutConfirmation: PV
        } = XV;
        try {
          PV()
        } catch (tV) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", tV), window.onbeforeunload = null
        }
        VV()
      }), (() => {
        window.onbeforeunload = null, VV()
      })) : VV()
    }
  },
  43989: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV,
      i: () => jV
    });
    var tV = PV(38746),
      pV = PV(43974),
      fV = PV(5661),
      IV = PV(371),
      SV = PV(38967);
    async function gV(VV, XV) {
      return await Promise.all([(0, fV.k)(void 0, !0), (0, IV.q)()]), (0, tV.k)(VV, pV.g, {
        ...XV,
        memoryMaximumBytes: (0, SV.p)()
      })
    }
    async function jV() {
      return await (0, fV.k)(void 0, !0), (0, tV.m)((0, SV.p)())
    }
  },
  38764: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => wV,
      f: () => ZV,
      i: () => kV,
      k: () => cV,
      l: () => nV,
      m: () => LV,
      n: () => TV,
      q: () => bV
    });
    const tV = 30,
      pV = 4;
    let fV = 0,
      IV = !1,
      SV = !1,
      gV = Number.NEGATIVE_INFINITY,
      jV = [];

    function ZV() {
      0 === fV && (IV = !1, SV = !1), fV++;
      let VV = !1;
      return () => {
        VV || (VV = !0, fV--)
      }
    }

    function cV(VV) {
      VV && (SV = !0)
    }

    function bV() {
      return SV
    }

    function kV(VV) {
      IV = VV
    }

    function LV() {
      return fV > 0
    }

    function TV(VV) {
      return !(fV > 0 && (IV || VV - gV < 1e3 / tV - pV)) && (gV = VV, !0)
    }

    function wV(VV) {
      return jV.push(VV), () => {
        jV = jV.filter((XV => XV !== VV))
      }
    }

    function nV() {
      if (0 === jV.length) return;
      const VV = jV;
      jV = [];
      for (const PV of VV) try {
        PV()
      } catch (XV) {
        console.warn("[bloxd-previews] an after-draw callback threw", XV)
      }
    }
  },
  44022: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => CV,
      g: () => bV,
      h: () => sV,
      i: () => UV,
      m: () => YV,
      n: () => lV
    });
    var tV = PV(196),
      pV = PV(24),
      fV = PV(32),
      IV = PV(4535),
      SV = PV(1470),
      gV = PV(36353),
      jV = PV(336),
      ZV = PV(112),
      cV = PV(193);

    function bV() {
      var VV;
      const XV = (0, IV.L)(),
        PV = function(VV, XV) {
          return {
            sampleCount: VV.antiAliasing ? 4 : 1,
            n: (0, IV.B)(VV.pixelScale, XV),
            pixelated: (0, IV.x)(VV.pixelSmoothing)
          }
        }(pV.b.get("clientEscMenuOptions"), XV);
      return PV.sampleCount > 1 && (0, gV.b)() && (PV.sampleCount = 1), PV.n = null !== (VV = (0, gV.m)()) && void 0 !== VV ? VV : PV.n, tV.h.includes((0, ZV.getSoftwareRenderer)()) && (PV.sampleCount = 1, PV.n = Math.max(PV.n, (0, IV.B)(cV.t.pixelScale, XV))), PV
    }
    let kV = null,
      LV = null;
    const TV = new Set;
    let wV = null;

    function nV() {
      for (const VV of TV) VV()
    }

    function eV() {
      if (null === kV) {
        const VV = document.createElement("div");
        VV.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", VV.setAttribute("aria-hidden", "true"), document.body.append(VV), LV = VV, kV = new IV.c(VV, nV)
      }
      return kV
    }

    function sV(VV) {
      const XV = (0, IV.o)(),
        [PV, tV] = eV().size(XV);
      return (0, IV.i)(PV, tV, XV, VV.n)
    }

    function YV(VV) {
      var XV, PV, tV, pV;
      const fV = (0, IV.o)(),
        [gV, jV] = eV().size(fV);
      if (gV <= 0 || jV <= 0) return null;
      const ZV = (0, IV.i)(gV, jV, fV, bV().n);
      return (0, IV.f)(VV, ZV), VV.style.left = `${null!==(XV=null===(PV=wV)||void 0===PV?void 0:PV.rect.left)&&void 0!==XV?XV:0}px`, VV.style.top = `${null!==(tV=null===(pV=wV)||void 0===pV?void 0:pV.rect.top)&&void 0!==tV?tV:0}px`, (0, SV.Z)(VV.style, wV), ZV
    }

    function UV(VV) {
      wV = VV, eV(), (0, SV.Q)(LV.style, VV, ""), nV()
    }

    function CV(VV, XV) {
      VV.style.imageRendering = (0, IV.P)(XV.pixelated)
    }

    function lV(VV, XV) {
      const PV = (0, fV.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          CV(VV, bV()), XV()
        })),
        tV = (0, gV.z)(XV),
        pV = (0, jV.o)(XV);
      return eV(), TV.add(XV), () => {
        PV(), tV(), pV(), TV.delete(XV)
      }
    }
  },
  44081: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV
    });
    var tV = PV(44087),
      pV = PV(44078);
    const fV = new class {
      constructor(VV) {
        this.pack = VV, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, VV.onWanted((() => {
          this.release()
        }))
      }
      setGame(VV) {
        if (void 0 === VV && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const XV = this.inGame();
        if (this.game = VV, this.update(), this.inGame() !== XV)
          for (const PV of this.gameListeners) PV()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(VV) {
        return this.gameListeners.add(VV), () => {
          this.gameListeners.delete(VV)
        }
      }
      unwantedLeave(VV) {
        VV && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(VV) {
        null !== VV && VV === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const VV = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, VV && this.setGame(void 0)
      }
      setSettled(VV) {
        this.settle = VV, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, tV.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(pV.f)
  },
  44069: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      f: () => TV,
      g: () => gV,
      i: () => YV,
      k: () => sV,
      o: () => UV
    });
    var tV = PV(2741);
    const pV = 8388608,
      fV = 1e3,
      IV = 3e4;
    class SV extends Error {
      constructor(VV, XV, PV) {
        super(`${"fetch"===VV?"fetching":"decoding"} ${XV} failed`, PV), this.stage = VV, this.source = XV, this.name = "ShellImageError"
      }
    }
    async function gV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.z,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return ZV(await jV(VV, XV), "string" === typeof VV ? VV : null, PV)
    }
    async function jV(VV, XV) {
      if ("string" !== typeof VV) return VV;
      try {
        return await XV(VV)
      } catch (PV) {
        throw new SV("fetch", VV, {
          cause: PV
        })
      }
    }
    async function ZV(VV, XV, PV) {
      try {
        const XV = new Blob([VV.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(XV, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: PV
        })
      } catch (tV) {
        throw new SV("decode", null !== XV && void 0 !== XV ? XV : `${VV.byteLength} bytes`, {
          cause: tV
        })
      }
    }
    let cV = null;
    const bV = new Map;
    let kV = 1;
    const LV = new Map;

    function TV(VV) {
      var XV;
      if (cV = VV, null !== VV) {
        null === (XV = VV.FfV) || void 0 === XV || XV.call(VV, eV);
        for (const [XV, PV] of bV) wV(VV, XV, PV);
        bV.clear()
      }
    }

    function wV(VV, XV, PV) {
      LV.has(XV) && void 0 !== VV.WfV ? VV.WfV(XV, PV) : VV.KfV(XV, PV)
    }

    function nV(VV, XV) {
      cV ? wV(cV, VV, XV) : bV.set(VV, XV)
    }

    function eV(VV) {
      const XV = LV.get(VV);
      void 0 === XV || XV.decoding || (XV.decoding = !0, ZV(XV.bytes, XV.url, XV.orientation).then((PV => {
        XV.decoding = !1, LV.get(VV) === XV ? (XV.failures = 0, nV(VV, PV)) : PV.close()
      }), (PV => {
        XV.decoding = !1, XV.failures++, 1 === XV.failures && console.warn(`shellImages: decoding image ${VV} again failed; trying again until it decodes`, PV), setTimeout((() => {
          eV(VV)
        }), Math.min(fV * 2 ** (XV.failures - 1), IV))
      })))
    }

    function sV(VV) {
      const XV = kV++;
      return nV(XV, VV), XV
    }
    async function YV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.z,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        fV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const IV = "string" === typeof VV ? VV : null,
        SV = await jV(VV, XV),
        gV = await ZV(SV, IV, PV),
        {
          width: cV,
          height: bV
        } = gV,
        TV = kV++;
      return fV && cV * bV * 4 >= pV && LV.set(TV, {
        bytes: SV.slice(),
        url: IV,
        orientation: PV,
        decoding: !1,
        failures: 0
      }), nV(TV, gV), {
        id: TV,
        width: cV,
        height: bV
      }
    }

    function UV(VV) {
      var XV;
      LV.delete(VV);
      const PV = bV.get(VV);
      if (PV) return PV.close(), void bV.delete(VV);
      null === (XV = cV) || void 0 === XV || XV.dfV(VV)
    }
  },
  43982: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_models_bg.822ba7b01ba675c03840.wasm"
  },
  43980: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_workers_bg.ff1fee49a7ae4a0caaaf.wasm"
  },
  40879: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  40864: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  40887: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  40855: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  40872: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43974: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      g: () => tV
    });
    const tV = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new PV.U(PV(43980))
      }
    };
    const pV = {
      name: "bloxd_wasm_models",
      url: function() {
        return new PV.U(PV(43982))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);