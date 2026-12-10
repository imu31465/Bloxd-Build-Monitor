export const id = 275;
export const ids = [275];
export const modules = {
  42200: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      c: () => Vr
    });
    var mr = or(2670),
      xr = or(707);

    function Vr(rr, Wr) {
      return null !== rr.gameSource && (0, mr.m)(Wr, rr.gameSource)
    }

    function Zr(rr, Wr) {
      if (null === rr.gameSource || "" === rr.gameSource || null === Wr) return !0;
      const or = (0, xr.l)(Wr) ? (0, xr.n)(Wr) : null;
      return null !== or && Vr(rr, or)
    }
  },
  42154: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => dr
    });
    var mr = or(691),
      xr = or(42157),
      Vr = or(39946);
    async function Zr(rr) {
      const Wr = await (0, xr.h)({
        Helmet: or(42162),
        Chestplate: or(42164),
        Gauntlets: or(42169),
        Leggings: or(42175),
        Boots: or(42184)
      } [mr.c[rr]]);
      try {
        return (0, Vr.q)(Wr)
      } finally {
        Wr.close()
      }
    }
    const dr = new class {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xr.p;
        this.decode = rr, this.register = Wr, this.decoded = new Map
      }
      warm() {
        for (let rr = 0; rr < mr.c.length; rr++) this.part(rr).catch((Wr => {
          console.warn(`The grayscale armour ${mr.c[rr]} image didn't decode ahead of use`, Wr)
        }))
      }
      async load(rr, Wr) {
        const {
          width: or,
          height: Vr,
          pixels: Zr
        } = await this.part(rr), dr = new ImageData(function(rr, Wr) {
          const or = new Uint8ClampedArray(rr.length);
          for (let mr = 0; mr < rr.length; mr += 4) or[mr] = Math.round(rr[mr] * Wr[0] / 255), or[mr + 1] = Math.round(rr[mr + 1] * Wr[1] / 255), or[mr + 2] = Math.round(rr[mr + 2] * Wr[2] / 255), or[mr + 3] = rr[mr + 3];
          return or
        }(Zr, function(rr) {
          return [rr >>> 16 & 255, rr >>> 8 & 255, 255 & rr]
        }(Wr)), or, Vr);
        let Rr;
        try {
          Rr = await createImageBitmap(dr, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (gr) {
          throw new xr.b("decode", `grayscale armour ${mr.c[rr]}`, {
            cause: gr
          })
        }
        return {
          id: this.register(Rr),
          width: or,
          height: Vr
        }
      }
      part(rr) {
        const Wr = this.decoded.get(rr);
        if (void 0 !== Wr) return Wr;
        const or = this.decode(rr).catch((Wr => {
          throw this.decoded.delete(rr), Wr instanceof xr.b ? Wr : new xr.b("decode", `grayscale armour ${mr.c[rr]}`, {
            cause: Wr
          })
        }));
        return this.decoded.set(rr, or), or
      }
    }
  },
  42149: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      d: () => Ur,
      h: () => Xr,
      l: () => nr,
      m: () => Nr
    });
    var mr = or(39934),
      xr = or(42154),
      Vr = or(42157);
    const Zr = 396,
      dr = 1,
      Rr = 2,
      gr = 3,
      Xr = {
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
      nr = {
        File: 0,
        Item: 1
      },
      Sr = 0,
      Er = 1,
      Br = 2;

    function Nr(rr) {
      const Wr = (0, mr.o)();
      Wr.catch((() => {}));
      let xr = null;
      return {
        glbUrl: rr,
        lifeformAtlasUrl: async rr => (await Wr).lifeformAtlasUrl(rr),
        armourAtlasUrl: async () => (await or.e(10).then((() => or(37635)))).armourAtlasUrl,
        capeUrl: async rr => (await Wr).capeUrl(rr),
        attachmentImageUrl: async rr => (await Wr).attachmentImageUrl(rr),
        blockImageUrl: async rr => (await Wr).blockImageUrl(rr),
        groupAtlasUrl: async rr => (await Wr).groupAtlasUrl(rr),
        particleTextureUrl: async rr => (await Wr).particleTextureUrl(rr),
        particleItemUrl: async rr => (xr ??= or.e(50).then((() => or(54300))).catch((rr => {
          throw xr = null, rr
        })), (await xr).particleItemUrl(rr))
      }
    }
    class Ur {
      constructor(rr, Wr) {
        var or, Zr, dr, Rr;
        let gr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = rr, this.onFailure = Wr, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.wE = !1, this.load = null !== (or = gr.load) && void 0 !== or ? or : (rr, Wr, or) => (0, Vr.k)(this, rr, gr.fetchImage, Wr, or), this.release = null !== (Zr = gr.release) && void 0 !== Zr ? Zr : rr => {
          (0, Vr.t)(this, rr)
        }, this.fetchFile = null !== (dr = gr.fetchFile) && void 0 !== dr ? dr : rr => (0, mr.k)(rr), this.greyscaleArmour = null !== (Rr = gr.greyscaleArmour) && void 0 !== Rr ? Rr : xr.c
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(rr, Wr) {
        this.glbWrittenImages.set(rr, Qr(Wr))
      }
      glbTaken(rr, Wr) {
        const or = this.glbWrittenImages.get(rr);
        this.glbWrittenImages.delete(rr), Wr && this.setGlbImages(rr, void 0 !== or && or.length > 0 ? or : void 0)
      }
      setGlbImages(rr, Wr) {
        var or;
        this.glbTakenCount.set(rr, (null !== (or = this.glbTakenCount.get(rr)) && void 0 !== or ? or : 0) + 1), void 0 === Wr ? this.glbImages.delete(rr) : this.glbImages.set(rr, Wr);
        const mr = [];
        for (const {
            key: xr
          }
          of this.loading.values()) xr.kind === Xr.Glb && xr.word === rr && mr.push(xr);
        for (let xr = this.ready.length - 1; xr >= 0; xr--) {
          const {
            key: Wr,
            id: or
          } = this.ready[xr];
          Wr.kind === Xr.Glb && Wr.word === rr && (this.ready.splice(xr, 1), null !== or && (this.answered.delete(or), this.release(or)), mr.push(Wr))
        }
        this.loadAgain(mr)
      }
      onEvent(rr) {
        if (this.wE) return;
        const Wr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
        for (let or = 0; or + 8 <= rr.byteLength; or += 8) {
          const rr = Wr.getUint8(or),
            mr = Wr.getUint32(or + 4, !0);
          if (rr === gr) {
            this.answered.delete(mr), this.release(mr);
            continue
          }
          const xr = {
            kind: Wr.getUint8(or + 1),
            index: Wr.getUint8(or + 2),
            word: mr
          };
          rr === dr ? this.want(xr) : rr === Rr && this.loading.delete(zr(xr))
        }
      }
      reload(rr, Wr) {
        const or = or => rr.includes(or.kind) && (void 0 === Wr || Wr(or)),
          mr = new Map;
        for (const xr of this.answered.values()) or(xr) && mr.set(zr(xr), xr);
        for (const [xr, {
            key: Vr
          }] of this.loading) or(Vr) && mr.set(xr, Vr);
        this.loadAgain(mr.values())
      }
      loadAgain(rr) {
        for (const Wr of rr) this.loading.delete(zr(Wr)), this.want(Wr)
      }
      drain(rr) {
        if (null !== rr)
          for (; this.ready.length > 0;) {
            if (!rr(Zr, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.wE = !0, this.loading.clear(), this.ready.length = 0;
        for (const rr of this.answered.keys()) this.release(rr);
        this.answered.clear()
      }
      want(rr) {
        const Wr = zr(rr);
        if (this.loading.has(Wr)) return;
        const or = {
          key: rr
        };
        this.loading.set(Wr, or), this.loadKey(rr).then((mr => {
          this.wE || this.loading.get(Wr) !== or ? this.release(mr.id) : (this.loading.delete(Wr), this.answered.set(mr.id, rr), this.ready.push({
            record: pr(rr, Sr, mr),
            key: rr,
            id: mr.id
          }))
        }), (mr => {
          if (this.wE || this.loading.get(Wr) !== or) return;
          this.loading.delete(Wr), this.onFailure({
            key: rr,
            error: mr
          });
          const xr = mr instanceof Vr.b && "decode" === mr.stage ? Er : Br;
          this.ready.push({
            record: pr(rr, xr, null),
            key: rr,
            id: null
          })
        }))
      }
      async loadKey(rr) {
        switch (rr.kind) {
          case Xr.Glb:
            return this.load(await this.glbImage(rr), "none");
          case Xr.LifeformAtlas:
            return this.load(Dr(await this.sources.lifeformAtlasUrl(rr.word), rr), "none", !0);
          case Xr.ArmourAtlas:
            return this.load(Dr(await this.sources.armourAtlasUrl(), rr), "none");
          case Xr.Cape:
            return this.load(Dr(await this.sources.capeUrl(rr.word), rr), "none");
          case Xr.AttachmentImage:
            return this.load(Dr(await this.sources.attachmentImageUrl(rr.word), rr), "none");
          case Xr.GroupAtlas:
            return this.load(Dr(await this.sources.groupAtlasUrl(rr.word), rr), "none");
          case Xr.BlockImage:
            return this.load(Dr(await this.sources.blockImageUrl(rr.word), rr), "none");
          case Xr.Particle: {
            const Wr = await (rr.index === nr.Item ? this.sources.particleItemUrl(rr.word) : this.sources.particleTextureUrl(rr.word));
            return this.load(Dr(Wr, rr), "flipY")
          }
          case Xr.GreyscaleArmour:
            return this.greyscaleArmour.load(rr.index, rr.word);
          default:
            throw new Vr.b("fetch", `image kind ${rr.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(rr) {
        var Wr;
        let or = this.glbImages.get(rr.word);
        if (void 0 === or) {
          const Wr = this.glbTakenCount.get(rr.word),
            mr = Dr(await this.sources.glbUrl(rr.word), rr);
          try {
            or = Qr(await this.fetchFile(mr))
          } catch (xr) {
            throw new Vr.b("fetch", mr, {
              cause: xr
            })
          }
          this.glbTakenCount.get(rr.word) === Wr && this.glbImages.set(rr.word, or)
        }
        const mr = null === (Wr = or) || void 0 === Wr ? void 0 : Wr[rr.index];
        if (!mr) throw new Vr.b("decode", `image ${rr.index} of file ${2147483647&rr.word}`, {
          cause: null
        });
        return mr
      }
    }

    function zr(rr) {
      let {
        kind: Wr,
        index: or,
        word: mr
      } = rr;
      return `${Wr}:${or}:${mr}`
    }

    function Dr(rr, Wr) {
      if (null === rr) throw new Vr.b("fetch", `no URL for image ${zr(Wr)}`, {
        cause: null
      });
      return rr
    }

    function pr(rr, Wr, or) {
      var mr, xr, Vr;
      const Zr = new Uint8Array(16),
        dr = new DataView(Zr.buffer);
      return dr.setUint8(0, rr.kind), dr.setUint8(1, rr.index), dr.setUint8(2, Wr), dr.setUint32(4, rr.word, !0), dr.setUint32(8, null !== (mr = null === or || void 0 === or ? void 0 : or.id) && void 0 !== mr ? mr : 0, !0), dr.setUint16(12, Math.min(null !== (xr = null === or || void 0 === or ? void 0 : or.width) && void 0 !== xr ? xr : 0, 65535), !0), dr.setUint16(14, Math.min(null !== (Vr = null === or || void 0 === or ? void 0 : or.height) && void 0 !== Vr ? Vr : 0, 65535), !0), Zr
    }
    const Kr = 1179937895,
      Lr = 1313821514,
      lr = 5130562;

    function Qr(rr) {
      var Wr;
      const or = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
      if (rr.byteLength < 20 || or.getUint32(0, !0) !== Kr || or.getUint32(16, !0) !== Lr) return [];
      let mr, xr = 20 + or.getUint32(12, !0);
      try {
        mr = JSON.parse((new TextDecoder).decode(rr.subarray(20, xr)))
      } catch {
        return []
      }
      for (; xr + 8 <= rr.byteLength && or.getUint32(xr + 4, !0) !== lr;) xr += 8 + or.getUint32(xr, !0);
      const Vr = null !== (Wr = mr.images) && void 0 !== Wr ? Wr : [];
      if (0 === Vr.length || xr + 8 > rr.byteLength) return Vr.map((() => null));
      const Zr = rr.subarray(xr + 8, Math.min(rr.byteLength, xr + 8 + or.getUint32(xr, !0)));
      return Vr.map((rr => {
        var Wr, or, xr;
        const Vr = void 0 === rr.bufferView || null === (Wr = mr.bufferViews) || void 0 === Wr ? void 0 : Wr[rr.bufferView];
        if (!Vr || 0 !== (null !== (or = Vr.buffer) && void 0 !== or ? or : 0) || void 0 === Vr.byteLength) return null;
        const dr = null !== (xr = Vr.byteOffset) && void 0 !== xr ? xr : 0,
          Rr = dr + Vr.byteLength;
        return Rr <= Zr.byteLength ? Zr.slice(dr, Rr) : null
      }))
    }
  },
  42189: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      f: () => Vr,
      h: () => nr,
      k: () => Zr
    });
    var mr = or(42149),
      xr = or(39934);
    const Vr = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(rr) {
        this.change((() => {
          this.page = rr
        }))
      }
      setSessionFiles(rr) {
        const Wr = void 0 !== this.session && void 0 === rr;
        if (this.change((() => {
            this.session = rr
          })), Wr)
          for (const or of [...this.pageListeners]) or()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(rr) {
        return this.pageListeners.add(rr), () => {
          this.pageListeners.delete(rr)
        }
      }
      setFollower(rr) {
        this.follower = rr, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const rr of [...this.wantedListeners]) rr();
        this.startFollower()
      }
      onWanted(rr) {
        return this.wantedListeners.add(rr), () => {
          this.wantedListeners.delete(rr)
        }
      }
      onChange(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      startFollower() {
        const rr = this.follower;
        this.isWanted && null !== rr && (this.follower = null, rr((() => {
          this.follower = rr
        })))
      }
      change(rr) {
        const Wr = this.current;
        if (rr(), this.current !== Wr)
          for (const or of this.listeners) or()
      }
    };

    function Zr(rr, Wr) {
      return {
        ...rr,
        armourAtlasUrl: () => {
          var or, mr;
          return null !== (or = null === (mr = Wr()) || void 0 === mr ? void 0 : mr.armourAtlasUrl()) && void 0 !== or ? or : rr.armourAtlasUrl()
        },
        lifeformAtlasUrl: or => Rr(Wr(), (rr => rr.LIFEFORM_ATLAS_PATHS[or]), (() => rr.lifeformAtlasUrl(or))),
        groupAtlasUrl: or => Rr(Wr(), (rr => rr.GROUP_ATLAS_PATHS[or]), (() => rr.groupAtlasUrl(or))),
        particleItemUrl: mr => gr(Wr(), (async () => {
          const rr = await or.e(50).then((() => or(54300))).catch((() => null));
          return (null === rr || void 0 === rr ? void 0 : rr.particleItemSprite(mr)) || null
        }), (() => rr.particleItemUrl(mr))),
        blockImageUrl: or => gr(Wr(), (async () => {
          var rr, Wr;
          return null !== (rr = null === (Wr = await dr()) || void 0 === Wr ? void 0 : Wr.blockImageName(or)) && void 0 !== rr ? rr : null
        }), (() => rr.blockImageUrl(or)))
      }
    }

    function dr() {
      return (0, xr.o)().catch((() => null))
    }

    function Rr(rr, Wr, or) {
      return gr(rr, (async () => {
        var rr;
        const or = await dr(),
          mr = null === or ? null : Wr(or),
          xr = null !== (rr = null === mr || void 0 === mr ? void 0 : mr.slice(mr.lastIndexOf("/") + 1)) && void 0 !== rr ? rr : null;
        return "Player_Atlas" === xr ? null : xr
      }), or)
    }
    async function gr(rr, Wr, or) {
      if (null !== rr) {
        const or = await Wr(),
          mr = null === or ? null : rr.textureUrl(or);
        if (null !== mr) return mr
      }
      return or()
    }
    const Xr = 0;

    function nr(rr) {
      const Wr = [mr.h.ArmourAtlas, mr.h.LifeformAtlas, mr.h.GroupAtlas, mr.h.BlockImage, mr.h.Particle];
      rr.reload(Wr, (rr => {
        switch (rr.kind) {
          case mr.h.Particle:
            return rr.index === mr.l.Item;
          case mr.h.LifeformAtlas:
            return rr.word !== Xr;
          default:
            return !0
        }
      }))
    }
  },
  42083: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      c: () => dr,
      f: () => xr,
      g: () => Vr
    });
    const mr = 1e3;

    function xr() {
      Rr((() => {
        window.location.reload()
      }))
    }

    function Vr() {
      return new Promise((() => {}))
    }

    function Zr(rr) {
      Rr((() => {
        window.location.replace(rr(window.location.href))
      }))
    }

    function dr(rr) {
      Promise.resolve().then((() => or(113))).then((Wr => {
        let {
          currentUrl: or
        } = Wr;
        Zr((() => or.mergeSearchParamsInto(rr)))
      }), (() => {
        Zr((() => rr))
      }))
    }

    function Rr(rr) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => or(2083))).then((Wr => {
        let {
          prepareForUnloadWithoutConfirmation: or
        } = Wr;
        try {
          or()
        } catch (mr) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", mr), window.onbeforeunload = null
        }
        rr()
      }), (() => {
        window.onbeforeunload = null, rr()
      })) : rr()
    }
  },
  39570: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Dr,
      d: () => nr,
      f: () => Nr,
      g: () => Er,
      k: () => Sr,
      n: () => pr,
      q: () => Ur,
      t: () => zr,
      x: () => Br
    });
    const mr = 30,
      xr = 4;
    let Vr = 0,
      Zr = [],
      dr = !1,
      Rr = !1,
      gr = Number.NEGATIVE_INFINITY,
      Xr = [];

    function nr() {
      0 === Vr && (dr = !1, Rr = !1), Vr++;
      let rr = !1;
      return () => {
        rr || (rr = !0, Vr--)
      }
    }

    function Sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mr;
      Vr + Zr.length === 0 && (dr = !1);
      const Wr = {
        fps: rr
      };
      return Zr.push(Wr), () => {
        const rr = Zr.indexOf(Wr);
        rr >= 0 && Zr.splice(rr, 1)
      }
    }

    function Er(rr) {
      rr && (Rr = !0)
    }

    function Br() {
      return Rr
    }

    function Nr(rr) {
      dr = rr
    }

    function Ur() {
      return Vr > 0
    }

    function zr(rr) {
      return !(Vr + Zr.length > 0 && (dr || rr - gr < 1e3 / Math.min(Vr > 0 ? mr : 1 / 0, ...Zr.map((rr => rr.fps))) - xr)) && (gr = rr, !0)
    }

    function Dr(rr) {
      return Xr.push(rr), () => {
        Xr = Xr.filter((Wr => Wr !== rr))
      }
    }

    function pr() {
      if (0 === Xr.length) return;
      const rr = Xr;
      Xr = [];
      for (const or of rr) try {
        or()
      } catch (Wr) {
        console.warn("[bloxd-previews] an after-draw callback threw", Wr)
      }
    }
  },
  42093: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => lr,
      i: () => Sr,
      m: () => pr,
      p: () => Lr,
      s: () => Kr,
      u: () => Qr
    });
    var mr = or(832),
      xr = or(20),
      Vr = or(25),
      Zr = or(5294),
      dr = or(1443),
      Rr = or(37293),
      gr = or(922),
      Xr = or(103),
      nr = or(826);

    function Sr() {
      var rr;
      const Wr = (0, Zr.C)(),
        or = function(rr, Wr) {
          return {
            sampleCount: rr.antiAliasing ? 4 : 1,
            n: (0, Zr.u)(rr.pixelScale, Wr),
            pixelated: (0, Zr.q)(rr.pixelSmoothing)
          }
        }(xr.d.get("clientEscMenuOptions"), Wr);
      return or.sampleCount > 1 && (0, Rr.c)() && (or.sampleCount = 1), or.n = null !== (rr = (0, Rr.q)()) && void 0 !== rr ? rr : or.n, mr.h.includes((0, Xr.getSoftwareRenderer)()) && (or.sampleCount = 1, or.n = Math.max(or.n, (0, Zr.u)(nr.n.pixelScale, Wr))), or
    }
    let Er = null,
      Br = null;
    const Nr = new Set;
    let Ur = null;

    function zr() {
      for (const rr of Nr) rr()
    }

    function Dr() {
      if (null === Er) {
        const rr = document.createElement("div");
        rr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", rr.setAttribute("aria-hidden", "true"), document.body.append(rr), Br = rr, Er = new Zr.d(rr, zr)
      }
      return Er
    }

    function pr(rr) {
      const Wr = (0, Zr.l)(),
        [or, mr] = Dr().size(Wr);
      return (0, Zr.h)(or, mr, Wr, rr.n)
    }

    function Kr(rr) {
      var Wr, or, mr, xr;
      const Vr = (0, Zr.l)(),
        [Rr, gr] = Dr().size(Vr);
      if (Rr <= 0 || gr <= 0) return null;
      const Xr = (0, Zr.h)(Rr, gr, Vr, Sr().n);
      return (0, Zr.g)(rr, Xr), rr.style.left = `${null!==(Wr=null===(or=Ur)||void 0===or?void 0:or.rect.left)&&void 0!==Wr?Wr:0}px`, rr.style.top = `${null!==(mr=null===(xr=Ur)||void 0===xr?void 0:xr.rect.top)&&void 0!==mr?mr:0}px`, (0, dr.jb)(rr.style, Ur), Xr
    }

    function Lr(rr) {
      Ur = rr, Dr(), (0, dr.$)(Br.style, rr, ""), zr()
    }

    function lr(rr, Wr) {
      rr.style.imageRendering = (0, Zr.F)(Wr.pixelated)
    }

    function Qr(rr, Wr) {
      const or = (0, Vr.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          lr(rr, Sr()), Wr()
        })),
        mr = (0, Rr.C)(Wr),
        xr = (0, gr.r)(Wr);
      return Dr(), Nr.add(Wr), () => {
        or(), mr(), xr(), Nr.delete(Wr)
      }
    }
  },
  42198: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr
    });
    var mr = or(42200),
      xr = or(42189);
    const Vr = new class {
      constructor(rr) {
        this.pack = rr, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, rr.onWanted((() => {
          this.release()
        }))
      }
      setGame(rr) {
        if (void 0 === rr && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Wr = this.inGame();
        if (this.game = rr, this.update(), this.inGame() !== Wr)
          for (const or of this.gameListeners) or()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(rr) {
        return this.gameListeners.add(rr), () => {
          this.gameListeners.delete(rr)
        }
      }
      unwantedLeave(rr) {
        rr && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(rr) {
        null !== rr && rr === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const rr = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, rr && this.setGame(void 0)
      }
      setSettled(rr) {
        this.settle = rr, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, mr.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(xr.f)
  },
  42157: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      d: () => Kr,
      h: () => Rr,
      k: () => ar,
      n: () => nr,
      p: () => Fr,
      t: () => Ar,
      w: () => fr
    });
    var mr = or(3050);
    const xr = 8388608,
      Vr = 1e3,
      Zr = 3e4;
    class dr extends Error {
      constructor(rr, Wr, or) {
        super(`${"fetch"===rr?"fetching":"decoding"} ${Wr} failed`, or), this.stage = rr, this.source = Wr, this.name = "ShellImageError"
      }
    }
    async function Rr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr.G,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Sr(await gr(rr, Wr), "string" === typeof rr ? rr : null, or)
    }
    async function gr(rr, Wr) {
      if ("string" !== typeof rr) return rr;
      try {
        return await Wr(rr)
      } catch (or) {
        throw new dr("fetch", rr, {
          cause: or
        })
      }
    }
    let Xr = null;

    function nr(rr) {
      Xr = rr
    }
    async function Sr(rr, Wr, or) {
      const mr = Xr,
        xr = null === mr ? 0 : performance.now();
      let Vr, Zr = 0;
      try {
        const Wr = new Blob([rr.slice()], {
            type: "image/png"
          }),
          xr = createImageBitmap(Wr, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: or
          });
        Zr = null === mr ? 0 : performance.now(), Vr = await xr
      } catch (Rr) {
        throw new dr("decode", null !== Wr && void 0 !== Wr ? Wr : `${rr.byteLength} bytes`, {
          cause: Rr
        })
      }
      if (null !== mr) try {
        mr({
          url: Wr,
          bytes: rr.byteLength,
          width: Vr.width,
          height: Vr.height,
          startMs: xr,
          returnedMs: Zr,
          resolvedMs: performance.now()
        })
      } catch (gr) {
        console.warn("an image decode listener threw", gr)
      }
      return Vr
    }
    let Er = null;
    const Br = new Map;
    let Nr = 1;
    const Ur = new Map,
      zr = new Map,
      Dr = new Map;
    let pr = null;

    function Kr(rr) {
      var Wr;
      if (Er = rr, null !== rr) {
        null === (Wr = rr.e_) || void 0 === Wr || Wr.call(rr, Qr);
        for (const [Wr, or] of Br) Lr(rr, Wr, or);
        Br.clear()
      }
    }

    function Lr(rr, Wr, or) {
      Ur.has(Wr) && void 0 !== rr.J_ ? rr.J_(Wr, or) : rr.v_(Wr, or)
    }

    function lr(rr, Wr) {
      Er ? Lr(Er, rr, Wr) : Br.set(rr, Wr)
    }

    function Qr(rr) {
      const Wr = Ur.get(rr);
      void 0 === Wr || Wr.decoding || (Wr.decoding = !0, Sr(Wr.bytes, Wr.url, Wr.orientation).then((or => {
        Wr.decoding = !1, Ur.get(rr) === Wr ? (Wr.failures = 0, lr(rr, or)) : or.close()
      }), (or => {
        Wr.decoding = !1, Wr.failures++, 1 === Wr.failures && console.warn(`shellImages: decoding image ${rr} again failed; trying again until it decodes`, or), setTimeout((() => {
          Qr(rr)
        }), Math.min(Vr * 2 ** (Wr.failures - 1), Zr))
      })))
    }

    function Fr(rr) {
      const Wr = Nr++;
      return lr(Wr, rr), Wr
    }
    async function ar(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mr.G,
        xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Vr && "string" === typeof Wr && function() {
          if (null === pr) {
            if ("undefined" === typeof window) return !1;
            let rr = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === rr) try {
              rr = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            pr = "off" !== rr
          }
          return pr
        }()) {
        const mr = function(rr, Wr, or, mr) {
          const xr = `${or} ${rr}`,
            Vr = zr.get(xr);
          if (void 0 === Vr) {
            const Vr = {
              key: xr,
              holders: new Set([mr]),
              loaded: Cr(rr, Wr, or, !0)
            };
            return zr.set(xr, Vr), Vr.loaded.then((rr => {
              Dr.set(rr.id, Vr)
            }), (() => {
              zr.get(xr) === Vr && zr.delete(xr)
            })), Vr.loaded
          }
          if (Vr.holders.has(mr)) return null;
          return Vr.holders.add(mr), Vr.loaded.catch((() => Cr(rr, Wr, or, !0)))
        }(Wr, or, xr, rr);
        if (null !== mr) return mr
      }
      return Cr(Wr, or, xr, Vr)
    }
    async function Cr(rr, Wr, or, mr) {
      const Vr = "string" === typeof rr ? rr : null,
        Zr = await gr(rr, Wr),
        dr = await Sr(Zr, Vr, or),
        {
          width: Rr,
          height: Xr
        } = dr,
        nr = Nr++;
      return mr && Rr * Xr * 4 >= xr && Ur.set(nr, {
        bytes: Zr.slice(),
        url: Vr,
        orientation: or,
        decoding: !1,
        failures: 0
      }), lr(nr, dr), {
        id: nr,
        width: Rr,
        height: Xr
      }
    }

    function Ar(rr, Wr) {
      const or = Dr.get(Wr);
      void 0 !== or && (!or.holders.delete(rr) || or.holders.size > 0) || wr(Wr)
    }

    function fr(rr) {
      const Wr = Dr.get(rr);
      void 0 !== Wr && Wr.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${rr} is shared: releaseHeldImage releases it once its last holder does`) : wr(rr)
    }

    function wr(rr) {
      var Wr;
      const or = Dr.get(rr);
      void 0 !== or && (Dr.delete(rr), zr.get(or.key) === or && zr.delete(or.key)), Ur.delete(rr);
      const mr = Br.get(rr);
      if (mr) return mr.close(), void Br.delete(rr);
      null === (Wr = Er) || void 0 === Wr || Wr.q_(rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);