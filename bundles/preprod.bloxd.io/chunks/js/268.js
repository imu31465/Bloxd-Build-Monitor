export const id = 268;
export const ids = [268];
export const modules = {
  44582: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      e: () => Gs
    });
    var fs = xs(2732),
      Bs = xs(755);

    function Gs(ss, ds) {
      return null !== ss.gameSource && (0, fs.k)(ds, ss.gameSource)
    }

    function Ys(ss, ds) {
      if (null === ss.gameSource || "" === ss.gameSource || null === ds) return !0;
      const xs = (0, Bs.l)(ds) ? (0, Bs.n)(ds) : null;
      return null !== xs && Gs(ss, xs)
    }
  },
  44562: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs
    });
    var fs = xs(726),
      Bs = xs(44571),
      Gs = xs(39286);
    async function Ys(ss) {
      const ds = await (0, Bs.h)({
        Helmet: xs(41200),
        Chestplate: xs(41208),
        Gauntlets: xs(41226),
        Leggings: xs(41211),
        Boots: xs(41220)
      } [fs.d[ss]]);
      try {
        return (0, Gs.p)(ds)
      } finally {
        ds.close()
      }
    }
    const Xs = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs.p;
        this.decode = ss, this.register = ds, this.decoded = new Map
      }
      warm() {
        for (let ss = 0; ss < fs.d.length; ss++) this.part(ss).catch((ds => {
          console.warn(`The grayscale armour ${fs.d[ss]} image didn't decode ahead of use`, ds)
        }))
      }
      async load(ss, ds) {
        const {
          width: xs,
          height: Gs,
          pixels: Ys
        } = await this.part(ss), Xs = new ImageData(function(ss, ds) {
          const xs = new Uint8ClampedArray(ss.length);
          for (let fs = 0; fs < ss.length; fs += 4) xs[fs] = Math.round(ss[fs] * ds[0] / 255), xs[fs + 1] = Math.round(ss[fs + 1] * ds[1] / 255), xs[fs + 2] = Math.round(ss[fs + 2] * ds[2] / 255), xs[fs + 3] = ss[fs + 3];
          return xs
        }(Ys, function(ss) {
          return [ss >>> 16 & 255, ss >>> 8 & 255, 255 & ss]
        }(ds)), xs, Gs);
        let rs;
        try {
          rs = await createImageBitmap(Xs, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (Es) {
          throw new Bs.e("decode", `grayscale armour ${fs.d[ss]}`, {
            cause: Es
          })
        }
        return {
          id: this.register(rs),
          width: xs,
          height: Gs
        }
      }
      part(ss) {
        const ds = this.decoded.get(ss);
        if (void 0 !== ds) return ds;
        const xs = this.decode(ss).catch((ds => {
          throw this.decoded.delete(ss), ds instanceof Bs.e ? ds : new Bs.e("decode", `grayscale armour ${fs.d[ss]}`, {
            cause: ds
          })
        }));
        return this.decoded.set(ss, xs), xs
      }
    }
  },
  44555: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      e: () => Fs,
      h: () => qs,
      j: () => Ns,
      k: () => Vs
    });
    var fs = xs(39277),
      Bs = xs(44562),
      Gs = xs(44571);
    const Ys = 396,
      Xs = 1,
      rs = 2,
      Es = 3,
      qs = {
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
      Ns = {
        File: 0,
        Item: 1
      },
      Ks = 0,
      ws = 1,
      Ls = 2;

    function Vs(ss) {
      const ds = (0, fs.t)();
      ds.catch((() => {}));
      let Bs = null;
      return {
        glbUrl: ss,
        lifeformAtlasUrl: async ss => (await ds).lifeformAtlasUrl(ss),
        armourAtlasUrl: async () => (await xs.e(259).then((() => xs(36915)))).armourAtlasUrl,
        capeUrl: async ss => (await ds).capeUrl(ss),
        attachmentImageUrl: async ss => (await ds).attachmentImageUrl(ss),
        blockImageUrl: async ss => (await ds).blockImageUrl(ss),
        groupAtlasUrl: async ss => (await ds).groupAtlasUrl(ss),
        particleTextureUrl: async ss => (await ds).particleTextureUrl(ss),
        particleItemUrl: async ss => (Bs ??= xs.e(49).then((() => xs(57563))).catch((ss => {
          throw Bs = null, ss
        })), (await Bs).particleItemUrl(ss))
      }
    }
    class Fs {
      constructor(ss, ds) {
        var xs, Ys, Xs, rs;
        let Es = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ss, this.onFailure = ds, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.UK = !1, this.load = null !== (xs = Es.load) && void 0 !== xs ? xs : (ss, ds, xs) => (0, Gs.l)(this, ss, Es.fetchImage, ds, xs), this.release = null !== (Ys = Es.release) && void 0 !== Ys ? Ys : ss => {
          (0, Gs.r)(this, ss)
        }, this.fetchFile = null !== (Xs = Es.fetchFile) && void 0 !== Xs ? Xs : ss => (0, fs.m)(ss), this.greyscaleArmour = null !== (rs = Es.greyscaleArmour) && void 0 !== rs ? rs : Bs.c
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ss, ds) {
        this.glbWrittenImages.set(ss, Rs(ds))
      }
      glbTaken(ss, ds) {
        const xs = this.glbWrittenImages.get(ss);
        this.glbWrittenImages.delete(ss), ds && this.setGlbImages(ss, void 0 !== xs && xs.length > 0 ? xs : void 0)
      }
      setGlbImages(ss, ds) {
        var xs;
        this.glbTakenCount.set(ss, (null !== (xs = this.glbTakenCount.get(ss)) && void 0 !== xs ? xs : 0) + 1), void 0 === ds ? this.glbImages.delete(ss) : this.glbImages.set(ss, ds);
        const fs = [];
        for (const {
            key: Bs
          }
          of this.loading.values()) Bs.kind === qs.Glb && Bs.word === ss && fs.push(Bs);
        for (let Bs = this.ready.length - 1; Bs >= 0; Bs--) {
          const {
            key: ds,
            id: xs
          } = this.ready[Bs];
          ds.kind === qs.Glb && ds.word === ss && (this.ready.splice(Bs, 1), null !== xs && (this.answered.delete(xs), this.release(xs)), fs.push(ds))
        }
        this.loadAgain(fs)
      }
      onEvent(ss) {
        if (this.UK) return;
        const ds = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (let xs = 0; xs + 8 <= ss.byteLength; xs += 8) {
          const ss = ds.getUint8(xs),
            fs = ds.getUint32(xs + 4, !0);
          if (ss === Es) {
            this.answered.delete(fs), this.release(fs);
            continue
          }
          const Bs = {
            kind: ds.getUint8(xs + 1),
            index: ds.getUint8(xs + 2),
            word: fs
          };
          ss === Xs ? this.want(Bs) : ss === rs && this.loading.delete(is(Bs))
        }
      }
      reload(ss, ds) {
        const xs = xs => ss.includes(xs.kind) && (void 0 === ds || ds(xs)),
          fs = new Map;
        for (const Bs of this.answered.values()) xs(Bs) && fs.set(is(Bs), Bs);
        for (const [Bs, {
            key: Gs
          }] of this.loading) xs(Gs) && fs.set(Bs, Gs);
        this.loadAgain(fs.values())
      }
      loadAgain(ss) {
        for (const ds of ss) this.loading.delete(is(ds)), this.want(ds)
      }
      drain(ss) {
        if (null !== ss)
          for (; this.ready.length > 0;) {
            if (!ss(Ys, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.UK = !0, this.loading.clear(), this.ready.length = 0;
        for (const ss of this.answered.keys()) this.release(ss);
        this.answered.clear()
      }
      want(ss) {
        const ds = is(ss);
        if (this.loading.has(ds)) return;
        const xs = {
          key: ss
        };
        this.loading.set(ds, xs), this.loadKey(ss).then((fs => {
          this.UK || this.loading.get(ds) !== xs ? this.release(fs.id) : (this.loading.delete(ds), this.answered.set(fs.id, ss), this.ready.push({
            record: ps(ss, Ks, fs),
            key: ss,
            id: fs.id
          }))
        }), (fs => {
          if (this.UK || this.loading.get(ds) !== xs) return;
          this.loading.delete(ds), this.onFailure({
            key: ss,
            error: fs
          });
          const Bs = fs instanceof Gs.e && "decode" === fs.stage ? ws : Ls;
          this.ready.push({
            record: ps(ss, Bs, null),
            key: ss,
            id: null
          })
        }))
      }
      async loadKey(ss) {
        switch (ss.kind) {
          case qs.Glb:
            return this.load(await this.glbImage(ss), "none");
          case qs.LifeformAtlas:
            return this.load(Os(await this.sources.lifeformAtlasUrl(ss.word), ss), "none", !0);
          case qs.ArmourAtlas:
            return this.load(Os(await this.sources.armourAtlasUrl(), ss), "none");
          case qs.Cape:
            return this.load(Os(await this.sources.capeUrl(ss.word), ss), "none");
          case qs.AttachmentImage:
            return this.load(Os(await this.sources.attachmentImageUrl(ss.word), ss), "none");
          case qs.GroupAtlas:
            return this.load(Os(await this.sources.groupAtlasUrl(ss.word), ss), "none");
          case qs.BlockImage:
            return this.load(Os(await this.sources.blockImageUrl(ss.word), ss), "none");
          case qs.Particle: {
            const ds = await (ss.index === Ns.Item ? this.sources.particleItemUrl(ss.word) : this.sources.particleTextureUrl(ss.word));
            return this.load(Os(ds, ss), "flipY")
          }
          case qs.GreyscaleArmour:
            return this.greyscaleArmour.load(ss.index, ss.word);
          default:
            throw new Gs.e("fetch", `image kind ${ss.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ss) {
        var ds;
        let xs = this.glbImages.get(ss.word);
        if (void 0 === xs) {
          const ds = this.glbTakenCount.get(ss.word),
            fs = Os(await this.sources.glbUrl(ss.word), ss);
          try {
            xs = Rs(await this.fetchFile(fs))
          } catch (Bs) {
            throw new Gs.e("fetch", fs, {
              cause: Bs
            })
          }
          this.glbTakenCount.get(ss.word) === ds && this.glbImages.set(ss.word, xs)
        }
        const fs = null === (ds = xs) || void 0 === ds ? void 0 : ds[ss.index];
        if (!fs) throw new Gs.e("decode", `image ${ss.index} of file ${2147483647&ss.word}`, {
          cause: null
        });
        return fs
      }
    }

    function is(ss) {
      let {
        kind: ds,
        index: xs,
        word: fs
      } = ss;
      return `${ds}:${xs}:${fs}`
    }

    function Os(ss, ds) {
      if (null === ss) throw new Gs.e("fetch", `no URL for image ${is(ds)}`, {
        cause: null
      });
      return ss
    }

    function ps(ss, ds, xs) {
      var fs, Bs, Gs;
      const Ys = new Uint8Array(16),
        Xs = new DataView(Ys.buffer);
      return Xs.setUint8(0, ss.kind), Xs.setUint8(1, ss.index), Xs.setUint8(2, ds), Xs.setUint32(4, ss.word, !0), Xs.setUint32(8, null !== (fs = null === xs || void 0 === xs ? void 0 : xs.id) && void 0 !== fs ? fs : 0, !0), Xs.setUint16(12, Math.min(null !== (Bs = null === xs || void 0 === xs ? void 0 : xs.width) && void 0 !== Bs ? Bs : 0, 65535), !0), Xs.setUint16(14, Math.min(null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.height) && void 0 !== Gs ? Gs : 0, 65535), !0), Ys
    }
    const us = 1179937895,
      gs = 1313821514,
      es = 5130562;

    function Rs(ss) {
      var ds;
      const xs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      if (ss.byteLength < 20 || xs.getUint32(0, !0) !== us || xs.getUint32(16, !0) !== gs) return [];
      let fs, Bs = 20 + xs.getUint32(12, !0);
      try {
        fs = JSON.parse((new TextDecoder).decode(ss.subarray(20, Bs)))
      } catch {
        return []
      }
      for (; Bs + 8 <= ss.byteLength && xs.getUint32(Bs + 4, !0) !== es;) Bs += 8 + xs.getUint32(Bs, !0);
      const Gs = null !== (ds = fs.images) && void 0 !== ds ? ds : [];
      if (0 === Gs.length || Bs + 8 > ss.byteLength) return Gs.map((() => null));
      const Ys = ss.subarray(Bs + 8, Math.min(ss.byteLength, Bs + 8 + xs.getUint32(Bs, !0)));
      return Gs.map((ss => {
        var ds, xs, Bs;
        const Gs = void 0 === ss.bufferView || null === (ds = fs.bufferViews) || void 0 === ds ? void 0 : ds[ss.bufferView];
        if (!Gs || 0 !== (null !== (xs = Gs.buffer) && void 0 !== xs ? xs : 0) || void 0 === Gs.byteLength) return null;
        const Xs = null !== (Bs = Gs.byteOffset) && void 0 !== Bs ? Bs : 0,
          rs = Xs + Gs.byteLength;
        return rs <= Ys.byteLength ? Ys.slice(Xs, rs) : null
      }))
    }
  },
  44578: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => qs,
      g: () => Gs,
      i: () => Ns,
      k: () => Ys
    });
    var fs = xs(44555),
      Bs = xs(39277);
    const Gs = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(ss) {
        this.change((() => {
          this.page = ss
        }))
      }
      setSessionFiles(ss) {
        const ds = void 0 !== this.session && void 0 === ss;
        if (this.change((() => {
            this.session = ss
          })), ds)
          for (const xs of [...this.pageListeners]) xs()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(ss) {
        return this.pageListeners.add(ss), () => {
          this.pageListeners.delete(ss)
        }
      }
      setFollower(ss) {
        this.follower = ss, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const ss of [...this.wantedListeners]) ss();
        this.startFollower()
      }
      onWanted(ss) {
        return this.wantedListeners.add(ss), () => {
          this.wantedListeners.delete(ss)
        }
      }
      onChange(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      startFollower() {
        const ss = this.follower;
        this.isWanted && null !== ss && (this.follower = null, ss((() => {
          this.follower = ss
        })))
      }
      change(ss) {
        const ds = this.current;
        if (ss(), this.current !== ds)
          for (const xs of this.listeners) xs()
      }
    };

    function Ys(ss, ds) {
      return {
        ...ss,
        armourAtlasUrl: () => {
          var xs, fs;
          return null !== (xs = null === (fs = ds()) || void 0 === fs ? void 0 : fs.armourAtlasUrl()) && void 0 !== xs ? xs : ss.armourAtlasUrl()
        },
        lifeformAtlasUrl: xs => rs(ds(), (ss => ss.LIFEFORM_ATLAS_PATHS[xs]), (() => ss.lifeformAtlasUrl(xs))),
        groupAtlasUrl: xs => rs(ds(), (ss => ss.GROUP_ATLAS_PATHS[xs]), (() => ss.groupAtlasUrl(xs))),
        particleItemUrl: fs => Es(ds(), (async () => {
          const ss = await xs.e(49).then((() => xs(57563))).catch((() => null));
          return (null === ss || void 0 === ss ? void 0 : ss.particleItemSprite(fs)) || null
        }), (() => ss.particleItemUrl(fs))),
        blockImageUrl: xs => Es(ds(), (async () => {
          var ss, ds;
          return null !== (ss = null === (ds = await Xs()) || void 0 === ds ? void 0 : ds.blockImageName(xs)) && void 0 !== ss ? ss : null
        }), (() => ss.blockImageUrl(xs)))
      }
    }

    function Xs() {
      return (0, Bs.t)().catch((() => null))
    }

    function rs(ss, ds, xs) {
      return Es(ss, (async () => {
        var ss;
        const xs = await Xs(),
          fs = null === xs ? null : ds(xs),
          Bs = null !== (ss = null === fs || void 0 === fs ? void 0 : fs.slice(fs.lastIndexOf("/") + 1)) && void 0 !== ss ? ss : null;
        return "Player_Atlas" === Bs ? null : Bs
      }), xs)
    }
    async function Es(ss, ds, xs) {
      if (null !== ss) {
        const xs = await ds(),
          fs = null === xs ? null : ss.textureUrl(xs);
        if (null !== fs) return fs
      }
      return xs()
    }
    const qs = 0;

    function Ns(ss) {
      const ds = [fs.h.ArmourAtlas, fs.h.LifeformAtlas, fs.h.GroupAtlas, fs.h.BlockImage, fs.h.Particle];
      ss.reload(ds, (ss => {
        switch (ss.kind) {
          case fs.h.Particle:
            return ss.index === fs.j.Item;
          case fs.h.LifeformAtlas:
            return ss.word !== qs;
          default:
            return !0
        }
      }))
    }
  },
  44491: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      g: () => Xs,
      h: () => Bs,
      j: () => Gs
    });
    const fs = 1e3;

    function Bs() {
      rs((() => {
        window.location.reload()
      }))
    }

    function Gs() {
      return new Promise((() => {}))
    }

    function Ys(ss) {
      rs((() => {
        window.location.replace(ss(window.location.href))
      }))
    }

    function Xs(ss) {
      Promise.resolve().then((() => xs(131))).then((ds => {
        let {
          currentUrl: xs
        } = ds;
        Ys((() => xs.mergeSearchParamsInto(ss)))
      }), (() => {
        Ys((() => ss))
      }))
    }

    function rs(ss) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => xs(2102))).then((ds => {
        let {
          prepareForUnloadWithoutConfirmation: xs
        } = ds;
        try {
          xs()
        } catch (fs) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", fs), window.onbeforeunload = null
        }
        ss()
      }), (() => {
        window.onbeforeunload = null, ss()
      })) : ss()
    }
  },
  44459: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      e: () => Es
    });
    var fs = xs(38903),
      Bs = xs(44437),
      Gs = xs(5758),
      Ys = xs(970),
      Xs = xs(39141);
    async function rs(ss, ds) {
      return await Promise.all([(0, Gs.k)(void 0, !0), (0, Ys.i)()]), (0, fs.t)(ss, Bs.d, {
        ...ds,
        memoryMaximumBytes: (0, Xs.k)()
      })
    }
    async function Es() {
      return await (0, Gs.k)(void 0, !0), (0, fs.x)((0, Xs.k)())
    }
  },
  38935: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Fs,
      g: () => qs,
      h: () => ws,
      i: () => Ns,
      j: () => is,
      k: () => Ls,
      o: () => Vs,
      q: () => Ks
    });
    const fs = 30,
      Bs = 4;
    let Gs = 0,
      Ys = !1,
      Xs = !1,
      rs = Number.NEGATIVE_INFINITY,
      Es = [];

    function qs() {
      0 === Gs && (Ys = !1, Xs = !1), Gs++;
      let ss = !1;
      return () => {
        ss || (ss = !0, Gs--)
      }
    }

    function Ns(ss) {
      ss && (Xs = !0)
    }

    function Ks() {
      return Xs
    }

    function ws(ss) {
      Ys = ss
    }

    function Ls() {
      return Gs > 0
    }

    function Vs(ss) {
      return !(Gs > 0 && (Ys || ss - rs < 1e3 / fs - Bs)) && (rs = ss, !0)
    }

    function Fs(ss) {
      return Es.push(ss), () => {
        Es = Es.filter((ds => ds !== ss))
      }
    }

    function is() {
      if (0 === Es.length) return;
      const ss = Es;
      Es = [];
      for (const xs of ss) try {
        xs()
      } catch (ds) {
        console.warn("[bloxd-previews] an after-draw callback threw", ds)
      }
    }
  },
  44503: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => es,
      d: () => Ks,
      e: () => ps,
      i: () => gs,
      k: () => us,
      m: () => Rs
    });
    var fs = xs(842),
      Bs = xs(16),
      Gs = xs(19),
      Ys = xs(4630),
      Xs = xs(1536),
      rs = xs(36556),
      Es = xs(930),
      qs = xs(117),
      Ns = xs(838);

    function Ks() {
      var ss;
      const ds = (0, Ys.C)(),
        xs = function(ss, ds) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, Ys.s)(ss.pixelScale, ds),
            pixelated: (0, Ys.q)(ss.pixelSmoothing)
          }
        }(Bs.c.get("clientEscMenuOptions"), ds);
      return xs.sampleCount > 1 && (0, rs.c)() && (xs.sampleCount = 1), xs.n = null !== (ss = (0, rs.o)()) && void 0 !== ss ? ss : xs.n, fs.f.includes((0, qs.getSoftwareRenderer)()) && (xs.sampleCount = 1, xs.n = Math.max(xs.n, (0, Ys.s)(Ns.v.pixelScale, ds))), xs
    }
    let ws = null,
      Ls = null;
    const Vs = new Set;
    let Fs = null;

    function is() {
      for (const ss of Vs) ss()
    }

    function Os() {
      if (null === ws) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), Ls = ss, ws = new Ys.c(ss, is)
      }
      return ws
    }

    function ps(ss) {
      const ds = (0, Ys.j)(),
        [xs, fs] = Os().size(ds);
      return (0, Ys.g)(xs, fs, ds, ss.n)
    }

    function us(ss) {
      var ds, xs, fs, Bs;
      const Gs = (0, Ys.j)(),
        [rs, Es] = Os().size(Gs);
      if (rs <= 0 || Es <= 0) return null;
      const qs = (0, Ys.g)(rs, Es, Gs, Ks().n);
      return (0, Ys.e)(ss, qs), ss.style.left = `${null!==(ds=null===(xs=Fs)||void 0===xs?void 0:xs.rect.left)&&void 0!==ds?ds:0}px`, ss.style.top = `${null!==(fs=null===(Bs=Fs)||void 0===Bs?void 0:Bs.rect.top)&&void 0!==fs?fs:0}px`, (0, Xs.nb)(ss.style, Fs), qs
    }

    function gs(ss) {
      Fs = ss, Os(), (0, Xs.eb)(Ls.style, ss, ""), is()
    }

    function es(ss, ds) {
      ss.style.imageRendering = (0, Ys.G)(ds.pixelated)
    }

    function Rs(ss, ds) {
      const xs = (0, Gs.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          es(ss, Ks()), ds()
        })),
        fs = (0, rs.C)(ds),
        Bs = (0, Es.j)(ds);
      return Os(), Vs.add(ds), () => {
        xs(), fs(), Bs(), Vs.delete(ds)
      }
    }
  },
  44580: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(44582),
      Bs = xs(44578);
    const Gs = new class {
      constructor(ss) {
        this.pack = ss, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ss.onWanted((() => {
          this.release()
        }))
      }
      setGame(ss) {
        if (void 0 === ss && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const ds = this.inGame();
        if (this.game = ss, this.update(), this.inGame() !== ds)
          for (const xs of this.gameListeners) xs()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(ss) {
        return this.gameListeners.add(ss), () => {
          this.gameListeners.delete(ss)
        }
      }
      unwantedLeave(ss) {
        ss && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(ss) {
        null !== ss && ss === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const ss = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, ss && this.setGame(void 0)
      }
      setSettled(ss) {
        this.settle = ss, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, fs.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Bs.g)
  },
  44571: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      f: () => Os,
      h: () => rs,
      l: () => Rs,
      p: () => es,
      r: () => bs,
      v: () => Ws
    });
    var fs = xs(2827);
    const Bs = 8388608,
      Gs = 1e3,
      Ys = 3e4;
    class Xs extends Error {
      constructor(ss, ds, xs) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${ds} failed`, xs), this.stage = ss, this.source = ds, this.name = "ShellImageError"
      }
    }
    async function rs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.M,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return qs(await Es(ss, ds), "string" === typeof ss ? ss : null, xs)
    }
    async function Es(ss, ds) {
      if ("string" !== typeof ss) return ss;
      try {
        return await ds(ss)
      } catch (xs) {
        throw new Xs("fetch", ss, {
          cause: xs
        })
      }
    }
    async function qs(ss, ds, xs) {
      try {
        const ds = new Blob([ss.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(ds, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: xs
        })
      } catch (fs) {
        throw new Xs("decode", null !== ds && void 0 !== ds ? ds : `${ss.byteLength} bytes`, {
          cause: fs
        })
      }
    }
    let Ns = null;
    const Ks = new Map;
    let ws = 1;
    const Ls = new Map,
      Vs = new Map,
      Fs = new Map;
    let is = null;

    function Os(ss) {
      var ds;
      if (Ns = ss, null !== ss) {
        null === (ds = ss.UGs) || void 0 === ds || ds.call(ss, gs);
        for (const [ds, xs] of Ks) ps(ss, ds, xs);
        Ks.clear()
      }
    }

    function ps(ss, ds, xs) {
      Ls.has(ds) && void 0 !== ss.ZGs ? ss.ZGs(ds, xs) : ss.TGs(ds, xs)
    }

    function us(ss, ds) {
      Ns ? ps(Ns, ss, ds) : Ks.set(ss, ds)
    }

    function gs(ss) {
      const ds = Ls.get(ss);
      void 0 === ds || ds.decoding || (ds.decoding = !0, qs(ds.bytes, ds.url, ds.orientation).then((xs => {
        ds.decoding = !1, Ls.get(ss) === ds ? (ds.failures = 0, us(ss, xs)) : xs.close()
      }), (xs => {
        ds.decoding = !1, ds.failures++, 1 === ds.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, xs), setTimeout((() => {
          gs(ss)
        }), Math.min(Gs * 2 ** (ds.failures - 1), Ys))
      })))
    }

    function es(ss) {
      const ds = ws++;
      return us(ds, ss), ds
    }
    async function Rs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs.M,
        Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Gs && "string" === typeof ds && function() {
          if (null === is) {
            let ds = null;
            try {
              var ss;
              ds = null !== (ss = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== ss ? ss : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            is = "on" === ds
          }
          return is
        }()) {
        const fs = function(ss, ds, xs, fs) {
          const Bs = `${xs} ${ss}`,
            Gs = Vs.get(Bs);
          if (void 0 === Gs) {
            const Gs = {
              key: Bs,
              holders: new Set([fs]),
              loaded: Ss(ss, ds, xs, !0)
            };
            return Vs.set(Bs, Gs), Gs.loaded.then((ss => {
              Fs.set(ss.id, Gs)
            }), (() => {
              Vs.get(Bs) === Gs && Vs.delete(Bs)
            })), Gs.loaded
          }
          if (Gs.holders.has(fs)) return null;
          return Gs.holders.add(fs), Gs.loaded.catch((() => Ss(ss, ds, xs, !0)))
        }(ds, xs, Bs, ss);
        if (null !== fs) return fs
      }
      return Ss(ds, xs, Bs, Gs)
    }
    async function Ss(ss, ds, xs, fs) {
      const Gs = "string" === typeof ss ? ss : null,
        Ys = await Es(ss, ds),
        Xs = await qs(Ys, Gs, xs),
        {
          width: rs,
          height: Ns
        } = Xs,
        Ks = ws++;
      return fs && rs * Ns * 4 >= Bs && Ls.set(Ks, {
        bytes: Ys.slice(),
        url: Gs,
        orientation: xs,
        decoding: !1,
        failures: 0
      }), us(Ks, Xs), {
        id: Ks,
        width: rs,
        height: Ns
      }
    }

    function bs(ss, ds) {
      const xs = Fs.get(ds);
      void 0 !== xs && (!xs.holders.delete(ss) || xs.holders.size > 0) || cs(ds)
    }

    function Ws(ss) {
      const ds = Fs.get(ss);
      void 0 !== ds && ds.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : cs(ss)
    }

    function cs(ss) {
      var ds;
      const xs = Fs.get(ss);
      void 0 !== xs && (Fs.delete(ss), Vs.get(xs.key) === xs && Vs.delete(xs.key)), Ls.delete(ss);
      const fs = Ks.get(ss);
      if (fs) return fs.close(), void Ks.delete(ss);
      null === (ds = Ns) || void 0 === ds || ds.CGs(ss)
    }
  },
  44452: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_models_bg.ac69aa4d8da1c6068635.wasm"
  },
  44446: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_workers_bg.2080cd1f18cd231e1561.wasm"
  },
  41220: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41208: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41226: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  41200: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41211: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44437: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      d: () => fs
    });
    const fs = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new xs.U(xs(44446))
      }
    };
    const Bs = {
      name: "bloxd_wasm_models",
      url: function() {
        return new xs.U(xs(44452))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);