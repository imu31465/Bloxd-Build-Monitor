export const id = 308;
export const ids = [308];
export const modules = {
  44098: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      e: () => UD
    });
    var kD = FD(3047),
      sD = FD(734);

    function UD(DD, JD) {
      return null !== DD.gameSource && (0, kD.o)(JD, DD.gameSource)
    }

    function xD(DD, JD) {
      if (null === DD.gameSource || "" === DD.gameSource || null === JD) return !0;
      const FD = (0, sD.n)(JD) ? (0, sD.y)(JD) : null;
      return null !== FD && UD(DD, FD)
    }
  },
  44063: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD
    });
    var kD = FD(715),
      sD = FD(44068),
      UD = FD(41602);
    async function xD(DD) {
      const JD = await (0, sD.g)({
        Helmet: FD(44070),
        Chestplate: FD(44076),
        Gauntlets: FD(44078),
        Leggings: FD(44081),
        Boots: FD(44087)
      } [kD.b[DD]]);
      try {
        return (0, UD.p)(JD)
      } finally {
        JD.close()
      }
    }
    const dD = new class {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD.n;
        this.decode = DD, this.register = JD, this.decoded = new Map
      }
      warm() {
        for (let DD = 0; DD < kD.b.length; DD++) this.part(DD).catch((JD => {
          console.warn(`The grayscale armour ${kD.b[DD]} image didn't decode ahead of use`, JD)
        }))
      }
      async load(DD, JD) {
        const {
          width: FD,
          height: UD,
          pixels: xD
        } = await this.part(DD), dD = new ImageData(function(DD, JD) {
          const FD = new Uint8ClampedArray(DD.length);
          for (let kD = 0; kD < DD.length; kD += 4) FD[kD] = Math.round(DD[kD] * JD[0] / 255), FD[kD + 1] = Math.round(DD[kD + 1] * JD[1] / 255), FD[kD + 2] = Math.round(DD[kD + 2] * JD[2] / 255), FD[kD + 3] = DD[kD + 3];
          return FD
        }(xD, function(DD) {
          return [DD >>> 16 & 255, DD >>> 8 & 255, 255 & DD]
        }(JD)), FD, UD);
        let uD;
        try {
          uD = await createImageBitmap(dD, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (pD) {
          throw new sD.b("decode", `grayscale armour ${kD.b[DD]}`, {
            cause: pD
          })
        }
        return {
          id: this.register(uD),
          width: FD,
          height: UD
        }
      }
      part(DD) {
        const JD = this.decoded.get(DD);
        if (void 0 !== JD) return JD;
        const FD = this.decode(DD).catch((JD => {
          throw this.decoded.delete(DD), JD instanceof sD.b ? JD : new sD.b("decode", `grayscale armour ${kD.b[DD]}`, {
            cause: JD
          })
        }));
        return this.decoded.set(DD, FD), FD
      }
    }
  },
  44003: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(992),
      sD = FD(987),
      UD = FD(5748);
    const xD = new class {
      constructor(DD) {
        this.deps = DD, this.enabled = void 0, this.restoredCount = 0
      }
      beforeFrame(DD, JD) {
        this.enabled ??= this.deps.on();
        const FD = this.enabled && this.restoredCount < 3 && this.deps.hidden(JD),
          {
            p_: kD
          } = DD;
        null === kD || void 0 === kD || kD(FD)
      }
      lost(DD) {
        var JD, FD;
        const kD = !0 === this.enabled && !0 === (null === DD || void 0 === DD || null === (JD = (FD = DD).L_) || void 0 === JD ? void 0 : JD.call(FD));
        return kD && this.restoredCount++, kD
      }
      get restored() {
        return this.restoredCount
      }
    }({
      on: UD.c,
      hidden: DD => "hidden" === (0, sD.p)((0, kD.j)(), DD)
    })
  },
  44054: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      d: () => GD,
      h: () => jD,
      l: () => tD,
      m: () => rD
    });
    var kD = FD(41592),
      sD = FD(41587),
      UD = FD(44063),
      xD = FD(44068);
    const dD = 396,
      uD = 1,
      pD = 2,
      zD = 3,
      jD = {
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
      tD = {
        File: 0,
        Item: 1
      },
      eD = 0,
      yD = 1,
      hD = 2;

    function rD(DD) {
      const JD = (0, kD.o)();
      JD.catch((() => {}));
      let sD = null;
      return {
        glbUrl: DD,
        lifeformAtlasUrl: async DD => (await JD).lifeformAtlasUrl(DD),
        armourAtlasUrl: async () => (await FD.e(10).then((() => FD(39111)))).armourAtlasUrl,
        capeUrl: async DD => (await JD).capeUrl(DD),
        attachmentImageUrl: async DD => (await JD).attachmentImageUrl(DD),
        blockImageUrl: async DD => (await JD).blockImageUrl(DD),
        groupAtlasUrl: async DD => (await JD).groupAtlasUrl(DD),
        particleTextureUrl: async DD => (await JD).particleTextureUrl(DD),
        particleItemUrl: async DD => (sD ??= FD.e(52).then((() => FD(56555))).catch((DD => {
          throw sD = null, DD
        })), (await sD).particleItemUrl(DD))
      }
    }
    class GD {
      constructor(DD, JD) {
        var FD, dD, uD, pD, zD;
        let jD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = DD, this.onFailure = JD, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.ue = !1;
        const tD = null !== (FD = jD.pace) && void 0 !== FD ? FD : sD.f,
          eD = null !== (dD = jD.load) && void 0 !== dD ? dD : (DD, JD, FD) => (0, xD.j)(this, DD, jD.fetchImage, JD, FD);
        this.load = (DD, JD, FD) => tD((() => eD(DD, JD, FD))), this.release = null !== (uD = jD.release) && void 0 !== uD ? uD : DD => {
          (0, xD.r)(this, DD)
        }, this.fetchFile = null !== (pD = jD.fetchFile) && void 0 !== pD ? pD : DD => (0, kD.i)(DD), this.greyscaleArmour = null !== (zD = jD.greyscaleArmour) && void 0 !== zD ? zD : UD.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(DD, JD) {
        this.glbWrittenImages.set(DD, ID(JD))
      }
      glbTaken(DD, JD) {
        const FD = this.glbWrittenImages.get(DD);
        this.glbWrittenImages.delete(DD), JD && this.setGlbImages(DD, void 0 !== FD && FD.length > 0 ? FD : void 0)
      }
      setGlbImages(DD, JD) {
        var FD;
        this.glbTakenCount.set(DD, (null !== (FD = this.glbTakenCount.get(DD)) && void 0 !== FD ? FD : 0) + 1), void 0 === JD ? this.glbImages.delete(DD) : this.glbImages.set(DD, JD);
        const kD = [];
        for (const {
            key: sD
          }
          of this.loading.values()) sD.kind === jD.Glb && sD.word === DD && kD.push(sD);
        for (let sD = this.ready.length - 1; sD >= 0; sD--) {
          const {
            key: JD,
            id: FD
          } = this.ready[sD];
          JD.kind === jD.Glb && JD.word === DD && (this.ready.splice(sD, 1), null !== FD && (this.answered.delete(FD), this.release(FD)), kD.push(JD))
        }
        this.loadAgain(kD)
      }
      onEvent(DD) {
        if (this.ue) return;
        const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
        for (let FD = 0; FD + 8 <= DD.byteLength; FD += 8) {
          const DD = JD.getUint8(FD),
            kD = JD.getUint32(FD + 4, !0);
          if (DD === zD) {
            this.answered.delete(kD), this.release(kD);
            continue
          }
          const sD = {
            kind: JD.getUint8(FD + 1),
            index: JD.getUint8(FD + 2),
            word: kD
          };
          DD === uD ? this.want(sD) : DD === pD && this.loading.delete(BD(sD))
        }
      }
      reload(DD, JD) {
        const FD = FD => DD.includes(FD.kind) && (void 0 === JD || JD(FD)),
          kD = new Map;
        for (const sD of this.answered.values()) FD(sD) && kD.set(BD(sD), sD);
        for (const [sD, {
            key: UD
          }] of this.loading) FD(UD) && kD.set(sD, UD);
        this.loadAgain(kD.values())
      }
      loadAgain(DD) {
        for (const JD of DD) this.loading.delete(BD(JD)), this.want(JD)
      }
      drain(DD) {
        if (null !== DD)
          for (; this.ready.length > 0;) {
            if (!DD(dD, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.ue = !0, this.loading.clear(), this.ready.length = 0;
        for (const DD of this.answered.keys()) this.release(DD);
        this.answered.clear()
      }
      want(DD) {
        const JD = BD(DD);
        if (this.loading.has(JD)) return;
        const FD = {
          key: DD
        };
        this.loading.set(JD, FD), this.loadKey(DD).then((kD => {
          this.ue || this.loading.get(JD) !== FD ? this.release(kD.id) : (this.loading.delete(JD), this.answered.set(kD.id, DD), this.ready.push({
            record: SD(DD, eD, kD),
            key: DD,
            id: kD.id
          }))
        }), (kD => {
          if (this.ue || this.loading.get(JD) !== FD) return;
          this.loading.delete(JD), this.onFailure({
            key: DD,
            error: kD
          });
          const sD = kD instanceof xD.b && "decode" === kD.stage ? yD : hD;
          this.ready.push({
            record: SD(DD, sD, null),
            key: DD,
            id: null
          })
        }))
      }
      async loadKey(DD) {
        switch (DD.kind) {
          case jD.Glb:
            return this.load(await this.glbImage(DD), "none");
          case jD.LifeformAtlas:
            return this.load(LD(await this.sources.lifeformAtlasUrl(DD.word), DD), "none", !0);
          case jD.ArmourAtlas:
            return this.load(LD(await this.sources.armourAtlasUrl(), DD), "none");
          case jD.Cape:
            return this.load(LD(await this.sources.capeUrl(DD.word), DD), "none");
          case jD.AttachmentImage:
            return this.load(LD(await this.sources.attachmentImageUrl(DD.word), DD), "none");
          case jD.GroupAtlas:
            return this.load(LD(await this.sources.groupAtlasUrl(DD.word), DD), "none");
          case jD.BlockImage:
            return this.load(LD(await this.sources.blockImageUrl(DD.word), DD), "none");
          case jD.Particle: {
            const JD = await (DD.index === tD.Item ? this.sources.particleItemUrl(DD.word) : this.sources.particleTextureUrl(DD.word));
            return this.load(LD(JD, DD), "flipY")
          }
          case jD.GreyscaleArmour:
            return this.greyscaleArmour.load(DD.index, DD.word);
          default:
            throw new xD.b("fetch", `image kind ${DD.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(DD) {
        var JD;
        let FD = this.glbImages.get(DD.word);
        if (void 0 === FD) {
          const JD = this.glbTakenCount.get(DD.word),
            kD = LD(await this.sources.glbUrl(DD.word), DD);
          try {
            FD = ID(await this.fetchFile(kD))
          } catch (sD) {
            throw new xD.b("fetch", kD, {
              cause: sD
            })
          }
          this.glbTakenCount.get(DD.word) === JD && this.glbImages.set(DD.word, FD)
        }
        const kD = null === (JD = FD) || void 0 === JD ? void 0 : JD[DD.index];
        if (!kD) throw new xD.b("decode", `image ${DD.index} of file ${2147483647&DD.word}`, {
          cause: null
        });
        return kD
      }
    }

    function BD(DD) {
      let {
        kind: JD,
        index: FD,
        word: kD
      } = DD;
      return `${JD}:${FD}:${kD}`
    }

    function LD(DD, JD) {
      if (null === DD) throw new xD.b("fetch", `no URL for image ${BD(JD)}`, {
        cause: null
      });
      return DD
    }

    function SD(DD, JD, FD) {
      var kD, sD, UD;
      const xD = new Uint8Array(16),
        dD = new DataView(xD.buffer);
      return dD.setUint8(0, DD.kind), dD.setUint8(1, DD.index), dD.setUint8(2, JD), dD.setUint32(4, DD.word, !0), dD.setUint32(8, null !== (kD = null === FD || void 0 === FD ? void 0 : FD.id) && void 0 !== kD ? kD : 0, !0), dD.setUint16(12, Math.min(null !== (sD = null === FD || void 0 === FD ? void 0 : FD.width) && void 0 !== sD ? sD : 0, 65535), !0), dD.setUint16(14, Math.min(null !== (UD = null === FD || void 0 === FD ? void 0 : FD.height) && void 0 !== UD ? UD : 0, 65535), !0), xD
    }
    const fD = 1179937895,
      nD = 1313821514,
      qD = 5130562;

    function ID(DD) {
      var JD;
      const FD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
      if (DD.byteLength < 20 || FD.getUint32(0, !0) !== fD || FD.getUint32(16, !0) !== nD) return [];
      let kD, sD = 20 + FD.getUint32(12, !0);
      try {
        kD = JSON.parse((new TextDecoder).decode(DD.subarray(20, sD)))
      } catch {
        return []
      }
      for (; sD + 8 <= DD.byteLength && FD.getUint32(sD + 4, !0) !== qD;) sD += 8 + FD.getUint32(sD, !0);
      const UD = null !== (JD = kD.images) && void 0 !== JD ? JD : [];
      if (0 === UD.length || sD + 8 > DD.byteLength) return UD.map((() => null));
      const xD = DD.subarray(sD + 8, Math.min(DD.byteLength, sD + 8 + FD.getUint32(sD, !0)));
      return UD.map((DD => {
        var JD, FD, sD;
        const UD = void 0 === DD.bufferView || null === (JD = kD.bufferViews) || void 0 === JD ? void 0 : JD[DD.bufferView];
        if (!UD || 0 !== (null !== (FD = UD.buffer) && void 0 !== FD ? FD : 0) || void 0 === UD.byteLength) return null;
        const dD = null !== (sD = UD.byteOffset) && void 0 !== sD ? sD : 0,
          uD = dD + UD.byteLength;
        return uD <= xD.byteLength ? xD.slice(dD, uD) : null
      }))
    }
  },
  44091: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      f: () => UD,
      h: () => jD,
      j: () => xD
    });
    var kD = FD(44054),
      sD = FD(41592);
    const UD = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(DD) {
        this.change((() => {
          this.page = DD
        }))
      }
      setSessionFiles(DD) {
        const JD = void 0 !== this.session && void 0 === DD;
        if (this.change((() => {
            this.session = DD
          })), JD)
          for (const FD of [...this.pageListeners]) FD()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(DD) {
        return this.pageListeners.add(DD), () => {
          this.pageListeners.delete(DD)
        }
      }
      setFollower(DD) {
        this.follower = DD, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const DD of [...this.wantedListeners]) DD();
        this.startFollower()
      }
      onWanted(DD) {
        return this.wantedListeners.add(DD), () => {
          this.wantedListeners.delete(DD)
        }
      }
      onChange(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      startFollower() {
        const DD = this.follower;
        this.isWanted && null !== DD && (this.follower = null, DD((() => {
          this.follower = DD
        })))
      }
      change(DD) {
        const JD = this.current;
        if (DD(), this.current !== JD)
          for (const FD of this.listeners) FD()
      }
    };

    function xD(DD, JD) {
      return {
        ...DD,
        armourAtlasUrl: () => {
          var FD, kD;
          return null !== (FD = null === (kD = JD()) || void 0 === kD ? void 0 : kD.armourAtlasUrl()) && void 0 !== FD ? FD : DD.armourAtlasUrl()
        },
        lifeformAtlasUrl: FD => uD(JD(), (DD => DD.LIFEFORM_ATLAS_PATHS[FD]), (() => DD.lifeformAtlasUrl(FD))),
        groupAtlasUrl: FD => uD(JD(), (DD => DD.GROUP_ATLAS_PATHS[FD]), (() => DD.groupAtlasUrl(FD))),
        particleItemUrl: kD => pD(JD(), (async () => {
          const DD = await FD.e(52).then((() => FD(56555))).catch((() => null));
          return (null === DD || void 0 === DD ? void 0 : DD.particleItemSprite(kD)) || null
        }), (() => DD.particleItemUrl(kD))),
        blockImageUrl: FD => pD(JD(), (async () => {
          var DD, JD;
          return null !== (DD = null === (JD = await dD()) || void 0 === JD ? void 0 : JD.blockImageName(FD)) && void 0 !== DD ? DD : null
        }), (() => DD.blockImageUrl(FD)))
      }
    }

    function dD() {
      return (0, sD.o)().catch((() => null))
    }

    function uD(DD, JD, FD) {
      return pD(DD, (async () => {
        var DD;
        const FD = await dD(),
          kD = null === FD ? null : JD(FD),
          sD = null !== (DD = null === kD || void 0 === kD ? void 0 : kD.slice(kD.lastIndexOf("/") + 1)) && void 0 !== DD ? DD : null;
        return "Player_Atlas" === sD ? null : sD
      }), FD)
    }
    async function pD(DD, JD, FD) {
      if (null !== DD) {
        const FD = await JD(),
          kD = null === FD ? null : DD.textureUrl(FD);
        if (null !== kD) return kD
      }
      return FD()
    }
    const zD = 0;

    function jD(DD) {
      const JD = [kD.h.ArmourAtlas, kD.h.LifeformAtlas, kD.h.GroupAtlas, kD.h.BlockImage, kD.h.Particle];
      DD.reload(JD, (DD => {
        switch (DD.kind) {
          case kD.h.Particle:
            return DD.index === kD.l.Item;
          case kD.h.LifeformAtlas:
            return DD.word !== zD;
          default:
            return !0
        }
      }))
    }
  },
  43989: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      e: () => dD,
      f: () => sD,
      h: () => UD
    });
    const kD = 1e3;

    function sD() {
      uD((() => {
        window.location.reload()
      }))
    }

    function UD() {
      return new Promise((() => {}))
    }

    function xD(DD) {
      uD((() => {
        window.location.replace(DD(window.location.href))
      }))
    }

    function dD(DD) {
      Promise.resolve().then((() => FD(121))).then((JD => {
        let {
          currentUrl: FD
        } = JD;
        xD((() => FD.mergeSearchParamsInto(DD)))
      }), (() => {
        xD((() => DD))
      }))
    }

    function uD(DD) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => FD(2481))).then((JD => {
        let {
          prepareForUnloadWithoutConfirmation: FD
        } = JD;
        try {
          FD()
        } catch (kD) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", kD), window.onbeforeunload = null
        }
        DD()
      }), (() => {
        window.onbeforeunload = null, DD()
      })) : DD()
    }
  },
  41196: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => BD,
      B: () => hD,
      d: () => LD,
      g: () => tD,
      j: () => rD,
      n: () => yD,
      r: () => eD,
      v: () => SD,
      x: () => GD
    });
    var kD = FD(6908);
    const sD = 30,
      UD = 4;
    let xD = 0,
      dD = [],
      uD = !1,
      pD = !1,
      zD = Number.NEGATIVE_INFINITY,
      jD = [];

    function tD() {
      0 === xD && (uD = !1, pD = !1), xD++;
      let DD = !1;
      return () => {
        DD || (DD = !0, xD--)
      }
    }

    function eD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
      xD + dD.length === 0 && (uD = !1);
      const JD = {
        fps: DD
      };
      return dD.push(JD), () => {
        const DD = dD.indexOf(JD);
        DD >= 0 && dD.splice(DD, 1)
      }
    }

    function yD(DD) {
      DD && (pD = !0)
    }

    function hD() {
      return pD
    }

    function rD(DD) {
      uD = DD
    }

    function GD() {
      return xD > 0
    }

    function BD(DD) {
      return (0, kD.d)(DD), !(xD + dD.length > 0 && (uD || DD - zD < 1e3 / Math.min(xD > 0 ? sD : 1 / 0, ...dD.map((DD => DD.fps))) - UD)) && (zD = DD, !0)
    }

    function LD(DD) {
      return jD.push(DD), () => {
        jD = jD.filter((JD => JD !== DD))
      }
    }

    function SD() {
      if (0 === jD.length) return;
      const DD = jD;
      jD = [];
      for (const FD of DD) try {
        FD()
      } catch (JD) {
        console.warn("[bloxd-previews] an after-draw callback threw", JD)
      }
    }
  },
  44005: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => nD,
      h: () => tD,
      i: () => LD,
      l: () => fD,
      n: () => SD,
      q: () => qD
    });
    var kD = FD(850),
      sD = FD(18),
      UD = FD(22),
      xD = FD(5689),
      dD = FD(1578),
      uD = FD(38553),
      pD = FD(944),
      zD = FD(105),
      jD = FD(848);

    function tD() {
      var DD;
      const JD = (0, xD.C)(),
        FD = function(DD, JD) {
          return {
            sampleCount: DD.antiAliasing ? 4 : 1,
            n: (0, xD.s)(DD.pixelScale, JD),
            pixelated: (0, xD.p)(DD.pixelSmoothing)
          }
        }(sD.e.get("clientEscMenuOptions"), JD);
      return FD.sampleCount > 1 && (0, uD.b)() && (FD.sampleCount = 1), FD.n = null !== (DD = (0, uD.m)()) && void 0 !== DD ? DD : FD.n, kD.j.includes((0, zD.getSoftwareRenderer)()) && (FD.sampleCount = 1, FD.n = Math.max(FD.n, (0, xD.s)(jD.t.pixelScale, JD))), FD
    }
    let eD = null,
      yD = null;
    const hD = new Set;
    let rD = null;

    function GD() {
      for (const DD of hD) DD()
    }

    function BD() {
      if (null === eD) {
        const DD = document.createElement("div");
        DD.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", DD.setAttribute("aria-hidden", "true"), document.body.append(DD), yD = DD, eD = new xD.c(DD, GD)
      }
      return eD
    }

    function LD(DD) {
      const JD = (0, xD.l)(),
        [FD, kD] = BD().size(JD);
      return (0, xD.k)(FD, kD, JD, DD.n)
    }

    function SD(DD) {
      var JD, FD, kD, sD;
      const UD = (0, xD.l)(),
        [uD, pD] = BD().size(UD);
      if (uD <= 0 || pD <= 0) return null;
      const zD = (0, xD.k)(uD, pD, UD, tD().n);
      return (0, xD.g)(DD, zD), DD.style.left = `${null!==(JD=null===(FD=rD)||void 0===FD?void 0:FD.rect.left)&&void 0!==JD?JD:0}px`, DD.style.top = `${null!==(kD=null===(sD=rD)||void 0===sD?void 0:sD.rect.top)&&void 0!==kD?kD:0}px`, (0, dD.nb)(DD.style, rD), zD
    }

    function fD(DD) {
      rD = DD, BD(), (0, dD.db)(yD.style, DD, ""), GD()
    }

    function nD(DD, JD) {
      DD.style.imageRendering = (0, xD.E)(JD.pixelated)
    }

    function qD(DD, JD) {
      const FD = (0, UD.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          nD(DD, tD()), JD()
        })),
        kD = (0, uD.B)(JD),
        sD = (0, pD.u)(JD);
      return BD(), hD.add(JD), () => {
        FD(), kD(), sD(), hD.delete(JD)
      }
    }
  },
  44095: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD
    });
    var kD = FD(44098),
      sD = FD(44091);
    const UD = new class {
      constructor(DD) {
        this.pack = DD, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, DD.onWanted((() => {
          this.release()
        }))
      }
      setGame(DD) {
        if (void 0 === DD && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const JD = this.inGame();
        if (this.game = DD, this.update(), this.inGame() !== JD)
          for (const FD of this.gameListeners) FD()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(DD) {
        return this.gameListeners.add(DD), () => {
          this.gameListeners.delete(DD)
        }
      }
      unwantedLeave(DD) {
        DD && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(DD) {
        null !== DD && DD === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const DD = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, DD && this.setGame(void 0)
      }
      setSettled(DD) {
        this.settle = DD, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, kD.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(sD.f)
  },
  44068: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD,
      f: () => nD,
      g: () => zD,
      j: () => bD,
      k: () => eD,
      n: () => VD,
      p: () => ZD,
      r: () => iD,
      u: () => mD,
      x: () => CD
    });
    var kD = FD(3297),
      sD = FD(5625);
    const UD = 8388608,
      xD = 65536;
    const dD = 1e3,
      uD = 3e4;
    class pD extends Error {
      constructor(DD, JD, FD) {
        super(`${"fetch"===DD?"fetching":"decoding"} ${JD} failed`, FD), this.stage = DD, this.source = JD, this.name = "ShellImageError"
      }
    }
    async function zD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.y,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return yD(await jD(DD, JD), "string" === typeof DD ? DD : null, FD)
    }
    async function jD(DD, JD) {
      if ("string" !== typeof DD) return DD;
      try {
        return await JD(DD)
      } catch (FD) {
        throw new pD("fetch", DD, {
          cause: FD
        })
      }
    }
    let tD = null;

    function eD(DD) {
      tD = DD
    }
    async function yD(DD, JD, FD) {
      const kD = tD,
        sD = null === kD ? 0 : performance.now();
      let UD, xD = 0;
      try {
        const JD = new Blob([DD.slice()], {
            type: "image/png"
          }),
          sD = createImageBitmap(JD, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: FD
          });
        xD = null === kD ? 0 : performance.now(), UD = await sD
      } catch (dD) {
        throw new pD("decode", null !== JD && void 0 !== JD ? JD : `${DD.byteLength} bytes`, {
          cause: dD
        })
      }
      if (null !== kD) try {
        kD({
          url: JD,
          bytes: DD.byteLength,
          width: UD.width,
          height: UD.height,
          startMs: sD,
          returnedMs: xD,
          resolvedMs: performance.now()
        })
      } catch (uD) {
        console.warn("an image decode listener threw", uD)
      }
      return UD
    }
    let hD = null;
    const rD = new Map;
    let GD = 1;
    const BD = new Map,
      LD = new Map,
      SD = new Map;
    let fD = null;

    function nD(DD) {
      var JD;
      if (hD = DD, null !== DD) {
        null === (JD = DD.o4) || void 0 === JD || JD.call(DD, cD);
        for (const [JD, FD] of rD) qD(DD, JD, FD);
        rD.clear()
      }
    }

    function qD(DD, JD, FD) {
      BD.has(JD) && void 0 !== DD.J_ ? DD.J_(JD, FD) : DD.O4(JD, FD)
    }

    function ID(DD, JD) {
      hD ? qD(hD, DD, JD) : rD.set(DD, JD)
    }

    function cD(DD) {
      const JD = BD.get(DD);
      void 0 === JD || JD.decoding || (JD.decoding = !0, yD(JD.bytes, JD.url, JD.orientation).then((FD => {
        JD.decoding = !1, BD.get(DD) === JD ? (JD.failures = 0, ID(DD, FD)) : FD.close()
      }), (FD => {
        JD.decoding = !1, JD.failures++, 1 === JD.failures && console.warn(`shellImages: decoding image ${DD} again failed; trying again until it decodes`, FD), setTimeout((() => {
          cD(DD)
        }), Math.min(dD * 2 ** (JD.failures - 1), uD))
      })))
    }

    function CD() {
      var DD;
      return "function" === typeof(null === (DD = hD) || void 0 === DD ? void 0 : DD.IJD)
    }

    function ZD(DD, JD, FD) {
      const kD = hD;
      if (void 0 === (null === kD || void 0 === kD ? void 0 : kD.IJD)) return null;
      const sD = GD++;
      return kD.IJD(sD, JD, FD, DD), sD
    }

    function VD(DD) {
      const JD = GD++;
      return ID(JD, DD), JD
    }
    async function bD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD.y,
        sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (UD && "string" === typeof JD && function() {
          if (null === fD) {
            if ("undefined" === typeof window) return !1;
            let DD = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === DD) try {
              DD = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            fD = "off" !== DD
          }
          return fD
        }()) {
        const kD = function(DD, JD, FD, kD) {
          const sD = `${FD} ${DD}`,
            UD = LD.get(sD);
          if (void 0 === UD) {
            const UD = {
              key: sD,
              holders: new Set([kD]),
              loaded: TD(DD, JD, FD, !0)
            };
            return LD.set(sD, UD), UD.loaded.then((DD => {
              SD.set(DD.id, UD)
            }), (() => {
              LD.get(sD) === UD && LD.delete(sD)
            })), UD.loaded
          }
          if (UD.holders.has(kD)) return null;
          return UD.holders.add(kD), UD.loaded.catch((() => TD(DD, JD, FD, !0)))
        }(JD, FD, sD, DD);
        if (null !== kD) return kD
      }
      return TD(JD, FD, sD, UD)
    }
    async function TD(DD, JD, FD, kD) {
      const dD = "string" === typeof DD ? DD : null,
        uD = await jD(DD, JD),
        pD = await yD(uD, dD, FD),
        {
          width: zD,
          height: tD
        } = pD,
        eD = GD++;
      return kD && zD * tD * 4 >= ((0, sD.m)() ? xD : UD) && BD.set(eD, {
        bytes: uD.slice(),
        url: dD,
        orientation: FD,
        decoding: !1,
        failures: 0
      }), ID(eD, pD), {
        id: eD,
        width: zD,
        height: tD
      }
    }

    function iD(DD, JD) {
      const FD = SD.get(JD);
      void 0 !== FD && (!FD.holders.delete(DD) || FD.holders.size > 0) || KD(JD)
    }

    function mD(DD) {
      const JD = SD.get(DD);
      void 0 !== JD && JD.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${DD} is shared: releaseHeldImage releases it once its last holder does`) : KD(DD)
    }

    function KD(DD) {
      var JD;
      const FD = SD.get(DD);
      void 0 !== FD && (SD.delete(DD), LD.get(FD.key) === FD && LD.delete(FD.key)), BD.delete(DD);
      const kD = rD.get(DD);
      if (kD) return kD.close(), void rD.delete(DD);
      null === (JD = hD) || void 0 === JD || JD.F_(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);