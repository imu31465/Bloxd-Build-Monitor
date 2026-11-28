export const id = 243;
export const ids = [243];
export const modules = {
  42948: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      e: () => nJ
    });
    var eJ = cJ(2333),
      sJ = cJ(1084);

    function nJ(JJ, ZJ) {
      return null !== JJ.gameSource && (0, eJ.o)(ZJ, JJ.gameSource)
    }

    function WJ(JJ, ZJ) {
      if (null === JJ.gameSource || "" === JJ.gameSource || null === ZJ) return !0;
      const cJ = (0, sJ.k)(ZJ) ? (0, sJ.q)(ZJ) : null;
      return null !== cJ && nJ(JJ, cJ)
    }
  },
  42925: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ
    });
    var eJ = cJ(636),
      sJ = cJ(42932),
      nJ = cJ(42817);
    async function WJ(JJ) {
      const ZJ = await (0, sJ.m)({
        Helmet: cJ(39461),
        Chestplate: cJ(39463),
        Gauntlets: cJ(39473),
        Leggings: cJ(39465),
        Boots: cJ(39469)
      } [eJ.e[JJ]]);
      try {
        return (0, nJ.p)(ZJ)
      } finally {
        ZJ.close()
      }
    }
    const PJ = new class {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sJ.t;
        this.decode = JJ, this.register = ZJ, this.decoded = new Map
      }
      warm() {
        for (let JJ = 0; JJ < eJ.e.length; JJ++) this.part(JJ).catch((ZJ => {
          console.warn(`The grayscale armour ${eJ.e[JJ]} image didn't decode ahead of use`, ZJ)
        }))
      }
      async load(JJ, ZJ) {
        const {
          width: cJ,
          height: nJ,
          pixels: WJ
        } = await this.part(JJ), PJ = new ImageData(function(JJ, ZJ) {
          const cJ = new Uint8ClampedArray(JJ.length);
          for (let eJ = 0; eJ < JJ.length; eJ += 4) cJ[eJ] = Math.round(JJ[eJ] * ZJ[0] / 255), cJ[eJ + 1] = Math.round(JJ[eJ + 1] * ZJ[1] / 255), cJ[eJ + 2] = Math.round(JJ[eJ + 2] * ZJ[2] / 255), cJ[eJ + 3] = JJ[eJ + 3];
          return cJ
        }(WJ, function(JJ) {
          return [JJ >>> 16 & 255, JJ >>> 8 & 255, 255 & JJ]
        }(ZJ)), cJ, nJ);
        let xJ;
        try {
          xJ = await createImageBitmap(PJ, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (FJ) {
          throw new sJ.e("decode", `grayscale armour ${eJ.e[JJ]}`, {
            cause: FJ
          })
        }
        return {
          id: this.register(xJ),
          width: cJ,
          height: nJ
        }
      }
      part(JJ) {
        const ZJ = this.decoded.get(JJ);
        if (void 0 !== ZJ) return ZJ;
        const cJ = this.decode(JJ).catch((ZJ => {
          throw this.decoded.delete(JJ), ZJ instanceof sJ.e ? ZJ : new sJ.e("decode", `grayscale armour ${eJ.e[JJ]}`, {
            cause: ZJ
          })
        }));
        return this.decoded.set(JJ, cJ), cJ
      }
    }
  },
  42917: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => gJ,
      h: () => iJ,
      l: () => hJ,
      p: () => tJ
    });
    var eJ = cJ(42801),
      sJ = cJ(42925),
      nJ = cJ(42932);
    const WJ = 396,
      PJ = 1,
      xJ = 2,
      FJ = 3,
      iJ = {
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
      hJ = {
        File: 0,
        Item: 1
      },
      SJ = 0,
      RJ = 1,
      CJ = 2;

    function tJ(JJ) {
      const ZJ = (0, eJ.l)();
      ZJ.catch((() => {}));
      let sJ = null;
      return {
        glbUrl: JJ,
        lifeformAtlasUrl: async JJ => (await ZJ).lifeformAtlasUrl(JJ),
        armourAtlasUrl: async () => (await cJ.e(235).then((() => cJ(35566)))).armourAtlasUrl,
        capeUrl: async JJ => (await ZJ).capeUrl(JJ),
        attachmentImageUrl: async JJ => (await ZJ).attachmentImageUrl(JJ),
        blockImageUrl: async JJ => (await ZJ).blockImageUrl(JJ),
        groupAtlasUrl: async JJ => (await ZJ).groupAtlasUrl(JJ),
        particleTextureUrl: async JJ => (await ZJ).particleTextureUrl(JJ),
        particleItemUrl: async JJ => (sJ ??= cJ.e(45).then((() => cJ(55326))).catch((JJ => {
          throw sJ = null, JJ
        })), (await sJ).particleItemUrl(JJ))
      }
    }
    class gJ {
      constructor(JJ, ZJ) {
        var cJ, WJ, PJ, xJ;
        let FJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = JJ, this.onFailure = ZJ, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.KC = !1, this.load = null !== (cJ = FJ.load) && void 0 !== cJ ? cJ : (JJ, ZJ, cJ) => (0, nJ.q)(JJ, FJ.fetchImage, ZJ, cJ), this.release = null !== (WJ = FJ.release) && void 0 !== WJ ? WJ : nJ.v, this.fetchFile = null !== (PJ = FJ.fetchFile) && void 0 !== PJ ? PJ : JJ => (0, eJ.f)(JJ), this.greyscaleArmour = null !== (xJ = FJ.greyscaleArmour) && void 0 !== xJ ? xJ : sJ.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(JJ, ZJ) {
        this.glbWrittenImages.set(JJ, AJ(ZJ))
      }
      glbTaken(JJ, ZJ) {
        const cJ = this.glbWrittenImages.get(JJ);
        this.glbWrittenImages.delete(JJ), ZJ && this.setGlbImages(JJ, void 0 !== cJ && cJ.length > 0 ? cJ : void 0)
      }
      setGlbImages(JJ, ZJ) {
        var cJ;
        this.glbTakenCount.set(JJ, (null !== (cJ = this.glbTakenCount.get(JJ)) && void 0 !== cJ ? cJ : 0) + 1), void 0 === ZJ ? this.glbImages.delete(JJ) : this.glbImages.set(JJ, ZJ);
        const eJ = [];
        for (const {
            key: sJ
          }
          of this.loading.values()) sJ.kind === iJ.Glb && sJ.word === JJ && eJ.push(sJ);
        for (let sJ = this.ready.length - 1; sJ >= 0; sJ--) {
          const {
            key: ZJ,
            id: cJ
          } = this.ready[sJ];
          ZJ.kind === iJ.Glb && ZJ.word === JJ && (this.ready.splice(sJ, 1), null !== cJ && (this.answered.delete(cJ), this.release(cJ)), eJ.push(ZJ))
        }
        this.loadAgain(eJ)
      }
      onEvent(JJ) {
        if (this.KC) return;
        const ZJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength);
        for (let cJ = 0; cJ + 8 <= JJ.byteLength; cJ += 8) {
          const JJ = ZJ.getUint8(cJ),
            eJ = ZJ.getUint32(cJ + 4, !0);
          if (JJ === FJ) {
            this.answered.delete(eJ), this.release(eJ);
            continue
          }
          const sJ = {
            kind: ZJ.getUint8(cJ + 1),
            index: ZJ.getUint8(cJ + 2),
            word: eJ
          };
          JJ === PJ ? this.want(sJ) : JJ === xJ && this.loading.delete(pJ(sJ))
        }
      }
      reload(JJ, ZJ) {
        const cJ = cJ => JJ.includes(cJ.kind) && (void 0 === ZJ || ZJ(cJ)),
          eJ = new Map;
        for (const sJ of this.answered.values()) cJ(sJ) && eJ.set(pJ(sJ), sJ);
        for (const [sJ, {
            key: nJ
          }] of this.loading) cJ(nJ) && eJ.set(sJ, nJ);
        this.loadAgain(eJ.values())
      }
      loadAgain(JJ) {
        for (const ZJ of JJ) this.loading.delete(pJ(ZJ)), this.want(ZJ)
      }
      drain(JJ) {
        if (null !== JJ)
          for (; this.ready.length > 0;) {
            if (!JJ(WJ, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.KC = !0, this.loading.clear(), this.ready.length = 0;
        for (const JJ of this.answered.keys()) this.release(JJ);
        this.answered.clear()
      }
      want(JJ) {
        const ZJ = pJ(JJ);
        if (this.loading.has(ZJ)) return;
        const cJ = {
          key: JJ
        };
        this.loading.set(ZJ, cJ), this.loadKey(JJ).then((eJ => {
          this.KC || this.loading.get(ZJ) !== cJ ? this.release(eJ.id) : (this.loading.delete(ZJ), this.answered.set(eJ.id, JJ), this.ready.push({
            record: jJ(JJ, SJ, eJ),
            key: JJ,
            id: eJ.id
          }))
        }), (eJ => {
          if (this.KC || this.loading.get(ZJ) !== cJ) return;
          this.loading.delete(ZJ), this.onFailure({
            key: JJ,
            error: eJ
          });
          const sJ = eJ instanceof nJ.e && "decode" === eJ.stage ? RJ : CJ;
          this.ready.push({
            record: jJ(JJ, sJ, null),
            key: JJ,
            id: null
          })
        }))
      }
      async loadKey(JJ) {
        switch (JJ.kind) {
          case iJ.Glb:
            return this.load(await this.glbImage(JJ), "none");
          case iJ.LifeformAtlas:
            return this.load(qJ(await this.sources.lifeformAtlasUrl(JJ.word), JJ), "none", !0);
          case iJ.ArmourAtlas:
            return this.load(qJ(await this.sources.armourAtlasUrl(), JJ), "none");
          case iJ.Cape:
            return this.load(qJ(await this.sources.capeUrl(JJ.word), JJ), "none");
          case iJ.AttachmentImage:
            return this.load(qJ(await this.sources.attachmentImageUrl(JJ.word), JJ), "none");
          case iJ.GroupAtlas:
            return this.load(qJ(await this.sources.groupAtlasUrl(JJ.word), JJ), "none");
          case iJ.BlockImage:
            return this.load(qJ(await this.sources.blockImageUrl(JJ.word), JJ), "none");
          case iJ.Particle: {
            const ZJ = await (JJ.index === hJ.Item ? this.sources.particleItemUrl(JJ.word) : this.sources.particleTextureUrl(JJ.word));
            return this.load(qJ(ZJ, JJ), "flipY")
          }
          case iJ.GreyscaleArmour:
            return this.greyscaleArmour.load(JJ.index, JJ.word);
          default:
            throw new nJ.e("fetch", `image kind ${JJ.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(JJ) {
        var ZJ;
        let cJ = this.glbImages.get(JJ.word);
        if (void 0 === cJ) {
          const ZJ = this.glbTakenCount.get(JJ.word),
            eJ = qJ(await this.sources.glbUrl(JJ.word), JJ);
          try {
            cJ = AJ(await this.fetchFile(eJ))
          } catch (sJ) {
            throw new nJ.e("fetch", eJ, {
              cause: sJ
            })
          }
          this.glbTakenCount.get(JJ.word) === ZJ && this.glbImages.set(JJ.word, cJ)
        }
        const eJ = null === (ZJ = cJ) || void 0 === ZJ ? void 0 : ZJ[JJ.index];
        if (!eJ) throw new nJ.e("decode", `image ${JJ.index} of file ${2147483647&JJ.word}`, {
          cause: null
        });
        return eJ
      }
    }

    function pJ(JJ) {
      let {
        kind: ZJ,
        index: cJ,
        word: eJ
      } = JJ;
      return `${ZJ}:${cJ}:${eJ}`
    }

    function qJ(JJ, ZJ) {
      if (null === JJ) throw new nJ.e("fetch", `no URL for image ${pJ(ZJ)}`, {
        cause: null
      });
      return JJ
    }

    function jJ(JJ, ZJ, cJ) {
      var eJ, sJ, nJ;
      const WJ = new Uint8Array(16),
        PJ = new DataView(WJ.buffer);
      return PJ.setUint8(0, JJ.kind), PJ.setUint8(1, JJ.index), PJ.setUint8(2, ZJ), PJ.setUint32(4, JJ.word, !0), PJ.setUint32(8, null !== (eJ = null === cJ || void 0 === cJ ? void 0 : cJ.id) && void 0 !== eJ ? eJ : 0, !0), PJ.setUint16(12, Math.min(null !== (sJ = null === cJ || void 0 === cJ ? void 0 : cJ.width) && void 0 !== sJ ? sJ : 0, 65535), !0), PJ.setUint16(14, Math.min(null !== (nJ = null === cJ || void 0 === cJ ? void 0 : cJ.height) && void 0 !== nJ ? nJ : 0, 65535), !0), WJ
    }
    const IJ = 1179937895,
      wJ = 1313821514,
      LJ = 5130562;

    function AJ(JJ) {
      var ZJ;
      const cJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength);
      if (JJ.byteLength < 20 || cJ.getUint32(0, !0) !== IJ || cJ.getUint32(16, !0) !== wJ) return [];
      let eJ, sJ = 20 + cJ.getUint32(12, !0);
      try {
        eJ = JSON.parse((new TextDecoder).decode(JJ.subarray(20, sJ)))
      } catch {
        return []
      }
      for (; sJ + 8 <= JJ.byteLength && cJ.getUint32(sJ + 4, !0) !== LJ;) sJ += 8 + cJ.getUint32(sJ, !0);
      const nJ = null !== (ZJ = eJ.images) && void 0 !== ZJ ? ZJ : [];
      if (0 === nJ.length || sJ + 8 > JJ.byteLength) return nJ.map((() => null));
      const WJ = JJ.subarray(sJ + 8, Math.min(JJ.byteLength, sJ + 8 + cJ.getUint32(sJ, !0)));
      return nJ.map((JJ => {
        var ZJ, cJ, sJ;
        const nJ = void 0 === JJ.bufferView || null === (ZJ = eJ.bufferViews) || void 0 === ZJ ? void 0 : ZJ[JJ.bufferView];
        if (!nJ || 0 !== (null !== (cJ = nJ.buffer) && void 0 !== cJ ? cJ : 0) || void 0 === nJ.byteLength) return null;
        const PJ = null !== (sJ = nJ.byteOffset) && void 0 !== sJ ? sJ : 0,
          xJ = PJ + nJ.byteLength;
        return xJ <= WJ.byteLength ? WJ.slice(PJ, xJ) : null
      }))
    }
  },
  42939: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      d: () => nJ,
      e: () => hJ,
      h: () => WJ
    });
    var eJ = cJ(42917),
      sJ = cJ(42801);
    const nJ = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(JJ) {
        this.change((() => {
          this.page = JJ
        }))
      }
      setSessionFiles(JJ) {
        const ZJ = void 0 !== this.session && void 0 === JJ;
        if (this.change((() => {
            this.session = JJ
          })), ZJ)
          for (const cJ of [...this.pageListeners]) cJ()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(JJ) {
        return this.pageListeners.add(JJ), () => {
          this.pageListeners.delete(JJ)
        }
      }
      setFollower(JJ) {
        this.follower = JJ, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const JJ of [...this.wantedListeners]) JJ();
        this.startFollower()
      }
      onWanted(JJ) {
        return this.wantedListeners.add(JJ), () => {
          this.wantedListeners.delete(JJ)
        }
      }
      onChange(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      startFollower() {
        const JJ = this.follower;
        this.isWanted && null !== JJ && (this.follower = null, JJ((() => {
          this.follower = JJ
        })))
      }
      change(JJ) {
        const ZJ = this.current;
        if (JJ(), this.current !== ZJ)
          for (const cJ of this.listeners) cJ()
      }
    };

    function WJ(JJ, ZJ) {
      return {
        ...JJ,
        armourAtlasUrl: () => {
          var cJ, eJ;
          return null !== (cJ = null === (eJ = ZJ()) || void 0 === eJ ? void 0 : eJ.armourAtlasUrl()) && void 0 !== cJ ? cJ : JJ.armourAtlasUrl()
        },
        lifeformAtlasUrl: cJ => xJ(ZJ(), (JJ => JJ.LIFEFORM_ATLAS_PATHS[cJ]), (() => JJ.lifeformAtlasUrl(cJ))),
        groupAtlasUrl: cJ => xJ(ZJ(), (JJ => JJ.GROUP_ATLAS_PATHS[cJ]), (() => JJ.groupAtlasUrl(cJ))),
        particleItemUrl: eJ => FJ(ZJ(), (async () => {
          const JJ = await cJ.e(45).then((() => cJ(55326))).catch((() => null));
          return (null === JJ || void 0 === JJ ? void 0 : JJ.particleItemSprite(eJ)) || null
        }), (() => JJ.particleItemUrl(eJ))),
        blockImageUrl: cJ => FJ(ZJ(), (async () => {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = await PJ()) || void 0 === ZJ ? void 0 : ZJ.blockImageName(cJ)) && void 0 !== JJ ? JJ : null
        }), (() => JJ.blockImageUrl(cJ)))
      }
    }

    function PJ() {
      return (0, sJ.l)().catch((() => null))
    }

    function xJ(JJ, ZJ, cJ) {
      return FJ(JJ, (async () => {
        var JJ;
        const cJ = await PJ(),
          eJ = null === cJ ? null : ZJ(cJ),
          sJ = null !== (JJ = null === eJ || void 0 === eJ ? void 0 : eJ.slice(eJ.lastIndexOf("/") + 1)) && void 0 !== JJ ? JJ : null;
        return "Player_Atlas" === sJ ? null : sJ
      }), cJ)
    }
    async function FJ(JJ, ZJ, cJ) {
      if (null !== JJ) {
        const cJ = await ZJ(),
          eJ = null === cJ ? null : JJ.textureUrl(cJ);
        if (null !== eJ) return eJ
      }
      return cJ()
    }
    const iJ = 0;

    function hJ(JJ) {
      const ZJ = [eJ.h.ArmourAtlas, eJ.h.LifeformAtlas, eJ.h.GroupAtlas, eJ.h.BlockImage, eJ.h.Particle];
      JJ.reload(ZJ, (JJ => {
        switch (JJ.kind) {
          case eJ.h.Particle:
            return JJ.index === eJ.l.Item;
          case eJ.h.LifeformAtlas:
            return JJ.word !== iJ;
          default:
            return !0
        }
      }))
    }
  },
  42858: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      h: () => PJ,
      k: () => sJ,
      l: () => nJ
    });
    const eJ = 1e3;

    function sJ() {
      xJ((() => {
        window.location.reload()
      }))
    }

    function nJ() {
      return new Promise((() => {}))
    }

    function WJ(JJ) {
      xJ((() => {
        window.location.replace(JJ(window.location.href))
      }))
    }

    function PJ(JJ) {
      Promise.resolve().then((() => cJ(90))).then((ZJ => {
        let {
          currentUrl: cJ
        } = ZJ;
        WJ((() => cJ.mergeSearchParamsInto(JJ)))
      }), (() => {
        WJ((() => JJ))
      }))
    }

    function xJ(JJ) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => cJ(1880))).then((ZJ => {
        let {
          prepareForUnloadWithoutConfirmation: cJ
        } = ZJ;
        try {
          cJ()
        } catch (eJ) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", eJ), window.onbeforeunload = null
        }
        JJ()
      }), (() => {
        window.onbeforeunload = null, JJ()
      })) : JJ()
    }
  },
  37642: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => gJ,
      d: () => iJ,
      h: () => RJ,
      j: () => hJ,
      m: () => pJ,
      q: () => CJ,
      u: () => tJ,
      w: () => SJ
    });
    const eJ = 30,
      sJ = 4;
    let nJ = 0,
      WJ = !1,
      PJ = !1,
      xJ = Number.NEGATIVE_INFINITY,
      FJ = [];

    function iJ() {
      0 === nJ && (WJ = !1, PJ = !1), nJ++;
      let JJ = !1;
      return () => {
        JJ || (JJ = !0, nJ--)
      }
    }

    function hJ(JJ) {
      JJ && (PJ = !0)
    }

    function SJ() {
      return PJ
    }

    function RJ(JJ) {
      WJ = JJ
    }

    function CJ() {
      return nJ > 0
    }

    function tJ(JJ) {
      return !(nJ > 0 && (WJ || JJ - xJ < 1e3 / eJ - sJ)) && (xJ = JJ, !0)
    }

    function gJ(JJ) {
      return FJ.push(JJ), () => {
        FJ = FJ.filter((ZJ => ZJ !== JJ))
      }
    }

    function pJ() {
      if (0 === FJ.length) return;
      const JJ = FJ;
      FJ = [];
      for (const cJ of JJ) try {
        cJ()
      } catch (ZJ) {
        console.warn("[bloxd-previews] an after-draw callback threw", ZJ)
      }
    }
  },
  42870: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => LJ,
      f: () => SJ,
      i: () => jJ,
      m: () => wJ,
      n: () => IJ,
      p: () => AJ
    });
    var eJ = cJ(160),
      sJ = cJ(16),
      nJ = cJ(18),
      WJ = cJ(4084),
      PJ = cJ(1332),
      xJ = cJ(35402),
      FJ = cJ(308),
      iJ = cJ(80),
      hJ = cJ(155);

    function SJ() {
      var JJ;
      const ZJ = (0, WJ.Q)(),
        cJ = function(JJ, ZJ) {
          return {
            sampleCount: JJ.antiAliasing ? 4 : 1,
            n: (0, WJ.E)(JJ.pixelScale, ZJ),
            pixelated: (0, WJ.B)(JJ.pixelSmoothing)
          }
        }(sJ.d.get("clientEscMenuOptions"), ZJ);
      return cJ.sampleCount > 1 && (0, xJ.d)() && (cJ.sampleCount = 1), cJ.n = null !== (JJ = (0, xJ.n)()) && void 0 !== JJ ? JJ : cJ.n, eJ.i.includes((0, iJ.getSoftwareRenderer)()) && (cJ.sampleCount = 1, cJ.n = Math.max(cJ.n, (0, WJ.E)(hJ.s.pixelScale, ZJ))), cJ
    }
    let RJ = null,
      CJ = null;
    const tJ = new Set;
    let gJ = null;

    function pJ() {
      for (const JJ of tJ) JJ()
    }

    function qJ() {
      if (null === RJ) {
        const JJ = document.createElement("div");
        JJ.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", JJ.setAttribute("aria-hidden", "true"), document.body.append(JJ), CJ = JJ, RJ = new WJ.e(JJ, pJ)
      }
      return RJ
    }

    function jJ(JJ) {
      const ZJ = (0, WJ.m)(),
        [cJ, eJ] = qJ().size(ZJ);
      return (0, WJ.h)(cJ, eJ, ZJ, JJ.n)
    }

    function IJ(JJ) {
      var ZJ, cJ, eJ, sJ;
      const nJ = (0, WJ.m)(),
        [xJ, FJ] = qJ().size(nJ);
      if (xJ <= 0 || FJ <= 0) return null;
      const iJ = (0, WJ.h)(xJ, FJ, nJ, SJ().n);
      return (0, WJ.f)(JJ, iJ), JJ.style.left = `${null!==(ZJ=null===(cJ=gJ)||void 0===cJ?void 0:cJ.rect.left)&&void 0!==ZJ?ZJ:0}px`, JJ.style.top = `${null!==(eJ=null===(sJ=gJ)||void 0===sJ?void 0:sJ.rect.top)&&void 0!==eJ?eJ:0}px`, (0, PJ.U)(JJ.style, gJ), iJ
    }

    function wJ(JJ) {
      gJ = JJ, qJ(), (0, PJ.O)(CJ.style, JJ, ""), pJ()
    }

    function LJ(JJ, ZJ) {
      JJ.style.imageRendering = (0, WJ.S)(ZJ.pixelated)
    }

    function AJ(JJ, ZJ) {
      const cJ = (0, nJ.k)("appManagerUpdated|clientEscMenuOptions", (() => {
          LJ(JJ, SJ()), ZJ()
        })),
        eJ = (0, xJ.B)(ZJ),
        sJ = (0, FJ.o)(ZJ);
      return qJ(), tJ.add(ZJ), () => {
        cJ(), eJ(), sJ(), tJ.delete(ZJ)
      }
    }
  },
  42944: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(42948),
      sJ = cJ(42939);
    const nJ = new class {
      constructor(JJ) {
        this.pack = JJ, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, JJ.onWanted((() => {
          this.release()
        }))
      }
      setGame(JJ) {
        if (void 0 === JJ && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const ZJ = this.inGame();
        if (this.game = JJ, this.update(), this.inGame() !== ZJ)
          for (const cJ of this.gameListeners) cJ()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(JJ) {
        return this.gameListeners.add(JJ), () => {
          this.gameListeners.delete(JJ)
        }
      }
      unwantedLeave(JJ) {
        JJ && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(JJ) {
        null !== JJ && JJ === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const JJ = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, JJ && this.setGame(void 0)
      }
      setSettled(JJ) {
        this.settle = JJ, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, eJ.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(sJ.d)
  },
  42932: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      i: () => tJ,
      m: () => xJ,
      q: () => IJ,
      t: () => jJ,
      v: () => wJ
    });
    var eJ = cJ(2414);
    const sJ = 8388608,
      nJ = 1e3,
      WJ = 3e4;
    class PJ extends Error {
      constructor(JJ, ZJ, cJ) {
        super(`${"fetch"===JJ?"fetching":"decoding"} ${ZJ} failed`, cJ), this.stage = JJ, this.source = ZJ, this.name = "ShellImageError"
      }
    }
    async function xJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eJ.G,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return iJ(await FJ(JJ, ZJ), "string" === typeof JJ ? JJ : null, cJ)
    }
    async function FJ(JJ, ZJ) {
      if ("string" !== typeof JJ) return JJ;
      try {
        return await ZJ(JJ)
      } catch (cJ) {
        throw new PJ("fetch", JJ, {
          cause: cJ
        })
      }
    }
    async function iJ(JJ, ZJ, cJ) {
      try {
        const ZJ = new Blob([JJ.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(ZJ, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: cJ
        })
      } catch (eJ) {
        throw new PJ("decode", null !== ZJ && void 0 !== ZJ ? ZJ : `${JJ.byteLength} bytes`, {
          cause: eJ
        })
      }
    }
    let hJ = null;
    const SJ = new Map;
    let RJ = 1;
    const CJ = new Map;

    function tJ(JJ) {
      var ZJ;
      if (hJ = JJ, null !== JJ) {
        null === (ZJ = JJ.RsJ) || void 0 === ZJ || ZJ.call(JJ, qJ);
        for (const [ZJ, cJ] of SJ) gJ(JJ, ZJ, cJ);
        SJ.clear()
      }
    }

    function gJ(JJ, ZJ, cJ) {
      CJ.has(ZJ) && void 0 !== JJ.SsJ ? JJ.SsJ(ZJ, cJ) : JJ.isJ(ZJ, cJ)
    }

    function pJ(JJ, ZJ) {
      hJ ? gJ(hJ, JJ, ZJ) : SJ.set(JJ, ZJ)
    }

    function qJ(JJ) {
      const ZJ = CJ.get(JJ);
      void 0 === ZJ || ZJ.decoding || (ZJ.decoding = !0, iJ(ZJ.bytes, ZJ.url, ZJ.orientation).then((cJ => {
        ZJ.decoding = !1, CJ.get(JJ) === ZJ ? (ZJ.failures = 0, pJ(JJ, cJ)) : cJ.close()
      }), (cJ => {
        ZJ.decoding = !1, ZJ.failures++, 1 === ZJ.failures && console.warn(`shellImages: decoding image ${JJ} again failed; trying again until it decodes`, cJ), setTimeout((() => {
          qJ(JJ)
        }), Math.min(nJ * 2 ** (ZJ.failures - 1), WJ))
      })))
    }

    function jJ(JJ) {
      const ZJ = RJ++;
      return pJ(ZJ, JJ), ZJ
    }
    async function IJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eJ.G,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        nJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const WJ = "string" === typeof JJ ? JJ : null,
        PJ = await FJ(JJ, ZJ),
        xJ = await iJ(PJ, WJ, cJ),
        {
          width: hJ,
          height: SJ
        } = xJ,
        tJ = RJ++;
      return nJ && hJ * SJ * 4 >= sJ && CJ.set(tJ, {
        bytes: PJ.slice(),
        url: WJ,
        orientation: cJ,
        decoding: !1,
        failures: 0
      }), pJ(tJ, xJ), {
        id: tJ,
        width: hJ,
        height: SJ
      }
    }

    function wJ(JJ) {
      var ZJ;
      CJ.delete(JJ);
      const cJ = SJ.get(JJ);
      if (cJ) return cJ.close(), void SJ.delete(JJ);
      null === (ZJ = hJ) || void 0 === ZJ || ZJ.hsJ(JJ)
    }
  },
  39469: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  39463: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  39473: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  39461: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  39465: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);