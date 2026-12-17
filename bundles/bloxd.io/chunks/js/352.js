export const id = 352;
export const ids = [352];
export const modules = {
  44413: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      f: () => OU
    });
    var nU = eU(3115),
      FU = eU(789);

    function OU(UU, jU) {
      return null !== UU.gameSource && (0, nU.q)(jU, UU.gameSource)
    }

    function pU(UU, jU) {
      if (null === UU.gameSource || "" === UU.gameSource || null === jU) return !0;
      const eU = (0, FU.i)(jU) ? (0, FU.v)(jU) : null;
      return null !== eU && OU(UU, eU)
    }
  },
  44368: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU
    });
    var nU = eU(773),
      FU = eU(44370),
      OU = eU(42010);
    async function pU(UU) {
      const jU = await (0, FU.h)({
        Helmet: eU(44373),
        Chestplate: eU(44380),
        Gauntlets: eU(44385),
        Leggings: eU(44390),
        Boots: eU(44396)
      } [nU.c[UU]]);
      try {
        return (0, OU.q)(jU)
      } finally {
        jU.close()
      }
    }
    const KU = new class {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU.p;
        this.decode = UU, this.register = jU, this.decoded = new Map
      }
      warm() {
        for (let UU = 0; UU < nU.c.length; UU++) this.part(UU).catch((jU => {
          console.warn(`The grayscale armour ${nU.c[UU]} image didn't decode ahead of use`, jU)
        }))
      }
      async load(UU, jU) {
        const {
          width: eU,
          height: OU,
          pixels: pU
        } = await this.part(UU), KU = new ImageData(function(UU, jU) {
          const eU = new Uint8ClampedArray(UU.length);
          for (let nU = 0; nU < UU.length; nU += 4) eU[nU] = Math.round(UU[nU] * jU[0] / 255), eU[nU + 1] = Math.round(UU[nU + 1] * jU[1] / 255), eU[nU + 2] = Math.round(UU[nU + 2] * jU[2] / 255), eU[nU + 3] = UU[nU + 3];
          return eU
        }(pU, function(UU) {
          return [UU >>> 16 & 255, UU >>> 8 & 255, 255 & UU]
        }(jU)), eU, OU);
        let TU;
        try {
          TU = await createImageBitmap(KU, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (wU) {
          throw new FU.d("decode", `grayscale armour ${nU.c[UU]}`, {
            cause: wU
          })
        }
        return {
          id: this.register(TU),
          width: eU,
          height: OU
        }
      }
      part(UU) {
        const jU = this.decoded.get(UU);
        if (void 0 !== jU) return jU;
        const eU = this.decode(UU).catch((jU => {
          throw this.decoded.delete(UU), jU instanceof FU.d ? jU : new FU.d("decode", `grayscale armour ${nU.c[UU]}`, {
            cause: jU
          })
        }));
        return this.decoded.set(UU, eU), eU
      }
    }
  },
  44304: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(1040),
      FU = eU(1032),
      OU = eU(6048);
    const pU = new class {
      constructor(UU) {
        this.deps = UU, this.enabled = void 0, this.restoredCount = 0
      }
      beforeFrame(UU, jU) {
        this.enabled ??= this.deps.on();
        const eU = this.enabled && this.restoredCount < 3 && this.deps.hidden(jU),
          {
            h_: nU
          } = UU;
        null === nU || void 0 === nU || nU(eU)
      }
      lost(UU) {
        var jU, eU;
        const nU = !0 === this.enabled && !0 === (null === UU || void 0 === UU || null === (jU = (eU = UU).Q_) || void 0 === jU ? void 0 : jU.call(eU));
        return nU && this.restoredCount++, nU
      }
      get restored() {
        return this.restoredCount
      }
    }({
      on: OU.b,
      hidden: UU => "hidden" === (0, FU.o)((0, nU.e)(), UU)
    })
  },
  44363: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      e: () => zU,
      i: () => uU,
      m: () => AU,
      p: () => aU
    });
    var nU = eU(41998),
      FU = eU(41996),
      OU = eU(44368),
      pU = eU(44370);
    const KU = 396,
      TU = 1,
      wU = 2,
      qU = 3,
      uU = {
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
      AU = {
        File: 0,
        Item: 1
      },
      lU = 0,
      JU = 1,
      WU = 2;

    function aU(UU) {
      const jU = (0, nU.l)();
      jU.catch((() => {}));
      let FU = null;
      return {
        glbUrl: UU,
        lifeformAtlasUrl: async UU => (await jU).lifeformAtlasUrl(UU),
        armourAtlasUrl: async () => (await eU.e(10).then((() => eU(39671)))).armourAtlasUrl,
        capeUrl: async UU => (await jU).capeUrl(UU),
        attachmentImageUrl: async UU => (await jU).attachmentImageUrl(UU),
        blockImageUrl: async UU => (await jU).blockImageUrl(UU),
        groupAtlasUrl: async UU => (await jU).groupAtlasUrl(UU),
        particleTextureUrl: async UU => (await jU).particleTextureUrl(UU),
        particleItemUrl: async UU => (FU ??= eU.e(54).then((() => eU(56821))).catch((UU => {
          throw FU = null, UU
        })), (await FU).particleItemUrl(UU))
      }
    }
    class zU {
      constructor(UU, jU) {
        var eU, KU, TU, wU, qU;
        let uU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = UU, this.onFailure = jU, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.ll = !1;
        const AU = null !== (eU = uU.pace) && void 0 !== eU ? eU : FU.d,
          lU = null !== (KU = uU.load) && void 0 !== KU ? KU : (UU, jU, eU) => (0, pU.l)(this, UU, uU.fetchImage, jU, eU);
        this.load = (UU, jU, eU) => AU((() => lU(UU, jU, eU))), this.release = null !== (TU = uU.release) && void 0 !== TU ? TU : UU => {
          (0, pU.x)(this, UU)
        }, this.fetchFile = null !== (wU = uU.fetchFile) && void 0 !== wU ? wU : UU => (0, nU.h)(UU), this.greyscaleArmour = null !== (qU = uU.greyscaleArmour) && void 0 !== qU ? qU : OU.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(UU, jU) {
        this.glbWrittenImages.set(UU, SU(jU))
      }
      glbTaken(UU, jU) {
        const eU = this.glbWrittenImages.get(UU);
        this.glbWrittenImages.delete(UU), jU && this.setGlbImages(UU, void 0 !== eU && eU.length > 0 ? eU : void 0)
      }
      setGlbImages(UU, jU) {
        var eU;
        this.glbTakenCount.set(UU, (null !== (eU = this.glbTakenCount.get(UU)) && void 0 !== eU ? eU : 0) + 1), void 0 === jU ? this.glbImages.delete(UU) : this.glbImages.set(UU, jU);
        const nU = [];
        for (const {
            key: FU
          }
          of this.loading.values()) FU.kind === uU.Glb && FU.word === UU && nU.push(FU);
        for (let FU = this.ready.length - 1; FU >= 0; FU--) {
          const {
            key: jU,
            id: eU
          } = this.ready[FU];
          jU.kind === uU.Glb && jU.word === UU && (this.ready.splice(FU, 1), null !== eU && (this.answered.delete(eU), this.release(eU)), nU.push(jU))
        }
        this.loadAgain(nU)
      }
      onEvent(UU) {
        if (this.ll) return;
        const jU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
        for (let eU = 0; eU + 8 <= UU.byteLength; eU += 8) {
          const UU = jU.getUint8(eU),
            nU = jU.getUint32(eU + 4, !0);
          if (UU === qU) {
            this.answered.delete(nU), this.release(nU);
            continue
          }
          const FU = {
            kind: jU.getUint8(eU + 1),
            index: jU.getUint8(eU + 2),
            word: nU
          };
          UU === TU ? this.want(FU) : UU === wU && this.loading.delete(fU(FU))
        }
      }
      reload(UU, jU) {
        const eU = eU => UU.includes(eU.kind) && (void 0 === jU || jU(eU)),
          nU = new Map;
        for (const FU of this.answered.values()) eU(FU) && nU.set(fU(FU), FU);
        for (const [FU, {
            key: OU
          }] of this.loading) eU(OU) && nU.set(FU, OU);
        this.loadAgain(nU.values())
      }
      loadAgain(UU) {
        for (const jU of UU) this.loading.delete(fU(jU)), this.want(jU)
      }
      drain(UU) {
        if (null !== UU)
          for (; this.ready.length > 0;) {
            if (!UU(KU, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.ll = !0, this.loading.clear(), this.ready.length = 0;
        for (const UU of this.answered.keys()) this.release(UU);
        this.answered.clear()
      }
      want(UU) {
        const jU = fU(UU);
        if (this.loading.has(jU)) return;
        const eU = {
          key: UU
        };
        this.loading.set(jU, eU), this.loadKey(UU).then((nU => {
          this.ll || this.loading.get(jU) !== eU ? this.release(nU.id) : (this.loading.delete(jU), this.answered.set(nU.id, UU), this.ready.push({
            record: HU(UU, lU, nU),
            key: UU,
            id: nU.id
          }))
        }), (nU => {
          if (this.ll || this.loading.get(jU) !== eU) return;
          this.loading.delete(jU), this.onFailure({
            key: UU,
            error: nU
          });
          const FU = nU instanceof pU.d && "decode" === nU.stage ? JU : WU;
          this.ready.push({
            record: HU(UU, FU, null),
            key: UU,
            id: null
          })
        }))
      }
      async loadKey(UU) {
        switch (UU.kind) {
          case uU.Glb:
            return this.load(await this.glbImage(UU), "none");
          case uU.LifeformAtlas:
            return this.load(tU(await this.sources.lifeformAtlasUrl(UU.word), UU), "none", !0);
          case uU.ArmourAtlas:
            return this.load(tU(await this.sources.armourAtlasUrl(), UU), "none");
          case uU.Cape:
            return this.load(tU(await this.sources.capeUrl(UU.word), UU), "none");
          case uU.AttachmentImage:
            return this.load(tU(await this.sources.attachmentImageUrl(UU.word), UU), "none");
          case uU.GroupAtlas:
            return this.load(tU(await this.sources.groupAtlasUrl(UU.word), UU), "none");
          case uU.BlockImage:
            return this.load(tU(await this.sources.blockImageUrl(UU.word), UU), "none");
          case uU.Particle: {
            const jU = await (UU.index === AU.Item ? this.sources.particleItemUrl(UU.word) : this.sources.particleTextureUrl(UU.word));
            return this.load(tU(jU, UU), "flipY")
          }
          case uU.GreyscaleArmour:
            return this.greyscaleArmour.load(UU.index, UU.word);
          default:
            throw new pU.d("fetch", `image kind ${UU.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(UU) {
        var jU;
        let eU = this.glbImages.get(UU.word);
        if (void 0 === eU) {
          const jU = this.glbTakenCount.get(UU.word),
            nU = tU(await this.sources.glbUrl(UU.word), UU);
          try {
            eU = SU(await this.fetchFile(nU))
          } catch (FU) {
            throw new pU.d("fetch", nU, {
              cause: FU
            })
          }
          this.glbTakenCount.get(UU.word) === jU && this.glbImages.set(UU.word, eU)
        }
        const nU = null === (jU = eU) || void 0 === jU ? void 0 : jU[UU.index];
        if (!nU) throw new pU.d("decode", `image ${UU.index} of file ${2147483647&UU.word}`, {
          cause: null
        });
        return nU
      }
    }

    function fU(UU) {
      let {
        kind: jU,
        index: eU,
        word: nU
      } = UU;
      return `${jU}:${eU}:${nU}`
    }

    function tU(UU, jU) {
      if (null === UU) throw new pU.d("fetch", `no URL for image ${fU(jU)}`, {
        cause: null
      });
      return UU
    }

    function HU(UU, jU, eU) {
      var nU, FU, OU;
      const pU = new Uint8Array(16),
        KU = new DataView(pU.buffer);
      return KU.setUint8(0, UU.kind), KU.setUint8(1, UU.index), KU.setUint8(2, jU), KU.setUint32(4, UU.word, !0), KU.setUint32(8, null !== (nU = null === eU || void 0 === eU ? void 0 : eU.id) && void 0 !== nU ? nU : 0, !0), KU.setUint16(12, Math.min(null !== (FU = null === eU || void 0 === eU ? void 0 : eU.width) && void 0 !== FU ? FU : 0, 65535), !0), KU.setUint16(14, Math.min(null !== (OU = null === eU || void 0 === eU ? void 0 : eU.height) && void 0 !== OU ? OU : 0, 65535), !0), pU
    }
    const DU = 1179937895,
      RU = 1313821514,
      LU = 5130562;

    function SU(UU) {
      var jU;
      const eU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      if (UU.byteLength < 20 || eU.getUint32(0, !0) !== DU || eU.getUint32(16, !0) !== RU) return [];
      let nU, FU = 20 + eU.getUint32(12, !0);
      try {
        nU = JSON.parse((new TextDecoder).decode(UU.subarray(20, FU)))
      } catch {
        return []
      }
      for (; FU + 8 <= UU.byteLength && eU.getUint32(FU + 4, !0) !== LU;) FU += 8 + eU.getUint32(FU, !0);
      const OU = null !== (jU = nU.images) && void 0 !== jU ? jU : [];
      if (0 === OU.length || FU + 8 > UU.byteLength) return OU.map((() => null));
      const pU = UU.subarray(FU + 8, Math.min(UU.byteLength, FU + 8 + eU.getUint32(FU, !0)));
      return OU.map((UU => {
        var jU, eU, FU;
        const OU = void 0 === UU.bufferView || null === (jU = nU.bufferViews) || void 0 === jU ? void 0 : jU[UU.bufferView];
        if (!OU || 0 !== (null !== (eU = OU.buffer) && void 0 !== eU ? eU : 0) || void 0 === OU.byteLength) return null;
        const KU = null !== (FU = OU.byteOffset) && void 0 !== FU ? FU : 0,
          TU = KU + OU.byteLength;
        return TU <= pU.byteLength ? pU.slice(KU, TU) : null
      }))
    }
  },
  44403: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      h: () => OU,
      i: () => uU,
      j: () => pU
    });
    var nU = eU(44363),
      FU = eU(41998);
    const OU = new class {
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
        const jU = void 0 !== this.session && void 0 === UU;
        if (this.change((() => {
            this.session = UU
          })), jU)
          for (const eU of [...this.pageListeners]) eU()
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
        const jU = this.current;
        if (UU(), this.current !== jU)
          for (const eU of this.listeners) eU()
      }
    };

    function pU(UU, jU) {
      return {
        ...UU,
        armourAtlasUrl: () => {
          var eU, nU;
          return null !== (eU = null === (nU = jU()) || void 0 === nU ? void 0 : nU.armourAtlasUrl()) && void 0 !== eU ? eU : UU.armourAtlasUrl()
        },
        lifeformAtlasUrl: eU => TU(jU(), (UU => UU.LIFEFORM_ATLAS_PATHS[eU]), (() => UU.lifeformAtlasUrl(eU))),
        groupAtlasUrl: eU => TU(jU(), (UU => UU.GROUP_ATLAS_PATHS[eU]), (() => UU.groupAtlasUrl(eU))),
        particleItemUrl: nU => wU(jU(), (async () => {
          const UU = await eU.e(54).then((() => eU(56821))).catch((() => null));
          return (null === UU || void 0 === UU ? void 0 : UU.particleItemSprite(nU)) || null
        }), (() => UU.particleItemUrl(nU))),
        blockImageUrl: eU => wU(jU(), (async () => {
          var UU, jU;
          return null !== (UU = null === (jU = await KU()) || void 0 === jU ? void 0 : jU.blockImageName(eU)) && void 0 !== UU ? UU : null
        }), (() => UU.blockImageUrl(eU)))
      }
    }

    function KU() {
      return (0, FU.l)().catch((() => null))
    }

    function TU(UU, jU, eU) {
      return wU(UU, (async () => {
        var UU;
        const eU = await KU(),
          nU = null === eU ? null : jU(eU),
          FU = null !== (UU = null === nU || void 0 === nU ? void 0 : nU.slice(nU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
        return "Player_Atlas" === FU ? null : FU
      }), eU)
    }
    async function wU(UU, jU, eU) {
      if (null !== UU) {
        const eU = await jU(),
          nU = null === eU ? null : UU.textureUrl(eU);
        if (null !== nU) return nU
      }
      return eU()
    }
    const qU = 0;

    function uU(UU) {
      const jU = [nU.i.ArmourAtlas, nU.i.LifeformAtlas, nU.i.GroupAtlas, nU.i.BlockImage, nU.i.Particle];
      UU.reload(jU, (UU => {
        switch (UU.kind) {
          case nU.i.Particle:
            return UU.index === nU.m.Item;
          case nU.i.LifeformAtlas:
            return UU.word !== qU;
          default:
            return !0
        }
      }))
    }
  },
  44298: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      g: () => KU,
      i: () => FU,
      m: () => OU
    });
    const nU = 1e3;

    function FU() {
      TU((() => {
        window.location.reload()
      }))
    }

    function OU() {
      return new Promise((() => {}))
    }

    function pU(UU) {
      TU((() => {
        window.location.replace(UU(window.location.href))
      }))
    }

    function KU(UU) {
      Promise.resolve().then((() => eU(123))).then((jU => {
        let {
          currentUrl: eU
        } = jU;
        pU((() => eU.mergeSearchParamsInto(UU)))
      }), (() => {
        pU((() => UU))
      }))
    }

    function TU(UU) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => eU(2427))).then((jU => {
        let {
          prepareForUnloadWithoutConfirmation: eU
        } = jU;
        try {
          eU()
        } catch (nU) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", nU), window.onbeforeunload = null
        }
        UU()
      }), (() => {
        window.onbeforeunload = null, UU()
      })) : UU()
    }
  },
  44312: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => RU,
      d: () => AU,
      h: () => tU,
      j: () => DU,
      n: () => HU,
      p: () => LU
    });
    var nU = eU(913),
      FU = eU(15),
      OU = eU(22),
      pU = eU(5974),
      KU = eU(1679),
      TU = eU(39287),
      wU = eU(991),
      qU = eU(113),
      uU = eU(906);

    function AU() {
      var UU;
      const jU = (0, pU.I)(),
        eU = function(UU, jU) {
          return {
            sampleCount: UU.antiAliasing ? 4 : 1,
            n: (0, pU.x)(UU.pixelScale, jU),
            pixelated: (0, pU.v)(UU.pixelSmoothing)
          }
        }(FU.e.get("clientEscMenuOptions"), jU);
      return eU.sampleCount > 1 && (0, TU.b)() && (eU.sampleCount = 1), eU.n = null !== (UU = (0, TU.k)()) && void 0 !== UU ? UU : eU.n, nU.l.includes((0, qU.getSoftwareRenderer)()) && (eU.sampleCount = 1, eU.n = Math.max(eU.n, (0, pU.x)(uU.q.pixelScale, jU))), eU
    }
    let lU = null,
      JU = null;
    const WU = new Set;
    let aU = null;

    function zU() {
      for (const UU of WU) UU()
    }

    function fU() {
      if (null === lU) {
        const UU = document.createElement("div");
        UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), JU = UU, lU = new pU.b(UU, zU)
      }
      return lU
    }

    function tU(UU) {
      const jU = (0, pU.j)(),
        [eU, nU] = fU().size(jU);
      return (0, pU.i)(eU, nU, jU, UU.n)
    }

    function HU(UU) {
      var jU, eU, nU, FU;
      const OU = (0, pU.j)(),
        [TU, wU] = fU().size(OU);
      if (TU <= 0 || wU <= 0) return null;
      const qU = (0, pU.i)(TU, wU, OU, AU().n);
      return (0, pU.e)(UU, qU), UU.style.left = `${null!==(jU=null===(eU=aU)||void 0===eU?void 0:eU.rect.left)&&void 0!==jU?jU:0}px`, UU.style.top = `${null!==(nU=null===(FU=aU)||void 0===FU?void 0:FU.rect.top)&&void 0!==nU?nU:0}px`, (0, KU.jb)(UU.style, aU), qU
    }

    function DU(UU) {
      aU = UU, fU(), (0, KU.bb)(JU.style, UU, ""), zU()
    }

    function RU(UU, jU) {
      UU.style.imageRendering = (0, pU.L)(jU.pixelated)
    }

    function LU(UU, jU) {
      const eU = (0, OU.q)("appManagerUpdated|clientEscMenuOptions", (() => {
          RU(UU, AU()), jU()
        })),
        nU = (0, TU.s)(jU),
        FU = (0, wU.r)(jU);
      return fU(), WU.add(jU), () => {
        eU(), nU(), FU(), WU.delete(jU)
      }
    }
  },
  44411: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(44413),
      FU = eU(44403);
    const OU = new class {
      constructor(UU) {
        this.pack = UU, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, UU.onWanted((() => {
          this.release()
        }))
      }
      setGame(UU) {
        if (void 0 === UU && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const jU = this.inGame();
        if (this.game = UU, this.update(), this.inGame() !== jU)
          for (const eU of this.gameListeners) eU()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, nU.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(FU.h)
  },
  44370: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => NU,
      d: () => wU,
      f: () => RU,
      h: () => qU,
      l: () => EU,
      o: () => lU,
      p: () => oU,
      t: () => XU,
      x: () => ZU,
      z: () => rU
    });
    var nU = eU(3470),
      FU = eU(5924);
    const OU = 8388608,
      pU = 65536;
    const KU = 1e3,
      TU = 3e4;
    class wU extends Error {
      constructor(UU, jU, eU) {
        super(`${"fetch"===UU?"fetching":"decoding"} ${jU} failed`, eU), this.stage = UU, this.source = jU, this.name = "ShellImageError"
      }
    }
    async function qU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU.x,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return JU(await uU(UU, jU), "string" === typeof UU ? UU : null, eU)
    }
    async function uU(UU, jU) {
      if ("string" !== typeof UU) return UU;
      try {
        return await jU(UU)
      } catch (eU) {
        throw new wU("fetch", UU, {
          cause: eU
        })
      }
    }
    let AU = null;

    function lU(UU) {
      AU = UU
    }
    async function JU(UU, jU, eU) {
      const nU = AU,
        FU = null === nU ? 0 : performance.now();
      let OU, pU = 0;
      try {
        const jU = new Blob([UU.slice()], {
            type: "image/png"
          }),
          FU = createImageBitmap(jU, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: eU
          });
        pU = null === nU ? 0 : performance.now(), OU = await FU
      } catch (KU) {
        throw new wU("decode", null !== jU && void 0 !== jU ? jU : `${UU.byteLength} bytes`, {
          cause: KU
        })
      }
      if (null !== nU) try {
        nU({
          url: jU,
          bytes: UU.byteLength,
          width: OU.width,
          height: OU.height,
          startMs: FU,
          returnedMs: pU,
          resolvedMs: performance.now()
        })
      } catch (TU) {
        console.warn("an image decode listener threw", TU)
      }
      return OU
    }
    let WU = null;
    const aU = new Map;
    let zU = 1;
    const fU = new Map,
      tU = new Map,
      HU = new Map;
    let DU = null;

    function RU(UU) {
      var jU;
      if (WU = UU, null !== UU) {
        null === (jU = UU.L_) || void 0 === jU || jU.call(UU, cU);
        for (const [jU, eU] of aU) LU(UU, jU, eU);
        aU.clear()
      }
    }

    function LU(UU, jU, eU) {
      fU.has(jU) && void 0 !== UU.o_ ? UU.o_(jU, eU) : UU.S_(jU, eU)
    }

    function SU(UU, jU) {
      WU ? LU(WU, UU, jU) : aU.set(UU, jU)
    }

    function cU(UU) {
      const jU = fU.get(UU);
      void 0 === jU || jU.decoding || (jU.decoding = !0, JU(jU.bytes, jU.url, jU.orientation).then((eU => {
        jU.decoding = !1, fU.get(UU) === jU ? (jU.failures = 0, SU(UU, eU)) : eU.close()
      }), (eU => {
        jU.decoding = !1, jU.failures++, 1 === jU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, eU), setTimeout((() => {
          cU(UU)
        }), Math.min(KU * 2 ** (jU.failures - 1), TU))
      })))
    }

    function NU() {
      var UU;
      return "function" === typeof(null === (UU = WU) || void 0 === UU ? void 0 : UU.BjU)
    }

    function XU(UU, jU, eU) {
      const nU = WU;
      if (void 0 === (null === nU || void 0 === nU ? void 0 : nU.BjU)) return null;
      const FU = zU++;
      return nU.BjU(FU, jU, eU, UU), FU
    }

    function oU(UU) {
      const jU = zU++;
      return SU(jU, UU), jU
    }
    async function EU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU.x,
        FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        OU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (OU && "string" === typeof jU && function() {
          if (null === DU) {
            if ("undefined" === typeof window) return !1;
            let UU = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === UU) try {
              UU = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            DU = "off" !== UU
          }
          return DU
        }()) {
        const nU = function(UU, jU, eU, nU) {
          const FU = `${eU} ${UU}`,
            OU = tU.get(FU);
          if (void 0 === OU) {
            const OU = {
              key: FU,
              holders: new Set([nU]),
              loaded: BU(UU, jU, eU, !0)
            };
            return tU.set(FU, OU), OU.loaded.then((UU => {
              HU.set(UU.id, OU)
            }), (() => {
              tU.get(FU) === OU && tU.delete(FU)
            })), OU.loaded
          }
          if (OU.holders.has(nU)) return null;
          return OU.holders.add(nU), OU.loaded.catch((() => BU(UU, jU, eU, !0)))
        }(jU, eU, FU, UU);
        if (null !== nU) return nU
      }
      return BU(jU, eU, FU, OU)
    }
    async function BU(UU, jU, eU, nU) {
      const KU = "string" === typeof UU ? UU : null,
        TU = await uU(UU, jU),
        wU = await JU(TU, KU, eU),
        {
          width: qU,
          height: AU
        } = wU,
        lU = zU++;
      return nU && qU * AU * 4 >= ((0, FU.m)() ? pU : OU) && fU.set(lU, {
        bytes: TU.slice(),
        url: KU,
        orientation: eU,
        decoding: !1,
        failures: 0
      }), SU(lU, wU), {
        id: lU,
        width: qU,
        height: AU
      }
    }

    function ZU(UU, jU) {
      const eU = HU.get(jU);
      void 0 !== eU && (!eU.holders.delete(UU) || eU.holders.size > 0) || YU(jU)
    }

    function rU(UU) {
      const jU = HU.get(UU);
      void 0 !== jU && jU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : YU(UU)
    }

    function YU(UU) {
      var jU;
      const eU = HU.get(UU);
      void 0 !== eU && (HU.delete(UU), tU.get(eU.key) === eU && tU.delete(eU.key)), fU.delete(UU);
      const nU = aU.get(UU);
      if (nU) return nU.close(), void aU.delete(UU);
      null === (jU = WU) || void 0 === jU || jU.E_(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);