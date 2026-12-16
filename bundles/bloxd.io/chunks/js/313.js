export const id = 313;
export const ids = [313];
export const modules = {
  43979: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      f: () => uw
    });
    var Fw = Uw(3040),
      Dw = Uw(810);

    function uw(ww, Pw) {
      return null !== ww.gameSource && (0, Fw.k)(Pw, ww.gameSource)
    }

    function jw(ww, Pw) {
      if (null === ww.gameSource || "" === ww.gameSource || null === Pw) return !0;
      const Uw = (0, Dw.j)(Pw) ? (0, Dw.s)(Pw) : null;
      return null !== Uw && uw(ww, Uw)
    }
  },
  43923: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw
    });
    var Fw = Uw(785),
      Dw = Uw(43931),
      uw = Uw(41545);
    async function jw(ww) {
      const Pw = await (0, Dw.g)({
        Helmet: Uw(43934),
        Chestplate: Uw(43940),
        Gauntlets: Uw(43948),
        Leggings: Uw(43956),
        Boots: Uw(43962)
      } [Fw.b[ww]]);
      try {
        return (0, uw.q)(Pw)
      } finally {
        Pw.close()
      }
    }
    const pw = new class {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw.q;
        this.decode = ww, this.register = Pw, this.decoded = new Map
      }
      warm() {
        for (let ww = 0; ww < Fw.b.length; ww++) this.part(ww).catch((Pw => {
          console.warn(`The grayscale armour ${Fw.b[ww]} image didn't decode ahead of use`, Pw)
        }))
      }
      async load(ww, Pw) {
        const {
          width: Uw,
          height: uw,
          pixels: jw
        } = await this.part(ww), pw = new ImageData(function(ww, Pw) {
          const Uw = new Uint8ClampedArray(ww.length);
          for (let Fw = 0; Fw < ww.length; Fw += 4) Uw[Fw] = Math.round(ww[Fw] * Pw[0] / 255), Uw[Fw + 1] = Math.round(ww[Fw + 1] * Pw[1] / 255), Uw[Fw + 2] = Math.round(ww[Fw + 2] * Pw[2] / 255), Uw[Fw + 3] = ww[Fw + 3];
          return Uw
        }(jw, function(ww) {
          return [ww >>> 16 & 255, ww >>> 8 & 255, 255 & ww]
        }(Pw)), Uw, uw);
        let ow;
        try {
          ow = await createImageBitmap(pw, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (Lw) {
          throw new Dw.e("decode", `grayscale armour ${Fw.b[ww]}`, {
            cause: Lw
          })
        }
        return {
          id: this.register(ow),
          width: Uw,
          height: uw
        }
      }
      part(ww) {
        const Pw = this.decoded.get(ww);
        if (void 0 !== Pw) return Pw;
        const Uw = this.decode(ww).catch((Pw => {
          throw this.decoded.delete(ww), Pw instanceof Dw.e ? Pw : new Dw.e("decode", `grayscale armour ${Fw.b[ww]}`, {
            cause: Pw
          })
        }));
        return this.decoded.set(ww, Uw), Uw
      }
    }
  },
  43848: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(1051),
      Dw = Uw(1045),
      uw = Uw(5903);
    const jw = new class {
      constructor(ww) {
        this.deps = ww, this.enabled = void 0, this.restoredCount = 0
      }
      beforeFrame(ww, Pw) {
        this.enabled ??= this.deps.on();
        const Uw = this.enabled && this.restoredCount < 3 && this.deps.hidden(Pw),
          {
            m_: Fw
          } = ww;
        null === Fw || void 0 === Fw || Fw(Uw)
      }
      lost(ww) {
        var Pw, Uw;
        const Fw = !0 === this.enabled && !0 === (null === ww || void 0 === ww || null === (Pw = (Uw = ww).i_) || void 0 === Pw ? void 0 : Pw.call(Uw));
        return Fw && this.restoredCount++, Fw
      }
      get restored() {
        return this.restoredCount
      }
    }({
      on: uw.e,
      hidden: ww => "hidden" === (0, Dw.o)((0, Fw.i)(), ww)
    })
  },
  43915: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      g: () => gw,
      j: () => tw,
      l: () => ew,
      m: () => Zw
    });
    var Fw = Uw(41530),
      Dw = Uw(41525),
      uw = Uw(43923),
      jw = Uw(43931);
    const pw = 396,
      ow = 1,
      Lw = 2,
      Kw = 3,
      tw = {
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
      ew = {
        File: 0,
        Item: 1
      },
      Qw = 0,
      hw = 1,
      Ew = 2;

    function Zw(ww) {
      const Pw = (0, Fw.l)();
      Pw.catch((() => {}));
      let Dw = null;
      return {
        glbUrl: ww,
        lifeformAtlasUrl: async ww => (await Pw).lifeformAtlasUrl(ww),
        armourAtlasUrl: async () => (await Uw.e(10).then((() => Uw(39122)))).armourAtlasUrl,
        capeUrl: async ww => (await Pw).capeUrl(ww),
        attachmentImageUrl: async ww => (await Pw).attachmentImageUrl(ww),
        blockImageUrl: async ww => (await Pw).blockImageUrl(ww),
        groupAtlasUrl: async ww => (await Pw).groupAtlasUrl(ww),
        particleTextureUrl: async ww => (await Pw).particleTextureUrl(ww),
        particleItemUrl: async ww => (Dw ??= Uw.e(54).then((() => Uw(56502))).catch((ww => {
          throw Dw = null, ww
        })), (await Dw).particleItemUrl(ww))
      }
    }
    class gw {
      constructor(ww, Pw) {
        var Uw, pw, ow, Lw, Kw;
        let tw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ww, this.onFailure = Pw, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.oQ = !1;
        const ew = null !== (Uw = tw.pace) && void 0 !== Uw ? Uw : Dw.f,
          Qw = null !== (pw = tw.load) && void 0 !== pw ? pw : (ww, Pw, Uw) => (0, jw.k)(this, ww, tw.fetchImage, Pw, Uw);
        this.load = (ww, Pw, Uw) => ew((() => Qw(ww, Pw, Uw))), this.release = null !== (ow = tw.release) && void 0 !== ow ? ow : ww => {
          (0, jw.v)(this, ww)
        }, this.fetchFile = null !== (Lw = tw.fetchFile) && void 0 !== Lw ? Lw : ww => (0, Fw.i)(ww), this.greyscaleArmour = null !== (Kw = tw.greyscaleArmour) && void 0 !== Kw ? Kw : uw.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ww, Pw) {
        this.glbWrittenImages.set(ww, dw(Pw))
      }
      glbTaken(ww, Pw) {
        const Uw = this.glbWrittenImages.get(ww);
        this.glbWrittenImages.delete(ww), Pw && this.setGlbImages(ww, void 0 !== Uw && Uw.length > 0 ? Uw : void 0)
      }
      setGlbImages(ww, Pw) {
        var Uw;
        this.glbTakenCount.set(ww, (null !== (Uw = this.glbTakenCount.get(ww)) && void 0 !== Uw ? Uw : 0) + 1), void 0 === Pw ? this.glbImages.delete(ww) : this.glbImages.set(ww, Pw);
        const Fw = [];
        for (const {
            key: Dw
          }
          of this.loading.values()) Dw.kind === tw.Glb && Dw.word === ww && Fw.push(Dw);
        for (let Dw = this.ready.length - 1; Dw >= 0; Dw--) {
          const {
            key: Pw,
            id: Uw
          } = this.ready[Dw];
          Pw.kind === tw.Glb && Pw.word === ww && (this.ready.splice(Dw, 1), null !== Uw && (this.answered.delete(Uw), this.release(Uw)), Fw.push(Pw))
        }
        this.loadAgain(Fw)
      }
      onEvent(ww) {
        if (this.oQ) return;
        const Pw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
        for (let Uw = 0; Uw + 8 <= ww.byteLength; Uw += 8) {
          const ww = Pw.getUint8(Uw),
            Fw = Pw.getUint32(Uw + 4, !0);
          if (ww === Kw) {
            this.answered.delete(Fw), this.release(Fw);
            continue
          }
          const Dw = {
            kind: Pw.getUint8(Uw + 1),
            index: Pw.getUint8(Uw + 2),
            word: Fw
          };
          ww === ow ? this.want(Dw) : ww === Lw && this.loading.delete(Ww(Dw))
        }
      }
      reload(ww, Pw) {
        const Uw = Uw => ww.includes(Uw.kind) && (void 0 === Pw || Pw(Uw)),
          Fw = new Map;
        for (const Dw of this.answered.values()) Uw(Dw) && Fw.set(Ww(Dw), Dw);
        for (const [Dw, {
            key: uw
          }] of this.loading) Uw(uw) && Fw.set(Dw, uw);
        this.loadAgain(Fw.values())
      }
      loadAgain(ww) {
        for (const Pw of ww) this.loading.delete(Ww(Pw)), this.want(Pw)
      }
      drain(ww) {
        if (null !== ww)
          for (; this.ready.length > 0;) {
            if (!ww(pw, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.oQ = !0, this.loading.clear(), this.ready.length = 0;
        for (const ww of this.answered.keys()) this.release(ww);
        this.answered.clear()
      }
      want(ww) {
        const Pw = Ww(ww);
        if (this.loading.has(Pw)) return;
        const Uw = {
          key: ww
        };
        this.loading.set(Pw, Uw), this.loadKey(ww).then((Fw => {
          this.oQ || this.loading.get(Pw) !== Uw ? this.release(Fw.id) : (this.loading.delete(Pw), this.answered.set(Fw.id, ww), this.ready.push({
            record: sw(ww, Qw, Fw),
            key: ww,
            id: Fw.id
          }))
        }), (Fw => {
          if (this.oQ || this.loading.get(Pw) !== Uw) return;
          this.loading.delete(Pw), this.onFailure({
            key: ww,
            error: Fw
          });
          const Dw = Fw instanceof jw.e && "decode" === Fw.stage ? hw : Ew;
          this.ready.push({
            record: sw(ww, Dw, null),
            key: ww,
            id: null
          })
        }))
      }
      async loadKey(ww) {
        switch (ww.kind) {
          case tw.Glb:
            return this.load(await this.glbImage(ww), "none");
          case tw.LifeformAtlas:
            return this.load(nw(await this.sources.lifeformAtlasUrl(ww.word), ww), "none", !0);
          case tw.ArmourAtlas:
            return this.load(nw(await this.sources.armourAtlasUrl(), ww), "none");
          case tw.Cape:
            return this.load(nw(await this.sources.capeUrl(ww.word), ww), "none");
          case tw.AttachmentImage:
            return this.load(nw(await this.sources.attachmentImageUrl(ww.word), ww), "none");
          case tw.GroupAtlas:
            return this.load(nw(await this.sources.groupAtlasUrl(ww.word), ww), "none");
          case tw.BlockImage:
            return this.load(nw(await this.sources.blockImageUrl(ww.word), ww), "none");
          case tw.Particle: {
            const Pw = await (ww.index === ew.Item ? this.sources.particleItemUrl(ww.word) : this.sources.particleTextureUrl(ww.word));
            return this.load(nw(Pw, ww), "flipY")
          }
          case tw.GreyscaleArmour:
            return this.greyscaleArmour.load(ww.index, ww.word);
          default:
            throw new jw.e("fetch", `image kind ${ww.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ww) {
        var Pw;
        let Uw = this.glbImages.get(ww.word);
        if (void 0 === Uw) {
          const Pw = this.glbTakenCount.get(ww.word),
            Fw = nw(await this.sources.glbUrl(ww.word), ww);
          try {
            Uw = dw(await this.fetchFile(Fw))
          } catch (Dw) {
            throw new jw.e("fetch", Fw, {
              cause: Dw
            })
          }
          this.glbTakenCount.get(ww.word) === Pw && this.glbImages.set(ww.word, Uw)
        }
        const Fw = null === (Pw = Uw) || void 0 === Pw ? void 0 : Pw[ww.index];
        if (!Fw) throw new jw.e("decode", `image ${ww.index} of file ${2147483647&ww.word}`, {
          cause: null
        });
        return Fw
      }
    }

    function Ww(ww) {
      let {
        kind: Pw,
        index: Uw,
        word: Fw
      } = ww;
      return `${Pw}:${Uw}:${Fw}`
    }

    function nw(ww, Pw) {
      if (null === ww) throw new jw.e("fetch", `no URL for image ${Ww(Pw)}`, {
        cause: null
      });
      return ww
    }

    function sw(ww, Pw, Uw) {
      var Fw, Dw, uw;
      const jw = new Uint8Array(16),
        pw = new DataView(jw.buffer);
      return pw.setUint8(0, ww.kind), pw.setUint8(1, ww.index), pw.setUint8(2, Pw), pw.setUint32(4, ww.word, !0), pw.setUint32(8, null !== (Fw = null === Uw || void 0 === Uw ? void 0 : Uw.id) && void 0 !== Fw ? Fw : 0, !0), pw.setUint16(12, Math.min(null !== (Dw = null === Uw || void 0 === Uw ? void 0 : Uw.width) && void 0 !== Dw ? Dw : 0, 65535), !0), pw.setUint16(14, Math.min(null !== (uw = null === Uw || void 0 === Uw ? void 0 : Uw.height) && void 0 !== uw ? uw : 0, 65535), !0), jw
    }
    const aw = 1179937895,
      Aw = 1313821514,
      lw = 5130562;

    function dw(ww) {
      var Pw;
      const Uw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
      if (ww.byteLength < 20 || Uw.getUint32(0, !0) !== aw || Uw.getUint32(16, !0) !== Aw) return [];
      let Fw, Dw = 20 + Uw.getUint32(12, !0);
      try {
        Fw = JSON.parse((new TextDecoder).decode(ww.subarray(20, Dw)))
      } catch {
        return []
      }
      for (; Dw + 8 <= ww.byteLength && Uw.getUint32(Dw + 4, !0) !== lw;) Dw += 8 + Uw.getUint32(Dw, !0);
      const uw = null !== (Pw = Fw.images) && void 0 !== Pw ? Pw : [];
      if (0 === uw.length || Dw + 8 > ww.byteLength) return uw.map((() => null));
      const jw = ww.subarray(Dw + 8, Math.min(ww.byteLength, Dw + 8 + Uw.getUint32(Dw, !0)));
      return uw.map((ww => {
        var Pw, Uw, Dw;
        const uw = void 0 === ww.bufferView || null === (Pw = Fw.bufferViews) || void 0 === Pw ? void 0 : Pw[ww.bufferView];
        if (!uw || 0 !== (null !== (Uw = uw.buffer) && void 0 !== Uw ? Uw : 0) || void 0 === uw.byteLength) return null;
        const pw = null !== (Dw = uw.byteOffset) && void 0 !== Dw ? Dw : 0,
          ow = pw + uw.byteLength;
        return ow <= jw.byteLength ? jw.slice(pw, ow) : null
      }))
    }
  },
  43969: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => uw,
      h: () => tw,
      k: () => jw
    });
    var Fw = Uw(43915),
      Dw = Uw(41530);
    const uw = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(ww) {
        this.change((() => {
          this.page = ww
        }))
      }
      setSessionFiles(ww) {
        const Pw = void 0 !== this.session && void 0 === ww;
        if (this.change((() => {
            this.session = ww
          })), Pw)
          for (const Uw of [...this.pageListeners]) Uw()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(ww) {
        return this.pageListeners.add(ww), () => {
          this.pageListeners.delete(ww)
        }
      }
      setFollower(ww) {
        this.follower = ww, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const ww of [...this.wantedListeners]) ww();
        this.startFollower()
      }
      onWanted(ww) {
        return this.wantedListeners.add(ww), () => {
          this.wantedListeners.delete(ww)
        }
      }
      onChange(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      startFollower() {
        const ww = this.follower;
        this.isWanted && null !== ww && (this.follower = null, ww((() => {
          this.follower = ww
        })))
      }
      change(ww) {
        const Pw = this.current;
        if (ww(), this.current !== Pw)
          for (const Uw of this.listeners) Uw()
      }
    };

    function jw(ww, Pw) {
      return {
        ...ww,
        armourAtlasUrl: () => {
          var Uw, Fw;
          return null !== (Uw = null === (Fw = Pw()) || void 0 === Fw ? void 0 : Fw.armourAtlasUrl()) && void 0 !== Uw ? Uw : ww.armourAtlasUrl()
        },
        lifeformAtlasUrl: Uw => ow(Pw(), (ww => ww.LIFEFORM_ATLAS_PATHS[Uw]), (() => ww.lifeformAtlasUrl(Uw))),
        groupAtlasUrl: Uw => ow(Pw(), (ww => ww.GROUP_ATLAS_PATHS[Uw]), (() => ww.groupAtlasUrl(Uw))),
        particleItemUrl: Fw => Lw(Pw(), (async () => {
          const ww = await Uw.e(54).then((() => Uw(56502))).catch((() => null));
          return (null === ww || void 0 === ww ? void 0 : ww.particleItemSprite(Fw)) || null
        }), (() => ww.particleItemUrl(Fw))),
        blockImageUrl: Uw => Lw(Pw(), (async () => {
          var ww, Pw;
          return null !== (ww = null === (Pw = await pw()) || void 0 === Pw ? void 0 : Pw.blockImageName(Uw)) && void 0 !== ww ? ww : null
        }), (() => ww.blockImageUrl(Uw)))
      }
    }

    function pw() {
      return (0, Dw.l)().catch((() => null))
    }

    function ow(ww, Pw, Uw) {
      return Lw(ww, (async () => {
        var ww;
        const Uw = await pw(),
          Fw = null === Uw ? null : Pw(Uw),
          Dw = null !== (ww = null === Fw || void 0 === Fw ? void 0 : Fw.slice(Fw.lastIndexOf("/") + 1)) && void 0 !== ww ? ww : null;
        return "Player_Atlas" === Dw ? null : Dw
      }), Uw)
    }
    async function Lw(ww, Pw, Uw) {
      if (null !== ww) {
        const Uw = await Pw(),
          Fw = null === Uw ? null : ww.textureUrl(Uw);
        if (null !== Fw) return Fw
      }
      return Uw()
    }
    const Kw = 0;

    function tw(ww) {
      const Pw = [Fw.j.ArmourAtlas, Fw.j.LifeformAtlas, Fw.j.GroupAtlas, Fw.j.BlockImage, Fw.j.Particle];
      ww.reload(Pw, (ww => {
        switch (ww.kind) {
          case Fw.j.Particle:
            return ww.index === Fw.l.Item;
          case Fw.j.LifeformAtlas:
            return ww.word !== Kw;
          default:
            return !0
        }
      }))
    }
  },
  43835: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      d: () => pw,
      h: () => Dw,
      l: () => uw
    });
    const Fw = 1e3;

    function Dw() {
      ow((() => {
        window.location.reload()
      }))
    }

    function uw() {
      return new Promise((() => {}))
    }

    function jw(ww) {
      ow((() => {
        window.location.replace(ww(window.location.href))
      }))
    }

    function pw(ww) {
      Promise.resolve().then((() => Uw(142))).then((Pw => {
        let {
          currentUrl: Uw
        } = Pw;
        jw((() => Uw.mergeSearchParamsInto(ww)))
      }), (() => {
        jw((() => ww))
      }))
    }

    function ow(ww) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Uw(2360))).then((Pw => {
        let {
          prepareForUnloadWithoutConfirmation: Uw
        } = Pw;
        try {
          Uw()
        } catch (Fw) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Fw), window.onbeforeunload = null
        }
        ww()
      }), (() => {
        window.onbeforeunload = null, ww()
      })) : ww()
    }
  },
  41143: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => nw,
      e: () => lw,
      h: () => hw,
      l: () => sw,
      m: () => Zw,
      q: () => Ww,
      r: () => Ew,
      u: () => dw,
      v: () => aw,
      x: () => Aw,
      y: () => gw
    });
    var Fw = Uw(7176);
    const Dw = 30,
      uw = 4;
    let jw = 0,
      pw = [],
      ow = !1,
      Lw = !1,
      Kw = null,
      tw = !1,
      ew = Number.NEGATIVE_INFINITY,
      Qw = [];

    function hw() {
      0 === jw && (ow = !1, Lw = !1, Kw = null, tw = !1), jw++;
      let ww = !1;
      return () => {
        ww || (ww = !0, jw--)
      }
    }

    function Ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw;
      jw + pw.length === 0 && (ow = !1);
      const Pw = {
        fps: ww
      };
      return pw.push(Pw), () => {
        const ww = pw.indexOf(Pw);
        ww >= 0 && pw.splice(ww, 1)
      }
    }

    function Zw(ww) {
      ww && !Lw && (Lw = !0, Kw = performance.now())
    }

    function gw() {
      return Kw
    }

    function Ww(ww) {
      tw = ww
    }

    function nw() {
      return tw
    }

    function sw(ww) {
      ow = ww
    }

    function aw() {
      return jw > 0
    }

    function Aw(ww) {
      return (0, Fw.e)(ww), !(jw + pw.length > 0 && (ow || ww - ew < 1e3 / Math.min(jw > 0 ? Dw : 1 / 0, ...pw.map((ww => ww.fps))) - uw)) && (ew = ww, !0)
    }

    function lw(ww) {
      return Qw.push(ww), () => {
        Qw = Qw.filter((Pw => Pw !== ww))
      }
    }

    function dw() {
      if (0 === Qw.length) return;
      const ww = Qw;
      Qw = [];
      for (const Uw of ww) try {
        Uw()
      } catch (Pw) {
        console.warn("[bloxd-previews] an after-draw callback threw", Pw)
      }
    }
  },
  43851: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Aw,
      e: () => ew,
      h: () => nw,
      k: () => aw,
      n: () => sw,
      q: () => lw
    });
    var Fw = Uw(929),
      Dw = Uw(18),
      uw = Uw(25),
      jw = Uw(5836),
      pw = Uw(1644),
      ow = Uw(38512),
      Lw = Uw(1004),
      Kw = Uw(127),
      tw = Uw(922);

    function ew() {
      var ww;
      const Pw = (0, jw.B)(),
        Uw = function(ww, Pw) {
          return {
            sampleCount: ww.antiAliasing ? 4 : 1,
            n: (0, jw.r)(ww.pixelScale, Pw),
            pixelated: (0, jw.o)(ww.pixelSmoothing)
          }
        }(Dw.d.get("clientEscMenuOptions"), Pw);
      return Uw.sampleCount > 1 && (0, ow.e)() && (Uw.sampleCount = 1), Uw.n = null !== (ww = (0, ow.o)()) && void 0 !== ww ? ww : Uw.n, Fw.k.includes((0, Kw.getSoftwareRenderer)()) && (Uw.sampleCount = 1, Uw.n = Math.max(Uw.n, (0, jw.r)(tw.q.pixelScale, Pw))), Uw
    }
    let Qw = null,
      hw = null;
    const Ew = new Set;
    let Zw = null;

    function gw() {
      for (const ww of Ew) ww()
    }

    function Ww() {
      if (null === Qw) {
        const ww = document.createElement("div");
        ww.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ww.setAttribute("aria-hidden", "true"), document.body.append(ww), hw = ww, Qw = new jw.e(ww, gw)
      }
      return Qw
    }

    function nw(ww) {
      const Pw = (0, jw.k)(),
        [Uw, Fw] = Ww().size(Pw);
      return (0, jw.g)(Uw, Fw, Pw, ww.n)
    }

    function sw(ww) {
      var Pw, Uw, Fw, Dw;
      const uw = (0, jw.k)(),
        [ow, Lw] = Ww().size(uw);
      if (ow <= 0 || Lw <= 0) return null;
      const Kw = (0, jw.g)(ow, Lw, uw, ew().n);
      return (0, jw.f)(ww, Kw), ww.style.left = `${null!==(Pw=null===(Uw=Zw)||void 0===Uw?void 0:Uw.rect.left)&&void 0!==Pw?Pw:0}px`, ww.style.top = `${null!==(Fw=null===(Dw=Zw)||void 0===Dw?void 0:Dw.rect.top)&&void 0!==Fw?Fw:0}px`, (0, pw.qb)(ww.style, Zw), Kw
    }

    function aw(ww) {
      Zw = ww, Ww(), (0, pw.hb)(hw.style, ww, ""), gw()
    }

    function Aw(ww, Pw) {
      ww.style.imageRendering = (0, jw.D)(Pw.pixelated)
    }

    function lw(ww, Pw) {
      const Uw = (0, uw.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          Aw(ww, ew()), Pw()
        })),
        Fw = (0, ow.E)(Pw),
        Dw = (0, Lw.r)(Pw);
      return Ww(), Ew.add(Pw), () => {
        Uw(), Fw(), Dw(), Ew.delete(Pw)
      }
    }
  },
  43973: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(43979),
      Dw = Uw(43969);
    const uw = new class {
      constructor(ww) {
        this.pack = ww, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ww.onWanted((() => {
          this.release()
        }))
      }
      setGame(ww) {
        if (void 0 === ww && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Pw = this.inGame();
        if (this.game = ww, this.update(), this.inGame() !== Pw)
          for (const Uw of this.gameListeners) Uw()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(ww) {
        return this.gameListeners.add(ww), () => {
          this.gameListeners.delete(ww)
        }
      }
      unwantedLeave(ww) {
        ww && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(ww) {
        null !== ww && ww === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const ww = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, ww && this.setGame(void 0)
      }
      setSettled(ww) {
        this.settle = ww, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Fw.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Dw.g)
  },
  43931: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => qw,
      e: () => Lw,
      f: () => Aw,
      g: () => Kw,
      k: () => fw,
      n: () => Qw,
      q: () => mw,
      s: () => Mw,
      v: () => zw,
      w: () => Yw
    });
    var Fw = Uw(3395),
      Dw = Uw(5790);
    const uw = 8388608,
      jw = 65536;
    const pw = 1e3,
      ow = 3e4;
    class Lw extends Error {
      constructor(ww, Pw, Uw) {
        super(`${"fetch"===ww?"fetching":"decoding"} ${Pw} failed`, Uw), this.stage = ww, this.source = Pw, this.name = "ShellImageError"
      }
    }
    async function Kw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fw.z,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return hw(await tw(ww, Pw), "string" === typeof ww ? ww : null, Uw)
    }
    async function tw(ww, Pw) {
      if ("string" !== typeof ww) return ww;
      try {
        return await Pw(ww)
      } catch (Uw) {
        throw new Lw("fetch", ww, {
          cause: Uw
        })
      }
    }
    let ew = null;

    function Qw(ww) {
      ew = ww
    }
    async function hw(ww, Pw, Uw) {
      const Fw = ew,
        Dw = null === Fw ? 0 : performance.now();
      let uw, jw = 0;
      try {
        const Pw = new Blob([ww.slice()], {
            type: "image/png"
          }),
          Dw = createImageBitmap(Pw, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Uw
          });
        jw = null === Fw ? 0 : performance.now(), uw = await Dw
      } catch (pw) {
        throw new Lw("decode", null !== Pw && void 0 !== Pw ? Pw : `${ww.byteLength} bytes`, {
          cause: pw
        })
      }
      if (null !== Fw) try {
        Fw({
          url: Pw,
          bytes: ww.byteLength,
          width: uw.width,
          height: uw.height,
          startMs: Dw,
          returnedMs: jw,
          resolvedMs: performance.now()
        })
      } catch (ow) {
        console.warn("an image decode listener threw", ow)
      }
      return uw
    }
    let Ew = null;
    const Zw = new Map;
    let gw = 1;
    const Ww = new Map,
      nw = new Map,
      sw = new Map;
    let aw = null;

    function Aw(ww) {
      var Pw;
      if (Ew = ww, null !== ww) {
        null === (Pw = ww.Q_) || void 0 === Pw || Pw.call(ww, Hw);
        for (const [Pw, Uw] of Zw) lw(ww, Pw, Uw);
        Zw.clear()
      }
    }

    function lw(ww, Pw, Uw) {
      Ww.has(Pw) && void 0 !== ww.n_ ? ww.n_(Pw, Uw) : ww.h_(Pw, Uw)
    }

    function dw(ww, Pw) {
      Ew ? lw(Ew, ww, Pw) : Zw.set(ww, Pw)
    }

    function Hw(ww) {
      const Pw = Ww.get(ww);
      void 0 === Pw || Pw.decoding || (Pw.decoding = !0, hw(Pw.bytes, Pw.url, Pw.orientation).then((Uw => {
        Pw.decoding = !1, Ww.get(ww) === Pw ? (Pw.failures = 0, dw(ww, Uw)) : Uw.close()
      }), (Uw => {
        Pw.decoding = !1, Pw.failures++, 1 === Pw.failures && console.warn(`shellImages: decoding image ${ww} again failed; trying again until it decodes`, Uw), setTimeout((() => {
          Hw(ww)
        }), Math.min(pw * 2 ** (Pw.failures - 1), ow))
      })))
    }

    function qw() {
      var ww;
      return "function" === typeof(null === (ww = Ew) || void 0 === ww ? void 0 : ww.zPw)
    }

    function Mw(ww, Pw, Uw) {
      const Fw = Ew;
      if (void 0 === (null === Fw || void 0 === Fw ? void 0 : Fw.zPw)) return null;
      const Dw = gw++;
      return Fw.zPw(Dw, Pw, Uw, ww), Dw
    }

    function mw(ww) {
      const Pw = gw++;
      return dw(Pw, ww), Pw
    }
    async function fw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw.z,
        Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        uw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (uw && "string" === typeof Pw && function() {
          if (null === aw) {
            if ("undefined" === typeof window) return !1;
            let ww = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === ww) try {
              ww = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            aw = "off" !== ww
          }
          return aw
        }()) {
        const Fw = function(ww, Pw, Uw, Fw) {
          const Dw = `${Uw} ${ww}`,
            uw = nw.get(Dw);
          if (void 0 === uw) {
            const uw = {
              key: Dw,
              holders: new Set([Fw]),
              loaded: Bw(ww, Pw, Uw, !0)
            };
            return nw.set(Dw, uw), uw.loaded.then((ww => {
              sw.set(ww.id, uw)
            }), (() => {
              nw.get(Dw) === uw && nw.delete(Dw)
            })), uw.loaded
          }
          if (uw.holders.has(Fw)) return null;
          return uw.holders.add(Fw), uw.loaded.catch((() => Bw(ww, Pw, Uw, !0)))
        }(Pw, Uw, Dw, ww);
        if (null !== Fw) return Fw
      }
      return Bw(Pw, Uw, Dw, uw)
    }
    async function Bw(ww, Pw, Uw, Fw) {
      const pw = "string" === typeof ww ? ww : null,
        ow = await tw(ww, Pw),
        Lw = await hw(ow, pw, Uw),
        {
          width: Kw,
          height: ew
        } = Lw,
        Qw = gw++;
      return Fw && Kw * ew * 4 >= ((0, Dw.g)() ? jw : uw) && Ww.set(Qw, {
        bytes: ow.slice(),
        url: pw,
        orientation: Uw,
        decoding: !1,
        failures: 0
      }), dw(Qw, Lw), {
        id: Qw,
        width: Kw,
        height: ew
      }
    }

    function zw(ww, Pw) {
      const Uw = sw.get(Pw);
      void 0 !== Uw && (!Uw.holders.delete(ww) || Uw.holders.size > 0) || Sw(Pw)
    }

    function Yw(ww) {
      const Pw = sw.get(ww);
      void 0 !== Pw && Pw.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ww} is shared: releaseHeldImage releases it once its last holder does`) : Sw(ww)
    }

    function Sw(ww) {
      var Pw;
      const Uw = sw.get(ww);
      void 0 !== Uw && (sw.delete(ww), nw.get(Uw.key) === Uw && nw.delete(Uw.key)), Ww.delete(ww);
      const Fw = Zw.get(ww);
      if (Fw) return Fw.close(), void Zw.delete(ww);
      null === (Pw = Ew) || void 0 === Pw || Pw.A_(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);