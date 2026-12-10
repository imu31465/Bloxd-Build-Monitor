export const id = 275;
export const ids = [275];
export const modules = {
  42171: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      h: () => Lf
    });
    var bf = If(2759),
      ef = If(743);

    function Lf(ff, tf) {
      return null !== ff.gameSource && (0, bf.i)(tf, ff.gameSource)
    }

    function nf(ff, tf) {
      if (null === ff.gameSource || "" === ff.gameSource || null === tf) return !0;
      const If = (0, ef.l)(tf) ? (0, ef.s)(tf) : null;
      return null !== If && Lf(ff, If)
    }
  },
  42117: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef
    });
    var bf = If(726),
      ef = If(42122),
      Lf = If(39944);
    async function nf(ff) {
      const tf = await (0, ef.j)({
        Helmet: If(42131),
        Chestplate: If(42138),
        Gauntlets: If(42147),
        Leggings: If(42154),
        Boots: If(42161)
      } [bf.b[ff]]);
      try {
        return (0, Lf.s)(tf)
      } finally {
        tf.close()
      }
    }
    const Ef = new class {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef.t;
        this.decode = ff, this.register = tf, this.decoded = new Map
      }
      warm() {
        for (let ff = 0; ff < bf.b.length; ff++) this.part(ff).catch((tf => {
          console.warn(`The grayscale armour ${bf.b[ff]} image didn't decode ahead of use`, tf)
        }))
      }
      async load(ff, tf) {
        const {
          width: If,
          height: Lf,
          pixels: nf
        } = await this.part(ff), Ef = new ImageData(function(ff, tf) {
          const If = new Uint8ClampedArray(ff.length);
          for (let bf = 0; bf < ff.length; bf += 4) If[bf] = Math.round(ff[bf] * tf[0] / 255), If[bf + 1] = Math.round(ff[bf + 1] * tf[1] / 255), If[bf + 2] = Math.round(ff[bf + 2] * tf[2] / 255), If[bf + 3] = ff[bf + 3];
          return If
        }(nf, function(ff) {
          return [ff >>> 16 & 255, ff >>> 8 & 255, 255 & ff]
        }(tf)), If, Lf);
        let af;
        try {
          af = await createImageBitmap(Ef, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (df) {
          throw new ef.b("decode", `grayscale armour ${bf.b[ff]}`, {
            cause: df
          })
        }
        return {
          id: this.register(af),
          width: If,
          height: Lf
        }
      }
      part(ff) {
        const tf = this.decoded.get(ff);
        if (void 0 !== tf) return tf;
        const If = this.decode(ff).catch((tf => {
          throw this.decoded.delete(ff), tf instanceof ef.b ? tf : new ef.b("decode", `grayscale armour ${bf.b[ff]}`, {
            cause: tf
          })
        }));
        return this.decoded.set(ff, If), If
      }
    }
  },
  42113: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      h: () => Cf,
      j: () => sf,
      l: () => Df,
      o: () => of
    });
    var bf = If(39934),
      ef = If(42117),
      Lf = If(42122);
    const nf = 396,
      Ef = 1,
      af = 2,
      df = 3,
      sf = {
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
      Df = {
        File: 0,
        Item: 1
      },
      zf = 0,
      uf = 1,
      Xf = 2;

    function of(ff) {
      const tf = (0, bf.m)();
      tf.catch((() => {}));
      let ef = null;
      return {
        glbUrl: ff,
        lifeformAtlasUrl: async ff => (await tf).lifeformAtlasUrl(ff),
        armourAtlasUrl: async () => (await If.e(10).then((() => If(37617)))).armourAtlasUrl,
        capeUrl: async ff => (await tf).capeUrl(ff),
        attachmentImageUrl: async ff => (await tf).attachmentImageUrl(ff),
        blockImageUrl: async ff => (await tf).blockImageUrl(ff),
        groupAtlasUrl: async ff => (await tf).groupAtlasUrl(ff),
        particleTextureUrl: async ff => (await tf).particleTextureUrl(ff),
        particleItemUrl: async ff => (ef ??= If.e(50).then((() => If(54298))).catch((ff => {
          throw ef = null, ff
        })), (await ef).particleItemUrl(ff))
      }
    }
    class Cf {
      constructor(ff, tf) {
        var If, nf, Ef, af;
        let df = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ff, this.onFailure = tf, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Cz = !1, this.load = null !== (If = df.load) && void 0 !== If ? If : (ff, tf, If) => (0, Lf.m)(this, ff, df.fetchImage, tf, If), this.release = null !== (nf = df.release) && void 0 !== nf ? nf : ff => {
          (0, Lf.u)(this, ff)
        }, this.fetchFile = null !== (Ef = df.fetchFile) && void 0 !== Ef ? Ef : ff => (0, bf.g)(ff), this.greyscaleArmour = null !== (af = df.greyscaleArmour) && void 0 !== af ? af : ef.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ff, tf) {
        this.glbWrittenImages.set(ff, kf(tf))
      }
      glbTaken(ff, tf) {
        const If = this.glbWrittenImages.get(ff);
        this.glbWrittenImages.delete(ff), tf && this.setGlbImages(ff, void 0 !== If && If.length > 0 ? If : void 0)
      }
      setGlbImages(ff, tf) {
        var If;
        this.glbTakenCount.set(ff, (null !== (If = this.glbTakenCount.get(ff)) && void 0 !== If ? If : 0) + 1), void 0 === tf ? this.glbImages.delete(ff) : this.glbImages.set(ff, tf);
        const bf = [];
        for (const {
            key: ef
          }
          of this.loading.values()) ef.kind === sf.Glb && ef.word === ff && bf.push(ef);
        for (let ef = this.ready.length - 1; ef >= 0; ef--) {
          const {
            key: tf,
            id: If
          } = this.ready[ef];
          tf.kind === sf.Glb && tf.word === ff && (this.ready.splice(ef, 1), null !== If && (this.answered.delete(If), this.release(If)), bf.push(tf))
        }
        this.loadAgain(bf)
      }
      onEvent(ff) {
        if (this.Cz) return;
        const tf = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
        for (let If = 0; If + 8 <= ff.byteLength; If += 8) {
          const ff = tf.getUint8(If),
            bf = tf.getUint32(If + 4, !0);
          if (ff === df) {
            this.answered.delete(bf), this.release(bf);
            continue
          }
          const ef = {
            kind: tf.getUint8(If + 1),
            index: tf.getUint8(If + 2),
            word: bf
          };
          ff === Ef ? this.want(ef) : ff === af && this.loading.delete(wf(ef))
        }
      }
      reload(ff, tf) {
        const If = If => ff.includes(If.kind) && (void 0 === tf || tf(If)),
          bf = new Map;
        for (const ef of this.answered.values()) If(ef) && bf.set(wf(ef), ef);
        for (const [ef, {
            key: Lf
          }] of this.loading) If(Lf) && bf.set(ef, Lf);
        this.loadAgain(bf.values())
      }
      loadAgain(ff) {
        for (const tf of ff) this.loading.delete(wf(tf)), this.want(tf)
      }
      drain(ff) {
        if (null !== ff)
          for (; this.ready.length > 0;) {
            if (!ff(nf, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Cz = !0, this.loading.clear(), this.ready.length = 0;
        for (const ff of this.answered.keys()) this.release(ff);
        this.answered.clear()
      }
      want(ff) {
        const tf = wf(ff);
        if (this.loading.has(tf)) return;
        const If = {
          key: ff
        };
        this.loading.set(tf, If), this.loadKey(ff).then((bf => {
          this.Cz || this.loading.get(tf) !== If ? this.release(bf.id) : (this.loading.delete(tf), this.answered.set(bf.id, ff), this.ready.push({
            record: Jf(ff, zf, bf),
            key: ff,
            id: bf.id
          }))
        }), (bf => {
          if (this.Cz || this.loading.get(tf) !== If) return;
          this.loading.delete(tf), this.onFailure({
            key: ff,
            error: bf
          });
          const ef = bf instanceof Lf.b && "decode" === bf.stage ? uf : Xf;
          this.ready.push({
            record: Jf(ff, ef, null),
            key: ff,
            id: null
          })
        }))
      }
      async loadKey(ff) {
        switch (ff.kind) {
          case sf.Glb:
            return this.load(await this.glbImage(ff), "none");
          case sf.LifeformAtlas:
            return this.load(Uf(await this.sources.lifeformAtlasUrl(ff.word), ff), "none", !0);
          case sf.ArmourAtlas:
            return this.load(Uf(await this.sources.armourAtlasUrl(), ff), "none");
          case sf.Cape:
            return this.load(Uf(await this.sources.capeUrl(ff.word), ff), "none");
          case sf.AttachmentImage:
            return this.load(Uf(await this.sources.attachmentImageUrl(ff.word), ff), "none");
          case sf.GroupAtlas:
            return this.load(Uf(await this.sources.groupAtlasUrl(ff.word), ff), "none");
          case sf.BlockImage:
            return this.load(Uf(await this.sources.blockImageUrl(ff.word), ff), "none");
          case sf.Particle: {
            const tf = await (ff.index === Df.Item ? this.sources.particleItemUrl(ff.word) : this.sources.particleTextureUrl(ff.word));
            return this.load(Uf(tf, ff), "flipY")
          }
          case sf.GreyscaleArmour:
            return this.greyscaleArmour.load(ff.index, ff.word);
          default:
            throw new Lf.b("fetch", `image kind ${ff.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ff) {
        var tf;
        let If = this.glbImages.get(ff.word);
        if (void 0 === If) {
          const tf = this.glbTakenCount.get(ff.word),
            bf = Uf(await this.sources.glbUrl(ff.word), ff);
          try {
            If = kf(await this.fetchFile(bf))
          } catch (ef) {
            throw new Lf.b("fetch", bf, {
              cause: ef
            })
          }
          this.glbTakenCount.get(ff.word) === tf && this.glbImages.set(ff.word, If)
        }
        const bf = null === (tf = If) || void 0 === tf ? void 0 : tf[ff.index];
        if (!bf) throw new Lf.b("decode", `image ${ff.index} of file ${2147483647&ff.word}`, {
          cause: null
        });
        return bf
      }
    }

    function wf(ff) {
      let {
        kind: tf,
        index: If,
        word: bf
      } = ff;
      return `${tf}:${If}:${bf}`
    }

    function Uf(ff, tf) {
      if (null === ff) throw new Lf.b("fetch", `no URL for image ${wf(tf)}`, {
        cause: null
      });
      return ff
    }

    function Jf(ff, tf, If) {
      var bf, ef, Lf;
      const nf = new Uint8Array(16),
        Ef = new DataView(nf.buffer);
      return Ef.setUint8(0, ff.kind), Ef.setUint8(1, ff.index), Ef.setUint8(2, tf), Ef.setUint32(4, ff.word, !0), Ef.setUint32(8, null !== (bf = null === If || void 0 === If ? void 0 : If.id) && void 0 !== bf ? bf : 0, !0), Ef.setUint16(12, Math.min(null !== (ef = null === If || void 0 === If ? void 0 : If.width) && void 0 !== ef ? ef : 0, 65535), !0), Ef.setUint16(14, Math.min(null !== (Lf = null === If || void 0 === If ? void 0 : If.height) && void 0 !== Lf ? Lf : 0, 65535), !0), nf
    }
    const rf = 1179937895,
      Tf = 1313821514,
      Of = 5130562;

    function kf(ff) {
      var tf;
      const If = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
      if (ff.byteLength < 20 || If.getUint32(0, !0) !== rf || If.getUint32(16, !0) !== Tf) return [];
      let bf, ef = 20 + If.getUint32(12, !0);
      try {
        bf = JSON.parse((new TextDecoder).decode(ff.subarray(20, ef)))
      } catch {
        return []
      }
      for (; ef + 8 <= ff.byteLength && If.getUint32(ef + 4, !0) !== Of;) ef += 8 + If.getUint32(ef, !0);
      const Lf = null !== (tf = bf.images) && void 0 !== tf ? tf : [];
      if (0 === Lf.length || ef + 8 > ff.byteLength) return Lf.map((() => null));
      const nf = ff.subarray(ef + 8, Math.min(ff.byteLength, ef + 8 + If.getUint32(ef, !0)));
      return Lf.map((ff => {
        var tf, If, ef;
        const Lf = void 0 === ff.bufferView || null === (tf = bf.bufferViews) || void 0 === tf ? void 0 : tf[ff.bufferView];
        if (!Lf || 0 !== (null !== (If = Lf.buffer) && void 0 !== If ? If : 0) || void 0 === Lf.byteLength) return null;
        const Ef = null !== (ef = Lf.byteOffset) && void 0 !== ef ? ef : 0,
          af = Ef + Lf.byteLength;
        return af <= nf.byteLength ? nf.slice(Ef, af) : null
      }))
    }
  },
  42163: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      d: () => Lf,
      e: () => Df,
      h: () => nf
    });
    var bf = If(42113),
      ef = If(39934);
    const Lf = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(ff) {
        this.change((() => {
          this.page = ff
        }))
      }
      setSessionFiles(ff) {
        const tf = void 0 !== this.session && void 0 === ff;
        if (this.change((() => {
            this.session = ff
          })), tf)
          for (const If of [...this.pageListeners]) If()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(ff) {
        return this.pageListeners.add(ff), () => {
          this.pageListeners.delete(ff)
        }
      }
      setFollower(ff) {
        this.follower = ff, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const ff of [...this.wantedListeners]) ff();
        this.startFollower()
      }
      onWanted(ff) {
        return this.wantedListeners.add(ff), () => {
          this.wantedListeners.delete(ff)
        }
      }
      onChange(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      startFollower() {
        const ff = this.follower;
        this.isWanted && null !== ff && (this.follower = null, ff((() => {
          this.follower = ff
        })))
      }
      change(ff) {
        const tf = this.current;
        if (ff(), this.current !== tf)
          for (const If of this.listeners) If()
      }
    };

    function nf(ff, tf) {
      return {
        ...ff,
        armourAtlasUrl: () => {
          var If, bf;
          return null !== (If = null === (bf = tf()) || void 0 === bf ? void 0 : bf.armourAtlasUrl()) && void 0 !== If ? If : ff.armourAtlasUrl()
        },
        lifeformAtlasUrl: If => af(tf(), (ff => ff.LIFEFORM_ATLAS_PATHS[If]), (() => ff.lifeformAtlasUrl(If))),
        groupAtlasUrl: If => af(tf(), (ff => ff.GROUP_ATLAS_PATHS[If]), (() => ff.groupAtlasUrl(If))),
        particleItemUrl: bf => df(tf(), (async () => {
          const ff = await If.e(50).then((() => If(54298))).catch((() => null));
          return (null === ff || void 0 === ff ? void 0 : ff.particleItemSprite(bf)) || null
        }), (() => ff.particleItemUrl(bf))),
        blockImageUrl: If => df(tf(), (async () => {
          var ff, tf;
          return null !== (ff = null === (tf = await Ef()) || void 0 === tf ? void 0 : tf.blockImageName(If)) && void 0 !== ff ? ff : null
        }), (() => ff.blockImageUrl(If)))
      }
    }

    function Ef() {
      return (0, ef.m)().catch((() => null))
    }

    function af(ff, tf, If) {
      return df(ff, (async () => {
        var ff;
        const If = await Ef(),
          bf = null === If ? null : tf(If),
          ef = null !== (ff = null === bf || void 0 === bf ? void 0 : bf.slice(bf.lastIndexOf("/") + 1)) && void 0 !== ff ? ff : null;
        return "Player_Atlas" === ef ? null : ef
      }), If)
    }
    async function df(ff, tf, If) {
      if (null !== ff) {
        const If = await tf(),
          bf = null === If ? null : ff.textureUrl(If);
        if (null !== bf) return bf
      }
      return If()
    }
    const sf = 0;

    function Df(ff) {
      const tf = [bf.j.ArmourAtlas, bf.j.LifeformAtlas, bf.j.GroupAtlas, bf.j.BlockImage, bf.j.Particle];
      ff.reload(tf, (ff => {
        switch (ff.kind) {
          case bf.j.Particle:
            return ff.index === bf.l.Item;
          case bf.j.LifeformAtlas:
            return ff.word !== sf;
          default:
            return !0
        }
      }))
    }
  },
  42046: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf,
      c: () => Ef,
      d: () => ef,
      g: () => Lf
    });
    const bf = 1e3;

    function ef() {
      af((() => {
        window.location.reload()
      }))
    }

    function Lf() {
      return new Promise((() => {}))
    }

    function nf(ff) {
      af((() => {
        window.location.replace(ff(window.location.href))
      }))
    }

    function Ef(ff) {
      Promise.resolve().then((() => If(109))).then((tf => {
        let {
          currentUrl: If
        } = tf;
        nf((() => If.mergeSearchParamsInto(ff)))
      }), (() => {
        nf((() => ff))
      }))
    }

    function af(ff) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => If(2142))).then((tf => {
        let {
          prepareForUnloadWithoutConfirmation: If
        } = tf;
        try {
          If()
        } catch (bf) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", bf), window.onbeforeunload = null
        }
        ff()
      }), (() => {
        window.onbeforeunload = null, ff()
      })) : ff()
    }
  },
  39580: (ff, tf, If) => {
    If.d(tf, {
      c: () => Uf,
      f: () => Df,
      j: () => of,
      m: () => uf,
      q: () => zf,
      r: () => Jf,
      t: () => Cf,
      w: () => wf,
      x: () => Xf
    });
    const bf = 30,
      ef = 4;
    let Lf = 0,
      nf = [],
      Ef = !1,
      af = !1,
      df = Number.NEGATIVE_INFINITY,
      sf = [];

    function Df() {
      0 === Lf && (Ef = !1, af = !1), Lf++;
      let ff = !1;
      return () => {
        ff || (ff = !0, Lf--)
      }
    }

    function zf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bf;
      Lf + nf.length === 0 && (Ef = !1);
      const tf = {
        fps: ff
      };
      return nf.push(tf), () => {
        const ff = nf.indexOf(tf);
        ff >= 0 && nf.splice(ff, 1)
      }
    }

    function uf(ff) {
      ff && (af = !0)
    }

    function Xf() {
      return af
    }

    function of(ff) {
      Ef = ff
    }

    function Cf() {
      return Lf > 0
    }

    function wf(ff) {
      return !(Lf + nf.length > 0 && (Ef || ff - df < 1e3 / Math.min(Lf > 0 ? bf : 1 / 0, ...nf.map((ff => ff.fps))) - ef)) && (df = ff, !0)
    }

    function Uf(ff) {
      return sf.push(ff), () => {
        sf = sf.filter((tf => tf !== ff))
      }
    }

    function Jf() {
      if (0 === sf.length) return;
      const ff = sf;
      sf = [];
      for (const If of ff) try {
        If()
      } catch (tf) {
        console.warn("[bloxd-previews] an after-draw callback threw", tf)
      }
    }
  },
  42061: (ff, tf, If) => {
    If.d(tf, {
      b: () => Of,
      c: () => zf,
      g: () => Jf,
      j: () => Tf,
      n: () => rf,
      o: () => kf
    });
    var bf = If(842),
      ef = If(22),
      Lf = If(28),
      nf = If(5262),
      Ef = If(1490),
      af = If(37282),
      df = If(965),
      sf = If(99),
      Df = If(839);

    function zf() {
      var ff;
      const tf = (0, nf.I)(),
        If = function(ff, tf) {
          return {
            sampleCount: ff.antiAliasing ? 4 : 1,
            n: (0, nf.v)(ff.pixelScale, tf),
            pixelated: (0, nf.r)(ff.pixelSmoothing)
          }
        }(ef.c.get("clientEscMenuOptions"), tf);
      return If.sampleCount > 1 && (0, af.d)() && (If.sampleCount = 1), If.n = null !== (ff = (0, af.p)()) && void 0 !== ff ? ff : If.n, bf.i.includes((0, sf.getSoftwareRenderer)()) && (If.sampleCount = 1, If.n = Math.max(If.n, (0, nf.v)(Df.p.pixelScale, tf))), If
    }
    let uf = null,
      Xf = null;
    const of = new Set;
    let Cf = null;

    function wf() {
      for (const ff of of) ff()
    }

    function Uf() {
      if (null === uf) {
        const ff = document.createElement("div");
        ff.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ff.setAttribute("aria-hidden", "true"), document.body.append(ff), Xf = ff, uf = new nf.d(ff, wf)
      }
      return uf
    }

    function Jf(ff) {
      const tf = (0, nf.l)(),
        [If, bf] = Uf().size(tf);
      return (0, nf.i)(If, bf, tf, ff.n)
    }

    function rf(ff) {
      var tf, If, bf, ef;
      const Lf = (0, nf.l)(),
        [af, df] = Uf().size(Lf);
      if (af <= 0 || df <= 0) return null;
      const sf = (0, nf.i)(af, df, Lf, zf().n);
      return (0, nf.g)(ff, sf), ff.style.left = `${null!==(tf=null===(If=Cf)||void 0===If?void 0:If.rect.left)&&void 0!==tf?tf:0}px`, ff.style.top = `${null!==(bf=null===(ef=Cf)||void 0===ef?void 0:ef.rect.top)&&void 0!==bf?bf:0}px`, (0, Ef.ab)(ff.style, Cf), sf
    }

    function Tf(ff) {
      Cf = ff, Uf(), (0, Ef.V)(Xf.style, ff, ""), wf()
    }

    function Of(ff, tf) {
      ff.style.imageRendering = (0, nf.M)(tf.pixelated)
    }

    function kf(ff, tf) {
      const If = (0, Lf.g)("appManagerUpdated|clientEscMenuOptions", (() => {
          Of(ff, zf()), tf()
        })),
        bf = (0, af.z)(tf),
        ef = (0, df.m)(tf);
      return Uf(), of.add(tf), () => {
        If(), bf(), ef(), of.delete(tf)
      }
    }
  },
  42165: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    var bf = If(42171),
      ef = If(42163);
    const Lf = new class {
      constructor(ff) {
        this.pack = ff, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ff.onWanted((() => {
          this.release()
        }))
      }
      setGame(ff) {
        if (void 0 === ff && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const tf = this.inGame();
        if (this.game = ff, this.update(), this.inGame() !== tf)
          for (const If of this.gameListeners) If()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(ff) {
        return this.gameListeners.add(ff), () => {
          this.gameListeners.delete(ff)
        }
      }
      unwantedLeave(ff) {
        ff && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(ff) {
        null !== ff && ff === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const ff = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, ff && this.setGame(void 0)
      }
      setSettled(ff) {
        this.settle = ff, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, bf.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(ef.d)
  },
  42122: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      f: () => rf,
      j: () => af,
      m: () => lf,
      p: () => Df,
      t: () => Kf,
      u: () => Qf,
      x: () => Yf
    });
    var bf = If(3091);
    const ef = 8388608,
      Lf = 1e3,
      nf = 3e4;
    class Ef extends Error {
      constructor(ff, tf, If) {
        super(`${"fetch"===ff?"fetching":"decoding"} ${tf} failed`, If), this.stage = ff, this.source = tf, this.name = "ShellImageError"
      }
    }
    async function af(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bf.D,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return zf(await df(ff, tf), "string" === typeof ff ? ff : null, If)
    }
    async function df(ff, tf) {
      if ("string" !== typeof ff) return ff;
      try {
        return await tf(ff)
      } catch (If) {
        throw new Ef("fetch", ff, {
          cause: If
        })
      }
    }
    let sf = null;

    function Df(ff) {
      sf = ff
    }
    async function zf(ff, tf, If) {
      const bf = sf,
        ef = null === bf ? 0 : performance.now();
      let Lf, nf = 0;
      try {
        const tf = new Blob([ff.slice()], {
            type: "image/png"
          }),
          ef = createImageBitmap(tf, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: If
          });
        nf = null === bf ? 0 : performance.now(), Lf = await ef
      } catch (af) {
        throw new Ef("decode", null !== tf && void 0 !== tf ? tf : `${ff.byteLength} bytes`, {
          cause: af
        })
      }
      if (null !== bf) try {
        bf({
          url: tf,
          bytes: ff.byteLength,
          width: Lf.width,
          height: Lf.height,
          startMs: ef,
          returnedMs: nf,
          resolvedMs: performance.now()
        })
      } catch (df) {
        console.warn("an image decode listener threw", df)
      }
      return Lf
    }
    let uf = null;
    const Xf = new Map;
    let of = 1;
    const Cf = new Map,
      wf = new Map,
      Uf = new Map;
    let Jf = null;

    function rf(ff) {
      var tf;
      if (uf = ff, null !== ff) {
        null === (tf = ff.Dp) || void 0 === tf || tf.call(ff, kf);
        for (const [tf, If] of Xf) Tf(ff, tf, If);
        Xf.clear()
      }
    }

    function Tf(ff, tf, If) {
      Cf.has(tf) && void 0 !== ff.Bp ? ff.Bp(tf, If) : ff.Xp(tf, If)
    }

    function Of(ff, tf) {
      uf ? Tf(uf, ff, tf) : Xf.set(ff, tf)
    }

    function kf(ff) {
      const tf = Cf.get(ff);
      void 0 === tf || tf.decoding || (tf.decoding = !0, zf(tf.bytes, tf.url, tf.orientation).then((If => {
        tf.decoding = !1, Cf.get(ff) === tf ? (tf.failures = 0, Of(ff, If)) : If.close()
      }), (If => {
        tf.decoding = !1, tf.failures++, 1 === tf.failures && console.warn(`shellImages: decoding image ${ff} again failed; trying again until it decodes`, If), setTimeout((() => {
          kf(ff)
        }), Math.min(Lf * 2 ** (tf.failures - 1), nf))
      })))
    }

    function Kf(ff) {
      const tf = of ++;
      return Of(tf, ff), tf
    }
    async function lf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bf.D,
        ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Lf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Lf && "string" === typeof tf && function() {
          if (null === Jf) {
            if ("undefined" === typeof window) return !1;
            let ff = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === ff) try {
              ff = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Jf = "off" !== ff
          }
          return Jf
        }()) {
        const bf = function(ff, tf, If, bf) {
          const ef = `${If} ${ff}`,
            Lf = wf.get(ef);
          if (void 0 === Lf) {
            const Lf = {
              key: ef,
              holders: new Set([bf]),
              loaded: Bf(ff, tf, If, !0)
            };
            return wf.set(ef, Lf), Lf.loaded.then((ff => {
              Uf.set(ff.id, Lf)
            }), (() => {
              wf.get(ef) === Lf && wf.delete(ef)
            })), Lf.loaded
          }
          if (Lf.holders.has(bf)) return null;
          return Lf.holders.add(bf), Lf.loaded.catch((() => Bf(ff, tf, If, !0)))
        }(tf, If, ef, ff);
        if (null !== bf) return bf
      }
      return Bf(tf, If, ef, Lf)
    }
    async function Bf(ff, tf, If, bf) {
      const Lf = "string" === typeof ff ? ff : null,
        nf = await df(ff, tf),
        Ef = await zf(nf, Lf, If),
        {
          width: af,
          height: sf
        } = Ef,
        Df = of ++;
      return bf && af * sf * 4 >= ef && Cf.set(Df, {
        bytes: nf.slice(),
        url: Lf,
        orientation: If,
        decoding: !1,
        failures: 0
      }), Of(Df, Ef), {
        id: Df,
        width: af,
        height: sf
      }
    }

    function Qf(ff, tf) {
      const If = Uf.get(tf);
      void 0 !== If && (!If.holders.delete(ff) || If.holders.size > 0) || Af(tf)
    }

    function Yf(ff) {
      const tf = Uf.get(ff);
      void 0 !== tf && tf.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ff} is shared: releaseHeldImage releases it once its last holder does`) : Af(ff)
    }

    function Af(ff) {
      var tf;
      const If = Uf.get(ff);
      void 0 !== If && (Uf.delete(ff), wf.get(If.key) === If && wf.delete(If.key)), Cf.delete(ff);
      const bf = Xf.get(ff);
      if (bf) return bf.close(), void Xf.delete(ff);
      null === (tf = uf) || void 0 === tf || tf.Qp(ff)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);