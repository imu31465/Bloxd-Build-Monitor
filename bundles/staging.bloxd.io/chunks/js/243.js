export const id = 243;
export const ids = [243];
export const modules = {
  42810: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      d: () => Kt
    });
    var dt = bt(2316),
      qt = bt(1076);

    function Kt(tt, jt) {
      return null !== tt.gameSource && (0, dt.t)(jt, tt.gameSource)
    }

    function Wt(tt, jt) {
      if (null === tt.gameSource || "" === tt.gameSource || null === jt) return !0;
      const bt = (0, qt.m)(jt) ? (0, qt.q)(jt) : null;
      return null !== bt && Kt(tt, bt)
    }
  },
  42788: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt
    });
    var dt = bt(635),
      qt = bt(42791),
      Kt = bt(42678);
    async function Wt(tt) {
      const jt = await (0, qt.j)({
        Helmet: bt(39469),
        Chestplate: bt(39477),
        Gauntlets: bt(39495),
        Leggings: bt(39486),
        Boots: bt(39493)
      } [dt.e[tt]]);
      try {
        return (0, Kt.m)(jt)
      } finally {
        jt.close()
      }
    }
    const Dt = new class {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt.p;
        this.decode = tt, this.register = jt, this.decoded = new Map
      }
      warm() {
        for (let tt = 0; tt < dt.e.length; tt++) this.part(tt).catch((jt => {
          console.warn(`The grayscale armour ${dt.e[tt]} image didn't decode ahead of use`, jt)
        }))
      }
      async load(tt, jt) {
        const {
          width: bt,
          height: Kt,
          pixels: Wt
        } = await this.part(tt), Dt = new ImageData(function(tt, jt) {
          const bt = new Uint8ClampedArray(tt.length);
          for (let dt = 0; dt < tt.length; dt += 4) bt[dt] = Math.round(tt[dt] * jt[0] / 255), bt[dt + 1] = Math.round(tt[dt + 1] * jt[1] / 255), bt[dt + 2] = Math.round(tt[dt + 2] * jt[2] / 255), bt[dt + 3] = tt[dt + 3];
          return bt
        }(Wt, function(tt) {
          return [tt >>> 16 & 255, tt >>> 8 & 255, 255 & tt]
        }(jt)), bt, Kt);
        let Qt;
        try {
          Qt = await createImageBitmap(Dt, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (Ct) {
          throw new qt.d("decode", `grayscale armour ${dt.e[tt]}`, {
            cause: Ct
          })
        }
        return {
          id: this.register(Qt),
          width: bt,
          height: Kt
        }
      }
      part(tt) {
        const jt = this.decoded.get(tt);
        if (void 0 !== jt) return jt;
        const bt = this.decode(tt).catch((jt => {
          throw this.decoded.delete(tt), jt instanceof qt.d ? jt : new qt.d("decode", `grayscale armour ${dt.e[tt]}`, {
            cause: jt
          })
        }));
        return this.decoded.set(tt, bt), bt
      }
    }
  },
  42783: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      d: () => ot,
      f: () => Jt,
      h: () => Vt,
      i: () => nt
    });
    var dt = bt(42666),
      qt = bt(42788),
      Kt = bt(42791);
    const Wt = 396,
      Dt = 1,
      Qt = 2,
      Ct = 3,
      Jt = {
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
      Vt = {
        File: 0,
        Item: 1
      },
      pt = 0,
      It = 1,
      Tt = 2;

    function nt(tt) {
      const jt = (0, dt.k)();
      jt.catch((() => {}));
      let qt = null;
      return {
        glbUrl: tt,
        lifeformAtlasUrl: async tt => (await jt).lifeformAtlasUrl(tt),
        armourAtlasUrl: async () => (await bt.e(235).then((() => bt(35575)))).armourAtlasUrl,
        capeUrl: async tt => (await jt).capeUrl(tt),
        attachmentImageUrl: async tt => (await jt).attachmentImageUrl(tt),
        blockImageUrl: async tt => (await jt).blockImageUrl(tt),
        groupAtlasUrl: async tt => (await jt).groupAtlasUrl(tt),
        particleTextureUrl: async tt => (await jt).particleTextureUrl(tt),
        particleItemUrl: async tt => (qt ??= bt.e(45).then((() => bt(55093))).catch((tt => {
          throw qt = null, tt
        })), (await qt).particleItemUrl(tt))
      }
    }
    class ot {
      constructor(tt, jt) {
        var bt, Wt, Dt, Qt;
        let Ct = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = tt, this.onFailure = jt, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.iI = !1, this.load = null !== (bt = Ct.load) && void 0 !== bt ? bt : (tt, jt, bt) => (0, Kt.l)(tt, Ct.fetchImage, jt, bt), this.release = null !== (Wt = Ct.release) && void 0 !== Wt ? Wt : Kt.s, this.fetchFile = null !== (Dt = Ct.fetchFile) && void 0 !== Dt ? Dt : tt => (0, dt.h)(tt), this.greyscaleArmour = null !== (Qt = Ct.greyscaleArmour) && void 0 !== Qt ? Qt : qt.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(tt, jt) {
        this.glbWrittenImages.set(tt, Yt(jt))
      }
      glbTaken(tt, jt) {
        const bt = this.glbWrittenImages.get(tt);
        this.glbWrittenImages.delete(tt), jt && this.setGlbImages(tt, void 0 !== bt && bt.length > 0 ? bt : void 0)
      }
      setGlbImages(tt, jt) {
        var bt;
        this.glbTakenCount.set(tt, (null !== (bt = this.glbTakenCount.get(tt)) && void 0 !== bt ? bt : 0) + 1), void 0 === jt ? this.glbImages.delete(tt) : this.glbImages.set(tt, jt);
        const dt = [];
        for (const {
            key: qt
          }
          of this.loading.values()) qt.kind === Jt.Glb && qt.word === tt && dt.push(qt);
        for (let qt = this.ready.length - 1; qt >= 0; qt--) {
          const {
            key: jt,
            id: bt
          } = this.ready[qt];
          jt.kind === Jt.Glb && jt.word === tt && (this.ready.splice(qt, 1), null !== bt && (this.answered.delete(bt), this.release(bt)), dt.push(jt))
        }
        this.loadAgain(dt)
      }
      onEvent(tt) {
        if (this.iI) return;
        const jt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
        for (let bt = 0; bt + 8 <= tt.byteLength; bt += 8) {
          const tt = jt.getUint8(bt),
            dt = jt.getUint32(bt + 4, !0);
          if (tt === Ct) {
            this.answered.delete(dt), this.release(dt);
            continue
          }
          const qt = {
            kind: jt.getUint8(bt + 1),
            index: jt.getUint8(bt + 2),
            word: dt
          };
          tt === Dt ? this.want(qt) : tt === Qt && this.loading.delete(rt(qt))
        }
      }
      reload(tt, jt) {
        const bt = bt => tt.includes(bt.kind) && (void 0 === jt || jt(bt)),
          dt = new Map;
        for (const qt of this.answered.values()) bt(qt) && dt.set(rt(qt), qt);
        for (const [qt, {
            key: Kt
          }] of this.loading) bt(Kt) && dt.set(qt, Kt);
        this.loadAgain(dt.values())
      }
      loadAgain(tt) {
        for (const jt of tt) this.loading.delete(rt(jt)), this.want(jt)
      }
      drain(tt) {
        if (null !== tt)
          for (; this.ready.length > 0;) {
            if (!tt(Wt, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.iI = !0, this.loading.clear(), this.ready.length = 0;
        for (const tt of this.answered.keys()) this.release(tt);
        this.answered.clear()
      }
      want(tt) {
        const jt = rt(tt);
        if (this.loading.has(jt)) return;
        const bt = {
          key: tt
        };
        this.loading.set(jt, bt), this.loadKey(tt).then((dt => {
          this.iI || this.loading.get(jt) !== bt ? this.release(dt.id) : (this.loading.delete(jt), this.answered.set(dt.id, tt), this.ready.push({
            record: Rt(tt, pt, dt),
            key: tt,
            id: dt.id
          }))
        }), (dt => {
          if (this.iI || this.loading.get(jt) !== bt) return;
          this.loading.delete(jt), this.onFailure({
            key: tt,
            error: dt
          });
          const qt = dt instanceof Kt.d && "decode" === dt.stage ? It : Tt;
          this.ready.push({
            record: Rt(tt, qt, null),
            key: tt,
            id: null
          })
        }))
      }
      async loadKey(tt) {
        switch (tt.kind) {
          case Jt.Glb:
            return this.load(await this.glbImage(tt), "none");
          case Jt.LifeformAtlas:
            return this.load(it(await this.sources.lifeformAtlasUrl(tt.word), tt), "none", !0);
          case Jt.ArmourAtlas:
            return this.load(it(await this.sources.armourAtlasUrl(), tt), "none");
          case Jt.Cape:
            return this.load(it(await this.sources.capeUrl(tt.word), tt), "none");
          case Jt.AttachmentImage:
            return this.load(it(await this.sources.attachmentImageUrl(tt.word), tt), "none");
          case Jt.GroupAtlas:
            return this.load(it(await this.sources.groupAtlasUrl(tt.word), tt), "none");
          case Jt.BlockImage:
            return this.load(it(await this.sources.blockImageUrl(tt.word), tt), "none");
          case Jt.Particle: {
            const jt = await (tt.index === Vt.Item ? this.sources.particleItemUrl(tt.word) : this.sources.particleTextureUrl(tt.word));
            return this.load(it(jt, tt), "flipY")
          }
          case Jt.GreyscaleArmour:
            return this.greyscaleArmour.load(tt.index, tt.word);
          default:
            throw new Kt.d("fetch", `image kind ${tt.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(tt) {
        var jt;
        let bt = this.glbImages.get(tt.word);
        if (void 0 === bt) {
          const jt = this.glbTakenCount.get(tt.word),
            dt = it(await this.sources.glbUrl(tt.word), tt);
          try {
            bt = Yt(await this.fetchFile(dt))
          } catch (qt) {
            throw new Kt.d("fetch", dt, {
              cause: qt
            })
          }
          this.glbTakenCount.get(tt.word) === jt && this.glbImages.set(tt.word, bt)
        }
        const dt = null === (jt = bt) || void 0 === jt ? void 0 : jt[tt.index];
        if (!dt) throw new Kt.d("decode", `image ${tt.index} of file ${2147483647&tt.word}`, {
          cause: null
        });
        return dt
      }
    }

    function rt(tt) {
      let {
        kind: jt,
        index: bt,
        word: dt
      } = tt;
      return `${jt}:${bt}:${dt}`
    }

    function it(tt, jt) {
      if (null === tt) throw new Kt.d("fetch", `no URL for image ${rt(jt)}`, {
        cause: null
      });
      return tt
    }

    function Rt(tt, jt, bt) {
      var dt, qt, Kt;
      const Wt = new Uint8Array(16),
        Dt = new DataView(Wt.buffer);
      return Dt.setUint8(0, tt.kind), Dt.setUint8(1, tt.index), Dt.setUint8(2, jt), Dt.setUint32(4, tt.word, !0), Dt.setUint32(8, null !== (dt = null === bt || void 0 === bt ? void 0 : bt.id) && void 0 !== dt ? dt : 0, !0), Dt.setUint16(12, Math.min(null !== (qt = null === bt || void 0 === bt ? void 0 : bt.width) && void 0 !== qt ? qt : 0, 65535), !0), Dt.setUint16(14, Math.min(null !== (Kt = null === bt || void 0 === bt ? void 0 : bt.height) && void 0 !== Kt ? Kt : 0, 65535), !0), Wt
    }
    const zt = 1179937895,
      lt = 1313821514,
      Bt = 5130562;

    function Yt(tt) {
      var jt;
      const bt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      if (tt.byteLength < 20 || bt.getUint32(0, !0) !== zt || bt.getUint32(16, !0) !== lt) return [];
      let dt, qt = 20 + bt.getUint32(12, !0);
      try {
        dt = JSON.parse((new TextDecoder).decode(tt.subarray(20, qt)))
      } catch {
        return []
      }
      for (; qt + 8 <= tt.byteLength && bt.getUint32(qt + 4, !0) !== Bt;) qt += 8 + bt.getUint32(qt, !0);
      const Kt = null !== (jt = dt.images) && void 0 !== jt ? jt : [];
      if (0 === Kt.length || qt + 8 > tt.byteLength) return Kt.map((() => null));
      const Wt = tt.subarray(qt + 8, Math.min(tt.byteLength, qt + 8 + bt.getUint32(qt, !0)));
      return Kt.map((tt => {
        var jt, bt, qt;
        const Kt = void 0 === tt.bufferView || null === (jt = dt.bufferViews) || void 0 === jt ? void 0 : jt[tt.bufferView];
        if (!Kt || 0 !== (null !== (bt = Kt.buffer) && void 0 !== bt ? bt : 0) || void 0 === Kt.byteLength) return null;
        const Dt = null !== (qt = Kt.byteOffset) && void 0 !== qt ? qt : 0,
          Qt = Dt + Kt.byteLength;
        return Qt <= Wt.byteLength ? Wt.slice(Dt, Qt) : null
      }))
    }
  },
  42796: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt,
      e: () => Kt,
      h: () => Vt,
      l: () => Wt
    });
    var dt = bt(42783),
      qt = bt(42666);
    const Kt = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(tt) {
        this.change((() => {
          this.page = tt
        }))
      }
      setSessionFiles(tt) {
        const jt = void 0 !== this.session && void 0 === tt;
        if (this.change((() => {
            this.session = tt
          })), jt)
          for (const bt of [...this.pageListeners]) bt()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(tt) {
        return this.pageListeners.add(tt), () => {
          this.pageListeners.delete(tt)
        }
      }
      setFollower(tt) {
        this.follower = tt, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const tt of [...this.wantedListeners]) tt();
        this.startFollower()
      }
      onWanted(tt) {
        return this.wantedListeners.add(tt), () => {
          this.wantedListeners.delete(tt)
        }
      }
      onChange(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      startFollower() {
        const tt = this.follower;
        this.isWanted && null !== tt && (this.follower = null, tt((() => {
          this.follower = tt
        })))
      }
      change(tt) {
        const jt = this.current;
        if (tt(), this.current !== jt)
          for (const bt of this.listeners) bt()
      }
    };

    function Wt(tt, jt) {
      return {
        ...tt,
        armourAtlasUrl: () => {
          var bt, dt;
          return null !== (bt = null === (dt = jt()) || void 0 === dt ? void 0 : dt.armourAtlasUrl()) && void 0 !== bt ? bt : tt.armourAtlasUrl()
        },
        lifeformAtlasUrl: bt => Qt(jt(), (tt => tt.LIFEFORM_ATLAS_PATHS[bt]), (() => tt.lifeformAtlasUrl(bt))),
        groupAtlasUrl: bt => Qt(jt(), (tt => tt.GROUP_ATLAS_PATHS[bt]), (() => tt.groupAtlasUrl(bt))),
        particleItemUrl: dt => Ct(jt(), (async () => {
          const tt = await bt.e(45).then((() => bt(55093))).catch((() => null));
          return (null === tt || void 0 === tt ? void 0 : tt.particleItemSprite(dt)) || null
        }), (() => tt.particleItemUrl(dt))),
        blockImageUrl: bt => Ct(jt(), (async () => {
          var tt, jt;
          return null !== (tt = null === (jt = await Dt()) || void 0 === jt ? void 0 : jt.blockImageName(bt)) && void 0 !== tt ? tt : null
        }), (() => tt.blockImageUrl(bt)))
      }
    }

    function Dt() {
      return (0, qt.k)().catch((() => null))
    }

    function Qt(tt, jt, bt) {
      return Ct(tt, (async () => {
        var tt;
        const bt = await Dt(),
          dt = null === bt ? null : jt(bt),
          qt = null !== (tt = null === dt || void 0 === dt ? void 0 : dt.slice(dt.lastIndexOf("/") + 1)) && void 0 !== tt ? tt : null;
        return "Player_Atlas" === qt ? null : qt
      }), bt)
    }
    async function Ct(tt, jt, bt) {
      if (null !== tt) {
        const bt = await jt(),
          dt = null === bt ? null : tt.textureUrl(bt);
        if (null !== dt) return dt
      }
      return bt()
    }
    const Jt = 0;

    function Vt(tt) {
      const jt = [dt.f.ArmourAtlas, dt.f.LifeformAtlas, dt.f.GroupAtlas, dt.f.BlockImage, dt.f.Particle];
      tt.reload(jt, (tt => {
        switch (tt.kind) {
          case dt.f.Particle:
            return tt.index === dt.h.Item;
          case dt.f.LifeformAtlas:
            return tt.word !== Jt;
          default:
            return !0
        }
      }))
    }
  },
  42721: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      d: () => Dt,
      h: () => qt,
      j: () => Kt
    });
    const dt = 1e3;

    function qt() {
      Qt((() => {
        window.location.reload()
      }))
    }

    function Kt() {
      return new Promise((() => {}))
    }

    function Wt(tt) {
      Qt((() => {
        window.location.replace(tt(window.location.href))
      }))
    }

    function Dt(tt) {
      Promise.resolve().then((() => bt(87))).then((jt => {
        let {
          currentUrl: bt
        } = jt;
        Wt((() => bt.mergeSearchParamsInto(tt)))
      }), (() => {
        Wt((() => tt))
      }))
    }

    function Qt(tt) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => bt(1880))).then((jt => {
        let {
          prepareForUnloadWithoutConfirmation: bt
        } = jt;
        try {
          bt()
        } catch (dt) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", dt), window.onbeforeunload = null
        }
        tt()
      }), (() => {
        window.onbeforeunload = null, tt()
      })) : tt()
    }
  },
  37597: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => ot,
      c: () => Jt,
      f: () => It,
      h: () => Vt,
      j: () => rt,
      l: () => Tt,
      n: () => nt,
      r: () => pt
    });
    const dt = 30,
      qt = 4;
    let Kt = 0,
      Wt = !1,
      Dt = !1,
      Qt = Number.NEGATIVE_INFINITY,
      Ct = [];

    function Jt() {
      0 === Kt && (Wt = !1, Dt = !1), Kt++;
      let tt = !1;
      return () => {
        tt || (tt = !0, Kt--)
      }
    }

    function Vt(tt) {
      tt && (Dt = !0)
    }

    function pt() {
      return Dt
    }

    function It(tt) {
      Wt = tt
    }

    function Tt() {
      return Kt > 0
    }

    function nt(tt) {
      return !(Kt > 0 && (Wt || tt - Qt < 1e3 / dt - qt)) && (Qt = tt, !0)
    }

    function ot(tt) {
      return Ct.push(tt), () => {
        Ct = Ct.filter((jt => jt !== tt))
      }
    }

    function rt() {
      if (0 === Ct.length) return;
      const tt = Ct;
      Ct = [];
      for (const bt of tt) try {
        bt()
      } catch (jt) {
        console.warn("[bloxd-previews] an after-draw callback threw", jt)
      }
    }
  },
  42728: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Bt,
      e: () => pt,
      i: () => Rt,
      j: () => lt,
      l: () => zt,
      n: () => Yt
    });
    var dt = bt(167),
      qt = bt(16),
      Kt = bt(19),
      Wt = bt(4012),
      Dt = bt(1340),
      Qt = bt(35386),
      Ct = bt(287),
      Jt = bt(75),
      Vt = bt(160);

    function pt() {
      var tt;
      const jt = (0, Wt.E)(),
        bt = function(tt, jt) {
          return {
            sampleCount: tt.antiAliasing ? 4 : 1,
            n: (0, Wt.u)(tt.pixelScale, jt),
            pixelated: (0, Wt.s)(tt.pixelSmoothing)
          }
        }(qt.e.get("clientEscMenuOptions"), jt);
      return bt.sampleCount > 1 && (0, Qt.c)() && (bt.sampleCount = 1), bt.n = null !== (tt = (0, Qt.l)()) && void 0 !== tt ? tt : bt.n, dt.h.includes((0, Jt.getSoftwareRenderer)()) && (bt.sampleCount = 1, bt.n = Math.max(bt.n, (0, Wt.u)(Vt.q.pixelScale, jt))), bt
    }
    let It = null,
      Tt = null;
    const nt = new Set;
    let ot = null;

    function rt() {
      for (const tt of nt) tt()
    }

    function it() {
      if (null === It) {
        const tt = document.createElement("div");
        tt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", tt.setAttribute("aria-hidden", "true"), document.body.append(tt), Tt = tt, It = new Wt.b(tt, rt)
      }
      return It
    }

    function Rt(tt) {
      const jt = (0, Wt.k)(),
        [bt, dt] = it().size(jt);
      return (0, Wt.e)(bt, dt, jt, tt.n)
    }

    function zt(tt) {
      var jt, bt, dt, qt;
      const Kt = (0, Wt.k)(),
        [Qt, Ct] = it().size(Kt);
      if (Qt <= 0 || Ct <= 0) return null;
      const Jt = (0, Wt.e)(Qt, Ct, Kt, pt().n);
      return (0, Wt.c)(tt, Jt), tt.style.left = `${null!==(jt=null===(bt=ot)||void 0===bt?void 0:bt.rect.left)&&void 0!==jt?jt:0}px`, tt.style.top = `${null!==(dt=null===(qt=ot)||void 0===qt?void 0:qt.rect.top)&&void 0!==dt?dt:0}px`, (0, Dt.U)(tt.style, ot), Jt
    }

    function lt(tt) {
      ot = tt, it(), (0, Dt.M)(Tt.style, tt, ""), rt()
    }

    function Bt(tt, jt) {
      tt.style.imageRendering = (0, Wt.H)(jt.pixelated)
    }

    function Yt(tt, jt) {
      const bt = (0, Kt.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          Bt(tt, pt()), jt()
        })),
        dt = (0, Qt.w)(jt),
        qt = (0, Ct.h)(jt);
      return it(), nt.add(jt), () => {
        bt(), dt(), qt(), nt.delete(jt)
      }
    }
  },
  42801: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(42810),
      qt = bt(42796);
    const Kt = new class {
      constructor(tt) {
        this.pack = tt, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, tt.onWanted((() => {
          this.release()
        }))
      }
      setGame(tt) {
        if (void 0 === tt && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const jt = this.inGame();
        if (this.game = tt, this.update(), this.inGame() !== jt)
          for (const bt of this.gameListeners) bt()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(tt) {
        return this.gameListeners.add(tt), () => {
          this.gameListeners.delete(tt)
        }
      }
      unwantedLeave(tt) {
        tt && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(tt) {
        null !== tt && tt === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const tt = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, tt && this.setGame(void 0)
      }
      setSettled(tt) {
        this.settle = tt, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, dt.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(qt.e)
  },
  42791: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      h: () => nt,
      j: () => Qt,
      l: () => zt,
      p: () => Rt,
      s: () => lt
    });
    var dt = bt(2404);
    const qt = 8388608,
      Kt = 1e3,
      Wt = 3e4;
    class Dt extends Error {
      constructor(tt, jt, bt) {
        super(`${"fetch"===tt?"fetching":"decoding"} ${jt} failed`, bt), this.stage = tt, this.source = jt, this.name = "ShellImageError"
      }
    }
    async function Qt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.G,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Jt(await Ct(tt, jt), "string" === typeof tt ? tt : null, bt)
    }
    async function Ct(tt, jt) {
      if ("string" !== typeof tt) return tt;
      try {
        return await jt(tt)
      } catch (bt) {
        throw new Dt("fetch", tt, {
          cause: bt
        })
      }
    }
    async function Jt(tt, jt, bt) {
      try {
        const jt = new Blob([tt.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(jt, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: bt
        })
      } catch (dt) {
        throw new Dt("decode", null !== jt && void 0 !== jt ? jt : `${tt.byteLength} bytes`, {
          cause: dt
        })
      }
    }
    let Vt = null;
    const pt = new Map;
    let It = 1;
    const Tt = new Map;

    function nt(tt) {
      var jt;
      if (Vt = tt, null !== tt) {
        null === (jt = tt.oKt) || void 0 === jt || jt.call(tt, it);
        for (const [jt, bt] of pt) ot(tt, jt, bt);
        pt.clear()
      }
    }

    function ot(tt, jt, bt) {
      Tt.has(jt) && void 0 !== tt.nKt ? tt.nKt(jt, bt) : tt.IKt(jt, bt)
    }

    function rt(tt, jt) {
      Vt ? ot(Vt, tt, jt) : pt.set(tt, jt)
    }

    function it(tt) {
      const jt = Tt.get(tt);
      void 0 === jt || jt.decoding || (jt.decoding = !0, Jt(jt.bytes, jt.url, jt.orientation).then((bt => {
        jt.decoding = !1, Tt.get(tt) === jt ? (jt.failures = 0, rt(tt, bt)) : bt.close()
      }), (bt => {
        jt.decoding = !1, jt.failures++, 1 === jt.failures && console.warn(`shellImages: decoding image ${tt} again failed; trying again until it decodes`, bt), setTimeout((() => {
          it(tt)
        }), Math.min(Kt * 2 ** (jt.failures - 1), Wt))
      })))
    }

    function Rt(tt) {
      const jt = It++;
      return rt(jt, tt), jt
    }
    async function zt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.G,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        Kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Wt = "string" === typeof tt ? tt : null,
        Dt = await Ct(tt, jt),
        Qt = await Jt(Dt, Wt, bt),
        {
          width: Vt,
          height: pt
        } = Qt,
        nt = It++;
      return Kt && Vt * pt * 4 >= qt && Tt.set(nt, {
        bytes: Dt.slice(),
        url: Wt,
        orientation: bt,
        decoding: !1,
        failures: 0
      }), rt(nt, Qt), {
        id: nt,
        width: Vt,
        height: pt
      }
    }

    function lt(tt) {
      var jt;
      Tt.delete(tt);
      const bt = pt.get(tt);
      if (bt) return bt.close(), void pt.delete(tt);
      null === (jt = Vt) || void 0 === jt || jt.TKt(tt)
    }
  },
  39493: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  39477: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  39495: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  39469: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  39486: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);