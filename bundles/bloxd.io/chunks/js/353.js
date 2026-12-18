export const id = 353;
export const ids = [353];
export const modules = {
  44e3: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      e: () => ye
    });
    var Me = Ne(3070),
      qe = Ne(767);

    function ye(ee, Pe) {
      return null !== ee.gameSource && (0, Me.n)(Pe, ee.gameSource)
    }

    function Ye(ee, Pe) {
      if (null === ee.gameSource || "" === ee.gameSource || null === Pe) return !0;
      const Ne = (0, qe.h)(Pe) ? (0, qe.w)(Pe) : null;
      return null !== Ne && ye(ee, Ne)
    }
  },
  43951: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te
    });
    var Me = Ne(746),
      qe = Ne(43960),
      ye = Ne(41562);
    async function Ye(ee) {
      const Pe = await (0, qe.g)({
        Helmet: Ne(43962),
        Chestplate: Ne(43965),
        Gauntlets: Ne(43970),
        Leggings: Ne(43974),
        Boots: Ne(43978)
      } [Me.b[ee]]);
      try {
        return (0, ye.t)(Pe)
      } finally {
        Pe.close()
      }
    }
    const te = new class {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe.m;
        this.decode = ee, this.register = Pe, this.decoded = new Map
      }
      warm() {
        for (let ee = 0; ee < Me.b.length; ee++) this.part(ee).catch((Pe => {
          console.warn(`The grayscale armour ${Me.b[ee]} image didn't decode ahead of use`, Pe)
        }))
      }
      async load(ee, Pe) {
        const {
          width: Ne,
          height: ye,
          pixels: Ye
        } = await this.part(ee), te = new ImageData(function(ee, Pe) {
          const Ne = new Uint8ClampedArray(ee.length);
          for (let Me = 0; Me < ee.length; Me += 4) Ne[Me] = Math.round(ee[Me] * Pe[0] / 255), Ne[Me + 1] = Math.round(ee[Me + 1] * Pe[1] / 255), Ne[Me + 2] = Math.round(ee[Me + 2] * Pe[2] / 255), Ne[Me + 3] = ee[Me + 3];
          return Ne
        }(Ye, function(ee) {
          return [ee >>> 16 & 255, ee >>> 8 & 255, 255 & ee]
        }(Pe)), Ne, ye);
        let le;
        try {
          le = await createImageBitmap(te, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (se) {
          throw new qe.b("decode", `grayscale armour ${Me.b[ee]}`, {
            cause: se
          })
        }
        return {
          id: this.register(le),
          width: Ne,
          height: ye
        }
      }
      part(ee) {
        const Pe = this.decoded.get(ee);
        if (void 0 !== Pe) return Pe;
        const Ne = this.decode(ee).catch((Pe => {
          throw this.decoded.delete(ee), Pe instanceof qe.b ? Pe : new qe.b("decode", `grayscale armour ${Me.b[ee]}`, {
            cause: Pe
          })
        }));
        return this.decoded.set(ee, Ne), Ne
      }
    }
  },
  43879: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye
    });
    var Me = Ne(1033),
      qe = Ne(1024),
      ye = Ne(5984);
    const Ye = new class {
      constructor(ee) {
        this.deps = ee, this.enabled = void 0, this.restoredCount = 0
      }
      beforeFrame(ee, Pe) {
        this.enabled ??= this.deps.on();
        const Ne = this.enabled && this.restoredCount < 3 && this.deps.hidden(Pe),
          {
            L_: Me
          } = ee;
        null === Me || void 0 === Me || Me(Ne)
      }
      lost(ee) {
        var Pe, Ne;
        const Me = !0 === this.enabled && !0 === (null === ee || void 0 === ee || null === (Pe = (Ne = ee).S_) || void 0 === Pe ? void 0 : Pe.call(Ne));
        return Me && this.restoredCount++, Me
      }
      get restored() {
        return this.restoredCount
      }
    }({
      on: ye.e,
      hidden: ee => "hidden" === (0, qe.h)((0, Me.l)(), ee)
    })
  },
  43948: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      g: () => He,
      i: () => xe,
      j: () => Re,
      l: () => ue
    });
    var Me = Ne(41553),
      qe = Ne(41545),
      ye = Ne(43951),
      Ye = Ne(43960);
    const te = 396,
      le = 1,
      se = 2,
      Qe = 3,
      xe = {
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
      Re = {
        File: 0,
        Item: 1
      },
      Le = 0,
      me = 1,
      he = 2;

    function ue(ee) {
      const Pe = (0, Me.p)();
      Pe.catch((() => {}));
      let qe = null;
      return {
        glbUrl: ee,
        lifeformAtlasUrl: async ee => (await Pe).lifeformAtlasUrl(ee),
        armourAtlasUrl: async () => (await Ne.e(10).then((() => Ne(39170)))).armourAtlasUrl,
        capeUrl: async ee => (await Pe).capeUrl(ee),
        attachmentImageUrl: async ee => (await Pe).attachmentImageUrl(ee),
        blockImageUrl: async ee => (await Pe).blockImageUrl(ee),
        groupAtlasUrl: async ee => (await Pe).groupAtlasUrl(ee),
        particleTextureUrl: async ee => (await Pe).particleTextureUrl(ee),
        particleItemUrl: async ee => (qe ??= Ne.e(54).then((() => Ne(56090))).catch((ee => {
          throw qe = null, ee
        })), (await qe).particleItemUrl(ee))
      }
    }
    class He {
      constructor(ee, Pe) {
        var Ne, te, le, se, Qe;
        let xe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ee, this.onFailure = Pe, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.DL = !1;
        const Re = null !== (Ne = xe.pace) && void 0 !== Ne ? Ne : qe.f,
          Le = null !== (te = xe.load) && void 0 !== te ? te : (ee, Pe, Ne) => (0, Ye.h)(this, ee, xe.fetchImage, Pe, Ne);
        this.load = (ee, Pe, Ne) => Re((() => Le(ee, Pe, Ne))), this.release = null !== (le = xe.release) && void 0 !== le ? le : ee => {
          (0, Ye.r)(this, ee)
        }, this.fetchFile = null !== (se = xe.fetchFile) && void 0 !== se ? se : ee => (0, Me.i)(ee), this.greyscaleArmour = null !== (Qe = xe.greyscaleArmour) && void 0 !== Qe ? Qe : ye.c
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ee, Pe) {
        this.glbWrittenImages.set(ee, je(Pe))
      }
      glbTaken(ee, Pe) {
        const Ne = this.glbWrittenImages.get(ee);
        this.glbWrittenImages.delete(ee), Pe && this.setGlbImages(ee, void 0 !== Ne && Ne.length > 0 ? Ne : void 0)
      }
      setGlbImages(ee, Pe) {
        var Ne;
        this.glbTakenCount.set(ee, (null !== (Ne = this.glbTakenCount.get(ee)) && void 0 !== Ne ? Ne : 0) + 1), void 0 === Pe ? this.glbImages.delete(ee) : this.glbImages.set(ee, Pe);
        const Me = [];
        for (const {
            key: qe
          }
          of this.loading.values()) qe.kind === xe.Glb && qe.word === ee && Me.push(qe);
        for (let qe = this.ready.length - 1; qe >= 0; qe--) {
          const {
            key: Pe,
            id: Ne
          } = this.ready[qe];
          Pe.kind === xe.Glb && Pe.word === ee && (this.ready.splice(qe, 1), null !== Ne && (this.answered.delete(Ne), this.release(Ne)), Me.push(Pe))
        }
        this.loadAgain(Me)
      }
      onEvent(ee) {
        if (this.DL) return;
        const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
        for (let Ne = 0; Ne + 8 <= ee.byteLength; Ne += 8) {
          const ee = Pe.getUint8(Ne),
            Me = Pe.getUint32(Ne + 4, !0);
          if (ee === Qe) {
            this.answered.delete(Me), this.release(Me);
            continue
          }
          const qe = {
            kind: Pe.getUint8(Ne + 1),
            index: Pe.getUint8(Ne + 2),
            word: Me
          };
          ee === le ? this.want(qe) : ee === se && this.loading.delete(Xe(qe))
        }
      }
      reload(ee, Pe) {
        const Ne = Ne => ee.includes(Ne.kind) && (void 0 === Pe || Pe(Ne)),
          Me = new Map;
        for (const qe of this.answered.values()) Ne(qe) && Me.set(Xe(qe), qe);
        for (const [qe, {
            key: ye
          }] of this.loading) Ne(ye) && Me.set(qe, ye);
        this.loadAgain(Me.values())
      }
      loadAgain(ee) {
        for (const Pe of ee) this.loading.delete(Xe(Pe)), this.want(Pe)
      }
      drain(ee) {
        if (null !== ee)
          for (; this.ready.length > 0;) {
            if (!ee(te, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.DL = !0, this.loading.clear(), this.ready.length = 0;
        for (const ee of this.answered.keys()) this.release(ee);
        this.answered.clear()
      }
      want(ee) {
        const Pe = Xe(ee);
        if (this.loading.has(Pe)) return;
        const Ne = {
          key: ee
        };
        this.loading.set(Pe, Ne), this.loadKey(ee).then((Me => {
          this.DL || this.loading.get(Pe) !== Ne ? this.release(Me.id) : (this.loading.delete(Pe), this.answered.set(Me.id, ee), this.ready.push({
            record: Ve(ee, Le, Me),
            key: ee,
            id: Me.id
          }))
        }), (Me => {
          if (this.DL || this.loading.get(Pe) !== Ne) return;
          this.loading.delete(Pe), this.onFailure({
            key: ee,
            error: Me
          });
          const qe = Me instanceof Ye.b && "decode" === Me.stage ? me : he;
          this.ready.push({
            record: Ve(ee, qe, null),
            key: ee,
            id: null
          })
        }))
      }
      async loadKey(ee) {
        switch (ee.kind) {
          case xe.Glb:
            return this.load(await this.glbImage(ee), "none");
          case xe.LifeformAtlas:
            return this.load(de(await this.sources.lifeformAtlasUrl(ee.word), ee), "none", !0);
          case xe.ArmourAtlas:
            return this.load(de(await this.sources.armourAtlasUrl(), ee), "none");
          case xe.Cape:
            return this.load(de(await this.sources.capeUrl(ee.word), ee), "none");
          case xe.AttachmentImage:
            return this.load(de(await this.sources.attachmentImageUrl(ee.word), ee), "none");
          case xe.GroupAtlas:
            return this.load(de(await this.sources.groupAtlasUrl(ee.word), ee), "none");
          case xe.BlockImage:
            return this.load(de(await this.sources.blockImageUrl(ee.word), ee), "none");
          case xe.Particle: {
            const Pe = await (ee.index === Re.Item ? this.sources.particleItemUrl(ee.word) : this.sources.particleTextureUrl(ee.word));
            return this.load(de(Pe, ee), "flipY")
          }
          case xe.GreyscaleArmour:
            return this.greyscaleArmour.load(ee.index, ee.word);
          default:
            throw new Ye.b("fetch", `image kind ${ee.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(ee) {
        var Pe;
        let Ne = this.glbImages.get(ee.word);
        if (void 0 === Ne) {
          const Pe = this.glbTakenCount.get(ee.word),
            Me = de(await this.sources.glbUrl(ee.word), ee);
          try {
            Ne = je(await this.fetchFile(Me))
          } catch (qe) {
            throw new Ye.b("fetch", Me, {
              cause: qe
            })
          }
          this.glbTakenCount.get(ee.word) === Pe && this.glbImages.set(ee.word, Ne)
        }
        const Me = null === (Pe = Ne) || void 0 === Pe ? void 0 : Pe[ee.index];
        if (!Me) throw new Ye.b("decode", `image ${ee.index} of file ${2147483647&ee.word}`, {
          cause: null
        });
        return Me
      }
    }

    function Xe(ee) {
      let {
        kind: Pe,
        index: Ne,
        word: Me
      } = ee;
      return `${Pe}:${Ne}:${Me}`
    }

    function de(ee, Pe) {
      if (null === ee) throw new Ye.b("fetch", `no URL for image ${Xe(Pe)}`, {
        cause: null
      });
      return ee
    }

    function Ve(ee, Pe, Ne) {
      var Me, qe, ye;
      const Ye = new Uint8Array(16),
        te = new DataView(Ye.buffer);
      return te.setUint8(0, ee.kind), te.setUint8(1, ee.index), te.setUint8(2, Pe), te.setUint32(4, ee.word, !0), te.setUint32(8, null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Me ? Me : 0, !0), te.setUint16(12, Math.min(null !== (qe = null === Ne || void 0 === Ne ? void 0 : Ne.width) && void 0 !== qe ? qe : 0, 65535), !0), te.setUint16(14, Math.min(null !== (ye = null === Ne || void 0 === Ne ? void 0 : Ne.height) && void 0 !== ye ? ye : 0, 65535), !0), Ye
    }
    const Fe = 1179937895,
      Se = 1313821514,
      Ze = 5130562;

    function je(ee) {
      var Pe;
      const Ne = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      if (ee.byteLength < 20 || Ne.getUint32(0, !0) !== Fe || Ne.getUint32(16, !0) !== Se) return [];
      let Me, qe = 20 + Ne.getUint32(12, !0);
      try {
        Me = JSON.parse((new TextDecoder).decode(ee.subarray(20, qe)))
      } catch {
        return []
      }
      for (; qe + 8 <= ee.byteLength && Ne.getUint32(qe + 4, !0) !== Ze;) qe += 8 + Ne.getUint32(qe, !0);
      const ye = null !== (Pe = Me.images) && void 0 !== Pe ? Pe : [];
      if (0 === ye.length || qe + 8 > ee.byteLength) return ye.map((() => null));
      const Ye = ee.subarray(qe + 8, Math.min(ee.byteLength, qe + 8 + Ne.getUint32(qe, !0)));
      return ye.map((ee => {
        var Pe, Ne, qe;
        const ye = void 0 === ee.bufferView || null === (Pe = Me.bufferViews) || void 0 === Pe ? void 0 : Pe[ee.bufferView];
        if (!ye || 0 !== (null !== (Ne = ye.buffer) && void 0 !== Ne ? Ne : 0) || void 0 === ye.byteLength) return null;
        const te = null !== (qe = ye.byteOffset) && void 0 !== qe ? qe : 0,
          le = te + ye.byteLength;
        return le <= Ye.byteLength ? Ye.slice(te, le) : null
      }))
    }
  },
  43986: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      e: () => ye,
      g: () => xe,
      h: () => Ye
    });
    var Me = Ne(43948),
      qe = Ne(41553);
    const ye = new class {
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
        const Pe = void 0 !== this.session && void 0 === ee;
        if (this.change((() => {
            this.session = ee
          })), Pe)
          for (const Ne of [...this.pageListeners]) Ne()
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
        const Pe = this.current;
        if (ee(), this.current !== Pe)
          for (const Ne of this.listeners) Ne()
      }
    };

    function Ye(ee, Pe) {
      return {
        ...ee,
        armourAtlasUrl: () => {
          var Ne, Me;
          return null !== (Ne = null === (Me = Pe()) || void 0 === Me ? void 0 : Me.armourAtlasUrl()) && void 0 !== Ne ? Ne : ee.armourAtlasUrl()
        },
        lifeformAtlasUrl: Ne => le(Pe(), (ee => ee.LIFEFORM_ATLAS_PATHS[Ne]), (() => ee.lifeformAtlasUrl(Ne))),
        groupAtlasUrl: Ne => le(Pe(), (ee => ee.GROUP_ATLAS_PATHS[Ne]), (() => ee.groupAtlasUrl(Ne))),
        particleItemUrl: Me => se(Pe(), (async () => {
          const ee = await Ne.e(54).then((() => Ne(56090))).catch((() => null));
          return (null === ee || void 0 === ee ? void 0 : ee.particleItemSprite(Me)) || null
        }), (() => ee.particleItemUrl(Me))),
        blockImageUrl: Ne => se(Pe(), (async () => {
          var ee, Pe;
          return null !== (ee = null === (Pe = await te()) || void 0 === Pe ? void 0 : Pe.blockImageName(Ne)) && void 0 !== ee ? ee : null
        }), (() => ee.blockImageUrl(Ne)))
      }
    }

    function te() {
      return (0, qe.p)().catch((() => null))
    }

    function le(ee, Pe, Ne) {
      return se(ee, (async () => {
        var ee;
        const Ne = await te(),
          Me = null === Ne ? null : Pe(Ne),
          qe = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.slice(Me.lastIndexOf("/") + 1)) && void 0 !== ee ? ee : null;
        return "Player_Atlas" === qe ? null : qe
      }), Ne)
    }
    async function se(ee, Pe, Ne) {
      if (null !== ee) {
        const Ne = await Pe(),
          Me = null === Ne ? null : ee.textureUrl(Ne);
        if (null !== Me) return Me
      }
      return Ne()
    }
    const Qe = 0;

    function xe(ee) {
      const Pe = [Me.i.ArmourAtlas, Me.i.LifeformAtlas, Me.i.GroupAtlas, Me.i.BlockImage, Me.i.Particle];
      ee.reload(Pe, (ee => {
        switch (ee.kind) {
          case Me.i.Particle:
            return ee.index === Me.j.Item;
          case Me.i.LifeformAtlas:
            return ee.word !== Qe;
          default:
            return !0
        }
      }))
    }
  },
  43864: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me,
      f: () => te,
      i: () => qe,
      k: () => ye
    });
    const Me = 1e3;

    function qe() {
      le((() => {
        window.location.reload()
      }))
    }

    function ye() {
      return new Promise((() => {}))
    }

    function Ye(ee) {
      le((() => {
        window.location.replace(ee(window.location.href))
      }))
    }

    function te(ee) {
      Promise.resolve().then((() => Ne(114))).then((Pe => {
        let {
          currentUrl: Ne
        } = Pe;
        Ye((() => Ne.mergeSearchParamsInto(ee)))
      }), (() => {
        Ye((() => ee))
      }))
    }

    function le(ee) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Ne(2398))).then((Pe => {
        let {
          prepareForUnloadWithoutConfirmation: Ne
        } = Pe;
        try {
          Ne()
        } catch (Me) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Me), window.onbeforeunload = null
        }
        ee()
      }), (() => {
        window.onbeforeunload = null, ee()
      })) : ee()
    }
  },
  43992: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(44e3),
      qe = Ne(43986);
    const ye = new class {
      constructor(ee) {
        this.pack = ee, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ee.onWanted((() => {
          this.release()
        }))
      }
      setGame(ee) {
        if (void 0 === ee && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Pe = this.inGame();
        if (this.game = ee, this.update(), this.inGame() !== Pe)
          for (const Ne of this.gameListeners) Ne()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Me.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(qe.e)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);