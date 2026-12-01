export const id = 258;
export const ids = [258];
export const modules = {
  43597: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      h: () => vF
    });
    var HF = pF(2443),
      oF = pF(1200);

    function vF(FF, jF) {
      return null !== FF.gameSource && (0, HF.p)(jF, FF.gameSource)
    }

    function WF(FF, jF) {
      if (null === FF.gameSource || "" === FF.gameSource || null === jF) return !0;
      const pF = (0, oF.k)(jF) ? (0, oF.m)(jF) : null;
      return null !== pF && vF(FF, pF)
    }
  },
  43574: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(640),
      oF = pF(43582),
      vF = pF(38645);
    async function WF(FF) {
      const jF = await (0, oF.j)({
        Helmet: pF(40272),
        Chestplate: pF(40277),
        Gauntlets: pF(40295),
        Leggings: pF(40284),
        Boots: pF(40290)
      } [HF.b[FF]]);
      try {
        return (0, vF.n)(jF)
      } finally {
        jF.close()
      }
    }
    const tF = new class {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF.q;
        this.decode = FF, this.register = jF, this.decoded = new Map
      }
      warm() {
        for (let FF = 0; FF < HF.b.length; FF++) this.part(FF).catch((jF => {
          console.warn(`The grayscale armour ${HF.b[FF]} image didn't decode ahead of use`, jF)
        }))
      }
      async load(FF, jF) {
        const {
          width: pF,
          height: vF,
          pixels: WF
        } = await this.part(FF), tF = new ImageData(function(FF, jF) {
          const pF = new Uint8ClampedArray(FF.length);
          for (let HF = 0; HF < FF.length; HF += 4) pF[HF] = Math.round(FF[HF] * jF[0] / 255), pF[HF + 1] = Math.round(FF[HF + 1] * jF[1] / 255), pF[HF + 2] = Math.round(FF[HF + 2] * jF[2] / 255), pF[HF + 3] = FF[HF + 3];
          return pF
        }(WF, function(FF) {
          return [FF >>> 16 & 255, FF >>> 8 & 255, 255 & FF]
        }(jF)), pF, vF);
        let KF;
        try {
          KF = await createImageBitmap(tF, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (zF) {
          throw new oF.d("decode", `grayscale armour ${HF.b[FF]}`, {
            cause: zF
          })
        }
        return {
          id: this.register(KF),
          width: pF,
          height: vF
        }
      }
      part(FF) {
        const jF = this.decoded.get(FF);
        if (void 0 !== jF) return jF;
        const pF = this.decode(FF).catch((jF => {
          throw this.decoded.delete(FF), jF instanceof oF.d ? jF : new oF.d("decode", `grayscale armour ${HF.b[FF]}`, {
            cause: jF
          })
        }));
        return this.decoded.set(FF, pF), pF
      }
    }
  },
  43565: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => ZF,
      h: () => CF,
      i: () => qF,
      j: () => sF
    });
    var HF = pF(38637),
      oF = pF(43574),
      vF = pF(43582);
    const WF = 396,
      tF = 1,
      KF = 2,
      zF = 3,
      CF = {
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
      qF = {
        File: 0,
        Item: 1
      },
      gF = 0,
      iF = 1,
      lF = 2;

    function sF(FF) {
      const jF = (0, HF.k)();
      jF.catch((() => {}));
      let oF = null;
      return {
        glbUrl: FF,
        lifeformAtlasUrl: async FF => (await jF).lifeformAtlasUrl(FF),
        armourAtlasUrl: async () => (await pF.e(249).then((() => pF(36255)))).armourAtlasUrl,
        capeUrl: async FF => (await jF).capeUrl(FF),
        attachmentImageUrl: async FF => (await jF).attachmentImageUrl(FF),
        blockImageUrl: async FF => (await jF).blockImageUrl(FF),
        groupAtlasUrl: async FF => (await jF).groupAtlasUrl(FF),
        particleTextureUrl: async FF => (await jF).particleTextureUrl(FF),
        particleItemUrl: async FF => (oF ??= pF.e(48).then((() => pF(56096))).catch((FF => {
          throw oF = null, FF
        })), (await oF).particleItemUrl(FF))
      }
    }
    class ZF {
      constructor(FF, jF) {
        var pF, WF, tF, KF;
        let zF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = FF, this.onFailure = jF, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.xl = !1, this.load = null !== (pF = zF.load) && void 0 !== pF ? pF : (FF, jF, pF) => (0, vF.n)(FF, zF.fetchImage, jF, pF), this.release = null !== (WF = zF.release) && void 0 !== WF ? WF : vF.s, this.fetchFile = null !== (tF = zF.fetchFile) && void 0 !== tF ? tF : FF => (0, HF.f)(FF), this.greyscaleArmour = null !== (KF = zF.greyscaleArmour) && void 0 !== KF ? KF : oF.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(FF, jF) {
        this.glbWrittenImages.set(FF, OF(jF))
      }
      glbTaken(FF, jF) {
        const pF = this.glbWrittenImages.get(FF);
        this.glbWrittenImages.delete(FF), jF && this.setGlbImages(FF, void 0 !== pF && pF.length > 0 ? pF : void 0)
      }
      setGlbImages(FF, jF) {
        var pF;
        this.glbTakenCount.set(FF, (null !== (pF = this.glbTakenCount.get(FF)) && void 0 !== pF ? pF : 0) + 1), void 0 === jF ? this.glbImages.delete(FF) : this.glbImages.set(FF, jF);
        const HF = [];
        for (const {
            key: oF
          }
          of this.loading.values()) oF.kind === CF.Glb && oF.word === FF && HF.push(oF);
        for (let oF = this.ready.length - 1; oF >= 0; oF--) {
          const {
            key: jF,
            id: pF
          } = this.ready[oF];
          jF.kind === CF.Glb && jF.word === FF && (this.ready.splice(oF, 1), null !== pF && (this.answered.delete(pF), this.release(pF)), HF.push(jF))
        }
        this.loadAgain(HF)
      }
      onEvent(FF) {
        if (this.xl) return;
        const jF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
        for (let pF = 0; pF + 8 <= FF.byteLength; pF += 8) {
          const FF = jF.getUint8(pF),
            HF = jF.getUint32(pF + 4, !0);
          if (FF === zF) {
            this.answered.delete(HF), this.release(HF);
            continue
          }
          const oF = {
            kind: jF.getUint8(pF + 1),
            index: jF.getUint8(pF + 2),
            word: HF
          };
          FF === tF ? this.want(oF) : FF === KF && this.loading.delete(yF(oF))
        }
      }
      reload(FF, jF) {
        const pF = pF => FF.includes(pF.kind) && (void 0 === jF || jF(pF)),
          HF = new Map;
        for (const oF of this.answered.values()) pF(oF) && HF.set(yF(oF), oF);
        for (const [oF, {
            key: vF
          }] of this.loading) pF(vF) && HF.set(oF, vF);
        this.loadAgain(HF.values())
      }
      loadAgain(FF) {
        for (const jF of FF) this.loading.delete(yF(jF)), this.want(jF)
      }
      drain(FF) {
        if (null !== FF)
          for (; this.ready.length > 0;) {
            if (!FF(WF, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.xl = !0, this.loading.clear(), this.ready.length = 0;
        for (const FF of this.answered.keys()) this.release(FF);
        this.answered.clear()
      }
      want(FF) {
        const jF = yF(FF);
        if (this.loading.has(jF)) return;
        const pF = {
          key: FF
        };
        this.loading.set(jF, pF), this.loadKey(FF).then((HF => {
          this.xl || this.loading.get(jF) !== pF ? this.release(HF.id) : (this.loading.delete(jF), this.answered.set(HF.id, FF), this.ready.push({
            record: RF(FF, gF, HF),
            key: FF,
            id: HF.id
          }))
        }), (HF => {
          if (this.xl || this.loading.get(jF) !== pF) return;
          this.loading.delete(jF), this.onFailure({
            key: FF,
            error: HF
          });
          const oF = HF instanceof vF.d && "decode" === HF.stage ? iF : lF;
          this.ready.push({
            record: RF(FF, oF, null),
            key: FF,
            id: null
          })
        }))
      }
      async loadKey(FF) {
        switch (FF.kind) {
          case CF.Glb:
            return this.load(await this.glbImage(FF), "none");
          case CF.LifeformAtlas:
            return this.load(JF(await this.sources.lifeformAtlasUrl(FF.word), FF), "none", !0);
          case CF.ArmourAtlas:
            return this.load(JF(await this.sources.armourAtlasUrl(), FF), "none");
          case CF.Cape:
            return this.load(JF(await this.sources.capeUrl(FF.word), FF), "none");
          case CF.AttachmentImage:
            return this.load(JF(await this.sources.attachmentImageUrl(FF.word), FF), "none");
          case CF.GroupAtlas:
            return this.load(JF(await this.sources.groupAtlasUrl(FF.word), FF), "none");
          case CF.BlockImage:
            return this.load(JF(await this.sources.blockImageUrl(FF.word), FF), "none");
          case CF.Particle: {
            const jF = await (FF.index === qF.Item ? this.sources.particleItemUrl(FF.word) : this.sources.particleTextureUrl(FF.word));
            return this.load(JF(jF, FF), "flipY")
          }
          case CF.GreyscaleArmour:
            return this.greyscaleArmour.load(FF.index, FF.word);
          default:
            throw new vF.d("fetch", `image kind ${FF.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(FF) {
        var jF;
        let pF = this.glbImages.get(FF.word);
        if (void 0 === pF) {
          const jF = this.glbTakenCount.get(FF.word),
            HF = JF(await this.sources.glbUrl(FF.word), FF);
          try {
            pF = OF(await this.fetchFile(HF))
          } catch (oF) {
            throw new vF.d("fetch", HF, {
              cause: oF
            })
          }
          this.glbTakenCount.get(FF.word) === jF && this.glbImages.set(FF.word, pF)
        }
        const HF = null === (jF = pF) || void 0 === jF ? void 0 : jF[FF.index];
        if (!HF) throw new vF.d("decode", `image ${FF.index} of file ${2147483647&FF.word}`, {
          cause: null
        });
        return HF
      }
    }

    function yF(FF) {
      let {
        kind: jF,
        index: pF,
        word: HF
      } = FF;
      return `${jF}:${pF}:${HF}`
    }

    function JF(FF, jF) {
      if (null === FF) throw new vF.d("fetch", `no URL for image ${yF(jF)}`, {
        cause: null
      });
      return FF
    }

    function RF(FF, jF, pF) {
      var HF, oF, vF;
      const WF = new Uint8Array(16),
        tF = new DataView(WF.buffer);
      return tF.setUint8(0, FF.kind), tF.setUint8(1, FF.index), tF.setUint8(2, jF), tF.setUint32(4, FF.word, !0), tF.setUint32(8, null !== (HF = null === pF || void 0 === pF ? void 0 : pF.id) && void 0 !== HF ? HF : 0, !0), tF.setUint16(12, Math.min(null !== (oF = null === pF || void 0 === pF ? void 0 : pF.width) && void 0 !== oF ? oF : 0, 65535), !0), tF.setUint16(14, Math.min(null !== (vF = null === pF || void 0 === pF ? void 0 : pF.height) && void 0 !== vF ? vF : 0, 65535), !0), WF
    }
    const DF = 1179937895,
      hF = 1313821514,
      bF = 5130562;

    function OF(FF) {
      var jF;
      const pF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      if (FF.byteLength < 20 || pF.getUint32(0, !0) !== DF || pF.getUint32(16, !0) !== hF) return [];
      let HF, oF = 20 + pF.getUint32(12, !0);
      try {
        HF = JSON.parse((new TextDecoder).decode(FF.subarray(20, oF)))
      } catch {
        return []
      }
      for (; oF + 8 <= FF.byteLength && pF.getUint32(oF + 4, !0) !== bF;) oF += 8 + pF.getUint32(oF, !0);
      const vF = null !== (jF = HF.images) && void 0 !== jF ? jF : [];
      if (0 === vF.length || oF + 8 > FF.byteLength) return vF.map((() => null));
      const WF = FF.subarray(oF + 8, Math.min(FF.byteLength, oF + 8 + pF.getUint32(oF, !0)));
      return vF.map((FF => {
        var jF, pF, oF;
        const vF = void 0 === FF.bufferView || null === (jF = HF.bufferViews) || void 0 === jF ? void 0 : jF[FF.bufferView];
        if (!vF || 0 !== (null !== (pF = vF.buffer) && void 0 !== pF ? pF : 0) || void 0 === vF.byteLength) return null;
        const tF = null !== (oF = vF.byteOffset) && void 0 !== oF ? oF : 0,
          KF = tF + vF.byteLength;
        return KF <= WF.byteLength ? WF.slice(tF, KF) : null
      }))
    }
  },
  43589: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      d: () => vF,
      f: () => qF,
      j: () => WF
    });
    var HF = pF(43565),
      oF = pF(38637);
    const vF = new class {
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
        const jF = void 0 !== this.session && void 0 === FF;
        if (this.change((() => {
            this.session = FF
          })), jF)
          for (const pF of [...this.pageListeners]) pF()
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
        const jF = this.current;
        if (FF(), this.current !== jF)
          for (const pF of this.listeners) pF()
      }
    };

    function WF(FF, jF) {
      return {
        ...FF,
        armourAtlasUrl: () => {
          var pF, HF;
          return null !== (pF = null === (HF = jF()) || void 0 === HF ? void 0 : HF.armourAtlasUrl()) && void 0 !== pF ? pF : FF.armourAtlasUrl()
        },
        lifeformAtlasUrl: pF => KF(jF(), (FF => FF.LIFEFORM_ATLAS_PATHS[pF]), (() => FF.lifeformAtlasUrl(pF))),
        groupAtlasUrl: pF => KF(jF(), (FF => FF.GROUP_ATLAS_PATHS[pF]), (() => FF.groupAtlasUrl(pF))),
        particleItemUrl: HF => zF(jF(), (async () => {
          const FF = await pF.e(48).then((() => pF(56096))).catch((() => null));
          return (null === FF || void 0 === FF ? void 0 : FF.particleItemSprite(HF)) || null
        }), (() => FF.particleItemUrl(HF))),
        blockImageUrl: pF => zF(jF(), (async () => {
          var FF, jF;
          return null !== (FF = null === (jF = await tF()) || void 0 === jF ? void 0 : jF.blockImageName(pF)) && void 0 !== FF ? FF : null
        }), (() => FF.blockImageUrl(pF)))
      }
    }

    function tF() {
      return (0, oF.k)().catch((() => null))
    }

    function KF(FF, jF, pF) {
      return zF(FF, (async () => {
        var FF;
        const pF = await tF(),
          HF = null === pF ? null : jF(pF),
          oF = null !== (FF = null === HF || void 0 === HF ? void 0 : HF.slice(HF.lastIndexOf("/") + 1)) && void 0 !== FF ? FF : null;
        return "Player_Atlas" === oF ? null : oF
      }), pF)
    }
    async function zF(FF, jF, pF) {
      if (null !== FF) {
        const pF = await jF(),
          HF = null === pF ? null : FF.textureUrl(pF);
        if (null !== HF) return HF
      }
      return pF()
    }
    const CF = 0;

    function qF(FF) {
      const jF = [HF.h.ArmourAtlas, HF.h.LifeformAtlas, HF.h.GroupAtlas, HF.h.BlockImage, HF.h.Particle];
      FF.reload(jF, (FF => {
        switch (FF.kind) {
          case HF.h.Particle:
            return FF.index === HF.i.Item;
          case HF.h.LifeformAtlas:
            return FF.word !== CF;
          default:
            return !0
        }
      }))
    }
  },
  43490: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      e: () => tF,
      h: () => oF,
      i: () => vF
    });
    const HF = 1e3;

    function oF() {
      KF((() => {
        window.location.reload()
      }))
    }

    function vF() {
      return new Promise((() => {}))
    }

    function WF(FF) {
      KF((() => {
        window.location.replace(FF(window.location.href))
      }))
    }

    function tF(FF) {
      Promise.resolve().then((() => pF(95))).then((jF => {
        let {
          currentUrl: pF
        } = jF;
        WF((() => pF.mergeSearchParamsInto(FF)))
      }), (() => {
        WF((() => FF))
      }))
    }

    function KF(FF) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => pF(2007))).then((jF => {
        let {
          prepareForUnloadWithoutConfirmation: pF
        } = jF;
        try {
          pF()
        } catch (HF) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", HF), window.onbeforeunload = null
        }
        FF()
      }), (() => {
        window.onbeforeunload = null, FF()
      })) : FF()
    }
  },
  43461: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      f: () => zF
    });
    var HF = pF(38291),
      oF = pF(43448),
      vF = pF(5517),
      WF = pF(317),
      tF = pF(38493);
    async function KF(FF, jF) {
      return await Promise.all([(0, vF.j)(void 0, !0), (0, WF.n)()]), (0, HF.r)(FF, oF.g, {
        ...jF,
        memoryMaximumBytes: (0, tF.j)()
      })
    }
    async function zF() {
      return await (0, vF.j)(void 0, !0), (0, HF.v)((0, tF.j)())
    }
  },
  38305: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => ZF,
      f: () => CF,
      g: () => iF,
      i: () => qF,
      k: () => yF,
      o: () => lF,
      p: () => sF,
      s: () => gF
    });
    const HF = 30,
      oF = 4;
    let vF = 0,
      WF = !1,
      tF = !1,
      KF = Number.NEGATIVE_INFINITY,
      zF = [];

    function CF() {
      0 === vF && (WF = !1, tF = !1), vF++;
      let FF = !1;
      return () => {
        FF || (FF = !0, vF--)
      }
    }

    function qF(FF) {
      FF && (tF = !0)
    }

    function gF() {
      return tF
    }

    function iF(FF) {
      WF = FF
    }

    function lF() {
      return vF > 0
    }

    function sF(FF) {
      return !(vF > 0 && (WF || FF - KF < 1e3 / HF - oF)) && (KF = FF, !0)
    }

    function ZF(FF) {
      return zF.push(FF), () => {
        zF = zF.filter((jF => jF !== FF))
      }
    }

    function yF() {
      if (0 === zF.length) return;
      const FF = zF;
      zF = [];
      for (const pF of FF) try {
        pF()
      } catch (jF) {
        console.warn("[bloxd-previews] an after-draw callback threw", jF)
      }
    }
  },
  43503: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => bF,
      f: () => gF,
      i: () => RF,
      j: () => hF,
      k: () => DF,
      n: () => OF
    });
    var HF = pF(160),
      oF = pF(20),
      vF = pF(23),
      WF = pF(4223),
      tF = pF(1446),
      KF = pF(35959),
      zF = pF(284),
      CF = pF(84),
      qF = pF(158);

    function gF() {
      var FF;
      const jF = (0, WF.M)(),
        pF = function(FF, jF) {
          return {
            sampleCount: FF.antiAliasing ? 4 : 1,
            n: (0, WF.C)(FF.pixelScale, jF),
            pixelated: (0, WF.y)(FF.pixelSmoothing)
          }
        }(oF.e.get("clientEscMenuOptions"), jF);
      return pF.sampleCount > 1 && (0, KF.b)() && (pF.sampleCount = 1), pF.n = null !== (FF = (0, KF.o)()) && void 0 !== FF ? FF : pF.n, HF.i.includes((0, CF.getSoftwareRenderer)()) && (pF.sampleCount = 1, pF.n = Math.max(pF.n, (0, WF.C)(qF.o.pixelScale, jF))), pF
    }
    let iF = null,
      lF = null;
    const sF = new Set;
    let ZF = null;

    function yF() {
      for (const FF of sF) FF()
    }

    function JF() {
      if (null === iF) {
        const FF = document.createElement("div");
        FF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", FF.setAttribute("aria-hidden", "true"), document.body.append(FF), lF = FF, iF = new WF.e(FF, yF)
      }
      return iF
    }

    function RF(FF) {
      const jF = (0, WF.o)(),
        [pF, HF] = JF().size(jF);
      return (0, WF.j)(pF, HF, jF, FF.n)
    }

    function DF(FF) {
      var jF, pF, HF, oF;
      const vF = (0, WF.o)(),
        [KF, zF] = JF().size(vF);
      if (KF <= 0 || zF <= 0) return null;
      const CF = (0, WF.j)(KF, zF, vF, gF().n);
      return (0, WF.g)(FF, CF), FF.style.left = `${null!==(jF=null===(pF=ZF)||void 0===pF?void 0:pF.rect.left)&&void 0!==jF?jF:0}px`, FF.style.top = `${null!==(HF=null===(oF=ZF)||void 0===oF?void 0:oF.rect.top)&&void 0!==HF?HF:0}px`, (0, tF.hb)(FF.style, ZF), CF
    }

    function hF(FF) {
      ZF = FF, JF(), (0, tF.Y)(lF.style, FF, ""), yF()
    }

    function bF(FF, jF) {
      FF.style.imageRendering = (0, WF.P)(jF.pixelated)
    }

    function OF(FF, jF) {
      const pF = (0, vF.p)("appManagerUpdated|clientEscMenuOptions", (() => {
          bF(FF, gF()), jF()
        })),
        HF = (0, KF.C)(jF),
        oF = (0, zF.q)(jF);
      return JF(), sF.add(jF), () => {
        pF(), HF(), oF(), sF.delete(jF)
      }
    }
  },
  43593: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(43597),
      oF = pF(43589);
    const vF = new class {
      constructor(FF) {
        this.pack = FF, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, FF.onWanted((() => {
          this.release()
        }))
      }
      setGame(FF) {
        if (void 0 === FF && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const jF = this.inGame();
        if (this.game = FF, this.update(), this.inGame() !== jF)
          for (const pF of this.gameListeners) pF()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, HF.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(oF.d)
  },
  43582: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      g: () => sF,
      j: () => KF,
      n: () => DF,
      q: () => RF,
      s: () => hF
    });
    var HF = pF(2533);
    const oF = 8388608,
      vF = 1e3,
      WF = 3e4;
    class tF extends Error {
      constructor(FF, jF, pF) {
        super(`${"fetch"===FF?"fetching":"decoding"} ${jF} failed`, pF), this.stage = FF, this.source = jF, this.name = "ShellImageError"
      }
    }
    async function KF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.J,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return CF(await zF(FF, jF), "string" === typeof FF ? FF : null, pF)
    }
    async function zF(FF, jF) {
      if ("string" !== typeof FF) return FF;
      try {
        return await jF(FF)
      } catch (pF) {
        throw new tF("fetch", FF, {
          cause: pF
        })
      }
    }
    async function CF(FF, jF, pF) {
      try {
        const jF = new Blob([FF.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(jF, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: pF
        })
      } catch (HF) {
        throw new tF("decode", null !== jF && void 0 !== jF ? jF : `${FF.byteLength} bytes`, {
          cause: HF
        })
      }
    }
    let qF = null;
    const gF = new Map;
    let iF = 1;
    const lF = new Map;

    function sF(FF) {
      var jF;
      if (qF = FF, null !== FF) {
        null === (jF = FF.bvF) || void 0 === jF || jF.call(FF, JF);
        for (const [jF, pF] of gF) ZF(FF, jF, pF);
        gF.clear()
      }
    }

    function ZF(FF, jF, pF) {
      lF.has(jF) && void 0 !== FF.XvF ? FF.XvF(jF, pF) : FF.OvF(jF, pF)
    }

    function yF(FF, jF) {
      qF ? ZF(qF, FF, jF) : gF.set(FF, jF)
    }

    function JF(FF) {
      const jF = lF.get(FF);
      void 0 === jF || jF.decoding || (jF.decoding = !0, CF(jF.bytes, jF.url, jF.orientation).then((pF => {
        jF.decoding = !1, lF.get(FF) === jF ? (jF.failures = 0, yF(FF, pF)) : pF.close()
      }), (pF => {
        jF.decoding = !1, jF.failures++, 1 === jF.failures && console.warn(`shellImages: decoding image ${FF} again failed; trying again until it decodes`, pF), setTimeout((() => {
          JF(FF)
        }), Math.min(vF * 2 ** (jF.failures - 1), WF))
      })))
    }

    function RF(FF) {
      const jF = iF++;
      return yF(jF, FF), jF
    }
    async function DF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.J,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        vF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const WF = "string" === typeof FF ? FF : null,
        tF = await zF(FF, jF),
        KF = await CF(tF, WF, pF),
        {
          width: qF,
          height: gF
        } = KF,
        sF = iF++;
      return vF && qF * gF * 4 >= oF && lF.set(sF, {
        bytes: tF.slice(),
        url: WF,
        orientation: pF,
        decoding: !1,
        failures: 0
      }), yF(sF, KF), {
        id: sF,
        width: qF,
        height: gF
      }
    }

    function hF(FF) {
      var jF;
      lF.delete(FF);
      const pF = gF.get(FF);
      if (pF) return pF.close(), void gF.delete(FF);
      null === (jF = qF) || void 0 === jF || jF.QvF(FF)
    }
  },
  43454: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_models_bg.fc705d393e341ff77756.wasm"
  },
  43452: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_workers_bg.b0bff8e9c7153dfe099f.wasm"
  },
  40290: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  40277: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  40295: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  40272: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  40284: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43448: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      g: () => HF
    });
    const HF = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new pF.U(pF(43452))
      }
    };
    const oF = {
      name: "bloxd_wasm_models",
      url: function() {
        return new pF.U(pF(43454))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);