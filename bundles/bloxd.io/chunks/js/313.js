export const id = 313;
export const ids = [313];
export const modules = {
  44482: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => mI
    });
    var pI = iI(3070),
      rI = iI(792);

    function mI(II, JI) {
      return null !== II.gameSource && (0, pI.l)(JI, II.gameSource)
    }

    function EI(II, JI) {
      if (null === II.gameSource || "" === II.gameSource || null === JI) return !0;
      const iI = (0, rI.k)(JI) ? (0, rI.y)(JI) : null;
      return null !== iI && mI(II, iI)
    }
  },
  44431: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI
    });
    var pI = iI(773),
      rI = iI(44437),
      mI = iI(42008);
    async function EI(II) {
      const JI = await (0, rI.f)({
        Helmet: iI(44443),
        Chestplate: iI(44446),
        Gauntlets: iI(44453),
        Leggings: iI(44457),
        Boots: iI(44462)
      } [pI.b[II]]);
      try {
        return (0, mI.l)(JI)
      } finally {
        JI.close()
      }
    }
    const gI = new class {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI.j;
        this.decode = II, this.register = JI, this.decoded = new Map
      }
      warm() {
        for (let II = 0; II < pI.b.length; II++) this.part(II).catch((JI => {
          console.warn(`The grayscale armour ${pI.b[II]} image didn't decode ahead of use`, JI)
        }))
      }
      async load(II, JI) {
        const {
          width: iI,
          height: mI,
          pixels: EI
        } = await this.part(II), gI = new ImageData(function(II, JI) {
          const iI = new Uint8ClampedArray(II.length);
          for (let pI = 0; pI < II.length; pI += 4) iI[pI] = Math.round(II[pI] * JI[0] / 255), iI[pI + 1] = Math.round(II[pI + 1] * JI[1] / 255), iI[pI + 2] = Math.round(II[pI + 2] * JI[2] / 255), iI[pI + 3] = II[pI + 3];
          return iI
        }(EI, function(II) {
          return [II >>> 16 & 255, II >>> 8 & 255, 255 & II]
        }(JI)), iI, mI);
        let wI;
        try {
          wI = await createImageBitmap(gI, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (MI) {
          throw new rI.c("decode", `grayscale armour ${pI.b[II]}`, {
            cause: MI
          })
        }
        return {
          id: this.register(wI),
          width: iI,
          height: mI
        }
      }
      part(II) {
        const JI = this.decoded.get(II);
        if (void 0 !== JI) return JI;
        const iI = this.decode(II).catch((JI => {
          throw this.decoded.delete(II), JI instanceof rI.c ? JI : new rI.c("decode", `grayscale armour ${pI.b[II]}`, {
            cause: JI
          })
        }));
        return this.decoded.set(II, iI), iI
      }
    }
  },
  44379: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(1051),
      rI = iI(1042),
      mI = iI(5996);
    const EI = new class {
      constructor(II) {
        this.deps = II, this.enabled = void 0, this.restoredCount = 0
      }
      beforeFrame(II, JI) {
        this.enabled ??= this.deps.on();
        const iI = this.enabled && this.restoredCount < 3 && this.deps.hidden(JI),
          {
            J3: pI
          } = II;
        null === pI || void 0 === pI || pI(iI)
      }
      lost(II) {
        var JI, iI;
        const pI = !0 === this.enabled && !0 === (null === II || void 0 === II || null === (JI = (iI = II).I5) || void 0 === JI ? void 0 : JI.call(iI));
        return pI && this.restoredCount++, pI
      }
      get restored() {
        return this.restoredCount
      }
    }({
      on: mI.b,
      hidden: II => "hidden" === (0, rI.n)((0, pI.i)(), II)
    })
  },
  44429: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      h: () => XI,
      i: () => xI,
      l: () => kI,
      o: () => LI
    });
    var pI = iI(41994),
      rI = iI(41991),
      mI = iI(44431),
      EI = iI(44437);
    const gI = 396,
      wI = 1,
      MI = 2,
      uI = 3,
      xI = {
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
      kI = {
        File: 0,
        Item: 1
      },
      eI = 0,
      PI = 1,
      DI = 2;

    function LI(II) {
      const JI = (0, pI.l)();
      JI.catch((() => {}));
      let rI = null;
      return {
        glbUrl: II,
        lifeformAtlasUrl: async II => (await JI).lifeformAtlasUrl(II),
        armourAtlasUrl: async () => (await iI.e(10).then((() => iI(39517)))).armourAtlasUrl,
        capeUrl: async II => (await JI).capeUrl(II),
        attachmentImageUrl: async II => (await JI).attachmentImageUrl(II),
        blockImageUrl: async II => (await JI).blockImageUrl(II),
        groupAtlasUrl: async II => (await JI).groupAtlasUrl(II),
        particleTextureUrl: async II => (await JI).particleTextureUrl(II),
        particleItemUrl: async II => (rI ??= iI.e(54).then((() => iI(57243))).catch((II => {
          throw rI = null, II
        })), (await rI).particleItemUrl(II))
      }
    }
    class XI {
      constructor(II, JI) {
        var iI, gI, wI, MI, uI;
        let xI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = II, this.onFailure = JI, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.De = !1;
        const kI = null !== (iI = xI.pace) && void 0 !== iI ? iI : rI.g,
          eI = null !== (gI = xI.load) && void 0 !== gI ? gI : (II, JI, iI) => (0, EI.h)(this, II, xI.fetchImage, JI, iI);
        this.load = (II, JI, iI) => kI((() => eI(II, JI, iI))), this.release = null !== (wI = xI.release) && void 0 !== wI ? wI : II => {
          (0, EI.o)(this, II)
        }, this.fetchFile = null !== (MI = xI.fetchFile) && void 0 !== MI ? MI : II => (0, pI.h)(II), this.greyscaleArmour = null !== (uI = xI.greyscaleArmour) && void 0 !== uI ? uI : mI.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(II, JI) {
        this.glbWrittenImages.set(II, cI(JI))
      }
      glbTaken(II, JI) {
        const iI = this.glbWrittenImages.get(II);
        this.glbWrittenImages.delete(II), JI && this.setGlbImages(II, void 0 !== iI && iI.length > 0 ? iI : void 0)
      }
      setGlbImages(II, JI) {
        var iI;
        this.glbTakenCount.set(II, (null !== (iI = this.glbTakenCount.get(II)) && void 0 !== iI ? iI : 0) + 1), void 0 === JI ? this.glbImages.delete(II) : this.glbImages.set(II, JI);
        const pI = [];
        for (const {
            key: rI
          }
          of this.loading.values()) rI.kind === xI.Glb && rI.word === II && pI.push(rI);
        for (let rI = this.ready.length - 1; rI >= 0; rI--) {
          const {
            key: JI,
            id: iI
          } = this.ready[rI];
          JI.kind === xI.Glb && JI.word === II && (this.ready.splice(rI, 1), null !== iI && (this.answered.delete(iI), this.release(iI)), pI.push(JI))
        }
        this.loadAgain(pI)
      }
      onEvent(II) {
        if (this.De) return;
        const JI = new DataView(II.buffer, II.byteOffset, II.byteLength);
        for (let iI = 0; iI + 8 <= II.byteLength; iI += 8) {
          const II = JI.getUint8(iI),
            pI = JI.getUint32(iI + 4, !0);
          if (II === uI) {
            this.answered.delete(pI), this.release(pI);
            continue
          }
          const rI = {
            kind: JI.getUint8(iI + 1),
            index: JI.getUint8(iI + 2),
            word: pI
          };
          II === wI ? this.want(rI) : II === MI && this.loading.delete(HI(rI))
        }
      }
      reload(II, JI) {
        const iI = iI => II.includes(iI.kind) && (void 0 === JI || JI(iI)),
          pI = new Map;
        for (const rI of this.answered.values()) iI(rI) && pI.set(HI(rI), rI);
        for (const [rI, {
            key: mI
          }] of this.loading) iI(mI) && pI.set(rI, mI);
        this.loadAgain(pI.values())
      }
      loadAgain(II) {
        for (const JI of II) this.loading.delete(HI(JI)), this.want(JI)
      }
      drain(II) {
        if (null !== II)
          for (; this.ready.length > 0;) {
            if (!II(gI, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.De = !0, this.loading.clear(), this.ready.length = 0;
        for (const II of this.answered.keys()) this.release(II);
        this.answered.clear()
      }
      want(II) {
        const JI = HI(II);
        if (this.loading.has(JI)) return;
        const iI = {
          key: II
        };
        this.loading.set(JI, iI), this.loadKey(II).then((pI => {
          this.De || this.loading.get(JI) !== iI ? this.release(pI.id) : (this.loading.delete(JI), this.answered.set(pI.id, II), this.ready.push({
            record: hI(II, eI, pI),
            key: II,
            id: pI.id
          }))
        }), (pI => {
          if (this.De || this.loading.get(JI) !== iI) return;
          this.loading.delete(JI), this.onFailure({
            key: II,
            error: pI
          });
          const rI = pI instanceof EI.c && "decode" === pI.stage ? PI : DI;
          this.ready.push({
            record: hI(II, rI, null),
            key: II,
            id: null
          })
        }))
      }
      async loadKey(II) {
        switch (II.kind) {
          case xI.Glb:
            return this.load(await this.glbImage(II), "none");
          case xI.LifeformAtlas:
            return this.load(qI(await this.sources.lifeformAtlasUrl(II.word), II), "none", !0);
          case xI.ArmourAtlas:
            return this.load(qI(await this.sources.armourAtlasUrl(), II), "none");
          case xI.Cape:
            return this.load(qI(await this.sources.capeUrl(II.word), II), "none");
          case xI.AttachmentImage:
            return this.load(qI(await this.sources.attachmentImageUrl(II.word), II), "none");
          case xI.GroupAtlas:
            return this.load(qI(await this.sources.groupAtlasUrl(II.word), II), "none");
          case xI.BlockImage:
            return this.load(qI(await this.sources.blockImageUrl(II.word), II), "none");
          case xI.Particle: {
            const JI = await (II.index === kI.Item ? this.sources.particleItemUrl(II.word) : this.sources.particleTextureUrl(II.word));
            return this.load(qI(JI, II), "flipY")
          }
          case xI.GreyscaleArmour:
            return this.greyscaleArmour.load(II.index, II.word);
          default:
            throw new EI.c("fetch", `image kind ${II.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(II) {
        var JI;
        let iI = this.glbImages.get(II.word);
        if (void 0 === iI) {
          const JI = this.glbTakenCount.get(II.word),
            pI = qI(await this.sources.glbUrl(II.word), II);
          try {
            iI = cI(await this.fetchFile(pI))
          } catch (rI) {
            throw new EI.c("fetch", pI, {
              cause: rI
            })
          }
          this.glbTakenCount.get(II.word) === JI && this.glbImages.set(II.word, iI)
        }
        const pI = null === (JI = iI) || void 0 === JI ? void 0 : JI[II.index];
        if (!pI) throw new EI.c("decode", `image ${II.index} of file ${2147483647&II.word}`, {
          cause: null
        });
        return pI
      }
    }

    function HI(II) {
      let {
        kind: JI,
        index: iI,
        word: pI
      } = II;
      return `${JI}:${iI}:${pI}`
    }

    function qI(II, JI) {
      if (null === II) throw new EI.c("fetch", `no URL for image ${HI(JI)}`, {
        cause: null
      });
      return II
    }

    function hI(II, JI, iI) {
      var pI, rI, mI;
      const EI = new Uint8Array(16),
        gI = new DataView(EI.buffer);
      return gI.setUint8(0, II.kind), gI.setUint8(1, II.index), gI.setUint8(2, JI), gI.setUint32(4, II.word, !0), gI.setUint32(8, null !== (pI = null === iI || void 0 === iI ? void 0 : iI.id) && void 0 !== pI ? pI : 0, !0), gI.setUint16(12, Math.min(null !== (rI = null === iI || void 0 === iI ? void 0 : iI.width) && void 0 !== rI ? rI : 0, 65535), !0), gI.setUint16(14, Math.min(null !== (mI = null === iI || void 0 === iI ? void 0 : iI.height) && void 0 !== mI ? mI : 0, 65535), !0), EI
    }
    const ZI = 1179937895,
      KI = 1313821514,
      yI = 5130562;

    function cI(II) {
      var JI;
      const iI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      if (II.byteLength < 20 || iI.getUint32(0, !0) !== ZI || iI.getUint32(16, !0) !== KI) return [];
      let pI, rI = 20 + iI.getUint32(12, !0);
      try {
        pI = JSON.parse((new TextDecoder).decode(II.subarray(20, rI)))
      } catch {
        return []
      }
      for (; rI + 8 <= II.byteLength && iI.getUint32(rI + 4, !0) !== yI;) rI += 8 + iI.getUint32(rI, !0);
      const mI = null !== (JI = pI.images) && void 0 !== JI ? JI : [];
      if (0 === mI.length || rI + 8 > II.byteLength) return mI.map((() => null));
      const EI = II.subarray(rI + 8, Math.min(II.byteLength, rI + 8 + iI.getUint32(rI, !0)));
      return mI.map((II => {
        var JI, iI, rI;
        const mI = void 0 === II.bufferView || null === (JI = pI.bufferViews) || void 0 === JI ? void 0 : JI[II.bufferView];
        if (!mI || 0 !== (null !== (iI = mI.buffer) && void 0 !== iI ? iI : 0) || void 0 === mI.byteLength) return null;
        const gI = null !== (rI = mI.byteOffset) && void 0 !== rI ? rI : 0,
          wI = gI + mI.byteLength;
        return wI <= EI.byteLength ? EI.slice(gI, wI) : null
      }))
    }
  },
  44471: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI,
      e: () => mI,
      f: () => xI,
      g: () => EI
    });
    var pI = iI(44429),
      rI = iI(41994);
    const mI = new class {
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
        const JI = void 0 !== this.session && void 0 === II;
        if (this.change((() => {
            this.session = II
          })), JI)
          for (const iI of [...this.pageListeners]) iI()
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
        const JI = this.current;
        if (II(), this.current !== JI)
          for (const iI of this.listeners) iI()
      }
    };

    function EI(II, JI) {
      return {
        ...II,
        armourAtlasUrl: () => {
          var iI, pI;
          return null !== (iI = null === (pI = JI()) || void 0 === pI ? void 0 : pI.armourAtlasUrl()) && void 0 !== iI ? iI : II.armourAtlasUrl()
        },
        lifeformAtlasUrl: iI => wI(JI(), (II => II.LIFEFORM_ATLAS_PATHS[iI]), (() => II.lifeformAtlasUrl(iI))),
        groupAtlasUrl: iI => wI(JI(), (II => II.GROUP_ATLAS_PATHS[iI]), (() => II.groupAtlasUrl(iI))),
        particleItemUrl: pI => MI(JI(), (async () => {
          const II = await iI.e(54).then((() => iI(57243))).catch((() => null));
          return (null === II || void 0 === II ? void 0 : II.particleItemSprite(pI)) || null
        }), (() => II.particleItemUrl(pI))),
        blockImageUrl: iI => MI(JI(), (async () => {
          var II, JI;
          return null !== (II = null === (JI = await gI()) || void 0 === JI ? void 0 : JI.blockImageName(iI)) && void 0 !== II ? II : null
        }), (() => II.blockImageUrl(iI)))
      }
    }

    function gI() {
      return (0, rI.l)().catch((() => null))
    }

    function wI(II, JI, iI) {
      return MI(II, (async () => {
        var II;
        const iI = await gI(),
          pI = null === iI ? null : JI(iI),
          rI = null !== (II = null === pI || void 0 === pI ? void 0 : pI.slice(pI.lastIndexOf("/") + 1)) && void 0 !== II ? II : null;
        return "Player_Atlas" === rI ? null : rI
      }), iI)
    }
    async function MI(II, JI, iI) {
      if (null !== II) {
        const iI = await JI(),
          pI = null === iI ? null : II.textureUrl(iI);
        if (null !== pI) return pI
      }
      return iI()
    }
    const uI = 0;

    function xI(II) {
      const JI = [pI.i.ArmourAtlas, pI.i.LifeformAtlas, pI.i.GroupAtlas, pI.i.BlockImage, pI.i.Particle];
      II.reload(JI, (II => {
        switch (II.kind) {
          case pI.i.Particle:
            return II.index === pI.l.Item;
          case pI.i.LifeformAtlas:
            return II.word !== uI;
          default:
            return !0
        }
      }))
    }
  },
  44370: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      h: () => gI,
      l: () => rI,
      p: () => mI
    });
    const pI = 1e3;

    function rI() {
      wI((() => {
        window.location.reload()
      }))
    }

    function mI() {
      return new Promise((() => {}))
    }

    function EI(II) {
      wI((() => {
        window.location.replace(II(window.location.href))
      }))
    }

    function gI(II) {
      Promise.resolve().then((() => iI(121))).then((JI => {
        let {
          currentUrl: iI
        } = JI;
        EI((() => iI.mergeSearchParamsInto(II)))
      }), (() => {
        EI((() => II))
      }))
    }

    function wI(II) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => iI(2421))).then((JI => {
        let {
          prepareForUnloadWithoutConfirmation: iI
        } = JI;
        try {
          iI()
        } catch (pI) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", pI), window.onbeforeunload = null
        }
        II()
      }), (() => {
        window.onbeforeunload = null, II()
      })) : II()
    }
  },
  41604: (II, JI, iI) => {
    iI.d(JI, {
      A: () => KI,
      B: () => XI,
      C: () => qI,
      e: () => yI,
      h: () => PI,
      j: () => hI,
      n: () => LI,
      r: () => HI,
      t: () => DI,
      u: () => cI,
      w: () => ZI
    });
    var pI = iI(7244);
    const rI = 30,
      mI = 4;
    let EI = 0,
      gI = [],
      wI = !1,
      MI = !1,
      uI = null,
      xI = !1,
      kI = Number.NEGATIVE_INFINITY,
      eI = [];

    function PI() {
      0 === EI && (wI = !1, MI = !1, uI = null, xI = !1), EI++;
      let II = !1;
      return () => {
        II || (II = !0, EI--)
      }
    }

    function DI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
      EI + gI.length === 0 && (wI = !1);
      const JI = {
        fps: II
      };
      return gI.push(JI), () => {
        const II = gI.indexOf(JI);
        II >= 0 && gI.splice(II, 1)
      }
    }

    function LI(II) {
      II && !MI && (MI = !0, uI = performance.now())
    }

    function XI() {
      return uI
    }

    function HI(II) {
      xI = II
    }

    function qI() {
      return xI
    }

    function hI(II) {
      wI = II
    }

    function ZI() {
      return EI > 0
    }

    function KI(II) {
      return (0, pI.d)(II), !(EI + gI.length > 0 && (wI || II - kI < 1e3 / Math.min(EI > 0 ? rI : 1 / 0, ...gI.map((II => II.fps))) - mI)) && (kI = II, !0)
    }

    function yI(II) {
      return eI.push(II), () => {
        eI = eI.filter((JI => JI !== II))
      }
    }

    function cI() {
      if (0 === eI.length) return;
      const II = eI;
      eI = [];
      for (const iI of II) try {
        iI()
      } catch (JI) {
        console.warn("[bloxd-previews] an after-draw callback threw", JI)
      }
    }
  },
  44381: (II, JI, iI) => {
    iI.d(JI, {
      d: () => KI,
      g: () => kI,
      j: () => qI,
      m: () => ZI,
      q: () => hI,
      s: () => yI
    });
    var pI = iI(933),
      rI = iI(12),
      mI = iI(19),
      EI = iI(5931),
      gI = iI(1689),
      wI = iI(38882),
      MI = iI(1005),
      uI = iI(114),
      xI = iI(926);

    function kI() {
      var II;
      const JI = (0, EI.C)(),
        iI = function(II, JI) {
          return {
            sampleCount: II.antiAliasing ? 4 : 1,
            n: (0, EI.w)(II.pixelScale, JI),
            pixelated: (0, EI.t)(II.pixelSmoothing)
          }
        }(rI.d.get("clientEscMenuOptions"), JI);
      return iI.sampleCount > 1 && (0, wI.c)() && (iI.sampleCount = 1), iI.n = null !== (II = (0, wI.r)()) && void 0 !== II ? II : iI.n, pI.e.includes((0, uI.getSoftwareRenderer)()) && (iI.sampleCount = 1, iI.n = Math.max(iI.n, (0, EI.w)(xI.v.pixelScale, JI))), iI
    }
    let eI = null,
      PI = null;
    const DI = new Set;
    let LI = null;

    function XI() {
      for (const II of DI) II()
    }

    function HI() {
      if (null === eI) {
        const II = document.createElement("div");
        II.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", II.setAttribute("aria-hidden", "true"), document.body.append(II), PI = II, eI = new EI.e(II, XI)
      }
      return eI
    }

    function qI(II) {
      const JI = (0, EI.m)(),
        [iI, pI] = HI().size(JI);
      return (0, EI.i)(iI, pI, JI, II.n)
    }

    function hI(II) {
      var JI, iI, pI, rI;
      const mI = (0, EI.m)(),
        [wI, MI] = HI().size(mI);
      if (wI <= 0 || MI <= 0) return null;
      const uI = (0, EI.i)(wI, MI, mI, kI().n);
      return (0, EI.g)(II, uI), II.style.left = `${null!==(JI=null===(iI=LI)||void 0===iI?void 0:iI.rect.left)&&void 0!==JI?JI:0}px`, II.style.top = `${null!==(pI=null===(rI=LI)||void 0===rI?void 0:rI.rect.top)&&void 0!==pI?pI:0}px`, (0, gI.ib)(II.style, LI), uI
    }

    function ZI(II) {
      LI = II, HI(), (0, gI.db)(PI.style, II, ""), XI()
    }

    function KI(II, JI) {
      II.style.imageRendering = (0, EI.F)(JI.pixelated)
    }

    function yI(II, JI) {
      const iI = (0, mI.r)("appManagerUpdated|clientEscMenuOptions", (() => {
          KI(II, kI()), JI()
        })),
        pI = (0, wI.D)(JI),
        rI = (0, MI.u)(JI);
      return HI(), DI.add(JI), () => {
        iI(), pI(), rI(), DI.delete(JI)
      }
    }
  },
  44474: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(44482),
      rI = iI(44471);
    const mI = new class {
      constructor(II) {
        this.pack = II, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, II.onWanted((() => {
          this.release()
        }))
      }
      setGame(II) {
        if (void 0 === II && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const JI = this.inGame();
        if (this.game = II, this.update(), this.inGame() !== JI)
          for (const iI of this.gameListeners) iI()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, pI.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(rI.e)
  },
  44437: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI,
      e: () => KI,
      f: () => uI,
      h: () => AI,
      i: () => eI,
      j: () => NI,
      l: () => FI,
      o: () => bI,
      q: () => WI,
      u: () => CI
    });
    var pI = iI(3461),
      rI = iI(5879);
    const mI = 8388608,
      EI = 65536;
    const gI = 1e3,
      wI = 3e4;
    class MI extends Error {
      constructor(II, JI, iI) {
        super(`${"fetch"===II?"fetching":"decoding"} ${JI} failed`, iI), this.stage = II, this.source = JI, this.name = "ShellImageError"
      }
    }
    async function uI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.z,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return PI(await xI(II, JI), "string" === typeof II ? II : null, iI)
    }
    async function xI(II, JI) {
      if ("string" !== typeof II) return II;
      try {
        return await JI(II)
      } catch (iI) {
        throw new MI("fetch", II, {
          cause: iI
        })
      }
    }
    let kI = null;

    function eI(II) {
      kI = II
    }
    async function PI(II, JI, iI) {
      const pI = kI,
        rI = null === pI ? 0 : performance.now();
      let mI, EI = 0;
      try {
        const JI = new Blob([II.slice()], {
            type: "image/png"
          }),
          rI = createImageBitmap(JI, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: iI
          });
        EI = null === pI ? 0 : performance.now(), mI = await rI
      } catch (gI) {
        throw new MI("decode", null !== JI && void 0 !== JI ? JI : `${II.byteLength} bytes`, {
          cause: gI
        })
      }
      if (null !== pI) try {
        pI({
          url: JI,
          bytes: II.byteLength,
          width: mI.width,
          height: mI.height,
          startMs: rI,
          returnedMs: EI,
          resolvedMs: performance.now()
        })
      } catch (wI) {
        console.warn("an image decode listener threw", wI)
      }
      return mI
    }
    let DI = null;
    const LI = new Map;
    let XI = 1;
    const HI = new Map,
      qI = new Map,
      hI = new Map;
    let ZI = null;

    function KI(II) {
      var JI;
      if (DI = II, null !== II) {
        null === (JI = II.N7) || void 0 === JI || JI.call(II, nI);
        for (const [JI, iI] of LI) yI(II, JI, iI);
        LI.clear()
      }
    }

    function yI(II, JI, iI) {
      HI.has(JI) && void 0 !== II.Y1 ? II.Y1(JI, iI) : II.R7(JI, iI)
    }

    function cI(II, JI) {
      DI ? yI(DI, II, JI) : LI.set(II, JI)
    }

    function nI(II) {
      const JI = HI.get(II);
      void 0 === JI || JI.decoding || (JI.decoding = !0, PI(JI.bytes, JI.url, JI.orientation).then((iI => {
        JI.decoding = !1, HI.get(II) === JI ? (JI.failures = 0, cI(II, iI)) : iI.close()
      }), (iI => {
        JI.decoding = !1, JI.failures++, 1 === JI.failures && console.warn(`shellImages: decoding image ${II} again failed; trying again until it decodes`, iI), setTimeout((() => {
          nI(II)
        }), Math.min(gI * 2 ** (JI.failures - 1), wI))
      })))
    }

    function CI() {
      var II;
      return "function" === typeof(null === (II = DI) || void 0 === II ? void 0 : II.tJI)
    }

    function FI(II, JI, iI) {
      const pI = DI;
      if (void 0 === (null === pI || void 0 === pI ? void 0 : pI.tJI)) return null;
      const rI = XI++;
      return pI.tJI(rI, JI, iI, II), rI
    }

    function NI(II) {
      const JI = XI++;
      return cI(JI, II), JI
    }
    async function AI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.z,
        rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (mI && "string" === typeof JI && function() {
          if (null === ZI) {
            if ("undefined" === typeof window) return !1;
            let II = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === II) try {
              II = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ZI = "off" !== II
          }
          return ZI
        }()) {
        const pI = function(II, JI, iI, pI) {
          const rI = `${iI} ${II}`,
            mI = qI.get(rI);
          if (void 0 === mI) {
            const mI = {
              key: rI,
              holders: new Set([pI]),
              loaded: VI(II, JI, iI, !0)
            };
            return qI.set(rI, mI), mI.loaded.then((II => {
              hI.set(II.id, mI)
            }), (() => {
              qI.get(rI) === mI && qI.delete(rI)
            })), mI.loaded
          }
          if (mI.holders.has(pI)) return null;
          return mI.holders.add(pI), mI.loaded.catch((() => VI(II, JI, iI, !0)))
        }(JI, iI, rI, II);
        if (null !== pI) return pI
      }
      return VI(JI, iI, rI, mI)
    }
    async function VI(II, JI, iI, pI) {
      const gI = "string" === typeof II ? II : null,
        wI = await xI(II, JI),
        MI = await PI(wI, gI, iI),
        {
          width: uI,
          height: kI
        } = MI,
        eI = XI++;
      return pI && uI * kI * 4 >= ((0, rI.l)() ? EI : mI) && HI.set(eI, {
        bytes: wI.slice(),
        url: gI,
        orientation: iI,
        decoding: !1,
        failures: 0
      }), cI(eI, MI), {
        id: eI,
        width: uI,
        height: kI
      }
    }

    function bI(II, JI) {
      const iI = hI.get(JI);
      void 0 !== iI && (!iI.holders.delete(II) || iI.holders.size > 0) || GI(JI)
    }

    function WI(II) {
      const JI = hI.get(II);
      void 0 !== JI && JI.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${II} is shared: releaseHeldImage releases it once its last holder does`) : GI(II)
    }

    function GI(II) {
      var JI;
      const iI = hI.get(II);
      void 0 !== iI && (hI.delete(II), qI.get(iI.key) === iI && qI.delete(iI.key)), HI.delete(II);
      const pI = LI.get(II);
      if (pI) return pI.close(), void LI.delete(II);
      null === (JI = DI) || void 0 === JI || JI.J9(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);