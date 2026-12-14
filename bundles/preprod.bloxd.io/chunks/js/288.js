export const id = 288;
export const ids = [288];
export const modules = {
  42130: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      h: () => rT
    });
    var dT = NT(2859),
      yT = NT(741);

    function rT(TT, wT) {
      return null !== TT.gameSource && (0, dT.j)(wT, TT.gameSource)
    }

    function xT(TT, wT) {
      if (null === TT.gameSource || "" === TT.gameSource || null === wT) return !0;
      const NT = (0, yT.l)(wT) ? (0, yT.s)(wT) : null;
      return null !== NT && rT(TT, NT)
    }
  },
  42076: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(716),
      yT = NT(42081),
      rT = NT(39971);
    async function xT(TT) {
      const wT = await (0, yT.e)({
        Helmet: NT(42090),
        Chestplate: NT(42097),
        Gauntlets: NT(42100),
        Leggings: NT(42106),
        Boots: NT(42110)
      } [dT.c[TT]]);
      try {
        return (0, rT.l)(wT)
      } finally {
        wT.close()
      }
    }
    const YT = new class {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT.k;
        this.decode = TT, this.register = wT, this.decoded = new Map
      }
      warm() {
        for (let TT = 0; TT < dT.c.length; TT++) this.part(TT).catch((wT => {
          console.warn(`The grayscale armour ${dT.c[TT]} image didn't decode ahead of use`, wT)
        }))
      }
      async load(TT, wT) {
        const {
          width: NT,
          height: rT,
          pixels: xT
        } = await this.part(TT), YT = new ImageData(function(TT, wT) {
          const NT = new Uint8ClampedArray(TT.length);
          for (let dT = 0; dT < TT.length; dT += 4) NT[dT] = Math.round(TT[dT] * wT[0] / 255), NT[dT + 1] = Math.round(TT[dT + 1] * wT[1] / 255), NT[dT + 2] = Math.round(TT[dT + 2] * wT[2] / 255), NT[dT + 3] = TT[dT + 3];
          return NT
        }(xT, function(TT) {
          return [TT >>> 16 & 255, TT >>> 8 & 255, 255 & TT]
        }(wT)), NT, rT);
        let GT;
        try {
          GT = await createImageBitmap(YT, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (oT) {
          throw new yT.b("decode", `grayscale armour ${dT.c[TT]}`, {
            cause: oT
          })
        }
        return {
          id: this.register(GT),
          width: NT,
          height: rT
        }
      }
      part(TT) {
        const wT = this.decoded.get(TT);
        if (void 0 !== wT) return wT;
        const NT = this.decode(TT).catch((wT => {
          throw this.decoded.delete(TT), wT instanceof yT.b ? wT : new yT.b("decode", `grayscale armour ${dT.c[TT]}`, {
            cause: wT
          })
        }));
        return this.decoded.set(TT, NT), NT
      }
    }
  },
  42070: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      e: () => ST,
      h: () => hT,
      l: () => mT,
      m: () => RT
    });
    var dT = NT(39954),
      yT = NT(39950),
      rT = NT(42076),
      xT = NT(42081);
    const YT = 396,
      GT = 1,
      oT = 2,
      VT = 3,
      hT = {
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
      mT = {
        File: 0,
        Item: 1
      },
      WT = 0,
      BT = 1,
      FT = 2;

    function RT(TT) {
      const wT = (0, dT.q)();
      wT.catch((() => {}));
      let yT = null;
      return {
        glbUrl: TT,
        lifeformAtlasUrl: async TT => (await wT).lifeformAtlasUrl(TT),
        armourAtlasUrl: async () => (await NT.e(10).then((() => NT(37636)))).armourAtlasUrl,
        capeUrl: async TT => (await wT).capeUrl(TT),
        attachmentImageUrl: async TT => (await wT).attachmentImageUrl(TT),
        blockImageUrl: async TT => (await wT).blockImageUrl(TT),
        groupAtlasUrl: async TT => (await wT).groupAtlasUrl(TT),
        particleTextureUrl: async TT => (await wT).particleTextureUrl(TT),
        particleItemUrl: async TT => (yT ??= NT.e(50).then((() => NT(54453))).catch((TT => {
          throw yT = null, TT
        })), (await yT).particleItemUrl(TT))
      }
    }
    class ST {
      constructor(TT, wT) {
        var NT, YT, GT, oT, VT;
        let hT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = TT, this.onFailure = wT, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.kW = !1;
        const mT = null !== (NT = hT.pace) && void 0 !== NT ? NT : yT.g,
          WT = null !== (YT = hT.load) && void 0 !== YT ? YT : (TT, wT, NT) => (0, xT.f)(this, TT, hT.fetchImage, wT, NT);
        this.load = (TT, wT, NT) => mT((() => WT(TT, wT, NT))), this.release = null !== (GT = hT.release) && void 0 !== GT ? GT : TT => {
          (0, xT.o)(this, TT)
        }, this.fetchFile = null !== (oT = hT.fetchFile) && void 0 !== oT ? oT : TT => (0, dT.k)(TT), this.greyscaleArmour = null !== (VT = hT.greyscaleArmour) && void 0 !== VT ? VT : rT.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(TT, wT) {
        this.glbWrittenImages.set(TT, XT(wT))
      }
      glbTaken(TT, wT) {
        const NT = this.glbWrittenImages.get(TT);
        this.glbWrittenImages.delete(TT), wT && this.setGlbImages(TT, void 0 !== NT && NT.length > 0 ? NT : void 0)
      }
      setGlbImages(TT, wT) {
        var NT;
        this.glbTakenCount.set(TT, (null !== (NT = this.glbTakenCount.get(TT)) && void 0 !== NT ? NT : 0) + 1), void 0 === wT ? this.glbImages.delete(TT) : this.glbImages.set(TT, wT);
        const dT = [];
        for (const {
            key: yT
          }
          of this.loading.values()) yT.kind === hT.Glb && yT.word === TT && dT.push(yT);
        for (let yT = this.ready.length - 1; yT >= 0; yT--) {
          const {
            key: wT,
            id: NT
          } = this.ready[yT];
          wT.kind === hT.Glb && wT.word === TT && (this.ready.splice(yT, 1), null !== NT && (this.answered.delete(NT), this.release(NT)), dT.push(wT))
        }
        this.loadAgain(dT)
      }
      onEvent(TT) {
        if (this.kW) return;
        const wT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
        for (let NT = 0; NT + 8 <= TT.byteLength; NT += 8) {
          const TT = wT.getUint8(NT),
            dT = wT.getUint32(NT + 4, !0);
          if (TT === VT) {
            this.answered.delete(dT), this.release(dT);
            continue
          }
          const yT = {
            kind: wT.getUint8(NT + 1),
            index: wT.getUint8(NT + 2),
            word: dT
          };
          TT === GT ? this.want(yT) : TT === oT && this.loading.delete(AT(yT))
        }
      }
      reload(TT, wT) {
        const NT = NT => TT.includes(NT.kind) && (void 0 === wT || wT(NT)),
          dT = new Map;
        for (const yT of this.answered.values()) NT(yT) && dT.set(AT(yT), yT);
        for (const [yT, {
            key: rT
          }] of this.loading) NT(rT) && dT.set(yT, rT);
        this.loadAgain(dT.values())
      }
      loadAgain(TT) {
        for (const wT of TT) this.loading.delete(AT(wT)), this.want(wT)
      }
      drain(TT) {
        if (null !== TT)
          for (; this.ready.length > 0;) {
            if (!TT(YT, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.kW = !0, this.loading.clear(), this.ready.length = 0;
        for (const TT of this.answered.keys()) this.release(TT);
        this.answered.clear()
      }
      want(TT) {
        const wT = AT(TT);
        if (this.loading.has(wT)) return;
        const NT = {
          key: TT
        };
        this.loading.set(wT, NT), this.loadKey(TT).then((dT => {
          this.kW || this.loading.get(wT) !== NT ? this.release(dT.id) : (this.loading.delete(wT), this.answered.set(dT.id, TT), this.ready.push({
            record: MT(TT, WT, dT),
            key: TT,
            id: dT.id
          }))
        }), (dT => {
          if (this.kW || this.loading.get(wT) !== NT) return;
          this.loading.delete(wT), this.onFailure({
            key: TT,
            error: dT
          });
          const yT = dT instanceof xT.b && "decode" === dT.stage ? BT : FT;
          this.ready.push({
            record: MT(TT, yT, null),
            key: TT,
            id: null
          })
        }))
      }
      async loadKey(TT) {
        switch (TT.kind) {
          case hT.Glb:
            return this.load(await this.glbImage(TT), "none");
          case hT.LifeformAtlas:
            return this.load(DT(await this.sources.lifeformAtlasUrl(TT.word), TT), "none", !0);
          case hT.ArmourAtlas:
            return this.load(DT(await this.sources.armourAtlasUrl(), TT), "none");
          case hT.Cape:
            return this.load(DT(await this.sources.capeUrl(TT.word), TT), "none");
          case hT.AttachmentImage:
            return this.load(DT(await this.sources.attachmentImageUrl(TT.word), TT), "none");
          case hT.GroupAtlas:
            return this.load(DT(await this.sources.groupAtlasUrl(TT.word), TT), "none");
          case hT.BlockImage:
            return this.load(DT(await this.sources.blockImageUrl(TT.word), TT), "none");
          case hT.Particle: {
            const wT = await (TT.index === mT.Item ? this.sources.particleItemUrl(TT.word) : this.sources.particleTextureUrl(TT.word));
            return this.load(DT(wT, TT), "flipY")
          }
          case hT.GreyscaleArmour:
            return this.greyscaleArmour.load(TT.index, TT.word);
          default:
            throw new xT.b("fetch", `image kind ${TT.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(TT) {
        var wT;
        let NT = this.glbImages.get(TT.word);
        if (void 0 === NT) {
          const wT = this.glbTakenCount.get(TT.word),
            dT = DT(await this.sources.glbUrl(TT.word), TT);
          try {
            NT = XT(await this.fetchFile(dT))
          } catch (yT) {
            throw new xT.b("fetch", dT, {
              cause: yT
            })
          }
          this.glbTakenCount.get(TT.word) === wT && this.glbImages.set(TT.word, NT)
        }
        const dT = null === (wT = NT) || void 0 === wT ? void 0 : wT[TT.index];
        if (!dT) throw new xT.b("decode", `image ${TT.index} of file ${2147483647&TT.word}`, {
          cause: null
        });
        return dT
      }
    }

    function AT(TT) {
      let {
        kind: wT,
        index: NT,
        word: dT
      } = TT;
      return `${wT}:${NT}:${dT}`
    }

    function DT(TT, wT) {
      if (null === TT) throw new xT.b("fetch", `no URL for image ${AT(wT)}`, {
        cause: null
      });
      return TT
    }

    function MT(TT, wT, NT) {
      var dT, yT, rT;
      const xT = new Uint8Array(16),
        YT = new DataView(xT.buffer);
      return YT.setUint8(0, TT.kind), YT.setUint8(1, TT.index), YT.setUint8(2, wT), YT.setUint32(4, TT.word, !0), YT.setUint32(8, null !== (dT = null === NT || void 0 === NT ? void 0 : NT.id) && void 0 !== dT ? dT : 0, !0), YT.setUint16(12, Math.min(null !== (yT = null === NT || void 0 === NT ? void 0 : NT.width) && void 0 !== yT ? yT : 0, 65535), !0), YT.setUint16(14, Math.min(null !== (rT = null === NT || void 0 === NT ? void 0 : NT.height) && void 0 !== rT ? rT : 0, 65535), !0), xT
    }
    const uT = 1179937895,
      fT = 1313821514,
      kT = 5130562;

    function XT(TT) {
      var wT;
      const NT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
      if (TT.byteLength < 20 || NT.getUint32(0, !0) !== uT || NT.getUint32(16, !0) !== fT) return [];
      let dT, yT = 20 + NT.getUint32(12, !0);
      try {
        dT = JSON.parse((new TextDecoder).decode(TT.subarray(20, yT)))
      } catch {
        return []
      }
      for (; yT + 8 <= TT.byteLength && NT.getUint32(yT + 4, !0) !== kT;) yT += 8 + NT.getUint32(yT, !0);
      const rT = null !== (wT = dT.images) && void 0 !== wT ? wT : [];
      if (0 === rT.length || yT + 8 > TT.byteLength) return rT.map((() => null));
      const xT = TT.subarray(yT + 8, Math.min(TT.byteLength, yT + 8 + NT.getUint32(yT, !0)));
      return rT.map((TT => {
        var wT, NT, yT;
        const rT = void 0 === TT.bufferView || null === (wT = dT.bufferViews) || void 0 === wT ? void 0 : wT[TT.bufferView];
        if (!rT || 0 !== (null !== (NT = rT.buffer) && void 0 !== NT ? NT : 0) || void 0 === rT.byteLength) return null;
        const YT = null !== (yT = rT.byteOffset) && void 0 !== yT ? yT : 0,
          GT = YT + rT.byteLength;
        return GT <= xT.byteLength ? xT.slice(YT, GT) : null
      }))
    }
  },
  42119: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      f: () => rT,
      g: () => hT,
      i: () => xT
    });
    var dT = NT(42070),
      yT = NT(39954);
    const rT = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(TT) {
        this.change((() => {
          this.page = TT
        }))
      }
      setSessionFiles(TT) {
        const wT = void 0 !== this.session && void 0 === TT;
        if (this.change((() => {
            this.session = TT
          })), wT)
          for (const NT of [...this.pageListeners]) NT()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(TT) {
        return this.pageListeners.add(TT), () => {
          this.pageListeners.delete(TT)
        }
      }
      setFollower(TT) {
        this.follower = TT, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const TT of [...this.wantedListeners]) TT();
        this.startFollower()
      }
      onWanted(TT) {
        return this.wantedListeners.add(TT), () => {
          this.wantedListeners.delete(TT)
        }
      }
      onChange(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      startFollower() {
        const TT = this.follower;
        this.isWanted && null !== TT && (this.follower = null, TT((() => {
          this.follower = TT
        })))
      }
      change(TT) {
        const wT = this.current;
        if (TT(), this.current !== wT)
          for (const NT of this.listeners) NT()
      }
    };

    function xT(TT, wT) {
      return {
        ...TT,
        armourAtlasUrl: () => {
          var NT, dT;
          return null !== (NT = null === (dT = wT()) || void 0 === dT ? void 0 : dT.armourAtlasUrl()) && void 0 !== NT ? NT : TT.armourAtlasUrl()
        },
        lifeformAtlasUrl: NT => GT(wT(), (TT => TT.LIFEFORM_ATLAS_PATHS[NT]), (() => TT.lifeformAtlasUrl(NT))),
        groupAtlasUrl: NT => GT(wT(), (TT => TT.GROUP_ATLAS_PATHS[NT]), (() => TT.groupAtlasUrl(NT))),
        particleItemUrl: dT => oT(wT(), (async () => {
          const TT = await NT.e(50).then((() => NT(54453))).catch((() => null));
          return (null === TT || void 0 === TT ? void 0 : TT.particleItemSprite(dT)) || null
        }), (() => TT.particleItemUrl(dT))),
        blockImageUrl: NT => oT(wT(), (async () => {
          var TT, wT;
          return null !== (TT = null === (wT = await YT()) || void 0 === wT ? void 0 : wT.blockImageName(NT)) && void 0 !== TT ? TT : null
        }), (() => TT.blockImageUrl(NT)))
      }
    }

    function YT() {
      return (0, yT.q)().catch((() => null))
    }

    function GT(TT, wT, NT) {
      return oT(TT, (async () => {
        var TT;
        const NT = await YT(),
          dT = null === NT ? null : wT(NT),
          yT = null !== (TT = null === dT || void 0 === dT ? void 0 : dT.slice(dT.lastIndexOf("/") + 1)) && void 0 !== TT ? TT : null;
        return "Player_Atlas" === yT ? null : yT
      }), NT)
    }
    async function oT(TT, wT, NT) {
      if (null !== TT) {
        const NT = await wT(),
          dT = null === NT ? null : TT.textureUrl(NT);
        if (null !== dT) return dT
      }
      return NT()
    }
    const VT = 0;

    function hT(TT) {
      const wT = [dT.h.ArmourAtlas, dT.h.LifeformAtlas, dT.h.GroupAtlas, dT.h.BlockImage, dT.h.Particle];
      TT.reload(wT, (TT => {
        switch (TT.kind) {
          case dT.h.Particle:
            return TT.index === dT.l.Item;
          case dT.h.LifeformAtlas:
            return TT.word !== VT;
          default:
            return !0
        }
      }))
    }
  },
  42016: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      e: () => YT,
      h: () => yT,
      i: () => rT
    });
    const dT = 1e3;

    function yT() {
      GT((() => {
        window.location.reload()
      }))
    }

    function rT() {
      return new Promise((() => {}))
    }

    function xT(TT) {
      GT((() => {
        window.location.replace(TT(window.location.href))
      }))
    }

    function YT(TT) {
      Promise.resolve().then((() => NT(129))).then((wT => {
        let {
          currentUrl: NT
        } = wT;
        xT((() => NT.mergeSearchParamsInto(TT)))
      }), (() => {
        xT((() => TT))
      }))
    }

    function GT(TT) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => NT(2230))).then((wT => {
        let {
          prepareForUnloadWithoutConfirmation: NT
        } = wT;
        try {
          NT()
        } catch (dT) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", dT), window.onbeforeunload = null
        }
        TT()
      }), (() => {
        window.onbeforeunload = null, TT()
      })) : TT()
    }
  },
  39583: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => DT,
      f: () => mT,
      g: () => RT,
      j: () => BT,
      l: () => WT,
      p: () => MT,
      s: () => ST,
      u: () => AT,
      y: () => FT
    });
    var dT = NT(6667);
    const yT = 30,
      rT = 4;
    let xT = 0,
      YT = [],
      GT = !1,
      oT = !1,
      VT = Number.NEGATIVE_INFINITY,
      hT = [];

    function mT() {
      0 === xT && (GT = !1, oT = !1), xT++;
      let TT = !1;
      return () => {
        TT || (TT = !0, xT--)
      }
    }

    function WT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yT;
      xT + YT.length === 0 && (GT = !1);
      const wT = {
        fps: TT
      };
      return YT.push(wT), () => {
        const TT = YT.indexOf(wT);
        TT >= 0 && YT.splice(TT, 1)
      }
    }

    function BT(TT) {
      TT && (oT = !0)
    }

    function FT() {
      return oT
    }

    function RT(TT) {
      GT = TT
    }

    function ST() {
      return xT > 0
    }

    function AT(TT) {
      return (0, dT.c)(TT), !(xT + YT.length > 0 && (GT || TT - VT < 1e3 / Math.min(xT > 0 ? yT : 1 / 0, ...YT.map((TT => TT.fps))) - rT)) && (VT = TT, !0)
    }

    function DT(TT) {
      return hT.push(TT), () => {
        hT = hT.filter((wT => wT !== TT))
      }
    }

    function MT() {
      if (0 === hT.length) return;
      const TT = hT;
      hT = [];
      for (const NT of TT) try {
        NT()
      } catch (wT) {
        console.warn("[bloxd-previews] an after-draw callback threw", wT)
      }
    }
  },
  42025: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => fT,
      d: () => mT,
      f: () => DT,
      h: () => uT,
      l: () => MT,
      n: () => kT
    });
    var dT = NT(854),
      yT = NT(26),
      rT = NT(32),
      xT = NT(5499),
      YT = NT(1553),
      GT = NT(37266),
      oT = NT(955),
      VT = NT(120),
      hT = NT(846);

    function mT() {
      var TT;
      const wT = (0, xT.E)(),
        NT = function(TT, wT) {
          return {
            sampleCount: TT.antiAliasing ? 4 : 1,
            n: (0, xT.t)(TT.pixelScale, wT),
            pixelated: (0, xT.r)(TT.pixelSmoothing)
          }
        }(yT.b.get("clientEscMenuOptions"), wT);
      return NT.sampleCount > 1 && (0, GT.b)() && (NT.sampleCount = 1), NT.n = null !== (TT = (0, GT.p)()) && void 0 !== TT ? TT : NT.n, dT.i.includes((0, VT.getSoftwareRenderer)()) && (NT.sampleCount = 1, NT.n = Math.max(NT.n, (0, xT.t)(hT.p.pixelScale, wT))), NT
    }
    let WT = null,
      BT = null;
    const FT = new Set;
    let RT = null;

    function ST() {
      for (const TT of FT) TT()
    }

    function AT() {
      if (null === WT) {
        const TT = document.createElement("div");
        TT.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", TT.setAttribute("aria-hidden", "true"), document.body.append(TT), BT = TT, WT = new xT.e(TT, ST)
      }
      return WT
    }

    function DT(TT) {
      const wT = (0, xT.k)(),
        [NT, dT] = AT().size(wT);
      return (0, xT.i)(NT, dT, wT, TT.n)
    }

    function MT(TT) {
      var wT, NT, dT, yT;
      const rT = (0, xT.k)(),
        [GT, oT] = AT().size(rT);
      if (GT <= 0 || oT <= 0) return null;
      const VT = (0, xT.i)(GT, oT, rT, mT().n);
      return (0, xT.h)(TT, VT), TT.style.left = `${null!==(wT=null===(NT=RT)||void 0===NT?void 0:NT.rect.left)&&void 0!==wT?wT:0}px`, TT.style.top = `${null!==(dT=null===(yT=RT)||void 0===yT?void 0:yT.rect.top)&&void 0!==dT?dT:0}px`, (0, YT.lb)(TT.style, RT), VT
    }

    function uT(TT) {
      RT = TT, AT(), (0, YT.db)(BT.style, TT, ""), ST()
    }

    function fT(TT, wT) {
      TT.style.imageRendering = (0, xT.G)(wT.pixelated)
    }

    function kT(TT, wT) {
      const NT = (0, rT.i)("appManagerUpdated|clientEscMenuOptions", (() => {
          fT(TT, mT()), wT()
        })),
        dT = (0, GT.B)(wT),
        yT = (0, oT.s)(wT);
      return AT(), FT.add(wT), () => {
        NT(), dT(), yT(), FT.delete(wT)
      }
    }
  },
  42128: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(42130),
      yT = NT(42119);
    const rT = new class {
      constructor(TT) {
        this.pack = TT, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, TT.onWanted((() => {
          this.release()
        }))
      }
      setGame(TT) {
        if (void 0 === TT && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const wT = this.inGame();
        if (this.game = TT, this.update(), this.inGame() !== wT)
          for (const NT of this.gameListeners) NT()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(TT) {
        return this.gameListeners.add(TT), () => {
          this.gameListeners.delete(TT)
        }
      }
      unwantedLeave(TT) {
        TT && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(TT) {
        null !== TT && TT === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const TT = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, TT && this.setGame(void 0)
      }
      setSettled(TT) {
        this.settle = TT, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, dT.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(yT.f)
  },
  42081: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      d: () => fT,
      e: () => VT,
      f: () => eT,
      j: () => WT,
      k: () => gT,
      n: () => bT,
      o: () => ET,
      r: () => iT,
      s: () => lT
    });
    var dT = NT(3213),
      yT = NT(5456);
    const rT = 8388608,
      xT = 65536;
    const YT = 1e3,
      GT = 3e4;
    class oT extends Error {
      constructor(TT, wT, NT) {
        super(`${"fetch"===TT?"fetching":"decoding"} ${wT} failed`, NT), this.stage = TT, this.source = wT, this.name = "ShellImageError"
      }
    }
    async function VT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.L,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return BT(await hT(TT, wT), "string" === typeof TT ? TT : null, NT)
    }
    async function hT(TT, wT) {
      if ("string" !== typeof TT) return TT;
      try {
        return await wT(TT)
      } catch (NT) {
        throw new oT("fetch", TT, {
          cause: NT
        })
      }
    }
    let mT = null;

    function WT(TT) {
      mT = TT
    }
    async function BT(TT, wT, NT) {
      const dT = mT,
        yT = null === dT ? 0 : performance.now();
      let rT, xT = 0;
      try {
        const wT = new Blob([TT.slice()], {
            type: "image/png"
          }),
          yT = createImageBitmap(wT, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: NT
          });
        xT = null === dT ? 0 : performance.now(), rT = await yT
      } catch (YT) {
        throw new oT("decode", null !== wT && void 0 !== wT ? wT : `${TT.byteLength} bytes`, {
          cause: YT
        })
      }
      if (null !== dT) try {
        dT({
          url: wT,
          bytes: TT.byteLength,
          width: rT.width,
          height: rT.height,
          startMs: yT,
          returnedMs: xT,
          resolvedMs: performance.now()
        })
      } catch (GT) {
        console.warn("an image decode listener threw", GT)
      }
      return rT
    }
    let FT = null;
    const RT = new Map;
    let ST = 1;
    const AT = new Map,
      DT = new Map,
      MT = new Map;
    let uT = null;

    function fT(TT) {
      var wT;
      if (FT = TT, null !== TT) {
        null === (wT = TT.BTT) || void 0 === wT || wT.call(TT, UT);
        for (const [wT, NT] of RT) kT(TT, wT, NT);
        RT.clear()
      }
    }

    function kT(TT, wT, NT) {
      AT.has(wT) && void 0 !== TT.ATT ? TT.ATT(wT, NT) : TT.FTT(wT, NT)
    }

    function XT(TT, wT) {
      FT ? kT(FT, TT, wT) : RT.set(TT, wT)
    }

    function UT(TT) {
      const wT = AT.get(TT);
      void 0 === wT || wT.decoding || (wT.decoding = !0, BT(wT.bytes, wT.url, wT.orientation).then((NT => {
        wT.decoding = !1, AT.get(TT) === wT ? (wT.failures = 0, XT(TT, NT)) : NT.close()
      }), (NT => {
        wT.decoding = !1, wT.failures++, 1 === wT.failures && console.warn(`shellImages: decoding image ${TT} again failed; trying again until it decodes`, NT), setTimeout((() => {
          UT(TT)
        }), Math.min(YT * 2 ** (wT.failures - 1), GT))
      })))
    }

    function lT() {
      var TT;
      return "function" === typeof(null === (TT = FT) || void 0 === TT ? void 0 : TT.RNT)
    }

    function bT(TT, wT, NT) {
      const dT = FT;
      if (void 0 === (null === dT || void 0 === dT ? void 0 : dT.RNT)) return null;
      const yT = ST++;
      return dT.RNT(yT, wT, NT, TT), yT
    }

    function gT(TT) {
      const wT = ST++;
      return XT(wT, TT), wT
    }
    async function eT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dT.L,
        yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        rT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (rT && "string" === typeof wT && function() {
          if (null === uT) {
            if ("undefined" === typeof window) return !1;
            let TT = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === TT) try {
              TT = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            uT = "off" !== TT
          }
          return uT
        }()) {
        const dT = function(TT, wT, NT, dT) {
          const yT = `${NT} ${TT}`,
            rT = DT.get(yT);
          if (void 0 === rT) {
            const rT = {
              key: yT,
              holders: new Set([dT]),
              loaded: LT(TT, wT, NT, !0)
            };
            return DT.set(yT, rT), rT.loaded.then((TT => {
              MT.set(TT.id, rT)
            }), (() => {
              DT.get(yT) === rT && DT.delete(yT)
            })), rT.loaded
          }
          if (rT.holders.has(dT)) return null;
          return rT.holders.add(dT), rT.loaded.catch((() => LT(TT, wT, NT, !0)))
        }(wT, NT, yT, TT);
        if (null !== dT) return dT
      }
      return LT(wT, NT, yT, rT)
    }
    async function LT(TT, wT, NT, dT) {
      const YT = "string" === typeof TT ? TT : null,
        GT = await hT(TT, wT),
        oT = await BT(GT, YT, NT),
        {
          width: VT,
          height: mT
        } = oT,
        WT = ST++;
      return dT && VT * mT * 4 >= ((0, yT.k)() ? xT : rT) && AT.set(WT, {
        bytes: GT.slice(),
        url: YT,
        orientation: NT,
        decoding: !1,
        failures: 0
      }), XT(WT, oT), {
        id: WT,
        width: VT,
        height: mT
      }
    }

    function ET(TT, wT) {
      const NT = MT.get(wT);
      void 0 !== NT && (!NT.holders.delete(TT) || NT.holders.size > 0) || cT(wT)
    }

    function iT(TT) {
      const wT = MT.get(TT);
      void 0 !== wT && wT.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${TT} is shared: releaseHeldImage releases it once its last holder does`) : cT(TT)
    }

    function cT(TT) {
      var wT;
      const NT = MT.get(TT);
      void 0 !== NT && (MT.delete(TT), DT.get(NT.key) === NT && DT.delete(NT.key)), AT.delete(TT);
      const dT = RT.get(TT);
      if (dT) return dT.close(), void RT.delete(TT);
      null === (wT = FT) || void 0 === wT || wT.DTT(TT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);