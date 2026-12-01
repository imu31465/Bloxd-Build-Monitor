export const id = 259;
export const ids = [259];
export const modules = {
  43579: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      f: () => Kr
    });
    var pr = tr(2531),
      sr = tr(1190);

    function Kr(rr, Lr) {
      return null !== rr.gameSource && (0, pr.l)(Lr, rr.gameSource)
    }

    function Cr(rr, Lr) {
      if (null === rr.gameSource || "" === rr.gameSource || null === Lr) return !0;
      const tr = (0, sr.g)(Lr) ? (0, sr.m)(Lr) : null;
      return null !== tr && Kr(rr, tr)
    }
  },
  43551: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(663),
      sr = tr(43555),
      Kr = tr(38473);
    async function Cr(rr) {
      const Lr = await (0, sr.i)({
        Helmet: tr(40201),
        Chestplate: tr(40203),
        Gauntlets: tr(40219),
        Leggings: tr(40212),
        Boots: tr(40217)
      } [pr.d[rr]]);
      try {
        return (0, Kr.q)(Lr)
      } finally {
        Lr.close()
      }
    }
    const br = new class {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr.m;
        this.decode = rr, this.register = Lr, this.decoded = new Map
      }
      warm() {
        for (let rr = 0; rr < pr.d.length; rr++) this.part(rr).catch((Lr => {
          console.warn(`The grayscale armour ${pr.d[rr]} image didn't decode ahead of use`, Lr)
        }))
      }
      async load(rr, Lr) {
        const {
          width: tr,
          height: Kr,
          pixels: Cr
        } = await this.part(rr), br = new ImageData(function(rr, Lr) {
          const tr = new Uint8ClampedArray(rr.length);
          for (let pr = 0; pr < rr.length; pr += 4) tr[pr] = Math.round(rr[pr] * Lr[0] / 255), tr[pr + 1] = Math.round(rr[pr + 1] * Lr[1] / 255), tr[pr + 2] = Math.round(rr[pr + 2] * Lr[2] / 255), tr[pr + 3] = rr[pr + 3];
          return tr
        }(Cr, function(rr) {
          return [rr >>> 16 & 255, rr >>> 8 & 255, 255 & rr]
        }(Lr)), tr, Kr);
        let kr;
        try {
          kr = await createImageBitmap(br, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (Sr) {
          throw new sr.e("decode", `grayscale armour ${pr.d[rr]}`, {
            cause: Sr
          })
        }
        return {
          id: this.register(kr),
          width: tr,
          height: Kr
        }
      }
      part(rr) {
        const Lr = this.decoded.get(rr);
        if (void 0 !== Lr) return Lr;
        const tr = this.decode(rr).catch((Lr => {
          throw this.decoded.delete(rr), Lr instanceof sr.e ? Lr : new sr.e("decode", `grayscale armour ${pr.d[rr]}`, {
            cause: Lr
          })
        }));
        return this.decoded.set(rr, tr), tr
      }
    }
  },
  43544: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      g: () => er,
      j: () => Rr,
      m: () => Nr,
      p: () => ar
    });
    var pr = tr(38463),
      sr = tr(43551),
      Kr = tr(43555);
    const Cr = 396,
      br = 1,
      kr = 2,
      Sr = 3,
      Rr = {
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
      Nr = {
        File: 0,
        Item: 1
      },
      yr = 0,
      qr = 1,
      Br = 2;

    function ar(rr) {
      const Lr = (0, pr.m)();
      Lr.catch((() => {}));
      let sr = null;
      return {
        glbUrl: rr,
        lifeformAtlasUrl: async rr => (await Lr).lifeformAtlasUrl(rr),
        armourAtlasUrl: async () => (await tr.e(250).then((() => tr(36146)))).armourAtlasUrl,
        capeUrl: async rr => (await Lr).capeUrl(rr),
        attachmentImageUrl: async rr => (await Lr).attachmentImageUrl(rr),
        blockImageUrl: async rr => (await Lr).blockImageUrl(rr),
        groupAtlasUrl: async rr => (await Lr).groupAtlasUrl(rr),
        particleTextureUrl: async rr => (await Lr).particleTextureUrl(rr),
        particleItemUrl: async rr => (sr ??= tr.e(48).then((() => tr(55903))).catch((rr => {
          throw sr = null, rr
        })), (await sr).particleItemUrl(rr))
      }
    }
    class er {
      constructor(rr, Lr) {
        var tr, Cr, br, kr;
        let Sr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = rr, this.onFailure = Lr, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.oB = !1, this.load = null !== (tr = Sr.load) && void 0 !== tr ? tr : (rr, Lr, tr) => (0, Kr.l)(rr, Sr.fetchImage, Lr, tr), this.release = null !== (Cr = Sr.release) && void 0 !== Cr ? Cr : Kr.n, this.fetchFile = null !== (br = Sr.fetchFile) && void 0 !== br ? br : rr => (0, pr.i)(rr), this.greyscaleArmour = null !== (kr = Sr.greyscaleArmour) && void 0 !== kr ? kr : sr.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(rr, Lr) {
        this.glbWrittenImages.set(rr, cr(Lr))
      }
      glbTaken(rr, Lr) {
        const tr = this.glbWrittenImages.get(rr);
        this.glbWrittenImages.delete(rr), Lr && this.setGlbImages(rr, void 0 !== tr && tr.length > 0 ? tr : void 0)
      }
      setGlbImages(rr, Lr) {
        var tr;
        this.glbTakenCount.set(rr, (null !== (tr = this.glbTakenCount.get(rr)) && void 0 !== tr ? tr : 0) + 1), void 0 === Lr ? this.glbImages.delete(rr) : this.glbImages.set(rr, Lr);
        const pr = [];
        for (const {
            key: sr
          }
          of this.loading.values()) sr.kind === Rr.Glb && sr.word === rr && pr.push(sr);
        for (let sr = this.ready.length - 1; sr >= 0; sr--) {
          const {
            key: Lr,
            id: tr
          } = this.ready[sr];
          Lr.kind === Rr.Glb && Lr.word === rr && (this.ready.splice(sr, 1), null !== tr && (this.answered.delete(tr), this.release(tr)), pr.push(Lr))
        }
        this.loadAgain(pr)
      }
      onEvent(rr) {
        if (this.oB) return;
        const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
        for (let tr = 0; tr + 8 <= rr.byteLength; tr += 8) {
          const rr = Lr.getUint8(tr),
            pr = Lr.getUint32(tr + 4, !0);
          if (rr === Sr) {
            this.answered.delete(pr), this.release(pr);
            continue
          }
          const sr = {
            kind: Lr.getUint8(tr + 1),
            index: Lr.getUint8(tr + 2),
            word: pr
          };
          rr === br ? this.want(sr) : rr === kr && this.loading.delete(Zr(sr))
        }
      }
      reload(rr, Lr) {
        const tr = tr => rr.includes(tr.kind) && (void 0 === Lr || Lr(tr)),
          pr = new Map;
        for (const sr of this.answered.values()) tr(sr) && pr.set(Zr(sr), sr);
        for (const [sr, {
            key: Kr
          }] of this.loading) tr(Kr) && pr.set(sr, Kr);
        this.loadAgain(pr.values())
      }
      loadAgain(rr) {
        for (const Lr of rr) this.loading.delete(Zr(Lr)), this.want(Lr)
      }
      drain(rr) {
        if (null !== rr)
          for (; this.ready.length > 0;) {
            if (!rr(Cr, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.oB = !0, this.loading.clear(), this.ready.length = 0;
        for (const rr of this.answered.keys()) this.release(rr);
        this.answered.clear()
      }
      want(rr) {
        const Lr = Zr(rr);
        if (this.loading.has(Lr)) return;
        const tr = {
          key: rr
        };
        this.loading.set(Lr, tr), this.loadKey(rr).then((pr => {
          this.oB || this.loading.get(Lr) !== tr ? this.release(pr.id) : (this.loading.delete(Lr), this.answered.set(pr.id, rr), this.ready.push({
            record: wr(rr, yr, pr),
            key: rr,
            id: pr.id
          }))
        }), (pr => {
          if (this.oB || this.loading.get(Lr) !== tr) return;
          this.loading.delete(Lr), this.onFailure({
            key: rr,
            error: pr
          });
          const sr = pr instanceof Kr.e && "decode" === pr.stage ? qr : Br;
          this.ready.push({
            record: wr(rr, sr, null),
            key: rr,
            id: null
          })
        }))
      }
      async loadKey(rr) {
        switch (rr.kind) {
          case Rr.Glb:
            return this.load(await this.glbImage(rr), "none");
          case Rr.LifeformAtlas:
            return this.load(vr(await this.sources.lifeformAtlasUrl(rr.word), rr), "none", !0);
          case Rr.ArmourAtlas:
            return this.load(vr(await this.sources.armourAtlasUrl(), rr), "none");
          case Rr.Cape:
            return this.load(vr(await this.sources.capeUrl(rr.word), rr), "none");
          case Rr.AttachmentImage:
            return this.load(vr(await this.sources.attachmentImageUrl(rr.word), rr), "none");
          case Rr.GroupAtlas:
            return this.load(vr(await this.sources.groupAtlasUrl(rr.word), rr), "none");
          case Rr.BlockImage:
            return this.load(vr(await this.sources.blockImageUrl(rr.word), rr), "none");
          case Rr.Particle: {
            const Lr = await (rr.index === Nr.Item ? this.sources.particleItemUrl(rr.word) : this.sources.particleTextureUrl(rr.word));
            return this.load(vr(Lr, rr), "flipY")
          }
          case Rr.GreyscaleArmour:
            return this.greyscaleArmour.load(rr.index, rr.word);
          default:
            throw new Kr.e("fetch", `image kind ${rr.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(rr) {
        var Lr;
        let tr = this.glbImages.get(rr.word);
        if (void 0 === tr) {
          const Lr = this.glbTakenCount.get(rr.word),
            pr = vr(await this.sources.glbUrl(rr.word), rr);
          try {
            tr = cr(await this.fetchFile(pr))
          } catch (sr) {
            throw new Kr.e("fetch", pr, {
              cause: sr
            })
          }
          this.glbTakenCount.get(rr.word) === Lr && this.glbImages.set(rr.word, tr)
        }
        const pr = null === (Lr = tr) || void 0 === Lr ? void 0 : Lr[rr.index];
        if (!pr) throw new Kr.e("decode", `image ${rr.index} of file ${2147483647&rr.word}`, {
          cause: null
        });
        return pr
      }
    }

    function Zr(rr) {
      let {
        kind: Lr,
        index: tr,
        word: pr
      } = rr;
      return `${Lr}:${tr}:${pr}`
    }

    function vr(rr, Lr) {
      if (null === rr) throw new Kr.e("fetch", `no URL for image ${Zr(Lr)}`, {
        cause: null
      });
      return rr
    }

    function wr(rr, Lr, tr) {
      var pr, sr, Kr;
      const Cr = new Uint8Array(16),
        br = new DataView(Cr.buffer);
      return br.setUint8(0, rr.kind), br.setUint8(1, rr.index), br.setUint8(2, Lr), br.setUint32(4, rr.word, !0), br.setUint32(8, null !== (pr = null === tr || void 0 === tr ? void 0 : tr.id) && void 0 !== pr ? pr : 0, !0), br.setUint16(12, Math.min(null !== (sr = null === tr || void 0 === tr ? void 0 : tr.width) && void 0 !== sr ? sr : 0, 65535), !0), br.setUint16(14, Math.min(null !== (Kr = null === tr || void 0 === tr ? void 0 : tr.height) && void 0 !== Kr ? Kr : 0, 65535), !0), Cr
    }
    const xr = 1179937895,
      jr = 1313821514,
      gr = 5130562;

    function cr(rr) {
      var Lr;
      const tr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
      if (rr.byteLength < 20 || tr.getUint32(0, !0) !== xr || tr.getUint32(16, !0) !== jr) return [];
      let pr, sr = 20 + tr.getUint32(12, !0);
      try {
        pr = JSON.parse((new TextDecoder).decode(rr.subarray(20, sr)))
      } catch {
        return []
      }
      for (; sr + 8 <= rr.byteLength && tr.getUint32(sr + 4, !0) !== gr;) sr += 8 + tr.getUint32(sr, !0);
      const Kr = null !== (Lr = pr.images) && void 0 !== Lr ? Lr : [];
      if (0 === Kr.length || sr + 8 > rr.byteLength) return Kr.map((() => null));
      const Cr = rr.subarray(sr + 8, Math.min(rr.byteLength, sr + 8 + tr.getUint32(sr, !0)));
      return Kr.map((rr => {
        var Lr, tr, sr;
        const Kr = void 0 === rr.bufferView || null === (Lr = pr.bufferViews) || void 0 === Lr ? void 0 : Lr[rr.bufferView];
        if (!Kr || 0 !== (null !== (tr = Kr.buffer) && void 0 !== tr ? tr : 0) || void 0 === Kr.byteLength) return null;
        const br = null !== (sr = Kr.byteOffset) && void 0 !== sr ? sr : 0,
          kr = br + Kr.byteLength;
        return kr <= Cr.byteLength ? Cr.slice(br, kr) : null
      }))
    }
  },
  43563: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr,
      f: () => Kr,
      i: () => Nr,
      m: () => Cr
    });
    var pr = tr(43544),
      sr = tr(38463);
    const Kr = new class {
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
        const Lr = void 0 !== this.session && void 0 === rr;
        if (this.change((() => {
            this.session = rr
          })), Lr)
          for (const tr of [...this.pageListeners]) tr()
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
        const Lr = this.current;
        if (rr(), this.current !== Lr)
          for (const tr of this.listeners) tr()
      }
    };

    function Cr(rr, Lr) {
      return {
        ...rr,
        armourAtlasUrl: () => {
          var tr, pr;
          return null !== (tr = null === (pr = Lr()) || void 0 === pr ? void 0 : pr.armourAtlasUrl()) && void 0 !== tr ? tr : rr.armourAtlasUrl()
        },
        lifeformAtlasUrl: tr => kr(Lr(), (rr => rr.LIFEFORM_ATLAS_PATHS[tr]), (() => rr.lifeformAtlasUrl(tr))),
        groupAtlasUrl: tr => kr(Lr(), (rr => rr.GROUP_ATLAS_PATHS[tr]), (() => rr.groupAtlasUrl(tr))),
        particleItemUrl: pr => Sr(Lr(), (async () => {
          const rr = await tr.e(48).then((() => tr(55903))).catch((() => null));
          return (null === rr || void 0 === rr ? void 0 : rr.particleItemSprite(pr)) || null
        }), (() => rr.particleItemUrl(pr))),
        blockImageUrl: tr => Sr(Lr(), (async () => {
          var rr, Lr;
          return null !== (rr = null === (Lr = await br()) || void 0 === Lr ? void 0 : Lr.blockImageName(tr)) && void 0 !== rr ? rr : null
        }), (() => rr.blockImageUrl(tr)))
      }
    }

    function br() {
      return (0, sr.m)().catch((() => null))
    }

    function kr(rr, Lr, tr) {
      return Sr(rr, (async () => {
        var rr;
        const tr = await br(),
          pr = null === tr ? null : Lr(tr),
          sr = null !== (rr = null === pr || void 0 === pr ? void 0 : pr.slice(pr.lastIndexOf("/") + 1)) && void 0 !== rr ? rr : null;
        return "Player_Atlas" === sr ? null : sr
      }), tr)
    }
    async function Sr(rr, Lr, tr) {
      if (null !== rr) {
        const tr = await Lr(),
          pr = null === tr ? null : rr.textureUrl(tr);
        if (null !== pr) return pr
      }
      return tr()
    }
    const Rr = 0;

    function Nr(rr) {
      const Lr = [pr.j.ArmourAtlas, pr.j.LifeformAtlas, pr.j.GroupAtlas, pr.j.BlockImage, pr.j.Particle];
      rr.reload(Lr, (rr => {
        switch (rr.kind) {
          case pr.j.Particle:
            return rr.index === pr.m.Item;
          case pr.j.LifeformAtlas:
            return rr.word !== Rr;
          default:
            return !0
        }
      }))
    }
  },
  43490: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      c: () => br,
      e: () => sr,
      f: () => Kr
    });
    const pr = 1e3;

    function sr() {
      kr((() => {
        window.location.reload()
      }))
    }

    function Kr() {
      return new Promise((() => {}))
    }

    function Cr(rr) {
      kr((() => {
        window.location.replace(rr(window.location.href))
      }))
    }

    function br(rr) {
      Promise.resolve().then((() => tr(120))).then((Lr => {
        let {
          currentUrl: tr
        } = Lr;
        Cr((() => tr.mergeSearchParamsInto(rr)))
      }), (() => {
        Cr((() => rr))
      }))
    }

    function kr(rr) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => tr(1995))).then((Lr => {
        let {
          prepareForUnloadWithoutConfirmation: tr
        } = Lr;
        try {
          tr()
        } catch (pr) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", pr), window.onbeforeunload = null
        }
        rr()
      }), (() => {
        window.onbeforeunload = null, rr()
      })) : rr()
    }
  },
  43466: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => kr,
      e: () => Sr
    });
    var pr = tr(38103),
      sr = tr(43447),
      Kr = tr(5491),
      Cr = tr(346),
      br = tr(38308);
    async function kr(rr, Lr) {
      return await Promise.all([(0, Kr.k)(void 0, !0), (0, Cr.l)()]), (0, pr.m)(rr, sr.c, {
        ...Lr,
        memoryMaximumBytes: (0, br.l)()
      })
    }
    async function Sr() {
      return await (0, Kr.k)(void 0, !0), (0, pr.p)((0, br.l)())
    }
  },
  38125: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      g: () => Rr,
      k: () => qr,
      l: () => Nr,
      p: () => Zr,
      q: () => Br,
      t: () => ar,
      w: () => yr
    });
    const pr = 30,
      sr = 4;
    let Kr = 0,
      Cr = !1,
      br = !1,
      kr = Number.NEGATIVE_INFINITY,
      Sr = [];

    function Rr() {
      0 === Kr && (Cr = !1, br = !1), Kr++;
      let rr = !1;
      return () => {
        rr || (rr = !0, Kr--)
      }
    }

    function Nr(rr) {
      rr && (br = !0)
    }

    function yr() {
      return br
    }

    function qr(rr) {
      Cr = rr
    }

    function Br() {
      return Kr > 0
    }

    function ar(rr) {
      return !(Kr > 0 && (Cr || rr - kr < 1e3 / pr - sr)) && (kr = rr, !0)
    }

    function er(rr) {
      return Sr.push(rr), () => {
        Sr = Sr.filter((Lr => Lr !== rr))
      }
    }

    function Zr() {
      if (0 === Sr.length) return;
      const rr = Sr;
      Sr = [];
      for (const tr of rr) try {
        tr()
      } catch (Lr) {
        console.warn("[bloxd-previews] an after-draw callback threw", Lr)
      }
    }
  },
  43496: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => gr,
      f: () => yr,
      h: () => wr,
      k: () => jr,
      l: () => xr,
      p: () => cr
    });
    var pr = tr(174),
      sr = tr(26),
      Kr = tr(33),
      Cr = tr(4295),
      br = tr(1437),
      kr = tr(35855),
      Sr = tr(314),
      Rr = tr(107),
      Nr = tr(170);

    function yr() {
      var rr;
      const Lr = (0, Cr.I)(),
        tr = function(rr, Lr) {
          return {
            sampleCount: rr.antiAliasing ? 4 : 1,
            n: (0, Cr.x)(rr.pixelScale, Lr),
            pixelated: (0, Cr.v)(rr.pixelSmoothing)
          }
        }(sr.d.get("clientEscMenuOptions"), Lr);
      return tr.sampleCount > 1 && (0, kr.e)() && (tr.sampleCount = 1), tr.n = null !== (rr = (0, kr.r)()) && void 0 !== rr ? rr : tr.n, pr.j.includes((0, Rr.getSoftwareRenderer)()) && (tr.sampleCount = 1, tr.n = Math.max(tr.n, (0, Cr.x)(Nr.w.pixelScale, Lr))), tr
    }
    let qr = null,
      Br = null;
    const ar = new Set;
    let er = null;

    function Zr() {
      for (const rr of ar) rr()
    }

    function vr() {
      if (null === qr) {
        const rr = document.createElement("div");
        rr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", rr.setAttribute("aria-hidden", "true"), document.body.append(rr), Br = rr, qr = new Cr.c(rr, Zr)
      }
      return qr
    }

    function wr(rr) {
      const Lr = (0, Cr.k)(),
        [tr, pr] = vr().size(Lr);
      return (0, Cr.g)(tr, pr, Lr, rr.n)
    }

    function xr(rr) {
      var Lr, tr, pr, sr;
      const Kr = (0, Cr.k)(),
        [kr, Sr] = vr().size(Kr);
      if (kr <= 0 || Sr <= 0) return null;
      const Rr = (0, Cr.g)(kr, Sr, Kr, yr().n);
      return (0, Cr.f)(rr, Rr), rr.style.left = `${null!==(Lr=null===(tr=er)||void 0===tr?void 0:tr.rect.left)&&void 0!==Lr?Lr:0}px`, rr.style.top = `${null!==(pr=null===(sr=er)||void 0===sr?void 0:sr.rect.top)&&void 0!==pr?pr:0}px`, (0, br.ab)(rr.style, er), Rr
    }

    function jr(rr) {
      er = rr, vr(), (0, br.X)(Br.style, rr, ""), Zr()
    }

    function gr(rr, Lr) {
      rr.style.imageRendering = (0, Cr.M)(Lr.pixelated)
    }

    function cr(rr, Lr) {
      const tr = (0, Kr.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          gr(rr, yr()), Lr()
        })),
        pr = (0, kr.A)(Lr),
        sr = (0, Sr.p)(Lr);
      return vr(), ar.add(Lr), () => {
        tr(), pr(), sr(), ar.delete(Lr)
      }
    }
  },
  43572: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(43579),
      sr = tr(43563);
    const Kr = new class {
      constructor(rr) {
        this.pack = rr, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, rr.onWanted((() => {
          this.release()
        }))
      }
      setGame(rr) {
        if (void 0 === rr && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Lr = this.inGame();
        if (this.game = rr, this.update(), this.inGame() !== Lr)
          for (const tr of this.gameListeners) tr()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, pr.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(sr.f)
  },
  43555: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      h: () => ar,
      i: () => kr,
      l: () => xr,
      m: () => wr,
      n: () => jr
    });
    var pr = tr(2627);
    const sr = 8388608,
      Kr = 1e3,
      Cr = 3e4;
    class br extends Error {
      constructor(rr, Lr, tr) {
        super(`${"fetch"===rr?"fetching":"decoding"} ${Lr} failed`, tr), this.stage = rr, this.source = Lr, this.name = "ShellImageError"
      }
    }
    async function kr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.E,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Rr(await Sr(rr, Lr), "string" === typeof rr ? rr : null, tr)
    }
    async function Sr(rr, Lr) {
      if ("string" !== typeof rr) return rr;
      try {
        return await Lr(rr)
      } catch (tr) {
        throw new br("fetch", rr, {
          cause: tr
        })
      }
    }
    async function Rr(rr, Lr, tr) {
      try {
        const Lr = new Blob([rr.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Lr, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: tr
        })
      } catch (pr) {
        throw new br("decode", null !== Lr && void 0 !== Lr ? Lr : `${rr.byteLength} bytes`, {
          cause: pr
        })
      }
    }
    let Nr = null;
    const yr = new Map;
    let qr = 1;
    const Br = new Map;

    function ar(rr) {
      var Lr;
      if (Nr = rr, null !== rr) {
        null === (Lr = rr.rCr) || void 0 === Lr || Lr.call(rr, vr);
        for (const [Lr, tr] of yr) er(rr, Lr, tr);
        yr.clear()
      }
    }

    function er(rr, Lr, tr) {
      Br.has(Lr) && void 0 !== rr.sCr ? rr.sCr(Lr, tr) : rr.LCr(Lr, tr)
    }

    function Zr(rr, Lr) {
      Nr ? er(Nr, rr, Lr) : yr.set(rr, Lr)
    }

    function vr(rr) {
      const Lr = Br.get(rr);
      void 0 === Lr || Lr.decoding || (Lr.decoding = !0, Rr(Lr.bytes, Lr.url, Lr.orientation).then((tr => {
        Lr.decoding = !1, Br.get(rr) === Lr ? (Lr.failures = 0, Zr(rr, tr)) : tr.close()
      }), (tr => {
        Lr.decoding = !1, Lr.failures++, 1 === Lr.failures && console.warn(`shellImages: decoding image ${rr} again failed; trying again until it decodes`, tr), setTimeout((() => {
          vr(rr)
        }), Math.min(Kr * 2 ** (Lr.failures - 1), Cr))
      })))
    }

    function wr(rr) {
      const Lr = qr++;
      return Zr(Lr, rr), Lr
    }
    async function xr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.E,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        Kr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Cr = "string" === typeof rr ? rr : null,
        br = await Sr(rr, Lr),
        kr = await Rr(br, Cr, tr),
        {
          width: Nr,
          height: yr
        } = kr,
        ar = qr++;
      return Kr && Nr * yr * 4 >= sr && Br.set(ar, {
        bytes: br.slice(),
        url: Cr,
        orientation: tr,
        decoding: !1,
        failures: 0
      }), Zr(ar, kr), {
        id: ar,
        width: Nr,
        height: yr
      }
    }

    function jr(rr) {
      var Lr;
      Br.delete(rr);
      const tr = yr.get(rr);
      if (tr) return tr.close(), void yr.delete(rr);
      null === (Lr = Nr) || void 0 === Lr || Lr.KCr(rr)
    }
  },
  43462: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_models_bg.dad78c9774691eaa2d35.wasm"
  },
  43454: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_workers_bg.112633cd7cdf091dfa47.wasm"
  },
  40217: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  40203: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  40219: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  40201: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  40212: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43447: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      c: () => pr
    });
    const pr = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new tr.U(tr(43454))
      }
    };
    const sr = {
      name: "bloxd_wasm_models",
      url: function() {
        return new tr.U(tr(43462))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);