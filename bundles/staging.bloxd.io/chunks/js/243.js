export const id = 243;
export const ids = [243];
export const modules = {
  42987: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX,
      e: () => nX
    });
    var fX = CX(2385),
      aX = CX(1157);

    function nX(XX, RX) {
      return null !== XX.gameSource && (0, fX.j)(RX, XX.gameSource)
    }

    function AX(XX, RX) {
      if (null === XX.gameSource || "" === XX.gameSource || null === RX) return !0;
      const CX = (0, aX.j)(RX) ? (0, aX.o)(RX) : null;
      return null !== CX && nX(XX, CX)
    }
  },
  42967: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(671),
      aX = CX(42974),
      nX = CX(42842);
    async function AX(XX) {
      const RX = await (0, aX.h)({
        Helmet: CX(39487),
        Chestplate: CX(39489),
        Gauntlets: CX(39504),
        Leggings: CX(39493),
        Boots: CX(39497)
      } [fX.e[XX]]);
      try {
        return (0, nX.u)(RX)
      } finally {
        RX.close()
      }
    }
    const oX = new class {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX.n;
        this.decode = XX, this.register = RX, this.decoded = new Map
      }
      warm() {
        for (let XX = 0; XX < fX.e.length; XX++) this.part(XX).catch((RX => {
          console.warn(`The grayscale armour ${fX.e[XX]} image didn't decode ahead of use`, RX)
        }))
      }
      async load(XX, RX) {
        const {
          width: CX,
          height: nX,
          pixels: AX
        } = await this.part(XX), oX = new ImageData(function(XX, RX) {
          const CX = new Uint8ClampedArray(XX.length);
          for (let fX = 0; fX < XX.length; fX += 4) CX[fX] = Math.round(XX[fX] * RX[0] / 255), CX[fX + 1] = Math.round(XX[fX + 1] * RX[1] / 255), CX[fX + 2] = Math.round(XX[fX + 2] * RX[2] / 255), CX[fX + 3] = XX[fX + 3];
          return CX
        }(AX, function(XX) {
          return [XX >>> 16 & 255, XX >>> 8 & 255, 255 & XX]
        }(RX)), CX, nX);
        let iX;
        try {
          iX = await createImageBitmap(oX, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (LX) {
          throw new aX.b("decode", `grayscale armour ${fX.e[XX]}`, {
            cause: LX
          })
        }
        return {
          id: this.register(iX),
          width: CX,
          height: nX
        }
      }
      part(XX) {
        const RX = this.decoded.get(XX);
        if (void 0 !== RX) return RX;
        const CX = this.decode(XX).catch((RX => {
          throw this.decoded.delete(XX), RX instanceof aX.b ? RX : new aX.b("decode", `grayscale armour ${fX.e[XX]}`, {
            cause: RX
          })
        }));
        return this.decoded.set(XX, CX), CX
      }
    }
  },
  42959: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      d: () => eX,
      e: () => cX,
      f: () => dX,
      g: () => NX
    });
    var fX = CX(42829),
      aX = CX(42967),
      nX = CX(42974);
    const AX = 396,
      oX = 1,
      iX = 2,
      LX = 3,
      cX = {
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
      dX = {
        File: 0,
        Item: 1
      },
      hX = 0,
      PX = 1,
      GX = 2;

    function NX(XX) {
      const RX = (0, fX.r)();
      RX.catch((() => {}));
      let aX = null;
      return {
        glbUrl: XX,
        lifeformAtlasUrl: async XX => (await RX).lifeformAtlasUrl(XX),
        armourAtlasUrl: async () => (await CX.e(235).then((() => CX(35613)))).armourAtlasUrl,
        capeUrl: async XX => (await RX).capeUrl(XX),
        attachmentImageUrl: async XX => (await RX).attachmentImageUrl(XX),
        blockImageUrl: async XX => (await RX).blockImageUrl(XX),
        groupAtlasUrl: async XX => (await RX).groupAtlasUrl(XX),
        particleTextureUrl: async XX => (await RX).particleTextureUrl(XX),
        particleItemUrl: async XX => (aX ??= CX.e(45).then((() => CX(55102))).catch((XX => {
          throw aX = null, XX
        })), (await aX).particleItemUrl(XX))
      }
    }
    class eX {
      constructor(XX, RX) {
        var CX, AX, oX, iX;
        let LX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = XX, this.onFailure = RX, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.vG = !1, this.load = null !== (CX = LX.load) && void 0 !== CX ? CX : (XX, RX, CX) => (0, nX.k)(XX, LX.fetchImage, RX, CX), this.release = null !== (AX = LX.release) && void 0 !== AX ? AX : nX.p, this.fetchFile = null !== (oX = LX.fetchFile) && void 0 !== oX ? oX : XX => (0, fX.l)(XX), this.greyscaleArmour = null !== (iX = LX.greyscaleArmour) && void 0 !== iX ? iX : aX.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(XX, RX) {
        this.glbWrittenImages.set(XX, zX(RX))
      }
      glbTaken(XX, RX) {
        const CX = this.glbWrittenImages.get(XX);
        this.glbWrittenImages.delete(XX), RX && this.setGlbImages(XX, void 0 !== CX && CX.length > 0 ? CX : void 0)
      }
      setGlbImages(XX, RX) {
        var CX;
        this.glbTakenCount.set(XX, (null !== (CX = this.glbTakenCount.get(XX)) && void 0 !== CX ? CX : 0) + 1), void 0 === RX ? this.glbImages.delete(XX) : this.glbImages.set(XX, RX);
        const fX = [];
        for (const {
            key: aX
          }
          of this.loading.values()) aX.kind === cX.Glb && aX.word === XX && fX.push(aX);
        for (let aX = this.ready.length - 1; aX >= 0; aX--) {
          const {
            key: RX,
            id: CX
          } = this.ready[aX];
          RX.kind === cX.Glb && RX.word === XX && (this.ready.splice(aX, 1), null !== CX && (this.answered.delete(CX), this.release(CX)), fX.push(RX))
        }
        this.loadAgain(fX)
      }
      onEvent(XX) {
        if (this.vG) return;
        const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
        for (let CX = 0; CX + 8 <= XX.byteLength; CX += 8) {
          const XX = RX.getUint8(CX),
            fX = RX.getUint32(CX + 4, !0);
          if (XX === LX) {
            this.answered.delete(fX), this.release(fX);
            continue
          }
          const aX = {
            kind: RX.getUint8(CX + 1),
            index: RX.getUint8(CX + 2),
            word: fX
          };
          XX === oX ? this.want(aX) : XX === iX && this.loading.delete(bX(aX))
        }
      }
      reload(XX, RX) {
        const CX = CX => XX.includes(CX.kind) && (void 0 === RX || RX(CX)),
          fX = new Map;
        for (const aX of this.answered.values()) CX(aX) && fX.set(bX(aX), aX);
        for (const [aX, {
            key: nX
          }] of this.loading) CX(nX) && fX.set(aX, nX);
        this.loadAgain(fX.values())
      }
      loadAgain(XX) {
        for (const RX of XX) this.loading.delete(bX(RX)), this.want(RX)
      }
      drain(XX) {
        if (null !== XX)
          for (; this.ready.length > 0;) {
            if (!XX(AX, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.vG = !0, this.loading.clear(), this.ready.length = 0;
        for (const XX of this.answered.keys()) this.release(XX);
        this.answered.clear()
      }
      want(XX) {
        const RX = bX(XX);
        if (this.loading.has(RX)) return;
        const CX = {
          key: XX
        };
        this.loading.set(RX, CX), this.loadKey(XX).then((fX => {
          this.vG || this.loading.get(RX) !== CX ? this.release(fX.id) : (this.loading.delete(RX), this.answered.set(fX.id, XX), this.ready.push({
            record: TX(XX, hX, fX),
            key: XX,
            id: fX.id
          }))
        }), (fX => {
          if (this.vG || this.loading.get(RX) !== CX) return;
          this.loading.delete(RX), this.onFailure({
            key: XX,
            error: fX
          });
          const aX = fX instanceof nX.b && "decode" === fX.stage ? PX : GX;
          this.ready.push({
            record: TX(XX, aX, null),
            key: XX,
            id: null
          })
        }))
      }
      async loadKey(XX) {
        switch (XX.kind) {
          case cX.Glb:
            return this.load(await this.glbImage(XX), "none");
          case cX.LifeformAtlas:
            return this.load(QX(await this.sources.lifeformAtlasUrl(XX.word), XX), "none", !0);
          case cX.ArmourAtlas:
            return this.load(QX(await this.sources.armourAtlasUrl(), XX), "none");
          case cX.Cape:
            return this.load(QX(await this.sources.capeUrl(XX.word), XX), "none");
          case cX.AttachmentImage:
            return this.load(QX(await this.sources.attachmentImageUrl(XX.word), XX), "none");
          case cX.GroupAtlas:
            return this.load(QX(await this.sources.groupAtlasUrl(XX.word), XX), "none");
          case cX.BlockImage:
            return this.load(QX(await this.sources.blockImageUrl(XX.word), XX), "none");
          case cX.Particle: {
            const RX = await (XX.index === dX.Item ? this.sources.particleItemUrl(XX.word) : this.sources.particleTextureUrl(XX.word));
            return this.load(QX(RX, XX), "flipY")
          }
          case cX.GreyscaleArmour:
            return this.greyscaleArmour.load(XX.index, XX.word);
          default:
            throw new nX.b("fetch", `image kind ${XX.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(XX) {
        var RX;
        let CX = this.glbImages.get(XX.word);
        if (void 0 === CX) {
          const RX = this.glbTakenCount.get(XX.word),
            fX = QX(await this.sources.glbUrl(XX.word), XX);
          try {
            CX = zX(await this.fetchFile(fX))
          } catch (aX) {
            throw new nX.b("fetch", fX, {
              cause: aX
            })
          }
          this.glbTakenCount.get(XX.word) === RX && this.glbImages.set(XX.word, CX)
        }
        const fX = null === (RX = CX) || void 0 === RX ? void 0 : RX[XX.index];
        if (!fX) throw new nX.b("decode", `image ${XX.index} of file ${2147483647&XX.word}`, {
          cause: null
        });
        return fX
      }
    }

    function bX(XX) {
      let {
        kind: RX,
        index: CX,
        word: fX
      } = XX;
      return `${RX}:${CX}:${fX}`
    }

    function QX(XX, RX) {
      if (null === XX) throw new nX.b("fetch", `no URL for image ${bX(RX)}`, {
        cause: null
      });
      return XX
    }

    function TX(XX, RX, CX) {
      var fX, aX, nX;
      const AX = new Uint8Array(16),
        oX = new DataView(AX.buffer);
      return oX.setUint8(0, XX.kind), oX.setUint8(1, XX.index), oX.setUint8(2, RX), oX.setUint32(4, XX.word, !0), oX.setUint32(8, null !== (fX = null === CX || void 0 === CX ? void 0 : CX.id) && void 0 !== fX ? fX : 0, !0), oX.setUint16(12, Math.min(null !== (aX = null === CX || void 0 === CX ? void 0 : CX.width) && void 0 !== aX ? aX : 0, 65535), !0), oX.setUint16(14, Math.min(null !== (nX = null === CX || void 0 === CX ? void 0 : CX.height) && void 0 !== nX ? nX : 0, 65535), !0), AX
    }
    const uX = 1179937895,
      jX = 1313821514,
      SX = 5130562;

    function zX(XX) {
      var RX;
      const CX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
      if (XX.byteLength < 20 || CX.getUint32(0, !0) !== uX || CX.getUint32(16, !0) !== jX) return [];
      let fX, aX = 20 + CX.getUint32(12, !0);
      try {
        fX = JSON.parse((new TextDecoder).decode(XX.subarray(20, aX)))
      } catch {
        return []
      }
      for (; aX + 8 <= XX.byteLength && CX.getUint32(aX + 4, !0) !== SX;) aX += 8 + CX.getUint32(aX, !0);
      const nX = null !== (RX = fX.images) && void 0 !== RX ? RX : [];
      if (0 === nX.length || aX + 8 > XX.byteLength) return nX.map((() => null));
      const AX = XX.subarray(aX + 8, Math.min(XX.byteLength, aX + 8 + CX.getUint32(aX, !0)));
      return nX.map((XX => {
        var RX, CX, aX;
        const nX = void 0 === XX.bufferView || null === (RX = fX.bufferViews) || void 0 === RX ? void 0 : RX[XX.bufferView];
        if (!nX || 0 !== (null !== (CX = nX.buffer) && void 0 !== CX ? CX : 0) || void 0 === nX.byteLength) return null;
        const oX = null !== (aX = nX.byteOffset) && void 0 !== aX ? aX : 0,
          iX = oX + nX.byteLength;
        return iX <= AX.byteLength ? AX.slice(oX, iX) : null
      }))
    }
  },
  42979: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => cX,
      f: () => nX,
      i: () => dX,
      k: () => AX
    });
    var fX = CX(42959),
      aX = CX(42829);
    const nX = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(XX) {
        this.change((() => {
          this.page = XX
        }))
      }
      setSessionFiles(XX) {
        const RX = void 0 !== this.session && void 0 === XX;
        if (this.change((() => {
            this.session = XX
          })), RX)
          for (const CX of [...this.pageListeners]) CX()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(XX) {
        return this.pageListeners.add(XX), () => {
          this.pageListeners.delete(XX)
        }
      }
      setFollower(XX) {
        this.follower = XX, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const XX of [...this.wantedListeners]) XX();
        this.startFollower()
      }
      onWanted(XX) {
        return this.wantedListeners.add(XX), () => {
          this.wantedListeners.delete(XX)
        }
      }
      onChange(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      startFollower() {
        const XX = this.follower;
        this.isWanted && null !== XX && (this.follower = null, XX((() => {
          this.follower = XX
        })))
      }
      change(XX) {
        const RX = this.current;
        if (XX(), this.current !== RX)
          for (const CX of this.listeners) CX()
      }
    };

    function AX(XX, RX) {
      return {
        ...XX,
        armourAtlasUrl: () => {
          var CX, fX;
          return null !== (CX = null === (fX = RX()) || void 0 === fX ? void 0 : fX.armourAtlasUrl()) && void 0 !== CX ? CX : XX.armourAtlasUrl()
        },
        lifeformAtlasUrl: CX => iX(RX(), (XX => XX.LIFEFORM_ATLAS_PATHS[CX]), (() => XX.lifeformAtlasUrl(CX))),
        groupAtlasUrl: CX => iX(RX(), (XX => XX.GROUP_ATLAS_PATHS[CX]), (() => XX.groupAtlasUrl(CX))),
        particleItemUrl: fX => LX(RX(), (async () => {
          const XX = await CX.e(45).then((() => CX(55102))).catch((() => null));
          return (null === XX || void 0 === XX ? void 0 : XX.particleItemSprite(fX)) || null
        }), (() => XX.particleItemUrl(fX))),
        blockImageUrl: CX => LX(RX(), (async () => {
          var XX, RX;
          return null !== (XX = null === (RX = await oX()) || void 0 === RX ? void 0 : RX.blockImageName(CX)) && void 0 !== XX ? XX : null
        }), (() => XX.blockImageUrl(CX)))
      }
    }

    function oX() {
      return (0, aX.r)().catch((() => null))
    }

    function iX(XX, RX, CX) {
      return LX(XX, (async () => {
        var XX;
        const CX = await oX(),
          fX = null === CX ? null : RX(CX),
          aX = null !== (XX = null === fX || void 0 === fX ? void 0 : fX.slice(fX.lastIndexOf("/") + 1)) && void 0 !== XX ? XX : null;
        return "Player_Atlas" === aX ? null : aX
      }), CX)
    }
    async function LX(XX, RX, CX) {
      if (null !== XX) {
        const CX = await RX(),
          fX = null === CX ? null : XX.textureUrl(CX);
        if (null !== fX) return fX
      }
      return CX()
    }
    const cX = 0;

    function dX(XX) {
      const RX = [fX.e.ArmourAtlas, fX.e.LifeformAtlas, fX.e.GroupAtlas, fX.e.BlockImage, fX.e.Particle];
      XX.reload(RX, (XX => {
        switch (XX.kind) {
          case fX.e.Particle:
            return XX.index === fX.f.Item;
          case fX.e.LifeformAtlas:
            return XX.word !== cX;
          default:
            return !0
        }
      }))
    }
  },
  42893: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX,
      i: () => oX,
      j: () => aX,
      m: () => nX
    });
    const fX = 1e3;

    function aX() {
      iX((() => {
        window.location.reload()
      }))
    }

    function nX() {
      return new Promise((() => {}))
    }

    function AX(XX) {
      iX((() => {
        window.location.replace(XX(window.location.href))
      }))
    }

    function oX(XX) {
      Promise.resolve().then((() => CX(115))).then((RX => {
        let {
          currentUrl: CX
        } = RX;
        AX((() => CX.mergeSearchParamsInto(XX)))
      }), (() => {
        AX((() => XX))
      }))
    }

    function iX(XX) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => CX(1926))).then((RX => {
        let {
          prepareForUnloadWithoutConfirmation: CX
        } = RX;
        try {
          CX()
        } catch (fX) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", fX), window.onbeforeunload = null
        }
        XX()
      }), (() => {
        window.onbeforeunload = null, XX()
      })) : XX()
    }
  },
  37624: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => eX,
      i: () => cX,
      l: () => PX,
      p: () => dX,
      s: () => bX,
      u: () => GX,
      w: () => NX,
      y: () => hX
    });
    const fX = 30,
      aX = 4;
    let nX = 0,
      AX = !1,
      oX = !1,
      iX = Number.NEGATIVE_INFINITY,
      LX = [];

    function cX() {
      0 === nX && (AX = !1, oX = !1), nX++;
      let XX = !1;
      return () => {
        XX || (XX = !0, nX--)
      }
    }

    function dX(XX) {
      XX && (oX = !0)
    }

    function hX() {
      return oX
    }

    function PX(XX) {
      AX = XX
    }

    function GX() {
      return nX > 0
    }

    function NX(XX) {
      return !(nX > 0 && (AX || XX - iX < 1e3 / fX - aX)) && (iX = XX, !0)
    }

    function eX(XX) {
      return LX.push(XX), () => {
        LX = LX.filter((RX => RX !== XX))
      }
    }

    function bX() {
      if (0 === LX.length) return;
      const XX = LX;
      LX = [];
      for (const CX of XX) try {
        CX()
      } catch (RX) {
        console.warn("[bloxd-previews] an after-draw callback threw", RX)
      }
    }
  },
  42906: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => SX,
      d: () => hX,
      h: () => TX,
      j: () => jX,
      n: () => uX,
      q: () => zX
    });
    var fX = CX(195),
      aX = CX(23),
      nX = CX(27),
      AX = CX(4025),
      oX = CX(1400),
      iX = CX(35421),
      LX = CX(331),
      cX = CX(104),
      dX = CX(188);

    function hX() {
      var XX;
      const RX = (0, AX.K)(),
        CX = function(XX, RX) {
          return {
            sampleCount: XX.antiAliasing ? 4 : 1,
            n: (0, AX.y)(XX.pixelScale, RX),
            pixelated: (0, AX.w)(XX.pixelSmoothing)
          }
        }(aX.d.get("clientEscMenuOptions"), RX);
      return CX.sampleCount > 1 && (0, iX.b)() && (CX.sampleCount = 1), CX.n = null !== (XX = (0, iX.n)()) && void 0 !== XX ? XX : CX.n, fX.f.includes((0, cX.getSoftwareRenderer)()) && (CX.sampleCount = 1, CX.n = Math.max(CX.n, (0, AX.y)(dX.r.pixelScale, RX))), CX
    }
    let PX = null,
      GX = null;
    const NX = new Set;
    let eX = null;

    function bX() {
      for (const XX of NX) XX()
    }

    function QX() {
      if (null === PX) {
        const XX = document.createElement("div");
        XX.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", XX.setAttribute("aria-hidden", "true"), document.body.append(XX), GX = XX, PX = new AX.c(XX, bX)
      }
      return PX
    }

    function TX(XX) {
      const RX = (0, AX.n)(),
        [CX, fX] = QX().size(RX);
      return (0, AX.i)(CX, fX, RX, XX.n)
    }

    function uX(XX) {
      var RX, CX, fX, aX;
      const nX = (0, AX.n)(),
        [iX, LX] = QX().size(nX);
      if (iX <= 0 || LX <= 0) return null;
      const cX = (0, AX.i)(iX, LX, nX, hX().n);
      return (0, AX.g)(XX, cX), XX.style.left = `${null!==(RX=null===(CX=eX)||void 0===CX?void 0:CX.rect.left)&&void 0!==RX?RX:0}px`, XX.style.top = `${null!==(fX=null===(aX=eX)||void 0===aX?void 0:aX.rect.top)&&void 0!==fX?fX:0}px`, (0, oX.Z)(XX.style, eX), cX
    }

    function jX(XX) {
      eX = XX, QX(), (0, oX.P)(GX.style, XX, ""), bX()
    }

    function SX(XX, RX) {
      XX.style.imageRendering = (0, AX.M)(RX.pixelated)
    }

    function zX(XX, RX) {
      const CX = (0, nX.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          SX(XX, hX()), RX()
        })),
        fX = (0, iX.C)(RX),
        aX = (0, LX.p)(RX);
      return QX(), NX.add(RX), () => {
        CX(), fX(), aX(), NX.delete(RX)
      }
    }
  },
  42984: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(42987),
      aX = CX(42979);
    const nX = new class {
      constructor(XX) {
        this.pack = XX, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, XX.onWanted((() => {
          this.release()
        }))
      }
      setGame(XX) {
        if (void 0 === XX && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const RX = this.inGame();
        if (this.game = XX, this.update(), this.inGame() !== RX)
          for (const CX of this.gameListeners) CX()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(XX) {
        return this.gameListeners.add(XX), () => {
          this.gameListeners.delete(XX)
        }
      }
      unwantedLeave(XX) {
        XX && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(XX) {
        null !== XX && XX === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const XX = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, XX && this.setGame(void 0)
      }
      setSettled(XX) {
        this.settle = XX, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, fX.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(aX.f)
  },
  42974: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      d: () => NX,
      h: () => iX,
      k: () => uX,
      n: () => TX,
      p: () => jX
    });
    var fX = CX(2480);
    const aX = 8388608,
      nX = 1e3,
      AX = 3e4;
    class oX extends Error {
      constructor(XX, RX, CX) {
        super(`${"fetch"===XX?"fetching":"decoding"} ${RX} failed`, CX), this.stage = XX, this.source = RX, this.name = "ShellImageError"
      }
    }
    async function iX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.H,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return cX(await LX(XX, RX), "string" === typeof XX ? XX : null, CX)
    }
    async function LX(XX, RX) {
      if ("string" !== typeof XX) return XX;
      try {
        return await RX(XX)
      } catch (CX) {
        throw new oX("fetch", XX, {
          cause: CX
        })
      }
    }
    async function cX(XX, RX, CX) {
      try {
        const RX = new Blob([XX.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(RX, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: CX
        })
      } catch (fX) {
        throw new oX("decode", null !== RX && void 0 !== RX ? RX : `${XX.byteLength} bytes`, {
          cause: fX
        })
      }
    }
    let dX = null;
    const hX = new Map;
    let PX = 1;
    const GX = new Map;

    function NX(XX) {
      var RX;
      if (dX = XX, null !== XX) {
        null === (RX = XX.tfX) || void 0 === RX || RX.call(XX, QX);
        for (const [RX, CX] of hX) eX(XX, RX, CX);
        hX.clear()
      }
    }

    function eX(XX, RX, CX) {
      GX.has(RX) && void 0 !== XX.EfX ? XX.EfX(RX, CX) : XX.sfX(RX, CX)
    }

    function bX(XX, RX) {
      dX ? eX(dX, XX, RX) : hX.set(XX, RX)
    }

    function QX(XX) {
      const RX = GX.get(XX);
      void 0 === RX || RX.decoding || (RX.decoding = !0, cX(RX.bytes, RX.url, RX.orientation).then((CX => {
        RX.decoding = !1, GX.get(XX) === RX ? (RX.failures = 0, bX(XX, CX)) : CX.close()
      }), (CX => {
        RX.decoding = !1, RX.failures++, 1 === RX.failures && console.warn(`shellImages: decoding image ${XX} again failed; trying again until it decodes`, CX), setTimeout((() => {
          QX(XX)
        }), Math.min(nX * 2 ** (RX.failures - 1), AX))
      })))
    }

    function TX(XX) {
      const RX = PX++;
      return bX(RX, XX), RX
    }
    async function uX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.H,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        nX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const AX = "string" === typeof XX ? XX : null,
        oX = await LX(XX, RX),
        iX = await cX(oX, AX, CX),
        {
          width: dX,
          height: hX
        } = iX,
        NX = PX++;
      return nX && dX * hX * 4 >= aX && GX.set(NX, {
        bytes: oX.slice(),
        url: AX,
        orientation: CX,
        decoding: !1,
        failures: 0
      }), bX(NX, iX), {
        id: NX,
        width: dX,
        height: hX
      }
    }

    function jX(XX) {
      var RX;
      GX.delete(XX);
      const CX = hX.get(XX);
      if (CX) return CX.close(), void hX.delete(XX);
      null === (RX = dX) || void 0 === RX || RX.OfX(XX)
    }
  },
  39497: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  39489: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  39504: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  39487: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  39493: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);