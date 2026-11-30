export const id = 249;
export const ids = [249];
export const modules = {
  43319: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      c: () => PC
    });
    var oC = lC(2479),
      aC = lC(1180);

    function PC(CC, DC) {
      return null !== CC.gameSource && (0, oC.n)(DC, CC.gameSource)
    }

    function AC(CC, DC) {
      if (null === CC.gameSource || "" === CC.gameSource || null === DC) return !0;
      const lC = (0, aC.l)(DC) ? (0, aC.n)(DC) : null;
      return null !== lC && PC(CC, lC)
    }
  },
  43299: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC
    });
    var oC = lC(684),
      aC = lC(43301),
      PC = lC(38360);
    async function AC(CC) {
      const DC = await (0, aC.j)({
        Helmet: lC(40056),
        Chestplate: lC(40059),
        Gauntlets: lC(40073),
        Leggings: lC(40063),
        Boots: lC(40065)
      } [oC.d[CC]]);
      try {
        return (0, PC.p)(DC)
      } finally {
        DC.close()
      }
    }
    const KC = new class {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC.o;
        this.decode = CC, this.register = DC, this.decoded = new Map
      }
      warm() {
        for (let CC = 0; CC < oC.d.length; CC++) this.part(CC).catch((DC => {
          console.warn(`The grayscale armour ${oC.d[CC]} image didn't decode ahead of use`, DC)
        }))
      }
      async load(CC, DC) {
        const {
          width: lC,
          height: PC,
          pixels: AC
        } = await this.part(CC), KC = new ImageData(function(CC, DC) {
          const lC = new Uint8ClampedArray(CC.length);
          for (let oC = 0; oC < CC.length; oC += 4) lC[oC] = Math.round(CC[oC] * DC[0] / 255), lC[oC + 1] = Math.round(CC[oC + 1] * DC[1] / 255), lC[oC + 2] = Math.round(CC[oC + 2] * DC[2] / 255), lC[oC + 3] = CC[oC + 3];
          return lC
        }(AC, function(CC) {
          return [CC >>> 16 & 255, CC >>> 8 & 255, 255 & CC]
        }(DC)), lC, PC);
        let LC;
        try {
          LC = await createImageBitmap(KC, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (vC) {
          throw new aC.d("decode", `grayscale armour ${oC.d[CC]}`, {
            cause: vC
          })
        }
        return {
          id: this.register(LC),
          width: lC,
          height: PC
        }
      }
      part(CC) {
        const DC = this.decoded.get(CC);
        if (void 0 !== DC) return DC;
        const lC = this.decode(CC).catch((DC => {
          throw this.decoded.delete(CC), DC instanceof aC.d ? DC : new aC.d("decode", `grayscale armour ${oC.d[CC]}`, {
            cause: DC
          })
        }));
        return this.decoded.set(CC, lC), lC
      }
    }
  },
  43296: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      g: () => yC,
      j: () => bC,
      n: () => cC,
      p: () => rC
    });
    var oC = lC(38353),
      aC = lC(43299),
      PC = lC(43301);
    const AC = 396,
      KC = 1,
      LC = 2,
      vC = 3,
      bC = {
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
      cC = {
        File: 0,
        Item: 1
      },
      hC = 0,
      kC = 1,
      QC = 2;

    function rC(CC) {
      const DC = (0, oC.r)();
      DC.catch((() => {}));
      let aC = null;
      return {
        glbUrl: CC,
        lifeformAtlasUrl: async CC => (await DC).lifeformAtlasUrl(CC),
        armourAtlasUrl: async () => (await lC.e(239).then((() => lC(36008)))).armourAtlasUrl,
        capeUrl: async CC => (await DC).capeUrl(CC),
        attachmentImageUrl: async CC => (await DC).attachmentImageUrl(CC),
        blockImageUrl: async CC => (await DC).blockImageUrl(CC),
        groupAtlasUrl: async CC => (await DC).groupAtlasUrl(CC),
        particleTextureUrl: async CC => (await DC).particleTextureUrl(CC),
        particleItemUrl: async CC => (aC ??= lC.e(46).then((() => lC(55497))).catch((CC => {
          throw aC = null, CC
        })), (await aC).particleItemUrl(CC))
      }
    }
    class yC {
      constructor(CC, DC) {
        var lC, AC, KC, LC;
        let vC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = CC, this.onFailure = DC, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.uQ = !1, this.load = null !== (lC = vC.load) && void 0 !== lC ? lC : (CC, DC, lC) => (0, PC.l)(CC, vC.fetchImage, DC, lC), this.release = null !== (AC = vC.release) && void 0 !== AC ? AC : PC.p, this.fetchFile = null !== (KC = vC.fetchFile) && void 0 !== KC ? KC : CC => (0, oC.k)(CC), this.greyscaleArmour = null !== (LC = vC.greyscaleArmour) && void 0 !== LC ? LC : aC.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(CC, DC) {
        this.glbWrittenImages.set(CC, wC(DC))
      }
      glbTaken(CC, DC) {
        const lC = this.glbWrittenImages.get(CC);
        this.glbWrittenImages.delete(CC), DC && this.setGlbImages(CC, void 0 !== lC && lC.length > 0 ? lC : void 0)
      }
      setGlbImages(CC, DC) {
        var lC;
        this.glbTakenCount.set(CC, (null !== (lC = this.glbTakenCount.get(CC)) && void 0 !== lC ? lC : 0) + 1), void 0 === DC ? this.glbImages.delete(CC) : this.glbImages.set(CC, DC);
        const oC = [];
        for (const {
            key: aC
          }
          of this.loading.values()) aC.kind === bC.Glb && aC.word === CC && oC.push(aC);
        for (let aC = this.ready.length - 1; aC >= 0; aC--) {
          const {
            key: DC,
            id: lC
          } = this.ready[aC];
          DC.kind === bC.Glb && DC.word === CC && (this.ready.splice(aC, 1), null !== lC && (this.answered.delete(lC), this.release(lC)), oC.push(DC))
        }
        this.loadAgain(oC)
      }
      onEvent(CC) {
        if (this.uQ) return;
        const DC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
        for (let lC = 0; lC + 8 <= CC.byteLength; lC += 8) {
          const CC = DC.getUint8(lC),
            oC = DC.getUint32(lC + 4, !0);
          if (CC === vC) {
            this.answered.delete(oC), this.release(oC);
            continue
          }
          const aC = {
            kind: DC.getUint8(lC + 1),
            index: DC.getUint8(lC + 2),
            word: oC
          };
          CC === KC ? this.want(aC) : CC === LC && this.loading.delete(iC(aC))
        }
      }
      reload(CC, DC) {
        const lC = lC => CC.includes(lC.kind) && (void 0 === DC || DC(lC)),
          oC = new Map;
        for (const aC of this.answered.values()) lC(aC) && oC.set(iC(aC), aC);
        for (const [aC, {
            key: PC
          }] of this.loading) lC(PC) && oC.set(aC, PC);
        this.loadAgain(oC.values())
      }
      loadAgain(CC) {
        for (const DC of CC) this.loading.delete(iC(DC)), this.want(DC)
      }
      drain(CC) {
        if (null !== CC)
          for (; this.ready.length > 0;) {
            if (!CC(AC, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.uQ = !0, this.loading.clear(), this.ready.length = 0;
        for (const CC of this.answered.keys()) this.release(CC);
        this.answered.clear()
      }
      want(CC) {
        const DC = iC(CC);
        if (this.loading.has(DC)) return;
        const lC = {
          key: CC
        };
        this.loading.set(DC, lC), this.loadKey(CC).then((oC => {
          this.uQ || this.loading.get(DC) !== lC ? this.release(oC.id) : (this.loading.delete(DC), this.answered.set(oC.id, CC), this.ready.push({
            record: RC(CC, hC, oC),
            key: CC,
            id: oC.id
          }))
        }), (oC => {
          if (this.uQ || this.loading.get(DC) !== lC) return;
          this.loading.delete(DC), this.onFailure({
            key: CC,
            error: oC
          });
          const aC = oC instanceof PC.d && "decode" === oC.stage ? kC : QC;
          this.ready.push({
            record: RC(CC, aC, null),
            key: CC,
            id: null
          })
        }))
      }
      async loadKey(CC) {
        switch (CC.kind) {
          case bC.Glb:
            return this.load(await this.glbImage(CC), "none");
          case bC.LifeformAtlas:
            return this.load(XC(await this.sources.lifeformAtlasUrl(CC.word), CC), "none", !0);
          case bC.ArmourAtlas:
            return this.load(XC(await this.sources.armourAtlasUrl(), CC), "none");
          case bC.Cape:
            return this.load(XC(await this.sources.capeUrl(CC.word), CC), "none");
          case bC.AttachmentImage:
            return this.load(XC(await this.sources.attachmentImageUrl(CC.word), CC), "none");
          case bC.GroupAtlas:
            return this.load(XC(await this.sources.groupAtlasUrl(CC.word), CC), "none");
          case bC.BlockImage:
            return this.load(XC(await this.sources.blockImageUrl(CC.word), CC), "none");
          case bC.Particle: {
            const DC = await (CC.index === cC.Item ? this.sources.particleItemUrl(CC.word) : this.sources.particleTextureUrl(CC.word));
            return this.load(XC(DC, CC), "flipY")
          }
          case bC.GreyscaleArmour:
            return this.greyscaleArmour.load(CC.index, CC.word);
          default:
            throw new PC.d("fetch", `image kind ${CC.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(CC) {
        var DC;
        let lC = this.glbImages.get(CC.word);
        if (void 0 === lC) {
          const DC = this.glbTakenCount.get(CC.word),
            oC = XC(await this.sources.glbUrl(CC.word), CC);
          try {
            lC = wC(await this.fetchFile(oC))
          } catch (aC) {
            throw new PC.d("fetch", oC, {
              cause: aC
            })
          }
          this.glbTakenCount.get(CC.word) === DC && this.glbImages.set(CC.word, lC)
        }
        const oC = null === (DC = lC) || void 0 === DC ? void 0 : DC[CC.index];
        if (!oC) throw new PC.d("decode", `image ${CC.index} of file ${2147483647&CC.word}`, {
          cause: null
        });
        return oC
      }
    }

    function iC(CC) {
      let {
        kind: DC,
        index: lC,
        word: oC
      } = CC;
      return `${DC}:${lC}:${oC}`
    }

    function XC(CC, DC) {
      if (null === CC) throw new PC.d("fetch", `no URL for image ${iC(DC)}`, {
        cause: null
      });
      return CC
    }

    function RC(CC, DC, lC) {
      var oC, aC, PC;
      const AC = new Uint8Array(16),
        KC = new DataView(AC.buffer);
      return KC.setUint8(0, CC.kind), KC.setUint8(1, CC.index), KC.setUint8(2, DC), KC.setUint32(4, CC.word, !0), KC.setUint32(8, null !== (oC = null === lC || void 0 === lC ? void 0 : lC.id) && void 0 !== oC ? oC : 0, !0), KC.setUint16(12, Math.min(null !== (aC = null === lC || void 0 === lC ? void 0 : lC.width) && void 0 !== aC ? aC : 0, 65535), !0), KC.setUint16(14, Math.min(null !== (PC = null === lC || void 0 === lC ? void 0 : lC.height) && void 0 !== PC ? PC : 0, 65535), !0), AC
    }
    const EC = 1179937895,
      xC = 1313821514,
      nC = 5130562;

    function wC(CC) {
      var DC;
      const lC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      if (CC.byteLength < 20 || lC.getUint32(0, !0) !== EC || lC.getUint32(16, !0) !== xC) return [];
      let oC, aC = 20 + lC.getUint32(12, !0);
      try {
        oC = JSON.parse((new TextDecoder).decode(CC.subarray(20, aC)))
      } catch {
        return []
      }
      for (; aC + 8 <= CC.byteLength && lC.getUint32(aC + 4, !0) !== nC;) aC += 8 + lC.getUint32(aC, !0);
      const PC = null !== (DC = oC.images) && void 0 !== DC ? DC : [];
      if (0 === PC.length || aC + 8 > CC.byteLength) return PC.map((() => null));
      const AC = CC.subarray(aC + 8, Math.min(CC.byteLength, aC + 8 + lC.getUint32(aC, !0)));
      return PC.map((CC => {
        var DC, lC, aC;
        const PC = void 0 === CC.bufferView || null === (DC = oC.bufferViews) || void 0 === DC ? void 0 : DC[CC.bufferView];
        if (!PC || 0 !== (null !== (lC = PC.buffer) && void 0 !== lC ? lC : 0) || void 0 === PC.byteLength) return null;
        const KC = null !== (aC = PC.byteOffset) && void 0 !== aC ? aC : 0,
          LC = KC + PC.byteLength;
        return LC <= AC.byteLength ? AC.slice(KC, LC) : null
      }))
    }
  },
  43307: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => bC,
      d: () => PC,
      f: () => cC,
      j: () => AC
    });
    var oC = lC(43296),
      aC = lC(38353);
    const PC = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(CC) {
        this.change((() => {
          this.page = CC
        }))
      }
      setSessionFiles(CC) {
        const DC = void 0 !== this.session && void 0 === CC;
        if (this.change((() => {
            this.session = CC
          })), DC)
          for (const lC of [...this.pageListeners]) lC()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(CC) {
        return this.pageListeners.add(CC), () => {
          this.pageListeners.delete(CC)
        }
      }
      setFollower(CC) {
        this.follower = CC, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const CC of [...this.wantedListeners]) CC();
        this.startFollower()
      }
      onWanted(CC) {
        return this.wantedListeners.add(CC), () => {
          this.wantedListeners.delete(CC)
        }
      }
      onChange(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      startFollower() {
        const CC = this.follower;
        this.isWanted && null !== CC && (this.follower = null, CC((() => {
          this.follower = CC
        })))
      }
      change(CC) {
        const DC = this.current;
        if (CC(), this.current !== DC)
          for (const lC of this.listeners) lC()
      }
    };

    function AC(CC, DC) {
      return {
        ...CC,
        armourAtlasUrl: () => {
          var lC, oC;
          return null !== (lC = null === (oC = DC()) || void 0 === oC ? void 0 : oC.armourAtlasUrl()) && void 0 !== lC ? lC : CC.armourAtlasUrl()
        },
        lifeformAtlasUrl: lC => LC(DC(), (CC => CC.LIFEFORM_ATLAS_PATHS[lC]), (() => CC.lifeformAtlasUrl(lC))),
        groupAtlasUrl: lC => LC(DC(), (CC => CC.GROUP_ATLAS_PATHS[lC]), (() => CC.groupAtlasUrl(lC))),
        particleItemUrl: oC => vC(DC(), (async () => {
          const CC = await lC.e(46).then((() => lC(55497))).catch((() => null));
          return (null === CC || void 0 === CC ? void 0 : CC.particleItemSprite(oC)) || null
        }), (() => CC.particleItemUrl(oC))),
        blockImageUrl: lC => vC(DC(), (async () => {
          var CC, DC;
          return null !== (CC = null === (DC = await KC()) || void 0 === DC ? void 0 : DC.blockImageName(lC)) && void 0 !== CC ? CC : null
        }), (() => CC.blockImageUrl(lC)))
      }
    }

    function KC() {
      return (0, aC.r)().catch((() => null))
    }

    function LC(CC, DC, lC) {
      return vC(CC, (async () => {
        var CC;
        const lC = await KC(),
          oC = null === lC ? null : DC(lC),
          aC = null !== (CC = null === oC || void 0 === oC ? void 0 : oC.slice(oC.lastIndexOf("/") + 1)) && void 0 !== CC ? CC : null;
        return "Player_Atlas" === aC ? null : aC
      }), lC)
    }
    async function vC(CC, DC, lC) {
      if (null !== CC) {
        const lC = await DC(),
          oC = null === lC ? null : CC.textureUrl(lC);
        if (null !== oC) return oC
      }
      return lC()
    }
    const bC = 0;

    function cC(CC) {
      const DC = [oC.j.ArmourAtlas, oC.j.LifeformAtlas, oC.j.GroupAtlas, oC.j.BlockImage, oC.j.Particle];
      CC.reload(DC, (CC => {
        switch (CC.kind) {
          case oC.j.Particle:
            return CC.index === oC.n.Item;
          case oC.j.LifeformAtlas:
            return CC.word !== bC;
          default:
            return !0
        }
      }))
    }
  },
  43231: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC,
      f: () => KC,
      h: () => aC,
      l: () => PC
    });
    const oC = 1e3;

    function aC() {
      LC((() => {
        window.location.reload()
      }))
    }

    function PC() {
      return new Promise((() => {}))
    }

    function AC(CC) {
      LC((() => {
        window.location.replace(CC(window.location.href))
      }))
    }

    function KC(CC) {
      Promise.resolve().then((() => lC(137))).then((DC => {
        let {
          currentUrl: lC
        } = DC;
        AC((() => lC.mergeSearchParamsInto(CC)))
      }), (() => {
        AC((() => CC))
      }))
    }

    function LC(CC) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => lC(2004))).then((DC => {
        let {
          prepareForUnloadWithoutConfirmation: lC
        } = DC;
        try {
          lC()
        } catch (oC) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", oC), window.onbeforeunload = null
        }
        CC()
      }), (() => {
        window.onbeforeunload = null, CC()
      })) : CC()
    }
  },
  43202: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC,
      g: () => vC
    });
    var oC = lC(38019),
      aC = lC(43191),
      PC = lC(5424),
      AC = lC(346),
      KC = lC(38221);
    async function LC(CC, DC) {
      return await Promise.all([(0, PC.h)(void 0, !0), (0, AC.o)()]), (0, oC.k)(CC, aC.f, {
        ...DC,
        memoryMaximumBytes: (0, KC.p)()
      })
    }
    async function vC() {
      return await (0, PC.h)(void 0, !0), (0, oC.l)((0, KC.p)())
    }
  },
  38036: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => yC,
      e: () => bC,
      h: () => kC,
      l: () => cC,
      m: () => iC,
      q: () => QC,
      s: () => rC,
      w: () => hC
    });
    const oC = 30,
      aC = 4;
    let PC = 0,
      AC = !1,
      KC = !1,
      LC = Number.NEGATIVE_INFINITY,
      vC = [];

    function bC() {
      0 === PC && (AC = !1, KC = !1), PC++;
      let CC = !1;
      return () => {
        CC || (CC = !0, PC--)
      }
    }

    function cC(CC) {
      CC && (KC = !0)
    }

    function hC() {
      return KC
    }

    function kC(CC) {
      AC = CC
    }

    function QC() {
      return PC > 0
    }

    function rC(CC) {
      return !(PC > 0 && (AC || CC - LC < 1e3 / oC - aC)) && (LC = CC, !0)
    }

    function yC(CC) {
      return vC.push(CC), () => {
        vC = vC.filter((DC => DC !== CC))
      }
    }

    function iC() {
      if (0 === vC.length) return;
      const CC = vC;
      vC = [];
      for (const lC of CC) try {
        lC()
      } catch (DC) {
        console.warn("[bloxd-previews] an after-draw callback threw", DC)
      }
    }
  },
  43240: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => nC,
      h: () => hC,
      j: () => RC,
      n: () => xC,
      o: () => EC,
      p: () => wC
    });
    var oC = lC(202),
      aC = lC(22),
      PC = lC(29),
      AC = lC(4159),
      KC = lC(1450),
      LC = lC(35750),
      vC = lC(326),
      bC = lC(125),
      cC = lC(196);

    function hC() {
      var CC;
      const DC = (0, AC.G)(),
        lC = function(CC, DC) {
          return {
            sampleCount: CC.antiAliasing ? 4 : 1,
            n: (0, AC.x)(CC.pixelScale, DC),
            pixelated: (0, AC.w)(CC.pixelSmoothing)
          }
        }(aC.e.get("clientEscMenuOptions"), DC);
      return lC.sampleCount > 1 && (0, LC.c)() && (lC.sampleCount = 1), lC.n = null !== (CC = (0, LC.k)()) && void 0 !== CC ? CC : lC.n, oC.k.includes((0, bC.getSoftwareRenderer)()) && (lC.sampleCount = 1, lC.n = Math.max(lC.n, (0, AC.x)(cC.s.pixelScale, DC))), lC
    }
    let kC = null,
      QC = null;
    const rC = new Set;
    let yC = null;

    function iC() {
      for (const CC of rC) CC()
    }

    function XC() {
      if (null === kC) {
        const CC = document.createElement("div");
        CC.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", CC.setAttribute("aria-hidden", "true"), document.body.append(CC), QC = CC, kC = new AC.c(CC, iC)
      }
      return kC
    }

    function RC(CC) {
      const DC = (0, AC.m)(),
        [lC, oC] = XC().size(DC);
      return (0, AC.h)(lC, oC, DC, CC.n)
    }

    function EC(CC) {
      var DC, lC, oC, aC;
      const PC = (0, AC.m)(),
        [LC, vC] = XC().size(PC);
      if (LC <= 0 || vC <= 0) return null;
      const bC = (0, AC.h)(LC, vC, PC, hC().n);
      return (0, AC.f)(CC, bC), CC.style.left = `${null!==(DC=null===(lC=yC)||void 0===lC?void 0:lC.rect.left)&&void 0!==DC?DC:0}px`, CC.style.top = `${null!==(oC=null===(aC=yC)||void 0===aC?void 0:aC.rect.top)&&void 0!==oC?oC:0}px`, (0, KC.fb)(CC.style, yC), bC
    }

    function xC(CC) {
      yC = CC, XC(), (0, KC.Y)(QC.style, CC, ""), iC()
    }

    function nC(CC, DC) {
      CC.style.imageRendering = (0, AC.K)(DC.pixelated)
    }

    function wC(CC, DC) {
      const lC = (0, PC.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          nC(CC, hC()), DC()
        })),
        oC = (0, LC.w)(DC),
        aC = (0, vC.k)(DC);
      return XC(), rC.add(DC), () => {
        lC(), oC(), aC(), rC.delete(DC)
      }
    }
  },
  43311: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(43319),
      aC = lC(43307);
    const PC = new class {
      constructor(CC) {
        this.pack = CC, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, CC.onWanted((() => {
          this.release()
        }))
      }
      setGame(CC) {
        if (void 0 === CC && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const DC = this.inGame();
        if (this.game = CC, this.update(), this.inGame() !== DC)
          for (const lC of this.gameListeners) lC()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(CC) {
        return this.gameListeners.add(CC), () => {
          this.gameListeners.delete(CC)
        }
      }
      unwantedLeave(CC) {
        CC && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(CC) {
        null !== CC && CC === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const CC = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, CC && this.setGame(void 0)
      }
      setSettled(CC) {
        this.settle = CC, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, oC.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(aC.d)
  },
  43301: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      g: () => rC,
      j: () => LC,
      l: () => EC,
      o: () => RC,
      p: () => xC
    });
    var oC = lC(2571);
    const aC = 8388608,
      PC = 1e3,
      AC = 3e4;
    class KC extends Error {
      constructor(CC, DC, lC) {
        super(`${"fetch"===CC?"fetching":"decoding"} ${DC} failed`, lC), this.stage = CC, this.source = DC, this.name = "ShellImageError"
      }
    }
    async function LC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.R,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return bC(await vC(CC, DC), "string" === typeof CC ? CC : null, lC)
    }
    async function vC(CC, DC) {
      if ("string" !== typeof CC) return CC;
      try {
        return await DC(CC)
      } catch (lC) {
        throw new KC("fetch", CC, {
          cause: lC
        })
      }
    }
    async function bC(CC, DC, lC) {
      try {
        const DC = new Blob([CC.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(DC, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: lC
        })
      } catch (oC) {
        throw new KC("decode", null !== DC && void 0 !== DC ? DC : `${CC.byteLength} bytes`, {
          cause: oC
        })
      }
    }
    let cC = null;
    const hC = new Map;
    let kC = 1;
    const QC = new Map;

    function rC(CC) {
      var DC;
      if (cC = CC, null !== CC) {
        null === (DC = CC.WaC) || void 0 === DC || DC.call(CC, XC);
        for (const [DC, lC] of hC) yC(CC, DC, lC);
        hC.clear()
      }
    }

    function yC(CC, DC, lC) {
      QC.has(DC) && void 0 !== CC.gaC ? CC.gaC(DC, lC) : CC.maC(DC, lC)
    }

    function iC(CC, DC) {
      cC ? yC(cC, CC, DC) : hC.set(CC, DC)
    }

    function XC(CC) {
      const DC = QC.get(CC);
      void 0 === DC || DC.decoding || (DC.decoding = !0, bC(DC.bytes, DC.url, DC.orientation).then((lC => {
        DC.decoding = !1, QC.get(CC) === DC ? (DC.failures = 0, iC(CC, lC)) : lC.close()
      }), (lC => {
        DC.decoding = !1, DC.failures++, 1 === DC.failures && console.warn(`shellImages: decoding image ${CC} again failed; trying again until it decodes`, lC), setTimeout((() => {
          XC(CC)
        }), Math.min(PC * 2 ** (DC.failures - 1), AC))
      })))
    }

    function RC(CC) {
      const DC = kC++;
      return iC(DC, CC), DC
    }
    async function EC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.R,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        PC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const AC = "string" === typeof CC ? CC : null,
        KC = await vC(CC, DC),
        LC = await bC(KC, AC, lC),
        {
          width: cC,
          height: hC
        } = LC,
        rC = kC++;
      return PC && cC * hC * 4 >= aC && QC.set(rC, {
        bytes: KC.slice(),
        url: AC,
        orientation: lC,
        decoding: !1,
        failures: 0
      }), iC(rC, LC), {
        id: rC,
        width: cC,
        height: hC
      }
    }

    function xC(CC) {
      var DC;
      QC.delete(CC);
      const lC = hC.get(CC);
      if (lC) return lC.close(), void hC.delete(CC);
      null === (DC = cC) || void 0 === DC || DC.zaC(CC)
    }
  },
  43200: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_models_bg.d9e08f72658a5b7cb846.wasm"
  },
  43198: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_workers_bg.1fb5aa1e79253b53d805.wasm"
  },
  40065: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  40059: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  40073: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  40056: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  40063: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43191: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      f: () => oC
    });
    const oC = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new lC.U(lC(43198))
      }
    };
    const aC = {
      name: "bloxd_wasm_models",
      url: function() {
        return new lC.U(lC(43200))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);