export const id = 308;
export const ids = [308];
export const modules = {
  45343: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      g: () => sP
    });
    var AP = RP(2780),
      fP = RP(779);

    function sP(PP, JP) {
      return null !== PP.gameSource && (0, AP.l)(JP, PP.gameSource)
    }

    function SP(PP, JP) {
      if (null === PP.gameSource || "" === PP.gameSource || null === JP) return !0;
      const RP = (0, fP.o)(JP) ? (0, fP.u)(JP) : null;
      return null !== RP && sP(PP, RP)
    }
  },
  45314: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP
    });
    var AP = RP(759),
      fP = RP(45323),
      sP = RP(39828);
    async function SP(PP) {
      const JP = await (0, fP.j)({
        Helmet: RP(41903),
        Chestplate: RP(41908),
        Gauntlets: RP(41919),
        Leggings: RP(41910),
        Boots: RP(41916)
      } [AP.c[PP]]);
      try {
        return (0, sP.t)(JP)
      } finally {
        JP.close()
      }
    }
    const GP = new class {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP.o;
        this.decode = PP, this.register = JP, this.decoded = new Map
      }
      warm() {
        for (let PP = 0; PP < AP.c.length; PP++) this.part(PP).catch((JP => {
          console.warn(`The grayscale armour ${AP.c[PP]} image didn't decode ahead of use`, JP)
        }))
      }
      async load(PP, JP) {
        const {
          width: RP,
          height: sP,
          pixels: SP
        } = await this.part(PP), GP = new ImageData(function(PP, JP) {
          const RP = new Uint8ClampedArray(PP.length);
          for (let AP = 0; AP < PP.length; AP += 4) RP[AP] = Math.round(PP[AP] * JP[0] / 255), RP[AP + 1] = Math.round(PP[AP + 1] * JP[1] / 255), RP[AP + 2] = Math.round(PP[AP + 2] * JP[2] / 255), RP[AP + 3] = PP[AP + 3];
          return RP
        }(SP, function(PP) {
          return [PP >>> 16 & 255, PP >>> 8 & 255, 255 & PP]
        }(JP)), RP, sP);
        let lP;
        try {
          lP = await createImageBitmap(GP, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (wP) {
          throw new fP.c("decode", `grayscale armour ${AP.c[PP]}`, {
            cause: wP
          })
        }
        return {
          id: this.register(lP),
          width: RP,
          height: sP
        }
      }
      part(PP) {
        const JP = this.decoded.get(PP);
        if (void 0 !== JP) return JP;
        const RP = this.decode(PP).catch((JP => {
          throw this.decoded.delete(PP), JP instanceof fP.c ? JP : new fP.c("decode", `grayscale armour ${AP.c[PP]}`, {
            cause: JP
          })
        }));
        return this.decoded.set(PP, RP), RP
      }
    }
  },
  45309: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      g: () => pP,
      k: () => IP,
      o: () => gP,
      r: () => zP
    });
    var AP = RP(39822),
      fP = RP(45314),
      sP = RP(45323);
    const SP = 396,
      GP = 1,
      lP = 2,
      wP = 3,
      IP = {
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
      gP = {
        File: 0,
        Item: 1
      },
      jP = 0,
      vP = 1,
      yP = 2;

    function zP(PP) {
      const JP = (0, AP.n)();
      JP.catch((() => {}));
      let fP = null;
      return {
        glbUrl: PP,
        lifeformAtlasUrl: async PP => (await JP).lifeformAtlasUrl(PP),
        armourAtlasUrl: async () => (await RP.e(263).then((() => RP(37343)))).armourAtlasUrl,
        capeUrl: async PP => (await JP).capeUrl(PP),
        attachmentImageUrl: async PP => (await JP).attachmentImageUrl(PP),
        blockImageUrl: async PP => (await JP).blockImageUrl(PP),
        groupAtlasUrl: async PP => (await JP).groupAtlasUrl(PP),
        particleTextureUrl: async PP => (await JP).particleTextureUrl(PP),
        particleItemUrl: async PP => (fP ??= RP.e(49).then((() => RP(58681))).catch((PP => {
          throw fP = null, PP
        })), (await fP).particleItemUrl(PP))
      }
    }
    class pP {
      constructor(PP, JP) {
        var RP, SP, GP, lP;
        let wP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = PP, this.onFailure = JP, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Yy = !1, this.load = null !== (RP = wP.load) && void 0 !== RP ? RP : (PP, JP, RP) => (0, sP.k)(this, PP, wP.fetchImage, JP, RP), this.release = null !== (SP = wP.release) && void 0 !== SP ? SP : PP => {
          (0, sP.r)(this, PP)
        }, this.fetchFile = null !== (GP = wP.fetchFile) && void 0 !== GP ? GP : PP => (0, AP.i)(PP), this.greyscaleArmour = null !== (lP = wP.greyscaleArmour) && void 0 !== lP ? lP : fP.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(PP, JP) {
        this.glbWrittenImages.set(PP, TP(JP))
      }
      glbTaken(PP, JP) {
        const RP = this.glbWrittenImages.get(PP);
        this.glbWrittenImages.delete(PP), JP && this.setGlbImages(PP, void 0 !== RP && RP.length > 0 ? RP : void 0)
      }
      setGlbImages(PP, JP) {
        var RP;
        this.glbTakenCount.set(PP, (null !== (RP = this.glbTakenCount.get(PP)) && void 0 !== RP ? RP : 0) + 1), void 0 === JP ? this.glbImages.delete(PP) : this.glbImages.set(PP, JP);
        const AP = [];
        for (const {
            key: fP
          }
          of this.loading.values()) fP.kind === IP.Glb && fP.word === PP && AP.push(fP);
        for (let fP = this.ready.length - 1; fP >= 0; fP--) {
          const {
            key: JP,
            id: RP
          } = this.ready[fP];
          JP.kind === IP.Glb && JP.word === PP && (this.ready.splice(fP, 1), null !== RP && (this.answered.delete(RP), this.release(RP)), AP.push(JP))
        }
        this.loadAgain(AP)
      }
      onEvent(PP) {
        if (this.Yy) return;
        const JP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
        for (let RP = 0; RP + 8 <= PP.byteLength; RP += 8) {
          const PP = JP.getUint8(RP),
            AP = JP.getUint32(RP + 4, !0);
          if (PP === wP) {
            this.answered.delete(AP), this.release(AP);
            continue
          }
          const fP = {
            kind: JP.getUint8(RP + 1),
            index: JP.getUint8(RP + 2),
            word: AP
          };
          PP === GP ? this.want(fP) : PP === lP && this.loading.delete(xP(fP))
        }
      }
      reload(PP, JP) {
        const RP = RP => PP.includes(RP.kind) && (void 0 === JP || JP(RP)),
          AP = new Map;
        for (const fP of this.answered.values()) RP(fP) && AP.set(xP(fP), fP);
        for (const [fP, {
            key: sP
          }] of this.loading) RP(sP) && AP.set(fP, sP);
        this.loadAgain(AP.values())
      }
      loadAgain(PP) {
        for (const JP of PP) this.loading.delete(xP(JP)), this.want(JP)
      }
      drain(PP) {
        if (null !== PP)
          for (; this.ready.length > 0;) {
            if (!PP(SP, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Yy = !0, this.loading.clear(), this.ready.length = 0;
        for (const PP of this.answered.keys()) this.release(PP);
        this.answered.clear()
      }
      want(PP) {
        const JP = xP(PP);
        if (this.loading.has(JP)) return;
        const RP = {
          key: PP
        };
        this.loading.set(JP, RP), this.loadKey(PP).then((AP => {
          this.Yy || this.loading.get(JP) !== RP ? this.release(AP.id) : (this.loading.delete(JP), this.answered.set(AP.id, PP), this.ready.push({
            record: HP(PP, jP, AP),
            key: PP,
            id: AP.id
          }))
        }), (AP => {
          if (this.Yy || this.loading.get(JP) !== RP) return;
          this.loading.delete(JP), this.onFailure({
            key: PP,
            error: AP
          });
          const fP = AP instanceof sP.c && "decode" === AP.stage ? vP : yP;
          this.ready.push({
            record: HP(PP, fP, null),
            key: PP,
            id: null
          })
        }))
      }
      async loadKey(PP) {
        switch (PP.kind) {
          case IP.Glb:
            return this.load(await this.glbImage(PP), "none");
          case IP.LifeformAtlas:
            return this.load(LP(await this.sources.lifeformAtlasUrl(PP.word), PP), "none", !0);
          case IP.ArmourAtlas:
            return this.load(LP(await this.sources.armourAtlasUrl(), PP), "none");
          case IP.Cape:
            return this.load(LP(await this.sources.capeUrl(PP.word), PP), "none");
          case IP.AttachmentImage:
            return this.load(LP(await this.sources.attachmentImageUrl(PP.word), PP), "none");
          case IP.GroupAtlas:
            return this.load(LP(await this.sources.groupAtlasUrl(PP.word), PP), "none");
          case IP.BlockImage:
            return this.load(LP(await this.sources.blockImageUrl(PP.word), PP), "none");
          case IP.Particle: {
            const JP = await (PP.index === gP.Item ? this.sources.particleItemUrl(PP.word) : this.sources.particleTextureUrl(PP.word));
            return this.load(LP(JP, PP), "flipY")
          }
          case IP.GreyscaleArmour:
            return this.greyscaleArmour.load(PP.index, PP.word);
          default:
            throw new sP.c("fetch", `image kind ${PP.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(PP) {
        var JP;
        let RP = this.glbImages.get(PP.word);
        if (void 0 === RP) {
          const JP = this.glbTakenCount.get(PP.word),
            AP = LP(await this.sources.glbUrl(PP.word), PP);
          try {
            RP = TP(await this.fetchFile(AP))
          } catch (fP) {
            throw new sP.c("fetch", AP, {
              cause: fP
            })
          }
          this.glbTakenCount.get(PP.word) === JP && this.glbImages.set(PP.word, RP)
        }
        const AP = null === (JP = RP) || void 0 === JP ? void 0 : JP[PP.index];
        if (!AP) throw new sP.c("decode", `image ${PP.index} of file ${2147483647&PP.word}`, {
          cause: null
        });
        return AP
      }
    }

    function xP(PP) {
      let {
        kind: JP,
        index: RP,
        word: AP
      } = PP;
      return `${JP}:${RP}:${AP}`
    }

    function LP(PP, JP) {
      if (null === PP) throw new sP.c("fetch", `no URL for image ${xP(JP)}`, {
        cause: null
      });
      return PP
    }

    function HP(PP, JP, RP) {
      var AP, fP, sP;
      const SP = new Uint8Array(16),
        GP = new DataView(SP.buffer);
      return GP.setUint8(0, PP.kind), GP.setUint8(1, PP.index), GP.setUint8(2, JP), GP.setUint32(4, PP.word, !0), GP.setUint32(8, null !== (AP = null === RP || void 0 === RP ? void 0 : RP.id) && void 0 !== AP ? AP : 0, !0), GP.setUint16(12, Math.min(null !== (fP = null === RP || void 0 === RP ? void 0 : RP.width) && void 0 !== fP ? fP : 0, 65535), !0), GP.setUint16(14, Math.min(null !== (sP = null === RP || void 0 === RP ? void 0 : RP.height) && void 0 !== sP ? sP : 0, 65535), !0), SP
    }
    const ZP = 1179937895,
      nP = 1313821514,
      DP = 5130562;

    function TP(PP) {
      var JP;
      const RP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
      if (PP.byteLength < 20 || RP.getUint32(0, !0) !== ZP || RP.getUint32(16, !0) !== nP) return [];
      let AP, fP = 20 + RP.getUint32(12, !0);
      try {
        AP = JSON.parse((new TextDecoder).decode(PP.subarray(20, fP)))
      } catch {
        return []
      }
      for (; fP + 8 <= PP.byteLength && RP.getUint32(fP + 4, !0) !== DP;) fP += 8 + RP.getUint32(fP, !0);
      const sP = null !== (JP = AP.images) && void 0 !== JP ? JP : [];
      if (0 === sP.length || fP + 8 > PP.byteLength) return sP.map((() => null));
      const SP = PP.subarray(fP + 8, Math.min(PP.byteLength, fP + 8 + RP.getUint32(fP, !0)));
      return sP.map((PP => {
        var JP, RP, fP;
        const sP = void 0 === PP.bufferView || null === (JP = AP.bufferViews) || void 0 === JP ? void 0 : JP[PP.bufferView];
        if (!sP || 0 !== (null !== (RP = sP.buffer) && void 0 !== RP ? RP : 0) || void 0 === sP.byteLength) return null;
        const GP = null !== (fP = sP.byteOffset) && void 0 !== fP ? fP : 0,
          lP = GP + sP.byteLength;
        return lP <= SP.byteLength ? SP.slice(GP, lP) : null
      }))
    }
  },
  45226: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(39427),
      fP = RP(4495);

    function sP() {
      (0, fP.d)() && (0, AP.l)()
    }
  },
  45331: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      d: () => sP,
      h: () => gP,
      k: () => SP
    });
    var AP = RP(45309),
      fP = RP(39822);
    const sP = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(PP) {
        this.change((() => {
          this.page = PP
        }))
      }
      setSessionFiles(PP) {
        const JP = void 0 !== this.session && void 0 === PP;
        if (this.change((() => {
            this.session = PP
          })), JP)
          for (const RP of [...this.pageListeners]) RP()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(PP) {
        return this.pageListeners.add(PP), () => {
          this.pageListeners.delete(PP)
        }
      }
      setFollower(PP) {
        this.follower = PP, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const PP of [...this.wantedListeners]) PP();
        this.startFollower()
      }
      onWanted(PP) {
        return this.wantedListeners.add(PP), () => {
          this.wantedListeners.delete(PP)
        }
      }
      onChange(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      startFollower() {
        const PP = this.follower;
        this.isWanted && null !== PP && (this.follower = null, PP((() => {
          this.follower = PP
        })))
      }
      change(PP) {
        const JP = this.current;
        if (PP(), this.current !== JP)
          for (const RP of this.listeners) RP()
      }
    };

    function SP(PP, JP) {
      return {
        ...PP,
        armourAtlasUrl: () => {
          var RP, AP;
          return null !== (RP = null === (AP = JP()) || void 0 === AP ? void 0 : AP.armourAtlasUrl()) && void 0 !== RP ? RP : PP.armourAtlasUrl()
        },
        lifeformAtlasUrl: RP => lP(JP(), (PP => PP.LIFEFORM_ATLAS_PATHS[RP]), (() => PP.lifeformAtlasUrl(RP))),
        groupAtlasUrl: RP => lP(JP(), (PP => PP.GROUP_ATLAS_PATHS[RP]), (() => PP.groupAtlasUrl(RP))),
        particleItemUrl: AP => wP(JP(), (async () => {
          const PP = await RP.e(49).then((() => RP(58681))).catch((() => null));
          return (null === PP || void 0 === PP ? void 0 : PP.particleItemSprite(AP)) || null
        }), (() => PP.particleItemUrl(AP))),
        blockImageUrl: RP => wP(JP(), (async () => {
          var PP, JP;
          return null !== (PP = null === (JP = await GP()) || void 0 === JP ? void 0 : JP.blockImageName(RP)) && void 0 !== PP ? PP : null
        }), (() => PP.blockImageUrl(RP)))
      }
    }

    function GP() {
      return (0, fP.n)().catch((() => null))
    }

    function lP(PP, JP, RP) {
      return wP(PP, (async () => {
        var PP;
        const RP = await GP(),
          AP = null === RP ? null : JP(RP),
          fP = null !== (PP = null === AP || void 0 === AP ? void 0 : AP.slice(AP.lastIndexOf("/") + 1)) && void 0 !== PP ? PP : null;
        return "Player_Atlas" === fP ? null : fP
      }), RP)
    }
    async function wP(PP, JP, RP) {
      if (null !== PP) {
        const RP = await JP(),
          AP = null === RP ? null : PP.textureUrl(RP);
        if (null !== AP) return AP
      }
      return RP()
    }
    const IP = 0;

    function gP(PP) {
      const JP = [AP.k.ArmourAtlas, AP.k.LifeformAtlas, AP.k.GroupAtlas, AP.k.BlockImage, AP.k.Particle];
      PP.reload(JP, (PP => {
        switch (PP.kind) {
          case AP.k.Particle:
            return PP.index === AP.o.Item;
          case AP.k.LifeformAtlas:
            return PP.word !== IP;
          default:
            return !0
        }
      }))
    }
  },
  45242: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      d: () => GP,
      h: () => fP,
      i: () => sP
    });
    const AP = 1e3;

    function fP() {
      lP((() => {
        window.location.reload()
      }))
    }

    function sP() {
      return new Promise((() => {}))
    }

    function SP(PP) {
      lP((() => {
        window.location.replace(PP(window.location.href))
      }))
    }

    function GP(PP) {
      Promise.resolve().then((() => RP(127))).then((JP => {
        let {
          currentUrl: RP
        } = JP;
        SP((() => RP.mergeSearchParamsInto(PP)))
      }), (() => {
        SP((() => PP))
      }))
    }

    function lP(PP) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => RP(2160))).then((JP => {
        let {
          prepareForUnloadWithoutConfirmation: RP
        } = JP;
        try {
          RP()
        } catch (AP) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", AP), window.onbeforeunload = null
        }
        PP()
      }), (() => {
        window.onbeforeunload = null, PP()
      })) : PP()
    }
  },
  45222: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP,
      f: () => IP
    });
    var AP = RP(39445),
      fP = RP(45207),
      sP = RP(5993),
      SP = RP(1020),
      GP = RP(39691),
      lP = RP(45226);
    async function wP(PP, JP) {
      return await Promise.all([(0, sP.j)(void 0, !0), (0, SP.m)()]), (0, lP.e)(), (0, AP.l)(PP, fP.g, {
        ...JP,
        memoryMaximumBytes: (0, GP.l)()
      })
    }
    async function IP() {
      return await (0, sP.j)(void 0, !0), (0, AP.m)((0, GP.l)())
    }
  },
  45251: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => DP,
      g: () => jP,
      h: () => HP,
      l: () => nP,
      o: () => ZP,
      s: () => TP
    });
    var AP = RP(878),
      fP = RP(16),
      sP = RP(23),
      SP = RP(5123),
      GP = RP(1554),
      lP = RP(37009),
      wP = RP(977),
      IP = RP(115),
      gP = RP(876);

    function jP() {
      var PP;
      const JP = (0, SP.M)(),
        RP = function(PP, JP) {
          return {
            sampleCount: PP.antiAliasing ? 4 : 1,
            n: (0, SP.A)(PP.pixelScale, JP),
            pixelated: (0, SP.x)(PP.pixelSmoothing)
          }
        }(fP.e.get("clientEscMenuOptions"), JP);
      return RP.sampleCount > 1 && (0, lP.b)() && (RP.sampleCount = 1), RP.n = null !== (PP = (0, lP.p)()) && void 0 !== PP ? PP : RP.n, AP.m.includes((0, IP.getSoftwareRenderer)()) && (RP.sampleCount = 1, RP.n = Math.max(RP.n, (0, SP.A)(gP.q.pixelScale, JP))), RP
    }
    let vP = null,
      yP = null;
    const zP = new Set;
    let pP = null;

    function xP() {
      for (const PP of zP) PP()
    }

    function LP() {
      if (null === vP) {
        const PP = document.createElement("div");
        PP.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", PP.setAttribute("aria-hidden", "true"), document.body.append(PP), yP = PP, vP = new SP.c(PP, xP)
      }
      return vP
    }

    function HP(PP) {
      const JP = (0, SP.n)(),
        [RP, AP] = LP().size(JP);
      return (0, SP.g)(RP, AP, JP, PP.n)
    }

    function ZP(PP) {
      var JP, RP, AP, fP;
      const sP = (0, SP.n)(),
        [lP, wP] = LP().size(sP);
      if (lP <= 0 || wP <= 0) return null;
      const IP = (0, SP.g)(lP, wP, sP, jP().n);
      return (0, SP.f)(PP, IP), PP.style.left = `${null!==(JP=null===(RP=pP)||void 0===RP?void 0:RP.rect.left)&&void 0!==JP?JP:0}px`, PP.style.top = `${null!==(AP=null===(fP=pP)||void 0===fP?void 0:fP.rect.top)&&void 0!==AP?AP:0}px`, (0, GP.bb)(PP.style, pP), IP
    }

    function nP(PP) {
      pP = PP, LP(), (0, GP.W)(yP.style, PP, ""), xP()
    }

    function DP(PP, JP) {
      PP.style.imageRendering = (0, SP.N)(JP.pixelated)
    }

    function TP(PP, JP) {
      const RP = (0, sP.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          DP(PP, jP()), JP()
        })),
        AP = (0, lP.z)(JP),
        fP = (0, wP.l)(JP);
      return LP(), zP.add(JP), () => {
        RP(), AP(), fP(), zP.delete(JP)
      }
    }
  },
  45335: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(45343),
      fP = RP(45331);
    const sP = new class {
      constructor(PP) {
        this.pack = PP, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, PP.onWanted((() => {
          this.release()
        }))
      }
      setGame(PP) {
        if (void 0 === PP && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const JP = this.inGame();
        if (this.game = PP, this.update(), this.inGame() !== JP)
          for (const RP of this.gameListeners) RP()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(PP) {
        return this.gameListeners.add(PP), () => {
          this.gameListeners.delete(PP)
        }
      }
      unwantedLeave(PP) {
        PP && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(PP) {
        null !== PP && PP === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const PP = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, PP && this.setGame(void 0)
      }
      setSettled(PP) {
        this.settle = PP, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, AP.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(fP.d)
  },
  45323: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => LP,
      j: () => lP,
      k: () => TP,
      o: () => DP,
      r: () => aP,
      s: () => YP
    });
    var AP = RP(3042);
    const fP = 8388608,
      sP = 1e3,
      SP = 3e4;
    class GP extends Error {
      constructor(PP, JP, RP) {
        super(`${"fetch"===PP?"fetching":"decoding"} ${JP} failed`, RP), this.stage = PP, this.source = JP, this.name = "ShellImageError"
      }
    }
    async function lP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.G,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return IP(await wP(PP, JP), "string" === typeof PP ? PP : null, RP)
    }
    async function wP(PP, JP) {
      if ("string" !== typeof PP) return PP;
      try {
        return await JP(PP)
      } catch (RP) {
        throw new GP("fetch", PP, {
          cause: RP
        })
      }
    }
    async function IP(PP, JP, RP) {
      try {
        const JP = new Blob([PP.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(JP, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: RP
        })
      } catch (AP) {
        throw new GP("decode", null !== JP && void 0 !== JP ? JP : `${PP.byteLength} bytes`, {
          cause: AP
        })
      }
    }
    let gP = null;
    const jP = new Map;
    let vP = 1;
    const yP = new Map,
      zP = new Map,
      pP = new Map;
    let xP = null;

    function LP(PP) {
      var JP;
      if (gP = PP, null !== PP) {
        null === (JP = PP.lGP) || void 0 === JP || JP.call(PP, nP);
        for (const [JP, RP] of jP) HP(PP, JP, RP);
        jP.clear()
      }
    }

    function HP(PP, JP, RP) {
      yP.has(JP) && void 0 !== PP.gGP ? PP.gGP(JP, RP) : PP.wGP(JP, RP)
    }

    function ZP(PP, JP) {
      gP ? HP(gP, PP, JP) : jP.set(PP, JP)
    }

    function nP(PP) {
      const JP = yP.get(PP);
      void 0 === JP || JP.decoding || (JP.decoding = !0, IP(JP.bytes, JP.url, JP.orientation).then((RP => {
        JP.decoding = !1, yP.get(PP) === JP ? (JP.failures = 0, ZP(PP, RP)) : RP.close()
      }), (RP => {
        JP.decoding = !1, JP.failures++, 1 === JP.failures && console.warn(`shellImages: decoding image ${PP} again failed; trying again until it decodes`, RP), setTimeout((() => {
          nP(PP)
        }), Math.min(sP * 2 ** (JP.failures - 1), SP))
      })))
    }

    function DP(PP) {
      const JP = vP++;
      return ZP(JP, PP), JP
    }
    async function TP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AP.G,
        fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (sP && "string" === typeof JP && function() {
          if (null === xP) {
            if ("undefined" === typeof window) return !1;
            let PP = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === PP) try {
              PP = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            xP = "off" !== PP
          }
          return xP
        }()) {
        const AP = function(PP, JP, RP, AP) {
          const fP = `${RP} ${PP}`,
            sP = zP.get(fP);
          if (void 0 === sP) {
            const sP = {
              key: fP,
              holders: new Set([AP]),
              loaded: hP(PP, JP, RP, !0)
            };
            return zP.set(fP, sP), sP.loaded.then((PP => {
              pP.set(PP.id, sP)
            }), (() => {
              zP.get(fP) === sP && zP.delete(fP)
            })), sP.loaded
          }
          if (sP.holders.has(AP)) return null;
          return sP.holders.add(AP), sP.loaded.catch((() => hP(PP, JP, RP, !0)))
        }(JP, RP, fP, PP);
        if (null !== AP) return AP
      }
      return hP(JP, RP, fP, sP)
    }
    async function hP(PP, JP, RP, AP) {
      const sP = "string" === typeof PP ? PP : null,
        SP = await wP(PP, JP),
        GP = await IP(SP, sP, RP),
        {
          width: lP,
          height: gP
        } = GP,
        jP = vP++;
      return AP && lP * gP * 4 >= fP && yP.set(jP, {
        bytes: SP.slice(),
        url: sP,
        orientation: RP,
        decoding: !1,
        failures: 0
      }), ZP(jP, GP), {
        id: jP,
        width: lP,
        height: gP
      }
    }

    function aP(PP, JP) {
      const RP = pP.get(JP);
      void 0 !== RP && (!RP.holders.delete(PP) || RP.holders.size > 0) || iP(JP)
    }

    function YP(PP) {
      const JP = pP.get(PP);
      void 0 !== JP && JP.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${PP} is shared: releaseHeldImage releases it once its last holder does`) : iP(PP)
    }

    function iP(PP) {
      var JP;
      const RP = pP.get(PP);
      void 0 !== RP && (pP.delete(PP), zP.get(RP.key) === RP && zP.delete(RP.key)), yP.delete(PP);
      const AP = jP.get(PP);
      if (AP) return AP.close(), void jP.delete(PP);
      null === (JP = gP) || void 0 === JP || JP.vGP(PP)
    }
  },
  45220: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_models_bg.3cb758873c31b932d200.wasm"
  },
  45214: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_workers_bg.43e55b79d3057763a48c.wasm"
  },
  41916: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41908: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41919: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  41903: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41910: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  45207: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      g: () => AP
    });
    const AP = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new RP.U(RP(45214))
      }
    };
    const fP = {
      name: "bloxd_wasm_models",
      url: function() {
        return new RP.U(RP(45220))
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);