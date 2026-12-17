export const id = 352;
export const ids = [352];
export const modules = {
  44085: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      h: () => HO
    });
    var TO = MO(2988),
      SO = MO(685);

    function HO(OO, DO) {
      return null !== OO.gameSource && (0, TO.m)(DO, OO.gameSource)
    }

    function IO(OO, DO) {
      if (null === OO.gameSource || "" === OO.gameSource || null === DO) return !0;
      const MO = (0, SO.m)(DO) ? (0, SO.w)(DO) : null;
      return null !== MO && HO(OO, MO)
    }
  },
  44037: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(664),
      SO = MO(44046),
      HO = MO(41601);
    async function IO(OO) {
      const DO = await (0, SO.e)({
        Helmet: MO(44050),
        Chestplate: MO(44056),
        Gauntlets: MO(44062),
        Leggings: MO(44070),
        Boots: MO(44073)
      } [TO.e[OO]]);
      try {
        return (0, HO.o)(DO)
      } finally {
        DO.close()
      }
    }
    const uO = new class {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO.k;
        this.decode = OO, this.register = DO, this.decoded = new Map
      }
      warm() {
        for (let OO = 0; OO < TO.e.length; OO++) this.part(OO).catch((DO => {
          console.warn(`The grayscale armour ${TO.e[OO]} image didn't decode ahead of use`, DO)
        }))
      }
      async load(OO, DO) {
        const {
          width: MO,
          height: HO,
          pixels: IO
        } = await this.part(OO), uO = new ImageData(function(OO, DO) {
          const MO = new Uint8ClampedArray(OO.length);
          for (let TO = 0; TO < OO.length; TO += 4) MO[TO] = Math.round(OO[TO] * DO[0] / 255), MO[TO + 1] = Math.round(OO[TO + 1] * DO[1] / 255), MO[TO + 2] = Math.round(OO[TO + 2] * DO[2] / 255), MO[TO + 3] = OO[TO + 3];
          return MO
        }(IO, function(OO) {
          return [OO >>> 16 & 255, OO >>> 8 & 255, 255 & OO]
        }(DO)), MO, HO);
        let kO;
        try {
          kO = await createImageBitmap(uO, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (aO) {
          throw new SO.c("decode", `grayscale armour ${TO.e[OO]}`, {
            cause: aO
          })
        }
        return {
          id: this.register(kO),
          width: MO,
          height: HO
        }
      }
      part(OO) {
        const DO = this.decoded.get(OO);
        if (void 0 !== DO) return DO;
        const MO = this.decode(OO).catch((DO => {
          throw this.decoded.delete(OO), DO instanceof SO.c ? DO : new SO.c("decode", `grayscale armour ${TO.e[OO]}`, {
            cause: DO
          })
        }));
        return this.decoded.set(OO, MO), MO
      }
    }
  },
  43964: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(972),
      SO = MO(964),
      HO = MO(5859);
    const IO = new class {
      constructor(OO) {
        this.deps = OO, this.enabled = void 0, this.restoredCount = 0
      }
      beforeFrame(OO, DO) {
        this.enabled ??= this.deps.on();
        const MO = this.enabled && this.restoredCount < 3 && this.deps.hidden(DO),
          {
            B5: TO
          } = OO;
        null === TO || void 0 === TO || TO(MO)
      }
      lost(OO) {
        var DO, MO;
        const TO = !0 === this.enabled && !0 === (null === OO || void 0 === OO || null === (DO = (MO = OO).E1) || void 0 === DO ? void 0 : DO.call(MO));
        return TO && this.restoredCount++, TO
      }
      get restored() {
        return this.restoredCount
      }
    }({
      on: HO.e,
      hidden: OO => "hidden" === (0, SO.o)((0, TO.k)(), OO)
    })
  },
  44031: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      f: () => XO,
      h: () => LO,
      j: () => gO,
      l: () => xO
    });
    var TO = MO(41589),
      SO = MO(41585),
      HO = MO(44037),
      IO = MO(44046);
    const uO = 396,
      kO = 1,
      aO = 2,
      QO = 3,
      LO = {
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
      gO = {
        File: 0,
        Item: 1
      },
      zO = 0,
      EO = 1,
      PO = 2;

    function xO(OO) {
      const DO = (0, TO.k)();
      DO.catch((() => {}));
      let SO = null;
      return {
        glbUrl: OO,
        lifeformAtlasUrl: async OO => (await DO).lifeformAtlasUrl(OO),
        armourAtlasUrl: async () => (await MO.e(10).then((() => MO(39242)))).armourAtlasUrl,
        capeUrl: async OO => (await DO).capeUrl(OO),
        attachmentImageUrl: async OO => (await DO).attachmentImageUrl(OO),
        blockImageUrl: async OO => (await DO).blockImageUrl(OO),
        groupAtlasUrl: async OO => (await DO).groupAtlasUrl(OO),
        particleTextureUrl: async OO => (await DO).particleTextureUrl(OO),
        particleItemUrl: async OO => (SO ??= MO.e(54).then((() => MO(56601))).catch((OO => {
          throw SO = null, OO
        })), (await SO).particleItemUrl(OO))
      }
    }
    class XO {
      constructor(OO, DO) {
        var MO, uO, kO, aO, QO;
        let LO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = OO, this.onFailure = DO, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Vg = !1;
        const gO = null !== (MO = LO.pace) && void 0 !== MO ? MO : SO.h,
          zO = null !== (uO = LO.load) && void 0 !== uO ? uO : (OO, DO, MO) => (0, IO.g)(this, OO, LO.fetchImage, DO, MO);
        this.load = (OO, DO, MO) => gO((() => zO(OO, DO, MO))), this.release = null !== (kO = LO.release) && void 0 !== kO ? kO : OO => {
          (0, IO.p)(this, OO)
        }, this.fetchFile = null !== (aO = LO.fetchFile) && void 0 !== aO ? aO : OO => (0, TO.f)(OO), this.greyscaleArmour = null !== (QO = LO.greyscaleArmour) && void 0 !== QO ? QO : HO.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(OO, DO) {
        this.glbWrittenImages.set(OO, sO(DO))
      }
      glbTaken(OO, DO) {
        const MO = this.glbWrittenImages.get(OO);
        this.glbWrittenImages.delete(OO), DO && this.setGlbImages(OO, void 0 !== MO && MO.length > 0 ? MO : void 0)
      }
      setGlbImages(OO, DO) {
        var MO;
        this.glbTakenCount.set(OO, (null !== (MO = this.glbTakenCount.get(OO)) && void 0 !== MO ? MO : 0) + 1), void 0 === DO ? this.glbImages.delete(OO) : this.glbImages.set(OO, DO);
        const TO = [];
        for (const {
            key: SO
          }
          of this.loading.values()) SO.kind === LO.Glb && SO.word === OO && TO.push(SO);
        for (let SO = this.ready.length - 1; SO >= 0; SO--) {
          const {
            key: DO,
            id: MO
          } = this.ready[SO];
          DO.kind === LO.Glb && DO.word === OO && (this.ready.splice(SO, 1), null !== MO && (this.answered.delete(MO), this.release(MO)), TO.push(DO))
        }
        this.loadAgain(TO)
      }
      onEvent(OO) {
        if (this.Vg) return;
        const DO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
        for (let MO = 0; MO + 8 <= OO.byteLength; MO += 8) {
          const OO = DO.getUint8(MO),
            TO = DO.getUint32(MO + 4, !0);
          if (OO === QO) {
            this.answered.delete(TO), this.release(TO);
            continue
          }
          const SO = {
            kind: DO.getUint8(MO + 1),
            index: DO.getUint8(MO + 2),
            word: TO
          };
          OO === kO ? this.want(SO) : OO === aO && this.loading.delete(pO(SO))
        }
      }
      reload(OO, DO) {
        const MO = MO => OO.includes(MO.kind) && (void 0 === DO || DO(MO)),
          TO = new Map;
        for (const SO of this.answered.values()) MO(SO) && TO.set(pO(SO), SO);
        for (const [SO, {
            key: HO
          }] of this.loading) MO(HO) && TO.set(SO, HO);
        this.loadAgain(TO.values())
      }
      loadAgain(OO) {
        for (const DO of OO) this.loading.delete(pO(DO)), this.want(DO)
      }
      drain(OO) {
        if (null !== OO)
          for (; this.ready.length > 0;) {
            if (!OO(uO, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Vg = !0, this.loading.clear(), this.ready.length = 0;
        for (const OO of this.answered.keys()) this.release(OO);
        this.answered.clear()
      }
      want(OO) {
        const DO = pO(OO);
        if (this.loading.has(DO)) return;
        const MO = {
          key: OO
        };
        this.loading.set(DO, MO), this.loadKey(OO).then((TO => {
          this.Vg || this.loading.get(DO) !== MO ? this.release(TO.id) : (this.loading.delete(DO), this.answered.set(TO.id, OO), this.ready.push({
            record: CO(OO, zO, TO),
            key: OO,
            id: TO.id
          }))
        }), (TO => {
          if (this.Vg || this.loading.get(DO) !== MO) return;
          this.loading.delete(DO), this.onFailure({
            key: OO,
            error: TO
          });
          const SO = TO instanceof IO.c && "decode" === TO.stage ? EO : PO;
          this.ready.push({
            record: CO(OO, SO, null),
            key: OO,
            id: null
          })
        }))
      }
      async loadKey(OO) {
        switch (OO.kind) {
          case LO.Glb:
            return this.load(await this.glbImage(OO), "none");
          case LO.LifeformAtlas:
            return this.load(wO(await this.sources.lifeformAtlasUrl(OO.word), OO), "none", !0);
          case LO.ArmourAtlas:
            return this.load(wO(await this.sources.armourAtlasUrl(), OO), "none");
          case LO.Cape:
            return this.load(wO(await this.sources.capeUrl(OO.word), OO), "none");
          case LO.AttachmentImage:
            return this.load(wO(await this.sources.attachmentImageUrl(OO.word), OO), "none");
          case LO.GroupAtlas:
            return this.load(wO(await this.sources.groupAtlasUrl(OO.word), OO), "none");
          case LO.BlockImage:
            return this.load(wO(await this.sources.blockImageUrl(OO.word), OO), "none");
          case LO.Particle: {
            const DO = await (OO.index === gO.Item ? this.sources.particleItemUrl(OO.word) : this.sources.particleTextureUrl(OO.word));
            return this.load(wO(DO, OO), "flipY")
          }
          case LO.GreyscaleArmour:
            return this.greyscaleArmour.load(OO.index, OO.word);
          default:
            throw new IO.c("fetch", `image kind ${OO.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(OO) {
        var DO;
        let MO = this.glbImages.get(OO.word);
        if (void 0 === MO) {
          const DO = this.glbTakenCount.get(OO.word),
            TO = wO(await this.sources.glbUrl(OO.word), OO);
          try {
            MO = sO(await this.fetchFile(TO))
          } catch (SO) {
            throw new IO.c("fetch", TO, {
              cause: SO
            })
          }
          this.glbTakenCount.get(OO.word) === DO && this.glbImages.set(OO.word, MO)
        }
        const TO = null === (DO = MO) || void 0 === DO ? void 0 : DO[OO.index];
        if (!TO) throw new IO.c("decode", `image ${OO.index} of file ${2147483647&OO.word}`, {
          cause: null
        });
        return TO
      }
    }

    function pO(OO) {
      let {
        kind: DO,
        index: MO,
        word: TO
      } = OO;
      return `${DO}:${MO}:${TO}`
    }

    function wO(OO, DO) {
      if (null === OO) throw new IO.c("fetch", `no URL for image ${pO(DO)}`, {
        cause: null
      });
      return OO
    }

    function CO(OO, DO, MO) {
      var TO, SO, HO;
      const IO = new Uint8Array(16),
        uO = new DataView(IO.buffer);
      return uO.setUint8(0, OO.kind), uO.setUint8(1, OO.index), uO.setUint8(2, DO), uO.setUint32(4, OO.word, !0), uO.setUint32(8, null !== (TO = null === MO || void 0 === MO ? void 0 : MO.id) && void 0 !== TO ? TO : 0, !0), uO.setUint16(12, Math.min(null !== (SO = null === MO || void 0 === MO ? void 0 : MO.width) && void 0 !== SO ? SO : 0, 65535), !0), uO.setUint16(14, Math.min(null !== (HO = null === MO || void 0 === MO ? void 0 : MO.height) && void 0 !== HO ? HO : 0, 65535), !0), IO
    }
    const ZO = 1179937895,
      KO = 1313821514,
      UO = 5130562;

    function sO(OO) {
      var DO;
      const MO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength);
      if (OO.byteLength < 20 || MO.getUint32(0, !0) !== ZO || MO.getUint32(16, !0) !== KO) return [];
      let TO, SO = 20 + MO.getUint32(12, !0);
      try {
        TO = JSON.parse((new TextDecoder).decode(OO.subarray(20, SO)))
      } catch {
        return []
      }
      for (; SO + 8 <= OO.byteLength && MO.getUint32(SO + 4, !0) !== UO;) SO += 8 + MO.getUint32(SO, !0);
      const HO = null !== (DO = TO.images) && void 0 !== DO ? DO : [];
      if (0 === HO.length || SO + 8 > OO.byteLength) return HO.map((() => null));
      const IO = OO.subarray(SO + 8, Math.min(OO.byteLength, SO + 8 + MO.getUint32(SO, !0)));
      return HO.map((OO => {
        var DO, MO, SO;
        const HO = void 0 === OO.bufferView || null === (DO = TO.bufferViews) || void 0 === DO ? void 0 : DO[OO.bufferView];
        if (!HO || 0 !== (null !== (MO = HO.buffer) && void 0 !== MO ? MO : 0) || void 0 === HO.byteLength) return null;
        const uO = null !== (SO = HO.byteOffset) && void 0 !== SO ? SO : 0,
          kO = uO + HO.byteLength;
        return kO <= IO.byteLength ? IO.slice(uO, kO) : null
      }))
    }
  },
  44079: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      g: () => HO,
      h: () => LO,
      j: () => IO
    });
    var TO = MO(44031),
      SO = MO(41589);
    const HO = new class {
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
        const DO = void 0 !== this.session && void 0 === OO;
        if (this.change((() => {
            this.session = OO
          })), DO)
          for (const MO of [...this.pageListeners]) MO()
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
        const DO = this.current;
        if (OO(), this.current !== DO)
          for (const MO of this.listeners) MO()
      }
    };

    function IO(OO, DO) {
      return {
        ...OO,
        armourAtlasUrl: () => {
          var MO, TO;
          return null !== (MO = null === (TO = DO()) || void 0 === TO ? void 0 : TO.armourAtlasUrl()) && void 0 !== MO ? MO : OO.armourAtlasUrl()
        },
        lifeformAtlasUrl: MO => kO(DO(), (OO => OO.LIFEFORM_ATLAS_PATHS[MO]), (() => OO.lifeformAtlasUrl(MO))),
        groupAtlasUrl: MO => kO(DO(), (OO => OO.GROUP_ATLAS_PATHS[MO]), (() => OO.groupAtlasUrl(MO))),
        particleItemUrl: TO => aO(DO(), (async () => {
          const OO = await MO.e(54).then((() => MO(56601))).catch((() => null));
          return (null === OO || void 0 === OO ? void 0 : OO.particleItemSprite(TO)) || null
        }), (() => OO.particleItemUrl(TO))),
        blockImageUrl: MO => aO(DO(), (async () => {
          var OO, DO;
          return null !== (OO = null === (DO = await uO()) || void 0 === DO ? void 0 : DO.blockImageName(MO)) && void 0 !== OO ? OO : null
        }), (() => OO.blockImageUrl(MO)))
      }
    }

    function uO() {
      return (0, SO.k)().catch((() => null))
    }

    function kO(OO, DO, MO) {
      return aO(OO, (async () => {
        var OO;
        const MO = await uO(),
          TO = null === MO ? null : DO(MO),
          SO = null !== (OO = null === TO || void 0 === TO ? void 0 : TO.slice(TO.lastIndexOf("/") + 1)) && void 0 !== OO ? OO : null;
        return "Player_Atlas" === SO ? null : SO
      }), MO)
    }
    async function aO(OO, DO, MO) {
      if (null !== OO) {
        const MO = await DO(),
          TO = null === MO ? null : OO.textureUrl(MO);
        if (null !== TO) return TO
      }
      return MO()
    }
    const QO = 0;

    function LO(OO) {
      const DO = [TO.h.ArmourAtlas, TO.h.LifeformAtlas, TO.h.GroupAtlas, TO.h.BlockImage, TO.h.Particle];
      OO.reload(DO, (OO => {
        switch (OO.kind) {
          case TO.h.Particle:
            return OO.index === TO.j.Item;
          case TO.h.LifeformAtlas:
            return OO.word !== QO;
          default:
            return !0
        }
      }))
    }
  },
  43953: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO,
      g: () => uO,
      k: () => SO,
      l: () => HO
    });
    const TO = 1e3;

    function SO() {
      kO((() => {
        window.location.reload()
      }))
    }

    function HO() {
      return new Promise((() => {}))
    }

    function IO(OO) {
      kO((() => {
        window.location.replace(OO(window.location.href))
      }))
    }

    function uO(OO) {
      Promise.resolve().then((() => MO(102))).then((DO => {
        let {
          currentUrl: MO
        } = DO;
        IO((() => MO.mergeSearchParamsInto(OO)))
      }), (() => {
        IO((() => OO))
      }))
    }

    function kO(OO) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => MO(2341))).then((DO => {
        let {
          prepareForUnloadWithoutConfirmation: MO
        } = DO;
        try {
          MO()
        } catch (TO) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", TO), window.onbeforeunload = null
        }
        OO()
      }), (() => {
        window.onbeforeunload = null, OO()
      })) : OO()
    }
  },
  43970: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => KO,
      e: () => gO,
      f: () => wO,
      h: () => ZO,
      k: () => CO,
      m: () => UO
    });
    var TO = MO(838),
      SO = MO(13),
      HO = MO(18),
      IO = MO(5782),
      uO = MO(1624),
      kO = MO(38863),
      aO = MO(919),
      QO = MO(96),
      LO = MO(829);

    function gO() {
      var OO;
      const DO = (0, IO.J)(),
        MO = function(OO, DO) {
          return {
            sampleCount: OO.antiAliasing ? 4 : 1,
            n: (0, IO.A)(OO.pixelScale, DO),
            pixelated: (0, IO.z)(OO.pixelSmoothing)
          }
        }(SO.e.get("clientEscMenuOptions"), DO);
      return MO.sampleCount > 1 && (0, kO.c)() && (MO.sampleCount = 1), MO.n = null !== (OO = (0, kO.q)()) && void 0 !== OO ? OO : MO.n, TO.l.includes((0, QO.getSoftwareRenderer)()) && (MO.sampleCount = 1, MO.n = Math.max(MO.n, (0, IO.A)(LO.t.pixelScale, DO))), MO
    }
    let zO = null,
      EO = null;
    const PO = new Set;
    let xO = null;

    function XO() {
      for (const OO of PO) OO()
    }

    function pO() {
      if (null === zO) {
        const OO = document.createElement("div");
        OO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", OO.setAttribute("aria-hidden", "true"), document.body.append(OO), EO = OO, zO = new IO.e(OO, XO)
      }
      return zO
    }

    function wO(OO) {
      const DO = (0, IO.q)(),
        [MO, TO] = pO().size(DO);
      return (0, IO.m)(MO, TO, DO, OO.n)
    }

    function CO(OO) {
      var DO, MO, TO, SO;
      const HO = (0, IO.q)(),
        [kO, aO] = pO().size(HO);
      if (kO <= 0 || aO <= 0) return null;
      const QO = (0, IO.m)(kO, aO, HO, gO().n);
      return (0, IO.i)(OO, QO), OO.style.left = `${null!==(DO=null===(MO=xO)||void 0===MO?void 0:MO.rect.left)&&void 0!==DO?DO:0}px`, OO.style.top = `${null!==(TO=null===(SO=xO)||void 0===SO?void 0:SO.rect.top)&&void 0!==TO?TO:0}px`, (0, uO.tb)(OO.style, xO), QO
    }

    function ZO(OO) {
      xO = OO, pO(), (0, uO.jb)(EO.style, OO, ""), XO()
    }

    function KO(OO, DO) {
      OO.style.imageRendering = (0, IO.K)(DO.pixelated)
    }

    function UO(OO, DO) {
      const MO = (0, HO.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          KO(OO, gO()), DO()
        })),
        TO = (0, kO.F)(DO),
        SO = (0, aO.r)(DO);
      return pO(), PO.add(DO), () => {
        MO(), TO(), SO(), PO.delete(DO)
      }
    }
  },
  44083: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(44085),
      SO = MO(44079);
    const HO = new class {
      constructor(OO) {
        this.pack = OO, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, OO.onWanted((() => {
          this.release()
        }))
      }
      setGame(OO) {
        if (void 0 === OO && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const DO = this.inGame();
        if (this.game = OO, this.update(), this.inGame() !== DO)
          for (const MO of this.gameListeners) MO()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, TO.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(SO.g)
  },
  44046: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO,
      d: () => KO,
      e: () => QO,
      g: () => yO,
      j: () => zO,
      k: () => eO,
      m: () => jO,
      p: () => YO,
      t: () => WO,
      u: () => RO
    });
    var TO = MO(3338),
      SO = MO(5733);
    const HO = 8388608,
      IO = 65536;
    const uO = 1e3,
      kO = 3e4;
    class aO extends Error {
      constructor(OO, DO, MO) {
        super(`${"fetch"===OO?"fetching":"decoding"} ${DO} failed`, MO), this.stage = OO, this.source = DO, this.name = "ShellImageError"
      }
    }
    async function QO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TO.F,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return EO(await LO(OO, DO), "string" === typeof OO ? OO : null, MO)
    }
    async function LO(OO, DO) {
      if ("string" !== typeof OO) return OO;
      try {
        return await DO(OO)
      } catch (MO) {
        throw new aO("fetch", OO, {
          cause: MO
        })
      }
    }
    let gO = null;

    function zO(OO) {
      gO = OO
    }
    async function EO(OO, DO, MO) {
      const TO = gO,
        SO = null === TO ? 0 : performance.now();
      let HO, IO = 0;
      try {
        const DO = new Blob([OO.slice()], {
            type: "image/png"
          }),
          SO = createImageBitmap(DO, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: MO
          });
        IO = null === TO ? 0 : performance.now(), HO = await SO
      } catch (uO) {
        throw new aO("decode", null !== DO && void 0 !== DO ? DO : `${OO.byteLength} bytes`, {
          cause: uO
        })
      }
      if (null !== TO) try {
        TO({
          url: DO,
          bytes: OO.byteLength,
          width: HO.width,
          height: HO.height,
          startMs: SO,
          returnedMs: IO,
          resolvedMs: performance.now()
        })
      } catch (kO) {
        console.warn("an image decode listener threw", kO)
      }
      return HO
    }
    let PO = null;
    const xO = new Map;
    let XO = 1;
    const pO = new Map,
      wO = new Map,
      CO = new Map;
    let ZO = null;

    function KO(OO) {
      var DO;
      if (PO = OO, null !== OO) {
        null === (DO = OO.K3) || void 0 === DO || DO.call(OO, AO);
        for (const [DO, MO] of xO) UO(OO, DO, MO);
        xO.clear()
      }
    }

    function UO(OO, DO, MO) {
      pO.has(DO) && void 0 !== OO.i9 ? OO.i9(DO, MO) : OO.J3(DO, MO)
    }

    function sO(OO, DO) {
      PO ? UO(PO, OO, DO) : xO.set(OO, DO)
    }

    function AO(OO) {
      const DO = pO.get(OO);
      void 0 === DO || DO.decoding || (DO.decoding = !0, EO(DO.bytes, DO.url, DO.orientation).then((MO => {
        DO.decoding = !1, pO.get(OO) === DO ? (DO.failures = 0, sO(OO, MO)) : MO.close()
      }), (MO => {
        DO.decoding = !1, DO.failures++, 1 === DO.failures && console.warn(`shellImages: decoding image ${OO} again failed; trying again until it decodes`, MO), setTimeout((() => {
          AO(OO)
        }), Math.min(uO * 2 ** (DO.failures - 1), kO))
      })))
    }

    function RO() {
      var OO;
      return "function" === typeof(null === (OO = PO) || void 0 === OO ? void 0 : OO.pDO)
    }

    function jO(OO, DO, MO) {
      const TO = PO;
      if (void 0 === (null === TO || void 0 === TO ? void 0 : TO.pDO)) return null;
      const SO = XO++;
      return TO.pDO(SO, DO, MO, OO), SO
    }

    function eO(OO) {
      const DO = XO++;
      return sO(DO, OO), DO
    }
    async function yO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.F,
        SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (HO && "string" === typeof DO && function() {
          if (null === ZO) {
            if ("undefined" === typeof window) return !1;
            let OO = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === OO) try {
              OO = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ZO = "off" !== OO
          }
          return ZO
        }()) {
        const TO = function(OO, DO, MO, TO) {
          const SO = `${MO} ${OO}`,
            HO = wO.get(SO);
          if (void 0 === HO) {
            const HO = {
              key: SO,
              holders: new Set([TO]),
              loaded: iO(OO, DO, MO, !0)
            };
            return wO.set(SO, HO), HO.loaded.then((OO => {
              CO.set(OO.id, HO)
            }), (() => {
              wO.get(SO) === HO && wO.delete(SO)
            })), HO.loaded
          }
          if (HO.holders.has(TO)) return null;
          return HO.holders.add(TO), HO.loaded.catch((() => iO(OO, DO, MO, !0)))
        }(DO, MO, SO, OO);
        if (null !== TO) return TO
      }
      return iO(DO, MO, SO, HO)
    }
    async function iO(OO, DO, MO, TO) {
      const uO = "string" === typeof OO ? OO : null,
        kO = await LO(OO, DO),
        aO = await EO(kO, uO, MO),
        {
          width: QO,
          height: gO
        } = aO,
        zO = XO++;
      return TO && QO * gO * 4 >= ((0, SO.k)() ? IO : HO) && pO.set(zO, {
        bytes: kO.slice(),
        url: uO,
        orientation: MO,
        decoding: !1,
        failures: 0
      }), sO(zO, aO), {
        id: zO,
        width: QO,
        height: gO
      }
    }

    function YO(OO, DO) {
      const MO = CO.get(DO);
      void 0 !== MO && (!MO.holders.delete(OO) || MO.holders.size > 0) || fO(DO)
    }

    function WO(OO) {
      const DO = CO.get(OO);
      void 0 !== DO && DO.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${OO} is shared: releaseHeldImage releases it once its last holder does`) : fO(OO)
    }

    function fO(OO) {
      var DO;
      const MO = CO.get(OO);
      void 0 !== MO && (CO.delete(OO), wO.get(MO.key) === MO && wO.delete(MO.key)), pO.delete(OO);
      const TO = xO.get(OO);
      if (TO) return TO.close(), void xO.delete(OO);
      null === (DO = PO) || void 0 === DO || DO.G9(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);