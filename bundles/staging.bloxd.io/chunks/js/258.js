export const id = 258;
export const ids = [258];
export const modules = {
  43789: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Ee
    });
    var Be = Pe(2535),
      fe = Pe(1211);

    function Ee(ee, Me) {
      return null !== ee.gameSource && (0, Be.l)(Me, ee.gameSource)
    }

    function Ne(ee, Me) {
      if (null === ee.gameSource || "" === ee.gameSource || null === Me) return !0;
      const Pe = (0, fe.m)(Me) ? (0, fe.s)(Me) : null;
      return null !== Pe && Ee(ee, Pe)
    }
  },
  43773: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe
    });
    var Be = Pe(659),
      fe = Pe(43779),
      Ee = Pe(38765);
    async function Ne(ee) {
      const Me = await (0, fe.k)({
        Helmet: Pe(40456),
        Chestplate: Pe(40465),
        Gauntlets: Pe(40481),
        Leggings: Pe(40467),
        Boots: Pe(40475)
      } [Be.c[ee]]);
      try {
        return (0, Ee.n)(Me)
      } finally {
        Me.close()
      }
    }
    const Qe = new class {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe.r;
        this.decode = ee, this.register = Me, this.decoded = new Map
      }
      warm() {
        for (let ee = 0; ee < Be.c.length; ee++) this.part(ee).catch((Me => {
          console.warn(`The grayscale armour ${Be.c[ee]} image didn't decode ahead of use`, Me)
        }))
      }
      async load(ee, Me) {
        const {
          width: Pe,
          height: Ee,
          pixels: Ne
        } = await this.part(ee), Qe = new ImageData(function(ee, Me) {
          const Pe = new Uint8ClampedArray(ee.length);
          for (let Be = 0; Be < ee.length; Be += 4) Pe[Be] = Math.round(ee[Be] * Me[0] / 255), Pe[Be + 1] = Math.round(ee[Be + 1] * Me[1] / 255), Pe[Be + 2] = Math.round(ee[Be + 2] * Me[2] / 255), Pe[Be + 3] = ee[Be + 3];
          return Pe
        }(Ne, function(ee) {
          return [ee >>> 16 & 255, ee >>> 8 & 255, 255 & ee]
        }(Me)), Pe, Ee);
        let Fe;
        try {
          Fe = await createImageBitmap(Qe, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (ge) {
          throw new fe.c("decode", `grayscale armour ${Be.c[ee]}`, {
            cause: ge
          })
        }
        return {
          id: this.register(Fe),
          width: Pe,
          height: Ee
        }
      }
      part(ee) {
        const Me = this.decoded.get(ee);
        if (void 0 !== Me) return Me;
        const Pe = this.decode(ee).catch((Me => {
          throw this.decoded.delete(ee), Me instanceof fe.c ? Me : new fe.c("decode", `grayscale armour ${Be.c[ee]}`, {
            cause: Me
          })
        }));
        return this.decoded.set(ee, Pe), Pe
      }
    }
  },
  43771: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      d: () => Oe,
      e: () => Ue,
      h: () => Ke,
      i: () => me
    });
    var Be = Pe(38757),
      fe = Pe(43773),
      Ee = Pe(43779);
    const Ne = 396,
      Qe = 1,
      Fe = 2,
      ge = 3,
      Ue = {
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
      Ke = {
        File: 0,
        Item: 1
      },
      ke = 0,
      ie = 1,
      de = 2;

    function me(ee) {
      const Me = (0, Be.o)();
      Me.catch((() => {}));
      let fe = null;
      return {
        glbUrl: ee,
        lifeformAtlasUrl: async ee => (await Me).lifeformAtlasUrl(ee),
        armourAtlasUrl: async () => (await Pe.e(249).then((() => Pe(36333)))).armourAtlasUrl,
        capeUrl: async ee => (await Me).capeUrl(ee),
        attachmentImageUrl: async ee => (await Me).attachmentImageUrl(ee),
        blockImageUrl: async ee => (await Me).blockImageUrl(ee),
        groupAtlasUrl: async ee => (await Me).groupAtlasUrl(ee),
        particleTextureUrl: async ee => (await Me).particleTextureUrl(ee),
        particleItemUrl: async ee => (fe ??= Pe.e(48).then((() => Pe(56371))).catch((ee => {
          throw fe = null, ee
        })), (await fe).particleItemUrl(ee))
      }
    }
    class Oe {
      constructor(ee, Me) {
        var Pe, Ne, Qe, Fe;
        let ge = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ee, this.onFailure = Me, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Jd = !1, this.load = null !== (Pe = ge.load) && void 0 !== Pe ? Pe : (ee, Me, Pe) => (0, Ee.n)(ee, ge.fetchImage, Me, Pe), this.release = null !== (Ne = ge.release) && void 0 !== Ne ? Ne : Ee.u, this.fetchFile = null !== (Qe = ge.fetchFile) && void 0 !== Qe ? Qe : ee => (0, Be.j)(ee), this.greyscaleArmour = null !== (Fe = ge.greyscaleArmour) && void 0 !== Fe ? Fe : fe.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ee, Me) {
        this.glbWrittenImages.set(ee, De(Me))
      }
      glbTaken(ee, Me) {
        const Pe = this.glbWrittenImages.get(ee);
        this.glbWrittenImages.delete(ee), Me && this.setGlbImages(ee, void 0 !== Pe && Pe.length > 0 ? Pe : void 0)
      }
      setGlbImages(ee, Me) {
        var Pe;
        this.glbTakenCount.set(ee, (null !== (Pe = this.glbTakenCount.get(ee)) && void 0 !== Pe ? Pe : 0) + 1), void 0 === Me ? this.glbImages.delete(ee) : this.glbImages.set(ee, Me);
        const Be = [];
        for (const {
            key: fe
          }
          of this.loading.values()) fe.kind === Ue.Glb && fe.word === ee && Be.push(fe);
        for (let fe = this.ready.length - 1; fe >= 0; fe--) {
          const {
            key: Me,
            id: Pe
          } = this.ready[fe];
          Me.kind === Ue.Glb && Me.word === ee && (this.ready.splice(fe, 1), null !== Pe && (this.answered.delete(Pe), this.release(Pe)), Be.push(Me))
        }
        this.loadAgain(Be)
      }
      onEvent(ee) {
        if (this.Jd) return;
        const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
        for (let Pe = 0; Pe + 8 <= ee.byteLength; Pe += 8) {
          const ee = Me.getUint8(Pe),
            Be = Me.getUint32(Pe + 4, !0);
          if (ee === ge) {
            this.answered.delete(Be), this.release(Be);
            continue
          }
          const fe = {
            kind: Me.getUint8(Pe + 1),
            index: Me.getUint8(Pe + 2),
            word: Be
          };
          ee === Qe ? this.want(fe) : ee === Fe && this.loading.delete(Re(fe))
        }
      }
      reload(ee, Me) {
        const Pe = Pe => ee.includes(Pe.kind) && (void 0 === Me || Me(Pe)),
          Be = new Map;
        for (const fe of this.answered.values()) Pe(fe) && Be.set(Re(fe), fe);
        for (const [fe, {
            key: Ee
          }] of this.loading) Pe(Ee) && Be.set(fe, Ee);
        this.loadAgain(Be.values())
      }
      loadAgain(ee) {
        for (const Me of ee) this.loading.delete(Re(Me)), this.want(Me)
      }
      drain(ee) {
        if (null !== ee)
          for (; this.ready.length > 0;) {
            if (!ee(Ne, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Jd = !0, this.loading.clear(), this.ready.length = 0;
        for (const ee of this.answered.keys()) this.release(ee);
        this.answered.clear()
      }
      want(ee) {
        const Me = Re(ee);
        if (this.loading.has(Me)) return;
        const Pe = {
          key: ee
        };
        this.loading.set(Me, Pe), this.loadKey(ee).then((Be => {
          this.Jd || this.loading.get(Me) !== Pe ? this.release(Be.id) : (this.loading.delete(Me), this.answered.set(Be.id, ee), this.ready.push({
            record: Ze(ee, ke, Be),
            key: ee,
            id: Be.id
          }))
        }), (Be => {
          if (this.Jd || this.loading.get(Me) !== Pe) return;
          this.loading.delete(Me), this.onFailure({
            key: ee,
            error: Be
          });
          const fe = Be instanceof Ee.c && "decode" === Be.stage ? ie : de;
          this.ready.push({
            record: Ze(ee, fe, null),
            key: ee,
            id: null
          })
        }))
      }
      async loadKey(ee) {
        switch (ee.kind) {
          case Ue.Glb:
            return this.load(await this.glbImage(ee), "none");
          case Ue.LifeformAtlas:
            return this.load(ue(await this.sources.lifeformAtlasUrl(ee.word), ee), "none", !0);
          case Ue.ArmourAtlas:
            return this.load(ue(await this.sources.armourAtlasUrl(), ee), "none");
          case Ue.Cape:
            return this.load(ue(await this.sources.capeUrl(ee.word), ee), "none");
          case Ue.AttachmentImage:
            return this.load(ue(await this.sources.attachmentImageUrl(ee.word), ee), "none");
          case Ue.GroupAtlas:
            return this.load(ue(await this.sources.groupAtlasUrl(ee.word), ee), "none");
          case Ue.BlockImage:
            return this.load(ue(await this.sources.blockImageUrl(ee.word), ee), "none");
          case Ue.Particle: {
            const Me = await (ee.index === Ke.Item ? this.sources.particleItemUrl(ee.word) : this.sources.particleTextureUrl(ee.word));
            return this.load(ue(Me, ee), "flipY")
          }
          case Ue.GreyscaleArmour:
            return this.greyscaleArmour.load(ee.index, ee.word);
          default:
            throw new Ee.c("fetch", `image kind ${ee.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ee) {
        var Me;
        let Pe = this.glbImages.get(ee.word);
        if (void 0 === Pe) {
          const Me = this.glbTakenCount.get(ee.word),
            Be = ue(await this.sources.glbUrl(ee.word), ee);
          try {
            Pe = De(await this.fetchFile(Be))
          } catch (fe) {
            throw new Ee.c("fetch", Be, {
              cause: fe
            })
          }
          this.glbTakenCount.get(ee.word) === Me && this.glbImages.set(ee.word, Pe)
        }
        const Be = null === (Me = Pe) || void 0 === Me ? void 0 : Me[ee.index];
        if (!Be) throw new Ee.c("decode", `image ${ee.index} of file ${2147483647&ee.word}`, {
          cause: null
        });
        return Be
      }
    }

    function Re(ee) {
      let {
        kind: Me,
        index: Pe,
        word: Be
      } = ee;
      return `${Me}:${Pe}:${Be}`
    }

    function ue(ee, Me) {
      if (null === ee) throw new Ee.c("fetch", `no URL for image ${Re(Me)}`, {
        cause: null
      });
      return ee
    }

    function Ze(ee, Me, Pe) {
      var Be, fe, Ee;
      const Ne = new Uint8Array(16),
        Qe = new DataView(Ne.buffer);
      return Qe.setUint8(0, ee.kind), Qe.setUint8(1, ee.index), Qe.setUint8(2, Me), Qe.setUint32(4, ee.word, !0), Qe.setUint32(8, null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.id) && void 0 !== Be ? Be : 0, !0), Qe.setUint16(12, Math.min(null !== (fe = null === Pe || void 0 === Pe ? void 0 : Pe.width) && void 0 !== fe ? fe : 0, 65535), !0), Qe.setUint16(14, Math.min(null !== (Ee = null === Pe || void 0 === Pe ? void 0 : Pe.height) && void 0 !== Ee ? Ee : 0, 65535), !0), Ne
    }
    const Se = 1179937895,
      re = 1313821514,
      Ie = 5130562;

    function De(ee) {
      var Me;
      const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      if (ee.byteLength < 20 || Pe.getUint32(0, !0) !== Se || Pe.getUint32(16, !0) !== re) return [];
      let Be, fe = 20 + Pe.getUint32(12, !0);
      try {
        Be = JSON.parse((new TextDecoder).decode(ee.subarray(20, fe)))
      } catch {
        return []
      }
      for (; fe + 8 <= ee.byteLength && Pe.getUint32(fe + 4, !0) !== Ie;) fe += 8 + Pe.getUint32(fe, !0);
      const Ee = null !== (Me = Be.images) && void 0 !== Me ? Me : [];
      if (0 === Ee.length || fe + 8 > ee.byteLength) return Ee.map((() => null));
      const Ne = ee.subarray(fe + 8, Math.min(ee.byteLength, fe + 8 + Pe.getUint32(fe, !0)));
      return Ee.map((ee => {
        var Me, Pe, fe;
        const Ee = void 0 === ee.bufferView || null === (Me = Be.bufferViews) || void 0 === Me ? void 0 : Me[ee.bufferView];
        if (!Ee || 0 !== (null !== (Pe = Ee.buffer) && void 0 !== Pe ? Pe : 0) || void 0 === Ee.byteLength) return null;
        const Qe = null !== (fe = Ee.byteOffset) && void 0 !== fe ? fe : 0,
          Fe = Qe + Ee.byteLength;
        return Fe <= Ne.byteLength ? Ne.slice(Qe, Fe) : null
      }))
    }
  },
  43784: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue,
      f: () => Ee,
      i: () => Ke,
      k: () => Ne
    });
    var Be = Pe(43771),
      fe = Pe(38757);
    const Ee = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(ee) {
        this.change((() => {
          this.page = ee
        }))
      }
      setSessionFiles(ee) {
        const Me = void 0 !== this.session && void 0 === ee;
        if (this.change((() => {
            this.session = ee
          })), Me)
          for (const Pe of [...this.pageListeners]) Pe()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(ee) {
        return this.pageListeners.add(ee), () => {
          this.pageListeners.delete(ee)
        }
      }
      setFollower(ee) {
        this.follower = ee, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const ee of [...this.wantedListeners]) ee();
        this.startFollower()
      }
      onWanted(ee) {
        return this.wantedListeners.add(ee), () => {
          this.wantedListeners.delete(ee)
        }
      }
      onChange(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      startFollower() {
        const ee = this.follower;
        this.isWanted && null !== ee && (this.follower = null, ee((() => {
          this.follower = ee
        })))
      }
      change(ee) {
        const Me = this.current;
        if (ee(), this.current !== Me)
          for (const Pe of this.listeners) Pe()
      }
    };

    function Ne(ee, Me) {
      return {
        ...ee,
        armourAtlasUrl: () => {
          var Pe, Be;
          return null !== (Pe = null === (Be = Me()) || void 0 === Be ? void 0 : Be.armourAtlasUrl()) && void 0 !== Pe ? Pe : ee.armourAtlasUrl()
        },
        lifeformAtlasUrl: Pe => Fe(Me(), (ee => ee.LIFEFORM_ATLAS_PATHS[Pe]), (() => ee.lifeformAtlasUrl(Pe))),
        groupAtlasUrl: Pe => Fe(Me(), (ee => ee.GROUP_ATLAS_PATHS[Pe]), (() => ee.groupAtlasUrl(Pe))),
        particleItemUrl: Be => ge(Me(), (async () => {
          const ee = await Pe.e(48).then((() => Pe(56371))).catch((() => null));
          return (null === ee || void 0 === ee ? void 0 : ee.particleItemSprite(Be)) || null
        }), (() => ee.particleItemUrl(Be))),
        blockImageUrl: Pe => ge(Me(), (async () => {
          var ee, Me;
          return null !== (ee = null === (Me = await Qe()) || void 0 === Me ? void 0 : Me.blockImageName(Pe)) && void 0 !== ee ? ee : null
        }), (() => ee.blockImageUrl(Pe)))
      }
    }

    function Qe() {
      return (0, fe.o)().catch((() => null))
    }

    function Fe(ee, Me, Pe) {
      return ge(ee, (async () => {
        var ee;
        const Pe = await Qe(),
          Be = null === Pe ? null : Me(Pe),
          fe = null !== (ee = null === Be || void 0 === Be ? void 0 : Be.slice(Be.lastIndexOf("/") + 1)) && void 0 !== ee ? ee : null;
        return "Player_Atlas" === fe ? null : fe
      }), Pe)
    }
    async function ge(ee, Me, Pe) {
      if (null !== ee) {
        const Pe = await Me(),
          Be = null === Pe ? null : ee.textureUrl(Pe);
        if (null !== Be) return Be
      }
      return Pe()
    }
    const Ue = 0;

    function Ke(ee) {
      const Me = [Be.e.ArmourAtlas, Be.e.LifeformAtlas, Be.e.GroupAtlas, Be.e.BlockImage, Be.e.Particle];
      ee.reload(Me, (ee => {
        switch (ee.kind) {
          case Be.e.Particle:
            return ee.index === Be.h.Item;
          case Be.e.LifeformAtlas:
            return ee.word !== Ue;
          default:
            return !0
        }
      }))
    }
  },
  43693: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => Qe,
      k: () => fe,
      o: () => Ee
    });
    const Be = 1e3;

    function fe() {
      Fe((() => {
        window.location.reload()
      }))
    }

    function Ee() {
      return new Promise((() => {}))
    }

    function Ne(ee) {
      Fe((() => {
        window.location.replace(ee(window.location.href))
      }))
    }

    function Qe(ee) {
      Promise.resolve().then((() => Pe(121))).then((Me => {
        let {
          currentUrl: Pe
        } = Me;
        Ne((() => Pe.mergeSearchParamsInto(ee)))
      }), (() => {
        Ne((() => ee))
      }))
    }

    function Fe(ee) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Pe(2034))).then((Me => {
        let {
          prepareForUnloadWithoutConfirmation: Pe
        } = Me;
        try {
          Pe()
        } catch (Be) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Be), window.onbeforeunload = null
        }
        ee()
      }), (() => {
        window.onbeforeunload = null, ee()
      })) : ee()
    }
  },
  43675: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      i: () => ge
    });
    var Be = Pe(38390),
      fe = Pe(43655),
      Ee = Pe(5351),
      Ne = Pe(322),
      Qe = Pe(38601);
    async function Fe(ee, Me) {
      return await Promise.all([(0, Ee.i)(void 0, !0), (0, Ne.l)()]), (0, Be.n)(ee, fe.f, {
        ...Me,
        memoryMaximumBytes: (0, Qe.l)()
      })
    }
    async function ge() {
      return await (0, Ee.i)(void 0, !0), (0, Be.o)((0, Qe.l)())
    }
  },
  38421: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Oe,
      c: () => Ue,
      f: () => ie,
      h: () => Ke,
      l: () => Re,
      o: () => de,
      p: () => me,
      q: () => ke
    });
    const Be = 30,
      fe = 4;
    let Ee = 0,
      Ne = !1,
      Qe = !1,
      Fe = Number.NEGATIVE_INFINITY,
      ge = [];

    function Ue() {
      0 === Ee && (Ne = !1, Qe = !1), Ee++;
      let ee = !1;
      return () => {
        ee || (ee = !0, Ee--)
      }
    }

    function Ke(ee) {
      ee && (Qe = !0)
    }

    function ke() {
      return Qe
    }

    function ie(ee) {
      Ne = ee
    }

    function de() {
      return Ee > 0
    }

    function me(ee) {
      return !(Ee > 0 && (Ne || ee - Fe < 1e3 / Be - fe)) && (Fe = ee, !0)
    }

    function Oe(ee) {
      return ge.push(ee), () => {
        ge = ge.filter((Me => Me !== ee))
      }
    }

    function Re() {
      if (0 === ge.length) return;
      const ee = ge;
      ge = [];
      for (const Pe of ee) try {
        Pe()
      } catch (Me) {
        console.warn("[bloxd-previews] an after-draw callback threw", Me)
      }
    }
  },
  43705: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ie,
      d: () => ke,
      e: () => Ze,
      i: () => re,
      l: () => Se,
      p: () => De
    });
    var Be = Pe(197),
      fe = Pe(24),
      Ee = Pe(26),
      Ne = Pe(4166),
      Qe = Pe(1471),
      Fe = Pe(36029),
      ge = Pe(296),
      Ue = Pe(105),
      Ke = Pe(189);

    function ke() {
      var ee;
      const Me = (0, Ne.J)(),
        Pe = function(ee, Me) {
          return {
            sampleCount: ee.antiAliasing ? 4 : 1,
            n: (0, Ne.y)(ee.pixelScale, Me),
            pixelated: (0, Ne.v)(ee.pixelSmoothing)
          }
        }(fe.d.get("clientEscMenuOptions"), Me);
      return Pe.sampleCount > 1 && (0, Fe.b)() && (Pe.sampleCount = 1), Pe.n = null !== (ee = (0, Fe.o)()) && void 0 !== ee ? ee : Pe.n, Be.h.includes((0, Ue.getSoftwareRenderer)()) && (Pe.sampleCount = 1, Pe.n = Math.max(Pe.n, (0, Ne.y)(Ke.n.pixelScale, Me))), Pe
    }
    let ie = null,
      de = null;
    const me = new Set;
    let Oe = null;

    function Re() {
      for (const ee of me) ee()
    }

    function ue() {
      if (null === ie) {
        const ee = document.createElement("div");
        ee.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ee.setAttribute("aria-hidden", "true"), document.body.append(ee), de = ee, ie = new Ne.e(ee, Re)
      }
      return ie
    }

    function Ze(ee) {
      const Me = (0, Ne.o)(),
        [Pe, Be] = ue().size(Me);
      return (0, Ne.j)(Pe, Be, Me, ee.n)
    }

    function Se(ee) {
      var Me, Pe, Be, fe;
      const Ee = (0, Ne.o)(),
        [Fe, ge] = ue().size(Ee);
      if (Fe <= 0 || ge <= 0) return null;
      const Ue = (0, Ne.j)(Fe, ge, Ee, ke().n);
      return (0, Ne.f)(ee, Ue), ee.style.left = `${null!==(Me=null===(Pe=Oe)||void 0===Pe?void 0:Pe.rect.left)&&void 0!==Me?Me:0}px`, ee.style.top = `${null!==(Be=null===(fe=Oe)||void 0===fe?void 0:fe.rect.top)&&void 0!==Be?Be:0}px`, (0, Qe.lb)(ee.style, Oe), Ue
    }

    function re(ee) {
      Oe = ee, ue(), (0, Qe.db)(de.style, ee, ""), Re()
    }

    function Ie(ee, Me) {
      ee.style.imageRendering = (0, Ne.L)(Me.pixelated)
    }

    function De(ee, Me) {
      const Pe = (0, Ee.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          Ie(ee, ke()), Me()
        })),
        Be = (0, Fe.F)(Me),
        fe = (0, ge.k)(Me);
      return ue(), me.add(Me), () => {
        Pe(), Be(), fe(), me.delete(Me)
      }
    }
  },
  43786: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(43789),
      fe = Pe(43784);
    const Ee = new class {
      constructor(ee) {
        this.pack = ee, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ee.onWanted((() => {
          this.release()
        }))
      }
      setGame(ee) {
        if (void 0 === ee && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Me = this.inGame();
        if (this.game = ee, this.update(), this.inGame() !== Me)
          for (const Pe of this.gameListeners) Pe()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(ee) {
        return this.gameListeners.add(ee), () => {
          this.gameListeners.delete(ee)
        }
      }
      unwantedLeave(ee) {
        ee && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(ee) {
        null !== ee && ee === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const ee = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, ee && this.setGame(void 0)
      }
      setSettled(ee) {
        this.settle = ee, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Be.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(fe.f)
  },
  43779: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      g: () => me,
      k: () => Fe,
      n: () => Se,
      r: () => Ze,
      u: () => re
    });
    var Be = Pe(2614);
    const fe = 8388608,
      Ee = 1e3,
      Ne = 3e4;
    class Qe extends Error {
      constructor(ee, Me, Pe) {
        super(`${"fetch"===ee?"fetching":"decoding"} ${Me} failed`, Pe), this.stage = ee, this.source = Me, this.name = "ShellImageError"
      }
    }
    async function Fe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.C,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Ue(await ge(ee, Me), "string" === typeof ee ? ee : null, Pe)
    }
    async function ge(ee, Me) {
      if ("string" !== typeof ee) return ee;
      try {
        return await Me(ee)
      } catch (Pe) {
        throw new Qe("fetch", ee, {
          cause: Pe
        })
      }
    }
    async function Ue(ee, Me, Pe) {
      try {
        const Me = new Blob([ee.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Me, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Pe
        })
      } catch (Be) {
        throw new Qe("decode", null !== Me && void 0 !== Me ? Me : `${ee.byteLength} bytes`, {
          cause: Be
        })
      }
    }
    let Ke = null;
    const ke = new Map;
    let ie = 1;
    const de = new Map;

    function me(ee) {
      var Me;
      if (Ke = ee, null !== ee) {
        null === (Me = ee.LEe) || void 0 === Me || Me.call(ee, ue);
        for (const [Me, Pe] of ke) Oe(ee, Me, Pe);
        ke.clear()
      }
    }

    function Oe(ee, Me, Pe) {
      de.has(Me) && void 0 !== ee.YEe ? ee.YEe(Me, Pe) : ee.CEe(Me, Pe)
    }

    function Re(ee, Me) {
      Ke ? Oe(Ke, ee, Me) : ke.set(ee, Me)
    }

    function ue(ee) {
      const Me = de.get(ee);
      void 0 === Me || Me.decoding || (Me.decoding = !0, Ue(Me.bytes, Me.url, Me.orientation).then((Pe => {
        Me.decoding = !1, de.get(ee) === Me ? (Me.failures = 0, Re(ee, Pe)) : Pe.close()
      }), (Pe => {
        Me.decoding = !1, Me.failures++, 1 === Me.failures && console.warn(`shellImages: decoding image ${ee} again failed; trying again until it decodes`, Pe), setTimeout((() => {
          ue(ee)
        }), Math.min(Ee * 2 ** (Me.failures - 1), Ne))
      })))
    }

    function Ze(ee) {
      const Me = ie++;
      return Re(Me, ee), Me
    }
    async function Se(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.C,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        Ee = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Ne = "string" === typeof ee ? ee : null,
        Qe = await ge(ee, Me),
        Fe = await Ue(Qe, Ne, Pe),
        {
          width: Ke,
          height: ke
        } = Fe,
        me = ie++;
      return Ee && Ke * ke * 4 >= fe && de.set(me, {
        bytes: Qe.slice(),
        url: Ne,
        orientation: Pe,
        decoding: !1,
        failures: 0
      }), Re(me, Fe), {
        id: me,
        width: Ke,
        height: ke
      }
    }

    function re(ee) {
      var Me;
      de.delete(ee);
      const Pe = ke.get(ee);
      if (Pe) return Pe.close(), void ke.delete(ee);
      null === (Me = Ke) || void 0 === Me || Me.TEe(ee)
    }
  },
  43666: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_models_bg.8a53a6d92ac43cc84105.wasm"
  },
  43661: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_workers_bg.77afda5db9c6e0c90ab6.wasm"
  },
  40475: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  40465: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  40481: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  40456: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  40467: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43655: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      f: () => Be
    });
    const Be = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Pe.U(Pe(43661))
      }
    };
    const fe = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Pe.U(Pe(43666))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);