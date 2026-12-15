export const id = 295;
export const ids = [295];
export const modules = {
  43121: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      e: () => zO
    });
    var kO = EO(2799),
      LO = EO(699);

    function zO(OO, yO) {
      return null !== OO.gameSource && (0, kO.j)(yO, OO.gameSource)
    }

    function nO(OO, yO) {
      if (null === OO.gameSource || "" === OO.gameSource || null === yO) return !0;
      const EO = (0, LO.k)(yO) ? (0, LO.r)(yO) : null;
      return null !== EO && zO(OO, EO)
    }
  },
  43069: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(687),
      LO = EO(43073),
      zO = EO(40871);
    async function nO(OO) {
      const yO = await (0, LO.e)({
        Helmet: EO(43075),
        Chestplate: EO(43083),
        Gauntlets: EO(43088),
        Leggings: EO(43092),
        Boots: EO(43098)
      } [kO.c[OO]]);
      try {
        return (0, zO.o)(yO)
      } finally {
        yO.close()
      }
    }
    const dO = new class {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LO.l;
        this.decode = OO, this.register = yO, this.decoded = new Map
      }
      warm() {
        for (let OO = 0; OO < kO.c.length; OO++) this.part(OO).catch((yO => {
          console.warn(`The grayscale armour ${kO.c[OO]} image didn't decode ahead of use`, yO)
        }))
      }
      async load(OO, yO) {
        const {
          width: EO,
          height: zO,
          pixels: nO
        } = await this.part(OO), dO = new ImageData(function(OO, yO) {
          const EO = new Uint8ClampedArray(OO.length);
          for (let kO = 0; kO < OO.length; kO += 4) EO[kO] = Math.round(OO[kO] * yO[0] / 255), EO[kO + 1] = Math.round(OO[kO + 1] * yO[1] / 255), EO[kO + 2] = Math.round(OO[kO + 2] * yO[2] / 255), EO[kO + 3] = OO[kO + 3];
          return EO
        }(nO, function(OO) {
          return [OO >>> 16 & 255, OO >>> 8 & 255, 255 & OO]
        }(yO)), EO, zO);
        let BO;
        try {
          BO = await createImageBitmap(dO, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (HO) {
          throw new LO.c("decode", `grayscale armour ${kO.c[OO]}`, {
            cause: HO
          })
        }
        return {
          id: this.register(BO),
          width: EO,
          height: zO
        }
      }
      part(OO) {
        const yO = this.decoded.get(OO);
        if (void 0 !== yO) return yO;
        const EO = this.decode(OO).catch((yO => {
          throw this.decoded.delete(OO), yO instanceof LO.c ? yO : new LO.c("decode", `grayscale armour ${kO.c[OO]}`, {
            cause: yO
          })
        }));
        return this.decoded.set(OO, EO), EO
      }
    }
  },
  43063: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      d: () => DO,
      e: () => hO,
      h: () => VO,
      l: () => bO
    });
    var kO = EO(40858),
      LO = EO(40850),
      zO = EO(43069),
      nO = EO(43073);
    const dO = 396,
      BO = 1,
      HO = 2,
      QO = 3,
      hO = {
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
      VO = {
        File: 0,
        Item: 1
      },
      tO = 0,
      gO = 1,
      wO = 2;

    function bO(OO) {
      const yO = (0, kO.k)();
      yO.catch((() => {}));
      let LO = null;
      return {
        glbUrl: OO,
        lifeformAtlasUrl: async OO => (await yO).lifeformAtlasUrl(OO),
        armourAtlasUrl: async () => (await EO.e(10).then((() => EO(38471)))).armourAtlasUrl,
        capeUrl: async OO => (await yO).capeUrl(OO),
        attachmentImageUrl: async OO => (await yO).attachmentImageUrl(OO),
        blockImageUrl: async OO => (await yO).blockImageUrl(OO),
        groupAtlasUrl: async OO => (await yO).groupAtlasUrl(OO),
        particleTextureUrl: async OO => (await yO).particleTextureUrl(OO),
        particleItemUrl: async OO => (LO ??= EO.e(50).then((() => EO(55511))).catch((OO => {
          throw LO = null, OO
        })), (await LO).particleItemUrl(OO))
      }
    }
    class DO {
      constructor(OO, yO) {
        var EO, dO, BO, HO, QO;
        let hO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = OO, this.onFailure = yO, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.zt = !1;
        const VO = null !== (EO = hO.pace) && void 0 !== EO ? EO : LO.h,
          tO = null !== (dO = hO.load) && void 0 !== dO ? dO : (OO, yO, EO) => (0, nO.h)(this, OO, hO.fetchImage, yO, EO);
        this.load = (OO, yO, EO) => VO((() => tO(OO, yO, EO))), this.release = null !== (BO = hO.release) && void 0 !== BO ? BO : OO => {
          (0, nO.p)(this, OO)
        }, this.fetchFile = null !== (HO = hO.fetchFile) && void 0 !== HO ? HO : OO => (0, kO.f)(OO), this.greyscaleArmour = null !== (QO = hO.greyscaleArmour) && void 0 !== QO ? QO : zO.c
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(OO, yO) {
        this.glbWrittenImages.set(OO, GO(yO))
      }
      glbTaken(OO, yO) {
        const EO = this.glbWrittenImages.get(OO);
        this.glbWrittenImages.delete(OO), yO && this.setGlbImages(OO, void 0 !== EO && EO.length > 0 ? EO : void 0)
      }
      setGlbImages(OO, yO) {
        var EO;
        this.glbTakenCount.set(OO, (null !== (EO = this.glbTakenCount.get(OO)) && void 0 !== EO ? EO : 0) + 1), void 0 === yO ? this.glbImages.delete(OO) : this.glbImages.set(OO, yO);
        const kO = [];
        for (const {
            key: LO
          }
          of this.loading.values()) LO.kind === hO.Glb && LO.word === OO && kO.push(LO);
        for (let LO = this.ready.length - 1; LO >= 0; LO--) {
          const {
            key: yO,
            id: EO
          } = this.ready[LO];
          yO.kind === hO.Glb && yO.word === OO && (this.ready.splice(LO, 1), null !== EO && (this.answered.delete(EO), this.release(EO)), kO.push(yO))
        }
        this.loadAgain(kO)
      }
      onEvent(OO) {
        if (this.zt) return;
        const yO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
        for (let EO = 0; EO + 8 <= OO.byteLength; EO += 8) {
          const OO = yO.getUint8(EO),
            kO = yO.getUint32(EO + 4, !0);
          if (OO === QO) {
            this.answered.delete(kO), this.release(kO);
            continue
          }
          const LO = {
            kind: yO.getUint8(EO + 1),
            index: yO.getUint8(EO + 2),
            word: kO
          };
          OO === BO ? this.want(LO) : OO === HO && this.loading.delete(UO(LO))
        }
      }
      reload(OO, yO) {
        const EO = EO => OO.includes(EO.kind) && (void 0 === yO || yO(EO)),
          kO = new Map;
        for (const LO of this.answered.values()) EO(LO) && kO.set(UO(LO), LO);
        for (const [LO, {
            key: zO
          }] of this.loading) EO(zO) && kO.set(LO, zO);
        this.loadAgain(kO.values())
      }
      loadAgain(OO) {
        for (const yO of OO) this.loading.delete(UO(yO)), this.want(yO)
      }
      drain(OO) {
        if (null !== OO)
          for (; this.ready.length > 0;) {
            if (!OO(dO, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.zt = !0, this.loading.clear(), this.ready.length = 0;
        for (const OO of this.answered.keys()) this.release(OO);
        this.answered.clear()
      }
      want(OO) {
        const yO = UO(OO);
        if (this.loading.has(yO)) return;
        const EO = {
          key: OO
        };
        this.loading.set(yO, EO), this.loadKey(OO).then((kO => {
          this.zt || this.loading.get(yO) !== EO ? this.release(kO.id) : (this.loading.delete(yO), this.answered.set(kO.id, OO), this.ready.push({
            record: KO(OO, tO, kO),
            key: OO,
            id: kO.id
          }))
        }), (kO => {
          if (this.zt || this.loading.get(yO) !== EO) return;
          this.loading.delete(yO), this.onFailure({
            key: OO,
            error: kO
          });
          const LO = kO instanceof nO.c && "decode" === kO.stage ? gO : wO;
          this.ready.push({
            record: KO(OO, LO, null),
            key: OO,
            id: null
          })
        }))
      }
      async loadKey(OO) {
        switch (OO.kind) {
          case hO.Glb:
            return this.load(await this.glbImage(OO), "none");
          case hO.LifeformAtlas:
            return this.load(RO(await this.sources.lifeformAtlasUrl(OO.word), OO), "none", !0);
          case hO.ArmourAtlas:
            return this.load(RO(await this.sources.armourAtlasUrl(), OO), "none");
          case hO.Cape:
            return this.load(RO(await this.sources.capeUrl(OO.word), OO), "none");
          case hO.AttachmentImage:
            return this.load(RO(await this.sources.attachmentImageUrl(OO.word), OO), "none");
          case hO.GroupAtlas:
            return this.load(RO(await this.sources.groupAtlasUrl(OO.word), OO), "none");
          case hO.BlockImage:
            return this.load(RO(await this.sources.blockImageUrl(OO.word), OO), "none");
          case hO.Particle: {
            const yO = await (OO.index === VO.Item ? this.sources.particleItemUrl(OO.word) : this.sources.particleTextureUrl(OO.word));
            return this.load(RO(yO, OO), "flipY")
          }
          case hO.GreyscaleArmour:
            return this.greyscaleArmour.load(OO.index, OO.word);
          default:
            throw new nO.c("fetch", `image kind ${OO.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(OO) {
        var yO;
        let EO = this.glbImages.get(OO.word);
        if (void 0 === EO) {
          const yO = this.glbTakenCount.get(OO.word),
            kO = RO(await this.sources.glbUrl(OO.word), OO);
          try {
            EO = GO(await this.fetchFile(kO))
          } catch (LO) {
            throw new nO.c("fetch", kO, {
              cause: LO
            })
          }
          this.glbTakenCount.get(OO.word) === yO && this.glbImages.set(OO.word, EO)
        }
        const kO = null === (yO = EO) || void 0 === yO ? void 0 : yO[OO.index];
        if (!kO) throw new nO.c("decode", `image ${OO.index} of file ${2147483647&OO.word}`, {
          cause: null
        });
        return kO
      }
    }

    function UO(OO) {
      let {
        kind: yO,
        index: EO,
        word: kO
      } = OO;
      return `${yO}:${EO}:${kO}`
    }

    function RO(OO, yO) {
      if (null === OO) throw new nO.c("fetch", `no URL for image ${UO(yO)}`, {
        cause: null
      });
      return OO
    }

    function KO(OO, yO, EO) {
      var kO, LO, zO;
      const nO = new Uint8Array(16),
        dO = new DataView(nO.buffer);
      return dO.setUint8(0, OO.kind), dO.setUint8(1, OO.index), dO.setUint8(2, yO), dO.setUint32(4, OO.word, !0), dO.setUint32(8, null !== (kO = null === EO || void 0 === EO ? void 0 : EO.id) && void 0 !== kO ? kO : 0, !0), dO.setUint16(12, Math.min(null !== (LO = null === EO || void 0 === EO ? void 0 : EO.width) && void 0 !== LO ? LO : 0, 65535), !0), dO.setUint16(14, Math.min(null !== (zO = null === EO || void 0 === EO ? void 0 : EO.height) && void 0 !== zO ? zO : 0, 65535), !0), nO
    }
    const cO = 1179937895,
      FO = 1313821514,
      fO = 5130562;

    function GO(OO) {
      var yO;
      const EO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
      if (OO.byteLength < 20 || EO.getUint32(0, !0) !== cO || EO.getUint32(16, !0) !== FO) return [];
      let kO, LO = 20 + EO.getUint32(12, !0);
      try {
        kO = JSON.parse((new TextDecoder).decode(OO.subarray(20, LO)))
      } catch {
        return []
      }
      for (; LO + 8 <= OO.byteLength && EO.getUint32(LO + 4, !0) !== fO;) LO += 8 + EO.getUint32(LO, !0);
      const zO = null !== (yO = kO.images) && void 0 !== yO ? yO : [];
      if (0 === zO.length || LO + 8 > OO.byteLength) return zO.map((() => null));
      const nO = OO.subarray(LO + 8, Math.min(OO.byteLength, LO + 8 + EO.getUint32(LO, !0)));
      return zO.map((OO => {
        var yO, EO, LO;
        const zO = void 0 === OO.bufferView || null === (yO = kO.bufferViews) || void 0 === yO ? void 0 : yO[OO.bufferView];
        if (!zO || 0 !== (null !== (EO = zO.buffer) && void 0 !== EO ? EO : 0) || void 0 === zO.byteLength) return null;
        const dO = null !== (LO = zO.byteOffset) && void 0 !== LO ? LO : 0,
          BO = dO + zO.byteLength;
        return BO <= nO.byteLength ? nO.slice(dO, BO) : null
      }))
    }
  },
  43105: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      h: () => zO,
      l: () => hO,
      n: () => nO
    });
    var kO = EO(43063),
      LO = EO(40858);
    const zO = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(OO) {
        this.change((() => {
          this.page = OO
        }))
      }
      setSessionFiles(OO) {
        const yO = void 0 !== this.session && void 0 === OO;
        if (this.change((() => {
            this.session = OO
          })), yO)
          for (const EO of [...this.pageListeners]) EO()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(OO) {
        return this.pageListeners.add(OO), () => {
          this.pageListeners.delete(OO)
        }
      }
      setFollower(OO) {
        this.follower = OO, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const OO of [...this.wantedListeners]) OO();
        this.startFollower()
      }
      onWanted(OO) {
        return this.wantedListeners.add(OO), () => {
          this.wantedListeners.delete(OO)
        }
      }
      onChange(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      startFollower() {
        const OO = this.follower;
        this.isWanted && null !== OO && (this.follower = null, OO((() => {
          this.follower = OO
        })))
      }
      change(OO) {
        const yO = this.current;
        if (OO(), this.current !== yO)
          for (const EO of this.listeners) EO()
      }
    };

    function nO(OO, yO) {
      return {
        ...OO,
        armourAtlasUrl: () => {
          var EO, kO;
          return null !== (EO = null === (kO = yO()) || void 0 === kO ? void 0 : kO.armourAtlasUrl()) && void 0 !== EO ? EO : OO.armourAtlasUrl()
        },
        lifeformAtlasUrl: EO => BO(yO(), (OO => OO.LIFEFORM_ATLAS_PATHS[EO]), (() => OO.lifeformAtlasUrl(EO))),
        groupAtlasUrl: EO => BO(yO(), (OO => OO.GROUP_ATLAS_PATHS[EO]), (() => OO.groupAtlasUrl(EO))),
        particleItemUrl: kO => HO(yO(), (async () => {
          const OO = await EO.e(50).then((() => EO(55511))).catch((() => null));
          return (null === OO || void 0 === OO ? void 0 : OO.particleItemSprite(kO)) || null
        }), (() => OO.particleItemUrl(kO))),
        blockImageUrl: EO => HO(yO(), (async () => {
          var OO, yO;
          return null !== (OO = null === (yO = await dO()) || void 0 === yO ? void 0 : yO.blockImageName(EO)) && void 0 !== OO ? OO : null
        }), (() => OO.blockImageUrl(EO)))
      }
    }

    function dO() {
      return (0, LO.k)().catch((() => null))
    }

    function BO(OO, yO, EO) {
      return HO(OO, (async () => {
        var OO;
        const EO = await dO(),
          kO = null === EO ? null : yO(EO),
          LO = null !== (OO = null === kO || void 0 === kO ? void 0 : kO.slice(kO.lastIndexOf("/") + 1)) && void 0 !== OO ? OO : null;
        return "Player_Atlas" === LO ? null : LO
      }), EO)
    }
    async function HO(OO, yO, EO) {
      if (null !== OO) {
        const EO = await yO(),
          kO = null === EO ? null : OO.textureUrl(EO);
        if (null !== kO) return kO
      }
      return EO()
    }
    const QO = 0;

    function hO(OO) {
      const yO = [kO.e.ArmourAtlas, kO.e.LifeformAtlas, kO.e.GroupAtlas, kO.e.BlockImage, kO.e.Particle];
      OO.reload(yO, (OO => {
        switch (OO.kind) {
          case kO.e.Particle:
            return OO.index === kO.h.Item;
          case kO.e.LifeformAtlas:
            return OO.word !== QO;
          default:
            return !0
        }
      }))
    }
  },
  42988: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      d: () => dO,
      e: () => LO,
      g: () => zO
    });
    const kO = 1e3;

    function LO() {
      BO((() => {
        window.location.reload()
      }))
    }

    function zO() {
      return new Promise((() => {}))
    }

    function nO(OO) {
      BO((() => {
        window.location.replace(OO(window.location.href))
      }))
    }

    function dO(OO) {
      Promise.resolve().then((() => EO(104))).then((yO => {
        let {
          currentUrl: EO
        } = yO;
        nO((() => EO.mergeSearchParamsInto(OO)))
      }), (() => {
        nO((() => OO))
      }))
    }

    function BO(OO) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => EO(2158))).then((yO => {
        let {
          prepareForUnloadWithoutConfirmation: EO
        } = yO;
        try {
          EO()
        } catch (kO) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", kO), window.onbeforeunload = null
        }
        OO()
      }), (() => {
        window.onbeforeunload = null, OO()
      })) : OO()
    }
  },
  40471: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => RO,
      d: () => VO,
      g: () => bO,
      j: () => gO,
      n: () => tO,
      o: () => KO,
      s: () => DO,
      t: () => UO,
      x: () => wO
    });
    var kO = EO(6672);
    const LO = 30,
      zO = 4;
    let nO = 0,
      dO = [],
      BO = !1,
      HO = !1,
      QO = Number.NEGATIVE_INFINITY,
      hO = [];

    function VO() {
      0 === nO && (BO = !1, HO = !1), nO++;
      let OO = !1;
      return () => {
        OO || (OO = !0, nO--)
      }
    }

    function tO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LO;
      nO + dO.length === 0 && (BO = !1);
      const yO = {
        fps: OO
      };
      return dO.push(yO), () => {
        const OO = dO.indexOf(yO);
        OO >= 0 && dO.splice(OO, 1)
      }
    }

    function gO(OO) {
      OO && (HO = !0)
    }

    function wO() {
      return HO
    }

    function bO(OO) {
      BO = OO
    }

    function DO() {
      return nO > 0
    }

    function UO(OO) {
      return (0, kO.b)(OO), !(nO + dO.length > 0 && (BO || OO - QO < 1e3 / Math.min(nO > 0 ? LO : 1 / 0, ...dO.map((OO => OO.fps))) - zO)) && (QO = OO, !0)
    }

    function RO(OO) {
      return hO.push(OO), () => {
        hO = hO.filter((yO => yO !== OO))
      }
    }

    function KO() {
      if (0 === hO.length) return;
      const OO = hO;
      hO = [];
      for (const EO of OO) try {
        EO()
      } catch (yO) {
        console.warn("[bloxd-previews] an after-draw callback threw", yO)
      }
    }
  },
  43003: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => FO,
      f: () => VO,
      h: () => RO,
      i: () => cO,
      k: () => KO,
      m: () => fO
    });
    var kO = EO(791),
      LO = EO(21),
      zO = EO(24),
      nO = EO(5498),
      dO = EO(1478),
      BO = EO(37905),
      HO = EO(877),
      QO = EO(92),
      hO = EO(784);

    function VO() {
      var OO;
      const yO = (0, nO.D)(),
        EO = function(OO, yO) {
          return {
            sampleCount: OO.antiAliasing ? 4 : 1,
            n: (0, nO.r)(OO.pixelScale, yO),
            pixelated: (0, nO.o)(OO.pixelSmoothing)
          }
        }(LO.e.get("clientEscMenuOptions"), yO);
      return EO.sampleCount > 1 && (0, BO.b)() && (EO.sampleCount = 1), EO.n = null !== (OO = (0, BO.n)()) && void 0 !== OO ? OO : EO.n, kO.k.includes((0, QO.getSoftwareRenderer)()) && (EO.sampleCount = 1, EO.n = Math.max(EO.n, (0, nO.r)(hO.t.pixelScale, yO))), EO
    }
    let tO = null,
      gO = null;
    const wO = new Set;
    let bO = null;

    function DO() {
      for (const OO of wO) OO()
    }

    function UO() {
      if (null === tO) {
        const OO = document.createElement("div");
        OO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", OO.setAttribute("aria-hidden", "true"), document.body.append(OO), gO = OO, tO = new nO.e(OO, DO)
      }
      return tO
    }

    function RO(OO) {
      const yO = (0, nO.j)(),
        [EO, kO] = UO().size(yO);
      return (0, nO.h)(EO, kO, yO, OO.n)
    }

    function KO(OO) {
      var yO, EO, kO, LO;
      const zO = (0, nO.j)(),
        [BO, HO] = UO().size(zO);
      if (BO <= 0 || HO <= 0) return null;
      const QO = (0, nO.h)(BO, HO, zO, VO().n);
      return (0, nO.f)(OO, QO), OO.style.left = `${null!==(yO=null===(EO=bO)||void 0===EO?void 0:EO.rect.left)&&void 0!==yO?yO:0}px`, OO.style.top = `${null!==(kO=null===(LO=bO)||void 0===LO?void 0:LO.rect.top)&&void 0!==kO?kO:0}px`, (0, dO.ab)(OO.style, bO), QO
    }

    function cO(OO) {
      bO = OO, UO(), (0, dO.U)(gO.style, OO, ""), DO()
    }

    function FO(OO, yO) {
      OO.style.imageRendering = (0, nO.G)(yO.pixelated)
    }

    function fO(OO, yO) {
      const EO = (0, zO.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          FO(OO, VO()), yO()
        })),
        kO = (0, BO.E)(yO),
        LO = (0, HO.q)(yO);
      return UO(), wO.add(yO), () => {
        EO(), kO(), LO(), wO.delete(yO)
      }
    }
  },
  43113: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(43121),
      LO = EO(43105);
    const zO = new class {
      constructor(OO) {
        this.pack = OO, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, OO.onWanted((() => {
          this.release()
        }))
      }
      setGame(OO) {
        if (void 0 === OO && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const yO = this.inGame();
        if (this.game = OO, this.update(), this.inGame() !== yO)
          for (const EO of this.gameListeners) EO()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(OO) {
        return this.gameListeners.add(OO), () => {
          this.gameListeners.delete(OO)
        }
      }
      unwantedLeave(OO) {
        OO && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(OO) {
        null !== OO && OO === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const OO = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, OO && this.setGame(void 0)
      }
      setSettled(OO) {
        this.settle = OO, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, kO.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(LO.h)
  },
  43073: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => HO,
      d: () => FO,
      e: () => QO,
      h: () => mO,
      j: () => tO,
      l: () => pO,
      o: () => JO,
      p: () => sO,
      r: () => oO,
      v: () => vO
    });
    var kO = EO(3174),
      LO = EO(5445);
    const zO = 8388608,
      nO = 65536;
    const dO = 1e3,
      BO = 3e4;
    class HO extends Error {
      constructor(OO, yO, EO) {
        super(`${"fetch"===OO?"fetching":"decoding"} ${yO} failed`, EO), this.stage = OO, this.source = yO, this.name = "ShellImageError"
      }
    }
    async function QO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO.z,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return gO(await hO(OO, yO), "string" === typeof OO ? OO : null, EO)
    }
    async function hO(OO, yO) {
      if ("string" !== typeof OO) return OO;
      try {
        return await yO(OO)
      } catch (EO) {
        throw new HO("fetch", OO, {
          cause: EO
        })
      }
    }
    let VO = null;

    function tO(OO) {
      VO = OO
    }
    async function gO(OO, yO, EO) {
      const kO = VO,
        LO = null === kO ? 0 : performance.now();
      let zO, nO = 0;
      try {
        const yO = new Blob([OO.slice()], {
            type: "image/png"
          }),
          LO = createImageBitmap(yO, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: EO
          });
        nO = null === kO ? 0 : performance.now(), zO = await LO
      } catch (dO) {
        throw new HO("decode", null !== yO && void 0 !== yO ? yO : `${OO.byteLength} bytes`, {
          cause: dO
        })
      }
      if (null !== kO) try {
        kO({
          url: yO,
          bytes: OO.byteLength,
          width: zO.width,
          height: zO.height,
          startMs: LO,
          returnedMs: nO,
          resolvedMs: performance.now()
        })
      } catch (BO) {
        console.warn("an image decode listener threw", BO)
      }
      return zO
    }
    let wO = null;
    const bO = new Map;
    let DO = 1;
    const UO = new Map,
      RO = new Map,
      KO = new Map;
    let cO = null;

    function FO(OO) {
      var yO;
      if (wO = OO, null !== OO) {
        null === (yO = OO.J9) || void 0 === yO || yO.call(OO, ZO);
        for (const [yO, EO] of bO) fO(OO, yO, EO);
        bO.clear()
      }
    }

    function fO(OO, yO, EO) {
      UO.has(yO) && void 0 !== OO.K4 ? OO.K4(yO, EO) : OO.i9(yO, EO)
    }

    function GO(OO, yO) {
      wO ? fO(wO, OO, yO) : bO.set(OO, yO)
    }

    function ZO(OO) {
      const yO = UO.get(OO);
      void 0 === yO || yO.decoding || (yO.decoding = !0, gO(yO.bytes, yO.url, yO.orientation).then((EO => {
        yO.decoding = !1, UO.get(OO) === yO ? (yO.failures = 0, GO(OO, EO)) : EO.close()
      }), (EO => {
        yO.decoding = !1, yO.failures++, 1 === yO.failures && console.warn(`shellImages: decoding image ${OO} again failed; trying again until it decodes`, EO), setTimeout((() => {
          ZO(OO)
        }), Math.min(dO * 2 ** (yO.failures - 1), BO))
      })))
    }

    function vO() {
      var OO;
      return "function" === typeof(null === (OO = wO) || void 0 === OO ? void 0 : OO.ayO)
    }

    function JO(OO, yO, EO) {
      const kO = wO;
      if (void 0 === (null === kO || void 0 === kO ? void 0 : kO.ayO)) return null;
      const LO = DO++;
      return kO.ayO(LO, yO, EO, OO), LO
    }

    function pO(OO) {
      const yO = DO++;
      return GO(yO, OO), yO
    }
    async function mO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kO.z,
        LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        zO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (zO && "string" === typeof yO && function() {
          if (null === cO) {
            if ("undefined" === typeof window) return !1;
            let OO = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === OO) try {
              OO = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            cO = "off" !== OO
          }
          return cO
        }()) {
        const kO = function(OO, yO, EO, kO) {
          const LO = `${EO} ${OO}`,
            zO = RO.get(LO);
          if (void 0 === zO) {
            const zO = {
              key: LO,
              holders: new Set([kO]),
              loaded: jO(OO, yO, EO, !0)
            };
            return RO.set(LO, zO), zO.loaded.then((OO => {
              KO.set(OO.id, zO)
            }), (() => {
              RO.get(LO) === zO && RO.delete(LO)
            })), zO.loaded
          }
          if (zO.holders.has(kO)) return null;
          return zO.holders.add(kO), zO.loaded.catch((() => jO(OO, yO, EO, !0)))
        }(yO, EO, LO, OO);
        if (null !== kO) return kO
      }
      return jO(yO, EO, LO, zO)
    }
    async function jO(OO, yO, EO, kO) {
      const dO = "string" === typeof OO ? OO : null,
        BO = await hO(OO, yO),
        HO = await gO(BO, dO, EO),
        {
          width: QO,
          height: VO
        } = HO,
        tO = DO++;
      return kO && QO * VO * 4 >= ((0, LO.h)() ? nO : zO) && UO.set(tO, {
        bytes: BO.slice(),
        url: dO,
        orientation: EO,
        decoding: !1,
        failures: 0
      }), GO(tO, HO), {
        id: tO,
        width: QO,
        height: VO
      }
    }

    function sO(OO, yO) {
      const EO = KO.get(yO);
      void 0 !== EO && (!EO.holders.delete(OO) || EO.holders.size > 0) || iO(yO)
    }

    function oO(OO) {
      const yO = KO.get(OO);
      void 0 !== yO && yO.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${OO} is shared: releaseHeldImage releases it once its last holder does`) : iO(OO)
    }

    function iO(OO) {
      var yO;
      const EO = KO.get(OO);
      void 0 !== EO && (KO.delete(OO), RO.get(EO.key) === EO && RO.delete(EO.key)), UO.delete(OO);
      const kO = bO.get(OO);
      if (kO) return kO.close(), void bO.delete(OO);
      null === (yO = wO) || void 0 === yO || yO.o4(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);