export const id = 268;
export const ids = [268];
export const modules = {
  44227: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      i: () => AF
    });
    var KF = IF(2639),
      sF = IF(759);

    function AF(FF, cF) {
      return null !== FF.gameSource && (0, KF.m)(cF, FF.gameSource)
    }

    function uF(FF, cF) {
      if (null === FF.gameSource || "" === FF.gameSource || null === cF) return !0;
      const IF = (0, sF.l)(cF) ? (0, sF.q)(cF) : null;
      return null !== IF && AF(FF, IF)
    }
  },
  44208: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    var KF = IF(730),
      sF = IF(44213),
      AF = IF(39157);
    async function uF(FF) {
      const cF = await (0, sF.k)({
        Helmet: IF(40943),
        Chestplate: IF(40951),
        Gauntlets: IF(40966),
        Leggings: IF(40958),
        Boots: IF(40963)
      } [KF.e[FF]]);
      try {
        return (0, AF.u)(cF)
      } finally {
        cF.close()
      }
    }
    const iF = new class {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF.q;
        this.decode = FF, this.register = cF, this.decoded = new Map
      }
      warm() {
        for (let FF = 0; FF < KF.e.length; FF++) this.part(FF).catch((cF => {
          console.warn(`The grayscale armour ${KF.e[FF]} image didn't decode ahead of use`, cF)
        }))
      }
      async load(FF, cF) {
        const {
          width: IF,
          height: AF,
          pixels: uF
        } = await this.part(FF), iF = new ImageData(function(FF, cF) {
          const IF = new Uint8ClampedArray(FF.length);
          for (let KF = 0; KF < FF.length; KF += 4) IF[KF] = Math.round(FF[KF] * cF[0] / 255), IF[KF + 1] = Math.round(FF[KF + 1] * cF[1] / 255), IF[KF + 2] = Math.round(FF[KF + 2] * cF[2] / 255), IF[KF + 3] = FF[KF + 3];
          return IF
        }(uF, function(FF) {
          return [FF >>> 16 & 255, FF >>> 8 & 255, 255 & FF]
        }(cF)), IF, AF);
        let bF;
        try {
          bF = await createImageBitmap(iF, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (oF) {
          throw new sF.d("decode", `grayscale armour ${KF.e[FF]}`, {
            cause: oF
          })
        }
        return {
          id: this.register(bF),
          width: IF,
          height: AF
        }
      }
      part(FF) {
        const cF = this.decoded.get(FF);
        if (void 0 !== cF) return cF;
        const IF = this.decode(FF).catch((cF => {
          throw this.decoded.delete(FF), cF instanceof sF.d ? cF : new sF.d("decode", `grayscale armour ${KF.e[FF]}`, {
            cause: cF
          })
        }));
        return this.decoded.set(FF, IF), IF
      }
    }
  },
  44206: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      f: () => BF,
      i: () => rF,
      k: () => GF,
      n: () => zF
    });
    var KF = IF(39142),
      sF = IF(44208),
      AF = IF(44213);
    const uF = 396,
      iF = 1,
      bF = 2,
      oF = 3,
      rF = {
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
      GF = {
        File: 0,
        Item: 1
      },
      kF = 0,
      QF = 1,
      YF = 2;

    function zF(FF) {
      const cF = (0, KF.o)();
      cF.catch((() => {}));
      let sF = null;
      return {
        glbUrl: FF,
        lifeformAtlasUrl: async FF => (await cF).lifeformAtlasUrl(FF),
        armourAtlasUrl: async () => (await IF.e(259).then((() => IF(36690)))).armourAtlasUrl,
        capeUrl: async FF => (await cF).capeUrl(FF),
        attachmentImageUrl: async FF => (await cF).attachmentImageUrl(FF),
        blockImageUrl: async FF => (await cF).blockImageUrl(FF),
        groupAtlasUrl: async FF => (await cF).groupAtlasUrl(FF),
        particleTextureUrl: async FF => (await cF).particleTextureUrl(FF),
        particleItemUrl: async FF => (sF ??= IF.e(49).then((() => IF(57490))).catch((FF => {
          throw sF = null, FF
        })), (await sF).particleItemUrl(FF))
      }
    }
    class BF {
      constructor(FF, cF) {
        var IF, uF, iF, bF;
        let oF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = FF, this.onFailure = cF, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.lY = !1, this.load = null !== (IF = oF.load) && void 0 !== IF ? IF : (FF, cF, IF) => (0, AF.o)(this, FF, oF.fetchImage, cF, IF), this.release = null !== (uF = oF.release) && void 0 !== uF ? uF : FF => {
          (0, AF.t)(this, FF)
        }, this.fetchFile = null !== (iF = oF.fetchFile) && void 0 !== iF ? iF : FF => (0, KF.l)(FF), this.greyscaleArmour = null !== (bF = oF.greyscaleArmour) && void 0 !== bF ? bF : sF.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(FF, cF) {
        this.glbWrittenImages.set(FF, fF(cF))
      }
      glbTaken(FF, cF) {
        const IF = this.glbWrittenImages.get(FF);
        this.glbWrittenImages.delete(FF), cF && this.setGlbImages(FF, void 0 !== IF && IF.length > 0 ? IF : void 0)
      }
      setGlbImages(FF, cF) {
        var IF;
        this.glbTakenCount.set(FF, (null !== (IF = this.glbTakenCount.get(FF)) && void 0 !== IF ? IF : 0) + 1), void 0 === cF ? this.glbImages.delete(FF) : this.glbImages.set(FF, cF);
        const KF = [];
        for (const {
            key: sF
          }
          of this.loading.values()) sF.kind === rF.Glb && sF.word === FF && KF.push(sF);
        for (let sF = this.ready.length - 1; sF >= 0; sF--) {
          const {
            key: cF,
            id: IF
          } = this.ready[sF];
          cF.kind === rF.Glb && cF.word === FF && (this.ready.splice(sF, 1), null !== IF && (this.answered.delete(IF), this.release(IF)), KF.push(cF))
        }
        this.loadAgain(KF)
      }
      onEvent(FF) {
        if (this.lY) return;
        const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
        for (let IF = 0; IF + 8 <= FF.byteLength; IF += 8) {
          const FF = cF.getUint8(IF),
            KF = cF.getUint32(IF + 4, !0);
          if (FF === oF) {
            this.answered.delete(KF), this.release(KF);
            continue
          }
          const sF = {
            kind: cF.getUint8(IF + 1),
            index: cF.getUint8(IF + 2),
            word: KF
          };
          FF === iF ? this.want(sF) : FF === bF && this.loading.delete(JF(sF))
        }
      }
      reload(FF, cF) {
        const IF = IF => FF.includes(IF.kind) && (void 0 === cF || cF(IF)),
          KF = new Map;
        for (const sF of this.answered.values()) IF(sF) && KF.set(JF(sF), sF);
        for (const [sF, {
            key: AF
          }] of this.loading) IF(AF) && KF.set(sF, AF);
        this.loadAgain(KF.values())
      }
      loadAgain(FF) {
        for (const cF of FF) this.loading.delete(JF(cF)), this.want(cF)
      }
      drain(FF) {
        if (null !== FF)
          for (; this.ready.length > 0;) {
            if (!FF(uF, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.lY = !0, this.loading.clear(), this.ready.length = 0;
        for (const FF of this.answered.keys()) this.release(FF);
        this.answered.clear()
      }
      want(FF) {
        const cF = JF(FF);
        if (this.loading.has(cF)) return;
        const IF = {
          key: FF
        };
        this.loading.set(cF, IF), this.loadKey(FF).then((KF => {
          this.lY || this.loading.get(cF) !== IF ? this.release(KF.id) : (this.loading.delete(cF), this.answered.set(KF.id, FF), this.ready.push({
            record: VF(FF, kF, KF),
            key: FF,
            id: KF.id
          }))
        }), (KF => {
          if (this.lY || this.loading.get(cF) !== IF) return;
          this.loading.delete(cF), this.onFailure({
            key: FF,
            error: KF
          });
          const sF = KF instanceof AF.d && "decode" === KF.stage ? QF : YF;
          this.ready.push({
            record: VF(FF, sF, null),
            key: FF,
            id: null
          })
        }))
      }
      async loadKey(FF) {
        switch (FF.kind) {
          case rF.Glb:
            return this.load(await this.glbImage(FF), "none");
          case rF.LifeformAtlas:
            return this.load(SF(await this.sources.lifeformAtlasUrl(FF.word), FF), "none", !0);
          case rF.ArmourAtlas:
            return this.load(SF(await this.sources.armourAtlasUrl(), FF), "none");
          case rF.Cape:
            return this.load(SF(await this.sources.capeUrl(FF.word), FF), "none");
          case rF.AttachmentImage:
            return this.load(SF(await this.sources.attachmentImageUrl(FF.word), FF), "none");
          case rF.GroupAtlas:
            return this.load(SF(await this.sources.groupAtlasUrl(FF.word), FF), "none");
          case rF.BlockImage:
            return this.load(SF(await this.sources.blockImageUrl(FF.word), FF), "none");
          case rF.Particle: {
            const cF = await (FF.index === GF.Item ? this.sources.particleItemUrl(FF.word) : this.sources.particleTextureUrl(FF.word));
            return this.load(SF(cF, FF), "flipY")
          }
          case rF.GreyscaleArmour:
            return this.greyscaleArmour.load(FF.index, FF.word);
          default:
            throw new AF.d("fetch", `image kind ${FF.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(FF) {
        var cF;
        let IF = this.glbImages.get(FF.word);
        if (void 0 === IF) {
          const cF = this.glbTakenCount.get(FF.word),
            KF = SF(await this.sources.glbUrl(FF.word), FF);
          try {
            IF = fF(await this.fetchFile(KF))
          } catch (sF) {
            throw new AF.d("fetch", KF, {
              cause: sF
            })
          }
          this.glbTakenCount.get(FF.word) === cF && this.glbImages.set(FF.word, IF)
        }
        const KF = null === (cF = IF) || void 0 === cF ? void 0 : cF[FF.index];
        if (!KF) throw new AF.d("decode", `image ${FF.index} of file ${2147483647&FF.word}`, {
          cause: null
        });
        return KF
      }
    }

    function JF(FF) {
      let {
        kind: cF,
        index: IF,
        word: KF
      } = FF;
      return `${cF}:${IF}:${KF}`
    }

    function SF(FF, cF) {
      if (null === FF) throw new AF.d("fetch", `no URL for image ${JF(cF)}`, {
        cause: null
      });
      return FF
    }

    function VF(FF, cF, IF) {
      var KF, sF, AF;
      const uF = new Uint8Array(16),
        iF = new DataView(uF.buffer);
      return iF.setUint8(0, FF.kind), iF.setUint8(1, FF.index), iF.setUint8(2, cF), iF.setUint32(4, FF.word, !0), iF.setUint32(8, null !== (KF = null === IF || void 0 === IF ? void 0 : IF.id) && void 0 !== KF ? KF : 0, !0), iF.setUint16(12, Math.min(null !== (sF = null === IF || void 0 === IF ? void 0 : IF.width) && void 0 !== sF ? sF : 0, 65535), !0), iF.setUint16(14, Math.min(null !== (AF = null === IF || void 0 === IF ? void 0 : IF.height) && void 0 !== AF ? AF : 0, 65535), !0), uF
    }
    const tF = 1179937895,
      RF = 1313821514,
      pF = 5130562;

    function fF(FF) {
      var cF;
      const IF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      if (FF.byteLength < 20 || IF.getUint32(0, !0) !== tF || IF.getUint32(16, !0) !== RF) return [];
      let KF, sF = 20 + IF.getUint32(12, !0);
      try {
        KF = JSON.parse((new TextDecoder).decode(FF.subarray(20, sF)))
      } catch {
        return []
      }
      for (; sF + 8 <= FF.byteLength && IF.getUint32(sF + 4, !0) !== pF;) sF += 8 + IF.getUint32(sF, !0);
      const AF = null !== (cF = KF.images) && void 0 !== cF ? cF : [];
      if (0 === AF.length || sF + 8 > FF.byteLength) return AF.map((() => null));
      const uF = FF.subarray(sF + 8, Math.min(FF.byteLength, sF + 8 + IF.getUint32(sF, !0)));
      return AF.map((FF => {
        var cF, IF, sF;
        const AF = void 0 === FF.bufferView || null === (cF = KF.bufferViews) || void 0 === cF ? void 0 : cF[FF.bufferView];
        if (!AF || 0 !== (null !== (IF = AF.buffer) && void 0 !== IF ? IF : 0) || void 0 === AF.byteLength) return null;
        const iF = null !== (sF = AF.byteOffset) && void 0 !== sF ? sF : 0,
          bF = iF + AF.byteLength;
        return bF <= uF.byteLength ? uF.slice(iF, bF) : null
      }))
    }
  },
  44217: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => rF,
      e: () => AF,
      g: () => GF,
      j: () => uF
    });
    var KF = IF(44206),
      sF = IF(39142);
    const AF = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(FF) {
        this.change((() => {
          this.page = FF
        }))
      }
      setSessionFiles(FF) {
        const cF = void 0 !== this.session && void 0 === FF;
        if (this.change((() => {
            this.session = FF
          })), cF)
          for (const IF of [...this.pageListeners]) IF()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(FF) {
        return this.pageListeners.add(FF), () => {
          this.pageListeners.delete(FF)
        }
      }
      setFollower(FF) {
        this.follower = FF, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const FF of [...this.wantedListeners]) FF();
        this.startFollower()
      }
      onWanted(FF) {
        return this.wantedListeners.add(FF), () => {
          this.wantedListeners.delete(FF)
        }
      }
      onChange(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      startFollower() {
        const FF = this.follower;
        this.isWanted && null !== FF && (this.follower = null, FF((() => {
          this.follower = FF
        })))
      }
      change(FF) {
        const cF = this.current;
        if (FF(), this.current !== cF)
          for (const IF of this.listeners) IF()
      }
    };

    function uF(FF, cF) {
      return {
        ...FF,
        armourAtlasUrl: () => {
          var IF, KF;
          return null !== (IF = null === (KF = cF()) || void 0 === KF ? void 0 : KF.armourAtlasUrl()) && void 0 !== IF ? IF : FF.armourAtlasUrl()
        },
        lifeformAtlasUrl: IF => bF(cF(), (FF => FF.LIFEFORM_ATLAS_PATHS[IF]), (() => FF.lifeformAtlasUrl(IF))),
        groupAtlasUrl: IF => bF(cF(), (FF => FF.GROUP_ATLAS_PATHS[IF]), (() => FF.groupAtlasUrl(IF))),
        particleItemUrl: KF => oF(cF(), (async () => {
          const FF = await IF.e(49).then((() => IF(57490))).catch((() => null));
          return (null === FF || void 0 === FF ? void 0 : FF.particleItemSprite(KF)) || null
        }), (() => FF.particleItemUrl(KF))),
        blockImageUrl: IF => oF(cF(), (async () => {
          var FF, cF;
          return null !== (FF = null === (cF = await iF()) || void 0 === cF ? void 0 : cF.blockImageName(IF)) && void 0 !== FF ? FF : null
        }), (() => FF.blockImageUrl(IF)))
      }
    }

    function iF() {
      return (0, sF.o)().catch((() => null))
    }

    function bF(FF, cF, IF) {
      return oF(FF, (async () => {
        var FF;
        const IF = await iF(),
          KF = null === IF ? null : cF(IF),
          sF = null !== (FF = null === KF || void 0 === KF ? void 0 : KF.slice(KF.lastIndexOf("/") + 1)) && void 0 !== FF ? FF : null;
        return "Player_Atlas" === sF ? null : sF
      }), IF)
    }
    async function oF(FF, cF, IF) {
      if (null !== FF) {
        const IF = await cF(),
          KF = null === IF ? null : FF.textureUrl(IF);
        if (null !== KF) return KF
      }
      return IF()
    }
    const rF = 0;

    function GF(FF) {
      const cF = [KF.i.ArmourAtlas, KF.i.LifeformAtlas, KF.i.GroupAtlas, KF.i.BlockImage, KF.i.Particle];
      FF.reload(cF, (FF => {
        switch (FF.kind) {
          case KF.i.Particle:
            return FF.index === KF.k.Item;
          case KF.i.LifeformAtlas:
            return FF.word !== rF;
          default:
            return !0
        }
      }))
    }
  },
  44155: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF,
      i: () => iF,
      l: () => sF,
      m: () => AF
    });
    const KF = 1e3;

    function sF() {
      bF((() => {
        window.location.reload()
      }))
    }

    function AF() {
      return new Promise((() => {}))
    }

    function uF(FF) {
      bF((() => {
        window.location.replace(FF(window.location.href))
      }))
    }

    function iF(FF) {
      Promise.resolve().then((() => IF(128))).then((cF => {
        let {
          currentUrl: IF
        } = cF;
        uF((() => IF.mergeSearchParamsInto(FF)))
      }), (() => {
        uF((() => FF))
      }))
    }

    function bF(FF) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => IF(2029))).then((cF => {
        let {
          prepareForUnloadWithoutConfirmation: IF
        } = cF;
        try {
          IF()
        } catch (KF) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", KF), window.onbeforeunload = null
        }
        FF()
      }), (() => {
        window.onbeforeunload = null, FF()
      })) : FF()
    }
  },
  44129: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      d: () => oF
    });
    var KF = IF(38770),
      sF = IF(44120),
      AF = IF(5685),
      uF = IF(980),
      iF = IF(38993);
    async function bF(FF, cF) {
      return await Promise.all([(0, AF.f)(void 0, !0), (0, uF.n)()]), (0, KF.q)(FF, sF.f, {
        ...cF,
        memoryMaximumBytes: (0, iF.k)()
      })
    }
    async function oF() {
      return await (0, AF.f)(void 0, !0), (0, KF.u)((0, iF.k)())
    }
  },
  38795: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => BF,
      f: () => rF,
      j: () => QF,
      n: () => GF,
      r: () => JF,
      v: () => YF,
      y: () => zF,
      z: () => kF
    });
    const KF = 30,
      sF = 4;
    let AF = 0,
      uF = !1,
      iF = !1,
      bF = Number.NEGATIVE_INFINITY,
      oF = [];

    function rF() {
      0 === AF && (uF = !1, iF = !1), AF++;
      let FF = !1;
      return () => {
        FF || (FF = !0, AF--)
      }
    }

    function GF(FF) {
      FF && (iF = !0)
    }

    function kF() {
      return iF
    }

    function QF(FF) {
      uF = FF
    }

    function YF() {
      return AF > 0
    }

    function zF(FF) {
      return !(AF > 0 && (uF || FF - bF < 1e3 / KF - sF)) && (bF = FF, !0)
    }

    function BF(FF) {
      return oF.push(FF), () => {
        oF = oF.filter((cF => cF !== FF))
      }
    }

    function JF() {
      if (0 === oF.length) return;
      const FF = oF;
      oF = [];
      for (const IF of FF) try {
        IF()
      } catch (cF) {
        console.warn("[bloxd-previews] an after-draw callback threw", cF)
      }
    }
  },
  44161: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => pF,
      c: () => kF,
      g: () => VF,
      k: () => RF,
      o: () => tF,
      s: () => fF
    });
    var KF = IF(850),
      sF = IF(26),
      AF = IF(34),
      uF = IF(4569),
      iF = IF(1509),
      bF = IF(36356),
      oF = IF(954),
      rF = IF(120),
      GF = IF(848);

    function kF() {
      var FF;
      const cF = (0, uF.Q)(),
        IF = function(FF, cF) {
          return {
            sampleCount: FF.antiAliasing ? 4 : 1,
            n: (0, uF.F)(FF.pixelScale, cF),
            pixelated: (0, uF.B)(FF.pixelSmoothing)
          }
        }(sF.c.get("clientEscMenuOptions"), cF);
      return IF.sampleCount > 1 && (0, bF.e)() && (IF.sampleCount = 1), IF.n = null !== (FF = (0, bF.s)()) && void 0 !== FF ? FF : IF.n, KF.i.includes((0, rF.getSoftwareRenderer)()) && (IF.sampleCount = 1, IF.n = Math.max(IF.n, (0, uF.F)(GF.w.pixelScale, cF))), IF
    }
    let QF = null,
      YF = null;
    const zF = new Set;
    let BF = null;

    function JF() {
      for (const FF of zF) FF()
    }

    function SF() {
      if (null === QF) {
        const FF = document.createElement("div");
        FF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", FF.setAttribute("aria-hidden", "true"), document.body.append(FF), YF = FF, QF = new uF.d(FF, JF)
      }
      return QF
    }

    function VF(FF) {
      const cF = (0, uF.o)(),
        [IF, KF] = SF().size(cF);
      return (0, uF.j)(IF, KF, cF, FF.n)
    }

    function tF(FF) {
      var cF, IF, KF, sF;
      const AF = (0, uF.o)(),
        [bF, oF] = SF().size(AF);
      if (bF <= 0 || oF <= 0) return null;
      const rF = (0, uF.j)(bF, oF, AF, kF().n);
      return (0, uF.f)(FF, rF), FF.style.left = `${null!==(cF=null===(IF=BF)||void 0===IF?void 0:IF.rect.left)&&void 0!==cF?cF:0}px`, FF.style.top = `${null!==(KF=null===(sF=BF)||void 0===sF?void 0:sF.rect.top)&&void 0!==KF?KF:0}px`, (0, iF.bb)(FF.style, BF), rF
    }

    function RF(FF) {
      BF = FF, SF(), (0, iF.V)(YF.style, FF, ""), JF()
    }

    function pF(FF, cF) {
      FF.style.imageRendering = (0, uF.S)(cF.pixelated)
    }

    function fF(FF, cF) {
      const IF = (0, AF.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          pF(FF, kF()), cF()
        })),
        KF = (0, bF.A)(cF),
        sF = (0, oF.n)(cF);
      return SF(), zF.add(cF), () => {
        IF(), KF(), sF(), zF.delete(cF)
      }
    }
  },
  44219: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(44227),
      sF = IF(44217);
    const AF = new class {
      constructor(FF) {
        this.pack = FF, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, FF.onWanted((() => {
          this.release()
        }))
      }
      setGame(FF) {
        if (void 0 === FF && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const cF = this.inGame();
        if (this.game = FF, this.update(), this.inGame() !== cF)
          for (const IF of this.gameListeners) IF()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(FF) {
        return this.gameListeners.add(FF), () => {
          this.gameListeners.delete(FF)
        }
      }
      unwantedLeave(FF) {
        FF && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(FF) {
        null !== FF && FF === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const FF = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, FF && this.setGame(void 0)
      }
      setSettled(FF) {
        this.settle = FF, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, KF.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(sF.e)
  },
  44213: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      h: () => SF,
      k: () => bF,
      o: () => fF,
      q: () => pF,
      t: () => eF,
      w: () => DF
    });
    var KF = IF(2729);
    const sF = 8388608,
      AF = 1e3,
      uF = 3e4;
    class iF extends Error {
      constructor(FF, cF, IF) {
        super(`${"fetch"===FF?"fetching":"decoding"} ${cF} failed`, IF), this.stage = FF, this.source = cF, this.name = "ShellImageError"
      }
    }
    async function bF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.G,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return rF(await oF(FF, cF), "string" === typeof FF ? FF : null, IF)
    }
    async function oF(FF, cF) {
      if ("string" !== typeof FF) return FF;
      try {
        return await cF(FF)
      } catch (IF) {
        throw new iF("fetch", FF, {
          cause: IF
        })
      }
    }
    async function rF(FF, cF, IF) {
      try {
        const cF = new Blob([FF.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(cF, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: IF
        })
      } catch (KF) {
        throw new iF("decode", null !== cF && void 0 !== cF ? cF : `${FF.byteLength} bytes`, {
          cause: KF
        })
      }
    }
    let GF = null;
    const kF = new Map;
    let QF = 1;
    const YF = new Map,
      zF = new Map,
      BF = new Map;
    let JF = null;

    function SF(FF) {
      var cF;
      if (GF = FF, null !== FF) {
        null === (cF = FF.DuF) || void 0 === cF || cF.call(FF, RF);
        for (const [cF, IF] of kF) VF(FF, cF, IF);
        kF.clear()
      }
    }

    function VF(FF, cF, IF) {
      YF.has(cF) && void 0 !== FF.xuF ? FF.xuF(cF, IF) : FF.LuF(cF, IF)
    }

    function tF(FF, cF) {
      GF ? VF(GF, FF, cF) : kF.set(FF, cF)
    }

    function RF(FF) {
      const cF = YF.get(FF);
      void 0 === cF || cF.decoding || (cF.decoding = !0, rF(cF.bytes, cF.url, cF.orientation).then((IF => {
        cF.decoding = !1, YF.get(FF) === cF ? (cF.failures = 0, tF(FF, IF)) : IF.close()
      }), (IF => {
        cF.decoding = !1, cF.failures++, 1 === cF.failures && console.warn(`shellImages: decoding image ${FF} again failed; trying again until it decodes`, IF), setTimeout((() => {
          RF(FF)
        }), Math.min(AF * 2 ** (cF.failures - 1), uF))
      })))
    }

    function pF(FF) {
      const cF = QF++;
      return tF(cF, FF), cF
    }
    async function fF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF.G,
        sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (AF && "string" === typeof cF && function() {
          if (null === JF) {
            let cF = null;
            try {
              var FF;
              cF = null !== (FF = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== FF ? FF : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            JF = "on" === cF
          }
          return JF
        }()) {
        const KF = function(FF, cF, IF, KF) {
          const sF = `${IF} ${FF}`,
            AF = zF.get(sF);
          if (void 0 === AF) {
            const AF = {
              key: sF,
              holders: new Set([KF]),
              loaded: MF(FF, cF, IF, !0)
            };
            return zF.set(sF, AF), AF.loaded.then((FF => {
              BF.set(FF.id, AF)
            }), (() => {
              zF.get(sF) === AF && zF.delete(sF)
            })), AF.loaded
          }
          if (AF.holders.has(KF)) return null;
          return AF.holders.add(KF), AF.loaded.catch((() => MF(FF, cF, IF, !0)))
        }(cF, IF, sF, FF);
        if (null !== KF) return KF
      }
      return MF(cF, IF, sF, AF)
    }
    async function MF(FF, cF, IF, KF) {
      const AF = "string" === typeof FF ? FF : null,
        uF = await oF(FF, cF),
        iF = await rF(uF, AF, IF),
        {
          width: bF,
          height: GF
        } = iF,
        kF = QF++;
      return KF && bF * GF * 4 >= sF && YF.set(kF, {
        bytes: uF.slice(),
        url: AF,
        orientation: IF,
        decoding: !1,
        failures: 0
      }), tF(kF, iF), {
        id: kF,
        width: bF,
        height: GF
      }
    }

    function eF(FF, cF) {
      const IF = BF.get(cF);
      void 0 !== IF && (!IF.holders.delete(FF) || IF.holders.size > 0) || LF(cF)
    }

    function DF(FF) {
      const cF = BF.get(FF);
      void 0 !== cF && cF.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${FF} is shared: releaseHeldImage releases it once its last holder does`) : LF(FF)
    }

    function LF(FF) {
      var cF;
      const IF = BF.get(FF);
      void 0 !== IF && (BF.delete(FF), zF.get(IF.key) === IF && zF.delete(IF.key)), YF.delete(FF);
      const KF = kF.get(FF);
      if (KF) return KF.close(), void kF.delete(FF);
      null === (cF = GF) || void 0 === cF || cF.auF(FF)
    }
  },
  44125: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_models_bg.08f5788639a4b0c63f70.wasm"
  },
  44122: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_workers_bg.b42ab0567cc0d14cf296.wasm"
  },
  40963: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  40951: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  40966: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  40943: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  40958: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44120: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => KF
    });
    const KF = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new IF.U(IF(44122))
      }
    };
    const sF = {
      name: "bloxd_wasm_models",
      url: function() {
        return new IF.U(IF(44125))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);