export const id = 295;
export const ids = [295];
export const modules = {
  43435: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      d: () => vY
    });
    var lY = bY(2900),
      HY = bY(753);

    function vY(YY, QY) {
      return null !== YY.gameSource && (0, lY.m)(QY, YY.gameSource)
    }

    function qY(YY, QY) {
      if (null === YY.gameSource || "" === YY.gameSource || null === QY) return !0;
      const bY = (0, HY.m)(QY) ? (0, HY.x)(QY) : null;
      return null !== bY && vY(YY, bY)
    }
  },
  43377: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY
    });
    var lY = bY(722),
      HY = bY(43383),
      vY = bY(41200);
    async function qY(YY) {
      const QY = await (0, HY.e)({
        Helmet: bY(43392),
        Chestplate: bY(43394),
        Gauntlets: bY(43399),
        Leggings: bY(43404),
        Boots: bY(43413)
      } [lY.b[YY]]);
      try {
        return (0, vY.o)(QY)
      } finally {
        QY.close()
      }
    }
    const BY = new class {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HY.l;
        this.decode = YY, this.register = QY, this.decoded = new Map
      }
      warm() {
        for (let YY = 0; YY < lY.b.length; YY++) this.part(YY).catch((QY => {
          console.warn(`The grayscale armour ${lY.b[YY]} image didn't decode ahead of use`, QY)
        }))
      }
      async load(YY, QY) {
        const {
          width: bY,
          height: vY,
          pixels: qY
        } = await this.part(YY), BY = new ImageData(function(YY, QY) {
          const bY = new Uint8ClampedArray(YY.length);
          for (let lY = 0; lY < YY.length; lY += 4) bY[lY] = Math.round(YY[lY] * QY[0] / 255), bY[lY + 1] = Math.round(YY[lY + 1] * QY[1] / 255), bY[lY + 2] = Math.round(YY[lY + 2] * QY[2] / 255), bY[lY + 3] = YY[lY + 3];
          return bY
        }(qY, function(YY) {
          return [YY >>> 16 & 255, YY >>> 8 & 255, 255 & YY]
        }(QY)), bY, vY);
        let VY;
        try {
          VY = await createImageBitmap(BY, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (yY) {
          throw new HY.b("decode", `grayscale armour ${lY.b[YY]}`, {
            cause: yY
          })
        }
        return {
          id: this.register(VY),
          width: bY,
          height: vY
        }
      }
      part(YY) {
        const QY = this.decoded.get(YY);
        if (void 0 !== QY) return QY;
        const bY = this.decode(YY).catch((QY => {
          throw this.decoded.delete(YY), QY instanceof HY.b ? QY : new HY.b("decode", `grayscale armour ${lY.b[YY]}`, {
            cause: QY
          })
        }));
        return this.decoded.set(YY, bY), bY
      }
    }
  },
  43372: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      h: () => KY,
      i: () => ZY,
      j: () => fY,
      n: () => xY
    });
    var lY = bY(41190),
      HY = bY(41185),
      vY = bY(43377),
      qY = bY(43383);
    const BY = 396,
      VY = 1,
      yY = 2,
      pY = 3,
      ZY = {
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
      fY = {
        File: 0,
        Item: 1
      },
      CY = 0,
      oY = 1,
      FY = 2;

    function xY(YY) {
      const QY = (0, lY.n)();
      QY.catch((() => {}));
      let HY = null;
      return {
        glbUrl: YY,
        lifeformAtlasUrl: async YY => (await QY).lifeformAtlasUrl(YY),
        armourAtlasUrl: async () => (await bY.e(10).then((() => bY(38768)))).armourAtlasUrl,
        capeUrl: async YY => (await QY).capeUrl(YY),
        attachmentImageUrl: async YY => (await QY).attachmentImageUrl(YY),
        blockImageUrl: async YY => (await QY).blockImageUrl(YY),
        groupAtlasUrl: async YY => (await QY).groupAtlasUrl(YY),
        particleTextureUrl: async YY => (await QY).particleTextureUrl(YY),
        particleItemUrl: async YY => (HY ??= bY.e(50).then((() => bY(55833))).catch((YY => {
          throw HY = null, YY
        })), (await HY).particleItemUrl(YY))
      }
    }
    class KY {
      constructor(YY, QY) {
        var bY, BY, VY, yY, pY;
        let ZY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = YY, this.onFailure = QY, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Sf = !1;
        const fY = null !== (bY = ZY.pace) && void 0 !== bY ? bY : HY.d,
          CY = null !== (BY = ZY.load) && void 0 !== BY ? BY : (YY, QY, bY) => (0, qY.g)(this, YY, ZY.fetchImage, QY, bY);
        this.load = (YY, QY, bY) => fY((() => CY(YY, QY, bY))), this.release = null !== (VY = ZY.release) && void 0 !== VY ? VY : YY => {
          (0, qY.q)(this, YY)
        }, this.fetchFile = null !== (yY = ZY.fetchFile) && void 0 !== yY ? yY : YY => (0, lY.h)(YY), this.greyscaleArmour = null !== (pY = ZY.greyscaleArmour) && void 0 !== pY ? pY : vY.b
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(YY, QY) {
        this.glbWrittenImages.set(YY, PY(QY))
      }
      glbTaken(YY, QY) {
        const bY = this.glbWrittenImages.get(YY);
        this.glbWrittenImages.delete(YY), QY && this.setGlbImages(YY, void 0 !== bY && bY.length > 0 ? bY : void 0)
      }
      setGlbImages(YY, QY) {
        var bY;
        this.glbTakenCount.set(YY, (null !== (bY = this.glbTakenCount.get(YY)) && void 0 !== bY ? bY : 0) + 1), void 0 === QY ? this.glbImages.delete(YY) : this.glbImages.set(YY, QY);
        const lY = [];
        for (const {
            key: HY
          }
          of this.loading.values()) HY.kind === ZY.Glb && HY.word === YY && lY.push(HY);
        for (let HY = this.ready.length - 1; HY >= 0; HY--) {
          const {
            key: QY,
            id: bY
          } = this.ready[HY];
          QY.kind === ZY.Glb && QY.word === YY && (this.ready.splice(HY, 1), null !== bY && (this.answered.delete(bY), this.release(bY)), lY.push(QY))
        }
        this.loadAgain(lY)
      }
      onEvent(YY) {
        if (this.Sf) return;
        const QY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength);
        for (let bY = 0; bY + 8 <= YY.byteLength; bY += 8) {
          const YY = QY.getUint8(bY),
            lY = QY.getUint32(bY + 4, !0);
          if (YY === pY) {
            this.answered.delete(lY), this.release(lY);
            continue
          }
          const HY = {
            kind: QY.getUint8(bY + 1),
            index: QY.getUint8(bY + 2),
            word: lY
          };
          YY === VY ? this.want(HY) : YY === yY && this.loading.delete(eY(HY))
        }
      }
      reload(YY, QY) {
        const bY = bY => YY.includes(bY.kind) && (void 0 === QY || QY(bY)),
          lY = new Map;
        for (const HY of this.answered.values()) bY(HY) && lY.set(eY(HY), HY);
        for (const [HY, {
            key: vY
          }] of this.loading) bY(vY) && lY.set(HY, vY);
        this.loadAgain(lY.values())
      }
      loadAgain(YY) {
        for (const QY of YY) this.loading.delete(eY(QY)), this.want(QY)
      }
      drain(YY) {
        if (null !== YY)
          for (; this.ready.length > 0;) {
            if (!YY(BY, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Sf = !0, this.loading.clear(), this.ready.length = 0;
        for (const YY of this.answered.keys()) this.release(YY);
        this.answered.clear()
      }
      want(YY) {
        const QY = eY(YY);
        if (this.loading.has(QY)) return;
        const bY = {
          key: YY
        };
        this.loading.set(QY, bY), this.loadKey(YY).then((lY => {
          this.Sf || this.loading.get(QY) !== bY ? this.release(lY.id) : (this.loading.delete(QY), this.answered.set(lY.id, YY), this.ready.push({
            record: GY(YY, CY, lY),
            key: YY,
            id: lY.id
          }))
        }), (lY => {
          if (this.Sf || this.loading.get(QY) !== bY) return;
          this.loading.delete(QY), this.onFailure({
            key: YY,
            error: lY
          });
          const HY = lY instanceof qY.b && "decode" === lY.stage ? oY : FY;
          this.ready.push({
            record: GY(YY, HY, null),
            key: YY,
            id: null
          })
        }))
      }
      async loadKey(YY) {
        switch (YY.kind) {
          case ZY.Glb:
            return this.load(await this.glbImage(YY), "none");
          case ZY.LifeformAtlas:
            return this.load(DY(await this.sources.lifeformAtlasUrl(YY.word), YY), "none", !0);
          case ZY.ArmourAtlas:
            return this.load(DY(await this.sources.armourAtlasUrl(), YY), "none");
          case ZY.Cape:
            return this.load(DY(await this.sources.capeUrl(YY.word), YY), "none");
          case ZY.AttachmentImage:
            return this.load(DY(await this.sources.attachmentImageUrl(YY.word), YY), "none");
          case ZY.GroupAtlas:
            return this.load(DY(await this.sources.groupAtlasUrl(YY.word), YY), "none");
          case ZY.BlockImage:
            return this.load(DY(await this.sources.blockImageUrl(YY.word), YY), "none");
          case ZY.Particle: {
            const QY = await (YY.index === fY.Item ? this.sources.particleItemUrl(YY.word) : this.sources.particleTextureUrl(YY.word));
            return this.load(DY(QY, YY), "flipY")
          }
          case ZY.GreyscaleArmour:
            return this.greyscaleArmour.load(YY.index, YY.word);
          default:
            throw new qY.b("fetch", `image kind ${YY.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(YY) {
        var QY;
        let bY = this.glbImages.get(YY.word);
        if (void 0 === bY) {
          const QY = this.glbTakenCount.get(YY.word),
            lY = DY(await this.sources.glbUrl(YY.word), YY);
          try {
            bY = PY(await this.fetchFile(lY))
          } catch (HY) {
            throw new qY.b("fetch", lY, {
              cause: HY
            })
          }
          this.glbTakenCount.get(YY.word) === QY && this.glbImages.set(YY.word, bY)
        }
        const lY = null === (QY = bY) || void 0 === QY ? void 0 : QY[YY.index];
        if (!lY) throw new qY.b("decode", `image ${YY.index} of file ${2147483647&YY.word}`, {
          cause: null
        });
        return lY
      }
    }

    function eY(YY) {
      let {
        kind: QY,
        index: bY,
        word: lY
      } = YY;
      return `${QY}:${bY}:${lY}`
    }

    function DY(YY, QY) {
      if (null === YY) throw new qY.b("fetch", `no URL for image ${eY(QY)}`, {
        cause: null
      });
      return YY
    }

    function GY(YY, QY, bY) {
      var lY, HY, vY;
      const qY = new Uint8Array(16),
        BY = new DataView(qY.buffer);
      return BY.setUint8(0, YY.kind), BY.setUint8(1, YY.index), BY.setUint8(2, QY), BY.setUint32(4, YY.word, !0), BY.setUint32(8, null !== (lY = null === bY || void 0 === bY ? void 0 : bY.id) && void 0 !== lY ? lY : 0, !0), BY.setUint16(12, Math.min(null !== (HY = null === bY || void 0 === bY ? void 0 : bY.width) && void 0 !== HY ? HY : 0, 65535), !0), BY.setUint16(14, Math.min(null !== (vY = null === bY || void 0 === bY ? void 0 : bY.height) && void 0 !== vY ? vY : 0, 65535), !0), qY
    }
    const AY = 1179937895,
      LY = 1313821514,
      mY = 5130562;

    function PY(YY) {
      var QY;
      const bY = new DataView(YY.buffer, YY.byteOffset, YY.byteLength);
      if (YY.byteLength < 20 || bY.getUint32(0, !0) !== AY || bY.getUint32(16, !0) !== LY) return [];
      let lY, HY = 20 + bY.getUint32(12, !0);
      try {
        lY = JSON.parse((new TextDecoder).decode(YY.subarray(20, HY)))
      } catch {
        return []
      }
      for (; HY + 8 <= YY.byteLength && bY.getUint32(HY + 4, !0) !== mY;) HY += 8 + bY.getUint32(HY, !0);
      const vY = null !== (QY = lY.images) && void 0 !== QY ? QY : [];
      if (0 === vY.length || HY + 8 > YY.byteLength) return vY.map((() => null));
      const qY = YY.subarray(HY + 8, Math.min(YY.byteLength, HY + 8 + bY.getUint32(HY, !0)));
      return vY.map((YY => {
        var QY, bY, HY;
        const vY = void 0 === YY.bufferView || null === (QY = lY.bufferViews) || void 0 === QY ? void 0 : QY[YY.bufferView];
        if (!vY || 0 !== (null !== (bY = vY.buffer) && void 0 !== bY ? bY : 0) || void 0 === vY.byteLength) return null;
        const BY = null !== (HY = vY.byteOffset) && void 0 !== HY ? HY : 0,
          VY = BY + vY.byteLength;
        return VY <= qY.byteLength ? qY.slice(BY, VY) : null
      }))
    }
  },
  43421: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      d: () => vY,
      f: () => ZY,
      i: () => qY
    });
    var lY = bY(43372),
      HY = bY(41190);
    const vY = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(YY) {
        this.change((() => {
          this.page = YY
        }))
      }
      setSessionFiles(YY) {
        const QY = void 0 !== this.session && void 0 === YY;
        if (this.change((() => {
            this.session = YY
          })), QY)
          for (const bY of [...this.pageListeners]) bY()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(YY) {
        return this.pageListeners.add(YY), () => {
          this.pageListeners.delete(YY)
        }
      }
      setFollower(YY) {
        this.follower = YY, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const YY of [...this.wantedListeners]) YY();
        this.startFollower()
      }
      onWanted(YY) {
        return this.wantedListeners.add(YY), () => {
          this.wantedListeners.delete(YY)
        }
      }
      onChange(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      startFollower() {
        const YY = this.follower;
        this.isWanted && null !== YY && (this.follower = null, YY((() => {
          this.follower = YY
        })))
      }
      change(YY) {
        const QY = this.current;
        if (YY(), this.current !== QY)
          for (const bY of this.listeners) bY()
      }
    };

    function qY(YY, QY) {
      return {
        ...YY,
        armourAtlasUrl: () => {
          var bY, lY;
          return null !== (bY = null === (lY = QY()) || void 0 === lY ? void 0 : lY.armourAtlasUrl()) && void 0 !== bY ? bY : YY.armourAtlasUrl()
        },
        lifeformAtlasUrl: bY => VY(QY(), (YY => YY.LIFEFORM_ATLAS_PATHS[bY]), (() => YY.lifeformAtlasUrl(bY))),
        groupAtlasUrl: bY => VY(QY(), (YY => YY.GROUP_ATLAS_PATHS[bY]), (() => YY.groupAtlasUrl(bY))),
        particleItemUrl: lY => yY(QY(), (async () => {
          const YY = await bY.e(50).then((() => bY(55833))).catch((() => null));
          return (null === YY || void 0 === YY ? void 0 : YY.particleItemSprite(lY)) || null
        }), (() => YY.particleItemUrl(lY))),
        blockImageUrl: bY => yY(QY(), (async () => {
          var YY, QY;
          return null !== (YY = null === (QY = await BY()) || void 0 === QY ? void 0 : QY.blockImageName(bY)) && void 0 !== YY ? YY : null
        }), (() => YY.blockImageUrl(bY)))
      }
    }

    function BY() {
      return (0, HY.n)().catch((() => null))
    }

    function VY(YY, QY, bY) {
      return yY(YY, (async () => {
        var YY;
        const bY = await BY(),
          lY = null === bY ? null : QY(bY),
          HY = null !== (YY = null === lY || void 0 === lY ? void 0 : lY.slice(lY.lastIndexOf("/") + 1)) && void 0 !== YY ? YY : null;
        return "Player_Atlas" === HY ? null : HY
      }), bY)
    }
    async function yY(YY, QY, bY) {
      if (null !== YY) {
        const bY = await QY(),
          lY = null === bY ? null : YY.textureUrl(bY);
        if (null !== lY) return lY
      }
      return bY()
    }
    const pY = 0;

    function ZY(YY) {
      const QY = [lY.i.ArmourAtlas, lY.i.LifeformAtlas, lY.i.GroupAtlas, lY.i.BlockImage, lY.i.Particle];
      YY.reload(QY, (YY => {
        switch (YY.kind) {
          case lY.i.Particle:
            return YY.index === lY.j.Item;
          case lY.i.LifeformAtlas:
            return YY.word !== pY;
          default:
            return !0
        }
      }))
    }
  },
  43290: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      e: () => BY,
      i: () => HY,
      j: () => vY
    });
    const lY = 1e3;

    function HY() {
      VY((() => {
        window.location.reload()
      }))
    }

    function vY() {
      return new Promise((() => {}))
    }

    function qY(YY) {
      VY((() => {
        window.location.replace(YY(window.location.href))
      }))
    }

    function BY(YY) {
      Promise.resolve().then((() => bY(118))).then((QY => {
        let {
          currentUrl: bY
        } = QY;
        qY((() => bY.mergeSearchParamsInto(YY)))
      }), (() => {
        qY((() => YY))
      }))
    }

    function VY(YY) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => bY(2297))).then((QY => {
        let {
          prepareForUnloadWithoutConfirmation: bY
        } = QY;
        try {
          bY()
        } catch (lY) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", lY), window.onbeforeunload = null
        }
        YY()
      }), (() => {
        window.onbeforeunload = null, YY()
      })) : YY()
    }
  },
  40842: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => DY,
      f: () => fY,
      h: () => xY,
      j: () => oY,
      l: () => CY,
      p: () => GY,
      r: () => KY,
      v: () => eY,
      z: () => FY
    });
    var lY = bY(6861);
    const HY = 30,
      vY = 4;
    let qY = 0,
      BY = [],
      VY = !1,
      yY = !1,
      pY = Number.NEGATIVE_INFINITY,
      ZY = [];

    function fY() {
      0 === qY && (VY = !1, yY = !1), qY++;
      let YY = !1;
      return () => {
        YY || (YY = !0, qY--)
      }
    }

    function CY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HY;
      qY + BY.length === 0 && (VY = !1);
      const QY = {
        fps: YY
      };
      return BY.push(QY), () => {
        const YY = BY.indexOf(QY);
        YY >= 0 && BY.splice(YY, 1)
      }
    }

    function oY(YY) {
      YY && (yY = !0)
    }

    function FY() {
      return yY
    }

    function xY(YY) {
      VY = YY
    }

    function KY() {
      return qY > 0
    }

    function eY(YY) {
      return (0, lY.e)(YY), !(qY + BY.length > 0 && (VY || YY - pY < 1e3 / Math.min(qY > 0 ? HY : 1 / 0, ...BY.map((YY => YY.fps))) - vY)) && (pY = YY, !0)
    }

    function DY(YY) {
      return ZY.push(YY), () => {
        ZY = ZY.filter((QY => QY !== YY))
      }
    }

    function GY() {
      if (0 === ZY.length) return;
      const YY = ZY;
      ZY = [];
      for (const bY of YY) try {
        bY()
      } catch (QY) {
        console.warn("[bloxd-previews] an after-draw callback threw", QY)
      }
    }
  },
  43302: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => LY,
      g: () => fY,
      j: () => DY,
      l: () => AY,
      p: () => GY,
      s: () => mY
    });
    var lY = bY(878),
      HY = bY(16),
      vY = bY(18),
      qY = bY(5615),
      BY = bY(1636),
      VY = bY(38210),
      yY = bY(997),
      pY = bY(105),
      ZY = bY(869);

    function fY() {
      var YY;
      const QY = (0, qY.z)(),
        bY = function(YY, QY) {
          return {
            sampleCount: YY.antiAliasing ? 4 : 1,
            n: (0, qY.q)(YY.pixelScale, QY),
            pixelated: (0, qY.o)(YY.pixelSmoothing)
          }
        }(HY.d.get("clientEscMenuOptions"), QY);
      return bY.sampleCount > 1 && (0, VY.b)() && (bY.sampleCount = 1), bY.n = null !== (YY = (0, VY.s)()) && void 0 !== YY ? YY : bY.n, lY.k.includes((0, pY.getSoftwareRenderer)()) && (bY.sampleCount = 1, bY.n = Math.max(bY.n, (0, qY.q)(ZY.o.pixelScale, QY))), bY
    }
    let CY = null,
      oY = null;
    const FY = new Set;
    let xY = null;

    function KY() {
      for (const YY of FY) YY()
    }

    function eY() {
      if (null === CY) {
        const YY = document.createElement("div");
        YY.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", YY.setAttribute("aria-hidden", "true"), document.body.append(YY), oY = YY, CY = new qY.b(YY, KY)
      }
      return CY
    }

    function DY(YY) {
      const QY = (0, qY.k)(),
        [bY, lY] = eY().size(QY);
      return (0, qY.h)(bY, lY, QY, YY.n)
    }

    function GY(YY) {
      var QY, bY, lY, HY;
      const vY = (0, qY.k)(),
        [VY, yY] = eY().size(vY);
      if (VY <= 0 || yY <= 0) return null;
      const pY = (0, qY.h)(VY, yY, vY, fY().n);
      return (0, qY.d)(YY, pY), YY.style.left = `${null!==(QY=null===(bY=xY)||void 0===bY?void 0:bY.rect.left)&&void 0!==QY?QY:0}px`, YY.style.top = `${null!==(lY=null===(HY=xY)||void 0===HY?void 0:HY.rect.top)&&void 0!==lY?lY:0}px`, (0, BY.jb)(YY.style, xY), pY
    }

    function AY(YY) {
      xY = YY, eY(), (0, BY.ab)(oY.style, YY, ""), KY()
    }

    function LY(YY, QY) {
      YY.style.imageRendering = (0, qY.C)(QY.pixelated)
    }

    function mY(YY, QY) {
      const bY = (0, vY.p)("appManagerUpdated|clientEscMenuOptions", (() => {
          LY(YY, fY()), QY()
        })),
        lY = (0, VY.A)(QY),
        HY = (0, yY.q)(QY);
      return eY(), FY.add(QY), () => {
        bY(), lY(), HY(), FY.delete(QY)
      }
    }
  },
  43428: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY
    });
    var lY = bY(43435),
      HY = bY(43421);
    const vY = new class {
      constructor(YY) {
        this.pack = YY, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, YY.onWanted((() => {
          this.release()
        }))
      }
      setGame(YY) {
        if (void 0 === YY && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const QY = this.inGame();
        if (this.game = YY, this.update(), this.inGame() !== QY)
          for (const bY of this.gameListeners) bY()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(YY) {
        return this.gameListeners.add(YY), () => {
          this.gameListeners.delete(YY)
        }
      }
      unwantedLeave(YY) {
        YY && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(YY) {
        null !== YY && YY === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const YY = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, YY && this.setGame(void 0)
      }
      setSettled(YY) {
        this.settle = YY, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, lY.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(HY.d)
  },
  43383: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => yY,
      c: () => LY,
      e: () => pY,
      g: () => wY,
      k: () => CY,
      l: () => hY,
      n: () => cY,
      q: () => gY,
      s: () => zY,
      u: () => jY
    });
    var lY = bY(3230),
      HY = bY(5570);
    const vY = 8388608,
      qY = 65536;
    const BY = 1e3,
      VY = 3e4;
    class yY extends Error {
      constructor(YY, QY, bY) {
        super(`${"fetch"===YY?"fetching":"decoding"} ${QY} failed`, bY), this.stage = YY, this.source = QY, this.name = "ShellImageError"
      }
    }
    async function pY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lY.E,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return oY(await ZY(YY, QY), "string" === typeof YY ? YY : null, bY)
    }
    async function ZY(YY, QY) {
      if ("string" !== typeof YY) return YY;
      try {
        return await QY(YY)
      } catch (bY) {
        throw new yY("fetch", YY, {
          cause: bY
        })
      }
    }
    let fY = null;

    function CY(YY) {
      fY = YY
    }
    async function oY(YY, QY, bY) {
      const lY = fY,
        HY = null === lY ? 0 : performance.now();
      let vY, qY = 0;
      try {
        const QY = new Blob([YY.slice()], {
            type: "image/png"
          }),
          HY = createImageBitmap(QY, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: bY
          });
        qY = null === lY ? 0 : performance.now(), vY = await HY
      } catch (BY) {
        throw new yY("decode", null !== QY && void 0 !== QY ? QY : `${YY.byteLength} bytes`, {
          cause: BY
        })
      }
      if (null !== lY) try {
        lY({
          url: QY,
          bytes: YY.byteLength,
          width: vY.width,
          height: vY.height,
          startMs: HY,
          returnedMs: qY,
          resolvedMs: performance.now()
        })
      } catch (VY) {
        console.warn("an image decode listener threw", VY)
      }
      return vY
    }
    let FY = null;
    const xY = new Map;
    let KY = 1;
    const eY = new Map,
      DY = new Map,
      GY = new Map;
    let AY = null;

    function LY(YY) {
      var QY;
      if (FY = YY, null !== YY) {
        null === (QY = YY.bYY) || void 0 === QY || QY.call(YY, rY);
        for (const [QY, bY] of xY) mY(YY, QY, bY);
        xY.clear()
      }
    }

    function mY(YY, QY, bY) {
      eY.has(QY) && void 0 !== YY.vYY ? YY.vYY(QY, bY) : YY.lYY(QY, bY)
    }

    function PY(YY, QY) {
      FY ? mY(FY, YY, QY) : xY.set(YY, QY)
    }

    function rY(YY) {
      const QY = eY.get(YY);
      void 0 === QY || QY.decoding || (QY.decoding = !0, oY(QY.bytes, QY.url, QY.orientation).then((bY => {
        QY.decoding = !1, eY.get(YY) === QY ? (QY.failures = 0, PY(YY, bY)) : bY.close()
      }), (bY => {
        QY.decoding = !1, QY.failures++, 1 === QY.failures && console.warn(`shellImages: decoding image ${YY} again failed; trying again until it decodes`, bY), setTimeout((() => {
          rY(YY)
        }), Math.min(BY * 2 ** (QY.failures - 1), VY))
      })))
    }

    function jY() {
      var YY;
      return "function" === typeof(null === (YY = FY) || void 0 === YY ? void 0 : YY.bbY)
    }

    function cY(YY, QY, bY) {
      const lY = FY;
      if (void 0 === (null === lY || void 0 === lY ? void 0 : lY.bbY)) return null;
      const HY = KY++;
      return lY.bbY(HY, QY, bY, YY), HY
    }

    function hY(YY) {
      const QY = KY++;
      return PY(QY, YY), QY
    }
    async function wY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lY.E,
        HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        vY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (vY && "string" === typeof QY && function() {
          if (null === AY) {
            if ("undefined" === typeof window) return !1;
            let YY = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === YY) try {
              YY = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            AY = "off" !== YY
          }
          return AY
        }()) {
        const lY = function(YY, QY, bY, lY) {
          const HY = `${bY} ${YY}`,
            vY = DY.get(HY);
          if (void 0 === vY) {
            const vY = {
              key: HY,
              holders: new Set([lY]),
              loaded: dY(YY, QY, bY, !0)
            };
            return DY.set(HY, vY), vY.loaded.then((YY => {
              GY.set(YY.id, vY)
            }), (() => {
              DY.get(HY) === vY && DY.delete(HY)
            })), vY.loaded
          }
          if (vY.holders.has(lY)) return null;
          return vY.holders.add(lY), vY.loaded.catch((() => dY(YY, QY, bY, !0)))
        }(QY, bY, HY, YY);
        if (null !== lY) return lY
      }
      return dY(QY, bY, HY, vY)
    }
    async function dY(YY, QY, bY, lY) {
      const BY = "string" === typeof YY ? YY : null,
        VY = await ZY(YY, QY),
        yY = await oY(VY, BY, bY),
        {
          width: pY,
          height: fY
        } = yY,
        CY = KY++;
      return lY && pY * fY * 4 >= ((0, HY.g)() ? qY : vY) && eY.set(CY, {
        bytes: VY.slice(),
        url: BY,
        orientation: bY,
        decoding: !1,
        failures: 0
      }), PY(CY, yY), {
        id: CY,
        width: pY,
        height: fY
      }
    }

    function gY(YY, QY) {
      const bY = GY.get(QY);
      void 0 !== bY && (!bY.holders.delete(YY) || bY.holders.size > 0) || iY(QY)
    }

    function zY(YY) {
      const QY = GY.get(YY);
      void 0 !== QY && QY.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${YY} is shared: releaseHeldImage releases it once its last holder does`) : iY(YY)
    }

    function iY(YY) {
      var QY;
      const bY = GY.get(YY);
      void 0 !== bY && (GY.delete(YY), DY.get(bY.key) === bY && DY.delete(bY.key)), eY.delete(YY);
      const lY = xY.get(YY);
      if (lY) return lY.close(), void xY.delete(YY);
      null === (QY = FY) || void 0 === QY || QY.qYY(YY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);