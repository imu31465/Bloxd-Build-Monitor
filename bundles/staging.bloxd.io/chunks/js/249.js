export const id = 249;
export const ids = [249];
export const modules = {
  43213: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      e: () => Ds
    });
    var Ts = fs(2385),
      ws = fs(1132);

    function Ds(ss, Qs) {
      return null !== ss.gameSource && (0, Ts.m)(Qs, ss.gameSource)
    }

    function Ks(ss, Qs) {
      if (null === ss.gameSource || "" === ss.gameSource || null === Qs) return !0;
      const fs = (0, ws.i)(Qs) ? (0, ws.m)(Qs) : null;
      return null !== fs && Ds(ss, fs)
    }
  },
  43187: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls
    });
    var Ts = fs(632),
      ws = fs(43189),
      Ds = fs(38319);
    async function Ks(ss) {
      const Qs = await (0, ws.l)({
        Helmet: fs(39969),
        Chestplate: fs(39977),
        Gauntlets: fs(39991),
        Leggings: fs(39980),
        Boots: fs(39989)
      } [Ts.b[ss]]);
      try {
        return (0, Ds.m)(Qs)
      } finally {
        Qs.close()
      }
    }
    const ls = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws.r;
        this.decode = ss, this.register = Qs, this.decoded = new Map
      }
      warm() {
        for (let ss = 0; ss < Ts.b.length; ss++) this.part(ss).catch((Qs => {
          console.warn(`The grayscale armour ${Ts.b[ss]} image didn't decode ahead of use`, Qs)
        }))
      }
      async load(ss, Qs) {
        const {
          width: fs,
          height: Ds,
          pixels: Ks
        } = await this.part(ss), ls = new ImageData(function(ss, Qs) {
          const fs = new Uint8ClampedArray(ss.length);
          for (let Ts = 0; Ts < ss.length; Ts += 4) fs[Ts] = Math.round(ss[Ts] * Qs[0] / 255), fs[Ts + 1] = Math.round(ss[Ts + 1] * Qs[1] / 255), fs[Ts + 2] = Math.round(ss[Ts + 2] * Qs[2] / 255), fs[Ts + 3] = ss[Ts + 3];
          return fs
        }(Ks, function(ss) {
          return [ss >>> 16 & 255, ss >>> 8 & 255, 255 & ss]
        }(Qs)), fs, Ds);
        let Fs;
        try {
          Fs = await createImageBitmap(ls, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (vs) {
          throw new ws.e("decode", `grayscale armour ${Ts.b[ss]}`, {
            cause: vs
          })
        }
        return {
          id: this.register(Fs),
          width: fs,
          height: Ds
        }
      }
      part(ss) {
        const Qs = this.decoded.get(ss);
        if (void 0 !== Qs) return Qs;
        const fs = this.decode(ss).catch((Qs => {
          throw this.decoded.delete(ss), Qs instanceof ws.e ? Qs : new ws.e("decode", `grayscale armour ${Ts.b[ss]}`, {
            cause: Qs
          })
        }));
        return this.decoded.set(ss, fs), fs
      }
    }
  },
  43179: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      c: () => Ms,
      e: () => Us,
      f: () => Hs,
      g: () => As
    });
    var Ts = fs(38307),
      ws = fs(43187),
      Ds = fs(43189);
    const Ks = 396,
      ls = 1,
      Fs = 2,
      vs = 3,
      Us = {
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
      Hs = {
        File: 0,
        Item: 1
      },
      as = 0,
      Bs = 1,
      Os = 2;

    function As(ss) {
      const Qs = (0, Ts.o)();
      Qs.catch((() => {}));
      let ws = null;
      return {
        glbUrl: ss,
        lifeformAtlasUrl: async ss => (await Qs).lifeformAtlasUrl(ss),
        armourAtlasUrl: async () => (await fs.e(239).then((() => fs(35896)))).armourAtlasUrl,
        capeUrl: async ss => (await Qs).capeUrl(ss),
        attachmentImageUrl: async ss => (await Qs).attachmentImageUrl(ss),
        blockImageUrl: async ss => (await Qs).blockImageUrl(ss),
        groupAtlasUrl: async ss => (await Qs).groupAtlasUrl(ss),
        particleTextureUrl: async ss => (await Qs).particleTextureUrl(ss),
        particleItemUrl: async ss => (ws ??= fs.e(46).then((() => fs(55480))).catch((ss => {
          throw ws = null, ss
        })), (await ws).particleItemUrl(ss))
      }
    }
    class Ms {
      constructor(ss, Qs) {
        var fs, Ks, ls, Fs;
        let vs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ss, this.onFailure = Qs, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.nO = !1, this.load = null !== (fs = vs.load) && void 0 !== fs ? fs : (ss, Qs, fs) => (0, Ds.o)(ss, vs.fetchImage, Qs, fs), this.release = null !== (Ks = vs.release) && void 0 !== Ks ? Ks : Ds.u, this.fetchFile = null !== (ls = vs.fetchFile) && void 0 !== ls ? ls : ss => (0, Ts.g)(ss), this.greyscaleArmour = null !== (Fs = vs.greyscaleArmour) && void 0 !== Fs ? Fs : ws.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ss, Qs) {
        this.glbWrittenImages.set(ss, Cs(Qs))
      }
      glbTaken(ss, Qs) {
        const fs = this.glbWrittenImages.get(ss);
        this.glbWrittenImages.delete(ss), Qs && this.setGlbImages(ss, void 0 !== fs && fs.length > 0 ? fs : void 0)
      }
      setGlbImages(ss, Qs) {
        var fs;
        this.glbTakenCount.set(ss, (null !== (fs = this.glbTakenCount.get(ss)) && void 0 !== fs ? fs : 0) + 1), void 0 === Qs ? this.glbImages.delete(ss) : this.glbImages.set(ss, Qs);
        const Ts = [];
        for (const {
            key: ws
          }
          of this.loading.values()) ws.kind === Us.Glb && ws.word === ss && Ts.push(ws);
        for (let ws = this.ready.length - 1; ws >= 0; ws--) {
          const {
            key: Qs,
            id: fs
          } = this.ready[ws];
          Qs.kind === Us.Glb && Qs.word === ss && (this.ready.splice(ws, 1), null !== fs && (this.answered.delete(fs), this.release(fs)), Ts.push(Qs))
        }
        this.loadAgain(Ts)
      }
      onEvent(ss) {
        if (this.nO) return;
        const Qs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (let fs = 0; fs + 8 <= ss.byteLength; fs += 8) {
          const ss = Qs.getUint8(fs),
            Ts = Qs.getUint32(fs + 4, !0);
          if (ss === vs) {
            this.answered.delete(Ts), this.release(Ts);
            continue
          }
          const ws = {
            kind: Qs.getUint8(fs + 1),
            index: Qs.getUint8(fs + 2),
            word: Ts
          };
          ss === ls ? this.want(ws) : ss === Fs && this.loading.delete(ys(ws))
        }
      }
      reload(ss, Qs) {
        const fs = fs => ss.includes(fs.kind) && (void 0 === Qs || Qs(fs)),
          Ts = new Map;
        for (const ws of this.answered.values()) fs(ws) && Ts.set(ys(ws), ws);
        for (const [ws, {
            key: Ds
          }] of this.loading) fs(Ds) && Ts.set(ws, Ds);
        this.loadAgain(Ts.values())
      }
      loadAgain(ss) {
        for (const Qs of ss) this.loading.delete(ys(Qs)), this.want(Qs)
      }
      drain(ss) {
        if (null !== ss)
          for (; this.ready.length > 0;) {
            if (!ss(Ks, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.nO = !0, this.loading.clear(), this.ready.length = 0;
        for (const ss of this.answered.keys()) this.release(ss);
        this.answered.clear()
      }
      want(ss) {
        const Qs = ys(ss);
        if (this.loading.has(Qs)) return;
        const fs = {
          key: ss
        };
        this.loading.set(Qs, fs), this.loadKey(ss).then((Ts => {
          this.nO || this.loading.get(Qs) !== fs ? this.release(Ts.id) : (this.loading.delete(Qs), this.answered.set(Ts.id, ss), this.ready.push({
            record: ns(ss, as, Ts),
            key: ss,
            id: Ts.id
          }))
        }), (Ts => {
          if (this.nO || this.loading.get(Qs) !== fs) return;
          this.loading.delete(Qs), this.onFailure({
            key: ss,
            error: Ts
          });
          const ws = Ts instanceof Ds.e && "decode" === Ts.stage ? Bs : Os;
          this.ready.push({
            record: ns(ss, ws, null),
            key: ss,
            id: null
          })
        }))
      }
      async loadKey(ss) {
        switch (ss.kind) {
          case Us.Glb:
            return this.load(await this.glbImage(ss), "none");
          case Us.LifeformAtlas:
            return this.load(es(await this.sources.lifeformAtlasUrl(ss.word), ss), "none", !0);
          case Us.ArmourAtlas:
            return this.load(es(await this.sources.armourAtlasUrl(), ss), "none");
          case Us.Cape:
            return this.load(es(await this.sources.capeUrl(ss.word), ss), "none");
          case Us.AttachmentImage:
            return this.load(es(await this.sources.attachmentImageUrl(ss.word), ss), "none");
          case Us.GroupAtlas:
            return this.load(es(await this.sources.groupAtlasUrl(ss.word), ss), "none");
          case Us.BlockImage:
            return this.load(es(await this.sources.blockImageUrl(ss.word), ss), "none");
          case Us.Particle: {
            const Qs = await (ss.index === Hs.Item ? this.sources.particleItemUrl(ss.word) : this.sources.particleTextureUrl(ss.word));
            return this.load(es(Qs, ss), "flipY")
          }
          case Us.GreyscaleArmour:
            return this.greyscaleArmour.load(ss.index, ss.word);
          default:
            throw new Ds.e("fetch", `image kind ${ss.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ss) {
        var Qs;
        let fs = this.glbImages.get(ss.word);
        if (void 0 === fs) {
          const Qs = this.glbTakenCount.get(ss.word),
            Ts = es(await this.sources.glbUrl(ss.word), ss);
          try {
            fs = Cs(await this.fetchFile(Ts))
          } catch (ws) {
            throw new Ds.e("fetch", Ts, {
              cause: ws
            })
          }
          this.glbTakenCount.get(ss.word) === Qs && this.glbImages.set(ss.word, fs)
        }
        const Ts = null === (Qs = fs) || void 0 === Qs ? void 0 : Qs[ss.index];
        if (!Ts) throw new Ds.e("decode", `image ${ss.index} of file ${2147483647&ss.word}`, {
          cause: null
        });
        return Ts
      }
    }

    function ys(ss) {
      let {
        kind: Qs,
        index: fs,
        word: Ts
      } = ss;
      return `${Qs}:${fs}:${Ts}`
    }

    function es(ss, Qs) {
      if (null === ss) throw new Ds.e("fetch", `no URL for image ${ys(Qs)}`, {
        cause: null
      });
      return ss
    }

    function ns(ss, Qs, fs) {
      var Ts, ws, Ds;
      const Ks = new Uint8Array(16),
        ls = new DataView(Ks.buffer);
      return ls.setUint8(0, ss.kind), ls.setUint8(1, ss.index), ls.setUint8(2, Qs), ls.setUint32(4, ss.word, !0), ls.setUint32(8, null !== (Ts = null === fs || void 0 === fs ? void 0 : fs.id) && void 0 !== Ts ? Ts : 0, !0), ls.setUint16(12, Math.min(null !== (ws = null === fs || void 0 === fs ? void 0 : fs.width) && void 0 !== ws ? ws : 0, 65535), !0), ls.setUint16(14, Math.min(null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.height) && void 0 !== Ds ? Ds : 0, 65535), !0), Ks
    }
    const Ns = 1179937895,
      cs = 1313821514,
      Gs = 5130562;

    function Cs(ss) {
      var Qs;
      const fs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      if (ss.byteLength < 20 || fs.getUint32(0, !0) !== Ns || fs.getUint32(16, !0) !== cs) return [];
      let Ts, ws = 20 + fs.getUint32(12, !0);
      try {
        Ts = JSON.parse((new TextDecoder).decode(ss.subarray(20, ws)))
      } catch {
        return []
      }
      for (; ws + 8 <= ss.byteLength && fs.getUint32(ws + 4, !0) !== Gs;) ws += 8 + fs.getUint32(ws, !0);
      const Ds = null !== (Qs = Ts.images) && void 0 !== Qs ? Qs : [];
      if (0 === Ds.length || ws + 8 > ss.byteLength) return Ds.map((() => null));
      const Ks = ss.subarray(ws + 8, Math.min(ss.byteLength, ws + 8 + fs.getUint32(ws, !0)));
      return Ds.map((ss => {
        var Qs, fs, ws;
        const Ds = void 0 === ss.bufferView || null === (Qs = Ts.bufferViews) || void 0 === Qs ? void 0 : Qs[ss.bufferView];
        if (!Ds || 0 !== (null !== (fs = Ds.buffer) && void 0 !== fs ? fs : 0) || void 0 === Ds.byteLength) return null;
        const ls = null !== (ws = Ds.byteOffset) && void 0 !== ws ? ws : 0,
          Fs = ls + Ds.byteLength;
        return Fs <= Ks.byteLength ? Ks.slice(ls, Fs) : null
      }))
    }
  },
  43198: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      e: () => Ds,
      g: () => Hs,
      h: () => Ks
    });
    var Ts = fs(43179),
      ws = fs(38307);
    const Ds = new class {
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
        const Qs = void 0 !== this.session && void 0 === ss;
        if (this.change((() => {
            this.session = ss
          })), Qs)
          for (const fs of [...this.pageListeners]) fs()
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
        const Qs = this.current;
        if (ss(), this.current !== Qs)
          for (const fs of this.listeners) fs()
      }
    };

    function Ks(ss, Qs) {
      return {
        ...ss,
        armourAtlasUrl: () => {
          var fs, Ts;
          return null !== (fs = null === (Ts = Qs()) || void 0 === Ts ? void 0 : Ts.armourAtlasUrl()) && void 0 !== fs ? fs : ss.armourAtlasUrl()
        },
        lifeformAtlasUrl: fs => Fs(Qs(), (ss => ss.LIFEFORM_ATLAS_PATHS[fs]), (() => ss.lifeformAtlasUrl(fs))),
        groupAtlasUrl: fs => Fs(Qs(), (ss => ss.GROUP_ATLAS_PATHS[fs]), (() => ss.groupAtlasUrl(fs))),
        particleItemUrl: Ts => vs(Qs(), (async () => {
          const ss = await fs.e(46).then((() => fs(55480))).catch((() => null));
          return (null === ss || void 0 === ss ? void 0 : ss.particleItemSprite(Ts)) || null
        }), (() => ss.particleItemUrl(Ts))),
        blockImageUrl: fs => vs(Qs(), (async () => {
          var ss, Qs;
          return null !== (ss = null === (Qs = await ls()) || void 0 === Qs ? void 0 : Qs.blockImageName(fs)) && void 0 !== ss ? ss : null
        }), (() => ss.blockImageUrl(fs)))
      }
    }

    function ls() {
      return (0, ws.o)().catch((() => null))
    }

    function Fs(ss, Qs, fs) {
      return vs(ss, (async () => {
        var ss;
        const fs = await ls(),
          Ts = null === fs ? null : Qs(fs),
          ws = null !== (ss = null === Ts || void 0 === Ts ? void 0 : Ts.slice(Ts.lastIndexOf("/") + 1)) && void 0 !== ss ? ss : null;
        return "Player_Atlas" === ws ? null : ws
      }), fs)
    }
    async function vs(ss, Qs, fs) {
      if (null !== ss) {
        const fs = await Qs(),
          Ts = null === fs ? null : ss.textureUrl(fs);
        if (null !== Ts) return Ts
      }
      return fs()
    }
    const Us = 0;

    function Hs(ss) {
      const Qs = [Ts.e.ArmourAtlas, Ts.e.LifeformAtlas, Ts.e.GroupAtlas, Ts.e.BlockImage, Ts.e.Particle];
      ss.reload(Qs, (ss => {
        switch (ss.kind) {
          case Ts.e.Particle:
            return ss.index === Ts.f.Item;
          case Ts.e.LifeformAtlas:
            return ss.word !== Us;
          default:
            return !0
        }
      }))
    }
  },
  43115: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      g: () => ls,
      h: () => ws,
      j: () => Ds
    });
    const Ts = 1e3;

    function ws() {
      Fs((() => {
        window.location.reload()
      }))
    }

    function Ds() {
      return new Promise((() => {}))
    }

    function Ks(ss) {
      Fs((() => {
        window.location.replace(ss(window.location.href))
      }))
    }

    function ls(ss) {
      Promise.resolve().then((() => fs(106))).then((Qs => {
        let {
          currentUrl: fs
        } = Qs;
        Ks((() => fs.mergeSearchParamsInto(ss)))
      }), (() => {
        Ks((() => ss))
      }))
    }

    function Fs(ss) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => fs(1921))).then((Qs => {
        let {
          prepareForUnloadWithoutConfirmation: fs
        } = Qs;
        try {
          fs()
        } catch (Ts) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Ts), window.onbeforeunload = null
        }
        ss()
      }), (() => {
        window.onbeforeunload = null, ss()
      })) : ss()
    }
  },
  43086: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      f: () => vs
    });
    var Ts = fs(37948),
      ws = fs(43078),
      Ds = fs(5419),
      Ks = fs(322),
      ls = fs(38164);
    async function Fs(ss, Qs) {
      return await Promise.all([(0, Ds.h)(void 0, !0), (0, Ks.o)()]), (0, Ts.p)(ss, ws.h, {
        ...Qs,
        memoryMaximumBytes: (0, ls.j)()
      })
    }
    async function vs() {
      return await (0, Ds.h)(void 0, !0), (0, Ts.t)((0, ls.j)())
    }
  },
  37975: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ms,
      f: () => Us,
      i: () => Bs,
      j: () => Hs,
      m: () => ys,
      o: () => Os,
      p: () => As,
      t: () => as
    });
    const Ts = 30,
      ws = 4;
    let Ds = 0,
      Ks = !1,
      ls = !1,
      Fs = Number.NEGATIVE_INFINITY,
      vs = [];

    function Us() {
      0 === Ds && (Ks = !1, ls = !1), Ds++;
      let ss = !1;
      return () => {
        ss || (ss = !0, Ds--)
      }
    }

    function Hs(ss) {
      ss && (ls = !0)
    }

    function as() {
      return ls
    }

    function Bs(ss) {
      Ks = ss
    }

    function Os() {
      return Ds > 0
    }

    function As(ss) {
      return !(Ds > 0 && (Ks || ss - Fs < 1e3 / Ts - ws)) && (Fs = ss, !0)
    }

    function Ms(ss) {
      return vs.push(ss), () => {
        vs = vs.filter((Qs => Qs !== ss))
      }
    }

    function ys() {
      if (0 === vs.length) return;
      const ss = vs;
      vs = [];
      for (const fs of ss) try {
        fs()
      } catch (Qs) {
        console.warn("[bloxd-previews] an after-draw callback threw", Qs)
      }
    }
  },
  43131: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Gs,
      f: () => as,
      j: () => ns,
      l: () => cs,
      n: () => Ns,
      q: () => Cs
    });
    var Ts = fs(174),
      ws = fs(20),
      Ds = fs(28),
      Ks = fs(4169),
      ls = fs(1380),
      Fs = fs(35641),
      vs = fs(295),
      Us = fs(101),
      Hs = fs(166);

    function as() {
      var ss;
      const Qs = (0, Ks.N)(),
        fs = function(ss, Qs) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, Ks.A)(ss.pixelScale, Qs),
            pixelated: (0, Ks.w)(ss.pixelSmoothing)
          }
        }(ws.d.get("clientEscMenuOptions"), Qs);
      return fs.sampleCount > 1 && (0, Fs.c)() && (fs.sampleCount = 1), fs.n = null !== (ss = (0, Fs.o)()) && void 0 !== ss ? ss : fs.n, Ts.j.includes((0, Us.getSoftwareRenderer)()) && (fs.sampleCount = 1, fs.n = Math.max(fs.n, (0, Ks.A)(Hs.s.pixelScale, Qs))), fs
    }
    let Bs = null,
      Os = null;
    const As = new Set;
    let Ms = null;

    function ys() {
      for (const ss of As) ss()
    }

    function es() {
      if (null === Bs) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), Os = ss, Bs = new Ks.b(ss, ys)
      }
      return Bs
    }

    function ns(ss) {
      const Qs = (0, Ks.m)(),
        [fs, Ts] = es().size(Qs);
      return (0, Ks.i)(fs, Ts, Qs, ss.n)
    }

    function Ns(ss) {
      var Qs, fs, Ts, ws;
      const Ds = (0, Ks.m)(),
        [Fs, vs] = es().size(Ds);
      if (Fs <= 0 || vs <= 0) return null;
      const Us = (0, Ks.i)(Fs, vs, Ds, as().n);
      return (0, Ks.f)(ss, Us), ss.style.left = `${null!==(Qs=null===(fs=Ms)||void 0===fs?void 0:fs.rect.left)&&void 0!==Qs?Qs:0}px`, ss.style.top = `${null!==(Ts=null===(ws=Ms)||void 0===ws?void 0:ws.rect.top)&&void 0!==Ts?Ts:0}px`, (0, ls.hb)(ss.style, Ms), Us
    }

    function cs(ss) {
      Ms = ss, es(), (0, ls.Y)(Os.style, ss, ""), ys()
    }

    function Gs(ss, Qs) {
      ss.style.imageRendering = (0, Ks.Q)(Qs.pixelated)
    }

    function Cs(ss, Qs) {
      const fs = (0, Ds.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          Gs(ss, as()), Qs()
        })),
        Ts = (0, Fs.D)(Qs),
        ws = (0, vs.n)(Qs);
      return es(), As.add(Qs), () => {
        fs(), Ts(), ws(), As.delete(Qs)
      }
    }
  },
  43205: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(43213),
      ws = fs(43198);
    const Ds = new class {
      constructor(ss) {
        this.pack = ss, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ss.onWanted((() => {
          this.release()
        }))
      }
      setGame(ss) {
        if (void 0 === ss && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Qs = this.inGame();
        if (this.game = ss, this.update(), this.inGame() !== Qs)
          for (const fs of this.gameListeners) fs()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Ts.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(ws.e)
  },
  43189: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      i: () => As,
      l: () => Fs,
      o: () => Ns,
      r: () => ns,
      u: () => cs
    });
    var Ts = fs(2457);
    const ws = 8388608,
      Ds = 1e3,
      Ks = 3e4;
    class ls extends Error {
      constructor(ss, Qs, fs) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${Qs} failed`, fs), this.stage = ss, this.source = Qs, this.name = "ShellImageError"
      }
    }
    async function Fs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.J,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Us(await vs(ss, Qs), "string" === typeof ss ? ss : null, fs)
    }
    async function vs(ss, Qs) {
      if ("string" !== typeof ss) return ss;
      try {
        return await Qs(ss)
      } catch (fs) {
        throw new ls("fetch", ss, {
          cause: fs
        })
      }
    }
    async function Us(ss, Qs, fs) {
      try {
        const Qs = new Blob([ss.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Qs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: fs
        })
      } catch (Ts) {
        throw new ls("decode", null !== Qs && void 0 !== Qs ? Qs : `${ss.byteLength} bytes`, {
          cause: Ts
        })
      }
    }
    let Hs = null;
    const as = new Map;
    let Bs = 1;
    const Os = new Map;

    function As(ss) {
      var Qs;
      if (Hs = ss, null !== ss) {
        null === (Qs = ss.MDs) || void 0 === Qs || Qs.call(ss, es);
        for (const [Qs, fs] of as) Ms(ss, Qs, fs);
        as.clear()
      }
    }

    function Ms(ss, Qs, fs) {
      Os.has(Qs) && void 0 !== ss.nDs ? ss.nDs(Qs, fs) : ss.yDs(Qs, fs)
    }

    function ys(ss, Qs) {
      Hs ? Ms(Hs, ss, Qs) : as.set(ss, Qs)
    }

    function es(ss) {
      const Qs = Os.get(ss);
      void 0 === Qs || Qs.decoding || (Qs.decoding = !0, Us(Qs.bytes, Qs.url, Qs.orientation).then((fs => {
        Qs.decoding = !1, Os.get(ss) === Qs ? (Qs.failures = 0, ys(ss, fs)) : fs.close()
      }), (fs => {
        Qs.decoding = !1, Qs.failures++, 1 === Qs.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, fs), setTimeout((() => {
          es(ss)
        }), Math.min(Ds * 2 ** (Qs.failures - 1), Ks))
      })))
    }

    function ns(ss) {
      const Qs = Bs++;
      return ys(Qs, ss), Qs
    }
    async function Ns(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.J,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        Ds = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Ks = "string" === typeof ss ? ss : null,
        ls = await vs(ss, Qs),
        Fs = await Us(ls, Ks, fs),
        {
          width: Hs,
          height: as
        } = Fs,
        As = Bs++;
      return Ds && Hs * as * 4 >= ws && Os.set(As, {
        bytes: ls.slice(),
        url: Ks,
        orientation: fs,
        decoding: !1,
        failures: 0
      }), ys(As, Fs), {
        id: As,
        width: Hs,
        height: as
      }
    }

    function cs(ss) {
      var Qs;
      Os.delete(ss);
      const fs = as.get(ss);
      if (fs) return fs.close(), void as.delete(ss);
      null === (Qs = Hs) || void 0 === Qs || Qs.NDs(ss)
    }
  },
  43083: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_models_bg.f3161a9e60ba068a425d.wasm"
  },
  43080: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_workers_bg.8b8ae953033c338945c1.wasm"
  },
  39989: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  39977: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  39991: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  39969: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  39980: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43078: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      h: () => Ts
    });
    const Ts = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new fs.U(fs(43080))
      }
    };
    const ws = {
      name: "bloxd_wasm_models",
      url: function() {
        return new fs.U(fs(43083))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);