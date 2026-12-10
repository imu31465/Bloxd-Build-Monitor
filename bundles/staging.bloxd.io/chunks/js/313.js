export const id = 313;
export const ids = [313];
export const modules = {
  45555: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      e: () => VN
    });
    var tN = eN(2788),
      ON = eN(757);

    function VN(NN, nN) {
      return null !== NN.gameSource && (0, tN.r)(nN, NN.gameSource)
    }

    function uN(NN, nN) {
      if (null === NN.gameSource || "" === NN.gameSource || null === nN) return !0;
      const eN = (0, ON.k)(nN) ? (0, ON.o)(nN) : null;
      return null !== eN && VN(NN, eN)
    }
  },
  45523: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN
    });
    var tN = eN(738),
      ON = eN(45532),
      VN = eN(40154);
    async function uN(NN) {
      const nN = await (0, ON.h)({
        Helmet: eN(42180),
        Chestplate: eN(42182),
        Gauntlets: eN(42197),
        Leggings: eN(42185),
        Boots: eN(42194)
      } [tN.e[NN]]);
      try {
        return (0, VN.m)(nN)
      } finally {
        nN.close()
      }
    }
    const KN = new class {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ON.n;
        this.decode = NN, this.register = nN, this.decoded = new Map
      }
      warm() {
        for (let NN = 0; NN < tN.e.length; NN++) this.part(NN).catch((nN => {
          console.warn(`The grayscale armour ${tN.e[NN]} image didn't decode ahead of use`, nN)
        }))
      }
      async load(NN, nN) {
        const {
          width: eN,
          height: VN,
          pixels: uN
        } = await this.part(NN), KN = new ImageData(function(NN, nN) {
          const eN = new Uint8ClampedArray(NN.length);
          for (let tN = 0; tN < NN.length; tN += 4) eN[tN] = Math.round(NN[tN] * nN[0] / 255), eN[tN + 1] = Math.round(NN[tN + 1] * nN[1] / 255), eN[tN + 2] = Math.round(NN[tN + 2] * nN[2] / 255), eN[tN + 3] = NN[tN + 3];
          return eN
        }(uN, function(NN) {
          return [NN >>> 16 & 255, NN >>> 8 & 255, 255 & NN]
        }(nN)), eN, VN);
        let HN;
        try {
          HN = await createImageBitmap(KN, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (FN) {
          throw new ON.c("decode", `grayscale armour ${tN.e[NN]}`, {
            cause: FN
          })
        }
        return {
          id: this.register(HN),
          width: eN,
          height: VN
        }
      }
      part(NN) {
        const nN = this.decoded.get(NN);
        if (void 0 !== nN) return nN;
        const eN = this.decode(NN).catch((nN => {
          throw this.decoded.delete(NN), nN instanceof ON.c ? nN : new ON.c("decode", `grayscale armour ${tN.e[NN]}`, {
            cause: nN
          })
        }));
        return this.decoded.set(NN, eN), eN
      }
    }
  },
  45520: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      f: () => TN,
      j: () => fN,
      k: () => rN,
      n: () => jN
    });
    var tN = eN(40143),
      ON = eN(45523),
      VN = eN(45532);
    const uN = 396,
      KN = 1,
      HN = 2,
      FN = 3,
      fN = {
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
      rN = {
        File: 0,
        Item: 1
      },
      dN = 0,
      LN = 1,
      BN = 2;

    function jN(NN) {
      const nN = (0, tN.m)();
      nN.catch((() => {}));
      let ON = null;
      return {
        glbUrl: NN,
        lifeformAtlasUrl: async NN => (await nN).lifeformAtlasUrl(NN),
        armourAtlasUrl: async () => (await eN.e(268).then((() => eN(37637)))).armourAtlasUrl,
        capeUrl: async NN => (await nN).capeUrl(NN),
        attachmentImageUrl: async NN => (await nN).attachmentImageUrl(NN),
        blockImageUrl: async NN => (await nN).blockImageUrl(NN),
        groupAtlasUrl: async NN => (await nN).groupAtlasUrl(NN),
        particleTextureUrl: async NN => (await nN).particleTextureUrl(NN),
        particleItemUrl: async NN => (ON ??= eN.e(49).then((() => eN(58871))).catch((NN => {
          throw ON = null, NN
        })), (await ON).particleItemUrl(NN))
      }
    }
    class TN {
      constructor(NN, nN) {
        var eN, uN, KN, HN;
        let FN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = NN, this.onFailure = nN, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.SB = !1, this.load = null !== (eN = FN.load) && void 0 !== eN ? eN : (NN, nN, eN) => (0, VN.l)(this, NN, FN.fetchImage, nN, eN), this.release = null !== (uN = FN.release) && void 0 !== uN ? uN : NN => {
          (0, VN.r)(this, NN)
        }, this.fetchFile = null !== (KN = FN.fetchFile) && void 0 !== KN ? KN : NN => (0, tN.i)(NN), this.greyscaleArmour = null !== (HN = FN.greyscaleArmour) && void 0 !== HN ? HN : ON.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(NN, nN) {
        this.glbWrittenImages.set(NN, iN(nN))
      }
      glbTaken(NN, nN) {
        const eN = this.glbWrittenImages.get(NN);
        this.glbWrittenImages.delete(NN), nN && this.setGlbImages(NN, void 0 !== eN && eN.length > 0 ? eN : void 0)
      }
      setGlbImages(NN, nN) {
        var eN;
        this.glbTakenCount.set(NN, (null !== (eN = this.glbTakenCount.get(NN)) && void 0 !== eN ? eN : 0) + 1), void 0 === nN ? this.glbImages.delete(NN) : this.glbImages.set(NN, nN);
        const tN = [];
        for (const {
            key: ON
          }
          of this.loading.values()) ON.kind === fN.Glb && ON.word === NN && tN.push(ON);
        for (let ON = this.ready.length - 1; ON >= 0; ON--) {
          const {
            key: nN,
            id: eN
          } = this.ready[ON];
          nN.kind === fN.Glb && nN.word === NN && (this.ready.splice(ON, 1), null !== eN && (this.answered.delete(eN), this.release(eN)), tN.push(nN))
        }
        this.loadAgain(tN)
      }
      onEvent(NN) {
        if (this.SB) return;
        const nN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength);
        for (let eN = 0; eN + 8 <= NN.byteLength; eN += 8) {
          const NN = nN.getUint8(eN),
            tN = nN.getUint32(eN + 4, !0);
          if (NN === FN) {
            this.answered.delete(tN), this.release(tN);
            continue
          }
          const ON = {
            kind: nN.getUint8(eN + 1),
            index: nN.getUint8(eN + 2),
            word: tN
          };
          NN === KN ? this.want(ON) : NN === HN && this.loading.delete(hN(ON))
        }
      }
      reload(NN, nN) {
        const eN = eN => NN.includes(eN.kind) && (void 0 === nN || nN(eN)),
          tN = new Map;
        for (const ON of this.answered.values()) eN(ON) && tN.set(hN(ON), ON);
        for (const [ON, {
            key: VN
          }] of this.loading) eN(VN) && tN.set(ON, VN);
        this.loadAgain(tN.values())
      }
      loadAgain(NN) {
        for (const nN of NN) this.loading.delete(hN(nN)), this.want(nN)
      }
      drain(NN) {
        if (null !== NN)
          for (; this.ready.length > 0;) {
            if (!NN(uN, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.SB = !0, this.loading.clear(), this.ready.length = 0;
        for (const NN of this.answered.keys()) this.release(NN);
        this.answered.clear()
      }
      want(NN) {
        const nN = hN(NN);
        if (this.loading.has(nN)) return;
        const eN = {
          key: NN
        };
        this.loading.set(nN, eN), this.loadKey(NN).then((tN => {
          this.SB || this.loading.get(nN) !== eN ? this.release(tN.id) : (this.loading.delete(nN), this.answered.set(tN.id, NN), this.ready.push({
            record: XN(NN, dN, tN),
            key: NN,
            id: tN.id
          }))
        }), (tN => {
          if (this.SB || this.loading.get(nN) !== eN) return;
          this.loading.delete(nN), this.onFailure({
            key: NN,
            error: tN
          });
          const ON = tN instanceof VN.c && "decode" === tN.stage ? LN : BN;
          this.ready.push({
            record: XN(NN, ON, null),
            key: NN,
            id: null
          })
        }))
      }
      async loadKey(NN) {
        switch (NN.kind) {
          case fN.Glb:
            return this.load(await this.glbImage(NN), "none");
          case fN.LifeformAtlas:
            return this.load(RN(await this.sources.lifeformAtlasUrl(NN.word), NN), "none", !0);
          case fN.ArmourAtlas:
            return this.load(RN(await this.sources.armourAtlasUrl(), NN), "none");
          case fN.Cape:
            return this.load(RN(await this.sources.capeUrl(NN.word), NN), "none");
          case fN.AttachmentImage:
            return this.load(RN(await this.sources.attachmentImageUrl(NN.word), NN), "none");
          case fN.GroupAtlas:
            return this.load(RN(await this.sources.groupAtlasUrl(NN.word), NN), "none");
          case fN.BlockImage:
            return this.load(RN(await this.sources.blockImageUrl(NN.word), NN), "none");
          case fN.Particle: {
            const nN = await (NN.index === rN.Item ? this.sources.particleItemUrl(NN.word) : this.sources.particleTextureUrl(NN.word));
            return this.load(RN(nN, NN), "flipY")
          }
          case fN.GreyscaleArmour:
            return this.greyscaleArmour.load(NN.index, NN.word);
          default:
            throw new VN.c("fetch", `image kind ${NN.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(NN) {
        var nN;
        let eN = this.glbImages.get(NN.word);
        if (void 0 === eN) {
          const nN = this.glbTakenCount.get(NN.word),
            tN = RN(await this.sources.glbUrl(NN.word), NN);
          try {
            eN = iN(await this.fetchFile(tN))
          } catch (ON) {
            throw new VN.c("fetch", tN, {
              cause: ON
            })
          }
          this.glbTakenCount.get(NN.word) === nN && this.glbImages.set(NN.word, eN)
        }
        const tN = null === (nN = eN) || void 0 === nN ? void 0 : nN[NN.index];
        if (!tN) throw new VN.c("decode", `image ${NN.index} of file ${2147483647&NN.word}`, {
          cause: null
        });
        return tN
      }
    }

    function hN(NN) {
      let {
        kind: nN,
        index: eN,
        word: tN
      } = NN;
      return `${nN}:${eN}:${tN}`
    }

    function RN(NN, nN) {
      if (null === NN) throw new VN.c("fetch", `no URL for image ${hN(nN)}`, {
        cause: null
      });
      return NN
    }

    function XN(NN, nN, eN) {
      var tN, ON, VN;
      const uN = new Uint8Array(16),
        KN = new DataView(uN.buffer);
      return KN.setUint8(0, NN.kind), KN.setUint8(1, NN.index), KN.setUint8(2, nN), KN.setUint32(4, NN.word, !0), KN.setUint32(8, null !== (tN = null === eN || void 0 === eN ? void 0 : eN.id) && void 0 !== tN ? tN : 0, !0), KN.setUint16(12, Math.min(null !== (ON = null === eN || void 0 === eN ? void 0 : eN.width) && void 0 !== ON ? ON : 0, 65535), !0), KN.setUint16(14, Math.min(null !== (VN = null === eN || void 0 === eN ? void 0 : eN.height) && void 0 !== VN ? VN : 0, 65535), !0), uN
    }
    const YN = 1179937895,
      gN = 1313821514,
      JN = 5130562;

    function iN(NN) {
      var nN;
      const eN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength);
      if (NN.byteLength < 20 || eN.getUint32(0, !0) !== YN || eN.getUint32(16, !0) !== gN) return [];
      let tN, ON = 20 + eN.getUint32(12, !0);
      try {
        tN = JSON.parse((new TextDecoder).decode(NN.subarray(20, ON)))
      } catch {
        return []
      }
      for (; ON + 8 <= NN.byteLength && eN.getUint32(ON + 4, !0) !== JN;) ON += 8 + eN.getUint32(ON, !0);
      const VN = null !== (nN = tN.images) && void 0 !== nN ? nN : [];
      if (0 === VN.length || ON + 8 > NN.byteLength) return VN.map((() => null));
      const uN = NN.subarray(ON + 8, Math.min(NN.byteLength, ON + 8 + eN.getUint32(ON, !0)));
      return VN.map((NN => {
        var nN, eN, ON;
        const VN = void 0 === NN.bufferView || null === (nN = tN.bufferViews) || void 0 === nN ? void 0 : nN[NN.bufferView];
        if (!VN || 0 !== (null !== (eN = VN.buffer) && void 0 !== eN ? eN : 0) || void 0 === VN.byteLength) return null;
        const KN = null !== (ON = VN.byteOffset) && void 0 !== ON ? ON : 0,
          HN = KN + VN.byteLength;
        return HN <= uN.byteLength ? uN.slice(KN, HN) : null
      }))
    }
  },
  45433: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(39662),
      ON = eN(2895);

    function VN() {
      (0, ON.d)() && (0, tN.k)()
    }
  },
  45538: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      h: () => VN,
      j: () => rN,
      l: () => uN
    });
    var tN = eN(45520),
      ON = eN(40143);
    const VN = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(NN) {
        this.change((() => {
          this.page = NN
        }))
      }
      setSessionFiles(NN) {
        const nN = void 0 !== this.session && void 0 === NN;
        if (this.change((() => {
            this.session = NN
          })), nN)
          for (const eN of [...this.pageListeners]) eN()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(NN) {
        return this.pageListeners.add(NN), () => {
          this.pageListeners.delete(NN)
        }
      }
      setFollower(NN) {
        this.follower = NN, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const NN of [...this.wantedListeners]) NN();
        this.startFollower()
      }
      onWanted(NN) {
        return this.wantedListeners.add(NN), () => {
          this.wantedListeners.delete(NN)
        }
      }
      onChange(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      startFollower() {
        const NN = this.follower;
        this.isWanted && null !== NN && (this.follower = null, NN((() => {
          this.follower = NN
        })))
      }
      change(NN) {
        const nN = this.current;
        if (NN(), this.current !== nN)
          for (const eN of this.listeners) eN()
      }
    };

    function uN(NN, nN) {
      return {
        ...NN,
        armourAtlasUrl: () => {
          var eN, tN;
          return null !== (eN = null === (tN = nN()) || void 0 === tN ? void 0 : tN.armourAtlasUrl()) && void 0 !== eN ? eN : NN.armourAtlasUrl()
        },
        lifeformAtlasUrl: eN => HN(nN(), (NN => NN.LIFEFORM_ATLAS_PATHS[eN]), (() => NN.lifeformAtlasUrl(eN))),
        groupAtlasUrl: eN => HN(nN(), (NN => NN.GROUP_ATLAS_PATHS[eN]), (() => NN.groupAtlasUrl(eN))),
        particleItemUrl: tN => FN(nN(), (async () => {
          const NN = await eN.e(49).then((() => eN(58871))).catch((() => null));
          return (null === NN || void 0 === NN ? void 0 : NN.particleItemSprite(tN)) || null
        }), (() => NN.particleItemUrl(tN))),
        blockImageUrl: eN => FN(nN(), (async () => {
          var NN, nN;
          return null !== (NN = null === (nN = await KN()) || void 0 === nN ? void 0 : nN.blockImageName(eN)) && void 0 !== NN ? NN : null
        }), (() => NN.blockImageUrl(eN)))
      }
    }

    function KN() {
      return (0, ON.m)().catch((() => null))
    }

    function HN(NN, nN, eN) {
      return FN(NN, (async () => {
        var NN;
        const eN = await KN(),
          tN = null === eN ? null : nN(eN),
          ON = null !== (NN = null === tN || void 0 === tN ? void 0 : tN.slice(tN.lastIndexOf("/") + 1)) && void 0 !== NN ? NN : null;
        return "Player_Atlas" === ON ? null : ON
      }), eN)
    }
    async function FN(NN, nN, eN) {
      if (null !== NN) {
        const eN = await nN(),
          tN = null === eN ? null : NN.textureUrl(eN);
        if (null !== tN) return tN
      }
      return eN()
    }
    const fN = 0;

    function rN(NN) {
      const nN = [tN.j.ArmourAtlas, tN.j.LifeformAtlas, tN.j.GroupAtlas, tN.j.BlockImage, tN.j.Particle];
      NN.reload(nN, (NN => {
        switch (NN.kind) {
          case tN.j.Particle:
            return NN.index === tN.k.Item;
          case tN.j.LifeformAtlas:
            return NN.word !== fN;
          default:
            return !0
        }
      }))
    }
  },
  45457: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      c: () => KN,
      e: () => ON,
      h: () => VN
    });
    const tN = 1e3;

    function ON() {
      HN((() => {
        window.location.reload()
      }))
    }

    function VN() {
      return new Promise((() => {}))
    }

    function uN(NN) {
      HN((() => {
        window.location.replace(NN(window.location.href))
      }))
    }

    function KN(NN) {
      Promise.resolve().then((() => eN(133))).then((nN => {
        let {
          currentUrl: eN
        } = nN;
        uN((() => eN.mergeSearchParamsInto(NN)))
      }), (() => {
        uN((() => NN))
      }))
    }

    function HN(NN) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => eN(2152))).then((nN => {
        let {
          prepareForUnloadWithoutConfirmation: eN
        } = nN;
        try {
          eN()
        } catch (tN) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", tN), window.onbeforeunload = null
        }
        NN()
      }), (() => {
        window.onbeforeunload = null, NN()
      })) : NN()
    }
  },
  45429: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      i: () => fN
    });
    var tN = eN(39685),
      ON = eN(45415),
      VN = eN(6327),
      uN = eN(997),
      KN = eN(39967),
      HN = eN(45433);
    async function FN(NN, nN) {
      return await Promise.all([(0, VN.h)(void 0, !0), (0, uN.o)()]), (0, HN.b)(), (0, tN.j)(NN, ON.e, {
        ...nN,
        memoryMaximumBytes: (0, KN.m)()
      })
    }
    async function fN() {
      return await (0, VN.h)(void 0, !0), (0, tN.l)((0, KN.m)())
    }
  },
  45465: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => JN,
      h: () => dN,
      k: () => XN,
      l: () => gN,
      p: () => YN,
      t: () => iN
    });
    var tN = eN(874),
      ON = eN(21),
      VN = eN(27),
      uN = eN(5421),
      KN = eN(1542),
      HN = eN(37328),
      FN = eN(963),
      fN = eN(125),
      rN = eN(867);

    function dN() {
      var NN;
      const nN = (0, uN.F)(),
        eN = function(NN, nN) {
          return {
            sampleCount: NN.antiAliasing ? 4 : 1,
            n: (0, uN.v)(NN.pixelScale, nN),
            pixelated: (0, uN.t)(NN.pixelSmoothing)
          }
        }(ON.d.get("clientEscMenuOptions"), nN);
      return eN.sampleCount > 1 && (0, HN.b)() && (eN.sampleCount = 1), eN.n = null !== (NN = (0, HN.q)()) && void 0 !== NN ? NN : eN.n, tN.g.includes((0, fN.getSoftwareRenderer)()) && (eN.sampleCount = 1, eN.n = Math.max(eN.n, (0, uN.v)(rN.u.pixelScale, nN))), eN
    }
    let LN = null,
      BN = null;
    const jN = new Set;
    let TN = null;

    function hN() {
      for (const NN of jN) NN()
    }

    function RN() {
      if (null === LN) {
        const NN = document.createElement("div");
        NN.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", NN.setAttribute("aria-hidden", "true"), document.body.append(NN), BN = NN, LN = new uN.d(NN, hN)
      }
      return LN
    }

    function XN(NN) {
      const nN = (0, uN.o)(),
        [eN, tN] = RN().size(nN);
      return (0, uN.j)(eN, tN, nN, NN.n)
    }

    function YN(NN) {
      var nN, eN, tN, ON;
      const VN = (0, uN.o)(),
        [HN, FN] = RN().size(VN);
      if (HN <= 0 || FN <= 0) return null;
      const fN = (0, uN.j)(HN, FN, VN, dN().n);
      return (0, uN.h)(NN, fN), NN.style.left = `${null!==(nN=null===(eN=TN)||void 0===eN?void 0:eN.rect.left)&&void 0!==nN?nN:0}px`, NN.style.top = `${null!==(tN=null===(ON=TN)||void 0===ON?void 0:ON.rect.top)&&void 0!==tN?tN:0}px`, (0, KN.fb)(NN.style, TN), fN
    }

    function gN(NN) {
      TN = NN, RN(), (0, KN.Y)(BN.style, NN, ""), hN()
    }

    function JN(NN, nN) {
      NN.style.imageRendering = (0, uN.J)(nN.pixelated)
    }

    function iN(NN, nN) {
      const eN = (0, VN.l)("appManagerUpdated|clientEscMenuOptions", (() => {
          JN(NN, dN()), nN()
        })),
        tN = (0, HN.E)(nN),
        ON = (0, FN.m)(nN);
      return RN(), jN.add(nN), () => {
        eN(), tN(), ON(), jN.delete(nN)
      }
    }
  },
  45546: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(45555),
      ON = eN(45538);
    const VN = new class {
      constructor(NN) {
        this.pack = NN, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, NN.onWanted((() => {
          this.release()
        }))
      }
      setGame(NN) {
        if (void 0 === NN && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const nN = this.inGame();
        if (this.game = NN, this.update(), this.inGame() !== nN)
          for (const eN of this.gameListeners) eN()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(NN) {
        return this.gameListeners.add(NN), () => {
          this.gameListeners.delete(NN)
        }
      }
      unwantedLeave(NN) {
        NN && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(NN) {
        null !== NN && NN === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const NN = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, NN && this.setGame(void 0)
      }
      setSettled(NN) {
        this.settle = NN, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, tN.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(ON.h)
  },
  45532: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      g: () => YN,
      h: () => HN,
      l: () => ZN,
      m: () => rN,
      n: () => wN,
      r: () => GN,
      t: () => sN
    });
    var tN = eN(3145);
    const ON = 8388608,
      VN = 1e3,
      uN = 3e4;
    class KN extends Error {
      constructor(NN, nN, eN) {
        super(`${"fetch"===NN?"fetching":"decoding"} ${nN} failed`, eN), this.stage = NN, this.source = nN, this.name = "ShellImageError"
      }
    }
    async function HN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.L,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return dN(await FN(NN, nN), "string" === typeof NN ? NN : null, eN)
    }
    async function FN(NN, nN) {
      if ("string" !== typeof NN) return NN;
      try {
        return await nN(NN)
      } catch (eN) {
        throw new KN("fetch", NN, {
          cause: eN
        })
      }
    }
    let fN = null;

    function rN(NN) {
      fN = NN
    }
    async function dN(NN, nN, eN) {
      const tN = fN,
        ON = null === tN ? 0 : performance.now();
      let VN, uN = 0;
      try {
        const nN = new Blob([NN.slice()], {
            type: "image/png"
          }),
          ON = createImageBitmap(nN, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: eN
          });
        uN = null === tN ? 0 : performance.now(), VN = await ON
      } catch (HN) {
        throw new KN("decode", null !== nN && void 0 !== nN ? nN : `${NN.byteLength} bytes`, {
          cause: HN
        })
      }
      if (null !== tN) try {
        tN({
          url: nN,
          bytes: NN.byteLength,
          width: VN.width,
          height: VN.height,
          startMs: ON,
          returnedMs: uN,
          resolvedMs: performance.now()
        })
      } catch (FN) {
        console.warn("an image decode listener threw", FN)
      }
      return VN
    }
    let LN = null;
    const BN = new Map;
    let jN = 1;
    const TN = new Map,
      hN = new Map,
      RN = new Map;
    let XN = null;

    function YN(NN) {
      var nN;
      if (LN = NN, null !== NN) {
        null === (nN = NN.quN) || void 0 === nN || nN.call(NN, iN);
        for (const [nN, eN] of BN) gN(NN, nN, eN);
        BN.clear()
      }
    }

    function gN(NN, nN, eN) {
      TN.has(nN) && void 0 !== NN.nKN ? NN.nKN(nN, eN) : NN.AuN(nN, eN)
    }

    function JN(NN, nN) {
      LN ? gN(LN, NN, nN) : BN.set(NN, nN)
    }

    function iN(NN) {
      const nN = TN.get(NN);
      void 0 === nN || nN.decoding || (nN.decoding = !0, dN(nN.bytes, nN.url, nN.orientation).then((eN => {
        nN.decoding = !1, TN.get(NN) === nN ? (nN.failures = 0, JN(NN, eN)) : eN.close()
      }), (eN => {
        nN.decoding = !1, nN.failures++, 1 === nN.failures && console.warn(`shellImages: decoding image ${NN} again failed; trying again until it decodes`, eN), setTimeout((() => {
          iN(NN)
        }), Math.min(VN * 2 ** (nN.failures - 1), uN))
      })))
    }

    function wN(NN) {
      const nN = jN++;
      return JN(nN, NN), nN
    }
    async function ZN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tN.L,
        ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (VN && "string" === typeof nN && function() {
          if (null === XN) {
            if ("undefined" === typeof window) return !1;
            let NN = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === NN) try {
              NN = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            XN = "off" !== NN
          }
          return XN
        }()) {
        const tN = function(NN, nN, eN, tN) {
          const ON = `${eN} ${NN}`,
            VN = hN.get(ON);
          if (void 0 === VN) {
            const VN = {
              key: ON,
              holders: new Set([tN]),
              loaded: bN(NN, nN, eN, !0)
            };
            return hN.set(ON, VN), VN.loaded.then((NN => {
              RN.set(NN.id, VN)
            }), (() => {
              hN.get(ON) === VN && hN.delete(ON)
            })), VN.loaded
          }
          if (VN.holders.has(tN)) return null;
          return VN.holders.add(tN), VN.loaded.catch((() => bN(NN, nN, eN, !0)))
        }(nN, eN, ON, NN);
        if (null !== tN) return tN
      }
      return bN(nN, eN, ON, VN)
    }
    async function bN(NN, nN, eN, tN) {
      const VN = "string" === typeof NN ? NN : null,
        uN = await FN(NN, nN),
        KN = await dN(uN, VN, eN),
        {
          width: HN,
          height: fN
        } = KN,
        rN = jN++;
      return tN && HN * fN * 4 >= ON && TN.set(rN, {
        bytes: uN.slice(),
        url: VN,
        orientation: eN,
        decoding: !1,
        failures: 0
      }), JN(rN, KN), {
        id: rN,
        width: HN,
        height: fN
      }
    }

    function GN(NN, nN) {
      const eN = RN.get(nN);
      void 0 !== eN && (!eN.holders.delete(NN) || eN.holders.size > 0) || cN(nN)
    }

    function sN(NN) {
      const nN = RN.get(NN);
      void 0 !== nN && nN.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${NN} is shared: releaseHeldImage releases it once its last holder does`) : cN(NN)
    }

    function cN(NN) {
      var nN;
      const eN = RN.get(NN);
      void 0 !== eN && (RN.delete(NN), hN.get(eN.key) === eN && hN.delete(eN.key)), TN.delete(NN);
      const tN = BN.get(NN);
      if (tN) return tN.close(), void BN.delete(NN);
      null === (nN = LN) || void 0 === nN || nN.eKN(NN)
    }
  },
  45424: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_models_bg.305483d82c834c869c2c.wasm"
  },
  45419: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_workers_bg.8d33157de0e83fef31cd.wasm"
  },
  42194: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42182: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42197: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42180: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42185: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  45415: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => tN
    });
    const tN = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new eN.U(eN(45419))
      }
    };
    const ON = {
      name: "bloxd_wasm_models",
      url: function() {
        return new eN.U(eN(45424))
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);