export const id = 268;
export const ids = [268];
export const modules = {
  44426: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      h: () => TI
    });
    var WI = sI(2784),
      QI = sI(1326);

    function TI(II, RI) {
      return null !== II.gameSource && (0, WI.l)(RI, II.gameSource)
    }

    function eI(II, RI) {
      if (null === II.gameSource || "" === II.gameSource || null === RI) return !0;
      const sI = (0, QI.k)(RI) ? (0, QI.o)(RI) : null;
      return null !== sI && TI(II, sI)
    }
  },
  44407: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = sI(727),
      QI = sI(44411),
      TI = sI(39290);
    async function eI(II) {
      const RI = await (0, QI.j)({
        Helmet: sI(41130),
        Chestplate: sI(41136),
        Gauntlets: sI(41156),
        Leggings: sI(41143),
        Boots: sI(41148)
      } [WI.e[II]]);
      try {
        return (0, TI.o)(RI)
      } finally {
        RI.close()
      }
    }
    const gI = new class {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI.l;
        this.decode = II, this.register = RI, this.decoded = new Map
      }
      warm() {
        for (let II = 0; II < WI.e.length; II++) this.part(II).catch((RI => {
          console.warn(`The grayscale armour ${WI.e[II]} image didn't decode ahead of use`, RI)
        }))
      }
      async load(II, RI) {
        const {
          width: sI,
          height: TI,
          pixels: eI
        } = await this.part(II), gI = new ImageData(function(II, RI) {
          const sI = new Uint8ClampedArray(II.length);
          for (let WI = 0; WI < II.length; WI += 4) sI[WI] = Math.round(II[WI] * RI[0] / 255), sI[WI + 1] = Math.round(II[WI + 1] * RI[1] / 255), sI[WI + 2] = Math.round(II[WI + 2] * RI[2] / 255), sI[WI + 3] = II[WI + 3];
          return sI
        }(eI, function(II) {
          return [II >>> 16 & 255, II >>> 8 & 255, 255 & II]
        }(RI)), sI, TI);
        let MI;
        try {
          MI = await createImageBitmap(gI, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (OI) {
          throw new QI.e("decode", `grayscale armour ${WI.e[II]}`, {
            cause: OI
          })
        }
        return {
          id: this.register(MI),
          width: sI,
          height: TI
        }
      }
      part(II) {
        const RI = this.decoded.get(II);
        if (void 0 !== RI) return RI;
        const sI = this.decode(II).catch((RI => {
          throw this.decoded.delete(II), RI instanceof QI.e ? RI : new QI.e("decode", `grayscale armour ${WI.e[II]}`, {
            cause: RI
          })
        }));
        return this.decoded.set(II, sI), sI
      }
    }
  },
  44398: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      i: () => XI,
      j: () => lI,
      n: () => AI,
      p: () => qI
    });
    var WI = sI(39277),
      QI = sI(44407),
      TI = sI(44411);
    const eI = 396,
      gI = 1,
      MI = 2,
      OI = 3,
      lI = {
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
      AI = {
        File: 0,
        Item: 1
      },
      cI = 0,
      zI = 1,
      JI = 2;

    function qI(II) {
      const RI = (0, WI.o)();
      RI.catch((() => {}));
      let QI = null;
      return {
        glbUrl: II,
        lifeformAtlasUrl: async II => (await RI).lifeformAtlasUrl(II),
        armourAtlasUrl: async () => (await sI.e(259).then((() => sI(36822)))).armourAtlasUrl,
        capeUrl: async II => (await RI).capeUrl(II),
        attachmentImageUrl: async II => (await RI).attachmentImageUrl(II),
        blockImageUrl: async II => (await RI).blockImageUrl(II),
        groupAtlasUrl: async II => (await RI).groupAtlasUrl(II),
        particleTextureUrl: async II => (await RI).particleTextureUrl(II),
        particleItemUrl: async II => (QI ??= sI.e(49).then((() => sI(57533))).catch((II => {
          throw QI = null, II
        })), (await QI).particleItemUrl(II))
      }
    }
    class XI {
      constructor(II, RI) {
        var sI, eI, gI, MI;
        let OI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = II, this.onFailure = RI, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.pJ = !1, this.load = null !== (sI = OI.load) && void 0 !== sI ? sI : (II, RI, sI) => (0, TI.k)(this, II, OI.fetchImage, RI, sI), this.release = null !== (eI = OI.release) && void 0 !== eI ? eI : II => {
          (0, TI.m)(this, II)
        }, this.fetchFile = null !== (gI = OI.fetchFile) && void 0 !== gI ? gI : II => (0, WI.h)(II), this.greyscaleArmour = null !== (MI = OI.greyscaleArmour) && void 0 !== MI ? MI : QI.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(II, RI) {
        this.glbWrittenImages.set(II, HI(RI))
      }
      glbTaken(II, RI) {
        const sI = this.glbWrittenImages.get(II);
        this.glbWrittenImages.delete(II), RI && this.setGlbImages(II, void 0 !== sI && sI.length > 0 ? sI : void 0)
      }
      setGlbImages(II, RI) {
        var sI;
        this.glbTakenCount.set(II, (null !== (sI = this.glbTakenCount.get(II)) && void 0 !== sI ? sI : 0) + 1), void 0 === RI ? this.glbImages.delete(II) : this.glbImages.set(II, RI);
        const WI = [];
        for (const {
            key: QI
          }
          of this.loading.values()) QI.kind === lI.Glb && QI.word === II && WI.push(QI);
        for (let QI = this.ready.length - 1; QI >= 0; QI--) {
          const {
            key: RI,
            id: sI
          } = this.ready[QI];
          RI.kind === lI.Glb && RI.word === II && (this.ready.splice(QI, 1), null !== sI && (this.answered.delete(sI), this.release(sI)), WI.push(RI))
        }
        this.loadAgain(WI)
      }
      onEvent(II) {
        if (this.pJ) return;
        const RI = new DataView(II.buffer, II.byteOffset, II.byteLength);
        for (let sI = 0; sI + 8 <= II.byteLength; sI += 8) {
          const II = RI.getUint8(sI),
            WI = RI.getUint32(sI + 4, !0);
          if (II === OI) {
            this.answered.delete(WI), this.release(WI);
            continue
          }
          const QI = {
            kind: RI.getUint8(sI + 1),
            index: RI.getUint8(sI + 2),
            word: WI
          };
          II === gI ? this.want(QI) : II === MI && this.loading.delete(wI(QI))
        }
      }
      reload(II, RI) {
        const sI = sI => II.includes(sI.kind) && (void 0 === RI || RI(sI)),
          WI = new Map;
        for (const QI of this.answered.values()) sI(QI) && WI.set(wI(QI), QI);
        for (const [QI, {
            key: TI
          }] of this.loading) sI(TI) && WI.set(QI, TI);
        this.loadAgain(WI.values())
      }
      loadAgain(II) {
        for (const RI of II) this.loading.delete(wI(RI)), this.want(RI)
      }
      drain(II) {
        if (null !== II)
          for (; this.ready.length > 0;) {
            if (!II(eI, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.pJ = !0, this.loading.clear(), this.ready.length = 0;
        for (const II of this.answered.keys()) this.release(II);
        this.answered.clear()
      }
      want(II) {
        const RI = wI(II);
        if (this.loading.has(RI)) return;
        const sI = {
          key: II
        };
        this.loading.set(RI, sI), this.loadKey(II).then((WI => {
          this.pJ || this.loading.get(RI) !== sI ? this.release(WI.id) : (this.loading.delete(RI), this.answered.set(WI.id, II), this.ready.push({
            record: kI(II, cI, WI),
            key: II,
            id: WI.id
          }))
        }), (WI => {
          if (this.pJ || this.loading.get(RI) !== sI) return;
          this.loading.delete(RI), this.onFailure({
            key: II,
            error: WI
          });
          const QI = WI instanceof TI.e && "decode" === WI.stage ? zI : JI;
          this.ready.push({
            record: kI(II, QI, null),
            key: II,
            id: null
          })
        }))
      }
      async loadKey(II) {
        switch (II.kind) {
          case lI.Glb:
            return this.load(await this.glbImage(II), "none");
          case lI.LifeformAtlas:
            return this.load(EI(await this.sources.lifeformAtlasUrl(II.word), II), "none", !0);
          case lI.ArmourAtlas:
            return this.load(EI(await this.sources.armourAtlasUrl(), II), "none");
          case lI.Cape:
            return this.load(EI(await this.sources.capeUrl(II.word), II), "none");
          case lI.AttachmentImage:
            return this.load(EI(await this.sources.attachmentImageUrl(II.word), II), "none");
          case lI.GroupAtlas:
            return this.load(EI(await this.sources.groupAtlasUrl(II.word), II), "none");
          case lI.BlockImage:
            return this.load(EI(await this.sources.blockImageUrl(II.word), II), "none");
          case lI.Particle: {
            const RI = await (II.index === AI.Item ? this.sources.particleItemUrl(II.word) : this.sources.particleTextureUrl(II.word));
            return this.load(EI(RI, II), "flipY")
          }
          case lI.GreyscaleArmour:
            return this.greyscaleArmour.load(II.index, II.word);
          default:
            throw new TI.e("fetch", `image kind ${II.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(II) {
        var RI;
        let sI = this.glbImages.get(II.word);
        if (void 0 === sI) {
          const RI = this.glbTakenCount.get(II.word),
            WI = EI(await this.sources.glbUrl(II.word), II);
          try {
            sI = HI(await this.fetchFile(WI))
          } catch (QI) {
            throw new TI.e("fetch", WI, {
              cause: QI
            })
          }
          this.glbTakenCount.get(II.word) === RI && this.glbImages.set(II.word, sI)
        }
        const WI = null === (RI = sI) || void 0 === RI ? void 0 : RI[II.index];
        if (!WI) throw new TI.e("decode", `image ${II.index} of file ${2147483647&II.word}`, {
          cause: null
        });
        return WI
      }
    }

    function wI(II) {
      let {
        kind: RI,
        index: sI,
        word: WI
      } = II;
      return `${RI}:${sI}:${WI}`
    }

    function EI(II, RI) {
      if (null === II) throw new TI.e("fetch", `no URL for image ${wI(RI)}`, {
        cause: null
      });
      return II
    }

    function kI(II, RI, sI) {
      var WI, QI, TI;
      const eI = new Uint8Array(16),
        gI = new DataView(eI.buffer);
      return gI.setUint8(0, II.kind), gI.setUint8(1, II.index), gI.setUint8(2, RI), gI.setUint32(4, II.word, !0), gI.setUint32(8, null !== (WI = null === sI || void 0 === sI ? void 0 : sI.id) && void 0 !== WI ? WI : 0, !0), gI.setUint16(12, Math.min(null !== (QI = null === sI || void 0 === sI ? void 0 : sI.width) && void 0 !== QI ? QI : 0, 65535), !0), gI.setUint16(14, Math.min(null !== (TI = null === sI || void 0 === sI ? void 0 : sI.height) && void 0 !== TI ? TI : 0, 65535), !0), eI
    }
    const bI = 1179937895,
      xI = 1313821514,
      SI = 5130562;

    function HI(II) {
      var RI;
      const sI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      if (II.byteLength < 20 || sI.getUint32(0, !0) !== bI || sI.getUint32(16, !0) !== xI) return [];
      let WI, QI = 20 + sI.getUint32(12, !0);
      try {
        WI = JSON.parse((new TextDecoder).decode(II.subarray(20, QI)))
      } catch {
        return []
      }
      for (; QI + 8 <= II.byteLength && sI.getUint32(QI + 4, !0) !== SI;) QI += 8 + sI.getUint32(QI, !0);
      const TI = null !== (RI = WI.images) && void 0 !== RI ? RI : [];
      if (0 === TI.length || QI + 8 > II.byteLength) return TI.map((() => null));
      const eI = II.subarray(QI + 8, Math.min(II.byteLength, QI + 8 + sI.getUint32(QI, !0)));
      return TI.map((II => {
        var RI, sI, QI;
        const TI = void 0 === II.bufferView || null === (RI = WI.bufferViews) || void 0 === RI ? void 0 : RI[II.bufferView];
        if (!TI || 0 !== (null !== (sI = TI.buffer) && void 0 !== sI ? sI : 0) || void 0 === TI.byteLength) return null;
        const gI = null !== (QI = TI.byteOffset) && void 0 !== QI ? QI : 0,
          MI = gI + TI.byteLength;
        return MI <= eI.byteLength ? eI.slice(gI, MI) : null
      }))
    }
  },
  44417: (II, RI, sI) => {
    sI.d(RI, {
      b: () => lI,
      e: () => TI,
      i: () => AI,
      l: () => eI
    });
    var WI = sI(44398),
      QI = sI(39277);
    const TI = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(II) {
        this.change((() => {
          this.page = II
        }))
      }
      setSessionFiles(II) {
        const RI = void 0 !== this.session && void 0 === II;
        if (this.change((() => {
            this.session = II
          })), RI)
          for (const sI of [...this.pageListeners]) sI()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(II) {
        return this.pageListeners.add(II), () => {
          this.pageListeners.delete(II)
        }
      }
      setFollower(II) {
        this.follower = II, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const II of [...this.wantedListeners]) II();
        this.startFollower()
      }
      onWanted(II) {
        return this.wantedListeners.add(II), () => {
          this.wantedListeners.delete(II)
        }
      }
      onChange(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      startFollower() {
        const II = this.follower;
        this.isWanted && null !== II && (this.follower = null, II((() => {
          this.follower = II
        })))
      }
      change(II) {
        const RI = this.current;
        if (II(), this.current !== RI)
          for (const sI of this.listeners) sI()
      }
    };

    function eI(II, RI) {
      return {
        ...II,
        armourAtlasUrl: () => {
          var sI, WI;
          return null !== (sI = null === (WI = RI()) || void 0 === WI ? void 0 : WI.armourAtlasUrl()) && void 0 !== sI ? sI : II.armourAtlasUrl()
        },
        lifeformAtlasUrl: sI => MI(RI(), (II => II.LIFEFORM_ATLAS_PATHS[sI]), (() => II.lifeformAtlasUrl(sI))),
        groupAtlasUrl: sI => MI(RI(), (II => II.GROUP_ATLAS_PATHS[sI]), (() => II.groupAtlasUrl(sI))),
        particleItemUrl: WI => OI(RI(), (async () => {
          const II = await sI.e(49).then((() => sI(57533))).catch((() => null));
          return (null === II || void 0 === II ? void 0 : II.particleItemSprite(WI)) || null
        }), (() => II.particleItemUrl(WI))),
        blockImageUrl: sI => OI(RI(), (async () => {
          var II, RI;
          return null !== (II = null === (RI = await gI()) || void 0 === RI ? void 0 : RI.blockImageName(sI)) && void 0 !== II ? II : null
        }), (() => II.blockImageUrl(sI)))
      }
    }

    function gI() {
      return (0, QI.o)().catch((() => null))
    }

    function MI(II, RI, sI) {
      return OI(II, (async () => {
        var II;
        const sI = await gI(),
          WI = null === sI ? null : RI(sI),
          QI = null !== (II = null === WI || void 0 === WI ? void 0 : WI.slice(WI.lastIndexOf("/") + 1)) && void 0 !== II ? II : null;
        return "Player_Atlas" === QI ? null : QI
      }), sI)
    }
    async function OI(II, RI, sI) {
      if (null !== II) {
        const sI = await RI(),
          WI = null === sI ? null : II.textureUrl(sI);
        if (null !== WI) return WI
      }
      return sI()
    }
    const lI = 0;

    function AI(II) {
      const RI = [WI.j.ArmourAtlas, WI.j.LifeformAtlas, WI.j.GroupAtlas, WI.j.BlockImage, WI.j.Particle];
      II.reload(RI, (II => {
        switch (II.kind) {
          case WI.j.Particle:
            return II.index === WI.n.Item;
          case WI.j.LifeformAtlas:
            return II.word !== lI;
          default:
            return !0
        }
      }))
    }
  },
  44331: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI,
      f: () => gI,
      g: () => QI,
      h: () => TI
    });
    const WI = 1e3;

    function QI() {
      MI((() => {
        window.location.reload()
      }))
    }

    function TI() {
      return new Promise((() => {}))
    }

    function eI(II) {
      MI((() => {
        window.location.replace(II(window.location.href))
      }))
    }

    function gI(II) {
      Promise.resolve().then((() => sI(133))).then((RI => {
        let {
          currentUrl: sI
        } = RI;
        eI((() => sI.mergeSearchParamsInto(II)))
      }), (() => {
        eI((() => II))
      }))
    }

    function MI(II) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => sI(2200))).then((RI => {
        let {
          prepareForUnloadWithoutConfirmation: sI
        } = RI;
        try {
          sI()
        } catch (WI) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", WI), window.onbeforeunload = null
        }
        II()
      }), (() => {
        window.onbeforeunload = null, II()
      })) : II()
    }
  },
  44305: (II, RI, sI) => {
    sI.d(RI, {
      e: () => MI,
      g: () => OI
    });
    var WI = sI(38924),
      QI = sI(44287),
      TI = sI(5847),
      eI = sI(389),
      gI = sI(39152);
    async function MI(II, RI) {
      return await Promise.all([(0, TI.g)(void 0, !0), (0, eI.o)()]), (0, WI.o)(II, QI.g, {
        ...RI,
        memoryMaximumBytes: (0, gI.q)()
      })
    }
    async function OI() {
      return await (0, TI.g)(void 0, !0), (0, WI.q)((0, gI.q)())
    }
  },
  38959: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI,
      i: () => lI,
      k: () => zI,
      o: () => AI,
      p: () => wI,
      r: () => JI,
      u: () => qI,
      v: () => cI
    });
    const WI = 30,
      QI = 4;
    let TI = 0,
      eI = !1,
      gI = !1,
      MI = Number.NEGATIVE_INFINITY,
      OI = [];

    function lI() {
      0 === TI && (eI = !1, gI = !1), TI++;
      let II = !1;
      return () => {
        II || (II = !0, TI--)
      }
    }

    function AI(II) {
      II && (gI = !0)
    }

    function cI() {
      return gI
    }

    function zI(II) {
      eI = II
    }

    function JI() {
      return TI > 0
    }

    function qI(II) {
      return !(TI > 0 && (eI || II - MI < 1e3 / WI - QI)) && (MI = II, !0)
    }

    function XI(II) {
      return OI.push(II), () => {
        OI = OI.filter((RI => RI !== II))
      }
    }

    function wI() {
      if (0 === OI.length) return;
      const II = OI;
      OI = [];
      for (const sI of II) try {
        sI()
      } catch (RI) {
        console.warn("[bloxd-previews] an after-draw callback threw", RI)
      }
    }
  },
  44339: (II, RI, sI) => {
    sI.d(RI, {
      b: () => SI,
      c: () => cI,
      g: () => kI,
      j: () => xI,
      k: () => bI,
      o: () => HI
    });
    var WI = sI(219),
      QI = sI(30),
      TI = sI(35),
      eI = sI(4649),
      gI = sI(1605),
      MI = sI(36510),
      OI = sI(357),
      lI = sI(117),
      AI = sI(210);

    function cI() {
      var II;
      const RI = (0, eI.J)(),
        sI = function(II, RI) {
          return {
            sampleCount: II.antiAliasing ? 4 : 1,
            n: (0, eI.z)(II.pixelScale, RI),
            pixelated: (0, eI.v)(II.pixelSmoothing)
          }
        }(QI.b.get("clientEscMenuOptions"), RI);
      return sI.sampleCount > 1 && (0, MI.c)() && (sI.sampleCount = 1), sI.n = null !== (II = (0, MI.m)()) && void 0 !== II ? II : sI.n, WI.h.includes((0, lI.getSoftwareRenderer)()) && (sI.sampleCount = 1, sI.n = Math.max(sI.n, (0, eI.z)(AI.s.pixelScale, RI))), sI
    }
    let zI = null,
      JI = null;
    const qI = new Set;
    let XI = null;

    function wI() {
      for (const II of qI) II()
    }

    function EI() {
      if (null === zI) {
        const II = document.createElement("div");
        II.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", II.setAttribute("aria-hidden", "true"), document.body.append(II), JI = II, zI = new eI.e(II, wI)
      }
      return zI
    }

    function kI(II) {
      const RI = (0, eI.l)(),
        [sI, WI] = EI().size(RI);
      return (0, eI.i)(sI, WI, RI, II.n)
    }

    function bI(II) {
      var RI, sI, WI, QI;
      const TI = (0, eI.l)(),
        [MI, OI] = EI().size(TI);
      if (MI <= 0 || OI <= 0) return null;
      const lI = (0, eI.i)(MI, OI, TI, cI().n);
      return (0, eI.g)(II, lI), II.style.left = `${null!==(RI=null===(sI=XI)||void 0===sI?void 0:sI.rect.left)&&void 0!==RI?RI:0}px`, II.style.top = `${null!==(WI=null===(QI=XI)||void 0===QI?void 0:QI.rect.top)&&void 0!==WI?WI:0}px`, (0, gI.nb)(II.style, XI), lI
    }

    function xI(II) {
      XI = II, EI(), (0, gI.eb)(JI.style, II, ""), wI()
    }

    function SI(II, RI) {
      II.style.imageRendering = (0, eI.K)(RI.pixelated)
    }

    function HI(II, RI) {
      const sI = (0, TI.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          SI(II, cI()), RI()
        })),
        WI = (0, MI.z)(RI),
        QI = (0, OI.q)(RI);
      return EI(), qI.add(RI), () => {
        sI(), WI(), QI(), qI.delete(RI)
      }
    }
  },
  44419: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(44426),
      QI = sI(44417);
    const TI = new class {
      constructor(II) {
        this.pack = II, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, II.onWanted((() => {
          this.release()
        }))
      }
      setGame(II) {
        if (void 0 === II && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const RI = this.inGame();
        if (this.game = II, this.update(), this.inGame() !== RI)
          for (const sI of this.gameListeners) sI()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(II) {
        return this.gameListeners.add(II), () => {
          this.gameListeners.delete(II)
        }
      }
      unwantedLeave(II) {
        II && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(II) {
        null !== II && II === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const II = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, II && this.setGame(void 0)
      }
      setSettled(II) {
        this.settle = II, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, WI.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(QI.e)
  },
  44411: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      h: () => EI,
      j: () => MI,
      k: () => HI,
      l: () => SI,
      m: () => vI,
      q: () => KI
    });
    var WI = sI(2872);
    const QI = 8388608,
      TI = 1e3,
      eI = 3e4;
    class gI extends Error {
      constructor(II, RI, sI) {
        super(`${"fetch"===II?"fetching":"decoding"} ${RI} failed`, sI), this.stage = II, this.source = RI, this.name = "ShellImageError"
      }
    }
    async function MI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.O,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return lI(await OI(II, RI), "string" === typeof II ? II : null, sI)
    }
    async function OI(II, RI) {
      if ("string" !== typeof II) return II;
      try {
        return await RI(II)
      } catch (sI) {
        throw new gI("fetch", II, {
          cause: sI
        })
      }
    }
    async function lI(II, RI, sI) {
      try {
        const RI = new Blob([II.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(RI, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: sI
        })
      } catch (WI) {
        throw new gI("decode", null !== RI && void 0 !== RI ? RI : `${II.byteLength} bytes`, {
          cause: WI
        })
      }
    }
    let AI = null;
    const cI = new Map;
    let zI = 1;
    const JI = new Map,
      qI = new Map,
      XI = new Map;
    let wI = null;

    function EI(II) {
      var RI;
      if (AI = II, null !== II) {
        null === (RI = II.JeI) || void 0 === RI || RI.call(II, xI);
        for (const [RI, sI] of cI) kI(II, RI, sI);
        cI.clear()
      }
    }

    function kI(II, RI, sI) {
      JI.has(RI) && void 0 !== II.weI ? II.weI(RI, sI) : II.qeI(RI, sI)
    }

    function bI(II, RI) {
      AI ? kI(AI, II, RI) : cI.set(II, RI)
    }

    function xI(II) {
      const RI = JI.get(II);
      void 0 === RI || RI.decoding || (RI.decoding = !0, lI(RI.bytes, RI.url, RI.orientation).then((sI => {
        RI.decoding = !1, JI.get(II) === RI ? (RI.failures = 0, bI(II, sI)) : sI.close()
      }), (sI => {
        RI.decoding = !1, RI.failures++, 1 === RI.failures && console.warn(`shellImages: decoding image ${II} again failed; trying again until it decodes`, sI), setTimeout((() => {
          xI(II)
        }), Math.min(TI * 2 ** (RI.failures - 1), eI))
      })))
    }

    function SI(II) {
      const RI = zI++;
      return bI(RI, II), RI
    }
    async function HI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WI.O,
        QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (TI && "string" === typeof RI && function() {
          if (null === wI) {
            let RI = null;
            try {
              var II;
              RI = null !== (II = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== II ? II : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            wI = "on" === RI
          }
          return wI
        }()) {
        const WI = function(II, RI, sI, WI) {
          const QI = `${sI} ${II}`,
            TI = qI.get(QI);
          if (void 0 === TI) {
            const TI = {
              key: QI,
              holders: new Set([WI]),
              loaded: pI(II, RI, sI, !0)
            };
            return qI.set(QI, TI), TI.loaded.then((II => {
              XI.set(II.id, TI)
            }), (() => {
              qI.get(QI) === TI && qI.delete(QI)
            })), TI.loaded
          }
          if (TI.holders.has(WI)) return null;
          return TI.holders.add(WI), TI.loaded.catch((() => pI(II, RI, sI, !0)))
        }(RI, sI, QI, II);
        if (null !== WI) return WI
      }
      return pI(RI, sI, QI, TI)
    }
    async function pI(II, RI, sI, WI) {
      const TI = "string" === typeof II ? II : null,
        eI = await OI(II, RI),
        gI = await lI(eI, TI, sI),
        {
          width: MI,
          height: AI
        } = gI,
        cI = zI++;
      return WI && MI * AI * 4 >= QI && JI.set(cI, {
        bytes: eI.slice(),
        url: TI,
        orientation: sI,
        decoding: !1,
        failures: 0
      }), bI(cI, gI), {
        id: cI,
        width: MI,
        height: AI
      }
    }

    function vI(II, RI) {
      const sI = XI.get(RI);
      void 0 !== sI && (!sI.holders.delete(II) || sI.holders.size > 0) || rI(RI)
    }

    function KI(II) {
      const RI = XI.get(II);
      void 0 !== RI && RI.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${II} is shared: releaseHeldImage releases it once its last holder does`) : rI(II)
    }

    function rI(II) {
      var RI;
      const sI = XI.get(II);
      void 0 !== sI && (XI.delete(II), qI.get(sI.key) === sI && qI.delete(sI.key)), JI.delete(II);
      const WI = cI.get(II);
      if (WI) return WI.close(), void cI.delete(II);
      null === (RI = AI) || void 0 === RI || RI.EeI(II)
    }
  },
  44303: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_models_bg.674ce96629a770cd76e5.wasm"
  },
  44295: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_workers_bg.b1c3d2b81f02d08fa4da.wasm"
  },
  41148: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41136: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41156: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  41130: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41143: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44287: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      g: () => WI
    });
    const WI = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new sI.U(sI(44295))
      }
    };
    const QI = {
      name: "bloxd_wasm_models",
      url: function() {
        return new sI.U(sI(44303))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);