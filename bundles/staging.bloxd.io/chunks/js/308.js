export const id = 308;
export const ids = [308];
export const modules = {
  45250: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      c: () => ae
    });
    var le = je(2740),
      Me = je(746);

    function ae(ee, Qe) {
      return null !== ee.gameSource && (0, le.l)(Qe, ee.gameSource)
    }

    function Re(ee, Qe) {
      if (null === ee.gameSource || "" === ee.gameSource || null === Qe) return !0;
      const je = (0, Me.j)(Qe) ? (0, Me.p)(Qe) : null;
      return null !== je && ae(ee, je)
    }
  },
  45227: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne
    });
    var le = je(718),
      Me = je(45229),
      ae = je(39800);
    async function Re(ee) {
      const Qe = await (0, Me.i)({
        Helmet: je(41836),
        Chestplate: je(41842),
        Gauntlets: je(41850),
        Leggings: je(41844),
        Boots: je(41846)
      } [le.d[ee]]);
      try {
        return (0, ae.r)(Qe)
      } finally {
        Qe.close()
      }
    }
    const ne = new class {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.l;
        this.decode = ee, this.register = Qe, this.decoded = new Map
      }
      warm() {
        for (let ee = 0; ee < le.d.length; ee++) this.part(ee).catch((Qe => {
          console.warn(`The grayscale armour ${le.d[ee]} image didn't decode ahead of use`, Qe)
        }))
      }
      async load(ee, Qe) {
        const {
          width: je,
          height: ae,
          pixels: Re
        } = await this.part(ee), ne = new ImageData(function(ee, Qe) {
          const je = new Uint8ClampedArray(ee.length);
          for (let le = 0; le < ee.length; le += 4) je[le] = Math.round(ee[le] * Qe[0] / 255), je[le + 1] = Math.round(ee[le + 1] * Qe[1] / 255), je[le + 2] = Math.round(ee[le + 2] * Qe[2] / 255), je[le + 3] = ee[le + 3];
          return je
        }(Re, function(ee) {
          return [ee >>> 16 & 255, ee >>> 8 & 255, 255 & ee]
        }(Qe)), je, ae);
        let Ye;
        try {
          Ye = await createImageBitmap(ne, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (re) {
          throw new Me.d("decode", `grayscale armour ${le.d[ee]}`, {
            cause: re
          })
        }
        return {
          id: this.register(Ye),
          width: je,
          height: ae
        }
      }
      part(ee) {
        const Qe = this.decoded.get(ee);
        if (void 0 !== Qe) return Qe;
        const je = this.decode(ee).catch((Qe => {
          throw this.decoded.delete(ee), Qe instanceof Me.d ? Qe : new Me.d("decode", `grayscale armour ${le.d[ee]}`, {
            cause: Qe
          })
        }));
        return this.decoded.set(ee, je), je
      }
    }
  },
  45225: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      h: () => Ne,
      k: () => oe,
      m: () => Ke,
      p: () => fe
    });
    var le = je(39786),
      Me = je(45227),
      ae = je(45229);
    const Re = 396,
      ne = 1,
      Ye = 2,
      re = 3,
      oe = {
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
      ie = 0,
      Ae = 1,
      we = 2;

    function fe(ee) {
      const Qe = (0, le.k)();
      Qe.catch((() => {}));
      let Me = null;
      return {
        glbUrl: ee,
        lifeformAtlasUrl: async ee => (await Qe).lifeformAtlasUrl(ee),
        armourAtlasUrl: async () => (await je.e(263).then((() => je(37348)))).armourAtlasUrl,
        capeUrl: async ee => (await Qe).capeUrl(ee),
        attachmentImageUrl: async ee => (await Qe).attachmentImageUrl(ee),
        blockImageUrl: async ee => (await Qe).blockImageUrl(ee),
        groupAtlasUrl: async ee => (await Qe).groupAtlasUrl(ee),
        particleTextureUrl: async ee => (await Qe).particleTextureUrl(ee),
        particleItemUrl: async ee => (Me ??= je.e(49).then((() => je(58424))).catch((ee => {
          throw Me = null, ee
        })), (await Me).particleItemUrl(ee))
      }
    }
    class Ne {
      constructor(ee, Qe) {
        var je, Re, ne, Ye;
        let re = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ee, this.onFailure = Qe, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.sw = !1, this.load = null !== (je = re.load) && void 0 !== je ? je : (ee, Qe, je) => (0, ae.j)(this, ee, re.fetchImage, Qe, je), this.release = null !== (Re = re.release) && void 0 !== Re ? Re : ee => {
          (0, ae.p)(this, ee)
        }, this.fetchFile = null !== (ne = re.fetchFile) && void 0 !== ne ? ne : ee => (0, le.h)(ee), this.greyscaleArmour = null !== (Ye = re.greyscaleArmour) && void 0 !== Ye ? Ye : Me.c
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ee, Qe) {
        this.glbWrittenImages.set(ee, he(Qe))
      }
      glbTaken(ee, Qe) {
        const je = this.glbWrittenImages.get(ee);
        this.glbWrittenImages.delete(ee), Qe && this.setGlbImages(ee, void 0 !== je && je.length > 0 ? je : void 0)
      }
      setGlbImages(ee, Qe) {
        var je;
        this.glbTakenCount.set(ee, (null !== (je = this.glbTakenCount.get(ee)) && void 0 !== je ? je : 0) + 1), void 0 === Qe ? this.glbImages.delete(ee) : this.glbImages.set(ee, Qe);
        const le = [];
        for (const {
            key: Me
          }
          of this.loading.values()) Me.kind === oe.Glb && Me.word === ee && le.push(Me);
        for (let Me = this.ready.length - 1; Me >= 0; Me--) {
          const {
            key: Qe,
            id: je
          } = this.ready[Me];
          Qe.kind === oe.Glb && Qe.word === ee && (this.ready.splice(Me, 1), null !== je && (this.answered.delete(je), this.release(je)), le.push(Qe))
        }
        this.loadAgain(le)
      }
      onEvent(ee) {
        if (this.sw) return;
        const Qe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
        for (let je = 0; je + 8 <= ee.byteLength; je += 8) {
          const ee = Qe.getUint8(je),
            le = Qe.getUint32(je + 4, !0);
          if (ee === re) {
            this.answered.delete(le), this.release(le);
            continue
          }
          const Me = {
            kind: Qe.getUint8(je + 1),
            index: Qe.getUint8(je + 2),
            word: le
          };
          ee === ne ? this.want(Me) : ee === Ye && this.loading.delete(Pe(Me))
        }
      }
      reload(ee, Qe) {
        const je = je => ee.includes(je.kind) && (void 0 === Qe || Qe(je)),
          le = new Map;
        for (const Me of this.answered.values()) je(Me) && le.set(Pe(Me), Me);
        for (const [Me, {
            key: ae
          }] of this.loading) je(ae) && le.set(Me, ae);
        this.loadAgain(le.values())
      }
      loadAgain(ee) {
        for (const Qe of ee) this.loading.delete(Pe(Qe)), this.want(Qe)
      }
      drain(ee) {
        if (null !== ee)
          for (; this.ready.length > 0;) {
            if (!ee(Re, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.sw = !0, this.loading.clear(), this.ready.length = 0;
        for (const ee of this.answered.keys()) this.release(ee);
        this.answered.clear()
      }
      want(ee) {
        const Qe = Pe(ee);
        if (this.loading.has(Qe)) return;
        const je = {
          key: ee
        };
        this.loading.set(Qe, je), this.loadKey(ee).then((le => {
          this.sw || this.loading.get(Qe) !== je ? this.release(le.id) : (this.loading.delete(Qe), this.answered.set(le.id, ee), this.ready.push({
            record: pe(ee, ie, le),
            key: ee,
            id: le.id
          }))
        }), (le => {
          if (this.sw || this.loading.get(Qe) !== je) return;
          this.loading.delete(Qe), this.onFailure({
            key: ee,
            error: le
          });
          const Me = le instanceof ae.d && "decode" === le.stage ? Ae : we;
          this.ready.push({
            record: pe(ee, Me, null),
            key: ee,
            id: null
          })
        }))
      }
      async loadKey(ee) {
        switch (ee.kind) {
          case oe.Glb:
            return this.load(await this.glbImage(ee), "none");
          case oe.LifeformAtlas:
            return this.load(me(await this.sources.lifeformAtlasUrl(ee.word), ee), "none", !0);
          case oe.ArmourAtlas:
            return this.load(me(await this.sources.armourAtlasUrl(), ee), "none");
          case oe.Cape:
            return this.load(me(await this.sources.capeUrl(ee.word), ee), "none");
          case oe.AttachmentImage:
            return this.load(me(await this.sources.attachmentImageUrl(ee.word), ee), "none");
          case oe.GroupAtlas:
            return this.load(me(await this.sources.groupAtlasUrl(ee.word), ee), "none");
          case oe.BlockImage:
            return this.load(me(await this.sources.blockImageUrl(ee.word), ee), "none");
          case oe.Particle: {
            const Qe = await (ee.index === Ke.Item ? this.sources.particleItemUrl(ee.word) : this.sources.particleTextureUrl(ee.word));
            return this.load(me(Qe, ee), "flipY")
          }
          case oe.GreyscaleArmour:
            return this.greyscaleArmour.load(ee.index, ee.word);
          default:
            throw new ae.d("fetch", `image kind ${ee.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ee) {
        var Qe;
        let je = this.glbImages.get(ee.word);
        if (void 0 === je) {
          const Qe = this.glbTakenCount.get(ee.word),
            le = me(await this.sources.glbUrl(ee.word), ee);
          try {
            je = he(await this.fetchFile(le))
          } catch (Me) {
            throw new ae.d("fetch", le, {
              cause: Me
            })
          }
          this.glbTakenCount.get(ee.word) === Qe && this.glbImages.set(ee.word, je)
        }
        const le = null === (Qe = je) || void 0 === Qe ? void 0 : Qe[ee.index];
        if (!le) throw new ae.d("decode", `image ${ee.index} of file ${2147483647&ee.word}`, {
          cause: null
        });
        return le
      }
    }

    function Pe(ee) {
      let {
        kind: Qe,
        index: je,
        word: le
      } = ee;
      return `${Qe}:${je}:${le}`
    }

    function me(ee, Qe) {
      if (null === ee) throw new ae.d("fetch", `no URL for image ${Pe(Qe)}`, {
        cause: null
      });
      return ee
    }

    function pe(ee, Qe, je) {
      var le, Me, ae;
      const Re = new Uint8Array(16),
        ne = new DataView(Re.buffer);
      return ne.setUint8(0, ee.kind), ne.setUint8(1, ee.index), ne.setUint8(2, Qe), ne.setUint32(4, ee.word, !0), ne.setUint32(8, null !== (le = null === je || void 0 === je ? void 0 : je.id) && void 0 !== le ? le : 0, !0), ne.setUint16(12, Math.min(null !== (Me = null === je || void 0 === je ? void 0 : je.width) && void 0 !== Me ? Me : 0, 65535), !0), ne.setUint16(14, Math.min(null !== (ae = null === je || void 0 === je ? void 0 : je.height) && void 0 !== ae ? ae : 0, 65535), !0), Re
    }
    const ce = 1179937895,
      ve = 1313821514,
      Se = 5130562;

    function he(ee) {
      var Qe;
      const je = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      if (ee.byteLength < 20 || je.getUint32(0, !0) !== ce || je.getUint32(16, !0) !== ve) return [];
      let le, Me = 20 + je.getUint32(12, !0);
      try {
        le = JSON.parse((new TextDecoder).decode(ee.subarray(20, Me)))
      } catch {
        return []
      }
      for (; Me + 8 <= ee.byteLength && je.getUint32(Me + 4, !0) !== Se;) Me += 8 + je.getUint32(Me, !0);
      const ae = null !== (Qe = le.images) && void 0 !== Qe ? Qe : [];
      if (0 === ae.length || Me + 8 > ee.byteLength) return ae.map((() => null));
      const Re = ee.subarray(Me + 8, Math.min(ee.byteLength, Me + 8 + je.getUint32(Me, !0)));
      return ae.map((ee => {
        var Qe, je, Me;
        const ae = void 0 === ee.bufferView || null === (Qe = le.bufferViews) || void 0 === Qe ? void 0 : Qe[ee.bufferView];
        if (!ae || 0 !== (null !== (je = ae.buffer) && void 0 !== je ? je : 0) || void 0 === ae.byteLength) return null;
        const ne = null !== (Me = ae.byteOffset) && void 0 !== Me ? Me : 0,
          Ye = ne + ae.byteLength;
        return Ye <= Re.byteLength ? Re.slice(ne, Ye) : null
      }))
    }
  },
  45147: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(39341),
      Me = je(4469);

    function ae() {
      (0, Me.e)() && (0, le.m)()
    }
  },
  45235: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      h: () => ae,
      i: () => Ke,
      j: () => Re
    });
    var le = je(45225),
      Me = je(39786);
    const ae = new class {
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
        const Qe = void 0 !== this.session && void 0 === ee;
        if (this.change((() => {
            this.session = ee
          })), Qe)
          for (const je of [...this.pageListeners]) je()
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
        const Qe = this.current;
        if (ee(), this.current !== Qe)
          for (const je of this.listeners) je()
      }
    };

    function Re(ee, Qe) {
      return {
        ...ee,
        armourAtlasUrl: () => {
          var je, le;
          return null !== (je = null === (le = Qe()) || void 0 === le ? void 0 : le.armourAtlasUrl()) && void 0 !== je ? je : ee.armourAtlasUrl()
        },
        lifeformAtlasUrl: je => Ye(Qe(), (ee => ee.LIFEFORM_ATLAS_PATHS[je]), (() => ee.lifeformAtlasUrl(je))),
        groupAtlasUrl: je => Ye(Qe(), (ee => ee.GROUP_ATLAS_PATHS[je]), (() => ee.groupAtlasUrl(je))),
        particleItemUrl: le => re(Qe(), (async () => {
          const ee = await je.e(49).then((() => je(58424))).catch((() => null));
          return (null === ee || void 0 === ee ? void 0 : ee.particleItemSprite(le)) || null
        }), (() => ee.particleItemUrl(le))),
        blockImageUrl: je => re(Qe(), (async () => {
          var ee, Qe;
          return null !== (ee = null === (Qe = await ne()) || void 0 === Qe ? void 0 : Qe.blockImageName(je)) && void 0 !== ee ? ee : null
        }), (() => ee.blockImageUrl(je)))
      }
    }

    function ne() {
      return (0, Me.k)().catch((() => null))
    }

    function Ye(ee, Qe, je) {
      return re(ee, (async () => {
        var ee;
        const je = await ne(),
          le = null === je ? null : Qe(je),
          Me = null !== (ee = null === le || void 0 === le ? void 0 : le.slice(le.lastIndexOf("/") + 1)) && void 0 !== ee ? ee : null;
        return "Player_Atlas" === Me ? null : Me
      }), je)
    }
    async function re(ee, Qe, je) {
      if (null !== ee) {
        const je = await Qe(),
          le = null === je ? null : ee.textureUrl(je);
        if (null !== le) return le
      }
      return je()
    }
    const oe = 0;

    function Ke(ee) {
      const Qe = [le.k.ArmourAtlas, le.k.LifeformAtlas, le.k.GroupAtlas, le.k.BlockImage, le.k.Particle];
      ee.reload(Qe, (ee => {
        switch (ee.kind) {
          case le.k.Particle:
            return ee.index === le.m.Item;
          case le.k.LifeformAtlas:
            return ee.word !== oe;
          default:
            return !0
        }
      }))
    }
  },
  45168: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      h: () => ne,
      k: () => Me,
      n: () => ae
    });
    const le = 1e3;

    function Me() {
      Ye((() => {
        window.location.reload()
      }))
    }

    function ae() {
      return new Promise((() => {}))
    }

    function Re(ee) {
      Ye((() => {
        window.location.replace(ee(window.location.href))
      }))
    }

    function ne(ee) {
      Promise.resolve().then((() => je(127))).then((Qe => {
        let {
          currentUrl: je
        } = Qe;
        Re((() => je.mergeSearchParamsInto(ee)))
      }), (() => {
        Re((() => ee))
      }))
    }

    function Ye(ee) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => je(2119))).then((Qe => {
        let {
          prepareForUnloadWithoutConfirmation: je
        } = Qe;
        try {
          je()
        } catch (le) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", le), window.onbeforeunload = null
        }
        ee()
      }), (() => {
        window.onbeforeunload = null, ee()
      })) : ee()
    }
  },
  45141: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re,
      g: () => oe
    });
    var le = je(39373),
      Me = je(45124),
      ae = je(5958),
      Re = je(976),
      ne = je(39628),
      Ye = je(45147);
    async function re(ee, Qe) {
      return await Promise.all([(0, ae.i)(void 0, !0), (0, Re.o)()]), (0, Ye.c)(), (0, le.j)(ee, Me.f, {
        ...Qe,
        memoryMaximumBytes: (0, ne.f)()
      })
    }
    async function oe() {
      return await (0, ae.i)(void 0, !0), (0, le.l)((0, ne.f)())
    }
  },
  45178: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Se,
      g: () => ie,
      j: () => pe,
      m: () => ve,
      q: () => ce,
      t: () => he
    });
    var le = je(846),
      Me = je(20),
      ae = je(28),
      Re = je(5110),
      ne = je(1532),
      Ye = je(37012),
      re = je(938),
      oe = je(117),
      Ke = je(839);

    function ie() {
      var ee;
      const Qe = (0, Re.J)(),
        je = function(ee, Qe) {
          return {
            sampleCount: ee.antiAliasing ? 4 : 1,
            n: (0, Re.C)(ee.pixelScale, Qe),
            pixelated: (0, Re.y)(ee.pixelSmoothing)
          }
        }(Me.d.get("clientEscMenuOptions"), Qe);
      return je.sampleCount > 1 && (0, Ye.e)() && (je.sampleCount = 1), je.n = null !== (ee = (0, Ye.o)()) && void 0 !== ee ? ee : je.n, le.e.includes((0, oe.getSoftwareRenderer)()) && (je.sampleCount = 1, je.n = Math.max(je.n, (0, Re.C)(Ke.r.pixelScale, Qe))), je
    }
    let Ae = null,
      we = null;
    const fe = new Set;
    let Ne = null;

    function Pe() {
      for (const ee of fe) ee()
    }

    function me() {
      if (null === Ae) {
        const ee = document.createElement("div");
        ee.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ee.setAttribute("aria-hidden", "true"), document.body.append(ee), we = ee, Ae = new Re.c(ee, Pe)
      }
      return Ae
    }

    function pe(ee) {
      const Qe = (0, Re.m)(),
        [je, le] = me().size(Qe);
      return (0, Re.i)(je, le, Qe, ee.n)
    }

    function ce(ee) {
      var Qe, je, le, Me;
      const ae = (0, Re.m)(),
        [Ye, re] = me().size(ae);
      if (Ye <= 0 || re <= 0) return null;
      const oe = (0, Re.i)(Ye, re, ae, ie().n);
      return (0, Re.g)(ee, oe), ee.style.left = `${null!==(Qe=null===(je=Ne)||void 0===je?void 0:je.rect.left)&&void 0!==Qe?Qe:0}px`, ee.style.top = `${null!==(le=null===(Me=Ne)||void 0===Me?void 0:Me.rect.top)&&void 0!==le?le:0}px`, (0, ne.mb)(ee.style, Ne), oe
    }

    function ve(ee) {
      Ne = ee, me(), (0, ne.cb)(we.style, ee, ""), Pe()
    }

    function Se(ee, Qe) {
      ee.style.imageRendering = (0, Re.M)(Qe.pixelated)
    }

    function he(ee, Qe) {
      const je = (0, ae.k)("appManagerUpdated|clientEscMenuOptions", (() => {
          Se(ee, ie()), Qe()
        })),
        le = (0, Ye.B)(Qe),
        Me = (0, re.n)(Qe);
      return me(), fe.add(Qe), () => {
        je(), le(), Me(), fe.delete(Qe)
      }
    }
  },
  45243: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(45250),
      Me = je(45235);
    const ae = new class {
      constructor(ee) {
        this.pack = ee, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ee.onWanted((() => {
          this.release()
        }))
      }
      setGame(ee) {
        if (void 0 === ee && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Qe = this.inGame();
        if (this.game = ee, this.update(), this.inGame() !== Qe)
          for (const je of this.gameListeners) je()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, le.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Me.h)
  },
  45229: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => me,
      i: () => Ye,
      j: () => he,
      l: () => Se,
      p: () => Fe,
      r: () => ge
    });
    var le = je(3003);
    const Me = 8388608,
      ae = 1e3,
      Re = 3e4;
    class ne extends Error {
      constructor(ee, Qe, je) {
        super(`${"fetch"===ee?"fetching":"decoding"} ${Qe} failed`, je), this.stage = ee, this.source = Qe, this.name = "ShellImageError"
      }
    }
    async function Ye(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.H,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return oe(await re(ee, Qe), "string" === typeof ee ? ee : null, je)
    }
    async function re(ee, Qe) {
      if ("string" !== typeof ee) return ee;
      try {
        return await Qe(ee)
      } catch (je) {
        throw new ne("fetch", ee, {
          cause: je
        })
      }
    }
    async function oe(ee, Qe, je) {
      try {
        const Qe = new Blob([ee.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Qe, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: je
        })
      } catch (le) {
        throw new ne("decode", null !== Qe && void 0 !== Qe ? Qe : `${ee.byteLength} bytes`, {
          cause: le
        })
      }
    }
    let Ke = null;
    const ie = new Map;
    let Ae = 1;
    const we = new Map,
      fe = new Map,
      Ne = new Map;
    let Pe = null;

    function me(ee) {
      var Qe;
      if (Ke = ee, null !== ee) {
        null === (Qe = ee.VRe) || void 0 === Qe || Qe.call(ee, ve);
        for (const [Qe, je] of ie) pe(ee, Qe, je);
        ie.clear()
      }
    }

    function pe(ee, Qe, je) {
      we.has(Qe) && void 0 !== ee.DRe ? ee.DRe(Qe, je) : ee.uRe(Qe, je)
    }

    function ce(ee, Qe) {
      Ke ? pe(Ke, ee, Qe) : ie.set(ee, Qe)
    }

    function ve(ee) {
      const Qe = we.get(ee);
      void 0 === Qe || Qe.decoding || (Qe.decoding = !0, oe(Qe.bytes, Qe.url, Qe.orientation).then((je => {
        Qe.decoding = !1, we.get(ee) === Qe ? (Qe.failures = 0, ce(ee, je)) : je.close()
      }), (je => {
        Qe.decoding = !1, Qe.failures++, 1 === Qe.failures && console.warn(`shellImages: decoding image ${ee} again failed; trying again until it decodes`, je), setTimeout((() => {
          ve(ee)
        }), Math.min(ae * 2 ** (Qe.failures - 1), Re))
      })))
    }

    function Se(ee) {
      const Qe = Ae++;
      return ce(Qe, ee), Qe
    }
    async function he(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : le.H,
        Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (ae && "string" === typeof Qe && function() {
          if (null === Pe) {
            if ("undefined" === typeof window) return !1;
            let ee = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === ee) try {
              ee = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Pe = "off" !== ee
          }
          return Pe
        }()) {
        const le = function(ee, Qe, je, le) {
          const Me = `${je} ${ee}`,
            ae = fe.get(Me);
          if (void 0 === ae) {
            const ae = {
              key: Me,
              holders: new Set([le]),
              loaded: Ge(ee, Qe, je, !0)
            };
            return fe.set(Me, ae), ae.loaded.then((ee => {
              Ne.set(ee.id, ae)
            }), (() => {
              fe.get(Me) === ae && fe.delete(Me)
            })), ae.loaded
          }
          if (ae.holders.has(le)) return null;
          return ae.holders.add(le), ae.loaded.catch((() => Ge(ee, Qe, je, !0)))
        }(Qe, je, Me, ee);
        if (null !== le) return le
      }
      return Ge(Qe, je, Me, ae)
    }
    async function Ge(ee, Qe, je, le) {
      const ae = "string" === typeof ee ? ee : null,
        Re = await re(ee, Qe),
        ne = await oe(Re, ae, je),
        {
          width: Ye,
          height: Ke
        } = ne,
        ie = Ae++;
      return le && Ye * Ke * 4 >= Me && we.set(ie, {
        bytes: Re.slice(),
        url: ae,
        orientation: je,
        decoding: !1,
        failures: 0
      }), ce(ie, ne), {
        id: ie,
        width: Ye,
        height: Ke
      }
    }

    function Fe(ee, Qe) {
      const je = Ne.get(Qe);
      void 0 !== je && (!je.holders.delete(ee) || je.holders.size > 0) || te(Qe)
    }

    function ge(ee) {
      const Qe = Ne.get(ee);
      void 0 !== Qe && Qe.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ee} is shared: releaseHeldImage releases it once its last holder does`) : te(ee)
    }

    function te(ee) {
      var Qe;
      const je = Ne.get(ee);
      void 0 !== je && (Ne.delete(ee), fe.get(je.key) === je && fe.delete(je.key)), we.delete(ee);
      const le = ie.get(ee);
      if (le) return le.close(), void ie.delete(ee);
      null === (Qe = Ke) || void 0 === Qe || Qe.ene(ee)
    }
  },
  45138: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_models_bg.262570bf121c6b2d397f.wasm"
  },
  45133: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_workers_bg.10fdbec08d8c6aa27343.wasm"
  },
  41846: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  41842: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  41850: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  41836: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  41844: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  45124: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      f: () => le
    });
    const le = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new je.U(je(45133))
      }
    };
    const Me = {
      name: "bloxd_wasm_models",
      url: function() {
        return new je.U(je(45138))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);