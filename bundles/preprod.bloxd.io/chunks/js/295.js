export const id = 295;
export const ids = [295];
export const modules = {
  43186: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      f: () => zp
    });
    var Zp = gp(2994),
      Tp = gp(792);

    function zp(pp, op) {
      return null !== pp.gameSource && (0, Zp.m)(op, pp.gameSource)
    }

    function Op(pp, op) {
      if (null === pp.gameSource || "" === pp.gameSource || null === op) return !0;
      const gp = (0, Tp.l)(op) ? (0, Tp.t)(op) : null;
      return null !== gp && zp(pp, gp)
    }
  },
  43129: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp
    });
    var Zp = gp(767),
      Tp = gp(43132),
      zp = gp(40992);
    async function Op(pp) {
      const op = await (0, Tp.h)({
        Helmet: gp(43141),
        Chestplate: gp(43143),
        Gauntlets: gp(43152),
        Leggings: gp(43161),
        Boots: gp(43169)
      } [Zp.d[pp]]);
      try {
        return (0, zp.q)(op)
      } finally {
        op.close()
      }
    }
    const Dp = new class {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp.m;
        this.decode = pp, this.register = op, this.decoded = new Map
      }
      warm() {
        for (let pp = 0; pp < Zp.d.length; pp++) this.part(pp).catch((op => {
          console.warn(`The grayscale armour ${Zp.d[pp]} image didn't decode ahead of use`, op)
        }))
      }
      async load(pp, op) {
        const {
          width: gp,
          height: zp,
          pixels: Op
        } = await this.part(pp), Dp = new ImageData(function(pp, op) {
          const gp = new Uint8ClampedArray(pp.length);
          for (let Zp = 0; Zp < pp.length; Zp += 4) gp[Zp] = Math.round(pp[Zp] * op[0] / 255), gp[Zp + 1] = Math.round(pp[Zp + 1] * op[1] / 255), gp[Zp + 2] = Math.round(pp[Zp + 2] * op[2] / 255), gp[Zp + 3] = pp[Zp + 3];
          return gp
        }(Op, function(pp) {
          return [pp >>> 16 & 255, pp >>> 8 & 255, 255 & pp]
        }(op)), gp, zp);
        let ap;
        try {
          ap = await createImageBitmap(Dp, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (Bp) {
          throw new Tp.d("decode", `grayscale armour ${Zp.d[pp]}`, {
            cause: Bp
          })
        }
        return {
          id: this.register(ap),
          width: gp,
          height: zp
        }
      }
      part(pp) {
        const op = this.decoded.get(pp);
        if (void 0 !== op) return op;
        const gp = this.decode(pp).catch((op => {
          throw this.decoded.delete(pp), op instanceof Tp.d ? op : new Tp.d("decode", `grayscale armour ${Zp.d[pp]}`, {
            cause: op
          })
        }));
        return this.decoded.set(pp, gp), gp
      }
    }
  },
  43120: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      g: () => Up,
      h: () => lp,
      j: () => bp,
      n: () => ip
    });
    var Zp = gp(40980),
      Tp = gp(40976),
      zp = gp(43129),
      Op = gp(43132);
    const Dp = 396,
      ap = 1,
      Bp = 2,
      Ip = 3,
      lp = {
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
      bp = {
        File: 0,
        Item: 1
      },
      jp = 0,
      qp = 1,
      Cp = 2;

    function ip(pp) {
      const op = (0, Zp.p)();
      op.catch((() => {}));
      let Tp = null;
      return {
        glbUrl: pp,
        lifeformAtlasUrl: async pp => (await op).lifeformAtlasUrl(pp),
        armourAtlasUrl: async () => (await gp.e(10).then((() => gp(38640)))).armourAtlasUrl,
        capeUrl: async pp => (await op).capeUrl(pp),
        attachmentImageUrl: async pp => (await op).attachmentImageUrl(pp),
        blockImageUrl: async pp => (await op).blockImageUrl(pp),
        groupAtlasUrl: async pp => (await op).groupAtlasUrl(pp),
        particleTextureUrl: async pp => (await op).particleTextureUrl(pp),
        particleItemUrl: async pp => (Tp ??= gp.e(50).then((() => gp(55627))).catch((pp => {
          throw Tp = null, pp
        })), (await Tp).particleItemUrl(pp))
      }
    }
    class Up {
      constructor(pp, op) {
        var gp, Dp, ap, Bp, Ip;
        let lp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = pp, this.onFailure = op, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Eb = !1;
        const bp = null !== (gp = lp.pace) && void 0 !== gp ? gp : Tp.g,
          jp = null !== (Dp = lp.load) && void 0 !== Dp ? Dp : (pp, op, gp) => (0, Op.i)(this, pp, lp.fetchImage, op, gp);
        this.load = (pp, op, gp) => bp((() => jp(pp, op, gp))), this.release = null !== (ap = lp.release) && void 0 !== ap ? ap : pp => {
          (0, Op.p)(this, pp)
        }, this.fetchFile = null !== (Bp = lp.fetchFile) && void 0 !== Bp ? Bp : pp => (0, Zp.j)(pp), this.greyscaleArmour = null !== (Ip = lp.greyscaleArmour) && void 0 !== Ip ? Ip : zp.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(pp, op) {
        this.glbWrittenImages.set(pp, Fp(op))
      }
      glbTaken(pp, op) {
        const gp = this.glbWrittenImages.get(pp);
        this.glbWrittenImages.delete(pp), op && this.setGlbImages(pp, void 0 !== gp && gp.length > 0 ? gp : void 0)
      }
      setGlbImages(pp, op) {
        var gp;
        this.glbTakenCount.set(pp, (null !== (gp = this.glbTakenCount.get(pp)) && void 0 !== gp ? gp : 0) + 1), void 0 === op ? this.glbImages.delete(pp) : this.glbImages.set(pp, op);
        const Zp = [];
        for (const {
            key: Tp
          }
          of this.loading.values()) Tp.kind === lp.Glb && Tp.word === pp && Zp.push(Tp);
        for (let Tp = this.ready.length - 1; Tp >= 0; Tp--) {
          const {
            key: op,
            id: gp
          } = this.ready[Tp];
          op.kind === lp.Glb && op.word === pp && (this.ready.splice(Tp, 1), null !== gp && (this.answered.delete(gp), this.release(gp)), Zp.push(op))
        }
        this.loadAgain(Zp)
      }
      onEvent(pp) {
        if (this.Eb) return;
        const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
        for (let gp = 0; gp + 8 <= pp.byteLength; gp += 8) {
          const pp = op.getUint8(gp),
            Zp = op.getUint32(gp + 4, !0);
          if (pp === Ip) {
            this.answered.delete(Zp), this.release(Zp);
            continue
          }
          const Tp = {
            kind: op.getUint8(gp + 1),
            index: op.getUint8(gp + 2),
            word: Zp
          };
          pp === ap ? this.want(Tp) : pp === Bp && this.loading.delete(rp(Tp))
        }
      }
      reload(pp, op) {
        const gp = gp => pp.includes(gp.kind) && (void 0 === op || op(gp)),
          Zp = new Map;
        for (const Tp of this.answered.values()) gp(Tp) && Zp.set(rp(Tp), Tp);
        for (const [Tp, {
            key: zp
          }] of this.loading) gp(zp) && Zp.set(Tp, zp);
        this.loadAgain(Zp.values())
      }
      loadAgain(pp) {
        for (const op of pp) this.loading.delete(rp(op)), this.want(op)
      }
      drain(pp) {
        if (null !== pp)
          for (; this.ready.length > 0;) {
            if (!pp(Dp, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Eb = !0, this.loading.clear(), this.ready.length = 0;
        for (const pp of this.answered.keys()) this.release(pp);
        this.answered.clear()
      }
      want(pp) {
        const op = rp(pp);
        if (this.loading.has(op)) return;
        const gp = {
          key: pp
        };
        this.loading.set(op, gp), this.loadKey(pp).then((Zp => {
          this.Eb || this.loading.get(op) !== gp ? this.release(Zp.id) : (this.loading.delete(op), this.answered.set(Zp.id, pp), this.ready.push({
            record: Vp(pp, jp, Zp),
            key: pp,
            id: Zp.id
          }))
        }), (Zp => {
          if (this.Eb || this.loading.get(op) !== gp) return;
          this.loading.delete(op), this.onFailure({
            key: pp,
            error: Zp
          });
          const Tp = Zp instanceof Op.d && "decode" === Zp.stage ? qp : Cp;
          this.ready.push({
            record: Vp(pp, Tp, null),
            key: pp,
            id: null
          })
        }))
      }
      async loadKey(pp) {
        switch (pp.kind) {
          case lp.Glb:
            return this.load(await this.glbImage(pp), "none");
          case lp.LifeformAtlas:
            return this.load(dp(await this.sources.lifeformAtlasUrl(pp.word), pp), "none", !0);
          case lp.ArmourAtlas:
            return this.load(dp(await this.sources.armourAtlasUrl(), pp), "none");
          case lp.Cape:
            return this.load(dp(await this.sources.capeUrl(pp.word), pp), "none");
          case lp.AttachmentImage:
            return this.load(dp(await this.sources.attachmentImageUrl(pp.word), pp), "none");
          case lp.GroupAtlas:
            return this.load(dp(await this.sources.groupAtlasUrl(pp.word), pp), "none");
          case lp.BlockImage:
            return this.load(dp(await this.sources.blockImageUrl(pp.word), pp), "none");
          case lp.Particle: {
            const op = await (pp.index === bp.Item ? this.sources.particleItemUrl(pp.word) : this.sources.particleTextureUrl(pp.word));
            return this.load(dp(op, pp), "flipY")
          }
          case lp.GreyscaleArmour:
            return this.greyscaleArmour.load(pp.index, pp.word);
          default:
            throw new Op.d("fetch", `image kind ${pp.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(pp) {
        var op;
        let gp = this.glbImages.get(pp.word);
        if (void 0 === gp) {
          const op = this.glbTakenCount.get(pp.word),
            Zp = dp(await this.sources.glbUrl(pp.word), pp);
          try {
            gp = Fp(await this.fetchFile(Zp))
          } catch (Tp) {
            throw new Op.d("fetch", Zp, {
              cause: Tp
            })
          }
          this.glbTakenCount.get(pp.word) === op && this.glbImages.set(pp.word, gp)
        }
        const Zp = null === (op = gp) || void 0 === op ? void 0 : op[pp.index];
        if (!Zp) throw new Op.d("decode", `image ${pp.index} of file ${2147483647&pp.word}`, {
          cause: null
        });
        return Zp
      }
    }

    function rp(pp) {
      let {
        kind: op,
        index: gp,
        word: Zp
      } = pp;
      return `${op}:${gp}:${Zp}`
    }

    function dp(pp, op) {
      if (null === pp) throw new Op.d("fetch", `no URL for image ${rp(op)}`, {
        cause: null
      });
      return pp
    }

    function Vp(pp, op, gp) {
      var Zp, Tp, zp;
      const Op = new Uint8Array(16),
        Dp = new DataView(Op.buffer);
      return Dp.setUint8(0, pp.kind), Dp.setUint8(1, pp.index), Dp.setUint8(2, op), Dp.setUint32(4, pp.word, !0), Dp.setUint32(8, null !== (Zp = null === gp || void 0 === gp ? void 0 : gp.id) && void 0 !== Zp ? Zp : 0, !0), Dp.setUint16(12, Math.min(null !== (Tp = null === gp || void 0 === gp ? void 0 : gp.width) && void 0 !== Tp ? Tp : 0, 65535), !0), Dp.setUint16(14, Math.min(null !== (zp = null === gp || void 0 === gp ? void 0 : gp.height) && void 0 !== zp ? zp : 0, 65535), !0), Op
    }
    const vp = 1179937895,
      Sp = 1313821514,
      Rp = 5130562;

    function Fp(pp) {
      var op;
      const gp = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
      if (pp.byteLength < 20 || gp.getUint32(0, !0) !== vp || gp.getUint32(16, !0) !== Sp) return [];
      let Zp, Tp = 20 + gp.getUint32(12, !0);
      try {
        Zp = JSON.parse((new TextDecoder).decode(pp.subarray(20, Tp)))
      } catch {
        return []
      }
      for (; Tp + 8 <= pp.byteLength && gp.getUint32(Tp + 4, !0) !== Rp;) Tp += 8 + gp.getUint32(Tp, !0);
      const zp = null !== (op = Zp.images) && void 0 !== op ? op : [];
      if (0 === zp.length || Tp + 8 > pp.byteLength) return zp.map((() => null));
      const Op = pp.subarray(Tp + 8, Math.min(pp.byteLength, Tp + 8 + gp.getUint32(Tp, !0)));
      return zp.map((pp => {
        var op, gp, Tp;
        const zp = void 0 === pp.bufferView || null === (op = Zp.bufferViews) || void 0 === op ? void 0 : op[pp.bufferView];
        if (!zp || 0 !== (null !== (gp = zp.buffer) && void 0 !== gp ? gp : 0) || void 0 === zp.byteLength) return null;
        const Dp = null !== (Tp = zp.byteOffset) && void 0 !== Tp ? Tp : 0,
          ap = Dp + zp.byteLength;
        return ap <= Op.byteLength ? Op.slice(Dp, ap) : null
      }))
    }
  },
  43176: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip,
      e: () => zp,
      f: () => lp,
      j: () => Op
    });
    var Zp = gp(43120),
      Tp = gp(40980);
    const zp = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(pp) {
        this.change((() => {
          this.page = pp
        }))
      }
      setSessionFiles(pp) {
        const op = void 0 !== this.session && void 0 === pp;
        if (this.change((() => {
            this.session = pp
          })), op)
          for (const gp of [...this.pageListeners]) gp()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(pp) {
        return this.pageListeners.add(pp), () => {
          this.pageListeners.delete(pp)
        }
      }
      setFollower(pp) {
        this.follower = pp, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const pp of [...this.wantedListeners]) pp();
        this.startFollower()
      }
      onWanted(pp) {
        return this.wantedListeners.add(pp), () => {
          this.wantedListeners.delete(pp)
        }
      }
      onChange(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      startFollower() {
        const pp = this.follower;
        this.isWanted && null !== pp && (this.follower = null, pp((() => {
          this.follower = pp
        })))
      }
      change(pp) {
        const op = this.current;
        if (pp(), this.current !== op)
          for (const gp of this.listeners) gp()
      }
    };

    function Op(pp, op) {
      return {
        ...pp,
        armourAtlasUrl: () => {
          var gp, Zp;
          return null !== (gp = null === (Zp = op()) || void 0 === Zp ? void 0 : Zp.armourAtlasUrl()) && void 0 !== gp ? gp : pp.armourAtlasUrl()
        },
        lifeformAtlasUrl: gp => ap(op(), (pp => pp.LIFEFORM_ATLAS_PATHS[gp]), (() => pp.lifeformAtlasUrl(gp))),
        groupAtlasUrl: gp => ap(op(), (pp => pp.GROUP_ATLAS_PATHS[gp]), (() => pp.groupAtlasUrl(gp))),
        particleItemUrl: Zp => Bp(op(), (async () => {
          const pp = await gp.e(50).then((() => gp(55627))).catch((() => null));
          return (null === pp || void 0 === pp ? void 0 : pp.particleItemSprite(Zp)) || null
        }), (() => pp.particleItemUrl(Zp))),
        blockImageUrl: gp => Bp(op(), (async () => {
          var pp, op;
          return null !== (pp = null === (op = await Dp()) || void 0 === op ? void 0 : op.blockImageName(gp)) && void 0 !== pp ? pp : null
        }), (() => pp.blockImageUrl(gp)))
      }
    }

    function Dp() {
      return (0, Tp.p)().catch((() => null))
    }

    function ap(pp, op, gp) {
      return Bp(pp, (async () => {
        var pp;
        const gp = await Dp(),
          Zp = null === gp ? null : op(gp),
          Tp = null !== (pp = null === Zp || void 0 === Zp ? void 0 : Zp.slice(Zp.lastIndexOf("/") + 1)) && void 0 !== pp ? pp : null;
        return "Player_Atlas" === Tp ? null : Tp
      }), gp)
    }
    async function Bp(pp, op, gp) {
      if (null !== pp) {
        const gp = await op(),
          Zp = null === gp ? null : pp.textureUrl(gp);
        if (null !== Zp) return Zp
      }
      return gp()
    }
    const Ip = 0;

    function lp(pp) {
      const op = [Zp.h.ArmourAtlas, Zp.h.LifeformAtlas, Zp.h.GroupAtlas, Zp.h.BlockImage, Zp.h.Particle];
      pp.reload(op, (pp => {
        switch (pp.kind) {
          case Zp.h.Particle:
            return pp.index === Zp.j.Item;
          case Zp.h.LifeformAtlas:
            return pp.word !== Ip;
          default:
            return !0
        }
      }))
    }
  },
  43065: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp,
      f: () => Dp,
      j: () => Tp,
      m: () => zp
    });
    const Zp = 1e3;

    function Tp() {
      ap((() => {
        window.location.reload()
      }))
    }

    function zp() {
      return new Promise((() => {}))
    }

    function Op(pp) {
      ap((() => {
        window.location.replace(pp(window.location.href))
      }))
    }

    function Dp(pp) {
      Promise.resolve().then((() => gp(120))).then((op => {
        let {
          currentUrl: gp
        } = op;
        Op((() => gp.mergeSearchParamsInto(pp)))
      }), (() => {
        Op((() => pp))
      }))
    }

    function ap(pp) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => gp(2348))).then((op => {
        let {
          prepareForUnloadWithoutConfirmation: gp
        } = op;
        try {
          gp()
        } catch (Zp) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Zp), window.onbeforeunload = null
        }
        pp()
      }), (() => {
        window.onbeforeunload = null, pp()
      })) : pp()
    }
  },
  40600: (pp, op, gp) => {
    gp.d(op, {
      c: () => dp,
      e: () => bp,
      i: () => ip,
      l: () => qp,
      n: () => jp,
      q: () => Vp,
      r: () => Up,
      t: () => rp,
      v: () => Cp
    });
    var Zp = gp(6827);
    const Tp = 30,
      zp = 4;
    let Op = 0,
      Dp = [],
      ap = !1,
      Bp = !1,
      Ip = Number.NEGATIVE_INFINITY,
      lp = [];

    function bp() {
      0 === Op && (ap = !1, Bp = !1), Op++;
      let pp = !1;
      return () => {
        pp || (pp = !0, Op--)
      }
    }

    function jp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp;
      Op + Dp.length === 0 && (ap = !1);
      const op = {
        fps: pp
      };
      return Dp.push(op), () => {
        const pp = Dp.indexOf(op);
        pp >= 0 && Dp.splice(pp, 1)
      }
    }

    function qp(pp) {
      pp && (Bp = !0)
    }

    function Cp() {
      return Bp
    }

    function ip(pp) {
      ap = pp
    }

    function Up() {
      return Op > 0
    }

    function rp(pp) {
      return (0, Zp.e)(pp), !(Op + Dp.length > 0 && (ap || pp - Ip < 1e3 / Math.min(Op > 0 ? Tp : 1 / 0, ...Dp.map((pp => pp.fps))) - zp)) && (Ip = pp, !0)
    }

    function dp(pp) {
      return lp.push(pp), () => {
        lp = lp.filter((op => op !== pp))
      }
    }

    function Vp() {
      if (0 === lp.length) return;
      const pp = lp;
      lp = [];
      for (const gp of pp) try {
        gp()
      } catch (op) {
        console.warn("[bloxd-previews] an after-draw callback threw", op)
      }
    }
  },
  43072: (pp, op, gp) => {
    gp.d(op, {
      b: () => Sp,
      d: () => bp,
      f: () => dp,
      h: () => vp,
      j: () => Vp,
      n: () => Rp
    });
    var Zp = gp(897),
      Tp = gp(18),
      zp = gp(20),
      Op = gp(5707),
      Dp = gp(1678),
      ap = gp(38046),
      Bp = gp(1017),
      Ip = gp(106),
      lp = gp(890);

    function bp() {
      var pp;
      const op = (0, Op.F)(),
        gp = function(pp, op) {
          return {
            sampleCount: pp.antiAliasing ? 4 : 1,
            n: (0, Op.s)(pp.pixelScale, op),
            pixelated: (0, Op.r)(pp.pixelSmoothing)
          }
        }(Tp.b.get("clientEscMenuOptions"), op);
      return gp.sampleCount > 1 && (0, ap.d)() && (gp.sampleCount = 1), gp.n = null !== (pp = (0, ap.p)()) && void 0 !== pp ? pp : gp.n, Zp.i.includes((0, Ip.getSoftwareRenderer)()) && (gp.sampleCount = 1, gp.n = Math.max(gp.n, (0, Op.s)(lp.s.pixelScale, op))), gp
    }
    let jp = null,
      qp = null;
    const Cp = new Set;
    let ip = null;

    function Up() {
      for (const pp of Cp) pp()
    }

    function rp() {
      if (null === jp) {
        const pp = document.createElement("div");
        pp.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", pp.setAttribute("aria-hidden", "true"), document.body.append(pp), qp = pp, jp = new Op.e(pp, Up)
      }
      return jp
    }

    function dp(pp) {
      const op = (0, Op.k)(),
        [gp, Zp] = rp().size(op);
      return (0, Op.j)(gp, Zp, op, pp.n)
    }

    function Vp(pp) {
      var op, gp, Zp, Tp;
      const zp = (0, Op.k)(),
        [ap, Bp] = rp().size(zp);
      if (ap <= 0 || Bp <= 0) return null;
      const Ip = (0, Op.j)(ap, Bp, zp, bp().n);
      return (0, Op.i)(pp, Ip), pp.style.left = `${null!==(op=null===(gp=ip)||void 0===gp?void 0:gp.rect.left)&&void 0!==op?op:0}px`, pp.style.top = `${null!==(Zp=null===(Tp=ip)||void 0===Tp?void 0:Tp.rect.top)&&void 0!==Zp?Zp:0}px`, (0, Dp._)(pp.style, ip), Ip
    }

    function vp(pp) {
      ip = pp, rp(), (0, Dp.Q)(qp.style, pp, ""), Up()
    }

    function Sp(pp, op) {
      pp.style.imageRendering = (0, Op.G)(op.pixelated)
    }

    function Rp(pp, op) {
      const gp = (0, zp.f)("appManagerUpdated|clientEscMenuOptions", (() => {
          Sp(pp, bp()), op()
        })),
        Zp = (0, ap.C)(op),
        Tp = (0, Bp.s)(op);
      return rp(), Cp.add(op), () => {
        gp(), Zp(), Tp(), Cp.delete(op)
      }
    }
  },
  43180: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp
    });
    var Zp = gp(43186),
      Tp = gp(43176);
    const zp = new class {
      constructor(pp) {
        this.pack = pp, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, pp.onWanted((() => {
          this.release()
        }))
      }
      setGame(pp) {
        if (void 0 === pp && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const op = this.inGame();
        if (this.game = pp, this.update(), this.inGame() !== op)
          for (const gp of this.gameListeners) gp()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(pp) {
        return this.gameListeners.add(pp), () => {
          this.gameListeners.delete(pp)
        }
      }
      unwantedLeave(pp) {
        pp && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(pp) {
        null !== pp && pp === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const pp = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, pp && this.setGame(void 0)
      }
      setSettled(pp) {
        this.settle = pp, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Zp.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Tp.e)
  },
  43132: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp,
      e: () => Sp,
      h: () => Ip,
      i: () => Lp,
      j: () => jp,
      m: () => Jp,
      n: () => sp,
      p: () => Mp,
      t: () => np,
      w: () => yp
    });
    var Zp = gp(3341),
      Tp = gp(5657);
    const zp = 8388608,
      Op = 65536;
    const Dp = 1e3,
      ap = 3e4;
    class Bp extends Error {
      constructor(pp, op, gp) {
        super(`${"fetch"===pp?"fetching":"decoding"} ${op} failed`, gp), this.stage = pp, this.source = op, this.name = "ShellImageError"
      }
    }
    async function Ip(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zp.E,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return qp(await lp(pp, op), "string" === typeof pp ? pp : null, gp)
    }
    async function lp(pp, op) {
      if ("string" !== typeof pp) return pp;
      try {
        return await op(pp)
      } catch (gp) {
        throw new Bp("fetch", pp, {
          cause: gp
        })
      }
    }
    let bp = null;

    function jp(pp) {
      bp = pp
    }
    async function qp(pp, op, gp) {
      const Zp = bp,
        Tp = null === Zp ? 0 : performance.now();
      let zp, Op = 0;
      try {
        const op = new Blob([pp.slice()], {
            type: "image/png"
          }),
          Tp = createImageBitmap(op, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: gp
          });
        Op = null === Zp ? 0 : performance.now(), zp = await Tp
      } catch (Dp) {
        throw new Bp("decode", null !== op && void 0 !== op ? op : `${pp.byteLength} bytes`, {
          cause: Dp
        })
      }
      if (null !== Zp) try {
        Zp({
          url: op,
          bytes: pp.byteLength,
          width: zp.width,
          height: zp.height,
          startMs: Tp,
          returnedMs: Op,
          resolvedMs: performance.now()
        })
      } catch (ap) {
        console.warn("an image decode listener threw", ap)
      }
      return zp
    }
    let Cp = null;
    const ip = new Map;
    let Up = 1;
    const rp = new Map,
      dp = new Map,
      Vp = new Map;
    let vp = null;

    function Sp(pp) {
      var op;
      if (Cp = pp, null !== pp) {
        null === (op = pp.f4) || void 0 === op || op.call(pp, Ap);
        for (const [op, gp] of ip) Rp(pp, op, gp);
        ip.clear()
      }
    }

    function Rp(pp, op, gp) {
      rp.has(op) && void 0 !== pp.N7 ? pp.N7(op, gp) : pp.K4(op, gp)
    }

    function Fp(pp, op) {
      Cp ? Rp(Cp, pp, op) : ip.set(pp, op)
    }

    function Ap(pp) {
      const op = rp.get(pp);
      void 0 === op || op.decoding || (op.decoding = !0, qp(op.bytes, op.url, op.orientation).then((gp => {
        op.decoding = !1, rp.get(pp) === op ? (op.failures = 0, Fp(pp, gp)) : gp.close()
      }), (gp => {
        op.decoding = !1, op.failures++, 1 === op.failures && console.warn(`shellImages: decoding image ${pp} again failed; trying again until it decodes`, gp), setTimeout((() => {
          Ap(pp)
        }), Math.min(Dp * 2 ** (op.failures - 1), ap))
      })))
    }

    function yp() {
      var pp;
      return "function" === typeof(null === (pp = Cp) || void 0 === pp ? void 0 : pp.aop)
    }

    function sp(pp, op, gp) {
      const Zp = Cp;
      if (void 0 === (null === Zp || void 0 === Zp ? void 0 : Zp.aop)) return null;
      const Tp = Up++;
      return Zp.aop(Tp, op, gp, pp), Tp
    }

    function Jp(pp) {
      const op = Up++;
      return Fp(op, pp), op
    }
    async function Lp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp.E,
        Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        zp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (zp && "string" === typeof op && function() {
          if (null === vp) {
            if ("undefined" === typeof window) return !1;
            let pp = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === pp) try {
              pp = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            vp = "off" !== pp
          }
          return vp
        }()) {
        const Zp = function(pp, op, gp, Zp) {
          const Tp = `${gp} ${pp}`,
            zp = dp.get(Tp);
          if (void 0 === zp) {
            const zp = {
              key: Tp,
              holders: new Set([Zp]),
              loaded: kp(pp, op, gp, !0)
            };
            return dp.set(Tp, zp), zp.loaded.then((pp => {
              Vp.set(pp.id, zp)
            }), (() => {
              dp.get(Tp) === zp && dp.delete(Tp)
            })), zp.loaded
          }
          if (zp.holders.has(Zp)) return null;
          return zp.holders.add(Zp), zp.loaded.catch((() => kp(pp, op, gp, !0)))
        }(op, gp, Tp, pp);
        if (null !== Zp) return Zp
      }
      return kp(op, gp, Tp, zp)
    }
    async function kp(pp, op, gp, Zp) {
      const Dp = "string" === typeof pp ? pp : null,
        ap = await lp(pp, op),
        Bp = await qp(ap, Dp, gp),
        {
          width: Ip,
          height: bp
        } = Bp,
        jp = Up++;
      return Zp && Ip * bp * 4 >= ((0, Tp.k)() ? Op : zp) && rp.set(jp, {
        bytes: ap.slice(),
        url: Dp,
        orientation: gp,
        decoding: !1,
        failures: 0
      }), Fp(jp, Bp), {
        id: jp,
        width: Ip,
        height: bp
      }
    }

    function Mp(pp, op) {
      const gp = Vp.get(op);
      void 0 !== gp && (!gp.holders.delete(pp) || gp.holders.size > 0) || Xp(op)
    }

    function np(pp) {
      const op = Vp.get(pp);
      void 0 !== op && op.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${pp} is shared: releaseHeldImage releases it once its last holder does`) : Xp(pp)
    }

    function Xp(pp) {
      var op;
      const gp = Vp.get(pp);
      void 0 !== gp && (Vp.delete(pp), dp.get(gp.key) === gp && dp.delete(gp.key)), rp.delete(pp);
      const Zp = ip.get(pp);
      if (Zp) return Zp.close(), void ip.delete(pp);
      null === (op = Cp) || void 0 === op || op.p_(pp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);