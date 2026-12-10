export const id = 313;
export const ids = [313];
export const modules = {
  45269: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      f: () => cs
    });
    var us = Gs(2667),
      ns = Gs(716);

    function cs(ss, ws) {
      return null !== ss.gameSource && (0, us.o)(ws, ss.gameSource)
    }

    function Es(ss, ws) {
      if (null === ss.gameSource || "" === ss.gameSource || null === ws) return !0;
      const Gs = (0, ns.l)(ws) ? (0, ns.o)(ws) : null;
      return null !== Gs && cs(ss, Gs)
    }
  },
  45244: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks
    });
    var us = Gs(683),
      ns = Gs(45249),
      cs = Gs(40031);
    async function Es(ss) {
      const ws = await (0, ns.k)({
        Helmet: Gs(41957),
        Chestplate: Gs(41960),
        Gauntlets: Gs(41972),
        Leggings: Gs(41968),
        Boots: Gs(41970)
      } [us.b[ss]]);
      try {
        return (0, cs.q)(ws)
      } finally {
        ws.close()
      }
    }
    const Ks = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns.r;
        this.decode = ss, this.register = ws, this.decoded = new Map
      }
      warm() {
        for (let ss = 0; ss < us.b.length; ss++) this.part(ss).catch((ws => {
          console.warn(`The grayscale armour ${us.b[ss]} image didn't decode ahead of use`, ws)
        }))
      }
      async load(ss, ws) {
        const {
          width: Gs,
          height: cs,
          pixels: Es
        } = await this.part(ss), Ks = new ImageData(function(ss, ws) {
          const Gs = new Uint8ClampedArray(ss.length);
          for (let us = 0; us < ss.length; us += 4) Gs[us] = Math.round(ss[us] * ws[0] / 255), Gs[us + 1] = Math.round(ss[us + 1] * ws[1] / 255), Gs[us + 2] = Math.round(ss[us + 2] * ws[2] / 255), Gs[us + 3] = ss[us + 3];
          return Gs
        }(Es, function(ss) {
          return [ss >>> 16 & 255, ss >>> 8 & 255, 255 & ss]
        }(ws)), Gs, cs);
        let bs;
        try {
          bs = await createImageBitmap(Ks, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (os) {
          throw new ns.d("decode", `grayscale armour ${us.b[ss]}`, {
            cause: os
          })
        }
        return {
          id: this.register(bs),
          width: Gs,
          height: cs
        }
      }
      part(ss) {
        const ws = this.decoded.get(ss);
        if (void 0 !== ws) return ws;
        const Gs = this.decode(ss).catch((ws => {
          throw this.decoded.delete(ss), ws instanceof ns.d ? ws : new ns.d("decode", `grayscale armour ${us.b[ss]}`, {
            cause: ws
          })
        }));
        return this.decoded.set(ss, Gs), Gs
      }
    }
  },
  45241: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => Qs,
      f: () => Zs,
      j: () => Us,
      l: () => ks
    });
    var us = Gs(40019),
      ns = Gs(45244),
      cs = Gs(45249);
    const Es = 396,
      Ks = 1,
      bs = 2,
      os = 3,
      Zs = {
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
      Us = {
        File: 0,
        Item: 1
      },
      Ps = 0,
      xs = 1,
      qs = 2;

    function ks(ss) {
      const ws = (0, us.h)();
      ws.catch((() => {}));
      let ns = null;
      return {
        glbUrl: ss,
        lifeformAtlasUrl: async ss => (await ws).lifeformAtlasUrl(ss),
        armourAtlasUrl: async () => (await Gs.e(268).then((() => Gs(37562)))).armourAtlasUrl,
        capeUrl: async ss => (await ws).capeUrl(ss),
        attachmentImageUrl: async ss => (await ws).attachmentImageUrl(ss),
        blockImageUrl: async ss => (await ws).blockImageUrl(ss),
        groupAtlasUrl: async ss => (await ws).groupAtlasUrl(ss),
        particleTextureUrl: async ss => (await ws).particleTextureUrl(ss),
        particleItemUrl: async ss => (ns ??= Gs.e(49).then((() => Gs(58519))).catch((ss => {
          throw ns = null, ss
        })), (await ns).particleItemUrl(ss))
      }
    }
    class Qs {
      constructor(ss, ws) {
        var Gs, Es, Ks, bs;
        let os = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ss, this.onFailure = ws, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.SP = !1, this.load = null !== (Gs = os.load) && void 0 !== Gs ? Gs : (ss, ws, Gs) => (0, cs.o)(this, ss, os.fetchImage, ws, Gs), this.release = null !== (Es = os.release) && void 0 !== Es ? Es : ss => {
          (0, cs.t)(this, ss)
        }, this.fetchFile = null !== (Ks = os.fetchFile) && void 0 !== Ks ? Ks : ss => (0, us.f)(ss), this.greyscaleArmour = null !== (bs = os.greyscaleArmour) && void 0 !== bs ? bs : ns.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ss, ws) {
        this.glbWrittenImages.set(ss, Ds(ws))
      }
      glbTaken(ss, ws) {
        const Gs = this.glbWrittenImages.get(ss);
        this.glbWrittenImages.delete(ss), ws && this.setGlbImages(ss, void 0 !== Gs && Gs.length > 0 ? Gs : void 0)
      }
      setGlbImages(ss, ws) {
        var Gs;
        this.glbTakenCount.set(ss, (null !== (Gs = this.glbTakenCount.get(ss)) && void 0 !== Gs ? Gs : 0) + 1), void 0 === ws ? this.glbImages.delete(ss) : this.glbImages.set(ss, ws);
        const us = [];
        for (const {
            key: ns
          }
          of this.loading.values()) ns.kind === Zs.Glb && ns.word === ss && us.push(ns);
        for (let ns = this.ready.length - 1; ns >= 0; ns--) {
          const {
            key: ws,
            id: Gs
          } = this.ready[ns];
          ws.kind === Zs.Glb && ws.word === ss && (this.ready.splice(ns, 1), null !== Gs && (this.answered.delete(Gs), this.release(Gs)), us.push(ws))
        }
        this.loadAgain(us)
      }
      onEvent(ss) {
        if (this.SP) return;
        const ws = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
        for (let Gs = 0; Gs + 8 <= ss.byteLength; Gs += 8) {
          const ss = ws.getUint8(Gs),
            us = ws.getUint32(Gs + 4, !0);
          if (ss === os) {
            this.answered.delete(us), this.release(us);
            continue
          }
          const ns = {
            kind: ws.getUint8(Gs + 1),
            index: ws.getUint8(Gs + 2),
            word: us
          };
          ss === Ks ? this.want(ns) : ss === bs && this.loading.delete(Ms(ns))
        }
      }
      reload(ss, ws) {
        const Gs = Gs => ss.includes(Gs.kind) && (void 0 === ws || ws(Gs)),
          us = new Map;
        for (const ns of this.answered.values()) Gs(ns) && us.set(Ms(ns), ns);
        for (const [ns, {
            key: cs
          }] of this.loading) Gs(cs) && us.set(ns, cs);
        this.loadAgain(us.values())
      }
      loadAgain(ss) {
        for (const ws of ss) this.loading.delete(Ms(ws)), this.want(ws)
      }
      drain(ss) {
        if (null !== ss)
          for (; this.ready.length > 0;) {
            if (!ss(Es, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.SP = !0, this.loading.clear(), this.ready.length = 0;
        for (const ss of this.answered.keys()) this.release(ss);
        this.answered.clear()
      }
      want(ss) {
        const ws = Ms(ss);
        if (this.loading.has(ws)) return;
        const Gs = {
          key: ss
        };
        this.loading.set(ws, Gs), this.loadKey(ss).then((us => {
          this.SP || this.loading.get(ws) !== Gs ? this.release(us.id) : (this.loading.delete(ws), this.answered.set(us.id, ss), this.ready.push({
            record: Cs(ss, Ps, us),
            key: ss,
            id: us.id
          }))
        }), (us => {
          if (this.SP || this.loading.get(ws) !== Gs) return;
          this.loading.delete(ws), this.onFailure({
            key: ss,
            error: us
          });
          const ns = us instanceof cs.d && "decode" === us.stage ? xs : qs;
          this.ready.push({
            record: Cs(ss, ns, null),
            key: ss,
            id: null
          })
        }))
      }
      async loadKey(ss) {
        switch (ss.kind) {
          case Zs.Glb:
            return this.load(await this.glbImage(ss), "none");
          case Zs.LifeformAtlas:
            return this.load(ls(await this.sources.lifeformAtlasUrl(ss.word), ss), "none", !0);
          case Zs.ArmourAtlas:
            return this.load(ls(await this.sources.armourAtlasUrl(), ss), "none");
          case Zs.Cape:
            return this.load(ls(await this.sources.capeUrl(ss.word), ss), "none");
          case Zs.AttachmentImage:
            return this.load(ls(await this.sources.attachmentImageUrl(ss.word), ss), "none");
          case Zs.GroupAtlas:
            return this.load(ls(await this.sources.groupAtlasUrl(ss.word), ss), "none");
          case Zs.BlockImage:
            return this.load(ls(await this.sources.blockImageUrl(ss.word), ss), "none");
          case Zs.Particle: {
            const ws = await (ss.index === Us.Item ? this.sources.particleItemUrl(ss.word) : this.sources.particleTextureUrl(ss.word));
            return this.load(ls(ws, ss), "flipY")
          }
          case Zs.GreyscaleArmour:
            return this.greyscaleArmour.load(ss.index, ss.word);
          default:
            throw new cs.d("fetch", `image kind ${ss.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ss) {
        var ws;
        let Gs = this.glbImages.get(ss.word);
        if (void 0 === Gs) {
          const ws = this.glbTakenCount.get(ss.word),
            us = ls(await this.sources.glbUrl(ss.word), ss);
          try {
            Gs = Ds(await this.fetchFile(us))
          } catch (ns) {
            throw new cs.d("fetch", us, {
              cause: ns
            })
          }
          this.glbTakenCount.get(ss.word) === ws && this.glbImages.set(ss.word, Gs)
        }
        const us = null === (ws = Gs) || void 0 === ws ? void 0 : ws[ss.index];
        if (!us) throw new cs.d("decode", `image ${ss.index} of file ${2147483647&ss.word}`, {
          cause: null
        });
        return us
      }
    }

    function Ms(ss) {
      let {
        kind: ws,
        index: Gs,
        word: us
      } = ss;
      return `${ws}:${Gs}:${us}`
    }

    function ls(ss, ws) {
      if (null === ss) throw new cs.d("fetch", `no URL for image ${Ms(ws)}`, {
        cause: null
      });
      return ss
    }

    function Cs(ss, ws, Gs) {
      var us, ns, cs;
      const Es = new Uint8Array(16),
        Ks = new DataView(Es.buffer);
      return Ks.setUint8(0, ss.kind), Ks.setUint8(1, ss.index), Ks.setUint8(2, ws), Ks.setUint32(4, ss.word, !0), Ks.setUint32(8, null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.id) && void 0 !== us ? us : 0, !0), Ks.setUint16(12, Math.min(null !== (ns = null === Gs || void 0 === Gs ? void 0 : Gs.width) && void 0 !== ns ? ns : 0, 65535), !0), Ks.setUint16(14, Math.min(null !== (cs = null === Gs || void 0 === Gs ? void 0 : Gs.height) && void 0 !== cs ? cs : 0, 65535), !0), Es
    }
    const ms = 1179937895,
      gs = 1313821514,
      rs = 5130562;

    function Ds(ss) {
      var ws;
      const Gs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      if (ss.byteLength < 20 || Gs.getUint32(0, !0) !== ms || Gs.getUint32(16, !0) !== gs) return [];
      let us, ns = 20 + Gs.getUint32(12, !0);
      try {
        us = JSON.parse((new TextDecoder).decode(ss.subarray(20, ns)))
      } catch {
        return []
      }
      for (; ns + 8 <= ss.byteLength && Gs.getUint32(ns + 4, !0) !== rs;) ns += 8 + Gs.getUint32(ns, !0);
      const cs = null !== (ws = us.images) && void 0 !== ws ? ws : [];
      if (0 === cs.length || ns + 8 > ss.byteLength) return cs.map((() => null));
      const Es = ss.subarray(ns + 8, Math.min(ss.byteLength, ns + 8 + Gs.getUint32(ns, !0)));
      return cs.map((ss => {
        var ws, Gs, ns;
        const cs = void 0 === ss.bufferView || null === (ws = us.bufferViews) || void 0 === ws ? void 0 : ws[ss.bufferView];
        if (!cs || 0 !== (null !== (Gs = cs.buffer) && void 0 !== Gs ? Gs : 0) || void 0 === cs.byteLength) return null;
        const Ks = null !== (ns = cs.byteOffset) && void 0 !== ns ? ns : 0,
          bs = Ks + cs.byteLength;
        return bs <= Es.byteLength ? Es.slice(Ks, bs) : null
      }))
    }
  },
  45175: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(39515),
      ns = Gs(2750);

    function cs() {
      (0, ns.e)() && (0, us.j)()
    }
  },
  45257: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs,
      f: () => cs,
      h: () => Us,
      i: () => Es
    });
    var us = Gs(45241),
      ns = Gs(40019);
    const cs = new class {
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
        const ws = void 0 !== this.session && void 0 === ss;
        if (this.change((() => {
            this.session = ss
          })), ws)
          for (const Gs of [...this.pageListeners]) Gs()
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
        const ws = this.current;
        if (ss(), this.current !== ws)
          for (const Gs of this.listeners) Gs()
      }
    };

    function Es(ss, ws) {
      return {
        ...ss,
        armourAtlasUrl: () => {
          var Gs, us;
          return null !== (Gs = null === (us = ws()) || void 0 === us ? void 0 : us.armourAtlasUrl()) && void 0 !== Gs ? Gs : ss.armourAtlasUrl()
        },
        lifeformAtlasUrl: Gs => bs(ws(), (ss => ss.LIFEFORM_ATLAS_PATHS[Gs]), (() => ss.lifeformAtlasUrl(Gs))),
        groupAtlasUrl: Gs => bs(ws(), (ss => ss.GROUP_ATLAS_PATHS[Gs]), (() => ss.groupAtlasUrl(Gs))),
        particleItemUrl: us => os(ws(), (async () => {
          const ss = await Gs.e(49).then((() => Gs(58519))).catch((() => null));
          return (null === ss || void 0 === ss ? void 0 : ss.particleItemSprite(us)) || null
        }), (() => ss.particleItemUrl(us))),
        blockImageUrl: Gs => os(ws(), (async () => {
          var ss, ws;
          return null !== (ss = null === (ws = await Ks()) || void 0 === ws ? void 0 : ws.blockImageName(Gs)) && void 0 !== ss ? ss : null
        }), (() => ss.blockImageUrl(Gs)))
      }
    }

    function Ks() {
      return (0, ns.h)().catch((() => null))
    }

    function bs(ss, ws, Gs) {
      return os(ss, (async () => {
        var ss;
        const Gs = await Ks(),
          us = null === Gs ? null : ws(Gs),
          ns = null !== (ss = null === us || void 0 === us ? void 0 : us.slice(us.lastIndexOf("/") + 1)) && void 0 !== ss ? ss : null;
        return "Player_Atlas" === ns ? null : ns
      }), Gs)
    }
    async function os(ss, ws, Gs) {
      if (null !== ss) {
        const Gs = await ws(),
          us = null === Gs ? null : ss.textureUrl(Gs);
        if (null !== us) return us
      }
      return Gs()
    }
    const Zs = 0;

    function Us(ss) {
      const ws = [us.f.ArmourAtlas, us.f.LifeformAtlas, us.f.GroupAtlas, us.f.BlockImage, us.f.Particle];
      ss.reload(ws, (ss => {
        switch (ss.kind) {
          case us.f.Particle:
            return ss.index === us.j.Item;
          case us.f.LifeformAtlas:
            return ss.word !== Zs;
          default:
            return !0
        }
      }))
    }
  },
  45190: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      f: () => Ks,
      i: () => ns,
      m: () => cs
    });
    const us = 1e3;

    function ns() {
      bs((() => {
        window.location.reload()
      }))
    }

    function cs() {
      return new Promise((() => {}))
    }

    function Es(ss) {
      bs((() => {
        window.location.replace(ss(window.location.href))
      }))
    }

    function Ks(ss) {
      Promise.resolve().then((() => Gs(110))).then((ws => {
        let {
          currentUrl: Gs
        } = ws;
        Es((() => Gs.mergeSearchParamsInto(ss)))
      }), (() => {
        Es((() => ss))
      }))
    }

    function bs(ss) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Gs(2090))).then((ws => {
        let {
          prepareForUnloadWithoutConfirmation: Gs
        } = ws;
        try {
          Gs()
        } catch (us) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", us), window.onbeforeunload = null
        }
        ss()
      }), (() => {
        window.onbeforeunload = null, ss()
      })) : ss()
    }
  },
  45173: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      h: () => Zs
    });
    var us = Gs(39547),
      ns = Gs(45159),
      cs = Gs(6156),
      Es = Gs(943),
      Ks = Gs(39848),
      bs = Gs(45175);
    async function os(ss, ws) {
      return await Promise.all([(0, cs.h)(void 0, !0), (0, Es.o)()]), (0, bs.e)(), (0, us.m)(ss, ns.c, {
        ...ws,
        memoryMaximumBytes: (0, Ks.l)()
      })
    }
    async function Zs() {
      return await (0, cs.h)(void 0, !0), (0, us.q)((0, Ks.l)())
    }
  },
  45195: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => rs,
      g: () => Ps,
      h: () => Cs,
      j: () => gs,
      m: () => ms,
      n: () => Ds
    });
    var us = Gs(806),
      ns = Gs(22),
      cs = Gs(25),
      Es = Gs(5290),
      Ks = Gs(1505),
      bs = Gs(37211),
      os = Gs(908),
      Zs = Gs(100),
      Us = Gs(802);

    function Ps() {
      var ss;
      const ws = (0, Es.O)(),
        Gs = function(ss, ws) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, Es.B)(ss.pixelScale, ws),
            pixelated: (0, Es.x)(ss.pixelSmoothing)
          }
        }(ns.e.get("clientEscMenuOptions"), ws);
      return Gs.sampleCount > 1 && (0, bs.e)() && (Gs.sampleCount = 1), Gs.n = null !== (ss = (0, bs.t)()) && void 0 !== ss ? ss : Gs.n, us.i.includes((0, Zs.getSoftwareRenderer)()) && (Gs.sampleCount = 1, Gs.n = Math.max(Gs.n, (0, Es.B)(Us.u.pixelScale, ws))), Gs
    }
    let xs = null,
      qs = null;
    const ks = new Set;
    let Qs = null;

    function Ms() {
      for (const ss of ks) ss()
    }

    function ls() {
      if (null === xs) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), qs = ss, xs = new Es.e(ss, Ms)
      }
      return xs
    }

    function Cs(ss) {
      const ws = (0, Es.l)(),
        [Gs, us] = ls().size(ws);
      return (0, Es.i)(Gs, us, ws, ss.n)
    }

    function ms(ss) {
      var ws, Gs, us, ns;
      const cs = (0, Es.l)(),
        [bs, os] = ls().size(cs);
      if (bs <= 0 || os <= 0) return null;
      const Zs = (0, Es.i)(bs, os, cs, Ps().n);
      return (0, Es.f)(ss, Zs), ss.style.left = `${null!==(ws=null===(Gs=Qs)||void 0===Gs?void 0:Gs.rect.left)&&void 0!==ws?ws:0}px`, ss.style.top = `${null!==(us=null===(ns=Qs)||void 0===ns?void 0:ns.rect.top)&&void 0!==us?us:0}px`, (0, Ks.pb)(ss.style, Qs), Zs
    }

    function gs(ss) {
      Qs = ss, ls(), (0, Ks.fb)(qs.style, ss, ""), Ms()
    }

    function rs(ss, ws) {
      ss.style.imageRendering = (0, Es.R)(ws.pixelated)
    }

    function Ds(ss, ws) {
      const Gs = (0, cs.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          rs(ss, Ps()), ws()
        })),
        us = (0, bs.I)(ws),
        ns = (0, os.m)(ws);
      return ls(), ks.add(ws), () => {
        Gs(), us(), ns(), ks.delete(ws)
      }
    }
  },
  45264: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(45269),
      ns = Gs(45257);
    const cs = new class {
      constructor(ss) {
        this.pack = ss, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ss.onWanted((() => {
          this.release()
        }))
      }
      setGame(ss) {
        if (void 0 === ss && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const ws = this.inGame();
        if (this.game = ss, this.update(), this.inGame() !== ws)
          for (const Gs of this.gameListeners) Gs()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, us.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(ns.f)
  },
  45249: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      g: () => ms,
      k: () => bs,
      o: () => Fs,
      q: () => Us,
      r: () => ys,
      t: () => Os,
      x: () => Is
    });
    var us = Gs(3021);
    const ns = 8388608,
      cs = 1e3,
      Es = 3e4;
    class Ks extends Error {
      constructor(ss, ws, Gs) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${ws} failed`, Gs), this.stage = ss, this.source = ws, this.name = "ShellImageError"
      }
    }
    async function bs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.D,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Ps(await os(ss, ws), "string" === typeof ss ? ss : null, Gs)
    }
    async function os(ss, ws) {
      if ("string" !== typeof ss) return ss;
      try {
        return await ws(ss)
      } catch (Gs) {
        throw new Ks("fetch", ss, {
          cause: Gs
        })
      }
    }
    let Zs = null;

    function Us(ss) {
      Zs = ss
    }
    async function Ps(ss, ws, Gs) {
      const us = Zs,
        ns = null === us ? 0 : performance.now();
      let cs, Es = 0;
      try {
        const ws = new Blob([ss.slice()], {
            type: "image/png"
          }),
          ns = createImageBitmap(ws, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Gs
          });
        Es = null === us ? 0 : performance.now(), cs = await ns
      } catch (bs) {
        throw new Ks("decode", null !== ws && void 0 !== ws ? ws : `${ss.byteLength} bytes`, {
          cause: bs
        })
      }
      if (null !== us) try {
        us({
          url: ws,
          bytes: ss.byteLength,
          width: cs.width,
          height: cs.height,
          startMs: ns,
          returnedMs: Es,
          resolvedMs: performance.now()
        })
      } catch (os) {
        console.warn("an image decode listener threw", os)
      }
      return cs
    }
    let xs = null;
    const qs = new Map;
    let ks = 1;
    const Qs = new Map,
      Ms = new Map,
      ls = new Map;
    let Cs = null;

    function ms(ss) {
      var ws;
      if (xs = ss, null !== ss) {
        null === (ws = ss.mJs) || void 0 === ws || ws.call(ss, Ds);
        for (const [ws, Gs] of qs) gs(ss, ws, Gs);
        qs.clear()
      }
    }

    function gs(ss, ws, Gs) {
      Qs.has(ws) && void 0 !== ss.DJs ? ss.DJs(ws, Gs) : ss.gJs(ws, Gs)
    }

    function rs(ss, ws) {
      xs ? gs(xs, ss, ws) : qs.set(ss, ws)
    }

    function Ds(ss) {
      const ws = Qs.get(ss);
      void 0 === ws || ws.decoding || (ws.decoding = !0, Ps(ws.bytes, ws.url, ws.orientation).then((Gs => {
        ws.decoding = !1, Qs.get(ss) === ws ? (ws.failures = 0, rs(ss, Gs)) : Gs.close()
      }), (Gs => {
        ws.decoding = !1, ws.failures++, 1 === ws.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, Gs), setTimeout((() => {
          Ds(ss)
        }), Math.min(cs * 2 ** (ws.failures - 1), Es))
      })))
    }

    function ys(ss) {
      const ws = ks++;
      return rs(ws, ss), ws
    }
    async function Fs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : us.D,
        ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (cs && "string" === typeof ws && function() {
          if (null === Cs) {
            if ("undefined" === typeof window) return !1;
            let ss = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === ss) try {
              ss = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Cs = "off" !== ss
          }
          return Cs
        }()) {
        const us = function(ss, ws, Gs, us) {
          const ns = `${Gs} ${ss}`,
            cs = Ms.get(ns);
          if (void 0 === cs) {
            const cs = {
              key: ns,
              holders: new Set([us]),
              loaded: zs(ss, ws, Gs, !0)
            };
            return Ms.set(ns, cs), cs.loaded.then((ss => {
              ls.set(ss.id, cs)
            }), (() => {
              Ms.get(ns) === cs && Ms.delete(ns)
            })), cs.loaded
          }
          if (cs.holders.has(us)) return null;
          return cs.holders.add(us), cs.loaded.catch((() => zs(ss, ws, Gs, !0)))
        }(ws, Gs, ns, ss);
        if (null !== us) return us
      }
      return zs(ws, Gs, ns, cs)
    }
    async function zs(ss, ws, Gs, us) {
      const cs = "string" === typeof ss ? ss : null,
        Es = await os(ss, ws),
        Ks = await Ps(Es, cs, Gs),
        {
          width: bs,
          height: Zs
        } = Ks,
        Us = ks++;
      return us && bs * Zs * 4 >= ns && Qs.set(Us, {
        bytes: Es.slice(),
        url: cs,
        orientation: Gs,
        decoding: !1,
        failures: 0
      }), rs(Us, Ks), {
        id: Us,
        width: bs,
        height: Zs
      }
    }

    function Os(ss, ws) {
      const Gs = ls.get(ws);
      void 0 !== Gs && (!Gs.holders.delete(ss) || Gs.holders.size > 0) || es(ws)
    }

    function Is(ss) {
      const ws = ls.get(ss);
      void 0 !== ws && ws.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : es(ss)
    }

    function es(ss) {
      var ws;
      const Gs = ls.get(ss);
      void 0 !== Gs && (ls.delete(ss), Ms.get(Gs.key) === Gs && Ms.delete(Gs.key)), Qs.delete(ss);
      const us = qs.get(ss);
      if (us) return us.close(), void qs.delete(ss);
      null === (ws = xs) || void 0 === ws || ws.yJs(ss)
    }
  },
  45164: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_models_bg.b235ad12deb1c1aeb857.wasm"
  },
  45162: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_workers_bg.206bd311e243a6c84dbc.wasm"
  },
  41970: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41960: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41972: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  41957: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41968: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  45159: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      c: () => us
    });
    const us = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Gs.U(Gs(45162))
      }
    };
    const ns = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Gs.U(Gs(45164))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);