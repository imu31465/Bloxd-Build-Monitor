export const id = 268;
export const ids = [268];
export const modules = {
  44370: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      i: () => Es
    });
    var ks = ts(2730),
      os = ts(717);

    function Es(ss, Cs) {
      return null !== ss.gameSource && (0, ks.p)(Cs, ss.gameSource)
    }

    function Ps(ss, Cs) {
      if (null === ss.gameSource || "" === ss.gameSource || null === Cs) return !0;
      const ts = (0, os.j)(Cs) ? (0, os.p)(Cs) : null;
      return null !== ts && Es(ss, ts)
    }
  },
  44345: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os
    });
    var ks = ts(698),
      os = ts(44351),
      Es = ts(39214);
    async function Ps(ss) {
      const Cs = await (0, os.f)({
        Helmet: ts(41045),
        Chestplate: ts(41049),
        Gauntlets: ts(41059),
        Leggings: ts(41052),
        Boots: ts(41056)
      } [ks.b[ss]]);
      try {
        return (0, Es.n)(Cs)
      } finally {
        Cs.close()
      }
    }
    const Os = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os.i;
        this.decode = ss, this.register = Cs, this.decoded = new Map
      }
      warm() {
        for (let ss = 0; ss < ks.b.length; ss++) this.part(ss).catch((Cs => {
          console.warn(`The grayscale armour ${ks.b[ss]} image didn't decode ahead of use`, Cs)
        }))
      }
      async load(ss, Cs) {
        const {
          width: ts,
          height: Es,
          pixels: Ps
        } = await this.part(ss), Os = new ImageData(function(ss, Cs) {
          const ts = new Uint8ClampedArray(ss.length);
          for (let ks = 0; ks < ss.length; ks += 4) ts[ks] = Math.round(ss[ks] * Cs[0] / 255), ts[ks + 1] = Math.round(ss[ks + 1] * Cs[1] / 255), ts[ks + 2] = Math.round(ss[ks + 2] * Cs[2] / 255), ts[ks + 3] = ss[ks + 3];
          return ts
        }(Ps, function(ss) {
          return [ss >>> 16 & 255, ss >>> 8 & 255, 255 & ss]
        }(Cs)), ts, Es);
        let zs;
        try {
          zs = await createImageBitmap(Os, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (hs) {
          throw new os.b("decode", `grayscale armour ${ks.b[ss]}`, {
            cause: hs
          })
        }
        return {
          id: this.register(zs),
          width: ts,
          height: Es
        }
      }
      part(ss) {
        const Cs = this.decoded.get(ss);
        if (void 0 !== Cs) return Cs;
        const ts = this.decode(ss).catch((Cs => {
          throw this.decoded.delete(ss), Cs instanceof os.b ? Cs : new os.b("decode", `grayscale armour ${ks.b[ss]}`, {
            cause: Cs
          })
        }));
        return this.decoded.set(ss, ts), ts
      }
    }
  },
  44337: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      d: () => Ts,
      g: () => ps,
      j: () => xs,
      n: () => Hs
    });
    var ks = ts(39203),
      os = ts(44345),
      Es = ts(44351);
    const Ps = 396,
      Os = 1,
      zs = 2,
      hs = 3,
      ps = {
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
      xs = {
        File: 0,
        Item: 1
      },
      Ds = 0,
      qs = 1,
      fs = 2;

    function Hs(ss) {
      const Cs = (0, ks.l)();
      Cs.catch((() => {}));
      let os = null;
      return {
        glbUrl: ss,
        lifeformAtlasUrl: async ss => (await Cs).lifeformAtlasUrl(ss),
        armourAtlasUrl: async () => (await ts.e(259).then((() => ts(36749)))).armourAtlasUrl,
        capeUrl: async ss => (await Cs).capeUrl(ss),
        attachmentImageUrl: async ss => (await Cs).attachmentImageUrl(ss),
        blockImageUrl: async ss => (await Cs).blockImageUrl(ss),
        groupAtlasUrl: async ss => (await Cs).groupAtlasUrl(ss),
        particleTextureUrl: async ss => (await Cs).particleTextureUrl(ss),
        particleItemUrl: async ss => (os ??= ts.e(49).then((() => ts(57523))).catch((ss => {
          throw os = null, ss
        })), (await os).particleItemUrl(ss))
      }
    }
    class Ts {
      constructor(ss, Cs) {
        var ts, Ps, Os, zs;
        let hs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ss, this.onFailure = Cs, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Nf = !1, this.load = null !== (ts = hs.load) && void 0 !== ts ? ts : (ss, Cs, ts) => (0, Es.h)(this, ss, hs.fetchImage, Cs, ts), this.release = null !== (Ps = hs.release) && void 0 !== Ps ? Ps : ss => {
          (0, Es.l)(this, ss)
        }, this.fetchFile = null !== (Os = hs.fetchFile) && void 0 !== Os ? Os : ss => (0, ks.j)(ss), this.greyscaleArmour = null !== (zs = hs.greyscaleArmour) && void 0 !== zs ? zs : os.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ss, Cs) {
        this.glbWrittenImages.set(ss, ns(Cs))
      }
      glbTaken(ss, Cs) {
        const ts = this.glbWrittenImages.get(ss);
        this.glbWrittenImages.delete(ss), Cs && this.setGlbImages(ss, void 0 !== ts && ts.length > 0 ? ts : void 0)
      }
      setGlbImages(ss, Cs) {
        var ts;
        this.glbTakenCount.set(ss, (null !== (ts = this.glbTakenCount.get(ss)) && void 0 !== ts ? ts : 0) + 1), void 0 === Cs ? this.glbImages.delete(ss) : this.glbImages.set(ss, Cs);
        const ks = [];
        for (const {
            key: os
          }
          of this.loading.values()) os.kind === ps.Glb && os.word === ss && ks.push(os);
        for (let os = this.ready.length - 1; os >= 0; os--) {
          const {
            key: Cs,
            id: ts
          } = this.ready[os];
          Cs.kind === ps.Glb && Cs.word === ss && (this.ready.splice(os, 1), null !== ts && (this.answered.delete(ts), this.release(ts)), ks.push(Cs))
        }
        this.loadAgain(ks)
      }
      onEvent(ss) {
        if (this.Nf) return;
        const Cs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (let ts = 0; ts + 8 <= ss.byteLength; ts += 8) {
          const ss = Cs.getUint8(ts),
            ks = Cs.getUint32(ts + 4, !0);
          if (ss === hs) {
            this.answered.delete(ks), this.release(ks);
            continue
          }
          const os = {
            kind: Cs.getUint8(ts + 1),
            index: Cs.getUint8(ts + 2),
            word: ks
          };
          ss === Os ? this.want(os) : ss === zs && this.loading.delete(Ms(os))
        }
      }
      reload(ss, Cs) {
        const ts = ts => ss.includes(ts.kind) && (void 0 === Cs || Cs(ts)),
          ks = new Map;
        for (const os of this.answered.values()) ts(os) && ks.set(Ms(os), os);
        for (const [os, {
            key: Es
          }] of this.loading) ts(Es) && ks.set(os, Es);
        this.loadAgain(ks.values())
      }
      loadAgain(ss) {
        for (const Cs of ss) this.loading.delete(Ms(Cs)), this.want(Cs)
      }
      drain(ss) {
        if (null !== ss)
          for (; this.ready.length > 0;) {
            if (!ss(Ps, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Nf = !0, this.loading.clear(), this.ready.length = 0;
        for (const ss of this.answered.keys()) this.release(ss);
        this.answered.clear()
      }
      want(ss) {
        const Cs = Ms(ss);
        if (this.loading.has(Cs)) return;
        const ts = {
          key: ss
        };
        this.loading.set(Cs, ts), this.loadKey(ss).then((ks => {
          this.Nf || this.loading.get(Cs) !== ts ? this.release(ks.id) : (this.loading.delete(Cs), this.answered.set(ks.id, ss), this.ready.push({
            record: Xs(ss, Ds, ks),
            key: ss,
            id: ks.id
          }))
        }), (ks => {
          if (this.Nf || this.loading.get(Cs) !== ts) return;
          this.loading.delete(Cs), this.onFailure({
            key: ss,
            error: ks
          });
          const os = ks instanceof Es.b && "decode" === ks.stage ? qs : fs;
          this.ready.push({
            record: Xs(ss, os, null),
            key: ss,
            id: null
          })
        }))
      }
      async loadKey(ss) {
        switch (ss.kind) {
          case ps.Glb:
            return this.load(await this.glbImage(ss), "none");
          case ps.LifeformAtlas:
            return this.load(ws(await this.sources.lifeformAtlasUrl(ss.word), ss), "none", !0);
          case ps.ArmourAtlas:
            return this.load(ws(await this.sources.armourAtlasUrl(), ss), "none");
          case ps.Cape:
            return this.load(ws(await this.sources.capeUrl(ss.word), ss), "none");
          case ps.AttachmentImage:
            return this.load(ws(await this.sources.attachmentImageUrl(ss.word), ss), "none");
          case ps.GroupAtlas:
            return this.load(ws(await this.sources.groupAtlasUrl(ss.word), ss), "none");
          case ps.BlockImage:
            return this.load(ws(await this.sources.blockImageUrl(ss.word), ss), "none");
          case ps.Particle: {
            const Cs = await (ss.index === xs.Item ? this.sources.particleItemUrl(ss.word) : this.sources.particleTextureUrl(ss.word));
            return this.load(ws(Cs, ss), "flipY")
          }
          case ps.GreyscaleArmour:
            return this.greyscaleArmour.load(ss.index, ss.word);
          default:
            throw new Es.b("fetch", `image kind ${ss.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ss) {
        var Cs;
        let ts = this.glbImages.get(ss.word);
        if (void 0 === ts) {
          const Cs = this.glbTakenCount.get(ss.word),
            ks = ws(await this.sources.glbUrl(ss.word), ss);
          try {
            ts = ns(await this.fetchFile(ks))
          } catch (os) {
            throw new Es.b("fetch", ks, {
              cause: os
            })
          }
          this.glbTakenCount.get(ss.word) === Cs && this.glbImages.set(ss.word, ts)
        }
        const ks = null === (Cs = ts) || void 0 === Cs ? void 0 : Cs[ss.index];
        if (!ks) throw new Es.b("decode", `image ${ss.index} of file ${2147483647&ss.word}`, {
          cause: null
        });
        return ks
      }
    }

    function Ms(ss) {
      let {
        kind: Cs,
        index: ts,
        word: ks
      } = ss;
      return `${Cs}:${ts}:${ks}`
    }

    function ws(ss, Cs) {
      if (null === ss) throw new Es.b("fetch", `no URL for image ${Ms(Cs)}`, {
        cause: null
      });
      return ss
    }

    function Xs(ss, Cs, ts) {
      var ks, os, Es;
      const Ps = new Uint8Array(16),
        Os = new DataView(Ps.buffer);
      return Os.setUint8(0, ss.kind), Os.setUint8(1, ss.index), Os.setUint8(2, Cs), Os.setUint32(4, ss.word, !0), Os.setUint32(8, null !== (ks = null === ts || void 0 === ts ? void 0 : ts.id) && void 0 !== ks ? ks : 0, !0), Os.setUint16(12, Math.min(null !== (os = null === ts || void 0 === ts ? void 0 : ts.width) && void 0 !== os ? os : 0, 65535), !0), Os.setUint16(14, Math.min(null !== (Es = null === ts || void 0 === ts ? void 0 : ts.height) && void 0 !== Es ? Es : 0, 65535), !0), Ps
    }
    const As = 1179937895,
      Ss = 1313821514,
      us = 5130562;

    function ns(ss) {
      var Cs;
      const ts = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      if (ss.byteLength < 20 || ts.getUint32(0, !0) !== As || ts.getUint32(16, !0) !== Ss) return [];
      let ks, os = 20 + ts.getUint32(12, !0);
      try {
        ks = JSON.parse((new TextDecoder).decode(ss.subarray(20, os)))
      } catch {
        return []
      }
      for (; os + 8 <= ss.byteLength && ts.getUint32(os + 4, !0) !== us;) os += 8 + ts.getUint32(os, !0);
      const Es = null !== (Cs = ks.images) && void 0 !== Cs ? Cs : [];
      if (0 === Es.length || os + 8 > ss.byteLength) return Es.map((() => null));
      const Ps = ss.subarray(os + 8, Math.min(ss.byteLength, os + 8 + ts.getUint32(os, !0)));
      return Es.map((ss => {
        var Cs, ts, os;
        const Es = void 0 === ss.bufferView || null === (Cs = ks.bufferViews) || void 0 === Cs ? void 0 : Cs[ss.bufferView];
        if (!Es || 0 !== (null !== (ts = Es.buffer) && void 0 !== ts ? ts : 0) || void 0 === Es.byteLength) return null;
        const Os = null !== (os = Es.byteOffset) && void 0 !== os ? os : 0,
          zs = Os + Es.byteLength;
        return zs <= Ps.byteLength ? Ps.slice(Os, zs) : null
      }))
    }
  },
  44360: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      f: () => Es,
      i: () => xs,
      l: () => Ps
    });
    var ks = ts(44337),
      os = ts(39203);
    const Es = new class {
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
        const Cs = void 0 !== this.session && void 0 === ss;
        if (this.change((() => {
            this.session = ss
          })), Cs)
          for (const ts of [...this.pageListeners]) ts()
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
        const Cs = this.current;
        if (ss(), this.current !== Cs)
          for (const ts of this.listeners) ts()
      }
    };

    function Ps(ss, Cs) {
      return {
        ...ss,
        armourAtlasUrl: () => {
          var ts, ks;
          return null !== (ts = null === (ks = Cs()) || void 0 === ks ? void 0 : ks.armourAtlasUrl()) && void 0 !== ts ? ts : ss.armourAtlasUrl()
        },
        lifeformAtlasUrl: ts => zs(Cs(), (ss => ss.LIFEFORM_ATLAS_PATHS[ts]), (() => ss.lifeformAtlasUrl(ts))),
        groupAtlasUrl: ts => zs(Cs(), (ss => ss.GROUP_ATLAS_PATHS[ts]), (() => ss.groupAtlasUrl(ts))),
        particleItemUrl: ks => hs(Cs(), (async () => {
          const ss = await ts.e(49).then((() => ts(57523))).catch((() => null));
          return (null === ss || void 0 === ss ? void 0 : ss.particleItemSprite(ks)) || null
        }), (() => ss.particleItemUrl(ks))),
        blockImageUrl: ts => hs(Cs(), (async () => {
          var ss, Cs;
          return null !== (ss = null === (Cs = await Os()) || void 0 === Cs ? void 0 : Cs.blockImageName(ts)) && void 0 !== ss ? ss : null
        }), (() => ss.blockImageUrl(ts)))
      }
    }

    function Os() {
      return (0, os.l)().catch((() => null))
    }

    function zs(ss, Cs, ts) {
      return hs(ss, (async () => {
        var ss;
        const ts = await Os(),
          ks = null === ts ? null : Cs(ts),
          os = null !== (ss = null === ks || void 0 === ks ? void 0 : ks.slice(ks.lastIndexOf("/") + 1)) && void 0 !== ss ? ss : null;
        return "Player_Atlas" === os ? null : os
      }), ts)
    }
    async function hs(ss, Cs, ts) {
      if (null !== ss) {
        const ts = await Cs(),
          ks = null === ts ? null : ss.textureUrl(ts);
        if (null !== ks) return ks
      }
      return ts()
    }
    const ps = 0;

    function xs(ss) {
      const Cs = [ks.g.ArmourAtlas, ks.g.LifeformAtlas, ks.g.GroupAtlas, ks.g.BlockImage, ks.g.Particle];
      ss.reload(Cs, (ss => {
        switch (ss.kind) {
          case ks.g.Particle:
            return ss.index === ks.j.Item;
          case ks.g.LifeformAtlas:
            return ss.word !== ps;
          default:
            return !0
        }
      }))
    }
  },
  44275: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      d: () => Os,
      g: () => os,
      k: () => Es
    });
    const ks = 1e3;

    function os() {
      zs((() => {
        window.location.reload()
      }))
    }

    function Es() {
      return new Promise((() => {}))
    }

    function Ps(ss) {
      zs((() => {
        window.location.replace(ss(window.location.href))
      }))
    }

    function Os(ss) {
      Promise.resolve().then((() => ts(100))).then((Cs => {
        let {
          currentUrl: ts
        } = Cs;
        Ps((() => ts.mergeSearchParamsInto(ss)))
      }), (() => {
        Ps((() => ss))
      }))
    }

    function zs(ss) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => ts(2083))).then((Cs => {
        let {
          prepareForUnloadWithoutConfirmation: ts
        } = Cs;
        try {
          ts()
        } catch (ks) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", ks), window.onbeforeunload = null
        }
        ss()
      }), (() => {
        window.onbeforeunload = null, ss()
      })) : ss()
    }
  },
  44255: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      e: () => hs
    });
    var ks = ts(38844),
      os = ts(44235),
      Es = ts(5801),
      Ps = ts(943),
      Os = ts(39072);
    async function zs(ss, Cs) {
      return await Promise.all([(0, Es.l)(void 0, !0), (0, Ps.l)()]), (0, ks.p)(ss, os.e, {
        ...Cs,
        memoryMaximumBytes: (0, Os.o)()
      })
    }
    async function hs() {
      return await (0, Es.l)(void 0, !0), (0, ks.s)((0, Os.o)())
    }
  },
  38883: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ps,
      h: () => qs,
      l: () => xs,
      n: () => Ms,
      r: () => fs,
      t: () => Hs,
      x: () => Ds
    });
    const ks = 30,
      os = 4;
    let Es = 0,
      Ps = !1,
      Os = !1,
      zs = Number.NEGATIVE_INFINITY,
      hs = [];

    function ps() {
      0 === Es && (Ps = !1, Os = !1), Es++;
      let ss = !1;
      return () => {
        ss || (ss = !0, Es--)
      }
    }

    function xs(ss) {
      ss && (Os = !0)
    }

    function Ds() {
      return Os
    }

    function qs(ss) {
      Ps = ss
    }

    function fs() {
      return Es > 0
    }

    function Hs(ss) {
      return !(Es > 0 && (Ps || ss - zs < 1e3 / ks - os)) && (zs = ss, !0)
    }

    function Ts(ss) {
      return hs.push(ss), () => {
        hs = hs.filter((Cs => Cs !== ss))
      }
    }

    function Ms() {
      if (0 === hs.length) return;
      const ss = hs;
      hs = [];
      for (const ts of ss) try {
        ts()
      } catch (Cs) {
        console.warn("[bloxd-previews] an after-draw callback threw", Cs)
      }
    }
  },
  44285: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => us,
      f: () => Ds,
      h: () => Xs,
      l: () => Ss,
      n: () => As,
      q: () => ns
    });
    var ks = ts(807),
      os = ts(12),
      Es = ts(14),
      Ps = ts(4671),
      Os = ts(1540),
      zs = ts(36414),
      hs = ts(912),
      ps = ts(91),
      xs = ts(800);

    function Ds() {
      var ss;
      const Cs = (0, Ps.G)(),
        ts = function(ss, Cs) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, Ps.w)(ss.pixelScale, Cs),
            pixelated: (0, Ps.s)(ss.pixelSmoothing)
          }
        }(os.c.get("clientEscMenuOptions"), Cs);
      return ts.sampleCount > 1 && (0, zs.b)() && (ts.sampleCount = 1), ts.n = null !== (ss = (0, zs.l)()) && void 0 !== ss ? ss : ts.n, ks.i.includes((0, ps.getSoftwareRenderer)()) && (ts.sampleCount = 1, ts.n = Math.max(ts.n, (0, Ps.w)(xs.j.pixelScale, Cs))), ts
    }
    let qs = null,
      fs = null;
    const Hs = new Set;
    let Ts = null;

    function Ms() {
      for (const ss of Hs) ss()
    }

    function ws() {
      if (null === qs) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), fs = ss, qs = new Ps.c(ss, Ms)
      }
      return qs
    }

    function Xs(ss) {
      const Cs = (0, Ps.k)(),
        [ts, ks] = ws().size(Cs);
      return (0, Ps.g)(ts, ks, Cs, ss.n)
    }

    function As(ss) {
      var Cs, ts, ks, os;
      const Es = (0, Ps.k)(),
        [zs, hs] = ws().size(Es);
      if (zs <= 0 || hs <= 0) return null;
      const ps = (0, Ps.g)(zs, hs, Es, Ds().n);
      return (0, Ps.d)(ss, ps), ss.style.left = `${null!==(Cs=null===(ts=Ts)||void 0===ts?void 0:ts.rect.left)&&void 0!==Cs?Cs:0}px`, ss.style.top = `${null!==(ks=null===(os=Ts)||void 0===os?void 0:os.rect.top)&&void 0!==ks?ks:0}px`, (0, Os.eb)(ss.style, Ts), ps
    }

    function Ss(ss) {
      Ts = ss, ws(), (0, Os.Z)(fs.style, ss, ""), Ms()
    }

    function us(ss, Cs) {
      ss.style.imageRendering = (0, Ps.H)(Cs.pixelated)
    }

    function ns(ss, Cs) {
      const ts = (0, Es.l)("appManagerUpdated|clientEscMenuOptions", (() => {
          us(ss, Ds()), Cs()
        })),
        ks = (0, zs.y)(Cs),
        os = (0, hs.n)(Cs);
      return ws(), Hs.add(Cs), () => {
        ts(), ks(), os(), Hs.delete(Cs)
      }
    }
  },
  44363: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es
    });
    var ks = ts(44370),
      os = ts(44360);
    const Es = new class {
      constructor(ss) {
        this.pack = ss, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ss.onWanted((() => {
          this.release()
        }))
      }
      setGame(ss) {
        if (void 0 === ss && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Cs = this.inGame();
        if (this.game = ss, this.update(), this.inGame() !== Cs)
          for (const ts of this.gameListeners) ts()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, ks.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(os.f)
  },
  44351: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      d: () => ws,
      f: () => zs,
      h: () => ns,
      i: () => us,
      l: () => ls,
      m: () => Vs
    });
    var ks = ts(2829);
    const os = 8388608,
      Es = 1e3,
      Ps = 3e4;
    class Os extends Error {
      constructor(ss, Cs, ts) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${Cs} failed`, ts), this.stage = ss, this.source = Cs, this.name = "ShellImageError"
      }
    }
    async function zs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.J,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return ps(await hs(ss, Cs), "string" === typeof ss ? ss : null, ts)
    }
    async function hs(ss, Cs) {
      if ("string" !== typeof ss) return ss;
      try {
        return await Cs(ss)
      } catch (ts) {
        throw new Os("fetch", ss, {
          cause: ts
        })
      }
    }
    async function ps(ss, Cs, ts) {
      try {
        const Cs = new Blob([ss.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Cs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: ts
        })
      } catch (ks) {
        throw new Os("decode", null !== Cs && void 0 !== Cs ? Cs : `${ss.byteLength} bytes`, {
          cause: ks
        })
      }
    }
    let xs = null;
    const Ds = new Map;
    let qs = 1;
    const fs = new Map,
      Hs = new Map,
      Ts = new Map;
    let Ms = null;

    function ws(ss) {
      var Cs;
      if (xs = ss, null !== ss) {
        null === (Cs = ss.fOs) || void 0 === Cs || Cs.call(ss, Ss);
        for (const [Cs, ts] of Ds) Xs(ss, Cs, ts);
        Ds.clear()
      }
    }

    function Xs(ss, Cs, ts) {
      fs.has(Cs) && void 0 !== ss.MOs ? ss.MOs(Cs, ts) : ss.HOs(Cs, ts)
    }

    function As(ss, Cs) {
      xs ? Xs(xs, ss, Cs) : Ds.set(ss, Cs)
    }

    function Ss(ss) {
      const Cs = fs.get(ss);
      void 0 === Cs || Cs.decoding || (Cs.decoding = !0, ps(Cs.bytes, Cs.url, Cs.orientation).then((ts => {
        Cs.decoding = !1, fs.get(ss) === Cs ? (Cs.failures = 0, As(ss, ts)) : ts.close()
      }), (ts => {
        Cs.decoding = !1, Cs.failures++, 1 === Cs.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, ts), setTimeout((() => {
          Ss(ss)
        }), Math.min(Es * 2 ** (Cs.failures - 1), Ps))
      })))
    }

    function us(ss) {
      const Cs = qs++;
      return As(Cs, ss), Cs
    }
    async function ns(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ks.J,
        os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Es && "string" === typeof Cs && function() {
          if (null === Ms) {
            let Cs = null;
            try {
              var ss;
              Cs = null !== (ss = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== ss ? ss : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Ms = "on" === Cs
          }
          return Ms
        }()) {
        const ks = function(ss, Cs, ts, ks) {
          const os = `${ts} ${ss}`,
            Es = Hs.get(os);
          if (void 0 === Es) {
            const Es = {
              key: os,
              holders: new Set([ks]),
              loaded: vs(ss, Cs, ts, !0)
            };
            return Hs.set(os, Es), Es.loaded.then((ss => {
              Ts.set(ss.id, Es)
            }), (() => {
              Hs.get(os) === Es && Hs.delete(os)
            })), Es.loaded
          }
          if (Es.holders.has(ks)) return null;
          return Es.holders.add(ks), Es.loaded.catch((() => vs(ss, Cs, ts, !0)))
        }(Cs, ts, os, ss);
        if (null !== ks) return ks
      }
      return vs(Cs, ts, os, Es)
    }
    async function vs(ss, Cs, ts, ks) {
      const Es = "string" === typeof ss ? ss : null,
        Ps = await hs(ss, Cs),
        Os = await ps(Ps, Es, ts),
        {
          width: zs,
          height: xs
        } = Os,
        Ds = qs++;
      return ks && zs * xs * 4 >= os && fs.set(Ds, {
        bytes: Ps.slice(),
        url: Es,
        orientation: ts,
        decoding: !1,
        failures: 0
      }), As(Ds, Os), {
        id: Ds,
        width: zs,
        height: xs
      }
    }

    function ls(ss, Cs) {
      const ts = Ts.get(Cs);
      void 0 !== ts && (!ts.holders.delete(ss) || ts.holders.size > 0) || Gs(Cs)
    }

    function Vs(ss) {
      const Cs = Ts.get(ss);
      void 0 !== Cs && Cs.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : Gs(ss)
    }

    function Gs(ss) {
      var Cs;
      const ts = Ts.get(ss);
      void 0 !== ts && (Ts.delete(ss), Hs.get(ts.key) === ts && Hs.delete(ts.key)), fs.delete(ss);
      const ks = Ds.get(ss);
      if (ks) return ks.close(), void Ds.delete(ss);
      null === (Cs = xs) || void 0 === Cs || Cs.XOs(ss)
    }
  },
  44250: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_models_bg.05cb71cbf445cd5db951.wasm"
  },
  44244: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_workers_bg.71edfb0d414dfba1cba6.wasm"
  },
  41056: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41049: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41059: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  41045: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41052: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44235: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => ks
    });
    const ks = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new ts.U(ts(44244))
      }
    };
    const os = {
      name: "bloxd_wasm_models",
      url: function() {
        return new ts.U(ts(44250))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);